# The parts in detail

What each module does and the numbers you need when something misbehaves.

<!-- Hidden 13.12.2026: duplicates the interactive wiring plan. Delete later.
```
┌───────────────────────────────────────────┐
│           WT32-SC01 Plus                  │
│                                           │
│  ESP32-S3 ───── 480x320 Touchscreen       │
│      │                                    │
│      │ I2C  (SDA GPIO10, SCL GPIO11)      │
│      ├─────────────── PN532 NFC Reader    │
│      │                                    │
│      └─────────────── NAU7802 ADC         │
│                            │              │
│                        Load Cell          │
└───────────────────────────────────────────┘
```
-->

---

## WT32-SC01 Plus

The brain and the display in one board.

| Property | Value |
|---|---|
| MCU | ESP32-S3 |
| Display | 3.5" IPS, 480x320, ST7796 |
| Touch | FT6336U, capacitive |
| PSRAM | Quad (QSPI) |
| External I2C | SDA `GPIO10`, SCL `GPIO11` |

Both external modules hang off the **I/O connector**, an 8 pin socket. An 8 pin
cable fills it completely. The supplied 7 pin cable goes in **flush to the
left**: getting that one pin wrong leaves both modules unpowered, which the scale reports as
[Nothing on the I2C bus](../help/index.md#nothing-on-the-i2c-bus).

---

## PN532 NFC reader

Reads and writes NFC tags.

| Property | Value |
|---|---|
| Interface | I2C |
| I2C address | `0x24` |
| Frequency | 13.56 MHz |
| Protocol | ISO 14443A |
| Pins | SDA `GPIO10`, SCL `GPIO11`, RST `GPIO14` (pin 7), IRQ `GPIO21` (pin 8), see [Wiring](wiring.md) |

- **DIP switches to I2C**: SW1 = ON, SW2 = OFF. In HSU or SPI mode it does
  not answer on the I2C bus at all. Photos in the
  [build guide, step 3](index.md#3-pn532-switches-to-i2c).
- **5 V from pin 1**, never through the NAU7802's STEMMA QT connector.
- **Not the very cheapest board**: some carry no genuine NXP chip and read
  tags only at very short range, see [Do not buy the cheapest PN532](bom.md#genuine-chip).

What it can and cannot read is on the [NFC tags](../use/tags.md) page.

---

## NAU7802 load cell ADC

A 24 bit ADC built for bridge sensors, which is what a load cell is. Why this
one and not the cheaper HX711: see [Hardware choices](../help/hardware.md#adc).

| Property | Value |
|---|---|
| Interface | I2C |
| I2C address | `0x2A` |
| Resolution | 24 bit |
| Pins | SDA `GPIO10`, SCL `GPIO11` |

The load cell's four wires go to the screw terminals; which wire goes where,
the [interactive plan](wiring.md#plan) shows.

<!-- Hidden 13.12.2026: duplicates the interactive wiring plan. Delete later.
| Load cell wire | Terminal | Function |
|---|---|---|
| Red | `E+` | Excitation + |
| Black | `E-` | Excitation - |
| Green | `A+` | Signal + |
| White | `A-` | Signal - |
-->

If the numbers go down when you add weight, A+ and A- are swapped, see
[Load cell reversed](../help/index.md#load-cell-reversed). On ready-made
STEMMA QT cables from third parties the colours often differ: go by the
signal, as the [interactive plan](wiring.md#plan) shows it.

---

## Load cell

A 2 kg YZC-133 beam cell is recommended; 5 kg works but is slightly less precise
at low weights. Most spools sit well inside 2 kg.

---

## Checking the bus

If something is not answering, the scale tells you which chip and why - see
[What the scale is telling you](../help/index.md). On the serial monitor at
115200 baud, the boot line `I2C_EXT scan:` lists every address that answers:
`0x24` for the PN532 (the PN7160 answers at `0x28`), `0x2A` for the NAU7802
(the HX711 is not on the bus) and `0x44` for the climate sensor.
