# NFC tags

Which tags work, how the scale reads them, and how it writes them.

---

## Reading

Put a spool on the pad. The scale reads the tag, looks it up at your
[backend](backends.md) and shows the spool. That is the whole interaction.

![A spool from an NTAG with an OpenSpool record](../assets/images/ui/en/20_main_ntag.png)

The scale knows a tag by its UID, stored as plain hex (`04B9E542447080`), the
same way every other tool around Spoolman does it, so links made elsewhere are
found here and the other way round.

Linking works with every tag the reader sees: the scale only stores the tag's UID
with the spool in your backend. That works today with every readable format, even
a blank sticker. What comes format by format is the content: reading it, creating
a new spool from it, and writing data back or rewriting the tag. What each kind of tag can do is in the
[table below](#which-tags-work).

### The tag view

Tap the NFC chip in the header to see what is on the tag on the reader. For an
NTAG, **Erase** empties it and **Write spool #N** writes the spool on the
screen onto it.

![The tag view with Erase and Write spool #12](../assets/images/ui/en/x01_tag_view.png)

---

## Creating a spool

A spool that is not in your inventory yet can be created at the scale. The
step-by-step version is [Your first spools](first-spools.md).

- **A Bambu tag:** put the spool on the pad. A card says the spool is not in
  the inventory yet and offers **Create**. The scale makes the filament and the
  spool from what the tag says: material, colour, weight and temperatures.
- **A blank NTAG:** put the tag on the reader and tap **New from database**.
  Choose maker, material, colour and size, and the scale creates the spool and
  links the tag to it.

---

## Writing

The scale also writes tags, with every backend, and needs nothing special on the
server for that.

!!! danger "Writing replaces everything on the tag"
    Whatever is on the tag now is lost. Bambu tags are never written.

**Settings → Spools & scale → Write tags**

![Tag writing options](../assets/images/ui/en/15_tagwrite.png)

- **Off** - only the UID is bound to the spool, the tag is left alone.
- **Ask** - the scale asks every time.
- **Always** - no question, only the result is reported. A tag with a maker's
  data is still asked about, and a factory TigerTag is never written.

A card with a progress bar asks you to leave the spool where it is while the
scale writes. **Ask on a mismatch** on the same screen lets the scale offer a
rewrite later, when the tag no longer matches the spool.

### Formats

The format decides who can read the tag. It applies to what the scale writes on
its own after a link; the tag page in the browser starts from it.

=== "OpenSpool"

    An NDEF record with material, colour, brand, temperatures and the spool ID,
    readable by FilaMan and OpenSpool readers. Needs an **NTAG215** or NTAG216.
    **The default, and the right choice unless you have a reason otherwise.**

=== "FilaMan"

    The same record under the name a FilaMan installation expects. Pick this if
    FilaMan is your backend and its own readers and app should pick the tag up.

=== "TigerTag"

    Raw pages to the open TigerTag specification: material, brand, colour,
    temperatures, weight and what is left. Read by the TigerTag apps and the
    printers that know TigerTag. Fits an **NTAG213**.

=== "Anycubic ACE"

    Raw pages with SKU, brand, material, colour, nozzle and bed temperature,
    diameter, length and weight, which the Anycubic ACE reads itself. For
    feeding the printer directly rather than a filament manager. Fits an
    **NTAG213**.

**Creality CFS** is no choice here: it lives on MIFARE Classic tags. When you
link a blank MIFARE tag, the scale offers to write it with the spool's data so
the CFS recognises it.

### From the browser

The **Tags** page in the [web interface](web.md) shows what is on the tag next
to what would go on it, and lets you pick the format. There you can also link a
tag without writing it (**Link only**) and look at the tag's raw data. The tag
has to be on the reader.

---

## A second tag per spool

A tag on each side of the spool means it is found whichever way round it lies.
Right after a link the scale asks for the second one: turn the spool over,
done. Switch the question on or off under **Settings → Connection → More
options → Ask for a second tag**.

This needs a backend that can hold more than one tag per spool: Spoolman 0.27 or
newer with native tags (or the `card_uids` field), or FilaMan 1.3.1 or newer.
BamBuddy cannot.

If you link a tag that already belongs to another spool, the scale shows both
spools and offers to **Move** it.

!!! tip "Happy Hare"
    Happy Hare reads the chip's hardware UID from the `rfid_tag` field. Switch
    on **Also write the chip UID** (Spoolman only, under **More options**) and
    the scale fills it in for you.

---

## Which tags work

For new spools buy **NTAG215**: it reads reliably and has room for every record
the scale writes. Round 25 mm stickers are the most common and sit well on spool
hubs. How to put one on a spool step by step: [Your first spools](first-spools.md).

| Tag | Recognised | The scale writes | Notes |
|---|---|---|---|
| **NTAG215** | yes, with contents | yes | **recommended** |
| NTAG216 | yes, with contents | yes | more memory, slightly pricier |
| NTAG213 | UID only, TigerTag with contents | TigerTag only | 144 bytes: enough for TigerTag, too small for the scale's other records |
| MIFARE Ultralight, Ultralight C | UID only | no | very stable to read |
| MIFARE Classic, not from Bambu | UID only | no | slower: a known spool shows up after 3 to 5 seconds, an unknown one after about ten, because the scale tries it as a Bambu tag first |
| Bambu Lab (MIFARE Classic) | yes, read and decrypted | **never** | the spool comes up by itself and can be created from the tag |
| Snapmaker (MIFARE Classic) | yes, with contents | no | automatic: from the first Snapmaker tag on, the scale reads them at once; **On** or **Off** in the [web interface](web.md) under **Settings** |
| Creality CFS (MIFARE Classic) | yes, with contents | yes | automatic, like Snapmaker |
| MIFARE DESFire | not reliably | no | may be found by its UID, not recommended |
| ISO 15693 (NFC-V), including Prusa OpenPrintTag | with the PN7160, OpenPrintTag with contents | OpenPrintTag: the remaining weight, if switched on | the PN532 cannot see this radio standard, see [OpenPrintTag](compatibility.md#openprinttag) |
| Tag with a 10-byte UID | no | no | seen by the reader, then ignored |
| Tag on metal or over a metal spool insert | poorly | no | do not stick tags on metal |

Which brand uses which tag, and how far each is supported:
[Spools, tags and printers](compatibility.md).

---

## Positioning - closer is not better

The most common cause of unreliable reads is the opposite of what most people
expect: a tag pressed directly against the reader often reads **worse** than one
a few millimetres away. At very close range the tag detunes the reader's
antenna, and the field collapses.

!!! tip "If a tag reads badly, add distance before replacing it"
    A gap of roughly **5 to 20 mm** is the sweet spot for most sticker tags. A
    few layers of foam tape or a small printed spacer under the tag is usually
    all it takes.

- Do not stick the tag onto metal or over a metal spool insert.

Bambu Lab spools rarely show this because their tag sits recessed inside the
spool core.

!!! tip "Slide the spool, and it depends on the maker"
    On the plate a spool can be shifted by about **1 cm**, towards the reader or
    away from it. A **Bambu Lab** spool reads best as **close to the reader as
    it goes**. Every **other tag** reads best the other way round: pushed
    **away** from the reader, because a tag close to the antenna reads worse.
    If a spool does not read, slide it a little before you change anything else.

!!! tip "Still only at very short range? Check the reader"
    Tags are recognised, but only at very short range or in one spot, wherever
    the spool sits? Then the reader is the likely cause: try a better board from
    another seller, see [Do not buy the cheapest PN532](../build/bom.md#genuine-chip).

---

## Lost reads and the location question

Now and then the reader briefly loses an NTAG although the spool has not moved.
The [location question](drying.md#location-on-removal) does not fall for it: it
checks the weight and only comes when you really lift the spool.

Below 50 g, or on a device without a load cell, the scale has only the reader to
go by. If the location list then opens on its own, check the positioning above,
or switch off **Location on removal** under **Settings → Spools & scale**.
