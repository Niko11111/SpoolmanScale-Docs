<div class="tx-hero" markdown>
  <div align="center">
  <img src="../assets/images/logo_trans_4.png" width="200"/>
  </div>
  <h1>SpoolmanScale</h1>
  <p>Quelloffene ESP32-S3-Filamentwaage mit NFC - arbeitet mit Spoolman, FilaMan und BamBuddy in deinem Netz, oder mit Spooly online. Läuft einfach.</p>

  <div class="tx-hero__badges">
    <img src="https://img.shields.io/github/v/release/Niko11111/SpoolmanScale?label=Firmware&color=28d49a&style=flat-square" alt="Version">
    <img src="https://img.shields.io/github/license/Niko11111/SpoolmanScale?color=28d49a&style=flat-square" alt="Lizenz">
    <img src="https://img.shields.io/github/release-date/Niko11111/SpoolmanScale?color=28d49a&style=flat-square" alt="Letztes Release">
    <img src="https://img.shields.io/github/stars/Niko11111/SpoolmanScale?color=28d49a&style=flat-square" alt="Sterne">
    <img src="https://img.shields.io/github/forks/Niko11111/SpoolmanScale?color=28d49a&style=flat-square" alt="Forks">
    <img src="https://img.shields.io/github/downloads/Niko11111/SpoolmanScale/total?color=28d49a&style=flat-square" alt="Downloads">
    <img src="https://img.shields.io/badge/Discord-Join-5865F2?style=flat-square&logo=discord&logoColor=white" alt="Discord">
  </div>

  <div class="tx-hero__cta" markdown>
  [:material-hammer-wrench: Selbst bauen](build/index.md){ .primary }
  [:material-web: Website](https://spoolmanscale.com/?ref=docs){ .secondary }
  [:material-printer-3d-nozzle: MakerWorld](https://makerworld.com/models/2713675){ .secondary }
  [:fontawesome-brands-github: GitHub](https://github.com/Niko11111/SpoolmanScale){ .secondary }
  </div>
</div>

<div class="tx-product-photos">
  <img src="../assets/images/spoolmanscale-overview.webp" width="1448" height="1086" alt="SpoolmanScale mit einer roten Bambu-Lab-Spule auf der Waage. Sie wiegt und gleicht das restliche Filament ab und liest und schreibt NFC-Tags von Bambu Lab, Creality CFS, TigerTag, Snapmaker, OpenSpool und Anycubic ACE, mit dem PN7160-Leser auch OpenPrintTag. Sie arbeitet mit Spoolman, FilaMan und BamBuddy auf dem eigenen Server oder mit Spooly online." />
</div>

!!! info "Bausatz"
    Keine Lust, die Teile selbst zu besorgen und zu löten? Ich arbeite an einem
    Bausatz, [trag dich in die Warteliste ein](https://spoolmanscale.com/?ref=docs#kit).

---

## Was ist SpoolmanScale?

Eine eigenständige Filamentwaage für den 3D-Druck. Leg eine Spule auf, und sie
erkennt das Filament an dessen NFC-Tag, zeigt den Rest an und gleicht sich mit
deiner Filamentverwaltung ab - ohne dass du einen Browser aufmachen musst. Sie
braucht eine [Filamentverwaltung](use/backends.md), dort liegen deine Spulen:
Spoolman, FilaMan oder BamBuddy in deinem Netz, oder Spooly online.

---

## Neu in 0.9

- :material-cloud-outline: **Spooly, das erste Online-Backend** - kein eigener Server nötig. [Backends](use/backends.md)
- :material-chip: **Mehr Hardware** - der PN7160-Reader mit OpenPrintTag, der HX711, ein Lautsprecher, ein Raumklimasensor und eine Akkuanzeige, alles optional
- :material-nfc-variant: **Mehr Tag-Formate** - TigerTag, Creality CFS, Snapmaker und OpenPrintTag werden gelesen und zu Spulen, TigerTag und Creality CFS auch geschrieben
- :material-palette-outline: **Neuer Look** - viele Screens überarbeitet, eine geführte Ersteinrichtung, und fast alle Einstellungen auch im Browser
- :material-weather-night: **0.9.1 und 0.9.2** - Bluetooth-Drucker gehen an der Waage wieder, auch der Phomemo M110, und der Tiefschlaf zieht etwa 0,02 A statt 0,10 A. [Strom & Akku](build/power.md)

!!! tip "Spooly Pro: 20 % auf das erste Jahr"
    Die Waage braucht Spooly Pro, die 14 Tage Testphase zählen mit. Mit dem Code
    `SPOOLMANSCALE` gibt es 20 % auf das erste Jahr, Monats- oder Jahresabo, bis 31.01.2027. Gilt
    nur beim Abschluss auf [spooly.eu/pro](https://spoolmanscale.com/go/spooly-pro-de/docs), nicht in der
    iPhone- oder Android-App.

[Alle Release Notes auf GitHub :material-arrow-right:](https://github.com/Niko11111/SpoolmanScale/releases){ .md-button }

---

## Was sie kann

- :material-nfc-search-variant: **Liest die Tags vieler Hersteller** - Bambu Lab, Creality CFS, Snapmaker, Anycubic ACE, TigerTag, OpenSpool und FilaMan, mit dem PN7160 auch OpenPrintTag. [Spulen, Tags & Drucker](use/compatibility.md)
- :material-pencil-outline: **Verknüpft und beschreibt Tags** - verknüpft jeden NTAG-Sticker und jede MIFARE-Karte mit einer Spule und schreibt fünf Formate. [NFC-Tags](use/tags.md)
- :material-plus-circle-outline: **Neue Spulen an der Waage** - aus dem Tag des Herstellers, einem leeren Tag oder ganz ohne Tag. [Deine ersten Spulen](use/first-spools.md)
- :material-scale: **Wiegen** - Tarieren, Auto-Tara, Leerspulengewichte und die Differenz zum Bestand. [Wiegen & Kalibrieren](use/weighing.md)
- :material-printer-3d: **AMS-Ansicht** - mit FilaMan und BamBuddy, bis zu zwölf Einheiten, jedes Fach mit seiner Spule. [AMS-Ansicht](use/ams.md)
- :material-water-outline: **Trocknung und Lagerort** - eine Trocknungserinnerung je Material, Lagerorte beim Abnehmen der Spule. [Trocknung & Lagerort](use/drying.md)
- :material-label-outline: **Etiketten** - auf Bluetooth-Druckern von Phomemo und NIIMBOT, mit QR-Code zur Spule. [Bluetooth & Etiketten](use/labels.md)
- :material-web: **Weboberfläche** - fast alle Einstellungen, ein Etiketten-Editor, Tags, das Log und Firmware-Updates. [Die Weboberfläche](use/web.md)
- :material-update: **Updates über WLAN** - an der Waage oder im Browser. [Aktualisieren](use/updating.md)
- :material-stethoscope: **Sie sagt, was ihr fehlt** - die Waage benennt den Fehler im Klartext, mit Abhilfe. [Was die Waage dir sagt](help/index.md)

---

## Hardware auf einen Blick

| Bauteil | Teil |
|---|---|
| Display-Board | WT32-SC01 Plus (ESP32-S3, 3,5" Touch, 480x320) |
| NFC-Reader | PN532, oder PN7160 (nötig für OpenPrintTag) |
| Wägezellen-Verstärker | NAU7802, oder HX711 |
| Wägezelle | YZC-133, 2 kg (5 kg geht auch) |
| Optional | Lautsprecher, Raumklimasensor, Akkuanzeige |
| Gehäuse | 3D-gedruckt, kostenlos auf MakerWorld |

Welche Teile du brauchst und was dein Aufbau heute kostet: der
[Konfigurator](build/bom.md).

---

## Wo anfangen

=== "Ich will eine bauen"

    1. [Stell deine Waage zusammen](build/bom.md)
    2. [Bauanleitung in 8 Schritten](build/index.md): flashen, verkabeln,
       zusammenbauen, kalibrieren

=== "Ich habe schon eine"

    - [Flashen & Ersteinrichtung](use/setup.md)
    - [Deine ersten Spulen](use/first-spools.md)
    - [Firmware aktualisieren](use/updating.md)

=== "Etwas stimmt nicht"

    - [Was die Waage dir sagt](help/index.md) - sie diagnostiziert sich selbst
    - [Troubleshooting](help/troubleshooting.md)
    - [FAQ](help/faq.md)

=== "Noch keine Filamentverwaltung"

    Am einfachsten ist **Spooly**, online, ohne Server zu Hause:
    [Backends](use/backends.md). Willst du selbst eine betreiben, macht
    [SpoolmanScale Pro](pro/index.md) einen Raspberry Pi zu diesem Server,
    mit einem Befehl installiert und über eine Webseite verwaltet.

---

## Community

- **Discord** - [discord.gg/K3KmKnrWhP](https://discord.gg/K3KmKnrWhP)
- **GitHub** - [github.com/Niko11111/SpoolmanScale](https://github.com/Niko11111/SpoolmanScale)
- **MakerWorld** - [@FormFollowsF](https://makerworld.com/de/models/2713675-spoolmanscale#profileId-3005075)
- **Ko-fi** - [Das Projekt unterstützen](https://ko-fi.com/formfollowsfunction)
- **E-Mail** - [support@spoolmanscale.com](mailto:support@spoolmanscale.com), falls Discord nichts für dich ist

!!! tip "Mithelfen?"
    Fehler gefunden? Etwas vermisst? Siehe [Mitmachen](help/contributing.md)
    oder öffne ein Issue auf GitHub.
