# Stückliste

Alles, was du für eine Waage brauchst. Wie die Teile zusammenkommen, steht in
der [Bauanleitung](index.md).

---

## Alle Teile

Jede Zeile beginnt mit ihrer Gruppe. **Pflicht**: braucht jede Waage.
**Eins wählen**: ein Teil der Gruppe reicht. **Option**: nur, wenn du es willst.
Du kaufst nicht alles auf dieser Liste.

| Bild | Gruppe | Teil | Link, Preis |
|---|---|---|---|
| ![](../assets/images/parts/wt32.png) | **Display** · Pflicht | WT32-SC01 **Plus** (ESP32-S3, 480x320, ST7796). Das einfache WT32-SC01 geht nicht | [AliExpress](https://de.aliexpress.com/item/1005006050379552.html) 45 € · [Digi-Key](https://www.digikey.de/de/products/detail/seeed-technology-co-ltd/104990762/17180805) 32 € |
| ![](../assets/images/parts/pn532.png) | **Reader** · eins wählen | PN532, günstig und bewährt, liest kein OpenPrintTag ([welcher Reader?](#reader-choice)) | [AliExpress](https://a.aliexpress.com/_ExScN8M) 4 bis 6 € |
| ![](../assets/images/parts/pn7160.png) | **Reader** · eins wählen | Elechouse PN7160 NFC-Modul, I2C-Version, liest die meisten Tags inklusive OpenPrintTag (ab Firmware 0.9.0, [welcher Reader?](#reader-choice)) | [Elechouse](https://www.elechouse.com/product/pn7160-nfc-rfid-module/) $22 |
| ![](../assets/images/parts/nau7802.png) | **AD-Wandler** · eins wählen | NAU7802 (Adafruit empfohlen) | [AliExpress](https://de.aliexpress.com/item/1005011685825986.html) · [AliExpress, mit Schraubklemme](https://de.aliexpress.com/item/1005012212902964.html) 12 € · [Adafruit](https://www.adafruit.com/product/4538) $6 |
| ![](../assets/images/parts/hx711.png) | **AD-Wandler** · eins wählen | HX711, günstiger (ab Firmware 0.9.0). Holt sich 3,3 V von der DEBUG-Buchse, siehe [Verkabelung](wiring.md#display-connectors) | [AliExpress](https://de.aliexpress.com/item/1005010026091660.html) 2 €, Variante "HX711 AD Module" |
| ![](../assets/images/parts/loadcell.png) | **Wägezelle** · Pflicht | YZC-133 **2 kg** Balkenzelle (5 kg geht auch) | [AliExpress](https://a.aliexpress.com/_EuhhVF2) · [AliExpress](https://de.aliexpress.com/item/1005010026091660.html) 4 €, Variante "2kg", HX711 im selben Shop |
| ![](../assets/images/parts/cable_8p.png) | **Kabel** · Pflicht | **8-poliges Kabel, 2 bis 3 Stück**: MX1.25 (Molex PicoBlade), ca. 20 cm, für die I/O-Buchse | [Elechouse](https://www.elechouse.com/product/mx1-25mm-to-single-p-header-cable-8p/) $1 · [Digi-Key](https://www.digikey.de/en/products/detail/molex/2181120802/14309246) ca. 4 € |
|  | **Kabel** · liegt dem Display bei | 7-poliges Kabel für die DEBUG-Buchse (HX711, PN7160, Klimasensor) | - |
| ![](../assets/images/parts/jst_cables.png) | **Kabel** · Option | STEMMA QT / Qwiic, JST SH 1.0, 4-polig: QT auf QT 100 mm (Klimasensor), QT auf Dupont (NAU7802 steckbar) | [AliExpress](https://de.aliexpress.com/item/1005011904682215.html) 2 € für 3 |
| ![](../assets/images/parts/usbc_mount.png) | **USB-C** · eins wählen | Einbaukabel 90°, 30 cm, volles USB-C PD + Daten, Plug-and-Play, ohne Löten | [AliExpress](https://de.aliexpress.com/item/1005003488021890.html) 6 € plus ca. 6 € Versand |
| ![](../assets/images/parts/usbc_pigtail.png)<br>![](../assets/images/parts/usbc_socket.png) | **USB-C** · eins wählen | Zum Löten, günstiger: 90°-Stecker mit offenem Ende, Variante "Type C 4Pin 25CM", und Buchse mit Befestigungsplatte, Variante "4Pin". 4-polig führt die Datenleitungen mit, so geht Flashen über USB weiter. Einmal mit einem USB-C-auf-USB-C-Kabel an einem Ladegerät testen: Bleibt die Waage dunkel, fehlen der Buchse die CC-Widerstände | [Stecker](https://de.aliexpress.com/item/1005010499911527.html) 2 € · [Buchse](https://de.aliexpress.com/item/1005007596840310.html) 2 € für 5 |
| ![](../assets/images/parts/sht41.png) | **Klima** · Option | SHT41 für Temperatur und Luftfeuchte am Lagerort, ab Firmware 0.9.0. Läuft am I2C-Bus mit 3,3 V; wie er angeschlossen wird, folgt | [Adafruit 5776](https://www.adafruit.com/product/5776) $6 · [AliExpress](https://de.aliexpress.com/item/1005005699292310.html) 4 €, Variante SHT41 |
| ![](../assets/images/parts/speaker.png) | **Ton** · Option | Lautsprecher für die SPK-Buchse, ab Firmware 0.9.0: 4 bis 8 Ω, 1 bis 3 W, 2-poliger MX1.25-Stecker. Die geschlossene Box 25 × 35 mm, **8 Ω 2 W**, hat hinten kein blankes Metall und ist bei der Standardlautstärke laut genug. Klebeband oder Heißkleber | [AliExpress](https://de.aliexpress.com/item/1005008777164016.html) 2 € · [Adafruit 3923](https://www.adafruit.com/product/3923) |
| ![](../assets/images/parts/ntag215.png) | **Tags** · Option | **NTAG215**-Aufkleber, 25 mm: Die Waage schreibt ihr eigenes Format, OpenSpool, TigerTag und andere. NTAG213 ist zum Beschreiben zu klein, siehe [NFC-Tags](../use/tags.md#welche-tags-funktionieren). Gibt es überall, bei Amazon oder vor Ort oft genauso günstig | [AliExpress](https://de.aliexpress.com/item/1005012748390237.html) 8 € für 50 |
| ![](../assets/images/parts/mifare1k.png) | **Tags** · Option | **MIFARE Classic 1K** (S50), zum Nachbauen von Creality-Spulen. Einfache S50 reichen, keine "Magic"-Tags nötig; nicht Ultralight, DESFire oder 4K. Auch bei Amazon oder vor Ort | [AliExpress](https://de.aliexpress.com/item/1005013651517231.html) 4 € für 20 |
|  | **Drucker** · Option | **Phomemo M220**-Etikettendrucker, druckt Spulenetiketten per Bluetooth | - |
| ![](../assets/images/parts/espdb.png) | **Debug** · Option | Debug-Board ZXACC-ESPDB. Wird eigentlich nicht mehr gebraucht: nur wenn du selbst an der Firmware arbeiten willst, lässt sich das Board damit sicherer wiederherstellen. Ein 7-poliges Kabel mit Steckern an beiden Enden liegt bei | [AliExpress](https://a.aliexpress.com/_Eu5Y0Ug) 9 € |

Preise: Stand Dezember 2026, je Stück, wo keine Packung genannt ist, ohne
Versand und Einfuhrzoll, auf volle Euro gerundet. Elechouse und Adafruit
rechnen in Dollar ab, deshalb stehen sie in Dollar da. Die Preise ändern sich
oft, und der günstigste Shop hängt von deinem Land ab.

<a id="reader-choice"></a>
**PN532 oder PN7160?** Der PN532 ist günstig (ein paar Euro), schnell und
bewährt. Er liest alle gängigen Filament-Tags auf NTAG und MIFARE Classic:
Bambu Lab, Creality CFS, Snapmaker, Anycubic ACE, TigerTag, OpenSpool und FilaMan (OpenTag3D, Qidi und Elegoo Canvas sind geplant). Nur **OpenPrintTag** (Prusa und andere) geht mit
ihm nicht: Es funkt nach NFC-V (ISO 15693), das der PN532 nicht empfängt. Der
PN7160 liest alle Tag-Typen des NFC Forums, OpenPrintTag eingeschlossen, und
ist die sichere Wahl, falls weitere
Hersteller darauf setzen. Ihn gibt es derzeit nur bei Elechouse. Versand, Zoll
und Gebühren kommen kräftig dazu: Modul und zwei Kabel nach Deutschland
kosteten im Dezember 2026 zusammen $53, mehr als das Doppelte des
Listenpreises.

**Das 8-polige Kabel ist bei jedem Aufbau Pflicht:** Über Pin 8 weckt der
PN532 die Waage, wenn ein Tag aufgelegt wird, und der PN7160 läuft ohne ihn
gar nicht. Bestell 2 bis 3 Stück: eins für die I/O-Buchse, der Rest als
Reserve. Bestellst du den PN7160 bei Elechouse, leg das 8-polige Kabel gleich
mit in den Warenkorb, günstiger bekommst du es nicht. Das 7-polige Kabel, das
dem Display beiliegt, hat an beiden Enden einen Stecker: in der Mitte
geteilt, geht eine Hälfte an die DEBUG-Buchse (HX711, PN7160), die andere
bleibt als Reserve. Alle Buchsen stehen unter
[Verkabelung](wiring.md#display-connectors).

Die STEMMA-QT-Kabel brauchst du nur für den Klimasensor oder wenn der
NAU7802 später abziehbar sein soll. Gelötet wird trotzdem, siehe
[Bauanleitung, Schritt 4](index.md#4-verkabeln).

Lieber alles in einem Warenkorb? Ein Nutzer aus der Community hat eine
AliExpress-Liste mit Teilen für den Aufbau mit PN532 zusammengestellt, die
ebenfalls gut funktionieren (noch die ältere Liste von vor 0.9.0, ein Update
folgt bald):
👉 [SpoolmanScale-Teileliste auf AliExpress](https://www.aliexpress.com/p/wish-manage/share.html?spm=a2g0o.cart.headerAcount.6.321738dayZTIa0&wishGroupId=800000022363334&smbPageCode=wishlist-amp&spreadId=E95BDFF0E1B4367408F1423D8C0ABF206981C084C10F93E3EE124B0AFA678D69)

Warum diese Teile, PN532 oder PN7160, NAU7802 oder HX711, und warum kein
größeres Display: [Hardware-Entscheidungen](../help/hardware.md).

Selbst NAU7802 und Wägezelle kann man weglassen. Ohne sie arbeitet das Gerät als
Tag-Terminal, nur ohne Gewichte; dazu **Einstellungen → Spulen & Waage → Waage
vorhanden** ausschalten.

---

## Weiteres Material

- Dünne Litze in 6 Farben (schwarz, rot, gelb, grün, orange, violett, je etwa 30 bis 40 cm)
- Dünner Schrumpfschlauch (1,5 bis 3 mm) für jede Lötstelle und die unbenutzten DEBUG-Adern
- Schrauben, wofür welche ist steht unter [Zusammenbau](assembly.md#schrauben):

| Schraube | Anzahl |
|---|---|
| M5, 20 bis 25 mm | 2 |
| M4, 12 bis 20 mm | 2 |
| M2,5x5 Blechschraube | 9 |
| M2x4,4 Blechschraube ([Beispiel](https://a.aliexpress.com/_EyCD3rS)) | 2 bis 4 |

---

## Kosten

| Posten | Ungefähr |
|---|---|
| WT32-SC01 Plus | 32 € (Digi-Key) bis 45 € (AliExpress) |
| Reader, AD-Wandler, Wägezelle, Kabel, USB-C | 20 bis 45 € mit PN532 |
| PN7160 von Elechouse stattdessen | Modul und zwei Kabel nach Deutschland, Dezember 2026: $24 Ware plus $10 Versand, $11 Zoll und Abwicklung und $9 Mehrwertsteuer, zusammen **$53** (ca. 45 €) |
| Schrauben, Litze, Schrumpfschlauch | ca. 5 € |
| Versand, Zoll und Gebühren | je nach Land |
| **Gesamt** | **ca. 55 bis 95 €** |

Das meiste kommt aus China, rechne mit **6 bis 15 Tagen** Lieferzeit.

Mit dem neuen EU-Zoll auf Pakete aus China kostet eine Bestellung bei
AliExpress aus der EU eher **100 Euro**. Es lohnt sich, die Teile einzeln zu
suchen: Elektronikhändler wie [Digi-Key](https://www.digikey.com) liefern ab
einem Mindestbestellwert versandkostenfrei, nach Europa ab 75 Euro. Je nach
Land gibt es einige Teile auch bei Amazon, eBay oder einem Händler vor Ort.

Das Gehäuse druckst du selbst, siehe [Gehäuse drucken](case.md).
