## 1.30.0

### Car map
- New calmer map look: grey instead of colour, so it no longer clashes with the ring colours. Six styles via `map_style` (editor: "Map style"), default 2.
- The fade at the top, bottom and left now works on every background, including glass and transparent designs.
- New glass marker with a new car symbol and a gentle animation; the navigation button is glass with a coloured arrow instead of a bright fill.
- Smooth morph between the normal and the large map (values fade out, car glides to the centre, navigation fades in).
- In the large map a dotted line leads from home to the car; the map zooms out so home stays visible.

### Car pop-up
- New car symbol in the large ring; if the car provides a picture it is shown instead (falls back to the symbol if it cannot load).
