// erzeugt land.json aus world-atlas land-110m (Natural Earth, gemeinfrei): node land.js <land-110m.json> <topojson-client.js>
const fs=require('fs'),t=require(require('path').resolve(process.argv[3])),w=JSON.parse(fs.readFileSync(process.argv[2]));const g=t.feature(w,w.objects.land);
const P=[];for(const f of (g.features||[g]))for(const p of f.geometry.coordinates)P.push(p.map(r=>r.map(q=>q.map(v=>+v.toFixed(1)))));const ok=P.filter(p=>{const X=p[0].map(q=>q[0]),Y=p[0].map(q=>q[1]);return!(Math.max(...X)-Math.min(...X)>300&&Math.max(...Y)-Math.min(...Y)<12)}); // Fidschi quer ueber die Datumsgrenze
fs.writeFileSync(__dirname+'/land.json',JSON.stringify(ok));
