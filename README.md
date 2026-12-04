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

## Layout

Cab end: sideways king bed over the tank/electrical bay. Right (curb) side, front to back: shower → fridge → 74″ kitchen counter. Left (driver) side behind the bed: 42″ bike lane for the Gold Wing, loaded through the roll-up door. With the bike in, the aisle between bike and counters is ≈ 19″; with the bike out, the lane is living floor.

## Bill of materials

| System | Item | Model | Size (in) | Where |
|---|---|---|---|---|
| Water | Fresh tank, 86 gal | Elkhart Plastics EPI 0165W (RecPro RP-0165W) | 54¾ × 21¾ × 17¾ | Under bed, against cab wall |
| Water | Pump, 5.3 GPM / 65 psi, variable speed | Remco Aquajet 55AQUAJET-ARV | 10 × 4.84 × 4.55 | Under bed, beside tank |
| Water | Grey tank, 40 gal | RecPro H1064003 holding tank | 63 × 24 × 8 | Under box, outboard of right frame rail (confirm vs. wheelbase/fuel tank) |
| Water | Water heater, tankless LP, 12 V controls | Girard GSWH-2 (2GWHAM) + door kit | 12½ × 12½ × 15½ | Under bed, right wall, 13″ × 13″ wall cut-out |
| Bath | One-piece shower, 84″ | Laurel Mountain Sawatch LM3632ASH (Lowe's) | 36 × 32 × 84 | Right wall next to bed, 7″ trap platform |
| Kitchen | 12 V fridge, 10 cu ft | Dometic DMC4101 | 23⅝ × 27½ × 59⅝ | Right side, behind shower |
| Kitchen | Countertop | IKEA KARLBY oak, 74″ | 74 × 25⅝ × 1½ | Right side, to rear door; 23″ × 17″ sink |
| 12 V | Batteries, 6 × 100 Ah (600 Ah / 7.7 kWh) | Battle Born BB10012 | 12.76 × 6.86 × 8.95 ea | Under bed, left |
| 12 V | Inverter/charger 3000 VA | Victron MultiPlus-II 12/3000/120-50 | 22.8 × 10.9 × 5.8 | Under bed, left wall |
| 12 V | Solar charge controllers (2) | Victron SmartSolar MPPT 150/60-MC4 | ≈ 9.8 × 8.4 × 4.0 | Under bed, left wall |
| 12 V | Alternator charger 50 A | Victron Orion XS 12/12-50 | 5.4 × 4.85 × 1.6 | Under bed, left wall |
| Roof | Solar, 5 × 400 W (2,000 W) | Renogy 400 W N-type bifacial (RSP400DCT) | 69.9 × 34.7 × 1.4 ea | Roof, crosswise |
| Roof | 12 V A/C, 6,824 BTU | Dometic CoolAir RTX 2000 12 V + wiring kit 4450022959 + install kit 9100300152 | 33.86 × 25.4 × 12.1 | Roof, mid-length; 14.5″ × 15.5″ opening |
| Garage | Motorcycle | 2003 Honda Gold Wing GL1800 | 103.7 × 37.2 × 57.2, ≈ 900 lb wet | Left lane, rear wheel at door; bolt-down front-wheel chock + floor E-track/D-rings |

### Power budget (rough)

| Load | Avg draw | Hours | Ah/day |
|---|---|---|---|
| RTX 2000 A/C (Eco ≈ 19 A) | 19–30 A | 10 (night) | 190–300 |
| DMC4101 fridge (13 A max, cycling) | ≈ 4 A | 24 | ≈ 100 |
| Pump, lights, fans, water heater, phones | — | — | ≈ 50 |
| **Total** | | | **≈ 340–450 of 600 Ah** |

2,000 W of solar ≈ 400–600 Ah/day in good sun; Orion XS adds up to 50 A while driving.

### Still needed (not modeled)

Propane tank + regulator in a vented exterior locker; Victron Lynx Distributor/SmartShunt + Class-T fuse; water filter; tank heating pads for winter; roof vent fan; motorcycle ramp (measure deck height — ~4 ft wants a 10–12 ft ramp). **Check the truck's GVWR door sticker:** water (≈ 720 lb) + Gold Wing (≈ 900 lb) + batteries/build add up fast. LP and 120 V work to NFPA 1192 / NEC 551.

## Roadmap

- [ ] Measure the actual box and update parameters
- [ ] Insulation / framing layers (wall build-up eats interior width)
- [ ] Openings: windows, side entry door, roof vents/fan
- [x] Bed platform
- [ ] Interior layout: kitchen, bath, storage
- [x] Water, 12 V, solar, A/C placement
- [ ] Rear wall / door, ramp, propane locker
