
(function(){
const KEY='atomic-marcas-v1';
const MOVES=[
['bs','Back squat','kg','f'],['fs','Front squat','kg','f'],['ohs','Overhead squat','kg','f'],['dl','Deadlift','kg','f'],['sdl','Peso muerto sumo','kg','f'],['ht','Hip thrust','kg','f'],['sp','Press estricto','kg','f'],['pp','Push press','kg','f'],['bp','Bench press','kg','f'],['pc','Power clean','kg','f'],['sc','Squat clean','kg','f'],['sn','Power snatch','kg','f'],['ssn','Squat snatch','kg','f'],['cj','Clean & jerk','kg','f'],
['cindy','Cindy','rr','b'],['helen','Helen','time','b'],['karen','Karen','time','b'],['fran','Fran','time','b'],['grace','Grace','time','b'],
['run','1600 m','time','p'],['pull','Strict pull-ups (máx.)','reps','p'],['push','Push up en 1\'','reps','p'],['squat2','Air squat en 2\'','reps','p'],['plank','Plank (máx.)','hold','p'],
['hsw','Handstand walk','m','p'],['row2','Remo 2000 m','time','p'],['hspu','Strict HSPU (máx.)','reps','p'],['t2b','Toes-to-bar (máx.)','reps','p'],['bmu','Bar muscle-ups (máx.)','reps','p'],['du','Double unders (máx.)','reps','p']];
const SOLOPLAN=['ssn','hsw','row2','hspu','t2b','bmu','du'];
const GROUPS=[['f','Fuerza'],['b','Benchmarks'],['p','Pruebas'],['c','Mías']];
const LEVELS=['RX','Intermedio','Principiante'];
let st={name:'',level:null,sex:null,bw:null,entries:[],custom:[],wods:[],ctab:null},mem=false;
try{const r=localStorage.getItem(KEY);if(r)st=Object.assign(st,JSON.parse(r))}catch(e){mem=true}
st.entries=st.entries||[];st.custom=st.custom||[];st.wods=st.wods||[];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){mem=true}};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>iso(new Date());
const pdate=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const fdate=s=>{const[y,m,d]=s.split('-');return d+'/'+m+'/'+y.slice(2)};
const daysAgo=s=>Math.round((pdate(today())-pdate(s))/864e5);
const r25=x=>Math.round(x/2.5)*2.5;
const nf=x=>(+x).toLocaleString('es-AR');
const allMoves=()=>MOVES.map(m=>({id:m[0],name:m[1],type:m[2],g:m[3]})).concat((st.shared||[]).map(c=>({...c,shared:true})),st.custom.map(c=>({...c,g:c.g||'c'})));
const mv=id=>allMoves().find(m=>m.id===id);
const hi=t=>t!=='time';
const est=e=>{const r=e.r||1;return r===1?e.v:e.v*(1+r/30)};
const score=(e,m)=>m.type==='kg'?est(e):e.v;
const fmt=(v,t)=>t==='kg'?nf(Math.round(v*2)/2)+' kg':t==='reps'?v+' reps':t==='cm'?nf(v)+' cm':t==='m'?nf(v)+' m':t==='rr'?Math.floor(v/100)+' r + '+(v%100):(Math.floor(v/60)+':'+pad(v%60));
const fmtE=(e,m)=>m.type==='kg'?nf(e.v)+' kg'+((e.r||1)>1?' × '+e.r:''):fmt(e.v,m.type);
const of=id=>st.entries.filter(e=>e.mov===id).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:a.ts-b.ts);
const better=(m,a,b)=>hi(m.type)?score(a,m)>score(b,m):score(a,m)<score(b,m);
const bestOf=m=>{const l=of(m.id);if(!l.length)return null;const rx=l.filter(e=>e.rx!==false);const pool=m.g==='b'&&rx.length?rx:l;return pool.reduce((a,b)=>better(m,b,a)?b:a)};
const rmOf=id=>{const m=mv(id),b=m&&bestOf(m);return b?{v:est(b),real:(b.r||1)===1,e:b}:null};
const toast=t=>{$('toast').textContent=t;$('toast').hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').hidden=true,4200)};

/* ---------- clases ---------- */
const CL={};
function parseCL(txt){(txt||'').split(/^@/m).forEach(ch=>{const nl=ch.indexOf('\n');if(nl<0)return;const[d,c]=ch.slice(0,nl).trim().split('|');if(!d||!c)return;(CL[d]=CL[d]||{})[c]=ch.slice(nl+1).trim()})}
parseCL(window.CLASES);
let DATES=Object.keys(CL).sort();
/* clases con código del mes */
const ENC=window.CLASES_ENC||[];const OPEN=new Set();
st.codes=Array.isArray(st.codes)?st.codes:[];
const normC=c=>String(c).toUpperCase().replace(/[^A-Z0-9]/g,'');
const ub=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function tryOpen(g,code){try{const k0=await crypto.subtle.importKey('raw',new TextEncoder().encode(normC(code)),'PBKDF2',false,['deriveKey']);
  const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:ub(g.s),iterations:150000,hash:'SHA-256'},k0,{name:'AES-GCM',length:256},false,['decrypt']);
  const p=await crypto.subtle.decrypt({name:'AES-GCM',iv:ub(g.iv)},k,ub(g.ct));return new TextDecoder().decode(p)}catch(e){return null}}
const GC={};
async function unlock(codes){let n=0;for(const g of ENC){if(OPEN.has(g.id))continue;for(const c of codes){const t=await tryOpen(g,c);if(t!=null){parseCL(t);OPEN.add(g.id);GC[g.id]=normC(c);n++;break}}}
  if(n){try{await applyCambios()}catch(e){}}
  if(n){DATES=Object.keys(CL).sort();try{renderDay();grid()}catch(e){}}return n}
const lockedFor=(d,t)=>ENC.some(g=>!OPEN.has(g.id)&&g.keys.includes(d+'|'+t));
function codeBox(p){return `<div class="empty" style="text-align:left"><b style="display:block;color:var(--gold);font-size:17px;margin-bottom:4px">${p?'Plan personalizado':'Clase con código'}</b>${p?'Esta es la planificación personalizada de atleta. Si ya la pagás, escribí tu código del plan. Si te interesa sumarte, consultale al profe.':'Para ver las clases escribí el código del mes. Te lo pasa el profe cuando pagás la cuota.'}
<form id="codeF" style="display:flex;gap:8px;margin-top:10px"><input id="codeI" autocomplete="off" autocapitalize="characters" placeholder="Ej: DIC1234" style="flex:1;font-size:18px;text-transform:uppercase"><button class="pri" type="submit">Entrar</button></form><div id="codeE" style="color:#ff8a7a;font-size:14px;margin-top:6px"></div></div>`}
function bindCode(){const f=$('codeF');if(!f)return;f.onsubmit=async e=>{e.preventDefault();const c=normC($('codeI').value);if(!c){$('codeE').textContent='Escribí el código.';return}
  $('codeE').textContent='Revisando…';const n=await unlock([c]);
  if(n){st.codes=Array.isArray(st.codes)?st.codes:[];if(!st.codes.includes(c))st.codes.push(c);save();toast('¡Listo! Ya podés ver las clases.')}else $('codeE').textContent='Ese código no es válido o es de otro mes. Pedíselo al profe.'}}
const verPlan=()=>PROF||[...OPEN].some(x=>x.endsWith('-plan'));
const CTABS=['ATOMIC','METABOLIC','GAP','PLAN'];
const tabName=t=>t==='GAP'?'GAP':t==='PLAN'?'Plan':t[0]+t.slice(1).toLowerCase();
let cday=today();
let ctab=st.ctab||(st.level===2?'METABOLIC':'ATOMIC');
const DIAS=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
function lvlW(a){const i=st.level==null?null:st.level,s=st.sex==null?null:st.sex;if(i==null||s==null)return null;return a[i*2+s]}
function hl(txt){
  let t=esc(txt);
  t=t.replace(/(\d+(?:,\d+)?)\/(\d+(?:,\d+)?) · (\d+(?:,\d+)?)\/(\d+(?:,\d+)?) · (\d+(?:,\d+)?)\/(\d+(?:,\d+)?)( kg)?/g,(all,...g)=>{const w=lvlW(g.slice(0,6));return w?`<mark>${w} kg</mark> <small>(${all})</small>`:all});
  t=t.replace(/(^|[^\d,·] )(\d+(?:,\d+)?)\/(\d+(?:,\d+)?) (kg|cm)/gm,(all,p,a,b,u)=>st.sex==null?all:`${p}<mark>${st.sex?b:a} ${u}</mark>`);
  return t.split('\n').map(l=>{
    const k=l.match(/^VUELTA A LA CALMA ([ABC])$/);if(k)return `<b>${l}</b>\n<span class="calma">${esc((window.CALMA||{})[k[1]]||'')}</span>`;
    return /^(WARM UP|ENTRADA EN CALOR|OLY|GIMNASIA|SKILL|RUNNING|OPCIONAL|CONDITIONING|SEMANA \d|FUERZA|WOD|FINAL|ESTRUCTURA|TEST|BENCHMARK|CORE|TECNICA|[A-E]\) )/.test(l)?`<b>${l}</b>`:l}).join('\n');
}
const LIFTS=[[/back squat/,'bs'],[/front squat/,'fs'],[/overhead squat/,'ohs'],[/sumo/,'sdl'],[/hip thrust/,'ht'],[/deadlift/,'dl'],[/press estricto/,'sp'],[/push press/,'pp'],[/bench press/,'bp']];
function strengthOf(txt){
  const ls=txt.split('\n');let on=false;
  for(const raw of ls){const l=raw.toLowerCase().trim();
    if(/^(fuerza|test)/.test(l)){on=true;const inl=l.split(':')[0];}
    else if(on&&l===''){on=false}
    if(!on)continue;
    if(/mancuerna|goblet|rumanian|db |kb /.test(l))continue;
    for(const[re,id]of LIFTS)if(re.test(l)){
      const x=l.match(/(\d+)x(\d+)/),lad=l.match(/^(\d+)-(\d+)/),rm=l.match(/(\d)rm/);
      if(rm)return{id,test:+rm[1]};
      if(x)return{id,sets:+x[1],reps:+x[2]};
      const nx=ls[ls.indexOf(raw)+1]||'';const lad2=nx.trim().match(/^(\d+)-(\d+)/);
      return{id,ladder:true,reps:lad2?+lad2[1]:5};
    }
  }
  return null;
}
const PCT={1:100,2:92.5,3:82.5,4:77.5,5:72.5,6:70,8:65,10:60};
function strBox(s){
  const m=mv(s.id),rm=rmOf(s.id),l=of(s.id),last=l[l.length-1];
  let h=`<h3>Tu fuerza: ${esc(m.name)}</h3>`;
  if(s.test){
    h+=`<p>Hoy es test de ${s.test}RM.</p>`;
    if(rm){const ref=s.test===1?rm.v:rm.v*PCT[5]/100;h+=`<p>Tu marca de referencia: <b>${fmt(ref,'kg')}</b>${rm.real?'':' (estimada)'}. Calentamiento: `+[50,70,80,90].map(p=>`${p}% → ${nf(r25(ref*p/100))} kg`).join(' · ')+`. Después, de a 2,5-5 kg.</p>`}
    else h+=`<p>Todavía no tenés marca. Subí de a poco y anotá la mejor serie.</p>`;
  }else if(rm){
    const what=s.ladder?'Para arrancar tus series de '+s.reps+' (después subí de a poco)':s.sets+' series de '+s.reps;
    const recent=l.filter(e=>(e.r||1)>=s.reps&&(e.r||1)>1&&daysAgo(e.date)<=14&&e.date<cday).pop();
    if(recent&&!s.ladder){const a=r25(recent.v+2.5),b=r25(recent.v+5);
      h+=`<div class="kg">${nf(a)} a ${nf(b)} kg</div><p>${what}: la última vez hiciste ${fmtE(recent,m)}, hoy subí entre 2,5 y 5 kg si la técnica sale limpia.</p>`}
    else{const w=r25(rm.v/(1+(s.reps+2)/30));
      h+=`<div class="kg">≈ ${nf(w)} kg</div><p>${what}, dejando 2 repeticiones en reserva. Sale de tu RM ${rm.real?'':'estimado '}(${fmt(rm.v,'kg')}).</p>`}
  }else h+=`<p>Todavía no tenés RM anotado. Usá un peso que te deje 2 repeticiones en reserva y anotalo: la próxima vez la app te calcula los kilos.</p>`;
  if(last)h+=`<p style="color:var(--mut)">Última vez: ${fmtE(last,m)} el ${fdate(last.date)}.</p>`;
  return `<div class="str">${h}</div>`;
}
const BENCH=[[/"CINDY"/,'cindy'],[/"HELEN"/,'helen'],[/"KAREN"/,'karen'],[/"FRAN"/,'fran'],[/"GRACE"/,'grace'],[/1600 m (run|trote) For Time/,'run'],[/strict pull-ups en 1 serie/i,'pull'],[/PUSH UP EN 1'|push up en 1'/i,'push'],[/AIR SQUAT EN 2'/,'squat2'],[/MÁXIMO DE PLANK/,'plank']];
function renderDay(){
  if($('gmMap'))$('gmMap').innerHTML='';
  const c=CL[cday];const i=DATES.indexOf(cday);
  const d=pdate(cday);$('dayT').textContent=(cday===today()?'Hoy · ':'')+DIAS[d.getDay()]+' '+d.getDate()+'/'+(d.getMonth()+1);
  $('prevD').disabled=i<=0&&!(i<0&&DATES.some(x=>x<cday));$('nextD').disabled=!DATES.some(x=>x>cday&&(PROF||x<=today()));
  $('ctabs').innerHTML=CTABS.map(t=>`<button data-t="${t}" aria-pressed="${t===ctab}">${tabName(t)}</button>`).join('');
  $('ctabs').querySelectorAll('button').forEach(b=>b.onclick=()=>{ctab=b.dataset.t;st.ctab=ctab;save();renderDay()});
  try{profBar()}catch(e){}
  if((!c||!c[ctab])&&lockedFor(cday,ctab)){$('clsBox').innerHTML=codeBox(ctab==='PLAN');bindCode();return}
  if(!c||!c[ctab]){$('clsBox').innerHTML=`<div class="empty">${cday===today()?'Hoy no hay clase cargada. La clase de cada día aparece ese mismo día.':'No hay clase cargada para este día.'}</div>`;return}
  const PLN=ctab==='PLAN',txt=c[ctab],s=PLN?null:strengthOf(txt);
  const gm=window.GAMI;
  let h=gm?`<div id="gmCls"></div>`:`<pre class="cls">${hl(txt)}</pre>`;
  if(st.level==null||st.sex==null)h+=`<p style="font-size:14px;color:var(--mut)">Completá tu perfil para ver marcados tus pesos.</p>`;
  if(s)h+=strBox(s);
  const bm=PLN?[]:BENCH.filter(([re])=>re.test(txt)).map(b=>b[1]);
  h+=`<div class="acts">${s?`<button class="pri" data-mov="${s.id}" data-r="${s.test||s.reps||1}">Anotar mi ${esc(mv(s.id).name.toLowerCase())}</button>`:''}${bm.map(id=>`<button class="pri" data-mov="${id}">Anotar ${esc(mv(id).name)}</button>`).join('')}<button data-wod="1">Anotar resultado del WOD</button></div>`;
  const tms=timersOf(txt);
  h+=`<div class="acts">${tms.map((t,i)=>`<button data-tm="${i}">⏱ ${esc(t[0])}</button>`).join('')}<button data-tm="-1">⏱ Timer libre</button></div>`;
  $('clsBox').innerHTML=h;
  $('clsBox').querySelectorAll('[data-tm]').forEach(b=>b.onclick=()=>{const i=+b.dataset.tm;openTimer(i>=0?tms[i][1]:null)});
  $('clsBox').querySelectorAll('[data-mov]').forEach(b=>b.onclick=()=>openAdd(b.dataset.mov,+b.dataset.r||1,cday));
  $('clsBox').querySelector('[data-wod]').onclick=openWod;
  if(gm)try{GAMI.mount({txt,key:cday+'|'+ctab,day:cday,tab:ctab,hl,openTimer,timersOf,strengthOf:PLN?null:strengthOf,openAdd,mvName:id=>(mv(id)||{}).name||id,dates:DATES,isToday:cday===today()||(PLN&&cday<today()&&daysAgo(cday)<=6),planDates:PLN?[...new Set(DATES.filter(d=>CL[d]&&CL[d].PLAN).concat(...ENC.map(g=>g.keys.filter(k=>k.endsWith('|PLAN')).map(k=>k.slice(0,10)))))].sort():[],go:d=>{cday=d;renderDay();$('today').scrollIntoView()}})}catch(e){$('clsBox').insertAdjacentHTML('afterbegin',`<pre class="cls">${hl(txt)}</pre>`)}
}
$('prevD').onclick=()=>{const p=DATES.filter(x=>x<cday);if(p.length){cday=p[p.length-1];renderDay()}};
$('nextD').onclick=()=>{const n=DATES.find(x=>x>cday&&(PROF||x<=today()));if(n){cday=n;renderDay()}};

/* ---------- perfil y avisos ---------- */
function seg(id,val,cb){$(id).querySelectorAll('button').forEach(b=>{b.setAttribute('aria-pressed',String(val)===b.dataset.v);b.onclick=()=>cb(+b.dataset.v)})}
let pl,ps;
function openProf(first){pl=st.level;ps=st.sex;$('pName').value=st.name||'';$('pBw').value=st.bw||'';$('profT').textContent=first?'¡Bienvenido a Atomic!':'Tu perfil';
  const re=()=>{seg('pLevel',pl,v=>{pl=v;re()});seg('pSex',ps,v=>{ps=v;re()})};re();$('profBox').hidden=false}
$('profForm').onsubmit=e=>{e.preventDefault();st.name=$('pName').value.trim();st.level=pl;st.sex=ps;const bw=parseFloat($('pBw').value);st.bw=bw>0?bw:null;if(!st.ctab)ctab=st.level===2?'METABOLIC':'ATOMIC';save();$('profBox').hidden=true;hello();renderDay();badges();wa();toast('Perfil guardado')};
$('editProf').onclick=()=>{openProf(false);$('profBox').scrollIntoView({behavior:'smooth'})};
function hello(){$('hello').innerHTML=st.name?'Hola, '+esc(st.name)+(st.level!=null?'<span style="display:block;width:max-content;margin:6px auto 0;font-size:13px;padding:2px 12px;border-radius:999px;border:1px solid var(--gold);color:var(--gold)">Nivel '+esc(LEVELS[st.level])+'</span>':''):'Mis marcas'}
function alerts(){
  const t=today(),h=[];
  if(t>='2027-01-04'&&t<='2027-01-08')h.push('<div class="alert"><b>Semana de test</b>Esta semana se miden las marcas. Anotalas apenas termines cada prueba.</div>');
  const old=allMoves().filter(m=>{const l=of(m.id);return l.length&&daysAgo(l[l.length-1].date)>56});
  if(old.length)h.push(`<div class="alert"><b>Toca volver a medirte</b>Hace más de 8 semanas que no anotás: ${old.map(m=>esc(m.name)).join(', ')}. Pedile al profe un día de test.</div>`);
  if(!st.entries.length&&!st.wods.length&&!st.migOk)h.push(`<div class="alert"><b>¿Usabas la app vieja? Pasá tus marcas</b>1. Abrí el link viejo: <a href="https://claude.ai/artifact/7RdXVbZWJcktMfHYV4NCf1" target="_blank" rel="noopener">tocá acá</a>.<br>2. Bajá hasta <b>Perfil y copia de seguridad</b> y tocá <b>Copiar copia</b>.<br>3. Volvé a esta app, bajá hasta <b>Perfil y copia de seguridad</b>, pegá el texto en el cuadro y tocá <b>Restaurar</b>.<div class="row" style="margin-top:8px"><button data-go="bk">Ir a pegar mi copia</button><button data-mig="1">Soy nuevo, ocultar</button></div></div>`);
  else if(st.entries.length&&(!st.bkAt||daysAgo(st.bkAt)>30))h.push(`<div class="alert"><b>Guardá tu respaldo del mes</b>Tus marcas están solo en este celular. Si lo cambiás o se borra el navegador, se pierden. Tocá el botón, copiá la copia y mandátela a vos mismo por WhatsApp.<div class="row" style="margin-top:8px"><button data-go="bk">Guardar respaldo</button></div></div>`);
  $('alerts').innerHTML=h.join('');
  $('alerts').querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const e=$('bkSec');if(e)e.scrollIntoView({behavior:'smooth'})});
  $('alerts').querySelectorAll('[data-mig]').forEach(b=>b.onclick=()=>{st.migOk=true;save();alerts()});
}

/* ---------- marcas ---------- */
let tab='f',cur=null,rx=true,wrx=true;
function tabs(){$('tabs').innerHTML=GROUPS.map(g=>`<button data-g="${g[0]}" aria-pressed="${tab===g[0]}">${g[1]}</button>`).join('');$('tabs').querySelectorAll('button').forEach(b=>b.onclick=()=>{tab=b.dataset.g;tabs();grid()})}
function grid(){
  const ms=allMoves().filter(m=>m.g===tab&&(verPlan()||!SOLOPLAN.includes(m.id)||of(m.id).length));
  let h=ms.map(m=>{const b=bestOf(m),l=of(m.id);let v='';if(b){v=m.type==='kg'?fmt(est(b),'kg'):fmt(b.v,m.type)}
    return `<button class="card${b?' has':''}" data-id="${esc(m.id)}"><span class="t">${esc(m.name)}${b&&m.type==='kg'&&(b.r||1)>1?' <small style="font-weight:400;color:var(--mut)">RM est.</small>':''}</span>${b?`<span class="v">${v}</span><span class="d">${l.length} ${l.length===1?'marca':'marcas'} · última ${fdate(l[l.length-1].date)}</span>`:'<span class="v e">Sin marca</span><span class="d">Tocá para anotar</span>'}</button>`}).join('');
  const NL={f:['Agregar ejercicio','Ej: remo con barra'],b:['Agregar benchmark','Ej: Cindy, Isabel'],p:['Agregar prueba','Ej: 1000 m remo, salto largo'],c:['Agregar movimiento','Ej: remo, plancha']}[tab];
  h+=`<button class="card" data-new="1"><span class="t">${NL[0]}</span><span class="v e">+ Nuevo</span><span class="d">${NL[1]}</span></button>`;
  $('grid').innerHTML=h;
  $('grid').querySelectorAll('.card').forEach(c=>c.onclick=()=>{if(c.dataset.new){NEWG=tab;openAdd('__new')}else{const m=mv(c.dataset.id);of(m.id).length?openDet(m.id):openAdd(m.id)}});
}
let NEWG='c';
function movOpts(sel){return GROUPS.map(g=>{const ms=allMoves().filter(m=>m.g===g[0]);const o=ms.map(m=>`<option value="${esc(m.id)}"${m.id===sel?' selected':''}>${esc(m.name)}</option>`).join('');return g[0]==='c'?`<optgroup label="Mías">${o}<option value="__new"${sel==='__new'?' selected':''}>+ Movimiento nuevo…</option></optgroup>`:`<optgroup label="${g[1]}">${o}</optgroup>`}).join('')}
function valFields(reps){
  const id=$('fMov').value,isNew=id==='__new';$('newWrap').hidden=!isNew;$('newTypeWrap').hidden=!isNew;$('newGWrap').hidden=!isNew;if(isNew&&!$('fNewG').dataset.set){$('fNewG').value=NEWG;$('fNewG').dataset.set=1}$('allWrap').style.display=isNew&&PROF?'block':'none';
  const t=isNew?$('fNewType').value:mv(id).type,g=isNew?$('fNewG').value:mv(id).g;$('rxWrap').hidden=g!=='b';
  const n=(i,l,ph,stp,val)=>`<label>${l}<input id="${i}" type="number" inputmode="${stp?'decimal':'numeric'}" min="0" step="${stp||1}" placeholder="${ph}"${val?` value="${val}"`:''}></label>`;
  $('fVal').innerHTML=t==='kg'?`<div class="two">${n('v1','Peso (kg)','Ej: 60','0.5')}${n('v2','Repeticiones','1','',reps||1)}</div><div style="font-size:13px;color:var(--mut)">Si hiciste más de 1 repetición, la app estima tu RM.</div>`:t==='reps'?n('v1','Repeticiones','Ej: 12'):t==='cm'?n('v1','Centímetros','Ej: 230','0.5'):t==='m'?n('v1','Metros','Ej: 2500','0.1'):t==='rr'?`<div class="two">${n('v1','Rondas','Ej: 14')}${n('v2','Reps extra','Ej: 7')}</div>`:`<div class="two">${n('v1','Minutos','Ej: 7')}${n('v2','Segundos','Ej: 35')}</div>`;
}
function setRx(v){rx=v;$('rxY').setAttribute('aria-pressed',v);$('rxN').setAttribute('aria-pressed',!v)}
function setWrx(v){wrx=v;$('wrxY').setAttribute('aria-pressed',v);$('wrxN').setAttribute('aria-pressed',!v)}
function openAdd(id,reps,date){
  $('fMov').innerHTML=movOpts(id||cur||'bs');$('fDate').value=date&&date<=today()?date:today();$('fNote').value='';$('fNewName').value='';$('fNewG').dataset.set='';$('fAll').checked=false;$('fErr').textContent='';setRx(true);valFields(reps);
  $('detSheet').hidden=true;$('addSheet').hidden=false;setTimeout(()=>{const v=$('v1');if(v&&id!=='__new')v.focus()},50);
}
$('rxY').onclick=()=>setRx(true);$('rxN').onclick=()=>setRx(false);$('wrxY').onclick=()=>setWrx(true);$('wrxN').onclick=()=>setWrx(false);
$('fMov').onchange=()=>valFields();$('fNewType').onchange=()=>valFields();$('fNewG').onchange=()=>valFields();
$('addForm').onsubmit=async e=>{
  e.preventDefault();let id=$('fMov').value,m;
  if(id==='__new'){const nm=$('fNewName').value.trim();if(!nm){$('fErr').textContent='Poné el nombre del movimiento.';return}
    const c={id:'c'+Date.now(),name:nm,type:$('fNewType').value,g:$('fNewG').value};
    if(PROF&&$('fAll').checked){c.id='s'+Date.now();$('fErr').textContent='Guardando para todos…';try{await saveShared(c);$('fErr').textContent=''}catch(err){$('fErr').textContent=err.message||'No se pudo guardar para todos.';return}}
    else st.custom.push(c);id=c.id}
  m=mv(id);
  const a=parseFloat($('v1').value),b=$('v2')?parseFloat($('v2').value)||0:0;let v,r;
  if(m.type==='kg'){v=a;r=Math.max(1,Math.round(b)||1)}else if(m.type==='reps'||m.type==='cm'||m.type==='m')v=a;else if(m.type==='rr')v=(a||0)*100+Math.min(99,Math.round(b));else v=Math.round((a||0)*60+b);
  if(!(v>0)){$('fErr').textContent='Falta cargar la marca.';return}
  const before=unlocked(),prev=bestOf(m);
  const en={id:'e'+Date.now(),mov:id,date:$('fDate').value||today(),v,note:$('fNote').value.trim(),ts:Date.now()};if(r)en.r=r;if(m.g==='b')en.rx=rx;
  st.entries.push(en);save();
  const isPr=!!prev&&bestOf(m)===en;
  $('addSheet').hidden=true;tab=m.g;refresh();openDet(id,isPr);newBadges(before);
};
function openDet(id,isPr){
  cur=id;const m=mv(id),l=of(id),b=bestOf(m),first=l[0],last=l[l.length-1];
  $('detT').textContent=m.name;
  let ch='';if(l.length>1){const d=score(b,m)-score(first,m);if(Math.abs(d)>=.5)ch=`<div>Desde la primera<b>${(hi(m.type)?d>0:d<0)?'+':'−'}${fmt(Math.round(Math.abs(d)),m.type==='rr'?'reps':m.type)}</b></div>`}
  const bv=m.type==='kg'?fmt(est(b),'kg'):fmt(b.v,m.type);
  $('detBest').innerHTML=`<div>${isPr?'¡Nuevo récord!':m.type==='kg'&&(b.r||1)>1?'RM estimado':'Mejor marca'}<b>${bv}</b></div><div>Última<b>${fmtE(last,m)}</b></div>`+ch;
  $('hist').innerHTML=l.slice().reverse().map(e=>`<li><span class="hv">${fmtE(e,m)}</span>${e===b?'<span class="pr">PR</span>':''}<span class="hd">${fdate(e.date)}${e.rx===false?' · Escalado':e.rx?' · RX':''}${e.note?' · '+esc(e.note):''}</span><button data-del="${esc(e.id)}">Borrar</button></li>`).join('');
  $('hist').querySelectorAll('[data-del]').forEach(bt=>bt.onclick=()=>{if(bt.dataset.c){st.entries=st.entries.filter(x=>x.id!==bt.dataset.del);save();refresh();of(id).length?openDet(id):($('detSheet').hidden=true)}else{bt.dataset.c=1;bt.textContent='¿Seguro?'}});
  $('addSheet').hidden=true;$('detSheet').hidden=false;requestAnimationFrame(draw);
  if(isPr)toast('¡Nuevo récord en '+m.name+'! 💪');
}
const chart=$('chart');
function draw(){
  if(!cur||$('detSheet').hidden)return;const m=mv(cur),l=of(cur);const W=chart.clientWidth,H=chart.clientHeight;if(!W)return;
  if(l.length<2){chart.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle" fill="currentColor" opacity=".6" font-size="14">Anotá otra marca para ver el gráfico</text>`;return}
  const p={l:14,r:14,t:30,b:24},vs=l.map(e=>score(e,m)),mn=Math.min(...vs),mx=Math.max(...vs),sp=mx-mn||1;
  const x=i=>p.l+i*(W-p.l-p.r)/(l.length-1),y=v=>{const k=(v-mn)/sp;return p.t+(hi(m.type)?1-k:k)*(H-p.t-p.b)};
  const lastV=vs[vs.length-1];
  chart.innerHTML=`<polyline points="${vs.map((v,i)=>x(i)+','+y(v)).join(' ')}" fill="none" stroke="#f5c518" stroke-width="3" stroke-linejoin="round"/>`+vs.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="5" fill="#f5c518" stroke="var(--card)" stroke-width="2"/>`).join('')+
  `<text x="${p.l}" y="${H-7}" font-size="12" fill="currentColor" opacity=".6">${fdate(l[0].date)}</text><text x="${W-p.r}" y="${H-7}" font-size="12" text-anchor="end" fill="currentColor" opacity=".6">${fdate(l[l.length-1].date)}</text>`+
  `<text x="${Math.min(Math.max(x(l.length-1),44),W-44)}" y="${y(lastV)-12}" font-size="13" text-anchor="middle" fill="currentColor" font-weight="600">${m.type==='kg'?fmt(lastV,'kg'):fmt(lastV,m.type)}</text>`;
}
if(window.ResizeObserver){const ro=new ResizeObserver(draw);ro.observe(chart)}else window.addEventListener('resize',draw);

/* ---------- WODs ---------- */
function openWod(){$('wRes').value='';$('wNote').value='';$('wErr').textContent='';setWrx(true);$('wodT').textContent='WOD '+tabName(ctab)+' · '+fdate(cday);$('wodSheet').hidden=false;setTimeout(()=>$('wRes').focus(),50)}
$('wodForm').onsubmit=e=>{e.preventDefault();const r=$('wRes').value.trim();if(!r){$('wErr').textContent='Escribí tu resultado.';return}
  const before=unlocked();st.wods.push({id:'w'+Date.now(),date:cday<=today()?cday:today(),cls:ctab,res:r,rx:wrx,note:$('wNote').value.trim(),ts:Date.now()});save();$('wodSheet').hidden=true;refresh();toast('WOD anotado. ¡Bien ahí!');newBadges(before)};
function wods(){const l=st.wods.slice().sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:b.ts-a.ts);
  $('wods').innerHTML=l.length?l.slice(0,15).map(w=>`<li><span class="r">${esc(w.res)}</span><span class="i">${fdate(w.date)} · ${esc(tabName(w.cls))} · ${w.rx?'RX':'Escalado'}${w.note?' · '+esc(w.note):''}</span><button data-dw="${esc(w.id)}">Borrar</button></li>`).join(''):'<li class="empty" style="display:block">Todavía no anotaste WODs. Hacelo desde la clase del día.</li>';
  $('wods').querySelectorAll('[data-dw]').forEach(b=>b.onclick=()=>{if(b.dataset.c){st.wods=st.wods.filter(w=>w.id!==b.dataset.dw);save();refresh()}else{b.dataset.c=1;b.textContent='¿Seguro?'}})}

/* ---------- logros ---------- */
function prCount(){let n=0;allMoves().forEach(m=>{let best=null;of(m.id).forEach(e=>{if(best&&better(m,e,best))n++;if(!best||better(m,e,best))best=e})});return n}
const bv=id=>{const m=mv(id),b=m&&bestOf(m);return b?score(b,m):null};
const BADGES=[
['Primera marca','Anotaste tu primera marca',()=>st.entries.length>=1],
['10 marcas','Anotaste 10 marcas',()=>st.entries.length>=10],
['Récord x3','Superaste 3 marcas tuyas',()=>prCount()>=3],
['Récord x10','Superaste 10 marcas tuyas',()=>prCount()>=10],
['10 WODs','Anotaste 10 WODs',()=>st.wods.length>=10],
['30 WODs','Anotaste 30 WODs',()=>st.wods.length>=30],
['Tu peso en sentadilla','Back squat igual a tu peso corporal',()=>st.bw&&bv('bs')>=st.bw],
['1,5 en peso muerto','Deadlift de 1,5 veces tu peso',()=>st.bw&&bv('dl')>=st.bw*1.5],
['Tu peso en sumo','Peso muerto sumo igual a tu peso corporal',()=>st.bw&&bv('sdl')>=st.bw],
['1,5 en hip thrust','Hip thrust de 1,5 veces tu peso',()=>st.bw&&bv('ht')>=st.bw*1.5],
['2 en hip thrust','Hip thrust del doble de tu peso',()=>st.bw&&bv('ht')>=st.bw*2],
['Overhead con tu mitad','Overhead squat con la mitad de tu peso',()=>st.bw&&bv('ohs')>=st.bw*0.5],
['Primera dominada','1 strict pull-up',()=>bv('pull')>=1],
['10 dominadas','10 strict pull-ups seguidas',()=>bv('pull')>=10],
['Cindy 15+','15 rondas o más en Cindy',()=>bv('cindy')>=1500],
['Karen sub 10','Karen en menos de 10 minutos',()=>{const v=bv('karen');return v&&v<600}],
['1600 sub 8','1600 m en menos de 8 minutos',()=>{const v=bv('run');return v&&v<480}],
['40 push ups','40 push ups en 1 minuto',()=>bv('push')>=40],
['Semana de test','3 pruebas distintas en la semana de test',()=>new Set(st.entries.filter(e=>e.date>='2027-01-04'&&e.date<='2027-01-10').map(e=>e.mov)).size>=3]];
const unlocked=()=>BADGES.filter(b=>{try{return!!b[2]()}catch(e){return false}}).map(b=>b[0]);
function newBadges(before){const now=unlocked().filter(x=>!before.includes(x));if(now.length)setTimeout(()=>toast('🏅 Logro nuevo: '+now.join(', ')),1200)}
const MEDAL='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M13 2h6l3 10h-6zM27 2h-6l-3 10h6z" fill="#3a3934"/><circle cx="20" cy="25" r="12" fill="#f5c518"/><circle cx="20" cy="25" r="8" fill="none" stroke="#8a6a00" stroke-width="2"/><path d="M20 19l1.8 3.7 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z" fill="#8a6a00"/></svg>';
function badges(){const u=unlocked();$('bdCount').textContent=`Desbloqueaste ${u.length} de ${BADGES.length}.`+(st.bw?'':' Cargá tu peso corporal en el perfil para los logros de fuerza.');
  $('badges').innerHTML=BADGES.map(b=>`<div class="bd${u.includes(b[0])?'':' off'}">${MEDAL}<b>${b[0]}</b>${b[1]}</div>`).join('')}

/* ---------- herramientas ---------- */
function calcInit(){
  const lifts=allMoves().filter(m=>m.type==='kg'),sel=$('calcSel').value;
  $('calcSel').innerHTML=lifts.map(m=>{const r=rmOf(m.id);return `<option value="${esc(m.id)}">${esc(m.name)}${r?' ('+fmt(r.v,'kg')+')':''}</option>`}).join('');
  const withRm=lifts.find(m=>rmOf(m.id));$('calcSel').value=sel||(withRm?withRm.id:'bs');calcFill();
}
function calcFill(){const r=rmOf($('calcSel').value);$('calcRm').value=r?Math.round(r.v*2)/2:'';pct()}
function pct(){const rm=parseFloat($('calcRm').value);$('pct').innerHTML=rm>0?[50,55,60,65,70,75,80,85,90,95,100,105].map(p=>`<div><b>${nf(r25(rm*p/100))}</b><span>${p}%</span></div>`).join(''):'<div style="grid-column:1/-1"><span>Anotá tu RM o escribilo arriba</span></div>'}
$('calcSel').onchange=calcFill;$('calcRm').oninput=pct;
function wa(){
  const lines=allMoves().map(m=>{const b=bestOf(m);return b?'• '+m.name+': '+(m.type==='kg'?fmtE(b,m):fmt(b.v,m.type))+(b.rx===false?' (escalado)':'')+' ('+fdate(b.date)+')':null}).filter(Boolean);
  const t='Mis marcas en Atomic'+(st.name?' – '+st.name:'')+'\n'+(lines.length?lines.join('\n'):'Todavía no anoté marcas.');
  $('wa').href='https://wa.me/?text='+encodeURIComponent(t);
}
$('copyBk').onclick=async()=>{st.bkAt=today();save();try{alerts()}catch(e){}const t=JSON.stringify(st);$('bk').value=t;try{await navigator.clipboard.writeText(t);$('bkMsg').textContent='Copia copiada. Pegala en un chat tuyo de WhatsApp.'}catch(e){$('bkMsg').textContent='Seleccioná el texto de abajo y copialo a mano.';$('bk').select()}};
$('restBk').onclick=()=>{try{const o=JSON.parse($('bk').value);if(!Array.isArray(o.entries))throw 0;st=Object.assign({name:'',level:null,sex:null,bw:null,custom:[],wods:[]},o);save();try{hello()}catch(e){showErr('hello: '+e.message)}
refresh();
(window.__errs||[]).forEach(showErr);$('bkMsg').textContent='Listo, se recuperaron '+st.entries.length+' marcas.'}catch(e){$('bkMsg').textContent='Ese texto no es una copia válida.'}};

/* ---------- timer ---------- */
const T={m:'amrap',min:12,sec:0,cap:15,rounds:8,every:60,work:20,rest:10,mix:[{l:'Trabajo',d:40},{l:'Descanso',d:20}],mixR:3,voice:true,snd:'clasico',run:false,el:0,t0:0,fin:null,last:-1,laps:[],said:{}};
try{const tv=JSON.parse(localStorage.getItem('atomic-timer-v1')||'null');if(tv){T.voice=tv.voice!==false;if(tv.snd)T.snd=tv.snd;if(Array.isArray(tv.mix)&&tv.mix.length)T.mix=tv.mix}}catch(e){}
const tSave=()=>{try{localStorage.setItem('atomic-timer-v1',JSON.stringify({voice:T.voice,mix:T.mix,snd:T.snd}))}catch(e){}};
let actx=null,wl=null,tIv=null;
const mmss=s=>{s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+pad(s%60)};
const mmssUp=s=>mmss(Math.ceil(s));
function tone(f,t0,d,type,v,decay,f2){const o=actx.createOscillator(),g=actx.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.linearRampToValueAtTime(f2,t0+d);g.gain.setValueAtTime(v||.18,t0);if(decay)g.gain.exponentialRampToValueAtTime(.001,t0+d);else g.gain.setValueAtTime(0,t0+d);o.connect(g);g.connect(actx.destination);o.start(t0);o.stop(t0+d+.05)}
function click(t0,n,gap){for(let k=0;k<n;k++){const s=t0+k*(gap||.12),len=Math.floor(actx.sampleRate*.04),buf=actx.createBuffer(1,len,actx.sampleRate),ch=buf.getChannelData(0);for(let j=0;j<len;j++)ch[j]=(Math.random()*2-1)*Math.pow(1-j/len,3);const src=actx.createBufferSource(),bp=actx.createBiquadFilter(),g=actx.createGain();bp.type='bandpass';bp.frequency.value=1800;bp.Q.value=4;g.gain.value=1.6;src.buffer=buf;src.connect(bp);bp.connect(g);g.connect(actx.destination);src.start(s)}}
const trill=(t,d,a,b)=>{for(let k=0;k<d/.06;k++)tone(k%2?a:b,t+k*.06,.06,'triangle',.2)};
const SOUNDS={
 clasico:{n:'Clásico',tick:t=>tone(660,t,.15,'square',.15),go:t=>tone(990,t,.4,'square',.15),end:t=>tone(880,t,.8,'square',.15),lap:t=>tone(520,t,.08,'square',.12)},
 campana:{n:'Campana',tick:t=>tone(1320,t,.35,'sine',.3,1),go:t=>{tone(880,t,1.1,'sine',.3,1);tone(1320,t,1.1,'sine',.18,1)},end:t=>{[0,.35,.7].forEach(x=>{tone(660,t+x,1,'sine',.3,1);tone(990,t+x,1,'sine',.18,1)})},lap:t=>tone(1760,t,.2,'sine',.2,1)},
 silbato:{n:'Silbato',tick:t=>tone(2300,t,.12,'triangle',.22),go:t=>trill(t,.6,2100,2500),end:t=>{trill(t,.5,2100,2500);trill(t+.7,.5,2100,2500)},lap:t=>tone(2600,t,.07,'triangle',.18)},
 bocina:{n:'Bocina',tick:t=>tone(330,t,.14,'sawtooth',.16),go:t=>tone(220,t,.55,'sawtooth',.18),end:t=>tone(165,t,1.1,'sawtooth',.2),lap:t=>tone(440,t,.08,'sawtooth',.12)},
 doble:{n:'Doble bip',tick:t=>{tone(1000,t,.06,'sine',.25);tone(1000,t+.1,.06,'sine',.25)},go:t=>[0,.12,.24].forEach(x=>tone(1250,t+x,.08,'sine',.25)),end:t=>[0,.15,.3,.45].forEach(x=>tone(1250,t+x,.1,'sine',.25)),lap:t=>tone(1000,t,.05,'sine',.2)},
 madera:{n:'Madera',tick:t=>click(t,1),go:t=>click(t,3,.1),end:t=>click(t,6,.14),lap:t=>click(t,1)},
 xilofon:{n:'Xilofón',tick:t=>tone(1568,t,.25,'sine',.3,1),go:t=>[1047,1319,1568].forEach((f,i)=>tone(f,t+i*.09,.35,'sine',.3,1)),end:t=>[1568,1319,1047,784].forEach((f,i)=>tone(f,t+i*.14,.5,'sine',.3,1)),lap:t=>tone(2093,t,.15,'sine',.25,1)},
 tambor:{n:'Tambor',tick:t=>tone(180,t,.22,'sine',.6,1,60),go:t=>{tone(160,t,.3,'sine',.7,1,50);tone(160,t+.18,.35,'sine',.7,1,50)},end:t=>[0,.15,.3,.6].forEach(x=>tone(150,t+x,.35,'sine',.7,1,45)),lap:t=>tone(220,t,.15,'sine',.5,1,80)},
 arcade:{n:'Arcade',tick:t=>tone(880,t,.08,'square',.12),go:t=>[523,659,784,1047].forEach((f,i)=>tone(f,t+i*.07,.07,'square',.12)),end:t=>[1047,784,659,523,392].forEach((f,i)=>tone(f,t+i*.1,.1,'square',.12)),lap:t=>tone(1319,t,.05,'square',.1)},
 laser:{n:'Láser',tick:t=>tone(1600,t,.15,'sine',.2,0,600),go:t=>tone(400,t,.45,'sine',.22,0,1800),end:t=>{tone(1800,t,.5,'sine',.22,0,300);tone(1800,t+.55,.5,'sine',.22,0,300)},lap:t=>tone(900,t,.08,'sine',.18,0,1400)}};
function snd(k){try{if(!actx)return;(SOUNDS[T.snd]||SOUNDS.clasico)[k](actx.currentTime+.01)}catch(e){}}
function beep(){}
function say(t){if(!T.voice)return;try{const u=new SpeechSynthesisUtterance(t);u.lang='es-AR';u.rate=1.05;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function phases(){const P=[{k:'pre',l:'Preparate',d:10}];
  if(T.m==='ft')P.push({k:'work',l:'For Time',d:T.cap>0?T.cap*60:359999,up:true});
  else if(T.m==='amrap')P.push({k:'work',l:'AMRAP',d:T.min*60+T.sec});
  else if(T.m==='emom')for(let i=1;i<=T.rounds;i++)P.push({k:'work',l:T.every===60?'EMOM':'Cada '+mmss(T.every),r:i,n:T.rounds,d:T.every});
  else if(T.m==='tabata')for(let i=1;i<=T.rounds;i++){P.push({k:'work',l:'Trabajo',r:i,n:T.rounds,d:T.work});if(T.rest>0)P.push({k:'rest',l:'Descanso',r:i,n:T.rounds,d:T.rest})}
  else for(let i=1;i<=T.mixR;i++)T.mix.forEach(b=>{if(b.d>0)P.push({k:/desc|rest|pausa/i.test(b.l)?'rest':'work',l:b.l||'Tramo',r:i,n:T.mixR,d:b.d})});
  return P}
const total=()=>phases().slice(1).reduce((a,p)=>a+p.d,0);
function tCfg(){
  const n=(k,l)=>`<label>${l}<input type="number" inputmode="numeric" min="0" data-k="${k}" value="${T[k]}"></label>`;
  let h=T.m==='ft'?n('cap','Time cap (min, 0 = sin cap)'):T.m==='amrap'?n('min','Minutos')+n('sec','Segundos'):T.m==='emom'?n('rounds','Rondas')+n('every','Cada (seg)'):T.m==='tabata'?n('rounds','Rondas')+n('work','Trabajo (seg)')+n('rest','Descanso (seg)'):'';
  if(T.m==='mix')h=`<div style="grid-column:1/-1;display:grid;gap:6px">${T.mix.map((b,i)=>`<div style="display:flex;gap:6px"><input data-ml="${i}" value="${esc(b.l)}" maxlength="20" aria-label="Nombre del tramo" style="flex:2"><input data-md="${i}" type="number" inputmode="numeric" min="0" value="${b.d}" aria-label="Segundos" style="flex:1"><button type="button" data-mx="${i}" aria-label="Quitar tramo" style="min-height:44px;padding:0 12px;background:#1a1a18;color:#f3f1ea;border-color:#3a3934">✕</button></div>`).join('')}<div style="display:flex;gap:6px;align-items:end"><button type="button" id="mixAdd" style="flex:1;background:#1a1a18;color:#f3f1ea;border-color:#3a3934">+ Tramo</button>${n('mixR','Rondas')}</div><div style="font-size:13px;color:#a9a598">Segundos por tramo. Un tramo llamado "Descanso" se ve en otro color.</div></div>`;
  $('tCfg').innerHTML=h;
  $('tCfg').querySelectorAll('input[data-k]').forEach(i=>i.oninput=()=>{T[i.dataset.k]=Math.max(0,parseInt(i.value)||0);tReset()});
  $('tCfg').querySelectorAll('[data-ml]').forEach(i=>i.oninput=()=>{T.mix[+i.dataset.ml].l=i.value;tSave();tReset()});
  $('tCfg').querySelectorAll('[data-md]').forEach(i=>i.oninput=()=>{T.mix[+i.dataset.md].d=Math.max(0,parseInt(i.value)||0);tSave();tReset()});
  $('tCfg').querySelectorAll('[data-mx]').forEach(b=>b.onclick=()=>{if(T.mix.length>1){T.mix.splice(+b.dataset.mx,1);tSave();tCfg();tReset()}});
  const ma=$('mixAdd');if(ma)ma.onclick=()=>{T.mix.push({l:'Trabajo',d:30});tSave();tCfg();tReset()};
  $('tMode').querySelectorAll('button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.m===T.m);b.onclick=()=>{T.m=b.dataset.m;tCfg();tReset()}});
  $('tVoice').setAttribute('aria-pressed',T.voice);$('tSnd').value=T.snd;$('tVoice').textContent=T.voice?'🔊 Voz: sí':'🔈 Voz: no';
}
function curPhase(){const P=phases();let acc=0,i=0;while(i<P.length&&T.el>=acc+P[i].d){acc+=P[i].d;i++}return{P,i,acc}}
function tShow(){const{P,i,acc}=curPhase(),c=$('tClock');
  $('tLap').hidden=!(T.run&&i>0&&T.m!=='emom'&&T.m!=='tabata');
  $('tLaps').textContent=T.laps.length?`Rondas: ${T.laps.length} · última en ${mmss(T.laps[T.laps.length-1]-(T.laps[T.laps.length-2]||0))}`:'';
  if(T.fin!=null||i>=P.length){c.className='tclock done';$('tPhase').textContent='¡Terminado!';$('tNum').textContent=mmss(T.fin!=null?T.fin:total());$('tSub').textContent=T.m==='ft'?'Tu tiempo':T.laps.length?T.laps.length+(T.laps.length===1?' ronda':' rondas'):'';$('tBar').style.width='100%';
    if(T.run){T.run=false;clearInterval(tIv);snd('end');say(T.m==='ft'?'Tiempo':'Tiempo. Terminado');$('tGo').textContent='Empezar'}$('tDoneRow').hidden=false;return}
  const p=P[i],into=T.el-acc,left=p.d-into;
  c.className='tclock'+(T.run||T.el>0?' '+p.k:'');$('tPhase').textContent=p.l;
  $('tNum').textContent=p.up?mmss(into):mmssUp(left);
  $('tSub').textContent=p.r?'Ronda '+p.r+' de '+p.n:p.up&&T.cap?'Cap '+T.cap+' min':'';
  $('tBar').style.width=(p.up&&!T.cap?0:Math.min(100,into/p.d*100))+'%';
  if(!T.run)return;
  const sl=Math.ceil(left),key=i*100000+sl;
  if(key!==T.last){T.last=key;
    if(p.k==='pre'&&sl===10){snd('tick');setTimeout(()=>snd('tick'),220)}
    if(sl<=3&&sl>=1&&(!p.up||T.cap)){snd('tick');if(p.k==='pre')say(String(sl))}
    if(into<.35&&i>0){snd('go');if(i===1)say('¡Vamos!');else if(p.k==='rest')say('Descanso');else if(p.r)say(p.l==='EMOM'||p.l.startsWith('Cada')?'Ronda '+p.r:p.l)}
    const whole=p.d,tot=total(),gEl=T.el-P[0].d;
    if(i>0&&tot>=240&&tot<359999){if(!T.said.half&&gEl>=tot/2){T.said.half=1;say('Mitad del tiempo')}if(!T.said.min&&tot-gEl<=60&&tot-gEl>58){T.said.min=1;say('Último minuto')}}
  }}
function tick(){if(T.run){T.el=(performance.now()-T.t0)/1000;tShow()}}
function tReset(){T.run=false;clearInterval(tIv);T.el=0;T.fin=null;T.last=-1;T.laps=[];T.said={};$('tGo').textContent='Empezar';$('tDoneRow').hidden=true;$('tPanel').classList.remove('full');tShow()}
function finishFT(){T.fin=T.el-10;T.run=false;clearInterval(tIv);snd('end');say('Tiempo');tShow()}
$('tGo').onclick=async()=>{
  if($('tClock').classList.contains('done'))tReset();
  try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();await actx.resume()}catch(e){}
  if(T.run){if(T.m==='ft'&&T.el>10){finishFT();return}T.run=false;clearInterval(tIv);$('tGo').textContent='Seguir';return}
  T.run=true;T.t0=performance.now()-T.el*1000;$('tPanel').classList.add('full');try{const fe=document.documentElement;if(!document.fullscreenElement&&fe.requestFullscreen)fe.requestFullscreen().catch(()=>{})}catch(e){}tIv=setInterval(tick,100);
  $('tGo').textContent=T.m==='ft'?'Terminé':'Pausa';
  try{if(navigator.wakeLock)wl=await navigator.wakeLock.request('screen')}catch(e){}
};
$('tLap').onclick=()=>{const g=T.el-10;if(g>0){T.laps.push(g);snd('lap');tShow()}};
$('tSnd').innerHTML=Object.entries(SOUNDS).map(([k,s])=>`<option value="${k}">${s.n}</option>`).join('');
$('tSnd').onchange=()=>{T.snd=$('tSnd').value;tSave();tryS()};
async function tryS(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();await actx.resume()}catch(e){}snd('tick');setTimeout(()=>snd('go'),450)}
$('tTry').onclick=tryS;
$('tVoice').onclick=()=>{T.voice=!T.voice;tSave();tCfg()};
$('tReset').onclick=tReset;
$('tX').onclick=()=>{tReset();$('tSheet').hidden=true;try{document.fullscreenElement&&document.exitFullscreen()}catch(e){}try{wl&&wl.release()}catch(e){}};
$('tLog').onclick=()=>{const res=T.m==='ft'&&T.fin!=null?mmss(T.fin):T.laps.length?T.laps.length+(T.laps.length===1?' ronda':' rondas'):'';$('tSheet').hidden=true;openWod();$('wRes').value=res};
function openTimer(cfg){if(cfg){if(cfg.mix)cfg={...cfg,mix:cfg.mix.map(x=>({...x}))};Object.assign(T,cfg)}tCfg();tReset();$('tSheet').hidden=false}
function timersOf(txt){const out=[],seen=new Set(),add=(l,c)=>{if(!seen.has(l)){seen.add(l);out.push([l,c])}};
  txt.split('\n').forEach(raw=>{const l=raw.trim();let m;
    if(m=l.match(/AMRAP (\d+)(?: ?min|')(?: ?(\d+)")?/i))add(`AMRAP ${m[1]}'${m[2]?' '+m[2]+'"':''}`,{m:'amrap',min:+m[1],sec:+(m[2]||0)});
    else if(m=l.match(/EMOM (\d+)/i))add(`EMOM ${m[1]}'`,{m:'emom',rounds:+m[1],every:60});
    else if(m=l.match(/Cada (\d+) s x (\d+)/i))add(`Cada ${m[1]}" x ${m[2]}`,{m:'emom',rounds:+m[2],every:+m[1]});
    else if(m=l.match(/(\d+) x (\d+) s trabajo \/ (\d+) s descanso/i))add(`${m[1]} x ${m[2]}"/${m[3]}"`,{m:'tabata',rounds:+m[1],work:+m[2],rest:+m[3]});
    else if(m=l.match(/Cada (\d+) min x (\d+)/i))add(`Cada ${m[1]}' x ${m[2]}`,{m:'emom',rounds:+m[2],every:+m[1]*60});
    else if(m=l.match(/(\d+) ROUND (\d+)"\s*[×x]\s*(\d+)"/i))add(`${m[1]} x ${m[2]}"/${m[3]}"`,{m:'tabata',rounds:+m[1],work:+m[2],rest:+m[3]});
    else if(m=l.match(/TABATA (\d+)R/i))add(`Tabata ${m[1]}R`,{m:'tabata',rounds:+m[1],work:20,rest:10});
    else if(m=l.match(/Time cap:(?: Advanced)? (\d+)/i))add(`For Time (cap ${m[1]}')`,{m:'ft',cap:+m[1]});
    else if(/^(\d+ rondas )?For Time:?$/i.test(l)&&!/cap/i.test(txt))add('For Time',{m:'ft',cap:0});
  });return out}

/* ---------- modo profe ---------- */
let PROF=null;const ORIG={};let CAMB=null;
const REPO='Mauricadenas/ATOMIC-';
const b64e=s=>{const u=new TextEncoder().encode(s);let b='';u.forEach(x=>b+=String.fromCharCode(x));return btoa(b)};
const b64d=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0)));
const ab=u=>{let b='';new Uint8Array(u).forEach(x=>b+=String.fromCharCode(x));return btoa(b)};
async function encT(text,code){const s=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  const k0=await crypto.subtle.importKey('raw',new TextEncoder().encode(normC(code)),'PBKDF2',false,['deriveKey']);
  const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:s,iterations:150000,hash:'SHA-256'},k0,{name:'AES-GCM',length:256},false,['encrypt']);
  const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(text));return{s:ab(s),iv:ab(iv),ct:ab(ct)}}
async function loadCambios(force){if(CAMB&&!force)return CAMB;
  try{const r=await fetch('https://raw.githubusercontent.com/'+REPO+'/main/cambios.json?t='+Date.now(),{cache:'no-store'});CAMB=r.ok?await r.json():{}}catch(e){CAMB=CAMB||{}}
  if(Array.isArray(CAMB.pruebas)&&JSON.stringify(CAMB.pruebas)!==JSON.stringify(st.shared||[])){st.shared=CAMB.pruebas;save();try{grid()}catch(e){}}return CAMB}
function setCL(key,txt){const[d,c]=key.split('|');if(!(key in ORIG))ORIG[key]=CL[d]&&CL[d][c]!==undefined?CL[d][c]:null;
  if(txt==null){if(ORIG[key]==null){if(CL[d])delete CL[d][c]}else (CL[d]=CL[d]||{})[c]=ORIG[key]}else (CL[d]=CL[d]||{})[c]=txt}
async function applyCambios(){const cb=await loadCambios();let ch=false;
  for(const gid of Object.keys(cb||{})){const code=GC[gid];if(!code)continue;const t=await tryOpen(cb[gid],code);if(t==null)continue;
    let m={};try{m=JSON.parse(t)}catch(e){}for(const k of Object.keys(m)){setCL(k,m[k]);ch=true}}
  if(ch){DATES=Object.keys(CL).sort();try{renderDay()}catch(e){}}}
const keyGroups=key=>{const[d,c]=key.split('|'),mo=d.slice(0,7);return ENC.filter(g=>g.id.startsWith(mo)&&(c==='PLAN'?g.id.endsWith('-plan'):true)&&(g.keys.includes(key)||(c==='PLAN'?g.id.endsWith('-plan'):g.id.endsWith('-clase'))))};
async function gh(path,opt){opt=opt||{};opt.headers=Object.assign({'Authorization':'Bearer '+PROF.token,'Accept':'application/vnd.github+json'},opt.headers||{});
  const r=await fetch('https://api.github.com/repos/'+REPO+'/contents/'+path,opt);if(r.status===401||r.status===403)throw new Error('La llave de GitHub venció o no tiene permiso. Avisale a Mauricio.');return r}
async function ghUpdate(mut,msg){
  for(let intento=0;intento<3;intento++){
    const r=await gh('cambios.json?ref=main&t='+Date.now(),{cache:'no-store'});let cur={},sha;
    if(r.ok){const j=await r.json();sha=j.sha;try{cur=JSON.parse(b64d(j.content))}catch(e){cur={}}}else if(r.status!==404)throw new Error('No se pudo leer de GitHub ('+r.status+').');
    await mut(cur);const body={message:msg,content:b64e(JSON.stringify(cur,null,1)),branch:'main'};if(sha)body.sha=sha;
    const w=await gh('cambios.json',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    if(w.ok){CAMB=cur;return cur}
    if(w.status!==409&&w.status!==422)throw new Error('GitHub no dejó guardar ('+w.status+').')}
  throw new Error('Otro profe estaba guardando al mismo tiempo. Probá de nuevo.')}
async function saveShared(c){await ghUpdate(cur=>{cur.pruebas=(cur.pruebas||[]).filter(x=>x.id!==c.id);cur.pruebas.push(c)},'Profe: agrega '+c.name);st.shared=CAMB.pruebas;save()}
async function saveCambio(key,txt){
  const gs=keyGroups(key);if(!gs.length)throw new Error('Ese mes todavía no tiene clases cargadas.');
  for(let intento=0;intento<3;intento++){
    const r=await gh('cambios.json?ref=main&t='+Date.now(),{cache:'no-store'});let cur={},sha;
    if(r.ok){const j=await r.json();sha=j.sha;try{cur=JSON.parse(b64d(j.content))}catch(e){cur={}}}else if(r.status!==404)throw new Error('No se pudo leer de GitHub ('+r.status+').');
    for(const g of gs){const code=PROF.codes[g.id];if(!code)continue;let m={};if(cur[g.id]){const t=await tryOpen(cur[g.id],code);if(t)try{m=JSON.parse(t)}catch(e){}}
      if(txt==null)delete m[key];else m[key]=txt;
      if(Object.keys(m).length)cur[g.id]=await encT(JSON.stringify(m),code);else delete cur[g.id]}
    const body={message:(txt==null?'Profe: vuelve a la original ':'Profe: cambia ')+key,content:b64e(JSON.stringify(cur,null,1)),branch:'main'};if(sha)body.sha=sha;
    const w=await gh('cambios.json',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    if(w.ok){CAMB=cur;setCL(key,txt);DATES=Object.keys(CL).sort();return}
    if(w.status!==409&&w.status!==422)throw new Error('GitHub no dejó guardar ('+w.status+').')}
  throw new Error('Otro profe estaba guardando al mismo tiempo. Probá de nuevo.')}
async function profOpen(code){const e=window.PROFE_ENC;if(!e)return false;const t=await tryOpen(e,code);if(t==null)return false;
  PROF=JSON.parse(t);await unlock(Object.values(PROF.codes));await applyCambios();return true}
function profBar(){let b=$('profBar');if(!b){b=document.createElement('div');b.id='profBar';$('clsBox').parentNode.insertBefore(b,$('clsBox'))}
  if(!PROF){b.innerHTML='';return}
  const key=cday+'|'+ctab,has=CL[cday]&&CL[cday][ctab]!=null,mod=key in ORIG&&ORIG[key]!==(CL[cday]||{})[ctab];
  b.innerHTML=`<div class="alert" style="margin:0 0 10px"><b>Modo profe${mod?' · clase cambiada':''}</b>Podés ver todos los días con las flechas y editar la clase.<div class="row" style="margin-top:8px"><button class="pri" id="pEdit">${has?'Editar esta clase':'Cargar clase'}</button><a id="pApp" href="#" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 14px;border-radius:10px;background:#25d366;color:#08331a;font-weight:700;text-decoration:none">📲 Mandar la app</a><button id="pTim" style="background:#111;color:#f5c518;border-color:#111;font-weight:700">⏱ Timers (hasta 4)</button><button id="pCuo" style="background:#111;color:#f5c518;border-color:#111;font-weight:700">📋 Cuotas</button><button id="pOut">Salir del modo profe</button></div></div>`;
  $('pTim').onclick=()=>TIM4.open();$('pEdit').onclick=()=>openEdit(key);if($('pApp')&&window.cqAppLink)$('pApp').href=window.cqAppLink();$('pCuo').onclick=()=>window.cqOpen&&window.cqOpen(window.ATM);$('pOut').onclick=()=>{PROF=null;delete st.profe;save();renderDay();toast('Saliste del modo profe.')}}
function openEdit(key){const[d,c]=key.split('|');const cur=(CL[d]||{})[c]||'';const mod=key in ORIG&&ORIG[key]!==cur;
  $('peT').textContent=tabName(c)+' · '+DIAS[pdate(d).getDay()]+' '+pdate(d).getDate()+'/'+(pdate(d).getMonth()+1);
  $('peTxt').value=cur;$('peMsg').textContent='';$('peOrig').hidden=!mod;$('peSheet').hidden=false;$('peSheet').dataset.k=key}
async function doSave(txt){const key=$('peSheet').dataset.k;$('peMsg').textContent='Guardando…';$('peSave').disabled=$('peOrig').disabled=true;
  try{await saveCambio(key,txt);$('peSheet').hidden=true;renderDay();toast(txt==null?'Volvió a la clase original. Los alumnos lo ven en 1 o 2 minutos.':'¡Guardado! Los alumnos lo ven en 1 o 2 minutos.')}
  catch(e){$('peMsg').textContent=e.message||'No se pudo guardar.'}finally{$('peSave').disabled=$('peOrig').disabled=false}}
$('peSave').onclick=()=>{const t=$('peTxt').value.replace(/\r/g,'').trim();if(!t){$('peMsg').textContent='La clase no puede quedar vacía.';return}doSave(t)};
$('peOrig').onclick=()=>doSave(null);$('peX').onclick=()=>$('peSheet').hidden=true;
$('profBtn').onclick=()=>{if(PROF){toast('Ya estás en modo profe.');return}$('pcI').value='';$('pcE').textContent='';$('pcSheet').hidden=false;setTimeout(()=>$('pcI').focus(),50)};
$('pcX').onclick=()=>$('pcSheet').hidden=true;
$('pcF').onsubmit=async e=>{e.preventDefault();const c=normC($('pcI').value);if(!c){$('pcE').textContent='Escribí el código de profe.';return}$('pcE').textContent='Revisando…';
  if(await profOpen(c)){st.profe=c;save();$('pcSheet').hidden=true;renderDay();toast('Entraste al modo profe.')}else $('pcE').textContent='Código incorrecto.'};
const quiet=()=>[grid,calcInit,wa,badges,alerts].forEach(f=>{try{f()}catch(e){}});
const gid=(id,day)=>'g-'+day+'-'+id;
window.ATM={rmOf,r25,nf,$,esc,toast,save,gh,encT,tryOpen,b64e,b64d,get st(){return st},mv,fmtE,
 todayOf:(id,day)=>st.entries.find(e=>e.id===gid(id,day)),
 lastOf:(id,day)=>of(id).filter(e=>e.id!==gid(id,day)&&e.date<=day).pop(),
 saveMark(id,v,r,day){const m=mv(id),before=unlocked();st.entries=st.entries.filter(e=>e.id!==gid(id,day));const prev=bestOf(m);
  const en={id:gid(id,day),mov:id,date:day<=today()?day:today(),v,note:'En clase',ts:Date.now()};if(r)en.r=r;st.entries.push(en);save();quiet();
  const pr=!!prev&&bestOf(m)===en&&better(m,en,prev);if(!pr)newBadges(before);return{id,name:m.name,txt:fmtE(en,m),pr,first:!prev,prev:prev?fmtE(prev,m):''}},
 audio:async()=>{try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();await actx.resume()}catch(e){}},
 sfx(n,k){try{if(!actx)return;const s=SOUNDS[n]||SOUNDS.clasico,t=actx.currentTime+.01;if(k==='diez'){s.tick(t);s.tick(t+.22)}else s[k](t)}catch(e){}},
 classTimers(){const o=[];Object.entries(CL[cday]||{}).forEach(([c,x])=>{timersOf(x).forEach(([l,g])=>{if(g.m!=='mix')o.push([tabName(c),l,g])})});return o}};
if(st.profe)profOpen(st.profe).then(ok=>{if(!ok){delete st.profe;save()}else renderDay()});
else setTimeout(()=>applyCambios().catch(()=>{}),0);

function refresh(){[tabs,grid,calcInit,wa,wods,badges,alerts,renderDay].forEach(function(f){try{f()}catch(e){showErr((f.name||'')+': '+e.message)}})}
if(st.codes.length)unlock(st.codes);
$('addBtn').onclick=()=>openAdd((allMoves().find(m=>m.g===tab)||{id:'bs'}).id);
$('addX').onclick=()=>$('addSheet').hidden=true;$('wodX').onclick=()=>$('wodSheet').hidden=true;$('detX').onclick=()=>{$('detSheet').hidden=true;cur=null};
$('detAdd').onclick=()=>openAdd(cur);
document.querySelectorAll('.sheet').forEach(s=>s.addEventListener('click',e=>{if(e.target===s)s.hidden=true}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('tSheet').hidden)document.querySelectorAll('.sheet').forEach(s=>s.hidden=true)});
$('tSheet').addEventListener('click',e=>{if(e.target===$('tSheet'))e.stopImmediatePropagation()},true);
hello();refresh();
if(!st.name||st.level==null||st.sex==null)openProf(!st.name);
if(mem)document.querySelector('.note').textContent='Este navegador no deja guardar datos: las marcas se pierden al cerrar. Probá abrir el link en Chrome.';

try{var lb=document.getElementById('loadBox');if(lb)lb.parentNode.removeChild(lb)}catch(e){}
})();
