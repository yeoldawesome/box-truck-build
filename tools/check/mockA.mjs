export * from './mock.mjs';
class P{constructor(){this.x=0;this.y=0;this.z=0}set(x,y,z){this.x=x;this.y=y;this.z=z;return this}}
export class Group{constructor(){this.position=new P();this.rotation=new P();this.children=[];this.parent=null;this.isGroup=true}add(...o){o.forEach(c=>{if(c&&typeof c==='object'){try{c.parent=this}catch(e){}this.children.push(c)}});return this}traverse(f){f(this);this.children.forEach(c=>c.traverse&&c.traverse(f))}}
import * as _M from './mock.mjs';
const any=()=>new Proxy(function(){}, {get:(t,k)=>k===Symbol.toPrimitive?()=>0:(k in t&&k!=='length'&&k!=='name'&&k!=='prototype'?t[k]:k==='prototype'?t[k]:any()),apply:()=>any(),construct:()=>any(),set:()=>true}),C=_M.Scene;
export const RoomEnvironment=C,PMREMGenerator=C,CircleGeometry=C,SpotLight=any(),HemisphereLight=C,MeshBasicMaterial=C,CubeCamera=C,WebGLCubeRenderTarget=C;
export const BackSide=1,PCFSoftShadowMap=2,AgXToneMapping=6,ACESFilmicToneMapping=4,HalfFloatType=1016;
const node=()=>{const g=new _M.Group();return new Proxy(g,{get:(t,k)=>k in t?t[k]:any()})};
export const makeKit=()=>({word:()=>any(),M:any(),T:any(),P:new Proxy({}, {get:()=>node}),mat:()=>any(),wuv:g=>g,place:node,asm:()=>new Proxy({}, {get:(t,k)=>k==='done'?node:any()})});
