# Strom & Akku

**Kurz:** Die Waage läuft mit **5 V über USB-C**. Nimm ein ordentliches
Netzteil mit **5 V und mindestens 1 A**. Gemessen habe ich höchstens 0,30 A bei
voller Helligkeit. Die Spitzen, wenn WLAN und Bluetooth senden, sind noch nicht
gemessen. Darum die Reserve.

!!! tip "Lieber ein USB-A-Netzteil"
    Es muss kein USB-C-Netzteil sein. Ein einfaches **USB-A-Netzteil mit einem
    Kabel von USB-A auf USB-C** ist die sicherere Wahl: Die Waage geht damit
    zuverlässig an, egal mit welchem Adapter.

---

## Was die Waage zieht { #consumption }

!!! note "Richtwerte"
    Gemessen mit einem einfachen USB-Messgerät am USB-Eingang, das nur in
    0,01-A-Schritten auflöst. Die Zahlen sind Richtwerte. Eine genauere
    Messung folgt.

Die Jahreswerte rechnen mit 5 V, 8760 Stunden Dauerbetrieb und einem
Strompreis von 0,35 €/kWh. Dein Preis kann abweichen.

<!-- Messwerte: nach der genaueren Messung hier ersetzen. -->

| Zustand | Strom | Leistung | Pro Jahr, durchgehend |
|---|---|---|---|
| In Benutzung, volle Helligkeit | 0,30 A | 1,5 W | nur als Höchstwert, nicht fürs Jahr |
| Nie schlafen, Display gedimmt (Leerlauf) | 0,22 A | 1,1 W | ca. 9,6 kWh, ca. 3,40 € |
| Nie schlafen, Display aus | 0,21 A | 1,05 W | ca. 9,2 kWh, ca. 3,20 € |
| Tiefschlaf, Wecken per NFC an, mit PN532 | 0,06-0,07 A | 0,3-0,35 W | ca. 2,6-3,1 kWh, ca. 1 € |
| Tiefschlaf, Wecken per NFC an, mit PN7160 | 0,02-0,03 A | 0,1-0,15 W | ca. 0,9-1,3 kWh, ca. 0,30-0,45 € |
| Tiefschlaf, Wecken per NFC aus | 0,02 A | 0,1 W | ca. 0,9 kWh, ca. 0,30 € |
| Zum Vergleich: Tiefschlaf bis 0.9.0 | 0,10 A | 0,5 W | ca. 4,4 kWh, ca. 1,50 € |

Display aus spart gegenüber gedimmt kaum etwas, weil der Großteil auf Chip und
WLAN entfällt. Spürbar weniger zieht die Waage nur im Tiefschlaf.

## Die drei Modi { #modes }

### Tiefschlaf, Wecken per NFC aus

Am sparsamsten. Antippen des Displays weckt die Waage. Ab Werk ist das an:
dimmen nach 5 min, Tiefschlaf nach 20 min (**Einstellungen → Display/Ton**). Seit
0.9.1 sind dabei auch Reader und Panel aus.

### Tiefschlaf, Wecken per NFC an

Ein aufgelegter Tag weckt die Waage (*Per NFC-Tag aus dem Tiefschlaf
aufwachen* im Webinterface unter **Einstellungen**). Dafür bleibt der Reader
wach. Beim PN532 kostet das etwa dreimal so viel, der PN7160 ist dabei sehr
sparsam. Voraussetzung ist ein 8-poliges Kabel, beim PN532 zusätzlich der
[Reset-Draht](../help/pn532-reset.md).

### Nie schlafen

Kein Booten und keine WLAN-Anmeldung: Die Waage ist sofort bereit. Der
Klimasensor misst durchgehend, und das Webinterface ist immer erreichbar. Dafür
zieht sie etwa zehnmal so viel wie im Tiefschlaf, rund 9-10 kWh im Jahr.

---

## Akkubetrieb { #battery }

!!! warning "Frühes Stadium, experimentell"
    Hier steht noch kein erprobtes Rezept. Der Abschnitt sagt, was bekannt ist
    und was nicht.

Einige Nutzer betreiben die Waage schon mit Akku, zum Beispiel als
Handscanner. Das empfohlene Board, das WT32-SC01 Plus, hat leider keinen
Akku-Controller. Das steht auf der Wunschliste für
[ein Nachfolgeboard](../help/hardware.md#next-board).

### Was du brauchst

Drei Aufgaben, idealerweise auf einem kleinen, günstigen Board:

- **Boost-Konverter.** Das Board braucht 5 V, eine einzellige Li-Ionen- oder
  LiPo-Zelle liefert nominell nur 3,7-3,8 V. Solche Konverter sind spottbillig
  und es gibt sie massenhaft.
- **Ladecontroller mit Durchreiche (Load Sharing).** Am Netzteil soll er die
  Waage versorgen und gleichzeitig den Akku laden. Davon gibt es auch viele,
  aber schon deutlich weniger.
- **Akkuwächter (Fuel Gauge).** Er misst Spannung und Ladestand und erkennt, ob
  geladen oder entladen wird. Er meldet das per I2C an das WT32, damit das
  Display Akkustand und Ladezustand zeigt.

Alle drei auf einem Board gibt es noch selten.

### Zwei Wege

- [UNIT LiPo Charger with Boost](https://www.tindie.com/products/unitelectronics/unit-lipo-battery-charger-with-boost-i2c/):
  Es trägt einen MAX17048 und sollte damit theoretisch ohne Änderung
  funktionieren. Die Firmware zeigt die Anzeige seit
  [PR #95](https://github.com/Niko11111/SpoolmanScale/pull/95) von wolfrage76
  (I2C-Adresse `0x36`). Zwei Dinge vorab: Die Ausgangsspannung des
  Boost-Konverters stellt man per Poti ein, also vor dem Anschließen auf 5 V
  stellen und nachmessen. Und die Produktseite sagt nicht, ob es die Waage
  beim Laden weiter versorgt.
- [Battery Pal](https://pnlabs.ca/batterypal) von PN Labs (Kickstarter): ein
  interessantes Projekt mit Durchreiche auf dem Board. Seinen Akkuwächter, einen
  TI BQ27Z746, unterstützt die Firmware noch nicht.

Ehrlich gesagt: Getestet ist bisher nur ein Aufbau aus getrennten Modulen, kein
fertiges Kombi-Board. Teile sind bestellt. Ein Board für alles wäre eleganter.

### Theoretische Laufzeit { #runtime }

Die Rechnung mit allen Annahmen offen: eine Zelle mit
2000 mAh × 3,7 V = 7,4 Wh, davon etwa 85 % nutzbar nach dem Boost-Konverter,
also ca. 6,3 Wh. Geteilt durch die Leistung aus der Tabelle oben:

<!-- Aus den Messwerten abgeleitet: nach der genaueren Messung neu rechnen. -->

| Zustand | Leistung | Laufzeit mit 2000 mAh |
|---|---|---|
| In Benutzung, volle Helligkeit | 1,5 W | ca. 4 h |
| Nie schlafen, gedimmt | 1,1 W | ca. 6 h |
| Tiefschlaf, NFC-Wecken an, mit PN532 | ca. 0,33 W | ca. 19 h |
| Tiefschlaf, NFC-Wecken an, mit PN7160 | 0,1-0,15 W | ca. 1,75-2,5 Tage |
| Tiefschlaf, NFC-Wecken aus | 0,1 W | ca. 2,5 Tage |

Der Ruhestrom von Lade- und Boost-Board kommt noch obendrauf und ist nicht
gemessen. Die Werte sind Richtgrößen, keine Zusage. Andere Zellgrößen skalieren
linear: 4000 mAh halten also doppelt so lange.

**Für den Akkubetrieb heißt das:** Tiefschlaf an, Wecken per NFC nur mit
PN7160.
