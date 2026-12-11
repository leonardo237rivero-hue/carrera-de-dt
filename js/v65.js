// v65 — Carrera rápida (Leo 10/12: «se parece a un Football Manager con diapositivas; rápida por defecto,
// pero sin perder los diferenciales»). Primer paso: la idea táctica.
// Antes: 6 pasos (sistema + 4 momentos + resumen). Ahora, por defecto, elegís 1 de 4 estilos ya armados.
// Se conserva lo que distingue al juego: cada estilo muestra en vivo cuánto encaja con el club que te entrevista
// (la misma cuenta que decide si te contratan), la cancha se mueve con el estilo elegido, y «Ajustar paso a paso»
// abre la guía completa de antes. No cambia el motor: un estilo es sólo un sistema + los cuatro momentos.
(function(){
if(typeof document==='undefined'||typeof pintarIdea!=='function'||typeof encajeADN!=='function')return;
const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'');
const ESTILOS=[
 {id:'protagonista',n:['Protagonista','Protagonista','Front-foot'],d:['La pelota es nuestra: presión arriba y ataque elaborado.','A bola é nossa: pressão alta e ataque elaborado.','The ball is ours: press high, build patiently.'],
  f:'4-3-3',m:{ofe:'posicional',def:'alto',tdef:'presion',tofe:'pausa'}},
 {id:'vertigo',n:['Presión y vértigo','Pressão e vertigem','Press and strike'],d:['Robar arriba y llegar en tres pases.','Roubar em cima e chegar em três passes.','Win it high and score in three passes.'],
  f:'4-2-3-1',m:{ofe:'directo',def:'alto',tdef:'presion',tofe:'contra'}},
 {id:'equilibrio',n:['Equilibrio','Equilíbrio','Balance'],d:['Bloque medio, control del partido y paciencia.','Bloco médio, controle e paciência.','Mid block, control and patience.'],
  f:'4-2-3-1',m:{ofe:'posicional',def:'medio',tdef:'repliegue',tofe:'pausa'}},
 {id:'contra',n:['Bloque y contra','Bloco e contra-ataque','Block and counter'],d:['Juntos atrás y salir rápido al espacio.','Juntos atrás e sair rápido.','Compact at the back, break into space.'],
  f:'4-4-2',m:{ofe:'directo',def:'bajo',tdef:'repliegue',tofe:'contra'}}
];
const iguales=(a,b)=>['ofe','def','tdef','tofe'].every(k=>a&&b&&a[k]===b[k]);
function activo(){return !!(S.candidatura&&!tmp.ajusteManual65&&S.carreraCompleta!==true);}
function fit(e){
 try{const c=S.candidatura,o=S.ofertas[c.i];const r=encajeADN(e.m,tmp.arq,c.compromiso,o.club,o.div,c.porque);
  return {pct:Math.round(r.v*100),pide:Math.round(umbralClub(o)*100),club:o.club.n};}catch(err){return null;}
}
function panel(){
 const root=document.getElementById('s-idea');if(!root)return;
 root.classList.toggle('v65-rapida',activo());
 root.querySelector('.v65-estilos')?.remove();
 if(!activo())return;
 const grid=root.querySelector('.v14-idea'),izq=grid&&grid.firstElementChild;if(!izq)return;
 const actual=ESTILOS.find(e=>e.id===tmp.estilo65&&e.f===tmp.f&&iguales(e.m,tmp.m)); // nada preelegido
 const cards=ESTILOS.map(e=>{const f=fit(e),ok=f&&f.pct>=f.pide;
  return `<button class="card v65-est ${actual===e?'sel':''}" onclick="elegirEstilo65('${e.id}')" aria-pressed="${actual===e}">
   <b>${esc(t3(...e.n))}</b><span class="v65-f">${esc(e.f)}</span><small>${esc(t3(...e.d))}</small>
   ${f?`<span class="v65-barra ${ok?'ok':'no'}"><i style="width:${Math.max(4,f.pct)}%"></i><s style="left:${f.pide}%"></s></span><em>${f.pct}% ${t3('con','com','with')} ${esc(f.club)}</em>`:''}</button>`;}).join('');
 izq.insertAdjacentHTML('afterbegin',`<div class="v65-estilos"><h3 class="v43-tit">${t3('¿Cómo juega tu equipo?','Como seu time joga?','How does your team play?')}</h3>
  <p class="v43-sub">${t3('Elegí un estilo. La barra dice cuánto encaja con el club.','Escolha um estilo. A barra mostra o encaixe com o clube.','Pick a style. The bar shows how well it fits the club.')}</p>
  <div class="v65-grid">${cards}</div>
  <div class="v43-nav"><button class="btn" ${actual?'':'disabled'} onclick="confirmarIdea()">${t3('Presentar propuesta','Apresentar proposta','Submit proposal')}</button>
  <button class="btn sec" onclick="tmp.ajusteManual65=true;tmp.pasoIdea=0;pintarIdea()">${t3('Ajustar paso a paso','Ajustar passo a passo','Fine-tune step by step')}</button></div></div>`);
}
window.elegirEstilo65=function(id){
 const e=ESTILOS.find(x=>x.id===id);if(!e)return;
 tmp.estilo65=e.id;tmp.f=e.f;tmp.m=Object.assign({},e.m);if(typeof estiloDeModelo==='function')tmp.e=estiloDeModelo(tmp.m);tmp.faseIdea='ofe';
 pintarIdea();
};
const _pi=pintarIdea;
pintarIdea=function(){
 // al entrar a una entrevista nueva, la carrera rápida arranca sin estilo marcado
 const clave=S.candidatura?S.candidatura.club+'|'+S.candidatura.i:'';
 if(clave&&tmp.clave65!==clave){tmp.clave65=clave;tmp.ajusteManual65=false;tmp.estilo65=null;}
 const r=_pi.apply(this,arguments);try{panel();}catch(e){}return r;
};
const css=`
#s-idea.v65-rapida .v43-cab,#s-idea.v65-rapida .v14-idea>:first-child>:not(.v65-estilos),#s-idea.v65-rapida #v14-fases,#s-idea.v65-rapida>.acciones{display:none!important}
.v65-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:12px 0}
.v65-est{display:flex;flex-direction:column;gap:4px;text-align:left;padding:12px 14px;min-height:118px;transition:transform .2s,border-color .2s}
.v65-est b{font-size:16px}.v65-est small{opacity:.85;line-height:1.35}
.v65-est .v65-f{font-size:12px;letter-spacing:.08em;color:var(--ambar,#d0ad64)}
.v65-est.sel{border-color:var(--ambar,#d0ad64);transform:translateY(-2px);box-shadow:0 6px 18px #0006}
.v65-est em{font-style:normal;font-size:12px;opacity:.8}
.v65-barra{position:relative;display:block;height:6px;border-radius:999px;background:#ffffff1a;margin-top:6px}
.v65-barra i{position:absolute;inset:0 auto 0 0;border-radius:999px;animation:v65b .8s both}
.v65-barra.ok i{background:#59c27a}.v65-barra.no i{background:#e8604c}
.v65-barra s{position:absolute;top:-4px;bottom:-4px;width:2px;background:var(--ambar,#d0ad64)}
@keyframes v65b{from{width:0}}
@media(max-width:640px){.v65-grid{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.v65-barra i,.v65-est{animation:none;transition:none}}`;
try{const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);}catch(e){}
})();
