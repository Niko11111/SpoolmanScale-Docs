# SpoolmanScale Docs

Documentation for [SpoolmanScale](https://github.com/Niko11111/SpoolmanScale) - built with [MkDocs Material](https://squidfunk.github.io/mkdocs-material/).

👉 **[niko11111.github.io/SpoolmanScale-Docs](https://niko11111.github.io/SpoolmanScale-Docs/)**

---

## Local Development

```bash
pip install mkdocs-material mkdocs-static-i18n mkdocs-redirects
mkdocs serve
```

Then open [http://localhost:8000/SpoolmanScale-Docs/](http://localhost:8000/SpoolmanScale-Docs/)

## Structure

Four tabs: **Build**, **Use**, **Pro**, **Help**. One page is one file; the
section index is the tab itself (`navigation.indexes`), so there are no
"Overview" pages that only relist the sidebar.

## Both languages

English and German live side by side with the suffix structure of
`mkdocs-static-i18n`: `use/tags.md` next to `use/tags.de.md`. A page without a
German file falls back to English rather than 404ing, so a translation can land
page by page.

German wording follows the device: menu labels are quoted from `src/lang.cpp` in
the firmware repo rather than translated freshly, so what the docs say matches
what the screen says.

## UI screenshots

`docs/assets/images/ui/{de,en}/` comes from the firmware's own UI simulator, not
from a camera. To refresh after a UI change:

```bash
cd ../sim
make catalogue     # writes both languages, exits non-zero on a clipped label
make docs-shots    # copies them here
```

Generate them from the **released** version, not from a working tree that has
already been bumped: the firmware version shows in the header of every main
screen shot and on the firmware page, and a docs site that shows a beta number
looks like it is describing something nobody can download yet.

The catalogue is deterministic and asserts the screen it landed on after every
tap, so a screenshot cannot end up under the wrong name.

## Parts list and configurator

Every part, shop, price and link of the parts list lives in one file,
`docs/assets/parts.json`. Do not write prices or parts into `build/bom.md`:

- `hooks/parts.py` (a MkDocs hook) builds the "All parts" table, the cost
  table and the prices quoted in the text from it, at build time, in both
  languages. A reference to an unknown part, shop or image fails the build.
- `docs/assets/configurator.js` reads the same file in the browser for
  "Select your build" on the parts page.

A shop that lists euros needs only `eur`, one that bills in dollars only
`usd`; the other currency is converted at `usdPerEur` and rounded up, the
same way in the hook and in the script. Option ids appear in shared links
(`?build=v1.eu.pn532...`): never rename one, or map the old id in `aliases`;
an option that goes away for good is listed in `linkRetired`.

Every part says where the wiring plan draws it: `"plan"` holds the part id(s)
in `wiring.json` or `distribution.json`, or `false` for a part without wires
(screws, tags, the cables themselves). A part without `"plan"` fails the build,
so adding a part always asks the question: does the plan need it too?

## Wiring plan

The interactive plan on the wiring page and under the parts list is drawn in
the browser from data, never by hand. Everything sits in
`docs/assets/wiringplan/`:

| File | What it holds |
|---|---|
| `wiring.json` | the data: groups (menu), parts (picture, size in mm, place, pins with their position in the picture, exit direction, detours), nets (wires with their ends and the builds they apply to), layers, notes |
| `distribution.json` | the experimental ways to share 5 V, GND, SDA and SCL, as changes on top of `wiring.json` |
| `route.js` | the router, pure: one lane per net, every end runs from its pin to the lane |
| `distribute.js` | applies a distribution variant to the routed nets |
| `cables.js` | counts the Qwiic cables of a build for the parts list |
| `render.js` | SVG from the routed result, one group per layer |
| `view.js` | zoom and pan |
| `wiringplan.js`, `wiringplan.css` | menu, layers, connection list, details, share buttons |
| `export.js` | "Save as image" (PNG) |
| `embed.js` | loads the data, mounts the plan on a page, couples it with the configurator, builds share links |
| `parts/` | part pictures |

A change is a change of the data:

- **New part on the board:** add the part to `wiring.json` (picture into
  `parts/`, width in mm, place, pins), its wires as nets with `when` for the
  builds it belongs to, and in `parts.json` its `"plan"` entry. A part the
  buyer chooses also needs an option in a group of both files with the same
  id; `planChoice()` in `embed.js` maps the parts list's groups onto the plan's.
- **Moved pin or wire:** edit the pin position or the net; the router lays the
  lanes again for every build.
- **Rules that stay:** 5 V (I/O pin 1, DEBUG pin 1) and 3.3 V (DEBUG pin 2) are
  never joined; RST, IRQ and VEN run point to point; a pin with a Qwiic socket
  carries `"socket"`, which the cable count reads.
- **Shared links** (`?build=v1.pn532.nau...` on the wiring page) name option
  ids like the parts list: a renamed id goes into `linkAliases` (old to new),
  a removed one into `linkRetired`, both in `wiring.json`. A link with a
  retired id shows a note that the default took its place.
- **Wire colours in links** (`&colours=gnd:1e88e5`) name connections by their
  net id in `wiring.json` (`v5`, `gnd`, `sda`...). Do not rename a net id: an
  old link would silently drop that colour.

## Old URLs

The tree was restructured for v0.7.0. Every old path redirects via
`plugins.redirects` in `mkdocs.yml` - do not drop those entries, they are linked
from MakerWorld, Discord and the firmware README.

## Licence

The code and the text of these docs are licensed under the
[GNU General Public License v3.0 or later](LICENSE), like the SpoolmanScale
firmware: the Markdown pages, `hooks/`, the scripts and styles in
`docs/assets/`, the data files (`parts.json`, `wiring.json`,
`distribution.json`) and the drawn SVG parts of the wiring plan.

Not covered are the pictures: everything in `docs/assets/images/` and the
part photos (`.webp`) in `docs/assets/wiringplan/parts/`. Logos, product and
retailer photos and pictures from the community belong to their owners; the
project's own photos are not licensed for reuse. The names SpoolmanScale,
Spoolman, FilaMan and BamBuddy are not licensed by this repository either.

## Contributing

Found an error or want to add something? PRs welcome!

By submitting a contribution you agree to license it under GPL-3.0-or-later,
and you grant Nikolai Herrmann the right to also license it under other terms,
so the project is not locked into one license for good. The GPL version stays
free either way, and you keep the copyright on your work and stay credited as
its author.

Questions about the scale itself go to the [Discord](https://discord.gg/K3KmKnrWhP). Discord not for
you? Email [support@spoolmanscale.com](mailto:support@spoolmanscale.com).
