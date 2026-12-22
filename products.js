// Shared product library for index.html + bay.html: PBR materials (procedural textures) and real products at catalogue size (inches).
// Every product is built in a local frame: x = left->right seen from the front, y = up, z = back->front, filling W x H x D exactly,
// then merged to one mesh per material. `place` drops it into a world-space envelope; the collision check reads that envelope.
export function makeKit(THREE,RoundedBoxGeometry){
const D2=THREE.DoubleSide,V=(x,y,z)=>new THREE.Vector3(x,y,z);
let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};   // seeded: same planks on every load
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const tx=(c,srgb=true)=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
const mat=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.6,...o});
// textured material; tile = [inches per repeat in u, v], applied as world-space UVs by `wuv`
const tmat=(tile,o)=>{const m=new THREE.MeshStandardMaterial(o);m.userData.tile=tile;return m};
const wuv=(geo,m,ox=0,oy=0,oz=0)=>{const T=m.userData&&m.userData.tile;if(!T)return geo;const p=geo.attributes.position,n=geo.attributes.normal,u=geo.attributes.uv;
 for(let i=0;i<p.count;i++){const x=p.getX(i)+ox,y=p.getY(i)+oy,z=p.getZ(i)+oz,a=Math.abs(n.getX(i)),b=Math.abs(n.getY(i)),c=Math.abs(n.getZ(i));
  if(b>=a&&b>=c)u.setXY(i,x/T[0],z/T[1]);else if(a>c)u.setXY(i,z/T[0],y/T[1]);else u.setXY(i,x/T[0],y/T[1]);}
 return geo};

// ---------- textures ----------
// wood grain running along the canvas height: fine streaks that bend round the knots
const grain=(g,x0,w,h,base,kn,dens=1,ink='92,54,24')=>{g.save();g.beginPath();g.rect(x0,0,w,h);g.clip();g.fillStyle=base;g.fillRect(x0,0,w,h);
 const K=[];for(let i=0;i<kn;i++)K.push([x0+w*(.2+rnd()*.6),rnd()*h,3+rnd()*6]);
 for(let i=0;i<w*.55*dens;i++){const X=x0+rnd()*w,al=.03+rnd()*.11,am=1+rnd()*3,ph=rnd()*6,fr=h/(2+rnd()*3);g.strokeStyle=`rgba(${ink},${al})`;g.lineWidth=.6+rnd()*2;g.beginPath();
  for(let y=0;y<=h;y+=12){let x=X+Math.sin(y/fr*6.283+ph)*am;for(const[a,b,r]of K){const d=X-a,e=(y-b);x+=(d<0?-1:1)*r*1.5*Math.exp(-d*d/(r*r*9))*Math.exp(-e*e/(r*r*14))}y?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
 for(const[a,b,r]of K)for(let q=3;q>0;q--){g.fillStyle=`rgba(${q===1?'58,30,14':'112,64,30'},${.28+.14*(3-q)})`;g.beginPath();g.ellipse(a,b,r*q*.42,r*q*.62,rnd()*.4,0,7);g.fill()}
 g.restore()};
const noise=(w,h,lo,hi,n,sz)=>cv(w,h,g=>{const m=(lo+hi)>>1;g.fillStyle=`rgb(${m},${m},${m})`;g.fillRect(0,0,w,h);for(let i=0;i<n;i++){const v=lo+rnd()*(hi-lo)|0;g.fillStyle=`rgba(${v},${v},${v},.5)`;g.beginPath();g.ellipse(rnd()*w,rnd()*h,sz*(.4+rnd()),sz*(.4+rnd()),0,0,7);g.fill()}});
// American Pacific 4 x 8 Rustic Pine panel: random-width V-grooved boards, 48 x 96 per tile
const PL=[0,5.5,9.6,16,20.4,27,32,36.2,42.6,48],PC=['#d9b078','#cfa269','#dfb984','#c99b62','#d6ab74','#dcb47d','#cda06a','#d8ad72','#d2a670'];
const pineC=cv(1024,2048,(g,w,h)=>{for(let i=0;i<9;i++){const a=PL[i]*w/48,b=PL[i+1]*w/48;grain(g,a,b-a,h,PC[i],2+(rnd()*3|0));}
  for(const p of PL){const x=p*w/48;g.fillStyle='rgba(60,34,15,.75)';g.fillRect(x-1.5,0,3,h);g.fillStyle='rgba(255,230,190,.25)';g.fillRect(x+1.5,0,2,h)}});
const pineB=cv(512,512,(g,w,h)=>{g.fillStyle='#ccc';g.fillRect(0,0,w,h);for(const p of PL){const x=p*w/48;g.fillStyle='#777';g.fillRect(x-3,0,6,h);g.fillStyle='#111';g.fillRect(x-1.3,0,2.6,h)}});
// one plain board / plywood sheet, grain along v (and a turned copy, grain along u)
const boardC=(base,kn,dens,ink)=>cv(512,1024,(g,w,h)=>grain(g,0,w,h,base,kn,dens,ink));
const turn=c=>cv(c.height,c.width,(g,w,h)=>{g.translate(w,0);g.rotate(Math.PI/2);g.drawImage(c,0,0)});
const oakC=turn(boardC('#cba877',0,1.5,'120,82,44')),plyC=turn(boardC('#dcbd8c',4,.8)),studC=boardC('#e2c594',5,.7),topC=turn(boardC('#c58f57',3,1.3));
// Mohawk Magnolia click vinyl: 7.5 x 48 planks, 4 rows x 96" per tile
const floorC=cv(2048,640,(g,w,h)=>{const rh=h/4,col=['#cdab83','#bf9b72','#d5b48d','#b99469','#c9a67c','#d0ae86','#c2a077','#c8a57e'];
  for(let r=0;r<4;r++){const off=[0,.25,.625,.875][r]*w;for(let p=0;p<2;p++){const t=cv(160,1024,(q,a,b)=>grain(q,0,a,b,col[r*2+p],rnd()<.5?1:0,1.3,'104,72,42')),x=(off+p*w/2)%w;
    for(const k of[0,-w]){g.save();g.translate(x+k+w/2,r*rh);g.rotate(Math.PI/2);g.drawImage(t,0,0,160,1024);g.restore();g.fillStyle='rgba(66,44,26,.7)';g.fillRect(x+k,r*rh,2.5,rh)}}
   g.fillStyle='rgba(66,44,26,.7)';g.fillRect(0,r*rh,w,2.5)}});
const lamC=cv(512,512,(g,w,h)=>{g.fillStyle='#bdbbb6';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const r=rnd(),v=r<.3?40+rnd()*50|0:r<.7?120+rnd()*60|0:215+rnd()*40|0;g.fillStyle=`rgba(${v+4},${v+1},${v-3},${.25+rnd()*.5})`;g.beginPath();g.ellipse(rnd()*w,rnd()*h,.5+rnd()*2.8,.5+rnd()*2,rnd()*3,0,7);g.fill()}});
const brushC=cv(256,256,(g,w,h)=>{g.fillStyle='#999';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){const v=110+rnd()*90|0;g.fillStyle=`rgba(${v},${v},${v},.35)`;g.fillRect(0,rnd()*h,w,.5+rnd()*1.2)}});
const weaveC=cv(128,128,(g,w,h)=>{g.fillStyle='#888';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4){const v=((x+y)/4%2?150:95)+rnd()*40|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,3.4,3.4)}});
const skinB=cv(1024,512,(g,w,h)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);for(const x of[0,16,32]){for(let y=0;y<24;y+=2)for(const d of(x?[0]:[-.8,.8])){const X=((x+d+48)%48)*w/48,Y=(y+1)*h/24,q=g.createRadialGradient(X,Y,0,X,Y,6);q.addColorStop(0,'#fff');q.addColorStop(.7,'#ccc');q.addColorStop(1,'#808080');g.fillStyle=q;g.beginPath();g.arc(X,Y,6,0,7);g.fill()}}
  g.fillStyle='#333';g.fillRect(0,0,2,h)});
const pvC=cv(1024,2048,(g,w,h)=>{g.fillStyle='#c9ced4';g.fillRect(0,0,w,h);const m=22,cw=(w-2*m)/6,ch=(h-2*m)/12;   // 72 mono cells, 6 x 12, chamfered corners + 5 busbars
  for(let r=0;r<12;r++)for(let c=0;c<6;c++){const x=m+c*cw+3,y=m+r*ch+3,a=cw-6,b=ch-6,k=16,v=rnd()*6|0;g.fillStyle=`rgb(${12+v},${20+v},${40+v*2})`;g.beginPath();g.moveTo(x+k,y);g.lineTo(x+a-k,y);g.lineTo(x+a,y+k);g.lineTo(x+a,y+b-k);g.lineTo(x+a-k,y+b);g.lineTo(x+k,y+b);g.lineTo(x,y+b-k);g.lineTo(x,y+k);g.fill();
   g.fillStyle='rgba(190,200,212,.55)';for(let i=1;i<=5;i++)g.fillRect(x+a*i/6-1,y,2,b);g.fillStyle='rgba(150,165,190,.08)';for(let i=4;i<b;i+=6)g.fillRect(x,y+i,a,1)}});
const pebB=noise(256,256,60,200,2600,3),fluffB=noise(256,256,20,235,2200,7),paveC=noise(512,512,92,150,14000,1.6),tread=cv(512,128,(g,w,h)=>{g.fillStyle='#bbb';g.fillRect(0,0,w,h);g.fillStyle='#111';for(const y of[24,48,78,102])g.fillRect(0,y,w,6);for(let x=0;x<w;x+=16){g.fillRect(x,0,5,22);g.fillRect(x+6,106,5,22);g.fillRect(x+3,54,3,24)}});
const T={pine:tx(pineC),pineB:tx(pineB,false),oak:tx(oakC),ply:tx(plyC),stud:tx(studC),top:tx(topC),floor:tx(floorC),lam:tx(lamC),brush:tx(brushC,false),weave:tx(weaveC,false),skinB:tx(skinB,false),pv:tx(pvC),peb:tx(pebB,false),fluff:tx(fluffB,false),pave:tx(paveC),tread:tx(tread,false)};

// ---------- materials ----------
const M={
 pine:tmat([48,96],{map:T.pine,bumpMap:T.pineB,bumpScale:1.2,roughness:.62}),
 oak:tmat([48,12],{map:T.oak,roughness:.65}),ply:tmat([48,24],{map:T.ply,roughness:.78}),stud:tmat([8,48],{map:T.stud,roughness:.8}),studH:tmat([48,24],{map:T.ply,roughness:.8,color:0xf3e2c4}),
 top:tmat([48,20],{map:T.top,roughness:.42}),floor:tmat([96,30],{map:T.floor,roughness:.48}),lam:tmat([20,20],{map:T.lam,roughness:.3}),
 ss:tmat([14,14],{color:0xc4c7ca,metalness:1,roughness:.62,roughnessMap:T.brush}),ssdk:tmat([14,14],{color:0x4a4d52,metalness:.95,roughness:.6,roughnessMap:T.brush}),
 chrome:mat(0xe6e9ec,{metalness:1,roughness:.07}),alu:mat(0xc3c8cd,{metalness:.95,roughness:.36}),galv:mat(0xaab0b5,{metalness:.85,roughness:.45}),brass:mat(0xc9a23a,{metalness:1,roughness:.28}),copper:mat(0xc77f4a,{metalness:1,roughness:.3}),
 white:mat(0xf1f1ee,{roughness:.32}),gloss:mat(0xf6f6f4,{roughness:.1}),lacq:mat(0xecebe6,{roughness:.36}),plastic:mat(0xe9e9e5,{roughness:.45}),greyP:mat(0x8b9096,{roughness:.55}),
 blk:mat(0x17181a,{roughness:.42}),blkM:mat(0x1c1d1f,{roughness:.38,metalness:.6}),dark:mat(0x2a2d31,{roughness:.55}),rubber:mat(0x131313,{roughness:.92}),glassB:mat(0x07080a,{roughness:.05,metalness:.1}),
 tint:mat(0x0c1216,{roughness:.04,metalness:.35}),red:mat(0xb82222,{roughness:.4}),yel:mat(0xf0bd25,{roughness:.45}),blue:mat(0x1f5fa8,{roughness:.45}),orange:mat(0xe2701c,{roughness:.45}),
 lcd:mat(0x8cc7e8,{emissive:0x3a8cc0,emissiveIntensity:.7,roughness:.2}),grn:mat(0x38d070,{emissive:0x1fae50,emissiveIntensity:1.2}),lit:mat(0xfff1d8,{emissive:0xffd9a0,emissiveIntensity:2.2}),
 amber:mat(0xff9a1f,{emissive:0xb85a00,emissiveIntensity:.5,roughness:.25}),redL:mat(0xc81818,{emissive:0x6a0505,emissiveIntensity:.5,roughness:.25}),lens:mat(0xe9eef2,{roughness:.04,metalness:.25}),
 linen:tmat([3,3],{color:0xf0ece3,roughness:.95,bumpMap:T.weave,bumpScale:.35}),duvet:tmat([3,3],{color:0x5f7884,roughness:.95,bumpMap:T.weave,bumpScale:.5}),cush:tmat([2.5,2.5],{color:0x5b6875,roughness:.95,bumpMap:T.weave,bumpScale:.8}),
 curt:tmat([3,3],{color:0x54636f,roughness:.95,side:D2,bumpMap:T.weave,bumpScale:.6}),shc:mat(0xf0eee8,{roughness:.75,side:D2}),
 frp:tmat([5,5],{color:0xf0f0ec,roughness:.34,bumpMap:T.peb,bumpScale:.9}),skin:tmat([48,24],{color:0xfafbfb,roughness:.38,metalness:.12,bumpMap:T.skinB,bumpScale:1.4}),
 pink:tmat([14,14],{color:0xee9db5,roughness:1,bumpMap:T.fluff,bumpScale:4}),pave:tmat([90,90],{map:T.pave,color:0xb9b3a8,roughness:.97,transparent:true}),
 pv:new THREE.MeshStandardMaterial({map:T.pv,roughness:.12,metalness:.25}),tyre:new THREE.MeshStandardMaterial({color:0x1b1b1c,roughness:.93,bumpMap:T.tread,bumpScale:5}),
 body:mat(0xfafafa,{roughness:.16,metalness:.05}),mirror:mat(0xf4f8fa,{metalness:1,roughness:.02})};

// ---------- assembler ----------
const merge=(list,root)=>{const by=new Map();for(const m of list){m.updateMatrix();const g=(m.geometry.index?m.geometry.toNonIndexed():m.geometry).applyMatrix4(m.matrix);if(!by.has(m.material))by.set(m.material,[]);by.get(m.material).push(g);}
 for(const[m,gs]of by){let n=0;for(const g of gs)n+=g.attributes.position.count;const o={position:new Float32Array(n*3),normal:new Float32Array(n*3),uv:new Float32Array(n*2)};let k=0;
  for(const g of gs){for(const a of['position','normal'])o[a].set(g.attributes[a].array,k*3);if(g.attributes.uv)o.uv.set(g.attributes.uv.array,k*2);k+=g.attributes.position.count;}
  const q=new THREE.BufferGeometry();for(const a in o)q.setAttribute(a,new THREE.BufferAttribute(o[a],a==='uv'?2:3));
  const e=new THREE.Mesh(q,m);e.castShadow=!m.transparent;e.receiveShadow=true;root.add(e);}return root};
const asm=()=>{const L=[],add=(geo,m,x=0,y=0,z=0,r)=>{const e=new THREE.Mesh(geo,m);e.position.set(x,y,z);if(r)e.rotation.set(...r);L.push(e);return e};
 const a={L,add,
  box:(x0,y0,z0,x1,y1,z1,m,r=0)=>{const w=x1-x0,h=y1-y0,d=z1-z0,x=(x0+x1)/2,y=(y0+y1)/2,z=(z0+z1)/2,q=Math.min(r,w/2.02,h/2.02,d/2.02);return add(wuv(q>.02?new RoundedBoxGeometry(w,h,d,2,q):new THREE.BoxGeometry(w,h,d),m,x,y,z),m,x,y,z)},
  cyl:(x,y,z,r,h,m,ax='y',seg=24,r2=r,open=false)=>add(new THREE.CylinderGeometry(r2,r,h,seg,1,open),m,x,y,z,ax==='x'?[0,0,-Math.PI/2]:ax==='z'?[Math.PI/2,0,0]:null),
  ring:(x,y,z,R,r,m,ax='z',seg=40)=>add(new THREE.TorusGeometry(R,r,6,seg),m,x,y,z,ax==='y'?[Math.PI/2,0,0]:ax==='x'?[0,Math.PI/2,0]:null),
  tube:(pts,r,m,t=.5,seg=6)=>add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>V(...p)),false,'catmullrom',t),pts.length*8,r,seg+4,false),m),
  lathe:(pts,m,x,y,z,sx=1,sz=1,seg=36)=>{const e=add(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),seg),m,x,y,z);e.scale.set(sx,1,sz);return e},
  // polygon (list of [u,v]) extruded along an axis: 'z' = drawn in xy; 'x' = drawn in zy
  ext:(poly,len,m,x,y,z,ax='z',bev=0,hole)=>{const mk=(C,p)=>{const s=new C();p.forEach(([u,v],i)=>i?s.lineTo(u,v):s.moveTo(u,v));s.closePath&&s.closePath();return s};const s=mk(THREE.Shape,poly);if(hole)for(const h of hole)s.holes.push(mk(THREE.Path,h));
   const g=new THREE.ExtrudeGeometry(s,{depth:len-2*bev,bevelEnabled:bev>0,bevelSize:bev,bevelThickness:bev,bevelOffset:-bev,bevelSegments:4,curveSegments:16});g.translate(0,0,bev);return add(g,m,x,y,z,ax==='x'?[0,-Math.PI/2,0]:null)},
  // decal: text / drawing on a plane facing +z (or up)
  decal:(x,y,z,w,h,f,o={})=>{const px=o.px||40,c=cv(Math.round(w*px),Math.round(h*px),f),t=tx(c);const m=new THREE.MeshStandardMaterial({map:t,roughness:o.rough??.4,transparent:!!o.alpha,emissive:o.glow?0xffffff:0,emissiveMap:o.glow?t:null,emissiveIntensity:o.glow||0});return add(new THREE.PlaneGeometry(w,h),m,x,y,z,o.up?[-Math.PI/2,0,0]:null)},
  done:()=>merge(L,new THREE.Group())};return a};
const word=(t,o={})=>(g,w,h)=>{if(o.bg){g.fillStyle=o.bg;g.fillRect(0,0,w,h)}g.fillStyle=o.c||'#fff';const L=t.split('|');g.textAlign='center';g.textBaseline='middle';L.forEach((s,i)=>{let f=h/L.length*.72;g.font=`${o.w||700} ${f}px Arial,sans-serif`;const q=g.measureText(s).width;if(q>w*.92){f*=w*.92/q;g.font=`${o.w||700} ${f}px Arial,sans-serif`}g.fillText(s,w/2,h*(i+.5)/L.length)})};
const circle=(r,n=28,cx=0,cy=0)=>Array.from({length:n},(_,i)=>[cx+r*Math.cos(i/n*6.2832),cy+r*Math.sin(i/n*6.2832)]);
const rrect=(x0,y0,x1,y1,r,n=5)=>{const o=[];for(const[cx,cy,s]of[[x1-r,y1-r,0],[x0+r,y1-r,1],[x0+r,y0+r,2],[x1-r,y0+r,3]])for(let i=0;i<=n;i++){const t=(s+i/n)*Math.PI/2;o.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}return o};

// ---------- fronts, cabinets ----------
const front=(a,x0,y0,x1,y1,z,t,style,m)=>{                                    // one door / drawer front, face at z+t
 if(style==='slab'){a.box(x0,y0,z,x1,y1,z+t,m,.06);return}
 const f=Math.min(2.4,(y1-y0)*.24);a.box(x0+f-.05,y0+f-.05,z,x1-f+.05,y1-f+.05,z+t*.55,m);        // recessed centre panel
 a.box(x0,y0,z,x0+f,y1,z+t,m,.05);a.box(x1-f,y0,z,x1,y1,z+t,m,.05);a.box(x0+f,y0,z,x1-f,y0+f,z+t,m,.05);a.box(x0+f,y1-f,z,x1-f,y1,z+t,m,.05)};
const pull=(a,x,y,z,len,ax)=>{const d=1.1;if(ax==='v'){a.box(x-.2,y,z+d-.35,x+.2,y+len,z+d,M.blkM,.12);for(const q of[.6,len-.9])a.box(x-.15,y+q,z,x+.15,y+q+.3,z+d-.2,M.blkM)}
 else{a.box(x,y-.2,z+d-.35,x+len,y+.2,z+d,M.blkM,.12);for(const q of[.6,len-.9])a.box(x+q,y-.15,z,x+q+.3,y+.15,z+d-.2,M.blkM)}};
const P={
 // wall / base cabinet: hollow carcass, doors, bar pulls. o:{doors,style,m,pull:'b'|'t'|null,t,open}
 cabinet(W,H,D,o={}){const a=asm(),m=o.m||M.lacq,t=.75,n=o.doors??2,F=D-t;
  a.box(0,0,0,t,H,F,m);a.box(W-t,0,0,W,H,F,m);a.box(t,0,0,W-t,t,F,m);a.box(t,H-t,0,W-t,H,F,m);a.box(t,t,0,W-t,H-t,.25,m);a.box(t,H/2-.35,.25,W-t,H/2+.35,F-.6,m);
  for(let i=0;i<n;i++){const x0=W/n*i+.06,x1=W/n*(i+1)-.06;front(a,x0,.06,x1,H-.06,F+.03,t-.03,o.style,m);
   if(o.pull!==null){const L=Math.min(5,H*.4),x=n===1?(o.hinge==='l'?x1-1.3:x0+1.3):i%2?x0+1.3:x1-1.3;pull(a,x,o.pull==='t'?H-1.6-L:1.6,D,L,'v')}}return a.done()},
 // fronts only (carcass drawn separately). o.cells:[[x0,y0,x1,y1,'v-l'|'v-r'|'h']]
 // roto-moulded tanks
 tank(W,H,D,o={}){const a=asm(),m=o.m||mat(0xeef0ea,{transparent:true,opacity:.78,roughness:.3,depthWrite:false});a.box(0,0,0,W,H,D,m,1.4);const n=Math.round(W/8);for(let i=1;i<n;i++)a.box(W*i/n-.5,1,D-.02,W*i/n+.5,H-1,D+.02,m,.01);for(const x of o.straps||[])a.box(x-.75,-.05,-.05,x+.75,H+.05,D+.05,M.galv);return a.done()},
 fronts(W,H,D,o){const a=asm();for(const[x0,y0,x1,y1,h]of o.cells){front(a,x0+.06,y0+.06,x1-.06,y1-.06,0,D,o.style,o.m||M.lacq);
   if(h==='h')pull(a,(x0+x1)/2-3,y1-(y1-y0>8?2:(y1-y0)/2),D,6,'h');else if(h)pull(a,h==='v-l'?x0+1.4:x1-1.4,o.low?y0+2:y1-8,D,6,'v')}return a.done()},
 // ---------- kitchen ----------
 fridge(W,H,D){const a=asm(),d=2.4,C=H-2.15,s=C*.71;                          // Galanz GLR10TS5F: 59.7" case, 61.85" to the top of the hinge cap; grey cabinet, stainless-look doors, recessed grips
  a.box(0,1,0,W,C,D-d-.25,M.greyP,.25);a.box(.4,0,1,W-.4,1,D-d-1,M.blk);a.box(.1,1,D-d-.25,W-.1,C-.1,D-d,M.rubber);
  a.box(0,1.2,D-d,W,s-.6,D,M.ss,.35);a.box(0,s+.6,D-d,W,C,D,M.ss,.35);
  a.box(.3,s-.7,D-d,W-.3,s+.7,D-.9,M.blk);a.box(W-3.4,C-.1,D-d-2.2,W-.4,H,D-.8,M.greyP,.3);
  a.decal(W/2,C-3.4,D+.012,3.6,.7,word('Galanz',{c:'#33373b'}),{alpha:true});return a.done()},
 microwave(W,H,D){const a=asm(),f=D-1.1,cp=W-4.6;                              // Toshiba ML-EM09PA(BS)
  a.box(0,.4,0,W,H,f,M.dark,.15);for(const x of[1.2,W-1.2])for(const z of[1.5,D-3])a.cyl(x,.2,z,.5,.4,M.rubber);
  a.box(0,.4,f,cp-.05,H,D,M.ssdk,.18);a.box(1,1.6,D-.05,cp-1.1,H-1.2,D+.02,M.glassB);a.box(cp,.4,f,W,H,D,M.ssdk,.18);
  a.decal(cp+2.3,H-1.7,D+.02,3.4,1.1,word('12:00',{bg:'#05080a',c:'#9fe8ff',w:400}),{glow:.9});
  a.decal(cp+2.3,H-5.6,D+.02,3.4,5.8,(g,w,h)=>{g.fillStyle='#15171a';g.fillRect(0,0,w,h);g.fillStyle='#c9ced3';g.textAlign='center';g.textBaseline='middle';const K=['Popcorn','Potato','Pizza','1','2','3','4','5','6','7','8','9','Power','0','Clock'];K.forEach((k,i)=>{g.font=`${k.length>1?13:21}px Arial`;g.fillText(k,w*(i%3+.5)/3,h*((i/3|0)+.5)/5)})},{});
  a.box(cp+.6,.9,D-.02,W-.6,2,D+.1,M.ssdk,.1);a.decal(cp/2-.2,.98,D+.02,2.6,.5,word('TOSHIBA',{c:'#d0d4d8'}),{alpha:true});return a.done()},
 cooktop(W,H,D){const a=asm();                                                 // True Induction TI-2BN, two hobs front/back, touch strip on the aisle edge
  a.box(0,0,0,W,H,D,M.glassB,.08);
  a.decal(W/2,H+.012,D/2,W-.4,D-.4,(g,w,h)=>{g.strokeStyle='rgba(215,220,226,.85)';g.lineWidth=2.2;const s=h/(D-.4);for(const[c,r]of[[6,3.6],[14,3.6]]){for(const q of[r,r*.55]){g.beginPath();g.arc(w/2,c*s,q*s,0,7);g.stroke()}g.beginPath();g.moveTo(w/2-10,c*s);g.lineTo(w/2+10,c*s);g.moveTo(w/2,c*s-10);g.lineTo(w/2,c*s+10);g.stroke()}
   g.fillStyle='rgba(225,230,235,.9)';g.font='600 16px Arial';g.textAlign='center';g.fillText('true induction',w/2,h-10);for(let i=0;i<7;i++){g.beginPath();g.arc(w*(i+1)/8,h-46,9,0,7);g.lineWidth=1.6;g.stroke();g.fillText('−+◌⏻◌−+'[i],w*(i+1)/8,h-40)}g.fillStyle='#ff4a3a';g.font='700 26px monospace';g.fillText('8',w*.3,h-66);g.fillText('5',w*.7,h-66)},{up:true,alpha:true,rough:.1});return a.done()},
 sink(W,H,D){const a=asm(),x0=(W-21)/2,x1=W-x0,z1=D-1.6,z0=z1-15.75,b=-7.5,t=.12;    // Karran PT30: 25 x 22 rim, 21 x 15-3/4 x 7-1/2 bowl (z=D is the aisle edge); bowl hangs below y=0
  a.ext(rrect(0,0,W,D,.7),.12,M.ss,0,0,D,'z',0,[rrect(x0,D-z1,x1,D-z0,.6)]).rotation.x=-Math.PI/2;
  a.box(x0-t,b,z0,x0,.02,z1,M.ss);a.box(x1,b,z0,x1+t,.02,z1,M.ss);a.box(x0-t,b,z0-t,x1+t,.02,z0,M.ss);a.box(x0-t,b,z1,x1+t,.02,z1+t,M.ss);a.box(x0-t,b-t,z0-t,x1+t,b,z1+t,M.ss);
  const c=[(x0+x1)/2,(z0+z1)/2];a.cyl(c[0],b+.04,c[1],2.2,.1,M.chrome);a.cyl(c[0],b+.1,c[1],1.5,.05,M.dark);
  for(let x=x0+1;x<=x1-.9;x+=1.9)a.cyl(x,b+.7,c[1],.09,14.4,M.chrome,'z',6);for(const z of[z0+.8,c[1]-3,c[1]+3,z1-.8])a.cyl(c[0],b+.6,z,.11,19.6,M.chrome,'x',6);return a.done()},
 faucet(W,H,D){const a=asm(),c=W/2,m=M.ss;                                    // Glacier Bay Halwin pull-down gooseneck, 1-hole on a 3-hole deck plate
  a.box(0,0,0,W,.25,2.4,m,.1);a.cyl(c,1.6,1.2,1,2.8,m,'y',24,.85);const r=(D-2.6)/2,y=H-r-.5;
  a.tube([[c,2.8,1.2],[c,y*.6,1.2],[c,y,1.2],[c,y+r*.72,1.2+r*.3],[c,y+r,1.2+r],[c,y+r*.72,1.2+r*1.7],[c,y,1.2+2*r],[c,y-1.2,1.2+2*r]],.48,m,.5,8);
  a.cyl(c,y-3,1.2+2*r,.72,3.8,m,'y',20,.6);a.cyl(c,y-4.95,1.2+2*r,.66,.12,M.blk);a.cyl(c+1.2,2,1.2,.5,1.2,m,'x');a.tube([[c+1.7,2,1.2],[c+2.4,3,1.2],[c+3,4.7,1.2]],.2,m);return a.done()},
 // ---------- HVAC ----------
 splitHead(W,H,D){const a=asm(),q=[[0,0],[D*.55,0],[D*.86,H*.2],[D,H*.42],[D,H*.86],[D*.9,H],[0,H]];      // Pioneer Quantum Ultra high-wall head
  a.ext(q,W,M.gloss,W,0,0,'x',.35);a.ext([[D*.56,.12],[D*.88,H*.21],[D*.84,H*.25],[D*.5,.3]],W-3,M.greyP,W-1.5,0,.16,'x');a.box(.5,H*.28,D-.55,W-.5,H*.285+.06,D+.01,M.greyP);
  a.decal(W-5,H*.62,D+.012,2,.9,word('72',{c:'#7fc9ee',w:400}),{alpha:true,glow:.5});a.decal(3.6,H*.74,D+.012,3.6,.5,word('PIONEER',{c:'#51565c'}),{alpha:true});return a.done()},
 condenser(W,H,D){const a=asm(),cx=W*.42,cy=H/2+.4,R=Math.min(H*.43,W*.36);     // Pioneer outdoor unit, wire guard over the fan
  a.box(0,.8,0,W,H,D-.5,M.plastic,.3);for(const x of[3,W-6])a.box(x,0,0,x+3,.8,D,M.galv);
  a.cyl(cx,cy,D-.48,R,.06,M.blk,'z',40);for(let i=0;i<3;i++){const b=a.box(-1.7,1,-.03,1.7,R*.92,.03,M.dark,.02);b.position.set(cx+Math.sin(i*2.094)*R*.48,cy+Math.cos(i*2.094)*R*.48,D-.4);b.rotation.set(.08,0,-i*2.094,'ZXY')}
  a.cyl(cx,cy,D-.3,1.5,.4,M.dark,'z');for(let i=1;i<=9;i++)a.ring(cx,cy,D-.1,R*i/9,.05,M.dark,'z',36);for(let i=0;i<8;i++){const t=i*Math.PI/4;a.tube([[cx,cy,D-.05],[cx+R/2*Math.cos(t),cy+R/2*Math.sin(t),D-.05],[cx+R*Math.cos(t),cy+R*Math.sin(t),D-.08]],.06,M.dark,.5,2)}
  a.box(W*.82,1.2,D-.5,W-.3,H-.4,D-.35,M.plastic,.05);a.decal(W*.91,H*.8,D-.34,3.6,.6,word('PIONEER',{c:'#40464c'}),{alpha:true});for(let i=0;i<8;i++)a.box(W-.02,3+i*2,2,W+.02,3.6+i*2,D-3,M.greyP);return a.done()},
 // ---------- wet bath ----------
 toilet(W,H,D){const a=asm(),c=W/2,cz=D-W*.56,g=M.gloss;                       // Dometic 310: 15 W x 20 H x 19 D, 18" seat, pedal at the base
  a.lathe([[0,0],[5.2,0],[5.4,.6],[4.6,2.5],[4.2,6],[4.6,9.5],[6,13],[6.9,15.6],[7,16.8],[0,16.8]],g,c,0,cz,1,1.12);
  a.box(c-4.4,0,.3,c+4.4,15,cz,g,1.2);a.box(c-6.2,14.6,0,c+6.2,H,3.4,g,.9);
  const q=[];for(let i=0;i<40;i++){const t=i/40*6.2832,s=Math.sin(t);q.push([7.4*Math.cos(t),s*(s>0?8.2:7.2)])}
  a.ext(q,.8,M.white,c,16.9,cz,'z',.25).rotation.x=Math.PI/2;L(a).position.y=17.7;a.ext(q,.7,M.white,c,18.45,cz,'z',.3).rotation.x=Math.PI/2;
  for(const x of[-3,3])a.cyl(c+x,17.9,2.9+1.4,.5,1.8,M.white,'x');a.box(c-7.2,1.4,cz+.5,c-4.2,2.1,cz+5,g,.3);a.box(c-4.4,1.5,cz,c-3.6,2.2,cz+2,M.chrome);return a.done()},
 pan(W,H,D,o={}){const a=asm(),r=1.6,f=1.1,m=M.gloss;                          // 48 x 32 acrylic pan: raised rim, floor falls to the drain
  a.box(0,0,0,r,H,D,m,.25);a.box(W-r,0,0,W,H,D,m,.25);a.box(0,0,0,W,H,r,m,.25);a.box(0,0,D-r,W,H,D,m,.25);a.box(r-.3,0,r-.3,W-r+.3,f,D-r+.3,m);
  const x=o.drain==='l'?3:W-3;a.cyl(x,f+.03,D/2,2.1,.08,M.chrome);for(let i=0;i<6;i++)a.cyl(x+1.1*Math.cos(i*1.047),f+.075,D/2+1.1*Math.sin(i*1.047),.28,.02,M.blk);return a.done()},
 valve(W,H,D){const a=asm(),R=W/2;a.cyl(R,H/2,.12,R,.24,M.chrome,'z',40);a.cyl(R,H/2,1,.95,1.6,M.chrome,'z');a.box(R-.35,H/2-.2,1.3,R+.35,H/2+3,D,M.chrome,.2);return a.done()},   // Moen Adler
 rain(W,H,D){const a=asm(),R=W/2;a.cyl(R,.2,R,R,.4,M.chrome,'y',44);a.cyl(R,-.01,R,R-.5,.02,M.greyP,'y',44);a.cyl(R,.7,R,1.1,.7,M.chrome,'y',24,.6);a.cyl(R,H/2+.4,R,.42,H-.8,M.chrome);a.cyl(R,H-.12,R,1.3,.24,M.chrome);return a.done()},
 pleat(W,H,D,o={}){const n=Math.max(24,Math.round(W*4)),am=D/2-.05,w=o.waves||Math.max(2,Math.round(W/3)),g=new THREE.PlaneGeometry(W,H,n,6),p=g.attributes.position;        // hanging fabric
  for(let i=0;i<p.count;i++){const u=(p.getX(i)+W/2)/W,v=(p.getY(i)+H/2)/H;p.setZ(i,Math.sin(u*w*6.2832)*am*(.75+.25*(1-v))+Math.sin(u*w*2.3+v*2)*am*.12)}g.translate(W/2,H/2,D/2);g.computeVertexNormals();const a=asm();a.add(g,o.m||M.curt);return a.done()},
 fold(W,H,D){const a=asm(),n=7,p=W/n;for(let i=0;i<n;i++){const b=a.box(-.12,0,-D/2,.12,H,D/2,M.white,.1);b.position.x=p*(i+.5);b.rotation.y=(i%2?1:-1)*.32}a.box(W-.3,H*.45,D*.3,W+.25,H*.45+5,D*.7,M.greyP,.15);return a.done()},   // PVC folding door, stacked
 fanIn(W,H,D,o={}){const a=asm(),R=W/2;a.ring(R,R,D*.4,R-.55,.5,M.white,'z',44);a.cyl(R,R,.12,3.1,.2,M.blk,'z',36);for(let i=1;i<6;i++)a.ring(R,R,D*.5,i*.6,.07,M.plastic,'z',30);for(let i=0;i<6;i++){const t=i*Math.PI/6,b=a.box(-3.1,-.08,0,3.1,.08,.12,M.plastic);b.position.set(R,R,D*.5);b.rotation.z=t}a.cyl(R,R,D*.62,.9,.35,o.lit||M.lit,'z');return a.done()},
 dome(W,H,D){const a=asm(),R=W/2;a.lathe([[R,0],[R,.35],[R*.9,.5],[R*.9,D*.45],[R*.97,D*.5],[R*.93,D*.72],[R*.6,D*.95],[0,D]],M.white,R,R,0).rotation.x=Math.PI/2;return a.done()},   // MaxxFan Dome lid, 9-1/16 dia
 mirror(W,H,D){const a=asm();for(let i=0;i<4;i++)a.box(.03,i*H/4+.03,0,W-.03,(i+1)*H/4-.03,D,M.mirror);return a.done()},
 // ---------- electrical small parts ----------
 plate(W,H,D,o={}){const a=asm(),c=W/2;a.box(0,0,0,W,H,D*.6,M.white,.09);const n=o.gfci?2:2;a.box(c-.65,H/2-1.3,D*.6-.02,c+.65,H/2+1.3,D,M.white,.05);
  for(const s of[-1,1]){const y=H/2+s*.82;a.box(c-.28,y-.05,D,c-.2,y+.3,D+.012,M.blk);a.box(c+.2,y-.02,D,c+.28,y+.27,D+.012,M.blk);a.cyl(c,y-.22,D+.004,.09,.014,M.blk,'z',10)}
  if(o.gfci){a.box(c-.45,H/2-.14,D,c-.03,H/2+.14,D+.03,M.blk);a.box(c+.03,H/2-.14,D,c+.45,H/2+.14,D+.03,M.red);a.cyl(c+.52,H/2-.3,D+.01,.05,.02,M.grn,'z',8)}return a.done()},
 dimmer(W,H,D){const a=asm(),c=W/2;a.box(0,0,0,W,H,D*.4,M.white,.08);a.box(c-.45,H/2-.6,D*.38,c-.05,H/2+.6,D*.75,M.plastic,.1);a.box(c+.42,H/2-.95,D*.38,c+.6,H/2+.95,D*.42,M.greyP);a.box(c+.33,H/2+.1,D*.4,c+.69,H/2+.5,D,M.white,.08);return a.done()},
 rocker(W,H,D){const a=asm(),c=W/2;a.box(0,0,0,W,H,D*.35,M.blk,.08);a.box(c-.32,H/2-.62,D*.3,c+.32,H/2+.62,D,M.redL,.1);a.decal(c,H-.3,D*.36,W*.8,.22,word('WATER PUMP',{c:'#ddd'}),{alpha:true,px:120});return a.done()},
 ucp(W,H,D){const a=asm();a.box(0,0,0,W,H,D,M.white,.15);a.decal(W/2,H*.64,D+.01,W*.72,H*.4,word('115°F',{bg:'#0c1a24',c:'#8fdcff',w:500}),{glow:.8});for(const s of[-1,0,1])a.cyl(W/2+s,H*.22,D+.03,.28,.08,M.greyP,'z',16);return a.done()},
 alarm(W,H,D){const a=asm();a.box(0,0,0,W,H,D,M.white,.45);for(let i=0;i<5;i++)a.box(W*.5,H*.25+i*.36,D-.02,W*.88,H*.25+.14+i*.36,D+.01,M.greyP);a.cyl(W*.25,H*.5,D,.5,.1,M.plastic,'z');a.cyl(W*.25,H*.78,D,.09,.06,M.grn,'z',10);a.decal(W*.68,H*.82,D+.01,1.8,.36,word('FIRST ALERT',{c:'#8a1f1f'}),{alpha:true,px:90});return a.done()},
 pod(W,H,D,o={}){const a=asm(),R=W/2;a.lathe([[1.05,.1],[1.08,0],[R,0],[R,.12],[R-.1,.2],[1.05,.2]],M.blkM,R,0,R);a.cyl(R,.14,R,1.05,.08,o.lit||M.lit,'y',28);a.cyl(R,H/2+.1,R,1.03,H-.2,M.dark);return a.done()},   // Dream Lighting 2.75" recessed, black shell
 sconce(W,H,D,o={}){const a=asm(),c=W/2;a.box(c-1.1,0,0,c+1.1,H,.5,M.blkM,.12);a.tube([[c,H*.7,.4],[c,H*.85,D*.4],[c,H*.8,D*.6]],.16,M.blkM);const q=a.cyl(c,H*.62,D*.68,.95,1.7,M.blkM,'y',24,.7);q.rotation.x=-.25;a.cyl(c,H*.62-.86,D*.68-.2+.42,.8,.06,o.lit||M.lit);return a.done()},
 monitor(W,H,D){const a=asm();a.box(0,0,0,W,H,D,M.blk,.2);a.decal(W/2,H/2,D+.01,W*.82,H*.78,(g,w,h)=>{g.fillStyle='#071019';g.fillRect(0,0,w,h);g.fillStyle='#6fe08a';g.font=`700 ${h*.36}px Arial`;g.textAlign='center';g.fillText('87%',w/2,h*.42);g.fillStyle='#9fd4f5';g.font=`${h*.17}px Arial`;g.fillText('13.3 V',w/2,h*.65);g.fillText('+42 A',w/2,h*.86)},{glow:.9,px:70});return a.done()},
 // ---------- power bay ----------
 battery(W,H,D,o={}){const a=asm(),h=H;                                          // LiTime 12V 280Ah Plus (W = 20.55 long side, terminals on the back edge)
  a.box(0,0,0,W,h-1.1,D,M.dark,.35);a.box(.08,h-1.15,.08,W-.08,h,D-.08,M.blk,.3);a.box(-.01,h-1.35,-.01,W+.01,h-1.15,D+.01,M.blue);
  for(let i=0;i<9;i++)a.box(1.2+i*2.1,.8,D-.02,1.35+i*2.1,h-2.2,D+.03,M.blk);for(const s of[0,1]){const x=s?W-3.6:3.6;a.tube([[x-1.6,h,D/2],[x-1.3,h+.35,D/2],[x+1.3,h+.35,D/2],[x+1.6,h,D/2]],.17,M.rubber)}
  a.decal(W/2,h*.44,D+.045,W*.62,h*.5,(g,w,q)=>{g.fillStyle='#10161d';g.fillRect(0,0,w,q);g.fillStyle='#2b8fe8';g.fillRect(0,q*.84,w,q*.16);g.fillStyle='#fff';g.font=`800 ${q*.36}px Arial`;g.fillText('LiTime',q*.15,q*.42);g.font=`600 ${q*.17}px Arial`;g.fillText('12V 280Ah Plus · LiFePO4 · 3584Wh',q*.15,q*.7,w-q*.3)});
  a.decal(W/2,h+.012,D/2,6,2,word('LiTime',{c:'#dfe6ee'}),{up:true,alpha:true});return a.done()},
 mppt(W,H,D,o={}){const a=asm(),big=H>10,f=D-.35;                               // EPEver Tracer AN: finned aluminium back, dark face, LCD + 2 buttons, terminals along the bottom
  a.box(.15,.3,0,W-.15,H-.3,D*.45,M.galv);const n=big?18:11;for(let i=0;i<n;i++)a.box(W*(i+.3)/n,.1,0,W*(i+.55)/n,H-.1,D*.5,M.alu);
  a.box(0,H*.16,D*.48,W,H,f,M.dark,.3);a.box(.1,0,D*.48,W-.1,H*.16,f-.25,M.blk,.1);a.box(W*.06,H*.24,f-.02,W*.94,H*.95,D-.02,M.blue,.12);
  a.decal(W/2,H*.68,D,W*.62,H*.3,(g,w,h)=>{g.fillStyle='#a8c9a0';g.fillRect(0,0,w,h);g.fillStyle='#1c2a1c';g.font=`700 ${h*.42}px monospace`;g.fillText('13.6V',w*.1,h*.48,w*.8);g.font=`${h*.2}px monospace`;g.fillText('PV 78.2V 28A',w*.1,h*.82,w*.8)},{glow:.35});
  for(const s of[-1,1])a.cyl(W/2+s*W*.2,H*.4,D,W*.06,.16,M.greyP,'z',20);a.decal(W/2,H*.88,D,W*.5,H*.07,word('EPEVER  MPPT',{c:'#fff'}),{alpha:true,px:70});
  for(let i=0;i<6;i++)a.cyl(W*(i+1)/7,H*.075,f-.22,W*.035,.1,i<2?M.brass:M.galv,'z',12);return a.done()},
 inverter(W,H,D){const a=asm();                                                   // LiTime 3000 W inverter charger, terminals at the bottom
  a.box(0,.8,.25,W,H-.4,D-.05,M.dark,.35);a.box(.2,0,0,W-.2,H,.25,M.galv);for(let i=0;i<9;i++)a.box(-.02,H*.3+i*.62,1,W+.02,H*.3+.3+i*.62,D-1,M.blk);
  a.decal(W/2,H*.78,D-.03,W*.66,2.3,word('230 W|13.3 V',{bg:'#0a1c2b',c:'#8fd6ff',w:500}),{glow:.8});for(let i=0;i<4;i++)a.cyl(W*(.23+i*.18),H*.64,D,.32,.14,M.greyP,'z',16);a.decal(W/2,H*.5,D-.03,W*.8,1.5,word('LiTime|3000W INVERTER CHARGER',{c:'#e8eef4'}),{alpha:true});
  a.box(.4,.9,D-.12,W-.4,3.2,D+.02,M.blk,.1);return a.done()},
 loadctr(W,H,D,o={}){const a=asm(),B=o.breakers||[],f=D-.4;                      // Square D QO816L100DS, cover off so the breakers read
  a.box(0,0,0,W,H,f-.6,M.greyP,.08);a.box(-.02,0,f-.7,.5,H,D-.1,M.greyP);a.box(W-.5,0,f-.7,W+.02,H,D-.1,M.greyP);a.box(0,H-.7,f-.7,W,H,D-.1,M.greyP);a.box(0,0,f-.7,W,.7,D-.1,M.greyP);a.box(.5,.7,f-.6,W-.5,H-.7,f-.55,M.galv);
  B.forEach(([A,n],i)=>{const y=H-2-i*1.25;if(A==='—')return;a.box(W*.22,y-.52,f-.6,W*.7,y+.52,D-.02,M.blk,.06);a.box(W*.5,y-.2,D-.04,W*.62,y+.2,D+.28,M.dark,.06);a.decal(W*.37,y,D-.015,1.6,.6,word(A+'A',{c:'#fff'}),{alpha:true});a.decal(W*.83,y,f-.53,1.6,.5,word(n,{bg:'#f4f4ee',c:'#222'}),{px:90})});return a.done()},
 dinbox(W,H,D){const a=asm();a.box(0,0,0,W,H,D-.8,M.plastic,.25);for(let i=0;i<3;i++){const x=W*(i+.5)/3;a.box(x-.85,H*.25,D-.85,x+.85,H*.8,D-.35,M.dark,.06);a.box(x-.3,H*.5,D-.36,x+.3,H*.68,D,M.red,.06);a.decal(x,H*.14,D-.79,1.7,.5,word('PV '+'ABC'[i]+' 20A',{c:'#333'}),{alpha:true,px:80})}return a.done()},
 classT(W,H,D){const a=asm();a.box(0,0,0,W,H,D*.35,M.blk,.1);a.box(.2,.3,D*.3,W-.2,H-.3,D,mat(0xdfe8ee,{transparent:true,opacity:.3,roughness:.05,depthWrite:false}),.2);a.cyl(W/2,H/2,D*.6,.7,W*.5,M.brass,'x');for(const x of[.7,W-.7])a.cyl(x,H/2,D*.45,.28,1,M.galv,'z',6);return a.done()},
 mswitch(W,H,D){const a=asm();a.box(0,0,0,W,H,D*.55,M.blk,.3);a.cyl(W/2,H/2,D*.62,W*.42,D*.2,M.red,'z',32);a.box(W/2-.32,H*.14,D*.6,W/2+.32,H*.86,D,M.red,.2);a.decal(W/2,H*.92,D*.56,1.2,.3,word('ON',{c:'#fff'}),{alpha:true,px:90});return a.done()},   // Blue Sea 6006 m-Series
 shunt(W,H,D){const a=asm();a.box(0,0,0,W,H,D*.4,M.blk,.08);a.box(.1,H*.2,D*.4,W*.3,H*.8,D*.75,M.brass);a.box(W*.7,H*.2,D*.4,W-.1,H*.8,D*.75,M.brass);for(let i=0;i<4;i++)a.box(W*.3,H*(.26+i*.14),D*.5,W*.7,H*(.33+i*.14),D*.62,M.copper);for(const x of[.6,W-.6])a.cyl(x,H/2,D*.85,.33,D*.3,M.galv,'z',6);return a.done()},
 busbar(W,H,D,o={}){const a=asm(),n=o.studs||4;a.box(0,0,0,W,H,D*.45,o.neg?M.blk:M.red,.12);a.box(.4,H*.2,D*.45,W-.4,H*.8,D*.62,M.copper);for(let i=0;i<n;i++){const x=W*(i+.5)/n;a.cyl(x,H/2,D*.7,.42,D*.14,M.galv,'z',6);a.cyl(x,H/2,D*.86,.19,D*.28,M.galv,'z',12)}return a.done()},
 mega(W,H,D,o={}){const a=asm();a.box(0,0,0,W,H,D*.4,M.blk,.08);a.box(W*.14,H*.26,D*.4,W*.86,H*.74,D*.8,o.m||M.yel,.1);a.decal(W/2,H/2,D*.81,W*.62,.7,word(String(o.a||''),{c:'#111'}),{alpha:true,px:70});for(const y of[H*.12,H*.88]){a.box(W*.25,y-.3,D*.4,W*.75,y+.3,D*.55,M.galv);a.cyl(W/2,y,D*.7,.28,D*.4,M.galv,'z',6)}return a.done()},
 fuseblk(W,H,D,o={}){const a=asm(),F=o.fuses||[];                                 // Blue Sea 5026, 12 circuits, 2 rows of 6 seen from the front (W = long side)
  a.box(0,0,0,W,H,D*.55,M.blk,.12);F.forEach(([A,m],i)=>{const x=W*(.13+.148*(i%6)),y=H*(i<6?.66:.34);a.box(x-.38,y-.12,D*.5,x+.38,y+.12,D,m);a.cyl(x,i<6?H*.9:H*.1,D*.6,.17,.3,M.galv,'z',8)});a.box(W*.95-.2,H*.15,D*.5,W*.95,H*.85,D*.7,M.brass);return a.done()},
 pump(W,H,D){const a=asm(),y=H/2,z=D/2;                                          // Remco Aquajet: motor + pump head + quad ports, feet on rubber
  a.cyl(W*.36,y,z,H*.4,W*.58,M.blk,'x',28);a.cyl(W*.055,y,z,H*.37,W*.06,M.dark,'x',28);a.box(W*.64,y-H*.42,z-D*.42,W*.8,y+H*.42,z+D*.42,M.dark,.4);a.cyl(W*.86,y,z,H*.42,W*.13,M.blk,'x',8);
  for(const s of[-1,1])a.cyl(W*.86,y+H*.1,z+s*D*.42,.55,D*.16,M.greyP,'z',14);a.box(W*.62,y+H*.38,z-1,W*.8,H,z+1,M.blk,.15);for(const x of[W*.16,W*.56])a.box(x-.5,0,z-D*.46,x+.5,.5,z+D*.46,M.rubber,.15);a.box(W*.14,.4,z-1.2,W*.6,y-H*.3,z+1.2,M.dark);
  const q=a.decal(W*.36,y,z+H*.405,W*.36,1.2,word('REMCO|AQUAJET',{c:'#fff'}),{alpha:true});return a.done()},
 filter(W,H,D){const a=asm(),R=W/2;a.lathe([[0,0],[R*.7,0],[R*.8,.4],[R*.86,H*.74],[R*.94,H*.76],[R*.94,H*.8],[0,H*.8]],mat(0x2464a8,{transparent:true,opacity:.72,roughness:.15}),R,0,D/2);a.cyl(R,H*.4,D/2,1.2,H*.66,M.white,'y',20);a.cyl(R,H*.89,D/2,R*.98,H*.18,M.blk,'y',12);a.cyl(R,H*.99,D/2,.35,H*.03,M.red);return a.done()},
 // ---------- openings ----------
 girardDoor(W,H,D){const a=asm();a.box(0,0,0,W,H,D*.45,M.white,.25);a.box(.9,.9,D*.4,W-.9,H-.9,D*.8,M.white,.3);for(let i=0;i<8;i++)a.box(2.4,2.2+i*.72,D*.78,W-2.4,2.55+i*.72,D*.84,M.blk);a.cyl(W/2,H*.66,D*.8,1.9,.12,M.galv,'z',30);a.cyl(W/2,H*.66,D*.84,1.35,.1,M.blk,'z',30);a.box(W/2-.8,H-1.9,D*.78,W/2+.8,H-1.2,D,M.galv,.15);a.decal(W/2,1.5,D*.81,3.6,.5,word('GIRARD',{c:'#555'}),{alpha:true});return a.done()},
 // B&B Molders BM38MR gravity water inlet: 6-1/4 W x 5 H flange, 3-1/8 x 4-3/8 cut-out, 2-3/4 deep, key lock. z=2.75 is the truck skin. o.open = door up, cap off
 waterFill(W,H,D,o={}){const a=asm(),f=2.75,m=M.white,x0=W/2-1.55,x1=W/2+1.55,y0=H/2-2.15,y1=H/2+2.15,c=W/2;
  a.ext(rrect(0,0,W,H,.6),.22,m,0,0,f,'z',.05,[rrect(x0+.1,y0+.1,x1-.1,y1-.1,.35)]);for(const x of[.5,W-.5])for(const y of[.5,H-.5])a.cyl(x,y,f+.23,.16,.06,M.galv,'z',10);
  a.box(x0,y0,.7,x0+.1,y1,f,m);a.box(x1-.1,y0,.7,x1,y1,f,m);a.box(x0,y0,.7,x1,y0+.1,f,m);a.box(x0,y1-.1,.7,x1,y1,f,m);a.box(x0,y0,.6,x1,y1,.7,m);
  a.cyl(c,H/2-.6,.35,.62,.7,m,'z',20);a.cyl(c-.05,H/2+1.5,.35,.25,.7,m,'z',12);                      // hose + vent barbs behind the dish
  a.ring(c,H/2-.6,.85,.72,.13,m,'z',28);a.cyl(c,H/2-.6,.73,.6,.06,M.blk,'z',24);for(let i=-1;i<2;i++)a.box(c-.45,H/2+1.45+i*.18,.7,c+.45,H/2+1.52+i*.18,.76,M.dark);
  if(o.open){a.box(.9,H-.5,f+.2,W-.9,H-.2,f+4.4,m,.1);a.box(c-.5,H-.55,f+3.4,c+.5,H-.5,f+4,M.dark);
   a.tube([[c+.7,H/2-.9,1.2],[c+1.2,H/2-1.6,f+.4],[c+1.3,-.6,f+.7]],.05,M.blk);a.cyl(c+1.3,-1,f+.7,.72,.5,M.blue,'z',24)}
  else{a.box(.9,.3,f+.2,W-.9,H-.3,D,m,.12);a.box(1.2,H-.32,f+.1,W-1.2,H-.1,D-.1,m,.08);a.cyl(c,.95,D,.36,.12,M.chrome,'z',20);a.box(c-.04,.75,D+.05,c+.04,1.15,D+.075,M.blk);a.decal(c,H*.58,D+.012,3.4,1.3,word('POTABLE|WATER ONLY',{c:'#1f5fa8'}),{alpha:true})}return a.done()},
 // Furrion 30 A square inlet, black: 3-1/2 square flange, 4-1/4 tall with the hinge, 2-1/2 behind the skin (z=2.5). o.open = lid up
 shoreInlet(W,H,D,o={}){const a=asm(),f=2.5,c=W/2,m=M.blk;a.cyl(c,c,f/2,1.18,f,M.dark,'z',28);a.ext(rrect(0,0,W,W,.45),.32,m,0,0,f,'z',.06,[circle(1.22,28,c,c)]);
  a.ring(c,c,f+.32,1.28,.1,m,'z',36);for(const x of[.42,W-.42])for(const y of[.42,W-.42])a.cyl(x,y,f+.33,.17,.06,M.galv,'z',10);
  a.cyl(c,H-.4,f+.3,.26,W*.6,m,'x',14);a.box(c-.8,W-.2,f,c+.8,H-.3,f+.3,m,.08);
  a.cyl(c,c,f+.02,1.15,.06,M.greyP,'z',28);for(let i=0;i<3;i++){const t=i*2.094+.5,b=a.box(-.27,-.05,0,.27,.05,.42,M.brass);b.position.set(c+.68*Math.cos(t),c+.68*Math.sin(t),f+.2);b.rotation.z=t+1.571}
  if(o.open){a.box(.15,H-.5,f+.4,W-.15,H,f+3.6,m,.2);a.ring(c,H-.52,f+2,1.2,.09,M.rubber,'y',32)}
  else{a.box(.15,.1,f+.36,W-.15,H-.55,D,m,.3);a.box(c-.7,.02,f+.4,c+.7,.32,D+.02,m,.1);a.decal(c,W*.5,D+.012,2.1,.9,word('30A 125V|SHORE POWER',{c:'#d5d9dd'}),{alpha:true})}return a.done()},
 lpDoor(W,H,D){const a=asm();a.box(0,0,0,W,H,D*.4,M.white,.3);a.box(.8,.8,D*.35,W-.8,H-.8,D*.75,M.white,.35);for(let i=0;i<4;i++)a.box(2.4,2+i*.8,D*.74,W-2.4,2.4+i*.8,D*.79,M.blk);a.cyl(W/2,H-3.1,D*.78,.8,.2,M.chrome,'z');a.decal(W/2,H*.5,D*.76,5,2.4,word('LP GAS|NO SMOKING',{bg:'#c4161c',c:'#fff'}));return a.done()},
 rvDoor(W,H,D){const a=asm(),h=[rrect(4.5,H*.6,W-4.5,H-7,1.4)];a.ext(rrect(.9,.9,W-.9,H-.9,2.2),D*.8,M.white,0,0,D*.05,'z',.08,h);a.ext(rrect(0,0,W,H,2.6),.4,M.alu,0,0,D-.4,'z',.06,[rrect(1.2,1.2,W-1.2,H-1.2,2)]);   // Lippert 24 x 72 entry door; z=D is outside
  for(const z of[D*.02,D*.82])a.ext(rrect(3.9,H*.6-.6,W-3.9,H-6.4,1.8),.25,M.blk,0,0,z,'z',.05,h);a.box(4.4,H*.6,D*.4,W-4.4,H-7,D*.45,mat(0x35444c,{transparent:true,opacity:.62,roughness:.04,metalness:.3}));
  a.box(W-4.2,H*.42,D*.85,W-1.8,H*.42+5,D+.2,M.blk,.3);a.box(W-3.8,H*.42+1.2,D+.15,W-2.2,H*.42+4,D+.7,M.blkM,.25);a.box(W-4,H*.42,-.35,W-2,H*.42+4,D*.06,M.blk,.2);for(const y of[8,H/2,H-10])a.box(-.1,y,D*.8,.9,y+3,D+.1,M.alu,.15);return a.done()},
 // ---------- soft goods + furniture ----------
 pillow(W,H,D,o={}){const g=new THREE.SphereGeometry(1,36,20),p=g.attributes.position,s=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),e);
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),X=s(x,.45),Z=s(z,.45),w=1-.09*(Math.cos(X*2.6)*0+Math.pow(Math.abs(X),6)*(1-Math.pow(Math.abs(Z),4)));p.setXYZ(i,X*W/2*(1-.05*(1-Z*Z)),s(y,.85)*H/2*w+Math.sin(X*7+Z*4)*.07,Z*D/2*(1-.06*(1-X*X)))}
  g.translate(W/2,H/2,D/2);g.computeVertexNormals();const a=asm();a.add(g,o.m||M.linen);return a.done()},
 // quilt over the mattress: soft folds, turned-back top edge, drops over the aisle edge (x=W)
 duvet(W,H,D,o={}){const nx=90,nz=90,g=new THREE.PlaneGeometry(1,1,nx,nz),p=g.attributes.position,drop=o.drop||7,Lx=W+drop;
  for(let i=0;i<p.count;i++){const u=p.getX(i)+.5,v=p.getY(i)+.5,s=u*Lx;let x=Math.min(s,W),y=H,z=v*D;const q=Math.sin(x*.16+z*.05)*Math.sin(z*.13-x*.04)*.35+Math.sin(x*.33+z*.21)*.14+Math.sin(z*.5+x*.11)*.08;y+=q*.8-.4;
   if(s>W-2){const t=s-(W-2),r=2;if(t<r*1.5708){x=W-2+r*Math.sin(t/r);y-=r*(1-Math.cos(t/r))}else{x=W+.12*Math.sin(z*.45);y-=r+(t-r*1.5708)}}
   if(s<1.5)y-=(1.5-s)*.6;if(z<1.5)y-=(1.5-z)*.5;p.setXYZ(i,x,y,z)}
  const u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,u.getX(i)*Lx/3,u.getY(i)*D/3);g.index.array.forEach((v,i,A)=>{if(i%3===0){const t=A[i+1];A[i+1]=A[i+2];A[i+2]=t}});g.computeVertexNormals();const m=o.m||M.duvet;m.side=D2;const a=asm();a.add(g,m);return a.done()},
 cushion(W,H,D){const a=asm();a.box(0,0,0,W,H,D,M.cush,Math.min(H,D)*.28);const y=H>D?[.5,H-.5]:[H*.3,H*.7];return a.done()},
 stool(W,H,D){const a=asm();a.cyl(W/2,H-.9,D/2,W*.5,1.8,M.cush,'y',32);a.cyl(W/2,H-1.9,D/2,W*.46,.3,M.blkM,'y',32);for(const s of[0,1]){const z=s?D-1:1;a.tube([[.6,0,z],[W/2,H*.5,z],[W-1.4,H-2,z]],.4,M.blkM,.1);a.tube([[W-.6,0,z],[W/2,H*.5,z],[1.4,H-2,z]],.4,M.blkM,.1)}for(const x of[.6,W-.6])a.cyl(x,.4,D/2,.4,D-1.2,M.blkM,'z',12);return a.done()},
 bracket(W,H,D){const a=asm(),m=M.white;a.box(0,0,0,W,H,.2,m);a.box(0,H-.2,0,W,H,D,m);a.ext([[.2,1.5],[.2,3.2],[D-3.4,H-.2],[D-1.6,H-.2]],.25,m,W/2+.12,0,0,'x');return a.done()},
 table(W,H,D){const a=asm();a.box(0,H-.75,0,W,H,D,M.top,.12);a.box(W/2-1,0,D-3.4,W/2+1,H-1,D-1.6,M.blkM,.2);a.box(W/2-3,H-1,D-4.5,W/2+3,H-.75,D-.5,M.blkM);a.box(W/2-1.4,0,D-3.8,W/2+1.4,.4,D-1.2,M.rubber,.15);return a.done()},
 curtTrack(W,H,D){const a=asm();a.box(0,0,0,W,H,D,M.white,.1);for(let i=0;i<5;i++)a.box(0,-.01,D*.4,W,.02,D*.6,M.blk);return a.done()},
 // ---------- outside ----------
 panel(W,H,D){const a=asm(),f=1.2;a.box(f*.5,H-.22,f*.5,W-f*.5,H-.1,D-f*.5,M.blk);a.add(new THREE.PlaneGeometry(D-2*f*.55,W-2*f*.55),M.pv,W/2,H-.08,D/2,[-Math.PI/2,0,Math.PI/2]);   // 72-cell module, long side = W, black/silver frame
  a.box(0,0,0,W,H,f*.55,M.alu);a.box(0,0,D-f*.55,W,H,D,M.alu);a.box(0,0,0,f*.55,H,D,M.alu);a.box(W-f*.55,0,0,W,H,D,M.alu);return a.done()},
 zbrk(W,H,D){const a=asm();a.box(0,H-.15,0,W,H,D*.45,M.alu);a.box(0,0,D*.4,W,H,D*.5,M.alu);a.box(0,0,D*.45,W,.15,D,M.alu);a.cyl(W/2,.22,D*.75,.3,.2,M.galv,'y',6);return a.done()},
 // International 4200 "High Performance" day cab, BBC 107", BA 39.9" (4300-family figures); body lines approximate. x=0 bumper, x=107 back of cab, y=0 ground, z=0 centreline
 cab(){const a=asm(),b=M.body,K=8;
  const ring=(x,yb,yt,hb,ht,r)=>{const o=[[-hb,yb]];for(let i=0;i<=K;i++){const t=Math.PI-i/K*Math.PI/2;o.push([-ht+r+r*Math.cos(t),yt-r+r*Math.sin(t)])}for(let i=1;i<6;i++){const u=i/6;o.push([(-ht+r)*(1-2*u),yt+Math.sin(u*Math.PI)*1.2])}
   for(let i=0;i<=K;i++){const t=Math.PI/2-i/K*Math.PI/2;o.push([ht-r+r*Math.cos(t),yt-r+r*Math.sin(t)])}o.push([hb,yb]);return o.map(([z,y])=>[x,y,z])};
  const loft=(R,m)=>{const g=new THREE.BufferGeometry(),n=R[0].length,ps=[],ix=[];for(const r of R)for(const q of r)ps.push(...q);for(let i=0;i<R.length-1;i++)for(let j=0;j<n-1;j++){const A=i*n+j,B=A+n;ix.push(A,B,A+1,B,B+1,A+1)}
   g.setAttribute('position',new THREE.Float32BufferAttribute(ps,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(ps.length/3*2),2));g.setIndex(ix);g.computeVertexNormals();a.add(g,m)};
  b.side=D2;loft([ring(5.6,27,48,23,20,5),ring(6.2,27,50.5,25,22.5,6),ring(8.5,27,52.6,27,24.5,7),ring(16,27,55,29,26.5,8),ring(30,27,58.4,31.5,29,9),ring(46,27,61.6,34,31.5,9),ring(59,27,64,36,34,8)],b);           // hood
  const cx=39.9,cy=20.8,arch=[];for(let i=0;i<=20;i++){const t=i/20*Math.PI;arch.push([cx+24.6*Math.cos(t),cy+24.6*Math.sin(t)])}
  const fen=[...arch,[13.5,17],[3,17],[2.4,30],[4.5,42],[11,47.5],[24,51.5],[44,53.5],[60,53],[66.5,50],[66.5,17],[64.5,17]];
  for(const s of[-1,1]){a.ext(fen,19,b,0,0,s>0?27:-46,'z',2.6);a.ext([...arch.map(([x,y])=>[cx+(x-cx)*.985,cy+(y-cy)*.985]),...arch.slice().reverse().map(([x,y])=>[cx+(x-cx)*.93,cy+(y-cy)*.93])],17,M.rubber,0,0,s>0?27.5:-44.5);
   a.box(1.4,29,s>0?26.5:-45.5,7,41.5,s>0?45.5:-26.5,M.dark,1.6);for(const z of[s*31.6,s*40.2]){a.cyl(1.3,35.3,z,4,.5,M.chrome,'x',32);a.cyl(1,35.3,z,3.4,.35,M.lens,'x',32);a.cyl(.8,35.3,z,1.3,.2,M.chrome,'x',20)}a.box(2.4,30,s>0?44.6:-46.2,9,40,s>0?46.2:-44.6,M.amber,.5);
   a.ext([[70,66.5],[97.5,66.5],[97.5,87.5],[95.5,89.5],[79.5,89.5],[77.5,88.3]],.5,M.tint,0,0,s*39.1-.25,'z',.12);                                                         // door glass
   for(const[x0,y0,x1,y1]of[[66.6,28,66.9,66],[99.4,28,99.7,91],[66.6,28,99.7,28.3],[78,91,99.7,91.3]])a.box(x0,y0,s*39-.12,x1,y1,s*39+.12,M.blk);a.tube([[66.75,66,s*39],[77.5,91.1,s*39]],.14,M.blk);
   a.box(92.5,58,s>0?38.8:-40.2,97.5,60.2,s>0?40.2:-38.8,M.blk,.4);
   a.box(66,10,s>0?30:-43,99,11.6,s>0?43:-30,M.galv,.3);a.box(66,18.6,s>0?32:-43,99,20.2,s>0?43:-32,M.galv,.3);a.box(67,10,s>0?30:-32,98,26,s>0?32:-30,M.dark);for(const x of[67,96.5])a.box(x,10,s>0?32:-40,x+1.5,26,s>0?40:-32,M.dark);   // steps
   a.tube([[68,85,s*38.5],[65,86,s*46],[64.5,85,s*50]],.55,M.blk);a.tube([[67,67,s*38.5],[65,66.5,s*46],[64.5,67.5,s*50]],.55,M.blk);a.box(62.4,66,s>0?46.5:-55,65.8,85.5,s>0?55:-46.5,M.blk,1.3);a.box(65.75,72,s>0?47.3:-54.2,65.95,84.6,s>0?54.2:-47.3,M.mirror);a.box(65.75,67,s>0?47.3:-54.2,65.95,71.4,s>0?54.2:-47.3,M.mirror);}
  a.ext([[57,25],[107,25],[107,90],[104.5,94.5],[100,95.6],[76,95.6],[71.5,94],[69.4,91.5],[57.4,63.6]],78,b,0,0,-39,'z',3.2);                       // cab shell
  const ws=a.box(-14.4,-.25,-34.5,14.4,.25,34.5,M.tint,.2);ws.position.set(63.55,78.6,0);ws.rotation.z=Math.atan2(27.9,12);a.box(56.4,63.2,-33,60,64.6,33,M.blk,.4);
  for(const z of[-20,8]){const w=a.box(-.2,0,-.35,.2,20,.35,M.blk);w.position.set(59,66,z+6);w.rotation.set(-.95,0,-.4,'ZXY')}
  a.box(3.6,28.5,-21.5,7,50,21.5,M.chrome,1.4);a.box(3.3,30,-19.8,4.4,48.4,19.8,M.blk,.3);for(let i=0;i<5;i++)a.box(2.8,31.4+i*3.6,-19.6,4,33.2+i*3.6,19.6,M.chrome,.35);                     // grille
  const e=a.box(-1.9,-.3,-1.9,1.9,.3,1.9,M.orange,.1);e.position.set(2.6,39.6,0);e.rotation.set(0,Math.PI/4,Math.PI/2,'ZYX');a.box(2.35,39.1,-1.7,2.65,40.1,1.7,M.blk);
  a.box(0,13,-47,5.5,25.5,47,M.greyP,1.8);for(const z of[-31,31])a.box(-.15,16.5,z-4,.4,21,z+4,M.blk,.5);for(const z of[-14,14])a.tube([[1,14,z],[-1.2,13,z],[1,12,z]],.6,M.blk);
  a.box(8,20,-24,100,30,24,M.dark);for(const z of[-30,-9,0,9,30])a.box(77,95.2,z-1.6,80.5,97,z+1.6,M.amber,.6);a.box(106.6,60,-16,107.1,84,16,M.tint,.15);return a.done()},
 // truck wheel, axle along z. o.dish: outer face shows a front (convex) or dual (deep dish) steel wheel
 wheel(W,H,D,o={}){const a=asm(),R=H/2,r=11.25,w=D,f=o.dual?-1:1;const S=[[r,.8],[r+.9,.3],[R-3,.1],[R-.9,.9],[R,1.9],[R,w-1.9],[R-.9,w-.9],[R-3,w-.1],[r+.9,w-.3],[r,w-.8]];
  a.lathe(S,M.tyre,R,R,0,1,1,56).rotation.x=Math.PI/2;const rim=o.dual?[[0,w-7.5],[4,w-7.5],[4.4,w-6.6],[8.6,w-6.9],[9.6,w-5],[10.4,w-1.6],[11.3,w-.7],[11.4,.8]]:[[0,w-.6],[4,w-.6],[4.4,w-1.4],[8.4,w-1.2],[9.4,w-2.6],[10.4,w-1.6],[11.3,w-.7],[11.4,.8]];
  a.lathe(rim,o.dual?M.whl:M.whl,R,R,0,1,1,48).rotation.x=Math.PI/2;const zf=o.dual?w-6.7:w-1.2;for(let i=0;i<10;i++){const t=i*.6283;a.cyl(R+5.6*Math.cos(t),R+5.6*Math.sin(t),zf+.4,.62,1,M.galv,'z',6)}
  for(let i=0;i<5;i++){const t=i*1.2566+.3;a.cyl(R+7.7*Math.cos(t),R+7.7*Math.sin(t),zf-.02,1.15,.25,M.blk,'z',18)}a.cyl(R,R,o.dual?w-4.6:w+.3,3,o.dual?5:2.2,o.dual?M.dark:M.galv,'z',28,2.7);return a.done()},
};
const L=a=>a.L[a.L.length-1];M.whl=mat(0xe4e6e7,{roughness:.35,metalness:.2,side:D2});

// ---------- placement ----------
// face = the way the product's front points: 'z-' (right wall), 'z+' (left wall), 'x+' (cab wall), 'x-'
const place=(name,face,x0,y0,z0,x1,y1,z1,o)=>{const sw=face[0]==='x',g=P[name](sw?z1-z0:x1-x0,y1-y0,sw?x1-x0:z1-z0,o);
 if(face==='z-'){g.position.set(x1,y0,z1);g.rotation.y=Math.PI}else if(face==='x+'){g.position.set(x0,y0,z1);g.rotation.y=Math.PI/2}else if(face==='x-'){g.position.set(x1,y0,z0);g.rotation.y=-Math.PI/2}else g.position.set(x0,y0,z0);
 g.name=name;g.userData.env=sw?[z1-z0,y1-y0,x1-x0]:[x1-x0,y1-y0,z1-z0];return g};
return {T,M,P,mat,asm,word,wuv,rrect,circle,place,cv,tx};
}
