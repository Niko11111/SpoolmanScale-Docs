<div class="tx-hero" markdown>
  <div align="center">
  <img src="assets/images/logo_trans_4.png" width="200"/>
  </div>
  <h1>SpoolmanScale</h1>
  <p>Open-source ESP32-S3 filament scale with NFC - works with Spoolman, FilaMan and BamBuddy on your network, or Spooly online. Just works.</p>

  <div class="tx-hero__badges">
    <img src="https://img.shields.io/github/v/release/Niko11111/SpoolmanScale?label=Firmware&color=28d49a&style=flat-square" alt="Version">
    <img src="https://img.shields.io/github/license/Niko11111/SpoolmanScale?color=28d49a&style=flat-square" alt="License">
    <img src="https://img.shields.io/github/release-date/Niko11111/SpoolmanScale?color=28d49a&style=flat-square" alt="Latest release">
    <img src="https://img.shields.io/github/stars/Niko11111/SpoolmanScale?color=28d49a&style=flat-square" alt="Stars">
    <img src="https://img.shields.io/github/forks/Niko11111/SpoolmanScale?color=28d49a&style=flat-square" alt="Forks">
    <img src="https://img.shields.io/github/downloads/Niko11111/SpoolmanScale/total?color=28d49a&style=flat-square" alt="Downloads">
    <img src="https://img.shields.io/badge/Discord-Join-5865F2?style=flat-square&logo=discord&logoColor=white" alt="Discord">
  </div>

  <div class="tx-hero__cta" markdown>
  [:material-hammer-wrench: Build one](build/index.md){ .primary }
  [:material-web: Website](https://spoolmanscale.com/?ref=docs){ .secondary }
  [:material-printer-3d-nozzle: MakerWorld](https://makerworld.com/models/2713675){ .secondary }
  [:fontawesome-brands-github: GitHub](https://github.com/Niko11111/SpoolmanScale){ .secondary }
  </div>
</div>

<div class="tx-product-photos">
  <img src="assets/images/spoolmanscale-overview.webp" width="1448" height="1086" alt="SpoolmanScale with a red Bambu Lab spool on the scale. It weighs and syncs remaining filament and reads and writes NFC tags from Bambu Lab, Creality CFS, TigerTag, Snapmaker, OpenSpool and Anycubic ACE, and OpenPrintTag with the PN7160 reader. It works with Spoolman, FilaMan and BamBuddy on your own server, or with Spooly online." />
</div>

!!! info "Kit"
    Don't want to source and solder the parts yourself? I'm working on a kit,
    [join the waitlist](https://spoolmanscale.com/?ref=docs#kit).

---

## What is SpoolmanScale?

A standalone filament scale for 3D printing. Put a spool on it and it identifies
the filament from its NFC tag, shows what is left, and syncs with your filament
manager - without opening a browser. It needs a
[filament manager](use/backends.md), your spools live there: Spoolman, FilaMan
or BamBuddy on your network, or Spooly online.

---

## New in 0.9

- :material-cloud-outline: **Spooly, the first online backend** - no server of your own needed. [Backends](use/backends.md)
- :material-chip: **More hardware** - the PN7160 reader with OpenPrintTag, the HX711, a speaker, a room climate sensor and a battery gauge, all optional
- :material-nfc-variant: **More tag formats** - TigerTag, Creality CFS, Snapmaker and OpenPrintTag are read and turned into spools, TigerTag and Creality CFS are written too
- :material-palette-outline: **A new look** - many screens reworked, a guided first setup, and almost every setting in the browser too
- :material-weather-night: **0.9.1 and 0.9.2** - Bluetooth printers work on the scale again, the Phomemo M110 too, and deep sleep draws about 0.02 A instead of 0.10 A. [Power & battery](build/power.md)

!!! tip "Spooly Pro: 20 % off the first year"
    The scale needs Spooly Pro, the 14-day trial counts. With the code
    `SPOOLMANSCALE` you get 20 % off the first year, monthly or yearly, until 31 January 2027.
    Only when you subscribe at [spooly.eu/pro](https://spoolmanscale.com/go/spooly-pro/docs), not in
    the iPhone or Android app.

[All release notes on GitHub :material-arrow-right:](https://github.com/Niko11111/SpoolmanScale/releases){ .md-button }

---

## What it does

- :material-nfc-search-variant: **Reads the tags of many makers** - Bambu Lab, Creality CFS, Snapmaker, Anycubic ACE, TigerTag, OpenSpool and FilaMan, with the PN7160 also OpenPrintTag. [Spools, tags & printers](use/compatibility.md)
- :material-pencil-outline: **Links and writes tags** - links any NTAG sticker or MIFARE card to a spool and writes five formats. [NFC tags](use/tags.md)
- :material-plus-circle-outline: **New spools at the scale** - from a maker's tag, a blank tag or without any tag. [Your first spools](use/first-spools.md)
- :material-scale: **Weighing** - tare, auto-tare, empty spool weights and the difference to your inventory. [Weighing & calibration](use/weighing.md)
- :material-printer-3d: **AMS view** - with FilaMan and BamBuddy, up to twelve units, every bay with its spool. [AMS view](use/ams.md)
- :material-water-outline: **Drying and location** - a drying reminder per material, locations when you take a spool off. [Drying & location](use/drying.md)
- :material-label-outline: **Labels** - on Bluetooth printers from Phomemo and NIIMBOT, with a QR code to the spool. [Bluetooth & labels](use/labels.md)
- :material-web: **Web interface** - nearly every setting, a label editor, tags, the log and firmware updates. [The web interface](use/web.md)
- :material-update: **Updates over WiFi** - on the device or from the browser. [Updating](use/updating.md)
- :material-stethoscope: **It says what is wrong** - the scale names the fault in plain words, with the fix. [What the scale is telling you](help/index.md)

---

## Hardware at a glance

| Component | Part |
|---|---|
| Display board | WT32-SC01 Plus (ESP32-S3, 3.5" touch, 480x320) |
| NFC reader | PN532, or PN7160 (needed for OpenPrintTag) |
| Load cell amplifier | NAU7802, or HX711 |
| Load cell | YZC-133, 2 kg (5 kg works too) |
| Optional | speaker, room climate sensor, battery gauge |
| Enclosure | 3D printed, free on MakerWorld |

Which parts you need and what your build costs today: the
[configurator](build/bom.md).

---

## Where to start

=== "I want to build one"

    1. [Put your build together](build/bom.md)
    2. [Build guide in 8 steps](build/index.md): flash, wire, assemble,
       calibrate

=== "I have one already"

    - [Flashing & first setup](use/setup.md)
    - [Your first spools](use/first-spools.md)
    - [Updating the firmware](use/updating.md)

=== "Something is wrong"

    - [What the scale is telling you](help/index.md) - it diagnoses itself
    - [Troubleshooting](help/troubleshooting.md)
    - [FAQ](help/faq.md)

=== "No filament manager yet"

    The easiest is **Spooly**, online, with no server at home:
    [Backends](use/backends.md). To host one yourself,
    [SpoolmanScale Pro](pro/index.md) turns a Raspberry Pi into that
    server, installed with one command and managed from a web page.

---

## Community

- **Discord** - [discord.gg/K3KmKnrWhP](https://discord.gg/K3KmKnrWhP)
- **GitHub** - [github.com/Niko11111/SpoolmanScale](https://github.com/Niko11111/SpoolmanScale)
- **MakerWorld** - [@FormFollowsF](https://makerworld.com/de/models/2713675-spoolmanscale#profileId-3005075)
- **Ko-fi** - [Support the project](https://ko-fi.com/formfollowsfunction)
- **Email** - [support@spoolmanscale.com](mailto:support@spoolmanscale.com), if Discord is not for you

!!! tip "Want to help?"
    Found a bug? Missing something? See [Contributing](help/contributing.md) or
    open an issue on GitHub.
