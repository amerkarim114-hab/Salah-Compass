const S=require('./lib.js');const assert=require('assert');
// Cairo 30.0444N 31.2357E, EET UTC+2, 2026-12-03, Egyptian method. Reference (EGAS published tables) approx.
const t=S.times(2026,12,3,30.0444,31.2357,2,'egypt',1);
const f=Object.fromEntries(Object.entries(t).map(([k,v])=>[k,S.fmt(v)]));console.log('Cairo 2026-12-03',f);
const mins=s=>{const[a,b]=s.split(':').map(Number);return a*60+b};
const near=(k,ref,tol)=>assert(Math.abs(mins(f[k])-mins(ref))<=tol,`${k} ${f[k]} vs ${ref}`);
near('fajr','05:04',4);near('sunrise','06:35',3);near('dhuhr','11:45',3);near('asr','14:36',4);near('maghrib','16:55',3);near('isha','18:17',4);
// Qibla: Cairo ~136.2, London ~118.9, New York ~58.5
assert(Math.abs(S.qibla(30.0444,31.2357)-136.2)<0.6);
assert(Math.abs(S.qibla(51.5074,-0.1278)-118.9)<0.6);
assert(Math.abs(S.qibla(40.7128,-74.006)-58.5)<0.6);
assert(Math.abs(S.distKaaba(30.0444,31.2357)-1280)<30);
// ordering invariant over a year
for(let m=1;m<=12;m++){const x=S.times(2026,m,15,30.0444,31.2357,2,'egypt',1);assert(x.fajr<x.sunrise&&x.sunrise<x.dhuhr&&x.dhuhr<x.asr&&x.asr<x.maghrib&&x.maghrib<x.isha,'order m'+m)}
console.log('salah-compass: all tests passed');
