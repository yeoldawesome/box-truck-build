import re,sys
src,out,geo=sys.argv[1:4]
h=open(src).read()
m=re.findall(r'<script type="module">(.*?)</script>',h,re.S)[0]
imps=re.findall(r'^import .*?;\s*$',m,re.M)
for i in imps:m=m.replace(i,'')
imps=[re.sub(r"from\s*'[^']+'","from './mockA.mjs'",i) for i in imps]
m=m.replace("const box=(x0,y0,z0,x1,y1,z1,m,g,r=0)=>{","globalThis.RB=[];globalThis.RC=[];const box=(x0,y0,z0,x1,y1,z1,m,g,r=0)=>{RB.push({b:[x0,y0,z0,x1,y1,z1],g});",1)
m=m.replace("const cable=(pts,r,c,g,name,spec,lab)=>{","const cable=(pts,r,c,g,name,spec,lab)=>{RC.push({pts,r,g,name});",1)
PUT="const put=(name,face,x0,y0,z0,x1,y1,z1,g,o)=>{"
m=m.replace(PUT,PUT+"RB.push({b:[x0,y0,z0,x1,y1,z1],g});",1)
st=open(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/stub.js').read()
tail='''
const off=g=>{let o=[0,0,0];while(g){if(g.position){o[0]+=g.position.x||0;o[1]+=g.position.y||0;o[2]+=g.position.z||0}g=g.parent}return o};
import('fs').then(fs=>{fs.writeFileSync('%s',JSON.stringify({B:RB.map(b=>{const o=off(b.g);return [b.b[0]+o[0],b.b[1]+o[1],b.b[2]+o[2],b.b[3]+o[0],b.b[4]+o[1],b.b[5]+o[2]]}),C:RC.map(c=>{const o=off(c.g);return {n:c.name,r:c.r,p:c.pts.map(p=>[p[0]+o[0],p[1]+o[1],p[2]+o[2]])}})}));process.exit(0)});
'''%geo
open(out,'w').write("\n".join(imps)+"\n"+st+"\n"+m+tail)
