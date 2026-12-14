# Wiring

For reference: every pin, plug and colour. The short version is
in the [build guide, step 4](index.md#4-wiring).

## Interactive plan { #plan }

Pick your parts on top and the plan redraws itself: every wire starts at the
real pin. Tap a wire or pin for its connections and what to watch out for.
Cable colours vary; click a coloured circle to match your wires to make your build easier to understand.

Drag to pan; Ctrl/Cmd and the wheel or two fingers zoom. The same plan sits
under your choice in the [parts list](bom.md#select-your-build).

<div class="wiringplan-embed">Loading the wiring plan…</div>

*Part pictures are temporary; our own photos follow. The battery builds are
untested drafts.*

<!-- Hidden 13.12.2026: duplicates the interactive wiring plan above. Delete later.
!!! warning "Being updated, December 2026"
    The [parts list](bom.md) has changed (PN7160, HX711, climate sensor, speaker),
    and we are running a few tests on the supply voltages. The tables further down
    describe the PN532 + NAU7802 build and are not final for the new combinations.

    In short: you build a small wiring harness from the display's **I/O socket**
    (8-pin) and, for most builds, the **DEBUG socket** (7-pin cable that comes with
    the display: pin 2 = 3.3 V, pin 7 = GND). Which wires go where depends on your
    reader and the other parts:

    | Part | 5 V (I/O 1) | 3.3 V (DEBUG 2) | GND | SDA, SCL (I/O 3, 4) | Other |
    |---|---|---|---|---|---|
    | PN532 | VCC | | :material-check: | :material-check: | RSTPDN (I/O 7), IRQ (I/O 8) |
    | PN7160 | VANT | VDD | :material-check: | :material-check: | VEN (I/O 7), IRQ (I/O 8) |
    | NAU7802 | VIN for now, see below; being checked | | :material-check: | :material-check: | |
    | HX711 | | VCC | :material-check: | | SCK (I/O 5), DT (I/O 6) |
    | SHT41, climate | V via Qwiic behind the NAU7802 | VIN with the HX711 | :material-check: | :material-check: | |
    | Speaker | | | | | own SPK socket, 2-pin |

    The climate sensor boards have two Qwiic sockets and through-hole solder
    pads. With the NAU7802 the sensor plugs into the NAU7802's free Qwiic socket
    (QT to QT cable) and runs on the 5 V of the chain; that works in practice, the
    level on the bus is still being measured. With the HX711 it is soldered on and
    takes 3.3 V from DEBUG 2. The [interactive plan](#plan) shows each build.

    Never put 5 V on an I2C or data pin: the ESP32-S3 takes 3.6 V at most.
    The [interactive plan](#plan) above draws every build.
-->

---

## The connectors on the display { #display-connectors }

All three sockets are **MX1.25**: 1.25 mm pitch, compatible with Molex
PicoBlade. Cables for JST GH have the same pitch but do not fit.

| Socket | Pins | Cable |
|---|---|---|
| **I/O** | 8 | <span class="part" tabindex="0" data-img="cable_8p">8-pin MX1.25 cable<span class="part-card">8-pin MX1.25 cable for the I/O socket</span></span>, **buy separately** |
| **DEBUG** | 7 | the 7-pin cable that comes with the display |
| **SPK** | 2 | 2-pin MX1.25 cable, only for the optional speaker |

- You need DEBUG only with the HX711 or the PN7160: they take their 3.3 V
  from there.
- **Insulate every unused DEBUG wire** or cut it short: pin 1 carries 5 V,
  and EN or BOOT touching GND stops the scale.
- In the 7-pin cable that comes with the display, on DEBUG **black is 3.3 V
  and brown is GND**. With other cables, the pin number counts.
- **Buy the 8-pin cable.** Only in a pinch, with the HX711 and the PN532: cut
  the supplied 7-pin one in the middle, plug one half flush to the left into
  I/O and the other into DEBUG. Pin 8 (IRQ) is then missing, and a tag put on
  the scale does not wake it from deep sleep. The PN7160 always needs pin 8.

---

## The I/O socket

The 8-pin cable fills the socket completely. The 7-pin cable that comes with
the display goes in **flush to the left**, leaving pin 8 empty. The PN532 and
the NAU7802 hang **in parallel** on the same four wires.

<!-- Hidden 13.12.2026: duplicates the interactive wiring plan on the parts list. Delete later.
!!! danger "Careful: these are only example colours"
    They belong to the 8-pin cable in the photos; yours may differ by maker
    and plug. In the display's 7-pin cable pin 7 is brown and pin 8 is
    missing. What counts is the pin number.

| Pin | Colour | Signal | <span class="part" tabindex="0" data-img="pn532">PN532<span class="part-card">NFC reader PN532</span></span> | <span class="part" tabindex="0" data-img="nau7802">NAU7802<span class="part-card">ADC for the load cell</span></span> |
|---|---|---|---|---|
| **1** | <span class="wire red">Red</span> | 5 V | VCC | VIN |
| **2** | <span class="wire black">Black</span> | GND | GND | GND |
| **3** | <span class="wire yellow">Yellow</span> | GPIO10 (SDA) | SDA | SDA |
| **4** | <span class="wire green">Green</span> | GPIO11 (SCL) | SCL | SCL |
| **5** | <span class="wire blue">Blue</span> | GPIO12 | | |
| **6** | <span class="wire white">White</span> | GPIO13 | | |
| **7** | <span class="wire orange">Orange</span> | GPIO14 (reset) | RSTPDN | |
| **8** | <span class="wire violet">Violet</span> | GPIO21 (IRQ) | IRQ | |

Pins 5 and 6 are used only by the HX711 (SCK and DT, firmware 0.9.0
onwards).

??? more "Overall plan as text"
    ```
      WT32-SC01 Plus I/O (pins 1-8)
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

                                    NAU7802 screw terminals
                                    ┌──────────────────────┐
                                    │ E+ ── Load cell RED   │
                                    │ E- ── Load cell BLACK │
                                    │ A+ ── Load cell GREEN │
                                    │ A- ── Load cell WHITE │
                                    └──────────────────────┘
    ```
-->

---

## PN532 NFC reader

- **Switches to I2C:** switch 1 up (ON), switch 2 down. When in doubt, the
  table next to the switch decides, column I2C.
- **Solder from the back**, there is no room at the front inside the case.
  On the back, SDA is printed TXD and SCL is printed RXD.
- **Reset to RSTPDN**, the last pin of the labelled 10-pin row. Built before
  September 2026? See
  [Retrofitting the PN532 reset](../help/pn532-reset.md).
- **IRQ to pin 8**: in the unlabelled row opposite, the second pin from the
  top with the I2C pins at the bottom. At the front it is labelled "IRQ".
- **5 V straight from pin 1**, never through the NAU7802's STEMMA QT
  connector.

??? more "Photos: switches at the front, reset and IRQ at the back"
    **Colours are only a guide:** depending on the maker and the plug, your
    wires may be coloured differently. In the end, pin number and label must
    match exactly.

    ![PN532 from the front, magnified DIP switch: switch 1 up, switch 2 down](../assets/images/pn532_dip_i2c.jpg){ width="400" }

    ![PN532 from the back: orange on RSTPDN, violet on IRQ](../assets/images/pn532_back_wired.jpg){ width="400" }

    ![PN532 from the front: the same wires, IRQ is labelled at the top left](../assets/images/pn532_front_wired.jpg){ width="400" }

---

## NAU7802 and load cell

The NAU7802 plugs in: a Qwiic cable with an open end sits in its left STEMMA QT
socket, and the open wires go into the harness, so it unplugs if it ever has
to. The load cell goes into the screw terminals; which wire goes where, the
[interactive plan](#plan) shows.

<!-- Hidden 13.12.2026: duplicates the interactive wiring plan on the parts list. Delete later.
| Wire | Terminal | Function |
|---|---|---|
| <span class="wire red">Red</span> | E+ | Excitation + |
| <span class="wire black">Black</span> | E- | Excitation - |
| <span class="wire green">Green</span> | A+ | Signal + |
| <span class="wire white">White</span> | A- | Signal - |
-->

Twist the wires and lay them without strain. If the scale shows negative
values, swap A+ and A-.

<!-- Hidden 13.12.2026: colours contradict the Qwiic standard the interactive plan uses. Delete later.
## Connector pin order { #connector-pin-order }

Only for builds with plugs. Cables from other shops have their own colours and
often a different order: check wire by wire, by signal.

??? more "PN532, JST SH 1.0 mm, 5-pin"

    | PN532 pin | Colour (third party) | Signal | WT32 pin |
    |---|---|---|---|
    | 1 | Black | GND | 2 (black) |
    | 2 | Red | 5V | 1 (red) |
    | 3 | Yellow | SDA | 3 (yellow) |
    | 4 | White | SCL | 4 (green) |
    | 5 | Orange | **RSTPDN** | 7 (orange) |

    IRQ has no room in the 5-pin plug: a wire of its own from the IRQ pin to
    pin 8 (violet).

??? more "NAU7802, STEMMA QT, JST SH 1.0 mm, 4-pin"

    | STEMMA QT pin | Colour (third party) | Signal | WT32 pin |
    |---|---|---|---|
    | 1 | Black | GND | 2 (black) |
    | 2 | Red | 5V | 1 (red) |
    | 3 | Yellow | SDA | 3 (yellow) |
    | 4 | White | SCL | 4 (green) |
-->
