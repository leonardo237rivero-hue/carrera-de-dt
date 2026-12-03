// v32 — Creación del DT guiada (playtest 1/12, entradas 004–008).
// Antes era una sola pantalla con todo a la vez. Ahora es una pregunta por pantalla, con tarjetas grandes,
// con lo que cambia cada opción a la vista y una ficha que se arma al costado. Se saca el retrato genérico.
(function(){
if(typeof pintarIdentidad!=='function')return;
const css=`
.v32-paso{display:grid;grid-template-columns:minmax(0,1fr) 290px;gap:24px;align-items:start}
@media (max-width:860px){.v32-paso{grid-template-columns:1fr}.v32-ficha{order:-1}}
.v32-prog{display:flex;gap:6px;margin:.2em 0 1em}
.v32-prog i{flex:1;height:5px;border-radius:3px;background:#ffffff22}
.v32-prog i.ok{background:var(--ambar,#e9c84a)}.v32-prog i.on{background:linear-gradient(90deg,var(--ambar,#e9c84a),#ffffff55)}
.v32-q{font-size:clamp(1.6em,3.6vw,2.4em);line-height:1.1;margin:.1em 0 .25em}
.v32-sub{opacity:.85;max-width:60ch;margin:0 0 1em}
.v32-cartas{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}
.v32-carta{text-align:left;padding:1em 1.1em;border-radius:14px;border:1px solid #ffffff26;background:#ffffff0a;color:inherit;cursor:pointer;display:flex;flex-direction:column;gap:.45em;transition:transform .15s,border-color .15s,background .15s;animation:v31sube .5s both}
.v32-carta:nth-child(2){animation-delay:.07s}.v32-carta:nth-child(3){animation-delay:.14s}.v32-carta:nth-child(4){animation-delay:.21s}
.v32-carta:hover{transform:translateY(-2px);border-color:#ffffff55}
.v32-carta.sel{border-color:var(--ambar,#e9c84a);background:#e9c84a1a;box-shadow:0 0 0 2px var(--ambar,#e9c84a) inset}
.v32-carta b{font-size:1.15em}
.v32-carta .cambia{font-size:.86em;opacity:.92}
.v32-carta .deltas{margin-top:auto}
.v32-nombre{font-size:1.6em;padding:.55em .7em;width:100%;max-width:520px;border-radius:12px}
.v32-ficha{position:sticky;top:12px;border-radius:16px;padding:1.1em;background:linear-gradient(160deg,var(--c1,#333)33,#0000 60%),#ffffff0a;border:1px solid #ffffff22}
.v32-ficha .nom{font-size:1.5em;font-weight:900;display:block;margin:.2em 0}
.v32-ficha dl{display:grid;grid-template-columns:auto 1fr;gap:.35em .8em;margin:.6em 0;font-size:.92em}
.v32-ficha dt{opacity:.7}.v32-ficha dd{margin:0;font-weight:700}
.v32-ficha .vacio{opacity:.45;font-weight:400}
.v32-sueno{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:10px;max-height:52vh;overflow:auto;padding:4px}
.v32-club{display:flex;flex-direction:column;align-items:center;gap:6px;padding:.7em .4em;border-radius:12px;border:1px solid #ffffff1f;background:#ffffff08;color:inherit;cursor:pointer;font-size:.85em;text-align:center}
.v32-club.sel{border-color:var(--ambar,#e9c84a);background:#e9c84a1a}
.v32-paises{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 .8em}
.v32-resumen ul{margin:.4em 0 0 1.1em}
#s-identidad .v31-banner{height:clamp(70px,11vw,120px)}
#s-identidad .v31-banner.v32-estadio-favorito{height:clamp(150px,20vw,230px);border-radius:0;animation:v31fade .35s ease both}
#s-identidad .v32-estadio-favorito::before{background-position:center 45%;animation:none;inset:0}
#s-identidad .v32-estadio-favorito>span{font:400 13px/1.4 'Segoe UI',Arial,sans-serif;letter-spacing:.02em;text-transform:none;max-width:calc(100% - 32px)}
@media(prefers-reduced-motion:reduce){#s-identidad .v31-banner.v32-estadio-favorito{animation:none}}
.v32-acc{display:flex;gap:10px;flex-wrap:wrap;margin-top:1.3em}
`;
try{if(typeof document!=='undefined'&&document.createElement){const st=document.createElement('style');st.textContent=css;const pa=document.head||document.documentElement;if(pa&&pa.appendChild)pa.appendChild(st);}}catch(e){}

const PASOS=6;
const esc=s=>escapeHTML(String(s??''));
function conPerfil(cambio,fn){const d=dtPerfil(),antes={...d};Object.assign(d,cambio);try{return fn();}finally{Object.assign(d,antes);}}
function chipsCon(cambio){return conPerfil(cambio,()=>{const p=prejuicioDT(null,3);return chipsPrejuicio(p)||'';});}
function ficha(){
 const d=dtPerfil(),P=tmp.p32||0,club=CLUBES.find(c=>c.n===tmp.hincha),r=RANGOS_DT.find(x=>x.id===d.rango),o=ORIGENES_DT.find(x=>x.id===d.origen),m=MODOS.find(x=>x.id===tmp.modo);
 const v=(ok,txt)=>ok?esc(txt):`<span class="vacio">—</span>`;
 return `<aside class="v32-ficha" style="--c1:${club?club.c[0]:'#333'}"><p class="etq">${t3('TU FICHA','SUA FICHA','YOUR FILE')}</p>
  <span class="nom">${esc(S.nombre||t3('Sin nombre','Sem nome','No name'))}</span>
  <dl><dt>${t3('Edad','Idade','Age')}</dt><dd>${v(P>1,r?`${r.ed} ${t3('años','anos','years')}`:'')}</dd>
  <dt>${t3('Pasado','Passado','Past')}</dt><dd>${v(P>2,o?t3(...o.n):'')}</dd>
  <dt>${t3('Sueño','Sonho','Dream')}</dt><dd>${P>3&&club?`${escudo(club,18)} ${esc(club.n)}`:v(false)}</dd>
  <dt>${t3('Carrera','Carreira','Career')}</dt><dd>${v(P>4,m?`${tModo(m,'n')} · ${m.temporadas} ${t3('temporadas','temporadas','seasons')}`:'')}</dd></dl>
  ${P>2?`<small>${t3('Cómo te miran de entrada','Como te veem de início','How they see you at first')}</small>${chipsPrejuicio(prejuicioDT(null,3))||`<p class="v30-ayuda">${t3('Sin prejuicios: te juzgan por el trabajo.','Sem preconceitos.','No prejudice.')}</p>`}`:''}
 </aside>`;
}
function barra(P){return `<div class="v32-prog" aria-label="${t3('Paso','Passo','Step')} ${P+1}/${PASOS}">${Array.from({length:PASOS},(_,i)=>`<i class="${i<P?'ok':i===P?'on':''}"></i>`).join('')}</div>`;}
function acciones(P,puede){
 return `<div class="v32-acc">${P<PASOS-1?`<button class="btn" ${puede?'':'disabled'} onclick="pasoDT32(${P+1})">${t3('Siguiente →','Próximo →','Next →')}</button>`:`<button class="btn" onclick="buscarVacantes()">${t3('Buscar trabajo →','Procurar trabalho →','Look for a job →')}</button>`}
  <button class="btn sec" onclick="${P?`pasoDT32(${P-1})`:'portada()'}">${T('volver')}</button></div>`;
}
window.pasoDT32=function(n){guardarNom32();tmp.p32=Math.max(0,Math.min(PASOS-1,n));pintarIdentidad();};
function guardarNom32(){const n=document.getElementById('nom32');if(n)S.nombre=n.value.replace(/[^\p{L}\p{N} .'-]/gu,'').slice(0,24);}
window.elegirDT32=function(campo,val){guardarNom32();if(campo==='hincha')tmp.hincha=val;else if(campo==='modo')tmp.modo=val;else dtPerfil()[campo]=val;pintarIdentidad();};
window.paisDT32=function(p){tmp.pais32=p;pintarIdentidad();};

pintarIdentidad=function(){
 const root=document.getElementById('s-identidad');if(!root)return;
 const P=tmp.p32=Math.max(0,Math.min(PASOS-1,tmp.p32||0)),d=dtPerfil();
 tmp.modo=tmp.modo||'normal';tmp.hincha=tmp.hincha||'Peñarol';
 let cuerpo='';
 if(P===0){
  cuerpo=`<h2 class="v32-q">${t3('¿Cómo te llaman?','Como te chamam?','What do they call you?')}</h2>
   <p class="v32-sub">${t3('Así te van a nombrar el plantel, la prensa y los dirigentes durante toda tu carrera.','Assim vão te chamar o elenco, a imprensa e os dirigentes.','This is how players, press and directors will call you all career long.')}</p>
   <input id="nom32" class="v32-nombre" maxlength="24" autocomplete="off" value="${esc(S.nombre||'')}" placeholder="${t3('Tu apellido','Seu sobrenome','Your surname')}" onkeydown="if(event.key==='Enter')pasoDT32(1)">`;
 }else if(P===1){
  cuerpo=`<h2 class="v32-q">${t3('¿Con qué edad arrancás?','Com que idade começa?','How old are you starting out?')}</h2>
   <p class="v32-sub">${t3('La edad cambia cómo te reciben: la directiva, la tribuna y el vestuario no miran igual a un DT de 29 que a uno de 58.','A idade muda como te recebem.','Age changes how board, fans and dressing room receive you.')}</p>
   <div class="v32-cartas">${RANGOS_DT.map(r=>`<button class="v32-carta ${d.rango===r.id?'sel':''}" onclick="elegirDT32('rango','${r.id}')"><b>${t3(...r.n)} ${t3('años','anos','years')}</b><span class="cambia">${t3(...r.d)}</span>${chipsCon({rango:r.id})}</button>`).join('')}</div>`;
 }else if(P===2){
  cuerpo=`<h2 class="v32-q">${t3('¿Jugaste al fútbol?','Você jogou futebol?','Did you play football?')}</h2>
   <p class="v32-sub">${t3('Tu pasado pesa el primer día: el vestuario respeta al que jugó; la directiva valora al que estudió.','Seu passado pesa no primeiro dia.','Your past weighs on day one: players respect a former pro; directors value the student of the game.')}</p>
   <div class="v32-cartas">${ORIGENES_DT.map(o=>`<button class="v32-carta ${d.origen===o.id?'sel':''}" onclick="elegirDT32('origen','${o.id}')"><b>${t3(...o.n)}</b><span class="cambia">${t3(...o.d)}</span>${chipsCon({origen:o.id})}</button>`).join('')}</div>`;
 }else if(P===3){
  const actual=CLUBES.find(c=>c.n===tmp.hincha)||CLUBES[0],pais=tmp.pais32||actual.p||PAISES[0];
  const lista=(LIGAS[pais]?LIGAS[pais].clubes:[]).slice().sort((a,b)=>(b.niv||0)-(a.niv||0));
  cuerpo=`<h2 class="v32-q">${t3('¿Cuál es el club de tus sueños?','Qual é o clube dos seus sonhos?','Which club do you dream of coaching?')}</h2>
   <p class="v32-sub">${t3('Es la meta de tu carrera, no tu primer trabajo. Hoy no te atienden el teléfono; si ganás en otro lado, un día te llaman ellos.','É a meta da carreira, não o primeiro emprego.','It is your career goal, not your first job. Win elsewhere and one day they call you.')}</p>
   <div class="v32-paises">${PAISES.map(p=>`<button class="pill ${p===pais?'on':''}" onclick="paisDT32('${p}')">${esc(p)}</button>`).join('')}</div>
   <div class="v32-sueno">${lista.map(c=>`<button class="v32-club ${c.n===tmp.hincha?'sel':''}" onclick="elegirDT32('hincha',${JSON.stringify(c.n).replace(/"/g,'&quot;')})">${escudo(c,46)}<span>${esc(c.n)}</span></button>`).join('')}</div>`;
 }else if(P===4){
  cuerpo=`<h2 class="v32-q">${t3('¿Cuánto dura tu carrera?','Quanto dura sua carreira?','How long is your career?')}</h2>
   <p class="v32-sub">${t3('Al final ves tu legado y elegís: retirarte o seguir dirigiendo.','No fim você vê seu legado e escolhe.','At the end you see your legacy and choose: retire or carry on.')}</p>
   <div class="v32-cartas">${MODOS.map(m=>`<button class="v32-carta ${tmp.modo===m.id?'sel':''}" onclick="elegirDT32('modo','${m.id}')"><b>${tModo(m,'n')}</b><span class="cambia">${tModo(m,'desc')}</span></button>`).join('')}</div>`;
 }else{
  const p=prejuicioDT(null,3),club=CLUBES.find(c=>c.n===tmp.hincha)||CLUBES[0];
  cuerpo=`<h2 class="v32-q">${t3('Esta es tu ficha.','Esta é sua ficha.','This is your file.')}</h2>
   <div class="v32-resumen"><p class="v32-sub">${esc(S.nombre||'DT')} · ${textoQuienSos()} · ${t3('sueña con','sonha com','dreams of')} ${esc(club.n)}.</p>
   <p><b>${t3('Cómo te van a recibir','Como vão te receber','How they will receive you')}</b></p>${chipsPrejuicio(p)||''}
   <ul>${p.notas.map(n=>`<li>${n}</li>`).join('')||`<li>${t3('Sin prejuicios: te juzgan por el trabajo.','Sem preconceitos.','No prejudice: judged on the work.')}</li>`}</ul>
   <p class="v30-ayuda">${t3('El prejuicio no es capacidad: se borra con tu primer título. Ahora salís a buscar trabajo: tres clubes van a leer tu currículum.','Preconceito some com o primeiro título.','Prejudice is not ability: it disappears with your first trophy. Now you go job hunting: three clubs will read your CV.')}</p></div>
   <input type="hidden" id="nom" value="${esc(S.nombre||'')}"><input type="hidden" id="hincha" value="${esc(tmp.hincha)}">
   <input id="edad-dt" type="hidden" value="${RANGOS_DT.find(r=>r.id===d.rango).ed}">`;
 }
 const puede=P!==0||true;
 root.innerHTML=`<p class="etq">${t3('PASO','PASSO','STEP')} ${P+1} ${t3('DE','DE','OF')} ${PASOS}</p>${barra(P)}
  <div class="v32-paso"><div>${cuerpo}${acciones(P,puede)}</div>${ficha()}</div>`;
 S.mostrarRetratoDT=false;
 const n=document.getElementById('nom32');if(n&&P===0)setTimeout(()=>{try{n.focus();}catch(e){}},50);
 try{if(typeof decorarV31==='function')decorarV31();}catch(e){}
};
// al entrar a "Nueva carrera" siempre se arranca por el paso 1
if(typeof identidad==='function'){const _id=identidad;identidad=function(){tmp=tmp||{};const r=_id.apply(this,arguments);return r;};}
if(typeof ir==='function'){const _ir=ir;ir=function(p){if(p==='portada'&&typeof tmp!=='undefined'&&tmp)tmp.p32=0;return _ir.apply(this,arguments);};}
})();
