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
//  floor   1x3 sleepers on flat (0.75) + 3/4" polyiso + 1/2" ply
stud = 2.5;  joist = 1.5;  fur = 0.75;  panel = 0.3125;  sub = 0.5;
showLining = true;
// King bed sideways at cab end, centred: 76" (along box) x 80" (across), 10" mattress, platform top 42"
bedW = 76;  bedL = 80;  matt = 10;  bedH = 42;
showBed = true;
doorOpen = true;          // roll-up door stowed on ceiling track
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
module door() color("LightGray")
  if (doorOpen) blk(xRear-doorH, -doorW/2, yDeck+doorH+1, xRear, doorW/2, yDeck+doorH+2);
  else          blk(xRear+0.5, -doorW/2, yDeck, xRear+1.5, doorW/2, yDeck+doorH);

module lining() {   // framing + foam drawn as one layer
  color("Silver")    blk(xF, -zi, yDeck, xRear, zi, yDeck+fur);              // floor
  color("BurlyWood") blk(xF, -zi, yDeck+fur, xRear, zi, yF);
  for (s = [-1, 1]) {                                                    // side walls
    color("Silver") blk(xF, s*zi, yF, xRear, s*(zi-stud), yCeil);
    color("Tan")    blk(xF, s*(zi-stud), yF, xRear, s*(zi-tw), yCeil);
  }
  color("Silver") blk(xF, -(zi-tw), yF, xF+stud, zi-tw, yCeil);           // front wall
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

structure(); deckPlate(); shell(); rearFrameAssy(); door();
if (showLining) lining();
if (showBed) bed();

echo(str("Interior L x W x H (in): ", intL, " x ", intW, " x ", intH));
echo(str("Floor area (sq ft): ", intL*intW/144));
echo(str("Finished L x W x H (in): ", intL-tw, " x ", intW-2*tw, " x ", intH-tf-tc));
