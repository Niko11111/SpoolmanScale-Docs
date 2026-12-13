/* Wiring plan: the interactive part. WiringPlan.mount(element, options) draws the choice of parts on
 * top, the plan in the middle and, beside it, the layer switches and either the list of connections
 * of this build or, after a tap on a wire or pin, everything about that one net.
 *
 * options: data (wiring.json, parsed), base (URL of the folder with parts/), lang ("de" or "en"),
 * choice (optional start choice, same shape as the configurator's), onChoice(choice) (optional).
 * Needs route.js, render.js and view.js loaded first.
 */
(function (root) {
  "use strict";

  const CAPTION_PAD_MM = 12;
  // Room under the title block, so the zoom buttons never cover it.
  const TITLE_PAD_MM = 24;

  const UI = {
    de: {
      title: "Verkabelung", zoomIn: "Vergrößern", zoomOut: "Verkleinern", fit: "Einpassen", layers: "Ebenen",
      connections: "Deine Verbindungen", careful: "Darauf achten", back: "Alle Verbindungen", testing: "wird geprüft",
      hint: "Leitung oder Pin antippen für Details. Ziehen verschiebt, Mausrad oder zwei Finger zoomen.",
      planTitle: "SpoolmanScale, Verkabelung: {build}",
      testingNote: "{pin}: wird gerade geprüft.", ends: "Anschlüsse", volt: "Spannung",
    },
    en: {
      title: "Wiring", zoomIn: "Zoom in", zoomOut: "Zoom out", fit: "Fit", layers: "Layers",
      connections: "Your connections", careful: "Watch out", back: "All connections", testing: "being checked",
      hint: "Tap a wire or pin for details. Drag to pan, wheel or two fingers to zoom.",
      planTitle: "SpoolmanScale wiring: {build}",
      testingNote: "{pin}: being checked.", ends: "Connections", volt: "Voltage",
    },
  };

  function fill(template, values) {
    return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
  }

  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      if (key === "on") for (const [ev, fn] of Object.entries(value)) el.addEventListener(ev, fn);
      else if (value !== false && value != null) el.setAttribute(key, value === true ? "" : value);
    }
    for (const child of children.flat()) if (child != null) el.append(child.nodeType ? child : document.createTextNode(child));
    return el;
  }

  function mount(element, options) {
    const R = root.WiringRoute;
    const data = options.data;
    const lang = options.lang === "de" ? "de" : "en";
    const ui = UI[lang];
    const t = (value) => root.WiringRender.text(value, lang);
    const state = { choice: { ...R.defaultChoice(data), ...(options.choice || {}) }, hidden: new Set(), selected: null, routed: null };

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "wp-svg");
    svg.setAttribute("role", "img");
    const world = document.createElementNS(svgNS, "g");
    svg.append(world);
    const bar = h("div", { class: "wp-bar" });
    const side = h("aside", { class: "wp-side" });
    const stage = h("div", { class: "wp-stage" }, svg, zoomButtons());
    const box = h("div", { class: "wp" }, bar, h("div", { class: "wp-main" }, stage, side));
    element.replaceChildren(box);
    const camera = root.WiringView.createCamera(svg, world);

    function zoomButtons() {
      const button = (label, text, fn) => h("button", { type: "button", "aria-label": label, title: label, on: { click: fn } }, text);
      return h("div", { class: "wp-zoom" },
        button(ui.zoomIn, "+", () => camera.zoomIn()),
        button(ui.zoomOut, "−", () => camera.zoomOut()),
        button(ui.fit, ui.fit, () => camera.fit(fitBounds())));
    }

    // The routed bounds cover parts and wires; captions sit outside them, the title block below.
    function fitBounds() {
      const b = state.routed.bounds;
      return { x0: b.x0 - CAPTION_PAD_MM, y0: b.y0 - CAPTION_PAD_MM, x1: b.x1, y1: b.y1 + TITLE_PAD_MM };
    }

    // A group with "when" only applies to some builds, such as charging to the battery builds.
    function shownGroups() {
      return data.groups.filter((group) => R.matches(group.when, state.choice));
    }

    function buildName() {
      const names = [];
      for (const group of shownGroups()) {
        for (const option of group.options) {
          const on = group.kind === "one" ? state.choice[group.id] === option.id : state.choice[option.id];
          if (on) names.push(t(option.name));
        }
      }
      return names.join(" + ");
    }

    function draw(refit) {
      state.routed = R.layout(data, state.choice);
      const meta = {
        title: fill(ui.planTitle, { build: buildName() }),
      };
      world.innerHTML = root.WiringRender.worldMarkup(state.routed, { base: options.base, lang, meta });
      svg.setAttribute("aria-label", meta.title);
      if (!state.routed.nets.some((n) => n.net.id === state.selected)) state.selected = null;
      applyView();
      if (refit) requestAnimationFrame(() => camera.fit(fitBounds()));
    }

    function applyView() {
      for (const el of world.querySelectorAll("[data-layer]")) el.style.display = state.hidden.has(el.dataset.layer) ? "none" : "";
      box.classList.toggle("wp-has-sel", !!state.selected);
      for (const el of world.querySelectorAll(".wp-net")) el.classList.toggle("wp-sel", el.dataset.net === state.selected);
      renderBar();
      renderSide();
    }

    function setChoice(change) {
      state.choice = { ...state.choice, ...change };
      if (options.onChoice) options.onChoice({ ...state.choice });
      draw(true);
    }

    function renderBar() {
      bar.replaceChildren(...shownGroups().map((group) => h("div", { class: "wp-group", role: "group", "aria-label": t(group.title) },
        h("span", { class: "wp-group-t" }, t(group.title)),
        h("div", { class: "wp-seg" }, group.options
          .filter((option) => !option.hidden || isOn(group, option))
          .map((option) => optionButton(group, option))))));
    }

    // A "hidden" option (a build still in the works) shows only while a link has chosen it.
    function isOn(group, option) {
      return group.kind === "one" ? state.choice[group.id] === option.id : !!state.choice[option.id];
    }

    function optionButton(group, option) {
      const one = group.kind === "one";
      const on = isOn(group, option);
      const change = one ? { [group.id]: option.id } : { [option.id]: !on };
      return h("button", { type: "button", "aria-pressed": String(on), on: { click: () => setChoice(change) } }, t(option.name));
    }

    function renderSide() {
      const layers = h("div", { class: "wp-layers", role: "group", "aria-label": ui.layers },
        data.layers.map((layer) => h("button", {
          type: "button", class: "wp-chip", "aria-pressed": String(!state.hidden.has(layer.id)),
          on: { click: () => { toggleLayer(layer.id); } },
        }, t(layer.name))));
      const body = state.selected ? netDetail(state.routed.nets.find((n) => n.net.id === state.selected)) : overview();
      side.replaceChildren(h("h3", {}, ui.layers), layers, ...body);
    }

    function toggleLayer(id) {
      if (state.hidden.has(id)) state.hidden.delete(id);
      else state.hidden.add(id);
      applyView();
    }

    function endLabel(b) {
      const part = data.parts[b.partId];
      return b.pin.label ? t(b.pin.label) : `${t(part.name)} ${t(b.pin.tag)}`;
    }

    // "I/O 1 -> PN532 VCC, NAU7802 VIN": the first end feeds the others, which hang in parallel.
    function endsLine(n) {
      const [first, ...rest] = n.branches.map(endLabel);
      return `${first} → ${rest.join(", ")}`;
    }

    function swatch(net) {
      return h("span", { class: "wp-sw", style: `--c:${net.color}` });
    }

    function overview() {
      const rows = state.routed.nets.map((n) => h("li", {},
        h("button", { type: "button", class: "wp-row", on: { click: () => select(n.net.id) } },
          swatch(n.net),
          h("span", { class: "wp-row-n" }, t(n.net.name)),
          h("span", { class: "wp-row-e" }, endsLine(n)))));
      return [h("p", { class: "wp-hint" }, ui.hint), h("h3", {}, ui.connections), h("ul", { class: "wp-list" }, rows),
        h("h3", {}, ui.careful), notesList()];
    }

    function notesList() {
      const notes = [];
      for (const placed of state.routed.parts) for (const note of placed.part.notes || []) notes.push(note);
      for (const n of state.routed.nets) {
        for (const b of n.branches) if (b.end.testing) notes.push({ level: "warn", en: fill(UI.en.testingNote, { pin: endLabel(b) }), de: fill(UI.de.testingNote, { pin: endLabel(b) }) });
      }
      notes.sort((a, b) => (a.level === "warn" ? 0 : 1) - (b.level === "warn" ? 0 : 1));
      return h("ul", { class: "wp-notes" }, notes.map((note) => h("li", { class: `wp-note wp-${note.level}` }, t(note))));
    }

    function netDetail(n) {
      const ends = n.branches.map((b) => h("li", {},
        h("strong", {}, endLabel(b)),
        b.end.testing ? h("span", { class: "wp-tagline" }, ` (${ui.testing})`) : null,
        b.pin.info ? h("span", { class: "wp-info" }, t(b.pin.info)) : null));
      const volt = n.net.volt !== undefined ? h("p", {}, `${ui.volt}: ${String(n.net.volt).replace(".", lang === "de" ? "," : ".")} V`) : null;
      return [
        h("button", { type: "button", class: "wp-back", on: { click: () => select(null) } }, `← ${ui.back}`),
        h("h3", { class: "wp-net-t" }, swatch(n.net), t(n.net.name)),
        volt, h("p", { class: "wp-sub-t" }, ui.ends), h("ul", { class: "wp-ends" }, ends),
        n.net.note ? h("p", { class: "wp-note wp-info-n" }, t(n.net.note)) : null,
      ];
    }

    function select(id) {
      state.selected = state.selected === id ? null : id;
      applyView();
    }

    function netAt(target) {
      const netEl = target.closest(".wp-net");
      if (netEl) return netEl.dataset.net;
      const pinEl = target.closest("[data-pin]");
      if (!pinEl) return null;
      const hit = state.routed.nets.find((n) => n.branches.some((b) => b.ref === pinEl.dataset.pin));
      return hit ? hit.net.id : null;
    }

    svg.addEventListener("click", (event) => {
      if (camera.wasDrag()) return;
      const id = netAt(event.target);
      if (id) select(id);
      else if (state.selected) select(null);
    });

    draw(true);
    return { setChoice, getChoice: () => ({ ...state.choice }) };
  }

  root.WiringPlan = { mount };
})(typeof globalThis !== "undefined" ? globalThis : this);
