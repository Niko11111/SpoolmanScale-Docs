# Bill of materials

Everything you need for one scale. How the parts come together is in the
[build guide](index.md).

---

## Select your build { #select-your-build }

<div id="configurator" markdown>
Choosing your parts here needs JavaScript. Every part is also in the list below.
</div>

---

## All parts

Every row starts with its group. **Must**: every scale needs it. **Pick one**:
one part of the group is enough. **Option**: only if you want it. You do not
buy everything on this list.

<!-- parts:table -->

Prices as of <!-- parts:asof -->, per piece unless a pack is named, without shipping
and import duty. Where a shop lists euros, the dollar price is converted at
<!-- parts:rate --> and rounded up to a whole dollar. Prices change often, and the cheapest
shop depends on your country.

<a id="reader-choice"></a>
**PN532 or PN7160?** The PN532 is cheap (a few euros), fast and proven. It
reads all common filament tags on NTAG and MIFARE Classic: Bambu Lab, Creality CFS, Snapmaker, Anycubic ACE, TigerTag, OpenSpool and FilaMan (OpenTag3D, Qidi and Elegoo Canvas are planned).
Only **OpenPrintTag** (Prusa and others) is out of reach: it uses NFC-V
(ISO 15693), a radio standard the PN532 cannot receive. The PN7160 reads
every NFC Forum tag type, OpenPrintTag included, and
is the safer choice if more makers adopt it. It fits the PN532's slot but
needs its own NFC cover ([details](case.md#pn7160-cover)). For now it comes from one
source, Elechouse. Shipping, duty and fees add a lot: the module and two
cables to Germany came to <!-- parts:delivered-total --> in <!-- parts:asof -->, more than twice the list
price.

<a id="genuine-chip"></a>
??? tip "Do not buy the cheapest PN532"
    Several hundred scales run with a PN532, most without any trouble, and a
    cheap board is not necessarily a bad one. But some boards carry no genuine
    NXP chip, and it shows: tags are recognised, but only at very short range
    or in one sweet spot. Several users had exactly that, and a better board
    fixed it.

    **How to spot a good board**

    - Search AliExpress for **Elechouse**, or check the photos: the name
      printed on the board is a good sign. My second reader has it and cost
      5 to 6 dollars.
    - Or pick a seller who names a genuine NXP chip in the description.
    - Elechouse no longer sells the V3 itself, but dealers still have plenty
      in stock.

    **Reader found, wiring right, but it reads badly?** Then buy a better
    board from another seller before you open an issue or ask on Discord.

    **Want peace of mind for good?** Buy from Elechouse directly, but then
    take the PN7160. Their PN532 V4 costs about as much and has no DIP
    switches: the interface is set with a solder jumper and ships as HSU, so
    for I2C you have to resolder it. The PN7160 also reads OpenPrintTag.

??? more "Ask Elechouse for stock closer to you"
    The PN7160 comes only from the Elechouse shop, and for a single module
    shipping and import duty cost more than the module itself. If enough
    buyers ask, they may keep stock closer to their customers. Copy the text,
    fill in the brackets and send it to
    [service@elechouse.com](mailto:service@elechouse.com):

    ```text
    Subject: PN7160 NFC module: stock outside China?

    Hello Elechouse team,

    I found your PN7160 NFC module through SpoolmanScale
    (https://spoolmanscale.com), an open-source filament scale that
    recommends it. I would like to buy one, but for a single module,
    shipping and import duty to [country] come to about [amount], more
    than the module itself.

    Would you consider keeping some stock closer to your customers, for
    example in a fulfillment warehouse in Europe or the US, or selling
    through a marketplace such as AliExpress or Amazon? I would order
    there right away.

    Thank you and best regards,
    [name]
    ```

**The 8-pin cable is a must for every build:** over pin 8 the PN532 wakes the
scale when a tag is put on, and the PN7160 does not run without it. Order 2
to 3: one for the I/O socket, the rest as spares. Ordering the PN7160 from
Elechouse? Put the 8-pin cable in the same cart, you will not get it cheaper.
The 7-pin cable that comes with the display has a plug at both ends: cut in
the middle, one half goes to the DEBUG socket (HX711, PN7160), the other is a
spare. All sockets are described under
[Wiring](wiring.md#display-connectors).

The STEMMA QT cables are only needed for the climate sensor or if the
NAU7802 should be removable later. You still solder, see
[build guide, step 4](index.md#4-wiring).

Prefer one cart? A community member put together an AliExpress list of parts
for the PN532 build that also work well (the older list from before 0.9.0, an
update follows soon):
:material-arrow-right-circle-outline: [SpoolmanScale parts list on AliExpress](https://www.aliexpress.com/p/wish-manage/share.html?spm=a2g0o.cart.headerAcount.6.321738dayZTIa0&wishGroupId=800000022363334&smbPageCode=wishlist-amp&spreadId=E95BDFF0E1B4367408F1423D8C0ABF206981C084C10F93E3EE124B0AFA678D69)

Why these parts, PN532 or PN7160, NAU7802 or HX711, and why no bigger
display: [Hardware choices](../help/hardware.md).

Even the NAU7802 and the load cell can be left out. Without them the device works
as a tag terminal, just without weights; switch off **Settings → Spools &
scale → Scale fitted**.

---

## Other material

- A power supply with 5 V and at least 1 A, ideally USB-A with a USB-A to
  USB-C cable. Why: [Power & battery](power.md)
- Thin wire in 6 colours (black, red, yellow, green, orange, violet, about 30 to 40 cm each)
- Thin heat shrink tubing (1.5 to 3 mm) for every solder joint and for the unused DEBUG wires
- Only for an experimental distribution from the wiring plan, depending on the
  variant: WAGO 221 lever connectors (5-way 221-415; where only two parts share
  a line, 3-way 221-413 is enough), a small piece of stripboard or a 6-pin screw
  terminal at 2.54 mm pitch
- Screws, what each one is for is under [Assembly](assembly.md#screws):

| Screw | Count |
|---|---|
| M5, 20 to 25 mm | 2 |
| M4, 12 to 20 mm | 2 |
| M2.5x5 self-tapping | 9 |
| M2x4.4 self-tapping ([example](https://a.aliexpress.com/_EyCD3rS)) | 2 to 4 |

---

## Cost

<!-- parts:cost -->

Most of it ships from China, expect **6 to 15 days**.

If you order from the EU, the new EU duty on parcels from China brings an
AliExpress order to around **€100**. It pays to look for the parts one by
one: electronics distributors such as [Digi-Key](https://www.digikey.com) ship
for free above a minimum order, to Europe from €75. Depending on your country,
some parts are also on Amazon, eBay or at a local shop.

You print the case yourself, see [Printing the case](case.md).
