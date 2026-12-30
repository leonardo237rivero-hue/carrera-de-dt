// Playtest local. Guardar sólo campos explícitos, nunca el estado del juego ni el dictado.
(()=>{
'use strict';
if(typeof document==='undefined'||!document.addEventListener||!document.body||!window.addEventListener)return;
const prefijo='cdt:playtest:1:', id=globalThis.crypto?.randomUUID?.()||Date.now()+'-'+performance.now();
const sesion={id,version:VERSION_JUEGO,inicio:new Date().toISOString(),pantallas:[],abandono:null,
  primeraPelotaMs:null,decisiones:[],charlas:[],bloque:{}};
let previo=performance.now(),visible=!document.hidden,activo=0,actual=null,fin=false;
function leer(){
  try{return Object.keys(localStorage).filter(k=>k.startsWith(prefijo)).sort().flatMap(k=>{
    try{return [JSON.parse(localStorage.getItem(k))]}catch{return []}
  }).filter(x=>x?.id).sort((a,b)=>a.inicio.localeCompare(b.inicio))}catch{return []}
}
function guardar(){
  try{localStorage.setItem(prefijo+id,JSON.stringify(sesion))}
  catch{} // Sin almacenamiento, la sesión actual sigue siendo exportable.
}
for(const s of leer().slice(0,-49))try{localStorage.removeItem(prefijo+s.id)}catch{}
function medir(){
  const ahora=performance.now(),dt=visible?ahora-previo:0;
  previo=ahora;activo+=dt;
  if(actual)actual.ms+=dt;
  const raiz=document.querySelector('section.on[id^="s-"]');
  if(!raiz)return;
  const nombre=document.querySelector('#v16-sit')?'problema':raiz.id.slice(2)+(raiz.dataset.fase?'/'+raiz.dataset.fase:'');
  if(actual?.nombre!==nombre){
    actual={nombre,ms:0};sesion.pantallas.push(actual);guardar()
  }
  if(sesion.primeraPelotaMs===null && (nombre==='problema'||[...raiz.querySelectorAll('#tkMin,#vvMin')].some(el=>parseInt(el.textContent,10)>0))){
    sesion.primeraPelotaMs=Math.round(activo);guardar()
  }
}
function exportar(){
  medir();guardar();
  const sesiones=leer().filter(x=>x.id!==id);sesiones.push(sesion);
  const a=document.createElement('a');
  a.download='playtest-'+Date.now()+'.json';
  a.href=URL.createObjectURL(new Blob([JSON.stringify({formato:1,sesiones},null,2)],{type:'application/json'}));
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function ajustes(){
  const panel=document.querySelector('.noche-ajustes .noche-panel');
  if(!panel||panel.querySelector('#exportar-playtest'))return;
  const b=document.createElement('button');b.type='button';b.id='exportar-playtest';
  b.textContent=t3('Exportar playtest · JSON','Exportar teste · JSON','Export playtest · JSON');
  b.style.cssText='width:100%;background:none;color:#d4c49c;border:none;padding:12px;cursor:pointer';
  b.onclick=exportar;panel.append(b)
}
function actualizar(){medir();ajustes()}
actualizar();
const obs=new MutationObserver(actualizar);
for(const el of document.querySelectorAll('section[id^="s-"]'))obs.observe(el,{attributes:true,attributeFilter:['class','data-fase']});
obs.observe(document.body,{childList:true});
setInterval(()=>{if(visible&&!fin){actualizar();guardar()}},5000);
const pelota=setInterval(()=>{if(visible&&!fin)medir();if(sesion.primeraPelotaMs!==null)clearInterval(pelota)},250);
document.addEventListener('visibilitychange',()=>{medir();visible=!document.hidden;guardar()});
window.addEventListener('pagehide',e=>{medir();visible=false;fin=!e.persisted;sesion.abandono=fin?actual?.nombre:null;guardar()});
window.addEventListener('pageshow',()=>{previo=performance.now();visible=!document.hidden;fin=false;sesion.abandono=null;actualizar()});
document.addEventListener('planilla:tachado',({detail:d})=>{
  const x=tmp.sit;
  if(!x?.res||d.key!==x.planilla?.key)return;
  sesion.decisiones.push({renglon:d.key,fase:d.fase,lectura:d.lectura,salio:!!x.res.sale});
  guardar()
});
document.addEventListener('vivo:bloque',({detail:d})=>{
  const k=d.origen==='voz'&&escrito?'escrito':['voz','inclinar','boton','tecla'].includes(d.origen)?d.origen:'otro';
  sesion.bloque[k]=(sesion.bloque[k]||0)+1;guardar()
});
let escrito=false;
if(typeof gritoEscrito==='function') {
  const original=gritoEscrito;
  gritoEscrito=function(){escrito=true;try{return original()}finally{escrito=false}};
}
const dictados=new WeakSet(), voces=new Set();
document.addEventListener('input',e=>{
  if(!e.target.value){dictados.delete(e.target);voces.delete(e.target.id)}
  else if(!e.isTrusted&&document.querySelector('.v30-rec')){dictados.add(e.target);voces.add(e.target.id)}
},true);
function charla(tipo,el,texto,ev){
  if(!texto?.trim())return;
  const frases=texto.split(/(?<=[.!?;])\s+|\n+/).filter(s=>s.trim()).length;
  sesion.charlas.push({tipo,modo:(dictados.has(el)||voces.has('presentacion-dt')&&tipo==='presentacion')?'voz':'escrita',frases,
    nota:ev?.nota??null,veredicto:ev?.veredicto??null});
  if(tipo==='presentacion')voces.delete('presentacion-dt');guardar()
}
// Leer únicamente confirmaciones. Los ensayos y las revisiones no cuentan.
function observar(fn,antes){
  return function(...args){
    let despues;
    try{despues=antes(...args)}catch{}
    const resultado=fn.apply(this,args);
    try{despues?.()}catch{}
    return resultado
  }
}
if(typeof aplicarCharlaPropia==='function')aplicarCharlaPropia=observar(aplicarCharlaPropia,A=>{
  const campo=document.getElementById('discurso-libre');
  if(!A.aplicada)return ()=>{if(A.aplicada)charla(A.intermedio?'entretiempo':'arenga',campo,A.borrador,A.eval)}
});
for(const [metodo,tipo,campo] of [['ideaEntrevista','entrevista','v14-porque'],['responderPrensa','prensa','discurso-libre'],['responderCapitan','presentacion','presentacion-dt']]){
  if(typeof window[metodo]!=='function')continue;
  window[metodo]=observar(window[metodo],()=>{
    const el=document.getElementById(campo);
    const texto=tipo==='presentacion'?tmp.pres?.texto:el?.value;
    const n=S.diarioDT?.length;
    return ()=>{if(tipo!=='prensa'||S.diarioDT?.length!==n)charla(tipo,el,texto)}
  })
}
})();
