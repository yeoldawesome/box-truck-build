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

Built inward from the box's existing liner. All framing 16″ o.c. Rear roll-up door left as-is for now.

| | Walls (sides + cab wall) | Ceiling | Floor |
|---|---|---|---|
| Framing | 2×3 studs, vertical, top + bottom plate | 2×2 joists across | 1×3 sleepers on flat |
| Insulation | 2½″ polyiso (≈ R-14) | 1½″ polyiso (≈ R-8.4) | ¾″ polyiso (≈ R-4.2) |
| Finish | 5/16″ knotty pine T&G, vertical | 5/16″ knotty pine T&G, lengthwise | ½″ ply subfloor |
| **Total** | **2-13/16″** | **1-13/16″** | **1-1/4″** |

Why 2×3 walls: a hole bored at stud center sits 1¼″ from each face, meeting NEC 300.4 clearance for cable without nail plates. Ceiling stays 2×2 to save headroom; run light wiring in channels cut in the ceiling foam (nail plates where cable crosses a joist face). RV-classed builds fall under NEC Art. 551 / NFPA 1192 — confirm which applies.

| Finished interior | in | ft-in |
|---|---|---|
| Length | 212-11/16 | 17′ 8-11/16″ |
| Width | 86¾ | 7′ 2¾″ |
| Height | 94-1/16 | 7′ 10-1/16″ |
| Floor area | — | ≈ 128 ft² |

R-values assume aged polyiso at R-5.6/in.

Parameters live at the top of both `viewer/index.html` (`P`) and `cad/box.scad` — keep them in sync.

## Bed

King mattress (76″ × 80″, 10″ thick) turned sideways at the cab end — 80″ runs across the box, centred, 3⅜″ gap each side to the wall paneling.

| Item | Value |
|---|---|
| Platform | ¾″ ply on 2×4 joists @ 16″, 2×4 ledger on cab wall, 2×3 ledgers on side walls, doubled 2×6 header at the open edge (no posts) |
| Platform top | 42″ above finished floor |
| Headroom over mattress | ≈ 42″ |
| Under-bed storage | 35¾″ clear at header, 37¾″ behind, 76″ deep × 86¾″ wide |
| Open floor past bed | ≈ 11′ 4½″ |

## Roadmap

- [ ] Measure the actual box and update parameters
- [ ] Insulation / framing layers (wall build-up eats interior width)
- [ ] Openings: windows, side entry door, roof vents/fan
- [x] Bed platform
- [ ] Interior layout: kitchen, bath, storage
- [ ] Electrical / solar / water placement
