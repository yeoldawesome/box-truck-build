# exact checker: cable segs vs boxes, cable segs vs cable segs (closest distance)
import json,itertools,sys
d=json.load(open(sys.argv[1]))
B=[b for b in d['B'] if all(abs(b[i+3]-b[i])<60 for i in range(3))]
def segbox(a,b,bx):
    lo=[];hi=[]
    for i in range(3):
        l,h=min(bx[i],bx[i+3]),max(bx[i],bx[i+3]);m=min(.12,(h-l)*.2);lo.append(l+m);hi.append(h-m)
    t0,t1=0,1
    for i in range(3):
        dd=b[i]-a[i]
        if abs(dd)<1e-9:
            if not(lo[i]<a[i]<hi[i]):return None
        else:
            u=(lo[i]-a[i])/dd;v=(hi[i]-a[i])/dd
            if u>v:u,v=v,u
            t0=max(t0,u);t1=min(t1,v)
            if t0>=t1:return None
    return t0,t1
def sub(a,b):return [a[i]-b[i] for i in range(3)]
def dot(a,b):return sum(a[i]*b[i] for i in range(3))
def segdist(p1,q1,p2,q2):
    d1=sub(q1,p1);d2=sub(q2,p2);r=sub(p1,p2);a=dot(d1,d1);e=dot(d2,d2);f=dot(d2,r)
    if a<1e-12 and e<1e-12:return dot(r,r)**.5
    if a<1e-12:s=0;t=min(max(f/e,0),1)
    else:
        c=dot(d1,r)
        if e<1e-12:t=0;s=min(max(-c/a,0),1)
        else:
            b=dot(d1,d2);den=a*e-b*b
            s=min(max((b*f-c*e)/den,0),1) if den>1e-12 else 0
            t=(b*s+f)/e
            if t<0:t=0;s=min(max(-c/a,0),1)
            elif t>1:t=1;s=min(max((b-c)/a,0),1)
    c1=[p1[i]+d1[i]*s for i in range(3)];c2=[p2[i]+d2[i]*t for i in range(3)]
    return dot(sub(c1,c2),sub(c1,c2))**.5
ign=set(a for a in sys.argv[2:])
for c in d['C']:
    p=c['p'];n=len(p)
    for i in range(n-1):
        for bx in B:
            r=segbox(p[i],p[i+1],bx)
            if not r:continue
            if (i==n-2 and r[1]>=0.999) or (i==0 and r[0]<=0.001):continue
            print('BOX',c['n'][:28],i,[round(x,1) for x in p[i]],[round(x,1) for x in p[i+1]],[round(x,2) for x in bx])
C=d['C']
for x,y in itertools.combinations(range(len(C)),2):
    a,b=C[x],C[y]
    if a['n']==b['n'] or any(k in a['n'] for k in ign) or any(k in b['n'] for k in ign):continue
    for i in range(len(a['p'])-1):
        for j in range(len(b['p'])-1):
            dd=segdist(a['p'][i],a['p'][i+1],b['p'][j],b['p'][j+1])
            if dd<a['r']+b['r']-0.02:
                P=[a['p'][i],a['p'][i+1]];Q=[b['p'][j],b['p'][j+1]]
                if any(sum((u[k]-v[k])**2 for k in range(3))**.5<.05 for u in P for v in Q) and dd<.05:continue
                if any(sum((u[k]-v[k])**2 for k in range(3))**.5<.05 for u in (a['p'][0],a['p'][-1]) for v in Q+[b['p'][0],b['p'][-1]]) and dd<.05:continue
                # ignore shared endpoints (connections)
                ends=[a['p'][0],a['p'][-1]];ende=[b['p'][0],b['p'][-1]]
                print('XX',a['n'][:24],i,'|',b['n'][:24],j,round(dd,2))
