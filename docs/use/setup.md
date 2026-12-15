# Flashing & First Setup

Getting firmware onto a fresh device, and walking through the setup wizard.

---

## First flash - the web flasher

The very first flash has to happen over USB. It works in any Chrome-based
browser (Chrome, Edge, Brave), with nothing to install.

1. Connect the WT32-SC01 Plus to your computer with a USB-C cable
2. Open **[niko11111.github.io/SpoolmanScale](https://niko11111.github.io/SpoolmanScale)**
3. Click the button on the page and pick the serial port of your device
4. Choose **Install**. A scale that already runs SpoolmanScale is offered
   **Update** instead, which keeps all settings. If it offers **Install** and
   asks whether to erase the device, leave that box unticked unless you want a
   clean start
5. Wait about 2 minutes
6. The browser offers to set up your WiFi. Enter it now, or skip it and do it
   on the scale in the setup

!!! warning "It has to be a data cable"
    Many USB-C cables carry power only. If no serial port shows up, that is the
    first thing to swap.

!!! tip "Changing the WiFi later"
    The flasher page also changes the WiFi of a scale that is already
    installed. Connect it by USB, open the page, click the button, pick the
    port and choose **Change Wi-Fi**. Nothing gets flashed.

Every later update runs on the device itself or from your browser over the
network. See [Updating the firmware](updating.md) - you will not need the cable
again.

---

## The setup on the scale

After the first flash the scale walks you through the setup; the numbered
steps show **n of N** at the top right. Everything can be changed later in the
settings.

### Language

**English**, **Deutsch** or **Français**. The scale restarts at once in that
language. Later: **Settings → System → Sprache / Language**.

![Choosing the language](../assets/images/ui/en/su01_language.png)

### Welcome

The steps ahead, and your time zone, which follows the language until you pick
one. **Let's go** starts, **Skip** goes straight to the main screen.

![Welcome: the steps and the time zone](../assets/images/ui/en/su02_welcome.png)

### WiFi { #wifi }

If you already entered your WiFi in the web flasher, the scale shows that
network: carry on, or **Change WiFi**. Otherwise there are two ways, and with
the second the password is never typed on the scale.

=== "On the touchscreen"

    1. The list of networks fills by itself; **Rescan** scans again
    2. Tap your network
    3. Type the password. `1#` switches to digits and special characters,
       including `^ ~ |` and `` ` ``
    4. Confirm with ✓ or ↵

    ![The list of networks](../assets/images/ui/en/su03_wifi_list.png)

=== "With your phone"

    1. Tap **Set up by phone** below the list
    2. The scale opens a WiFi network of its own and shows two QR codes. Scan
       the left one to join; the password is new every time and only on the
       display
    3. The setup page usually opens by itself. If not, scan the right QR code
       or open `http://10.42.0.1/`
    4. Pick your network, or type the name of a hidden one, enter the password
       and tap **Connect**
    5. The scale closes its own network, connects and shows the result on its
       display

    ![Two QR codes: join the scale's WiFi, then open the page](../assets/images/ui/en/su04_wifi_phone.png)

    !!! tip "The phone says the network has no internet"
        That is right, it is the scale's own network. Stay connected, otherwise
        some phones switch to mobile data and the page does not load.

!!! note "2.4 GHz only"
    The ESP32-S3 has no 5 GHz radio. A 5 GHz network does not appear in the
    list at all.

### Backend { #backend }

Pick where your spools live: Spoolman, FilaMan or BamBuddy *on your own
network, free*, or Spooly *online, with no server of your own*. What they can
do: [Backends](backends.md). No filament manager yet: tap **No server yet? See
the guide**.

![Choosing the filament manager](../assets/images/ui/en/su05_backend.png)

=== "Spoolman"

    The address with port, e.g. `192.168.1.20:7912`, then **Connect**. No
    credentials.

    ![Spoolman connected: version and number of spools](../assets/images/ui/en/su06_server.png)

=== "FilaMan"

    Address with port, e.g. `192.168.1.20:8083`. FilaMan needs **two**
    credentials, created in two different places. They go in the browser: the
    **Credentials** step shows the address to open on your computer, and there
    they go into the **Credentials** card of the **Backend** page. Later you get
    back there under **Settings → Connection → Filament manager → Set up in
    browser**.

    ![The Credentials step: the address to open in a browser](../assets/images/ui/en/su07_credentials.png)

    **1. API key.** In FilaMan, click the **gear icon** next to your user name
    at the bottom of the sidebar, open **API Keys** and create a key, named
    `SpoolmanScale` for example. Enter it under **API key** and press **Save**.

    ![FilaMan settings, reached from the gear icon next to the user name](../assets/images/filaman/filaman_1_settings.png)

    ![Creating an API key in FilaMan](../assets/images/filaman/filaman_2_api_keys.png)

    **2. Device code.** In FilaMan, open **Admin Panel → Devices** and click
    **Create Device**. FilaMan shows a 6 character code of digits and capital
    letters. The dialog is titled **Device Token Created**, but what it shows
    is the code, not the token. Enter it under **Device code** and press
    **Register**. The scale trades the code for a device token, and the code
    is used up.

    ![The Devices card in FilaMan's Admin Panel](../assets/images/filaman/filaman_3_admin_panel.png)

    ![Creating a device in FilaMan](../assets/images/filaman/filaman_4_create_device.png)

    ![The 6 character code FilaMan shows once](../assets/images/filaman/filaman_5_device_code.png)

    !!! warning "Both are shown only once"
        Copy the key and the code the moment FilaMan shows them. If one gets
        lost, create a new one.

    !!! info "Use an admin account for both"
        Only an admin can create a device. An API key has the rights of the
        account that created it, so create the key with the admin account as
        well, or FilaMan refuses the AMS assignment.

=== "BamBuddy"

    The address with port, e.g. `192.168.1.20:8000`, then **Connect**. With
    authentication on in BamBuddy, the scale says **API key still missing** and
    the **Credentials** step follows. Which key: [Backends](backends.md).

=== "Spooly"

    No address, only a key, entered in the browser in the **Credentials** step.
    How to create it in Spooly: [Backends](backends.md).

### Calibrate

Until you calibrate, the weight is only an estimate and the status bar says
**Not calibrated: weight is wrong**. No weight at hand? **Later**, and do it
any time under **Settings → Spools & scale → Calibration**.

The screen guides you through it. Details in
[Weighing & calibration](weighing.md).

![Calibration in three steps: empty, place, check](../assets/images/ui/en/su08_calibrate.png)

!!! note "No load cell fitted"
    Tap **Later** and finish the setup, then see
    [Without a load cell](weighing.md#without-a-load-cell).

### Load cell

Right after the calibration, even if you left it for later, the setup asks for
the **Load cell**: tap the row and pick the rated load printed on your cell's
label. **Next** without a pick leaves the check off. What the setting does is
in [Load cell](weighing.md#load-cell).

### All set

The last screen says what is still missing, credentials or calibration, and
where to find it. **Start** opens the [main screen](main-screen.md); if the
backend has colours of its own, the scale restarts in them first. Put a spool
on, tag towards the reader.

![All set: what is done, what is still missing](../assets/images/ui/en/su09_done.png)
