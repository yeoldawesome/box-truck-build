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

Built inward from the box's existing liner. All framing 16″ o.c. Rear roll-up door replaced by swing doors (see BOM).

| | Walls (sides + cab wall) | Ceiling | Floor |
|---|---|---|---|
| Framing | 2×3 studs, vertical, top + bottom plate | 2×2 joists across | 2×4 sleepers on flat (1½″) |
| Insulation | Owens Corning R-13 PINK kraft-faced, 15″ × 93″ batts (3½″, compressed into 2½″ — ≈ R-10 est.) | 1½″ polyiso (≈ R-8.4) | 1½″ Owens Corning FOAMULAR 250 XPS (R-7.5; moisture-proof, 25 psi — carries the bike) |
| Finish | 5/16″ knotty pine T&G, vertical | 5/16″ knotty pine T&G, lengthwise | ¾″ ply subfloor (glued + screwed to sleepers) |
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
| Campground pedestal | Furrion 30 A inlet (F30INS / F30ITS), 30 A RV cord | 10/3 to MultiPlus-II AC-in through a 30 A breaker |
| House wall outlet | Camco PowerGrip dogbone 55163 (15 A male → 30 A female) | Set the MultiPlus input current limit to ≈ 12–15 A (VictronConnect) so it charges without tripping the house breaker |

The MultiPlus passes shore power through to all 120 V outlets and charges the 600 Ah bank at the same time.

## Plumbing

- **Supply:** exterior gravity/city fill (right wall) → 86 gal tank → Remco Aquajet → inline filter → ¾″ PEX cold trunk into the right-wall stud cavity (behind the paneling, room side of the insulation) → stub-outs to the shower valve and into the sink base. ½″ branches: cold to the Girard inlet and the shower valve; hot from the Girard to the shower valve and sink. Keep supply lines on the interior side of the insulation to avoid freezing.
- **Drains:** the 30 gal grey tank sits directly under the shower. Shower → P-trap inside the 7″ platform → straight down into the tank. Sink → P-trap + Oatey Sure-Vent AAV → forward along the base toe-kick, under the fridge (on a 3″ plinth) → wye into the shower drain inside the platform, ¼″/ft fall.
- **Fittings:** PEX-A (Uponor/SharkBite) or PEX-B with crimp rings; ¾″ trunk keeps the 5.3 GPM pump from being choked.

## Heat

| Heater | Model | Output | Power | Location |
|---|---|---|---|---|
| Diesel (cabin air heat only — not plumbed to water) | Webasto Air Top 2000 STC 12 V diesel kit (P/N 5012557; successor model Air Top Pro 25) | 3,100–7,000 BTU/h | 1.25–2.45 A @ 12 V; 0.03–0.06 gal/h diesel | Kitchen base cabinet; exhaust + combustion air through floor; 60 mm duct to a toe-kick grille; fuel via standpipe in the truck's diesel tank (if gas engine: separate small tank) |
| Heat pump | Pioneer Quantum Ultra 9,000 BTU mini split (heating mode) | ≈ 750 W max via the inverter | Use on shore power or in shoulder seasons; Webasto covers real cold |

Install the Webasto per its manual: exhaust away from the entry door, window and A/C intake; add a CO detector.

## Fusing / distribution

DC protection lives in one **fuse centre** on the cab wall above the fresh tank; 120 V lives in **one breaker panel** on the left wall in the systems bay. To reach them, open the storage door under the bed and crawl through — the bin has no back wall (≈ 28″ clear over the batteries, which have a ¾″ ply lid over the terminals, ≈ 20″ over the tank).

| Cab-wall fuse centre | Device |
|---|---|
| Top row (y 31–34″) | Class-T 400 A → **Blue Sea 7700 ML-RBS 500 A main battery switch** (manual knob + lock-out on the unit) → BMV-712 500 A shunt |
| Lower row (y 22–29″) | Victron Lynx Distributor A, Lynx Distributor B, Blue Sea 5026 fuse block |

**Main shut-off:** the ML-RBS is a 500 A magnetic-latching switch, flipped either by its knob at the fuse centre or by the included Blue Sea remote Contura rocker, which is mounted on the bed frame. Off = every DC load, the inverter and all 120 V on inverter. Solar and the Orion feed the Lynx B side; switch those off at their breakers too when servicing.

**Bed-frame display:** Victron **BMV-712 Smart** head unit (69 × 69 mm bezel, flush mount) on the front of the bed header beside the nightstand, next to the main-switch rocker. It shows battery %, volts, amps, watts and time-to-go, and the Bluetooth app shows the same plus history. Its RJ12 cable runs from the shunt at the fuse centre, under the platform, to the header. Upgrade: a Cerbo GX + GX Touch 50 in the same spot shows solar, inverter and tanks too.

| Device | Protects | Fuse |
|---|---|---|
| Class-T fuse at battery positive | Whole bank / main cables | 400 A |
| Victron Lynx Distributor A (MEGA) | MultiPlus-II 12/3000 | 400 A (Victron spec) |
|  | Blue Sea 5026 feed | 100 A (block max) |
| Victron Lynx Distributor B (MEGA) | MPPT 1, MPPT 2, Orion XS | per Victron manuals |
| Blue Sea 5026 12-circuit ATC block | **Fridge** (own fuse) | 20 A |
|  | **Webasto diesel heater** (own fuse) | 15 A (Webasto spec) |
|  | Water pump / Girard / lights bed / lights living / MaxxFan / BMV / RBS control | 15 / 5 / 5 / 5 / 5 / 1 / 2 A |
| 120 V panel (one panel, all 120 V) | Main 30 A from MultiPlus AC-out; dedicated 20 A each: counter GFCI, cooktop, microwave (12 AWG); **mini split 15 A** (14 AWG); general 15 A bed + garage (14 AWG) | — |

Note: one panel for all 120 V is fine; a single breaker for everything is not — 15/20 A outlets need branch breakers matched to their wire, and the microwave + 1500 W heater together (~21 A) would trip a single 20 A breaker.

## Viewer toggles

Labels are off by default; **Doors** hides the entry door and rear swing doors.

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
- **12 V fridge:** dedicated fused run along the under-bed floor to the right wall.
- **120 V:** MultiPlus-II AC-out → sub-panel. Kitchen 20 A circuit crosses under the bed floor, then runs horizontally through bored 2×3 studs (centered = 1¼″ from each face) to the counter GFCIs and the microwave outlet. General 15 A circuit runs the left wall, jumping over the entry-door header, to the bed and garage outlets.

## Floor, sealing and sound deadening

**Order of work:** seal → sound deadening → MLV → sleepers + XPS → subfloor → walls/ceiling framing + insulation → wiring → paneling.

| Step | Product | Where |
|---|---|---|
| Seal skin seams | Sikaflex-221 polyurethane sealant | Every interior joint: deck-to-wall, wall-to-roof, cab-wall corners, rear frame, rivet lines that weep. Outside: Eternabond tape over roof seams/rail joints. |
| Seal penetrations | Sikaflex-221 + Great Stuff Window & Door foam | Window/door frames, vents, mini-split line-set hole, MaxxFan opening, shore inlet, Girard door, drain/fill holes |
| Air-seal foam | Foil tape on XPS/polyiso seams; low-expansion foam at edges | Floor, ceiling |
| Sound deadening | **Noico 80 mil** butyl CLD (0.08″, ≈ 0.7 lb/ft²) | On the aluminium skin around the bed: both side walls to 82″ back, the whole cab wall, ceiling over the bed — ≈ 50 % coverage (deadening needs coverage on the panel centres, not 100 %) → ≈ 3 boxes of 36 ft² |
| Floor sound | 1 lb/ft² mass-loaded vinyl, seams taped | On the deck under the bed zone, below the XPS (road + driveline noise) |

Sound deadening goes on the bare skin *under* the insulation, so it must be in before framing. Box skins are usually aluminium or FRP over posts; CLD sticks to both after a degrease.

## Layout

Cab end: sideways **king** bed with 2 clothes drawers, a pull-out nightstand, a storage door into a deep corner bin and a systems bay underneath. **Right side**, front to back: shower (grey tank below) → 8 cu ft fridge on a 3″ plinth (microwave above) → 72″ counter to the rear doors (sink under the window, induction cooktop, toilet drawer in the last 18″ bay — the counter over it is prep space). **Left side**: 42″ × ≈ 137″ lane for the Gold Wing, loading through the rear swing doors; entry door near the rear, opening into the lane.

## Toilet (no plumbing)

**Thetford Porta Potti 565E** cassette toilet — 17.6″ H × 15.2″ W × 17.7″ D, 4 gal flush water, 5.5 gal waste tank, battery (6 × AA) electric flush, ≈ $190. Lives on a pull-out tray in the last 18″ bay of the kitchen base, at the rear end away from the cooktop:

| Item | Spec |
|---|---|
| Tray | ¾″ ply with 2½″ lips, on **Accuride 9308E** 22″ lock-in/lock-out slides; fold-down leg under the drawer front carries the load when it's out |
| Front | Full-height cabinet front matching the kitchen; toilet slides 20″ into the aisle and is used in place (seat ≈ 19″) |
| Emptying | Waste cassette unclips and carries out to an RV dump / toilet; no black tank, vent, flange or supply line |

## Under-bed layout## Under-bed layout (front to back)

| Zone (from cab wall) | Contents |
|---|---|
| 0–22″ | 86 gal fresh tank (center), Aquajet pump + fill (right); cab wall: MultiPlus-II |
| 22–37″ | 6 × Battle Born in one row across under a ¾″ ply lid; left wall: MPPTs, Orion XS, 120 V breaker panel |
| 37–76″ | **Head-side column** (street side): 2 clothes drawers (≈ 26″ W × 22″ D × 9″ H) on Knape & Vogt KV8400 BRV22 22″ RV stay-close slides + top slot = pull-out nightstand/table (¾″ ply top with lip, Accuride 9308E 22″ lock-in/lock-out slides, 20″ travel). **Shower-side column**: full-height hinged door (≈ 26″ × 31″, piano hinge + RV push-latch) into one open bin ≈ 59″ wide × 39″ deep × 31″ high — back to the systems-bay wall at 37″ and across into the corner behind the shower. |

Wiring and supply lines stay in the side-wall cavities or under the 52″ line, so nothing crosses the drawer box.

## Bill of materials

| System | Item | Model | Size (in) | Where |
|---|---|---|---|---|
| Water | Fresh tank, 86 gal | Elkhart Plastics EPI 0165W (RecPro RP-0165W) | 54¾ × 21¾ × 17¾ | Under bed, against cab wall |
| Water | Pump, 5.3 GPM / 65 psi, variable speed | Remco Aquajet 55AQUAJET-ARV | 10 × 4.84 × 4.55 | Under bed, beside tank |
| Water | Grey tank, 30 gal | Elkhart Plastics EPI 4692 (RecPro RP-4692) | 47½ × 24½ × 8 | Under the shower, outboard of the right frame rail, ≥ 6″ ahead of the rear duals |
| Water | Water heater, tankless LP, 12 V controls | Girard GSWH-2 (2GWHAM) + door kit | 12½ × 12½ × 15½ | Kitchen sink base, right wall, 13″ × 13″ wall cut-out |
| Bath | One-piece shower, 84″ | Laurel Mountain Sawatch LM3632ASH (Lowe's) | 36 × 32 × 84 | Right wall next to bed, 7″ trap platform |
| Kitchen | 12 V fridge, 8 cu ft | Dometic DMC4081 | 23.62 W × 27.48 D × 53.54 H | Right side, behind shower; microwave cubby above |
| Kitchen | Countertop | IKEA KARLBY oak (98⅜″ slab), cut to 72″ | 72 × 25⅝ × 1½ | Sink under the window + induction cooktop + toilet bay (prep on top) |
| Kitchen | Upper cabinets | IKEA SEKTION 24×15×15 (over microwave cubby) + 36×15×30 + 18×15×30 | 78″ run | Flush to ceiling from over the fridge to the counter end; add RV positive latches |
| Kitchen | Microwave, 0.7 cu ft, 700 W, 120 V | Danby DDMW007501G1 (under-cabinet kit incl.) | 18 × 12.5 × 10.5 | On a shelf in the cubby over the fridge |
| Openings | Windows (×2) | 30″ × 20″ RV horizontal slider, clear glass (Lippert / AP Products) | 30 × 20 rough opening | Right wall over sink; left wall over bed. Order clamp ring for total wall thickness or build a framed return |
| Openings | Rear doors | Double swing-out doors replacing the roll-up — body-shop rear-frame swap (Morgan/Supreme-style swing door frame, Powerbrace lock rods) | 88 × 91¼ opening | Removing the roll-up track frees ≈ 6″ of ceiling at the rear |
| Openings | Entry door with screen | Lippert 24″ × 72″ radius entry door (V000381467) | 24 × 72 rough opening | Left wall near the rear (182–206″), opens into the bike lane, so it stays usable with the bike loaded. Needs header in box wall + entry steps |
| 12 V | Ceiling lights (×10) | Acegoo 2.75″ recessed LED, 12 V, 2.5 W, dimmable | 2¼″ cutout, 0.62″ deep | Two rows; bedroom (4) + living (6) circuits, each on a 12 V dimmer |
| 12 V | DC fuse block | Blue Sea Systems 5026 (12 circuits + neg bus) | 6½ × 3 5/16 × 1½ | Cab wall (fuse centre) |
| 120 V | Breaker panel off MultiPlus AC-out | small load center (e.g. Square D QO), 30 A main; 20 A counter GFCI, 20 A cooktop, 20 A microwave, 15 A mini split, 15 A general | — | Left wall, systems bay |
| 120 V | Outlets (×7) | 20 A GFCI at counter (×2) + duplex (cooktop, microwave, bed, TV at the foot of the bed, garage) | shallow boxes (≤ 2¼″) for 2×3 walls | See model |
| 12 V | Batteries, 6 × 100 Ah (600 Ah / 7.7 kWh) | Battle Born BB10012 | 12.76 × 6.86 × 8.95 ea | Under bed, left |
| 12 V | Inverter/charger 3000 VA | Victron MultiPlus-II 12/3000/120-50 | 22.8 × 10.9 × 5.8 | Under bed, left wall |
| 12 V | Solar charge controllers (2) | Victron SmartSolar MPPT 150/60-MC4 | ≈ 9.8 × 8.4 × 4.0 | Under bed, left wall |
| 12 V | Alternator charger 50 A | Victron Orion XS 12/12-50 | 5.4 × 4.85 × 1.6 | Under bed, left wall |
| Roof | Solar, 4 × ≈400 W **used** (≈ 1,600 W) | Facebook Marketplace / Craigslist 72-cell or 108-half-cell residential panels; check for cracks, browned cells, burnt junction boxes; test Voc/Isc in sun before paying | ≈ 79 × 40 × 1.4 ea (varies) | 2 × 2 on Z-brackets/rails; wire 2 in series per SmartSolar 150/60 (≈ 100 V cold Voc, under its 150 V limit) |
| A/C | Ductless mini split heat pump, 9,000 BTU, 23 SEER2, 115 V | Pioneer Quantum Ultra 9,000 BTU (WYT009ALSI24RL), ≈ $1,008–1,098 | head 32¼ W × 12 H × 7⅝ D; condenser 31⅞ W × 21⅝ H × 12 D | Head high on the cab wall over the bed; condenser on a steel bracket on the box front above the cab roof; line set through the cab wall. Needs a vacuum + charge check by an HVAC tech. |
| Vent | 12 V roof fan, 10-speed, reversible, rain-proof lid | MaxxAir MaxxFan Deluxe (thermostat model) | 14¼″ × 14¼″ roof/ceiling opening; ≈ 5 A | Over the cooktop / toilet drawer, between two ceiling joists (no framing cut); exhausts cooking steam and toilet air, and replaces the A/C on mild nights |
| 12 V | Main battery switch | Blue Sea 7700 ML-RBS 500 A + 2145 remote Contura | — | Cab-wall fuse centre; rocker on the bed frame |
| 12 V | Battery monitor | Victron BMV-712 Smart (500 A shunt) | head 69 × 69 mm bezel | Bed-frame header; shunt at the cab-wall fuse centre |
| Bath | Cassette toilet (no plumbing) | Thetford Porta Potti 565E | 17.6 H × 15.2 W × 17.7 D | Pull-out tray in the rear counter bay |
| Garage | Motorcycle | 2003 Honda Gold Wing GL1800 | 103.7 × 37.2 × 57.2, ≈ 900 lb wet | 42″ left lane from the rear doors forward; bolt-down chock on floor E-track + D-rings. |
| Kitchen | Induction cooktop, 2 burners front/back, 120 V 15 A | True Induction TI-2BN | 15 W × 23 D, cutout 14¼ × 22 | Counter between sink and microwave; plugs into a receptacle in the base cabinet |
| 12 V | Alternator charging | Victron Orion XS 12/12-50 (already listed) + 4 AWG from the truck starter battery, fused at the battery | — | Cable runs under the box, up the left wall to the Orion, Orion → Lynx B |

### Power budget (rough)

| Load | Avg draw | Hours | Ah/day |
|---|---|---|---|
| 9k 23 SEER2 mini split via inverter (≈ 250–450 W avg — estimate) | ≈ 25–40 A | 10 (night) | 250–400 |
| …or MaxxFan only on mild nights | ≈ 2–5 A | 10 | 20–50 |
| DMC4101 fridge (13 A max, cycling) | ≈ 4 A | 24 | ≈ 100 |
| Pump, lights, fans, water heater, phones | — | — | ≈ 50 |
| **Total** | | | **≈ 400–550 of 600 Ah with A/C all night; ≈ 170–200 with the fan instead** |

≈ 1,600 W of used solar ≈ 300–480 Ah/day in good sun (used panels often make ~10–15 % under their label); Orion XS adds up to 50 A while driving.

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

- Duals (11R22.5, ≈ 41.6″ dia) then end ≈ 161″ from the box front, leaving ≈ 55″ behind them. The grey tank is **Elkhart Plastics EPI 4692, 30 gal, 47½ × 24½ × 8** (RecPro RP-4692), starting ≈ 169″:
  - **Grey:** directly under the shower, outboard of the right rail, ending ≥ 6″ ahead of the duals' front edge (at the 140″ estimate). If your axle measures further forward than ≈ 133″, shorten the tank or slide it toward the cab under the bed.
- Tank bottoms stay above the frame-rail bottoms → no loss of ground clearance/departure angle. Hang each on steel straps/angle bolted to the crossmembers (never to the floor), with rubber isolators.
- **Drains:** both reach the tank above the floor (shower platform / toe-kick / fridge plinth) and drop once into it — no runs under the floor, nothing through the frame.
- **Dump:** grey's 1½″ valve at the tank's rear corner → 3″ bayonet on the curb side, just ahead of the rear wheels.
- Winter: exposed tanks need 12 V tank-heater pads or skirting.
- **Diesel heater fuel:** Webasto standpipe in the truck's own tank (left rail behind the cab) → DP42 pump on the rail → 2 mm line to the heater. The standpipe stops short of the tank bottom, so the heater quits before the engine runs dry.


## 120 V circuits

| Breaker | Load | Wire |
|---|---|---|
| 30 A main | MultiPlus-II AC-out | 10 AWG |
| 20 A | Counter GFCI ×2 | 12 AWG |
| 20 A | Induction cooktop (dedicated) | 12 AWG |
| 20 A | Microwave (dedicated) | 12 AWG |
| 15 A | General: bed, TV (foot of bed, right wall, 67″ up) + garage outlets | 14 AWG |

Off-grid the MultiPlus-II 3000 (≈ 2,400 W continuous) can't run the cooktop, microwave and mini split all at once: use one big load at a time on the inverter.

## Under-bed cabinet

| Part | Build |
|---|---|
| Carcass | ¾″ cabinet ply: top, bottom deck, side, column divider, 4″ recessed toe-kick |
| Face frame | ¾″ × 1½″ pine stiles at the outer edge, the column split and the shower edge; rail under the top |
| Head-side column | 2 drawer boxes (½″ ply, ≈ 25″ W × 22″ D × 8½″ H) on Knape & Vogt KV8400 22″ RV stay-close slides; pull-out nightstand on top (Accuride 9308E lock-in/out) |
| Shower-side column | Full-height door (≈ 26″ × 31″, piano hinge + RV push latch) into an open bin with **no back wall** — crawl straight through to the systems bay and the fuse centre |
| Systems bay (behind) | Fresh tank, pump, batteries (ply lid), MultiPlus, fuse centre on the cab wall; MPPTs/Orion and 120 V panel on the left wall |
| Bed frame front | BMV-712 display + main-switch rocker in the doubled 2×6 header, beside the nightstand |

## Budget (parts, DIY labour, no truck) — Dec 2026

| Item | Low | High | Basis |
|---|---|---|---|
| 6 × Battle Born BB10012 | 4,794 | 4,794 | $799 ea (Battle Born sale price) |
| Victron MultiPlus-II 12/3000 | 1,006 | 1,006 | retail listing |
| 2 × MPPT 150/60, Orion XS, 2 × Lynx, Class-T, 5026 block, 2/0 + branch cable | 2,000 | 2,700 | estimate |
| Blue Sea 7700 ML-RBS main switch | 239 | 239 | retail listing |
| Victron BMV-712 Smart | 160 | 170 | retail listings |
| **Used solar, 4 × ≈400 W** | 160 | 960 | $0.10–0.60/W used-market range |
| Solar rails/Z-brackets, MC4, roof cable gland | 250 | 450 | estimate |
| 120 V panel, outlets, NM cable, LED pods, shore inlet | 700 | 1,200 | estimate |
| Pioneer Quantum Ultra 9k 23 SEER2 mini split | 1,008 | 1,100 | retail listings |
| HVAC vacuum/charge visit + condenser bracket | 250 | 450 | estimate |
| MaxxFan Deluxe 7500K | 305 | 330 | retail listings |
| Webasto Air Top 2000 STC kit | 1,565 | 1,565 | retail listing |
| Dometic DMC4081 fridge | 1,386 | 1,386 | retail listing |
| Girard GSWH-2 | 527 | 650 | retail listings |
| Fresh tank + Aquajet pump | 600 | 800 | estimate |
| Grey tank EPI 4692 | 325 | 325 | RecPro |
| PEX, ABS, fittings, valves | 400 | 700 | estimate |
| Shower LM3632ASH | 1,200 | 2,000 | estimate |
| Porta Potti 565E + tray + slides | 290 | 350 | ≈ $190 toilet + estimate |
| IKEA counter + base/upper cabinets | 900 | 1,400 | estimate |
| Induction cooktop + microwave | 250 | 400 | estimate |
| Framing, R-13, polyiso, XPS floor, ply, pine T&G | 2,800 | 3,800 | estimate |
| Noico/Kilmat CLD (3 boxes), MLV, sealants, tapes | 450 | 650 | ≈ $86/box + estimate |
| 2 windows + entry door | 1,100 | 1,900 | estimate |
| Rear swing-door conversion (body shop) | 2,500 | 6,000 | estimate |
| King mattress | 500 | 1,200 | estimate |
| Bed platform, drawers, storage door, nightstand hardware | 700 | 1,200 | estimate |
| Misc. hardware, CO/smoke detector, fire extinguisher | 500 | 1,000 | estimate |
| **Total** | **≈ 26,900** | **≈ 38,700** | |

**Biggest remaining savings:** keep the roll-up door (−$2.5–6k) · generic 100 Ah LiFePO4 instead of Battle Born (≈ −$1,450 for six) · a used fridge / Webasto from Marketplace · swap the shower stall for a DIY tiled or FRP pan.
