// Forecast vs reality: compares the March 2026 forecast (GF) with live gold prices from RADAR.
// The forecast numbers are never changed here.
const FC0={price:5200,x:2026.2};
// Month-end closes (GC=F, USD/oz); replaced by RADAR's daily file when it loads
let REAL=[[2026,1,4745],[2026,2,5248],[2026,3,4648],[2026,4,4630],[2026,5,4593],[2026,6,4038],[2026,7,4107],[2026,8,4482],[2026,9,4187],[2026,10,3899],[2026,11,3666],[2026,12,3647]];
let NOWP={price:3644.8,at:'2026-12-24'};
const RT={
bg:{fix:'Не зависи от златото',mt:'{y} по месеци',mh:'Часове работа за 1 г злато. Докоснете месец.',end:'край на',nowm:'сега',t:'Предрекохме / стана',then:'Март 2026, при прогнозата',now:'Сега',lo:'Засега: под песимистичния ни сценарий.',in:'Засега: между двата ни сценария.',hi:'Засега: над оптимистичния ни сценарий.',fc:'За {y} предрекохме ${p}–${o}.',need:'Дотам златото трябва да поскъпне с поне {n}%.',hrs:'1 г злато на минимална заплата: {a} ч по мартенската цена, {b} ч сега. През {y0}: {c} ч.',real:'реално',op:'оптимист.',ps:'песимист.',at:'към',all:'От 1920',rec:'От прогнозата'},
en:{fix:'Does not depend on gold',mt:'{y} month by month',mh:'Hours of work for 1 g of gold. Tap a month.',end:'end of',nowm:'now',t:'Predicted / happened',then:'March 2026, when we forecast',now:'Now',lo:'So far: below our pessimistic scenario.',in:'So far: between our two scenarios.',hi:'So far: above our optimistic scenario.',fc:'For {y} we predicted ${p}–${o}.',need:'To get there gold must rise at least {n}%.',hrs:'1 g of gold on minimum wage: {a} h at the March price, {b} h now. In {y0}: {c} h.',real:'actual',op:'optimistic',ps:'pessimistic',at:'as of',all:'Since 1920',rec:'Since the forecast'},
de:{fix:'Unabhängig vom Gold',mt:'{y} nach Monaten',mh:'Arbeitsstunden für 1 g Gold. Monat antippen.',end:'Ende',nowm:'jetzt',t:'Prognose / Realität',then:'März 2026, bei der Prognose',now:'Jetzt',lo:'Bisher: unter unserem pessimistischen Szenario.',in:'Bisher: zwischen unseren beiden Szenarien.',hi:'Bisher: über unserem optimistischen Szenario.',fc:'Für {y} sagten wir ${p}–${o} voraus.',need:'Dafür muss Gold um mindestens {n}% steigen.',hrs:'1 g Gold zum Mindestlohn: {a} Std. zum Märzpreis, {b} Std. jetzt. {y0}: {c} Std.',real:'real',op:'optimistisch',ps:'pessimistisch',at:'Stand',all:'Seit 1920',rec:'Seit der Prognose'},
it:{fix:'Non dipende dall\'oro',mt:'{y} mese per mese',mh:'Ore di lavoro per 1 g di oro. Tocca un mese.',end:'fine',nowm:'ora',t:'Previsto / accaduto',then:'Marzo 2026, alla previsione',now:'Ora',lo:'Finora: sotto il nostro scenario pessimistico.',in:'Finora: tra i nostri due scenari.',hi:'Finora: sopra il nostro scenario ottimistico.',fc:'Per il {y} prevedevamo ${p}–${o}.',need:"Per arrivarci l'oro deve salire almeno del {n}%.",hrs:'1 g di oro al salario minimo: {a} h al prezzo di marzo, {b} h ora. Nel {y0}: {c} h.',real:'reale',op:'ottimistico',ps:'pessimistico',at:'al',all:'Dal 1920',rec:'Dalla previsione'},
fr:{fix:'Ne dépend pas de l\'or',mt:'{y} mois par mois',mh:"Heures de travail pour 1 g d'or. Touchez un mois.",end:'fin',nowm:'maintenant',t:'Prévu / réel',then:'Mars 2026, lors de la prévision',now:'Maintenant',lo:"Pour l'instant : sous notre scénario pessimiste.",in:"Pour l'instant : entre nos deux scénarios.",hi:"Pour l'instant : au-dessus de notre scénario optimiste.",fc:'Pour {y} nous prévoyions ${p}–${o}.',need:"Pour y arriver, l'or doit monter d'au moins {n}%.",hrs:"1 g d'or au salaire minimum : {a} h au prix de mars, {b} h maintenant. En {y0} : {c} h.",real:'réel',op:'optimiste',ps:'pessimiste',at:'au',all:'Depuis 1920',rec:'Depuis la prévision'}
};
const nf=n=>Math.round(n).toLocaleString('en-US').replace(',',' ');
const fill=(s,o)=>s.replace(/\{(\w+)\}/g,(m,k)=>o[k]);
function hoursPerGram(oz,y){const c=CC[co],w=gv(c.minW,y,md);return w>0?tL(+(+(oz/OZ).toFixed(2)*FX.USD).toFixed(2),c.cur)/(w/160):0}
// First year with minimum-wage data for the chosen country: 1938 in the US, 2005 or later elsewhere
function firstWage(){if(co==='us')return{y:1938,h:GH[1938]/OZ/HMW[1938]};const w=CC[co].minW,y=Object.keys(w).map(Number).sort((a,b)=>a-b).find(k=>w[k]>0);return{y,h:hoursPerGram(G$[y],y)}}
let fullView=true;
// Whole record since 1920, log scale: yearly averages, then 2026 month by month, then the forecast to 2036
const AVG25=3466; // real 2025 average (GC=F); the table above holds an early-2025 price
function longChart(r,real,last){
  const X=v=>38+(v-1920)/117*312,l0=Math.log10(15),l1=Math.log10(12000),Y=v=>172-(Math.log10(v)-l0)/(l1-l0)*156;
  const line=(a,c,d)=>'<polyline fill="none" stroke="'+c+'" stroke-width="2.2" stroke-linejoin="round"'+(d?' stroke-dasharray="4,3"':'')+' points="'+a.map(q=>X(q[0]).toFixed(1)+','+Y(q[1]).toFixed(1)).join(' ')+'"/>';
  const his=Object.keys(GH).map(y=>[+y+.5,GH[y]]);for(let y=2005;y<=2025;y++)his.push([y+.5,y===2025?AVG25:G$[y]]);
  const o=[[FC0.x,FC0.price]],q=[[FC0.x,FC0.price]];for(let y=2027;y<=2036;y++){o.push([y+.5,GF[y].o]);q.push([y+.5,GF[y].p])}
  let s='<svg viewBox="0 0 360 196" role="img" aria-label="'+r.t+'" font-family="DM Sans,sans-serif" font-size="11">';
  [[20,'$20'],[100,'$100'],[1000,'$1k'],[10000,'$10k']].forEach(k=>{s+='<line x1="38" x2="350" y1="'+Y(k[0])+'" y2="'+Y(k[0])+'" stroke="#1d1d1d"/><text x="33" y="'+(Y(k[0])+4)+'" fill="#8d8a82" text-anchor="end">'+k[1]+'</text>'});
  [1920,1950,1980,2010,2036].forEach(y=>{s+='<text x="'+(y===2036?352:X(y+.5))+'" y="190" fill="#8d8a82" text-anchor="'+(y===2036?'end':'middle')+'">'+y+'</text>'});
  s+=line(o,'#4ade80',1)+line(q,'#f97316',1)+line(his.concat(real),'#fff');
  s+='<circle cx="'+X(1980.5)+'" cy="'+Y(615)+'" r="3" fill="#D4A843"/><text x="'+(X(1980.5)-7)+'" y="'+(Y(615)-5)+'" fill="#D4A843" text-anchor="end">1980 $615</text>';
  s+='<circle cx="'+X(last[0])+'" cy="'+Y(last[1])+'" r="4" fill="#fff"/><text x="'+(X(last[0])-9)+'" y="'+(Y(last[1])-4)+'" fill="#fff" font-weight="700" text-anchor="end">'+r.real+' $'+nf(last[1])+'</text>';
  return s+'</svg><div class="rlk"><span style="color:#4ade80">'+r.op+'</span><span style="color:#f97316">'+r.ps+'</span></div>'}
function renderReality(){
  const r=RT[lang]||RT.en,p=NOWP.price,yNow=+NOWP.at.slice(0,4),fy=Math.min(2036,Math.max(2027,yNow)),f=GF[fy];
  const lowRef=Math.min(f.p,yNow<2027?FC0.price:f.p),st=p<lowRef?'lo':p>f.o?'hi':'in',col={lo:'#ff9d5c',in:'#D4A843',hi:'#4ade80'}[st];
  const x1=Math.max(2029,yNow+2),X=v=>34+(v-2026)/(x1-2026)*316;
  const fut=[];for(let y=2027;y+.5<=x1;y++)if(GF[y])fut.push([y+.5,GF[y].o,GF[y].p]);
  const last=[+NOWP.at.slice(0,4)+(+NOWP.at.slice(5,7)-1+NOWP.at.slice(8,10)/31)/12,p];
  const real=REAL.map(a=>[a[0]+a[1]/12,a[2]]).filter(a=>a[0]<last[0]);real.push(last);
  const all=fut.flatMap(a=>[a[1],a[2]]).concat(real.map(a=>a[1])),lo=Math.floor(Math.min(...all)/1000)*1000,hi=Math.ceil(Math.max(...all)/1000)*1000,Y=v=>172-(v-lo)/(hi-lo)*156;
  const line=(a,c,d)=>'<polyline fill="none" stroke="'+c+'" stroke-width="2.2" stroke-linejoin="round"'+(d?' stroke-dasharray="5,4"':'')+' points="'+a.map(q=>X(q[0]).toFixed(1)+','+Y(q[1]).toFixed(1)).join(' ')+'"/>';
  let s='<svg viewBox="0 0 360 196" role="img" aria-label="'+r.t+'" font-family="DM Sans,sans-serif" font-size="11">';
  for(let v=lo;v<=hi;v+=2000)s+='<line x1="34" x2="350" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="#1d1d1d"/><text x="28" y="'+(Y(v)+4)+'" fill="#8d8a82" text-anchor="end">'+v/1000+'k</text>';
  for(let y=2026;y<x1;y++)s+='<text x="'+X(y+.5)+'" y="190" fill="#8d8a82" text-anchor="middle">'+y+'</text>';
  const o0=[FC0.x,FC0.price],oL=fut[fut.length-1];
  s+=line([o0,...fut.map(a=>[a[0],a[1]])],'#4ade80',1)+line([o0,...fut.map(a=>[a[0],a[2]])],'#f97316',1)+line(real,'#fff');
  s+='<circle cx="'+X(FC0.x)+'" cy="'+Y(FC0.price)+'" r="3.5" fill="#D4A843"/><circle cx="'+X(last[0])+'" cy="'+Y(p)+'" r="4.5" fill="#fff"/>';
  s+='<text x="'+(X(last[0])+9)+'" y="'+(Y(p)+4)+'" fill="#fff" font-weight="700">'+r.real+' $'+nf(p)+'</text>';
  s+='<text x="350" y="'+(Y(oL[1])-8)+'" fill="#4ade80" text-anchor="end">'+r.op+' $'+nf(oL[1])+'</text><text x="350" y="'+(Y(oL[2])-8)+'" fill="#f97316" text-anchor="end">'+r.ps+' $'+nf(oL[2])+'</text></svg>';
  const need=Math.round((f.p/p-1)*100),diff=Math.round((p/FC0.price-1)*100),a=hoursPerGram(FC0.price,2026),b=hoursPerGram(p,2026),w0=firstWage(),c=w0.h;
  $('RL').innerHTML='<h2>'+r.t+'</h2><div class="rlv"><div><span>'+r.then+'</span><b>$'+nf(FC0.price)+'</b></div><div><span>'+r.now+', '+r.at+' '+NOWP.at.split('-').reverse().join('.')+'</span><b style="color:'+col+'">$'+nf(p)+' <small>'+(diff>0?'+':'−')+Math.abs(diff)+'%</small></b></div></div>'
   +'<p class="rls" style="color:'+col+'">'+r[st]+'</p><div class="rlb"><button aria-pressed="'+fullView+'" onclick="fullView=true;renderReality()">'+r.all+'</button><button aria-pressed="'+!fullView+'" onclick="fullView=false;renderReality()">'+r.rec+'</button></div>'+(fullView?longChart(r,real,last):s)
   +'<p>'+fill(r.fc,{y:fy,p:nf(f.p),o:nf(f.o)})+(need>0?' '+fill(r.need,{n:need}):'')+'</p>'
   +(a&&c?'<p>'+CC[co].f+' '+fill(r.hrs,{a:a.toFixed(1),b:b.toFixed(1),c:c.toFixed(1),y0:w0.y})+'</p>':'');
}
// Months: a year with real prices opens month by month; the chosen month's price drives the whole panel
let selMon=null,monYear=0;
const monthsOf=y=>{const ny=+NOWP.at.slice(0,4),nm=+NOWP.at.slice(5,7),a=REAL.filter(q=>q[0]===y&&(q[0]<ny||q[1]<nm)).map(q=>({m:q[1],p:q[2]}));if(y===ny)a.push({m:nm,p:NOWP.price,now:1});return a};
const monName=(m,n)=>{const x=new Date(2026,m-1,1).toLocaleDateString(lang,{month:'long'});return n?x.replace(/^./,c=>c.toUpperCase()).slice(0,n):x};
function pickMonth(m){selMon=m;R()}
function renderMonths(ms,cur){const e=$('MZ'),r=RT[lang]||RT.en;if(!cur){e.style.display='none';return}
  const v=ms.map(q=>hoursPerGram(q.p,yr)),mx=Math.max(...v);e.style.display='';
  e.innerHTML='<h3>'+fill(r.mt,{y:yr})+'</h3><p>'+r.mh+'</p><div class="mzg">'+ms.map((q,i)=>'<button aria-pressed="'+(q===cur)+'" aria-label="'+monName(q.m)+' $'+nf(q.p)+'" onclick="pickMonth('+q.m+')"><em>'+v[i].toFixed(1)+'</em><i style="height:'+Math.round(v[i]/mx*78)+'px"></i>'+monName(q.m,lang==='fr'?4:3)+'</button>').join('')+'</div>';
  const f=$('FL');f.style.display='inline';f.style.color='#b5b1a6';f.textContent='$'+nf(cur.p)+', '+(cur.now?r.nowm+' ('+NOWP.at.slice(8,10)+'.'+NOWP.at.slice(5,7)+')':r.end+' '+monName(cur.m));
  $('YB').style.color='var(--au)';$('HL').textContent=monName(cur.m)+' '+yr;$('DB').style.display='none';
  // Cards without gold in them stay the same for every month: say so
  [0,2].forEach(i=>$('MG').children[i].insertAdjacentHTML('beforeend','<div class="fix">'+fill(r.fix,{y:yr})+'</div>'));
  if(!cur.now)$('IX').innerHTML=$('IX').innerHTML.replace(t('nw'),monName(cur.m,20)+':')}
R=(function(draw){return function(){
  if(monYear!==yr){monYear=yr;selMon=null}
  const ms=monthsOf(yr),cur=ms.find(q=>q.m===selMon)||ms[ms.length-1],keep=G$[yr];
  if(cur)G$[yr]=Math.round(cur.p);
  draw();
  if(cur){if(keep===undefined)delete G$[yr];else G$[yr]=keep}
  renderMonths(ms,cur);renderReality()}})(R);
// 2026 in the charts: today's real price, or the last 2026 close once the year is over
function realYear(){const d=monthsOf(2026);G$[2026]=Math.round(d[d.length-1].p);bCH();R()}
yr=Math.min(2036,Math.max(2026,+NOWP.at.slice(0,4)));
realYear();
fetch('/RADAR/data/live.json',{cache:'no-cache'}).then(r=>r.json()).then(d=>{const g=d.assets.gold;if(g&&g.price>0){NOWP={price:g.price,at:g.at.slice(0,10)};if(yr===2026&&NOWP.at>='2027')yr=Math.min(2036,+NOWP.at.slice(0,4));realYear()}}).catch(()=>{});
fetch('/RADAR/data/raw/yh_gold_1d.csv').then(r=>{if(!r.ok)throw 0;return r.text()}).then(x=>{const L=x.trim().split('\n'),c=L[0].split(',').indexOf('Close'),m={};
  L.slice(1).forEach(l=>{const q=l.split(','),v=+q[c];if(q[0]>='2026'&&v>0)m[q[0].slice(0,7)]=v});
  const n=Object.keys(m).sort().map(k=>[+k.slice(0,4),+k.slice(5,7),m[k]]);if(n.length>=12){REAL=n;realYear()}}).catch(()=>{});
