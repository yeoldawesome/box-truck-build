// 2003 International 4200 — 18 ft cargo box — parametric shell (inches)
// Keep parameters in sync with viewer/index.html.
// Render/export: openscad -o build/box.stl cad/box.scad

// Baseline: Morgan Gold Star GVSD97 18 ft body (typical aftermarket body for a 4200)
extL = 221.625;  extW = 96;
wall = 1.8125;   frontWall = 1.625;  rearFrame = 4.5;
intH = 97.125;   roof = 2.125;       deck = 1.125;
xm = 3;      xmOC = 12;      sillH = 6;  sillW = 3;  sillGap = 34;
doorW = 88;  doorH = 91.25;
// Conversion build-up (actual lumber sizes), all @16" o.c.:
//  walls   2x3 studs (2.5 deep) + 2-1/2" polyiso + 5/16" T&G pine
//  ceiling 2x2 joists (1.5 deep) + 1-1/2" polyiso + 5/16" T&G pine
//  floor   2x4 sleepers on flat (1.5) + 1-1/2" FOAMULAR 250 XPS + 3/4" ply (MLV under the bed zone)
stud = 2.5;  joist = 1.5;  fur = 1.5;  panel = 0.3125;  sub = 0.75;
showLining = true;
// Queen bed sideways at cab end, centred: 76" (along box) x 80" (across), 10" mattress, platform top 42"
bedW = 76;  bedL = 80;  matt = 10;  bedH = 42;
showBed = true;
showSystems = true;   // tanks, pump, 12 V, water heater, shower, kitchen, Gold Wing envelope, solar + A/C
doorOpen = true;          // roll-up stowed overhead
showRoof = true;
showRightWall = true;

intL    = extL - frontWall - rearFrame;
intW    = extW - 2*wall;
yDeckBot= sillH + xm;
yDeck   = yDeckBot + deck;
yCeil   = yDeck + intH;
yTop    = yCeil + roof;
xRear   = extL - rearFrame;
hw      = extW/2;
pw      = (extW - doorW)/2;
tw      = stud + panel;
tc      = joist + panel;
tf      = fur + sub;
xF      = frontWall;
zi      = intW/2;
yF      = yDeck + tf;

// OpenSCAD is Z-up: x = length (front→rear), y = width, z = height
module blk(x0,y0,z0,x1,y1,z1) translate([x0,y0,z0]) cube([x1-x0,y1-y0,z1-z0]);

module structure() {
  color("DimGray") {
    for (y = [-sillGap/2, sillGap/2]) blk(0, y-sillW/2, 0, extL, y+sillW/2, sillH);
    for (x = [xmOC/2 : xmOC : extL]) blk(x-1, -hw, sillH, x+1, hw, yDeckBot);
  }
}
module deckPlate() color("Peru") blk(frontWall, -hw+wall, yDeckBot, xRear, hw-wall, yDeck);
module shell() color("Gainsboro") {
  blk(0, -hw, yDeckBot, frontWall, hw, yCeil);                       // front wall
  blk(frontWall, -hw, yDeckBot, xRear, -hw+wall, yCeil);             // left (street) wall
  if (showRightWall) blk(frontWall, hw-wall, yDeckBot, xRear, hw, yCeil); // right (curb) wall
  if (showRoof) color("WhiteSmoke", 0.6) blk(0, -hw, yCeil, extL, hw, yTop);
}
module rearFrameAssy() color("Silver") {
  blk(xRear, -hw, yDeckBot, extL, hw, yDeck);           // threshold
  blk(xRear, -hw, yDeck, extL, -hw+pw, yTop);           // posts
  blk(xRear, hw-pw, yDeck, extL, hw, yTop);
  blk(xRear, -hw+pw, yDeck+doorH, extL, hw-pw, yTop);   // header
}
module door() color("LightGray")      // stock roll-up rear door: closed, or stowed on its ceiling tracks
  if (doorOpen) blk(xRear-doorH, -doorW/2, yDeck+doorH+1, xRear, doorW/2, yDeck+doorH+2);
  else          blk(xRear+0.5, -doorW/2, yDeck, xRear+1.5, doorW/2, yDeck+doorH);

module lining() {   // framing + foam drawn as one layer
  color("Pink")      blk(xF, -zi, yDeck, xRear, zi, yDeck+fur);              // floor XPS
  color("BurlyWood") blk(xF, -zi, yDeck+fur, xRear, zi, yF);
  for (s = [-1, 1]) {                                                    // side walls
    color("Pink")   blk(xF, s*zi, yF, xRear, s*(zi-stud), yCeil);       // OC R-13 PINK (compressed)
    color("Tan")    blk(xF, s*(zi-stud), yF, xRear, s*(zi-tw), yCeil);
  }
  color("Pink")   blk(xF, -(zi-tw), yF, xF+stud, zi-tw, yCeil);           // front wall
  color("Tan")    blk(xF+stud, -(zi-tw), yF, xF+tw, zi-tw, yCeil);
  color("Silver") blk(xF+tw, -(zi-tw), yCeil-joist, xRear, zi-tw, yCeil);  // ceiling
  color("Tan")    blk(xF+tw, -(zi-tw), yCeil-tc, xRear, zi-tw, yCeil-joist);
}

module bed() {
  x0 = xF + tw;  x1 = x0 + bedW;  zr = zi - tw;  yB = yF + bedH;  yD = yB - 0.75;
  color("BurlyWood") blk(x0, -zr, yD, x1, zr, yB);                 // 3/4" ply deck
  color("Tan") {
    blk(x1-3, -zr, yD-5.5, x1, zr, yD);                            // doubled 2x6 header
    blk(x0, -zr, yD-3.5, x0+1.5, zr, yD);                          // cab-wall ledger 2x4
    for (s = [-1, 1]) blk(x0, s*zr, yD-2.5, x1-3, s*(zr-1.5), yD); // side ledgers 2x3
    for (z = [-zr+1.5+16 : 16 : zr-1.5]) blk(x0+1.5, z-0.75, yD-3.5, x1-3, z+0.75, yD); // 2x4 joists
  }
  color("WhiteSmoke") blk(x0, -bedL/2, yB, x1, bedL/2, yB+matt);   // mattress
}

module systems() {
  x0 = xF + tw;  zr = zi - tw;  y = yF;
  color("WhiteSmoke") blk(x0, -25, y, x0+26, 25, y+18);                           // Class A Customs T-10000 100 gal fresh tank (50 x 26 x 18), centred on the cab wall
  color("Black")      blk(x0+2, 29.7, y, x0+12, 34.55, y+4.55);                    // Remco Aquajet 55AQUAJET-ARV, floor beside the tank (curb side)
  for (i = [0:2]) let(bz = -32.3+i*21.55) color("DarkSlateGray")
    blk(x0+27, bz, y, x0+36.45, bz+20.55, y+8.58);                                // LiTime 12V 280Ah x3 (row 1" behind the tank)
  color("Tan", 0.6) blk(x0+26.5, -40, y+10.25, x0+37, 40, y+11);                   // 3/4" ply battery lid
  color("SteelBlue") {
    for (mx = [9, 19.3]) blk(x0+mx, -zr, y+14, x0+mx+9.29, -zr+4.69, y+27.39);   // EPEver Tracer 6415AN x2
    blk(x0, -38.5, y+10, x0+7.09, -31.22, y+26.54);  // on cab wall                            // LiTime 3000 W inverter charger
  }
  color("Tan") blk(x0+bedW-23, -zr, y, x0+bedW, zr-32, y+35.5);                  // 5 clothes drawers + pull-out nightstand (top-left, Accuride 3608)
  color("DimGray") blk(65.7, sillGap/2+3, -2, 113.2, sillGap/2+27.5, 6);              // 30 gal grey tank EPI 4692, under the shower, outboard right rail
  sx = x0 + bedW + 1;                                                             // Aquatic AX3232SH-WP 32x32x72 one-piece stall, centred in the 36" bay on a 7" platform
  color("BurlyWood") blk(sx, zr-32, y, sx+36, zr, y+7);
  color("White") difference() {
    blk(sx+2, zr-32, y+7, sx+34, zr, y+7+72);
    blk(sx+3, zr-32-1, y+7+1, sx+33, zr-1, y+7+72+1);
  }
  color("Gainsboro", 0.5) blk(sx+2, zr-32, y+7+72, sx+34, zr, yCeil - tc);         // FRP above the stall lip to the ceiling (full-height shower)
  fx = x0 + bedW + 38;                                                            // Galanz GLR10TS5F 10 cu ft 120 V top freezer on a 3" plinth
  color("Silver") blk(fx, zr-25.7, y+3, fx+23.6, zr, y+62.7);  // case; hinge cap to y+64.85
  cx = fx + 24.6;  ctrL = 72;                                                     // base cabinets + IKEA KARLBY cut to 72"
  color("Linen") blk(cx, zr-24.625, y, cx+ctrL, zr, y+34.5);
  color("Peru")  blk(cx, zr-25.625, y+34.5, cx+ctrL, zr, y+36);
  yc = yF + intH - tf - tc;                                                     // finished ceiling
  color("Ivory") { blk(cx-24.6, zr-15, yc-15, cx-0.6, zr, yc);                    // 24x15x15 over fridge
                   blk(cx-0.6, zr-15, yc-30, cx+53.4, zr, yc); }                  // 36 + 18 x15x30 over counter
  color("DimGray") blk(cx-21.6, zr-13.5, y+55.25, cx-3.6, zr-1, y+65.75);           // Danby microwave in cubby over fridge
  color("LightBlue", 0.4) blk(cx+5, zr, y+41, cx+35, extW/2, y+61);                // 30x20 window over sink
  color("LightBlue", 0.4) blk(x0+28, -extW/2, y+58, x0+58, -zr, y+78);            // 30x20 window over bed (left)
  color("White") blk(x0+182, -extW/2, y, x0+206, -zr, y+72);                        // Lippert 24x72 entry door (rear, opens into bike lane)
  color("SteelBlue") blk(x0, -25, y+20, x0+2.5, 9, y+36);                           // DC fuse centre on the cab wall: Class-T, battery switch, shunt, Blue Sea bus bars + MEGA fuses, 5026 block
  // left-wall cabinets: 2 x Hampton Bay KW3630-UF as 12" bases (top 34.25) + 2 uppers, 26" aft of the bed front
  la = x0 + bedW + 26;
  color("Peru") blk(x0+bedW, -zr, y, xRear, zr, y+0.2);                            // 12 mil click vinyl plank over the living floor
  color("White") for (ox = [12, 60]) blk(la+ox-1.4, -zr, y+42.75, la+ox+1.4, -zr+0.3, y+47.25);   // 2 left-counter outlets at 45" (20 A GFCI + protected duplex)
  color("Linen") { blk(la, -zr, y, la+72, -zr+12.75, y+34.25);
                   blk(la, -zr, yDeck+doorH-1.5-30, la+72, -zr+12, yDeck+doorH-1.5); }
  color("LightCyan", 0.6) blk(x0+bedW+6, -zr, y+36, x0+bedW+20, -zr+0.25, y+84);     // 14 x 48 mirror
  color("Gray") blk(cx+1, zr-15.5, y, cx+13.5, zr, y+12.5);                       // Girard GSWH-2 in sink base
  color("Black") blk(cx+37, zr-24, y+36, cx+52, zr-1, y+36.3);                     // True Induction TI-2BN cooktop
  // Thetford Porta Potti 565E (17.6 H x 15.2 W x 17.7 D) on a pull-out tray in the last 18" counter bay
  color("White") blk(cx+ctrL-17.35, zr-24.125, y+1.35, cx+ctrL-2.15, zr-6.425, y+18.95);
  // 2003 Gold Wing envelope 103.7 x 37.2 x 57.2, left lane, rear at the roll-up door
  color("DarkRed", 0.5) blk(xRear-2-103.7, -zr+2.4, y, xRear-2, -zr+39.6, y+57.2);
  // roof: 5 used ~400 W panels (~79 x 40): 2 x 2 lengthwise + 1 crosswise
  for (px = [8, 88.5], pz = [-40.75, 0.75])
    color("MidnightBlue") blk(px, pz, yTop+3, px+79, pz+40, yTop+4.4);
  color("MidnightBlue") blk(169, -39.5, yTop+3, 209, 39.5, yTop+4.4);   // 5th panel, crosswise at the rear
  // Pioneer 9k mini split (approx.): head on the cab wall over the bed, condenser on the box front above the cab
  color("WhiteSmoke") blk(xF+2.8125, -16.125, yCeil-1.8125-1.5-12, xF+2.8125+7.625, 16.125, yCeil-1.8125-1.5);   // Quantum Ultra head
  color("Gainsboro")  blk(-15, -15.94, yCeil-20, -3, 15.94, yCeil+1.6);                // condenser
  color("DimGray", 0.8) blk(xF+2.8125+193.6+7.125-11.5, -11.5, yTop, xF+2.8125+193.6+7.125+11.5, 11.5, yTop+4.5); // MaxxFan Deluxe lid (14.25 sq opening below)
}

structure(); deckPlate(); shell(); rearFrameAssy(); door();
if (showLining) lining();
if (showBed) bed();
if (showSystems) systems();

echo(str("Interior L x W x H (in): ", intL, " x ", intW, " x ", intH));
echo(str("Floor area (sq ft): ", intL*intW/144));
echo(str("Finished L x W x H (in): ", intL-tw, " x ", intW-2*tw, " x ", intH-tf-tc));
