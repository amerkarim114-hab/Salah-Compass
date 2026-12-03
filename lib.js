(function(root){
const R=Math.PI/180, D=180/Math.PI;
const sin=x=>Math.sin(x*R), cos=x=>Math.cos(x*R), tan=x=>Math.tan(x*R);
const asin=x=>Math.asin(x)*D, acos=x=>Math.acos(x)*D, atan2=(y,x)=>Math.atan2(y,x)*D;
const fix=(a,b)=>{a=a-b*Math.floor(a/b);return a<0?a+b:a};
function julian(y,m,d){ if(m<=2){y-=1;m+=12} const A=Math.floor(y/100),B=2-A+Math.floor(A/4); return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5 }
function sunPos(jd){ const d=jd-2451545.0; const g=fix(357.529+0.98560028*d,360); const q=fix(280.459+0.98564736*d,360);
 const L=fix(q+1.915*sin(g)+0.020*sin(2*g),360); const e=23.439-0.00000036*d;
 const RA=atan2(cos(e)*sin(L),cos(L))/15; const decl=asin(sin(e)*sin(L)); const eqt=q/15-fix(RA,24); return {decl,eqt:eqt>12?eqt-24:(eqt<-12?eqt+24:eqt)} }
// methods: fajr/isha angles (isha may be minutes after maghrib)
const METHODS={egypt:{fajr:19.5,isha:17.5,name:'Egyptian General Authority of Survey'},mwl:{fajr:18,isha:17,name:'Muslim World League'},karachi:{fajr:18,isha:18,name:'Univ. of Islamic Sciences, Karachi'},makkah:{fajr:18.5,ishaMin:90,name:'Umm al-Qura, Makkah'}};
function times(y,m,d,lat,lon,tz,method,asrFactor){
 method=METHODS[method||'egypt']; asrFactor=asrFactor||1;
 const jd=julian(y,m,d)-lon/(15*24); // midday-ish
 function at(t){const s=sunPos(jd+t/24);return s}
 const noon=12-at(12).eqt;
 const T=a=>{ // hours before/after noon sun at -a degrees
  const s=at(noon); const c=(-sin(a)-sin(lat)*sin(s.decl))/(cos(lat)*cos(s.decl)); return (c>1||c<-1)?NaN:acos(c)/15};
 const dhuhrUTC=noon- lon/15 ; // lon east positive: local solar noon in UTC hours = 12 - lon/15 - eqt
 const dhuhr=dhuhrUTC+tz;
 const s=at(noon);
 const asrA=-atan2(1,asrFactor+tan(Math.abs(lat-s.decl)))*0; // placeholder avoided below
 const asrAngle=acos0=> 0;
 const asrHA=(()=>{const a=Math.atan(1/(asrFactor+Math.tan(Math.abs(lat-s.decl)*R)))*D; const c=(sin(a)-sin(lat)*sin(s.decl))/(cos(lat)*cos(s.decl)); return acos(c)/15})();
 const sr=T(0.833), fa=T(method.fajr);
 const fajr=dhuhr-fa, sunrise=dhuhr-sr, asr=dhuhr+asrHA, maghrib=dhuhr+sr;
 const isha=method.ishaMin? maghrib+method.ishaMin/60 : dhuhr+T(method.isha);
 return {fajr,sunrise,dhuhr,asr,maghrib,isha};
}
function fmt(h){ if(isNaN(h)) return '--:--'; h=fix(h+0.5/60,24); const hh=Math.floor(h),mm=Math.floor((h-hh)*60); return String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0') }
function qibla(lat,lon){ const kl=21.4225,ko=39.8262; const dl=(ko-lon)*R; const y=Math.sin(dl), x=Math.cos(lat*R)*Math.tan(kl*R)-Math.sin(lat*R)*Math.cos(dl); return fix(Math.atan2(y,x)*D,360) }
function distKaaba(lat,lon){const kl=21.4225,ko=39.8262;const a=Math.sin((kl-lat)*R/2)**2+Math.cos(lat*R)*Math.cos(kl*R)*Math.sin((ko-lon)*R/2)**2;return 6371*2*Math.asin(Math.sqrt(a))}
const api={times,fmt,qibla,distKaaba,METHODS};
if(typeof module!=='undefined')module.exports=api; else root.Salah=api;
})(this);
