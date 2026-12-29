# Home Connect Card

A Home Assistant dashboard card for **Home Connect appliances** (Bosch, Siemens, Neff, Gaggenau …) in the style of the [Bubble Card](https://github.com/Clooos/Bubble-Card): a compact tile for your overview and a full detail view made for Bubble Card pop-ups. It also works with robot vacuums, robot mowers, air conditioners, humidifiers, cars and 3D printers from other integrations.

🇩🇪 [Deutsche Anleitung](README.de.md)

<p>
  <img src="https://raw.githubusercontent.com/IngoPodolak/home-connect-card/main/docs/images/compact.png" width="32%" alt="Compact tiles">
  <img src="https://raw.githubusercontent.com/IngoPodolak/home-connect-card/main/docs/images/oven.png" width="32%" alt="Oven detail view">
  <img src="https://raw.githubusercontent.com/IngoPodolak/home-connect-card/main/docs/images/coffee.png" width="32%" alt="Coffee machine detail view">
</p>

> **Hobby project.** Tested on real hardware: oven, dishwasher and coffee machine (Home Connect), Dreame and Valetudo robot vacuums, a Robonect mower, Tuya air conditioners and a Dreo humidifier. All other appliance types use the same logic and are tested with the built-in demo data. Issues and pull requests are welcome, but there is no guaranteed support.
>
> This project is **not affiliated with, endorsed by or connected to BSH Hausgeräte GmbH** or Home Connect. "Home Connect", "Bosch", "Siemens", "Neff" and "Gaggenau" are trademarks of their respective owners.

## Features

- **Finds your appliances by itself.** Pick the appliance in the visual editor, no YAML needed.
- **Combines several integrations**, local data wins:
  1. Home Connect Local (`homeconnect_ws`)
  2. [Home Connect Oven Private](https://github.com/joeblack2k/homeconnect-oven-private) (`homeconnect_oven_private`): camera, hints like "turn now", camera temperature, time-lapse (record, create, watch). If your oven seems to have a camera but this integration is missing, the card shows an install hint (option `camera_hint`).
  3. Home Connect Alt (`home_connect_alt`)
  4. Home Connect (official integration, `home_connect`)

  Devices are matched by serial number. A badge shows where the data comes from (LOCAL, CLOUD, LOCAL + CLOUD, OFFLINE).
- **Animated status**: a progress ring with an animation for the current program, phase or drink (hot air, top/bottom heat, grill, microwave, steam, washing, rinsing, spinning, drying, coffee, cappuccino …).
- **Programs, dishes and drinks** in tabs (dishes, heating modes, microwave, steam, care, drinks, coffee world …) with **search**, grouped like on the appliance.
- **Four program views**: icons, drawn preview images, a photo slider and a display-style slider.
- **Photos**: a built-in photo pack for drinks and oven programs, plus an optional pack with photos for **all oven dishes** (about 200 photos). The dish pack is downloaded once (admins only, after confirmation) and stored in Home Assistant, so every device and user gets it. Similar dishes that share a photo get a small badge (doneness, frozen, steam, 2 levels …).
- **Camera** (oven, fridge) with image age and a refresh button.
- **i-DOS** levels for washing machines, plus auto-dosing.
- **Compact settings instead of long lists**: temperature, duration, start time, bean amount, coffee/milk ratio, fill quantity, wash temperature, spin speed, options as toggles, consumables (salt, rinse aid, water tank, drip tray, i-DOS …). Everything else is under "More settings", without duplicates from multiple sources.
- **Cheapest start** for dishwasher, washer and dryer, calculated from an electricity price forecast (Tibber, EPEX Spot, Nordpool …) and the program duration.
- **Plan programs** into a calendar while the appliance is off; an automation sends them at the planned time.
- **Compact view** as a Bubble-style button with **quick buttons** per appliance (start/pause, power, light, target temperature or humidity, mode, fan, station …).
- **Safety question before switching off**: if a program is running, the card asks before the appliance is switched off or the program is cancelled – in the full view, the compact view and the overview card.
- **Demo mode** for every appliance type, to try the card without a real device.
- German and English, follows the Home Assistant language.

## Installation

### Marketplace (Home Assistant 2026.11 and later)
1. **Settings → Marketplace → ⋮ → Add from link**
2. Enter `https://github.com/IngoPodolak/home-connect-card`, type **Dashboard**
3. Install **Home Connect Card** and reload the browser

### HACS (Home Assistant 2026.10 and older)
1. HACS → ⋮ → **Custom repositories**
2. Add `IngoPodolak/home-connect-card`, type **Dashboard**
3. Download **Home Connect Card** and reload the browser

### Manual
Copy `dist/home-connect-card.js` and the `dist/images` folder to `/config/www/` and add `/local/home-connect-card.js` as a dashboard resource (type *JavaScript module*).

## Configuration

Everything can be set up in the visual editor. YAML examples:

```yaml
# Full view (e.g. inside a pop-up)
type: custom:home-connect-card
device: "012345678901234567"   # chosen in the editor

# Compact tile that opens a Bubble Card pop-up
type: custom:home-connect-card
device: "012345678901234567"
layout: compact
navigation_path: "#oven"

# Another integration: pick the main entity
type: custom:home-connect-card
entity: humidifier.office

# Demo without a real appliance
type: custom:home-connect-card
demo: washer
```

Demo types: `oven`, `microwave`, `dishwasher`, `washer`, `dryer`, `washerdryer`, `coffee`, `fridge`, `freezer`, `winecooler`, `hob`, `hood`, `warmingdrawer`, `cookprocessor`, `cleaningrobot`, `lawnmower`, `aircon`, `humidifier`.

| Option | Description |
|---|---|
| `device` | Home Connect appliance (serial number or device ID) |
| `entity` | Main entity of a non–Home Connect device (`vacuum.*`, `lawn_mower.*`, `climate.*`, `humidifier.*`) |
| `ha_device` | Any Home Assistant device (device ID); the card assigns the entities itself |
| `extra_entities` | Additional entities |
| `entities` | Override single roles, e.g. `camera: camera.my_oven` |
| `demo` | Demo appliance type instead of a real device |
| `layout` | `full` (default) or `compact` |
| `embedded` | `true` leaves out the header, for windows that show name, state and buttons themselves (used by Rondo) |
| `name` | Custom name |
| `navigation_path` | Target when tapping the compact view, e.g. `#oven` for a Bubble Card pop-up |
| `color` | Accent color (`"#ff8a3d"`), default: one color per appliance type |
| `device_type` | Force the appliance type if it is detected wrongly |
| `hide` | Hide modules: `camera`, `banner`, `hero`, `programs`, `controls`, `idos`, `options`, `consumables`, `actions`, `more`, `graph` |
| `program_view` | Start view for programs: `icons` (default), `images`, `photos` or `display`. Can be switched per tab in the card and is remembered in the browser |
| `image_source` | `drawn` (default), `photo` (built-in photo pack) or `custom` (your own images from `program_image_path`) |
| `dish_photos` | `true` enables the optional photo pack for all oven dishes (about 200 photos, ~8 MB). The card asks before downloading; once one card has it enabled, all oven cards use it |
| `program_image_path` | Folder with your own images, one file per motif (e.g. `/local/hc-images/cappuccino.png`). Missing images fall back to the drawing. File names and ready-made AI prompts: [docs/bilder-prompts.md](docs/bilder-prompts.md) |
| `program_images` | Single custom images, e.g. `cappuccino: /local/cappu.jpg` |
| `price_entity` | Electricity price sensor with forecast for "cheapest start"; found automatically otherwise, `none` disables it |
| `cheapest_default` | Preselect the cheapest start time (default `true`) |
| `schedule_calendar` | Calendar for planned programs (default: found automatically). `schedule: false` hides "Plan" |
| `sub_buttons` | Quick buttons in the compact view (default `true`) |
| `compact_progress` | Progress in the compact view: `fill` (background, default), `bar` (thin bar), `both` or `none` |
| `power_entity` / `energy_entity` | Smart plug sensors for power and energy. Found automatically by name (e.g. "Plug dishwasher"); `power_entity: none` turns it off. While a program runs, the card shows power, energy used so far and the approximate cost |
| `valetudo_topic` | MQTT base topic of a Valetudo robot, if it differs from `valetudo/<id>` |
| `camera_max_age` | Maximum camera image age in minutes (default 5) |
| `graph` | `false` turns off the history graph of air conditioners, humidifiers and purifiers. It only shows the device's own readings (temperature, humidity, PM2.5, CO₂ …), never sensors of other devices; switchable 6 h / 24 h / 7 days, with min / average / max and the target as a dashed line |
| `camera_hint` | Hint to install the oven camera integration: `auto` (default, ovens that look camera-capable), `show`, `hide` |

### Inside a Bubble Card pop-up

```yaml
type: custom:bubble-card
card_type: pop-up
hash: "#oven"
name: Oven
icon: mdi:stove
cards:
  - type: custom:home-connect-card
    device: "012345678901234567"
```

Put a compact card with `navigation_path: "#oven"` anywhere on the dashboard to open it.

## Overview card

`custom:home-connect-overview` shows only the appliances that are running right now, as compact tiles with progress, sorted by remaining time. When nothing runs, it hides itself.

```yaml
type: custom:home-connect-overview
title: Running now
devices:            # optional, empty = all Home Connect appliances
  - device: "012345678901234567"
    navigation_path: "#oven"
  - entity: vacuum.robot
show: active        # or: all
```

## Appearance switcher

`custom:hc-style-card` is a small round button for the dashboard header area. It opens a sheet to choose a design (Default, Dark, Light, OLED, Smart mirror, Frosted glass, Frosted light, Liquid glass, Window glow), transparency, blur and a background (built-in pictures, gradients, your own uploads).

- The choice is stored **per user and per dashboard** in your Home Assistant user data (`frontend/set_user_data`). Other users keep their own look.
- **The dashboard configuration is never changed.** Home Connect cards and other standard cards follow the style right away.
- **OLED and Smart mirror** always use a black background. The chosen picture stays saved and returns with the other designs.
- **A single card** can have its own design: `design: mirror` (`dark`, `light`, `oled`, `mirror`, `frosted`, `frosted_light`, `liquid`, `glow`), or set it in the card editor.
- **Bubble Cards** follow Dark, Light, OLED, Smart mirror and Frosted light without a module. They follow the three glass styles only if they use the `hc_glass` module. Enable it yourself, once per Bubble Card:
  1. Import the module once: open any Bubble Card in the editor, go to **Modules**, choose **Import from YAML**, paste the content of [`bubble-modules/hc_glass.yaml`](bubble-modules/hc_glass.yaml) and confirm with **Import module**.
  2. Turn on **HC Glass** in each Bubble Card (card editor → **Modules**), or add it in YAML:
     ```yaml
     type: custom:bubble-card
     modules:
       - hc_glass
     ```
  3. For Window glow on buttons, configure `light_window_glow` in the card as described by the Bubble Card module.

  The sheet shows how many Bubble Cards on the dashboard do not use the module yet.

```yaml
type: custom:hc-style-card
style: frosted        # default for users who have not chosen yet: none, dark, light, oled, mirror, frosted, frosted_light, liquid, glow
transparency: 60
blur: 20
```
- On dashboards with [Rondo](https://github.com/IngoPodolak/Rondo-Card), the menu also hides the Home Assistant header (on phones or everywhere) and opens the Rondo settings.

## Notifications

[`blueprints/home_connect_notify.yaml`](blueprints/home_connect_notify.yaml) is an automation blueprint for "program finished" and "refill / empty" notifications.

[![Import blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FIngoPodolak%2Fhome-connect-card%2Fblob%2Fmain%2Fblueprints%2Fhome_connect_notify.yaml)

## Other devices (not Home Connect)

<p>
  <img src="https://raw.githubusercontent.com/IngoPodolak/home-connect-card/main/docs/images/robot.png" width="32%" alt="Robot vacuum">
  <img src="https://raw.githubusercontent.com/IngoPodolak/home-connect-card/main/docs/images/humidifier.png" width="32%" alt="Humidifier">
  <img src="https://raw.githubusercontent.com/IngoPodolak/home-connect-card/main/docs/images/dishwasher.png" width="32%" alt="Dishwasher">
</p>

Pick a **main entity** (`vacuum`, `lawn_mower`, `climate`, `humidifier`, `fan`) or **any Home Assistant device** in the editor. All entities of the same device are included automatically; single roles (camera/map, battery, error, remaining time, start button …) can be assigned by hand.

| Profile | Tested with | Shows |
|---|---|---|
| Robot vacuum | Dreame, Valetudo (MQTT) | Battery ring, area/time/room, map with **tappable rooms** (if the map provides room coordinates), rooms as chips (Dreame, Xiaomi Miio, Roborock, Valetudo), suction, mop mode, wear parts, start/pause/dock/locate |
| Robot mower | Robonect (Husqvarna) | Battery ring, next start, cutting height, mode buttons, schedules, mow/pause/dock |
| Air conditioner | Tuya | Current/target temperature, mode, fan, swing, presets, options, color per mode, animated louvres |
| Air purifier / fan | demo data | PM2.5 ring colored by air quality, speed, preset modes, oscillation, filter, display, options |
| Humidifier | Dreo | Current/target humidity, mode, mist level, water tank (level or "empty" warning, if the device reports it), temperature, display, options; animation with mist and water level |
| Car | Seat/Cupra (MQTT, EU data portal), Tibber, BMW CarData | Electric, hybrid and combustion: battery and fuel ring (hybrid as double ring, charge target as marker), range, odometer, charging with power and end time, lock state, doors/windows/trunk/hood/roof with a top view as soon as something is open, climate, location, service dates (overdue highlighted), consumption, outside temperature |
| 3D printer | Bambu Lab | Progress ring with cover image or growing model, remaining time, end time, layer, temperatures (nozzle – also dual nozzle –, bed, chamber), AMS/filament with color and remaining amount, pause/resume/cancel (with confirmation), light, camera with progress overlay |

**Charging at the wallbox (car):** With the same `charge_` options as the Rondo card (`charge_plug`, `charge_go`, `charge_stop`, `charge_plan`, `charge_until`, `charge_by`, `charge_price`, `charge_kw`, `charge_skip`, `charge_auto`, `charge_time`, `charge_max`, `charge_fee`, `charge_power`, `charge_energy`, `charge_own`, `charge_last`, `charge_log`) the car pop-up shows its own charging tile: state in one line, prices with the planned window, "Ready by", "Charge now" with a price comparison before starting, the running session with its duration and idle-fee mark. `charge_start` and `charge_running` still work as before.

**All vehicle data:** At the bottom of the car pop-up every value the car integrations provide is grouped: Trips (last trip, today, month, long term with distance, duration, speed and consumption), Energy, Technical, Doors, windows & locks and Other. Values that two integrations report twice appear once. Tapping a row opens the entity.

**Car messages:** Anything open or unlocked shows as a red field; when everything is fine there is one green line instead. Messages the car reports itself (check control, 12 V battery, parking lights, problem sensors) join the red fields; things that run without being a problem (e.g. window heating) show in blue. The messages sit at the bottom of the pop-up.

**Map in the car pop-up:** If the car reports a position (device tracker or latitude/longitude), a map sits behind the ring, fading out at top and bottom, with place and address. The map is grey so it does not clash with the ring colours; `map_style` picks one of six looks (1 grey, 2 darker grey – default, 3 tinted in the device colour, 4 street lines only, 5 soft blur that turns sharp when enlarged, 6 map on the right only). The map icon at the bottom right morphs the pop-up into a large map: values fade out, the car glides to the centre, a dotted line leads from home to the car and "Navigate" (Google Maps) fades in. The large map can be zoomed (+/−, mouse wheel) and dragged; the pin button centres the car again. The map follows the chosen design (light, dark, OLED). Map data © OpenStreetMap; tiles come through Home Assistant itself like the HA map (no API key needed); the address comes from OpenStreetMap Nominatim (`map_address: false` turns that off, `map: false` the whole map).

**Rondo or Bubble Card:** With `look: auto` (default) the card adapts itself: inside Rondo, or when Rondo is in the same view, it takes Rondo's colors, corners (round, soft, square) and fading text, otherwise it looks like Bubble Card. Force it with `look: rondo` or `look: bubble`.

**Charging at the wallbox:** with `charge_start` and `charge_stop` the car view gets a button that asks first and then runs a script, button or switch. `charge_plug` reports that a car is plugged in, `charge_running` that a session is running (on/off or its duration). The start button only appears while a car is plugged in. With `charge_cheap` a second button plans charging for when electricity is cheap, `charge_planned` reports that this is planned and `charge_plan` holds the planned start, which the button then shows. Home Assistant does the planning.

Cars and 3D printers are detected from the device (or set `device_type: car` / `printer3d`). If several integrations provide data for the same car, pick the main device as `ha_device` and the others under `extra_devices` – the card takes each value from the first source that has it. In the tile the background fills with the battery level (striped while charging) or fuel level (red below 15 %); for hybrids `hybrid_fill` picks the split: `icons` (default, halves with icon and percent), `split`, `stack`, `sides`, `bar` or `range`. If a car reports fuel only in litres, `tank_size` (litres) turns the ring into a percentage. `picture` shows your own vehicle or printer image; otherwise an image entity of the integration is used automatically. Sub-devices such as AMS units are included automatically for printers. Demo: `demo: car` or `demo: printer3d`.

Other brands (Ecovacs, SwitchBot, Roomba, Gardena, Bosch Indego, Worx Landroid, Daikin, Midea, Sensibo, Xiaomi/Smartmi, Dreame humidifiers …) use the same profiles, as long as their integration provides the usual Home Assistant entities.

## Known limitations

- Favorite names come from the appliance. Slots the appliance reports without a name stay hidden until it reports one; no configuration needed.
- Washer, dryer, fridge and hood are only tested with demo data so far.
- Room selection on the map needs a map camera with room coordinates (e.g. Dreame).
- What the card can show depends on the integration: for example, some humidifiers do not report the water tank level.

## Credits

- Look and feel inspired by [Bubble Card](https://github.com/Clooos/Bubble-Card) by Clooos.
- Program and dish photos are AI-generated with Google Gemini.

## License

[MIT](LICENSE)
