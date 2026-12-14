/* ---------- cuotas (modo profe) ---------- */
(()=>{
const X=()=>window.ATM;const $=id=>document.getElementById(id);
const esc=s=>X().esc(s),toast=t=>X().toast(t),save=()=>X().save(),gh=(p,o)=>X().gh(p,o),encT=(t,c)=>X().encT(t,c),tryOpen=(g,c)=>X().tryOpen(g,c),b64e=s=>X().b64e(s),b64d=s=>X().b64d(s);
const S=()=>X().st;
const PRE={'3 días':37000,'5 días':41000,'Planificación':47000};
const PROFES=['Mauricio','Lucas','Emma'];
const MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const APPMSG=n=>`¡Hola${n?' '+n:''}! 💪 Esta es la app de Atomic para anotar tus marcas y ver la clase del día:
https://mauricadenas.github.io/ATOMIC-/
Para ver las clases, pedime el código del mes. Tip: agregala a la pantalla de inicio del celular para tenerla como una app.`;
window.cqAppLink=()=>'https://api.whatsapp.com/send?text='+encodeURIComponent(APPMSG(''));
const MSG=`BUENAS {nombre}! ESTO ES UN MENSAJE DE ATOMIC 🚀

- A MODO RECORDATORIO, LAS CUOTAS SE ABONAN DEL 1 AL 10 DE CADA MES 📆

- Si se te pasó, no hay problema 😊 Todavía podés abonar por transferencia al alias:

 👉🏻 mauricio.atomic.mp 👈🏻

Espero no ser molestia. Saludos y siempre GRACIAS por ser parte de Atomic 🚀`;

const css=document.createElement('style');
css.textContent=`
#cqView{position:fixed;inset:0;z-index:15;background:var(--bg);overflow-y:auto;-webkit-overflow-scrolling:touch}
#cqView[hidden]{display:none}
.cq{max-width:640px;margin:0 auto;padding:0 16px 80px}
.cqTop{display:flex;align-items:center;gap:10px;padding:14px 0 6px}
.cqTop img{width:52px;height:52px;flex:none}
.cqTop h2{font-size:26px;line-height:1.05}
.cqTop small{display:block;color:var(--mut);font-size:14px}
.cqTop small button{min-height:0;border:0;background:none;padding:0;color:var(--gold-ink);text-decoration:underline;font-size:14px}
.cqBack{min-height:40px;padding:0 12px;font-size:15px;margin-top:10px}
.cqMes{display:flex;align-items:center;gap:6px;margin-left:auto}
.cqMes button{min-width:40px;min-height:40px;padding:0}
.cqStats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}
.cqStat{border-radius:12px;padding:10px 6px;background:var(--card);border:1px solid var(--line);text-align:center}
.cqStat b{display:block;font:700 26px/1.1 Oswald,Impact,sans-serif;white-space:nowrap}
.cqStat span{font-size:13px;color:var(--mut)}
.cqTabs{display:flex;gap:6px;margin-top:14px}
.cqTabs button{flex:1;padding:0 4px;white-space:nowrap}
.cqTabs button[aria-pressed=true]{background:var(--gold);color:#111;border-color:var(--gold);font-weight:700}
.cqBox{margin-top:14px;padding:14px;border-radius:14px;background:var(--card);border:1px solid var(--line)}
.cqBox h3{font-size:21px;margin-bottom:4px}
.cqBox input{width:100%;min-height:44px;border-radius:10px;border:1px solid var(--line);background:var(--bg);padding:0 12px}
.cqTip{color:var(--mut);font-size:14px;margin:10px 0 0}
.cqRow{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)}
.cqRow:last-child{border-bottom:0}
.cqRow>button{flex:1;display:flex;align-items:center;gap:10px;border:0;padding:0;background:none;text-align:left;min-height:44px}
.cqWho{flex:1}.cqWho b{display:block}.cqWho span{font-size:14px;color:var(--mut)}
.cqChip{font-size:13px;font-weight:700;border-radius:999px;padding:3px 10px;white-space:nowrap}
.cqOk{background:#e3f4e8;color:#1e7a3c}.cqBad{background:#fbe4e2;color:#b3261e}.cqOff{background:var(--bg);color:var(--mut)}
:root[data-theme=dark] .cqOk{background:#16301f;color:#7fd99a}:root[data-theme=dark] .cqBad{background:#3a1a18;color:#ff8a80}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .cqOk{background:#16301f;color:#7fd99a}:root:not([data-theme=light]) .cqBad{background:#3a1a18;color:#ff8a80}}
.cqWa{display:inline-flex;align-items:center;min-height:40px;padding:0 12px;border-radius:10px;background:#25d366;color:#08331a;font-weight:700;text-decoration:none;font-size:15px}
.cqAdd{width:100%;margin-top:12px}
.cqCaja{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--line)}
.cqCaja:last-child{border-bottom:0}
.cqCaja b.m{font:700 22px Oswald,Impact,sans-serif}
.cqSheet{position:fixed;inset:0;z-index:16;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center}
.cqSheet[hidden]{display:none}
.cqPanel{background:var(--card);width:100%;max-width:640px;border-radius:18px 18px 0 0;padding:18px 16px 26px;max-height:90vh;overflow-y:auto}
.cqPanel h3{font-size:23px;margin-bottom:2px}
.cqPanel label{display:block;font-weight:700;margin-top:10px}
.cqPanel input{width:100%;min-height:44px;border-radius:10px;border:1px solid var(--line);background:var(--bg);padding:0 12px;margin-top:4px}
.cqOpts{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 4px}
.cqOpts button[aria-pressed=true]{background:var(--gold);color:#111;border-color:var(--gold);font-weight:700}
.cqTotal{font:700 30px Oswald,Impact,sans-serif;margin:8px 0 4px}
.cqGold{width:100%;background:var(--gold);color:#111;border-color:var(--gold);font-weight:700;margin-top:10px}
.cqBtns{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.cqBtns button{flex:1 1 140px}
.cqNote{font-size:14px;background:var(--bg);border-radius:10px;padding:8px 10px;margin:8px 0 0;color:var(--mut)}
.cqSave{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:17;background:#111;color:#f5c518;border-radius:10px;padding:8px 14px;font-size:14px;font-weight:700}
.cqSave[hidden]{display:none}
`;
document.head.appendChild(css);
const view=document.createElement('div');view.id='cqView';view.hidden=true;
view.innerHTML='<div class="cq" id="cqIn"></div><div class="cqSheet" id="cqSheet" hidden><div class="cqPanel" id="cqPanel" role="dialog" aria-modal="true"></div></div><div class="cqSave" id="cqSaving" hidden>Guardando…</div>';
document.body.appendChild(view);

let D=null,sha=null,mes=curMes(),tab='todos',q='',sel=null,form={},pend=0;
function curMes(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')}
function hoy(){const d=new Date();return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')}
const money=n=>'$'+Math.round(n).toLocaleString('es-AR');
const mesName=m=>MESES[+m.slice(5)-1];
const mesTit=m=>mesName(m)[0].toUpperCase()+mesName(m).slice(1);
const estado=a=>a.pagos&&a.pagos[mes]?'pago':a.baja?'novi':'debe';
const monto=a=>{const p=a.pagos[mes];return p.monto||PRE[p.p||a.p]||0};
const PINH='b3dfdc9296aed8df99a2d8baea006f082bc91bd987ec9731a919e0b542e12de3';
const admin=()=>S().cqYo==='Mauricio'&&S().cqAdmin===true;
const yo=()=>{const y=S().cqYo||'';return y==='Mauricio'&&!admin()?'':y};
async function sha256(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const tel=t=>{const d=String(t||'').replace(/\D/g,'');if(!d)return '';return d.startsWith('549')?d:'549'+d.replace(/^0/,'')};
const shiftMes=(m,k)=>{let y=+m.slice(0,4),mo=+m.slice(5)+k;if(mo<1){mo=12;y--}if(mo>12){mo=1;y++}return y+'-'+String(mo).padStart(2,'0')};

async function load(){
  const r=await gh('cuotas.json?ref=main&t='+Date.now(),{cache:'no-store'});
  if(r.status===404){D={v:1,alumnos:[]};sha=null;return}
  if(!r.ok)throw new Error('No se pudieron leer las cuotas ('+r.status+').');
  const j=await r.json();sha=j.sha;
  const t=await tryOpen(JSON.parse(b64d(j.content)),S().profe);
  if(t==null)throw new Error('No se pudieron abrir las cuotas con este código.');
  D=JSON.parse(t);D.alumnos=D.alumnos||[]}
async function commit(mut){
  for(let i=0;i<3;i++){
    await load();mut(D);
    const enc=await encT(JSON.stringify(D),S().profe);
    const body={message:'Cuotas: actualización',content:b64e(JSON.stringify(enc)),branch:'main'};if(sha)body.sha=sha;
    const w=await gh('cuotas.json',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    if(w.ok){try{sha=(await w.json()).content.sha}catch(e){}return}
    if(w.status!==409&&w.status!==422)throw new Error('GitHub no dejó guardar ('+w.status+').')}
  throw new Error('Otro profe estaba guardando al mismo tiempo. Probá de nuevo.')}
// aplica el cambio ya en pantalla y lo guarda en segundo plano
function apply(mut,ok){mut(D);render();pend++;$('cqSaving').hidden=false;
  commit(mut).then(()=>{if(ok)toast(ok)}).catch(e=>{toast(e.message||'No se pudo guardar.');reload()})
    .finally(()=>{pend--;if(!pend)$('cqSaving').hidden=true;if(!pend)render()})}
const find=(dd,id)=>dd.alumnos.find(x=>x.id===id);

async function reload(){try{await load()}catch(e){$('cqIn').innerHTML=`<button class="cqBack" id="cqX">← Volver</button><div class="cqBox"><h3>No se pudieron cargar las cuotas</h3><p class="cqTip">${esc(e.message||'')}</p><button class="cqAdd" id="cqRe">Probar de nuevo</button></div>`;$('cqX').onclick=close;$('cqRe').onclick=open;return}render()}
async function open(){view.hidden=false;document.body.style.overflow='hidden';mes=curMes();q='';tab='todos';
  $('cqIn').innerHTML='<button class="cqBack" id="cqX">← Volver</button><div class="cqBox"><p class="cqTip" style="margin:0">Cargando cuotas…</p></div>';$('cqX').onclick=close;
  await reload()}
function close(){view.hidden=true;$('cqSheet').hidden=true;document.body.style.overflow=''}
window.cqOpen=open;

function pickYo(){$('cqIn').innerHTML=`<button class="cqBack" id="cqX">← Volver</button><div class="cqBox"><h3>¿Quién sos?</h3><p class="cqTip" style="margin:0 0 10px">Así queda anotado quién cobró cada cuota. Lo elegís una sola vez en este celular.</p><div class="cqOpts">${PROFES.map(p=>`<button data-yo="${p}">${p}</button>`).join('')}</div></div>`;
  $('cqX').onclick=close;view.querySelectorAll('[data-yo]').forEach(b=>b.onclick=()=>{if(b.dataset.yo==='Mauricio')return pin();S().cqYo=b.dataset.yo;delete S().cqAdmin;save();render()})}
function pin(){$('cqIn').innerHTML=`<button class="cqBack" id="cqX">← Volver</button><div class="cqBox"><h3>PIN de Mauricio</h3><p class="cqTip" style="margin:0 0 10px">Escribilo una sola vez en este celular.</p><input id="cqPin" type="password" inputmode="numeric" maxlength="8" autocomplete="off" aria-label="PIN"><p id="cqPe" style="color:var(--bad);font-size:14px;min-height:18px;margin:6px 0 0"></p><button class="cqGold" id="cqPok">Entrar</button><div class="cqBtns"><button id="cqPb">Volver a elegir</button></div></div>`;
  $('cqX').onclick=close;$('cqPb').onclick=pickYo;setTimeout(()=>$('cqPin').focus(),50);
  const go=async()=>{const v=$('cqPin').value.replace(/\D/g,'');if(await sha256('atomic-'+v)===PINH){S().cqYo='Mauricio';S().cqAdmin=true;save();render()}else $('cqPe').textContent='PIN incorrecto.'};
  $('cqPok').onclick=go;$('cqPin').onkeydown=e=>{if(e.key==='Enter')go()}}

function render(){
  if(view.hidden||!D)return;if(!yo())return pickYo();
  const A=D.alumnos,pag=A.filter(a=>estado(a)==='pago'),deb=A.filter(a=>estado(a)==='debe');
  let list=A.filter(a=>(a.n+' '+(a.t||'')).toLowerCase().includes(q.toLowerCase()));
  if(tab==='deben')list=list.filter(a=>estado(a)==='debe');
  if(tab==='pagaron')list=list.filter(a=>estado(a)==='pago');
  const sinTel=deb.filter(a=>!tel(a.t)).length;
  $('cqIn').innerHTML=`
  <button class="cqBack" id="cqX">← Volver</button>
  <div class="cqTop"><img src="logo.png" alt=""><div><h2>Cuotas · ${mesTit(mes)}</h2><small>Hola ${esc(yo())} · <button id="cqYo">cambiar</button></small></div>
   <div class="cqMes"><button id="cqPrev" aria-label="Mes anterior">‹</button><button id="cqNext" aria-label="Mes siguiente" ${mes>=curMes()?'disabled':''}>›</button></div></div>
  <div class="cqStats" style="${admin()?'':'grid-template-columns:repeat(2,minmax(0,1fr))'}"><div class="cqStat"><b>${pag.length}</b><span>pagaron</span></div><div class="cqStat"><b style="color:var(--bad)">${deb.length}</b><span>deben</span></div>${admin()?`<div class="cqStat"><b style="font-size:20px">${money(pag.reduce((t,a)=>t+monto(a),0))}</b><span>cobrado</span></div>`:''}</div>
  <div class="cqTabs">${[['todos','Todos'],['deben','Deben'],['pagaron','Pagaron']].concat(admin()?[['caja','Caja']]:[]).map(([k,l])=>`<button data-t="${k}" aria-pressed="${tab===k}">${l}</button>`).join('')}</div>
  ${tab==='caja'&&admin()?caja(pag):`<div class="cqBox">
   <input type="search" id="cqQ" placeholder="Buscar alumno…" value="${esc(q)}" aria-label="Buscar alumno">
   ${tab==='deben'&&deb.length?`<p class="cqTip">Tocá <b>WhatsApp</b> para mandarle el recordatorio a cada uno.${sinTel?` ${sinTel} no tienen teléfono: tocá su nombre para agregarlo.`:''}</p>`:''}
   <div>${list.map(row).join('')||'<p class="cqTip">No hay alumnos acá.</p>'}</div>
   <button class="cqAdd" id="cqNew">+ Alumno nuevo</button></div>`}`;
  $('cqX').onclick=close;$('cqYo').onclick=()=>{delete S().cqYo;delete S().cqAdmin;save();render()};
  $('cqPrev').onclick=()=>{mes=shiftMes(mes,-1);render()};$('cqNext').onclick=()=>{if(mes<curMes()){mes=shiftMes(mes,1);render()}};
  view.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;render()});
  const qi=$('cqQ');if(qi)qi.oninput=e=>{q=e.target.value;const p=e.target.selectionStart;render();const n=$('cqQ');n.focus();try{n.setSelectionRange(p,p)}catch(x){}};
  view.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>openA(b.dataset.i));
  if($('cqNew'))$('cqNew').onclick=()=>editA(null)}

function row(a){const s=estado(a),p=a.pagos[mes];
  const chip=s==='pago'?'<span class="cqChip cqOk">Pagó</span>':s==='debe'?'<span class="cqChip cqBad">Debe</span>':'<span class="cqChip cqOff">No viene</span>';
  const det=s==='pago'?[p.p||a.p,p.m,p.c?'cobró '+p.c:'',p.f].filter(Boolean).join(' · '):(a.p||'Sin plan')+(a.t?'':' · sin teléfono');
  const n=tel(a.t);
  const wa=s==='debe'&&tab==='deben'&&n?`<a class="cqWa" href="https://api.whatsapp.com/send?phone=${n}&text=${encodeURIComponent(MSG.replace('{nombre}',(a.nom||a.n).toUpperCase()))}" target="_blank" rel="noopener">WhatsApp</a>`:'';
  return `<div class="cqRow"><button data-i="${esc(a.id)}"><span class="cqWho"><b>${esc(a.n)}</b><span>${esc(det)}</span></span>${chip}</button>${wa}</div>`}

function caja(pag){
  const r=PROFES.map(p=>{const ef=pag.filter(a=>a.pagos[mes].c===p&&a.pagos[mes].m==='Efectivo'),mp=pag.filter(a=>a.pagos[mes].c===p&&a.pagos[mes].m==='Mercado Pago');
    return `<div class="cqCaja"><span><b>${p}</b><br><span class="cqTip" style="margin:0">${ef.length} en efectivo · ${mp.length} por MP</span></span><b class="m">${money(ef.reduce((t,a)=>t+monto(a),0))}</b></div>`}).join('');
  const mp=pag.filter(a=>a.pagos[mes].m==='Mercado Pago'),sd=pag.filter(a=>!PROFES.includes(a.pagos[mes].c));
  return `<div class="cqBox"><h3>Efectivo por profe</h3><p class="cqTip" style="margin:0 0 4px">Lo que cada uno cobró en mano en ${mesName(mes)} y tiene que rendir.</p>${r}</div>
  <div class="cqBox"><div class="cqCaja"><span><b>Total por Mercado Pago</b><br><span class="cqTip" style="margin:0">${mp.length} pagos</span></span><b class="m">${money(mp.reduce((t,a)=>t+monto(a),0))}</b></div>
  ${sd.length?`<div class="cqCaja"><span><b>Sin dato de quién cobró</b><br><span class="cqTip" style="margin:0">${sd.length} pagos cargados del cuaderno</span></span><b class="m">${money(sd.reduce((t,a)=>t+monto(a),0))}</b></div>`:''}</div>`}

const opts=(k,vals)=>`<div class="cqOpts">${vals.map(v=>`<button data-o="${k}" data-v="${esc(v)}" aria-pressed="${form[k]===v}">${esc(v)}</button>`).join('')}</div>`;
function sheet(h){$('cqPanel').innerHTML=h;$('cqSheet').hidden=false}
function closeS(){$('cqSheet').hidden=true}
$('cqSheet').onclick=e=>{if(e.target.id==='cqSheet')closeS()};

function openA(id){const a=find(D,id);if(!a)return;sel=id;const p=a.pagos[mes];form={p:(p&&p.p)||a.p||'5 días',m:(p&&p.m)||'Efectivo'};paintA()}
function paintA(){const a=find(D,sel);if(!a)return closeS();const s=estado(a),p=a.pagos[mes];
  sheet(`<h3>${esc(a.n)}</h3><p class="cqTip" style="margin:0">Cuota de ${mesName(mes)}${s==='pago'?` · ya figura pagada${p.c?` (cobró ${esc(p.c)})`:''}`:''}${a.t?` · ${esc(a.t)}`:' · sin teléfono'}</p>
  ${a.nota?`<p class="cqNote">${esc(a.nota)}</p>`:''}
  <label>Plan</label>${opts('p',Object.keys(PRE))}
  <label>Cómo pagó</label>${opts('m',['Efectivo','Mercado Pago'])}
  <div class="cqTotal">${money(PRE[form.p])}</div>
  <p class="cqTip" style="margin:0">Queda anotado que cobró <b>${esc(yo())}</b>, con fecha de hoy.</p>
  <button class="cqGold" id="cqOk">${s==='pago'?'Corregir pago':'Registrar pago'}</button>
  ${tel(a.t)?`<a class="cqWa" style="width:100%;justify-content:center;margin-top:8px" href="https://api.whatsapp.com/send?phone=${tel(a.t)}&text=${encodeURIComponent(APPMSG(a.nom||''))}" target="_blank" rel="noopener">📲 Mandarle la app por WhatsApp</a>`:''}<div class="cqBtns">${s==='pago'?'<button id="cqAnu">Anular pago</button>':''}<button id="cqEd">Editar datos</button><button id="cqBaja">${a.baja?'Vuelve a venir':'No viene más'}</button><button id="cqC">Cerrar</button></div>`);
  view.querySelectorAll('#cqPanel [data-o]').forEach(b=>b.onclick=()=>{form[b.dataset.o]=b.dataset.v;paintA()});
  const id=sel,f={...form},who=yo(),d=hoy(),mm=mes;
  $('cqOk').onclick=()=>{closeS();apply(dd=>{const x=find(dd,id);if(!x)return;x.pagos=x.pagos||{};x.pagos[mm]={p:f.p,m:f.m,c:who,f:d};x.p=f.p;x.baja=false},'Pago registrado ✔')};
  if($('cqAnu'))$('cqAnu').onclick=()=>{closeS();apply(dd=>{const x=find(dd,id);if(x&&x.pagos)delete x.pagos[mm]},'Pago anulado')};
  $('cqBaja').onclick=()=>{const nb=!a.baja;closeS();apply(dd=>{const x=find(dd,id);if(x)x.baja=nb},nb?'Marcado como que no viene':'Vuelve a la lista')};
  $('cqEd').onclick=()=>editA(id);$('cqC').onclick=closeS}

function editA(id){const a=id?find(D,id):null;form={p:(a&&a.p)||'5 días'};
  const paint=v=>{sheet(`<h3>${a?'Editar datos':'Alumno nuevo'}</h3>
   <label for="cqN">Apellido y nombre</label><input id="cqN" type="text" value="${esc(v.n)}">
   <label for="cqNom">Nombre para el mensaje</label><input id="cqNom" type="text" value="${esc(v.nom)}" placeholder="Ej: Juan">
   <label for="cqT">Teléfono (con característica, sin 0 ni 15)</label><input id="cqT" type="tel" inputmode="numeric" value="${esc(v.t)}" placeholder="3777123456">
   <label>Plan</label>${opts('p',Object.keys(PRE))}
   <p id="cqE" style="color:var(--bad);font-size:14px;min-height:18px;margin:6px 0 0"></p>
   <button class="cqGold" id="cqSv">${a?'Guardar':'Agregar'}</button><div class="cqBtns"><button id="cqC">Cancelar</button></div>`);
   const cur=()=>({n:$('cqN').value,nom:$('cqNom').value,t:$('cqT').value});
   view.querySelectorAll('#cqPanel [data-o]').forEach(b=>b.onclick=()=>{const c=cur();form.p=b.dataset.v;paint(c)});
   $('cqN').oninput=()=>{if(!a&&!$('cqNom').dataset.t){const w=$('cqN').value.trim().split(/\s+/);$('cqNom').value=w[1]||w[0]||''}};
   $('cqNom').oninput=()=>{$('cqNom').dataset.t=1};
   $('cqC').onclick=()=>a?paintA():closeS();
   $('cqSv').onclick=()=>{const c=cur(),n=c.n.trim().replace(/\s+/g,' ');if(!n){$('cqE').textContent='Escribí el nombre.';return}
     const t=c.t.replace(/\D/g,''),nom=c.nom.trim()||n.split(' ')[1]||n,p=form.p;
     if(a){const aid=a.id;closeS();apply(dd=>{const x=find(dd,aid);if(x)Object.assign(x,{n,nom,t,p})},'Datos guardados')}
     else{const nid='a'+Date.now().toString(36);closeS();apply(dd=>{dd.alumnos.push({id:nid,n,nom,t,p,nota:'',pagos:{}});dd.alumnos.sort((x,y)=>x.n.localeCompare(y.n,'es'))},'Alumno agregado')}}};
  paint({n:a?a.n:'',nom:a?(a.nom||''):'',t:a?(a.t||''):''})}
})();
