/* "Select your build" on the parts list.
 *
 * Reads parts.json next to this file and draws, into <div id="configurator">,
 * a choice per group (reader, weighing, USB-C, extras, supplies) with a live
 * list and price on the side. "Show my build list" turns it into what you take
 * to the workbench: the order by shop with parcel count, the wiring and the
 * build steps that apply. The wiring is the interactive plan of
 * wiringplan/embed.js, which follows this choice (event "ssc:render"); the old
 * pin rows come back with "wiringRows": true in parts.json.
 *
 * The list view's address carries the choice as ?build=v1.eu.pn532.nau...
 * A query, not a hash: Material rewrites the hash to the section in view while
 * scrolling. The leading version and the aliases in parts.json keep old links
 * honest: a link with an id this list no longer knows opens the choosing view
 * with a notice instead of quietly showing a different build.
 *
 * parts.json is also what hooks/parts.py builds the parts table from, so every
 * price, link and text lives there once. price() here must match amount() in
 * the hook: the missing currency is converted at usdPerEur and rounded up.
 * Currency follows the region (EU: euros), texts follow <html lang>.
 */
(function () {
  const SCRIPT_SRC = document.currentScript ? document.currentScript.src : "";
  const ASSETS = SCRIPT_SRC.replace(/configurator\.js.*$/, "");
  const REGION_KEY = "ss-region";
  const BUILD_PARAM = "build";
  const ANCHOR = "select-your-build";
  // After every redraw: tells wiringplan/embed.js the choice and where the plan goes.
  const RENDER_EVENT = "ssc:render";
  // The plan's own menu chose something: take it over (wiringplan/embed.js fires it).
  const CHOOSE_EVENT = "ssc:choose";
  // Guards the round-up against float noise such as 4 * 1.17 = 4.680000000000001.
  const ROUND_EPSILON = 1e-9;

  const UI = {
    en: {
      intro: "Pick a reader, a way to weigh and what else you want. The list shows only what your scale needs and what it roughly costs. At the end you get your shopping list by shop, your wiring and your build steps.",
      regionLabel: "Where you order from", eu: "EU", world: "US and other",
      yourBuild: "Your build", yourScale: "Your scale", supplies: "Supplies and tools",
      from: "from ", priceNote: "Cheapest shop we know per part, {asOf}, without shipping and import duty.",
      euTitle: "Ordering to the EU:",
      euBase: "parcels from China pay the new EU duty on top, AliExpress adds the VAT at checkout. Order from as few shops as you can.",
      euPn7160: " The PN7160 with two cables from Elechouse came to {total} delivered instead of {goods}.",
      deliveredTag: "About {total} delivered to the EU",
      show: "Show my build list", back: "Change choices", listTitle: "Your build list",
      draftTitle: "Work in progress.",
      draft: "This configurator is new. The shops are a suggestion, not the best choice for your country. Check prices, shipping, minimum order values and customs yourself before you order.",
      stale: "This link comes from an older parts list. Please check your choices.",
      summary: "Your scale from {scale}{supplies}. {parcels} from {shops}.",
      suppliesPart: ", supplies and tools {sum}",
      copy: "Copy link to this build", copied: "Link copied", print: "Print or save as PDF", printing: "Preparing the PDF…", printLink: "This build online:",
      order: "1. Order", orderNote: "One card per shop. Every AliExpress seller ships its own parcel; from outside the EU each parcel can bring its own customs fee.",
      wire: "2. Wire it", build: "3. Build it", subtotal: "Subtotal", testing: "being tested", to: "to",
      harness: "The plan below draws every wire of this build: from which socket and pin to which part. Tap a wire to see both ends.",
      stepLink: "Build guide", local: "local",
      planTitle: "Your wiring plan", planHint: "Follows your choice above, and what you pick here changes the list too. Tap a wire or pin for details.",
      need: "{n} needed plus {spare} spare", variant: 'variant "{v}"', pack: "pack of {n}", shipping: "incl. about {price} shipping", billedUsd: "billed in dollars: {price}",
      parcels: (n) => n === 1 ? "1 parcel" : n + " parcels",
      shops: (n) => n === 1 ? "1 shop" : n + " shops",
      sellers: (n) => (n === 1 ? "1 seller" : n + " sellers") + ", " + (n === 1 ? "1 parcel" : n + " parcels"),
      failed: "The configurator could not load. The full list below still applies.",
    },
    de: {
      intro: "Wähle einen Reader, eine Art zu wiegen und was du sonst willst. Die Liste zeigt nur, was deine Waage braucht und was es ungefähr kostet. Am Ende bekommst du deine Einkaufsliste je Shop, deine Verkabelung und deine Bauschritte.",
      regionLabel: "Wohin du bestellst", eu: "EU", world: "USA und andere",
      yourBuild: "Deine Waage", yourScale: "Deine Waage", supplies: "Zubehör und Werkzeug",
      from: "ab ", priceNote: "Günstigster Shop, den wir je Teil kennen, Stand {asOf}, ohne Versand und Einfuhrzoll.",
      euTitle: "Bestellen in die EU:",
      euBase: "Auf Pakete aus China kommt der neue EU-Zoll, die Mehrwertsteuer schlägt AliExpress schon an der Kasse auf. Bestell bei so wenigen Shops wie möglich.",
      euPn7160: " Der PN7160 mit zwei Kabeln von Elechouse kostete geliefert {total} statt {goods}.",
      deliveredTag: "In die EU geliefert rund {total}",
      show: "Meine Bauliste zeigen", back: "Auswahl ändern", listTitle: "Deine Bauliste",
      draftTitle: "Noch im Aufbau.",
      draft: "Dieser Konfigurator ist neu. Die Shops sind ein Vorschlag, nicht die beste Wahl für dein Land. Prüf Preise, Versand, Mindestbestellwerte und Zoll selbst, bevor du bestellst.",
      stale: "Dieser Link stammt aus einer älteren Teileliste. Bitte prüf deine Auswahl.",
      summary: "Deine Waage ab {scale}{supplies}. {parcels} aus {shops}.",
      suppliesPart: ", Zubehör und Werkzeug {sum}",
      copy: "Link zu dieser Auswahl kopieren", copied: "Link kopiert", print: "Drucken oder als PDF sichern", printing: "PDF wird vorbereitet …", printLink: "Diese Auswahl online:",
      order: "1. Bestellen", orderNote: "Eine Karte je Shop. Jeder AliExpress-Händler schickt ein eigenes Paket; von außerhalb der EU kann jedes Paket eigene Zollgebühren bringen.",
      wire: "2. Verkabeln", build: "3. Bauen", subtotal: "Zwischensumme", testing: "wird geprüft", to: "an",
      harness: "Der Plan darunter zeichnet jede Leitung dieses Aufbaus: von welcher Buchse und welchem Pin zu welchem Teil. Tippst du eine Leitung an, siehst du beide Enden.",
      stepLink: "Bauanleitung", local: "vor Ort",
      planTitle: "Dein Verkabelungsplan", planHint: "Folgt deiner Auswahl oben, und was du hier wählst, ändert auch die Liste. Tippe eine Leitung oder einen Pin an, dann siehst du die Details.",
      need: "{n} nötig, dazu {spare} Reserve", variant: 'Variante "{v}"', pack: "{n} Stück", shipping: "inkl. ca. {price} Versand", billedUsd: "rechnet in Dollar ab: {price}",
      parcels: (n) => n === 1 ? "1 Paket" : n + " Pakete",
      shops: (n) => n === 1 ? "1 Shop" : n + " Shops",
      sellers: (n) => (n === 1 ? "1 Händler" : n + " Händler") + ", " + (n === 1 ? "1 Paket" : n + " Pakete"),
      failed: "Der Konfigurator ließ sich nicht laden. Die vollständige Liste unten gilt weiter.",
    },
  };

  let data = null;
  // wiring.json of the wiring plan, for counting Qwiic cables; null when it did not load.
  let plan = null;
  let lang = "en";
  let ui = UI.en;
  let sel = {};
  let view = "pick";
  let stale = false;
  let root = null;
  let planSlot = null;

  // ---------- small helpers ----------

  function t(value) {
    if (value === undefined || value === null) return "";
    return typeof value === "object" ? (value[lang] !== undefined ? value[lang] : value.en) : value;
  }

  function fill(template, values) {
    return template.replace(/\{(\w+)\}/g, (m, key) => (values[key] !== undefined ? values[key] : m));
  }

  function currency() {
    return sel.region === "eu" ? "eur" : "usd";
  }

  function money(value, cur) {
    if ((cur || currency()) === "usd") return "$" + value;
    return lang === "de" ? value + " €" : "€" + value;
  }

  // Every key of the condition must equal the choice; {} always matches.
  function matches(when, choice) {
    return Object.keys(when || {}).every((key) => choice[key] === when[key]);
  }

  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([key, value]) => {
      if (value === undefined || value === null || value === false) return;
      if (key.startsWith("on")) el.addEventListener(key.slice(2), value);
      else el.setAttribute(key, value === true ? "" : value);
    });
    children.flat(Infinity).forEach((child) => {
      if (child === null || child === undefined || child === "") return;
      el.append(child.nodeType ? child : document.createTextNode(child));
    });
    return el;
  }

  // ---------- prices ----------

  // Price of an offer in one currency; key "eur" or "shippingEur". Mirrors amount() in hooks/parts.py.
  function amount(offer, cur, key) {
    const eurKey = key || "eur";
    const eur = offer[eurKey];
    const usd = offer[eurKey.replace("eur", "usd").replace("Eur", "Usd")];
    const rate = data.usdPerEur;
    if (cur === "eur") return eur !== undefined ? eur : (usd === undefined ? null : Math.ceil(usd / rate - ROUND_EPSILON));
    return usd !== undefined ? usd : (eur === undefined ? null : Math.ceil(eur * rate - ROUND_EPSILON));
  }

  // The offer the configurator suggests: marked in parts.json, else the first with a price.
  function suggested(part) {
    return part.offers.find((o) => o.suggest) || part.offers.find((o) => amount(o, "usd") !== null);
  }

  function price(part) {
    const offer = suggested(part);
    const unit = amount(offer, currency()) + (amount(offer, currency(), "shippingEur") || 0);
    return unit * (part.qty || 1);
  }

  function sum(parts) {
    return parts.reduce((total, p) => total + price(p), 0);
  }

  function partNote(part) {
    const offer = suggested(part);
    const notes = [];
    if (part.need) notes.push(fill(ui.need, { n: part.need, spare: data.spareCables }));
    if (offer.variant) notes.push(fill(ui.variant, { v: offer.variant }));
    if (offer.pack) notes.push(fill(ui.pack, { n: offer.pack }));
    const ship = amount(offer, currency(), "shippingEur");
    if (ship) notes.push(fill(ui.shipping, { price: money(ship) }));
    if (offer.extra) notes.push(t(offer.extra));
    if (currency() === "eur" && data.shops[offer.shop].billsUsd) notes.push(fill(ui.billedUsd, { price: money(amount(offer, "usd"), "usd") }));
    return notes.join(", ");
  }

  // ---------- the choice ----------

  function savedRegion() {
    try { return localStorage.getItem(REGION_KEY); } catch (e) { return null; }
  }

  function saveRegion(region) {
    try { localStorage.setItem(REGION_KEY, region); } catch (e) { /* private mode */ }
  }

  // A saved choice first, then the time zone; the German page leans to the EU.
  function detectRegion() {
    const saved = savedRegion();
    if (saved === "eu" || saved === "world") return saved;
    let zone = "";
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { zone = ""; }
    if (zone.startsWith("Europe/")) return "eu";
    if (zone) return "world";
    return lang === "de" ? "eu" : "world";
  }

  function defaultChoice() {
    const choice = { region: detectRegion() };
    data.groups.forEach((group) => {
      if (group.kind === "one") choice[group.id] = group.default;
      else group.options.forEach((o) => { choice[o.id] = !!o.default; });
    });
    return choice;
  }

  function choiceToParam(choice) {
    const tokens = [data.linkVersion, choice.region];
    data.groups.forEach((group) => {
      if (group.kind === "one") tokens.push(choice[group.id]);
      else group.options.forEach((o) => { if (choice[o.id]) tokens.push(o.id); });
    });
    return tokens.join(".");
  }

  // Reads ?build=. Returns null without one; otherwise the choice and whether
  // the link held anything this list does not know (then it is "stale").
  function choiceFromUrl() {
    const param = new URLSearchParams(location.search).get(BUILD_PARAM);
    if (!param) return null;
    const tokens = param.split(".").map((tok) => data.aliases[tok] || tok);
    const choice = defaultChoice();
    const known = [data.linkVersion, "eu", "world"];
    let complete = tokens[0] === data.linkVersion;
    data.groups.forEach((group) => {
      known.push(...group.options.map((o) => o.id));
      if (group.kind === "one") {
        const hits = group.options.filter((o) => tokens.includes(o.id));
        if (hits.length === 1) choice[group.id] = hits[0].id;
        // A group added after links were shared ("linkDefault") keeps its default in an older link.
        else if (!(hits.length === 0 && group.linkDefault)) complete = false;
      } else group.options.forEach((o) => { choice[o.id] = tokens.includes(o.id); });
    });
    if (tokens.includes("eu") || tokens.includes("world")) choice.region = tokens.includes("eu") ? "eu" : "world";
    return { choice: choice, stale: !complete || tokens.some((tok) => !known.includes(tok)) };
  }

  // The list view's address names the choice; the choosing view's does not.
  function urlWithBuild(value) {
    const url = new URL(location.href);
    if (value) url.searchParams.set(BUILD_PARAM, value);
    else url.searchParams.delete(BUILD_PARAM);
    url.hash = ANCHOR;
    return url.toString();
  }

  // The language selector's links are static; carry the choice over to the other language.
  function syncLanguageLinks() {
    document.querySelectorAll("a.md-select__link[hreflang]").forEach((link) => {
      if (!link.dataset.sscHref) link.dataset.sscHref = link.getAttribute("href");
      const url = new URL(link.dataset.sscHref, location.href);
      url.search = location.search;
      url.hash = location.search ? ANCHOR : "";
      link.href = url.toString();
    });
  }

  // ---------- what the choice adds up to ----------

  // Every part the choice needs, in the order of the parts table.
  function chosenParts() {
    const ids = [];
    data.groups.forEach((group) => group.options.forEach((o) => {
      const on = group.kind === "one" ? sel[group.id] === o.id : sel[o.id];
      if (on) ids.push(...o.parts);
    }));
    data.base.forEach((id) => { if (matches(data.parts[id].when, sel)) ids.push(id); });
    const cables = countedCables();
    ids.push(...cables.map((part) => part.id));
    const order = data.table.flatMap((row) => row.parts).concat(Object.keys(data.parts));
    ids.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    const parts = ids.map((id) => cables.find((part) => part.id === id) || Object.assign({ id: id }, data.parts[id]));
    return { scale: parts.filter((p) => !p.supply), supplies: parts.filter((p) => p.supply) };
  }

  // Qwiic cables are counted in the wiring plan, which knows every socket of this build: what the
  // build needs plus data.spareCables, in whole packs. Without the plan (it failed to load) none.
  function countedCables() {
    if (!plan) return [];
    const need = window.WiringCables.count(plan, window.WiringEmbed.planChoice(sel));
    return Object.keys(data.cables).filter((kind) => need[kind] > 0).map((kind) => {
      const part = Object.assign({ id: data.cables[kind] }, data.parts[data.cables[kind]]);
      const pack = suggested(part).pack || 1;
      return Object.assign(part, { need: need[kind], qty: Math.ceil((need[kind] + data.spareCables) / pack) });
    });
  }

  function shopsFor(parts) {
    return Object.keys(data.shops).map((key) => {
      const shop = data.shops[key];
      const items = parts.filter((p) => suggested(p).shop === key);
      if (!items.length) return null;
      const sellers = new Set(items.map((p) => suggested(p).seller || key)).size;
      const parcels = shop.local ? 0 : shop.perSeller ? sellers : 1;
      const label = shop.local ? ui.local : shop.perSeller ? ui.sellers(sellers) : ui.parcels(1);
      return { name: t(shop.name), note: t(shop.note), items: items, parcels: parcels, label: label };
    }).filter(Boolean);
  }

  function deliveredTotal() {
    return currency() === "eur" ? money(data.delivered.totalEur) : money(data.delivered.totalUsd);
  }

  // ---------- drawing: the choice ----------

  function optionCard(group, option) {
    const on = group.kind === "one" ? sel[group.id] === option.id : !!sel[option.id];
    const pick = () => {
      if (group.kind === "one") sel[group.id] = option.id;
      else sel[option.id] = !sel[option.id];
      render();
    };
    const parts = option.parts.map((id) => data.parts[id]);
    const tag = option.deliveredTag && sel.region === "eu" ? h("span", { class: "ssc-tag" }, fill(ui.deliveredTag, { total: deliveredTotal() })) : null;
    return h("button", { type: "button", class: "ssc-option", "aria-pressed": String(on), "data-key": option.id, onclick: pick },
      option.image ? h("img", { src: ASSETS + "images/parts/" + option.image, alt: "", loading: "lazy" }) : null,
      h("span", { class: "ssc-option-head" },
        h("span", { class: "ssc-option-name" }, t(option.name)),
        h("span", { class: "ssc-option-price" }, parts.length ? money(sum(parts)) : "")),
      h("span", { class: "ssc-option-sub" }, t(option.sub)),
      tag);
  }

  function groupSection(group, index) {
    return h("section", { class: "ssc-group" },
      h("div", { class: "ssc-group-head" },
        h("span", { class: "ssc-step" }, String(index + 1)),
        h("h3", {}, t(group.title)),
        h("span", { class: "ssc-hint" }, t(group.hint))),
      h("div", { class: "ssc-options" }, group.options.map((o) => optionCard(group, o))));
  }

  function partRow(part) {
    const link = t(suggested(part).url);
    const label = (part.qty > 1 ? part.qty + " × " : "") + t(part.name);
    const external = link && !link.startsWith("#");
    const name = link ? h("a", { href: link, target: external ? "_blank" : null, rel: external ? "noopener noreferrer" : null }, label) : label;
    return h("div", { class: "ssc-row" },
      h("div", {}, h("div", { class: "ssc-row-name" }, name), h("div", { class: "ssc-row-note" }, partNote(part))),
      h("div", { class: "ssc-row-price" }, money(price(part))));
  }

  function totalRow(label, value, strong) {
    return h("div", { class: strong ? "ssc-total ssc-total-main" : "ssc-total" }, h("span", {}, label), h("span", {}, value));
  }

  function euNote() {
    if (sel.region !== "eu") return null;
    const goods = money(Math.ceil(data.delivered.goodsUsd / data.usdPerEur - ROUND_EPSILON));
    const pn7160 = sel.reader === "pn7160" ? fill(ui.euPn7160, { total: deliveredTotal(), goods: goods }) : "";
    return h("div", { class: "ssc-note" }, h("strong", {}, ui.euTitle), " ", ui.euBase + pn7160);
  }

  function priceNote() {
    return h("p", { class: "ssc-small" }, fill(ui.priceNote, { asOf: t(data.asOf) }));
  }

  function aside() {
    const parts = chosenParts();
    return h("aside", { class: "ssc-card ssc-aside" },
      h("div", { class: "ssc-eyebrow" }, ui.yourBuild),
      h("div", { class: "ssc-combo" }, comboName()),
      parts.scale.map(partRow),
      totalRow(ui.yourScale, ui.from + money(sum(parts.scale)), true),
      parts.supplies.length ? [h("div", { class: "ssc-eyebrow ssc-gap" }, ui.supplies), parts.supplies.map(partRow),
        totalRow(ui.supplies, money(sum(parts.supplies)), false)] : null,
      priceNote(),
      euNote(),
      h("button", { type: "button", class: "ssc-primary", "data-key": "show", onclick: () => switchView("result") }, ui.show));
  }

  function regionSwitch() {
    const pick = (region) => () => { sel.region = region; saveRegion(region); render(); };
    return h("div", { class: "ssc-segment", role: "group", "aria-label": ui.regionLabel },
      ["eu", "world"].map((region) => h("button",
        { type: "button", "aria-pressed": String(sel.region === region), "data-key": "region-" + region, onclick: pick(region) }, ui[region])));
  }

  // Where the wiring plan goes in this view; embed.js fills it. Created anew with every redraw.
  function planSection(withHead) {
    planSlot = h("div", { class: "ssc-plan-slot" });
    return h("section", { class: "ssc-plan" },
      withHead ? [h("h3", {}, ui.planTitle), h("p", { class: "ssc-small" }, ui.planHint)] : null,
      planSlot);
  }

  function pickView() {
    return [
      stale ? h("div", { class: "ssc-draft", role: "note" }, ui.stale) : null,
      h("div", { class: "ssc-head" }, h("p", {}, ui.intro), regionSwitch()),
      h("div", { class: "ssc-layout" },
        h("div", { class: "ssc-groups" }, data.groups.filter((g) => !g.planOnly).map(groupSection)),
        aside()),
      planSection(true),
    ];
  }

  function comboName() {
    const name = (groupId) => {
      const group = data.groups.find((g) => g.id === groupId);
      return t(group.options.find((o) => o.id === sel[groupId]).name);
    };
    return name("reader") + " + " + name("adc");
  }

  // ---------- drawing: the build list ----------

  function shopCard(shop) {
    return h("div", { class: "ssc-card ssc-shop" },
      h("div", { class: "ssc-shop-head" }, h("strong", {}, shop.name), h("span", { class: "ssc-row-note" }, shop.label)),
      shop.note ? h("p", { class: "ssc-shop-note" }, shop.note) : null,
      shop.items.map(partRow),
      totalRow(ui.subtotal, money(sum(shop.items)), false));
  }

  // A row is "from to to"; one without "to" is a single instruction. "testing"
  // marks it as being tested: always (true) or under a condition ({...}).
  function wiringRow(row) {
    const test = row.testing === true || (typeof row.testing === "object" && matches(row.testing, sel));
    const tag = test ? h("span", { class: "ssc-tag" }, ui.testing) : null;
    if (row.to === undefined) return h("div", { class: "ssc-wire" }, h("span", { class: "ssc-wire-to" }, t(row.from)), tag);
    return h("div", { class: "ssc-wire" },
      h("span", { class: "ssc-wire-from" }, t(row.from)),
      h("span", { class: "ssc-wire-to-word" }, ui.to),
      h("span", { class: "ssc-wire-to" }, t(row.to)),
      tag);
  }

  function wiringCard(group) {
    return h("div", { class: "ssc-card ssc-wiring" }, h("strong", {}, t(group.title)), group.rows.map(wiringRow));
  }

  // Numbered like the build guide, so "4" here is step 4 there.
  function stepList() {
    const steps = data.steps.filter((s) => matches(s.when, sel));
    return h("ol", { class: "ssc-steps" }, steps.map((step) => {
      const n = (t(step.anchor).match(/^\d+/) || [""])[0];
      return h("li", {},
        h("span", { class: "ssc-step" }, n),
        h("div", {}, h("strong", {}, t(step.title)),
          h("div", { class: "ssc-row-note" }, t(step.text), t(step.text) ? " " : "",
            h("a", { href: "../#" + t(step.anchor) }, ui.stepLink))));
    }));
  }

  function summaryLine(parts, shops) {
    const parcels = shops.reduce((s, shop) => s + shop.parcels, 0);
    const realShops = shops.filter((shop) => shop.parcels > 0).length;
    return fill(ui.summary, {
      scale: money(sum(parts.scale)),
      supplies: parts.supplies.length ? fill(ui.suppliesPart, { sum: money(sum(parts.supplies)) }) : "",
      parcels: ui.parcels(parcels), shops: ui.shops(realShops),
    });
  }

  function copyLink(event) {
    const button = event.currentTarget;
    const done = () => { button.textContent = ui.copied; };
    if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, () => showLink(button));
    else showLink(button);
  }

  // Without clipboard access the address is shown to copy by hand.
  function showLink(button) {
    const field = h("input", { type: "text", readonly: true, value: location.href, class: "ssc-linkfield", "aria-label": ui.copy });
    button.replaceWith(field);
    field.select();
  }

  // The browser lays out the print preview before its dialog appears, which can
  // take seconds with no sign of life. The button says so first; print() runs
  // only after that state has been painted (two frames), and the button comes
  // back when the dialog closes.
  function printList(event) {
    const button = event.currentTarget;
    if (button.disabled) return;
    button.disabled = true;
    button.classList.add("ssc-busy");
    button.textContent = ui.printing;
    const restore = () => {
      button.disabled = false;
      button.classList.remove("ssc-busy");
      button.textContent = ui.print;
    };
    window.addEventListener("afterprint", restore, { once: true });
    requestAnimationFrame(() => requestAnimationFrame(() => {
      window.print();
      // Some browsers never fire afterprint; print() has returned by now anyway.
      setTimeout(restore, 500);
    }));
  }

  function resultHead(parts, shops) {
    return h("div", { class: "ssc-head" },
      h("div", {},
        h("div", { class: "ssc-eyebrow" }, ui.listTitle),
        h("div", { class: "ssc-combo ssc-combo-big" }, comboName()),
        h("p", {}, summaryLine(parts, shops)),
        priceNote(),
        h("p", { class: "ssc-small ssc-print-only" }, ui.printLink + " " + location.href)),
      h("div", { class: "ssc-actions" },
        h("button", { type: "button", class: "ssc-secondary", "data-key": "copy", onclick: copyLink }, ui.copy),
        h("button", { type: "button", class: "ssc-secondary", "data-key": "print", onclick: printList }, ui.print)));
  }

  function resultView() {
    const parts = chosenParts();
    const shops = shopsFor(parts.scale.concat(parts.supplies));
    const groups = data.wiring.filter((g) => matches(g.when, sel));
    return [
      h("button", { type: "button", class: "ssc-back", "data-key": "back", onclick: () => switchView("pick") }, "‹ " + ui.back),
      h("div", { class: "ssc-draft", role: "note" }, h("strong", {}, ui.draftTitle), " ", ui.draft),
      resultHead(parts, shops),
      h("h3", {}, ui.order), h("p", { class: "ssc-small" }, ui.orderNote), euNote(),
      h("div", { class: "ssc-cards" }, shops.map(shopCard)),
      h("h3", {}, ui.wire), h("p", { class: "ssc-small" }, ui.harness),
      // The wiring plan replaces the rows; "wiringRows": true in parts.json shows them again.
      data.wiringRows ? h("div", { class: "ssc-cards" }, groups.map(wiringCard)) : planSection(false),
      h("h3", {}, ui.build), stepList(),
    ];
  }

  // ---------- the frame ----------

  // Each view gets its own history entry, so the browser's back button
  // returns from the build list to the choices instead of leaving the page.
  function switchView(next) {
    view = next;
    stale = false;
    history.pushState(null, "", urlWithBuild(next === "result" ? choiceToParam(sel) : ""));
    render();
    root.scrollIntoView({ block: "start" });
  }

  function applyUrl() {
    const fromUrl = choiceFromUrl();
    stale = !!(fromUrl && fromUrl.stale);
    if (fromUrl) sel = fromUrl.choice;
    view = fromUrl && !fromUrl.stale ? "result" : "pick";
  }

  // Rebuilds the whole view; the focused control gets its focus back afterwards.
  // A "planOnly" group (the experimental distribution) is chosen in the wiring plan, which knows
  // which of its options fit this build; one that no longer fits falls back to the default.
  function fitPlanOnly() {
    if (!plan) return;
    const R = window.WiringRoute;
    const choice = window.WiringEmbed.effectiveChoice(sel);
    data.groups.filter((g) => g.planOnly).forEach((group) => {
      const own = plan.groups.find((g) => g.id === group.id);
      const fits = own && R.matches(own.when, choice) && R.activeOption(own, choice) === sel[group.id];
      if (!fits) sel[group.id] = group.default;
    });
  }

  function render() {
    fitPlanOnly();
    const focused = document.activeElement && root.contains(document.activeElement) ? document.activeElement.dataset.key : null;
    root.textContent = "";
    root.classList.toggle("ssc-show-result", view === "result");
    document.documentElement.classList.toggle("ssc-list-open", view === "result");
    root.append(...[].concat(view === "result" ? resultView() : pickView()).filter(Boolean));
    const again = focused ? root.querySelector('[data-key="' + focused + '"]') : null;
    if (again) again.focus();
    syncLanguageLinks();
    root.dispatchEvent(new CustomEvent(RENDER_EVENT, { bubbles: true, detail: { choice: Object.assign({}, sel), view: view, slot: planSlot } }));
  }

  // A choice from the wiring plan's menu: only the groups this list knows, then redraw. In the build
  // list the address follows, so a copied link names what is shown.
  function takePlanChoice(event) {
    if (!root || !root.isConnected || !data) return;
    const picked = (event.detail && event.detail.choice) || {};
    Object.keys(picked).forEach((key) => { if (picked[key] !== undefined) sel[key] = picked[key]; });
    fitPlanOnly();
    if (view === "result") history.replaceState(null, "", urlWithBuild(choiceToParam(sel)));
    render();
  }

  function start(json, wiring) {
    data = json;
    plan = wiring;
    sel = defaultChoice();
    applyUrl();
    root.classList.add("ssc");
    render();
    if (!window.sscPopstateBound) {
      window.sscPopstateBound = true;
      window.addEventListener("popstate", () => { if (root && root.isConnected) { applyUrl(); render(); } });
      document.addEventListener(CHOOSE_EVENT, takePlanChoice);
      // A custom wire colour makes the current picking choice shareable too.
      document.addEventListener("ssc:colours", () => {
        if (!root || !root.isConnected || !data) return;
        history.replaceState(history.state, "", urlWithBuild(choiceToParam(sel)));
        syncLanguageLinks();
      });
    }
  }

  // The wiring plan's data, shared with the plan on this page; the list works without it, only the
  // Qwiic cables are then not counted.
  // Material can call init while this file runs, before the plan's scripts further down the page
  // have loaded; they have once the DOM is parsed.
  function scriptsLoaded() {
    if (document.readyState !== "loading") return Promise.resolve();
    return new Promise((resolve) => document.addEventListener("DOMContentLoaded", resolve, { once: true }));
  }

  function loadPlan() {
    return scriptsLoaded().then(() => {
      if (!window.WiringEmbed || !window.WiringCables) return null;
      return window.WiringEmbed.loadData();
    }).catch((error) => {
      console.error("Configurator: loading the wiring plan failed, Qwiic cables are not counted", error);
      return null;
    });
  }

  function init() {
    root = document.getElementById("configurator");
    if (!root || !ASSETS) return;
    lang = (document.documentElement.lang || "en").toLowerCase().startsWith("de") ? "de" : "en";
    ui = UI[lang];
    const parts = fetch(ASSETS + "parts.json")
      .then((response) => { if (!response.ok) throw new Error("HTTP " + response.status); return response.json(); });
    Promise.all([parts, loadPlan()])
      .then(([json, wiring]) => start(json, wiring))
      .catch((error) => {
        console.error("Configurator: loading parts.json failed", error);
        root.textContent = ui.failed;
      });
  }

  if (window.document$) document$.subscribe(init);
  else document.addEventListener("DOMContentLoaded", init);
})();
