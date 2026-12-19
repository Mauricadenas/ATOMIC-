/* ATOMIC EXTRA: mesociclo de musculación de 4 semanas para complementar la planificación.
   Tipos de ejercicio: c = principal, a = accesorio, h = isométrico (segundos). u = por lado. */
window.EXTRA_INICIO='2026-12-14';
window.EXTRA_SEM=[
 {n:'Base',obj:'Aprender bien los ejercicios',c:[3,12],a:[2,15],h:[3,30],rir:3,desc:'60"'},
 {n:'Volumen',obj:'Más series, mismo peso o un poquito más',c:[4,10],a:[3,12],h:[3,40],rir:2,desc:'75"'},
 {n:'Carga',obj:'Menos reps, más peso',c:[4,8],a:[3,10],h:[3,45],rir:1,desc:'90"'},
 {n:'Descarga',obj:'Bajá 30% el peso y recuperá',c:[2,10],a:[2,12],h:[2,30],rir:4,desc:'60"'}
];
window.EXTRA=[
 ['Día 1','Tren superior',[
  ['A1','Floor press con mancuernas','c',0,'Acostado en el piso, codos a 45°'],
  ['A2','Remo con barra','c',0,'Torso inclinado, barra al ombligo'],
  ['B1','Press militar con mancuernas','c',0,'Sentado en el cajón, espalda firme'],
  ['B2','Remo a un brazo con mancuerna','c',1,'Apoyado en el cajón'],
  ['C1','Vuelos laterales','a',0,'Liviano, hasta la altura del hombro'],
  ['C2','Face pull con banda','a',0,'Codos altos, juntá las escápulas']]],
 ['Día 2','Tren inferior',[
  ['A','Hip thrust con barra','c',0,'Pausa de 2 segundos arriba'],
  ['B','Peso muerto rumano con mancuernas','c',0,'Cadera atrás, espalda recta'],
  ['C1','Sentadilla búlgara','c',1,'Pie de atrás en el cajón'],
  ['C2','Patada lateral con banda','a',1,'Sin girar la cadera'],
  ['D1','Curl femoral deslizando (toalla en el piso)','a',0,'Cadera arriba todo el tiempo'],
  ['D2','Gemelos de pie','a',0,'Pausa de 1 segundo arriba']]],
 ['Día 3','Hombros, brazos y core',[
  ['A1','Arnold press','c',0,'Girá las palmas mientras subís'],
  ['A2','Curl martillo','a',0,'Sin balancear el cuerpo'],
  ['B1','Vuelos posteriores','a',0,'Inclinado, liviano'],
  ['B2','Extensión de tríceps sobre la cabeza','a',0,'Una mancuerna, codos cerrados'],
  ['C1','Dead bug','a',1,'Zona lumbar pegada al piso'],
  ['C2','Plancha lateral','h',1,'Cadera alta'],
  ['C3','Pallof press con banda','a',1,'Que la banda no te gire']]]
];

(function(){
const KEY='atomic-extra-v2';
let S={done:{},wk:null};
try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const sv=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const dt=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const now=new Date(),hoy=new Date(now.getFullYear(),now.getMonth(),now.getDate());
const dias=Math.round((hoy-dt(window.EXTRA_INICIO))/864e5);
const ciclo=dias<0?1:Math.floor(dias/28)+1;
const auto=dias<0?0:Math.floor(dias/7)%4;
const ini=new Date(dt(window.EXTRA_INICIO).getTime()+((ciclo-1)*28+auto*7)*864e5);
const fd=d=>pad(d.getDate())+'/'+pad(d.getMonth()+1);
let wk=auto;
const box=document.getElementById('xList');
function presc(e,w){const W=window.EXTRA_SEM[w],p=W[e[2]],lado=e[3]?(e[2]==='h'?'" por lado':'/lado'):(e[2]==='h'?'"':'');return p[0]+' × '+p[1]+lado}
function render(){
  if(!box)return;
  const W=window.EXTRA_SEM[wk];
  const tabs=window.EXTRA_SEM.map((s,i)=>{const n=window.EXTRA.filter(d=>S.done[ciclo+'-'+i+'-'+d[0]]).length;
    return `<button class="xw" data-w="${i}" aria-pressed="${i===wk}"><b>S${i+1}</b>${esc(s.n)}<i>${n}/${window.EXTRA.length}${i===auto?' · hoy':''}</i></button>`}).join('');
  box.innerHTML=`<div class="xws">${tabs}</div>
<div class="xinfo"><b>Semana ${wk+1} · ${esc(W.n)}</b>${wk===auto&&dias>=0?' <span>(desde el '+fd(ini)+')</span>':''}<br>${esc(W.obj)}. Terminá cada serie con <b>${W.rir} reps de resto</b>. Descanso: <b>${W.desc}</b>.</div>`+
  window.EXTRA.map((d,i)=>{const k=ciclo+'-'+wk+'-'+d[0],ok=!!S.done[k];
    return `<details class="xr"${i===0&&!ok?'':''}><summary><span class="xn">${esc(d[0])} · ${esc(d[1])}</span><span class="xm">${ok?'✓':''}</span></summary>
<ol class="xe">${d[2].map(e=>`<li><div><div class="xt">${esc(e[0])}. ${esc(e[1])}</div><div class="xd">${esc(e[4])}</div></div><span class="xs">${esc(presc(e,wk))}</span></li>`).join('')}</ol>
<p class="xd" style="margin:8px 0 0">Los que tienen la misma letra (A1, A2) van seguidos; después descansás y repetís.</p>
<button class="xb" data-k="${esc(k)}">${ok?'✓ Hecho esta semana':'Marcar como hecho'}</button></details>`}).join('')+
  `<p class="xd" style="margin:12px 0 0">Ciclo ${ciclo}. Al terminar la semana 4 arranca otro ciclo: empezá con un poquito más de peso que en el anterior.</p>`;
  box.querySelectorAll('.xw').forEach(b=>b.onclick=()=>{wk=+b.dataset.w;render()});
  box.querySelectorAll('.xb').forEach(b=>b.onclick=()=>{const k=b.dataset.k,o=[...box.querySelectorAll('details')].map(x=>x.open);
    if(S.done[k])delete S.done[k];else S.done[k]=1;sv();render();box.querySelectorAll('details').forEach((x,i)=>x.open=o[i]);
    if(S.done[k]){const t=document.getElementById('toast');if(t){t.textContent='¡Bien ahí! Sesión anotada.';t.hidden=false;setTimeout(()=>t.hidden=true,3000)}}});
}
try{render()}catch(e){window.showErr&&showErr('extra: '+e.message)}
})();
