# Deine ersten Spulen

Die Waage erkennt eine Spule an ihrem NFC-Tag. Du brauchst ein
[Backend](backends.md) (Spoolman, FilaMan, BamBuddy oder Spooly) und am besten
für jede Spule einen Tag. Manche Spulen haben schon einen eingebaut, bei allen anderen klebst du
einen Sticker auf. Ohne Tag geht es auch: [Spulen ohne Tag](#spulen-ohne-tag).

---

## Spule mit Tag vom Hersteller

Leg die Spule auf. Kennt dein Backend sie noch nicht, fragt die Waage, ob sie
sie anlegen soll. Hersteller, Material und Farbe kommen aus dem Tag, das
Gewicht misst die Waage. Das geht mit Bambu Lab, Creality CFS, Snapmaker,
Anycubic ACE, TigerTag, OpenSpool und FilaMan, mit dem PN7160-Reader auch mit
OpenPrintTag. Welcher Tag mit welchem Reader geht:
[Spulen, Tags & Drucker](compatibility.md).

![Die Karte für eine Spule, die noch nicht im Backend steht](../assets/images/ui/de/fs01_bambu_card.png)

![Anlegen: Filament und Spule aus den Daten des Tags](../assets/images/ui/de/fs02_bambu_create.png)

Was auf einem fremden Tag steht, kann jeder hineinschreiben. Die Waage zeigt
darum immer, was sie anlegen will, bevor sie es tut.

---

## Einen Tag aufkleben

Klebe einen **NTAG215**-Sticker (rund, 25 mm) außen auf den Flansch, 55 mm von
der Spulenmitte. Nicht auf Metall. 50 Stück kosten etwa 10 Euro/Dollar. Welche
Tags sonst gehen, steht unter [NFC-Tags](tags.md).

![Wo der Sticker auf die Spule gehört](../assets/images/tags/sticker_position_de.svg)

Leg die Spule auf und wähle **Neu aus Datenbank**. Dann Hersteller, Material
und Farbe wählen, fertig.

![Ein unbekanntes Tag: Verknüpfen, Neu aus Datenbank, Kopie, Nur wiegen](../assets/images/ui/de/fs03_ntag_card.png)

![Die Farbe wählen](../assets/images/ui/de/fs06_db_colour.png)

??? tip "Sticker auf beide Seiten kleben"
    Schalte unter **Einstellungen → Verbindung → Weitere Optionen** **Zweites
    Tag abfragen** ein. Nach dem Verknüpfen bittet dich die Waage, die Spule
    umzudrehen und das zweite Tag aufzulegen. Das geht mit Spoolman ab 0.27 und
    FilaMan ab 1.3.1.

    ![Die Frage nach dem zweiten Tag](../assets/images/ui/de/fs12_second_tag.png)

??? info "Der Eintrag fehlt in der Datenbank"
    Lege eine ähnliche Spule an und ändere die Farbe im Backend. Oder lege die
    Spule im Backend an und verknüpfe sie danach an der Waage.

---

## Eine Spule verknüpfen

Steht die Spule schon in deinem Backend, musst du nur das Tag verknüpfen. Leg
die Spule auf und tippe auf **Verknüpfen**. Dann wählst du die Spule aus der
Liste, nach Hersteller, Material und Farbe sortiert, oder du gibst die
Spulen-ID deines Backends ein.

![Aus der Liste wählen oder die ID eingeben](../assets/images/ui/de/fs13_link_entry.png)

![Die Liste, zuerst nach Hersteller](../assets/images/ui/de/fs14_link_vendor.png)

Das geht mit jedem Tag, auch mit denen, die schon Daten tragen. Die Spule, deren
Restgewicht zur Waage passt, steht oben. Mehr
zum Verknüpfen und zu Spulen mit mehreren Tags steht unter
[NFC-Tags](tags.md).

---

## Spulen ohne Tag

Eine Spule geht auch ganz ohne Tag. Die Waage kennt sie dann nur an ihrer
Nummer.

### Per ID finden

Leg die Spule auf und tippe auf **Spule per ID**. Gib die ID aus deinem Backend
oder vom Etikett ein, tippe auf **Suchen**, dann auf **Diese Spule**. Die
Statuszeile sagt **Per ID geladen - kein Tag**. Gespeichert wird das Gewicht
erst, wenn du **Gewicht updaten** tippst.

![Die Spule hinter ID 9](../assets/images/ui/de/nt02_id_found.png)

![Per ID geladen: die Daten der Spule, das Gewicht noch zu speichern](../assets/images/ui/de/nt03_id_loaded.png)

### Neu anlegen

Im selben Feld, vor der ersten Ziffer, auf **Neue Spule** tippen. Eine aktive
oder archivierte Spule als Vorlage wählen, oder **Neu aus Datenbank**. Nach
**Anlegen** zeigt die Waage die neue Nummer: Schreib sie auf die Spule. Ein
Etikett vom [Etikettendrucker](labels.md) trägt sie groß.

![Spule per ID: Neue Spule vor der ersten Ziffer](../assets/images/ui/de/nt01_id_pad.png)

![Die Nummer der neuen Spule](../assets/images/ui/de/nt04_new_created.png)

### Leerspule abziehen { #leerspule-abziehen }

Für eine Spule, die die Waage nicht kennt, oder als Küchenwaage: **TARE
gedrückt halten**. Es öffnet sich dieselbe Liste wie beim
[Anlegen](#leerspule-beim-anlegen-wahlen), oben steht **Kein Abzug**. Wähle
eine Leerspule oder gib ihr Gewicht ein.

![TARE halten: welche Leerspule abgezogen wird](../assets/images/ui/de/ws_tare_list.png)

Ab dann zieht die Waage dieses Gewicht von der Anzeige ab: leer zeigt sie
zum Beispiel -240 g, mit einer Spule von 1240 g darauf 1000 g. Unter **TARE**
steht der Abzug, hier -240. Ein Tipp auf **TARE** nimmt den Abzug weg und
behält die Null; der nächste Tipp tariert wie gewohnt.

![Der Abzug unter TARE, die Waage zeigt das Netto](../assets/images/ui/de/ws_tare_offset.png)

Der Abzug ändert nur die Anzeige, solange keine Spule mit eigenem Leergewicht
erkannt ist. Nichts davon geht an dein Backend, und ein Neustart löscht ihn.

---

## Leerspule beim Anlegen wählen

Ein Refill auf der Spule eines anderen Herstellers, umgespultes Filament, eine
selbst gedruckte Spule: Dann stimmt das Leergewicht aus dem Backend nicht. Auf
der Karte zum Anlegen steht deshalb **Optionen** zwischen **Anlegen** und
**Abbrechen**, auf der Karte für eine Kopie ebenso.

![Optionen auf der Karte, darunter die gewählte Leerspule](../assets/images/ui/de/fs15_card_options.png)

Unter **Optionen** stellst du für die neue Spule den **Preis** und die
**Leerspule** ein. Fehlt dem Filament eine Dichte, steht dort auch **Dichte**.
**Fertig** führt zurück zur Karte.

![Das Popup Optionen](../assets/images/ui/de/fs16_options.png)

**Leerspule** öffnet die Liste:

- **Automatisch**: das Leergewicht aus dem Backend, wie bisher
- die zwei, die du zuletzt gewählt hast
- **Meine Spulen**: deine eigenen, angelegt auf der Web-Seite
  [Leerspulen](web.md#leerspulen)
- **Vom Server**: Hersteller deines Backends mit Leergewicht, bei BamBuddy
  dessen Spulen-Katalog
- **Hersteller**: alle Spulen der SpoolmanDB, eingebaut, nach Anfangsbuchstabe
- **Eingeben**: das Gewicht über die Zifferntasten

![Welche Leerspule?](../assets/images/ui/de/fs17_spool_list.png)

![Hersteller nach Buchstabe, der Hersteller der Spule ist grün umrandet](../assets/images/ui/de/fs18_spool_makers.png)

Ein Beispiel: Ein Bambu-Refill mit 1000 g auf einer Sunlu-Spule mit 189 g wiegt
1189 g. Mit den 250 g von Bambu zeigt die Karte 939 g, mit der Sunlu-Spule
1000 g.

!!! note "Nur für diese Spule"
    Die gewählte Leerspule geht nur an die neue Spule. Filament und Hersteller
    in deinem Backend bleiben, wie sie sind.

---

## Angefangene Spule und Leergewicht

Die Waage rechnet *Gewicht auf der Waage minus Leerspule*. Das Leergewicht
kommt als Startwert aus der Datenbank deines Backends (Spule, dann Filament,
dann Hersteller). Ist keins hinterlegt, bietet die Waage an, eins einzugeben.

Stimmt der Wert nicht, zum Beispiel bei Billigware oder einem selbst gedruckten
Kern: Tippe auf **Gewicht updaten**, dann **Optionen**, und wähle **Leere Spule
wiegen** oder **Leergewicht eingeben**. Danach wählst du, wofür der Wert gilt.
**Leerspule wählen** öffnet dieselbe Liste wie beim Anlegen; der Wert gilt dann
nur für diese Spule.

![Gewicht-Popup, Optionen](../assets/images/ui/de/fs09_weight_options.png)

![Für welche Spulen der Wert gilt](../assets/images/ui/de/fs10_tare_scope.png)

Ein Beispiel: 612 g auf der Waage, 250 g Leerspule, also 362 g Filament. Liegt
das Leergewicht 30 g daneben, ist das etwa 3 % einer 1-kg-Spule.

??? info "Je nach Backend"
    Spoolman und FilaMan: nur diese Spule, alle Spulen des Filaments oder alle
    des Herstellers. BamBuddy mit eigenem Inventar: nur diese Spule. BamBuddy
    mit Spoolman dahinter: trage das Leergewicht im Spoolman selbst ein.

Kennst du das Leergewicht nicht, wiegst du die Spule einfach leer.
