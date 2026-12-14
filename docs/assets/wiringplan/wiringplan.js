/* Wiring plan: the interactive part. WiringPlan.mount(element, options) draws the choice of parts on
 * top, the plan in the middle and, beside it, the layer switches and either the list of connections
 * of this build or, after a tap on a wire or pin, everything about that one net.
 *
 * options: data (wiring.json, parsed), base (URL of the folder with parts/), lang ("de" or "en"),
 * choice (optional start choice, same shape as the configurator's), onChoice(choice) (optional),
 * colours (optional net-id to hex map), onColours(colours) (optional URL update callback),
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

  const COLOURS = [
    ["#e53935", "Red", "Rot"], ["#212121", "Black", "Schwarz"],
    ["#ffffff", "White", "Weiß"], ["#fdd835", "Yellow", "Gelb"],
    ["#43a047", "Green", "Grün"], ["#1e88e5", "Blue", "Blau"],
    ["#fb8c00", "Orange", "Orange"], ["#8e24aa", "Purple", "Violett"],
    ["#795548", "Brown", "Braun"], ["#757575", "Grey", "Grau"],
    ["#ec407a", "Pink", "Rosa"], ["#00acc1", "Turquoise", "Türkis"],
  ];

  const UI = {
    de: {
      colour: "Kabelfarbe: {net}", resetColour: "Originalfarbe", closeColours: "Schließen",
      colourHint: "Kabelfarben können abweichen; klicke auf einen Farbpunkt, um sie an deine Kabel anzupassen und deinen Aufbau leichter verständlich zu machen.",
      title: "Verkabelung", zoomIn: "Vergrößern", zoomOut: "Verkleinern", fit: "Einpassen", layers: "Ebenen",
      connections: "Deine Verbindungen", careful: "Darauf achten", back: "Alle Verbindungen", testing: "wird geprüft",
      hint: "Leitung oder Pin antippen für Details. Rot umrandete Pins bleiben frei. Ziehen verschiebt, Strg/Cmd und Mausrad zoomen, am Handy zwei Finger.",
      planTitle: "SpoolmanScale, Verkabelung: {build}",
      testingNote: "{pin}: wird gerade geprüft.", ends: "Anschlüsse", volt: "Spannung",
      customColours: "Mit eigenen Farben", originalColours: "Mit Originalfarben",
      copyLink: "Link kopieren", copied: "Link kopiert", linkHere: "Link zu diesem Plan:",
      saveImage: "Als Bild speichern", saving: "Bild wird erstellt", imageFailed: "Bild fehlgeschlagen",
    },
    en: {
      colour: "Wire colour: {net}", resetColour: "Original colour", closeColours: "Close",
      colourHint: "Cable colours vary; click a coloured circle to match your wires to make your build easier to understand.",
      title: "Wiring", zoomIn: "Zoom in", zoomOut: "Zoom out", fit: "Fit", layers: "Layers",
      connections: "Your connections", careful: "Watch out", back: "All connections", testing: "being checked",
      hint: "Tap a wire or pin for details. Pins ringed in red stay free. Drag to pan, Ctrl/Cmd and wheel to zoom, two fingers on a phone.",
      planTitle: "SpoolmanScale wiring: {build}",
      testingNote: "{pin}: being checked.", ends: "Connections", volt: "Voltage",
      customColours: "With custom colours", originalColours: "With original colours",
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
    const state = { choice: validChoice(data, options.choice || {}), hidden: new Set(), selected: null, pin: null, palette: null, colours: options.colours || {}, routed: null, title: "", link: null };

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
    const shareControls = [];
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

    // Keep these controls mounted while the connection panel redraws.
    function shareButtons() {
      if (!options.share) return null;
      const action = (label, run) => {
        const main = h("button", { type: "button" }, label);
        const panel = h("div", { class: "wp-share-options", hidden: true, role: "group", "aria-label": label });
        const close = () => { closeShareMenus(); main.focus(); };
        for (const [text, custom] of [[ui.customColours, true], [ui.originalColours, false]]) {
          panel.append(h("button", { type: "button", on: { click: () => { close(); run(main, custom); } } }, text));
        }
        const open = () => {
          if (!Object.keys(state.colours).length || main.disabled) return;
          closeShareMenus();
          panel.hidden = false;
          main.setAttribute("aria-expanded", "true");
        };
        main.addEventListener("click", () => {
          if (!Object.keys(state.colours).length) return run(main, false);
          open();
        });
        shareControls.push({ main, panel });
        const action = h("div", { class: "wp-share-action", on: {
          pointerenter: (event) => { if (event.pointerType === "mouse") open(); },
          pointerleave: (event) => { if (event.pointerType === "mouse") closeShareMenus(); },
          focusin: (event) => { if (!action.contains(event.relatedTarget)) open(); },
          focusout: (event) => { if (!action.contains(event.relatedTarget)) closeShareMenus(); },
          keydown: (event) => {
            if (event.key === "Escape") { event.preventDefault(); close(); }
          },
        } }, main, panel);
        return action;
      };
      return h("div", { class: "wp-share" }, action(ui.copyLink, copyLink), action(ui.saveImage, saveImage));
    }

    function closeShareMenus() {
      for (const { main, panel } of shareControls) {
        panel.hidden = true;
        if (main.hasAttribute("aria-expanded")) main.setAttribute("aria-expanded", "false");
      }
    }

    function updateShareButtons() {
      const custom = Object.keys(state.colours).length > 0;
      for (const { main, panel } of shareControls) {
        if (custom) main.setAttribute("aria-expanded", String(!panel.hidden));
        else { panel.hidden = true; main.removeAttribute("aria-expanded"); }
      }
    }

    function flash(button, text) {
      const before = button.dataset.label || button.textContent;
      button.dataset.label = before;
      button.textContent = text;
      setTimeout(() => { button.textContent = before; }, FLASH_MS);
    }

    // Without clipboard access (an http page, a refusal) the link shows in the side panel to copy by hand.
    function copyLink(button, custom) {
      const url = options.share.link(state.choice, custom ? { ...state.colours } : {});
      const shown = () => { state.link = url; state.selected = null; state.pin = null; applyView(); };
      if (!navigator.clipboard) return shown();
      navigator.clipboard.writeText(url).then(() => flash(button, ui.copied), (err) => {
        console.error("wiring plan: copying the link failed", err);
        shown();
      });
    }

    function saveImage(button, custom) {
      if (state.selected || state.pin) select(null);
      button.disabled = true;
      button.textContent = ui.saving;
      const background = getComputedStyle(stage).backgroundColor;
      const originals = custom ? {} : Object.fromEntries(R.layout(data, state.choice).nets.map(({ net }) => [net.id, net.color]));
      const name = options.share.fileName(state.choice);
      const fileName = custom ? name.replace(/\.png$/i, "-custom-colours.png") : name;
      root.WiringExport.savePng(world, fitBounds(), background, fileName, originals)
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
      // Only visible nets with a valid, non-default colour belong in the URL.
      state.colours = Object.fromEntries(state.routed.nets.flatMap(({ net }) => {
        const colour = state.colours[net.id];
        return typeof colour === "string" && /^#[0-9a-f]{6}$/i.test(colour) && colour.toLowerCase() !== net.color.toLowerCase()
          ? [[net.id, colour.toLowerCase()]] : [];
      }));
      state.routed.nets = state.routed.nets.map((n) => ({ ...n, net: {
        ...n.net, color: state.colours[n.net.id] || n.net.color,
      } }));
      if (!state.routed.nets.some((n) => n.net.id === state.palette)) state.palette = null;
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
      updateShareButtons();
      for (const el of world.querySelectorAll("[data-layer]")) el.style.display = state.hidden.has(el.dataset.layer) ? "none" : "";
      box.classList.toggle("wp-has-sel", !!state.selected);
      for (const el of world.querySelectorAll(".wp-net")) el.classList.toggle("wp-sel", el.dataset.net === state.selected);
      keepFocus(box, () => {
        renderBar();
        renderSide();
      });
    }

    function setChoice(change, notify = true) {
      state.choice = validChoice(data, { ...state.choice, ...change });
      state.link = null;
      draw(true);
      if (notify && options.onChoice) options.onChoice({ ...state.choice }, { ...state.colours });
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
      return h("span", { class: "wp-sw", style: `--c:${net.color}`, "aria-hidden": "true" });
    }

    function colourButton(net) {
      const label = fill(ui.colour, { net: t(net.name) });
      return h("button", {
        type: "button", class: "wp-colour-button", "data-key": `colour-${net.id}`,
        "aria-label": label, title: label, "aria-expanded": String(state.palette === net.id),
        on: { click: () => { state.palette = state.palette === net.id ? null : net.id; applyView(); } },
      }, swatch(net));
    }

    function setColour(net, colour) {
      closeShareMenus();
      if (colour) state.colours[net.id] = colour;
      else delete state.colours[net.id];
      state.link = null;
      draw(false);
      if (options.onColours) options.onColours({ ...state.colours });
    }

    function colourPalette(net) {
      if (state.palette !== net.id) return null;
      const close = () => {
        state.palette = null;
        applyView();
        side.querySelector(`[data-key="colour-${CSS.escape(net.id)}"]`)?.focus();
      };
      return h("div", {
        class: "wp-colour-palette", role: "group", "aria-label": fill(ui.colour, { net: t(net.name) }),
        on: { keydown: (event) => { if (event.key === "Escape") { event.preventDefault(); close(); } } },
      }, h("p", { class: "wp-colour-title" }, fill(ui.colour, { net: t(net.name) })),
      h("div", { class: "wp-colour-options" }, COLOURS.map(([hex, en, de]) =>
        h("button", {
          type: "button", class: "wp-colour-option", "data-key": `colour-${net.id}-${hex.slice(1)}`,
          "aria-pressed": String(net.color.toLowerCase() === hex),
          on: { click: () => setColour(net, hex) },
        }, swatch({ color: hex }), lang === "de" ? de : en))),
      h("div", { class: "wp-colour-actions" },
        h("button", { type: "button", "data-key": `reset-${net.id}`, on: { click: () => setColour(net, null) } }, ui.resetColour),
        h("button", { type: "button", on: { click: close } }, ui.closeColours)));
    }

    function overview() {
      const rows = state.routed.nets.map((n) => h("li", {},
        h("div", { class: "wp-connection" }, colourButton(n.net),
          h("button", { type: "button", class: "wp-row", "data-key": `net-${n.net.id}`, on: { click: () => select(n.net.id) } },
            h("span", { class: "wp-row-n" }, t(n.net.name)),
            h("span", { class: "wp-row-e" }, endsLine(n)))), colourPalette(n.net)));
      return [h("p", { class: "wp-hint" }, ui.hint), h("p", { class: "wp-hint" }, ui.colourHint), h("h3", {}, ui.connections), h("ul", { class: "wp-list" }, rows),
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
        h("h3", { class: "wp-net-t" }, colourButton(n.net), t(n.net.name)),
        colourPalette(n.net), h("p", { class: "wp-hint" }, ui.colourHint), volt, h("p", { class: "wp-sub-t" }, ui.ends), h("ul", { class: "wp-ends" }, ends),
        n.net.note ? h("p", { class: "wp-note wp-info-n" }, t(n.net.note)) : null,
      ];
    }

    function select(id) {
      state.selected = state.selected === id ? null : id;
      state.pin = null;
      state.palette = null;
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

    box.addEventListener("click", (event) => {
      if (!event.target.closest(".wp-share-action")) closeShareMenus();
    });
    draw(true);
    return {
      setChoice, getChoice: () => ({ ...state.choice }), getColours: () => ({ ...state.colours }),
      setColours: (colours) => { state.colours = colours; state.link = null; draw(false); },
    };
  }

  root.WiringPlan = { mount };
})(typeof globalThis !== "undefined" ? globalThis : this);
