// v40 — Análisis del plantel y noches grandes con intensidad (playtest 81 y 93).
//  1. En el plantel: "¿Sostengo la idea o me adapto?". Calcula con la misma fórmula del partido
//     (atributos del once ponderados por el sistema × encaje sistema-modelo × automatismos) cuánto rinde
//     tu plantel con tu idea y con cada alternativa, y te da un veredicto claro con el porqué.
//  2. Noche grande (clásico, final, definición, copa): antes de la previa, una entrada a pantalla completa
//     con la tribuna que explota; durante el partido en vivo la tribuna suena más fuerte.
(function(){
const esc=s=>escapeHTML(String(s??''));

/* ---------- 1. análisis del plantel ---------- */
function rinde(f,e){
 const once=onceTemporada(S.plantel,f,f===(S.formacion||S.sistemaPref)?S.fijos:[]);
 const a=atributosDe(once),p=PESOS[f];
 const base=(a[0]*p[0]+a[1]*p[1]+a[2]*p[2]+a[3]*p[3])/(p[0]+p[1]+p[2]+p[3]);
 const au=typeof autoSiJuego==='function'?autoSiJuego(f,e):0;
 return {f,e,v:base*FIT[e][f]*(1+0.06*au/100),once,au};
}
function analisis(){
 const f=S.formacion||S.sistemaPref,e=(S.modelo&&typeof estiloDeModelo==='function')?estiloDeModelo(S.modelo):(S.estilo||'Posesion');
 if(!f||!FIT[e]||!FIT[e][f]||!S.plantel||!S.plantel.length)return null;
 const act=rinde(f,e),todas=[];
 FORMACIONES.forEach(ff=>ESTILOS.forEach(ee=>todas.push(rinde(ff,ee))));
 todas.sort((x,y)=>y.v-x.v);
 const mejor=todas[0],mejorMismoModelo=todas.find(x=>x.e===e);
 const fuera=act.once.filter(o=>o.fuera).map(o=>apellido(o.jug.nom)),adapta=act.once.filter(o=>o.adapta&&!o.fuera).map(o=>apellido(o.jug.nom));
 return {f,e,act,mejor,mejorMismoModelo,fuera,adapta,gap:(mejor.v/act.v-1)*100,gapSis:(mejorMismoModelo.v/act.v-1)*100};
}
function bloqueAnalisis(){
 const A=analisis();if(!A)return '';
 const fv=FIT[A.e][A.f],fitL=t3('Encaje','Encaixe','Fit')+': '+(fv>=1.1?t3('ideal','ideal','ideal'):fv>=1.03?t3('bueno','bom','good'):fv>=.97?t3('neutro','neutro','neutral'):fv>=.9?t3('forzado','forçado','forced'):t3('contradictorio','contraditório','contradictory'));
 let ver,cl,porque;
 if(A.gap<1.5){ver=t3('Sostené la idea','Mantenha a ideia','Keep the idea');cl='ok';
  porque=t3(`Con ${A.f} · ${tEstilo(A.e)} tu plantel ya rinde casi lo máximo que puede: ningún cambio de sistema o modelo suma más de un 1,5%.`,`Com ${A.f} · ${tEstilo(A.e)} seu elenco rende o máximo.`,`With ${A.f} · ${tEstilo(A.e)} your squad is at its best. Changing adds nothing.`);}
 else if(A.gapSis>=A.gap-0.5&&A.mejorMismoModelo.f!==A.f){ver=t3('Adaptá el sistema, no la idea','Adapte o sistema, não a ideia','Adapt the system, not the idea');cl='med';
  porque=t3(`Con ${A.mejorMismoModelo.f} y el mismo modelo tu plantel rinde un ${A.gapSis.toFixed(0)}% más. Los automatismos se pierden en parte: lo podés cambiar en el modo detalle del plan.`,`Com ${A.mejorMismoModelo.f} rende ${A.gapSis.toFixed(0)}% mais.`,`With ${A.mejorMismoModelo.f} and the same model your squad performs ${A.gapSis.toFixed(0)}% better.`);}
 else{ver=t3('Tu plantel pide otra cosa','Seu elenco pede outra coisa','Your squad wants something else');cl='mal';
  porque=t3(`Con ${A.mejor.f} · ${tEstilo(A.mejor.e)} rendiría un ${A.gap.toFixed(0)}% más, aun perdiendo lo que el equipo ya aprendió. Sostener tu idea es posible, pero vas a necesitar el mercado o paciencia.`,`Com ${A.mejor.f} · ${tEstilo(A.mejor.e)} renderia ${A.gap.toFixed(0)}% mais.`,`With ${A.mejor.f} · ${tEstilo(A.mejor.e)} it would perform ${A.gap.toFixed(0)}% better, even losing what the team learned.`);}
 const notas=[];
 if(A.fuera.length)notas.push(t3(`Juegan fuera de su puesto: ${A.fuera.join(', ')}. Es lo primero a resolver en el mercado.`,`Jogam fora de posição: ${A.fuera.join(', ')}.`,`Playing out of position: ${A.fuera.join(', ')}.`));
 if(A.adapta.length)notas.push(t3(`Se adaptan (rinden un poco menos): ${A.adapta.join(', ')}.`,`Se adaptam: ${A.adapta.join(', ')}.`,`Adapting (a bit less): ${A.adapta.join(', ')}.`));
 if(!notas.length)notas.push(t3('Todos los titulares juegan en su puesto.','Todos os titulares jogam na posição.','Every starter plays in position.'));
 return `<div class="v40-an"><p class="v40-k">${t3('ANÁLISIS DEL PLANTEL · ¿SOSTENGO LA IDEA O ME ADAPTO?','ANÁLISE DO ELENCO','SQUAD ANALYSIS · KEEP THE IDEA OR ADAPT?')}</p>
  <div class="v40-an-cab"><span class="v40-ver ${cl}">${ver}</span><span class="mini">${esc(A.f)} · ${esc(tEstilo(A.e))} · ${esc(fitL)}</span></div>
  <p>${esc(porque)}</p><ul>${notas.map(n=>`<li>${esc(n)}</li>`).join('')}</ul></div>`;
}
if(typeof pintarPlantel==='function'){
 const _pp=pintarPlantel;
 pintarPlantel=function(){
  const r=_pp.apply(this,arguments);
  try{const root=document.getElementById('s-plantel');if(root&&!root.querySelector('.v40-an')){const h=bloqueAnalisis();const ref=root.querySelector(':scope > .contexto-club')||root.querySelector(':scope > .cine-titulo')||root.querySelector(':scope > p.mini')||root.querySelector(':scope > h2');if(h){if(ref)ref.insertAdjacentHTML('afterend',h);else root.insertAdjacentHTML('afterbegin',h);}}}catch(e){}
  return r;
 };
}
window.analisisPlantel40=analisis;

/* ---------- 2. noches grandes ---------- */
const GRANDE=['clasico','final','definicion','copa'];
function titular(info){
 return {clasico:t3('CLÁSICO','CLÁSSICO','DERBY'),final:t3('FINAL','FINAL','FINAL'),definicion:t3('SE DEFINE TODO','DECIDE TUDO','IT ALL COMES DOWN TO THIS'),copa:t3('NOCHE DE COPA','NOITE DE COPA','CUP NIGHT')}[info.tipo]||t3('NOCHE GRANDE','NOITE GRANDE','BIG NIGHT');
}
function tribunaExplota(){
 try{
  if(typeof mezclaAudio==='undefined'||!mezclaAudio.activo)return;
  const c=contextoSonoro();if(!c||c.state!=='running')return;
  const b=sonidoEstado.buffers.cantos;
  if(b){const s=c.createBufferSource();s.buffer=b;efectoFuente(c,s,mezclaAudio.efectos/100*.8,Math.min(5,b.duration),Math.random()*Math.max(0,b.duration-6));}
  setTimeout(()=>{try{if(window.silbatoV33)window.silbatoV33(1);}catch(e){}},2600);
 }catch(e){}
}
function entrada(info,seguir){
 const rv=info.rival,mio=S.club;
 const d=document.createElement('div');d.className='v40-noche';d.setAttribute('role','dialog');
 d.innerHTML=`<div class="v40-luces"></div><div class="v40-c">
  <p class="v40-sup">${t3('ESTA NOCHE','ESTA NOITE','TONIGHT')}</p><h1>${titular(info)}</h1>
  <div class="v40-esc">${escudo(mio,84)}<span>vs</span>${escudo(rv.club,84)}</div>
  <p class="v40-t">${esc(info.titulo||'')}</p>
  <p class="v40-l">${info.tipo==='clasico'?t3('La ciudad no habla de otra cosa. La tribuna está llena desde temprano.','A cidade só fala disso.','The city talks of nothing else. The stands filled early.'):info.tipo==='final'?t3('Noventa minutos te separan de la historia.','Noventa minutos separam você da história.','Ninety minutes from history.'):t3('Se siente desde el vestuario. Esta no es una fecha más.','Sente-se desde o vestiário.','You can feel it from the dressing room.')}</p>
  <button class="btn" id="v40-seguir">${t3('Ir a la previa →','Ir à prévia →','To the preview →')}</button></div>`;
 document.body.appendChild(d);
 let ido=false;const fin=()=>{if(ido)return;ido=true;d.classList.add('fuera');setTimeout(()=>d.remove(),450);seguir();};
 d.querySelector('#v40-seguir').onclick=fin;
 tribunaExplota();
}
if(typeof abrirPrevia==='function'){
 const _ap=abrirPrevia;
 abrirPrevia=function(jor,info){
  const args=arguments,self=this;
  if(!info||!GRANDE.includes(info.tipo)||tmp.labActivo||typeof document==='undefined'||!document.body)return _ap.apply(self,args);
  const r=_ap.apply(self,args);
  try{entrada(info,()=>{});}catch(e){}
  return r;
 };
}
// la tribuna suena más fuerte en las noches grandes
if(typeof sincronizarAmbiente==='function'){
 const _sa=sincronizarAmbiente;
 sincronizarAmbiente=function(){
  const r=_sa.apply(this,arguments);
  try{const V=tmp.vivo;if(S.pant==='partido'&&V&&V.info&&GRANDE.includes(V.info.tipo)&&sonidoEstado.amb){const c=sonidoEstado.amb.s.context;sonidoEstado.amb.g.gain.setTargetAtTime(Math.min(.6,mezclaAudio.ambiente/100*.5),c.currentTime,.6);}}catch(e){}
  return r;
 };
}

const css=`
.v40-an{margin:18px 0;padding:14px 16px;border:1px solid #ffffff1f;border-radius:14px;background:#ffffff07}
.v40-k{font-size:11px;font-weight:800;letter-spacing:.14em;color:var(--ambar,#e9c84a);margin:0 0 8px}
.v40-an-cab{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px}
.v40-ver{font-weight:900;font-size:15px;padding:4px 12px;border-radius:999px}
.v40-ver.ok{background:#59c27a26;color:#8fe0a8}.v40-ver.med{background:#e9c84a22;color:#f0d77a}.v40-ver.mal{background:#e8604c26;color:#ff9a8a}
.v40-an p{margin:4px 0}.v40-an ul{margin:6px 0 0;padding-left:1.1em;font-size:.93em;opacity:.9}
.v40-noche{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;background:radial-gradient(ellipse at 50% 30%,#1d2a22 0%,#07090a 70%);color:#f2efe6;text-align:center;padding:24px max(16px,env(safe-area-inset-left,0px));animation:v40in .5s both}
.v40-noche.fuera{animation:v40out .45s both}
@keyframes v40in{from{opacity:0}to{opacity:1}}@keyframes v40out{to{opacity:0;transform:scale(1.04)}}
.v40-luces{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 15% 0%,#fff6 0,transparent 30%),radial-gradient(circle at 85% 0%,#fff6 0,transparent 30%);animation:v40flash 1.6s ease-out both;mix-blend-mode:screen}
@keyframes v40flash{0%{opacity:0}20%{opacity:1}35%{opacity:.3}50%{opacity:.9}100%{opacity:.25}}
.v40-c{position:relative;max-width:640px;display:grid;gap:14px;justify-items:center}
.v40-sup{letter-spacing:.4em;font-size:13px;opacity:.75;margin:0;animation:v40sube .6s .2s both}
.v40-noche h1{margin:0;font-size:clamp(40px,8vw,84px);line-height:1;font-weight:900;letter-spacing:.02em;animation:v40golpe .7s .35s both;text-shadow:0 0 40px #e9c84a66}
@keyframes v40golpe{0%{opacity:0;transform:scale(1.6)}60%{opacity:1;transform:scale(.96)}100%{transform:scale(1)}}
@keyframes v40sube{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.v40-esc{display:flex;align-items:center;gap:22px;animation:v40sube .6s .8s both}.v40-esc span{font-weight:800;opacity:.7}
.v40-t{margin:0;opacity:.85;animation:v40sube .6s 1s both}.v40-l{margin:0;font-size:18px;max-width:34ch;animation:v40sube .6s 1.2s both}
.v40-noche .btn{animation:v40sube .6s 1.6s both}
@media (prefers-reduced-motion:reduce){.v40-noche *,.v40-noche{animation:none!important}}
`;
try{if(typeof document!=='undefined'&&document.createElement){const st=document.createElement('style');st.textContent=css;const pa=document.head||document.documentElement;if(pa&&pa.appendChild)pa.appendChild(st);}}catch(e){}
})();
