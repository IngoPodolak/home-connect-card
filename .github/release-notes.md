### History graph
- Air conditioners, humidifiers and purifiers get a history graph of their own readings: temperature, humidity, PM2.5/PM10/PM1, CO₂, VOC, air quality, power
- Only sensors of the device itself (plus the main entity's current temperature/humidity) – sensors of other devices, including `extra_entities`, are never used
- Switch between readings and between 6 h / 24 h / 7 days; min, average and max; target humidity/temperature as a dashed line
- Hide it with `hide: [graph]` or `graph: false`

Not affiliated with BSH Hausgeräte GmbH or Home Connect.
