### New
- **Progress bar in the compact view** – option `compact_progress`: background fill (default), thin bar, both or none
- **Overview card** `custom:home-connect-overview` – shows only running appliances as compact tiles, sorted by remaining time, hides itself when nothing runs
- **Energy per program** – with a smart plug (found automatically by name, or `power_entity` / `energy_entity`): current power, energy used so far and approximate cost
- **Air purifier / fan profile** (`fan.*`) – PM2.5 ring colored by air quality, speed, presets, oscillation, filter
- **Notification blueprint** `blueprints/home_connect_notify.yaml` – "program finished" and "refill / empty" push notifications

### Changed
- `favorites` no longer documented – names are read from the appliance

Not affiliated with BSH Hausgeräte GmbH or Home Connect.
