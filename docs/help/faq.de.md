# FAQ

Die Fragen, die auf Discord und MakerWorld immer wieder kommen.

---

## Aufbau und Hardware

### Kann ich die Waage fertig kaufen?

Im Moment nicht, aber eine kleine Serie steht auf der Roadmap, für alle, die die
Bestellung der Teile und den Zusammenbau lieber auslassen. Vorher sind noch die
rechtlichen Fragen zum Verkauf von Elektronik zu klären, auch für andere Länder,
und der Preis muss für beide Seiten stimmen. Einen Termin gibt es noch nicht.
Interesse? Trag dich auf [www.spoolmanscale.com](https://spoolmanscale.com/?ref=docs#kit) in
die Warteliste ein: je mehr sich eintragen, desto eher klappt es.
Neuigkeiten kommen zuerst auf [Discord](https://discord.gg/K3KmKnrWhP) und auf
Instagram unter [@spoolmanscale](https://www.instagram.com/spoolmanscale/).

Wenn du bis dahin selbst bauen willst, auch ganz ohne Löterfahrung: Auf Discord
hilft dir die Community gern weiter.

---

### Meine Waage oder der NFC-Leser geht nicht. Wo fange ich an?

Bei der Hardware, in dieser Reihenfolge. Fast jede Meldung bisher lief auf einen
dieser drei Punkte hinaus, und kein einziges Mal war es die Firmware:

1. **Die DIP-Schalter am PN532.** Mit großem Abstand die häufigste Ursache.
   Siehe [die nächste Frage](#wie-stelle-ich-die-dip-schalter-am-pn532-ein).
2. **Kabel und Stecker.** Ein Stecker, der nicht ganz sitzt, eine kalte
   Lötstelle, zwei vertauschte Adern. Siehe
   [wie du die Verkabelung prüfst](#woran-erkenne-ich-dass-die-verkabelung-stimmt).
3. **Ein defektes Bauteil.** Wenn alles oben stimmt und es trotzdem nicht geht,
   war es fast immer ein defektes Modul. Siehe
   [Ich habe alles geprüft](#ich-habe-alles-gepruft-und-es-geht-trotzdem-nicht).

Die Waage prüft sich bei jedem Start selbst und sagt in der Statusleiste, was
sie gefunden hat. Jede Meldung mit der wahrscheinlichen Ursache steht unter
[Was die Waage dir sagt](index.md).

---

### Wie stelle ich die DIP-Schalter am PN532 ein?

Der PN532 muss im **I2C-Modus** laufen: **SW1 = ON**, **SW2 = OFF**. In jeder
anderen Stellung antwortet er auf dem Bus gar nicht, und die Waage meldet den
NFC-Leser als fehlend.

- Genau hinsehen: Die Schalter sind winzig, und einer, der **auf halbem Weg**
  zwischen beiden Stellungen hängt, ist der Klassiker. Schieb jeden kräftig bis
  zum Anschlag.
- Wenn möglich **vor** dem Löten und Zusammenbauen einstellen. Details und Fotos
  in der [Bauanleitung, Schritt 3](../build/index.md#3-pn532-schalter-auf-i2c).
- Das Modul liest die Schalter nur beim Einschalten. Nach dem Umstellen die Waage
  ganz vom Strom trennen und wieder anstecken.

---

### Woran erkenne ich, dass die Verkabelung stimmt?

- **Stecker ganz drin.** Die kleinen JST-Stecker brauchen einen festen Druck, bis
  sie einrasten. Halb steckende Stecker stehen hinter vielen "gestern ging es
  noch"-Meldungen.
- **Lötstellen bei eingestecktem Stecker prüfen.** Eine kalte Lötstelle misst
  sich auf dem Tisch einwandfrei und öffnet, sobald das Kabel unter Zug steht.
- **Nichts vertauscht:** SDA auf Pin 3, SCL auf Pin 4, GND auf Pin 2, 5V auf
  Pin 1. Jeder Pin steht in den Tabellen unter [Verkabelung](../build/wiring.md).
- **PN532 direkt an den WT32**, nicht über die zweite STEMMA-QT-Buchse des
  NAU7802: Die führt nur 3,3V, der PN532 braucht 5V.
- **Die Startzeile ansehen.** Bei jedem Start schreibt die Waage ins Log, welche
  Chips auf dem Bus antworten: `I2C_EXT scan: 0x24 PN532, 0x2A NAU7802` willst du
  sehen. Du findest sie im seriellen Monitor (115200 Baud) oder auf der Seite
  **Logs** der Weboberfläche. Eine fehlende Adresse zeigt direkt auf das Kabel
  dieses Moduls.

---

### Ich habe alles geprüft, und es geht trotzdem nicht

Dann ist die wahrscheinlichste Ursache ein **defektes Bauteil**. Die Module sind
billig, und ein schlechtes Exemplar in einer Charge kommt vor: ein PN532, der auf
dem Bus antwortet, aber nie einen Tag liest, ein NAU7802, dessen Werte wandern,
eine Wägezelle, die nicht zur Ruhe kommt.

Das verdächtige Modul zu tauschen geht meist schneller als weiterzusuchen. Wenn
du ein zweites hast, probier es aus. Wenn du weiter feststeckst, frag auf
[Discord](https://discord.gg/K3KmKnrWhP) und bring die Startzeile aus dem Log
mit; die verrät uns viel.

---

### Welche Teile soll ich kaufen?

Die vollständige Liste mit Links steht in der [Stückliste](../build/bom.md).

Lieber alles in einem Warenkorb? Ein Nutzer aus der Community hat eine
AliExpress-Liste mit Teilen zusammengestellt, die ebenfalls gut funktionieren:
👉 [SpoolmanScale-Teileliste auf AliExpress](https://www.aliexpress.com/p/wish-manage/share.html?spm=a2g0o.cart.headerAcount.6.321738dayZTIa0&wishGroupId=800000022363334&smbPageCode=wishlist-amp&spreadId=E95BDFF0E1B4367408F1423D8C0ABF206981C084C10F93E3EE124B0AFA678D69)

---

### Brauche ich einen Raspberry Pi?

Nein. SpoolmanScale ist ein eigenständiges Gerät. Es braucht irgendwo im Netz
eine Filamentverwaltung - [Spoolman, FilaMan oder BamBuddy](../use/backends.md) -
und die kann überall laufen: auf einem NAS, einem Server, einem vorhandenen Pi,
einem Docker-Host.

[SpoolmanScale Pro](../pro/index.md) macht einen Raspberry Pi zu so einem
Server, eingerichtet und aktuell gehalten über eine Webseite.

---

### Geht es auch ohne Wägezelle?

Ja. Schalte **Einstellungen → Spulen & Waage → Waage vorhanden** aus und starte neu. Das
Gerät arbeitet dann als reines Tag-Terminal: Es liest, verknüpft und beschreibt
Tags und setzt Lagerorte, die Gewichte verschwinden vom Bildschirm.

---

### Wie viel Strom zieht die Waage? Läuft sie mit Akku?

Ein USB-C-Netzteil mit 5 V und mindestens 1 A reicht. Im Tiefschlaf, der ab
Werk an ist, zieht die Waage etwa ein Zehntel von dem, was sie wach braucht.
Ein Akku geht, ist aber noch experimentell: Das Display-Board hat keine eigene
Ladeschaltung, es braucht also zusätzliche Module. Werte, Schlafmodi und Teile:
[Strom & Akku](../build/power.md).

---

### Warum dieses Display, und gibt es ein größeres?

Die WT32-SC01 Plus war eine Entscheidung ganz am Anfang, und sie ergibt ein kleines,
aufgeräumtes Gerät, ungefähr so breit wie eine Spule. Ein größeres Display
bedeutet auch eine neue UI, ein neues Board und ein neues Gehäuse, deshalb plane
ich nicht viele Größen. Erfüllt ein Board die Anforderungen, wäre 5" eine Größe,
die ich vertreten könnte. 7" passt nicht zu diesem Projekt. Die Einzelheiten
stehen unter [Hardware-Entscheidungen](hardware.md#bigger-display).

---

### Was ist an der Hardware geplant?

Nichts ist zugesagt, und es gibt keine Termine. Die Richtung: Das Gehäuse bleibt
klein, ein austauschbarer NFC-Reader (am besten mit absetzbarer Antenne und
ISO 15693) und eine digitale Wägezelle über RS485. Ein Raspberry Pi im Gehäuse ist
pausiert. Was das nächste Board können muss, welche Boards wir uns angesehen haben
und warum nicht: siehe [Hardware-Entscheidungen](hardware.md).

---

## Tags

### Welche Spulen, Tags und Drucker funktionieren?

Die ganze Liste, mit dem, was heute geht, was in Entwicklung ist und was wir noch
nicht wissen, steht unter [Spulen, Tags und Drucker](../use/compatibility.md).
Kurz: Bambu Lab, NTAG-Sticker, OpenSpool, FilaMan und Anycubic-ACE-Tags
funktionieren, Snapmaker kann gelesen werden, Creality ist in Entwicklung, und
TigerTag, OpenTag3D, Elegoo und Qidi sind geplant. Prusas OpenPrintTag
funktioniert mit dem heutigen Reader nicht, siehe
[OpenPrintTag](../use/compatibility.md#openprinttag).

---

### Muss ich meine Tags beschreiben?

Nein. Die Waage erkennt eine Spule an der **Werks-UID** des Tags, und die
Verbindung zwischen UID und Spule liegt in deinem Bestand.

Tags zu beschreiben ist optional - nützlich, wenn auch andere Leser oder eine
Anycubic ACE den Tag verstehen sollen. Siehe [NFC-Tags](../use/tags.md).

---

### Welche Tags soll ich kaufen?

**NTAG215**, wenn die Waage sie beschreiben soll. NTAG213 wird einwandfrei
gelesen, aber seine 144 Byte sind zu klein für einen Datensatz. MIFARE-Classic-
Karten gehen auch, über ihre UID.

Ausführlich mit Kompatibilitätstabelle unter [NFC-Tags](../use/tags.md).

---

### Kann ich meine Bambu-Lab-Spulen benutzen?

Ja. Bambus eigene Tags werden gelesen und entschlüsselt. Beschrieben werden sie
nie - das ist Absicht.

---

### Kann eine Spule zwei Tags haben?

Ja, einen auf jeder Seite, damit die Spule gefunden wird, egal wie herum sie
liegt. Direkt nach dem Verknüpfen fragt die Waage nach dem zweiten. Siehe
[NFC-Tags](../use/tags.md#ein-zweiter-tag-pro-spule).

---

### Was ist mit Snapmaker-, Creality- oder Prusa-Tags?

**Snapmaker**-Tags werden gelesen (eine Option in den Web-Einstellungen),
**Creality**-Tags über ihre UID. **Prusas OpenPrintTag** nutzt einen
Funkstandard, den der PN532 nicht lesen kann. Siehe
[OpenPrintTag](../use/compatibility.md#openprinttag) und
[Hardware-Entscheidungen](hardware.md#nfc-reader).

---

### Warum wird mein Tag unzuverlässig gelesen?

Meistens, weil er dem Leser **zu nah** ist - genau umgekehrt, als man erwartet.
Gib ihm 5 bis 20 mm Abstand, bevor du ihn tauschst. Die Physik dahinter steht
unter [NFC-Tags](../use/tags.md#position-naher-ist-nicht-besser).

---

## Im Alltag

### Kann ich das Backend später wechseln?

Ja, jederzeit, und deine Eingaben für die anderen bleiben erhalten. Die Anzeige
wird geleert und die aufliegende Spule beim neuen Backend neu abgefragt.

---

### Warum stehen da sechs Ziffern statt Gramm?

Die Waage ist nie kalibriert worden und zeigt deshalb den Rohwert des Wandlers.
Das gilt bis Firmware 0.8.3; neuere Versionen zeigen ein grobes Gewicht und den
Hinweis, dass es nicht stimmt. Bei einem frischen Aufbau ist beides normal. Siehe
[Waage nicht kalibriert](index.md#waage-nicht-kalibriert).

---

### Ist sie genau genug?

Ein 24-Bit-ADC an einer 2-kg-Zelle löst weit unter einem Gramm auf. Was dich in
der Praxis begrenzt, ist das Referenzgewicht, mit dem du kalibriert hast - nimm
also ein gutes. Angezeigt und gespeichert wird in ganzen Gramm.

---

### Geht 5-GHz-WLAN?

Nein. Der ESP32-S3 hat nur ein 2,4-GHz-Funkteil, und ein 5-GHz-Netz taucht in
der Suche nicht einmal auf.

---

### Muss ich das WLAN-Passwort an der Waage tippen?

Nein. Der Web-Flasher fragt direkt nach dem Flashen danach, und an der Waage
kannst du es über **Per Handy einrichten** am Handy eingeben. Am Touchscreen
geht es weiterhin, mit allen Zeichen. Siehe
[Schritt 2 - WLAN](../use/index.md#schritt-2-wlan).

---

### Braucht es Internet?

Nein. Alles läuft im eigenen Netz, ohne Cloud, ohne Konto, ohne Abo. Nur zwei
Dinge gehen nach außen, wenn Internet da ist: Die Uhr wird von einem öffentlichen
Zeitserver gestellt, und einmal am Tag fragt die Waage bei GitHub, ob es neue
Firmware gibt. Diese Prüfung lässt sich mit **Autom. Suche** im Screen für das
Firmware-Update abschalten.

---

### Können zwei Leute gleichzeitig in die Weboberfläche?

Es ist ein kleiner eingebetteter Webserver auf einem Mikrocontroller. Es
funktioniert, ist aber für eine Person zur Zeit gebaut. Die Bereiche
Einstellungen und Wartung sind [standardmäßig aus](../use/web.md#die-drei-schalter),
und du kannst sie mit einem Passwort (4 bis 8 Ziffern) schützen.

---

### Welchen Etikettendrucker kann ich nutzen?

Der **Phomemo M220** und der M110S sowie der **NIIMBOT B1**, der M2 und der
D110 M laufen über Bluetooth Low Energy, weitere sind experimentell. Siehe die
[Etikettendrucker](../use/printers.md) und [Bluetooth & Etiketten](../use/labels.md).

---

## Updates und Fehlerberichte

### Warum braucht 0.8.0 einmal das USB-Kabel?

0.8.0 teilt den Speicher der Waage neu auf, und das geht nur über das Kabel. Das
ist ein einmaliger Schritt für Waagen, die von 0.7.x kommen, alle Einstellungen
bleiben erhalten. Siehe [Firmware aktualisieren](../use/updating.md).

---

### Wie schicke ich einen brauchbaren Fehlerbericht?

Öffne in der Weboberfläche die Seite **Logs**, stell den Umfang auf
**Ausführlich** und wiederhole, was schiefging. Lade das Log herunter und stell
es auf [Discord](https://discord.gg/K3KmKnrWhP) oder in ein
[GitHub-Issue](https://github.com/Niko11111/SpoolmanScale/issues), zusammen mit
der Firmware-Version und dem Backend, das du nutzt. Eine SD-Karte brauchst du
dafür nicht: Das Log kann im internen Speicher der Waage liegen.
