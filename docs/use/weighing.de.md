# Wiegen & Kalibrieren

![Waagen-Einstellungen](../assets/images/ui/de/12_scale.png)

---

## Kalibrierung

Eine nie kalibrierte Waage rechnet mit einem groben Näherungswert. Bei einer
2-kg-Zelle liegt das Gewicht damit ungefähr richtig, kann aber um ein Viertel
danebenliegen; eine 1-kg-Zelle zeigt etwa das Doppelte, eine 5-kg-Zelle
weniger als die Hälfte. Die
Statuszeile sagt deshalb **Nicht kalibriert: Gewicht stimmt nicht**, bis du
kalibriert hast.

**Einstellungen → Spulen & Waage → Kalibrierung**

1. Auflagefläche leeren und **Nullen** antippen.
2. Ein Gewicht auflegen, das du genau kennst. Ideal sind etwa **1000 g** - eine
   volle Spule, auf einer Küchenwaage nachgewogen, reicht völlig. In Gramm
   eintippen.
3. **Berechnen** antippen und das Live-Gewicht prüfen: **Passt**, oder
   **Nochmal**.

![Kalibrierung](../assets/images/ui/de/19_calibration.png)

!!! tip "Das Referenzgewicht setzt die Obergrenze"
    Je genauer deine Referenz, desto genauer alles danach. Ihr Fehler steckt in
    jeder folgenden Messung.

Kalibriere neu, wenn du das Gerät deutlich bewegt hast, und **immer nach einer
Verkabelungskorrektur**. Eine Kalibrierung, die bei falsch verdrahteter
Wägezelle entstanden ist, bleibt gespeichert - wer die Adern richtigstellt und
nicht neu kalibriert, hat das Gewicht danach auf neue Weise falsch.

!!! warning "Zahlen laufen in die falsche Richtung"
    Wird die Zahl beim Auflegen **kleiner**, sind A+ und A- an der NAU7802
    vertauscht. Siehe [Wägezelle verpolt](../help/index.md#wagezelle-verpolt).

---

## Tarieren

**TARE** setzt die Waage bei leerer Plattform auf null. Mach das, wann immer der
Leerwert von der Null weggelaufen ist, oder lass **Auto-Tara (leere Waage)**
unter **Einstellungen → Spulen & Waage** eine langsame Drift selbst
zurückholen.

**TARE** gedrückt halten zieht eine Leerspule von der Anzeige ab:
[Leerspule abziehen](first-spools.md#leerspule-abziehen).

---

## Leergewicht der Spule

Falsches Leergewicht bei einer angefangenen Spule: siehe
[Deine ersten Spulen](first-spools.md#angefangene-spule-und-leergewicht).

---

## Beutelgewicht

**Einstellungen → Spulen & Waage → Beutelgewicht**

Das Gewicht eines Vakuumbeutels samt Trockenmittelpack, in Gramm. Ist es
gesetzt, wird es abgezogen - eine eingeschweißte Spule wiegt damit dasselbe wie
eine unverpackte, und dein Bestand stimmt in beiden Fällen.

!!! tip "Die eine Tara, die BamBuddy-Nutzer brauchen"
    BamBuddy kennt weder Filamente noch Hersteller als eigene Objekte und kann
    dort deshalb keinen Tarawert halten. Das Beutelgewicht wird an der Waage
    gesetzt und wirkt unabhängig vom Backend.

---

## Gewicht automatisch speichern

Sobald eine Spule erkannt ist und das Gewicht etwa **4 Sekunden** ruhig
steht, speichert die Waage von selbst, **ohne** Beutelgewicht. Ein
Fortschrittsbalken zeigt die Wartezeit. Abschalten kannst du das mit
**Automatisch senden** im Popup **Gewicht updaten**, wenn du lieber selbst
drückst.

Zwei Fälle speichert sie nie von selbst: weniger als die Hälfte des
Leerspulengewichts auf der Waage (eine heruntergekippte Spule) und eine Spule,
die mehr als 5 g schwerer ist, als der Bestand sagt. Im zweiten Fall fragt ein
Tippen, ob ein Beutel drauf ist oder es eine andere Spule ist.

Nach dem Speichern, automatisch oder über **Gewicht updaten**, zeigen der
Füllstandsbalken und seine Farbe sofort die neue Menge.

!!! info "FilaMan ohne Tag"
    Bei FilaMan wird auch eine Spule ohne Tag automatisch gespeichert, solange
    das eingeschaltet ist, nicht nur über den Knopf.

---

## Last Used Modus

**Einstellungen → Spulen & Waage → Last Used Modus**

Was als "benutzt" zählt. Die Auswahl hängt vom Backend ab - Druckverbrauch oder
Wiegen - damit das Datum auf dem Hauptbildschirm das bedeutet, was du erwartest.

---

## Ohne Wägezelle

**Einstellungen → Spulen & Waage → Waage vorhanden**

Ein Gerät, das nur aus Display und Leser besteht, arbeitet als Tag-Terminal:
Tag auflegen, Spule sehen, Lagerort und Drucker zuordnen. Schalte **Waage
vorhanden** aus und starte neu:

- die Gewichte verschwinden vom Hauptbildschirm, TARE ebenso
- der Knopf **Gewicht updaten** wird zum Lagerort-Knopf
- **Kalibrierung** und **Beutelgewicht** verschwinden aus dem Menü
- die Waage meldet die fehlende Wägezelle nicht mehr als Defekt

Den Schalter gibt es auch in der [Weboberfläche](web.md), unter
**Einstellungen**, **Spulen & Waage**.
