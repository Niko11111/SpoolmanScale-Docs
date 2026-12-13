/* Wiring plan: the interactive part. WiringPlan.mount(element, options) draws the choice of parts on
 * top, the plan in the middle and, beside it, the layer switches and either the list of connections
 * of this build or, after a tap on a wire or pin, everything about that one net.
 *
 * options: data (wiring.json, parsed), base (URL of the folder with parts/), lang ("de" or "en"),
 * choice (optional start choice, same shape as the configurator's), onChoice(choice) (optional),
 * menu (optional; false hides the choice bar when the page chooses for the plan).
 * Needs route.js, render.js and view.js loaded first.
 */
(function (root) {
  "use strict";

  const CAPTION_PAD_MM = 12;
  // Room under the title block, so the zoom buttons never cover it.
  const TITLE_PAD_MM = 24;
  // How long a button shows what it just did, such as "Link copied".
  const FLASH_MS = 2000;

  const UI = {
    de: {
      title: "Verkabelung", zoomIn: "Vergrößern", zoomOut: "Verkleinern", fit: "Einpassen", layers: "Ebenen",
      connections: "Deine Verbindungen", careful: "Darauf achten", back: "Alle Verbindungen", testing: "wird geprüft",
      hint: "Leitung oder Pin antippen für Details. Rot umrandete Pins bleiben frei. Ziehen verschiebt, Strg/Cmd und Mausrad zoomen, am Handy zwei Finger.",
      planTitle: "SpoolmanScale, Verkabelung: {build}",
      testingNote: "{pin}: wird gerade geprüft.", ends: "Anschlüsse", volt: "Spannung",
      copyLink: "Link kopieren", copied: "Link kopiert", linkHere: "Link zu diesem Plan:",
      saveImage: "Als Bild speichern", saving: "Bild wird erstellt", imageFailed: "Bild fehlgeschlagen",
    },
    en: {
      title: "Wiring", zoomIn: "Zoom in", zoomOut: "Zoom out", fit: "Fit", layers: "Layers",
      connections: "Your connections", careful: "Watch out", back: "All connections", testing: "being checked",
      hint: "Tap a wire or pin for details. Pins ringed in red stay free. Drag to pan, Ctrl/Cmd and wheel to zoom, two fingers on a phone.",
      planTitle: "SpoolmanScale wiring: {build}",
      testingNote: "{pin}: being checked.", ends: "Connections", volt: "Voltage",
      copyLink: "Copy link", copied: "Link copied", linkHere: "Link to this plan:",
      saveImage: "Save as image", saving: "Making the image", imageFailed: "Image failed",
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

  // Redraws inside container and gives the focus back to the control that had it (same data-key),
  // so a keyboard user stays in place when a button rebuilds its panel.
  function keepFocus(container, redraw) {
    const active = document.activeElement;
    const key = active && container.contains(active) ? active.dataset.key : null;
    redraw();
    if (!key) return;
    const again = container.querySelector(`[data-key="${CSS.escape(key)}"]`) || container.querySelector('[data-key="back"]');
    if (again) again.focus();
  }

  // Every group takes a value it knows; anything else (a typo, a link from an older plan) falls back
  // to the default with a warning, instead of quietly drawing a build without that part.
  function validChoice(data, wanted) {
    const choice = root.WiringRoute.defaultChoice(data);
    for (const group of data.groups) {
      if (group.kind === "many") {
        for (const option of group.options) if (typeof wanted[option.id] === "boolean") choice[option.id] = wanted[option.id];
      } else if (group.options.some((option) => option.id === wanted[group.id])) {
        choice[group.id] = wanted[group.id];
      } else if (wanted[group.id] !== undefined) {
        console.warn(`wiring plan: unknown ${group.id} "${wanted[group.id]}", drawing the default`);
      }
    }
    return choice;
  }

  // Side panel for a pin no wire uses: its name and what it is; a pin that must stay free (red ring)
  // shows its reason as a warning.
  function pinDetail(data, ref, t, ui, onBack) {
    const [partId, pinId] = ref.split(".");
    const part = data.parts[partId];
    const pin = part.pins[pinId];
    return [
      h("button", { type: "button", class: "wp-back", "data-key": "back", on: { click: onBack } }, `← ${ui.back}`),
      h("h3", { class: "wp-net-t" }, pin.label ? t(pin.label) : `${t(part.name)} ${t(pin.tag)}`),
      h("p", { class: pin.avoid ? "wp-note wp-warn" : "wp-note" }, t(pin.info)),
    ];
  }

  function mount(element, options) {
    const R = root.WiringRoute;
    const data = options.data;
    const lang = options.lang === "de" ? "de" : "en";
    const ui = UI[lang];
    const t = (value) => root.WiringRender.text(value, lang);
    const state = { choice: validChoice(data, options.choice || {}), hidden: new Set(), selected: null, pin: null, routed: null, title: "", link: null };

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "wp-svg");
    svg.setAttribute("role", "img");
    const world = document.createElementNS(svgNS, "g");
    svg.append(world);
    const bar = h("div", { class: "wp-bar" });
    const side = h("aside", { class: "wp-side" });
    const stage = h("div", { class: "wp-stage" }, svg, zoomButtons());
    // Built once and kept at the top of the side panel, so a redraw never replaces a button mid-action.
    const shareRow = shareButtons();
    // menu: false leaves the choice to the page (the parts list's configurator drives the plan).
    const box = h("div", { class: "wp" }, options.menu === false ? null : bar, h("div", { class: "wp-main" }, stage, side));
    element.replaceChildren(box);
    const camera = root.WiringView.createCamera(svg, world);

    function zoomButtons() {
      const button = (label, text, fn) => h("button", { type: "button", "aria-label": label, title: label, on: { click: fn } }, text);
      return h("div", { class: "wp-zoom" },
        button(ui.zoomIn, "+", () => camera.zoomIn()),
        button(ui.zoomOut, "−", () => camera.zoomOut()),
        button(ui.fit, ui.fit, () => camera.fit(fitBounds())));
    }

    // options.share: { link(choice), fileName(choice) } from the page; without it no share buttons.
    function shareButtons() {
      if (!options.share) return null;
      const button = (text, fn) => h("button", { type: "button", on: { click: (event) => fn(event.currentTarget) } }, text);
      return h("div", { class: "wp-share" }, button(ui.copyLink, copyLink), button(ui.saveImage, saveImage));
    }

    function flash(button, text) {
      const before = button.dataset.label || button.textContent;
      button.dataset.label = before;
      button.textContent = text;
      setTimeout(() => { button.textContent = before; }, FLASH_MS);
    }

    // Without clipboard access (an http page, a refusal) the link shows in the side panel to copy by hand.
    function copyLink(button) {
      const url = options.share.link(state.choice);
      const shown = () => { state.link = url; state.selected = null; state.pin = null; applyView(); };
      if (!navigator.clipboard) return shown();
      navigator.clipboard.writeText(url).then(() => flash(button, ui.copied), (err) => {
        console.error("wiring plan: copying the link failed", err);
        shown();
      });
    }

    function saveImage(button) {
      if (state.selected || state.pin) select(null);
      button.disabled = true;
      button.textContent = ui.saving;
      const background = getComputedStyle(stage).backgroundColor;
      root.WiringExport.savePng(world, fitBounds(), background, options.share.fileName(state.choice))
        .catch((err) => {
          console.error("wiring plan: saving the image failed", err);
          return ui.imageFailed;
        })
        .then((failed) => {
          button.disabled = false;
          button.textContent = ui.saveImage;
          if (failed) flash(button, failed);
        });
    }

    // The routed bounds cover parts and wires; captions sit outside them, the title block below.
    function fitBounds() {
      const b = state.routed.bounds;
      const titleEnd = b.x0 + root.WiringRender.titleWidthMm(state.title);
      return { x0: b.x0 - CAPTION_PAD_MM, y0: b.y0 - CAPTION_PAD_MM, x1: Math.max(b.x1, titleEnd), y1: b.y1 + TITLE_PAD_MM };
    }

    // A group with "when" only applies to some builds, such as charging to the battery builds. A
    // "one" group left with a single option in this build has nothing to choose and stays hidden.
    function shownGroups() {
      return data.groups.filter((group) => R.matches(group.when, state.choice) &&
        (group.kind !== "one" || shownOptions(group).length > 1));
    }

    function shownOptions(group) {
      return group.options.filter((option) => (!option.hidden || isOn(group, option)) && R.matches(option.when, state.choice));
    }

    function buildName() {
      const names = [];
      for (const group of shownGroups()) {
        for (const option of group.options) {
          if (!option.quiet && isOn(group, option)) names.push(t(option.name));
        }
      }
      return names.join(" + ");
    }

    function draw(refit) {
      state.routed = R.layout(data, state.choice);
      const meta = {
        title: fill(ui.planTitle, { build: buildName() }),
      };
      state.title = meta.title;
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
      keepFocus(box, () => {
        renderBar();
        renderSide();
      });
    }

    function setChoice(change) {
      state.choice = validChoice(data, { ...state.choice, ...change });
      state.link = null;
      if (options.onChoice) options.onChoice({ ...state.choice });
      draw(true);
    }

    function renderBar() {
      bar.replaceChildren(...shownGroups().map((group) => h("div", { class: group.experimental ? "wp-group wp-group-exp" : "wp-group", role: "group", "aria-label": t(group.title) },
        h("span", { class: "wp-group-t" }, t(group.title)),
        h("div", { class: "wp-seg" }, shownOptions(group).map((option) => optionButton(group, option))))));
    }

    // A "hidden" option (a build still in the works) shows only while a link has chosen it.
    function isOn(group, option) {
      return group.kind === "one" ? R.activeOption(group, state.choice) === option.id : !!state.choice[option.id];
    }

    function optionButton(group, option) {
      const one = group.kind === "one";
      const on = isOn(group, option);
      const change = one ? { [group.id]: option.id } : { [option.id]: !on };
      return h("button", { type: "button", "aria-pressed": String(on), "data-key": `opt-${option.id}`, on: { click: () => setChoice(change) } }, t(option.name));
    }

    function renderSide() {
      const layers = h("div", { class: "wp-layers", role: "group", "aria-label": ui.layers },
        data.layers.map((layer) => h("button", {
          type: "button", class: "wp-chip", "aria-pressed": String(!state.hidden.has(layer.id)), "data-key": `layer-${layer.id}`,
          on: { click: () => { toggleLayer(layer.id); } },
        }, t(layer.name))));
      const pinBack = () => { state.pin = null; applyView(); };
      const body = state.selected ? netDetail(state.routed.nets.find((n) => n.net.id === state.selected))
        : state.pin ? pinDetail(data, state.pin, t, ui, pinBack) : overview();
      const link = state.link ? [h("h3", {}, ui.linkHere), h("input", { class: "wp-link", readonly: "", value: state.link })] : [];
      side.replaceChildren(...(shareRow ? [shareRow] : []), ...link, h("h3", {}, ui.layers), layers, ...body);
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
        h("button", { type: "button", class: "wp-row", "data-key": `net-${n.net.id}`, on: { click: () => select(n.net.id) } },
          swatch(n.net),
          h("span", { class: "wp-row-n" }, t(n.net.name)),
          h("span", { class: "wp-row-e" }, endsLine(n)))));
      return [h("p", { class: "wp-hint" }, ui.hint), h("h3", {}, ui.connections), h("ul", { class: "wp-list" }, rows),
        h("h3", {}, ui.careful), notesList()];
    }

    function notesList() {
      const notes = [...((state.routed.experimental || {}).notes || [])];
      // A part note with "when" shows only where it holds, the distribution variant in effect included.
      const shown = { ...state.choice, dist: (state.routed.experimental || {}).variant || "nodist" };
      for (const placed of state.routed.parts) {
        for (const note of placed.part.notes || []) if (R.matches(note.when, shown)) notes.push(note);
      }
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
        h("button", { type: "button", class: "wp-back", "data-key": "back", on: { click: () => select(null) } }, `← ${ui.back}`),
        h("h3", { class: "wp-net-t" }, swatch(n.net), t(n.net.name)),
        volt, h("p", { class: "wp-sub-t" }, ui.ends), h("ul", { class: "wp-ends" }, ends),
        n.net.note ? h("p", { class: "wp-note wp-info-n" }, t(n.net.note)) : null,
      ];
    }

    function select(id) {
      state.selected = state.selected === id ? null : id;
      state.pin = null;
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
      if (id) return select(id);
      const pinEl = event.target.closest("[data-pin]");
      const [partId, pinId] = pinEl ? pinEl.dataset.pin.split(".") : [];
      const pin = partId && data.parts[partId].pins[pinId];
      if (pin && pin.info) {
        state.selected = null;
        state.pin = pinEl.dataset.pin;
        applyView();
      } else if (state.selected || state.pin) {
        select(null);
      }
    });

    // Printing shows the whole build: the paper has another size than the screen, so the drawing gets
    // a viewBox on its bounds instead of the camera's pixel transform, and gets it back afterwards.
    let screenTransform = null;
    window.addEventListener("beforeprint", () => {
      if (state.selected || state.pin) select(null);
      const b = fitBounds();
      screenTransform = world.getAttribute("transform");
      world.removeAttribute("transform");
      svg.setAttribute("viewBox", `${b.x0} ${b.y0} ${b.x1 - b.x0} ${b.y1 - b.y0}`);
    });
    window.addEventListener("afterprint", () => {
      svg.removeAttribute("viewBox");
      if (screenTransform) world.setAttribute("transform", screenTransform);
    });

    draw(true);
    return { setChoice, getChoice: () => ({ ...state.choice }) };
  }

  root.WiringPlan = { mount };
})(typeof globalThis !== "undefined" ? globalThis : this);
