// v53 — Dos arreglos del recorrido de creación del DT (reportados por Leo en tablet, 5/12).
//  1. Nada aparece elegido de antemano: la edad, el pasado, el club soñado y la duración se marcan
//     recién cuando los tocás, y "Siguiente" se habilita después de elegir. (Antes "33 a 42 años"
//     ya aparecía marcado porque es el valor por defecto.)
//  2. La foto de fondo ya no cambia de escala al tocar una opción: ocupa la pantalla fija en lugar de
//     estirarse con el alto del contenido (al elegir, la ficha de la derecha cambia de alto y la foto
//     se reescalaba).
(function(){
if(typeof pintarIdentidad!=='function')return;
const CAMPO={1:'rango',2:'origen',3:'hincha',4:'modo'};
function elegidos(){tmp.e32=tmp.e32||{};return tmp.e32;}

if(typeof elegirDT32==='function'){
 const _el=elegirDT32;
 window.elegirDT32=elegirDT32=function(campo,val){elegidos()[campo]=true;return _el.apply(this,arguments);};
}
// cada carrera nueva arranca sin elecciones
if(typeof identidad==='function'){const _id=identidad;identidad=function(){try{if(!tmp.p32)tmp.e32={};}catch(e){}return _id.apply(this,arguments);};}
if(typeof ir==='function'){const _ir=ir;ir=function(p){if(p==='portada'&&typeof tmp!=='undefined'&&tmp)tmp.e32={};return _ir.apply(this,arguments);};}

const _pi=pintarIdentidad;
pintarIdentidad=function(){
 const r=_pi.apply(this,arguments);
 try{
  const root=document.getElementById('s-identidad'),P=tmp.p32||0,campo=CAMPO[P];
  if(!root||!campo)return r;
  if(elegidos()[campo])return r;
  root.querySelectorAll('.v32-carta.sel,.v32-club.sel').forEach(b=>b.classList.remove('sel'));
  const sig=[...root.querySelectorAll('.v32-acc .btn:not(.sec)')][0];
  if(sig){sig.disabled=true;sig.title=t3('Elegí una opción','Escolha uma opção','Choose an option');}
  if(!root.querySelector('.v53-elegi')){const q=root.querySelector('.v32-sub');if(q)q.insertAdjacentHTML('afterend',`<p class="v53-elegi">${t3('Tocá una opción para seguir.','Toque uma opção para seguir.','Tap an option to continue.')}</p>`);}
 }catch(e){}
 return r;
};

/* ---------- 3. penales: datos para la animación de cada tiro (la dibuja Codex) ---------- */
// Cada tiro de la tanda queda descripto en el DOM para que la animación sepa qué pasó:
//   .pn-tiro[data-lado=yo|el][data-res=gol|atajada|afuera|palo][data-dir=izq|centro|der][data-n=índice]
// y la pausa entre tiros pasa de 1,1 s a 2,4 s para que la jugada se vea (movimiento reducido: igual que antes).
if(typeof pintarPenales==='function'){
 const _pp=pintarPenales;
 pintarPenales=function(){
  const r=_pp.apply(this,arguments);
  try{
   const P=tmp.vivo&&tmp.vivo.pen,u=P&&P.tiros&&P.tiros[P.tiros.length-1],el=document.querySelector('#vvPanel .pn-tiro');
   if(el&&u&&P.fase==='tanda'){
    if(!u.res){const t=String(u.txt||'').toUpperCase();u.res=u.ok?'gol':/PALO|TRAVE|POST/.test(t)?'palo':/AFUERA|FORA|WIDE|MISSED/.test(t)?'afuera':'atajada';
     let h=7;for(const ch of (u.nom||'')+P.tiros.length)h=(h*31+ch.charCodeAt(0))>>>0;u.dir=['izq','centro','der'][h%3];if(u.dir==='centro'&&u.res==='palo')u.dir='der';}
    Object.assign(el.dataset,{lado:u.l,res:u.res,dir:u.dir,n:String(P.tiros.length)});
   }
  }catch(e){}
  return r;
 };
}
if(typeof seguirTanda==='function'){
 const _st=seguirTanda;
 seguirTanda=function(){
  const V=tmp.vivo,reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!V||!V.pen||V.rapido||reduce)return _st.apply(this,arguments);
  const st=window.setTimeout;
  window.setTimeout=function(fn,ms){if(fn===seguirTanda&&ms===1100)ms=2400;return st.call(window,fn,ms);};
  try{return _st.apply(this,arguments);}finally{window.setTimeout=st;}
 };
}

const css=`
body.noche-inmersiva main>section.on::before{position:fixed}
.v53-elegi{font-size:12px;letter-spacing:.06em;opacity:.65;margin:-4px 0 10px}
`;
try{if(typeof document!=='undefined'&&document.createElement){const st=document.createElement('style');st.textContent=css;const pa=document.head||document.documentElement;if(pa&&pa.appendChild)pa.appendChild(st);}}catch(e){}
})();
