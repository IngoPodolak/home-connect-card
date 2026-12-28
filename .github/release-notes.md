## Fix: map without API key

- The map in the car pop-up now loads its tiles through Home Assistant's own tile proxy, like the built-in HA map (OpenStreetMap, no API key). If that is not available, tiles come straight from OpenStreetMap.
- Dark designs show the map darkened, OLED and smart mirror even darker.
