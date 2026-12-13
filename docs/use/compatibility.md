# Spools, tags and printers

Which spools, tags and printers work with SpoolmanScale, and what we know about
the rest. Status of December 2026: firmware 0.9.0.

!!! info "How to read this page"
    Three questions get mixed up all the time:

    1. **What is on the tag?** A format, open or encrypted.
    2. **Which printer reads it itself?** Many do, each in its own format.
    3. **How does the spool get into your inventory?** That is the part the
       scale does.

    The scale needs a [backend](backends.md) (Spoolman, FilaMan or BamBuddy, or a
    compatible online backend) for all of this. **Unknown** means we have not found reliable information yet,
    not that it is impossible.

---

## What we work on, in this order

No dates and no promises. Since 0.9.0 the scale reads most formats and finds or
creates the spool from them, see the table below. Many formats we cannot test
ourselves, so help from people who own the spools is very welcome.

1. **More formats:** OpenTag3D, Qidi and Elegoo Canvas, reading first.
2. **Write OpenPrintTags** completely, not only the remaining weight.
3. **Tell the printer** which spool is loaded: Klipper with Moonraker, AFC and
   Happy Hare.

---

## Tags and spools

The PN532 reads all common filament tags on NTAG and MIFARE Classic (ISO 14443 A).
Only OpenPrintTag needs the PN7160, see [OpenPrintTag](#openprinttag).

Linking works with every tag the reader sees: the scale only stores the tag's UID
with the spool in your backend. That works today with every readable format, even
a blank sticker. What comes format by format is the content: reading it, creating
a new spool from it, and writing data back or rewriting the tag.

<div class="scroll-table" markdown>

| Format | Chip | Open? | Read | Find or create | Notes |
|---|---|---|---|---|---|
| **Bambu Lab** | MIFARE Classic | encrypted, keys derivable from the UID | :material-check-circle:{ .st-ok } **Works** | :material-check-circle:{ .st-ok } **Works**, all backends | never written |
| **Any NTAG sticker** | NTAG 213/215/216 | n/a | :material-check-circle:{ .st-ok } **Works** | :material-check-circle:{ .st-ok } link by UID **works** | recommended: NTAG215 |
| **OpenSpool** | NTAG 215/216, JSON | open | :material-check-circle:{ .st-ok } **Works** | :material-check-circle:{ .st-ok } **Works** | also on eSun and Elegoo spools; no product ID on the tag |
| **FilaMan** | NTAG | open | :material-check-circle:{ .st-ok } **Works** | :material-check-circle:{ .st-ok } **Works** | |
| **Anycubic ACE** | NTAG | no official document known to us | :material-check-circle:{ .st-ok } **Works** | :material-check-circle:{ .st-ok } **Works** | the scale writes it too |
| **Snapmaker** | MIFARE Classic | no official document known to us | :material-check-circle:{ .st-ok } **Works** (automatic) | :material-check-circle:{ .st-ok } **Works** | keys and layout: partly unknown |
| **Creality CFS** | MIFARE Classic | encrypted, not officially published | :material-check-circle:{ .st-ok } **Works** (automatic) | :material-check-circle:{ .st-ok } **Works** | the scale writes it too |
| **TigerTag** | NTAG21x | open, not encrypted (optional signature) | :material-check-circle:{ .st-ok } **Works** | :material-check-circle:{ .st-ok } **Works** | catalogue tags carry a product ID: the best case for matching; the scale writes it too |
| **OpenTag3D** | NTAG 215/216 | open | :material-progress-clock:{ .st-plan } **Planned** | :material-progress-clock:{ .st-plan } **Planned** | used by several smaller filament brands and tools |
| **Elegoo (Canvas)** | NTAG | no official document known to us | :material-progress-clock:{ .st-plan } **Planned** | :material-progress-clock:{ .st-plan } **Planned** | needs testers |
| **Qidi (Qidi Box)** | MIFARE Classic | no official document known to us | :material-progress-clock:{ .st-plan } **Planned**, reading first | :material-progress-clock:{ .st-plan } **Planned** | keys and layout: unknown to us |
| **Prusa OpenPrintTag** | ISO 15693 (NFC-V) | open | :material-check-circle:{ .st-ok } **Works with the PN7160** | :material-check-circle:{ .st-ok } **Works with the PN7160** | not with the PN532, see [OpenPrintTag](#openprinttag); the scale writes the remaining weight back |
| Flashforge | | | :material-help-circle-outline:{ .st-plan } **Unknown** | | |
| Sunlu, eSun | TigerTag on some spools | | see TigerTag | | other tags: unknown |
| Polymaker, Overture, Jayo | | | :material-help-circle-outline:{ .st-plan } **Unknown** | | |
| Sovol, Kingroon | | | :material-help-circle-outline:{ .st-plan } **Unknown** | | |
| Paramount, Fillamentum, 3DJake, Extrudr | | | :material-help-circle-outline:{ .st-plan } **Unknown** | | |

</div>

### Why other MIFARE tags take longer

Any MIFARE Classic tag is tried as a Bambu Lab tag first, because most of our
users have Bambu spools. A tag that is not Bambu only shows up after the scale
gave up on that: **3 to 5 seconds** for a spool your backend already knows,
**about ten seconds** for an unknown one. That is on us, not on the tag.

Two things make this faster since 0.9.0:

- **A memory for known tags.** The scale remembers which kind of tag a UID was
  (Bambu, Creality or Snapmaker), so the same spool is found at once on the next
  scan, also after a restart.
- **Creality and Snapmaker on demand.** By default the scale tries their keys
  only on a tag that refused the Bambu keys. From the first tag of a kind on, it
  reads that kind at once. **On** and **Off** are in the
  [web interface](web.md) under **Settings**.

### What "find or create" will use

Whatever the tag offers, the scale matches in this order:

1. a **product ID or barcode** (TigerTag catalogue tags carry one, OpenTag3D a
   SKU and a barcode)
2. **brand, material and colour**, with diameter and weight as extra checks

An OpenSpool tag or a plain NTAG has no product ID, so there the match is brand,
material and colour only. Where nothing matches, the scale offers **Create**.

---

## OpenPrintTag

We like OpenPrintTag, and from firmware 0.9.0 the scale reads it. The tags use
a different radio standard (ISO 15693, NFC-V) than the PN532 (ISO 14443 A), and
no software update can change that. So OpenPrintTag needs the **PN7160** reader,
see [PN532 or PN7160?](../build/bom.md#reader-choice). With it the scale reads the tag and
creates the spool from it. After a weighing it can write the remaining weight
back onto the tag, the way a Prusa printer does (**Remaining weight to
OpenPrintTag**, off by default). Writing a whole OpenPrintTag is not built yet.

**Why the PN7160.** There are cheaper readers for ISO 15693. Many of them talk
only SPI and need further control lines on top, and next to the load cell
converter and the other parts the scale has too few pins left for that: it gets
complex or does not work at all. The PN7160 module talks I2C like the PN532 and
has the same shape, so it sits in the same place in the case; it needs its
own NFC cover, see [Using the PN7160](../build/case.md#pn7160-cover).
Electrically it is not a drop-in: it needs 3.3 V from DEBUG and the 8-pin
cable, the [wiring plan](../build/wiring.md#plan) shows how. Most other readers on the market are much larger. That makes it the
reader we recommend. We are open to looking at others that meet the same
criteria, see [Hardware choices](../help/hardware.md#nfc-reader).

OpenPrintTag is also still young. Prusa has put it on every new Prusament spool
since October 2025, and other brands are only starting to adopt it. The standard
is still being developed.

---

## Printers

Most printers read the tags of their own system. To tell a printer which spool
is loaded, the scale needs a way in from outside.

| Printer or system | Reads tags itself | A way to tell it the loaded spool | In SpoolmanScale |
|---|---|---|---|
| **Bambu Lab** (AMS) | its own encrypted tags | MQTT, needs LAN mode and Developer Mode (Bambu gives no customer support for this mode) | :material-check-circle:{ .st-ok } [AMS view](ams.md) with BamBuddy or FilaMan **works** |
| **Klipper with Moonraker** (Voron, Sovol, Kingroon and others) | no built-in reader | yes, an HTTP call to Moonraker | :material-progress-clock:{ .st-plan } **Planned**, needs Spoolman |
| **Happy Hare** | no | yes, a G-code command | :material-progress-clock:{ .st-plan } **Planned**, later |
| **AFC / BoxTurtle** | no | yes, a G-code command | :material-progress-clock:{ .st-plan } **Planned**, needs Spoolman |
| **Creality K2 with CFS** | CFS tags | **Unknown** | :material-check-circle:{ .st-ok } reading, creating and writing tags **Works** |
| **Snapmaker U1** | its own tags, others need community firmware (community reports, not Snapmaker) | **Unknown** | :material-check-circle:{ .st-ok } reading and creating **Works** |
| **Qidi (Qidi Box)** | Qidi tags | **Unknown** | :material-progress-clock:{ .st-plan } **Planned** |
| **Elegoo (Canvas)** | Elegoo tags | **Unknown** | :material-progress-clock:{ .st-plan } **Planned** |
| **Anycubic (ACE Pro)** | ACE tags | **Unknown**, we found no documented way | :material-check-circle:{ .st-ok } reading, creating and writing tags **Works** |
| **Prusa Core One** | OpenPrintTag, with a reader add-on | no way from outside found | :material-check-circle:{ .st-ok } with the PN7160 reading and creating **Works**, see [OpenPrintTag](#openprinttag) |
| Prusa XL, MK4S, MK3.9, MINI | **Unknown** (Prusa's OpenPrintTag help page lists the MK4 and MK3.9 families, but not how they read tags) | **Unknown** | |
| Flashforge | **Unknown** | **Unknown** | |
| OctoPrint | no | through a plugin, details **Unknown** | |

Printing labels is a different topic: see [Label printers](printers.md).

---

## Help us fill the gaps

Everything marked **Unknown** is open. If you own one of these spools or
printers, a photo of the tag, a dump from an NFC app or the printer's API page
helps a lot. Tell us on [Discord](https://discord.gg/K3KmKnrWhP) or on
[GitHub](https://github.com/Niko11111/SpoolmanScale/issues).
