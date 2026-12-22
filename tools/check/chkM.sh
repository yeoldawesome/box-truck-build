set -e; cd "$(dirname "$0")"; rm -f geoM.json geoM2.json   # never check stale geometry
python3 mkanM.py && timeout 30 node anM.mjs && python3 - <<'PY'
import json
d=json.load(open('geoM.json'))
skip={'lay','left','right','roof','front','struct','deck','chas','top','rear','doorO','doorC','grid','lbl'}
B=[]
for b in d['B']:
    if b['g'] in skip:continue
    bx=b['b'];sz=[abs(bx[i+3]-bx[i]) for i in range(3)]
    if min(sz)<.1:continue
    if bx[0]==2.5 and bx[3]==8.5:continue   # roof gland
    B.append(bx)
json.dump({'B':B,'C':d['C']},open('geoM2.json','w'))
PY
python3 chk3.py geoM2.json "Parallel link" | grep -v "Cold trunk 1 \[4"
