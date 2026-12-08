# Your first spools

The scale recognises a spool by its NFC tag. You need a
[backend](backends.md) (Spoolman, FilaMan, BamBuddy or Spooly) and ideally a
tag on every spool. Some spools come with one built in; on all others you stick one on.
Without a tag it works too: [Spools without a tag](#spools-without-a-tag).

---

## A spool with the maker's tag

Put the spool on. If your backend does not know it yet, the scale asks whether
to create it. Vendor, material and colour come from the tag, and the scale
measures the weight. This works with Bambu Lab, Creality CFS, Snapmaker,
Anycubic ACE, TigerTag, OpenSpool and FilaMan, and with the PN7160 reader also
OpenPrintTag. Which tag works with which reader:
[Spools, tags & printers](compatibility.md).

![The card for a spool the backend does not know](../assets/images/ui/en/fs01_bambu_card.png)

![Create: filament and spool from the tag's data](../assets/images/ui/en/fs02_bambu_create.png)

Anybody can write to a tag that is not from a maker. The scale therefore always
shows what it is about to create before it does.

---

## Sticking on a tag

Stick an **NTAG215** sticker (round, 25 mm) on the outside of the flange, 55 mm
from the centre of the spool. Not on metal. 50 of them cost about 10
euros/dollars. Other tags that work are listed under [NFC tags](tags.md).

![Where the sticker goes on the spool](../assets/images/tags/sticker_position_en.svg)

Put the spool on and choose **New from database**. Then pick vendor, material
and colour, and you are done.

![An unknown tag: Link, New from database, Copy, Just weigh](../assets/images/ui/en/fs03_ntag_card.png)

![Choosing the colour](../assets/images/ui/en/fs06_db_colour.png)

??? tip "Stick a tag on both sides"
    Turn on **Ask for a second tag** under **Settings → Connection → More
    options**. After linking, the scale asks you to flip the spool and put the
    second tag on. This works with Spoolman 0.27 and later and FilaMan 1.3.1
    and later.

    ![The question for the second tag](../assets/images/ui/en/fs12_second_tag.png)

??? info "The entry is missing from the database"
    Create a similar spool and change the colour in the backend. Or create the
    spool in the backend and link it at the scale afterwards.

---

## Linking a spool

If the spool is already in your backend, you only need to link the tag. Put the
spool on and tap **Link**. Then pick the spool from the list, sorted by vendor,
material and colour, or enter the spool ID from your backend.

![Pick from the list or enter the ID](../assets/images/ui/en/fs13_link_entry.png)

![The list, vendor first](../assets/images/ui/en/fs14_link_vendor.png)

This works with every tag, including those that already carry data. The spool
whose remaining weight matches the pad comes first. More on linking and on
spools with several tags is under [NFC tags](tags.md).

---

## Spools without a tag

A spool works without a tag too. The scale then knows it only by its number.

### Finding it by its ID

Put the spool on and tap **Spool by ID**. Type the ID from your backend or the
label, tap **Search**, then **This spool**. The status bar says **Loaded by ID -
no tag**. The weight is saved only when you tap **Update Weight**.

![The spool behind ID 9](../assets/images/ui/en/nt02_id_found.png)

![Loaded by ID: the spool's data, the weight still to save](../assets/images/ui/en/nt03_id_loaded.png)

### Creating a new one

In the same pad, before the first digit, tap **New spool**. Pick an active or
archived spool as the template, or **New from database**. After **Create** the
scale shows the new number: write it on the spool. A label from a
[label printer](labels.md) carries it large.

![Spool by ID: New spool before the first digit](../assets/images/ui/en/nt01_id_pad.png)

![The new spool's number](../assets/images/ui/en/nt04_new_created.png)

### Taking off the empty spool { #taking-off-an-empty-spool }

For a spool the scale does not know, or as a kitchen scale: **hold TARE**. The
same list opens as when you
[add a spool](#choosing-the-empty-spool-when-you-add-a-spool), with
**No offset** at the top. Pick an empty spool or type its weight.

![Holding TARE: which empty spool is taken off](../assets/images/ui/en/ws_tare_list.png)

From then on the scale takes that weight off the display: empty it shows
-240 g, for example, and 1000 g with a 1240 g spool on it. The offset stands
under **TARE**, here -240. A tap on **TARE** removes the offset and keeps the
zero; the next tap zeroes as usual.

![The offset under TARE, the scale shows the net weight](../assets/images/ui/en/ws_tare_offset.png)

The offset only changes the display while no spool with an empty weight of its
own is recognised. Nothing of it reaches your backend, and a restart clears
it.

---

## Choosing the empty spool when you add a spool

A refill on another maker's spool, respooled filament, a printed spool: then
the empty weight from your backend is wrong. The card that adds a spool has
**Options** between **Create** and **Cancel**, and so does the card for a copy.

![Options on the card, with the chosen empty spool under it](../assets/images/ui/en/fs15_card_options.png)

Under **Options** you set the **price** and the **empty spool** of the new
spool. If the filament has no density, **Density** is there too. **Done** takes
you back to the card.

![The Options popup](../assets/images/ui/en/fs16_options.png)

**Empty spool** opens the list:

- **Automatic**: the empty weight from your backend, as before
- the two you picked last
- **My spools**: your own, set up on the web page
  [Empty spools](web.md#empty-spools)
- **From the server**: your backend's makers with an empty weight, for
  BamBuddy its spool catalog
- **Makers**: every spool of SpoolmanDB, built in, by first letter
- **Type in**: the weight on the keypad

![Which empty spool?](../assets/images/ui/en/fs17_spool_list.png)

![Makers by letter, the spool's maker has a green frame](../assets/images/ui/en/fs18_spool_makers.png)

An example: a 1000 g Bambu refill on a 189 g Sunlu spool weighs 1189 g. With
Bambu's 250 g the card shows 939 g, with the Sunlu spool 1000 g.

!!! note "This spool only"
    The chosen empty spool goes to the new spool only. The filament and the
    maker in your backend stay as they are.

---

## A part-used spool and the empty weight

The scale works out *weight on the scale minus the empty spool*. The empty
weight starts from your backend's database (spool, then filament, then vendor).
With none stored, the scale offers to enter one.

If the value is wrong, for example on cheap filament or a printed core, tap
**Update Weight**, then **Options**, and choose **Weigh the empty spool** or
**Enter the empty weight**. Then you pick what the value applies to.
**Pick the empty spool** opens the same list as when you add a spool; the
value then applies to this spool only.

![Weight popup, options](../assets/images/ui/en/fs09_weight_options.png)

![Which spools the value applies to](../assets/images/ui/en/fs10_tare_scope.png)

An example: 612 g on the scale, 250 g empty spool, so 362 g of filament. If the
empty weight is 30 g off, that is about 3 % of a 1 kg spool.

??? info "Depends on the backend"
    Spoolman and FilaMan: this spool only, all spools of the filament, or all
    of the vendor. BamBuddy with its own inventory: this spool only. BamBuddy
    with Spoolman behind it: enter the empty weight in Spoolman itself.

If you do not know the empty weight, weigh the spool once it is empty.
