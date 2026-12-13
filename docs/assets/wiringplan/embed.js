/* Wiring plan on a docs page: mounts the plan into every <div class="wiringplan-embed">.
 * The data and part pictures sit next to this script, so the base URL comes from the script's own
 * address and works on English and German pages alike. Loaded on every page; does nothing without
 * a placeholder. Needs route.js, render.js, view.js and wiringplan.js loaded first.
 */
(function () {
  "use strict";

  const SCRIPT_URL = document.currentScript ? document.currentScript.src : "";
  const BASE = SCRIPT_URL.slice(0, SCRIPT_URL.lastIndexOf("/") + 1);

  const FAILED = {
    de: "Der Verkabelungsplan konnte nicht geladen werden ({reason}). Seite neu laden oder die Tabellen unten nutzen.",
    en: "The wiring plan could not be loaded ({reason}). Reload the page or use the tables below.",
  };

  function pageLang() {
    return (document.documentElement.lang || "en").toLowerCase().startsWith("de") ? "de" : "en";
  }

  function mountAll(data) {
    for (const el of document.querySelectorAll(".wiringplan-embed")) {
      el.textContent = "";
      window.WiringPlan.mount(el, { data, base: BASE, lang: pageLang() });
    }
  }

  function showError(err) {
    console.error("wiring plan: loading wiring.json failed", err);
    for (const el of document.querySelectorAll(".wiringplan-embed")) {
      el.textContent = FAILED[pageLang()].replace("{reason}", err.message);
    }
  }

  function init() {
    if (!document.querySelector(".wiringplan-embed")) return;
    fetch(BASE + "wiring.json")
      .then((response) => {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      })
      .then(mountAll)
      .catch(showError);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
