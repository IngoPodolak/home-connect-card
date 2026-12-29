## 1.31.0

### Charging at the wallbox, Rondo style
- The car pop-up gets its own charging tile that looks and works like the one in Rondo: state in one line, electricity prices with the planned window, "Ready by" with day and time, "Charge now" and "Not today".
- Before starting, the tile asks right in place and compares the price now with the planned window. No more pop-up dialog or floating message: the line itself shows "Starting …" or "Stopping …".
- While charging: power, finish time, energy and cost so far, plus a duration bar with the idle-fee mark.
- Uses the same `charge_` options as the Rondo card; the older `charge_start` / `charge_running` keep working.
