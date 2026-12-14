# Verkabelung

Zum Nachschlagen: alle Pins, Stecker und Farben. Die Kurzfassung
steht in der [Bauanleitung, Schritt 4](index.md#4-verkabeln).

## Interaktiver Plan { #plan }

Wähle oben deine Teile, der Plan zeichnet sich neu: Jede Leitung geht vom
echten Pin aus. Tippe eine Leitung oder einen Pin an, dann siehst du die
Anschlüsse und worauf du achten musst. Ziehen verschiebt, Strg/Cmd mit
Mausrad oder zwei Finger zoomen. Derselbe Plan steht in der
[Stückliste](bom.md#select-your-build) unter deiner Auswahl.

Kabelfarben können abweichen; klicke auf einen Farbpunkt, um sie an deine Kabel anzupassen und deinen Aufbau leichter verständlich zu machen.

<div class="wiringplan-embed">Lade den Verkabelungsplan…</div>

*Die Teilebilder sind vorläufig, eigene Fotos folgen. Die Aufbauten mit Akku
sind ungetestete Entwürfe.*

<!-- Hidden 13.12.2026: duplicates the interactive wiring plan above. Delete later.
!!! warning "Wird überarbeitet, Dezember 2026"
    Die [Stückliste](bom.md) hat sich geändert (PN7160, HX711, Klimasensor,
    Lautsprecher), und wir machen noch ein paar Tests zu den Versorgungsspannungen.
    Die Tabellen weiter unten beschreiben den Aufbau mit PN532 + NAU7802 und sind
    für die neuen Kombinationen noch nicht final.

    Kurz gesagt: Du baust einen kleinen Kabelbaum aus der **I/O-Buchse** (8-polig)
    und, bei den meisten Aufbauten, der **DEBUG-Buchse** des Displays (das 7-polige
    Kabel liegt dem Display bei: Pin 2 = 3,3 V, Pin 7 = GND). Welche Ader wohin
    geht, hängt vom Reader und den anderen Teilen ab:

    | Teil | 5 V (I/O 1) | 3,3 V (DEBUG 2) | GND | SDA, SCL (I/O 3, 4) | Sonst |
    |---|---|---|---|---|---|
    | PN532 | VCC | | :material-check: | :material-check: | RSTPDN (I/O 7), IRQ (I/O 8) |
    | PN7160 | VANT | VDD | :material-check: | :material-check: | VEN (I/O 7), IRQ (I/O 8) |
    | NAU7802 | VIN vorerst, siehe unten; wird geprüft | | :material-check: | :material-check: | |
    | HX711 | | VCC | :material-check: | | SCK (I/O 5), DT (I/O 6) |
    | SHT41, Klima | V über Qwiic hinter dem NAU7802 | VIN mit HX711 | :material-check: | :material-check: | |
    | Lautsprecher | | | | | eigene SPK-Buchse, 2-polig |

    Die Klimasensor-Boards haben zwei Qwiic-Buchsen und Lötpads zum Durchstecken.
    Mit NAU7802 steckt der Sensor an dessen freier Qwiic-Buchse (Kabel QT auf QT)
    und läuft mit den 5 V der Kette; das läuft in der Praxis, der Pegel auf dem
    Bus wird noch gemessen. Mit HX711 wird er angelötet und bekommt 3,3 V von
    DEBUG 2. Der [interaktive Plan](#plan) zeigt jeden Aufbau.

    Nie 5 V an einen I2C- oder Datenpin: Der ESP32-S3 verträgt höchstens 3,6 V.
    Der [interaktive Plan](#plan) oben zeichnet jeden Aufbau.
-->

---

## Die Stecker am Display { #display-connectors }

Alle drei Buchsen sind **MX1.25**: 1,25 mm Raster, kompatibel mit Molex
PicoBlade. Kabel für JST GH haben dasselbe Raster, passen aber nicht.

| Buchse | Pole | Kabel |
|---|---|---|
| **I/O** | 8 | <span class="part" tabindex="0" data-img="cable_8p">8-poliges MX1.25-Kabel<span class="part-card">8-poliges MX1.25-Kabel für die I/O-Buchse</span></span>, **extra kaufen** |
| **DEBUG** | 7 | das 7-polige aus dem Lieferumfang |
| **SPK** | 2 | 2-poliges MX1.25-Kabel, nur für den optionalen Lautsprecher |

- DEBUG brauchst du nur mit HX711 oder PN7160: Dort holen sie ihre 3,3 V.
- **Unbenutzte DEBUG-Adern einzeln isolieren** oder kurz abschneiden: Pin 1
  führt 5 V, und EN oder BOOT an GND legen die Waage lahm.
- Im mitgelieferten 7-poligen Kabel ist in DEBUG **Schwarz 3,3 V und Braun
  GND**. Bei anderen Kabeln zählt die Pinnummer.
- **Kauf das 8-polige Kabel.** Nur im Notfall, mit HX711 und PN532: Schneid
  das mitgelieferte 7-polige in der Mitte durch, steck eine Hälfte bündig links
  in I/O und die andere in DEBUG. Dann fehlt Pin 8 (IRQ), und ein aufgelegter
  Tag weckt die Waage nicht aus dem Tiefschlaf. Der PN7160 braucht Pin 8 immer.

---

## Die I/O-Buchse

Das 8-polige Kabel füllt die Buchse ganz. Das 7-polige, das dem Display
beiliegt, gehört **bündig links** hinein, dann bleibt Pin 8 leer. PN532 und
NAU7802 hängen **parallel** an denselben vier Adern.

<!-- Hidden 13.12.2026: duplicates the interactive wiring plan on the parts list. Delete later.
!!! danger "Achtung, das sind nur Beispielfarben"
    Sie gehören zum 8-poligen Kabel auf den Fotos, deines kann je nach
    Hersteller und Stecker anders aussehen. Im 7-poligen Kabel des Displays
    ist Pin 7 braun, und Pin 8 fehlt. Es zählt die Pinnummer.

| Pin | Farbe | Signal | <span class="part" tabindex="0" data-img="pn532">PN532<span class="part-card">NFC-Reader PN532</span></span> | <span class="part" tabindex="0" data-img="nau7802">NAU7802<span class="part-card">AD-Wandler für die Wägezelle</span></span> |
|---|---|---|---|---|
| **1** | <span class="wire red">Rot</span> | 5 V | VCC | VIN |
| **2** | <span class="wire black">Schwarz</span> | GND | GND | GND |
| **3** | <span class="wire yellow">Gelb</span> | GPIO10 (SDA) | SDA | SDA |
| **4** | <span class="wire green">Grün</span> | GPIO11 (SCL) | SCL | SCL |
| **5** | <span class="wire blue">Blau</span> | GPIO12 | | |
| **6** | <span class="wire white">Weiß</span> | GPIO13 | | |
| **7** | <span class="wire orange">Orange</span> | GPIO14 (Reset) | RSTPDN | |
| **8** | <span class="wire violet">Violett</span> | GPIO21 (IRQ) | IRQ | |

Pin 5 und 6 nutzt nur der HX711 (SCK und DT, ab Firmware 0.9.0).

??? more "Gesamtplan als Text"
    ```
      WT32-SC01 Plus I/O (Pins 1-8)
      ┌─────────────────────────────────────────┐
      │ Pin 1 (5V)   ───────┬─────────────────── PN532 VCC
      │                     └─────────────────── NAU7802 VIN
      │ Pin 2 (GND)  ───────┬─────────────────── PN532 GND
      │                     └─────────────────── NAU7802 GND
      │ Pin 3 (SDA)  ───────┬─────────────────── PN532 SDA
      │                     └─────────────────── NAU7802 SDA
      │ Pin 4 (SCL)  ───────┬─────────────────── PN532 SCL
      │                     └─────────────────── NAU7802 SCL
      │ Pin 7 (RST)  ─────────────────────────── PN532 RSTPDN
      │ Pin 8 (IRQ)  ─────────────────────────── PN532 IRQ
      └─────────────────────────────────────────┘

                                    NAU7802 Schraubklemmen
                                    ┌──────────────────────┐
                                    │ E+ ── Wägezelle ROT   │
                                    │ E- ── Wägezelle SCHW. │
                                    │ A+ ── Wägezelle GRÜN  │
                                    │ A- ── Wägezelle WEISS │
                                    └──────────────────────┘
    ```
-->

---

## PN532 NFC-Reader

- **Schalter auf I2C:** Schalter 1 nach oben (ON), Schalter 2 nach unten. Im
  Zweifel gilt die Tabelle neben dem Schalter, Spalte I2C.
- **Von hinten löten**, vorne ist im Gehäuse kein Platz. Hinten steht an SDA
  „TXD“ und an SCL „RXD“.
- **Reset an RSTPDN**, den letzten Pin der beschrifteten 10-poligen Reihe. Vor
  September 2026 gebaut? Siehe
  [PN532-Reset nachrüsten](../help/pn532-reset.md).
- **IRQ an Pin 8**: in der unbeschrifteten Reihe gegenüber der zweite Pin von
  oben, wenn die I2C-Pins unten liegen. Vorne steht „IRQ“ daneben.
- **5 V direkt von Pin 1**, nie über den STEMMA-QT-Stecker der NAU7802.

??? more "Fotos: Schalter vorne, Reset und IRQ hinten"
    **Farben nur als Anhaltspunkt:** Je nach Hersteller und Stecker sind die
    Adern anders gefärbt. Am Ende müssen Pinnummer und Beschriftung genau
    übereinstimmen.

    ![PN532 von vorne, Lupe auf dem DIP-Schalter: Schalter 1 nach oben, Schalter 2 nach unten](../assets/images/pn532_dip_i2c.jpg){ width="400" }

    ![PN532 von hinten: orange auf RSTPDN, violett auf IRQ](../assets/images/pn532_back_wired.jpg){ width="400" }

    ![PN532 von vorne: dieselben Adern, IRQ ist links oben beschriftet](../assets/images/pn532_front_wired.jpg){ width="400" }

---

## NAU7802 und Wägezelle

Die NAU7802 wird gesteckt: Ein Qwiic-Kabel mit offenem Ende sitzt in ihrer
linken STEMMA-QT-Buchse, die offenen Adern kommen in den Kabelbaum, so lässt sie
sich abziehen. Die Wägezelle kommt in die Schraubklemmen; welche Ader wohin gehört,
zeigt der [interaktive Plan](#plan).

<!-- Hidden 13.12.2026: duplicates the interactive wiring plan on the parts list. Delete later.
| Ader | Klemme | Funktion |
|---|---|---|
| <span class="wire red">Rot</span> | E+ | Speisung + |
| <span class="wire black">Schwarz</span> | E- | Speisung - |
| <span class="wire green">Grün</span> | A+ | Signal + |
| <span class="wire white">Weiß</span> | A- | Signal - |
-->

Adern verdrillen und ohne Zug legen. Zeigt die Waage negative Werte, A+ und A-
tauschen.

<!-- Hidden 13.12.2026: colours contradict the Qwiic standard the interactive plan uses. Delete later.
## Pinreihenfolge der Stecker { #connector-pin-order }

Nur für Aufbauten mit Steckern. Kabel aus anderen Shops haben eigene Farben und oft
eine andere Reihenfolge: Prüf Ader für Ader nach Signal.

??? more "PN532, JST SH 1,0 mm, 5-polig"

    | PN532-Pin | Farbe (Fremdkabel) | Signal | WT32-Pin |
    |---|---|---|---|
    | 1 | Schwarz | GND | 2 (schwarz) |
    | 2 | Rot | 5V | 1 (rot) |
    | 3 | Gelb | SDA | 3 (gelb) |
    | 4 | Weiß | SCL | 4 (grün) |
    | 5 | Orange | **RSTPDN** | 7 (orange) |

    IRQ hat im 5-poligen Stecker keinen Platz: eine eigene Ader vom IRQ-Pin
    an Pin 8 (violett).

??? more "NAU7802, STEMMA QT, JST SH 1,0 mm, 4-polig"

    | STEMMA-QT-Pin | Farbe (Fremdkabel) | Signal | WT32-Pin |
    |---|---|---|---|
    | 1 | Schwarz | GND | 2 (schwarz) |
    | 2 | Rot | 5V | 1 (rot) |
    | 3 | Gelb | SDA | 3 (gelb) |
    | 4 | Weiß | SCL | 4 (grün) |
-->
