// 2003 International 4200 — 18 ft cargo box — parametric shell (inches)
// Keep parameters in sync with viewer/index.html.
// Render/export: openscad -o build/box.stl cad/box.scad

// Baseline: Morgan Gold Star GVSD97 18 ft body (typical aftermarket body for a 4200)
extL = 221.625;  extW = 96;
wall = 1.8125;   frontWall = 1.625;  rearFrame = 4.5;
intH = 97.125;   roof = 2.125;       deck = 1.125;
xm = 3;      xmOC = 12;      sillH = 6;  sillW = 3;  sillGap = 34;
doorW = 88;  doorH = 91.25;
// Conversion build-up: 1x3 furring on flat (3/4"), 3/4" polyiso between, 5/16" T&G pine; 1/2" ply subfloor
fur = 0.75;  furW = 2.5;  furOC = 16;  panel = 0.3125;  sub = 0.5;
showLining = true;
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
tw      = fur + panel;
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

module lining() {
  // floor: polyiso + sleepers (shown as one layer), subfloor
  color("Silver")    blk(xF, -zi, yDeck, xRear, zi, yDeck+fur);
  color("BurlyWood") blk(xF, -zi, yDeck+fur, xRear, zi, yF);
  for (s = [-1, 1]) {                                   // side walls
    color("Silver") blk(xF, s*zi, yF, xRear, s*(zi-fur), yCeil);
    color("Tan")    blk(xF, s*(zi-fur), yF, xRear, s*(zi-tw), yCeil);
  }
  color("Silver") blk(xF, -(zi-tw), yF, xF+fur, zi-tw, yCeil);       // front wall
  color("Tan")    blk(xF+fur, -(zi-tw), yF, xF+tw, zi-tw, yCeil);
  color("Silver") blk(xF+tw, -(zi-tw), yCeil-fur, xRear, zi-tw, yCeil); // ceiling
  color("Tan")    blk(xF+tw, -(zi-tw), yCeil-tw, xRear, zi-tw, yCeil-fur);
}

structure(); deckPlate(); shell(); rearFrameAssy(); door();
if (showLining) lining();

echo(str("Interior L x W x H (in): ", intL, " x ", intW, " x ", intH));
echo(str("Floor area (sq ft): ", intL*intW/144));
echo(str("Finished L x W x H (in): ", intL-tw, " x ", intW-2*tw, " x ", intH-tf-tw));
