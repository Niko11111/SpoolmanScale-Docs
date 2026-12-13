# Build guide

Eight steps from a pile of parts to a working scale. Each step tells you in a
few lines what to do; the details sit underneath, ready to expand. Plan on
about **2 hours** to build and **20 minutes** to set up.

Already have a scale? You probably want
[Updating the firmware](../use/updating.md).

!!! note "What you need to be able to do"
    **Solder**: the PN532 has no connector, its wires are soldered on. No
    programming needed, the firmware comes ready-built. Stuck somewhere? The
    community helps on [Discord](https://discord.gg/K3KmKnrWhP).

---

## 1. Order the parts, print the case

Everything is in the [bill of materials](bom.md): WT32-SC01 Plus, PN532,
NAU7802, 2 kg load cell, USB-C panel mount, 8-pin cable, screws, wire. Plan on
**<!-- parts:total -->** (parts only, without shipping and customs) and **6 to
15 days** of shipping.

If you order from the EU, the new EU duty on parcels from China brings an
AliExpress order to around **€100**. It pays to look for the
parts one by one: electronics distributors such as
[Digi-Key](https://www.digikey.com) ship for free above a minimum order, to
Europe from €75. Depending on your country, some parts are also on Amazon, eBay
or at a local shop.

The case is free on
[MakerWorld](https://makerworld.com/de/models/2713675-spoolmanscale#profileId-3005075),
PLA or PETG, about 4 to 6 hours of printing. Notes under
[Printing the case](case.md).

??? more "Without a load cell: NFC only"
    You can leave out the NAU7802 and the load cell. Later you switch off
    **Settings → Spools & scale → Scale fitted**, and the device works as a tag
    terminal: it reads and writes tags and sets locations, just without
    weights. Steps 5 and 6 drop out.

---

## 2. Flash first, just to test

Before you solder: plug the bare display into your computer with a **USB-C
data cable** and install the firmware with the
[web flasher](https://niko11111.github.io/SpoolmanScale) (Chrome or Edge). If
the language picker shows up afterwards, the board works.

**Do not run the setup yet.** Just unplug it. The real setup comes in step 8,
once the scale is built.

??? more "The web flasher does not find the device"
    Many USB-C cables only charge and carry no data. Use another cable,
    ideally one you have already moved data with.

    Still nothing, or the flasher says "Failed to initialize"? Under
    [Troubleshooting, Firmware](../help/troubleshooting.md#firmware) you find how
    to put the scale into download mode by hand, also without the debug board.

---

## 3. PN532: switches to I2C

![PN532 from the front, magnified DIP switch: switch 1 up, switch 2 down](../assets/images/pn532_dip_i2c.jpg){ .step-photo width="200" }

On the front of the PN532 sits a small black double switch. Set it to I2C
**before you solder**: **switch 1 up (ON), switch 2 down**. Push each one
firmly all the way. Some modules are printed differently; when in doubt, the
table next to the switch decides, column I2C: SW1 = ON, SW2 = OFF.

This is the most common reason the NFC reader does not work.

---

## 4. Wiring

Pick your parts in the **interactive plan**; it draws every wire from pin to
pin, and saves as a link or an image.

[:material-transit-connection-variant: Open the interactive wiring plan](wiring.md#plan){ .md-button .md-button--primary }

Plug the **8-pin cable** (MX1.25, bought separately) into the I/O socket. Four wires are shared by
the PN532 and the NAU7802: split each one into a **Y**, one end to each board.
Two more go to the PN532 only.

<!-- Hidden 13.12.2026: duplicates the interactive wiring plan. Delete later.
| Cable (pin) | PN532 | NAU7802 |
|---|---|---|
| Red (1), 5 V | VCC | VIN |
| Black (2), GND | GND | GND |
| Yellow (3), SDA | SDA | SDA |
| Green (4), SCL | SCL | SCL |
| Orange (7), reset | RSTPDN | |
| Violet (8), IRQ | IRQ | |
-->

- Solder the PN532 **from the back**. With the four I2C pins at the bottom,
  **RSTPDN** is the top pin of the labelled row and **IRQ** the second from
  the top in the row opposite. On the back, SDA is printed TXD and SCL RXD.
  See "Photos: solder joints on the PN532" further down.
- Do **not** power the PN532 through the NAU7802's STEMMA QT connector: it
  takes its 5 V straight from pin 1.
- The pin number counts, not the colour: other cables have other colours.
- **Buy the 8-pin cable.** Only in a pinch does the 7-pin cable that comes
  with the display do: plug it in **flush to the left**, pin 8 stays empty. The
  scale works, but a tag put on it no longer wakes it from deep sleep, and
  the PN7160 does not work without pin 8.
- Which socket takes which cable:
  [the connectors on the display](wiring.md#display-connectors).

A build video is coming soon.

<!-- Hidden 13.12.2026: duplicates the interactive wiring plan on the parts list. Delete later.
??? more "Plan: standard build with NAU7802 and PN532"
    This is how the scale in this guide is built. Red, black, yellow and green
    split into a Y to both boards, orange and violet go to the PN532 only. The
    speaker is optional and gives acoustic feedback.

    [![Plan: display, PN532, NAU7802 and load cell, speaker optional](../assets/images/wiring_plan_standard.png)](../assets/images/wiring_plan_standard.png)

    Tap the image to enlarge it. To click through:
    [plan in Cirkit Designer](https://app.cirkitdesigner.com/project/730ee497-7a62-4173-951a-9841e5a05e96){ target="_blank" }.

??? more "Plan: with HX711 instead of NAU7802 (firmware 0.9.0 onwards)"
    The HX711 takes its power from the **DEBUG socket**: 3.3 V on pin 2, GND on
    pin 7. Clock and data come from I/O pins 5 and 6. **Never on 5 V**, or the
    data pin puts more volts on the ESP32 than it can take. Careful: in the
    7-pin cable that comes with the display, black is 3.3 V and brown is GND
    there. Insulate the other five DEBUG wires one by one.

    [![Plan: display, PN532, HX711 and load cell, speaker optional](../assets/images/wiring_plan_hx711.png)](../assets/images/wiring_plan_hx711.png)

    To click through:
    [plan in Cirkit Designer](https://app.cirkitdesigner.com/project/9326364b-b8a3-4911-b561-a76bcce5bca0){ target="_blank" }.

    *Firmware 0.9.0 onwards. Older versions do not know the HX711.*

??? more "Plan: with PN7160 instead of PN532 (firmware 0.9.0 onwards)"
    The module takes VDD (3.3 V) from **DEBUG pin 2** and VANT (5 V) from I/O
    pin 1. Orange goes to VEN, violet to IRQ. It needs the 8-pin cable: the
    PN7160 does not run without IRQ on pin 8. The colours on the module's plug
    differ: connect by the labels. Insulate the other DEBUG wires one by one.
    The speaker is optional here too.

    Advanced builders can also take SDA, SCL, 3.3 V and GND from the free
    STEMMA QT connector of the NAU7802; then only VANT, VEN and IRQ run from
    I/O to the module. **Measure first:** it must read 3.3 V there, 5 V damages
    the PN7160.

    [![Plan: display, PN7160 module, NAU7802 and load cell](../assets/images/wiring_plan_pn7160.png)](../assets/images/wiring_plan_pn7160.png)

    To click through:
    [plan in Cirkit Designer](https://app.cirkitdesigner.com/project/1a4b242a-5a8b-4db9-ada5-ceace6fd8372){ target="_blank" }.

    The module fits the PN532's slot but needs its own NFC cover, for a new
    print and for an upgrade alike: [Using the PN7160](case.md#pn7160-cover).

    *Firmware 0.9.0 onwards. Older versions do not know the PN7160.*
-->

??? more "Photos: solder joints on the PN532 and the I/O socket on the display"
    **Colours are only a guide:** depending on the maker and the plug, your
    wires may be coloured differently. In the end, pin number and label must
    match exactly.

    ![PN532 from the back: orange on RSTPDN, violet on IRQ](../assets/images/pn532_back_wired.jpg){ width="400" }

    ![PN532 from the front: the same wires, IRQ is labelled at the top left](../assets/images/pn532_front_wired.jpg){ width="400" }

    ![The I/O socket left of DEBUG with the 8-pin cable, pin 1 (red) on the left](../assets/images/io_plug_8pin.jpg){ width="400" }

    Order inside the case:

    1. NAU7802, load cell and the display cable first
    2. Leave the PN532 wires long and feed them up through the opening of the
       PN532 mount from below
    3. Solder them to the back of the PN532 board
    4. Slide the PN532 into its mount

??? more "Photos: how others wired it"
    Builders have found their own ways to split the Y. Maybe one of them suits
    you. The PN532 gets soldered either way, it has no connector.

    **Y soldered, PN532 on a plug.** The four wires are soldered into a Y and
    insulated with heat shrink; the PN532 hangs on a JST plug and can be
    pulled off.

    ![Y soldered, PN532 on a JST plug](../assets/images/community/wiring_y_plug.jpg){ width="400" }

    **Screw terminals instead of a soldered Y.** Some NAU7802 boards have a screw
    terminal on the I2C side as well. Then the wires from the display and those
    to the PN532 simply share the same terminal, two to a slot.

    ![NAU7802 with a screw terminal on the I2C side, two wires per slot](../assets/images/community/wiring_terminals.jpg){ width="400" }

    ![The same build inside the case](../assets/images/community/wiring_terminals_overview.jpg){ width="400" }

    **A small splitter board.** A Qwiic splitter replaces the Y: display,
    PN532 and NAU7802 hang off it on JST cables. The parts list offers it as
    the Qwiic hub option, with the cables counted.

    ![Splitter board with plugs next to the NAU7802](../assets/images/community/wiring_splitter.jpg){ width="400" }

    <!-- Hidden 13.12.2026: a third-party plan with a known error (IRQ on pin 6). Delete later.
    ![Plan of this build: display, splitter, PN532, NAU7802 and load cell](../assets/images/wiring_mithkr.png)

    *Drawing: mithkr. Tap to enlarge.* Different from the build guide:

    - **IRQ on pin 6 (white):** the right pin is 8, as in the table above.
    - **USB-C on the right:** a different solution from the panel mount in
      the bill of materials.
    -->

??? more "With plugs: swap parts later"
    It does not work entirely without soldering: the PN532 has no connector,
    so you solder a 5-pin JST SH pigtail onto it and join the wires from the
    display to the pigtails. IRQ (pin 8) has no room in the 5-pin plug and
    gets a wire of its own next to it. After that, the PN532 and the NAU7802
    (through its STEMMA QT connector) can be unplugged and swapped. The plug fits through
    the opening of the PN532 mount. Cables from other shops have their own colours and pin
    order: go by the signal. The parts list offers plugs as the Qwiic option,
    and the [interactive plan](wiring.md#plan) draws it.

---

## 5. Load cell to the NAU7802

The four wires of the load cell go into the NAU7802's screw terminals; which
wire goes where, the [interactive plan](wiring.md#plan) shows.

<!-- Hidden 13.12.2026: duplicates the interactive wiring plan. Delete later.
| Wire | Terminal |
|---|---|
| Red | E+ |
| Black | E- |
| Green | A+ |
| White | A- |
-->

**Twist the four wires** and lay them without strain. A cable that pulls on
the cell or lies loose makes the reading jump.

![Twisted cable from the load cell to the NAU7802](../assets/images/loadcell_twisted.jpg){ width="300" }

If the scale shows negative values later, swap A+ and A-.

---

## 6. Screw down the load cell

Four screws carry the whole measurement. If they are not tight, the scale
weighs wrong.

- The **arrow** on the load cell points **down**.
- **Back, 2x M5 (20 to 25 mm):** from **below through the base** into the
  back holes of the load cell. Not from above.
- **Front, 2x M4 (12 to 20 mm, longer works):** from **above through the
  spool platform** into the front holes of the load cell.

Tighten both pairs firmly; the cell must not have any play.

??? more "The small screws"
    - **9x M2.5x5** (self-tapping): hold the base plate to the case from below.
      Regular M2 or M2.5 screws work too.
    - **2 to 4x M2x4.4**: hold the NAU7802 on the base plate. The holes sit
      slightly differently depending on who made the board, so it does not
      always fit exactly.

---

## 7. Fit the USB-C socket, close the case

The angled plug of the USB-C panel mount needs more room next to the board than
the display leaves it out of the box. A printed bracket, the **PCB Offset
Mount**, moves the board a little further in, so nothing has to be cut off the plug any more. The
bracket is on the same print plate as the base.

Work slowly, the ribbon cable and its connector are delicate:

1. Unplug the I/O cable from the board.
2. Open the ribbon cable connector: flip its black latch up with a fingernail
   (it hinges, it does not come off). Then the cable slides out without force.
   Never pull it out with the latch closed.
3. Carefully free the board from its plastic holder on the display.
4. Fit the bracket into the holder (photos 1 and 2).
5. Put the board into the bracket, plug the ribbon cable back in and close the
   latch, then plug the I/O cable back in (photo 3).
6. Plug in the USB-C panel mount and press the display into the case (photo 4).
   It holds without screws.

If the display stays dark later, check the ribbon cable first.

![Four photos: the PCB Offset Mount, fitted in the display, with the board and the angled USB-C plug, installed in the case](../assets/images/community/usb_offset_bracket.jpg){ width="480" }

*Bracket and photos: thomasflummer. Tap to enlarge.*

**Before you close it, check these three things.** Almost every support
request came down to one of them:

- PN532 switches on **SW1 = ON, SW2 = OFF**, both all the way
- Load cell held by all **four screws, tight**, cable **twisted and without
  strain**
- The **spool platform touches the rim nowhere** and does not press on the
  cell. Watch the **white glue** that covers the fine wires on the load cell:
  if it sticks out past the edge, the platform can press on it and put the
  cell under strain.

??? more "Photos of the assembly"
    ![Case with load cell and NAU7802](../assets/images/assembly_7.jpeg)
    ![PN532 before it goes into its mount](../assets/images/assembly_8.jpeg)
    ![Everything wired, case open](../assets/images/assembly_9.jpeg)

---

## 8. Power on, set up, calibrate

Now the scale gets set up: power it and go through the setup, language, WiFi,
server. Step by step under [Flashing & first setup](../use/setup.md). The
last step is the calibration: do it right away, not **Later**.

!!! danger "Without calibration no weight is right"
    A new scale does not know how heavy anything is until you show it once.
    It takes a minute:

    1. **Settings → Spools & scale → Calibration**
    2. Scale empty, tap **TARE**
    3. Put on something of known weight, ideally about 1000 g, for example a
       full spool you have checked on a kitchen scale
    4. Type in the weight, tap **Calculate**

    More under [Weighing & calibration](../use/weighing.md).

Then: [Your first spools](../use/first-spools.md).

??? more "Something does not work?"
    The scale checks itself on every start and says in the status bar what is
    missing. What each message means is under
    [What the scale is telling you](../help/index.md). If a part does not fit
    for you, say so on [Discord](https://discord.gg/K3KmKnrWhP) or
    [MakerWorld](https://makerworld.com/de/models/2713675-spoolmanscale#profileId-3005075).
