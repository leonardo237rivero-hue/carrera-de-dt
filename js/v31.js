// v31 — Arte y animaciones (playtest 1/12: "que el juego se vea bien y atrape de primeras").
// Las imágenes viven en assets/v30 y assets/v31. Cada una se prueba al cargar; la que todavía no existe
// simplemente no se usa, así el juego nunca muestra un hueco mientras ChatGPT sigue generando tandas.
(function(){
const A={ok:{}};window.ARTE_V31=A;
const V30=['temporada-grande','clasico','ofertas','entrenamiento','entrevista-grande','grito-gol'];
const V31=['menu-pizarra','creacion-dt','llamada-oferta','sueno-club','firma-contrato','llegada-plantel','charla-plantel','mitad-temporada','entretiempo','sala-prensa-grande',
 'expulsion-dt','palco-suspendido','radio-cabina','criticas-tribuna','vestuario-puertas-cerradas','revancha-saludo','festejo-banco','derrota-silencio','escandalo','capitan-brazalete',
 'clasico-espana','clasico-uruguay','clasico-argentina','clasico-brasil','clasico-inglaterra','clasico-italia','clasico-alemania','clasico-francia',
 'historia-penarol','historia-nacional','historia-boca-juniors','historia-river-plate','historia-flamengo','historia-corinthians','historia-barcelona','historia-real-madrid','historia-liverpool-fc','historia-manchester-united','historia-milan','historia-juventus','historia-bayern-munchen','historia-borussia-dortmund','historia-paris-saint-germain','historia-marsella','historia-inter-miami','historia-la-galaxy','historia-al-hilal','historia-al-nassr',
 'estadio-chico','estadio-medio','oficina-chica','oficina-media','cantera-chica','ciudad-deportiva-media'];
const ruta=n=>(V30.includes(n)?'assets/v30/':'assets/v31/')+n+'.jpg';
let reintento=null;
if(typeof Image!=='undefined')V30.concat(V31).forEach(n=>{const im=new Image();im.onload=()=>{A.ok[n]=ruta(n);clearTimeout(reintento);reintento=setTimeout(()=>{try{decorar();}catch(e){}},120);};im.src=ruta(n);});
const arte=(...ns)=>{for(const n of ns)if(n&&A.ok[n])return A.ok[n];return null;};
window.arteV31=arte;
const slug=c=>c?(typeof slugClub==='function'?slugClub(c.n):String(c.n).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-')):'';
const PAIS_CLASICO={'España':'espana','Uruguay':'uruguay','Argentina':'argentina','Brasil':'brasil','Inglaterra':'inglaterra','Italia':'italia','Alemania':'alemania','Francia':'francia'};
const nivelDe=c=>c?c.niv||3:3;
const oficinaDe=c=>nivelDe(c)>=4?arte('historia-'+slug(c),'entrevista-grande'):nivelDe(c)===3?arte('oficina-media','entrevista-grande'):arte('oficina-chica','oficina-media');
const predioDe=(c,div)=>nivelDe(c)>=4?arte('entrenamiento'):nivelDe(c)===3||div<3?arte('ciudad-deportiva-media','entrenamiento'):arte('cantera-chica','ciudad-deportiva-media');

/* ---------- estilos ---------- */
const css=`
.v31-banner{position:relative;height:clamp(110px,22vw,230px);border-radius:12px;overflow:hidden;margin:0 0 14px;box-shadow:0 10px 30px #0007;animation:v31fade .9s ease both}
.v31-banner::before{content:"";position:absolute;inset:-4%;background:var(--img) center 35%/cover;animation:v31ken 22s ease-in-out infinite alternate}
.v31-banner::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,11,12,0) 45%,rgba(8,11,12,.78)),linear-gradient(90deg,var(--tinte,transparent),transparent 60%)}
.v31-banner>span{position:absolute;left:16px;bottom:12px;z-index:1;font:800 .78em/1.2 inherit;letter-spacing:.14em;text-transform:uppercase;color:#fff;text-shadow:0 2px 8px #000}
@keyframes v31ken{from{transform:scale(1.02) translate(0,0)}to{transform:scale(1.1) translate(-2%,-1.5%)}}
@keyframes v31fade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes v31sube{from{opacity:0;transform:translateY(18px) scale(.98)}to{opacity:1;transform:none}}
.v31-entra>*{animation:v31sube .55s cubic-bezier(.2,.8,.2,1) both}
.v31-entra>*:nth-child(2){animation-delay:.08s}.v31-entra>*:nth-child(3){animation-delay:.16s}.v31-entra>*:nth-child(4){animation-delay:.24s}.v31-entra>*:nth-child(5){animation-delay:.32s}.v31-entra>*:nth-child(6){animation-delay:.4s}.v31-entra>*:nth-child(n+7){animation-delay:.46s}
.v31-oferta{animation:v31sube .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(.5s + var(--k,0) * .55s)}
.v31-suenio-arriba{animation:v31sube .8s ease both;outline:2px solid var(--ambar,#e9c84a);outline-offset:3px}
.v31-suenio-arriba .v31-suenio-tag{display:block;font-weight:800;letter-spacing:.12em;font-size:.75em;color:var(--ambar,#e9c84a);margin:.3em 0}
.v31-delib{position:fixed;inset:0;z-index:60;display:grid;place-items:center;background:rgba(6,9,10,.92);animation:v31delib 2.3s ease forwards;pointer-events:none}
.v31-delib div{text-align:center;color:#fff}
.v31-delib .esc{animation:v31late .9s ease-in-out infinite;display:inline-block;margin-bottom:12px}
.v31-delib small{display:block;letter-spacing:.18em;font-weight:800;opacity:.8;margin-top:6px}
.v31-delib b{font-size:1.35em}
@keyframes v31delib{0%,72%{opacity:1}100%{opacity:0;visibility:hidden}}
@keyframes v31late{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}
.hstat.v31-sube b{color:#59c27a;transition:color .3s}.hstat.v31-baja b{color:#e8604c;transition:color .3s}
.hstat{position:relative}
.v31-delta{position:absolute;right:0;top:-6px;font-weight:900;font-size:.82em;animation:v31delta 1.8s ease forwards;pointer-events:none}
.v31-delta.mas{color:#59c27a}.v31-delta.menos{color:#e8604c}
@keyframes v31delta{0%{opacity:0;transform:translateY(6px)}15%{opacity:1;transform:none}75%{opacity:1}100%{opacity:0;transform:translateY(-10px)}}
.v31-escena-img{background-image:var(--img)!important;background-size:cover!important;background-position:center 40%!important}
#s-plantel .escena-club.inicio-temporada{min-height:0!important;height:clamp(150px,24vw,240px)}
.v31-portada-capa{position:absolute;inset:0;z-index:0;pointer-events:none;background:var(--img) center/cover;opacity:0;animation:v31cruce 16s ease-in-out 3s infinite;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 55%);mask-image:linear-gradient(90deg,transparent 0,#000 55%)}
@keyframes v31cruce{0%,100%{opacity:0}35%,65%{opacity:.55}}
.v31-comunicado-foto{height:110px;margin:-1em -1.1em .8em;border-radius:12px 12px 0 0;background:var(--img) center 35%/cover}
@media (prefers-reduced-motion:reduce){.v31-banner::before,.v31-portada-capa,.v31-delib .esc{animation:none}.v31-entra>*,.v31-oferta,.v31-banner{animation:none}.v31-delib{animation-duration:.6s}}
`;
try{if(typeof document!=='undefined'&&document.createElement){const st=document.createElement('style');st.id='v31-css';st.textContent=css;const pa=document.head||document.documentElement;if(pa&&pa.appendChild)pa.appendChild(st);}}catch(e){}

function banner(root,url,etq,tinte){
 if(!root||!url)return;
 const prev=root.querySelector(':scope > .v31-banner');if(prev){if(prev.dataset.url===url)return;prev.remove();}
 root.insertAdjacentHTML('afterbegin',`<div class="v31-banner" data-url="${url}" role="img" aria-label="" style="--img:url(${url});${tinte?'--tinte:'+tinte+'55':''}">${etq?`<span>${etq}</span>`:''}</div>`);
}
function fondoEscena(el,url){if(!el||!url)return;el.style.setProperty('--img',`url(${url})`);el.classList.add('v31-escena-img');}
window.bannerV31=banner;

/* ---------- decorar la pantalla activa ---------- */
function decorar(){
 if(typeof document==='undefined'||!document.querySelector)return;
 const pant=typeof S!=='undefined'?S.pant:'';
 // menú: la pizarra del DT aparece y se va, sin tapar lo que ya gustaba
 const port=document.querySelector('#s-portada.on .cine-portada, #s-portada.on .portada');
 if(port&&arte('menu-pizarra')&&!port.querySelector('.v31-portada-capa')){if(getComputedStyle(port).position==='static')port.style.position='relative';port.insertAdjacentHTML('afterbegin',`<i class="v31-portada-capa" style="--img:url(${arte('menu-pizarra')})"></i>`);[...port.children].forEach(ch=>{if(!ch.classList.contains('v31-portada-capa')&&getComputedStyle(ch).position==='static'){ch.style.position='relative';ch.style.zIndex='1';}});}
 // creación del DT
 const ide=document.querySelector('#s-identidad');
 if(ide&&ide.classList.contains('on')){
  const favorito=typeof tmp!=='undefined'&&tmp.p32===3?CLUBES.find(c=>c.n===tmp.hincha):null;
  if(favorito){
   // El sueño es dirigir al primer equipo: mostrar estadio, nunca el predio juvenil.
   const propio=!!(LUGARES_CLUB[favorito.n]||CANCHAS_ARTE[favorito.n]);
   const url=propio?arteCancha(favorito,3):favorito.niv>=4?arteCancha(favorito,3):arte(favorito.niv===3?'estadio-medio':'estadio-chico','sueno-club');
   const texto=favorito.n+' · '+(propio?nombreCancha(favorito,3):t3('Imagen de ambiente','Imagem de ambiente','Atmosphere image'));
   banner(ide,url,'');
   const b=ide.querySelector(':scope > .v31-banner');
   if(b){
    b.classList.add('v32-estadio-favorito');
    b.setAttribute('aria-label',texto);
    let etiqueta=b.querySelector('span');if(!etiqueta){etiqueta=document.createElement('span');b.appendChild(etiqueta);}
    etiqueta.textContent=texto;
   }
  }else banner(ide,arte('ofertas','creacion-dt'),'');
 }
 const ofe=document.querySelector('#s-ofertas');
 if(ofe&&ofe.classList.contains('on')){
  const C=S.candidatura,o=C&&S.ofertas?S.ofertas[C.i]:null;
  if(ofe.querySelector('.v14-vacante')&&!C){banner(ofe,arte('ofertas','llamada-oferta'),t3('Del barrio al estadio','Do bairro ao estádio','From the backstreets to the stadium'));presentarOfertas(ofe);}
  // entrevista en la oficina que corresponde al club
  const fondo=ofe.querySelector('.v14-escena.entrevista .v14-escena-fondo');if(fondo&&o)fondoEscena(fondo,oficinaDe(o.club));
  // firma
  if(ofe.querySelector('.v30-sello')&&o)banner(ofe,arte('historia-'+slug(o.club),'firma-contrato'),'',o.club.c[0]);
 }
 // presentación al plantel: los jugadores llegan
 const pr=document.querySelector('.v14-escena.practica .v14-escena-fondo');if(pr)fondoEscena(pr,arte(tmp&&tmp.pres&&tmp.pres.paso>0?'charla-plantel':'llegada-plantel','charla-plantel'));
 // inicio de temporada: el predio que corresponde al club, más chico
 const ini=document.querySelector('#s-plantel .escena-club.inicio-temporada');if(ini&&S.club){const u=predioDe(S.club,S.division);if(u)ini.style.setProperty('--escena',`url(${u})`);}
 // mitad de temporada
 const club=document.querySelector('#s-club.on');if(club&&club.querySelector('.v30-parada-balance'))banner(club,arte('mitad-temporada'),t3('Mitad de temporada','Metade da temporada','Mid-season'));
 // previa de un clásico: las dos hinchadas, no el complejo
 const pv=document.querySelector('#s-partido .previa');
 if(pv&&tmp&&tmp.vivo&&tmp.vivo.info&&tmp.vivo.info.tipo==='clasico'){const u=arte('clasico-'+(PAIS_CLASICO[S.club.p]||'x'),'clasico');if(u)pv.style.setProperty('--escena',`url(${u})`);}
 // comunicado oficial con la historia del club
 document.querySelectorAll('.v30-comunicado:not([data-v31])').forEach(c=>{const u=S.club&&arte('historia-'+slug(S.club),nivelDe(S.club)>=4?'temporada-grande':'estadio-medio');if(u){c.dataset.v31='1';c.insertAdjacentHTML('afterbegin',`<div class="v31-comunicado-foto" style="--img:url(${u})"></div>`);}});
}
window.decorarV31=decorar;

/* ---------- las ofertas se anuncian de a una, el sueño primero ---------- */
function presentarOfertas(root){
 if(root.dataset.v31ofertas)return;root.dataset.v31ofertas='1';
 const vac=[...root.querySelectorAll('.v14-vacante:not(.cerrada)')];vac.forEach((v,k)=>{v.classList.add('v31-oferta');v.style.setProperty('--k',k+1);});
 const sueno=root.querySelector('.v14-vacante.cerrada'),lista=vac[0]&&vac[0].parentElement;
 if(sueno&&lista&&!sessionStorage_get('cdt-v31-sueno')){
  sessionStorage_set('cdt-v31-sueno','1');
  const marca=document.createComment('sueno');sueno.after(marca);
  lista.before(sueno);sueno.classList.add('v31-suenio-arriba');
  sueno.insertAdjacentHTML('afterbegin',`<span class="v31-suenio-tag">${t3('PRIMERO, TU SUEÑO','PRIMEIRO, SEU SONHO','FIRST, YOUR DREAM')}</span>`);
  if(typeof sonar==='function')try{sonar('gol');}catch(e){}
  vac.forEach(v=>v.style.animationDelay=`calc(2.4s + ${v.style.getPropertyValue('--k')} * .55s)`);
  setTimeout(()=>{if(!sueno.isConnected)return;sueno.classList.remove('v31-suenio-arriba');const t=sueno.querySelector('.v31-suenio-tag');if(t)t.textContent=t3('TU SUEÑO · TODAVÍA NO','SEU SONHO · AINDA NÃO','YOUR DREAM · NOT YET');marca.replaceWith(sueno);sueno.style.animation='v31sube .7s ease both';},2300);
 }
}
function sessionStorage_get(k){try{return sessionStorage.getItem(k);}catch(e){return null;}}
function sessionStorage_set(k,v){try{sessionStorage.setItem(k,v);}catch(e){}}

/* ---------- el club delibera antes del veredicto ---------- */
if(typeof confirmarIdea==='function'){
 const _c=confirmarIdea;
 confirmarIdea=function(){
  const c=S.candidatura,o=c&&S.ofertas&&S.ofertas[c.i];
  const r=_c.apply(this,arguments);
  try{if(o&&typeof document!=='undefined'){document.querySelectorAll('.v31-delib').forEach(x=>x.remove());
   document.body.insertAdjacentHTML('beforeend',`<div class="v31-delib" aria-hidden="true"><div><span class="esc">${typeof escudo==='function'?escudo(o.club,84):''}</span><small>${t3('LA DIRECTIVA DELIBERA','A DIRETORIA DELIBERA','THE BOARD IS DECIDING')}</small><b>${escapeHTML(o.club.n)}</b></div></div>`);
   setTimeout(()=>document.querySelectorAll('.v31-delib').forEach(x=>x.remove()),2600);decorar();}}catch(e){}
  return r;
 };
}

/* ---------- indicadores que suben y bajan a la vista ---------- */
let previos=null;
if(typeof cabecera==='function'){
 const _cab=cabecera;
 cabecera=function(){
  const r=_cab.apply(this,arguments);
  try{
   const st=[...document.querySelectorAll('#cab .hstat')];if(!st.length||!S.club){previos=null;return r;}
   const ahora=st.map(s=>Number((s.querySelector('b')||{}).textContent)||0),clave=S.club.n+'|'+S.temporada;
   if(previos&&previos.clave===clave)st.forEach((s,i)=>{
    const d=ahora[i]-previos.v[i];if(!d)return;const b=s.querySelector('b');
    s.classList.add(d>0?'v31-sube':'v31-baja');s.insertAdjacentHTML('beforeend',`<span class="v31-delta ${d>0?'mas':'menos'}">${d>0?'+':''}${d}</span>`);
    const desde=previos.v[i],t0=performance.now();const paso=t=>{const k=Math.min(1,(t-t0)/700);b.textContent=Math.round(desde+d*k);if(k<1)requestAnimationFrame(paso);};requestAnimationFrame(paso);
    setTimeout(()=>{s.classList.remove('v31-sube','v31-baja');},1800);
   });
   previos={clave,v:ahora};
  }catch(e){}
  return r;
 };
}

/* ---------- transiciones entre pantallas y decorado ---------- */
if(typeof ir==='function'){
 const _ir=ir;let ultima=null;
 ir=function(p){
  const r=_ir.apply(this,arguments);
  try{
   if(p!==ultima&&!['temporada','partido'].includes(p)){const s=document.querySelector('#s-'+p);if(s){s.classList.remove('v31-entra');void s.offsetWidth;s.classList.add('v31-entra');setTimeout(()=>s.classList.remove('v31-entra'),1400);}}
   ultima=p;decorar();
  }catch(e){}
  return r;
 };
}
// pantallas que se pintan sin cambiar de pantalla
['pintarOfertas','entrevistaDT','presentacionPlantel','pintarParada','pintarPrevia','pintarPlantel'].forEach(fn=>{
 const G=globalThis;if(typeof G[fn]!=='function')return;const orig=G[fn];
 G[fn]=function(){const r=orig.apply(this,arguments);try{if(fn==='pintarOfertas'){const o=document.querySelector('#s-ofertas');if(o)delete o.dataset.v31ofertas;}decorar();}catch(e){}return r;};
});
// entretiempo
if(typeof pintarEntretiempo==='function'){const _pe=pintarEntretiempo;pintarEntretiempo=function(){const r=_pe.apply(this,arguments);try{const c=document.querySelector('#vvPanel .entretiempo');if(c)banner(c,arte('entretiempo'),t3('Entretiempo','Intervalo','Half-time'));}catch(e){}return r;};}
// conferencia de prensa en un club grande
if(typeof pantallaPrensa==='function'){const _pp=pantallaPrensa;pantallaPrensa=function(){const r=_pp.apply(this,arguments);try{if(S.club&&nivelDe(S.club)>=4){const s=document.querySelector('section.on');if(s)banner(s,arte('sala-prensa-grande'),t3('Conferencia de prensa','Coletiva','Press conference'));}}catch(e){}return r;};}
// momentos de tensión: la imagen más específica disponible
const TENSION_ARTE={gritoGol:['grito-gol'],periodista:['radio-cabina'],criticas:['criticas-tribuna'],arbitro:['expulsion-dt'],contratista:['escandalo']};
if(typeof abrirTension==='function'){
 const _at=abrirTension;
 abrirTension=function(tipo){
  const r=_at.apply(this,arguments);
  try{const u=arte(...(TENSION_ARTE[tipo]||[]));const c=document.querySelector('#v28-cuerpo');if(u&&c){const v=c.querySelector(':scope > .v27-arte');if(v)v.style.background=`linear-gradient(180deg,rgba(10,14,13,0) 55%,rgba(10,14,13,.65)),url(${u}) center 30%/cover`;else c.insertAdjacentHTML('afterbegin',`<div class="v27-arte" style="height:clamp(120px,24vw,200px);margin:0 0 12px;border-radius:10px;background:linear-gradient(180deg,rgba(10,14,13,0) 55%,rgba(10,14,13,.65)),url(${u}) center 30%/cover"></div>`);}}catch(e){}
  return r;
 };
}
// final del partido: la imagen acompaña el resultado
if(typeof finVivo==='function'){
 const _fv=finVivo;
 finVivo=function(){
  const r=_fv.apply(this,arguments);
  try{const V=tmp.vivo,caja=document.querySelector('#vvPanel .vf-caja');if(V&&caja&&V.marc){const yo=V.info.soyA?V.marc[0]:V.marc[1],el=V.info.soyA?V.marc[1]:V.marc[0];
   banner(caja,yo>el?arte('festejo-banco'):yo<el?arte('derrota-silencio'):arte('revancha-saludo'),'');}}catch(e){}
  return r;
 };
}
// suspendido: mirás desde el palco
if(typeof pintarTicker==='function'){
 const _pt=pintarTicker;
 pintarTicker=function(){const r=_pt.apply(this,arguments);try{const t=document.querySelector('#s-temporada');if(t&&(S.suspensionDT||0)>0)banner(t,arte('palco-suspendido'),t3('Suspendido · mirás desde el palco','Suspenso · você assiste do camarote','Banned · watching from the stand'));else{const b=t&&t.querySelector(':scope > .v31-banner');if(b)b.remove();}}catch(e){}return r;};
}
})();
