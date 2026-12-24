#!/usr/bin/env node
// node herramientas/recorrido-escenario.js
// node herramientas/recorrido-escenario.js --club="Real Madrid" --div=3
// node herramientas/recorrido-escenario.js --sin-capturas --trabajos=2
//
// Requiere Playwright y Chrome (CHROME_PATH o Chromium instalado por Playwright).
// Usa perfiles efímeros sin red, sin service worker ni partidas del usuario.
// Se ejercitan pantallas del index del juego con estados de prueba, no temporadas
// simuladas completas. Nunca se reemplazan ni se importan componentes visuales.
'use strict';
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const {chromium}=require(require.resolve('playwright',{paths:[__dirname,path.dirname(process.execPath)]}));
const raiz=path.resolve(__dirname,'..'), origen='http://127.0.0.1:43729';
const salida=path.join(raiz,'assets/escenario/revision/muestra-88');
const args=process.argv.slice(2);
const valores=k=>args.filter(a=>a.startsWith('--'+k+'=')).map(a=>a.slice(k.length+3));
const nom=valores('club'), divs=valores('div').flatMap(x=>x.split(',').map(Number));
const trabajos=Number(valores('trabajos')[0]||2), capturar=!args.includes('--sin-capturas');

assert.ok(args.every(a=>a==='--sin-capturas'||/^--(club|div|trabajos)=.+/.test(a)),'Opción desconocida');
assert.ok(Number.isInteger(trabajos)&&trabajos>=1&&trabajos<=6,'Usá 1 a 6 trabajos');
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-');
const nombreFoto=(d,n)=>slug(d.pais)+'-'+d.nivel+'-'+slug(d.nombre)+'-'+d.div+'-'+n+'.jpg';

// Función evaluada exclusivamente en el juego que se acaba de abrir en el perfil de prueba.
async function recorrer({nombre,pais,div,inicio,fotos}){
 const q=s=>document.querySelector(s), todos=s=>[...document.querySelectorAll(s)];
 const club=CLUBES.find(c=>c.n===nombre), vistas=[], fallos=[];
 const asegurar=(ok,msg)=>{if(!ok)throw Error(msg)};
 const frame=()=>new Promise(done=>requestAnimationFrame(done));
 const visible=n=>n?.getClientRects().length&&getComputedStyle(n).visibility!=='hidden'
  &&n.offsetWidth>1&&n.offsetHeight>1;
 async function hasta(f,causa,limite=4000){
   const t=performance.now();
   while(!f()){if(performance.now()-t>limite)throw Error(causa);await frame()}
 }
 function plano(n){
   asegurar(n&&n.width>1&&n.height>1&&visible(n),'No se pintó el lienzo');
 }
 async function abrir(paso,accion,ver,validar){
   try{
     await accion();
     await hasta(ver,'Falta la escena 2.5D en '+S.pant);
     validar();
     asegurar(document.documentElement.scrollWidth<=innerWidth+2,'Desborde horizontal');
     if(fotos.includes(paso)){
       await document.fonts.ready;
       await hasta(()=>!q('.v31-delib'),'La deliberación tapa la firma');
       await frame();
       await window.capturaEscena(paso);
     }
     vistas.push(paso);
   }catch(err){fallos.push(paso+' · '+(err.name==='Error'?err.message:err.stack.split('\n').slice(0,3).join(' / ')))}
 }
 function nombreIgual(selector){asegurar(q(selector)?.textContent.trim()===nombre,'Otro club en '+selector)}
 function validarClub(e,c=club,d=div,partido=false){
   const id=e.dataset,cat=c.nivHist??c.niv??3,niv=cat>=4?3:cat===3?2:1;
   asegurar(id.club===c.n&&Number(id.nivel)===niv,'Identidad o tamaño incorrectos para '+c.n);
   asegurar(id.categoria===(d<3?'base':'primera'),'Categoría incorrecta para '+c.n);
   const lugar=LUGARES_CLUB[c.n],estadio=lugar?.cancha||CLUB_INFO[c.n]?.est||c.n;
   asegurar(id.sede&&id.estadio===(partido&&d<3?id.sede:estadio),'Sede incorrecta para '+c.n);
   asegurar(e.style.getPropertyValue('--e25-local')===c.c[0]&&e.style.getPropertyValue('--e25-detalle')===c.c[1],
      'Colores incorrectos para '+c.n);
 }
 function expediente(tipo){
   const e=q('.e25-expediente.e25-'+tipo);
   validarClub(e);
   const escudo=e.querySelector('.e25-membrete');
   asegurar(escudo?.naturalWidth>0&&escudo.src===new URL('escudos/'+slugClub(nombre)+'.png',document.baseURI).href,'Escudo incorrecto');
   asegurar(visible(e),'Expediente oculto');
 }
 sessionStorage.setItem('cdt-v31-sueno','1');
 q('#v16-sit')?.remove();
 // La portada y la creación preceden a la elección de categoría. Se abren una vez por club.
 if(inicio){
   await abrir('portada',()=>{tmp={};portada()},()=>q('.noche-portada.c75 .c75-capa'),
      ()=>asegurar(q('.c75-capa')?.isConnected,'Falta la portada'));
   await abrir('creacion',()=>{
     identidad();S.nombre='Martín';pasoDT32(3);paisDT32(pais);
     const b=todos('#s-identidad .v32-club').find(b=>b.querySelector('span:last-child')?.textContent===nombre);
     asegurar(b,'Club ausente en la selección');b.click();
   },()=>q('#s-identidad.on[data-e25-inicio="3"] .e25-sede')?.dataset.club===nombre,()=>{
      validarClub(q('#s-identidad .e25-sede'),club,3);nombreIgual('.e25-institucion strong');plano(q('canvas.e25-umbral'));
      asegurar(tmp.hincha===nombre&&q('.v32-club.sel'),'No se seleccionó el club');
   });
 }
 const oferta='.e25-expediente.e25-oferta',firma='.e25-expediente.e25-firma';
 await abrir('oferta',()=>{
   S=nuevo();tmp={};S.rng=mul32(hashS('escenas-'+nombre+'-'+div));
   S.nombre='Martín';S.sonido=false;S.dt={rango:'maduro',origen:'amateur'};
   S.edadInicio=48;S.modo=MODOS[1];S.temporadasTotal=S.modo.temporadas;S.carreraCompleta=false;
   S.clubHincha=CLUBES.find(c=>c.n!=='Peñarol'&&c.n!==nombre);
   generarOfertas();
   const txt=div===3?'La directiva te ofrece el primer equipo.':'Te ofrecen trabajar con los juveniles.';
   S.ofertas=[{club,div,txt:{es:txt,pt:txt,en:txt}},...S.ofertas.filter(o=>o.club.n!==nombre).slice(0,2)];
   pintarOfertas();
 },()=>q(oferta)?.dataset.club===nombre,()=>expediente('oferta'));
 await abrir('entrevista',()=>enviarCV(0),()=>q('.e25-sala[data-fase="elegir"]'),()=>{
   validarClub(q('.e25-sala'));plano(q('.e25-sala canvas'));nombreIgual('.e25-club strong');
   const sala=q('.e25-sala').dataset;
   const titular={'Boca Juniors':'directiva-boca','River Plate':'directiva-river','Peñarol':'directiva-penarol',
     'Barcelona':'directiva-barcelona','Nacional':'presidencia','Real Madrid':'mesa-respuesta'}[nombre];
   if(titular)asegurar(sala.directivo===titular,'Directivo incorrecto para '+nombre);
   if(div===3&&LUGARES_CLUB[nombre]&&nombre!=='Real Madrid'&&Number(sala.nivel)>1)
     asegurar(sala.exterior===new URL(arteCancha(club,3),document.baseURI).href,'Vista del estadio incorrecta para '+nombre);
   asegurar(todos('.e25-objeto').filter(visible).length===3,'Faltan objetos para responder');
 });
 const estilo=adnClub(club).id==='pragmatico'?'contra':'protagonista';
 await abrir('idea',()=>{
   const c=S.candidatura;
   c.resp=PREGUNTAS_DT.map(p=>p.r.findIndex(x=>x.p==='formador'));
   c.compromiso='cantera';tmp.arq='formador';ideaEntrevista();elegirEstilo65(estilo);
 },()=>q('.e25-idea'),()=>{
   validarClub(q('.e25-idea'));plano(q('canvas.e25-aula'));nombreIgual('.e25-club-idea>span:last-of-type');
   asegurar(todos('.e25-estilo').filter(visible).length===4,'Faltan estilos tácticos');
 });
 await abrir('firma',()=>confirmarIdea(),()=>q(firma)?.dataset.club===nombre,()=>{
   asegurar(S.candidatura?.aprobada,'El club rechazó esta idea');
   expediente('firma');
 });
 await abrir('encuentro',()=>{
   firmarProyecto();if(window.__sigueIdioma&&necesitaIdioma())elegirIdiomaClub(true);
   asegurar(S.club?.n===nombre&&S.division===div,'El contrato no corresponde a la prueba');
 },()=>q('.pe-mundo[data-paso="llegada"] canvas.pe-ronda25'),()=>{
   validarClub(q('.pe-mundo'));const c=q('canvas.pe-ronda25');plano(c);nombreIgual('.pe-nombre');
   asegurar(Number(c.dataset.plantel)>0&&c.dataset.encuadre==='lateral','Falta la charla lateral');
   const lugar=LUGARES_CLUB[nombre];
   if(lugar&&!['bayern-munchen','borussia-dortmund','corinthians','liverpool-fc','manchester-united','marsella','milan','paris-saint-germain'].includes(lugar.id)){
     const ruta=nombre==='Peñarol'?'assets/escenario/aromos/ciudad.webp':arteCantera(club);
     asegurar(c.dataset.predio===new URL(ruta,document.baseURI).href,'Predio propio ausente para '+nombre);
   }
 });
 await abrir('plantel',async()=>{
   todos('#s-club .v34-modo')[1].click();
   todos('#s-club .v14-respuestas button')[1].click();
   todos('#s-club .v14-respuestas button')[2].click();
   const politica=q('#s-club.on button[onclick^="elegirPrensa"]');
   if(politica){
     await hasta(()=>q('#s-club[data-sala25="puerta"]'),'Falta la política de prensa');
     politica.click();
   }
   if(S.pant==='prensa'){
     await hasta(()=>q('#s-prensa[data-sala25="micro"]'),'Falta la conferencia');
     q('#s-prensa .v62-frases button').click();
     await hasta(()=>q('#s-prensa .sala25'),'Falta la devolución');
     q('#s-prensa button[onclick^="cerrarConferencia"]').click();
   }
 },()=>q('#s-plantel.on[data-sala25="once"] .cp-escena .cp-j'),()=>{
   validarClub(q('#s-plantel .sala25'));
   const once=todos('#s-plantel .cp-j'),banco=todos('#s-plantel .cp-res');
   asegurar(once.length===11&&once.every(visible),'Once incompleto');
   asegurar(banco.length===window.__banco.length,'Banco incompleto');
   const i=banco.findIndex(n=>!n.disabled);
   if(i>=0){
     const anterior=window.__once.map(o=>o.jug);
     banco[i].click();
     asegurar(once.every((n,k)=>n.disabled===(encaje(window.__banco[i],window.__once[k].rol)>=2)),'Destinos incorrectos');
     once.find(n=>!n.disabled).click();
     asegurar(visible(q('#s-plantel .cp-ok')),'Falta confirmar el cambio');
     q('#s-plantel .cp-volver').click();
     asegurar(window.__once.every((o,k)=>o.jug===anterior[k]),'Cancelar alteró el once');
   }
 });
 // Jornada real del calendario local. No se exige simular toda la carrera para abrir un directo.
 if(S.club?.n!==nombre||S.division!==div)return {vistas,fallos};
 S.formacion=S.sistemaPref;S.estilo=S.estiloPref;S.plan=planDelModelo(S.modelo);
 armarTemporada();
 const tt=S.temp;
 for(const soyA of [true,false]){
   const jor=tt.jornadas.find(j=>j.t==='liga'&&j.partidos?.some(p=>tt.equipos[soyA?p.a:p.b].yo));
   asegurar(jor,'Falta la jornada de liga');
   tt.j=tt.jornadas.indexOf(jor);
   const rival=rivalDeJornada(jor),local=soyA?club:rival.club;
   const lado=soyA?'local':'visita';
   function cancha(s){
     const e=q(s);asegurar(e.dataset.local===local.n,'Debería ser local '+local.n+', figura '+e.dataset.local);
     validarClub(e,local,div,true);
   }
   await abrir('vivo-'+lado,()=>{
     const yo=miEquipo(rival),A=soyA?yo:rival,B=soyA?rival:yo;
     const info={rival,soyA,neutral:false,knock:false,tipo:'clasico',titulo:tt.ligaNombre};
     tmp={vivo:{info,A,B,an0:yo.an,jor,marc:[1,0],min:27,ev:[],
       enf:{rival:rival.club.n,cargar:[],cerrar:[]},sel:null,verJugadas:false,
       p1:{Fa:70,Fb:70},p2:{Fa:70,Fb:70},rapido:false,pausa:false,imp37:null,
       zonasA:Array(19).fill(0),zonasB:Array(19).fill(0)}};
     pintarVivo();ir('partido');
   },()=>q('#s-partido.e25-activo canvas.e25-mundo'),()=>{
      plano(q('canvas.e25-mundo'));cancha('.e25-escena');
      asegurar(q('#vvM')&&q('.e25-visor'),'Faltan marcador o relato');
   });
   await abrir('banco-'+lado,()=>{
     tmp={vel:1,pausa:true,saltar:false,posPrev:{},feed:[],tabla:tt.ac?'tabA':'tab'};
     pintarTicker();ir('temporada');
     const c=contextoSituacion(rival),clave=nombre+'|'+div+'|'+jor.k;
     const sit=elegirSituacionPara(c,clave);
     asegurar(sit,'Sin situación compatible con el rival');
     abrirSituacion(jor,rival,sit,c,clave);
   },()=>q('.e25-banda[data-etapa="elegir"]'),()=>{
     plano(q('canvas.bd-escena'));plano(q('canvas.bd-cancha'));cancha('.e25-banda');
     const banco=q('.e25-banda').dataset;
     asegurar(banco.equipo===nombre,'Cambió el cuerpo técnico al viajar');
     if(!S.sinAyudante)asegurar(['cuaderno','lapiz','banco'].includes(banco.auxiliar),'Falta el ayudante');
     const n=todos('.e25-banda .bd-marca').filter(visible).length;
     asegurar(n>=3&&n===todos('#v16-sit .v16-ops .card').length,'Órdenes de banco incompletas');
   });
   q('#v16-sit')?.remove();
 }
 return {vistas,fallos};
}

// Índice offline sin rutas absolutas. El orden no depende de qué navegador terminó antes.
function galeria(archivos,resumen,prefijo){
 const etapas={portada:'Portada',creacion:'Club de tus sueños',oferta:'Oferta',entrevista:'Entrevista',
    idea:'Idea táctica',firma:'Firma',encuentro:'Primer entrenamiento',plantel:'Plantel','vivo-local':'Vivo · local',
    'banco-local':'Banco · local','vivo-visita':'Vivo · visitante','banco-visita':'Banco · visitante'};
 const orden=Object.keys(etapas),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
 const grupos=new Map();
 for(const a of archivos.sort((a,b)=>a.pais.localeCompare(b.pais,'es')||b.nivel-a.nivel||
      a.nombre.localeCompare(b.nombre,'es')||b.div-a.div||orden.indexOf(a.paso)-orden.indexOf(b.paso))){
   const id=a.nombre+' · '+(a.div===3?'Primera':'Formativas');
   if(!grupos.has(id))grupos.set(id,[]);
   grupos.get(id).push(a);
 }
 const tarjetas=[...grupos].map(([club,lista])=>{
   const {pais,nivel}=lista[0];
   const imagenes=lista.map(({archivo,paso})=>'<figure><a href="'+archivo+'"><img loading="lazy" width="1024" height="768" src="'+
     archivo+'" alt="'+esc(club)+' · '+esc(etapas[paso])+'"></a><figcaption>'+esc(etapas[paso])+'</figcaption></figure>').join('');
   return '<article data-club="'+esc(lista[0].nombre)+'" data-pais="'+esc(pais)+'" data-nivel="'+nivel+'"><h2>'+esc(club)+'</h2><p>'+esc(pais)+' · '+
     ['','Chico','Mediano','Grande'][nivel]+'</p><section>'+imagenes+'</section></article>';
 }).join('');
 const paises=[...new Set(archivos.map(a=>a.pais))].map(p=>'<option>'+esc(p)+'</option>').join('');
 const pagina=`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>Escenario 2.5D · Revisión de clubes</title><style>
 body{max-width:1480px;padding:2rem 5vw;margin:auto;background:#0a0f11;color:#e9e6dc;font:1rem/1.5 system-ui,sans-serif}
 p,figcaption{margin:.3em 0 1.2em;color:#c3c0b7}h1,h2{font-weight:500;line-height:1.2;margin:0}
 h2{font-family:Georgia,serif;margin-top:1.5em;color:#edce89}
 nav{position:sticky;top:0;background:#0a0f11f5;padding:1em 0;border-block:1px solid #b99f5e61}
 select{background:#151e20;color:inherit;font:inherit;padding:.5em;border:1px solid #766747;margin:2px}
 section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(360px,100%),1fr));gap:1rem}
 figure{margin:0}img{display:block;width:100%;height:auto;background:#14181a}a:focus-visible{outline:3px solid #edce89}
 </style><main><h1>Carrera de DT · Escenario 2.5D</h1>
 <p>Versión ${esc(resumen.version)} · ${resumen.clubes} clubes · ${resumen.vistas} de ${resumen.esperadas} vistas · ${archivos.length} capturas de muestra · 1024 × 768</p>
 <nav><select id="club" aria-label="Club"><option value="">Todos los clubes</option>${[...new Set(archivos.map(a=>a.nombre))].sort((a,b)=>a.localeCompare(b,'es')).map(n=>'<option>'+esc(n)+'</option>').join('')}</select><select id="pais" aria-label="País"><option value="">Todos los países</option>${paises}</select>
 <select id="nivel" aria-label="Tamaño del club"><option value="">Todos los tamaños</option><option value="3">Grande</option>
 <option value="2">Mediano</option><option value="1">Chico</option></select></nav>${tarjetas}</main>
 <script>document.addEventListener('change',e=>{for(const s of document.querySelectorAll('select'))if((s.id==='club')!==(e.target.id==='club'))s.value='';window.scrollTo(0,0);for(const a of document.querySelectorAll('article'))a.hidden=Array.from(document.querySelectorAll('select')).some(s=>s.value&&a.dataset[s.id]!==s.value)})</script></html>`;
 fs.writeFileSync(path.join(salida,prefijo+'.html'),pagina);
}

async function main(){
 const ini=Date.now(),incidencias=new Set(),resultados=[],archivos=[];
 const chrome=process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe';
 const browser=await chromium.launch({headless:true,executablePath:fs.existsSync(chrome)?chrome:undefined});

 async function preparar(){
   const p=await browser.newPage({viewport:{width:1024,height:768},hasTouch:true,locale:'es-UY',
      serviceWorkers:'block',offline:true,reducedMotion:'reduce'});
   let caso=null;
   // Servir el repositorio en memoria. No se comparte una carpeta en la red local.
   await p.route('**/*',async r=>{
     const u=new URL(r.request().url());
     if(u.origin!==origen)return r.fulfill({status:200,body:'',contentType:'text/css'});
     const f=path.resolve(raiz,'.'+decodeURIComponent(u.pathname));
     if(!f.startsWith(raiz+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){
        incidencias.add('No existe '+u.pathname);
        return r.fulfill({status:404,body:''});
     }
     return r.fulfill({path:f});
   });
   p.on('pageerror',e=>incidencias.add((caso?.nombre||'Inicio')+' · '+e.message));
   p.on('console',m=>{
      if(m.type()==='error'||m.type()==='warning'&&/Se conserva|habitual|modo clásico|problema original/.test(m.text()))
         incidencias.add((caso?.nombre||'Inicio')+' · '+m.text().slice(0,220));
   });
   await p.exposeFunction('capturaEscena',async n=>{
     if(!caso?.fotos.includes(n))throw Error('Captura no solicitada');
     const archivo=nombreFoto(caso,n);
     await p.screenshot({path:path.join(salida,archivo),quality:83,animations:'disabled'});
     archivos.push({archivo,pais:caso.pais,nombre:caso.nombre,nivel:caso.nivel,div:caso.div,paso:n});
   });
   // Reproducir el acceso público sin parámetros ni preferencias previas.
   await p.goto(origen+'/index.html');
   await p.locator('.noche-portada.c75 .c75-capa').waitFor({timeout:10000});
   assert.equal(await p.locator('#e25-interruptor').getAttribute('aria-checked'),'true');
   return {p,usar:async d=>{
     caso=d;
     try{return await p.evaluate(recorrer,d)}
     catch(e){await p.reload();return {vistas:[],fallos:[e.message.slice(0,260)]}}
   }};
 }
 try{
   fs.mkdirSync(salida,{recursive:true});
   const uno=await preparar();
   const {clubes,categorias,version}=await uno.p.evaluate(()=>({
     clubes:CLUBES.map(c=>({nombre:c.n,pais:c.p,nivel:(c.nivHist??c.niv)>=4?3:(c.nivHist??c.niv)>=3?2:1})),
     categorias:DIVISIONES.map(d=>d.n),version:VERSION_JUEGO
   }));
   assert.ok(clubes.length>=88&&new Set(clubes.map(c=>c.nombre)).size===clubes.length,'Revisar catálogo');
   const equipos=clubes.filter(c=>!nom.length||nom.includes(c.nombre));
   assert.ok(!nom.length||equipos.length===new Set(nom).size,'Hay nombres de clubes desconocidos');
   const divisiones=divs.length?[...new Set(divs)]:categorias.map((_,i)=>i).reverse();
   assert.ok(divisiones.every(i=>categorias[i]),'División desconocida');
   const muestra=new Set(),niveles=new Set(),casos=[];
   for(const club of equipos){
     const clave=club.pais+'|'+club.nivel;

     const base=nom.length||!niveles.has(club.nivel);
     muestra.add(clave);niveles.add(club.nivel);
     for(const [i,div] of divisiones.entries()){
       const fotos=[];
       if(capturar&&!i)fotos.push('creacion','oferta','entrevista','idea','firma','encuentro','plantel','vivo-local','banco-local');
       if(capturar&&!casos.length)fotos.push('portada','vivo-visita','banco-visita');
       if(capturar&&base&&div!==3&&i===1)fotos.push('oferta','entrevista','firma','encuentro','vivo-local','banco-local');
       casos.push({...club,div,inicio:!i,fotos});
     }
   }
   console.log('v'+version,equipos.length,'clubes ×',divisiones.length,'categorías ·',muestra.size,'combinaciones de país/nivel');
   let puntero=0;
   async function ejecutar({usar}){
     while(puntero<casos.length){
       const d=casos[puntero++],r=await usar(d);
       resultados.push({club:d.nombre,pais:d.pais,nivel:d.nivel,categoria:categorias[d.div],...r});
       if(r.fallos.length)console.error(d.nombre,categorias[d.div],r.fallos);
       if(resultados.length%20===0)console.log(resultados.length+'/'+casos.length,Math.round((Date.now()-ini)/1000)+' s');
     }
   }
   await Promise.all(Array.from({length:Math.min(casos.length,trabajos)},async(_,i)=>ejecutar(i?await preparar():uno)));
   const vistas=resultados.reduce((s,r)=>s+r.vistas.length,0),esperadas=casos.length*10+equipos.length*2;
   const resumen={version,clubes:equipos.length,categorias:divisiones.map(i=>categorias[i]),combinaciones:muestra.size,
     segundos:Math.round((Date.now()-ini)/1000),vistas,esperadas,capturas:archivos.length,
     errores:resultados.filter(r=>r.fallos.length).length,incidencias:[...incidencias]};
   console.log(resumen);
   const prefijo=(nom.length||divs.length?'parcial':'recorrido')+(capturar?'':'-control');
   fs.writeFileSync(path.join(salida,prefijo+'.json'),JSON.stringify({resumen,resultados,archivos},null,2)+'\n');
   if(capturar)galeria(archivos,resumen,prefijo);
   assert.ok(!resumen.errores&&!incidencias.size&&vistas===esperadas,'Revisar el informe en '+salida);
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
