# Box Truck Tiny Home

3D model of the 18 ft cargo box on a 2003 International 4200, as the base for a tiny-home conversion. Box only — no cab or chassis.

**Main design: v2** — [3D model](https://yeoldawesome.github.io/box-truck-build/) · [notes](V2.md) · [build plan + cut list](BUILD_V2.md) · [budget](docs/Box%20Truck%20Budget%20v2.csv) · [parking plan](PARKING.md) (≈ $16,350–19,450). The rest of this README describes v1 (bike layout, `v1.html`), which v2 reuses for the shell and power system.

## Contents

| Path | What |
|---|---|
| `BUILD.md` | Build instructions: order of work, opening positions, full cut list (shown by `details.html?doc=build`). |
| `bay.html` | Detailed 3D guide to the under-bed systems bay: every battery, fuse, controller and cable, tap for spec — the viewer's **Under-bed systems →** button. |
| `v2.html`, `V2.md` | **18 ft v2**: same parts re-organised — 48 × 32 wet bath with a plumbed Dometic 310 + 40 gal black tank (no bath sink), desk where the pantry was, lowered bed with cabinets over the head, side bench + table, wardrobe by the entry door, no bike (≈ $17,200–20,450) (budget: `budget.html?v=2`, `docs/Box Truck Budget v2.csv`) |
| `bay2.html` | v2 under-bed systems bay: same gear as `bay.html` with v2's front (one drawer + crawl door, fixed face behind the wet bath, right-hand storage door) |
| `PARKING.md` | Parking plan: free/cheap overnight spots (BLM, LTVA, Walmart, truck stops, rest areas, malls), Arizona city rules, season plan, dump routine — `details.html?doc=parking` |
| `schematic2.html` | **v2 electrical one-line schematic**: fuse board aft of the batteries, 10 outlets, bed + living dimmers, head-cabinet LED strip, MaxxFan |
| `BUILD_V2.md` | **v2 full build plan + cut list** (wet bath, side bench + table, wardrobe, bench lights), standalone — `details.html?doc=build2` |
| `v16.html`, `bay16.html`, `V16.md` | **16 ft box truck version**: queen bed, 32 × 24 RV shower, 66″ counter, 4 panels — 3D model, under-bed bay, and what changes (budget: `budget.html?v=16`, `docs/Box Truck Budget 16ft.csv`) |
| `schematic.html` | 2D one-line electrical schematic: solar, battery bank, fuses, 12 V and 120 V circuits with ratings and wire gauges. |
| `details.html` | Renders this README as a web page — the viewer's **Project details →** button. |
| `budget.html` | Budget breakdown page (reads the CSV; filter, category subtotals, download) — linked from the viewer's **Budget breakdown →** button. |
| `index.html` | **Main model = v2** (wet bath, side bench, wardrobe, no windows). GitHub Pages entry, so https://yeoldawesome.github.io/box-truck-build/ opens v2. Same file as `v2.html`. |
| `v1.html` | v1 (bike layout), generated from `viewer/index.html` with its links pointed back at v2. |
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

Built inward from the box's existing liner. All framing 16″ o.c. Rear roll-up door kept (cheapest); the top of both side walls is left clear for its ceiling tracks over the rear ≈ 93″, and the kitchen uppers sit under it.

| | Walls (sides + cab wall) | Ceiling | Floor |
|---|---|---|---|
| Framing | 2×3 studs, vertical, top + bottom plate | 2×2 joists across | 2×4 sleepers on flat (1½″) |
| Insulation | Owens Corning R-13 PINK kraft-faced, 15″ × 93″ batts (3½″, compressed into 2½″ — ≈ R-10 est.) | 1½″ polyiso (≈ R-8.4) | 1½″ Owens Corning FOAMULAR 250 XPS (R-7.5; moisture-proof, 25 psi — carries the bike) |
| Finish | 5/16″ knotty pine T&G, vertical | 5/16″ knotty pine T&G, lengthwise | 23/32″ T&G Douglas-fir Sturd-I-Floor (glued + screwed to sleepers); 12 mil click vinyl plank (Highland Lake) over the living floor |
| **Total** | **2-13/16″** | **1-13/16″** | **2-1/4″** |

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

King mattress (76″ × 80″, 10″ thick) turned sideways at the cab end — 80″ runs across the box, centred; the bed is 76″ deep.

| Item | Value |
|---|---|
| Platform | ¾″ ply on 2×4 joists @ 16″, 2×4 ledger on cab wall, 2×3 ledgers on side walls, doubled 2×6 header at the open edge (no posts) |
| Platform top | 42″ above finished floor |
| Headroom over mattress | ≈ 42″ |
| Under the bed | Systems bay (0–37″) + 2 clothes drawers, a pull-out nightstand and a hinged storage door into a deep corner bin (37–76″) |

## Shore power

| Use | Part | Notes |
|---|---|---|
| Campground pedestal | Furrion 30 A inlet (F30INS / F30ITS), 30 A RV cord | 10/3 to inverter charger AC-in through a 30 A breaker |
| House wall outlet | Camco PowerGrip dogbone 55163 (15 A male → 30 A female) | Set the inverter charger's charge current low (≈ 15–20 A) on a house outlet (LiTime setting; was VictronConnect) so it charges without tripping the house breaker |

The inverter charger passes shore power through to all 120 V outlets and charges the 840 Ah bank (45 A max — solar does most of the charging) at the same time.

## Plumbing

- **Supply:** exterior gravity/city fill (right wall) → 100 gal tank → Remco Aquajet → inline filter → ¾″ PEX cold trunk into the right-wall stud cavity (behind the paneling, room side of the insulation) → stub-outs to the shower valve and into the sink base. ½″ branches: cold to the Girard inlet and the shower valve; hot from the Girard to the shower valve and sink. Keep supply lines on the interior side of the insulation to avoid freezing.
- **Drains:** the 30 gal grey tank sits directly under the shower. Shower → P-trap inside the 7″ platform → straight down into the tank. Sink → P-trap + Oatey Sure-Vent AAV → forward along the base toe-kick, under the fridge (on a 3″ plinth) → wye into the shower drain inside the platform, ¼″/ft fall.
- **Fittings:** PEX-A (Uponor/SharkBite) or PEX-B with crimp rings; ¾″ trunk keeps the 5.3 GPM pump from being choked.

## Heat

| Heater | Model | Output | Power | Location |
|---|---|---|---|---|
| Heat pump | Pioneer Quantum Ultra 9,000 BTU mini split (heating mode) | ≈ 750 W max via the inverter | Only heat source; the Quantum Ultra is a low-ambient model, but output falls in hard cold — on shore power when below freezing if possible; see note real cold |


## Fusing / distribution

DC protection lives in one **fuse centre** on the cab wall above the fresh tank; 120 V lives in **one breaker panel** on the left wall in the systems bay. To reach them, open the storage door under the bed and crawl through — the bin has no back wall (≈ 28″ clear over the batteries, which have a ¾″ ply lid over the terminals, ≈ 20″ over the tank).

| Cab-wall fuse centre | Device |
|---|---|
| Top row (y 31–34″) | Class-T 400 A → **manual main battery switch** (Blue Sea m-Series on/off) → LiTime 500 A battery-monitor shunt |
| Lower row (y 22–29″) | + bus bar (Blue Sea 600 A PowerBar) with 5 MEGA fuse holders, − bus bar (Blue Sea 600 A PowerBar), Blue Sea 5026 fuse block |

**Main shut-off:** a plain manual on/off battery switch right after the Class-T fuse at the cab-wall fuse centre. Off = every DC load and the inverter. Solar feeds the + bus bar through its own MEGA fuses — open the PV breakers too when servicing.

**Bed-frame display:** LiTime 500 A battery monitor screen (≈ 2.7″ square, approx.) on the front of the bed header beside the nightstand — battery %, volts, amps, watts, time-to-go. Its cable runs from the shunt at the fuse centre, under the platform, to the header.

| Device | Protects | Fuse |
|---|---|---|
| Class-T fuse at battery positive | Whole bank / main cables | 400 A |
| + bus bar, MEGA holder | inverter charger | 400 A |
|  | Blue Sea 5026 feed | 100 A (block max) |
| + bus bar, MEGA holders | MPPT 1, MPPT 2, MPPT 3 | 60 / 60 / 40 A |
|  | Water pump / Girard / lights bed / lights living / battery monitor | 15 / 5 / 5 / 5 / 1 A |
| 120 V panel (one panel, all 120 V) | Main 30 A from inverter charger AC-out; dedicated 20 A each: kitchen counter GFCI, cooktop, microwave, **left counter GFCI** (12 AWG); **mini split 15 A** (14 AWG); general 15 A bed + TV + fridge (14 AWG); 1 spare space | — |

Note: one panel for all 120 V is fine; a single breaker for everything is not — 15/20 A outlets need branch breakers matched to their wire, and the microwave + 1500 W heater together (~21 A) would trip a single 20 A breaker.

## Viewer toggles

Labels are off by default; **Doors** hides the entry door and the roll-up door; **Door open** shows the roll-up stowed on its ceiling tracks.

## Electrical runs

**Wall wiring practice** (shown in the model):
- Bore ¾″–1″ holes at stud centre (1¼″ from each face of a 2×3) and add a **16 ga steel nail plate** on the stud face at every crossing anyway — paneling nails/screws and vibration are the usual way a cable gets nicked in a vehicle.
- 120 V (NM-B 12/2 or 14/2) runs low (≈ 10–22″), 12 V runs high (≈ 35″+ and in the ceiling) — separate holes, never bundled together.
- Staple/strap within 12″ of every box and every ≤ 4½ ft; leave a small service loop at each box; use shallow (≤ 2¼″) old-work or RV boxes.
- Rubber grommets wherever a cable passes through metal (box skin, cab wall posts); cable glands at the shore-power inlet.
- Ceiling: lights run in channels cut in the 1½″ foam between joists — not through the 2×2 joists.
- Photograph every wall with a tape measure in frame before paneling.

- **12 V lights:** fuse block → cab-wall cavity → left-wall cavity → a run just under the top plate (bedroom circuit 4″ down, living circuit 6″ down) → at each pod, up through the top plate and across the ceiling *between* two joists in a channel cut in the foam → pods. Nothing crosses a joist and nothing is exposed. Bed dimmer at the bed, living dimmer by the entry door. 16 AWG
- **A/C:** 120 V mini split on its own 15 A breaker → through the cab-wall cavity → up to the indoor head over the bed.
- **Fridge (120 V):** plugs into a dedicated outlet behind it on the 15 A general circuit, so it runs off the inverter (on 24/7 anyway for the mini split).
- **120 V:** inverter charger AC-out → sub-panel. Kitchen 20 A circuit crosses under the bed floor, then runs horizontally through bored 2×3 studs (centered = 1¼″ from each face) to the counter GFCIs and the microwave outlet. General 15 A circuit feeds the bed outlet, then crosses under the bed floor to the TV outlet and runs on along the right-wall cavity (behind the shower) to the fridge outlet. **Left counter 20 A** circuit runs low in the left-wall cavity from the panel aft to the left cabinets, up to a GFCI 45″ up between the lower top (34¼″) and the uppers (57½″), then through the studs at ≈ 41″ to a second receptacle on the GFCI's LOAD side.

## Floor and sealing

**Order of work:** seal → sleepers + XPS → subfloor → walls/ceiling framing + insulation → wiring → paneling.

| Step | Product | Where |
|---|---|---|
| Seal skin seams | Sikaflex-221 polyurethane sealant | Every interior joint: deck-to-wall, wall-to-roof, cab-wall corners, rear frame, rivet lines that weep. Outside: Eternabond tape over roof seams/rail joints. |
| Seal penetrations | Sikaflex-221 + Great Stuff Window & Door foam | Window/door frames, vents, mini-split line-set hole, shore inlet, Girard door, drain/fill holes |
| Air-seal foam | Foil tape on XPS/polyiso seams; low-expansion foam at edges | Floor, ceiling |

## Layout

Cab end: sideways **king** bed with 2 clothes drawers, a pull-out nightstand, a storage door into a deep corner bin and a systems bay underneath. **Right side**, front to back: shower (grey tank below) → 10 cu ft fridge on a 3″ plinth (microwave above) → 72″ counter to the rear doors (sink under the window, induction cooktop, toilet drawer in the last 18″ bay — the counter over it is prep space). **Centre**: the Gold Wing lane, 49″ between the counter front and two **12″-deep left-wall cabinets** (2 × Hampton Bay 36 × 12 × 30 wall cabinets on a 3½″ plinth, ply top at 34¼″, plus 2 matching uppers above, tops in line with the kitchen uppers, LED strip under them) — ≈ 6″ each side of the 37.2″ bike, lane centre ≈ 7″ left of the box centre. The cabinets start 26″ aft of the bed so the drawers and nightstand still open, and stop 8″ short of the entry door. Two 20 A GFCI-protected **outlets** sit at 45″ on the left wall between the left lowers and uppers (kettle, toaster, bike charger). A 48″ × 14″ shatterproof acrylic **mirror** goes on the left wall in the 26″ gap between the bed and the cabinets, facing the shower, with a 12 V sconce above it. With the bike in, there's no walkway past it, and the toilet drawer can't slide out. Entry door near the rear, opening beside the bike's rear wheel.

## Toilet (no plumbing)

**Thetford Porta Potti 565E** cassette toilet — 17.6″ H × 15.2″ W × 17.7″ D, 4 gal flush water, 5.5 gal waste tank, battery (6 × AA) electric flush, ≈ $190. Lives on a pull-out tray in the last 18″ bay of the kitchen base, at the rear end away from the cooktop:

| Item | Spec |
|---|---|
| Tray | ¾″ ply with 2½″ lips, on **Accuride 3608** 22″ lock-in/lock-out slides; fold-down leg under the drawer front carries the load when it's out |
| Front | Full-height cabinet front matching the kitchen; toilet slides 20″ into the aisle and is used in place (seat ≈ 19″) |
| Emptying | Waste cassette unclips and carries out to an RV dump / toilet; no black tank, vent, flange or supply line |

## Under-bed layout## Under-bed layout (front to back)

| Zone (from cab wall) | Contents |
|---|---|
| 0–26″ | 100 gal fresh tank (centered); Aquajet pump beside it, curb side, fill (right); cab wall: inverter charger |
| 22–37″ | 3 × LiTime 280 Ah across the box under a ¾″ ply lid; left wall: MPPTs, 120 V breaker panel |
| 37–76″ | **Head-side column** (street side): 2 clothes drawers (≈ 26″ W × 22″ D × 9″ H) on Knape & Vogt KV8400 BRV22 22″ RV stay-close slides + top slot = pull-out nightstand/table (¾″ ply top with lip, Accuride 3608 22″ lock-in/lock-out slides, 20″ travel). **Shower-side column**: full-height hinged door (≈ 26″ × 31″, piano hinge + RV push-latch) into one open bin ≈ 59″ wide × 39″ deep × 31″ high — back to the systems-bay wall at 37″ and across into the corner behind the shower. |

Wiring and supply lines stay in the side-wall cavities or under the 52″ line, so nothing crosses the drawer box.

## Bill of materials

| System | Item | Model | Size (in) | Where |
|---|---|---|---|---|
| Water | Fresh tank, 100 gal | Class A Customs T-10000 (≈ $229, Amazon) | 50 × 26 × 18 (rectangular) | Under bed against the cab wall, 50″ side across the box, centred; cleats + straps. Battery row moved back to 27″. Replaces the discontinued EPI 0165W |
| Water | Pump, 5.3 GPM / 65 psi, variable speed | Remco Aquajet 55AQUAJET-ARV | 10 × 4.84 × 4.55 | Under bed, beside tank |
| Water | Filter **in** (fill) | Camco TastePURE 40043 KDF/carbon hose filter ($23.38, Home Depot) | ≈ 10 long | On the end of the drinking-water hose every fill — keeps grit/chlorine out of the tank |
| Water | Filter, whole system (after pump) | Culligan HF-150A 10″ housing ($22.89, Home Depot) + P5 5 µm cartridges | ≈ 4.6 dia × 12.5 | Systems bay floor beside the pump, ball valve each side; every tap gets sediment-filtered water |
| Water | Filter **out** (drinking) | Waterdrop 10UA under-sink, RF10 cartridge ($44.99, Walmart) | 3.6 × 3.85 × 12.3 | Sink base, front-left, on the faucet cold line — chlorine, taste, lead |
| Water | Grey tank, 30 gal | Elkhart Plastics EPI 4692 (RecPro RP-4692) | 47½ × 24½ × 8 | Under the shower, outboard of the right frame rail, ≥ 6″ ahead of the rear duals |
| Water | Water heater, tankless LP, 12 V controls | Girard GSWH-2 (2GWHAM) + door kit | 12½ × 12½ × 15½ | Kitchen sink base, right wall, 13″ × 13″ wall cut-out |
| Bath | One-piece shower, stock | Aquatic Everyday AcrylX AX3232SH-WP (Home Depot, $639) | 32 × 32 × 72 | Right wall next to bed, boxed in like a closet and **full height for a 6′3″ user**: the stall's walls stop ≈ 70½″ above its pan, so the walls and ceiling above it are lined with white FRP, the opening runs to the ceiling (≈ 81″ clear above the pan), and a 12″ Glacier Bay rain head hangs ≈ 3″ below the ceiling on a drop-ear elbow — its face ≈ 81″ above the pan, ≈ 6″ over your head. Outside: floor-to-ceiling pine end walls, pine kick over the 7″ trap platform, 1×3 casing + crown, rod + full-height curtain. Ships as one piece — fits through the 88″ roll-up door |
| Kitchen | 120 V fridge, 10 cu ft top freezer (7.42 + 2.42) | Galanz GLR10TS5F (≈ $480–528, Home Depot) | 23.6 W × 25.7 D × 59.7 H | Right side behind the shower on a 3″ plinth; microwave cubby above |
| Kitchen | Countertop | IKEA KARLBY oak (98⅜″ slab), cut to 72″ | 72 × 25⅝ × 1½ | Sink under the window + induction cooktop + toilet bay (prep on top) |
| Kitchen | Upper cabinets | IKEA SEKTION Veddinge white: 36×15×20 ($156) + 2 × 18×15×20 ($87) on an 84″ suspension rail ($20) | 72″ run, 20″ tall | Over the counter, tops 1½″ below the stowed roll-up door; ply microwave cubby over the fridge; screw each cabinet back into blocking too + RV positive latches |
| Kitchen | Microwave, 0.7 cu ft, 700 W, 120 V | Danby DDMW007501G1 (under-cabinet kit incl.) | 18 × 12.5 × 10.5 | On a shelf in the cubby over the fridge |
| Openings | Windows (×2) | 30″ × 20″ RV horizontal slider, clear glass (Lippert / AP Products) | 30 × 20 rough opening | Right wall over sink; left wall over bed. Order clamp ring for total wall thickness or build a framed return |
| Openings | Rear door | **Stock roll-up kept.** Open, it stows on side tracks ≈ 1–5″ under the ceiling for ≈ 93″ forward — so no wall framing/insulation in that strip, no ceiling lights there, and the kitchen uppers are 20″ boxes with tops 1½″ below the stowed door. Add a removable foam-board panel inside it for Arizona heat. | 88 × 91¼ opening | Rear |
| Openings | Entry door with screen | Lippert 24″ × 72″ radius entry door (V000381467) | 24 × 72 rough opening | Left wall near the rear (182–206″), opens into the bike lane, so it stays usable with the bike loaded. Needs header in box wall + entry steps |
| 12 V | Ceiling lights (×10) | Acegoo 2.75″ recessed LED, 12 V, 2.5 W, dimmable | 2¼″ cutout, 0.62″ deep | Two rows; bedroom (4) + living (6) circuits, each on a 12 V dimmer |
| 12 V | DC fuse block | Blue Sea Systems 5026 (12 circuits + neg bus) | 6½ × 3 5/16 × 1½ | Cab wall (fuse centre) |
| 120 V | Breaker panel off inverter charger AC-out | Square D QO816L100DS 8-space ($69.98, Home Depot): 30 A main; 20 A kitchen counter GFCI, 20 A cooktop, 20 A microwave, 20 A left counter GFCI, 15 A mini split, 15 A general; 1 spare | ≈ 10 × 12.7 × 3.75 | Left wall, systems bay |
| 120 V | Outlets (×9) | 20 A GFCI at the kitchen counter (×2) and the left counter (1 GFCI + 1 protected duplex); duplex for cooktop, microwave, bed, TV at the foot of the bed, fridge | Carlon B122A new-work boxes (2¼″ deep fits a 2×3 wall) | See model |
| 12 V | Batteries, 3 × 280 Ah (840 Ah / 10.75 kWh) | LiTime 12V 280Ah Plus (200 A BMS, low-temp cut-off) | 20.55 × 9.45 × 8.58 ea | Under bed, behind the tank |
| 12 V | Inverter charger 3000 W | LiTime 3000 W 12 V pure-sine inverter charger (5–45 A charger, auto transfer) | 16.54 × 7.28 × 7.09 | Under bed, cab wall |
| 12 V | Solar charge controllers (3) | 2 × EPEver Tracer 6415AN, 150 V / 60 A (rated 750 W each at 12 V) + 1 × EPEver Tracer 4210AN, 100 V / 40 A (5th panel) | 13.39 × 9.29 × 4.69 | Under bed, left wall |
| Roof | Solar, 5 × ≈400 W **used** (≈ 2,000 W) | Facebook Marketplace / Craigslist 72-cell or 108-half-cell residential panels; check for cracks, browned cells, burnt junction boxes; test Voc/Isc in sun before paying | ≈ 79 × 40 × 1.4 ea (varies) | 2 × 2 on Z-brackets/rails; wire 2 in series per EPEver 6415AN (≈ 100 V cold Voc, under its 150 V limit) |
| A/C | Ductless mini split heat pump, 9,000 BTU, 23 SEER2, 115 V | Pioneer Quantum Ultra 9,000 BTU (WYT009ALSI24RL), ≈ $1,008–1,098 | head 32¼ W × 12 H × 7⅝ D; condenser 31⅞ W × 21⅝ H × 12 D | Head high on the cab wall over the bed; condenser on a steel bracket on the box front above the cab roof; line set through the cab wall. Needs a vacuum + charge check by an HVAC tech. |
| 12 V | Main battery switch | Blue Sea m-Series manual on/off (≈ 300 A continuous class) | — | Cab-wall fuse centre |
| 12 V | Bus bars | 2 × Blue Sea 600 A PowerBar + 5 MEGA fuse holders | — | Cab-wall fuse centre |
| 12 V | Battery monitor | LiTime 500 A battery monitor with shunt | screen ≈ 2.7″ (approx.) | Bed-frame header; shunt at the cab-wall fuse centre |
| Bath | Cassette toilet (no plumbing) | Thetford Porta Potti 565E | 17.6 H × 15.2 W × 17.7 D | Pull-out tray in the rear counter bay |
| Garage | Motorcycle | 2003 Honda Gold Wing GL1800 | 103.7 × 37.2 × 57.2, ≈ 900 lb wet | Centre lane (49″ between counter and 12″ left cabinets) from the rear doors forward; bolt-down chock on floor E-track + D-rings. |
| Kitchen | Induction cooktop, 2 burners front/back, 120 V 15 A | True Induction TI-2BN | 15 W × 23 D, cutout 14¼ × 22 | Counter between sink and microwave; plugs into a receptacle in the base cabinet |

### Power budget (rough)

| Load | Avg draw | Hours | Ah/day |
|---|---|---|---|
| 9k 23 SEER2 mini split via inverter (≈ 250–450 W avg — estimate) | ≈ 25–40 A | 10 (night) | 250–400 |
| …same, with the **bed curtain closed** (cooling only the ≈ 195 cu ft bed nook — estimate) | ≈ 15–25 A | 10 | 150–250 |
| Galanz 120 V fridge via inverter (≈ 292 kWh/yr rated, hot box + inverter loss — estimate) | ≈ 3.5–4.5 A | 24 | ≈ 85–110 |
| Inverter idle (on 24/7 for the fridge + mini split, ≈ 20–30 W — estimate) | ≈ 1.7–2.5 A | 24 | ≈ 40–60 |
| Pump, lights, fans, water heater, phones | — | — | ≈ 50 |
| **Total** | | | **≈ 425–620 Ah on a hot Arizona night cooling the whole box; ≈ 325–470 with the bed curtain closed; ≈ 175–220 without A/C** |

≈ 2,000 W of used solar ≈ 380–600 Ah/day in good sun (used panels often make ~10–15 % under their label); no alternator charging (removed to save cost) — top up on shore power if you get a run of cloudy days.

### Still needed (not modeled)

Propane: 20 lb cylinder + two-stage regulator in a **sealed locker in the sink base** (right of the sink drain, under the cooktop) — vapour-tight to the cabin, opened only from outside through a gasketed door in the right wall, vented through its floor to outside; ⅜″ LP line through a sealed bulkhead to the Girard, about 1 ft away; LP/CO detector low in the cabin; bus bars + Class-T fuse; water filter; tank heating pads for winter; roof vent fan; motorcycle carrier for the Gold Wing (≈ 900 lb — beyond most hitch carriers; would need a frame-mounted lift rated for it). **Check the truck's GVWR door sticker:** water (≈ 720 lb) + batteries/build add up fast. LP and 120 V work to NFPA 1192 / NEC 551.

## Roadmap

- [ ] Measure the actual box and update parameters
- [ ] Insulation / framing layers (wall build-up eats interior width)
- [ ] Openings: windows, side entry door, roof vents/fan
- [x] Bed platform
- [ ] Interior layout: kitchen, bath, storage
- [x] Water, 12 V, solar, A/C placement
- [ ] Rear wall / door, ramp

## Chassis fit (tanks vs. wheels, frame)

Rear-axle position depends on the wheelbase; body-builder practice (NTEA) puts 60–70 % of the body ahead of the rear axle, i.e. ≈ 133–155″ back from the box front on this 221½″ box. The model uses 140″ (`axleX`) — **measure yours**.

- Duals (11R22.5, ≈ 41.6″ dia) then end ≈ 161″ from the box front, leaving ≈ 55″ behind them. The grey tank is **Elkhart Plastics EPI 4692, 30 gal, 47½ × 24½ × 8** (RecPro RP-4692), starting ≈ 169″:
  - **Grey:** directly under the shower, outboard of the right rail, ending ≥ 6″ ahead of the duals' front edge (at the 140″ estimate). If your axle measures further forward than ≈ 133″, shorten the tank or slide it toward the cab under the bed.
- Tank bottoms stay above the frame-rail bottoms → no loss of ground clearance/departure angle. Hang each on steel straps/angle bolted to the crossmembers (never to the floor), with rubber isolators.
- **Drains:** both reach the tank above the floor (shower platform / toe-kick / fridge plinth) and drop once into it — no runs under the floor, nothing through the frame.
- **Dump:** grey's 1½″ valve at the tank's rear corner → 3″ bayonet on the curb side, just ahead of the rear wheels.
- Winter: exposed tanks need 12 V tank-heater pads or skirting.


## 120 V circuits

| Breaker | Load | Wire |
|---|---|---|
| 30 A main | inverter charger AC-out | 10 AWG |
| 20 A | Counter GFCI ×2 | 12 AWG |
| 20 A | Induction cooktop (dedicated) | 12 AWG |
| 20 A | Microwave (dedicated) | 12 AWG |
| 20 A | Left counter GFCI + 1 protected duplex (bike side, 45″ up between lowers and uppers — kettle, toaster, coffee, bike charger) | 12 AWG |
| 15 A | General: bed, TV (foot of bed, right wall, 67″ up), fridge (behind it, 6″ up) | 14 AWG |

Off-grid the 3000 W inverter can't run the cooktop, microwave and mini split all at once: use one big load at a time on the inverter.

## Bed curtain (night cooling)

Insulated thermal curtain on a ceiling track along the bed's front edge, from the platform top to the ceiling, wall to wall (≈ 87″ × 51″). Closed at night it turns the bed into a ≈ 195 cu ft nook — about a fifth of the box, with the uninsulated roll-up door and the kitchen outside it — and the mini split head (already on the cab wall over the bed) only has to cool that. Tips: magnetic strips where it meets each wall, a weighted hem lying on the mattress edge, set the mini split to a moderate temp and low fan so it doesn't short-cycle in the small space.

## Under-bed cabinet

| Part | Build |
|---|---|
| Carcass | ¾″ cabinet ply: top, bottom deck, side, column divider, 4″ recessed toe-kick |
| Face frame | ¾″ × 1½″ pine stiles at the outer edge, the column split and the shower edge; rail under the top |
| Head-side column | 2 drawer boxes (½″ ply, ≈ 25″ W × 22″ D × 8½″ H) on Knape & Vogt KV8400 22″ RV stay-close slides; pull-out nightstand on top (Accuride 3608 lock-in/out) |
| Shower-side column | Full-height door (≈ 26″ × 31″, piano hinge + RV push latch) into an open bin with **no back wall** — crawl straight through to the systems bay and the fuse centre |
| Systems bay (behind) | Fresh tank, pump, batteries (ply lid), inverter charger, fuse centre on the cab wall; MPPTs and 120 V panel on the left wall |
| Bed frame front | LiTime battery-monitor screen in the doubled 2×6 header, beside the nightstand |

## Budget (parts, DIY labour, no truck) — Dec 2026

Line-by-line breakdown (156 items, qty × unit price, store + product link on every line): [`docs/Box Truck Budget.csv`](docs/Box%20Truck%20Budget.csv), or browse it in `budget.html`. **Low = cheapest real listing found (Home Depot, Lowe's, Walmart, Menards, IKEA, eBay, Zoro…), Dec 2026**; high = the next listing, or a range where only an estimate exists (used panels/windows/door, small-parts lots). 100 of 146 lines are priced from a live listing. Excludes tax and shipping.

| Group | Low | High | Lines priced from a listing |
|---|---|---|---|
| Power | 3,790 | 5,021 | 20 of 27 |
| Electrical | 910 | 970 | 18 of 22 |
| HVAC | 1,322 | 1,522 | 4 of 7 |
| Kitchen | 2,783 | 2,914 | 13 of 14 |
| Plumbing | 1,913 | 2,147 | 18 of 25 |
| Propane | 407 | 507 | 4 of 7 |
| Bath | 1,345 | 1,466 | 10 of 15 |
| Shell | 3,483 | 4,049 | 15 of 22 |
| Bed & storage | 607 | 733 | 6 of 10 |
| Garage | 120 | 150 | 1 of 2 |
| Safety & misc | 343 | 645 | 2 of 3 |
| **Total** | **≈ 17,000** | **≈ 20,100** | |

**Remaining savings if needed:** pine T&G → painted ply/beadboard · 120 V electric water heater instead of Girard + propane · DIY ply cabinets · hold used panels to ≤ $0.25/W.
