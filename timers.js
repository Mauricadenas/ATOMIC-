/* Hasta 4 timers a la vez para el modo profe. Se siguen viendo abajo mientras se edita la clase o las cuotas. */
window.TIM4=(()=>{
const $=i=>document.getElementById(i),A=()=>window.ATM,esc=s=>A().esc(s),pad=n=>String(n).padStart(2,'0'),mm=s=>{s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+pad(s%60)};
const css=`#t4{position:fixed;inset:0;z-index:12;background:#0d0d0c;color:#f3f1ea;overflow-y:auto;padding:14px 12px 28px}#t4[hidden],#t4dk[hidden],#t4 [hidden]{display:none!important}
#t4 .in{max-width:900px;margin:0 auto}#t4 .hd{display:flex;align-items:center;gap:8px;margin-bottom:10px}#t4 .hd h2{flex:1;font-size:28px;color:var(--gold)}
#t4 button{background:#1a1a18;color:#f3f1ea;border:1px solid #3a3934;font-family:Oswald,sans-serif}#t4 button.y,#t4 button[aria-pressed=true]{background:var(--gold);color:#111;border:0;font-weight:700}
#t4 .ac{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:10px}
#t4g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}#t4g.one{grid-template-columns:1fr}
.t4c{container-type:inline-size;border-radius:14px;background:#1a1a18;padding:8px;text-align:center;border:1px solid #3a3934;transition:background .2s}
.t4c .h{display:flex;text-align:left}.t4c .h b{flex:1;font:700 17px/1.15 Oswald,sans-serif;overflow-wrap:anywhere}.t4c .h small{display:block;font:400 13px Barlow,sans-serif;opacity:.8}
#t4 .t4c .h button{flex:none;width:40px;padding:0;border:0;background:transparent;color:inherit}
.t4c .p{font:700 16px Oswald,sans-serif;min-height:24px}.t4c .n{font:700 34cqw/1.05 Oswald,sans-serif;font-variant-numeric:tabular-nums}.t4c .s{font-size:14px;min-height:21px}
.t4c .f{display:grid;grid-template-columns:repeat(auto-fit,minmax(74px,1fr));gap:6px}#t4 .t4c .f button{padding:0 4px;background:#0d0d0c;color:#f3f1ea;border:0}
.t4c.work,#t4dk .work{background:#f5c518;color:#111}.t4c.rest,#t4dk .rest{background:#2a5a3b;color:#fff}.t4c.pre,#t4dk .pre{background:#55534b;color:#fff}.t4c.done,#t4dk .done{background:#1f8f4e;color:#fff}
#t4f{display:grid;gap:12px;margin-top:12px;padding:14px;border-radius:14px;border:2px solid var(--gold)}#t4f label{display:grid;gap:4px;font-size:15px}#t4f input{min-height:46px;border-radius:10px;border:1px solid #3a3934;background:#1a1a18;color:#f3f1ea;padding:0 10px;width:100%}
#t4f .r{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}#t4f .c{display:flex;flex-wrap:wrap;gap:6px}
#t4dk{position:fixed;left:0;right:0;bottom:0;z-index:14;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:6px;padding:8px;background:#0d0d0c;border-top:3px solid var(--gold)}
#t4dk button{padding:4px;background:#1a1a18;color:#f3f1ea;border:0;line-height:1.1}#t4dk small{display:block;font-size:13px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#t4dk b{font:700 25px Oswald,sans-serif;font-variant-numeric:tabular-nums}
body.t4on{padding-bottom:84px}body.t4on .toast{bottom:92px}body.t4on .panel{padding-bottom:100px}`;
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:css}));
document.body.insertAdjacentHTML('beforeend',`<div id="t4" role="dialog" aria-modal="true" aria-labelledby="t4h" hidden><div class="in"><div class="hd"><h2 id="t4h">Timers</h2><button id="t4x">Cerrar</button></div>
<div class="ac"><button class="y" id="t4all">Arrancar todos</button><button id="t4stop">Pausar todos</button></div><div id="t4g"></div><button id="t4add" style="width:100%;margin-top:10px"></button><form id="t4f" hidden></form></div></div><div id="t4dk" aria-label="Timers abiertos" hidden></div>`);
const SND=['clasico','campana','bocina','xilofon'];let uid=0,T=[],F=null,edit=null,wl=null;
function phases(c){const P=[{k:'pre',l:'Preparate',d:10}];if(c.m==='ft')P.push({k:'work',l:'For Time',d:c.cap?c.cap*60:359999,up:1});else if(c.m==='amrap')P.push({k:'work',l:'AMRAP',d:c.min*60+(c.sec||0)});
 else for(let i=1;i<=c.rounds;i++)if(c.m==='emom')P.push({k:'work',l:'EMOM',r:i,n:c.rounds,d:c.every});else{P.push({k:'work',l:'Trabajo',r:i,n:c.rounds,d:c.work});if(c.rest)P.push({k:'rest',l:'Descanso',r:i,n:c.rounds,d:c.rest})}return P}
function look(t){const P=phases(t.c);let a=0,i=0;while(i<P.length&&t.el>=a+P[i].d)a+=P[i++].d;if(i>=P.length)return{done:1,cls:'done',p:'¡Tiempo!',n:mm(a-10),s:''};
 const p=P[i],into=t.el-a,left=Math.ceil(p.d-into-.001);return{i,ph:p,into,sl:left,cls:t.run||t.el?p.k:'',p:t.run||t.el?p.l:'Listo',n:!t.run&&!t.el?mm(P[1].up?0:P[1].d):p.up?mm(into):mm(left),s:p.r?`Ronda ${p.r} de ${p.n}`:p.up&&t.c.cap?`Cap ${t.c.cap} min`:''}}
function step(t){t.el=(performance.now()-t.t0)/1000;const v=look(t);if(v.done){t.run=false;A().sfx(t.snd,'end');return}const key=v.i+'|'+v.sl;if(key===t.last)return;const newP=t.last.split('|')[0]!==String(v.i);t.last=key;
 if(v.ph.k==='pre'&&v.sl===10)A().sfx(t.snd,'diez');else if(v.sl<=3&&v.sl>=1)A().sfx(t.snd,'tick');if(v.i>0&&newP&&v.into<1)A().sfx(t.snd,'go')}
const lbl=c=>c.m==='amrap'?`AMRAP ${c.min}'`:c.m==='emom'?`EMOM ${c.rounds} x ${mm(c.every)}`:c.m==='ft'?`For Time${c.cap?` cap ${c.cap}'`:''}`:`Tabata ${c.rounds} x ${c.work}/${c.rest}`;
const start=async t=>{await A().audio();if(look(t).done){t.el=0;t.last=''}t.run=true;t.t0=performance.now()-t.el*1000;paint();try{if(navigator.wakeLock&&!wl){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>wl=null)}}catch(e){}};
const stop=t=>{t.run=false;paint()},reset=t=>{t.run=false;t.el=0;t.last='';paint()};
function paint(){T.forEach(t=>{const v=look(t);document.querySelectorAll(`[data-t4="${t.id}"]`).forEach(e=>{e.classList.remove('work','rest','pre','done');if(v.cls)e.classList.add(v.cls);['p','n','s'].forEach(k=>{const q=e.querySelector('.'+k);if(q)q.textContent=v[k]});const g=e.querySelector('[data-go]');if(g)g.textContent=t.run?'Pausa':v.done?'De nuevo':t.el?'Seguir':'Empezar'})})}
function draw(){$('t4g').className=T.length===1?'one':'';$('t4g').innerHTML=T.map(t=>`<div class="t4c" data-t4="${t.id}"><div class="h"><b>${esc(t.name)}<small>${lbl(t.c)}</small></b><button data-ed="${t.id}" aria-label="Cambiar ${esc(t.name)}">✎</button><button data-rm="${t.id}" aria-label="Quitar ${esc(t.name)}">✕</button></div><div class="p"></div><div class="n"></div><div class="s"></div><div class="f"><button data-rs="${t.id}">Reiniciar</button><button data-go="${t.id}"></button></div></div>`).join('')||'<p style="grid-column:1/-1">Agregá el primer timer acá abajo.</p>';
 $('t4dk').innerHTML=T.map(t=>`<button data-t4="${t.id}" aria-label="Abrir timers, ${esc(t.name)}"><small>${esc(t.name)}</small><b class="n"></b></button>`).join('');
 $('t4add').textContent=T.length<4?`+ Agregar timer (${T.length} de 4)`:'Ya tenés 4 timers';$('t4add').disabled=T.length>3;dock();paint()}
function dock(){const v=$('t4').hidden&&T.some(t=>t.run||t.el);$('t4dk').hidden=!v;document.body.classList.toggle('t4on',v)}
$('t4g').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,t=T.find(x=>x.id==(d.ed||d.rm||d.rs||d.go));if(!t)return;if(d.go)t.run?stop(t):start(t);if(d.rs)reset(t);if(d.rm){T=T.filter(x=>x!==t);draw()}if(d.ed){edit=t;F={...base,...t.c,name:t.name};form()}};
$('t4all').onclick=()=>T.forEach(t=>{if(!t.run)start(t)});$('t4stop').onclick=()=>T.forEach(stop);$('t4x').onclick=()=>{$('t4').hidden=true;dock()};$('t4dk').onclick=()=>open();
const base={m:'amrap',min:10,cap:15,rounds:8,every:60,work:20,rest:10};
$('t4add').onclick=()=>{edit=null;F={...base,name:''};form()};
function form(){const f=$('t4f'),n=(k,l)=>`<label>${l}<input type="number" inputmode="numeric" min="${k==='cap'||k==='rest'?0:1}" data-k="${k}" value="${F[k]}"></label>`,pre=edit?[]:A().classTimers();f.hidden=false;
 f.innerHTML=`${pre.length?`<div>De las clases de este día<div class="c" style="margin-top:6px">${pre.map((p,i)=>`<button type="button" data-p="${i}">${esc(p[0])} · ${esc(p[1])}</button>`).join('')}</div></div>`:''}<label>Nombre<input id="t4n" maxlength="16" placeholder="Ej: Grupo de Lucas" value="${esc(F.name)}"></label>
 <div class="c">${[['amrap','AMRAP'],['ft','For Time'],['emom','EMOM'],['tabata','Tabata']].map(m=>`<button type="button" data-m="${m[0]}" aria-pressed="${F.m===m[0]}">${m[1]}</button>`).join('')}</div>
 <div class="r">${F.m==='amrap'?n('min','Minutos'):F.m==='ft'?n('cap','Cap (min)'):F.m==='emom'?n('rounds','Rondas')+n('every','Cada (seg)'):n('rounds','Rondas')+n('work','Trabajo')+n('rest','Descanso')}</div><div class="r" style="grid-template-columns:1fr 1fr"><button type="button" data-c>Cancelar</button><button class="y">${edit?'Guardar':'Agregar'}</button></div>`;
 const put=(c,name)=>{if(edit){edit.c=c;edit.name=name||edit.name;reset(edit)}else T.push({id:++uid,c,name:name||'Timer '+(T.length+1),snd:SND.find(s=>!T.some(t=>t.snd===s))||SND[0],run:false,el:0,t0:0,last:''});edit=null;f.hidden=true;draw()};
 $('t4n').oninput=e=>F.name=e.target.value;f.querySelectorAll('[data-k]').forEach(i=>i.oninput=()=>F[i.dataset.k]=Math.max(+i.min,Math.min(3600,parseInt(i.value)||0)));
 f.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.m){F.m=d.m;form()}else if(d.p){const p=pre[+d.p];put({...base,...p[2]},p[0])}else if('c' in d){edit=null;f.hidden=true}};
 f.onsubmit=e=>{e.preventDefault();const{name,...c}=F;put(c,name.trim())};f.scrollIntoView({block:'nearest'})}
setInterval(()=>{const r=T.filter(t=>t.run);if(r.length){r.forEach(step);paint()}},100);
function open(){$('t4').hidden=false;draw();if(!T.length)$('t4add').onclick()}
return{open}})();
