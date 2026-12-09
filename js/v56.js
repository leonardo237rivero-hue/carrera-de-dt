// v56 — Menos texto en los problemas tácticos (playtest 105 y la devolución de un jugador: «muy denso»).
//  · Las instrucciones de cómo leer la pizarra («Una jugada que…», «Pasá por cada orden…») se muestran
//    sólo en los dos primeros problemas; después ya las sabés.
//  · El perfil del DT rival queda en una línea (su etiqueta y la primera frase).
//  · La opinión del ayudante queda en su frase, sin el «es su opinión, la decisión es tuya».
(function(){
if(typeof document==='undefined'||typeof MutationObserver==='undefined')return;
function vistas(){try{return S.sitVistas56||0;}catch(e){return 0;}}
function recortar(root){
 if(!root||root.dataset.v56)return;root.dataset.v56='1';
 const novato=vistas()<2;
 if(!novato)root.querySelectorAll('.v30-ayuda,.v19-ayuda').forEach(p=>p.classList.add('v56-oculto'));
 const dt=root.querySelector('.v24-dt');
 if(dt){const b=dt.querySelector('b,strong');const txt=dt.textContent;const i=txt.indexOf('—');
  if(i>0){const resto=txt.slice(i+1).trim();const primera=(resto.split(/[:.]/)[0]||'').trim();
   dt.innerHTML=`${b?b.outerHTML:`<b>${escapeHTML(txt.slice(0,i).trim())}</b>`} — ${escapeHTML(primera)}.`;}}
 const ayu=root.querySelector('.v29-ayu');
 if(ayu){ayu.childNodes.forEach(n=>{if(n.nodeType===1&&/opini|decis|opinion|decision/i.test(n.textContent)&&!/«/.test(n.textContent))n.classList.add('v56-oculto');});
  ayu.querySelectorAll('span,small,em').forEach(n=>{if(/opini|decisi|opinion|decision/i.test(n.textContent))n.classList.add('v56-oculto');});}
}
const obs=new MutationObserver(()=>{const r=document.getElementById('v16-sit');if(r&&!r.dataset.v56){recortar(r);try{S.sitVistas56=vistas()+1;}catch(e){}}});
const arrancar=()=>{try{obs.observe(document.body,{childList:true,subtree:true});}catch(e){}};
if(document.body)arrancar();else document.addEventListener('DOMContentLoaded',arrancar);

const css=`.v56-oculto{display:none!important}`;
try{const st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);}catch(e){}
})();
