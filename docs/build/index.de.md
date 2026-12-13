# Bauanleitung

Acht Schritte vom Teilehaufen zur fertigen Waage. Jeder Schritt sagt in ein
paar Zeilen, was zu tun ist; die Einzelheiten stehen darunter zum Aufklappen.
Rechne mit etwa **2 Stunden** fürs Bauen und **20 Minuten** fürs Einrichten.

Du hast schon eine Waage? Dann willst du eher
[Firmware aktualisieren](../use/updating.md).

!!! note "Was du können musst"
    **Löten**: Der PN532 hat keinen Stecker, seine Adern werden angelötet.
    Programmieren musst du nicht, die Firmware ist fertig gebaut. Hängst du
    irgendwo fest, hilft die Community auf
    [Discord](https://discord.gg/K3KmKnrWhP).

---

## 1. Teile bestellen, Gehäuse drucken

Alles steht in der [Stückliste](bom.md): WT32-SC01 Plus, PN532, NAU7802,
2-kg-Wägezelle, USB-C-Einbaubuchse, 8-poliges Kabel, Schrauben, Litze. Rechne mit
**<!-- parts:total -->** (nur Teile, ohne Versand und Zoll) und **6 bis 15
Tagen** Lieferzeit.

Mit dem neuen EU-Zoll auf Pakete aus China kostet eine Bestellung bei
AliExpress aus der EU eher **100 Euro**. Es lohnt sich, die Teile
einzeln zu suchen: Elektronikhändler wie
[Digi-Key](https://www.digikey.com) liefern ab einem Mindestbestellwert
versandkostenfrei, nach Europa ab 75 Euro. Je nach Land gibt es einige Teile
auch bei Amazon, eBay oder einem Händler vor Ort.

Das Gehäuse gibt es kostenlos auf
[MakerWorld](https://makerworld.com/de/models/2713675-spoolmanscale#profileId-3005075),
PLA oder PETG, etwa 4 bis 6 Stunden Druck. Hinweise unter
[Gehäuse drucken](case.md).

??? more "Ohne Wägezelle: nur NFC"
    NAU7802 und Wägezelle kannst du weglassen. Dann schaltest du später
    **Einstellungen → Spulen & Waage → Waage vorhanden** aus, und das Gerät
    arbeitet als Tag-Terminal: Es liest und beschreibt Tags und setzt
    Lagerorte, nur ohne Gewichte. Die Schritte 5 und 6 entfallen.

---

## 2. Zuerst flashen, nur zum Testen

Bevor du lötest: Steck das nackte Display per **USB-C-Datenkabel** an den
Rechner und spiel die Firmware über den
[Web-Flasher](https://niko11111.github.io/SpoolmanScale) auf (Chrome oder
Edge). Erscheint danach die Sprachauswahl, läuft das Board.

**Die Einrichtung jetzt noch nicht machen.** Einfach abstecken. Die richtige
Einrichtung kommt in Schritt 8, wenn die Waage fertig gebaut ist.

??? more "Der Web-Flasher findet das Gerät nicht"
    Viele USB-C-Kabel laden nur und übertragen keine Daten. Nimm ein anderes
    Kabel, am besten eines, mit dem du schon Daten übertragen hast.

    Hilft das nicht, oder meldet der Flasher „Failed to initialize“: Unter
    [Fehlersuche, Firmware](../help/troubleshooting.md#firmware) steht, wie du
    die Waage von Hand in den Download-Modus bringst, auch ohne Debug-Board.

---

## 3. PN532: Schalter auf I2C

![PN532 von vorne, Lupe auf dem DIP-Schalter: Schalter 1 nach oben, Schalter 2 nach unten](../assets/images/pn532_dip_i2c.jpg){ .step-photo width="200" }

Auf der Vorderseite des PN532 sitzt ein kleiner schwarzer Doppelschalter. Stell
ihn **vor dem Löten** auf I2C: **Schalter 1 nach oben (ON), Schalter 2 nach
unten**. Schieb jeden kräftig bis zum Anschlag. Manche Module sind anders
bedruckt; im Zweifel gilt die Tabelle neben dem Schalter, Spalte I2C:
SW1 = ON, SW2 = OFF.

Das ist der häufigste Grund, warum der NFC-Leser nicht geht.

---

## 4. Verkabeln

Wähl im **interaktiven Plan** deine Teile; er zeichnet jede Leitung von Pin zu
Pin, als Link oder Bild zum Speichern.

[:material-transit-connection-variant: Interaktiven Verkabelungsplan öffnen](wiring.md#plan){ .md-button .md-button--primary }

Steck das **8-polige Kabel** (MX1.25, extra gekauft) in die I/O-Buchse. Vier Adern teilen
sich PN532 und NAU7802: Jede wird zu einem **Y** aufgeteilt, ein Ende zu jeder
Platine. Zwei weitere gehen nur an den PN532.

<!-- Hidden 13.12.2026: duplicates the interactive wiring plan. Delete later.
| Kabel (Pin) | PN532 | NAU7802 |
|---|---|---|
| Rot (1), 5 V | VCC | VIN |
| Schwarz (2), GND | GND | GND |
| Gelb (3), SDA | SDA | SDA |
| Grün (4), SCL | SCL | SCL |
| Orange (7), Reset | RSTPDN | |
| Violett (8), IRQ | IRQ | |
-->

- Am PN532 **von hinten** löten. Liegen die vier I2C-Pins unten, ist
  **RSTPDN** der oberste Pin der beschrifteten Reihe und **IRQ** der zweite
  von oben in der Reihe gegenüber. Hinten ist SDA mit „TXD“ und SCL mit „RXD“
  beschriftet. Siehe „Fotos: Lötstellen am PN532“ weiter unten.
- PN532 **nicht** über den STEMMA-QT-Stecker der NAU7802 versorgen: Er holt
  seine 5 V direkt von Pin 1.
- Es zählt die Pinnummer, nicht die Farbe: Andere Kabel haben andere Farben.
- **Kauf das 8-polige Kabel.** Nur im Notfall reicht das 7-polige, das dem
  Display beiliegt: Steck es **bündig links** ein, Pin 8 bleibt leer. Die Waage
  läuft, aber ein aufgelegter Tag weckt sie nicht mehr aus dem Tiefschlaf, und
  der PN7160 geht ohne Pin 8 nicht.
- Welche Buchse welches Kabel braucht:
  [Die Stecker am Display](wiring.md#display-connectors).

Ein Video vom Aufbau kommt bald.

<!-- Hidden 13.12.2026: duplicates the interactive wiring plan on the parts list. Delete later.
??? more "Plan: Standardaufbau mit NAU7802 und PN532"
    So ist die Waage in dieser Anleitung gebaut. Rot, Schwarz, Gelb und Grün
    gehen als Y an beide Platinen, Orange und Violett nur an den PN532. Der
    Lautsprecher ist optional und gibt Rückmeldung per Ton.

    [![Plan: Display, PN532, NAU7802 und Wägezelle, Lautsprecher optional](../assets/images/wiring_plan_standard.png)](../assets/images/wiring_plan_standard.png)

    Zum Vergrößern aufs Bild tippen. Zum Durchklicken:
    [Plan in Cirkit Designer](https://app.cirkitdesigner.com/project/730ee497-7a62-4173-951a-9841e5a05e96){ target="_blank" }.

??? more "Plan: mit HX711 statt NAU7802 (ab Firmware 0.9.0)"
    Der HX711 bekommt seinen Strom vom **DEBUG-Anschluss**: 3,3 V an Pin 2,
    GND an Pin 7. Takt und Daten kommen von I/O Pin 5 und 6. **Nie an 5 V**,
    sonst liegen am Datenpin mehr Volt an, als der ESP32 verträgt. Vorsicht:
    Im mitgelieferten 7-poligen Kabel ist dort Schwarz 3,3 V und Braun GND.
    Die übrigen fünf DEBUG-Adern einzeln isolieren.

    [![Plan: Display, PN532, HX711 und Wägezelle, Lautsprecher optional](../assets/images/wiring_plan_hx711.png)](../assets/images/wiring_plan_hx711.png)

    Zum Durchklicken:
    [Plan in Cirkit Designer](https://app.cirkitdesigner.com/project/9326364b-b8a3-4911-b561-a76bcce5bca0){ target="_blank" }.

    *Gilt ab Firmware 0.9.0. Ältere Versionen kennen den HX711 nicht.*

??? more "Plan: mit PN7160 statt PN532 (ab Firmware 0.9.0)"
    Das Modul bekommt VDD (3,3 V) vom **DEBUG-Anschluss Pin 2** und VANT (5 V)
    von I/O Pin 1. Orange geht an VEN, Violett an IRQ. Es braucht das
    8-polige Kabel: Ohne IRQ an Pin 8 läuft der PN7160 nicht. Die Farben am
    Modulstecker weichen ab: nach Beschriftung anschließen. Die übrigen
    DEBUG-Adern einzeln isolieren. Der Lautsprecher
    ist auch hier optional.

    Fortgeschrittene können SDA, SCL, 3,3 V und GND auch am freien
    STEMMA-QT-Stecker der NAU7802 abgreifen, dann gehen vom I/O nur noch VANT,
    VEN und IRQ zum Modul. **Vorher messen:** Dort müssen 3,3 V anliegen, bei
    5 V wird der PN7160 beschädigt.

    [![Plan: Display, PN7160-Modul, NAU7802 und Wägezelle](../assets/images/wiring_plan_pn7160.png)](../assets/images/wiring_plan_pn7160.png)

    Zum Durchklicken:
    [Plan in Cirkit Designer](https://app.cirkitdesigner.com/project/1a4b242a-5a8b-4db9-ada5-ceace6fd8372){ target="_blank" }.

    Das Modul passt ins Fach des PN532, braucht aber ein eigenes NFC-Cover,
    beim Neudruck wie beim Umrüsten: [Mit dem PN7160](case.md#pn7160-cover).

    *Gilt ab Firmware 0.9.0. Ältere Versionen kennen den PN7160 nicht.*
-->

??? more "Fotos: Lötstellen am PN532 und die I/O-Buchse am Display"
    **Farben nur als Anhaltspunkt:** Je nach Hersteller und Stecker sind die
    Adern anders gefärbt. Am Ende müssen Pinnummer und Beschriftung genau
    übereinstimmen.

    ![PN532 von hinten: orange auf RSTPDN, violett auf IRQ](../assets/images/pn532_back_wired.jpg){ width="400" }

    ![PN532 von vorne: dieselben Adern, IRQ ist links oben beschriftet](../assets/images/pn532_front_wired.jpg){ width="400" }

    ![Die I/O-Buchse links neben DEBUG mit dem 8-poligen Kabel, Pin 1 (rot) links](../assets/images/io_plug_8pin.jpg){ width="400" }

    Reihenfolge im Gehäuse:

    1. NAU7802, Wägezelle und das Display-Kabel zuerst
    2. Die PN532-Adern lang lassen und von unten durch die Öffnung der
       PN532-Halterung führen
    3. Auf der Rückseite der PN532-Platine anlöten
    4. Den PN532 in seine Halterung schieben

??? more "Fotos: So haben andere verkabelt"
    Nutzer haben eigene Wege gefunden, das Y aufzuteilen. Vielleicht ist eine
    Idee für dich dabei. Am PN532 wird in jedem Fall gelötet, er hat keinen
    Stecker.

    **Y gelötet, PN532 am Stecker.** Die vier Adern sind zum Y verlötet und mit
    Schrumpfschlauch isoliert, der PN532 hängt an einem JST-Stecker und lässt
    sich abziehen.

    ![Y gelötet, PN532 am JST-Stecker](../assets/images/community/wiring_y_plug.jpg){ width="400" }

    **Schraubklemmen statt Y-Lötstelle.** Manche NAU7802 haben auch auf der
    I2C-Seite eine Schraubklemme. Dann stecken die Adern vom Display und die
    zum PN532 einfach zu zweit in derselben Klemme.

    ![NAU7802 mit Schraubklemme auf der I2C-Seite, je zwei Adern pro Klemme](../assets/images/community/wiring_terminals.jpg){ width="400" }

    ![Derselbe Aufbau im Gehäuse](../assets/images/community/wiring_terminals_overview.jpg){ width="400" }

    **Kleine Verteilerplatine.** Ein Qwiic-Verteiler ersetzt das Y: Display,
    PN532 und NAU7802 hängen mit JST-Kabeln daran. Die Stückliste bietet ihn
    als Wahl Qwiic-Hub an, mit gezählten Kabeln.

    ![Verteilerplatine mit Steckern neben der NAU7802](../assets/images/community/wiring_splitter.jpg){ width="400" }

    <!-- Hidden 13.12.2026: a third-party plan with a known error (IRQ on pin 6). Delete later.
    ![Plan dieses Aufbaus: Display, Verteiler, PN532, NAU7802 und Wägezelle](../assets/images/wiring_mithkr.png)

    *Zeichnung: mithkr. Antippen zum Vergrößern.* Anders als in der
    Bauanleitung:

    - **IRQ an Pin 6 (weiß):** Richtig ist Pin 8, wie in der Tabelle oben.
    - **USB-C rechts:** eine andere Lösung als die Buchse aus der Stückliste.
    -->

??? more "Mit Steckern: Teile später tauschen"
    Ganz ohne Löten geht es nicht: Der PN532 hat keinen Stecker, ein 5-poliges
    JST-SH-Pigtail lötest du an ihn an, und die Adern vom Display verbindest du
    mit den Pigtails. IRQ (Pin 8) hat im 5-poligen Stecker keinen Platz und
    bekommt eine eigene Ader daneben. Danach lassen sich PN532 und NAU7802
    (über ihren STEMMA-QT-Stecker) abziehen und tauschen. Der Stecker passt durch die
    Öffnung der PN532-Halterung. Kabel aus anderen Shops haben eigene Farben
    und eine eigene Pinreihenfolge: Richte dich nach dem Signal. Die Stückliste
    bietet Stecker als Qwiic-Wahl an, und der [interaktive Plan](wiring.md#plan)
    zeichnet sie.

---

## 5. Wägezelle an die NAU7802

Die vier Adern der Wägezelle kommen in die Schraubklemmen der NAU7802; welche
Ader wohin gehört, zeigt der [interaktive Plan](wiring.md#plan).

<!-- Hidden 13.12.2026: duplicates the interactive wiring plan. Delete later.
| Ader | Klemme |
|---|---|
| Rot | E+ |
| Schwarz | E- |
| Grün | A+ |
| Weiß | A- |
-->

**Verdrill die vier Adern** und leg sie ohne Zug. Ein Kabel, das an der Zelle
zieht oder lose herumliegt, lässt die Anzeige springen.

![Verdrilltes Kabel von der Wägezelle zur NAU7802](../assets/images/loadcell_twisted.jpg){ width="300" }

Zeigt die Waage später negative Werte, tausch A+ und A-.

---

## 6. Wägezelle verschrauben

Vier Schrauben tragen die ganze Messung. Sitzen sie nicht fest, wiegt die
Waage falsch.

- **Pfeil** auf der Wägezelle zeigt **nach unten**.
- **Hinten, 2x M5 (20 bis 25 mm):** von **unten durch den Boden** in die
  hinteren Löcher der Wägezelle. Nicht von oben.
- **Vorne, 2x M4 (12 bis 20 mm, länger geht):** von **oben durch die
  Spulenauflage** in die vorderen Löcher der Wägezelle.

Beide Paare fest anziehen, die Zelle darf kein Spiel haben.

??? more "Die kleinen Schrauben"
    - **9x M2,5x5** (Blechschraube): halten die Bodenplatte von unten am
      Gehäuse. Normale M2- oder M2,5-Schrauben gehen auch.
    - **2 bis 4x M2x4,4**: halten die NAU7802 an der Bodenplatte. Die Löcher
      liegen je nach Hersteller der Platine etwas anders, deshalb passt es
      nicht immer genau.

---

## 7. USB-C-Buchse einbauen, Gehäuse schließen

Der gewinkelte Stecker der USB-C-Einbaubuchse braucht neben der Platine mehr
Platz, als das Display von Haus aus lässt. Ein gedruckter Adapter, der
**PCB Offset Mount**, rückt die Platine deshalb ein Stück nach innen, abschneiden musst du am Stecker
nichts mehr. Der Adapter liegt auf derselben Druckplatte wie der Boden.

Arbeite langsam, das Flachbandkabel und sein Stecker sind empfindlich:

1. I/O-Kabel von der Platine abziehen.
2. Stecker des Flachbandkabels öffnen: die schwarze Lasche mit dem
   Fingernagel nach oben klappen (sie klappt nur auf, abnehmen lässt sie sich
   nicht). Dann gleitet das Kabel ohne Kraft heraus. Nie bei geschlossener
   Lasche daran ziehen.
3. Platine vorsichtig aus ihrer Kunststoffhalterung am Display lösen.
4. Adapter in die Halterung einsetzen (Foto 1 und 2).
5. Platine in den Adapter setzen, Flachbandkabel wieder einstecken und
   verriegeln, I/O-Kabel wieder aufstecken (Foto 3).
6. USB-C-Buchse einstecken und das Display ins Gehäuse drücken (Foto 4). Es
   hält ohne Schrauben.

Bleibt das Display später dunkel, prüf zuerst das Flachbandkabel.

![Vier Fotos: der PCB Offset Mount, eingesetzt im Display, mit Platine und USB-C-Winkelstecker, eingebaut im Gehäuse](../assets/images/community/usb_offset_bracket.jpg){ width="480" }

*Adapter und Fotos: thomasflummer. Antippen zum Vergrößern.*

**Bevor du zumachst, prüf diese drei Dinge.** Fast jede Supportanfrage lief
auf einen davon hinaus:

- PN532-Schalter auf **SW1 = ON, SW2 = OFF**, beide bis zum Anschlag
- Wägezelle mit allen **vier Schrauben fest**, Kabel **verdrillt und ohne
  Zug**
- Die **Spulenauflage berührt nirgends den Rand** und drückt nicht auf die
  Zelle. Achte auf den **weißen Kleber**, der die feinen Drähte auf der
  Wägezelle abdeckt: Steht er über die Kante, kann die Auflage darauf drücken
  und die Zelle verspannen.

??? more "Fotos vom Zusammenbau"
    ![Gehäuse mit Wägezelle und NAU7802](../assets/images/assembly_7.jpeg)
    ![PN532 vor dem Einsetzen in die Halterung](../assets/images/assembly_8.jpeg)
    ![Alles verkabelt, Gehäuse offen](../assets/images/assembly_9.jpeg)

---

## 8. Einschalten, einrichten, kalibrieren

Jetzt wird die Waage eingerichtet: Strom dran und die Einrichtung
durchgehen, Sprache, WLAN, Server. Alles Schritt für Schritt unter
[Flashen & Ersteinrichtung](../use/setup.md). Der letzte
Schritt ist die Kalibrierung: gleich machen, nicht **Später**.

!!! danger "Ohne Kalibrierung stimmt kein Gewicht"
    Eine neue Waage weiß nicht, wie schwer etwas ist, bis du es ihr einmal
    zeigst. Das dauert eine Minute:

    1. **Einstellungen → Spulen & Waage → Kalibrierung**
    2. Waage leer, **TARE** antippen
    3. Etwas mit bekanntem Gewicht auflegen, ideal etwa 1000 g, zum Beispiel
       eine volle Spule, die du auf der Küchenwaage nachgewogen hast
    4. Das Gewicht eintippen, **Berechnen** antippen

    Mehr dazu unter [Wiegen & Kalibrieren](../use/weighing.md).

Danach: [Deine ersten Spulen](../use/first-spools.md).

??? more "Etwas geht nicht?"
    Die Waage prüft sich bei jedem Start selbst und sagt in der Statuszeile,
    was fehlt. Was jede Meldung bedeutet, steht unter
    [Was die Waage dir sagt](../help/index.md). Passt bei dir ein Teil nicht,
    sag es auf [Discord](https://discord.gg/K3KmKnrWhP) oder
    [MakerWorld](https://makerworld.com/de/models/2713675-spoolmanscale#profileId-3005075).
