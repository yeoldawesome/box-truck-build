// paste into the page (or run through Playwright) with {scene, THREE}: lists every product whose mesh leaves its catalogue W x H x D by > tol inches
globalThis.sizeCheck=({scene,THREE},tol=.12)=>{const out={};scene.traverse(g=>{const e=g.userData.env;if(!e)return;const b=new THREE.Box3();g.children.forEach(m=>{m.geometry.computeBoundingBox();b.union(m.geometry.boundingBox)});
 const d=[b.min.x,b.min.y,b.min.z,b.max.x-e[0],b.max.y-e[1],b.max.z-e[2]].map(v=>+v.toFixed(2));if(d.some((v,i)=>Math.abs(v)>tol))out[g.name+' '+e.map(v=>+v.toFixed(2)).join('x')]=d.join(' ')});return out};
