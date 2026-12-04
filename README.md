# Box Truck Tiny Home

3D model of the 18 ft cargo box on a 2003 International 4200, as the base for a tiny-home conversion. Box only — no cab or chassis.

## Contents

| Path | What |
|---|---|
| `viewer/index.html` | Interactive three.js model. Open in a browser (or serve with `npx serve viewer`). Cutaway toggles, 1 ft floor grid, dimension labels. |
| `cad/box.scad` | Same box in OpenSCAD for CAD / STL export: `openscad -o build/box.stl cad/box.scad` |
| `docs/` | Measurements, notes, layout ideas |

## Baseline dimensions

International built the 4200 as a cab-chassis; the box is an aftermarket body (Morgan, Supreme, etc.). Baseline is the **Morgan Gold Star GVSD97, 18 ft, 96″ wide** per Morgan's published spec sheet. Same body was sold at 79/85/91/103/109″ interior heights — check the body ID plate and measure (`docs/measurements.md`).

| Item | in | ft-in |
|---|---|---|
| Outside length | 221⅝ | 18′ 5⅝″ |
| Outside width | 96 | 8′ 0″ |
| Outside height (excl. longsills) | 103⅜ | 8′ 7⅜″ |
| Inside length | 215½ | 17′ 11½″ |
| Inside width | 92⅜ | 7′ 8⅜″ |
| Inside height | 97⅛ | 8′ 1⅛″ |
| Rear door opening (roll-up) | 88 × 91¼ | 7′ 4″ × 7′ 7¼″ |
| Floor area | — | ≈ 138 ft² |
| Volume | — | ≈ 1,119 ft³ |

Structure (assumed): two longsills on the 34″ chassis frame, 3″ crossmembers @ 12″ o.c., 1⅛″ hardwood deck.

## Insulation & interior finish

Built inward from the box's existing liner. Rear roll-up door left as-is for now.

| Layer | Walls / front / ceiling | Floor |
|---|---|---|
| Framing | 1×3 on flat (¾″ × 2½″) @ 16″ o.c., screwed to box posts/roof bows | 1×3 sleepers on flat @ 16″ o.c. |
| Insulation | ¾″ foil-faced polyiso between furring (≈ R-4.2) | ¾″ polyiso between sleepers (≈ R-4.2) |
| Finish | 5/16″ knotty pine T&G, 4″ planks (vertical on walls, lengthwise on ceiling) | ½″ ply subfloor |
| **Total** | **1-1/16″** | **1-1/4″** |

| Finished interior | in | ft-in |
|---|---|---|
| Length | 214-7/16 | 17′ 10-7/16″ |
| Width | 90¼ | 7′ 6¼″ |
| Height | 94-13/16 | 7′ 10¾″ |
| Floor area | — | ≈ 134 ft² |

R-value assumes aged polyiso at R-5.6/in. To add R without losing room: pull the box liner, fill the wall-post cavity (≈1½″ on a 1-13/16″ wall — measure) with polyiso, reinstall the liner, then furr out as above.

Parameters live at the top of both `viewer/index.html` (`P`) and `cad/box.scad` — keep them in sync.

## Roadmap

- [ ] Measure the actual box and update parameters
- [ ] Insulation / framing layers (wall build-up eats interior width)
- [ ] Openings: windows, side entry door, roof vents/fan
- [ ] Interior layout: bed, kitchen, bath, storage
- [ ] Electrical / solar / water placement
