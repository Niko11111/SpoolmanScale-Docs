# Weighing & calibration

![Scale settings](../assets/images/ui/en/12_scale.png)

---

## Calibration

A scale that has never been calibrated works with a rough estimate. On a 2 kg
cell the weight is about right but can be a quarter off; a 1 kg cell reads
about double, a 5 kg cell less than half. That is why the status bar says **Not calibrated:
weight is wrong** until you calibrate.

**Settings → Spools & scale → Calibration**

1. Clear the scale and tap **Zero**.
2. Place a weight you know exactly. Around **1000 g** is ideal - a full spool
   checked on a kitchen scale is plenty. Type it in grams.
3. Tap **Calculate** and check the live weight: **Looks right**, or **Again**.

![Calibration](../assets/images/ui/en/19_calibration.png)

!!! tip "The reference weight sets the ceiling"
    The more precise your reference, the more accurate everything afterwards.
    Whatever error is in it is baked into every measurement.

Recalibrate after moving the device significantly, and **always after fixing
wiring**. A calibration taken while the load cell was miswired is still stored;
correcting the wires without recalibrating leaves the weight wrong in a new way.

!!! warning "Numbers going the wrong way"
    If putting weight on makes the number go **down**, A+ and A- are swapped on
    the NAU7802. See [Load cell reversed](../help/index.md#load-cell-reversed).

---

## Load cell

**Settings → Spools & scale → Load cell**

Tell the scale how much its load cell may carry: **Not set**, 1, 2, 3, 5, 10 or
20 kg. The rated load is on the cell's label. The build guide recommends 2 kg.
The same setting is in the [web interface](web.md), next to the calibration.

| Load on the cell | What happens |
|---|---|
| below the rated load | nothing, as usual |
| from the rated load (100 %) | amber banner **Overload - load cell over rated load**. Weighing and saving go on |
| above 120 % | red banner **Out of range - weight not saved**, the weight turns red. Nothing goes to Spoolman, FilaMan or BamBuddy |

On a 2 kg cell that means only the notice up to 2400 g. 120 % is the safe
overload in the YZC-133 datasheet. Beyond it the cell can bend for good, and
every reading is outside the range it was made to measure.

The block covers every way a weight gets from the pad into the inventory:
**Update Weight**, the automatic weighing, the AMS assignment, creating a new
spool and a weighed empty spool weight. A **Not saved** popup tells you why.
Take the spool off and weigh again.

!!! info "The whole load counts"
    The scale counts the load from the calibration's zero, not from the last
    TARE. If you tared with a spool on the platform, the display reads 0 g but
    the cell still carries the spool. For that the scale has to be calibrated
    once with a firmware that knows this setting. Until then the row says
    **Rated load 2 kg, calibrate again**, and the scale counts from the last
    TARE.

**Not set** is the default and checks nothing, so an updated scale behaves
exactly as before.

---

## Tare

**TARE** zeroes the scale with the platform empty. Do it whenever the empty
reading has drifted off zero, or let **Auto-tare (empty pad)** under
**Settings → Spools & scale** bring a slow drift back by itself.

Holding **TARE** takes an empty spool off the display:
[Taking off the empty spool](first-spools.md#taking-off-an-empty-spool).

---

## Empty spool weight

Wrong empty weight on a part-used spool: see
[Your first spools](first-spools.md#a-part-used-spool-and-the-empty-weight).

---

## Bag weight

**Settings → Spools & scale → Bag weight**

The weight of a vacuum bag plus its silica gel pack, in grams. When set, it is
subtracted so a bagged spool weighs the same as an unbagged one and your
inventory stays right either way.

!!! tip "The one tare BamBuddy users need"
    BamBuddy keeps neither filaments nor vendors as objects of their own, so it
    cannot hold a tare value at that level. The bag weight is set on the scale
    and works regardless of backend.

---

## Automatic weight update

Once a spool is detected and the weight has been at rest for about
**4 seconds**, the scale saves it by itself, **without** the bag weight. A
countdown bar shows the wait. Switch it off with **Send automatically** in the
**Update Weight** popup if you would rather press the button.

Two cases are never saved by themselves: less than half the empty spool's
weight on the pad (a spool tilted off it), and a spool more than 5 g heavier
than your inventory says. In the second case a tap asks whether a bag is on it
or it is another spool.

After a save, automatic or with **Update Weight**, the fill bar and its colour
show the new amount straight away.

!!! info "FilaMan without a tag"
    With FilaMan, a spool that has no tag is also saved automatically when this
    is on, not only via the button.

---

## Last Used Mode

**Settings → Spools & scale → Last Used Mode**

What counts as "used". The choices depend on the backend - printing usage or
weighing - so the date on the main screen means what you expect it to mean.

---

## Without a load cell

**Settings → Spools & scale → Scale fitted**

A device built from display and reader alone works as a tag terminal: put a
tag on, see the spool, give it a location and a printer. Switch **Scale
fitted** off and restart:

- the weights leave the main screen, and so does TARE
- the **Update Weight** button becomes the location button
- **Calibration** and **Bag weight** leave the menu
- the scale no longer reports a missing load cell as a fault

The switch is also in the [web interface](web.md), under **Settings**,
**Spools & scale**.
