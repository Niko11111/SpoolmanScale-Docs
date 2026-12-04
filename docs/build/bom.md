# Bill of materials

Everything you need for one scale. How the parts come together is in the
[build guide](index.md).

---

## All parts

Every row starts with its group. **Must**: every scale needs it. **Pick one**:
one part of the group is enough. **Option**: only if you want it. You do not
buy everything on this list.

| Image | Group | Part | Link, price |
|---|---|---|---|
| ![](../assets/images/parts/wt32.png) | **Display** · must | WT32-SC01 **Plus** (ESP32-S3, 480×320, ST7796). The plain WT32-SC01 does not work | [AliExpress](https://de.aliexpress.com/item/1005006050379552.html) $53 · [Digi-Key](https://www.digikey.com/en/products/detail/seeed-technology-co-ltd/104990762/17180805) $30 |
| ![](../assets/images/parts/pn532.png) | **Reader** · pick one | PN532, budget and proven, does not read OpenPrintTag ([which reader?](#reader-choice)) | [AliExpress](https://a.aliexpress.com/_ExScN8M) $5 to $8 |
| ![](../assets/images/parts/pn7160.png) | **Reader** · pick one | Elechouse PN7160 NFC module, I2C version, reads most tags including OpenPrintTag (firmware 0.9.0 onwards, [which reader?](#reader-choice)) | [Elechouse](https://www.elechouse.com/product/pn7160-nfc-rfid-module/) $22 |
| ![](../assets/images/parts/nau7802.png) | **ADC** · pick one | NAU7802 (Adafruit recommended) | [AliExpress](https://de.aliexpress.com/item/1005011685825986.html) · [AliExpress, with screw terminal](https://de.aliexpress.com/item/1005012212902964.html) $14 · [Adafruit](https://www.adafruit.com/product/4538) $6 |
| ![](../assets/images/parts/hx711.png) | **ADC** · pick one | HX711, cheaper (firmware 0.9.0 onwards). Takes its 3.3 V from the DEBUG socket, see [Wiring](wiring.md#display-connectors) | [AliExpress](https://de.aliexpress.com/item/1005010026091660.html) $3, variant "HX711 AD Module" |
| ![](../assets/images/parts/loadcell.png) | **Load cell** · must | YZC-133 **2 kg** beam cell (5 kg works too) | [AliExpress](https://a.aliexpress.com/_EuhhVF2) · [AliExpress](https://de.aliexpress.com/item/1005010026091660.html) $5, variant "2kg", HX711 in the same shop |
| ![](../assets/images/parts/cable_8p.png) | **Cable** · must | **8-pin cable, 2 to 3**: MX1.25 (Molex PicoBlade), about 20 cm, for the I/O socket | [Elechouse](https://www.elechouse.com/product/mx1-25mm-to-single-p-header-cable-8p/) $1 · [Digi-Key](https://www.digikey.com/en/products/detail/molex/2181120802/14309246) $5 |
|  | **Cable** · comes with the display | 7-pin cable for the DEBUG socket (HX711, PN7160, climate sensor) | - |
| ![](../assets/images/parts/jst_cables.png) | **Cable** · option | STEMMA QT / Qwiic, JST SH 1.0, 4-pin: QT to QT 100 mm (climate sensor), QT to Dupont (removable NAU7802) | [AliExpress](https://de.aliexpress.com/item/1005011904682215.html) $3 for 3 |
| ![](../assets/images/parts/usbc_mount.png) | **USB-C** · pick one | Panel mount cable 90°, 30 cm, full USB-C PD + data, plug and play, no soldering | [AliExpress](https://de.aliexpress.com/item/1005003488021890.html) $7 plus about $7 shipping |
| ![](../assets/images/parts/usbc_pigtail.png)<br>![](../assets/images/parts/usbc_socket.png) | **USB-C** · pick one | To solder, cheaper: 90° plug with open end, variant "Type C 4Pin 25CM", and a socket with mounting plate, variant "4Pin". 4-pin keeps the data lines, so flashing over USB still works. Test once with a USB-C to USB-C cable from a charger: if the scale stays dark, the socket lacks the CC resistors | [Plug](https://de.aliexpress.com/item/1005010499911527.html) $3 · [Socket](https://de.aliexpress.com/item/1005007596840310.html) $3 for 5 |
| ![](../assets/images/parts/sht41.png) | **Climate** · option | SHT41 for temperature and humidity where the filament is stored, firmware 0.9.0 onwards. Runs on the I2C bus at 3.3 V; how to connect it follows | [Adafruit 5776](https://www.adafruit.com/product/5776) $6 · [AliExpress](https://de.aliexpress.com/item/1005005699292310.html) $6, variant SHT41 |
| ![](../assets/images/parts/speaker.png) | **Sound** · option | Speaker for the SPK socket, firmware 0.9.0 onwards: 4 to 8 Ω, 1 to 3 W, 2-pin MX1.25 plug. The closed box 25 × 35 mm, **8 Ω 2 W**, has no bare metal at the back and is loud enough at the default volume. Tape or hot glue | [AliExpress](https://de.aliexpress.com/item/1005008777164016.html) $3 · [Adafruit 3923](https://www.adafruit.com/product/3923) |
| ![](../assets/images/parts/ntag215.png) | **Tags** · option | **NTAG215** stickers, 25 mm: the scale writes its own format, OpenSpool, TigerTag and others. NTAG213 is too small to write, see [NFC tags](../use/tags.md#which-tags-work). Sold everywhere, Amazon or a local shop is often just as cheap | [AliExpress](https://de.aliexpress.com/item/1005012748390237.html) $10 for 50 |
| ![](../assets/images/parts/mifare1k.png) | **Tags** · option | **MIFARE Classic 1K** (S50), for rebuilding Creality spools. Plain S50 is enough, no "magic" tags needed; not Ultralight, DESFire or 4K. Also on Amazon or at a local shop | [AliExpress](https://de.aliexpress.com/item/1005013651517231.html) $6 for 20 |
|  | **Printer** · option | **Phomemo M220** label printer, prints spool labels over Bluetooth | - |
| ![](../assets/images/parts/espdb.png) | **Debug** · option | Debug board ZXACC-ESPDB. Hardly needed any more: only if you plan to work on the firmware yourself, it makes recovering the board safer. Comes with a 7-pin cable with plugs at both ends | [AliExpress](https://a.aliexpress.com/_Eu5Y0Ug) $11 |

Prices as of December 2026, per piece unless a pack is named, without shipping
and import duty. Euro prices are converted at 1.17 and rounded up to whole
dollars. They change often, and the cheapest shop depends on your country.

<a id="reader-choice"></a>
**PN532 or PN7160?** The PN532 is cheap (a few euros), fast and proven. It
reads all common filament tags on NTAG and MIFARE Classic: Bambu Lab, Creality CFS, Snapmaker, Anycubic ACE, TigerTag, OpenSpool and FilaMan (OpenTag3D, Qidi and Elegoo Canvas are planned).
Only **OpenPrintTag** (Prusa and others) is out of reach: it uses NFC-V
(ISO 15693), a radio standard the PN532 cannot receive. The PN7160 reads
every NFC Forum tag type, OpenPrintTag included, and
is the safer choice if more makers adopt it. For now it comes from one
source, Elechouse. Shipping, duty and fees add a lot: the module and two
cables to Germany came to $53 in December 2026, more than twice the list
price.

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
👉 [SpoolmanScale parts list on AliExpress](https://www.aliexpress.com/p/wish-manage/share.html?spm=a2g0o.cart.headerAcount.6.321738dayZTIa0&wishGroupId=800000022363334&smbPageCode=wishlist-amp&spreadId=E95BDFF0E1B4367408F1423D8C0ABF206981C084C10F93E3EE124B0AFA678D69)

Why these parts, PN532 or PN7160, NAU7802 or HX711, and why no bigger
display: [Hardware choices](../help/hardware.md).

Even the NAU7802 and the load cell can be left out. Without them the device works
as a tag terminal, just without weights; switch off **Settings → Spools &
scale → Scale fitted**.

---

## Other material

- Thin wire in 6 colours (black, red, yellow, green, orange, violet, about 30 to 40 cm each)
- Thin heat shrink tubing (1.5 to 3 mm) for every solder joint and for the unused DEBUG wires
- Screws, what each one is for is under [Assembly](assembly.md#screws):

| Screw | Count |
|---|---|
| M5, 20 to 25 mm | 2 |
| M4, 12 to 20 mm | 2 |
| M2.5x5 self-tapping | 9 |
| M2x4.4 self-tapping ([example](https://a.aliexpress.com/_EyCD3rS)) | 2 to 4 |

---

## Cost

| Item | Roughly |
|---|---|
| WT32-SC01 Plus | $30 (Digi-Key) to $53 (AliExpress) |
| Reader, ADC, load cell, cables, USB-C | $25 to $50 with the PN532 |
| PN7160 from Elechouse instead | module and two cables to Germany, December 2026: $24 of goods plus $10 shipping, $11 duty and handling and $9 VAT, **$53** in total |
| Screws, wire, heat shrink | about $6 |
| Shipping, customs and fees | depends on your country |
| **Total** | **about $60 to $110** |

Most of it ships from China, expect **6 to 15 days**.

If you order from the EU, the new EU duty on parcels from China brings an
AliExpress order to around **€100**. It pays to look for the parts one by
one: electronics distributors such as [Digi-Key](https://www.digikey.com) ship
for free above a minimum order, to Europe from €75. Depending on your country,
some parts are also on Amazon, eBay or at a local shop.

You print the case yourself, see [Printing the case](case.md).
