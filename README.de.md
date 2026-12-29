# Home Connect Card

Eine Home-Assistant-Dashboard-Karte für **Home-Connect-Geräte** (Bosch, Siemens, Neff, Gaggenau …) im Stil der [Bubble Card](https://github.com/Clooos/Bubble-Card): eine kompakte Kachel für die Übersicht und eine ausführliche Ansicht, gemacht für Bubble-Card-Pop-ups. Sie funktioniert auch mit Saugrobotern, Mährobotern, Klimaanlagen, Luftbefeuchtern, Autos und 3D-Druckern anderer Integrationen.

🇬🇧 [English README](README.md)

<p>
  <img src="https://raw.githubusercontent.com/IngoPodolak/home-connect-card/main/docs/images/compact-de.png" width="32%" alt="Kompakt-Kacheln">
  <img src="https://raw.githubusercontent.com/IngoPodolak/home-connect-card/main/docs/images/oven-de.png" width="32%" alt="Backofen">
  <img src="https://raw.githubusercontent.com/IngoPodolak/home-connect-card/main/docs/images/coffee-de.png" width="32%" alt="Kaffeevollautomat">
</p>

> **Hobbyprojekt.** An echten Geräten getestet: Backofen, Geschirrspüler und Kaffeevollautomat (Home Connect), Dreame- und Valetudo-Saugroboter, Robonect-Mähroboter, Tuya-Klimaanlagen und ein Dreo-Luftbefeuchter. Alle übrigen Gerätetypen laufen über dieselbe Logik und sind mit den eingebauten Demo-Daten getestet. Issues und Pull Requests sind willkommen, Support ist aber nicht garantiert.
>
> Dieses Projekt steht **in keiner Verbindung zur BSH Hausgeräte GmbH** oder zu Home Connect und wird von ihnen weder unterstützt noch empfohlen. „Home Connect“, „Bosch“, „Siemens“, „Neff“ und „Gaggenau“ sind Marken ihrer jeweiligen Inhaber.

## Was die Karte kann

- **Findet deine Geräte selbst.** Gerät im Editor auswählen, kein YAML nötig.
- **Kombiniert mehrere Integrationen**, lokale Daten haben Vorrang:
  1. Home Connect Local (`homeconnect_ws`)
  2. [Home Connect Oven Private](https://github.com/joeblack2k/homeconnect-oven-private) (`homeconnect_oven_private`): Kamera, Hinweise wie „Jetzt wenden“, Kameratemperatur, Zeitraffer (aufnehmen, erstellen, ansehen). Hat dein Ofen vermutlich eine Kamera, aber diese Integration fehlt, zeigt die Karte einen Installationshinweis (Option `camera_hint`).
  3. Home Connect Alt (`home_connect_alt`)
  4. Home Connect (offizielle Integration, `home_connect`)

  Die Geräte werden über die Seriennummer zugeordnet. Ein Badge zeigt, woher die Daten kommen (LOKAL, CLOUD, LOKAL + CLOUD, OFFLINE).
- **Animierte Statusanzeige**: Fortschrittsring mit einer Animation je nach Programm, Phase oder Getränk (Heißluft, Ober-/Unterhitze, Grill, Mikrowelle, Dampf, Waschen, Spülen, Schleudern, Trocknen, Kaffee, Cappuccino …).
- **Programme, Gerichte und Getränke** in Reitern (Gerichte, Heizarten, Mikrowelle, Dampf, Pflege, Getränke, Kaffeewelt …) mit **Suche**, gruppiert wie am Gerät.
- **Vier Programm-Ansichten**: Symbole, gezeichnete Vorschaubilder, Foto-Slider und Display-Slider.
- **Fotos**: eingebautes Foto-Paket für Getränke und Backofen-Programme sowie ein optionales Paket mit Fotos für **alle Backofen-Gerichte** (ca. 200 Fotos). Das Gerichte-Paket wird einmalig geladen (nur Administratoren, nach Bestätigung) und in Home Assistant gespeichert, damit es auf allen Geräten und für alle Nutzer da ist. Ähnliche Gerichte mit gleichem Foto bekommen ein kleines Abzeichen (Garstufe, tiefgekühlt, Dampf, 2 Ebenen …).
- **Kamera** (Backofen, Kühlschrank) mit Bildalter und Aktualisieren-Knopf.
- **i-DOS** bei Waschmaschinen: Füllstände plus Auto-Dosierung.
- **Einstellungen kompakt statt als Liste**: Temperatur, Dauer, Startzeit, Bohnenmenge, Kaffee/Milch, Füllmenge, Waschtemperatur, Schleudern, Optionen als Schalter, Verbrauchsmaterial (Salz, Klarspüler, Wassertank, Auffangschale, i-DOS …). Alles Übrige steht unter „Weitere Einstellungen“, ohne doppelte Einträge aus mehreren Quellen.
- **Günstigster Start** für Spülmaschine, Waschmaschine und Trockner, berechnet aus der Strompreis-Prognose (Tibber, EPEX Spot, Nordpool …) und der Programmdauer.
- **Planen**: Ist ein Gerät aus, lässt sich ein Programm als Termin im Kalender planen; eine Automation sendet es zur geplanten Zeit ans Gerät.
- **Kompakt-Ansicht** als Bubble-Button mit **Schnellwahl-Knöpfen** je Gerät (Start/Pause, Ein/Aus, Licht, Zieltemperatur bzw. Zielfeuchte, Modus, Lüfter, Station …).
- **Sicherheitsabfrage beim Ausschalten**: Läuft ein Programm, fragt die Karte nach, bevor das Gerät ausgeschaltet oder das Programm abgebrochen wird – in der großen Ansicht, der Kompakt-Ansicht und der Übersichtskarte.
- **Demo-Modus** für alle Gerätetypen, zum Ausprobieren ohne echtes Gerät.
- Deutsch und Englisch, richtet sich nach der HA-Sprache.

## Installation

### Marketplace (Home Assistant ab 2026.11)
1. **Einstellungen → Marketplace → ⋮ → Über Link hinzufügen**
2. `https://github.com/IngoPodolak/home-connect-card` eintragen, Typ **Dashboard**
3. **Home Connect Card** installieren und den Browser neu laden

### HACS (Home Assistant bis 2026.10)
1. HACS → ⋮ → **Benutzerdefinierte Repositories**
2. `IngoPodolak/home-connect-card` hinzufügen, Typ **Dashboard**
3. **Home Connect Card** herunterladen und den Browser neu laden

### Manuell
`dist/home-connect-card.js` und den Ordner `dist/images` nach `/config/www/` kopieren und `/local/home-connect-card.js` als Dashboard-Ressource (Typ *JavaScript-Modul*) hinzufügen.

## Konfiguration

Die Karte lässt sich komplett im Editor einrichten. YAML-Beispiele:

```yaml
# Vollständige Ansicht (z. B. in einem Pop-up)
type: custom:home-connect-card
device: "012345678901234567"   # wird im Editor ausgewählt

# Kompakte Kachel, öffnet ein Bubble-Card-Pop-up
type: custom:home-connect-card
device: "012345678901234567"
layout: compact
navigation_path: "#backofen"

# Andere Integration: Hauptentität wählen
type: custom:home-connect-card
entity: humidifier.buero

# Demo ohne echtes Gerät
type: custom:home-connect-card
demo: washer
```

Demo-Typen: `oven`, `microwave`, `dishwasher`, `washer`, `dryer`, `washerdryer`, `coffee`, `fridge`, `freezer`, `winecooler`, `hob`, `hood`, `warmingdrawer`, `cookprocessor`, `cleaningrobot`, `lawnmower`, `aircon`, `humidifier`.

| Option | Beschreibung |
|---|---|
| `device` | Home-Connect-Gerät (Seriennummer oder Geräte-ID) |
| `entity` | Hauptentität eines anderen Geräts (`vacuum.*`, `lawn_mower.*`, `climate.*`, `humidifier.*`) |
| `ha_device` | Beliebiges HA-Gerät (Geräte-ID); die Karte ordnet die Entitäten selbst zu |
| `extra_entities` | Zusätzliche Entitäten |
| `entities` | Einzelne Rollen überschreiben, z. B. `camera: camera.mein_ofen` |
| `demo` | Demo-Gerätetyp statt echtem Gerät |
| `layout` | `full` (Standard) oder `compact` |
| `name` | Eigener Name |
| `navigation_path` | Ziel beim Antippen der Kompakt-Ansicht, z. B. `#backofen` für ein Bubble-Card-Pop-up |
| `color` | Akzentfarbe (`"#ff8a3d"`), Standard: eigene Farbe je Gerätetyp |
| `device_type` | Gerätetyp erzwingen, falls falsch erkannt |
| `hide` | Module ausblenden: `camera`, `banner`, `hero`, `programs`, `controls`, `idos`, `options`, `consumables`, `actions`, `more`, `graph` |
| `program_view` | Startansicht der Programme: `icons` (Standard), `images`, `photos` oder `display`. Lässt sich in der Karte je Reiter umschalten und wird im Browser gemerkt |
| `image_source` | `drawn` (Standard), `photo` (eingebautes Foto-Paket) oder `custom` (eigene Bilder aus `program_image_path`) |
| `dish_photos` | `true` schaltet das optionale Foto-Paket für alle Backofen-Gerichte ein (ca. 200 Fotos, ca. 8 MB). Die Karte fragt vor dem Herunterladen nach; ist es in einer Karte an, nutzen es alle Backofen-Karten |
| `program_image_path` | Ordner mit eigenen Bildern, eine Datei pro Motiv (z. B. `/local/hc-bilder/cappuccino.png`). Fehlende Bilder fallen auf die Zeichnung zurück. Dateinamen und fertige KI-Prompts: [docs/bilder-prompts.md](docs/bilder-prompts.md) |
| `program_images` | Einzelne eigene Bilder, z. B. `cappuccino: /local/cappu.jpg` |
| `price_entity` | Strompreis-Sensor mit Prognose für „Günstigster Start“; wird sonst automatisch gesucht, `none` schaltet ab |
| `cheapest_default` | Günstigste Startzeit vorauswählen (Standard `true`) |
| `schedule_calendar` | Kalender für geplante Programme (Standard: automatisch). `schedule: false` blendet „Planen“ aus |
| `sub_buttons` | Schnellwahl-Knöpfe in der Kompakt-Ansicht (Standard `true`) |
| `compact_progress` | Fortschritt in der Kompakt-Ansicht: `fill` (Hintergrund, Standard), `bar` (schmaler Balken), `both` oder `none` |
| `power_entity` / `energy_entity` | Sensoren eines Zwischensteckers für Leistung und Energie. Werden automatisch über den Namen gefunden (z. B. „Steckdose Spülmaschine“); `power_entity: none` schaltet ab. Während ein Programm läuft, zeigt die Karte Leistung, bisherigen Verbrauch und ungefähre Kosten |
| `valetudo_topic` | MQTT-Basis-Topic eines Valetudo-Roboters, falls abweichend von `valetudo/<Kennung>` |
| `camera_max_age` | Maximales Alter des Kamerabilds in Minuten (Standard 5) |
| `graph` | `false` schaltet den Verlaufs-Graph bei Klimaanlagen, Luftbefeuchtern und Luftreinigern ab. Er zeigt nur die eigenen Messwerte des Geräts (Temperatur, Luftfeuchte, PM2.5, CO₂ …), nie Sensoren anderer Geräte; umschaltbar 6 h / 24 h / 7 Tage, mit Min / Durchschnitt / Max und dem Zielwert als gestrichelte Linie |
| `camera_hint` | Hinweis zur Installation der Ofen-Kamera-Integration: `auto` (Standard, Öfen, die nach Kamera aussehen), `show`, `hide` |

### In einem Bubble-Card-Pop-up

```yaml
type: custom:bubble-card
card_type: pop-up
hash: "#backofen"
name: Backofen
icon: mdi:stove
cards:
  - type: custom:home-connect-card
    device: "012345678901234567"
```

Eine Kompakt-Karte mit `navigation_path: "#backofen"` irgendwo im Dashboard öffnet es.

## Übersichtskarte

`custom:home-connect-overview` zeigt nur die Geräte, die gerade laufen, als kompakte Kacheln mit Fortschritt, sortiert nach Restzeit. Läuft nichts, blendet sie sich aus.

```yaml
type: custom:home-connect-overview
title: Läuft gerade
devices:            # optional, leer = alle Home-Connect-Geräte
  - device: "012345678901234567"
    navigation_path: "#backofen"
  - entity: vacuum.saugroboter
show: active        # oder: all
```

## Stil-Umschalter

`custom:hc-style-card` ist ein kleiner runder Knopf für den Kopfbereich des Dashboards. Er öffnet ein Fenster für das Design (Standard, Dunkel, Hell, OLED, Smart Mirror, Frosted Glass, Frosted Hell, Liquid Glass, Window Glow), Transparenz, Unschärfe und Hintergrund (eingebaute Bilder, Verläufe, eigene Uploads).

- Auf Dashboards mit [Rondo](https://github.com/IngoPodolak/Rondo-Card) blendet das Menü auch die Kopfzeile von Home Assistant aus (am Handy oder immer) und öffnet die Rondo-Einstellungen.
- Die Auswahl wird **pro Nutzer und pro Dashboard** in den Home-Assistant-Benutzerdaten gespeichert (`frontend/set_user_data`). Andere Nutzer behalten ihre eigene Darstellung.
- **Die Dashboard-Konfiguration wird nie verändert.** Home-Connect-Karten und andere Standardkarten übernehmen den Stil sofort.
- **Eine einzelne Karte** kann ein eigenes Design haben: `design: mirror` (`dark`, `light`, `oled`, `mirror`, `frosted`, `frosted_light`, `liquid`, `glow`) oder im Karten-Editor.
- **Bubble Cards** übernehmen Dunkel, Hell, OLED, Smart Mirror und Frosted Hell ohne Modul. Die drei Glas-Stile übernehmen sie nur mit dem Modul `hc_glass`. Das aktivierst du selbst, einmal je Bubble Card:
  1. Modul einmalig importieren: eine beliebige Bubble Card im Editor öffnen, **Module** → **Aus YAML importieren** wählen, den Inhalt von [`bubble-modules/hc_glass.yaml`](bubble-modules/hc_glass.yaml) einfügen und mit **Modul importieren** bestätigen.
  2. In jeder Bubble Card **HC Glass** einschalten (Karten-Editor → **Module**), oder per YAML:
     ```yaml
     type: custom:bubble-card
     modules:
       - hc_glass
     ```
  3. Für Window Glow bei Buttons `light_window_glow` in der Karte einstellen, wie beim Bubble-Card-Modul beschrieben.

  Das Fenster zeigt an, wie viele Bubble Cards auf dem Dashboard das Modul noch nicht nutzen.

```yaml
type: custom:hc-style-card
style: frosted        # Vorgabe für Nutzer ohne eigene Auswahl: none, dark, light, oled, mirror, frosted, frosted_light, liquid, glow
transparency: 60
blur: 20
```

## Benachrichtigungen

[`blueprints/home_connect_notify.yaml`](blueprints/home_connect_notify.yaml) ist eine Automations-Vorlage für „Programm fertig“ und „Nachfüllen / Leeren“.

[![Vorlage importieren](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FIngoPodolak%2Fhome-connect-card%2Fblob%2Fmain%2Fblueprints%2Fhome_connect_notify.yaml)

## Andere Geräte (nicht Home Connect)

<p>
  <img src="https://raw.githubusercontent.com/IngoPodolak/home-connect-card/main/docs/images/robot-de.png" width="32%" alt="Saugroboter">
  <img src="https://raw.githubusercontent.com/IngoPodolak/home-connect-card/main/docs/images/humidifier-de.png" width="32%" alt="Luftbefeuchter">
  <img src="https://raw.githubusercontent.com/IngoPodolak/home-connect-card/main/docs/images/dishwasher-de.png" width="32%" alt="Geschirrspüler">
</p>

Im Editor eine **Hauptentität** (`vacuum`, `lawn_mower`, `climate`, `humidifier`, `fan`) oder ein **beliebiges HA-Gerät** wählen. Alle Entitäten desselben Geräts werden automatisch einbezogen; einzelne Rollen (Kamera/Karte, Akku, Fehler, Restzeit, Start-Taste …) lassen sich von Hand festlegen.

| Profil | Getestet mit | Inhalt |
|---|---|---|
| Saugroboter | Dreame, Valetudo (MQTT) | Akku-Ring, Fläche/Dauer/Raum, Karte mit **antippbaren Räumen** (wenn die Karte Raumkoordinaten liefert), Räume als Chips (Dreame, Xiaomi Miio, Roborock, Valetudo), Saugstufe, Wischmodus, Verschleißteile, Start/Pause/Station/Orten |
| Mähroboter | Robonect (Husqvarna) | Akku-Ring, nächster Start, Schnitthöhe, Betriebsarten, Zeitpläne, Mähen/Pause/Station |
| Klimaanlage | Tuya | Ist/Soll, Modus, Lüfter, Lamellen, Profile, Optionen, Farbe je Modus, Animation mit schwenkenden Lamellen |
| Luftreiniger / Ventilator | Demo-Daten | PM2.5-Ring in der Farbe der Luftqualität, Stufe, Modi, Schwenken, Filter, Display, Optionen |
| Luftbefeuchter | Dreo | Ist-/Zielfeuchte, Modus, Nebelstufe, Wassertank (Füllstand bzw. Warnung „leer“, wenn das Gerät ihn meldet), Temperatur, Display, Optionen; Animation mit Nebel und Wasserstand |
| Auto | Seat/Cupra (MQTT, EU-Datenportal), Tibber, BMW CarData | Elektro, Hybrid und Verbrenner: Akku- und Tank-Ring (Hybrid als Doppelring, Ladeziel als Markierung), Reichweite, Kilometerstand, Laden mit Leistung und Ende, Verriegelung, Türen/Fenster/Kofferraum/Motorhaube/Dach mit Draufsicht, sobald etwas offen ist, Klima, Standort, Service-Termine (überfällig markiert), Verbrauch, Außentemperatur |
| 3D-Drucker | Bambu Lab | Fortschritts-Ring mit Titelbild oder wachsendem Modell, Restzeit, Fertig um, Schicht, Temperaturen (Düse – auch zwei Düsen –, Bett, Kammer), AMS/Filament mit Farbe und Restmenge, Pause/Fortsetzen/Abbrechen (mit Rückfrage), Licht, Kamera mit eingeblendetem Fortschritt |

**Laden an der Wallbox (Auto):** Mit denselben `charge_`-Einstellungen wie die Rondo-Kachel (`charge_plug`, `charge_go`, `charge_stop`, `charge_plan`, `charge_until`, `charge_by`, `charge_price`, `charge_kw`, `charge_skip`, `charge_auto`, `charge_time`, `charge_max`, `charge_fee`, `charge_power`, `charge_energy`, `charge_own`, `charge_last`, `charge_log`) zeigt das Auto-Popup eine eigene Lade-Kachel: Zustand in einer Zeile, Strompreise mit dem geplanten Fenster, „Fertig bis“, „Jetzt laden“ mit Preisvergleich vor dem Start und den laufenden Vorgang mit Dauer und Marke für die Blockiergebühr. `charge_start` und `charge_running` funktionieren weiter.

**Alle Fahrzeugdaten:** Unten im Auto-Popup stehen alle Werte, die die Integrationen des Autos liefern, in Gruppen: Fahrten (letzte Fahrt, heute, Monat, Langzeit mit Strecke, Dauer, Tempo und Verbrauch), Energie, Technik, Türen, Fenster & Schlösser und Sonstiges. Doppelte Werte aus zwei Integrationen erscheinen nur einmal. Tippen auf eine Zeile öffnet die Entität.

**Meldungen am Auto:** Alles, was offen oder nicht verriegelt ist, steht als rotes Feld da; ist alles in Ordnung, steht dort eine grüne Zeile. Was das Auto selbst meldet (Check-Control, 12-V-Batterie, Standlicht, Problem-Sensoren), kommt mit in die roten Felder; was läuft, aber kein Problem ist (z. B. Scheibenheizung), steht blau da. Die Meldungen stehen ganz unten im Popup.

**Karte im Auto-Popup:** Liefert das Auto eine Position (Device-Tracker oder Breiten-/Längengrad), liegt hinter dem Ring eine Karte, oben und unten weich auslaufend, mit Ort und Adresse. Die Karte ist grau, damit sie sich nicht mit den Ringfarben beißt; `map_style` wählt einen von sechs Stilen (1 grau, 2 dunkler grau – Standard, 3 in Gerätefarbe getönt, 4 nur Straßenlinien, 5 weich unscharf und groß scharf, 6 Karte nur rechts). Das Kartensymbol unten rechts verwandelt das Popup fließend in eine große Karte: Werte blenden aus, das Auto gleitet in die Mitte, eine gestrichelte Linie führt von Zuhause zum Auto und „Navigation“ (Google Maps) blendet ein. Die große Karte lässt sich zoomen (+/−, Mausrad) und verschieben; das Stecknadel-Symbol holt das Auto wieder in die Mitte. Die Karte folgt dem gewählten Design (hell, dunkel, OLED). Kartendaten: © OpenStreetMap, die Kacheln kommen wie bei der HA-Karte über Home Assistant selbst (kein API-Schlüssel nötig); die Adresse kommt von OpenStreetMap Nominatim (`map_address: false` schaltet das ab, `map: false` die ganze Karte).

**Rondo oder Bubble Card:** Mit `look: auto` (Standard) passt sich die Karte selbst an: Liegt sie in Rondo oder steht Rondo in derselben Ansicht, übernimmt sie Rondos Farben, Ecken (rund, weich, eckig) und auslaufenden Text, sonst sieht sie aus wie Bubble Card. Fest einstellen mit `look: rondo` oder `look: bubble`.

**Laden an der Wallbox:** Mit `charge_start` und `charge_stop` bekommt die Auto-Ansicht eine Taste, die erst nachfragt und dann ein Skript, einen Taster oder einen Schalter auslöst. `charge_plug` meldet, dass ein Auto steckt, `charge_running`, dass ein Vorgang läuft (an/aus oder dessen Dauer). Die Taste zum Starten erscheint nur, solange ein Auto steckt. Mit `charge_cheap` kommt eine zweite Taste dazu, die das Laden für günstigen Strom plant. `charge_planned` meldet, dass es geplant ist, `charge_plan` enthält den geplanten Start, den die Taste dann zeigt. Geplant wird in Home Assistant.

Auto und 3D-Drucker werden am Gerät erkannt (oder per `device_type: car` / `printer3d`). Liefern mehrere Integrationen Daten fürs selbe Auto, wählt man das Haupt-Gerät als `ha_device` und die übrigen unter `extra_devices` – die Karte nimmt jeden Wert aus der ersten Quelle, die ihn hat. In der Kachel füllt sich der Hintergrund nach Akku (beim Laden mit Streifen) bzw. Tank (unter 15 % rot); beim Hybrid wählt `hybrid_fill` die Teilung: `icons` (Standard, Hälften mit Symbol und Prozent), `split`, `stack`, `sides`, `bar` oder `range`. Meldet ein Auto den Tank nur in Litern, setzt `tank_size` (Liter) den Ring in Prozent. `picture` zeigt ein eigenes Fahrzeug- oder Druckerbild; ein Bild-Entität der Integration wird sonst automatisch genommen. Unter-Geräte wie AMS-Einheiten werden beim Drucker automatisch einbezogen. Demo: `demo: car` bzw. `demo: printer3d`.

Weitere Marken (Ecovacs, SwitchBot, Roomba, Gardena, Bosch Indego, Worx Landroid, Daikin, Midea, Sensibo, Xiaomi/Smartmi, Dreame-Luftbefeuchter …) laufen über dieselben Profile, sofern ihre Integration die üblichen HA-Entitäten anbietet.

## Bekannte Grenzen

- Favoritennamen kommen vom Gerät. Plätze, die das Gerät ohne Namen meldet, bleiben ausgeblendet, bis es einen Namen meldet; dafür ist keine Einstellung nötig.
- Waschmaschine, Trockner, Kühlschrank und Dunstabzug sind bisher nur mit Demo-Daten getestet.
- Raumauswahl auf der Karte braucht eine Karten-Kamera mit Raumkoordinaten (z. B. Dreame).
- Was die Karte zeigen kann, hängt von der Integration ab: Manche Luftbefeuchter melden zum Beispiel keinen Wasserstand.

## Danke

- Aussehen angelehnt an die [Bubble Card](https://github.com/Clooos/Bubble-Card) von Clooos.
- Programm- und Gerichtsfotos sind KI-generiert mit Google Gemini.

## Lizenz

[MIT](LICENSE)
