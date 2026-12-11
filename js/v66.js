// v66 — Carrera rápida durante la temporada (Leo 10/12: lo más pesado son los problemas tácticos y las tensiones).
//  · Problemas tácticos: desde el segundo problema, «Leé la jugada» y «¿Qué gritás?» quedan en un solo paso:
//    la cancha ya dibuja la jugada, la pista de lectura queda en una línea arriba de las órdenes y se elige directo.
//    El primer problema se sigue explicando completo, porque enseña a leer (lo que distingue al juego).
//  · Tensiones: las tres viñetas pasan rápido y las opciones aparecen enseguida (1,6 s en vez de 3,8 s).
// Con «Carrera completa» (S.carreraCompleta) todo queda como antes. No cambia efectos ni probabilidades.
(function(){
if(typeof document==='undefined'||typeof MutationObserver==='undefined')return;
const rapida=()=>{try{return S.carreraCompleta!==true;}catch(e){return true;}};
const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'');

// ---------- problemas tácticos en un paso ----------
let pista='';
new MutationObserver(()=>{
 if(!rapida())return;
 const r=document.getElementById('v16-sit');if(!r)return;
 const ver=r.querySelector('#v36-ver');
 if(ver&&!ver.dataset.v66){
  let vistas=1;try{vistas=S.sitVistas56||1;}catch(e){}
  if(vistas<=1)return;                                   // el primero, completo
  ver.dataset.v66='1';
  pista=(r.querySelector('.v36-pista')||{}).textContent||'';
  setTimeout(()=>{try{ver.click();}catch(e){}},30);
  return;
 }
 if(pista&&!r.querySelector('#v36-ver')&&!r.querySelector('.v66-pista')){
  const ancla=r.querySelector('h3,h2');
  if(ancla){ancla.insertAdjacentHTML('afterend',`<p class="v66-pista">${esc(pista.trim())}</p>`);pista='';}
 }
}).observe(document.body,{childList:true,subtree:true});

// ---------- tensiones más ágiles ----------
if(typeof abrirTension==='function'){
 const _at=abrirTension;
 abrirTension=function(){
  const r=_at.apply(this,arguments);
  if(rapida())setTimeout(()=>{try{const t=document.querySelector('#v28-cuerpo .v48-tira');if(t)t.click();}catch(e){}},1600);
  return r;
 };
}
const css=`.v66-pista{margin:.2em 0 .6em;font-size:.9em;opacity:.85;border-left:3px solid var(--ambar,#d0ad64);padding-left:.6em}`;
try{const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);}catch(e){}
})();
