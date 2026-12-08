# Backends

<div class="backend-logos" markdown>
![Spoolman](../assets/images/backends/Logo_Spoolman.png)
![FilaMan](../assets/images/backends/filaman_logo.png)
![BamBuddy](../assets/images/backends/BamBuddy_logo.png)
![Spooly](../assets/images/backends/spooly_logo.png)
</div>

SpoolmanScale works with four filament managers: Spoolman, FilaMan and BamBuddy
*on your own network, free*, and Spooly *online, with no server of your own*.
One is active at a time, chosen under **Settings → Connection → Filament
manager** or on the backend page of the [web interface](web.md). Switching keeps what you entered for the others, and
the spool on the pad is looked up again at the new backend.

---

## Which one

![Picking a backend on the device](../assets/images/ui/en/17_backend.png)

| | Spoolman | FilaMan | BamBuddy | Spooly |
|---|---|---|---|---|
| Usual port | `7912` | `8083` | `8000` | built in |
| Credentials | none | device token **and** API key | one API key, optional | one key |
| Weigh, link, [write tags](tags.md), copy, archive, location, drying | yes | yes | yes | yes |
| Second tag per spool | 0.27 and newer | 1.3.1 and newer | - | yes |
| Tare per filament or vendor | yes | yes | - | yes |
| Create a spool from a tag | yes | yes | yes | yes |
| [AMS view](ams.md) | - | yes | yes | - |
| Browser follows the scale | 0.27 and newer | 1.3.7 and newer | - | - |

!!! note "Leave the port off and you get port 80"
    The address field takes `host` or `host:port`. Without a port the request
    goes to 80, which fails in a way that looks like the server is down.

---

## The four

=== "Spoolman"

    ![Spoolman](../assets/images/backends/Logo_Spoolman.png){ .backend-logo }

    The full range, and the backend the project started on. A plain address,
    no credentials.

    **Spoolman 0.27 and newer** keeps tags itself, attached to the spool, and a
    spool can carry several. The scale uses this by default, and a scale that
    stored its tags in `extra.tag` before moves them over once, by itself. A
    scan at the scale can open the spool in Spoolman's web page.

    **Older Spoolman versions** keep the tag in an extra field. The scale
    creates any field it is missing on the first write, so there is nothing to
    set up beforehand. Which field: **Settings → Connection → More options →
    Spoolman Extra Fields → Tag field** (`tag` by default, `nfc_id` or
    `card_uids` if another tool already uses that name). The UID is written as
    plain hex, `04B9E542447080`, like every other tool around Spoolman.

    !!! tip "Using OpenSpoolman too?"
        OpenSpoolman does not know the native tags yet. Set
        **Also in extra field** to `extra.tag` and the scale also writes the
        Bambu UUID there, where OpenSpoolman looks for it.

=== "FilaMan"

    ![FilaMan](../assets/images/backends/filaman_logo.png){ .backend-logo }

    The full range, plus what FilaMan brings itself. It needs two credentials,
    an API key and a device token; how to create them, with pictures:
    [First setup](setup.md#backend).

    **Tags from FilaMan.** FilaMan can send the scale a tag to write, which you
    confirm on the device, and it can ask the scale to read a tag.

    **AMS.** Lift a freshly weighed spool and the scale asks "Putting the spool
    into the AMS?". Say yes and FilaMan assigns it to the next tray the printer
    loads. More in [AMS view](ams.md).

    **The browser follows the scale** (FilaMan 1.3.7 and newer). Put a spool on
    the pad and the FilaMan tab on your computer jumps to it. Pick the scale as
    your reader once in FilaMan's browser settings.

=== "BamBuddy"

    ![BamBuddy](../assets/images/backends/BamBuddy_logo.png){ .backend-logo }

    One API key with **Read Status** and **Manage Inventory**, created in
    BamBuddy under **Settings → API Keys**. Without authentication in BamBuddy
    no key is needed.

    **BamBuddy keeps its inventory in one of two places:** in its own database
    or in Spoolman behind BamBuddy. The scale works out which and says so in the
    status bar: `Inventory: BamBuddy` or `Inventory: Spoolman`.

    **AMS.** With **Into the AMS after weighing** on, you weigh the spool, lift
    it and tap the bay. More in [AMS view](ams.md).

=== "Spooly"

    ![Spooly](../assets/images/backends/spooly_logo.png){ .backend-logo }

    Online at [spooly.eu](https://spooly.eu/en/community/spoolmanscale), with
    no server at home. The address is filled in, only a key goes in. It needs
    **Spooly Pro**, because Spooly opens its interface to Pro accounts only; the
    14-day trial counts.

    1. In Spooly, **Settings › Printers & devices › Devices & keys**: create a
       key of the type **Scale**.
    2. On the scale, pick **Spooly** under *Online, no server of your own* and
       enter the key in the browser; the scale shows the address.

    Spooly also imports your prints from Bambu Cloud, Prusa Connect and
    Anycubic Cloud, and Klipper printers in beta through the
    [Spooly Bridge](https://github.com/Blanus-1/spooly-bridge).

    Another online service with Spoolman's interface goes in under
    **Internet → Other service**, with address and key in the browser.

---

## Options

Each backend has a few options of its own, under
**Settings → Connection → More options**. Only those of the active backend are
shown, and the **?** next to each one explains it on the device.

- **Spoolman:** tag field and extra fields, **Also in extra field**, several tags
  per spool, **Ask for a second tag**, **Also write the chip UID** (Happy Hare).
- **FilaMan:** **Ask for a second tag**, linking and weighing without asking,
  writing tags FilaMan sends, **Auto AMS assign**.
- **BamBuddy:** where the drying date goes (by default into the note field),
  **Into the AMS after weighing**.

A **second server** for every backend, a test server for instance, is a card on
the backend page of the [web interface](web.md): switching swaps addresses and
credentials, the active backend stays.
