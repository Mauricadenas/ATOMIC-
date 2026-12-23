/* ATOMIC GAMI: clase parte por parte, marcas por bloque, racha semanal, tu semana, raspadita y sonidos.
   Todo se guarda en el celular de cada alumno (localStorage 'atomic-gami-v1'). */
window.GAMI=(()=>{
const K='atomic-gami-v1';
let G={att:{},prog:{},res:{},lift:{},prs:[],scr:{},meta:3,snd:8,ts:'b'};
try{const r=localStorage.getItem(K);if(r)G=Object.assign(G,JSON.parse(r))}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(G))}catch(e){}};
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),today=()=>iso(new Date());
const pd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const mm=x=>{x=Math.max(0,Math.round(x));return Math.floor(x/60)+':'+pad(x%60)};
const nf=x=>String(x).replace('.',',');
const hash=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return 'h'+(h>>>0).toString(36)};
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];

/* ---------- estilos ---------- */
const css=`
#gmTop{display:flex;align-items:center;gap:8px;margin:0 0 12px;font-size:15px;color:var(--mut)}.gsl1{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink);font-weight:600}#gmTop b{color:var(--ink);font:700 16px Oswald,Impact,sans-serif}
.gfl{position:relative;flex:none;width:22px;height:26px}.gfl svg{width:100%;height:100%}.gfl b{position:absolute;left:0;right:0;bottom:0;text-align:center;font:700 10px Oswald,sans-serif!important;color:#111!important}
#gmCls .gpb{display:flex;gap:5px;margin:4px 0 12px}#gmCls .gpb i{flex:1;height:8px;border-radius:4px;background:var(--line)}#gmCls .gpb .ok{background:var(--gold)}
#gmCls details{margin-bottom:8px;border-radius:12px;background:var(--bg);border:1px solid var(--line)}
#gmCls summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;padding:10px 14px;min-height:48px;font:700 18px/1.2 Oswald,sans-serif}#gmCls summary::-webkit-details-marker{display:none}
#gmCls summary::before{content:"✓";flex:none;width:26px;height:26px;border-radius:50%;background:var(--gold);color:#111;display:grid;place-items:center;font-size:15px}
#gmCls summary span{margin-left:auto;font-size:15px;color:var(--mut);text-align:right}#gmCls details>div{padding:0 14px 12px;white-space:pre-wrap}
#gmCls .gb{background:#0d0d0c;color:#f3f1ea;border-radius:18px;padding:18px 16px 16px;border:3px solid var(--gold)}
#gmCls .gb.new{animation:gap .55s cubic-bezier(.2,1.2,.4,1) both}@keyframes gap{from{transform:translateY(70px) scale(.94);opacity:0}}
#gmCls .gkk{font:600 15px Barlow,sans-serif;color:#ffb35c;margin-bottom:2px}#gmCls .gbk{display:block;min-height:34px;padding:4px 12px;margin:0 0 8px;font:600 14px Barlow,sans-serif;background:transparent;color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:10px}#gmCls .gfix{display:block;margin-top:8px;min-height:36px;font:600 14px Barlow,sans-serif}
#gmCls .gb h2{font-size:clamp(40px,13vw,62px);line-height:1;margin:0 0 10px;overflow-wrap:anywhere;padding-right:4px;background:linear-gradient(180deg,#ffe58a 0%,#f5c518 45%,#ff8a1f 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 14px rgba(255,140,30,.35))}
#gmCls .gb h2::after{content:"";display:block;height:6px;width:72px;margin-top:10px;border-radius:3px;background:linear-gradient(90deg,#f5c518,#ff6a1f)}
#gmCls[data-ts=a] .gb h2{font-family:Anton,Oswald,sans-serif;font-weight:400}
#gmCls[data-ts=b] .gb h2{font-family:'Alfa Slab One',Georgia,serif;font-weight:400;font-size:clamp(34px,11vw,56px);line-height:1.05}
#gmCls[data-ts=c] .gb h2{font-family:'Archivo Black',Oswald,sans-serif;font-weight:400;font-size:clamp(32px,10.5vw,54px);transform:skewX(-7deg);transform-origin:left}
#gmCls .ghint{margin:-4px 0 8px;padding:6px 10px;border-radius:8px;background:#2a250c;color:#f5c518;font:600 16px Barlow,sans-serif}
#gmCls .gln{font-size:clamp(23px,6.8vw,30px);line-height:1.2;font-weight:600;padding:8px 0;border-bottom:1px solid #2c2b27}
#gmCls .gb.new .gln{animation:gin .4s ease-out both}@keyframes gin{from{transform:translateY(18px);opacity:0}}
#gmCls .gln.k{font-family:Oswald,sans-serif;font-weight:700;border:0;padding-bottom:2px}#gmCls .gln small{font-size:14px;color:#a9a598;font-weight:400}
#gmCls .gb button{background:#1a1a18;color:#f3f1ea;border:1px solid #3a3934}
#gmCls .grd{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:14px}#gmCls .grd:empty{display:none}#gmCls .grd>span{font:700 18px Oswald,sans-serif;margin-right:4px}
#gmCls .grd>button{width:48px;height:48px;border-radius:50%;padding:0;font:700 19px Oswald,sans-serif;border-width:3px}#gmCls .grd>button[aria-pressed=true]{background:var(--gold);color:#111;border-color:var(--gold)}
#gmCls .grd>.gpl{width:auto;border-radius:10px;padding:0 16px}
#gmCls .gwq{width:100%;padding:12px;border-radius:12px;background:#1a1a18;border:1px solid #3a3934}#gmCls .gwq>span{display:block;font:700 18px Oswald,sans-serif;margin-bottom:8px}
#gmCls .gex,#gmCls .gps{display:flex;flex-wrap:wrap;gap:6px}#gmCls .gex button{border-radius:10px;padding:0 12px;font:600 16px Barlow,sans-serif;min-height:44px}
#gmCls .gps{margin-top:10px}#gmCls .gps button{width:48px;padding:0;font:700 18px Oswald,sans-serif;border-radius:10px}#gmCls .gps.m button{width:auto;padding:0 12px}
#gmCls .gex button[aria-pressed=true],#gmCls .gps button[aria-pressed=true]{background:var(--gold);color:#111;border-color:var(--gold)}
#gmCls .gtot{margin-top:10px;font:700 20px/1.2 Oswald,sans-serif;color:var(--gold)}#gmCls .gtot small{display:block;font:400 14px Barlow,sans-serif;color:#a9a598}
#gmCls .gxr{display:flex;align-items:center;gap:8px;margin-top:10px;font:700 17px Oswald,sans-serif}#gmCls .gxr input{width:96px;min-height:44px;border-radius:10px;border:2px solid #3a3934;background:#1a1a18;color:#f3f1ea;padding:0 10px;font-size:18px}
#gmCls .gtm{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}#gmCls .gtm button{flex:1 1 140px;font:700 20px Oswald,sans-serif;min-height:58px;border-radius:12px;padding:0 12px;background:#ff7a1f;color:#111;border:0}
#clsBox .acts [data-tm]{background:#ff7a1f;color:#111;border:0;font-weight:700}
#gmCls .ggo{width:100%;min-height:72px;margin-top:16px;font:700 30px Oswald,sans-serif;position:relative;background:var(--gold)!important;color:#111!important;border:0!important;border-radius:12px}
#gmCls .ggo u{position:absolute;left:50%;top:50%;width:12px;height:12px;border-radius:50%;background:var(--gold);pointer-events:none;animation:gfl .6s ease-out both}@keyframes gfl{to{transform:translate(var(--x),var(--y));opacity:0}}
#gmCls .gfin{text-align:center;position:relative}#gmCls .gdg{width:300px;max-width:100%;height:290px;margin:0 auto 6px}#gmCls .gdg>div{position:relative;width:190px;height:190px;margin:0 auto;top:46px;transform:scale(1.5)}
#gmCls .gdg .gat{position:absolute;inset:0}#gmCls .gdg.an .gat{animation:atIn .3s ease-out both,atHit .45s ease-out 1.42s}#gmCls .gdg .gat img{width:190px;height:190px;display:block}
#gmCls .gdg .gwd{position:absolute;left:-19px;width:228px;max-width:none;top:4px}#gmCls .gdg.an .gwd{animation:pDrop .5s cubic-bezier(.55,0,1,.45) .95s both,pSquash .5s ease-out 1.45s}
#gmCls .gdg:not(.an) .bol{animation:none;opacity:0}
#gmCls .gtt{font:700 64px/1 Oswald,sans-serif}
#gmCls .grw{display:grid;gap:8px;margin:14px 0 4px;text-align:left}
#gmCls .grl{padding:12px;border-radius:12px;background:#1a1a18;border:1px solid #3a3934;transition:opacity .35s,transform .45s cubic-bezier(.2,1.4,.4,1)}
#gmCls .an2 .grl{opacity:0;transform:translateY(16px)}#gmCls .an2 .grl.on{opacity:1;transform:none}
#gmCls .grl>b{display:block;font:700 20px/1.15 Oswald,sans-serif}#gmCls .grl small{color:#a9a598;font-size:14px}
#gmCls .gxb{height:10px;border-radius:5px;background:#3a3934;overflow:hidden;margin-top:6px}#gmCls .gxb u{display:block;height:100%;background:var(--gold);transition:width 1s cubic-bezier(.3,1.4,.5,1)}
#gmCls .gdr{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:10px;padding:8px 0;border-bottom:1px solid #3a3934;align-items:center}
#gmCls .gdr small{display:block;font-size:13px}#gmCls .gdr b{display:block;font:700 16px/1.15 Oswald,sans-serif}#gmCls .gdr.mn b{font-size:19px}#gmCls .gdr.mn .gdv b{color:#f5c518}
#gmCls .gdv{text-align:right}#gmCls .gdv small.pr{color:#f5c518;font-weight:600}#gmCls .gdr:not(.mn){opacity:.75}
#gmCls .gdv button{margin-top:6px;min-height:36px;font-size:14px;border-radius:8px;padding:0 10px}
#gmCls .grl.gprx{background:var(--gold);color:#111;border:0}#gmCls .grl.gprx small{color:#3a3000}
#gmCls .gscr{position:relative;height:96px;border-radius:10px;overflow:hidden;margin-top:8px;background:#f3f1ea;color:#111;display:grid;place-items:center;text-align:center;font:700 21px/1.15 Oswald,sans-serif;padding:0 10px}
#gmCls .gscr canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
#gmCls .gall{width:100%;margin-top:12px}#gmCls pre.gcl{white-space:pre-wrap;font:16px/1.45 Barlow,sans-serif;background:var(--bg);border-radius:12px;padding:14px;margin:8px 0 0}
.gcf{position:fixed;top:-12px;width:9px;height:14px;z-index:30;pointer-events:none;animation:gcfall 2.2s ease-in forwards}@keyframes gcfall{to{transform:translateY(105vh) rotate(720deg)}}
#gmWeek{margin-top:20px;padding:12px;border-radius:14px;border:1px dashed var(--line)}
#gmWeek h3{font-size:18px;margin:0 0 4px}#gmWeek .gw1{margin:0 0 6px;font-size:14px;color:var(--mut)}
#gmWeek .gwl div{display:flex;gap:6px;font-size:14px;padding:3px 0}#gmWeek .gwl i{font-style:normal;color:var(--gold-ink);font-weight:700}
#gmWeek .gst{display:flex;flex-wrap:wrap;gap:2px 14px;margin-top:8px;padding-top:8px;border-top:1px solid var(--line)}#gmWeek .gst div{display:flex;align-items:baseline;gap:4px}#gmWeek .gst b{font:700 15px Oswald,sans-serif}#gmWeek .gst small{font-size:13px;color:var(--mut)}
#gmWeek .gmt{display:flex;gap:4px;margin-top:10px}#gmWeek .gmt button{flex:1 1 0;min-height:36px;font:600 14px Oswald,sans-serif;padding:0 4px}
#gmWeek button[aria-pressed=true]{background:var(--gold);color:#111;border-color:var(--gold)}
#gmWeek .gpn{margin-top:10px}#gmWeek .gpn p{margin:0 0 6px;font-size:14px;color:var(--mut)}#gmWeek .gsl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}#gmWeek .gsl button{text-align:left;font:600 15px Oswald,sans-serif;padding:0 10px}
#gmWeek .grow{display:flex;gap:6px}#gmWeek .grow button{flex:1}
#gmMap .gmap{margin-top:16px;padding:14px;border-radius:16px;background:#0d0d0c;color:#f3f1ea;border:2px solid var(--gold)}.gmh{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}.gmh b{font:700 26px Oswald,sans-serif;color:var(--gold)}.gmh span{font-size:17px}.gmap p{margin:8px 0 0;font-size:15px}.gmap .gin{color:#c9c5b8;font-size:14px}
.gwk{position:relative;display:flex;justify-content:space-between;margin:12px 0 14px}.gwk::before{content:"";position:absolute;left:18px;right:18px;top:50%;height:4px;margin-top:-2px;background:#3a3934}.gwk i{position:relative;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font:700 17px Oswald,sans-serif;background:#1a1a18;border:3px solid #55534b;color:#c9c5b8}.gwk .ok{background:var(--gold);border-color:var(--gold);color:#111}.gwk .now{border-color:var(--gold);color:var(--gold);box-shadow:0 0 0 4px rgba(245,197,24,.25);animation:gpu 1.6s ease-in-out infinite}.gwk .now.ok{color:#111}.gwk .boss{border-radius:10px}.gwk svg{width:22px;height:22px}@keyframes gpu{50%{box-shadow:0 0 0 9px rgba(245,197,24,.08)}}
.gdy{display:flex;gap:6px}#gmMap .gdy button{flex:1;padding:4px 0;min-height:54px;background:#1a1a18;color:#f3f1ea;border:2px solid #3a3934;line-height:1.15}.gdy b{display:block;font:700 18px Oswald,sans-serif}.gdy small{font-size:14px}#gmMap .gdy .sel{border-color:var(--gold)}#gmMap .gdy .ok{background:var(--gold);color:#111}#gmMap .gdy .ok.sel{border-color:#fff}.gdy button:disabled{opacity:.45}
#gmCls .gln.sca{font-size:18px;font-weight:400;color:#c9c5b8}.gap{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.gap span{background:var(--gold);color:#111;border-radius:6px;padding:1px 8px;font:700 18px Oswald,sans-serif}
.gse{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:8px;margin-top:10px}#gmCls .gse button{padding:6px 2px;min-height:62px;border:3px solid #55534b;line-height:1.15}.gse b{display:block;font:700 21px Oswald,sans-serif;white-space:nowrap}#gmCls .gse small{font-size:14px;color:inherit}#gmCls .gse button[aria-pressed=true]{background:var(--gold);color:#111;border-color:var(--gold)}#gmCls .grf{display:block;margin-top:6px}
.grm{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;margin-top:10px;padding:12px;border-radius:12px;border:2px dashed var(--gold);font-size:17px}.grm span{grid-column:1/-1}.grm input{min-height:48px;border-radius:10px;border:2px solid #55534b;background:#1a1a18;color:#fff;padding:0 12px;font-size:20px}#gmCls .grm button{background:var(--gold);color:#111;border:0;font-weight:700}#gmCls .glv b{font-size:28px}
#gmMed{margin-top:14px;padding:14px;border-radius:14px;background:#0d0d0c;color:#f3f1ea;border:2px solid var(--gold)}#gmMed h3{font-size:23px;color:var(--gold)}#gmMed p{margin:6px 0;font-size:15px;color:#c9c5b8}
.gsp{display:grid;grid-template-columns:repeat(auto-fill,minmax(38px,1fr));gap:6px;margin:12px 0}.gsp i{aspect-ratio:1;max-width:48px;border-radius:50%;border:2px dashed #55534b}.gsp .on{border:0;background:var(--gold) url(logo-atomo.png) center/82% no-repeat}
.gmd{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));text-align:center}.gmd div{opacity:.75}.gmd .on{opacity:1}.gmd svg{width:52px;height:62px;display:block;margin:0 auto}.gmd b{display:block;font:700 18px Oswald,sans-serif}.gmd small{font-size:14px;color:#c9c5b8}
.gdb{width:100%;background:var(--gold);color:#111;border:0;font:700 19px Oswald,sans-serif;min-height:52px}.ghs{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;margin-top:12px;font-size:15px}.ghs b{width:100%}.ghs span{display:flex;align-items:center;gap:6px}.ghs svg{width:22px;height:27px}
.gdip{position:fixed;inset:0;z-index:25;overflow-y:auto;background:#0d0d0c;color:#f3f1ea;padding:18px;display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:12px}.gdc{width:100%;max-width:400px;padding:14px 18px 26px;text-align:center;border:5px solid var(--gold);border-radius:20px;background:radial-gradient(circle at 50% 38%,#3b3108,#0d0d0c 62%)}
.gdl{position:relative;width:150px;height:150px;margin:0 auto}.gdl img{position:absolute;inset:0;width:100%;height:100%}.gdc>svg{width:96px;height:115px}.gdc h2{font:400 34px/1.1 'Alfa Slab One',Georgia,serif;margin:6px 0;overflow-wrap:anywhere}.gdc p{margin:2px 0;font-size:19px}.gdn{font:700 54px/1.15 Oswald,sans-serif;color:var(--gold)}.gdc strong{display:block;margin-top:12px;font-size:18px}.gdt{margin:0;font-size:15px;color:#c9c5b8}.gdip button{min-width:160px;background:#1a1a18;color:#fff;border-color:#55534b}
#gmCls .gmw{display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,#3b3108,#1a1a18);border:2px solid var(--gold)}#gmCls .gmw svg{width:52px;height:62px;flex:none}
@media (prefers-reduced-motion:reduce){#gmCls *,#gmCls *::before,#gmCls *::after,.gcf{animation:none!important;transition:none!important}}`;
const stEl=document.createElement('style');stEl.textContent=css;document.head.appendChild(stEl);
const fl=document.createElement('link');fl.rel='stylesheet';fl.href='https://fonts.googleapis.com/css2?family=Anton&family=Alfa+Slab+One&family=Archivo+Black&display=swap';document.head.appendChild(fl);

/* ---------- sonidos ---------- */
let ac=null,out=null,fx=null,NB=null;
function A(){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();const c=ac.createDynamicsCompressor();out=ac.createGain();out.gain.value=.9;out.connect(c);c.connect(ac.destination);
 fx=ac.createDelay();fx.delayTime.value=.14;const fb=ac.createGain();fb.gain.value=.3;const wet=ac.createGain();wet.gain.value=.3;fx.connect(fb);fb.connect(fx);fx.connect(wet);wet.connect(c)}ac.resume();return ac.currentTime+.04}catch(e){return null}}
const M=m=>440*2**((m-69)/12);
function n(f,t,d,o={}){const{type='square',v=.12,a=.004,to=0,e=0}=o;const s=ac.createOscillator(),g=ac.createGain();s.type=type;s.frequency.setValueAtTime(f,t);if(to)s.frequency.exponentialRampToValueAtTime(to,t+d*.8);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0006,t+d);s.connect(g);g.connect(out);if(e)g.connect(fx);s.start(t);s.stop(t+d+.05)}
const bell=(f,t,d,v=.14)=>{n(f,t,d,{type:'sine',v,e:1});n(f*2.01,t,d*.6,{type:'sine',v:v*.35,e:1})};
const noise=()=>{if(!NB){NB=ac.createBuffer(1,ac.sampleRate*.2,ac.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return NB};
const clap=(t,v)=>{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise();f.type='bandpass';f.frequency.value=900+Math.random()*900;f.Q.value=1.2;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.003);g.gain.exponentialRampToValueAtTime(.001,t+.09+Math.random()*.05);s.connect(f);f.connect(g);g.connect(out);s.start(t);s.stop(t+.2)};
const S=[
 ['Moneda',t=>{n(M(83),t,.09);n(M(88),t+.09,.6,{e:1})}],
 ['Subiste de nivel',t=>{[72,76,79,84,88,91].forEach((m,i)=>n(M(m),t+i*.06,.14,{v:.1}));[84,88,91,96].forEach(m=>n(M(m),t+.38,.8,{type:'triangle',v:.1,e:1}))}],
 ['Jackpot',t=>{const c=[88,91,93,96,98];for(let i=0;i<16;i++)n(M(c[(i*3)%5]),t+i*.055,.08,{v:.07});[72,76,79,84].forEach(m=>bell(M(m),t+.92,1.6,.12));n(M(96),t+.92,1.2,{type:'triangle',v:.08,e:1})}],
 ['Power-up',t=>{for(let i=0;i<10;i++)n(M(60+i*3),t+i*.035,.06,{v:.08});n(500,t+.35,.45,{type:'triangle',v:.13,to:1900,e:1})}],
 ['Destellos',t=>{[100,96,98,93,95,91,88,91].forEach((m,i)=>bell(M(m),t+i*.07,.7,.08))}],
 ['Fanfarria',t=>{[[67,.12],[72,.12],[76,.12],[79,.28],[76,.12],[79,.8]].reduce((x,[m,d])=>{n(M(m),t+x,d+.05,{v:.07});n(M(m),t+x,d+.05,{type:'triangle',v:.12,e:1});return x+d},0)}],
 ['Cofre abierto',t=>{[67,68,69,70,71].forEach((m,i)=>n(M(m),t+i*.07,.1,{type:'triangle',v:.12}));[72,76,79].forEach(m=>bell(M(m),t+.4,1.4,.12));[96,100,103].forEach((m,i)=>n(M(m),t+.45+i*.06,.9,{type:'sine',v:.05,e:1}))}],
 ['Ruleta',t=>{let x=0,g=.04;for(let i=0;i<16;i++){n(2200,t+x,.025,{v:.06});x+=g;g*=1.13}n(M(88),t+x+.05,.3,{type:'triangle',v:.16,e:1});n(M(93),t+x+.22,.8,{type:'triangle',v:.16,e:1})}],
 ['Arpa',t=>{[60,62,64,67,69,72,74,76,79,81,84].forEach((m,i)=>n(M(m),t+i*.035,1,{type:'sine',v:.1,e:1}));[72,76,79].forEach(m=>n(M(m),t+.45,1.2,{type:'sine',v:.08}))}],
 ['Combo estrella',t=>{[84,88,91].forEach((m,i)=>n(M(m),t+i*.1,.09,{v:.1}));n(M(96),t+.32,.5,{type:'sine',v:.12,to:M(108),e:1});[84,91,96].forEach(m=>bell(M(m),t+.36,1.1,.09))}]
];
const play=(i,dl=0)=>{const t=A();if(t!=null)try{S[i][1](t+dl)}catch(e){}};
const tick=(f=1760,dl=0)=>{const t=A();if(t!=null)try{n(f,t+dl,.12,{type:'sine',v:.2})}catch(e){}};
const soft=k=>{const t=A();if(t==null)return;try{const r=2**(Math.min(k,6)*2/12);n(110*r,t,.25,{type:'sine',v:.22,a:.005});n(293.66*r,t,1.1,{type:'sine',v:.15,a:.008,e:1});n(440*r,t+.07,1.2,{type:'sine',v:.11,a:.01,e:1});n(587.33*r,t+.07,.5,{type:'triangle',v:.025,a:.01})}catch(e){}};
const land=dl=>{const t=A();if(t==null)return;try{const t0=t+dl;[0,.05].forEach(d=>n(170,t0+d-.02,.45,{type:'sine',v:.6,to:42}));n(M(79),t0,1.3,{type:'sine',v:.16,a:.003,e:1});n(M(86),t0+.01,.9,{type:'sine',v:.07,a:.003,e:1});for(let i=0;i<26;i++)clap(t0+.08+Math.random()*1.2*Math.sqrt(i/26),.5*(1-i/32))}catch(e){}};
const conf=()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=['#f5c518','#fff','#ffb347','#151513'];for(let i=0;i<40;i++){const d=document.createElement('i');d.className='gcf';d.style.left=Math.random()*100+'vw';d.style.background=c[i%4];d.style.animationDelay=Math.random()*.5+'s';d.style.animationDuration=1.6+Math.random()*1.2+'s';document.body.appendChild(d);setTimeout(()=>d.remove(),3600)}};
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

/* ---------- asistencia, racha y estadísticas ---------- */
const monday=s=>{const d=pd(s),k=(d.getDay()+6)%7;d.setDate(d.getDate()-k);return iso(d)};
const addD=(s,k)=>{const d=pd(s);d.setDate(d.getDate()+k);return iso(d)};
const days=()=>Object.keys(G.att).sort();
const perWeek=()=>{const w={};days().forEach(d=>{const m=monday(d);w[m]=(w[m]||0)+1});return w};
function streak(){const w=perWeek(),cur=monday(today());let k=cur,n=0;if((w[k]||0)<G.meta)k=addD(k,-7);while((w[k]||0)>=G.meta){n++;k=addD(k,-7)}return n}
function best(){const w=perWeek(),ks=Object.keys(w).sort();if(!ks.length)return 0;let b=0,run=0,k=ks[0];const end=monday(today());while(k<=end){if((w[k]||0)>=G.meta){run++;b=Math.max(b,run)}else if(k!==end)run=0;k=addD(k,7)}return b}
const weekN=()=>perWeek()[monday(today())]||0;
let DATES=[];
function last30(){const t=today(),ds=DATES.filter(d=>d<=t).slice(-30);return{n:ds.length,y:ds.filter(d=>G.att[d]).length}}
const monthN=()=>{const p=today().slice(0,7);return days().filter(d=>d.startsWith(p)).length};
const FLAME='<svg viewBox="0 0 40 48" aria-hidden="true"><path d="M20 2C22 12 34 18 34 31a14 14 0 0 1-28 0c0-7 4-11 7-14 0 5 2 8 5 9-1-9 1-17 2-24z" fill="url(#gfg)"/><path d="M20 24c1 5 7 7 7 13a7 7 0 0 1-14 0c0-4 3-6 4-8 0 3 1 4 2 4 0-3 0-6 1-9z" fill="#fff3b0"/><defs><linearGradient id="gfg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd84a"/><stop offset="1" stop-color="#ff6a1f"/></linearGradient></defs></svg>';
/* ---------- constancia del mes: medallas según la meta de cada uno ---------- */
const MED=[['Bronce',.5,'#c98a4b'],['Plata',.75,'#c3c8cf'],['Oro',1,'#f5c518']];
const cnt=p=>days().filter(d=>d.startsWith(p)).length,goal=()=>G.meta*4,need=i=>Math.ceil(goal()*MED[i][1]);
const lvl=n=>{let r=-1;MED.forEach((_,i)=>{if(n>=need(i))r=i});return r};
const nomMes=p=>MES[+p.slice(5,7)-1];
const medal=(i,off)=>`<svg viewBox="0 0 40 48" aria-hidden="true"${off?' style="opacity:.28"':''}><path d="M8 0h9l5 16h-8zM32 0h-9l-5 16h8z" fill="#2c2b27"/><circle cx="20" cy="30" r="16" fill="${MED[i][2]}"/><g fill="none" stroke="#111" stroke-width="1.8"><ellipse cx="20" cy="30" rx="11" ry="4.5" transform="rotate(35 20 30)"/><ellipse cx="20" cy="30" rx="11" ry="4.5" transform="rotate(-35 20 30)"/></g><circle cx="20" cy="30" r="2.6" fill="#111"/></svg>`;
function checkMed(){G.med=G.med||{};const p=today().slice(0,7),l=lvl(cnt(p)),old=G.med[p]==null?-1:G.med[p];if(l>old){G.med[p]=l;return l}return-1}
function med(){const e=$('gmMed');if(!e)return;const p=today().slice(0,7),n=cnt(p),g=goal(),M=G.med||{},cur=M[p]==null?-1:M[p],nx=MED.findIndex((_,i)=>n<need(i)&&i>cur);
 const hist=Object.keys(M).filter(k=>k<p).sort().slice(-6).reverse();
 e.innerHTML=`<h3>Constancia de ${nomMes(p)}</h3><p>${nx<0?`¡Llegaste al Oro! Llevás ${n} clases este mes.`:`Llevás ${n} ${n===1?'clase':'clases'}. Te ${need(nx)-n===1?'falta 1':'faltan '+(need(nx)-n)} para la medalla de ${MED[nx][0]}.`}</p>
 <div class="gsp" role="img" aria-label="${n} de ${g} clases">${Array.from({length:g},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>
 <div class="gmd">${MED.map((m,i)=>`<div class="${i<=cur?'on':''}">${medal(i,i>cur)}<b>${m[0]}</b><small>${need(i)} clases</small></div>`).join('')}</div>
 <p>Las medallas salen de tu meta de ${G.meta} clases por semana: competís con vos.</p>${cur>=0?'<button id="gmDp" class="gdb">Ver mi reconocimiento</button>':''}
 ${hist.length?`<div class="ghs"><b>Meses anteriores</b>${hist.map(k=>`<span>${medal(M[k])}${nomMes(k)}</span>`).join('')}</div>`:''}`;
 const b=$('gmDp');if(b)b.onclick=()=>diploma(p,cur,n)}
function diploma(p,l,n){const nm=(window.ATM&&ATM.st.name)||'Atleta de Atomic';const d=document.createElement('div');d.className='gdip';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Reconocimiento');
 d.innerHTML=`<div class="gdc"><div class="gdl"><img src="logo-atomo.png" alt=""><img src="logo-palabra.png" alt="Atomic"></div>${medal(l)}<h2>${esc(nm)}</h2><p>Medalla de ${MED[l][0]}</p><div class="gdn">${n} clases</div><p>${nomMes(p)} de ${p.slice(0,4)}</p><strong>La constancia también se entrena.</strong></div><p class="gdt">Sacale una captura y subila a tus historias.</p><button>Cerrar</button>`;
 document.body.appendChild(d);d.querySelector('button').onclick=()=>d.remove();d.querySelector('button').focus({preventScroll:true});play(5);conf()}
function top(){med();const e=$('gmTop');if(!e)return;const r=streak(),w=weekN();
 const t=dato();e.innerHTML=`<span class="gfl">${FLAME}${r?`<b>${r}</b>`:''}</span><span class="gsl1">${esc(t)}</span>`;
 const q=e.querySelector('.gsl1');for(let z=16;z>13&&q.scrollWidth>q.clientWidth;)q.style.fontSize=--z+'px'}
/* renglón de arriba: un dato real del alumno, distinto cada día */
function dato(){const D=days(),n=D.length,w=weekN(),r=streak(),t=today(),O=[],v=(k,a,b)=>`${k} ${k===1?a:b}`;
 if(!n)return'Hoy podés sumar tu primera clase';
 if(G.att[t])return w>1?`Con la de hoy, ${w} clases esta semana`:`Hoy sumaste tu clase número ${n}`;
 const sem=Math.min(4,Math.floor((pd(t)-pd(D[0]))/6048e5)+1),c=D.filter(d=>d>addD(t,-7*sem)).length;
 if(c>1)O.push(sem>1?`En ${sem} semanas entrenaste ${c} veces`:`En 7 días entrenaste ${c} veces`);
 if(r>1)O.push(`Llevás ${r} semanas seguidas cumpliendo`);
 const p=G.prs.filter(x=>x.d>=addD(t,-14)&&/^Récord en /.test(x.t)).pop();if(p)O.push(p.t.split('. ')[0].replace(/\.$/,''));
 try{const A=window.ATM,by={};A.st.entries.forEach(e=>{const m=A.mv(e.mov);if(m&&m.type==='kg')(by[e.mov]=by[e.mov]||[]).push(e)});let B=null;
  for(const k in by){const l=by[k].sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:a.ts-b.ts),f=l[0],g=l.filter(e=>(e.r||1)>=(f.r||1)).reduce((a,b)=>b.v>a.v?b:a),x=g.v-f.v;if(x>=1&&(!B||x>B.x))B={x,m:A.mv(k).name.toLowerCase()}}
  if(B)O.push(`Ya subiste ${nf(B.x)} kg en ${B.m}`)}catch(e){}
 if(w)O.push(`Esta semana ya viniste ${v(w,'vez','veces')}`);
 if(n>=5)O.push(`Ya hiciste ${n} clases con la app`);
 const L=O.filter(x=>x.length<=40);return L.length?L[Math.round((pd(t)-pd('2026-01-01'))/864e5)%L.length]:`Ya hiciste ${v(n,'clase','clases')} con la app`}
let wtab='';
function week(){const e=$('gmWeek');if(!e)return;const r=streak(),w=weekN(),f=G.meta-w,l=last30(),mon=monday(today());
 const wk=G.prs.filter(p=>p.d>=mon).slice(-5).reverse();
 e.innerHTML=`<h3>Tu semana</h3><p class="gw1">${f>0?`Llevás ${w} de ${G.meta} clases. Te ${f>1?'faltan':'falta'} ${f} para cerrar la semana${r?` ${r+1} de tu racha`:''}.`:`Cerraste tu semana: ${w} clases.${r?` Racha de ${r} ${r>1?'semanas':'semana'}.`:''}`}</p>
 <div class="gwl">${wk.length?wk.map(p=>`<div><i>✓</i><span>${esc(p.t)}</span></div>`).join(''):'<div><i>✓</i><span>Terminá la clase tocando TERMINÉ en cada bloque y acá van a aparecer tus mejoras de la semana.</span></div>'}</div>
 <div class="gst">${l.n?`<div><b>${l.y}/${l.n}</b><small>últimas clases</small></div>`:''}<div><b>${monthN()}</b><small>en ${MES[new Date().getMonth()]}</small></div><div><b>${days().length}</b><small>en total</small></div><div><b>${best()}</b><small>mejor racha</small></div></div>
 <div class="gmt"><button data-w="mt" aria-pressed="${wtab==='mt'}">Mi meta</button><button data-w="sn" aria-pressed="${wtab==='sn'}">Mi sonido</button><button data-w="ts" aria-pressed="${wtab==='ts'}">Títulos</button></div>
 ${wtab==='mt'?`<div class="gpn"><p>¿Cuántas clases por semana querés venir? Cumplirla suma a tu racha.</p><div class="grow">${[2,3,4,5].map(k=>`<button data-m="${k}" aria-pressed="${k===G.meta}">${k}</button>`).join('')}</div></div>`:''}
 ${wtab==='sn'?`<div class="gpn"><p>Suena cuando terminás la clase. Tocá para escucharlo y elegirlo.</p><div class="gsl">${S.map((x,i)=>`<button data-s="${i}" aria-pressed="${i===G.snd}">${i+1}. ${x[0]}</button>`).join('')}</div></div>`:''}
 ${wtab==='ts'?`<div class="gpn"><p>Estilo de los títulos de cada bloque.</p><div class="grow">${[['a','Fuego'],['b','Sol'],['c','Marca']].map(([k,l])=>`<button data-t="${k}" aria-pressed="${k===G.ts}">${l}</button>`).join('')}</div></div>`:''}`}
document.addEventListener('click',ev=>{const b=ev.target.closest('#gmWeek button');if(!b)return;const d=b.dataset;
 if(d.w){wtab=wtab===d.w?'':d.w}else if(d.m){G.meta=+d.m;save();tick(1319);top()}else if(d.s){G.snd=+d.s;save();play(G.snd)}else if(d.t){G.ts=d.t;save();const c=$('gmCls');if(c)c.dataset.ts=G.ts}
 week()});

/* ---------- bloques ---------- */
const HEAD=/^(WARM UP|ENTRADA EN CALOR|OLY|GIMNASIA|SKILL|RUNNING|OPCIONAL|CONDITIONING|SEMANA \d|FUERZA|WOD|FINAL|ESTRUCTURA|TEST|BENCHMARK|CORE|TECNICA|VUELTA A LA CALMA|[A-E]\) )/;
function blocks(txt){const o=[];txt.split('\n').forEach(l=>{l=l.trim();if(!l)return;if(HEAD.test(l)||!o.length){const c=l.match(/^VUELTA A LA CALMA ([ABC])$/);o.push({t:c?'VUELTA A LA CALMA':l,ls:c?String((window.CALMA||{})[c[1]]||'').split('\n').filter(Boolean):[]})}else o[o.length-1].ls.push(l)});return o}
function roundsOf(b){for(const l of [b.t,...b.ls]){let m;if(/"/.test(l)||/EMOM|TABATA/i.test(l))return null;if(/AMRAP/i.test(l))return{k:'amrap'};
 if(m=l.match(/(\d+) (rondas|round|sets|vueltas)/i))return{n:Math.min(+m[1],12),l:'Rondas'};if(/^21-15-9/.test(l))return{n:3,l:'Rondas'};if(m=l.match(/(\d+)x\d+/))return{n:Math.min(+m[1],12),l:'Series'}}return null}
function exOf(b){return b.ls.filter(l=>/^\d/.test(l)&&!/^\d+\s*(rondas|round|vueltas)/i.test(l)&&!/^\d+\s*(min|')/i.test(l)).map(l=>{const m=l.match(/^(\d+)\s*(m\b)?\s*(.*)$/);return{n:+m[1],m:!!m[2],name:m[3].toLowerCase().replace(/^\/\d+\s*/,'').replace(/\s*\(.*$/,'')}}).filter(x=>x.n>0&&x.n<=400)}
const tot=(ex,r,e,p)=>{let reps=0,m=0;ex.forEach((x,i)=>{const k=r+(i<e?1:0);if(x.m)m+=k*x.n;else reps+=k*x.n});if(ex[e]){if(ex[e].m)m+=p;else reps+=p}return{reps,m}};
const ttxt=(ex,r,e,p)=>{const t=tot(ex,r,e,p);return`${t.reps} reps${t.m?` · ${t.m} m`:''}`};
const kind=t=>/^(WARM UP|ENTRADA EN CALOR)/.test(t)?['Entrada en calor',0]:/^VUELTA/.test(t)?['Vuelta a la calma',0]:['Parte principal',1];
const bh=b=>hash(b.t+'\n'+b.ls.join('\n'));

/* ---------- plan: mapa del mesociclo y series con los kilos calculados ---------- */
const REF={sn:['Snatch',['ssn','sn']],cj:['Clean & Jerk',['cj']],cl:['Clean',['sc','cj','pc']],bs:['Back Squat',['bs']],fs:['Front Squat',['fs']],dl:['Deadlift',['dl']]};
const isP=()=>C.tab==='PLAN';
function pctOf(ls,i){const l=ls[i];if(!/%/.test(l)||/intensidad/i.test(l))return null;const w=s=>{const k=s.toLowerCase();return/(tu|del) snatch|^snatch:/.test(k)?'sn':/(tu|del) clean & jerk|^clean & jerk/.test(k)?'cj':/tu clean/.test(k)?'cl':/^back squat/.test(k)?'bs':/^front squat/.test(k)?'fs':/^deadlift/.test(k)?'dl':null};
 const ref=w(l)||(i?w(ls[i-1]):null);if(!ref)return null;let m;const ap=/^Aprox|1 al 50%, 1 al/.test(l)||/^Clean & Jerk: 1 al/.test(l);
 if(ap){const ps=[...l.matchAll(/(\d+)(?=%| \/)/g)].map(x=>+x[1]).filter(x=>x>=40);return{ref,ps,ap}}
 if(!(m=l.match(/al ([\d][\d \/,.]*)%/)))return null;let ps=m[1].split('/').map(x=>parseFloat(x));const n=+((l.match(/(\d+) (?:x|series)/)||[])[1]||ps.length);while(ps.length<n)ps.push(ps[ps.length-1]);const r=(l.match(/\d+ x (\d+)/)||[])[1];return{ref,ps,r}}
const refRM=k=>{for(const id of REF[k][1]){const r=window.ATM&&ATM.rmOf(id);if(r&&r.v)return{id,v:r.v}}return null};
function pctHtml(b,li,p){const x=pctOf(b.ls,li);if(!x)return'';const R=refRM(x.ref),kg=q=>nf(ATM.r25(R.v*q/100));
 if(x.ap)return R?`<div class="gap">${x.ps.map(q=>`<span>${kg(q)} kg</span>`).join('')}</div>`:'';
 const dn=((p.s||{})[p.i]||{})[li]||0,need=!R&&!b.ls.slice(0,li).some((_,j)=>{const y=pctOf(b.ls,j);return y&&!y.ap&&y.ref===x.ref});
 return`${need?`<div class="grm"><span>Poné tu máximo de ${REF[x.ref][0]} y te calculo los kilos</span><input type="number" inputmode="decimal" min="0" step="0.5" placeholder="kg" aria-label="Máximo de ${REF[x.ref][0]} en kilos" data-rmi="${x.ref}"><button data-rms="${x.ref}">Listo</button></div>`:''}<div class="gse" role="group" aria-label="Series">${x.ps.map((q,k)=>`<button data-sr="${li}" data-k="${k+1}" aria-pressed="${k<dn}"><b>${R?kg(q)+' kg':nf(q)+'%'}</b><small>${k<dn?'✓ hecha':'serie '+(k+1)}</small></button>`).join('')}</div>${R?`<small class="grf">Sale de tu ${esc(C.mvName(R.id).toLowerCase())}: ${nf(Math.round(R.v*2)/2)} kg.</small>`:''}`}
const serTot=(b,i,p)=>{let t=0,d=0,mx=0;b.ls.forEach((_,li)=>{const x=pctOf(b.ls,li);if(!x||x.ap)return;const k=Math.min(((p.s||{})[i]||{})[li]||0,x.ps.length),R=refRM(x.ref);t+=x.ps.length;d+=k;if(R)x.ps.slice(0,k).forEach(q=>mx=Math.max(mx,ATM.r25(R.v*q/100)))});return t?{t,d,mx}:null};
const plWeek=d=>Math.round((pd(monday(d))-pd(window.PLAN_INICIO))/6048e5)+1;
const wkDays=d=>C.planDates.filter(x=>monday(x)===monday(d)),wkFull=d=>{const w=wkDays(d);return w.length>0&&w.every(x=>(G.pl||{})[x])};
function drawMap(){const e=$('gmMap');if(!e)return;e.innerHTML=C&&isP()?mapa():'';e.querySelectorAll('[data-dy]').forEach(t=>t.onclick=()=>{tick(1319);C.go(t.dataset.dy)})}
function mapa(){const n=plWeek(C.day),S6=window.PLAN_SEM||[],N=S6.length;if(n<1||n>N)return'';const w=wkDays(C.day),ok=w.filter(d=>(G.pl||{})[d]).length,L=['D','L','M','M','J','V','S'];
 return`<div class="gmap"><div class="gmh"><b>Tu planificación</b><span>Nivel ${n} de ${N}</span></div><div class="gwk">${S6.map((s,i)=>{const m=addD(window.PLAN_INICIO,i*7),f=C.planDates.some(d=>monday(d)===m)&&wkFull(m);return`<i class="${f?'ok':''}${i+1===n?' now':''}${i===N-1?' boss':''}" aria-label="Semana ${i+1}, ${s}${f?', superada':''}">${i===N-1?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v2h3v3c0 3-2 5-4 5-1 2-2 3-4 3v3h4v2H7v-2h4v-3c-2 0-3-1-4-3-2 0-4-2-4-5V5h3zm0 4H5v1c0 1 0 2 1 3zm12 0v4c1-1 1-2 1-3V7z" fill="currentColor"/></svg>':f?'✓':i+1}</i>`}).join('')}</div>
 <div class="gdy">${w.map(d=>{const f=(G.pl||{})[d],lk=d>today()&&!(window.ATM&&!document.getElementById('profBar').textContent==='');return`<button data-dy="${d}" class="${f?'ok':''}${d===C.day?' sel':''}"${lk?' disabled':''} aria-label="${d.slice(8)}/${d.slice(5,7)}${f?', terminado':''}"><b>${L[pd(d).getDay()]}</b><small>${f?'✓':+d.slice(8)}</small></button>`}).join('')}</div>
 <p>${ok===w.length?`¡Nivel ${n} superado!`:`${ok} de ${w.length} sesiones. ${w.length-ok===1?'Te falta 1':'Te faltan '+(w.length-ok)} para superar el nivel.`}</p>${C.intro&&C.intro.length?`<p class="gin">${C.intro.map(esc).join(' ')}</p>`:''}</div>`}

/* Mesociclo de los planificados: al cargar uno nuevo, cambiar la fecha de inicio (un lunes) y las semanas. */
window.PLAN_INICIO='2026-12-14';window.PLAN_SEM=['Acumulación','Acumulación','Intensificación','Intensificación','Descarga','Tests'];
let C=null; /* contexto de la clase abierta */
const prog=()=>{const p=G.prog[C.key]=G.prog[C.key]||{i:0,ts:[],r:{},x:{},kg:{},at:Date.now()};return p};
const pRes=h=>{const r=G.res[h];return r&&C&&r.d===C.day?(G.old||{})[h]:r},pLift=id=>{const r=G.lift[id];return r&&C&&r.d===C.day?(G.oldL||{})[id]:r};
function lastHint(b){const H=pRes(bh(b));if(H&&kind(b.t)[1]){if(H.amrap)return`La última vez (${fd(H.d)}): ${H.lbl} = ${H.tot} reps. ¿Lo superás?`;if(H.sec&&!H.fixed)return`La última vez (${fd(H.d)}): ${mm(H.sec)}. ¿Lo bajás?`}
 const s=C.strengthOf?C.strengthOf(b.t+'\n'+b.ls.join('\n')):null,L=s&&pLift(s.id);if(L)return`La última vez en ${C.mvName(s.id).toLowerCase()}: ${nf(L.kg)} kg (${fd(L.d)}).`;return''}
const fd=s=>{const[y,m,d]=s.split('-');return d+'/'+m};

function mount(ctx){C=ctx;DATES=ctx.dates||[];const box=$('gmCls');if(!box)return;box.dataset.ts=G.ts;
 C.bs=blocks(ctx.txt);C.intro=[];if(C.tab==='PLAN')while(C.bs.length>1&&/^(SEMANA|S[ÁA]BADO|DOMINGO|LUNES|MARTES|MI[ÉE]RCOLES|JUEVES|VIERNES)/.test(C.bs[0].t)){const x=C.bs.shift();C.intro.push(...(/^SEMANA/.test(x.t)?[]:[x.t+'.']),...x.ls)}for(const k in G.prog)if(!k.startsWith(today())&&k!==C.key)delete G.prog[k];
 render(false);top();week()}
function render(anim){const p=prog(),N=C.bs.length,box=$('gmCls');
 let h=`<div class="gpb">${C.bs.map((_,i)=>`<i class="${i<p.i?'ok':''}"></i>`).join('')}</div>`;
 h+=C.bs.slice(0,p.i).map((b,i)=>`<details><summary>${esc(b.t)}<span>${p.ts[i]!=null?mm(p.ts[i]):''}${p.r[i]?` · ${p.r[i]}${p.x[i]?' + '+p.x[i].p:''}`:''}${p.kg[i]?` · ${nf(p.kg[i])} kg`:''}</span></summary><div>${b.ls.map(C.hl).join('\n')}<button class="gfix" data-fix="${i}">Corregir este bloque</button></div></details>`).join('');
 h+='<div id="gmCur"></div><button class="gall" id="gmAll">'+(isP()?'Ver el plan completo del día':'Ver la clase completa')+'</button><pre class="gcl" id="gmAllT" hidden></pre>';
 box.innerHTML=h;$('gmAllT').innerHTML=C.hl(C.txt);box.querySelectorAll('[data-fix]').forEach(t=>t.onclick=()=>back(+t.dataset.fix));
 $('gmAll').onclick=()=>{const t=$('gmAllT');t.hidden=!t.hidden;$('gmAll').textContent=t.hidden?(isP()?'Ver el plan completo del día':'Ver la clase completa'):'Ocultar'};
 drawMap();
 if(p.i<N)blockV(anim);else fin(anim&&!p.done);
 if(anim)$('gmCur').scrollIntoView({block:'start',behavior:'smooth'})}
function back(i){const p=prog();if(i<0)return;p.mx=Math.max(p.mx||0,p.i);if(p.done)p.fix=1;p.i=i;if(p.mk)delete p.mk[i];p.at=Date.now()-(p.ts[i]||0)*1000;save();tick(1047);render(false);const c=$('gmCur');if(c)c.scrollIntoView({block:'start',behavior:'smooth'})}
function blockV(anim){const p=prog(),b=C.bs[p.i],bt=b.t+'\n'+b.ls.join('\n'),tm=C.timersOf?C.timersOf(bt):[],r=roundsOf(b),ex=r&&r.k==='amrap'?exOf(b):[],s=C.strengthOf?C.strengthOf(bt):null,hint=lastHint(b),mks=window.MARCA?MARCA.of(b,C.strengthOf,isP()):[];
 $('gmCur').innerHTML=`<div class="gb${anim?' new':''}"><div class="gkk">${p.i>0?'<button class="gbk" id="gmBk">‹ Volver al bloque anterior</button>':''}Bloque ${p.i+1} de ${C.bs.length}</div><h2>${esc(b.t)}</h2>${hint?`<div class="ghint">${esc(hint)}</div>`:''}${b.ls.map((l,i)=>`<div class="gln${/:$/.test(l)||/^21-/.test(l)?' k':''}${isP()&&/^Scaled/.test(l)?' sca':''}" style="animation-delay:${.15+.07*i}s">${C.hl(l)}${isP()?pctHtml(b,i,p):''}</div>`).join('')}
 <div class="grd" id="gmRd"></div>${s&&!mks.length?`<label class="gxr">Peso que usaste (kg)<input id="gmKg" type="number" inputmode="decimal" step="0.5" min="0" value="${p.kg[p.i]||''}"></label>`:''}
 ${tm.length?`<div class="gtm">${tm.map((t,i)=>`<button data-tm="${i}">⏱ TIMER: ${esc(t[0])}</button>`).join('')}</div>`:''}<div id="gmMk"></div><button class="ggo" id="gmNx">TERMINÉ</button></div>`;
 const rd=()=>{if(!r)return;const v=p.r[p.i]||0;let h=r.n?`<span>${r.l}</span>${Array.from({length:r.n},(_,k)=>`<button data-r="${k+1}" aria-pressed="${k<v}">${k+1}</button>`).join('')}`:`<button class="gpl" data-r="${v+1}">+1 RONDA</button><span>${v} ${v===1?'ronda':'rondas'}</span>${v?`<button class="gpl" data-r="${v-1}" aria-label="Sacar una ronda">−1</button>`:''}`;
  if(ex.length){const X=p.x[p.i],e=X&&ex[X.e],stp=e&&e.m?50:1,ch=e?Array.from({length:Math.ceil(e.n/stp)},(_,k)=>k*stp):[];
   h+=`<div class="gwq"><span>¿En qué ejercicio quedaste?</span><div class="gex">${ex.map((x,i)=>`<button data-e="${i}" aria-pressed="${!!X&&X.e===i}">${x.n}${x.m?' m':''} ${esc(x.name)}</button>`).join('')}</div>
   ${e?`<div class="gps${e.m?' m':''}">${ch.map(k=>`<button data-p="${k}" aria-pressed="${X.p===k}">${k}${e.m?' m':''}</button>`).join('')}</div><div class="gtot">${v} rondas + ${X.p}${e.m?' m':''} ${esc(e.name)}<small>Total: ${ttxt(ex,v,X.e,X.p)}. Lo anterior de la ronda se cuenta solo.</small></div>`:'<div class="gtot"><small>Tocá el ejercicio donde te agarró el tiempo y después cuántas hiciste de ese.</small></div>'}</div>`}
  $('gmRd').innerHTML=h};rd();
 $('gmRd').onclick=e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;if(d.e!=null){p.x[p.i]={e:+d.e,p:0};tick(1047)}else if(d.p!=null){p.x[p.i].p=+d.p;tick(1319)}else{const k=+d.r;p.r[p.i]=r.n&&p.r[p.i]===k?k-1:k;tick(1320)}save();rd()};
 $('gmCur').querySelectorAll('[data-sr]').forEach(t=>t.onclick=()=>{const li=t.dataset.sr,k=+t.dataset.k,s1=p.s=p.s||{},o=s1[p.i]=s1[p.i]||{};o[li]=o[li]===k?k-1:k;save();const g=t.parentNode.querySelectorAll('button');g.forEach((z,j)=>{const f=j<o[li];z.setAttribute('aria-pressed',f);z.querySelector('small').textContent=f?'✓ hecha':'serie '+(j+1)});if(o[li]===g.length){play(0);vib([40,30,80])}else tick(880+k*110)});
 $('gmCur').querySelectorAll('[data-rms]').forEach(t=>t.onclick=()=>{const k=t.dataset.rms,v=parseFloat($('gmCur').querySelector(`[data-rmi="${k}"]`).value.replace(',','.'));if(!(v>0))return;ATM.saveMark(REF[k][1][0],v,1,C.day);tick(1568);ATM.toast('Listo, ya tenés los kilos.');render(false)});
 const kg=$('gmKg');if(kg)kg.oninput=()=>{p.kg[p.i]=parseFloat(kg.value.replace(',','.'))||0;save()};
 $('gmCur').querySelectorAll('[data-tm]').forEach(t=>t.onclick=()=>C.openTimer(tm[+t.dataset.tm][1]));
 const bk=$('gmBk');if(bk)bk.onclick=()=>back(p.i-1);
 $('gmNx').onclick=()=>{const sec=(Date.now()-(p.at||Date.now()))/1000;p.mk=p.mk||{};
  if(!mks.length||p.mk[p.i])return next(sec);
  $('gmNx').hidden=true;MARCA.ask($('gmMk'),mks,C.day,R=>{p.mk[p.i]=R;if(R!=='no'&&s){const a=ATM.todayOf(s.id,C.day);if(a)p.kg[p.i]=a.v}save();$('gmMk').innerHTML='';$('gmNx').hidden=false;next(sec)})};
 const next=sec=>{const x=$('gmNx');x.disabled=true;p.ts[p.i]=Math.round(sec);x.textContent='¡BIEN! ✓ '+mm(sec);
  x.insertAdjacentHTML('beforeend',Array.from({length:14},(_,k)=>{const a=k/14*6.283,dd=110+k%3*45;return`<u style="--x:${Math.cos(a)*dd|0}px;--y:${Math.sin(a)*dd|0}px"></u>`}).join(''));
  soft(p.i);vib([60,40,120]);setTimeout(()=>{p.i=p.mx>p.i+1?p.mx:p.i+1;if(p.mx<=p.i)delete p.mx;p.at=Date.now()-((p.i<C.bs.length&&p.ts[p.i])||0)*1000;save();if(C&&prog()===p)render(true)},600)}}

/* ---------- final de la clase ---------- */
function detail(){const p=prog();let prs=0;const rows=C.bs.map((b,i)=>{const[kl,main]=kind(b.t),h=bh(b),H=pRes(h),bt=b.t+'\n'+b.ls.join('\n'),r=roundsOf(b),tm=C.timersOf?C.timersOf(bt):[],c=(tm[0]||[])[1]||{},s=C.strengthOf?C.strengthOf(bt):null,sec=p.ts[i]||0;
  let val=mm(sec),cmp='',pr=false,rec={d:C.day,sec},btn='';
  if(r&&r.k==='amrap'&&exOf(b).length&&p.x[i]){const ex=exOf(b),R=p.r[i]||0,X=p.x[i],T=tot(ex,R,X.e,X.p),lbl=`${R} rondas + ${X.p}${ex[X.e].m?' m':''} ${ex[X.e].name}`;val=`${esc(lbl)}<small>${ttxt(ex,R,X.e,X.p)}</small>`;rec={d:C.day,amrap:1,tot:T.reps,lbl};
   if(H&&H.amrap){const d=T.reps-H.tot;pr=d>0;cmp=d>0?`+${d} reps vs la última (${H.tot})`:d<0?`La última: ${H.tot} reps`:'Igual que la última'}}
  else if(r&&r.k==='amrap'&&p.r[i]){val=`${p.r[i]} rondas`}
  else if(c.m==='emom'||c.m==='tabata'||c.m==='amrap'){val=`${mm(sec)} · completo`;rec.fixed=1}
  else{if(r&&r.n)val+=` · ${p.r[i]||0} de ${r.n} ${r.l.toLowerCase()}`;
   if(main&&H&&H.sec&&!H.fixed&&sec>20){const d=Math.round(sec-H.sec);pr=d<0;cmp=d<0?`−${mm(-d)} vs la última (${mm(H.sec)})`:d>0?`+${mm(d)} vs la última (${mm(H.sec)})`:'Igual que la última'}
   else if(!main)cmp='A tu ritmo, sin apuro'}
  if(s&&p.kg[i]>0){const kg=p.kg[i],L=pLift(s.id);val=`${nf(kg)} kg · `+val;if(L){pr=pr||kg>L.kg;cmp=kg>L.kg?`+${nf(kg-L.kg)} kg vs la última vez`:kg<L.kg?`La última: ${nf(L.kg)} kg`:'Igual que la última vez'}
   btn=`<button data-add="${s.id}" data-rp="${s.reps||s.test||1}" data-kg="${kg}">Guardar en Mis marcas</button>`;rec.kg=kg}
  const sr=isP()&&serTot(b,i,p);if(sr&&sr.d){val=`${sr.d} de ${sr.t} series<small>${sr.mx?`hasta ${nf(sr.mx)} kg · `:''}${mm(sec)}</small>`;if(!pr)cmp=sr.d===sr.t?'¡Completo!':''}
  const mk=p.mk&&p.mk[i];if(Array.isArray(mk)){btn='';val=mk.map(o=>`${esc(o.name)}: ${esc(o.txt)}`).join('<br>')+`<small>${mm(sec)}</small>`;const w=mk.filter(o=>o.pr);pr=!!w.length;cmp=pr?`antes ${w[0].prev}`:'Guardado en Mis marcas'}
  if(pr)prs++;
  return{html:`<div class="gdr${main?' mn':''}"><div><small>${kl}</small><b>${esc(b.t)}</b></div><div class="gdv"><b>${val}</b>${cmp?`<small class="${pr?'pr':''}">${pr?'Récord personal · ':''}${esc(cmp)}</small>`:''}${btn}</div></div>`,rec,h,pr,cmp,t:b.t,s,kg:p.kg[i]}});
 return{rows,prs}}
function fin(anim){const p=prog(),D=detail(),total=p.ts.reduce((a,b)=>a+(b||0),0),first=anim&&C.isToday&&!G.att[C.day];
 const scrOk=anim&&C.day===today()&&!G.scr[C.day];
 if(anim||p.fix){/* guardar resultados */G.old=G.old||{};G.oldL=G.oldL||{};const fx1=!anim;delete p.fix;if(fx1)G.prs=G.prs.filter(x=>x.d!==C.day);
  D.rows.forEach(o=>{if(G.res[o.h]&&G.res[o.h].d!==C.day)G.old[o.h]=G.res[o.h];if(o.s&&G.lift[o.s.id]&&G.lift[o.s.id].d!==C.day)G.oldL[o.s.id]=G.lift[o.s.id];if(o.pr){const w=(p.mk&&p.mk[D.rows.indexOf(o)]||[]);G.prs.push({d:C.day,t:Array.isArray(w)&&w.some(z=>z.pr)?w.filter(z=>z.pr).map(z=>`Récord en ${z.name}: ${z.txt}`).join('. ')+'.':`${o.t}: ${o.cmp.replace(/ vs la última.*$/,' vs la última vez')}.`})}if(o.rec.sec>20||o.rec.amrap)G.res[o.h]=o.rec;if(o.s&&o.kg>0)G.lift[o.s.id]={kg:o.kg,d:C.day}});
  G.prs=G.prs.slice(-40);const wasNew=C.isToday&&!G.att[C.day],prevD=Object.keys(G.att).filter(d=>d<C.day).sort().pop();if(C.isToday)G.att[C.day]=1;p.done=1;if(wasNew)p.med=checkMed();if(isP()&&C.day<=today()){G.pl=G.pl||{};const w0=wkFull(C.day);G.pl[C.day]=1;if(!w0&&wkFull(C.day))p.lv=plWeek(C.day);drawMap()}save();
  if(wasNew&&window.BOX)try{const n=Object.keys(G.att).length,rk=streak(),wk=weekN(),gap=prevD?(pd(C.day)-pd(prevD))/864e5:0,tn={ATOMIC:'Atomic',METABOLIC:'Metabolic',GAP:'GAP',PLAN:'su planificación'}[C.tab]||C.tab;
   const txt=p.med>=0?`ganó la medalla de ${MED[p.med][0]} de ${nomMes(today())}`:p.lv>0?`superó el nivel ${p.lv} de su planificación`:n===1?'terminó su primera clase con la app':[10,25,50,75,100,150,200,250,300,365,400,500].includes(n)?`llegó a ${n} clases`:wk===G.meta?(rk>1?`cerró la semana y lleva ${rk} semanas de racha`:'cerró su semana'):gap>=21?'volvió después de un tiempo sin venir':D.prs?`superó su marca en ${tn}`:isP()?'terminó su planificación del día':`terminó la clase de ${tn}`;
   BOX.vine(txt,isP()?'terminó la clase de Atomic':`terminó la clase de ${tn}`)}catch(e){}}
 const r=streak(),w=weekN(),l=last30();
 let prize=null;if(scrOk){const x=Math.random();prize=x<1/7?(Math.random()<.5?['Una Full Sport','¡Ganaste una Full Sport!']:['Una Villa del Sur chiquita','¡Ganaste una Villa del Sur chiquita!']):x<2/7?['Elegís la música','¡Ganaste! Elegís la música de la próxima clase.']:['Esta vez no tocó','Esta vez no tocó. ¡Seguí viniendo, la próxima puede ser!'];G.scr[C.day]={p:prize[0],at:Date.now()};save()}
 const S0=G.scr[C.day];
 $('gmCur').innerHTML=`<div class="gb gfin"><div class="gdg${anim?' an':''}" role="img" aria-label="Día ganado"><div><div class="gat"><img src="logo-atomo.png" alt=""><i class="bol b1"></i><i class="bol b2"></i></div><img class="gwd" src="dia-ganado.svg" alt=""></div></div><div class="gtt">${mm(total)}</div>
 <div class="grw${anim?' an2':''}">
 <div class="grl" id="gr0"><b>${isP()?'Tu plan':'Tu clase'} bloque por bloque</b>${D.rows.map(o=>o.html).join('')}<small>Tiempo total ${mm(total)}</small></div>
 ${D.prs?`<div class="grl gprx" id="grp"><b>${D.prs} ${D.prs>1?'récords personales':'récord personal'} hoy</b><small>¡Bien ahí! Quedó anotado en Tu semana.</small></div>`:''}
 ${C.isToday?`<div class="grl" id="gr1"><b>${first?'+1 clase · ':''}${days().length===1?'tu primera clase':'ya son '+days().length+' clases'}</b>${l.n?`<div class="gxb"><u id="gmX" style="width:${(l.y-(first?1:0))/l.n*100}%"></u></div><small>${l.n===1?'Viniste a la última clase.':`De las últimas ${l.n} clases viniste a ${l.y}.`}</small>`:''}</div>
 <div class="grl" id="gr2"><b>${w>=G.meta?`Semana cumplida${r?` · racha de ${r} ${r>1?'semanas':'semana'}`:''}`:`Esta semana ${w} de ${G.meta}`}</b><small>${w>=G.meta?'¡La cerraste!':`Te ${G.meta-w>1?'faltan':'falta'} ${G.meta-w} para cerrar la semana.`}</small></div>`:''}
 ${p.lv>0?`<div class="grl gprx glv" id="grv"><b>¡NIVEL ${p.lv} SUPERADO!</b><small>${p.lv<PLAN_SEM.length?`Completaste toda la semana. Se viene el nivel ${p.lv+1}: ${PLAN_SEM[p.lv].toLowerCase()}.`:'Terminaste el mesociclo completo. ¡Enorme!'}</small></div>`:''}
 ${p.med>=0?`<div class="grl gmw" id="grm">${medal(p.med)}<div><b>¡Medalla de ${MED[p.med][0]}!</b><small>Constancia de ${nomMes(C.day)}. Mirala abajo de la clase.</small></div></div>`:''}
 ${S0?`<div class="grl" id="gr4"><b>Raspadita de hoy</b><small>Más o menos 1 de cada 7 trae una bebida. Si ganás algo, mostrale esta pantalla al profe.</small><div class="gscr"><span id="gmPrz">${esc(prize?prize[0]:(S0.open?S0.msg||S0.p:S0.p))}</span>${prize?'<canvas id="gmScv" aria-label="Raspá con el dedo para ver tu premio"></canvas>':''}</div></div>`:''}
 </div><button class="ggo" id="gmRe" style="font-size:18px;min-height:52px">${isP()?'Repasar el plan':'Repasar la clase'}</button></div>`;
 $('gmCur').querySelectorAll('[data-add]').forEach(t=>t.onclick=()=>{try{C.openAdd(t.dataset.add,+t.dataset.rp||1,C.day)}catch(e){}});
 $('gmRe').onclick=()=>{const t=$('gmAllT');t.hidden=false;$('gmAll').textContent='Ocultar';t.scrollIntoView({block:'start',behavior:'smooth'})};
 top();week();
 if(!anim)return;
 land(1.42);setTimeout(()=>vib(160),1420);
 const at=(ms,f)=>setTimeout(()=>{try{f()}catch(e){}},ms);
 at(2000,()=>{$('gr0').classList.add('on');play(G.snd)});
 if(D.prs)at(3000,()=>{$('grp').classList.add('on');play(9);conf();vib([60,40,60,40,160])});
 if(C.isToday){at(4100,()=>{$('gr1').classList.add('on');tick(1319);at(250,()=>{const u=$('gmX');if(u)u.style.width=(l.y/l.n*100)+'%'})});
  at(5100,()=>{$('gr2').classList.add('on');const ok=w>=G.meta;tick(ok?1319:1047);if(ok)tick(1760,.1)})}
 if(p.lv>0)at(3600,()=>{$('grv').classList.add('on');play(5);conf();vib([60,40,60,40,200])});
 if(p.med>=0)at(5700,()=>{$('grm').classList.add('on');play(1);conf();vib([60,40,160])});
 if(S0)at(6900,()=>{$('gr4').classList.add('on');if(prize)scratch(prize)})}
function scratch(prize){const cv=$('gmScv');if(!cv)return;const w=cv.clientWidth,h=cv.clientHeight,x=cv.getContext('2d');cv.width=w;cv.height=h;
 x.fillStyle='#f5c518';x.fillRect(0,0,w,h);x.fillStyle='#111';x.font='700 22px Oswald,Impact,sans-serif';x.textAlign='center';x.fillText('RASPÁ CON EL DEDO',w/2,h/2+8);
 let dn=false,cnt=0,ok=false;x.globalCompositeOperation='destination-out';
 const chk=()=>{if(ok)return;const d=x.getImageData(0,0,w,h).data;let c=0,t=0;for(let i=3;i<d.length;i+=64){t++;if(d[i]===0)c++}
  if(c/t>.45){ok=true;cv.style.transition='opacity .4s';cv.style.opacity=0;setTimeout(()=>cv.remove(),400);const win=prize[0]!=='Esta vez no tocó';if(win){play(2);conf()}else tick(880);
   $('gmPrz').textContent=prize[1]+(win&&prize[0]!=='Elegís la música'?' Pedísela al profe.':'');const s=G.scr[C.day];if(s){s.open=1;s.msg=$('gmPrz').textContent;save()}}};
 const pt=e=>{const r=cv.getBoundingClientRect();x.beginPath();x.arc(e.clientX-r.left,e.clientY-r.top,22,0,7);x.fill();if(++cnt%6===0)chk()};
 cv.onpointerdown=e=>{dn=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}pt(e)};cv.onpointermove=e=>{if(dn)pt(e)};cv.onpointerup=()=>{dn=false;chk()}}

try{if(!G.med){G.med={};checkMed();save()}}catch(e){}
top();
return{mount,top,week,fx:{play:(i,d)=>play(i,d),A:()=>A(),clap:(t,v)=>clap(t,v),bell:(f,t,d,v)=>bell(f,t,d,v),tick:(f,d)=>tick(f,d),conf:()=>conf(),vib:p=>vib(p)}};
})();
