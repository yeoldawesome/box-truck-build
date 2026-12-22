export * from './mock.mjs';
class P{constructor(){this.x=0;this.y=0;this.z=0}set(x,y,z){this.x=x;this.y=y;this.z=z;return this}}
export class Group{constructor(){this.position=new P();this.rotation=new P();this.children=[];this.parent=null;this.isGroup=true}add(...o){o.forEach(c=>{if(c&&typeof c==='object'){try{c.parent=this}catch(e){}this.children.push(c)}});return this}traverse(f){f(this);this.children.forEach(c=>c.traverse&&c.traverse(f))}}
