// Forecast vs reality: compares the March 2026 forecast (GF) with live gold prices from RADAR.
// The forecast numbers are never changed here.
const FC0={price:5200,x:2026.2};
// Month-end closes (GC=F, USD/oz); replaced by RADAR's daily file when it loads
let REAL=[[2026,1,4745],[2026,2,5248],[2026,3,4648],[2026,4,4630],[2026,5,4593],[2026,6,4038],[2026,7,4107],[2026,8,4482],[2026,9,4187],[2026,10,3899],[2026,11,3666],[2026,12,3647]];
let NOWP={price:3644.8,at:'2026-12-24'};
const RT={
bg:{t:'Предрекохме / стана',then:'Март 2026, при прогнозата',now:'Сега',lo:'Засега: под песимистичния ни сценарий.',in:'Засега: между двата ни сценария.',hi:'Засега: над оптимистичния ни сценарий.',fc:'За {y} предрекохме ${p}–${o}.',need:'Дотам златото трябва да поскъпне с поне {n}%.',hrs:'1 г злато на минимална заплата: {a} ч по мартенската цена, {b} ч сега. През 2005: {c} ч.',real:'реално',op:'оптимист.',ps:'песимист.',mar:'по цена от март 2026',at:'към'},
en:{t:'Predicted / happened',then:'March 2026, when we forecast',now:'Now',lo:'So far: below our pessimistic scenario.',in:'So far: between our two scenarios.',hi:'So far: above our optimistic scenario.',fc:'For {y} we predicted ${p}–${o}.',need:'To get there gold must rise at least {n}%.',hrs:'1 g of gold on minimum wage: {a} h at the March price, {b} h now. In 2005: {c} h.',real:'actual',op:'optimistic',ps:'pessimistic',mar:'at the March 2026 price',at:'as of'},
de:{t:'Prognose / Realität',then:'März 2026, bei der Prognose',now:'Jetzt',lo:'Bisher: unter unserem pessimistischen Szenario.',in:'Bisher: zwischen unseren beiden Szenarien.',hi:'Bisher: über unserem optimistischen Szenario.',fc:'Für {y} sagten wir ${p}–${o} voraus.',need:'Dafür muss Gold um mindestens {n}% steigen.',hrs:'1 g Gold zum Mindestlohn: {a} Std. zum Märzpreis, {b} Std. jetzt. 2005: {c} Std.',real:'real',op:'optimistisch',ps:'pessimistisch',mar:'zum Preis vom März 2026',at:'Stand'},
it:{t:'Previsto / accaduto',then:'Marzo 2026, alla previsione',now:'Ora',lo:'Finora: sotto il nostro scenario pessimistico.',in:'Finora: tra i nostri due scenari.',hi:'Finora: sopra il nostro scenario ottimistico.',fc:'Per il {y} prevedevamo ${p}–${o}.',need:"Per arrivarci l'oro deve salire almeno del {n}%.",hrs:'1 g di oro al salario minimo: {a} h al prezzo di marzo, {b} h ora. Nel 2005: {c} h.',real:'reale',op:'ottimistico',ps:'pessimistico',mar:'al prezzo di marzo 2026',at:'al'},
fr:{t:'Prévu / réel',then:'Mars 2026, lors de la prévision',now:'Maintenant',lo:"Pour l'instant : sous notre scénario pessimiste.",in:"Pour l'instant : entre nos deux scénarios.",hi:"Pour l'instant : au-dessus de notre scénario optimiste.",fc:'Pour {y} nous prévoyions ${p}–${o}.',need:"Pour y arriver, l'or doit monter d'au moins {n}%.",hrs:"1 g d'or au salaire minimum : {a} h au prix de mars, {b} h maintenant. En 2005 : {c} h.",real:'réel',op:'optimiste',ps:'pessimiste',mar:'au prix de mars 2026',at:'au'}
};
const nf=n=>Math.round(n).toLocaleString('en-US').replace(',',' ');
const fill=(s,o)=>s.replace(/\{(\w+)\}/g,(m,k)=>o[k]);
function hoursPerGram(oz,y){const c=CC[co],w=gv(c.minW,y,md);return w>0?tL(+(+(oz/OZ).toFixed(2)*FX.USD).toFixed(2),c.cur)/(w/160):0}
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
  const need=Math.round((f.p/p-1)*100),diff=Math.round((p/FC0.price-1)*100),a=hoursPerGram(FC0.price,2026),b=hoursPerGram(p,2026),c=hoursPerGram(G$[2005],2005);
  $('RL').innerHTML='<h2>'+r.t+'</h2><div class="rlv"><div><span>'+r.then+'</span><b>$'+nf(FC0.price)+'</b></div><div><span>'+r.now+', '+r.at+' '+NOWP.at.split('-').reverse().join('.')+'</span><b style="color:'+col+'">$'+nf(p)+' <small>'+(diff>0?'+':'−')+Math.abs(diff)+'%</small></b></div></div>'
   +'<p class="rls" style="color:'+col+'">'+r[st]+'</p>'+s
   +'<p>'+fill(r.fc,{y:fy,p:nf(f.p),o:nf(f.o)})+(need>0?' '+fill(r.need,{n:need}):'')+'</p>'
   +(a&&c?'<p>'+CC[co].f+' '+fill(r.hrs,{a:a.toFixed(1),b:b.toFixed(1),c:c.toFixed(1)})+'</p>':'');
  if(yr===2026){const e=$('FL');e.style.display='inline';e.style.color='#8d8a82';e.textContent=r.mar}
}
R=(function(draw){return function(){draw();renderReality()}})(R);
R();
fetch('/RADAR/data/live.json',{cache:'no-cache'}).then(r=>r.json()).then(d=>{const g=d.assets.gold;if(g&&g.price>0){NOWP={price:g.price,at:g.at.slice(0,10)};renderReality()}}).catch(()=>{});
fetch('/RADAR/data/raw/yh_gold_1d.csv').then(r=>{if(!r.ok)throw 0;return r.text()}).then(x=>{const L=x.trim().split('\n'),c=L[0].split(',').indexOf('Close'),m={};
  L.slice(1).forEach(l=>{const q=l.split(','),v=+q[c];if(q[0]>='2026'&&v>0)m[q[0].slice(0,7)]=v});
  const n=Object.keys(m).sort().map(k=>[+k.slice(0,4),+k.slice(5,7),m[k]]);if(n.length>=12){REAL=n;renderReality()}}).catch(()=>{});
