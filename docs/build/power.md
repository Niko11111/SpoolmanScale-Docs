# Power & battery

**In short:** the scale runs on **5 V over USB-C**. Use a decent power supply
with **5 V and at least 1 A**. The most I have measured is 0.30 A at full
brightness. The peaks while WiFi and Bluetooth transmit are not measured yet,
hence the reserve.

!!! tip "Use a USB-A power supply"
    It does not have to be a USB-C charger. A plain **USB-A power supply with a
    USB-A to USB-C cable** is the safer choice: the scale then switches on
    reliably whatever adapter you use.

---

## What the scale draws { #consumption }

!!! note "Guide values"
    Measured with a simple USB meter at the USB input that only resolves
    0.01 A steps. Treat the numbers as guide values. A more precise
    measurement will follow.

The yearly figures assume 5 V, 8760 hours of running around the clock and an
electricity price of 0.35 €/kWh. Your price may differ.

<!-- Measured values: replace them here after the precise measurement. -->

| State | Current | Power | Per year, around the clock |
|---|---|---|---|
| In use, full brightness | 0.30 A | 1.5 W | peak only, not for the year |
| Never sleep, display dimmed (idle) | 0.22 A | 1.1 W | approx. 9.6 kWh, approx. 3.40 € |
| Never sleep, display off | 0.21 A | 1.05 W | approx. 9.2 kWh, approx. 3.20 € |
| Deep sleep, wake by NFC on, with PN532 | 0.06-0.07 A | 0.3-0.35 W | approx. 2.6-3.1 kWh, approx. 1 € |
| Deep sleep, wake by NFC on, with PN7160 | 0.02-0.03 A | 0.1-0.15 W | approx. 0.9-1.3 kWh, approx. 0.30-0.45 € |
| Deep sleep, wake by NFC off | 0.02 A | 0.1 W | approx. 0.9 kWh, approx. 0.30 € |
| For comparison: deep sleep up to 0.9.0 | 0.10 A | 0.5 W | approx. 4.4 kWh, approx. 1.50 € |

Turning the display off saves hardly anything over dimming it, because most of
the power goes to the chip and WiFi. The scale only draws noticeably less in
deep sleep.

## The three modes { #modes }

### Deep sleep, wake by NFC off

The most frugal mode. Tapping the display wakes the scale. This is the factory
setting: dim after 5 min, deep sleep after 20 min (**Settings → Display/Sound**).
Since 0.9.1 the reader and the panel are switched off as well.

### Deep sleep, wake by NFC on

A tag put on the scale wakes it (*Wake from deep sleep by NFC tag* in the web
interface under **Settings**). For that the reader stays awake. With a PN532
this costs about three times as much, the PN7160 is very frugal at it. It needs
an 8-pin cable, and a PN532 also needs its
[reset wire](../help/pn532-reset.md).

### Never sleep

No booting and no WiFi login: the scale is ready at once. The climate sensor
measures all the time, and the web interface is always reachable. In return it
draws about ten times as much as in deep sleep, around 9-10 kWh a year.

---

## Running on a battery { #battery }

!!! warning "Early stage, experimental"
    Nothing here is a tested recipe yet. The section says what is known and
    what is not.

Some users already run the scale on a battery, for example as a handheld
scanner. The recommended board, the WT32-SC01 Plus, sadly has no battery
controller. That is on the wish list for
[a successor board](../help/hardware.md#next-board).

### What you need

Three jobs, ideally on one small, cheap board:

- **Boost converter.** The board needs 5 V, a single-cell Li-ion or LiPo cell
  only delivers 3.7-3.8 V nominal. Such converters are dirt cheap and
  available everywhere.
- **Charge controller with load sharing.** On the power supply it should run
  the scale and charge the cell at the same time. There are plenty of these
  too, but noticeably fewer.
- **Fuel gauge.** It measures voltage and charge level and tells whether the
  cell is charging or discharging. It reports this over I2C to the WT32, so
  the display can show the charge level and the charging state.

Boards that do all three are still rare.

### Two ways

- [UNIT LiPo charger with boost](https://www.tindie.com/products/unitelectronics/unit-lipo-battery-charger-with-boost-i2c/):
  it carries a MAX17048, so in theory it should work without any change. The
  firmware shows the gauge since
  [PR #95](https://github.com/Niko11111/SpoolmanScale/pull/95) by wolfrage76
  (I2C address `0x36`). Two things to know: its boost output is set with a
  potentiometer, so set it to 5 V and measure before you connect the scale.
  And the product page does not say whether it runs the load while charging.
- [Battery Pal](https://pnlabs.ca/batterypal) from PN Labs (Kickstarter): an
  interesting project, with load sharing on board. Its fuel gauge, a TI
  BQ27Z746, is not supported by the firmware yet.

To be honest: so far only a build from separate modules has been tested, not a
ready-made combination board. Parts are on order. One board for everything
would be more elegant.

### Theoretical runtime { #runtime }

The calculation with every assumption in the open: a cell with
2000 mAh × 3.7 V = 7.4 Wh, of which about 85 % is usable after the boost
converter, so approx. 6.3 Wh. Divided by the power from the table above:

<!-- Derived from the measured values: recalculate after the precise measurement. -->

| State | Power | Runtime with 2000 mAh |
|---|---|---|
| In use, full brightness | 1.5 W | approx. 4 h |
| Never sleep, dimmed | 1.1 W | approx. 6 h |
| Deep sleep, wake by NFC on, with PN532 | approx. 0.33 W | approx. 19 h |
| Deep sleep, wake by NFC on, with PN7160 | 0.1-0.15 W | approx. 1.75-2.5 days |
| Deep sleep, wake by NFC off | 0.1 W | approx. 2.5 days |

The idle current of the charge and boost boards comes on top and is not
measured. The values are rough guides, not a promise. Other cell sizes scale
linearly: 4000 mAh last twice as long.

**For battery use this means:** deep sleep on, and wake by NFC only with a
PN7160.
