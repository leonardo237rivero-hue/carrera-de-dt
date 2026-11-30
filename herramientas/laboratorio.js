// Laboratorio de los 110 problemas (solo en la página de prueba).
// Lista cada problema del juego por familia, lo abre en la cancha real y guarda cómo se sintió.
(function(){
const LAB_KEY='cdt-lab-110';
const FAMILIAS=[
 {k:'salida',n:'Salida',gen:(c,k)=>generarSalida(c,k)},
 {k:'presion',n:'Presión',gen:(c,k)=>generarPresion(c,k)},
 {k:'defensa',n:'Defensa organizada',gen:(c,k)=>generarDefensa(c,k)},
 {k:'progresion',n:'Progresión',gen:(c,k)=>generarProgresion(c,k),casos:()=>CASOS_PROGRESION,arq:'arquetipoProgresion'},
 {k:'finalizacion',n:'Finalización',gen:(c,k)=>generarFinalizacion(c,k),casos:()=>CASOS_FINALIZACION,arq:'arquetipoFinalizacion'},
 {k:'recuperar',n:'Transición al recuperar',gen:(c,k)=>generarRecuperar(c,k),casos:()=>CASOS_RECUPERAR,arq:'arquetipoTransicion'},
 {k:'perder',n:'Transición al perder',gen:(c,k)=>generarPerder(c,k),casos:()=>CASOS_PERDER,arq:'arquetipoTransicion'},
 {k:'parada',n:'Pelota parada',gen:(c,k)=>generarParada(c,k),casos:()=>CASOS_PARADA,arq:'arquetipoParada'}];
function notas(){try{return JSON.parse(localStorage.getItem(LAB_KEY)||'{}');}catch(e){return {};}}
function guardar(n){try{localStorage.setItem(LAB_KEY,JSON.stringify(n));}catch(e){}}
let CATALOGO=null;
function contextoBase(rv){const c=contextoSituacion(rv);return c;}
// recorre contextos variados y se queda con un ejemplo de cada problema
function armarCatalogo(c0){
 const out={};FAMILIAS.forEach(F=>out[F.k]={F,items:[]});
 const FS=['4-3-3','4-2-3-1','4-4-2','3-5-2 / 5-3-2','3-4-3','5-4-1'];
 let r=12345;const rnd=n=>{r=(r*1103515245+12345)>>>0;return r%n;};
 const mod=()=>({ofe:['posicional','directo'][rnd(2)],def:['alto','medio','bajo'][rnd(3)],tdef:['presion','repliegue'][rnd(2)],tofe:['pausa','contra'][rnd(2)]});
 const vistos={};
 for(let i=0;i<45000;i++){
  const F=FAMILIAS[i%3];if(F.casos)continue;
  const ea=[50,55,60,66][rnd(4)];
  const ya=[50,56,62,68][rnd(4)];const c={yo:{f:FS[rnd(5)],attrs:[ya,ya,ya,ya],once:c0.yo.once,m:mod()},el:{club:{n:c0.el.club.n+' '+rnd(9)},f:FS[rnd(6)],attrs:[ea,[48,58,66][rnd(3)],ea,ea],m:mod()},crack:c0.crack};
  const s=F.gen(c,'lab|'+i);if(!s)continue;const nom=nombreArquetipo(s.A);
  if(!vistos[F.k+nom]){vistos[F.k+nom]=1;out[F.k].items.push({id:F.k+'|'+nom,nom,c,clave:'lab|'+i});}
 }
 // las familias con casos fijos se listan completas, en el orden del mazo
 FAMILIAS.filter(F=>F.casos).forEach(F=>{F.casos().forEach((k,i)=>out[F.k].items.push({id:F.k+'|'+i,nom:t3(...k[0])+' — '+t3(...k[1]).replace(/\.$/,''),caso:i,c:c0,clave:'lab|'+F.k+'|'+i}));});
 return out;
}
function generarForzado(F,it){
 if(it.caso==null)return F.gen(it.c,it.clave);
 const orig=window[F.arq]||globalThis[F.arq];
 const forzar=function(){const A=orig.apply(this,arguments);return Object.assign({},A,{caso:it.caso});};
 try{eval(F.arq+'=forzar');return F.gen(it.c,it.clave);}finally{eval(F.arq+'=orig');}
}
function asegurarTemporada(){
 if(S&&S.temp&&S.temp.jornadas&&S.club)return true;
 planDePrueba();elegirFoco('llegada');S.modelo=S.modelo||tmp.m;empezarTemporada();tmp.pausa=true;S.pant='laboratorio';return true;
}
window.abrirLaboratorio=function(){
 asegurarTemporada();tmp.pausa=true;S.pant='laboratorio';tmp.sit=null;document.querySelectorAll('#v16-sit').forEach(x=>x.remove());
 const TT=S.temp,jor=TT.jornadas.find(j=>j.t==='liga')||TT.jornadas[0],rv=rivalDeJornada(jor)||TT.equipos.find(e=>!e.yo);
 if(!CATALOGO)CATALOGO=armarCatalogo(contextoBase(rv));
 const N=notas(),total=FAMILIAS.reduce((a,F)=>a+CATALOGO[F.k].items.length,0),probados=Object.keys(N).length;
 document.querySelectorAll('#lab110').forEach(x=>x.remove());
 const d=document.createElement('div');d.id='lab110';d.className='v16-sit';
 d.innerHTML=`<div class="v16-panel cuaderno" role="dialog" aria-modal="true" style="max-width:980px"><div class="v16-der">
  <p class="etq">LABORATORIO · LOS ${total} PROBLEMAS DEL JUEGO</p>
  <h2 class="disp">${probados} de ${total} probados</h2>
  <p class="v14-nota">Tocá un problema para jugarlo en la cancha real. Al terminar, marcá cómo se sintió y anotá lo que haga falta. Todo queda guardado en este navegador.</p>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin:.4em 0 1em"><button class="btn" onclick="copiarNotasLab()">Copiar mis notas para Claude</button><button class="btn sec" onclick="document.getElementById('lab110').remove()">Cerrar</button></div>
  ${FAMILIAS.map(F=>{const L=CATALOGO[F.k].items;return `<details ${F.k==='salida'?'open':''} style="margin:.3em 0"><summary style="cursor:pointer;font-weight:700;padding:.35em 0">${F.n} · ${L.filter(it=>N[it.id]).length}/${L.length}</summary>
   <div style="display:grid;gap:6px;margin:.4em 0 .8em">${L.map((it,i)=>{const n=N[it.id];const mark=n?(n.sensacion==='bien'?'👍':n.sensacion==='raro'?'🤔':n.sensacion==='mal'?'👎':'·')+(n.lectura===1?' ✓':n.lectura===0?' ✗':n.lectura===.5?' ≈':''):'';
    return `<button class="card" style="text-align:left;display:flex;justify-content:space-between;gap:10px" onclick="jugarLab('${F.k}',${i})"><span>${escapeHTML(it.nom)}</span><span style="white-space:nowrap;opacity:.85">${mark}</span></button>`;}).join('')}</div></details>`;}).join('')}
 </div></div>`;
 document.body.appendChild(d);
};
window.jugarLab=function(fk,i){
 const F=FAMILIAS.find(x=>x.k===fk),it=CATALOGO[fk].items[i],TT=S.temp,jor=TT.jornadas.find(j=>j.t==='liga')||TT.jornadas[0],rv=rivalDeJornada(jor)||TT.equipos.find(e=>!e.yo);
 const s=generarForzado(F,it);if(!s)return;
 document.querySelectorAll('#lab110,#v16-sit').forEach(x=>x.remove());
 tmp.labActivo={fk,i,id:it.id};S.ultimaSituacion=null;
 abrirSituacion(Object.assign({},jor),rv,s,it.c,it.clave+'|'+Date.now());
};
// al cerrar un problema del laboratorio, no sigue la fecha: se pide la sensación y vuelve a la lista
const _cerrar=cerrarSituacion;
cerrarSituacion=function(){
 const L=tmp.labActivo;if(!L)return _cerrar();
 const X=tmp.sit;const lectura=X&&X.res?X.res.lectura:null;
 const caja=document.getElementById('v16-cuerpo');
 if(caja&&!caja.querySelector('#lab-sens')){
  caja.insertAdjacentHTML('beforeend',`<div id="lab-sens" style="margin-top:1em;padding:.8em;border:1px dashed currentColor;border-radius:8px"><b>¿Cómo se sintió este problema?</b>
   <div style="display:flex;gap:8px;flex-wrap:wrap;margin:.5em 0">${[['bien','👍 Bien'],['raro','🤔 Raro'],['mal','👎 No funciona']].map(([k,t])=>`<button class="tkv" onclick="labSensacion('${k}')">${t}</button>`).join('')}</div>
   <textarea id="lab-nota" rows="2" style="width:100%" placeholder="Nota (opcional): qué cambiarías, qué no se entiende, qué diría un DT"></textarea></div>`);
  const b=document.getElementById('v16-seguir');if(b)b.textContent='Guardar y volver al laboratorio';
  window.__labLectura=lectura;return;
 }
 labSensacion(null);
};
window.labSensacion=function(sens){
 const L=tmp.labActivo;if(!L)return;
 const N=notas(),prev=N[L.id]||{},nota=(document.getElementById('lab-nota')||{}).value||prev.nota||'';
 N[L.id]={fam:L.fk,nom:CATALOGO[L.fk].items[L.i].nom,sensacion:sens||prev.sensacion||null,nota:nota.trim(),lectura:window.__labLectura!=null?window.__labLectura:prev.lectura,cuando:new Date().toISOString().slice(0,10)};
 guardar(N);tmp.labActivo=null;tmp.sit=null;document.querySelectorAll('#v16-sit').forEach(x=>x.remove());abrirLaboratorio();
};
window.copiarNotasLab=function(){
 const N=notas(),txt=Object.values(N).map(n=>`[${n.fam}] ${n.nom} | ${n.sensacion||'-'} | lectura ${n.lectura===1?'buena':n.lectura===0?'trampa':n.lectura===.5?'media':'-'}${n.nota?' | '+n.nota:''}`).join('\n')||'Sin notas todavía.';
 const ok=()=>{const b=document.querySelector('#lab110 .btn');if(b)b.textContent='Copiado ✓';};
 try{navigator.clipboard.writeText(txt).then(ok,()=>prompt('Copiá tus notas:',txt));}catch(e){prompt('Copiá tus notas:',txt);}
};
window.catalogoLaboratorio=()=>CATALOGO;window.armarCatalogoLab=armarCatalogo;window.generarForzadoLab=generarForzado;window.FAMILIAS_LAB=FAMILIAS;
})();
