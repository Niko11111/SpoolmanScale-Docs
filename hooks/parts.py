"""MkDocs hook: the parts list comes from docs/assets/parts.json.

The same file feeds the configurator in the browser (configurator.js), so a
part, a price or a link is changed in one place and shows up in the table, in
the cost table and in the configurator at once. Pages ask for generated text
with placeholders:

    <!-- parts:table -->            the "All parts" table
    <!-- parts:cost -->             the cost table
    <!-- parts:rate -->             the euro to dollar rate, e.g. 1.17
    <!-- parts:asof -->             the date of the prices, e.g. December 2026
    <!-- parts:delivered-total -->  what the PN7160 order cost delivered
    <!-- parts:total -->            the parts total without shipping, e.g. 59 to 92 €

The build fails on a broken reference (unknown part, shop or image), so a typo
in the data never reaches the site. Every part also says where it is in the
wiring plan ("plan": part ids of wiring.json or distribution.json, or false for
a part without wires such as screws or tags), so a new part cannot be added
without deciding whether the plan shows it. Price conversion must match price() in
configurator.js: the missing currency is converted and rounded up.
"""

import itertools
import json
import math
import os
import re

from mkdocs.exceptions import PluginError

DATA_PATH = os.path.join("assets", "parts.json")
IMAGE_DIR = os.path.join("assets", "images", "parts")
PLAN_FILES = [os.path.join("assets", "wiringplan", name) for name in ("wiring.json", "distribution.json")]
PLACEHOLDER = re.compile(r"<!-- parts:([a-z-]+) -->")
# Guards the round-up against float noise such as 4 * 1.17 = 4.680000000000001.
ROUND_EPSILON = 1e-9

WORDS = {
    "en": {"head": "| Image | Group | Part | Link, price |", "cost_head": "| Item | Roughly |",
           "to": "to", "for": "for", "variant": "variant", "about": "about",
           "shipping": "plus about {price} shipping", "none": "-",
           "delivered": "module and two cables to Germany, {asof}: {goods} of goods plus {shipping} shipping, "
                        "{duty} duty and handling and {vat} VAT, **{total}** in total"},
    "de": {"head": "| Bild | Gruppe | Teil | Link, Preis |", "cost_head": "| Posten | Ungefähr |",
           "to": "bis", "for": "für", "variant": "Variante", "about": "ca.",
           "shipping": "plus ca. {price} Versand", "none": "-",
           "delivered": "Modul und zwei Kabel nach Deutschland, {asof}: {goods} Ware plus {shipping} Versand, "
                        "{duty} Zoll und Abwicklung und {vat} Mehrwertsteuer, zusammen **{total}** (ca. {eur})"},
}

_cache = {"mtime": None, "data": None}


def tr(value, lang):
    """A text that is either plain or {"en": ..., "de": ...}."""
    if isinstance(value, dict):
        return value.get(lang, value.get("en", ""))
    return value or ""


# ---------- prices ----------

def amount(data, offer, cur, key="eur"):
    """Price of an offer in one currency; key "eurMax" or "shippingEur" picks another field."""
    usd_key = key.replace("eur", "usd").replace("Eur", "Usd")
    eur, usd, rate = offer.get(key), offer.get(usd_key), data["usdPerEur"]
    if cur == "eur":
        return eur if eur is not None else (None if usd is None else math.ceil(usd / rate - ROUND_EPSILON))
    return usd if usd is not None else (None if eur is None else math.ceil(eur * rate - ROUND_EPSILON))


def money(value, lang, cur):
    if cur == "usd":
        return "$%d" % value
    return "%d €" % value if lang == "de" else "€%d" % value


def offer_currency(data, offer, lang):
    """German pages show euros, except for shops that bill in dollars."""
    if lang == "de" and data["shops"][offer["shop"]].get("billsUsd"):
        return "usd"
    return "eur" if lang == "de" else "usd"


def money_range(low, high, lang, cur):
    """"$5 to $8" in English, "4 bis 6 €" in German."""
    if lang == "de" and cur == "eur":
        return "%d %s %s" % (low, WORDS[lang]["to"], money(high, lang, cur))
    return "%s %s %s" % (money(low, lang, cur), WORDS[lang]["to"], money(high, lang, cur))


def unit_range(data, offer, cur):
    """(low, high) for one piece including shipping, or None without a price."""
    low = amount(data, offer, cur)
    if low is None:
        return None
    high = amount(data, offer, cur, "eurMax") or low
    ship = amount(data, offer, cur, "shippingEur") or 0
    return low + ship, high + ship


# ---------- the parts table ----------

def offer_text(data, offer, lang):
    words = WORDS[lang]
    label = tr(offer.get("label"), lang) or tr(data["shops"][offer["shop"]]["name"], lang)
    text = "[%s](%s)" % (label, tr(offer["url"], lang))
    cur = offer_currency(data, offer, lang)
    low = amount(data, offer, cur)
    if low is not None:
        high = amount(data, offer, cur, "eurMax")
        text += " " + (money_range(low, high, lang, cur) if high else money(low, lang, cur))
    if offer.get("pack"):
        text += " %s %d" % (words["for"], offer["pack"])
    ship = amount(data, offer, cur, "shippingEur")
    if ship:
        text += " " + words["shipping"].format(price=money(ship, lang, cur))
    if offer.get("variant"):
        text += ', %s "%s"' % (words["variant"], offer["variant"])
    if offer.get("extra"):
        text += ", " + tr(offer["extra"], lang)
    return text


def table_row(data, row, lang):
    images = "<br>".join("![](../assets/images/parts/%s)" % name for name in row["images"])
    group = "**%s** · %s" % (tr(row["group"], lang), tr(data["roles"][row["role"]], lang))
    offers = [o for pid in row["parts"] for o in data["parts"][pid]["offers"]]
    shops = " · ".join(offer_text(data, o, lang) for o in offers) or WORDS[lang]["none"]
    return "| %s | %s | %s | %s |" % (images or " ", group, tr(row["text"], lang), shops)


def parts_table(data, lang):
    lines = [WORDS[lang]["head"], "|---|---|---|---|"]
    lines += [table_row(data, row, lang) for row in data["table"]]
    return "\n".join(lines)


# ---------- the cost table ----------

def part_range(data, pid, cur):
    """Cheapest and dearest priced offer of a part, times its quantity."""
    part = data["parts"][pid]
    ranges = [r for r in (unit_range(data, o, cur) for o in part["offers"]) if r]
    qty = part.get("qty", 1)
    return min(r[0] for r in ranges) * qty, max(r[1] for r in ranges) * qty


def matches(when, choice):
    return all(choice.get(key) == value for key, value in (when or {}).items())


def build_range(data, row, cur, separate):
    """Range over every combination of the pick-one groups, other rows' parts left out."""
    groups = [g for g in data["groups"] if g["kind"] == "one" and g["id"] not in row["fixed"]]
    lows, highs = [], []
    for combo in itertools.product(*[g["options"] for g in groups]):
        choice = dict(row["fixed"], **{g["id"]: o["id"] for g, o in zip(groups, combo)})
        picked = [o for g in data["groups"] if g["kind"] == "one" for o in g["options"] if choice[g["id"]] == o["id"]]
        pids = [p for o in picked for p in o["parts"]]
        pids += [p for p in data["base"] if p not in separate and matches(data["parts"][p].get("when"), choice)]
        ranges = [part_range(data, p, cur) for p in pids]
        lows.append(sum(r[0] for r in ranges))
        highs.append(sum(r[1] for r in ranges))
    return min(lows), max(highs)


def range_text(data, row, lang, cur):
    pid = row["parts"][0]
    priced = [(unit_range(data, o, cur), o) for o in data["parts"][pid]["offers"]]
    priced = sorted([(r[0], o) for r, o in priced if r])
    if len(priced) == 1:
        return "%s %s" % (WORDS[lang]["about"], money(priced[0][0], lang, cur))
    (low, cheap), (high, dear) = priced[0], priced[-1]
    shop = lambda o: tr(data["shops"][o["shop"]]["name"], lang)
    return "%s (%s) %s %s (%s)" % (money(low, lang, cur), shop(cheap), WORDS[lang]["to"], money(high, lang, cur), shop(dear))


def delivered_text(data, lang):
    d = data["delivered"]
    usd = lambda v: money(v, lang, "usd")
    return WORDS[lang]["delivered"].format(
        asof=tr(data["asOf"], lang), goods=usd(d["goodsUsd"]), shipping=usd(d["shippingUsd"]),
        duty=usd(d["dutyUsd"]), vat=usd(d["vatUsd"]), total=usd(d["totalUsd"]), eur=money(d["totalEur"], lang, "eur"))


def cost_sum(data, cur):
    """Lowest and highest parts total over the cost rows, shipping and duty left out."""
    separate = [p for row in data["cost"] if row["kind"] == "range" for p in row["parts"]]
    low = high = 0
    for row in data["cost"]:
        if row["kind"] == "range":
            r = part_range(data, row["parts"][0], cur)
        elif row["kind"] == "build":
            r = build_range(data, row, cur, separate)
        else:
            continue
        low, high = low + r[0], high + r[1]
    return low, high


def cost_table(data, lang):
    cur = "eur" if lang == "de" else "usd"
    separate = [p for row in data["cost"] if row["kind"] == "range" for p in row["parts"]]
    lines = [WORDS[lang]["cost_head"], "|---|---|"]
    for row in data["cost"]:
        label, kind = tr(row["label"], lang), row["kind"]
        if kind == "range":
            value = range_text(data, row, lang, cur)
        elif kind == "build":
            r = build_range(data, row, cur, separate)
            value = "%s %s" % (money_range(r[0], r[1], lang, cur), tr(row["suffix"], lang))
        elif kind == "delivered":
            value = delivered_text(data, lang)
        elif kind == "text":
            value = tr(row["text"], lang)
        else:
            label, value = "**%s**" % label, "**%s**" % money_range(*cost_sum(data, cur), lang, cur)
        lines.append("| %s | %s |" % (label, value))
    return "\n".join(lines)


# ---------- checking the data ----------

def check(data, docs_dir):
    """Every reference must resolve; returns a list of problems."""
    problems = []
    parts, shops = data["parts"], data["shops"]
    for pid, part in parts.items():
        for offer in part["offers"]:
            if offer["shop"] not in shops:
                problems.append("%s: unknown shop %s" % (pid, offer["shop"]))
            if not offer.get("url"):
                problems.append("%s: offer without url" % pid)
    used = [p for row in data["table"] for p in row["parts"]] + data["base"] + [data["delivered"]["part"]]
    used += list(data.get("cables", {}).values())
    used += [p for g in data["groups"] for o in g["options"] for p in o["parts"]]
    problems += ["unknown part %s" % p for p in used if p not in parts]
    images = [i for row in data["table"] for i in row["images"]] + [o["image"] for g in data["groups"] for o in g["options"] if "image" in o]
    problems += ["missing image %s" % i for i in images if not os.path.exists(os.path.join(docs_dir, IMAGE_DIR, i))]
    problems += ["unknown role %s" % row["role"] for row in data["table"] if row["role"] not in data["roles"]]
    ids = [g["id"] for g in data["groups"]] + [o["id"] for g in data["groups"] for o in g["options"]]
    problems += ["id used twice: %s" % i for i in set(ids) if ids.count(i) > 1]
    return problems


def plan_parts(docs_dir):
    """The part ids the wiring plan draws, from its data and its experimental variants."""
    ids = set()
    for name in PLAN_FILES:
        with open(os.path.join(docs_dir, name), encoding="utf-8") as handle:
            ids.update(json.load(handle).get("parts", {}))
    return ids


def check_plan(data, docs_dir):
    """Every part names its place in the wiring plan, or false; returns a list of problems."""
    drawn = plan_parts(docs_dir)
    problems = []
    for pid, part in data["parts"].items():
        if "plan" not in part:
            problems.append('%s: add "plan": the wiring plan part id(s) it is drawn as, or false '
                            'if it has no wires (see README, "Wiring plan")' % pid)
            continue
        ids = part["plan"] if isinstance(part["plan"], list) else [part["plan"]] if part["plan"] else []
        problems += ["%s: plan part %s is not in the wiring plan" % (pid, i) for i in ids if i not in drawn]
    return problems


def load(docs_dir):
    path = os.path.join(docs_dir, DATA_PATH)
    mtime = os.path.getmtime(path)
    if _cache["mtime"] != mtime:
        with open(path, encoding="utf-8") as handle:
            data = json.load(handle)
        problems = check(data, docs_dir) + check_plan(data, docs_dir)
        if problems:
            raise PluginError("parts.json: " + "; ".join(problems))
        _cache.update(mtime=mtime, data=data)
    return _cache["data"]


# ---------- MkDocs entry points ----------

def render(name, data, lang):
    if name == "table":
        return parts_table(data, lang)
    if name == "cost":
        return cost_table(data, lang)
    if name == "rate":
        rate = "%.2f" % data["usdPerEur"]
        return rate.replace(".", ",") if lang == "de" else rate
    if name == "asof":
        return tr(data["asOf"], lang)
    if name == "total":
        cur = "eur" if lang == "de" else "usd"
        return money_range(*cost_sum(data, cur), lang, cur)
    if name == "delivered-total":
        return money(data["delivered"]["totalUsd"], lang, "usd")
    raise PluginError("unknown parts placeholder: %s" % name)


def on_page_markdown(markdown, page, config, files, **kwargs):
    if "<!-- parts:" not in markdown:
        return markdown
    data = load(config["docs_dir"])
    lang = "de" if getattr(page.file, "locale", "en") == "de" else "en"
    return PLACEHOLDER.sub(lambda m: render(m.group(1), data, lang), markdown)
