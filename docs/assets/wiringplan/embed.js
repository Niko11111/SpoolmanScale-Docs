/* Wiring plan on a docs page, in two ways:
 *
 * 1. Under the parts list's configurator: configurator.js fires "ssc:render" after every redraw,
 *    with its choice and a fresh slot element. One plan, without a menu of its own, moves into
 *    that slot and follows the choice, so the page has one menu and one plan.
 * 2. Standalone: a <div class="wiringplan-embed"> gets a plan with its own menu.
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
  // The plan under the configurator: its element, its handle and the choice it shows.
  const linked = { host: null, plan: null, shown: "" };

  function pageLang() {
    return (document.documentElement.lang || "en").toLowerCase().startsWith("de") ? "de" : "en";
  }

  function loadData() {
    if (!dataPromise) {
      dataPromise = fetch(BASE + "wiring.json").then((response) => {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      });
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

  // The configurator's choice in the plan's words. Its "usb" group is the plan's "power"; groups the
  // configurator does not have yet (such as "bus") keep the plan's default.
  function planChoice(choice) {
    const mapped = { reader: choice.reader, adc: choice.adc, power: choice.usb, climate: !!choice.climate, speaker: !!choice.speaker };
    if (choice.bus) mapped.bus = choice.bus;
    return mapped;
  }

  function showLinked(slot, choice, data) {
    if (!linked.host) linked.host = document.createElement("div");
    slot.append(linked.host);
    const wanted = planChoice(choice);
    const key = JSON.stringify(wanted);
    if (!linked.plan) {
      linked.plan = window.WiringPlan.mount(linked.host, { data, base: BASE, lang: pageLang(), choice: wanted, menu: false });
    } else if (key !== linked.shown) {
      linked.plan.setChoice(wanted);
    }
    linked.shown = key;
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

  function mountStandalone() {
    const placeholders = document.querySelectorAll(".wiringplan-embed");
    if (!placeholders.length) return;
    loadData().then(
      (data) => placeholders.forEach((el) => drawInto(el, () => window.WiringPlan.mount(el, { data, base: BASE, lang: pageLang() }))),
      (err) => placeholders.forEach((el) => showError(el, "load", err)));
  }

  document.addEventListener(RENDER_EVENT, onConfiguratorRender);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountStandalone);
  else mountStandalone();
})();
