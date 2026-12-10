# NFC-Tags

Welche Tags funktionieren, wie die Waage sie liest und wie sie sie beschreibt.

---

## Lesen

Leg eine Spule auf. Die Waage liest den Tag, fragt dein [Backend](backends.md)
und zeigt die Spule. Mehr ist nicht zu tun.

![Eine Spule von einem NTAG mit OpenSpool-Datensatz](../assets/images/ui/de/20_main_ntag.png)

Die Waage erkennt einen Tag an seiner UID. Sie wird als reines Hex gespeichert
(`04B9E542447080`), so wie es jedes andere Werkzeug rund um Spoolman macht.
Verknüpfungen von woanders werden hier gefunden und umgekehrt.

Verknüpfen geht mit jedem Tag, den der Reader sieht: Die Waage merkt sich nur die
UID des Tags und legt sie im Backend an der Spule ab. Das klappt schon heute mit
allen lesbaren Formaten, auch mit einem leeren Sticker. Was je Format nach und
nach dazukommt, ist der Inhalt: ihn lesen, eine neue Spule daraus anlegen und
Daten zurückschreiben oder den Tag neu beschreiben. Was welcher Tag kann, steht in der
[Tabelle weiter unten](#welche-tags-funktionieren).

### Die Tag-Ansicht

Tipp auf den NFC-Chip in der Kopfzeile, und du siehst, was auf dem Tag auf dem
Leser steht. Bei einem NTAG leert **Löschen** ihn, und **Spule #N schreiben**
schreibt die Spule vom Bildschirm darauf.

![Die Tag-Ansicht mit Löschen und Spule #12 schreiben](../assets/images/ui/de/x01_tag_view.png)

---

## Eine Spule anlegen

Eine Spule, die noch nicht im Inventar steht, legst du an der Waage an. Die
Anleitung Schritt für Schritt steht unter [Deine ersten Spulen](first-spools.md).

- **Ein Bambu-Tag:** Leg die Spule auf. Eine Karte sagt, dass die Spule noch
  nicht im Inventar ist, und bietet **Anlegen** an. Die Waage legt Filament und
  Spule aus den Angaben des Tags an: Material, Farbe, Gewicht und Temperaturen.
- **Ein leerer NTAG:** Leg den Tag auf den Leser und tippe auf
  **Neu aus Datenbank**. Wähle Hersteller, Material, Farbe und Größe, und die
  Waage legt die Spule an und verknüpft den Tag mit ihr.

---

## Schreiben

Die Waage beschreibt Tags auch, mit jedem Backend, und auf dem Server braucht es
dafür nichts Besonderes.

!!! danger "Schreiben ersetzt alles auf dem Tag"
    Was jetzt auf dem Tag steht, ist danach weg. Bambu-Tags werden nie
    beschrieben.

**Einstellungen → Spulen & Waage → Tags schreiben**

![Optionen für das Tag-Schreiben](../assets/images/ui/de/15_tagwrite.png)

- **Aus** - nur die UID wird mit der Spule verknüpft, der Tag bleibt unberührt.
- **Fragen** - die Waage fragt jedes Mal.
- **Immer** - ohne Rückfrage, nur das Ergebnis wird gemeldet. Bei einem Tag mit
  Daten eines Herstellers fragt sie trotzdem, einen TigerTag ab Werk beschreibt
  sie gar nicht.

Während die Waage schreibt, bittet eine Karte mit Fortschrittsbalken, die Spule
liegen zu lassen. **Bei Abweichung fragen** auf demselben Screen lässt die Waage
später ein Neuschreiben anbieten, wenn der Tag nicht mehr zur Spule passt.

### Formate

Das Format entscheidet, wer den Tag lesen kann. Es gilt für das, was die Waage
nach dem Verknüpfen selbst schreibt; die Tag-Seite im Browser startet damit.

=== "OpenSpool"

    Ein NDEF-Datensatz mit Material, Farbe, Marke, Temperaturen und der
    Spulen-ID, lesbar für FilaMan und OpenSpool-Leser. Braucht einen
    **NTAG215** oder NTAG216. **Der Standard und die richtige Wahl, solange du
    keinen Grund für etwas anderes hast.**

=== "FilaMan"

    Derselbe Datensatz unter dem Namen, den eine FilaMan-Installation erwartet.
    Nimm ihn, wenn FilaMan dein Backend ist und seine eigenen Leser und seine
    App den Tag erkennen sollen.

=== "TigerTag"

    Rohe Seiten nach der offenen TigerTag-Spezifikation: Material, Marke,
    Farbe, Temperaturen, Gewicht und Rest. Das lesen die TigerTag-Apps und
    Drucker, die TigerTag kennen. Passt auf einen **NTAG213**.

=== "Anycubic ACE"

    Rohe Seiten mit Artikelnummer, Marke, Material, Farbe, Düsen- und
    Betttemperatur, Durchmesser, Länge und Gewicht, die die Anycubic ACE selbst
    liest. Um den Drucker direkt zu füttern statt einer Filamentverwaltung.
    Passt auf einen **NTAG213**.

**Creality CFS** steht hier nicht zur Wahl: Es liegt auf MIFARE-Classic-Tags.
Verknüpfst du einen leeren MIFARE-Tag, bietet die Waage an, ihn mit den Daten
der Spule zu beschreiben, damit das CFS ihn erkennt.

### Aus dem Browser

Die Seite **Tags** in der [Weboberfläche](web.md) zeigt, was auf dem Tag steht,
neben dem, was draufkäme, und du wählst das Format. Dort kannst du einen Tag auch
verknüpfen, ohne ihn zu beschreiben (**Nur verknüpfen**), und dir die Rohdaten
ansehen. Der Tag muss dafür auf dem Leser liegen.

---

## Ein zweiter Tag pro Spule

Ein Tag auf jeder Seite der Spule, und sie wird erkannt, egal wie herum sie
liegt. Direkt nach dem Verknüpfen fragt die Waage nach dem zweiten: Spule
umdrehen, fertig. Die Frage schaltest du unter **Einstellungen → Verbindung →
Weitere Optionen → Zweiten Tag abfragen** ein oder aus.

Das braucht ein Backend, das mehrere Tags pro Spule kennt: Spoolman 0.27 oder
neuer mit nativen Tags (oder dem Feld `card_uids`), oder FilaMan 1.3.1 oder
neuer. BamBuddy kann das nicht.

Verknüpfst du einen Tag, der schon zu einer anderen Spule gehört, zeigt die
Waage beide Spulen und bietet **Umhängen** an.

!!! tip "Happy Hare"
    Happy Hare liest die Hardware-UID des Chips aus dem Feld `rfid_tag`. Schalte
    **Chip-UID mitschreiben** ein (nur Spoolman, unter **Weitere Optionen**),
    und die Waage trägt sie für dich ein.

---

## Welche Tags funktionieren?

Für neue Spulen kauf **NTAG215**: Er wird zuverlässig gelesen und hat Platz für
jeden Datensatz, den die Waage schreibt. Runde 25-mm-Sticker sind am
verbreitetsten und sitzen gut auf Spulennaben. Wie du einen auf eine Spule
klebst, steht Schritt für Schritt unter [Deine ersten Spulen](first-spools.md).

| Tag | Wird erkannt | Die Waage schreibt | Hinweis |
|---|---|---|---|
| **NTAG215** | ja, mit Inhalt | ja | **empfohlen** |
| NTAG216 | ja, mit Inhalt | ja | mehr Speicher, etwas teurer |
| NTAG213 | nur UID, TigerTag mit Inhalt | nur TigerTag | 144 Byte: reicht für TigerTag, zu klein für die übrigen Datensätze der Waage |
| MIFARE Ultralight, Ultralight C | nur UID | nein | sehr stabil beim Lesen |
| MIFARE Classic, nicht von Bambu | nur UID | nein | langsamer: eine bekannte Spule erscheint nach 3 bis 5 Sekunden, eine unbekannte nach etwa zehn, weil die Waage sie zuerst als Bambu-Tag versucht |
| Bambu Lab (MIFARE Classic) | ja, gelesen und entschlüsselt | **nie** | die Spule erscheint von selbst und lässt sich aus dem Tag anlegen |
| Snapmaker (MIFARE Classic) | ja, mit Inhalt | nein | automatisch: ab dem ersten Snapmaker-Tag liest die Waage sie sofort; **An** oder **Aus** in der [Weboberfläche](web.md) unter **Einstellungen** |
| Creality CFS (MIFARE Classic) | ja, mit Inhalt | ja | automatisch, wie Snapmaker |
| MIFARE DESFire | nicht zuverlässig | nein | wird über die UID eventuell gefunden, nicht empfohlen |
| ISO 15693 (NFC-V), auch Prusa OpenPrintTag | mit dem PN7160, OpenPrintTag mit Inhalt | OpenPrintTag: das Restgewicht, wenn eingeschaltet | ein Funkstandard, den der PN532 nicht sieht, siehe [OpenPrintTag](compatibility.md#openprinttag) |
| Tag mit 10-Byte-UID | nein | nein | vom Reader gesehen, dann ignoriert |
| Tag auf Metall oder über einem Metalleinsatz der Spule | schlecht | nein | Tags nicht auf Metall kleben |

Welche Marke welchen Tag nutzt und wie weit wir sie unterstützen:
[Spulen, Tags und Drucker](compatibility.md).

---

## Position - näher ist nicht besser

Die häufigste Ursache für unzuverlässiges Lesen ist das Gegenteil dessen, was
die meisten erwarten: Ein Tag direkt am Leser wird oft **schlechter** gelesen als
einer ein paar Millimeter entfernt. Aus nächster Nähe verstimmt der Tag die
Antenne des Lesers, und das Feld bricht zusammen.

!!! tip "Liest ein Tag schlecht, erst Abstand schaffen, dann tauschen"
    Etwa **5 bis 20 mm** Abstand sind für die meisten Sticker ideal. Ein paar
    Lagen Schaumstoffband oder ein kleiner gedruckter Abstandshalter unter dem
    Tag reichen meist.

- Klebe den Tag nicht auf Metall oder über einen Metalleinsatz der Spule.

Bambu-Lab-Spulen zeigen das selten, weil ihr Tag vertieft im Spulenkern sitzt.

!!! tip "Schieb die Spule, und es hängt vom Hersteller ab"
    Auf der Platte lässt sich eine Spule um etwa **1 cm** verschieben, zum Reader
    hin oder von ihm weg. Eine **Bambu-Lab**-Spule liest am besten **so nah am
    Reader wie möglich**. Jeder **andere Tag** liest am besten andersherum: **vom
    Reader weggeschoben**, denn ein Tag nah an der Antenne liest schlechter.
    Liest eine Spule nicht, schieb sie ein Stück, bevor du etwas anderes
    änderst.

!!! tip "Immer noch nur ganz nah? Dann den Reader prüfen"
    Tags werden erkannt, aber nur ganz nah oder an einer Stelle, egal wo die
    Spule liegt? Dann liegt es wahrscheinlich am Reader: ein besseres Board von
    einem anderen Händler probieren, siehe
    [Nicht den billigsten PN532 kaufen](../build/bom.md#genuine-chip).

---

## Verlorene Lesungen und die Lagerort-Frage

Ab und zu verliert der Leser einen NTAG kurz, obwohl die Spule nicht bewegt
wurde. Die [Lagerort-Frage](drying.md#ortsabfrage-bei-entnahme) fällt darauf
nicht herein: Sie prüft das Gewicht und kommt erst, wenn du die Spule wirklich
abnimmst.

Unter 50 g oder an einem Gerät ohne Wägezelle hat die Waage nur den Leser. Öffnet
sich die Lagerort-Liste dann von selbst, prüf die Position oben oder schalte
**Ortsabfrage bei Entnahme** unter **Einstellungen → Spulen & Waage** aus.
