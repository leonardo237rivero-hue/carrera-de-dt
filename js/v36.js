// v36 — Problemas tácticos más claros y "Salir a la cancha" a la vista (playtest 103–113 y feedback del 3/12).
//  1. Primero se lee la jugada (qué pasa, dónde mirar, la pista) y recién después aparecen las órdenes.
//  2. Cada orden muestra el riesgo en palabras y una barra de probabilidad, no solo porcentajes.
//  3. La ejecución se cuenta paso a paso: flechas de los que se mueven, el recorrido de la pelota y un relato.
//  4. En la previa, el botón para salir a la cancha queda fijo abajo y grande.
(function(){
const esc=s=>escapeHTML(String(s??''));

/* ---------- 2. riesgo en palabras ---------- */
if(typeof numerosOrden==='function'){
 numerosOrden=function(sit,c,o){
  if(o.premio==null)return '';
  const q=ejecutor(c,o),p=clamp(.5+(q.rt-c.el.attrs[o.vs])/36,.2,.85),pc=Math.round(p*100);
  const r=o.riesgo||'bajo',costo=Math.round((o.costo||0)*100);
  const nivel={alto:t3('Riesgo alto','Risco alto','High risk'),medio:t3('Riesgo medio','Risco médio','Medium risk'),bajo:t3('Riesgo bajo','Risco baixo','Low risk')}[r];
  const que=t3(...(o.rn||RIESGO_SALIDA[r].n)).replace(/^[^:]+:\s*/,'');
  const chance=pc>=65?t3('Lo más probable es que salga','O mais provável é que saia','Likely to work'):pc>=45?t3('Puede salir o no','Pode sair ou não','Could go either way'):t3('Difícil que salga','Difícil sair','Unlikely to work');
  return `<span class="v17-nums v36-nums"><span class="v36-prob"><span class="v36-barra"><i style="width:${pc}%"></i></span><b>${pc}%</b> <small>${chance} · ${t3('lo ejecuta','executa','executed by')} ${esc(apellido(q.nom)||q.rol)}</small></span><span class="v36-tag ${r}">${nivel}: ${esc(que)}${costo?` · ${t3('si sale mal','se der errado','if it goes wrong')} −${costo}%`:''}</span></span>`;
 };
}

/* ---------- 1. leer antes de elegir ---------- */
if(typeof abrirSituacion==='function'){
 const _abr=abrirSituacion;
 abrirSituacion=function(jor,rival,sit){
  const r=_abr.apply(this,arguments);
  try{
   if(tmp.labActivo)return r;
   const caja=document.getElementById('v16-sit'),cuerpo=document.getElementById('v16-cuerpo'),der=caja&&caja.querySelector('.v16-der');
   if(!cuerpo||!der||der.querySelector('.v36-leer'))return r;
   let nom='';try{nom=(sit.A&&typeof nombreArquetipo==='function')?nombreArquetipo(sit.A):(sit.nombreA||(sit.n?t3(...[].concat(sit.n)):''));}catch(e){nom=sit.nombreA||'';}
   const pista=sit.pista?t3(...sit.pista):'';
   const ocultos=[cuerpo,...der.querySelectorAll('.v29-ayu,.v16-pista')];
   ocultos.forEach(e=>e.hidden=true);
   const cancha=document.getElementById('v16-cancha');if(cancha)cancha.classList.add('v36-leyendo');
   const rel=der.querySelector('.v16-relato');
   (rel||der.firstElementChild).insertAdjacentHTML('afterend',`<div class="v36-leer"><p class="v36-paso">${t3('PASO 1 · LEÉ LA JUGADA','PASSO 1 · LEIA O LANCE','STEP 1 · READ THE PLAY')}</p>
    <ul><li>${t3('Tus fichas son las de tus colores y atacás hacia arriba.','Suas fichas têm suas cores e você ataca para cima.','Your pieces wear your colours; you attack upwards.')}</li>
     ${nom?`<li>${t3('El problema','O problema','The problem')}: <b>${esc(nom)}</b>.</li>`:''}
     <li>${t3('Las fichas que laten son las que importan: mirá dónde están, cuántos son y qué espacio queda libre.','As fichas que pulsam são as que importam.','The pulsing pieces matter: where they are, how many, what space is free.')}</li>
     ${pista?`<li class="v36-pista">${t3('Pista','Dica','Hint')}: ${esc(pista)}</li>`:''}</ul>
    <button class="btn" id="v36-ver">${t3('Ya la leí · ¿qué gritás? →','Já li · o que você grita? →','Got it · what do you shout? →')}</button></div>`);
   document.getElementById('v36-ver').onclick=()=>{
    const l=der.querySelector('.v36-leer');if(l)l.remove();
    ocultos.forEach(e=>{e.hidden=false;e.classList.add('v36-aparece');});
    der.querySelectorAll('.v16-pista').forEach(e=>e.hidden=true);
    if(cancha)cancha.classList.remove('v36-leyendo');
    const b=cuerpo.querySelector('.card');if(b)b.focus();
   };
   document.getElementById('v36-ver').focus();
  }catch(e){}
  return r;
 };
}

/* ---------- 3. la ejecución, contada ---------- */
if(typeof elegirSituacion==='function'){
 const _el=elegirSituacion;
 elegirSituacion=function(k){
  const X=tmp.sit;if(!X||X.res)return _el.apply(this,arguments);
  const cancha=document.getElementById('v16-cancha');
  const antes={};if(cancha)cancha.querySelectorAll('.tk.mi[data-i]').forEach(e=>{antes[e.dataset.i]=[parseFloat(e.style.left),parseFloat(e.style.bottom)];});
  const pel0=cancha&&cancha.querySelector('.pel')?[parseFloat(cancha.querySelector('.pel').style.left),parseFloat(cancha.querySelector('.pel').style.bottom)]:null;
  const r=_el.apply(this,arguments);
  try{
   const R=X.res;if(!R||!cancha)return r;
   const mv=R.op.mv||{},flechas=Object.entries(mv).map(([i,xy])=>antes[i]?[antes[i],xy]:null).filter(Boolean);
   const camino=[pel0].concat(R.op.b||[]).filter(Boolean);
   const Y=v=>100-v;
   const svg=`<svg class="v36-trazo" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <defs><marker id="v36-pt" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0L6,3L0,6z" fill="#fff"/></marker></defs>
    ${flechas.map(([a,b])=>`<line class="v36-mov" x1="${a[0]}" y1="${Y(a[1])}" x2="${b[0]}" y2="${Y(b[1])}" marker-end="url(#v36-pt)"/>`).join('')}
    ${camino.length>1?`<polyline class="v36-pelota ${R.sale?'ok':'mal'}" points="${camino.map(p=>p[0]+','+Y(p[1])).join(' ')}" style="--d:${camino.length*0.62}s"/>`:''}</svg>`;
   cancha.insertAdjacentHTML('beforeend',svg);
   const op=R.op,txt=t3(...op.t),n=flechas.length;
   const pasos=[t3(`Gritás: «${txt}»`,`Você grita: «${txt}»`,`You shout: «${txt}»`),
    n?t3(`Se mueven ${n} jugador${n>1?'es':''} (flechas blancas).`,`Movem-se ${n} jogadores.`,`${n} player${n>1?'s':''} move (white arrows).`):t3('El equipo mantiene las posiciones.','O time mantém as posições.','The team holds position.'),
    t3('La pelota sigue la línea punteada…','A bola segue a linha pontilhada…','The ball follows the dotted line…')];
   const izq=cancha.parentElement;
   izq.querySelector('.v36-relato')?.remove();
   izq.insertAdjacentHTML('beforeend',`<ol class="v36-relato">${pasos.map((p,i)=>`<li style="--k:${i}">${esc(p)}</li>`).join('')}</ol>`);
  }catch(e){}
  return r;
 };
}

/* ---------- 4. salir a la cancha, a la vista ---------- */
const css=`
.v36-nums{display:flex;flex-direction:column;gap:4px;margin-top:.35em}
.v36-prob{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.v36-prob small{opacity:.85}
.v36-barra{display:inline-block;width:90px;height:7px;border-radius:4px;background:#ffffff22;overflow:hidden}
.v36-barra i{display:block;height:100%;background:linear-gradient(90deg,#c9a227,#59c27a)}
.v36-tag{font-size:.84em;padding:.15em .5em;border-radius:6px;align-self:flex-start}
.v36-tag.bajo{background:#59c27a22;color:#8fe0a8}.v36-tag.medio{background:#e9c84a22;color:#f0d77a}.v36-tag.alto{background:#e8604c26;color:#ff9a8a}
.v36-leer{border-left:3px solid var(--ambar,#e9c84a);padding:.6em .9em;margin:.6em 0;background:#ffffff08;border-radius:0 10px 10px 0;animation:v31fade .45s both}
.v36-leer ul{margin:.4em 0 .8em 1.1em;padding:0}.v36-leer li{margin:.3em 0}
.v36-paso{font-size:.72em;letter-spacing:.14em;font-weight:800;opacity:.75;margin:0}
.v36-pista{opacity:.9;font-style:italic}
.v36-aparece{animation:v31fade .45s both}
#v16-cancha.v36-leyendo .tk:not(.ctx){animation:v36late 1.1s ease-in-out infinite}
#v16-cancha.v36-leyendo .tk.ctx{opacity:.35}
@keyframes v36late{0%,100%{transform:scale(1);box-shadow:0 0 0 0 #fff0}50%{transform:scale(1.22);box-shadow:0 0 0 5px #ffffff40}}
.v36-trazo{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
.v36-mov{stroke:#fff;stroke-width:2.5;stroke-dasharray:6 4;opacity:.95;vector-effect:non-scaling-stroke}
.v36-pelota{fill:none;stroke-width:3.5;stroke-dasharray:8 5;vector-effect:non-scaling-stroke;stroke-dashoffset:200;animation:v36traza var(--d,2s) linear forwards}
.v36-pelota.ok{stroke:#e9c84a}.v36-pelota.mal{stroke:#ff8a7a}
@keyframes v36traza{from{stroke-dashoffset:200}to{stroke-dashoffset:0}}
.v36-relato{margin:.6em 0 0 1.2em;padding:0;font-size:.9em}
.v36-relato li{opacity:0;animation:v31fade .4s both;animation-delay:calc(var(--k) * .6s)}
#s-partido > .acciones{position:sticky;bottom:0;z-index:20;margin:0 calc(-1 * max(16px,env(safe-area-inset-left,0px)));padding:14px max(16px,env(safe-area-inset-left,0px)) calc(14px + env(safe-area-inset-bottom,0px));background:linear-gradient(180deg,rgba(8,11,12,0),rgba(8,11,12,.92) 35%);display:flex;justify-content:center;gap:12px;flex-wrap:wrap}
#s-partido > .acciones .btn:not(.sec){font-size:1.15em;padding:.85em 2em;box-shadow:0 8px 24px #0009}
`;
try{if(typeof document!=='undefined'&&document.createElement){const st=document.createElement('style');st.textContent=css;const pa=document.head||document.documentElement;if(pa&&pa.appendChild)pa.appendChild(st);}}catch(e){}
})();
