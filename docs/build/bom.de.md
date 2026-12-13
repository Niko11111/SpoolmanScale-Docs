# Stückliste

Alles, was du für eine Waage brauchst. Wie die Teile zusammenkommen, steht in
der [Bauanleitung](index.md).

---

## Stell deine Waage zusammen { #select-your-build }

<div id="configurator" markdown>
Die Auswahl hier braucht JavaScript. Alle Teile stehen auch in der Liste unten.
</div>

---

## Alle Teile

Jede Zeile beginnt mit ihrer Gruppe. **Pflicht**: braucht jede Waage.
**Eins wählen**: ein Teil der Gruppe reicht. **Option**: nur, wenn du es willst.
Du kaufst nicht alles auf dieser Liste.

<!-- parts:table -->

Preise: Stand <!-- parts:asof -->, je Stück, wo keine Packung genannt ist, ohne
Versand und Einfuhrzoll, auf volle Euro aufgerundet (Kurs <!-- parts:rate --> Dollar je Euro). Elechouse und Adafruit
rechnen in Dollar ab, deshalb stehen sie in Dollar da. Die Preise ändern sich
oft, und der günstigste Shop hängt von deinem Land ab.

<a id="reader-choice"></a>
**PN532 oder PN7160?** Der PN532 ist günstig (ein paar Euro), schnell und
bewährt. Er liest alle gängigen Filament-Tags auf NTAG und MIFARE Classic:
Bambu Lab, Creality CFS, Snapmaker, Anycubic ACE, TigerTag, OpenSpool und FilaMan (OpenTag3D, Qidi und Elegoo Canvas sind geplant). Nur **OpenPrintTag** (Prusa und andere) geht mit
ihm nicht: Es funkt nach NFC-V (ISO 15693), das der PN532 nicht empfängt. Der
PN7160 liest alle Tag-Typen des NFC Forums, OpenPrintTag eingeschlossen, und
ist die sichere Wahl, falls weitere
Hersteller darauf setzen. Er passt ins Fach des PN532, braucht
aber ein eigenes NFC-Cover ([Details](case.md#pn7160-cover)). Ihn gibt es derzeit nur bei Elechouse. Versand, Zoll
und Gebühren kommen kräftig dazu: Modul und zwei Kabel nach Deutschland
kosteten im <!-- parts:asof --> zusammen <!-- parts:delivered-total -->, mehr als das Doppelte des
Listenpreises.

<a id="genuine-chip"></a>
??? tip "Nicht den billigsten PN532 kaufen"
    Einige hundert Waagen laufen mit einem PN532, die meisten ohne Probleme,
    und ein günstiges Board ist nicht automatisch schlecht. Auf manchen Boards
    sitzt aber kein Original-Chip von NXP, und das merkt man: Tags werden
    erkannt, aber nur aus sehr kurzer Entfernung oder an einer einzigen Stelle.
    Mehrere Nutzer hatten genau das, und ein besseres Board hat es behoben.

    **Woran man ein gutes Board erkennt**

    - Bei AliExpress nach **Elechouse** suchen oder auf die Fotos schauen:
      Steht der Name auf dem Board, ist das ein gutes Zeichen. Mein zweiter
      Reader trägt ihn und hat 5 bis 6 Dollar gekostet.
    - Oder einen Händler nehmen, der in der Beschreibung einen Original-Chip
      von NXP nennt.
    - Elechouse selbst verkauft den V3 nicht mehr, bei Händlern gibt es ihn
      aber noch reichlich.

    **Reader erkannt, richtig verkabelt, liest aber schlecht?** Dann kauf ein
    besseres Board bei einem anderen Händler, bevor du ein Issue aufmachst
    oder auf Discord fragst.

    **Ein für alle Mal Ruhe?** Dann direkt bei Elechouse kaufen, aber gleich
    den PN7160. Deren PN532 V4 kostet ungefähr gleich viel und hat keine
    DIP-Schalter mehr: Die Schnittstelle wird per Lötbrücke gewählt und steht
    ab Werk auf HSU, für I2C muss man umlöten. Der PN7160 liest dazu
    OpenPrintTag.

??? more "Elechouse nach einem Lager in deiner Nähe fragen"
    Den PN7160 gibt es nur im Shop von Elechouse, und bei einem einzelnen
    Modul kosten Versand und Einfuhrzoll mehr als das Modul selbst. Fragen
    genug Käufer nach, lagern sie vielleicht auch näher bei ihren Kunden.
    Kopier den Text, füll die Klammern aus und schick ihn an
    [service@elechouse.com](mailto:service@elechouse.com). Die Mail ist auf
    Englisch, damit Elechouse sie direkt lesen kann:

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
:material-arrow-right-circle-outline: [SpoolmanScale-Teileliste auf AliExpress](https://www.aliexpress.com/p/wish-manage/share.html?spm=a2g0o.cart.headerAcount.6.321738dayZTIa0&wishGroupId=800000022363334&smbPageCode=wishlist-amp&spreadId=E95BDFF0E1B4367408F1423D8C0ABF206981C084C10F93E3EE124B0AFA678D69)

Warum diese Teile, PN532 oder PN7160, NAU7802 oder HX711, und warum kein
größeres Display: [Hardware-Entscheidungen](../help/hardware.md).

Selbst NAU7802 und Wägezelle kann man weglassen. Ohne sie arbeitet das Gerät als
Tag-Terminal, nur ohne Gewichte; dazu **Einstellungen → Spulen & Waage → Waage
vorhanden** ausschalten.

---

## Weiteres Material

- Ein Netzteil mit 5 V und mindestens 1 A, am besten USB-A mit einem Kabel
  von USB-A auf USB-C. Warum: [Strom & Akku](power.md)
- Dünne Litze in 6 Farben (schwarz, rot, gelb, grün, orange, violett, je etwa 30 bis 40 cm)
- Dünner Schrumpfschlauch (1,5 bis 3 mm) für jede Lötstelle und die unbenutzten DEBUG-Adern
- Nur für eine experimentelle Verteilung aus dem Verkabelungsplan, je nach Variante:
  WAGO-Hebelklemmen 221 (5-fach 221-415, wo nur zwei Teile eine Leitung teilen
  reicht 3-fach 221-413), ein kleines Stück Streifenrasterplatine oder eine
  6-polige Schraubklemme im Raster 2,54 mm
- Schrauben, wofür welche ist steht unter [Zusammenbau](assembly.md#schrauben):

| Schraube | Anzahl |
|---|---|
| M5, 20 bis 25 mm | 2 |
| M4, 12 bis 20 mm | 2 |
| M2,5x5 Blechschraube | 9 |
| M2x4,4 Blechschraube ([Beispiel](https://a.aliexpress.com/_EyCD3rS)) | 2 bis 4 |

---

## Kosten

<!-- parts:cost -->

Das meiste kommt aus China, rechne mit **6 bis 15 Tagen** Lieferzeit.

Mit dem neuen EU-Zoll auf Pakete aus China kostet eine Bestellung bei
AliExpress aus der EU eher **100 Euro**. Es lohnt sich, die Teile einzeln zu
suchen: Elektronikhändler wie [Digi-Key](https://www.digikey.com) liefern ab
einem Mindestbestellwert versandkostenfrei, nach Europa ab 75 Euro. Je nach
Land gibt es einige Teile auch bei Amazon, eBay oder einem Händler vor Ort.

Das Gehäuse druckst du selbst, siehe [Gehäuse drucken](case.md).
