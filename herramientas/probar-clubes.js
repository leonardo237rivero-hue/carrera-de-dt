// node herramientas/probar-clubes.js genera una copia local y aislada del juego.
const fs=require('node:fs'),path=require('node:path');
const raiz=path.resolve(__dirname,'..');
const leer=n=>fs.readFileSync(path.join(raiz,n));
const destino=path.join(raiz,'assets/escenario/revision/clubes.html');
const sonidos=Object.fromEntries(['tribuna-cantos','tribuna-gol'].map(n=>{
 const url='assets/audio/'+n+'.mp3';
 return [url,'data:audio/mpeg;base64,'+leer(url).toString('base64')];
}));
function aislar(){
 const fetchOriginal=window.fetch.bind(window);
 window.fetch=(url,...args)=>fetchOriginal(Object.hasOwn(audios,url)?audios[url]:url,...args);
 for(const k of ['localStorage','sessionStorage']){
   const datos=new Map([['cdt-v31-sueno','1']]);
   Object.defineProperty(window,k,{value:{getItem:k=>datos.get(k)??null,setItem:(k,v)=>datos.set(k,String(v)),
    removeItem:k=>datos.delete(k),clear:()=>datos.clear(),key:i=>[...datos.keys()][i]??null,get length(){return datos.size}}});
 }
}
function visor(){
 const panel=document.createElement('dialog');
 panel.id='pruebaClub';
 panel.innerHTML=`<form><small>ESCENARIO 2.5D</small><h1>Elegí tu club</h1>
 <label>Club<select name="club"></select></label>
 <label>Categoría<select name="div"></select></label>
 <label>Empezar en<select name="paso">
 <option value="charla">Primera charla</option><option value="oferta">Oferta</option>
 <option value="previa">Después de la charla</option><option value="prensa">Conferencia (si corresponde)</option><option value="plantel">Pretemporada · Plantel</option><option value="plan">Plan de juego</option><option value="mercado">Mitad de temporada · Mercado</option>
 <option value="entrevista">Entrevista</option><option value="idea">Idea táctica</option>
 <option value="firma">Firma</option><option value="creacion">Elección de club</option>
 <option value="portada">Portada</option></select></label>
 <button>Entrar</button><p>Prueba local · Tu partida queda intacta.</p></form>`;
 document.body.append(panel);
 const f=panel.querySelector('form'),el=f.elements;
 const parametros=new URLSearchParams(location.search);
 for(const pais of [...new Set(CLUBES.map(c=>c.p))].sort((a,b)=>a.localeCompare(b,'es'))){
   const grupo=document.createElement('optgroup');grupo.label=pais;
   for(const c of CLUBES.filter(c=>c.p===pais).sort((a,b)=>a.n.localeCompare(b.n,'es')))grupo.append(new Option(c.n,c.n));
   el.club.append(grupo);
 }
 DIVISIONES.forEach((d,i)=>el.div.prepend(new Option(d.n,i)));
 for(const [k,v] of Object.entries({club:'Peñarol',div:'3',paso:'charla'})){
   el[k].value=parametros.get(k)||v;if(!el[k].value)el[k].value=v;
 }
 f.onsubmit=e=>{
   e.preventDefault();
   const url=new URL(location.href);url.search=new URLSearchParams(new FormData(f));url.searchParams.set('abrir','1');location.href=url.href;
 };
 panel.oncancel=e=>{if(!parametros.has('abrir'))e.preventDefault()};
 if(!parametros.has('abrir'))return panel.showModal();
 const volver=document.createElement('button');volver.id='otraPrueba';volver.textContent='Cambiar club';
 volver.onclick=()=>{panel.showModal();el.club.focus()};document.body.append(volver);
 const nombre=el.club.value,div=Number(el.div.value),paso=el.paso.value,club=CLUBES.find(c=>c.n===nombre);
 if(paso==='portada')return;
 if(paso==='creacion'){
   identidad();S.nombre='Martín';pasoDT32(3);paisDT32(club.p);
   [...document.querySelectorAll('#s-identidad .v32-club')].find(b=>b.querySelector('span:last-child')?.textContent===nombre).click();return;
 }
 S=nuevo();tmp={};S.rng=mul32(hashS('escenas-'+nombre+'-'+div));S.nombre='Martín';S.sonido=false;
 S.dt={rango:'maduro',origen:'amateur'};S.edadInicio=48;S.modo=MODOS[1];S.temporadasTotal=S.modo.temporadas;S.carreraCompleta=false;
 S.clubHincha=CLUBES.find(c=>c.n!==nombre);generarOfertas();
 const txt=div===3?'La directiva te ofrece el primer equipo.':'Te ofrecen trabajar con los juveniles.';
 S.ofertas=[{club,div,txt:{es:txt,pt:txt,en:txt}},...S.ofertas.filter(o=>o.club.n!==nombre).slice(0,2)];
 pintarOfertas();if(paso==='oferta')return;
 enviarCV(0);if(paso==='entrevista')return;
 const c=S.candidatura;c.resp=PREGUNTAS_DT.map(p=>p.r.findIndex(x=>x.p==='formador'));
 c.compromiso='cantera';tmp.arq='formador';ideaEntrevista();
 if(paso==='idea')return;
 elegirEstilo65(adnClub(club).id==='pragmatico'?'contra':'protagonista');confirmarIdea();
 if(paso==='firma')return;
 firmarProyecto();if(window.__sigueIdioma&&necesitaIdioma())elegirIdiomaClub(true);
 if(['previa','prensa','plantel','plan','mercado'].includes(paso)){
   const r=document.querySelector('#s-club');
   r.querySelectorAll('.v34-modo')[1].click();
   r.querySelectorAll('.v14-respuestas button')[1].click();
   r.querySelectorAll('.v14-respuestas button')[2].click();
   if(paso==='previa')return;
   if(S.pant==='club')r.querySelector('button[onclick^="elegirPrensa"]')?.click();
   if((paso==='plantel'||paso==='plan'||paso==='mercado')&&S.pant!=='plantel')verPlantel();
   if(paso==='plan'||paso==='mercado')document.querySelector('#s-plantel .cine-titulo button').click();
   if(paso==='mercado'){
     S.formacion=tmp.f;S.estilo=tmp.e;S.modelo=tmp.m;S.plan=tmp.plan;S.mercadoMitad=S.temporada;
     tmp={vel:1,pausa:false,saltar:false,posPrev:{},feed:[],tabla:S.temp.ac?'tabA':'tab'};
     for(;S.temp.j<S.temp.mitad;S.temp.j++)jugarJornada(S.temp.jornadas[S.temp.j]);
     S.temp.paro=true;paradaMitad();
     const audio=document.createElement('button');audio.type='button';audio.className='btn sec';
     const refrescar=()=>{audio.textContent=mezclaAudio.activo?'Silenciar':'Activar sonido';audio.setAttribute('aria-pressed',String(mezclaAudio.activo))};
     refrescar();
     audio.onclick=()=>{if((audio.getAttribute('aria-pressed')==='true')===mezclaAudio.activo)activarAudio();refrescar()};
     r.querySelector(':scope>.acciones').append(audio);
   }
 }
}
// file:// no permite leer los píxeles de imágenes vecinas para el grafito.
const laminas={};
for(const t of ['chica','grande'])for(const n of ['folio','contrato']){
 const k='assets/escenario/'+t+'/'+n+'.webp';
 laminas[k]='data:image/webp;base64,'+leer(k).toString('base64');
}
const html=leer('index.html').toString().replace('<head>',()=>`<head><base href="../../../"><script>(()=>{window.__papelLocal=${JSON.stringify(laminas)};const audios=${JSON.stringify(sonidos)};(${aislar})();})();</script>`)
.replace(/<script>if\('serviceWorker'.*?<\/script>/,'')
.replace('</body>',()=>`<style>
#pruebaClub{width:min(400px,91vw);max-height:95dvh;background:#101515;color:ivory;padding:clamp(16px,4vw,36px);border:1px solid #af9864;font:16px system-ui}
#pruebaClub::backdrop{background:#030706b5;backdrop-filter:blur(5px)}
#pruebaClub small,#pruebaClub label{color:#d7be89;letter-spacing:.08em;font-size:13px}
#pruebaClub h1{color:ivory;font:30px Georgia;margin:.3em 0 .7em}
#pruebaClub select,#pruebaClub button{display:block;background:#202726;color:ivory;width:100%;padding:10px;border:1px solid #41463e;margin:4px 0 14px;font:16px system-ui}
#pruebaClub button{background:#d9bc80;color:#131714;cursor:pointer}
#pruebaClub p{font-size:13px;color:#cdc9be;margin:0}
#otraPrueba{position:fixed;top:0;left:50%;transform:translateX(-50%);z-index:2147483646;background:#0b1114dc;color:#dfc997;padding:5px 10px;border:0;font:13px system-ui;cursor:pointer}
</style><script>addEventListener('load',${visor},{once:true})</script></body>`);
fs.mkdirSync(path.dirname(destino),{recursive:true});fs.writeFileSync(destino,html);console.log(destino);
