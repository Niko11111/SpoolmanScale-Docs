/* Wiring plan on a docs page, in two ways:
 *
 * 1. Under the parts list's configurator: configurator.js fires "ssc:render" after every redraw,
 *    with its choice and a fresh slot element. One plan moves into that slot and follows the
 *    choice; its own menu works too and sends its choice back ("ssc:choose"), so both menus agree.
 * 2. Standalone (wiring page): a <div class="wiringplan-embed"> gets a plan with its own menu,
 *    opened on the build a ?build= link names.
 *
 * The data and part pictures sit next to this script, so the base URL comes from the script's own
 * address and works on English and German pages alike. Loaded on every page; does nothing without
 * a slot or placeholder. Needs route.js, render.js, view.js and wiringplan.js loaded first.
 */
(function () {
  "use strict";

  const SCRIPT_URL = document.currentScript ? document.currentScript.src : "";
  const BASE = SCRIPT_URL.slice(0, SCRIPT_URL.lastIndexOf("/") + 1);
  const RENDER_EVENT = "ssc:render";
  // The plan's menu tells the configurator; configurator.js listens.
  const CHOOSE_EVENT = "ssc:choose";
  const BUILD_PARAM = "build";
  const COLOURS_PARAM = "colours";
  // First token of a build link, the same as the parts list's links.
  const LINK_VERSION = "v1";
  // Both pages with a plan sit in build/, so the wiring page is a sibling of the parts list.
  const WIRING_PAGE = "../wiring/";
  const PLAN_ANCHOR = "#plan";
  // The configurator's USB options, which are also two of the plan's power options.
  const USB_OPTIONS = ["solder", "pigtail"];

  // Shown above a plan opened from a link that names an option the plan no longer has.
  const STALE_LINK = {
    de: "Dieser Link stammt von einem älteren Plan. Ein Teil darin gibt es nicht mehr; an seiner Stelle zeigt der Plan den Standard.",
    en: "This link comes from an older plan. A part in it no longer exists; the plan shows the default in its place.",
  };

  const FAILED = {
    load: {
      de: "Der Verkabelungsplan konnte nicht geladen werden ({reason}). Bitte die Seite neu laden.",
      en: "The wiring plan could not be loaded ({reason}). Please reload the page.",
    },
    draw: {
      de: "Der Verkabelungsplan konnte nicht gezeichnet werden ({reason}). Bitte die Seite neu laden.",
      en: "The wiring plan could not be drawn ({reason}). Please reload the page.",
    },
  };

  let dataPromise = null;
  // The plan under the configurator: its element, its handle, the configurator choice it last saw,
  // and whether a change from the configurator is being applied (then the plan must not echo it).
  const linked = { host: null, plan: null, lastSeen: null, applying: false };

  function pageLang() {
    return (document.documentElement.lang || "en").toLowerCase().startsWith("de") ? "de" : "en";
  }

  function fetchJson(name) {
    return fetch(BASE + name).then((response) => {
      if (!response.ok) throw new Error(name + ": HTTP " + response.status);
      return response.json();
    });
  }

  // wiring.json with the experimental distribution variants (distribution.json) merged in.
  function loadData() {
    if (!dataPromise) {
      const variants = fetchJson("distribution.json").catch((err) => {
        console.error("wiring plan: loading distribution.json failed, the plan shows without the experimental distribution", err);
        return null;
      });
      dataPromise = Promise.all([fetchJson("wiring.json"), variants])
        .then(([plan, variants]) => window.WiringDistribute.merge(plan, variants));
    }
    return dataPromise;
  }

  // kind: "load" (wiring.json did not arrive) or "draw" (the plan code failed on it).
  function showError(el, kind, err) {
    console.error(kind === "load" ? "wiring plan: loading wiring.json failed" : "wiring plan: drawing failed", err);
    el.textContent = FAILED[kind][pageLang()].replace("{reason}", err.message);
  }

  // Runs one plan's drawing; a failure shows in that plan's place only.
  function drawInto(el, draw) {
    try {
      draw();
    } catch (err) {
      showError(el, "draw", err);
    }
  }

  // The configurator's groups in the plan's words: its "usb" is the plan's "power". The plan knows more
  // (battery boards, charging); those stay plan-only and never reach the configurator.
  function planChoice(choice) {
    const mapped = { reader: choice.reader, adc: choice.adc, power: choice.usb, climate: !!choice.climate, speaker: !!choice.speaker };
    if (choice.bus) mapped.bus = choice.bus;
    if (choice.dist) mapped.dist = choice.dist;
    return mapped;
  }

  function configuratorChoice(choice) {
    const mapped = { reader: choice.reader, adc: choice.adc, bus: choice.bus, dist: choice.dist, climate: !!choice.climate, speaker: !!choice.speaker };
    if (USB_OPTIONS.includes(choice.power)) mapped.usb = choice.power;
    return mapped;
  }

  // Only what the configurator changed since its last redraw goes to the plan, so a battery picked
  // in the plan survives a change of reader above.
  function changedSince(previous, next) {
    const change = {};
    for (const [key, value] of Object.entries(next)) if (!previous || previous[key] !== value) change[key] = value;
    return change;
  }

  // The plan's own menu chose: tell the configurator, which redraws and fires RENDER_EVENT again.
  function onPlanChoice(choice, colours) {
    if (linked.applying) return;
    coloursInAddress(colours);
    const back = configuratorChoice(choice);
    // The plan already shows this; mark it seen so the configurator's echo does not redraw it again.
    linked.lastSeen = Object.assign({}, linked.lastSeen, planChoice(Object.assign({ usb: linked.lastSeen && linked.lastSeen.power }, back)));
    document.dispatchEvent(new CustomEvent(CHOOSE_EVENT, { detail: { choice: back } }));
  }

  function onLinkedColours(colours) {
    coloursInAddress(colours);
    document.dispatchEvent(new CustomEvent("ssc:colours"));
  }

  function showLinked(slot, choice, data) {
    if (!linked.host) linked.host = document.createElement("div");
    slot.append(linked.host);
    const wanted = planChoice(choice);
    if (!linked.plan) {
      linked.plan = window.WiringPlan.mount(linked.host, { data, base: BASE, lang: pageLang(), choice: wanted, colours: coloursFromLink(), onColours: onLinkedColours, onChoice: onPlanChoice, share: share(data) });
    } else {
      const change = changedSince(linked.lastSeen, wanted);
      if (Object.keys(change).length) {
        linked.applying = true;
        try {
          linked.plan.setChoice(change);
        } finally {
          linked.applying = false;
        }
      }
    }
    linked.plan.setColours(coloursFromLink());
    coloursInAddress(linked.plan.getColours());
    linked.lastSeen = wanted;
  }

  function onConfiguratorRender(event) {
    const slot = event.detail && event.detail.slot;
    if (!slot) return;
    loadData().then(
      (data) => {
        // The configurator may have redrawn again meanwhile; only its newest slot is on the page.
        if (slot.isConnected) drawInto(slot, () => showLinked(slot, event.detail.choice, data));
      },
      (err) => showError(slot, "load", err));
  }

  // A build link from the parts list (?build=v1.eu.pn532.nau...) names option ids; the plan on the
  // wiring page opens with that build. Its "usb" options are the plan's "power" options by id.
  // A renamed option reaches its new id through linkAliases. A link may also carry ids only the
  // parts list knows (eu, ...), so an unknown id alone does not make it stale: only a retired one does.
  function rawLinkTokens() {
    const param = new URLSearchParams(location.search).get(BUILD_PARAM);
    return param ? param.split(".") : null;
  }

  function isStaleLink(data) {
    const tokens = rawLinkTokens();
    return !!tokens && tokens.some((tok) => (data.linkRetired || []).includes(tok));
  }

  function choiceFromLink(data) {
    const raw = rawLinkTokens();
    if (!raw) return null;
    const tokens = raw.map((tok) => (data.linkAliases || {})[tok] || tok);
    const choice = {};
    for (const group of data.groups) {
      for (const option of group.options) {
        if (group.kind === "many") choice[option.id] = tokens.includes(option.id);
        else if (tokens.includes(option.id)) choice[group.id] = option.id;
      }
    }
    return choice;
  }

  // The plan's choice as link tokens, the reverse of choiceFromLink: one token per option in effect,
  // groups that do not apply to this build and "quiet" options (distribution off) left out.
  function linkTokens(data, choice) {
    const R = window.WiringRoute;
    const tokens = [LINK_VERSION];
    for (const group of data.groups.filter((g) => R.matches(g.when, choice))) {
      for (const option of group.options) {
        const on = group.kind === "one" ? R.activeOption(group, choice) === option.id : !!choice[option.id];
        if (on && !option.quiet) tokens.push(option.id);
      }
    }
    return tokens.join(".");
  }

  // Compact optional overrides, for example ?colours=v5:1e88e5,gnd:ffffff.
  // The plan filters unknown/inactive nets and colours equal to the current build's defaults.
  function coloursFromLink() {
    const value = new URLSearchParams(location.search).get(COLOURS_PARAM) || "";
    return Object.fromEntries(value.split(",").flatMap((entry) => {
      const match = /^([a-z0-9_~-]+):([0-9a-f]{6})$/i.exec(entry);
      return match ? [[match[1], "#" + match[2].toLowerCase()]] : [];
    }));
  }

  function writeColours(url, colours) {
    const value = Object.entries(colours).sort(([a], [b]) => a.localeCompare(b))
      .map(([id, colour]) => `${id}:${colour.slice(1)}`).join(",");
    if (value) url.searchParams.set(COLOURS_PARAM, value);
    else url.searchParams.delete(COLOURS_PARAM);
  }

  function coloursInAddress(colours) {
    const url = new URL(location.href);
    writeColours(url, colours);
    if (url.href !== location.href) history.replaceState(history.state, "", url.href);
    // Keep the parts list's language links in sync without rebuilding its controls.
    document.querySelectorAll("a.md-select__link[hreflang]").forEach((link) => {
      const translated = new URL(link.href, location.href);
      translated.search = url.search;
      link.href = translated.href;
    });
  }

  // A link that opens the wiring page on exactly this plan, battery and distribution included.
  function share(data) {
    return {
      link: (choice, colours) => {
        const url = new URL(WIRING_PAGE, location.href);
        url.search = new URLSearchParams({ [BUILD_PARAM]: linkTokens(data, choice) }).toString();
        writeColours(url, colours);
        url.hash = PLAN_ANCHOR;
        return url.href;
      },
      fileName: (choice) => "spoolmanscale-wiring-" + linkTokens(data, choice).replace(/\./g, "-") + ".png",
    };
  }

  // On the wiring page the address follows the plan's menu, so reloading or copying it keeps the build.
  function followInAddress(data, choice, colours) {
    const url = new URL(location.href);
    url.searchParams.set(BUILD_PARAM, linkTokens(data, choice));
    writeColours(url, colours);
    history.replaceState(history.state, "", url.href);
  }

  function mountWithNotice(el, data) {
    const plan = window.WiringPlan.mount(el, {
      data, base: BASE, lang: pageLang(), choice: choiceFromLink(data) || {},
      colours: coloursFromLink(), onColours: coloursInAddress,
      share: share(data), onChoice: (choice, colours) => followInAddress(data, choice, colours),
    });
    coloursInAddress(plan.getColours());
    window.addEventListener("popstate", () => {
      const colours = coloursFromLink();
      plan.setChoice(choiceFromLink(data) || window.WiringRoute.defaultChoice(data), false);
      plan.setColours(colours);
      coloursInAddress(plan.getColours());
    });
    if (isStaleLink(data)) {
      const note = document.createElement("p");
      note.className = "wp-stale";
      note.textContent = STALE_LINK[pageLang()];
      el.prepend(note);
    }
  }

  function mountStandalone() {
    const placeholders = document.querySelectorAll(".wiringplan-embed");
    if (!placeholders.length) return;
    loadData().then(
      (data) => placeholders.forEach((el) => drawInto(el, () =>
        mountWithNotice(el, data))),
      (err) => placeholders.forEach((el) => showError(el, "load", err)));
  }

  // The plan's whole choice for this list choice: a battery picked in the plan's own menu is not in
  // the list's choice and stays as the plan shows it.
  function effectiveChoice(choice) {
    const own = linked.plan ? linked.plan.getChoice() : {};
    const mapped = Object.assign({}, own, planChoice(choice));
    if (own.power && !USB_OPTIONS.includes(own.power)) mapped.power = own.power;
    return mapped;
  }

  // The configurator counts Qwiic cables in the same data and under the same choice mapping.
  window.WiringEmbed = { loadData, planChoice, effectiveChoice };

  document.addEventListener(RENDER_EVENT, onConfiguratorRender);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountStandalone);
  else mountStandalone();
})();
