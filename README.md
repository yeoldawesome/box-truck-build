# Box Truck Tiny Home

A full-time tiny-home conversion of the 18 ft box on a 2003 International 4200, built around living in Arizona: king bed up front with the power and water systems under it, a wet bath with a plumbed toilet, a desk, a full kitchen, a side bench and a wardrobe. Parts are real products with linked prices; the build comes in at **≈ $16,100–19,400** in parts.

**Open the model:** https://yeoldawesome.github.io/box-truck-build/

| Page | What |
|---|---|
| [`index.html`](index.html) | Interactive 3D model (three.js): every wall layer, cabinet, appliance, wire and pipe. **Outside** closes the box up on the truck, **Cutaway** opens it, **Shore power** and **Water fill** show the cord and hose hooked up. In walk mode the light comes from the modelled fixtures, with a switch for each circuit. Menu toggles for the outside skin, paneling, insulation + studs, floor layers, systems, labels. **👣 Walk inside** puts you in the box at your eye height (69½″ — top of head 6′2″; sitting height on the bed): drag to look, on-screen stick or W A S D to walk, jump buttons for door / bed / bath / desk / kitchen. |
| [`products.js`](products.js) | Shared 3D product library (materials + real products at catalogue size) used by both models. |
| [`slides.html`](slides.html) | The pitch: a swipeable slide deck making the case for living in the truck for 2–5 years — layout, safety, up-front cost, monthly cost vs. an Arizona 1-bedroom, 2- and 5-year totals, an adjustable calculator, parking, risks and timeline. |
| [`bay.html`](bay.html) | Under-bed systems in detail: batteries, fuse board, inverter, controllers, breaker panels and every cable — tap any part or cable for its spec. |
| [`schematic.html`](schematic.html) | One-line electrical schematic: solar, battery bank, fusing, 12 V and 120 V circuits with ratings and wire gauges. |
| [`DESIGN.md`](DESIGN.md) | Design notes: layout, wet bath, seating, kitchen, systems, weight estimate, budget summary. |
| [`BUILD.md`](BUILD.md) | Build plan in order, opening positions, routing, full cut list. |
| [`budget.html`](budget.html) | Budget page (reads [`docs/Box Truck Budget.csv`](docs/Box%20Truck%20Budget.csv)): filter, category subtotals, download. |
| [`PARKING.md`](PARKING.md) | Parking plan: free/cheap overnight spots, Arizona city rules, season plan, dump routine. |
| [`details.html`](details.html) | Renders the markdown docs as web pages (`?doc=design`, `build`, `parking`, `readme`). |
| [`cad/box.scad`](cad/box.scad) | The box shell in OpenSCAD for CAD / STL export: `openscad -o build/box.stl cad/box.scad`. |
| [`docs/`](docs/) | Budget CSV, measurements. |

An earlier layout (v1, with the motorcycle in the box) and its 16 ft variant are archived on the [`archive-v1`](https://github.com/yeoldawesome/box-truck-build/tree/archive-v1) branch.

## Baseline dimensions

International built the 4200 as a cab-chassis; the box is an aftermarket body (Morgan, Supreme, etc.). Baseline is the **Morgan Gold Star GVSD97, 18 ft, 96″ wide** per Morgan's published spec sheet. The same body was sold at 79/85/91/103/109″ inside heights — check the body ID plate and measure (`docs/measurements.md`).

| Item | in | ft-in |
|---|---|---|
| Outside length | 221⅝ | 18′ 5⅝″ |
| Outside width | 96 | 8′ 0″ |
| Outside height (excl. longsills) | 103⅜ | 8′ 7⅜″ |
| Inside length | 215½ | 17′ 11½″ |
| Inside width | 92⅜ | 7′ 8⅜″ |
| Inside height | 97⅛ | 8′ 1⅛″ |
| Rear door opening (roll-up) | 88 × 91¼ | 7′ 4″ × 7′ 7¼″ |

Structure (assumed): two longsills on the 34″ chassis frame, 3″ crossmembers @ 12″ o.c., 1⅛″ hardwood deck. Edit `P` at the top of the model's script (and `cad/box.scad`) to match your box once measured.

## Shell build-up

| | Walls (sides + cab wall) | Ceiling | Floor |
|---|---|---|---|
| Framing | 2×3 studs @ 16″, top + bottom plate | 2×2 joists across @ 16″ | 2×4 sleepers on flat @ 16″ |
| Insulation | Owens Corning R-13 PINK batts (compressed into 2½″, ≈ R-10) | 1½″ foam | 1½″ FOAMULAR 250 XPS (R-7.5), with ENT-lined cable channels under the bed |
| Finish | American Pacific 4 × 8 Rustic Pine wall panels | White-oak fluted 4 × 8 panels | 23/32″ T&G Sturd-I-Floor, glued + screwed; 12 mil click vinyl plank in the aisle and rear |
| **Total** | **2-13/16″** | **1-13/16″** | **2-1/4″** |

Why 2×3 walls: a hole bored at stud centre sits 1¼″ from each face (NEC 300.4 clearance), with nail plates anyway. RV-classed builds fall under NEC Art. 551 / NFPA 1192 — confirm which applies.

No windows; the only side-wall openings are the Lippert 24 × 72 entry door (left) and the framed openings for the water heater and LP locker (right). The stock roll-up rear door stays.

## Chassis fit

The rear-axle position depends on the wheelbase; body-builder practice (NTEA) puts 60–70 % of the body ahead of the rear axle, i.e. ≈ 133–155″ back from the box front. The model uses 140″ (`axleX`) — **measure yours**. Grey (30 gal, outboard right) and black (40 gal, outboard left) tanks both end ≥ 6″ ahead of the duals, with bottoms above the frame-rail bottoms; hang them on steel angle + straps bolted to the crossmembers, never to the floor. Check where the fuel tank sits on the left rail before committing to the black tank position.

**Weight:** ≈ 16,500–18,000 lb on the road with the fresh tank full (details in [`DESIGN.md`](DESIGN.md#weight-estimate)). Check the GVWR and front-axle rating on the door-jamb sticker and weigh per axle at a CAT scale.
