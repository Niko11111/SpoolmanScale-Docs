/* Wiring plan: optional, experimental ways to share the bus lines (5 V, GND, SDA, SCL), shown as
 * inspiration next to the main plan. Pure, no DOM; WiringRoute.layout() calls apply() first.
 *
 * The data lives in distribution.json, beside wiring.json; merge() adds it to the plan's data: its
 * "group" goes last into the menu, its "parts" (the mockups) join the others, and "distribution"
 * names the part the shared nets come from ("source"), the nets and one entry per variant. With the group on its default, or when the build rules a variant out,
 * apply() hands data and choice back untouched, so the main plan stays exactly as it is.
 *
 *   Every variant marks each junction of the build as a soldered splice and brings its notes; a
 *   note with "when" shows only in the builds it names. A variant with "hub" splits each shared
 *   net: the display's wire ends at the hub pin; "absorb" names parts whose own end the hub takes
 *   over (the NAU7802 under a screw terminal). Each entry of "outs" starts a new wire at its pin for
 *   this net and takes the remaining ends, all of them or only those on the parts it lists;
 *   "straight" lets that wire skip the lanes, "look" draws it as a cable with its own colours and
 *   layer (a Qwiic cable). "nets" overrides which nets are shared. A net whose hub part is not in
 *   the build stays whole. "drop", "remap", "add" and "extra" change the nets before the split
 *   (see prepareNets), "testing" names pins whose end is marked as being checked, and "pins"
 *   overrides attributes of pins the variant uses differently (patchPins).
 */
(function (root) {
  "use strict";

  function partOf(end) {
    return end.pin.slice(0, end.pin.indexOf("."));
  }

  function textOf(value, lang) {
    return value && typeof value === "object" ? value[lang] ?? value.en : value;
  }

  // The chosen variant id, or null when the group is off or does not fit this build.
  function chosenVariant(data, choice) {
    const config = data.distribution;
    const R = root.WiringRoute;
    const group = config && data.groups.find((g) => g.id === config.group);
    if (!group || !R.matches(group.when, choice)) return null;
    const id = R.activeOption(group, choice);
    return id !== group.default && config.variants[id] ? id : null;
  }

  // "{net}: board to the reader" in every language the template has.
  function outName(net, out) {
    const name = {};
    for (const [lang, template] of Object.entries(out.name)) name[lang] = template.replace("{net}", textOf(net.name, lang));
    return name;
  }

  function outNet(net, out, ends) {
    const wire = { ...net, id: `${net.id}~${out.id}`, name: outName(net, out), ends: [{ pin: out.pins[net.id] }, ...ends] };
    if (out.straight) wire.straight = true;
    if (out.look) Object.assign(wire, { layer: out.look.layer, color: out.look.colors[net.id] || net.color });
    return wire;
  }

  // The display's net keeps its source and the hub; the outs take the other ends. An absorbed
  // end hands its "being checked" mark on to the hub. Ends no out takes stay on the display's net.
  function splitNet(net, variant, source, hubPin) {
    const absorbed = net.ends.filter((end) => (variant.absorb || []).includes(partOf(end)));
    const own = net.ends.find((end) => end.pin === hubPin);
    const hub = own || (absorbed.some((end) => end.testing) ? { pin: hubPin, testing: true } : { pin: hubPin });
    let rest = net.ends.filter((end) => partOf(end) !== source && end !== own && !absorbed.includes(end));
    // An out without a pin for this net (the battery board takes only SDA and SCL) leaves its
    // parts' ends on the display's net.
    const outs = variant.outs.map((out) => {
      if (!out.pins[net.id]) return null;
      const taken = rest.filter((end) => !out.parts || out.parts.includes(partOf(end)));
      rest = rest.filter((end) => !taken.includes(end));
      return outNet(net, out, taken);
    });
    const sources = net.ends.filter((end) => partOf(end) === source);
    return { net: { ...net, ends: [...sources, hub, ...rest] }, outs };
  }

  // The hub pin of a net, or null when the variant does not split it or its hub part is not in
  // this build (a lever connector for 3.3 V only where two 3.3 V parts share the line).
  function hubPinFor(data, variant, net, choice) {
    const pin = (variant.hub || {})[net.id];
    if (!pin) return null;
    const part = data.parts[pin.slice(0, pin.indexOf("."))];
    return part && root.WiringRoute.matches(part.when, choice) ? pin : null;
  }

  // New wires come after all others, grouped per out, so each out's wires lie side by side.
  function distributeNets(data, nets, variant, choice) {
    const config = data.distribution;
    const perOut = variant.outs.map(() => []);
    const shared = variant.nets || config.nets;
    const split = nets.map((net) => {
      const hubPin = shared.includes(net.id) ? hubPinFor(data, variant, net, choice) : null;
      if (!hubPin) return net;
      const result = splitNet(net, variant, config.source, hubPin);
      result.outs.forEach((wire, index) => { if (wire) perOut[index].push(wire); });
      return result.net;
    });
    return [...split, ...perOut.flat()];
  }

  // Before the split: "drop" takes pins off their nets, "remap" moves an end to another pin of
  // the same part (the NAU7802's pin row to its STEMMA QT socket), "add" hangs ends on a net and
  // "extra" brings new nets (a second power tap).
  function prepareNets(nets, variant) {
    const drop = variant.drop || [];
    const remap = variant.remap || {};
    const add = variant.add || {};
    const kept = nets.map((net) => ({
      ...net,
      ends: [...net.ends.filter((end) => !drop.includes(end.pin))
        .map((end) => (remap[end.pin] ? { ...end, pin: remap[end.pin] } : end)), ...(add[net.id] || [])],
    }));
    return [...kept, ...(variant.extra || [])];
  }

  // After the split: the "testing" pins are marked as being checked, wherever they ended up.
  function markTesting(nets, variant) {
    const testing = variant.testing || [];
    return nets.map((net) => ({ ...net, ends: net.ends.map((end) => (testing.includes(end.pin) ? { ...end, testing: true } : end)) }));
  }

  // "pins" overrides what the main plan says about a pin the variant uses differently, such as
  // DEBUG pin 1, which stays free in the main plan.
  function patchPins(parts, overrides) {
    if (!overrides) return parts;
    const patched = { ...parts };
    for (const [ref, attrs] of Object.entries(overrides)) {
      const { partId, pinId } = root.WiringRoute.splitPinRef(ref);
      const part = patched[partId];
      patched[partId] = { ...part, pins: { ...part.pins, [pinId]: { ...part.pins[pinId], ...attrs } } };
    }
    return patched;
  }

  function notesFor(config, variant, choice) {
    const R = root.WiringRoute;
    return [...(config.notes || []), ...(variant.notes || [])].filter((note) => R.matches(note.when, choice));
  }

  function apply(data, picked) {
    const id = chosenVariant(data, picked);
    const config = data.distribution;
    if (!id) return { data, choice: config ? { ...picked, [config.group]: groupDefault(data) } : picked };
    const variant = config.variants[id];
    const choice = { ...picked, [config.group]: id };
    const prepared = prepareNets(data.nets, variant);
    const nets = markTesting(variant.hub ? distributeNets(data, prepared, variant, choice) : prepared, variant);
    const experimental = { variant: id, badge: config.badge, notes: notesFor(config, variant, choice) };
    const parts = patchPins(data.parts, variant.pins);
    return { data: { ...data, parts, nets: nets.map((net) => ({ ...net, splice: true })), experimental }, choice };
  }

  // wiring.json plus distribution.json. Without the second file the plan is the main plan alone.
  function merge(data, extra) {
    if (!extra) return data;
    return { ...data, groups: [...data.groups, extra.group], parts: { ...data.parts, ...extra.parts }, distribution: extra.distribution };
  }

  function groupDefault(data) {
    return data.groups.find((g) => g.id === data.distribution.group).default;
  }

  root.WiringDistribute = { apply, merge };
})(typeof globalThis !== "undefined" ? globalThis : this);
