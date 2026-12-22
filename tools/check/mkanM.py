import re,json
h=open(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/../../index.html').read()
m=re.findall(r'<script type="module">(.*?)</script>',h,re.S)[0]
imps=re.findall(r'^import .*?;\s*$',m,re.M)
for i in imps:m=m.replace(i,'')
imps=[re.sub(r"from\s*'[^']+'","from './mockA.mjs'",i) for i in imps]
def rep(a,b):
    global m
    assert a in m,a;m=m.replace(a,b,1)
rep("const B=(a0,b0,c0,a1,b1,c1,m,g)=>{","globalThis.RB=[];globalThis.RC=[];const B=(a0,b0,c0,a1,b1,c1,m,g)=>{RB.push({b:[a0,b0,c0,a1,b1,c1],g,src:'B'});")
rep(" const W=(pts,c,r=.15)=>{"," const W=(pts,c,r=.15)=>{RC.push({pts,r,g:el,name:'W '+c.toString(16)+' '+JSON.stringify(pts[0]).slice(0,40)});")
rep("const box=(x0,y0,z0,x1,y1,z1,m,g,r=0)=>{","const box=(x0,y0,z0,x1,y1,z1,m,g,r=0)=>{RB.push({b:[x0,y0,z0,x1,y1,z1],g,src:'box'});")
rep("const cable=(pts,r,c,g,name,spec,lab)=>{","const cable=(pts,r,c,g,name,spec,lab)=>{RC.push({pts,r,g,name});")
PUT="const put=(name,face,x0,y0,z0,x1,y1,z1,g,o)=>{"
rep(PUT,PUT+"RB.push({b:[x0,y0,z0,x1,y1,z1],g,src:name});")   # products: catalogue envelope
rep("const pipeTo=(g)=>(pts,c,r=.35)=>{","const pipeTo=(g)=>(pts,c,r=.35)=>{for(let i=1;i<pts.length;i++){const[a,b]=[pts[i-1],pts[i]];RB.push({b:[0,1,2].map(k=>Math.min(a[k],b[k])-r).concat([0,1,2].map(k=>Math.max(a[k],b[k])+r)),g,src:'pipe'})}")
st=open(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/stub.js').read()
tail='''
const off=g=>{let o=[0,0,0];while(g){if(g.position){o[0]+=g.position.x||0;o[1]+=g.position.y||0;o[2]+=g.position.z||0}g=g.parent}return o};
const nm=g=>{while(g){if(g.name)return g.name;g=g.parent}return '?'};
import('fs').then(fs=>{fs.writeFileSync(new URL('./geoM.json',import.meta.url),JSON.stringify({B:RB.map(b=>{const o=off(b.g);return {b:[b.b[0]+o[0],b.b[1]+o[1],b.b[2]+o[2],b.b[3]+o[0],b.b[4]+o[1],b.b[5]+o[2]],g:nm(b.g)}}),C:RC.map(c=>{const o=off(c.g);return {n:c.name,r:c.r,p:c.pts.map(p=>[p[0]+o[0],p[1]+o[1],p[2]+o[2]])}})}));process.exit(0)});
'''
open(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/anM.mjs','w').write("\n".join(imps)+"\n"+st+"\n"+m+tail)
