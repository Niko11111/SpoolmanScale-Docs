# Flashen & Ersteinrichtung

Wie die Firmware auf ein frisches Gerät kommt, und der Weg durch die
Ersteinrichtung.

---

## Der erste Flash - der Web-Flasher

Das allererste Mal läuft über USB. Es funktioniert in jedem Chrome-Browser
(Chrome, Edge, Brave), zu installieren ist nichts.

1. WT32-SC01 Plus per USB-C an den Rechner
2. **[niko11111.github.io/SpoolmanScale](https://niko11111.github.io/SpoolmanScale)** öffnen
3. Auf den Knopf auf der Seite klicken und den seriellen Port des Geräts
   auswählen
4. **Install** wählen. Einer Waage, auf der SpoolmanScale schon läuft, wird
   stattdessen **Update** angeboten, das alle Einstellungen behält. Bietet er
   **Install** an und fragt, ob das Gerät gelöscht werden soll, lass das
   Häkchen weg, außer du willst ganz neu anfangen
5. Etwa 2 Minuten warten
6. Der Browser bietet an, dein WLAN einzurichten. Jetzt eingeben, oder
   überspringen und in der Einrichtung an der Waage erledigen

!!! warning "Es muss ein Datenkabel sein"
    Viele USB-C-Kabel führen nur Strom. Taucht kein serieller Port auf, ist das
    das Erste, was du tauschst.

!!! tip "WLAN später ändern"
    Die Flasher-Seite ändert auch das WLAN einer Waage, die schon läuft. Per
    USB anschließen, Seite öffnen, auf den Knopf klicken, Port wählen und
    **Change Wi-Fi** wählen. Geflasht wird dabei nichts.

Jedes spätere Update läuft am Gerät selbst oder aus dem Browser über das
Netzwerk. Siehe [Firmware aktualisieren](updating.md) - das Kabel brauchst du
danach nicht mehr.

---

## Die Einrichtung an der Waage

Nach dem ersten Flash führt dich die Waage durch die Einrichtung; die
nummerierten Schritte zeigen **n von N** oben rechts. Alles lässt sich später in
den Einstellungen ändern.

### Sprache

**Deutsch**, **English** oder **Français**. Die Waage startet sofort in dieser
Sprache neu. Später: **Einstellungen → System → Sprache / Language**.

![Die Sprachwahl](../assets/images/ui/de/su01_language.png)

### Willkommen

Die Schritte, die kommen, und deine Zeitzone, die der Sprache folgt, bis du
eine wählst. **Los geht's** startet, **Überspringen** geht direkt zum
Hauptbildschirm.

![Willkommen: die Schritte und die Zeitzone](../assets/images/ui/de/su02_welcome.png)

### WLAN { #wifi }

Hast du das WLAN schon im Web-Flasher eingegeben, zeigt die Waage dieses Netz:
weiter, oder **WLAN ändern**. Sonst gibt es zwei Wege, und beim zweiten tippst
du das Passwort gar nicht an der Waage.

=== "Am Touchscreen"

    1. Die Liste der Netze füllt sich von selbst, **Neu suchen** sucht erneut
    2. Dein Netz antippen
    3. Passwort eingeben. `1#` schaltet auf Ziffern und Sonderzeichen, auch
       `^ ~ |` und `` ` ``
    4. Mit ✓ oder ↵ bestätigen

    ![Die Liste der Netze](../assets/images/ui/de/su03_wifi_list.png)

=== "Mit dem Handy"

    1. Unter der Liste **Per Handy einrichten** antippen
    2. Die Waage öffnet ein eigenes WLAN und zeigt zwei QR-Codes. Mit dem
       linken trittst du bei; das Passwort ist jedes Mal neu und steht nur auf
       dem Display
    3. Die Einrichtungsseite öffnet sich meist von selbst. Sonst den rechten
       QR-Code scannen oder `http://10.42.0.1/` öffnen
    4. Dein Netz wählen oder den Namen eines versteckten eintippen, Passwort
       eingeben und **Verbinden** antippen
    5. Die Waage schließt ihr eigenes WLAN, verbindet sich und zeigt das
       Ergebnis auf dem Display

    ![Zwei QR-Codes: ins WLAN der Waage, dann die Seite öffnen](../assets/images/ui/de/su04_wifi_phone.png)

    !!! tip "Das Handy meldet, das Netz habe kein Internet"
        Stimmt, es ist das eigene Netz der Waage. Verbunden bleiben, sonst
        wechseln manche Handys auf mobile Daten und die Seite lädt nicht.

!!! note "Nur 2,4 GHz"
    Der ESP32-S3 hat kein 5-GHz-Funkteil. Ein 5-GHz-Netz taucht in der Liste
    gar nicht erst auf.

### Backend { #backend }

Wähle, wo deine Spulen liegen: Spoolman, FilaMan oder BamBuddy *im eigenen
Netz, kostenlos*, oder Spooly *online, ohne eigenen Server*. Was sie können:
[Backends](backends.md). Noch keine Filamentverwaltung: **Noch keinen Server?
Zur Anleitung** antippen.

![Die Wahl der Filamentverwaltung](../assets/images/ui/de/su05_backend.png)

=== "Spoolman"

    Die Adresse mit Port, z. B. `192.168.1.20:7912`, dann **Verbinden**.
    Zugangsdaten gibt es keine.

    ![Spoolman verbunden: Version und Zahl der Spulen](../assets/images/ui/de/su06_server.png)

=== "FilaMan"

    Adresse mit Port, z. B. `192.168.1.20:8083`. FilaMan braucht **zwei**
    Zugänge, angelegt an zwei verschiedenen Stellen. Sie kommen in den Browser:
    Der Schritt **Zugangsdaten** zeigt die Adresse, die du am Rechner öffnest,
    und dort gehören sie auf der Seite **Backend** in die Karte
    **Zugangsdaten**. Später kommst du über
    **Einstellungen → Verbindung → Filamentverwaltung → Im Browser einrichten**
    wieder dorthin.

    ![Der Schritt Zugangsdaten: die Adresse für den Browser](../assets/images/ui/de/su07_credentials.png)

    **1. API-Key.** In FilaMan auf das **Zahnrad** neben dem Benutzernamen
    unten in der Seitenleiste klicken, **API Keys** öffnen und einen Key
    erstellen, zum Beispiel mit dem Namen `SpoolmanScale`. Unter **API-Key**
    eintragen und **Speichern** drücken.

    ![FilaMan-Einstellungen, erreichbar über das Zahnrad neben dem Benutzernamen](../assets/images/filaman/filaman_1_settings.png)

    ![API-Key in FilaMan erstellen](../assets/images/filaman/filaman_2_api_keys.png)

    **2. Gerätecode.** In FilaMan **Admin-Bereich → Geräte** öffnen und
    **Gerät erstellen** klicken. FilaMan zeigt einen 6-stelligen Code aus
    Ziffern und Großbuchstaben. Der Dialog heißt **Geräte-Token erstellt**
    (englisch *Device Token Created*), zeigt aber den Code, nicht das Token.
    Unter **Gerätecode** eintragen und **Registrieren** drücken. Die Waage
    tauscht den Code gegen ein Device-Token, danach ist er verbraucht.

    ![Die Karte Geräte im Admin-Bereich von FilaMan](../assets/images/filaman/filaman_3_admin_panel.png)

    ![Gerät in FilaMan erstellen](../assets/images/filaman/filaman_4_create_device.png)

    ![Der 6-stellige Code, den FilaMan nur einmal zeigt](../assets/images/filaman/filaman_5_device_code.png)

    !!! warning "Beides wird nur einmal angezeigt"
        Key und Code gleich kopieren, sobald FilaMan sie zeigt. Geht einer
        verloren, einfach neu anlegen.

    !!! info "Für beides ein Admin-Konto"
        Ein Gerät anlegen kann nur ein Admin. Ein API-Key hat die Rechte des
        Kontos, das ihn erstellt hat. Den Key also ebenfalls mit dem
        Admin-Konto erstellen, sonst lehnt FilaMan die AMS-Zuordnung ab.

=== "BamBuddy"

    Die Adresse mit Port, z. B. `192.168.1.20:8000`, dann **Verbinden**. Ist in
    BamBuddy die Anmeldung an, meldet die Waage **API-Key fehlt noch**, und der
    Schritt **Zugangsdaten** folgt. Welcher Key: [Backends](backends.md).

=== "Spooly"

    Keine Adresse, nur ein Schlüssel, im Browser eingetragen im Schritt
    **Zugangsdaten**. Wie du ihn in Spooly anlegst: [Backends](backends.md).

### Kalibrieren

Bis du kalibrierst, ist das Gewicht nur ein Näherungswert, und die
Statuszeile sagt **Nicht kalibriert: Gewicht stimmt nicht**. Kein Gewicht zur
Hand? **Später**, und jederzeit unter
**Einstellungen → Spulen & Waage → Kalibrierung**.

Der Bildschirm führt dich hindurch. Einzelheiten in
[Wiegen & Kalibrieren](weighing.md).

![Kalibrieren in drei Schritten: leeren, auflegen, prüfen](../assets/images/ui/de/su08_calibrate.png)

!!! note "Ohne Wägezelle"
    **Später** antippen und die Einrichtung beenden, dann siehe
    [Ohne Wägezelle](weighing.md#ohne-wagezelle).

### Wägezelle

Direkt nach der Kalibrierung, auch wenn du sie auf später verschoben hast,
fragt die Einrichtung nach der **Wägezelle**: Tipp die Zeile an und wähle die
Nennlast, die auf dem Aufkleber deiner Zelle steht. **Weiter** ohne Auswahl
lässt die Prüfung aus. Was die Einstellung bewirkt, steht unter
[Wägezelle](weighing.md#wagezelle).

### Fertig eingerichtet

Der letzte Bildschirm sagt, was noch fehlt, Zugangsdaten oder Kalibrierung,
und wo du es findest. **Los** öffnet den [Hauptbildschirm](main-screen.md); hat
das Backend eigene Farben, startet die Waage vorher einmal in ihnen neu. Leg
eine Spule auf, den Tag zum Leser.

![Fertig eingerichtet: was steht, was noch fehlt](../assets/images/ui/de/su09_done.png)
