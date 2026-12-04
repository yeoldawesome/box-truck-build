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
| Insulation | Owens Corning R-13 PINK kraft-faced, 15″ × 93″ batts (3½″, compressed into 2½″ — ≈ R-10 est.) | 1½″ polyiso (≈ R-8.4) | ¾″ polyiso (≈ R-4.2) |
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

Queen mattress (60″ × 80″, 10″ thick) turned sideways at the cab end — 80″ runs across the box, centred; the bed is 60″ deep.

| Item | Value |
|---|---|
| Platform | ¾″ ply on 2×4 joists @ 16″, 2×4 ledger on cab wall, 2×3 ledgers on side walls, doubled 2×6 header at the open edge (no posts) |
| Platform top | 42″ above finished floor |
| Headroom over mattress | ≈ 42″ |
| Under the bed | Systems bay (0–37″) + 5 clothes drawers + pull-out nightstand (37–60″) |

## Shore power

| Use | Part | Notes |
|---|---|---|
| Campground pedestal | Furrion 30 A inlet (F30INS / F30ITS), 30 A RV cord | 10/3 to MultiPlus-II AC-in through a 30 A breaker |
| House wall outlet | Camco PowerGrip dogbone 55163 (15 A male → 30 A female) | Set the MultiPlus input current limit to ≈ 12–15 A (VictronConnect) so it charges without tripping the house breaker |

The MultiPlus passes shore power through to all 120 V outlets and charges the 600 Ah bank at the same time.

## Plumbing

- **Supply:** exterior gravity/city fill (right wall) → 86 gal tank → Remco Aquajet → inline filter → ¾″ PEX cold trunk into the right-wall stud cavity (behind the paneling, room side of the insulation) → stub-outs to the shower valve and into the sink base. ½″ branches: cold to the Girard inlet and the shower valve; hot from the Girard to the shower valve and sink. Keep supply lines on the interior side of the insulation to avoid freezing.
- **Drains:** shower drain → P-trap inside the 7″ platform → down through the floor, then 1½″ ABS at ¼″/ft fall back past the rear axle to the 30 gal grey tank. Sink → P-trap + Oatey Sure-Vent air admittance valve in the sink base → through the floor → grey tank. 1½″ ABS. Grey dump valve at the tank's rear end.
- **Fittings:** PEX-A (Uponor/SharkBite) or PEX-B with crimp rings; ¾″ trunk keeps the 5.3 GPM pump from being choked.

## Heat

| Heater | Model | Output | Power | Location |
|---|---|---|---|---|
| Diesel (cabin air heat only — not plumbed to water) | Webasto Air Top 2000 STC 12 V diesel kit (P/N 5012557; successor model Air Top Pro 25) | 3,100–7,000 BTU/h | 1.25–2.45 A @ 12 V; 0.03–0.06 gal/h diesel | Kitchen base cabinet; exhaust + combustion air through floor; 60 mm duct to a toe-kick grille; fuel via standpipe in the truck's diesel tank (if gas engine: separate small tank) |
| Electric (shore power) | Heat Storm Phoenix HS-1500-PHX wall heater | 1500 W (≈ 5,200 BTU/h), 750 W low | 12.5 A @ 120 V — ≈ 130 A from the 12 V bank, so use on shore power or briefly | Left wall in the living area, dedicated 20 A outlet |

Install the Webasto per its manual: exhaust away from the entry door, window and A/C intake; add a CO detector.

## Fusing / distribution

All DC protection lives in one **DC fuse centre** on the cab wall above the fresh tank (reachable from the bed-front access). All 120 V lives in **one breaker panel** fed from the MultiPlus-II AC-out.

| Device | Protects | Fuse |
|---|---|---|
| Class-T fuse at battery positive | Whole bank / main cables | 400 A |
| Victron Lynx Distributor A (MEGA) | MultiPlus-II 12/3000 | 400 A (Victron spec) |
|  | **Dometic RTX 2000 A/C** (own fuse) | 80 A (supplied with Dometic harness 4450022959) |
|  | Blue Sea 5026 feed | 100 A (block max) |
| Victron Lynx Distributor B (MEGA) | MPPT 1, MPPT 2, Orion XS | per Victron manuals |
| Blue Sea 5026 12-circuit ATC block | **Fridge** (own fuse) | 20 A |
|  | **Webasto diesel heater** (own fuse) | 15 A (Webasto spec) |
|  | Water pump / Girard / toilet / lights bed / lights living / A/C control | 15 / 5 / 5 / 5 / 5 / 2 A |
| 120 V panel (one panel, all 120 V) | Main 30 A from MultiPlus AC-out; dedicated 20 A each: counter GFCI, cooktop, microwave, electric heater (12 AWG); general 15 A bed + garage (14 AWG) | — |

Note: one panel for all 120 V is fine; a single breaker for everything is not — 15/20 A outlets need branch breakers matched to their wire, and the microwave + 1500 W heater together (~21 A) would trip a single 20 A breaker.

## Viewer toggles

Labels are off by default; **Doors** hides the entry door and rear swing doors.

## Electrical runs

- **12 V lights:** fuse block → up the left wall cavity behind the bed → ceiling (in the 2×2 joist/foam layer) → two rows of pods. Bedroom circuit dimmer at the bed, living circuit dimmer by the entry door. 16 AWG is plenty (10 × 2.5 W ≈ 2 A).
- **12 V fridge:** dedicated fused run along the under-bed floor to the right wall.
- **120 V:** MultiPlus-II AC-out → sub-panel. Kitchen 20 A circuit crosses under the bed floor, then runs horizontally through bored 2×3 studs (centered = 1¼″ from each face) to the counter GFCIs and the microwave outlet. General 15 A circuit runs the left wall, jumping over the entry-door header, to the bed and garage outlets.

## Layout

Cab end: sideways **queen** bed with 6 clothes drawers + systems bay underneath. **Right side**, front to back: shower → 8 cu ft fridge (microwave above) → 54″ counter (sink under the window, induction cooktop) → toilet room in the rear corner. **Left side**: entry door right behind the bed, then a 42″ × 106″ lane for the Gold Wing loading through the rear swing doors. With the bike in, the walkway beside it is ≈ 11–19″.

## Toilet room

Rear-right corner, far from the bed: 33″ × 34″ inside, walls of 2×2 studs + 5/16″ pine both faces (2⅛″), 22″ × 78″ opening with a 24″ vinyl accordion door, full 94″ height.

| Item | Spec |
|---|---|
| Toilet | **Dometic 320** gravity-flush RV toilet, foot-pedal flush, ceramic elongated bowl — 22″ D × 19¾″ H × 14¾″ W, 11″ minimum rough-in |
| Water | ½″ PEX cold from the right-wall trunk to the toilet's water valve |
| Waste | 3″ flange straight down into a 30 gal holding tank (47½ × 24½ × 8, Elkhart Plastics EPI 4692) under the rear-right of the box; dump via a 3″ valve, grey tank tees in with its own 1½″ valve |
| Vent | 1½″ ABS black-tank vent up the right-wall cavity to a sidewall vent (keeps the roof clear for solar) |
| Check | Rear axle / spring hangers / bumper vs. the black tank position before buying |

## Under-bed layout## Under-bed layout (front to back)

| Zone (from cab wall) | Contents |
|---|---|
| 0–22″ | 86 gal fresh tank (center), Aquajet pump + fill (right); cab wall above tank: DC fuse centre + MultiPlus-II |
| 22–37″ | 6 × Battle Born in one row across; left wall: MPPTs, Orion XS, 120 V panel |
| 37–60″ | **Clothes drawers + nightstand**: top-left slot is a pull-out nightstand/table (¾″ ply top with lip, Accuride 9308E 22″ lock-in/lock-out slides, 20″ travel); 5 drawers (2 wide × 3 high, ≈ 26″ W × 22″ D × 9″ H) on Knape & Vogt KV8400 BRV22 22″ RV stay-close slides; 4″ toe-kick carries the Webasto hot-air duct to a floor grille. Right third (behind the shower) is a removable access panel. Back panel is removable for service access. |

Wiring and supply lines stay in the side-wall cavities or under the 52″ line, so nothing crosses the drawer box.

## Bill of materials

| System | Item | Model | Size (in) | Where |
|---|---|---|---|---|
| Water | Fresh tank, 86 gal | Elkhart Plastics EPI 0165W (RecPro RP-0165W) | 54¾ × 21¾ × 17¾ | Under bed, against cab wall |
| Water | Pump, 5.3 GPM / 65 psi, variable speed | Remco Aquajet 55AQUAJET-ARV | 10 × 4.84 × 4.55 | Under bed, beside tank |
| Water | Grey + black tanks, 30 gal each | Elkhart Plastics EPI 4692 (RecPro RP-4692) | 47½ × 24½ × 8 | Behind rear axle: grey between rails, black outboard right |
| Water | Water heater, tankless LP, 12 V controls | Girard GSWH-2 (2GWHAM) + door kit | 12½ × 12½ × 15½ | Kitchen sink base, right wall, 13″ × 13″ wall cut-out |
| Bath | One-piece shower, 84″ | Laurel Mountain Sawatch LM3632ASH (Lowe's) | 36 × 32 × 84 | Right wall next to bed, 7″ trap platform |
| Kitchen | 12 V fridge, 8 cu ft | Dometic DMC4081 | 23.62 W × 27.48 D × 53.54 H | Right side, behind shower; microwave cubby above |
| Kitchen | Countertop | IKEA KARLBY oak, cut to 54″ | 54 × 25⅝ × 1½ | Sink under the window + induction cooktop |
| Kitchen | Upper cabinets | IKEA SEKTION 24×15×15 (over microwave cubby) + 36×15×30 + 18×15×30 | 78″ run | Flush to ceiling from over the fridge to the counter end; add RV positive latches |
| Kitchen | Microwave, 0.7 cu ft, 700 W, 120 V | Danby DDMW007501G1 (under-cabinet kit incl.) | 18 × 12.5 × 10.5 | On a shelf in the cubby over the fridge |
| Openings | Windows (×2) | 30″ × 20″ RV horizontal slider, clear glass (Lippert / AP Products) | 30 × 20 rough opening | Right wall over sink; left wall over bed. Order clamp ring for total wall thickness or build a framed return |
| Openings | Rear doors | Double swing-out doors replacing the roll-up — body-shop rear-frame swap (Morgan/Supreme-style swing door frame, Powerbrace lock rods) | 88 × 91¼ opening | Removing the roll-up track frees ≈ 6″ of ceiling at the rear |
| Openings | Entry door with screen | Lippert 24″ × 72″ radius entry door (V000381467) | 24 × 72 rough opening | Left wall near the rear (182–206″), opens into the bike lane, so it stays usable with the bike loaded. Needs header in box wall + entry steps |
| 12 V | Ceiling lights (×10) | Acegoo 2.75″ recessed LED, 12 V, 2.5 W, dimmable | 2¼″ cutout, 0.62″ deep | Two rows; bedroom (4) + living (6) circuits, each on a 12 V dimmer |
| 12 V | DC fuse block | Blue Sea Systems 5026 (12 circuits + neg bus) | 6½ × 3 5/16 × 1½ | Left wall under bed |
| 120 V | Breaker sub-panel off MultiPlus AC-out | small load center (e.g. Square D QO), 30 A main; 20 A counter GFCI, 20 A cooktop, 20 A microwave, 20 A heater, 15 A general | — | Left wall under bed |
| 120 V | Outlets (×5) | 20 A GFCI at counter (×2) + duplex (microwave, bed, garage) | shallow boxes (≤ 2¼″) for 2×3 walls | See model |
| 12 V | Batteries, 6 × 100 Ah (600 Ah / 7.7 kWh) | Battle Born BB10012 | 12.76 × 6.86 × 8.95 ea | Under bed, left |
| 12 V | Inverter/charger 3000 VA | Victron MultiPlus-II 12/3000/120-50 | 22.8 × 10.9 × 5.8 | Under bed, left wall |
| 12 V | Solar charge controllers (2) | Victron SmartSolar MPPT 150/60-MC4 | ≈ 9.8 × 8.4 × 4.0 | Under bed, left wall |
| 12 V | Alternator charger 50 A | Victron Orion XS 12/12-50 | 5.4 × 4.85 × 1.6 | Under bed, left wall |
| Roof | Solar, 5 × 400 W (2,000 W) | Renogy 400 W N-type bifacial (RSP400DCT) | 69.9 × 34.7 × 1.4 ea | Roof, crosswise |
| Roof | 12 V A/C, 6,824 BTU | Dometic CoolAir RTX 2000 12 V + wiring kit 4450022959 + install kit 9100300152 | 33.86 × 25.4 × 12.1 | Roof, mid-length; 14.5″ × 15.5″ opening |
| Bath | Gravity-flush RV toilet | Dometic 320 | 22 D × 19¾ H × 14¾ W | Toilet room, rear right, over a 30 gal black tank |
| Garage | Motorcycle | 2003 Honda Gold Wing GL1800 | 103.7 × 37.2 × 57.2, ≈ 900 lb wet | 42″ left lane from the rear doors forward; bolt-down chock on floor E-track + D-rings. |
| Kitchen | Induction cooktop, 2 burners front/back, 120 V 15 A | True Induction TI-2BN | 15 W × 23 D, cutout 14¼ × 22 | Counter between sink and microwave; plugs into a receptacle in the base cabinet |
| 12 V | Alternator charging | Victron Orion XS 12/12-50 (already listed) + 4 AWG from the truck starter battery, fused at the battery | — | Cable runs under the box, up the left wall to the Orion, Orion → Lynx B |

### Power budget (rough)

| Load | Avg draw | Hours | Ah/day |
|---|---|---|---|
| RTX 2000 A/C (Eco ≈ 19 A) | 19–30 A | 10 (night) | 190–300 |
| DMC4101 fridge (13 A max, cycling) | ≈ 4 A | 24 | ≈ 100 |
| Pump, lights, fans, water heater, phones | — | — | ≈ 50 |
| **Total** | | | **≈ 340–450 of 600 Ah** |

2,000 W of solar ≈ 400–600 Ah/day in good sun; Orion XS adds up to 50 A while driving.

### Still needed (not modeled)

Propane tank + regulator in a vented exterior locker; Victron Lynx Distributor/SmartShunt + Class-T fuse; water filter; tank heating pads for winter; roof vent fan; motorcycle carrier for the Gold Wing (≈ 900 lb — beyond most hitch carriers; would need a frame-mounted lift rated for it). **Check the truck's GVWR door sticker:** water (≈ 720 lb) + batteries/build add up fast. LP and 120 V work to NFPA 1192 / NEC 551.

## Roadmap

- [ ] Measure the actual box and update parameters
- [ ] Insulation / framing layers (wall build-up eats interior width)
- [ ] Openings: windows, side entry door, roof vents/fan
- [x] Bed platform
- [ ] Interior layout: kitchen, bath, storage
- [x] Water, 12 V, solar, A/C placement
- [ ] Rear wall / door, ramp, propane locker

## Chassis fit (tanks vs. wheels, frame, diesel supply)

Rear-axle position depends on the wheelbase; body-builder practice (NTEA) puts 60–70 % of the body ahead of the rear axle, i.e. ≈ 133–155″ back from the box front on this 221½″ box. The model uses 140″ (`axleX`) — **measure yours**.

- Duals (11R22.5, ≈ 41.6″ dia) then end ≈ 161″ from the box front, leaving ≈ 55″ behind them. 63″ tanks don't fit, so both holding tanks are **Elkhart Plastics EPI 4692, 30 gal, 47½ × 24½ × 8** (RecPro RP-4692), starting ≈ 169″:
  - **Black:** outboard of the right rail, top tight under the floor crossmembers; the Dometic 320 flange drops straight in (no elbows), centred in a crossmember bay.
  - **Grey:** between the frame rails (no driveshaft behind the axle), top just under the drain run.
- Tank bottoms stay above the frame-rail bottoms → no loss of ground clearance/departure angle. Hang each on steel straps/angle bolted to the crossmembers (never to the floor), with rubber isolators.
- **Drains "down with the frame":** shower and sink drop through the floor, cross over the box longsill inside a crossmember bay (just under the floor), then run aft *between* the longsills, above the frame rails and driveshaft, at ¼″/ft to the grey tank. Nothing is drilled through a frame rail.
- **Dump:** 3″ knife valve on the black tank exits curb side; grey's 1½″ valve tees in under the right rail → one bayonet.
- Winter: exposed tanks need 12 V tank-heater pads or skirting.
- **Diesel heater fuel:** Webasto standpipe in the truck's own tank (left rail behind the cab) → DP42 pump on the rail → 2 mm line to the heater. The standpipe stops short of the tank bottom, so the heater quits before the engine runs dry.

## Toilet room storage

Wall cabinet over the toilet: 12″ deep, full room width (≈ 32″), 50″ above the floor to the ceiling, 2 doors + 1 shelf; open TP/towel shelf at 40″ along the back wall.

## 120 V circuits

| Breaker | Load | Wire |
|---|---|---|
| 30 A main | MultiPlus-II AC-out | 10 AWG |
| 20 A | Counter GFCI ×2 | 12 AWG |
| 20 A | Induction cooktop (dedicated) | 12 AWG |
| 20 A | Microwave (dedicated) | 12 AWG |
| 20 A | Heat Storm heater (dedicated) | 12 AWG |
| 15 A | General: bed + garage outlets | 14 AWG |

Off-grid the MultiPlus-II 3000 (≈ 2,400 W continuous) can't run cooktop + heater + microwave together: use one big load at a time on the inverter.
