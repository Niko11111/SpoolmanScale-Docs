/* Wiring plan: SVG markup from a routed layout (route.js). Pure string building, no DOM.
 * Units are millimetres; view.js scales the whole world group. One <g> per layer, so the
 * layer switches only toggle a class, and every wire carries data-net for the highlight.
 */
(function (root) {
  "use strict";

  const WIRE_MM = 0.7;
  const EDGE_MM = 1.05;
  const HIT_MM = 3;
  const JUNCTION_MM = 0.8;
  const PIN_MM = 0.5;
  const TAG_MM = 1.5;
  const TITLE_MM = 2.8;
  const SUB_MM = 1.8;
  const CAPTION_GAP_MM = 3.2;

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function text(value, lang) {
    if (value && typeof value === "object") return value[lang] ?? value.en ?? "";
    return value ?? "";
  }

  function pathD(points) {
    return points.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join("");
  }

  function partImage(placed, base, lang) {
    const { part, x, y, w, h } = placed;
    if (!part.placeholder) {
      return `<image href="${esc(base + part.image)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`;
    }
    return `<rect class="wp-ph" x="${x}" y="${y}" width="${w}" height="${h}" rx="1.6"/>` +
      `<text class="wp-ph-t" x="${x + w / 2}" y="${y + h / 2 + 1.5}" text-anchor="middle" font-size="2.2">${esc(text(part.sub, lang))}</text>`;
  }

  // Name and subtitle of a part. caption.at is relative to the part's top-left corner.
  function partCaption(placed, lang) {
    const { part, x, y, w, h } = placed;
    const cap = placed.caption || {};
    const at = cap.at || [w / 2, h + CAPTION_GAP_MM + TITLE_MM * 0.6];
    const anchor = cap.anchor || "middle";
    const cx = x + at[0];
    const cy = y + at[1];
    const sub = text(part.sub, lang);
    return `<text class="wp-cap" x="${cx}" y="${cy}" text-anchor="${anchor}" font-size="${TITLE_MM}">${esc(text(part.name, lang))}</text>` +
      (sub && !part.placeholder ? `<text class="wp-sub" x="${cx}" y="${cy + SUB_MM * 1.45}" text-anchor="${anchor}" font-size="${SUB_MM}">${esc(sub)}</text>` : "");
  }

  function partsMarkup(routed, base, lang) {
    const images = routed.parts.map((p) => `<g class="wp-part" data-part="${esc(p.id)}">${partImage(p, base, lang)}</g>`).join("");
    const captions = routed.parts.map((p) => partCaption(p, lang)).join("");
    return `<g class="wp-parts">${images}</g><g class="wp-captions">${captions}</g>`;
  }

  function netMarkup(n) {
    const id = esc(n.net.id);
    const lane = [{ x: n.lane.x0, y: n.lane.y }, { x: n.lane.x1, y: n.lane.y }];
    const paths = [pathD(lane), ...n.branches.map((b) => pathD(b.path))];
    const stroke = (cls, width, colour) => paths.map((d) =>
      `<path class="${cls}" d="${d}" stroke-width="${width}"${colour ? ` stroke="${esc(colour)}"` : ""}/>`).join("");
    const dots = n.junctions.map((j) => (n.net.splice ? spliceMark(j) : "") +
      `<circle class="wp-jn" cx="${j.x}" cy="${j.y}" r="${JUNCTION_MM}" fill="${esc(n.net.color)}"/>`).join("");
    const pins = n.branches.map((b) =>
      `<circle class="wp-pin" cx="${b.at.x}" cy="${b.at.y}" r="${PIN_MM}" fill="${esc(n.net.color)}" data-pin="${esc(b.ref)}"/>`).join("");
    return `<g class="wp-net" data-net="${id}" data-layer="${esc(n.net.layer)}">` +
      stroke("wp-edge", EDGE_MM) + stroke("wp-wire", WIRE_MM, n.net.color) + dots + pins +
      stroke("wp-hit", HIT_MM) + `</g>`;
  }

  // Small name tags at the used pins and at pins marked "always" (the display's sockets, so every
  // pin number shows in every build), and red rings at pins that must stay free.
  function tagsMarkup(routed, lang) {
    const out = [];
    const used = new Set(routed.nets.flatMap((n) => n.branches.map((b) => b.ref)));
    for (const placed of routed.parts) {
      const size = placed.part.tagMm || TAG_MM;
      for (const [pinId, pin] of Object.entries(placed.part.pins)) {
        const ref = `${placed.id}.${pinId}`;
        if (!used.has(ref) && !pin.avoid && !pin.always) continue;
        out.push(tagMarkup(placed, pin, ref, size, lang, pin.avoid && !used.has(ref)));
      }
    }
    return `<g class="wp-tags" data-layer="labels">${out.join("")}</g>`;
  }

  const AWAY = { down: [0, -1], up: [0, 1], left: [1, 0], right: [-1, 0] };

  function tagMarkup(placed, pin, ref, size, lang, free) {
    const scale = placed.part.widthMm / placed.part.px[0];
    const px = placed.x + pin.at[0] * scale;
    const py = placed.y + pin.at[1] * scale;
    const [ax, ay] = AWAY[pin.exit] || [0, -1];
    const label = text(pin.tag, lang);
    const tx = px + ax * size * 1.1;
    const ty = py + ay * size * 1.1;
    const ring = free ? `<circle class="wp-free" cx="${px}" cy="${py}" r="${size * 0.45}"/>` : "";
    const place = ay !== 0 && label.length > UPRIGHT_TAG_CHARS
      ? uprightTag(tx, ty, ay, size)
      : `x="${tx}" y="${ty + size * 0.35}" text-anchor="${ax > 0 ? "start" : ax < 0 ? "end" : "middle"}"`;
    return `${ring}<text class="wp-tag${free ? " wp-tag-free" : ""}" ${place}` +
      ` font-size="${size}" data-pin="${esc(ref)}">${esc(label)}</text>`;
  }

  // Pins in a row along an edge sit closer than their names are wide: a name longer than this
  // stands upright, read from bottom to top, and runs from the pin into the board.
  const UPRIGHT_TAG_CHARS = 2;

  function uprightTag(tx, ty, ay, size) {
    const baseline = size * 0.35;
    // ay < 0: the wire leaves downwards, the name starts at the pin and runs up; ay > 0: the
    // wire leaves upwards, the name ends at the pin.
    const anchor = ay < 0 ? "start" : "end";
    return `x="${tx}" y="${ty + baseline}" text-anchor="${anchor}" transform="rotate(-90 ${tx} ${ty})"`;
  }

  // Below the lowest part's caption, which sits outside the routed bounds.
  const TITLE_GAP_MM = 13;
  const TITLE_FONT_MM = 3.2;
  // Average glyph width of the title font as a share of its size, to estimate the title's length.
  const TITLE_CHAR_EM = 0.56;

  function titleWidthMm(title) {
    return title.length * TITLE_FONT_MM * TITLE_CHAR_EM;
  }

  // Title block under the plan, so a saved or shared picture says what it shows.
  function titleBlock(routed, meta) {
    const b = routed.bounds;
    const y = b.y1 + TITLE_GAP_MM;
    return `<g class="wp-title"><text x="${b.x0}" y="${y}" font-size="${TITLE_FONT_MM}" class="wp-cap">${esc(meta.title)}</text></g>`;
  }

  function worldMarkup(routed, opts) {
    const nets = routed.nets.map(netMarkup).join("");
    return partsMarkup(routed, opts.base, opts.lang) + `<g class="wp-nets">${nets}</g>` +
      tagsMarkup(routed, opts.lang) + titleBlock(routed, opts.meta) + experimentBadge(routed, opts.lang);
  }

  /* ---------- experimental distribution variants (distribute.js) ---------- */

  const SPLICE_W_MM = 2.2;
  const SPLICE_H_MM = 1.6;
  const BADGE_GAP_MM = 3.2;
  const BADGE_FONT_MM = 2.2;
  const BADGE_PAD_MM = 1.4;
  // Rough width of one character of the badge text, as a share of the font size.
  const BADGE_CHAR_EM = 0.58;

  // A short heat-shrink sleeve over a junction: there one wire is soldered to the next.
  function spliceMark(j) {
    return `<rect class="wp-splice" x="${(j.x - SPLICE_W_MM / 2).toFixed(2)}" y="${(j.y - SPLICE_H_MM / 2).toFixed(2)}"` +
      ` width="${SPLICE_W_MM}" height="${SPLICE_H_MM}" rx="${SPLICE_H_MM / 2}"/>`;
  }

  // Under the title block: this build shows an experimental variant, not the main plan.
  function experimentBadge(routed, lang) {
    if (!routed.experimental) return "";
    const label = text(routed.experimental.badge, lang);
    const x = routed.bounds.x0;
    const y = routed.bounds.y1 + TITLE_GAP_MM + BADGE_GAP_MM;
    const w = label.length * BADGE_FONT_MM * BADGE_CHAR_EM + 2 * BADGE_PAD_MM;
    const h = BADGE_FONT_MM + 2 * BADGE_PAD_MM;
    return `<g class="wp-badge"><rect x="${x}" y="${y.toFixed(2)}" width="${w.toFixed(2)}" height="${h}" rx="${h / 2}"/>` +
      `<text x="${x + BADGE_PAD_MM}" y="${(y + BADGE_PAD_MM + BADGE_FONT_MM * 0.8).toFixed(2)}" font-size="${BADGE_FONT_MM}">${esc(label)}</text></g>`;
  }

  root.WiringRender = { worldMarkup, text, esc, titleWidthMm };
})(typeof globalThis !== "undefined" ? globalThis : this);
