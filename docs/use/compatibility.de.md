# Spulen, Tags und Drucker

Welche Spulen, Tags und Drucker mit SpoolmanScale funktionieren und was wir über
den Rest wissen. Stand Dezember 2026: Firmware 0.9.0.

!!! info "So liest du diese Seite"
    Drei Fragen werden ständig vermischt:

    1. **Was steht auf dem Tag?** Ein Format, offen oder verschlüsselt.
    2. **Welcher Drucker liest es selbst?** Viele tun das, jeder in seinem
       eigenen Format.
    3. **Wie kommt die Spule in dein Inventar?** Das ist der Teil, den die Waage
       übernimmt.

    Für all das braucht die Waage ein [Backend](backends.md) (Spoolman, FilaMan
    oder BamBuddy, oder ein kompatibles Online-Backend). **Unbekannt** heißt: Wir haben noch keine verlässlichen
    Informationen gefunden, nicht, dass es unmöglich ist.

---

## Woran wir arbeiten, in dieser Reihenfolge

Keine Termine und keine Zusagen. Seit 0.9.0 liest die Waage die meisten Formate
und findet oder legt die Spule daraus an, siehe Tabelle unten. Viele Formate
können wir selbst nicht testen, deshalb ist Hilfe von Leuten mit den passenden
Spulen sehr willkommen.

1. **Mehr Formate:** OpenTag3D, Qidi und Elegoo Canvas, zuerst Lesen.
2. **OpenPrintTags vollständig schreiben**, nicht nur das Restgewicht.
3. **Dem Drucker sagen**, welche Spule eingelegt ist: Klipper mit Moonraker,
   AFC und Happy Hare.

---

## Tags und Spulen

Der PN532 liest alle gängigen Filament-Tags auf NTAG und MIFARE Classic
(ISO 14443 A). Nur OpenPrintTag braucht den PN7160, siehe [OpenPrintTag](#openprinttag).

Verknüpfen geht mit jedem Tag, den der Reader sieht: Die Waage merkt sich nur die
UID des Tags und legt sie im Backend an der Spule ab. Das klappt schon heute mit
allen lesbaren Formaten, auch mit einem leeren Sticker. Was je Format nach und
nach dazukommt, ist der Inhalt: ihn lesen, eine neue Spule daraus anlegen und
Daten zurückschreiben oder den Tag neu beschreiben.

<div class="scroll-table" markdown>

| Format | Chip | Offen? | Lesen | Finden oder anlegen | Hinweise |
|---|---|---|---|---|---|
| **Bambu Lab** | MIFARE Classic | verschlüsselt, Schlüssel aus der UID ableitbar | :material-check-circle:{ .st-ok } **Funktioniert** | :material-check-circle:{ .st-ok } **Funktioniert**, alle Backends | wird nie beschrieben |
| **Jeder NTAG-Sticker** | NTAG 213/215/216 | n. z. | :material-check-circle:{ .st-ok } **Funktioniert** | :material-check-circle:{ .st-ok } Verknüpfen per UID **funktioniert** | empfohlen: NTAG215 |
| **OpenSpool** | NTAG 215/216, JSON | offen | :material-check-circle:{ .st-ok } **Funktioniert** | :material-check-circle:{ .st-ok } **Funktioniert** | auch auf Spulen von eSun und Elegoo; keine Produkt-ID auf dem Tag |
| **FilaMan** | NTAG | offen | :material-check-circle:{ .st-ok } **Funktioniert** | :material-check-circle:{ .st-ok } **Funktioniert** | |
| **Anycubic ACE** | NTAG | uns ist kein offizielles Dokument bekannt | :material-check-circle:{ .st-ok } **Funktioniert** | :material-check-circle:{ .st-ok } **Funktioniert** | die Waage schreibt es auch |
| **Snapmaker** | MIFARE Classic | uns ist kein offizielles Dokument bekannt | :material-check-circle:{ .st-ok } **Funktioniert** (automatisch) | :material-check-circle:{ .st-ok } **Funktioniert** | Schlüssel und Aufbau: teils unbekannt |
| **Creality CFS** | MIFARE Classic | verschlüsselt, nicht offiziell veröffentlicht | :material-check-circle:{ .st-ok } **Funktioniert** (automatisch) | :material-check-circle:{ .st-ok } **Funktioniert** | die Waage schreibt es auch |
| **TigerTag** | NTAG21x | offen, nicht verschlüsselt (optionale Signatur) | :material-check-circle:{ .st-ok } **Funktioniert** | :material-check-circle:{ .st-ok } **Funktioniert** | Katalog-Tags tragen eine Produkt-ID: der beste Fall zum Abgleichen; die Waage schreibt es auch |
| **OpenTag3D** | NTAG 215/216 | offen | :material-progress-clock:{ .st-plan } **Geplant** | :material-progress-clock:{ .st-plan } **Geplant** | von mehreren kleineren Filamentmarken und Werkzeugen genutzt |
| **Elegoo (Canvas)** | NTAG | uns ist kein offizielles Dokument bekannt | :material-progress-clock:{ .st-plan } **Geplant** | :material-progress-clock:{ .st-plan } **Geplant** | braucht Tester |
| **Qidi (Qidi Box)** | MIFARE Classic | uns ist kein offizielles Dokument bekannt | :material-progress-clock:{ .st-plan } **Geplant**, zuerst Lesen | :material-progress-clock:{ .st-plan } **Geplant** | Schlüssel und Aufbau: uns unbekannt |
| **Prusa OpenPrintTag** | ISO 15693 (NFC-V) | offen | :material-check-circle:{ .st-ok } **Funktioniert mit dem PN7160** | :material-check-circle:{ .st-ok } **Funktioniert mit dem PN7160** | nicht mit dem PN532, siehe [OpenPrintTag](#openprinttag); die Waage schreibt das Restgewicht zurück |
| Flashforge | | | :material-help-circle-outline:{ .st-plan } **Unbekannt** | | |
| Sunlu, eSun | bei einigen Spulen TigerTag | | siehe TigerTag | | andere Tags: unbekannt |
| Polymaker, Overture, Jayo | | | :material-help-circle-outline:{ .st-plan } **Unbekannt** | | |
| Sovol, Kingroon | | | :material-help-circle-outline:{ .st-plan } **Unbekannt** | | |
| Paramount, Fillamentum, 3DJake, Extrudr | | | :material-help-circle-outline:{ .st-plan } **Unbekannt** | | |

</div>

### Warum andere MIFARE-Tags länger brauchen

Jeder MIFARE-Classic-Tag wird zuerst als Bambu-Lab-Tag versucht, weil die meisten
unserer Nutzer Bambu-Spulen haben. Ein Tag, der keiner ist, erscheint erst, wenn
die Waage das aufgegeben hat: **3 bis 5 Sekunden** bei einer Spule, die dein
Backend schon kennt, **etwa zehn Sekunden** bei einer unbekannten. Das liegt an
uns, nicht am Tag.

Seit 0.9.0 machen es zwei Dinge schneller:

- **Ein Gedächtnis für bekannte Tags.** Die Waage merkt sich, was für ein Tag eine
  UID war (Bambu, Creality oder Snapmaker), sodass dieselbe Spule beim nächsten
  Scan sofort gefunden wird, auch nach einem Neustart.
- **Creality und Snapmaker nach Bedarf.** Standardmäßig probiert die Waage deren
  Schlüssel nur an einem Tag, der die Bambu-Schlüssel abgelehnt hat. Ab dem
  ersten Tag einer Art liest sie diese Art sofort. **An** und **Aus** stehen in
  der [Weboberfläche](web.md) unter **Einstellungen**.

---

## OpenPrintTag

Wir finden OpenPrintTag gut, und ab Firmware 0.9.0 liest die Waage es. Die Tags
nutzen einen anderen Funkstandard (ISO 15693, NFC-V) als der PN532 (ISO 14443 A),
und das lässt sich mit keinem Update ändern. OpenPrintTag braucht deshalb den
Reader **PN7160**, siehe [PN532 oder PN7160?](../build/bom.md#reader-choice). Damit liest die
Waage den Tag und legt die Spule daraus an. Nach dem Wiegen kann sie das
Restgewicht auf den Tag zurückschreiben, so wie es ein Prusa-Drucker tut
(**Restgewicht auf OpenPrintTag**, standardmäßig aus). Einen ganzen OpenPrintTag
beschreiben kann sie noch nicht.

**Warum der PN7160.** Es gibt günstigere Reader für ISO 15693. Viele sprechen
aber nur SPI und brauchen dazu weitere Steuerleitungen, und neben dem
Wägezellen-Wandler und den anderen Teilen hat die Waage dafür zu wenig freie
Pins: Das wird sehr aufwendig oder geht gar nicht. Das PN7160-Modul spricht I2C
wie der PN532 und hat dieselbe Bauform, sitzt also an derselben Stelle im
Gehäuse; er braucht ein eigenes NFC-Cover, siehe
[Mit dem PN7160](../build/case.md#pn7160-cover). Elektrisch ist er kein
Drop-in: Er braucht 3,3 V von DEBUG und das 8-polige Kabel, der
[Verkabelungsplan](../build/wiring.md#plan) zeigt wie. Die meisten anderen Reader auf dem Markt sind deutlich
größer. Deshalb ist er der Reader, den wir empfehlen. Andere, die dieselben
Kriterien erfüllen, schauen wir uns gern an, siehe
[Hardware-Entscheidungen](../help/hardware.md#nfc-reader).

OpenPrintTag ist außerdem noch jung. Prusa hat es seit Oktober 2025 auf jede neue
Prusament-Spule gesetzt, andere Marken fangen erst an, es zu übernehmen. Der
Standard wird weiterentwickelt.

---

## Drucker

Die meisten Drucker lesen die Tags ihres eigenen Systems. Um einem Drucker zu
sagen, welche Spule eingelegt ist, braucht die Waage einen Weg von außen.

| Drucker oder System | Liest Tags selbst | Weg, die eingelegte Spule zu melden | In SpoolmanScale |
|---|---|---|---|
| **Bambu Lab** (AMS) | eigene verschlüsselte Tags | MQTT, braucht LAN-Modus und Developer-Modus (Bambu bietet für diesen Modus keinen Kundensupport) | :material-check-circle:{ .st-ok } [AMS-Ansicht](ams.md) mit BamBuddy oder FilaMan **funktioniert** |
| **Klipper mit Moonraker** (Voron, Sovol, Kingroon und andere) | kein eigener Reader | ja, ein HTTP-Aufruf an Moonraker | :material-progress-clock:{ .st-plan } **Geplant**, braucht Spoolman |
| **Happy Hare** | nein | ja, ein G-Code-Befehl | :material-progress-clock:{ .st-plan } **Geplant**, später |
| **AFC / BoxTurtle** | nein | ja, ein G-Code-Befehl | :material-progress-clock:{ .st-plan } **Geplant**, braucht Spoolman |
| **Creality K2 mit CFS** | CFS-Tags | **Unbekannt** | :material-check-circle:{ .st-ok } Tags lesen, anlegen und schreiben **funktioniert** |
| **Snapmaker U1** | eigene Tags, andere brauchen Community-Firmware (laut Community, nicht laut Snapmaker) | **Unbekannt** | :material-check-circle:{ .st-ok } Lesen und Anlegen **funktioniert** |
| **Qidi (Qidi Box)** | Qidi-Tags | **Unbekannt** | :material-progress-clock:{ .st-plan } **Geplant** |
| **Elegoo (Canvas)** | Elegoo-Tags | **Unbekannt** | :material-progress-clock:{ .st-plan } **Geplant** |
| **Anycubic (ACE Pro)** | ACE-Tags | **Unbekannt**, wir haben keinen dokumentierten Weg gefunden | :material-check-circle:{ .st-ok } Tags lesen, anlegen und schreiben **funktioniert** |
| **Prusa Core One** | OpenPrintTag, mit Zusatz-Reader | kein Weg von außen gefunden | :material-check-circle:{ .st-ok } mit dem PN7160 Lesen und Anlegen **funktioniert**, siehe [OpenPrintTag](#openprinttag) |
| Prusa XL, MK4S, MK3.9, MINI | **Unbekannt** (Prusas OpenPrintTag-Hilfeseite nennt die Familien MK4 und MK3.9, aber nicht, wie sie Tags lesen) | **Unbekannt** | |
| Flashforge | **Unbekannt** | **Unbekannt** | |
| OctoPrint | nein | über ein Plugin, Einzelheiten **unbekannt** | |

Etiketten drucken ist ein anderes Thema: siehe [Etikettendrucker](printers.md).

---

## Hilf uns, die Lücken zu füllen

Alles, was **Unbekannt** ist, ist offen. Wenn du eine dieser Spulen oder einen
dieser Drucker hast, helfen uns ein Foto des Tags, ein Dump aus einer NFC-App
oder die API-Seite des Druckers sehr. Schreib uns auf
[Discord](https://discord.gg/K3KmKnrWhP) oder auf
[GitHub](https://github.com/Niko11111/SpoolmanScale/issues).
