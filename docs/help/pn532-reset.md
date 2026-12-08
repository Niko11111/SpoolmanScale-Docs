# Retrofitting the PN532 reset

The rewiring is only for scales built **before September 2026**; if you build
from the current [build guide](../build/index.md), the wire is already in the
right place. The [check](#checking) is for every scale with a PN532.

**Do you have to?** For everyday use, no: a scale that is never rewired behaves
as before. But [waking from deep sleep by an NFC tag](../build/power.md#modes)
needs the reset wire and IRQ on pin 8 ([Wiring](../build/wiring.md)), and the
switch for it stays locked until the check has confirmed the reset.

---

## What was wrong

Every build guide up to August 2026 sent the reset wire (pin 7) to the wrong
header on the PN532. That header carries an **output** of the module, not its
reset input, so the reset never worked on those scales.

## Rewiring

Solder the wire from pin 7 to **RSTPDN**, the last pin of the labelled 10-pin
row (AUX1, AUX2, DBGRXD, DBGTXD, INT0, INT1, SIGCLK, SIGOUT, SIGIN, RSTPDN). With
the board lying as in the photo, it is the top one.

![PN532 from the back: the orange wire on RSTPDN](../assets/images/pn532_back_wired.jpg){ width="400" }

The wire colour depends on the maker and the plug. What counts is pin 7 on
the display and the RSTPDN label on the PN532.

## Checking

1. **Settings → System → Check NFC reset**
2. **Reset line is there:** the row reads *Line verified, in use*. From the next
   start the scale does a real hardware reset.
3. **No effect:** the wire is still on the old pad, or the joint is not making
   contact. The scale carries on as before.

The test is safe on every scale: it only pulls the line to ground briefly and
never drives it.

??? more "What the reset buys you"
    When the PN532 locks up, a hardware reset is the strongest lever there is.
    Without it, the scale can only talk to the reader again over I2C. That
    handles most cases, but not all.
