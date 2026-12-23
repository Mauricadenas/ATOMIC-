/* Marcas dentro de la clase: detecta qué se mide en cada bloque, lo pregunta al terminar y avisa si es récord. */
window.MARCA=(()=>{
const css=`.mk{margin-top:16px;padding:14px;border-radius:14px;background:#1a1a18;border:2px solid var(--gold);animation:gin .3s ease-out both}.mk h3{font-size:27px;color:#fff}.mk p{margin:4px 0 0;color:#c9c5b8;font-size:16px}
.mk .m{padding:12px 0;border-bottom:1px solid #3a3934}.mk .m>b{font:700 20px Oswald,sans-serif;color:var(--gold)}
.mk .st{display:grid;grid-template-columns:56px minmax(0,1fr) 56px;gap:8px;margin:10px 0}#gmCls .mk .st button{height:64px;padding:0;font:700 28px Oswald,sans-serif}
.mk input{width:100%;height:64px;text-align:center;border-radius:10px;border:2px solid #55534b;background:#0d0d0c;color:#fff;font:700 34px Oswald,sans-serif}.mk input::placeholder{color:#77736a}
.mk .rp{display:flex;align-items:center;gap:8px;font-size:16px}.mk .rp input{width:72px;height:46px;font-size:21px}.mk .tm{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.mk .tm label{font-size:14px;color:#c9c5b8}
#gmCls .mk .no{width:100%;margin-top:8px;border:0;background:transparent;color:#c9c5b8;text-decoration:underline}.mk .er{color:#ff9a8a;min-height:20px;font-size:15px}
.rec{margin-top:16px;padding:20px 14px;border-radius:14px;background:linear-gradient(160deg,#ffe58a,#f5c518 50%,#ff9a2e);color:#111;text-align:center;animation:gap .5s cubic-bezier(.2,1.3,.4,1) both}.rec h3{font:400 clamp(32px,10vw,46px)/1 'Alfa Slab One',Georgia,serif}.rec .v{font:700 54px/1.1 Oswald,sans-serif}.rec p{margin:4px 0;font-size:17px;font-weight:600}#gmCls .rec .ggo{background:#111!important;color:#f5c518!important;min-height:58px;font-size:23px}`;
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:css}));
const A=()=>window.ATM,esc=s=>A().esc(s),nf=x=>String(x).replace('.',',');
const BAR=[[/hip thrust/,'ht'],[/back squat|sentadilla con barra/,'bs'],[/front squat/,'fs'],[/sumo d(ead)?l/,'sdl'],[/peso muerto con barra/,'dl']];
const TEST=[[/strict pull-ups en 1 serie/i,'pull'],[/push up en 1'/i,'push'],[/air squat en 2'/i,'squat2'],[/máximo de plank/i,'plank'],[/1600 m (run|trote) for time/i,'run']];
const RMX=[[/^back squat/,'bs'],[/^front squat/,'fs'],[/^deadlift/,'dl'],[/^clean & jerk/,'cj'],[/^snatch/,'ssn'],[/^strict press/,'sp']];
const PT=[[/handstand walk: máxima/i,'hsw'],[/strict pull-ups seguidas/i,'pull'],[/2000 m row/i,'row2'],[/máximas strict hspu/i,'hspu'],[/^toes-to-bar$/i,'t2b'],[/^bar muscle-ups \(/i,'bmu'],[/^double unders \(/i,'du']];
/* plan: en los bloques con % no se pregunta (son series por debajo del máximo); se anota en los tests y en la fuerza sin % */
function plan(b){const o=[];b.ls.forEach(l=>{const k=l.toLowerCase(),m=RMX.find(x=>x[0].test(k));if(m&&!/%/.test(l)){if(/hasta tu rm/.test(k))o.push({id:m[1],r:1});else{const r=k.match(/\d+ x (\d+)/);if(r)o.push({id:m[1],r:+r[1]})}}});
 if(/^TEST/.test(b.t))b.ls.forEach(l=>{const t=PT.find(x=>x[0].test(l));if(t)o.push({id:t[1]})});return o}
function of(b,strengthOf,isPlan){if(isPlan)return plan(b);const tx=b.t+'\n'+b.ls.join('\n'),up=b.t.toUpperCase();
 if(/^(OLY|TEST)/.test(up)&&/SNATCH/.test(up))return[{id:'sn',r:1}];if(/^(OLY|TEST)/.test(up)&&/CLEAN/.test(up))return[{id:'cj',r:1}];
 const s=strengthOf&&strengthOf(tx);if(s)return[{id:s.id,r:s.test||s.reps||1}];
 if(/^TEST/.test(up)){const t=TEST.find(x=>x[0].test(tx));if(t)return[{id:t[1]}]}
 const o=[];if(/^[A-E]\) /.test(b.t))b.ls.forEach(l=>{const k=l.toLowerCase();if(!/barra/.test(k)||/vac[ií]a|rumano/.test(k))return;const m=BAR.find(x=>x[0].test(k));if(m&&!o.some(x=>x.id===m[1]))o.push({id:m[1],r:+(k.match(/^(\d+)/)||[0,1])[1]})});return o}
function ask(el,list,day,done){const L=list.map(x=>({...x,m:A().mv(x.id),last:A().lastOf(x.id,day),td:A().todayOf(x.id,day)}));
 el.innerHTML=`<div class="mk"><h3>${L[0].m.type==='kg'?'¿Cuánto levantaste?':'¿Cuánto hiciste?'}</h3>${L[0].m.type==='kg'?'<p>Poné tu serie más pesada.</p>':''}${L.map((x,i)=>{const t=x.m.type,v=x.td||x.last;return`<div class="m"><b>${esc(x.m.name)}</b><p>${x.last?`La última vez: ${A().fmtE(x.last,x.m)}`:'Es la primera vez que lo anotás.'}</p>${t==='time'||t==='hold'?`<div class="tm"><label>Minutos<input data-a="${i}" type="number" inputmode="numeric" min="0"></label><label>Segundos<input data-b="${i}" type="number" inputmode="numeric" min="0" max="59"></label></div>`:`<div class="st"><button type="button" data-d="-1" data-i="${i}" aria-label="Menos">−</button><input data-a="${i}" type="number" inputmode="decimal" min="0" step="any" aria-label="${esc(x.m.name)}, ${t==='kg'?'kilos':t==='m'?'metros':'repeticiones'}" placeholder="${t==='kg'?'kg':t==='m'?'metros':'reps'}" value="${v?v.v:''}"><button type="button" data-d="1" data-i="${i}" aria-label="Más">+</button></div>${t==='kg'?`<label class="rp">Repeticiones en esa serie<input data-b="${i}" type="number" inputmode="numeric" min="1" value="${x.td&&x.td.r||x.r||1}"></label>`:''}`}</div>`}).join('')}<div class="er" role="alert"></div><button type="button" class="ggo" data-ok style="margin-top:4px;font-size:23px;min-height:62px">GUARDAR Y SEGUIR</button><button type="button" class="no" data-no>Hoy no lo anoto</button></div>`;
 el.scrollIntoView({block:'center',behavior:'smooth'});const q=(k,i)=>el.querySelector(`[data-${k}="${i}"]`),num=e=>e?parseFloat(String(e.value).replace(',','.'))||0:0;
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.d){const x=L[d.i],f=q('a',d.i),kg=x.m.type==='kg';f.value=Math.max(0,f.value===''?(kg?20:1):num(f)+d.d*(kg?2.5:1));GAMI.fx.tick(d.d>0?1319:1047);return}
  if('no' in d){el.onclick=null;done('no');return}
  if('ok' in d){const vals=L.map((x,i)=>{const a=num(q('a',i)),c=num(q('b',i)),t=x.m.type;return{x,v:t==='time'||t==='hold'?Math.round(a*60+c):a,r:t==='kg'?Math.max(1,Math.round(c)||1):null}}).filter(o=>o.v>0);
   if(!vals.length){el.querySelector('.er').textContent='Poné cuánto hiciste, o tocá "Hoy no lo anoto".';return}
   const R=vals.map(o=>A().saveMark(o.x.id,o.v,o.r,day)),pr=R.filter(r=>r.pr);el.onclick=null;
   if(!pr.length){GAMI.fx.tick(1568);A().toast(R[0].first?'Tu primera marca quedó guardada.':'Quedó guardado en Mis marcas.');done(R);return}
   el.innerHTML=`<div class="rec"><h3>¡NUEVO RÉCORD!</h3>${pr.map(r=>`<p>${esc(r.name)}</p><div class="v">${r.txt}</div><p>Antes: ${r.prev}</p>`).join('')}<button type="button" class="ggo" style="margin-top:12px">SEGUIR</button></div>`;
   GAMI.fx.play(9);GAMI.fx.conf();GAMI.fx.vib([60,40,60,40,160]);el.scrollIntoView({block:'center',behavior:'smooth'});el.querySelector('button').onclick=()=>done(R)}}}
return{of,ask}})();
