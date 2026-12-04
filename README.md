# Box Truck Tiny Home

3D model of an 18 ft box truck cargo box, as the base for a tiny-home conversion. Box only — no cab or chassis.

## Contents

| Path | What |
|---|---|
| `viewer/index.html` | Interactive three.js model. Open in a browser (or serve with `npx serve viewer`). Cutaway toggles, 1 ft floor grid, dimension labels. |
| `cad/box.scad` | Same box in OpenSCAD for CAD / STL export: `openscad -o build/box.stl cad/box.scad` |
| `docs/` | Measurements, notes, layout ideas |

## Baseline dimensions (assumed — replace with measured values)

| Item | in | ft-in |
|---|---|---|
| Outside length | 216 | 18′ 0″ |
| Outside width | 96 | 8′ 0″ |
| Inside length | 209 | 17′ 5″ |
| Inside width | 92 | 7′ 8″ |
| Inside height | 90 | 7′ 6″ |
| Rear door opening (roll-up) | 86 × 84 | 7′ 2″ × 7′ 0″ |
| Floor area | — | ≈ 133.5 ft² |

Structure: two longsills, 3″ crossmembers @ 12″ o.c., 1⅛″ hardwood deck, 2″ sidewalls, 2″ roof.

Parameters live at the top of both `viewer/index.html` (`P`) and `cad/box.scad` — keep them in sync.

## Roadmap

- [ ] Measure the actual box and update parameters
- [ ] Insulation / framing layers (wall build-up eats interior width)
- [ ] Openings: windows, side entry door, roof vents/fan
- [ ] Interior layout: bed, kitchen, bath, storage
- [ ] Electrical / solar / water placement
