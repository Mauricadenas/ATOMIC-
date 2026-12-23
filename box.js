/* El box: comunidad con datos compartidos (Supabase). Chocar los cinco, quién viene hoy, meta del box y ranking del mes. */
window.BOX=(function(){
const URL='https://clvevdrxmblbpjzoynwb.supabase.co',KEY='sb_publishable_eNdYQZgHD-WLkN2YaW58-g_OT7rXWZS';
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),today=()=>iso(new Date());
const addD=(s,k)=>{const[y,m,d]=s.split('-').map(Number);const x=new Date(y,m-1,d+k);return iso(x)};
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const LK='atomic-box-v1';let B={};try{B=JSON.parse(localStorage.getItem(LK))||{}}catch(e){}
const save=()=>{try{localStorage.setItem(LK,JSON.stringify(B))}catch(e){}};
const app=()=>{try{return JSON.parse(localStorage.getItem('atomic-marcas-v1'))||{}}catch(e){return{}}};
const isProfe=()=>!!app().profe;
const uuid=()=>crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
const H={apikey:KEY,'Content-Type':'application/json'};
async function get(q){const r=await fetch(URL+'/rest/v1/'+q,{headers:H,cache:'no-store'});if(!r.ok)throw new Error(r.status);return r.json()}
async function rpc(fn,args){const r=await fetch(URL+'/rest/v1/rpc/'+fn,{method:'POST',headers:H,body:JSON.stringify(args)});if(!r.ok)throw new Error(r.status);const t=await r.text();return t?JSON.parse(t):null}
const fx=()=>(window.GAMI&&GAMI.fx)||null;
const snd=g=>{const f=fx();if(!f)return;const t=f.A();if(t==null)return;try{if(g){f.bell(1047,t,1,.1);f.bell(1568,t+.08,1,.08)}else{f.clap(t,.5);f.clap(t+.11,.4)}}catch(e){}};
const HAND='<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="#f5c518"/><path d="M11 17V10a1.5 1.5 0 0 1 3 0v5V8a1.5 1.5 0 0 1 3 0v7V9a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7c0 4-3 7-7 7-3 0-5-2-6-4l-2-4a1.5 1.5 0 0 1 3-1z" fill="#111"/></svg>';

const css=`#gmBox{margin-top:12px}#gmBox:empty{display:none}
.gbx{border:1px solid var(--line,#e2ded3);border-radius:14px;padding:10px 12px;font-size:15px}
.gbx h3{font-family:Oswald,Impact,sans-serif;font-size:18px;margin:14px 0 6px}.gbx p{margin:4px 0;color:var(--mut,#77736a);font-size:14px}
.gbx button{font-family:Oswald,Impact,sans-serif;font-size:15px;min-height:36px}
.gbx button[aria-pressed=true]{background:#f5c518;color:#111;border-color:#f5c518}
.ghoy{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;color:var(--mut,#77736a);font-size:14px}.ghoy b{color:var(--ink,#151513);font-family:Oswald,Impact,sans-serif}.ghoy span{flex:1 1 140px}
.gbxT{width:100%;margin-top:8px;display:flex;justify-content:space-between;align-items:center}.gbxT i{font-style:normal;background:#f5c518;color:#111;border-radius:20px;padding:0 8px;font-size:13px}
.ghf{display:flex;align-items:center;gap:8px;padding:5px 0;font-size:15px}.ghf svg,.gtoast svg{flex:none;width:28px;height:28px}.ghf.g b{color:#b8860b}
.gfd{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line,#e2ded3)}
.gfd small{display:block;color:var(--mut,#77736a);font-size:13px}.gfd .gd{color:#b8860b;font-weight:600}.gfd button{min-width:92px}
.gfd .gold{background:linear-gradient(135deg,#ffe58a,#f5c518 50%,#ff9a2e);color:#111;border:0}.gfd .gold[aria-pressed=true]{background:#111;color:#f5c518}
.gwho{display:flex;flex-wrap:wrap;gap:6px}.gwho span{padding:3px 10px;border-radius:20px;border:1px solid var(--line,#e2ded3);font-size:14px}
.gxb2{height:12px;border-radius:8px;background:var(--line,#e2ded3);overflow:hidden}.gxb2 u{display:block;height:100%;background:linear-gradient(90deg,#f5c518,#ff9a2e)}
.grk{display:grid;grid-template-columns:28px minmax(0,1fr) auto;gap:6px;padding:4px 0;font-size:15px}.grk:nth-child(-n+3) b{color:#b8860b}
.gsw{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:14px;padding-top:10px;border-top:1px solid var(--line,#e2ded3)}
.gnm{display:flex;gap:8px;margin-top:8px}.gnm input{flex:1;min-width:0;font-size:16px;padding:8px 10px;border-radius:10px;border:1px solid var(--line,#e2ded3)}
.gtoast{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:10px;max-width:92vw;padding:10px 14px;border-radius:14px;background:#151513;color:#fff;box-shadow:0 8px 24px rgba(0,0,0,.3);font-size:15px;animation:gtIn .35s ease-out}
.gtoast.g{background:linear-gradient(135deg,#2a2208,#151513);border:1px solid #f5c518}.gtoast b{color:#f5c518}.gtoast.out{opacity:0;transition:opacity .4s}
@keyframes gtIn{from{transform:translate(-50%,30px);opacity:0}to{transform:translate(-50%,0);opacity:1}}`;
const stEl=document.createElement('style');stEl.textContent=css;document.head.appendChild(stEl);

let D=null,open=false,ok=false,busy=false;
const nm=id=>{const a=D&&D.al[id];return a?a.nombre:'Alguien'};
const short=n=>{const p=String(n).trim().split(/\s+/);return p[0]+(p[1]?' '+p[1][0]+'.':'')};

async function ensure(){if(B.id)return true;const n=(app().name||'').trim();if(!n)return false;return reg(n)}
async function reg(n){try{B.clave=B.clave||uuid();B.id=await rpc('registrar',{p_clave:B.clave,p_nombre:n.slice(0,30)});B.nombre=n;save();
  if(B.pend===today()){await rpc('vine',{p_clave:B.clave,p_texto:B.pendT||''});delete B.pend;delete B.pendT;save()}return true}catch(e){return false}}

async function load(){if(busy)return;busy=true;try{
  const t=today(),m0=t.slice(0,8)+'01',since=new Date(Date.now()-7*864e5).toISOString();
  const [al,ev,ch,as,aj]=await Promise.all([get('alumnos?select=id,nombre,visible'),
   get('eventos?select=id,alumno,texto,dia,creado&dia=gte.'+addD(t,-3)+'&order=creado.desc&limit=40'),get('choques?select=id,evento,de,para,oro&creado=gte.'+since),
   get('asistencias?select=alumno,dia&dia=gte.'+m0),get('ajustes?select=meta_box,premio_box')]);
  const A={};al.forEach(a=>A[a.id]=a);let md=[],mc=[];if(isProfe())try{md=await get('eventos?select=id,alumno,texto,dia&texto=like.'+encodeURIComponent('ganó la medalla*')+'&dia=gte.'+m0+'&order=id.desc&limit=200');if(md.length)mc=await get('choques?select=evento&oro=is.true&evento=in.('+md.map(x=>x.id).join(',')+')')}catch(e){}
  D={al:A,ev,ch,as,md,mc,aj:aj[0]||{meta_box:300,premio_box:''}};ok=true;
  notify();render()}catch(e){ok=false}finally{busy=false}}

function notify(){if(!B.id||!D)return;const mine=D.ch.filter(c=>c.para===B.id).sort((a,b)=>a.id-b.id);if(B.seen==null){B.seen=mine.length?mine[mine.length-1].id:0;save();return}
  const nw=mine.filter(c=>c.id>B.seen);if(!nw.length)return;B.seen=nw[nw.length-1].id;save();
  const g=nw.find(c=>c.oro),n=nw.filter(c=>!c.oro);
  if(g)toast(`<b>${esc(short(nm(g.de)))}</b> te chocó los cinco dorado. ¡Grande!`,1);
  if(n.length)setTimeout(()=>toast(`<b>${esc(short(nm(n[0].de)))}${n.length>1?` y ${n.length-1} más`:''}</b> te ${n.length>1?'chocaron':'chocó'} los cinco`),g?5200:0)}

function toast(h,g){const d=document.createElement('div');d.className='gtoast'+(g?' g':'');d.setAttribute('role','status');d.innerHTML=HAND+'<span>'+h+'</span>';document.body.appendChild(d);snd(g);
  if(g){const f=fx();if(f)try{f.conf();f.vib([60,40,60])}catch(e){}}setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),400)},4800)}

function render(){const e=$('gmBox');if(!e)return;
  if(!B.id){if(!ok){e.innerHTML='';return}
   e.innerHTML=`<div class="gbx"><b>Sumate al box</b><p>Para chocar los cinco con tus compañeros, poné tu nombre. Lo ven solo los del gimnasio.</p><div class="gnm"><input id="gbN" maxlength="30" placeholder="Tu nombre" value="${esc(app().name||'')}"><button class="pri" id="gbOk">Listo</button></div></div>`;
   $('gbOk').onclick=async()=>{const v=$('gbN').value.trim();if(!v)return;$('gbOk').disabled=true;if(await reg(v)){await load()}else{$('gbOk').disabled=false}};return}
  if(!ok||!D){e.innerHTML='';return}
  const t=today(),me=B.id,vis=!(D.al[me]&&D.al[me].visible===false),prof=isProfe();
  const mine=D.ch.filter(c=>c.para===me).sort((a,b)=>b.id-a.id);
  const cnt={},meC={},gold={};D.ch.forEach(c=>{cnt[c.evento]=(cnt[c.evento]||0)+(c.oro?0:1);if(c.oro)gold[c.evento]=1;if(c.de===me&&!c.oro)meC[c.evento]=1});
  const feed=D.ev.filter(v=>v.alumno!==me&&D.al[v.alumno]&&D.al[v.alumno].visible!==false).slice(0,prof?40:12);
  const tot=D.as.length,meta=D.aj.meta_box||300,mes=MES[+t.slice(5,7)-1];
  let h=`<div class="gbx"><button class="gbxT" style="margin-top:0" data-tg aria-expanded="${open}"><span>El box${mine.length?' · te chocaron los cinco':''}</span>${mine.length?`<i>${mine.length}</i>`:'<span>›</span>'}</button>`;
  if(open){
   if(mine.length)h+=`<h3>Te chocaron los cinco</h3>${mine.slice(0,6).map(c=>`<div class="ghf${c.oro?' g':''}">${HAND}<span><b>${esc(short(nm(c.de)))}</b>${c.oro?' te chocó los cinco dorado':''}</span></div>`).join('')}`;
   h+=`<h3>Meta del box: ${meta} clases en ${mes}</h3><p>Entre todos van ${tot}.${D.aj.premio_box?' Si llegamos: '+esc(D.aj.premio_box)+'.':''}</p><div class="gxb2"><u style="width:${Math.min(100,tot/meta*100)}%"></u></div>`;
   h+=`<h3>Lo nuevo en el box</h3>${feed.length?feed.map(v=>`<div class="gfd"><span>${esc(short(nm(v.alumno)))} ${esc(v.texto)}<small>${cnt[v.id]||0} chocaron los cinco${gold[v.id]?' · <span class="gd">choque dorado del profe</span>':''}</small></span>${prof?`<button class="gold" data-gd="${v.id}" aria-pressed="${!!gold[v.id]}">${gold[v.id]?'Dorado ✓':'Choque dorado'}</button>`:`<button data-ch="${v.id}" aria-pressed="${!!meC[v.id]}">${meC[v.id]?'¡Chocaste!':'Chocar 5'}</button>`}</div>`).join(''):'<p>Cuando tus compañeros terminen la clase, aparecen acá.</p>'}`;
   if(prof){const vis1={},g1={};(D.mc||[]).forEach(c=>g1[c.evento]=1);(D.md||[]).forEach(v=>{if(!vis1[v.alumno])vis1[v.alumno]=v});const L=Object.values(vis1).sort((a,b)=>nm(a.alumno).localeCompare(nm(b.alumno),'es'));
    h+=`<h3>Para reconocer este mes</h3><p>Los que ganaron medalla de constancia, por orden alfabético. Lo ve solo el modo profe.</p>${L.length?L.map(v=>`<div class="gfd"><span>${esc(nm(v.alumno))}<small>${esc(v.texto)}</small></span><button class="gold" data-gd="${v.id}" aria-pressed="${!!g1[v.id]}">${g1[v.id]?'Felicitado ✓':'Felicitar'}</button></div>`).join(''):'<p>Cuando alguien gane una medalla, aparece acá.</p>'}`}
   if(prof){const n={};D.as.forEach(a=>n[a.alumno]=(n[a.alumno]||0)+1);const rk=Object.entries(n).sort((a,b)=>b[1]-a[1]);
    h+=`<h3>Para el profe: ranking de ${mes}</h3><p>Clases de cada alumno este mes. Lo ve solo el modo profe.</p>${rk.length?rk.map(([id,k],i)=>`<div class="grk"><b>${i+1}</b><span>${esc(nm(id))}</span><b>${k}</b></div>`).join(''):'<p>Todavía no hay clases este mes.</p>'}`}
   h+=`<div class="gsw"><span>Aparecer en El box<small style="display:block;color:var(--mut,#77736a);font-size:13px">Solo se chocan los cinco, sin comentarios. Tus marcas y pesos nunca se muestran.</small></span><button data-vis aria-pressed="${vis}">${vis?'Sí':'No'}</button></div>`}
  e.innerHTML=h+'</div>'}

document.addEventListener('click',async ev=>{const b=ev.target.closest('#gmBox button');if(!b||!B.id)return;const f=fx();
  if(b.hasAttribute('data-tg')){open=!open;render();if(open)load();return}
  b.disabled=true;try{
   if(b.dataset.ch){if(b.getAttribute('aria-pressed')!=='true'){await rpc('chocar',{p_clave:B.clave,p_evento:+b.dataset.ch,p_oro:false});snd(0)}}
   else if(b.dataset.gd){if(b.getAttribute('aria-pressed')!=='true'){await rpc('chocar',{p_clave:B.clave,p_evento:+b.dataset.gd,p_oro:true});snd(1);if(f)f.conf()}}
   else if(b.hasAttribute('data-vis')){await rpc('ver_en_box',{p_clave:B.clave,p_visible:b.getAttribute('aria-pressed')!=='true'})}
  }catch(e){}await load();b.disabled=false});

async function vine(txt,alt){if(!(await ensure())){B.pend=today();B.pendT=txt;save();return}try{await rpc('vine',{p_clave:B.clave,p_texto:txt||''})}catch(e){
  try{if(!alt||alt===txt||!/^\d+$/.test(e.message))throw e;await rpc('vine',{p_clave:B.clave,p_texto:alt})}catch(e2){B.pend=today();B.pendT=alt||txt;save()}}load()}

async function start(){if(!$('gmBox'))return;await ensure();if(B.pend===today()&&B.id){try{await rpc('vine',{p_clave:B.clave,p_texto:B.pendT||''});delete B.pend;delete B.pendT;save()}catch(e){}}await load()}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')load()});
setInterval(()=>{if(document.visibilityState==='visible')load()},60000);
start();
return{vine,load,render};
})();
