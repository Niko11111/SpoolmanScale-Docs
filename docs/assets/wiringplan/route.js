/* Wiring plan: the router. Pure, no DOM, so tools/wiringplan/check.mjs can run it in Node.
 *
 * Input is wiring.json and a choice such as {reader: "pn532", adc: "nau", speaker: true}, the same
 * shape the configurator on the parts list uses. Output is where every visible part sits and the
 * path of every wire, in millimetres.
 *
 * How a wire is laid: each net gets its own horizontal lane in its channel (the main channel under
 * the display, or the load cell's channel under the cell). Every end of the net leaves its pin in
 * the pin's exit direction, follows the pin's optional "via" points (mm, relative to the pin) and
 * then runs straight up or down to the lane. The lane joins all ends, which is the Y of the harness;
 * a dot marks every place where a branch meets the lane in the middle. Adding a part or an option
 * therefore means data only: a picture, its pins, and the ends it adds to the nets.
 */
(function (root) {
  "use strict";

  // Which option of a group is chosen; "many" groups keep one boolean per option.
  function defaultChoice(data) {
    const choice = {};
    for (const group of data.groups) {
      if (group.kind === "one") choice[group.id] = group.default;
      else for (const option of group.options) choice[option.id] = !!option.default;
    }
    return choice;
  }

  // A condition names one value per key, or a list of values of which one must hold. A list of
  // conditions holds when one of them does.
  function matches(when, choice) {
    if (!when) return true;
    if (Array.isArray(when)) return when.some((one) => matches(one, choice));
    return Object.keys(when).every((key) => {
      const have = choice[key] ?? false;
      return Array.isArray(when[key]) ? when[key].includes(have) : have === when[key];
    });
  }

  function scaleOf(part) {
    return part.widthMm / part.px[0];
  }

  // Where a part sits in this build: the first "atWhen" entry that holds, else "at"; such an entry
  // may also move the caption. A part marked "belowLanes" counts its Y from the last lane of the
  // main channel, so it moves down by itself when a build needs more lanes.
  function placePart(id, part, choice, lanesEndMm) {
    const scale = scaleOf(part);
    const moved = (part.atWhen || []).find((entry) => matches(entry.when, choice));
    const [x, y] = moved ? moved.at : part.at;
    const top = part.belowLanes ? lanesEndMm + y : y;
    const caption = (moved && moved.caption) || part.caption;
    return { id, part, caption, x, y: top, w: part.widthMm, h: part.px[1] * scale };
  }

  // A pin in plan millimetres.
  function pinPoint(placed, pin) {
    const scale = scaleOf(placed.part);
    return { x: placed.x + pin.at[0] * scale, y: placed.y + pin.at[1] * scale };
  }

  function splitPinRef(ref) {
    const dot = ref.indexOf(".");
    return { partId: ref.slice(0, dot), pinId: ref.slice(dot + 1) };
  }

  function visibleParts(data, choice, lanesEndMm) {
    const placed = {};
    for (const [id, part] of Object.entries(data.parts)) {
      if (matches(part.when, choice)) placed[id] = placePart(id, part, choice, lanesEndMm);
    }
    return placed;
  }

  // Which nets have at least two ends in this build; decided before any part is placed, since
  // the lanes they take decide where the parts below them go.
  function liveNets(data, choice) {
    const shown = (partId) => data.parts[partId] && matches(data.parts[partId].when, choice);
    return data.nets.filter((net) => net.ends.filter((end) =>
      shown(splitPinRef(end.pin).partId) && matches(end.when, choice)).length >= 2);
  }

  function lanesEnd(data, nets) {
    const count = nets.filter((net) => !net.channel && !net.straight).length;
    return data.laneStartMm + Math.max(count - 1, 0) * data.lanePitchMm;
  }

  // The ends of a net that exist in this build: their part is shown and their own condition holds.
  function activeEnds(net, placed, choice) {
    const ends = [];
    for (const end of net.ends) {
      const { partId, pinId } = splitPinRef(end.pin);
      const owner = placed[partId];
      if (!owner || !matches(end.when, choice)) continue;
      const pin = owner.part.pins[pinId];
      if (!pin) throw new Error(`wiring.json: net ${net.id} names unknown pin ${end.pin}`);
      ends.push({ ref: end.pin, partId, pinId, pin, end, at: pinPoint(owner, pin) });
    }
    return ends;
  }

  // Pin, then its via points, then straight to the lane.
  function branchPath(end, laneY) {
    const points = [end.at];
    for (const [dx, dy] of end.pin.via || []) points.push({ x: end.at.x + dx, y: end.at.y + dy });
    const last = points[points.length - 1];
    if (Math.abs(last.y - laneY) > 1e-6) points.push({ x: last.x, y: laneY });
    return points;
  }

  // A channel other than main names its start below the main lanes ("belowLanesMm") and may
  // have its own lane pitch, so a Qwiic cable can run as a narrow ribbon.
  function laneFor(net, channels, data, mainEndMm) {
    const name = net.channel || "main";
    if (!(name in channels)) {
      const own = (data.channels || {})[name] || {};
      const start = own.belowLanesMm !== undefined ? mainEndMm + own.belowLanesMm : data.laneStartMm;
      channels[name] = { next: 0, start, pitch: own.pitchMm || data.lanePitchMm };
    }
    const channel = channels[name];
    const y = channel.start + channel.next * channel.pitch;
    channel.next += 1;
    return y;
  }

  // A "straight" net takes no lane: it runs at the height its first end reaches after its via
  // points, so two parts side by side (a plug and its socket) join with one straight wire.
  function straightLane(ends) {
    const first = ends[0];
    const via = first.pin.via || [];
    return via.length ? first.at.y + via[via.length - 1][1] : first.at.y;
  }

  function routeNet(net, ends, laneY) {
    const branches = ends.map((end) => ({ ...end, path: branchPath(end, laneY) }));
    const xs = branches.map((b) => b.path[b.path.length - 1].x);
    const x0 = Math.min(...xs);
    const x1 = Math.max(...xs);
    const junctions = branches.length > 2
      ? xs.filter((x) => x > x0 + 1e-6 && x < x1 - 1e-6).map((x) => ({ x, y: laneY }))
      : [];
    return { net, branches, lane: { y: laneY, x0, x1 }, junctions };
  }

  // Where the main lanes begin in this build: builds with taller parts beside the display (the
  // battery boards) name a lower start in "laneStartWhen".
  function laneStartFor(data, choice) {
    const entry = (data.laneStartWhen || []).find((e) => matches(e.when, choice));
    return entry ? entry.mm : data.laneStartMm;
  }

  function layout(input, picked) {
    const { data: base, choice } = distribute(input, picked);
    const data = { ...base, laneStartMm: laneStartFor(base, choice) };
    const live = liveNets(data, choice);
    const mainEnd = lanesEnd(data, live);
    const placed = visibleParts(data, choice, mainEnd);
    const items = live.map((net) => ({ net, ends: activeEnds(net, placed, choice) }));
    const lanes = assignLanes(items, data, mainEnd);
    const nets = items.map(({ net, ends }) => routeNet(net, ends, lanes.get(net.id)));
    const routed = { parts: Object.values(placed), nets, bounds: boundsOf(placed, nets) };
    if (base.experimental) routed.experimental = base.experimental;
    return routed;
  }

  // The experimental distribution variants live in distribute.js; without it the plan is unchanged.
  function distribute(data, choice) {
    return root.WiringDistribute ? root.WiringDistribute.apply(data, choice) : { data, choice };
  }

  // The option of a "one" group in effect: the chosen one, unless its own "when" rules it out.
  function activeOption(group, choice) {
    const id = choice[group.id] ?? group.default;
    const option = group.options.find((o) => o.id === id);
    return option && matches(option.when, choice) ? id : group.default;
  }

  // The height of every net's lane, in the order inLaneOrder gives.
  function assignLanes(items, data, mainEnd) {
    const channels = {};
    const lanes = new Map();
    for (const { net, ends } of inLaneOrder(items, data)) {
      lanes.set(net.id, net.straight ? straightLane(ends) : laneFor(net, channels, data, mainEnd));
    }
    return lanes;
  }

  // In a channel marked "nest" the narrowest net takes the lane nearest the parts, so wires that
  // run side by side lie inside each other like a ribbon instead of crossing.
  function inLaneOrder(items, data) {
    const nests = (item) => !!((data.channels || {})[item.net.channel] || {}).nest;
    const endX = (end) => end.at.x + ((end.pin.via || []).slice(-1)[0] || [0])[0];
    const span = (item) => {
      const xs = item.ends.map(endX);
      return Math.max(...xs) - Math.min(...xs);
    };
    const nested = items.filter(nests).sort((a, b) => span(a) - span(b));
    return [...items.filter((item) => !nests(item)), ...nested];
  }

  function boundsOf(placed, nets) {
    const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    const grow = (x, y) => {
      box.x0 = Math.min(box.x0, x); box.y0 = Math.min(box.y0, y);
      box.x1 = Math.max(box.x1, x); box.y1 = Math.max(box.y1, y);
    };
    for (const p of Object.values(placed)) { grow(p.x, p.y); grow(p.x + p.w, p.y + p.h); }
    for (const n of nets) for (const b of n.branches) for (const pt of b.path) grow(pt.x, pt.y);
    return box;
  }

  /* ---------- checks, used by tools/wiringplan/check.mjs ---------- */

  // Every straight piece of every wire, tagged with its net.
  function segments(routed) {
    const out = [];
    for (const n of routed.nets) {
      out.push({ net: n.net.id, a: { x: n.lane.x0, y: n.lane.y }, b: { x: n.lane.x1, y: n.lane.y } });
      for (const br of n.branches) {
        for (let i = 1; i < br.path.length; i++) out.push({ net: n.net.id, a: br.path[i - 1], b: br.path[i] });
      }
    }
    return out;
  }

  // Two wires of different nets that run on top of each other for a stretch.
  function overlaps(routed, minGapMm) {
    const segs = segments(routed);
    const found = [];
    for (let i = 0; i < segs.length; i++) {
      for (let j = i + 1; j < segs.length; j++) {
        if (segs[i].net !== segs[j].net && collinearOverlap(segs[i], segs[j], minGapMm)) {
          found.push(`${segs[i].net} and ${segs[j].net}`);
        }
      }
    }
    return [...new Set(found)];
  }

  function collinearOverlap(s, t, gap) {
    const vertical = (u) => Math.abs(u.a.x - u.b.x) < 1e-6;
    const horizontal = (u) => Math.abs(u.a.y - u.b.y) < 1e-6;
    if (vertical(s) && vertical(t) && Math.abs(s.a.x - t.a.x) < gap) return spansOverlap(s.a.y, s.b.y, t.a.y, t.b.y);
    if (horizontal(s) && horizontal(t) && Math.abs(s.a.y - t.a.y) < gap) return spansOverlap(s.a.x, s.b.x, t.a.x, t.b.x);
    return false;
  }

  function spansOverlap(a0, a1, b0, b1) {
    const lo = Math.max(Math.min(a0, a1), Math.min(b0, b1));
    const hi = Math.min(Math.max(a0, a1), Math.max(b0, b1));
    return hi - lo > 0.2;
  }

  // Every choice the groups allow, for checks over all builds.
  function allChoices(data) {
    let choices = [{}];
    for (const group of data.groups) {
      const next = [];
      for (const c of choices) {
        if (group.kind === "one") for (const o of group.options) next.push({ ...c, [group.id]: o.id });
        else next.push(...expandMany(c, group.options));
      }
      choices = next;
    }
    return choices;
  }

  function expandMany(base, options) {
    let list = [base];
    for (const o of options) list = list.flatMap((c) => [{ ...c, [o.id]: false }, { ...c, [o.id]: true }]);
    return list;
  }

  root.WiringRoute = {
    defaultChoice, matches, layout, splitPinRef, pinPoint, overlaps, allChoices, activeOption,
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
