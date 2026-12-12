# Backends

<div class="backend-logos" markdown>
![Spoolman](../assets/images/backends/Logo_Spoolman.png)
![FilaMan](../assets/images/backends/filaman_logo.png)
![BamBuddy](../assets/images/backends/BamBuddy_logo.png)
![Spooly](../assets/images/backends/spooly_logo.png)
</div>

SpoolmanScale arbeitet mit vier Filamentverwaltungen: Spoolman, FilaMan und
BamBuddy *im eigenen Netz, kostenlos*, und Spooly *online, ohne eigenen
Server*. Eine ist jeweils aktiv, gewählt unter **Einstellungen → Verbindung →
Filamentverwaltung** oder auf der Backend-Seite der [Weboberfläche](web.md). Beim Wechsel bleibt erhalten, was du
für die anderen eingetragen hast, und die aufliegende Spule wird beim neuen
Backend neu abgefragt.

---

## Welches

![Backend-Auswahl am Gerät](../assets/images/ui/de/17_backend.png)

| | Spoolman | FilaMan | BamBuddy | Spooly |
|---|---|---|---|---|
| Üblicher Port | `7912` | `8083` | `8000` | fest hinterlegt |
| Zugangsdaten | keine | Device-Token **und** API-Key | ein API-Key, optional | ein Schlüssel |
| Wiegen, verknüpfen, [Tags schreiben](tags.md), kopieren, archivieren, Lagerort, Trocknung | ja | ja | ja | ja |
| Zweiter Tag pro Spule | ab 0.27 | ab 1.3.1 | - | ja |
| Tara je Filament oder Hersteller | ja | ja | - | ja |
| Spule aus einem Tag anlegen | ja | ja | ja | ja |
| [AMS-Ansicht](ams.md) | - | ja | ja | - |
| Browser folgt der Waage | ab 0.27 | ab 1.3.7 | - | - |

!!! note "Ohne Port geht es auf 80"
    Das Adressfeld nimmt `Host` oder `Host:Port`. Ohne Port geht die Anfrage an
    80, und das scheitert so, als wäre der Server aus.

---

## Die vier

=== "Spoolman"

    ![Spoolman](../assets/images/backends/Logo_Spoolman.png){ .backend-logo }

    Der volle Umfang, und das Backend, mit dem das Projekt angefangen hat. Eine
    einfache Adresse, keine Zugangsdaten.

    **Spoolman 0.27 und neuer** verwaltet Tags selbst, an der Spule, und eine
    Spule kann mehrere tragen. Die Waage nutzt das standardmäßig, und eine
    Waage, die ihre Tags vorher in `extra.tag` abgelegt hat, zieht sie einmal
    von selbst um. Ein Scan an der Waage kann die Spule in Spoolmans Webseite
    öffnen.

    **Ältere Spoolman-Versionen** speichern den Tag in einem Zusatzfeld. Fehlende
    Felder legt die Waage beim ersten Schreiben selbst an, vorher ist nichts
    einzurichten. Welches Feld: **Einstellungen → Verbindung → Weitere Optionen →
    Spoolman Extra-Felder → Tag-Feld** (`tag` als Voreinstellung, `nfc_id` oder
    `card_uids`, wenn ein anderes Werkzeug den Namen schon nutzt). Die UID steht
    als reines Hex darin, `04B9E542447080`, wie bei jedem anderen Werkzeug rund
    um Spoolman.

    !!! tip "Nutzt du auch OpenSpoolman?"
        OpenSpoolman kennt die nativen Tags noch nicht. Stell
        **Auch in Extra-Feld** auf `extra.tag`, und die Waage schreibt die
        Bambu-UUID zusätzlich dorthin, wo OpenSpoolman sie sucht.

=== "FilaMan"

    ![FilaMan](../assets/images/backends/filaman_logo.png){ .backend-logo }

    Der volle Umfang, dazu, was FilaMan selbst mitbringt. Es braucht zwei
    Zugänge, einen API-Key und ein Device-Token; wie du sie anlegst, mit
    Bildern: [Ersteinrichtung](setup.md#backend).

    **Tags von FilaMan.** FilaMan kann der Waage einen Tag zum Schreiben
    schicken, den du am Gerät bestätigst, und die Waage bitten, einen Tag zu
    lesen.

    **AMS.** Hebst du eine frisch gewogene Spule ab, fragt die Waage "Spule jetzt
    ins AMS legen?". Sagst du ja, ordnet FilaMan sie dem nächsten Fach zu, das
    der Drucker lädt. Mehr unter [AMS-Ansicht](ams.md).

    **Der Browser folgt der Waage** (FilaMan 1.3.7 und neuer). Leg eine Spule
    auf, und der FilaMan-Tab am Rechner springt zu ihr. Wähle die Waage dafür
    einmal in den Browser-Einstellungen von FilaMan als Leser.

=== "BamBuddy"

    ![BamBuddy](../assets/images/backends/BamBuddy_logo.png){ .backend-logo }

    Ein API-Key mit **Read Status** und **Manage Inventory**, angelegt in
    BamBuddy unter **Settings → API Keys**. Ohne Anmeldung in BamBuddy braucht es
    keinen Key.

    **BamBuddy führt seinen Bestand an einem von zwei Orten:** in der eigenen
    Datenbank oder in Spoolman hinter BamBuddy. Die Waage findet heraus, welcher
    es ist, und zeigt es in der Statuszeile: `Inventar: BamBuddy` oder
    `Inventar: Spoolman`.

    **AMS.** Ist **Nach dem Wiegen ins AMS** an, wiegst du die Spule, hebst sie
    ab und tippst auf das Fach. Mehr unter [AMS-Ansicht](ams.md).

=== "Spooly"

    ![Spooly](../assets/images/backends/spooly_logo.png){ .backend-logo }

    Online auf [spooly.eu](https://spoolmanscale.com/go/spooly-de/docs), ohne
    Server zu Hause. Die Adresse ist schon eingetragen, nur ein Schlüssel kommt
    dazu. Nötig ist **Spooly Pro**, weil Spooly seine Schnittstelle nur für
    Pro-Konten öffnet; die 14 Tage Testphase zählen mit.

    1. In Spooly unter **Einstellungen › Drucker & Geräte › Geräte & Schlüssel**
       einen Schlüssel der Art **Waage** anlegen.
    2. An der Waage unter *Online, ohne eigenen Server* **Spooly** wählen und den
       Schlüssel im Browser eintragen; die Waage zeigt die Adresse.

    Spooly holt außerdem deine Drucke aus Bambu Cloud, Prusa Connect und
    Anycubic Cloud, Klipper-Drucker in der Beta über die
    [Spooly Bridge](https://github.com/Blanus-1/spooly-bridge).

    Einen anderen Online-Dienst mit der Schnittstelle von Spoolman trägst du
    unter **Internet → Anderer Dienst** ein, mit Adresse und Schlüssel im
    Browser.

---

## Optionen

Jedes Backend hat ein paar eigene Optionen, unter
**Einstellungen → Verbindung → Weitere Optionen**. Angezeigt werden nur die des
aktiven Backends, und das **?** daneben erklärt jede am Gerät.

- **Spoolman:** Tag-Feld und Zusatzfelder, **Auch in Extra-Feld**, mehrere Tags
  pro Spule, **Zweiten Tag abfragen**, **Chip-UID mitschreiben** (Happy Hare).
- **FilaMan:** **Zweiten Tag abfragen**, verknüpfen und wiegen ohne Nachfrage,
  Tags schreiben, die FilaMan schickt, **Auto AMS-Zuordnung**.
- **BamBuddy:** wohin das Trocknungsdatum geht (standardmäßig ins Notizfeld),
  **Nach dem Wiegen ins AMS**.

Einen **zweiten Server** für jedes Backend, etwa einen Testserver, gibt es als
Karte auf der Backend-Seite der [Weboberfläche](web.md): Wechseln tauscht
Adressen und Zugangsdaten, das aktive Backend bleibt.
