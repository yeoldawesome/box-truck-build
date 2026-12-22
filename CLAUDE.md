# CLAUDE.md — box-truck-build

Tiny-home conversion of an 18 ft box on a 2003 International 4200. Owner lives in Arizona, keeps a day job, parks near work in a rented spot (~$300/mo) and commutes by motorcycle. Goal: live in it 2–5 years instead of renting (~$1,200–1,325/mo 1BR + utilities).

Site: https://yeoldawesome.github.io/box-truck-build/ (GitHub Pages, `main`). v1 and the 16 ft variant are archived on branch `archive-v1`; there is one design, no version names.

## Owner preferences
- Cheap. Real products with prices + links; in-store clearance finds (Warehouse Bargains) are fine as "In-store tag (Dec 2026)".
- Terse, bulleted answers. Cite sources. Often on mobile.
- Height: top of head 74″ → walk-mode eye height 69.5″.

## Files
| File | What |
|---|---|
| `index.html` | Main three.js model (CDN import). Toggles, walk mode (twin joysticks), spec table, schematic tags. |
| `products.js` | Shared product library (`makeKit`): PBR materials, procedural textures, every real product built to catalogue W × H × D. Used by `index.html` **and** `bay.html`. Change how a product looks here. |
| `bay.html` | Under-bed systems close-up. **Its cable code is also ported into `index.html`** inside `{const UB=new THREE.Group();UB.position.set(x0,yF,0);…}` — edit cable routes in BOTH. |
| `schematic.html` | Wiring schematic. |
| `budget.html` / `docs/Box Truck Budget.csv` | Budget page reads the CSV (published copy is served as `budget.csv`). |
| `details.html?doc=design|build|readme|parking` | Renders DESIGN.md / BUILD.md / README.md / PARKING.md. |
| `slides.html` | Persuasion deck (rent vs truck, 2-yr break-even, insurance, calculator). Monthly truck cost $590, savings ≈ $825/mo, build ≈ $29k all-in. Keep its numbers in sync with the budget. |
| `tools/budget.py` | Generates the CSV. Edit the `a(...)` rows here, then `python3 tools/budget.py` (prints required/total low–high). Don't hand-edit the CSV. |
| `tools/check/` | Headless collision check for wires/pipes vs boxes (see below). |

## Model conventions
- Inches. `x0=4.4375` cab wall, `X0` bare wall, `CX=cx=x0+138.6` kitchen start, `zr=43.375` right inner wall, `hw=48` half width, `yF` floor top.
- Bay coords map to main as `x0+x, yF+y, z`. Floor channels: `FL=-1.1` (12 V/DC), `FA=-1.75` (120 V). Wall cavity layers `zB=45.7`, `zC=44.1`.
- `W(pts,c,r)` draws tube cables. Colours: 12 V pink `0xe0569b`, 12/2 yellow `0xe6c229`, 14/2 white `0xf2f2f2`, PV orange `0xf39c12`, + red `0xc62828`, − black `0x1b1b1b`.
- `put(name,face,x0,y0,z0,x1,y1,z1,group,opts)` places a product from `products.js` in a world envelope; `face` = where its front points (`z-` right wall, `z+` left wall, `x+` cab wall). The envelope is what the collision check reads, so keep it at the catalogue size.
- Textured materials carry `userData.tile` (inches per repeat) and get world-space UVs in `B`/`put` — don't set `repeat`.
- Shadows are static (`shadowMap.autoUpdate=false`): set `ren.shadowMap.needsUpdate=true` after moving anything. Walk mode turns the sun off and lights the box only from `FIX` (pods, sconce, fan LED, `strip()` runs), each at its modelled position and on a switch (`LIT.bed/liv/fan`); then it shoots a reflection probe for the bounce. Add a fixture = draw it + push it to `FIX`. `POD` sets overall brightness.
- Shore inlet + water fill: closed versions show normally (`shut`, `SHORE`), open ones with the cord/hose live in `hook` ("Hooked up" toggle, Shore power / Water fill views).
- Truck: front bumper x = −113, front axle x ≈ −73 (BBC 107″, BA 39.9″, 4300 family). Cab body lines are approximate.
- Avoid z-fighting: log depth buffer is on; inset coplanar faces a little.

## Checks before committing
```bash
python3 tools/budget.py                      # regenerate CSV, sanity-check totals
bash tools/check/chkM.sh | grep -v "e0569b \[50\|W e6c229 \[56\|W e6c229 \[80\|e0569b \[38.4375,103\|\[142.6, 32.4, 30.5\]\|9aa0a6 \[92"
# no output = no cable/pipe passes through a part (listed exclusions are known-OK)
```
The check stubs three.js (`mockA.mjs`, `stub.js`) and only verifies geometry + that the script runs. To see it, Playwright + Chromium does render WebGL headless with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`; if jsdelivr is blocked, route its URLs to `npm i three@0.160.0`. `tools/check/sizes.js` lists any product mesh that leaves its catalogue size.

## Current totals (Dec 2026)
Required build ≈ $16,100–19,900 (CSV: 16,069–19,911). Truck ≈ $5–15k (assume $11k).
