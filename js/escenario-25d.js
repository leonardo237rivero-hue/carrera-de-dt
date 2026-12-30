// Escenario 2.5D, fase 1. La simulación es la única autora del partido.
// Entrada y salida de pantalla por DOM. No hay reemplazos de funciones globales.
(() => {
'use strict';
if(typeof document==='undefined'||typeof MutationObserver==='undefined')return;
const pista=document.getElementById('s-partido'),portada=document.getElementById('s-portada');
if(!pista||!portada||window.__escenario25d)return;
window.__escenario25d=true;
const preferencia='cdt-escenario-25d',reducido=matchMedia('(prefers-reduced-motion: reduce)');
const {sin,cos,exp,min,max,abs,floor,PI}=Math,lim=u=>min(1,max(0,u));
const curva=u=>lim(u)**2*(3-2*lim(u));
const tr=(a,b,c)=>typeof t3==='function'?t3(a,b,c):a;
// El acceso normal arranca en 2.5D. Sólo una elección explícita lo desactiva.
let encendido=true,estilo,sesion,pendiente=null,version=0,activarSensor=false;
try{encendido=localStorage.getItem(preferencia)!=='0'}catch{}
const desdeURL=new URLSearchParams(location.search).get('escenario');
if(desdeURL==='0'||desdeURL==='1')encendido=desdeURL==='1';
function modoVista25(){document.documentElement.classList.toggle('dt25-activo',encendido)}
modoVista25();
function ajustes(){
 const panel=portada.querySelector('.noche-ajustes .noche-panel');
 if(!panel||panel.querySelector('#e25-interruptor'))return;
 const b=document.createElement('button');
 b.type='button';b.id='e25-interruptor';b.setAttribute('role','switch');
 const permiso=document.createElement('button');
 permiso.id='e25-inclinar';permiso.type='button';
 permiso.textContent=tr('Activar inclinación','Ativar inclinação','Enable tilt');
 permiso.onclick=pedirSensor;
 permiso.style.cssText='width:100%;padding:12px;background:none;color:#efce83;border:0;cursor:pointer;font:500 15px Barlow,sans-serif';
 const rotulo=()=>{
   permiso.hidden=!encendido||activarSensor||reducido.matches||typeof window.DeviceOrientationEvent?.requestPermission!=='function';
   b.setAttribute('aria-checked',String(encendido));
   b.innerHTML='<span>'+tr('Escenario 2.5D','Cenário 2.5D','2.5D stadium')+'</span><strong style="color:'+(encendido?'#efce83':'#cfccc4')+'">'+(encendido?tr('Sí','Sim','On'):tr('No','Não','Off'))+'</strong>';
 };
 b.style.cssText='display:flex;align-items:center;justify-content:space-between;min-height:46px;width:100%;border:none;border-block:1px solid #c6ad734a;color:#f2ede0;background:transparent;font:500 16px Barlow,sans-serif;margin-top:12px;padding:0 2px;cursor:pointer';
 b.onclick=()=>{
   encendido=!encendido;modoVista25();rotulo();
   try{localStorage.setItem(preferencia,encendido?'1':'0')}catch{}
   if(desdeURL!==null){try{const u=new URL(location.href);u.searchParams.delete('escenario');history.replaceState(history.state,'',u.href)}catch{}}
   if(encendido)pedirSensor();
   sincronizar();
 };
 rotulo();panel.querySelector('#noche-audio')?.before(b);
 if(!b.parentElement)panel.append(b);
 b.after(permiso);
 const raiz=document.documentElement;
 const ampliar=raiz.requestFullscreen||raiz.webkitRequestFullscreen;
 const salir=document.exitFullscreen||document.webkitExitFullscreen;
 if(!ampliar||!salir||document.fullscreenEnabled===false)return;
 const tv=document.createElement('button'),aviso=document.createElement('small');
 tv.id='e25-tv';tv.type='button';tv.style.cssText=b.style.cssText;tv.style.marginTop='0';
 const activo=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
 function mostrarTV(){
   tv.textContent=activo()?tr('Salir de pantalla completa','Sair da tela cheia','Exit fullscreen'):tr('Pantalla completa','Tela cheia','Fullscreen');
   const icono=document.createElement('span');icono.setAttribute('aria-hidden','true');icono.style.color='#efce83';
   icono.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="'+(activo()?'M9 2v7H2M15 2v7h7M9 22v-7H2M15 22v-7h7':'M9 3H3v6M15 3h6v6M9 21H3v-6M15 21h6v-6')+'"/></svg>';
   tv.append(icono)
 }
 tv.actualizar=mostrarTV;mostrarTV();aviso.setAttribute('role','status');
 tv.onclick=async()=>{
   aviso.textContent='';
   try{await (activo()?salir.call(document):ampliar.call(raiz));mostrarTV()}
   catch{aviso.textContent=tr('Pantalla completa no disponible en este navegador.','Tela cheia indisponível neste navegador.','Fullscreen unavailable in this browser.')}
 };
 permiso.after(tv,aviso);
}
for(const evento of ['fullscreenchange','webkitfullscreenchange']){
 document.addEventListener(evento,()=>document.getElementById('e25-tv')?.actualizar?.())
}
async function pedirSensor(){
 if(!encendido||reducido.matches||!window.DeviceOrientationEvent)return;
 try{
  const sensor=window.DeviceOrientationEvent;
  activarSensor=typeof sensor.requestPermission!=='function'||await sensor.requestPermission()==='granted';
  sesion?.inclinacion();
 }catch{activarSensor=false}
 const b=document.getElementById('e25-inclinar');
 if(b)b.hidden=activarSensor||!encendido||reducido.matches;
}
reducido.addEventListener('change',()=>{
 const b=document.getElementById('e25-inclinar');
 if(b)b.hidden=activarSensor||!encendido||reducido.matches||typeof window.DeviceOrientationEvent?.requestPermission!=='function';
});
function encuentro(){
 if(!encendido||!pista.matches('.on[data-fase="vivo"]')||typeof tmp==='undefined'||typeof S==='undefined')return null;
 const V=tmp?.vivo,i=V?.info;
 if(!V?.marc||!i?.rival?.club||!S.club||S.pant!=='partido'||S.esSeleccion)return null;
 if(!pista.querySelector('#vvPanel:empty')||!pista.querySelector('.banco-escena'))return null;
 return V;
}
function hoja(){
 if(estilo)return estilo;
 estilo=new Promise((ok,error)=>{
   const l=document.createElement('link');l.rel='stylesheet';l.href='css/escenario-25d.css?v='+VERSION_JUEGO;
   l.onload=ok;l.onerror=()=>{l.remove();estilo=null;error(new Error('estilo'))};
   document.head.append(l);
 });
 return estilo;
}
const fotos='pasto tecnico grito fuego banco lluvia humo flash papeles vidrio cielo radio tablero'.split(' ');
// El orden del marcador es A, B incluso cuando dirigimos a B. La grada
// pertenece a la sede, el técnico y el ayudante a nuestro club.
const canchasUY25={
 "Nacional": "parque-central",
 "Defensor Sporting": "franzini",
 "Danubio": "jardines",
 "Liverpool": "belvedere",
 "Montevideo Wanderers": "viera",
 "Cerro": "troccoli",
 "Racing de Montevideo": "roberto",
 "Boston River": "campeones",
 "Plaza Colonia": "suppici",
 "Cerro Largo": "ubilla",
 "Progreso": "paladino",
 "Rampla Juniors": "olimpico",
 "River Plate de Montevideo": "saroldi"
};
function sedeBanda25(local,visita,neutral){
 const id=identidad25(local,S.division),base=S.division<3;
 const nivel=neutral?3:id.nivel;
 const escala=base?[0,.14,.20,.26][nivel]:[0,.37,.68,1][nivel];
 const fondo=neutral?'assets/v15/noche-europea.jpg':base?id.predio:id.fondoEstadio;
 const nombre=neutral?tr('Sede neutral','Sede neutra','Neutral venue'):base?id.sede:id.estadio;
 const cancha=neutral?{...id,especial:'',nombre:'',secundario:visita.c[0]===id.primario?visita.c[1]:visita.c[0]}:id;
 // El color del cielo, la humedad y la hora de la lámina se mantienen al
 // pasar al banco. La elección de encuadre no consume azar del partido.
 const variante=[...cancha.nombre].reduce((v,c)=>(v*31+c.charCodeAt(0))>>>0,13);
 const clima=base?'predio':({penarol:'lluvia',boca:'noche',river:'noche',nacional:'tarde',barcelona:'noche',madrid:'cubierta'})[cancha.especial]||
   (/flamengo|al-hilal|marsella|corinthians|la-galaxy|inter-miami|liverpool-fc/.test(fondo)?'tarde':
     /milan|bayern-munchen|al-nassr/.test(fondo)?'cubierta':['noche','lluvia','noche','noche'][variante%4]);
 return {...cancha,local,visita,neutral:!!neutral,lugar:nombre,base,nivel,fondo,escala,clima,variante,
   fotoUY:!window.EdicionFicticia&&!neutral&&!base&&cancha.pais==="Uruguay"&&canchasUY25[local.n],
   carbonero:!base&&cancha.especial==='penarol'};
}
function identificarBanda25(nodo,id){
 marcarClub25(nodo,id);
 nodo.dataset.local=id.nombre;
 nodo.dataset.estadio=id.lugar;
 nodo.dataset.luz=id.clima;
}
// El estadio se compone una vez. De cada vista se conserva la arquitectura
// hasta el pie de la grada; la cancha vacía y el banco forman planos aparte.
async function fondoBanda25(id){
 if(id.carbonero)return {};
 const generico=id.base?'assets/v31/ciudad-deportiva-media.jpg':
   ['','assets/v31/estadio-chico.jpg','assets/v31/estadio-medio.jpg','assets/v15/noche-europea.jpg'][id.nivel];
 const abrir=async url=>{
   if(!url)return null;
   try{const img=new Image();img.decoding='async';img.src=url;await img.decode();return img}catch{return null}
 };
 const piso='assets/escenario/aromos/ciudad.webp';
 const [principal,verde]=await Promise.all([abrir(id.fondo),
   (id.base||id.clima==='tarde')&&id.fondo!==piso?abrir(piso):null]);
 const img=principal||(id.fondo!==generico?await abrir(generico):null);
 return {img,verde:id.fondo===piso&&principal?principal:verde}
}
// Sólo la franja de pasto limpio del predio, sin gradas ni marcas de club.
// Una cal discontinua y dos bandas de corte acompañan la fuga de la cancha.
function campoSeco25(g,id,verde){
 g.save();
 const solIzq=id.especial==='boca'||id.especial==='nacional'||id.variante%2===0;
 if(solIzq){g.translate(1600,0);g.scale(-1,1)}
 g.drawImage(verde,0,verde.height*.472,verde.width,verde.height*.528,0,439,1600,461);
 g.restore();
 const rasante=g.createLinearGradient(solIzq?0:1600,440,solIzq?1450:150,750);
 rasante.addColorStop(0,'#ffc17030');rasante.addColorStop(.55,'#16282921');rasante.addColorStop(1,'#091c3070');
 g.fillStyle=rasante;g.fillRect(0,440,1600,460);
 for(let i=-3;i<5;i+=2){
   const x=700+i*195;
   g.fillStyle='#112c2022';g.beginPath();g.moveTo(x,440);g.lineTo(x+195,440);
   g.lineTo(700+(i+1)*515,900);g.lineTo(700+i*515,900);g.fill()
 }
 // El campo tiene una banda blanca pintada con el mismo grano que el césped.
 g.fillStyle='#fff9d674';g.beginPath();g.moveTo(35,443);g.lineTo(1384,900);g.lineTo(1430,900);g.lineTo(44,443);g.fill();
 for(let i=0;i<1040;i++){
   const k=i/1040;
   g.fillStyle=i%2?'#22311a5e':'#fffce54c';
   g.fillRect(37+1369*k+sin(i*1.41)*(7+24*k),443+457*k,1+k*6,.7+k*1.3)
 }
 g.fillStyle='#f8f0d277';g.fillRect(35,443,1565,1.8);
}
function mallaPredio25(g){
 // Cerco de tejido, sin cartelería luminosa ni vallado de un primer equipo.
 g.save();g.beginPath();g.rect(0,372,1600,67);g.clip();
 for(const n of [1,-1]){
   g.beginPath();
   for(let x=-50;x<1651;x+=14){g.moveTo(x,372);g.lineTo(x+n*42,439)}
   g.lineWidth=.78;g.strokeStyle='#1b242365';g.stroke()
 }
 g.fillStyle='#1b2928a8';g.fillRect(0,375,1600,2);
 for(let x=11;x<1600;x+=132){
   g.fillRect(x,373,3,66);g.fillStyle='#ffeec572';g.fillRect(x,373,.9,66);g.fillStyle='#1b2928a8'
 }
 g.restore();
}
function componerBanda25(id,{img,verde},pasto){
 if(id.carbonero)return pasto;
 const cuadro=document.createElement('canvas');
 cuadro.width=min(pasto.width,1600);cuadro.height=Math.round(cuadro.width*9/16);
 const g=cuadro.getContext('2d'),s=cuadro.width/1600;
 g.scale(s,s);
 if(img){
   // Recorte normalizado de cada tribuna, en el orden izquierda, arriba,
   // ancho y altura. Los recintos con un punto de fuga elevado se aproximan.
   const cuadroDe={
    'noche-europea':[.316,0,.684,.62],'estadio-chico':[0,.046,1,.385],
    'estadio-medio':[0,.045,1,.49],'boca-juniors':[.13,.174,.86,.435],
    'river-plate':[.045,0,.94,.64],'nacional':[.025,.033,.975,.46],
    'real-madrid':[.017,.05,.98,.722],'barcelona':[.056,.22,.935,.338],
    'boca-juniors-cantera':[.09,.03,.90,.42],'penarol-cantera':[0,0,1,.50],
    'nacional-cantera':[0,.02,1,.565],
    'barcelona-cantera':[.1,0,.90,.536],'river-plate-cantera':[0,0,1,.46],
    'cantera-chica':[.11,0,.885,.53],'ciudad-deportiva-media':[.18,0,.82,.47],
    'entrenamiento':[.38,0,.62,.385],'ciudad':[0,0,1,.427],
    'encuentro-predio':[0,0,1,.52]
   };
   const nombre=img.src.split('/').at(-1).split('.')[0];
   let [x,y,w,h]=cuadroDe[nombre]||[0,0,1,id.base?.52:.59];
   if(!id.especial&&img.src.endsWith(id.fondo)){
     const recorte=.036*(id.variante%5);
     x+=recorte*w*(id.variante%2);y+=recorte*h;w*=1-recorte;h*=1-recorte
   }
   if(nombre==='real-madrid-cantera'){
     // Valdebebas está pintado desde el aire. Alineamos el techo del
     // edificio con el horizonte para mirar desde el césped.
     g.drawImage(img,.14*img.width,0,.77*img.width,.255*img.height,0,0,1600,283);
     g.drawImage(img,.468*img.width,.406*img.height,.402*img.width,.106*img.height,0,281,1600,162);
   }else g.drawImage(img,x*img.width,y*img.height,w*img.width,h*img.height,0,0,1600,443);

   const velo=g.createLinearGradient(0,0,0,446);
   velo.addColorStop(0,id.base?'#0c14294a':'#0c142942');
   velo.addColorStop(.52,id.base?'#131b3134':'#0a1a3035');
   velo.addColorStop(1,id.base?'#1827205a':'#050e1bc7');
   g.fillStyle=velo;g.fillRect(0,0,1600,445);
 }else{
   // Si no está la sede sin conexión, se conserva la escena y su identidad.
   g.drawImage(pasto,0,0,pasto.width,pasto.height*.26,0,0,1600,445);
 }
 if(verde)campoSeco25(g,id,verde);
 else{
   g.save();
   const espejo=!id.especial&&id.variante%2;
   if(espejo){g.translate(1600,0);g.scale(-1,1)}
   g.drawImage(pasto,0,pasto.height*.503,pasto.width,pasto.height*.497,0,440,1600,460);
   if(id.clima!=='lluvia'){
     const mate=g.createLinearGradient(0,440,0,900);
     mate.addColorStop(0,id.clima==='cubierta'?'#37725b82':'#172f3755');mate.addColorStop(.9,'#15332922');
     g.fillStyle=mate;g.fillRect(0,440,1600,460)
   }
   g.restore()
 }
 const sombra=g.createLinearGradient(0,403,0,482);
 sombra.addColorStop(0,'#08101800');sombra.addColorStop(.46,id.base?'#162719a8':'#061016ef');sombra.addColorStop(1,'#060e1600');
 g.fillStyle=sombra;g.fillRect(0,403,1600,80);
 if(id.base){mallaPredio25(g);return cuadro}
 // El cordón separa las primeras filas del campo. Deja libre la malla
 // cuando hay poco público en un predio de divisiones juveniles.
 g.fillStyle='#0b101bce';g.fillRect(0,420,1600,18);
 g.globalAlpha=.64;g.fillStyle=id.primario;g.fillRect(0,421,1600,2);
 g.fillStyle=id.secundario;g.fillRect(0,434,1600,2);
 g.fillStyle='#0f1422';for(let x=0;x<1600;x+=67)g.fillRect(x,418,3,21);
 return cuadro
}
async function laminas(id){
 const carpeta=innerWidth<=720||max(innerWidth,innerHeight)<=860?'chica':'grande';
 const arte={};
 const capas=fotos.filter(k=>!(id.base&&['tablero','fuego','humo','flash','papeles','cielo'].includes(k))&&
   (id.clima==='lluvia'||!['lluvia','vidrio'].includes(k)));
 const [fondo]=await Promise.all([fondoBanda25(id),hoja(),...capas.map(async k=>{
   const img=new Image();img.decoding='async';img.src=arte25(k,carpeta);
   await img.decode();arte[k]=img;
 })]);
 arte.cataldi=await tribunaLocal25(id,carpeta,fondo,arte.pasto);
 if(!arte.cataldi)arte.pasto=componerBanda25(id,fondo,arte.pasto);
 return {arte,carpeta};
}
// Usar el control de pausa del juego. Un clic manual cancela la reanudación.
function esperaTribuna(V){
 if(reducido.matches||V.min>1||V.pausa||!V.p1?.ev||V.ev.some(e=>e.t!=='nota'))return null;
 const b=pista.querySelector('.controles-banco button[onclick*="pausarVivoInterior"]');
 if(!b)return null;
 b.click();
 if(!V.pausa)return null;
 let activa=true;
 const fin=()=>{
   if(!activa)return;
   activa=false;clearTimeout(limite);b.removeEventListener('click',manual);
   if(b.isConnected&&encuentro()===V&&V.pausa)b.click()
 };
 const manual=()=>{activa=false;clearTimeout(limite)};
 const limite=setTimeout(fin,7800);
 b.addEventListener('click',manual,{once:true});
 return fin
}
async function sincronizar(){
 const V=encuentro(), panel=pista.querySelector('#vvPanel');
 if(sesion&&(sesion.V!==V||!sesion.c.isConnected)) {sesion.salir();sesion=null}
 if(!V){if(pendiente){pendiente=null;version++}return}
 if(sesion||pendiente===V)return;
 const n=++version;pendiente=V;
 const continuar=esperaTribuna(V);
 vigilarPanel.disconnect();vigilarPanel.observe(panel,{childList:true});
 try{
   const rival=V.info.rival.club;
   const id=sedeBanda25(V.info.soyA?S.club:rival,V.info.soyA?rival:S.club,V.info.neutral);
   const {arte,carpeta}=await laminas(id);
   if(version!==n||encuentro()!==V)return;
   sesion=montar(V,arte,carpeta,id,continuar);
   sesion.iniciar();
 }catch(e){
   if(n!==version)return;
   sesion?.salir();sesion=null;
   console.warn('Escenario 2.5D sin recursos. Se conserva el vivo habitual.',e);
 }finally{if(sesion?.V!==V)continuar?.();if(n===version)pendiente=null}
}
const vigilarPanel=new MutationObserver(sincronizar);
new MutationObserver(sincronizar).observe(pista,{attributes:true,attributeFilter:['class','data-fase'],childList:true});
new MutationObserver(ajustes).observe(portada,{childList:true,subtree:true});
ajustes();sincronizar();

// Solo observa eventos ya aplicados y el progreso visible de la jugada en curso.
function montar(V,arte,carpeta,id,continuar){
 const propio=V.info.soyA,visitante=id.visita.n;
 const local=id.local.n,equipo=lado=>lado==='a'?local:visitante;
 const recibimiento=V.min<=1&&V.ev.every(e=>e.t==='nota');
 const entrada=document.createElement('div');entrada.className='cds-llegada';
 const nombre=document.createElement('strong');nombre.textContent=id.lugar;
 const cruce=document.createElement('span');cruce.textContent=local+'  ·  '+visitante;
 entrada.append(nombre,cruce);
 const cont=pista.querySelector('.controles-banco'),marc=pista.querySelector('.marcador-editorial'),audio=pista.querySelector('.mezcla-audio');
 const c=document.createElement('canvas'),g=c.getContext('2d',{alpha:false}),publico=crearPopular(id);
 const escenario=document.createElement('div');escenario.className='e25-escena';
 identificarBanda25(escenario,id);
 c.className='e25-mundo';c.setAttribute('aria-hidden','true');escenario.append(c);
 const pulso=document.createElement('details');
 pulso.className='tv25-pulso';
 const control=document.createElement('summary');
 const clave=document.createElement('span');clave.className='cds-clave';
 clave.textContent=tr('Lectura del juego','Leitura do jogo','Match view');
 control.textContent=tr('Pizarra','Prancheta','Tactics');
 const plano=document.createElement('div');plano.className='tv25-plano';
 const nota=document.createElement('small');nota.textContent=local+'   /   '+visitante;
 pulso.append(control,clave,plano,nota);pulso.open=false;
 pulso.addEventListener('toggle',()=>control.textContent=pulso.open?tr('Volver a la tribuna ×','Voltar à torcida ×','Back to stands ×'):tr('Pizarra','Prancheta','Tactics'));
 plano.innerHTML='<svg width="0" height="0" style="position:absolute">'+kitDelCampo25.defs+'</svg>'+kitDelCampo25.lineas;
 let consigna=null;
 const alturaBloque=()=>{const n=Number(pista.querySelector('#gvBloque')?.dataset.nivel??1);return (n-1)*6*(propio?1:-1)};
 const jugadores=[];
 function alinear(){
 const pasoBloque=alturaBloque();let k=0;
 for(const [equipo,lado] of [[V.A,'a'],[V.B,'b']]){
   const colores=identidad25(lado==='a'?id.local:id.visita,S.division);
   for(const o of equipo.once||[]){
     const ficha=jugadores[k]?.ficha||document.createElement('i');ficha.className=lado;
     const x=(lado==='a'?1:-1)*(o.y*.48-47),y=(lado==='a'?o.x:100-o.x);
     ficha.title=o.jug?.nom||o.rol;

     if(!jugadores[k]||jugadores[k].portero!==(o.rol==='POR')||jugadores[k].lado!==lado)ficha.innerHTML=kitDelCampo25.shirt(colores,o.rol==='POR');
     if(!ficha.parentNode)plano.append(ficha);
     const propioDT=(lado==='a')===propio;
     jugadores[k++]={ficha,lado,x:50+x+(propioDT?pasoBloque*(o.rol==='POR'?.26:1):0),y,portero:o.rol==='POR'}
   }
 }
 while(jugadores.length>k)jugadores.pop().ficha.remove();
 }
 // Separar marcas cercanas manteniendo el arquero en su sitio.
 function ubicar(puntos){
   for(let n=0;n<5;n++)for(let i=0;i<puntos.length;i++)for(let k=0;k<i;k++){
     const a=puntos[i],b=puntos[k],dx=a.x-b.x||.01,dy=(a.y-b.y)*.648,d=Math.hypot(dx,dy);
     if(d>=6.7)continue;
     const empuje=(6.7-d)/d;
     for(const [p,j,signo] of [[a,i,1],[b,k,-1]]){
       if(jugadores[j].portero)continue;
       p.x=Math.max(6,Math.min(94,p.x+signo*dx*empuje*.54));
       p.y=Math.max(5,Math.min(95,p.y+signo*dy*empuje*.84))
     }
   }
   puntos.forEach(({x,y},i)=>{const estilo=jugadores[i].ficha.style;estilo.left=x+'%';estilo.top=y+'%'})
 }
 alinear();ubicar(jugadores.map(({x,y})=>({x,y})));
 const trayecto=document.createElementNS('http://www.w3.org/2000/svg','svg');
 trayecto.setAttribute('viewBox','0 0 100 100');trayecto.setAttribute('preserveAspectRatio','none');
 trayecto.classList.add('cds-trazo');trayecto.setAttribute('aria-hidden','true');
 trayecto.innerHTML='<path fill="none" stroke="#e3be75" stroke-dasharray="1.2 1" stroke-width=".42"/><circle fill="none" stroke="#f8ce75" stroke-width=".34" r="4.4"/>';
 plano.append(trayecto);
 const balon=document.createElement('b');plano.append(balon);
 let replegar=0,ultimoPaso=-1;balon.hidden=true;
 function moverBloques(seg){
   if((!pulso.open&&balon.hidden)||reducido.matches||V.pausa||seg<replegar||Math.floor(seg*2)===ultimoPaso)return;
   ultimoPaso=Math.floor(seg*2);
   alinear();
   ubicar(jugadores.map((j,i)=>{
     const paso=seg*.95+i*.49;
     return {x:j.x+(j.portero?.5:1.6)*Math.sin(paso)+Math.sin(seg*.47)*1.6,
       y:j.y+Math.sin(seg*.58)*2+Math.cos(paso)*1.3}
   }));
   if(!balon.hidden){plano.classList.remove("cds-zona");nota.textContent=local+"   /   "+visitante}
   balon.hidden=true
 }
 function reconstruir(e){
   if(!['llegada','gol'].includes(e.t)||!(e.zona>=1&&e.zona<=18))return;
   const dir=e.l==='a'?1:-1,z=dir===1?e.zona:espejoZona(e.zona);
   const x=(Math.floor((z-1)/3)+.5)*100/6,y=((z-1)%3+.5)*100/3;
   nota.textContent=tr('Recreación','Reconstituição','Illustration')+' · '+e.m+'′ · '+equipo(e.l)+' · '+(e.t==='gol'?tr('Gol','Gol','Goal'):tr('Llegada','Ataque','Attack'));
   const ajustar=v=>Math.max(4,Math.min(96,v));
   alinear();
   ubicar(jugadores.map(j=>{
     const avance=dir*(j.lado===e.l?26:4);
     return {x:j.portero?j.x:Math.max(12,Math.min(88,j.x+avance*.66+(x-j.x)*.16)),
       y:ajustar(j.y+(y-j.y)*(j.portero?.15:.32))}
   }));
   plano.style.setProperty('--zona-x',x+'%');plano.style.setProperty('--zona-y',y+'%');
   trayecto.firstChild.setAttribute('d','M50 50 L'+((50+x)/2)+' '+y+' L'+x+' '+y);
   trayecto.lastChild.setAttribute('cx',x);
   trayecto.lastChild.setAttribute('cy',y*.648);
   trayecto.lastChild.setAttribute('transform','scale(1 1.5432)');
   plano.classList.add('cds-zona');
   if(!reducido.matches&&pulso.open)trayecto.animate([{opacity:0},{opacity:1}],{duration:660});
   replegar=t+4.5;balon.hidden=false;balon.style.left=x+'%';balon.style.top=y+'%';
   balon.getAnimations().forEach(a=>a.cancel());
   if(!reducido.matches&&pulso.open)balon.animate([{left:'50%',top:'50%'},{left:(50+x)/2+'%',top:y+'%'},{left:x+'%',top:y+'%'}],{duration:950,easing:'ease-out'})
 }
 const leer=tr('Leé el partido','Leia o jogo','Read the match');
 const lectura=document.createElement('button');lectura.type='button';lectura.className='e25-leer';
 lectura.innerHTML='<svg width="31" height="22" viewBox="0 0 31 22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M1 1H30V21H1ZM15.5 1V21M1 6H6V16H1M30 6H25V16H30"/><circle cx="15.5" cy="11" r="4"/></svg><span>'+leer+'</span>';
 lectura.setAttribute('aria-expanded','false');lectura.setAttribute('aria-controls','vvZonas');
 const cerrar=document.createElement('button');cerrar.type='button';cerrar.className='e25-cerrar';cerrar.textContent=tr('Volver al banco','Voltar ao banco','Back to the bench')+'  ×';
 const visor=document.createElement('button');visor.type='button';visor.className='e25-visor';
 visor.innerHTML='<span><i></i>'+tr('EN VIVO','AO VIVO','LIVE')+'  ·  '+tr('Partido','Partida','Match')+'</span><b aria-live="polite"></b>';
 const boletin=visor.querySelector('b');
 const historial=document.createElement('div');historial.className='e25-historial';
 const sello=document.createElement('div');sello.className='e25-sede';sello.textContent=id.lugar.toUpperCase();
 if(id.lugar.length>25)sello.classList.add('e25-sede-larga');
 
 let lector='',vuelta=null;
 const abort=new AbortController();
 const ambienteLocal25=gradaSonora25(local,abort.signal);
 function oir(el,evento,fn,op={}){el?.addEventListener(evento,fn,{...op,signal:abort.signal})}
 function abrirPanel(modo){
   if(!lector)vuelta=document.activeElement;
   lector=modo;pista.dataset.e25Panel=modo;
   lectura.setAttribute('aria-expanded',String(modo==='mapa'));
   visor.setAttribute('aria-expanded',String(modo==='radio'));
   if(modo){if(audio)audio.open=false;cerrar.focus({preventScroll:true})}
   else if(vuelta?.isConnected)vuelta.focus({preventScroll:true});
 }
 function mostrarRelatos(){
   historial.replaceChildren();
   const h=document.createElement('strong');h.textContent=tr('Desde la cabina','Da cabine','From the booth');historial.append(h);
   for(const l of lineas.slice(-9).reverse()){
     const fila=document.createElement('p'),num=document.createElement('b');num.textContent=l[0]+'′';fila.append(num,l[1]);historial.append(fila);
   }
   abrirPanel('radio');
 }
 let t=0,inicio=0,estado='',ultimo=V.ev.length-1,minuto=V.min,antes=V.marc.slice(),
     bajo=-10,celebrar=-10,golVisita=-10,ataque=-10,protesta=-10,tuGol=-10,
     jugada=null,desdeJugada=-10,ultimaLlegada=-10,llegadaPropia=false,
     texto='',caduca=-1,relato='',lineas=[],camX=0,camY=0,objetivoX=0,objetivoY=0,
     origen=null,alto=0,ancho=0,dpr=1,ratio=1,vertical=false,raf=0,previo=0,quieto=false;
 const chico=carpeta==='chica',presupuesto=chico?30:56;
 const inicioRadio=id.carbonero?tr('Rueda la pelota en el Campeón del Siglo.','Bola rolando no Campeón del Siglo.','Kick-off at the Campeón del Siglo.'):
   tr('Rueda la pelota','Bola rolando','Kick-off')+' · '+id.lugar;
 const disputa=tr('Se juega en la mitad de la cancha.','Jogo disputado no meio.','A battle in midfield.');
 const patron=pat=>pat&&typeof nomPatron==='function'?String(nomPatron(pat)||'').replace(/<[^>]+>/g,''):'';
 function registrar(m,s){
   if(!s)return;
   if(lineas.at(-1)?.[1]!==s||lineas.at(-1)?.[0]!==m)lineas.push([m,s]);
   if(lineas.length>30)lineas.shift();
   relato=s;caduca=t+2.6;
 }
 function cronica(e){
   if(e.t==='nota')return tr('Novedades desde el banco.','Novidades do banco.','News from the bench.');
   if(!['a','b'].includes(e.l))return '';
   const pat=patron(e.pat);
   const quien=equipo(e.l);
   if(e.t==='gol')return tr('¡Gol de ','Gol de ','Goal for ')+quien+'!'+(pat?' '+pat+'.':'');
   if(e.t==='llegada')return quien+' · '+(pat||tr('Llegada','Ataque','Attack'))+tr('. No entró.','. Não entrou.','. No goal.');
   return '';
 }
 function leerJuego(){
   const j=pista.querySelector('#v14-jugada.on');
   // v14 renueva la cabecera por acción, aun si hay dos en el mismo minuto.
   const cab=j?.querySelector('.v14-jug-cab')||null;
   if(cab!==jugada){jugada=cab;desdeJugada=t}
   const esLocal=j&&j.classList.contains('mia')===propio;
   const a=V.marc[0]>antes[0],b=V.marc[1]>antes[1];
   if(a||b){
     if(a)celebrar=t;
     if(b)golVisita=t;
     if(a===propio)tuGol=t;
     antes=V.marc.slice();
   }
   if(V.ev.length<=ultimo)ultimo=-1;
   for(;ultimo<V.ev.length-1;){
     const e=V.ev[++ultimo];reconstruir(e);
     if(e.t==='llegada'){
       ultimaLlegada=t;llegadaPropia=(e.l==='a')===propio;
       if(e.l==='a')ataque=t;
       else if(V.marc[0]<=V.marc[1]&&V.min>=30)protesta=t;
       else bajo=t;
     }
     registrar(e.m,cronica(e));
   }
   const dif=antes[0]-antes[1],m=V.min;
   // El festejo sólo arranca cuando el motor suma el tanto al marcador.
   let prox='cantando';
   if(t-celebrar<3.25&&celebrar>golVisita)prox='gol';
   else if(t-golVisita<2.1&&golVisita>celebrar)prox='silencio';
   else if(j)prox=esLocal?'alentando':'silencio';
   else if(t-golVisita<5.1&&golVisita>celebrar||t-protesta<2.05)prox='puteando';
   else if(t-bajo<1.45)prox='silencio';
   else if(t-ataque<2||m>=78&&dif===0)prox='alentando';
   else if(m<=5&&t<4)prox='llegando';
   else if(dif<0&&m>65&&m%14<7)prox='puteando';
   else if((m>=25&&m<35||m>=55&&m<65)&&dif>=0)prox='alentando';
   pista.classList.toggle("cierre25",!V.rapido&&!!demoraCierre25(m,dif));
   if(prox!==estado){ambienteLocal25(prox);estado=prox;inicio=t;pista.dataset.hinchada=estado}
   const parte=cab?.textContent.split('·').slice(1).join('·').trim();
   const remate=j?.querySelector('.v14-jug-pie')?.textContent===tr('Remate','Finalização','Shot');
   const definicion=j?.classList.contains('gol')?tr('¡Entró!','Entrou!','It’s in!'):
     j?.classList.contains('defensa')?tr('Se salvó.','Se salvou.','Close call.'):
     remate?tr('¡Remate!','Finalização!','Shot!'):parte||tr('Ataque','Ataque','Attack');
   const accion=j?equipo(esLocal?'a':'b')+' · '+definicion:'';
   if(m>4&&!V.ev.length)caduca=-1;
   const titular=t<caduca&&relato?relato:!m||m<5?inicioRadio:m===46?tr('Arranca el complemento.','Começa o segundo tempo.','Second half underway.'):
       m>=80?tr('Se juegan los últimos minutos.','Últimos minutos.','Into the final minutes.'):
       dif===0?disputa:equipo(dif>0?'a':'b')+tr(' está en ventaja.',' está em vantagem.',' lead.');
   const decir=V.pausa?tr('Partido en pausa.','Partida em pausa.','Match paused.'):accion||titular;
   if(texto!==decir){texto=decir;visor.classList.toggle('e25-largo',decir.length>37);boletin.textContent=decir;visor.title=decir+' · '+tr('Abrir relato','Abrir narração','Open commentary')}
   if(minuto!==m||a||b||!marc.hasAttribute('aria-label')){minuto=m;marc.setAttribute('aria-label',local+' '+antes[0]+' – '+antes[1]+' '+visitante+' · '+m+'′')}
 }
 // Coordenadas del arte de fondo (1600 × 900). El banco, la cámara y los
 // instrumentos tienen planos propios. Los actores siempre son dibujos completos.
 const atlasPopular=document.createElement('canvas');
 atlasPopular.width=chico?1120:1600;atlasPopular.height=chico?217:310;
 const grada=atlasPopular.getContext('2d');
 let lote='',factor=1,centroX=0,horizonte=0,anchoPanel=0;
 function medir(){
   ancho=innerWidth;alto=innerHeight;ratio=ancho/alto;vertical=ratio<1.04;
   dpr=min(devicePixelRatio||1,1.75,Math.sqrt((chico?970000:1740000)/(ancho*alto)));
   c.width=Math.round(ancho*dpr);c.height=Math.round(alto*dpr);
   factor=max(ancho/1600,alto*(vertical?1.02:1.49)/1600);
   centroX=ancho*(vertical?.5:.387);
   horizonte=alto*(vertical?.28:.312);
   const tablero=anchoPanel=id.base?max(202,min(ancho*(vertical?.589:.254),alto*.554,326)):min(ancho*(vertical?.74:.338),alto*(vertical?.51:.615),434);
   const wRadio=min(ancho*.945,max(id.base?306:326,min(ancho*(vertical?.78:.35),alto*(vertical?.51:.535),id.base?400:462)));
   const css={'--e-ancho':tablero,'--e-radio':wRadio,'--e-cx':centroX,'--e-apoyo':horizonte+2};
   for(const [k,v] of Object.entries(css))pista.style.setProperty(k,v+'px');
 }
 function celda(img,i,n,m,x,y,w,h){
   const u=img.width/n,v=img.height/m;
   g.drawImage(img,(i%n)*u,floor(i/n)*v,u,v,x,y,w,h);
 }
 function halo(x,y,r,rgb,a){
   const luz=g.createRadialGradient(x,y,0,x,y,r);
   luz.addColorStop(0,'rgba('+rgb+','+a+')');luz.addColorStop(1,'rgba('+rgb+',0)');
   g.fillStyle=luz;g.fillRect(x-r,y-r,2*r,2*r);
 }
 // El marcador se sostiene en el mismo plano que la popular. En las canchas
 // bajas se ve el enrejado de los pilares hasta las primeras filas.
 function pilares(pivot,sx){
   const tabla=anchoPanel/sx;
   if(id.base){
     for(const lado of [-1,1]){
       const x=pivot+lado*.365*tabla;
       g.fillStyle='#141f22';g.fillRect(x-3,343,6,88);
       g.fillStyle='#a79a76';g.fillRect(x-3,343,1.4,88)
     }
     return
   }
   for(const lado of [-1,1]){
     const centro=pivot+lado*.301*tabla,a=centro-.044*tabla,b=centro+.044*tabla;
     g.fillStyle='#0b121b85';g.fillRect(a,282,b-a,141);
     g.beginPath();
     for(const x of [a,b]){g.moveTo(x,282);g.lineTo(x,424)}
     for(let y=286;y<418;y+=33){
       g.moveTo(a,y);g.lineTo(b,y+33);g.moveTo(b,y);g.lineTo(a,y+33)
     }
     g.lineWidth=4.5;g.strokeStyle='#0a0e15';g.stroke();
     g.lineWidth=1.15;g.strokeStyle='#674e34';g.stroke();
   }
 }
 function tribuna(reloj){
   const fps=chico?8:10,edad=quieto?4:t-inicio;
   const clave=estado+'-'+floor(reloj*fps);
   if(lote!==clave){
     const s=atlasPopular.width/1600;
     grada.setTransform(s,0,0,s,0,-165*s);grada.clearRect(0,165,1600,310);
     publico.dibujar(grada,estado,reloj,chico?.65:1,edad);
     lote=clave;
   }
   g.drawImage(atlasPopular,0,165,1600,310);
   if(id.base||estado==='llegando'||estado==='silencio')return;
   const gol=estado==='gol',humo=estado==='alentando'||gol;
   g.save();g.globalCompositeOperation='screen';
   if(humo||estado==='cantando'){
     const fuegos=[[361,343,0],[851,378,2],[1028,328,5],[556,317,6],[82,375,4],[1121,385,1]];
     const cantidad=id.clima==='cubierta'||id.clima==='tarde'&&!gol?0:Math.round((gol?6:humo?3:1)*id.escala);
     for(let i=0;i<cantidad;i++){
       const [x,fila,k]=fuegos[i],n=floor(reloj*10)+k,y=420-(420-fila)*id.escala;
       const f=1+.12*sin(n*4.1)+.09*cos(n*1.7),r=(gol?97:humo?70:51)*f;
       const viento=9*sin(reloj*.97+k),h=128+k*7+(gol?36:0);
       g.globalAlpha=gol?.88:humo?.69:.44;
       halo(x,y,r,'255,81,12',.95);halo(x,y-19,r*.58,'255,141,21',.64);
       g.globalAlpha=gol?.56:humo?.43:.31;
       // La base del humo nace en el punto de luz. La deriva actúa arriba.
       g.save();g.translate(x,y);g.transform(1,0,-viento/h,1,0,0);
       celda(arte.humo,(floor(reloj*8)+k)%8,4,2,-h*.21,-h*.96,h*.8,h);
       g.restore();
       g.globalAlpha=.9;
       const l=r*.56;
       celda(arte.fuego,n%8,4,2,x-l*.5,y-l*.575,l,l);
       halo(x,y,10*f,'255,193,82',1);
       g.fillStyle='#fffaeb';g.fillRect(x-1.6,y-3*f,3.2,5*f);
     }
   }
   if(!quieto&&gol){
     g.globalAlpha=.76;
     for(let i=0;i<(chico?2:4);i++){
       const n=floor(reloj*12)+i*4;
       celda(arte.flash,n%8,4,2,268+(floor(n/8)*187+i*433)%850,275+i*19,79,79);
     }
   }
   g.restore();
 }
 // Gestos de banda. Cada casilla dura 1/8 s. El DT sigue a su equipo,
 // incluso cuando la popular y el técnico están en lados opuestos.
 const gestos=['seguimiento','brazos','pide','indica','grita','lamento'];
 const atacar=[0,2,3,3,3,3,2,4,4,4,2,0];
 const cerrarLinea=[1,2,4,4,4,3,3,3,3,2,1];
 const afuera=[2,2,5,5,5,5,5,5,5,5,1];
 const alivio=[4,2,2,3,3,3,2,0];
 const indicar=[0,2,3,3,3,3,2,0];
 function poseBanda(){
   if(consigna&&t-consigna.t<1.5){
     const sec=consigna.dir>0?[2,3,3,3,3,4]:[4,4,2,2,1,1];
     return quieto?sec[2]:sec[Math.floor((t-consigna.t)*4)]
   }
   // Una orden por jugada. Cuando la acción se cierra, el DT espera
   // el marcador real antes de festejar o lamentarse.
   if(jugada){
     const mia=jugada.parentElement.classList.contains('mia');
     const orden=mia?atacar:cerrarLinea;
     return quieto?(mia?3:1):orden[min(orden.length-1,floor(8*(t-desdeJugada)))];
   }
   if(ultimaLlegada>max(celebrar,golVisita)){
     const reaccion=llegadaPropia?afuera:alivio,paso=floor(8*(t-ultimaLlegada));
     if(paso<reaccion.length)return quieto?(llegadaPropia?5:0):reaccion[paso];
   }
   if(estado==='alentando'||estado==='puteando'){
     const paso=floor(8*(t-inicio));
     if(paso<indicar.length)return quieto?3:indicar[paso];
   }
   // Entre decisiones sostiene la postura. No repite una arenga en bucle.
   const ventaja=(V.marc[0]-V.marc[1])*(propio?1:-1);
   return estado==='silencio'||(V.min>=60&&ventaja<0)||floor(V.min/12)%2===1?1:0;
 }
 // Dos planchas de seis dibujos completos. Los apoyos corrigen el registro
 // de los fotogramas, sin articulaciones, interpolación ni deformación.
 function tecnico(zoom,x,y,sx,sy){
   const edad=t-tuGol,contra=t-(propio?golVisita:celebrar);
   const festeja=edad<2.93&&edad<contra;
   let i=0;
   if(festeja){
     // Anticipa, carga, cierra los puños, levanta, sostiene y vuelve al pecho.
     i=quieto?4:edad<.13?0:edad<.26?1:edad<.38?2:edad<.5?3:edad<1.06?4:
       edad<1.18?3:edad<1.55?5:edad<1.68?2:edad<1.81?3:edad<2.17?4:edad<2.3?3:edad<2.75?5:0;
   }else if(contra<3.5&&contra<edad)i=quieto||contra>=.24?5:contra<.12?2:1;
   else i=poseBanda();
   const gesto=festeja?'festejo':gestos[i];
   if(pista.dataset.gestoDt!==gesto)pista.dataset.gestoDt=gesto;
   const ancla=(festeja?[.46,.43,.49,.50,.50,.48]:[.41,.40,.28,.29,.29,.39])[i];
   const movil=ratio<.58;
   const h=(arte.cataldi?.86:1)*min(movil?ancho*(festeja?1.02:.97):alto,alto*(movil?.46:vertical?.493:.59)*(1+zoom*(vertical?.255:.265)));
   const px=ancho*((movil?.275:vertical?.225:.214)+zoom*(movil?.226:.074))+x*sx*(movil?.75:1.25);
   const py=alto*(movil?1.036:1.049)+y*sy*1.04-(vertical?min(150,alto*.19):0);
   const img=festeja?arte.grito:arte.tecnico;
   const u=img.width/3,v=img.height/2;
   g.drawImage(img,i%3*u+1,floor(i/3)*v+1,u-2,v-2,px-h*ancla,py-h,h,h);
 }
 function dibujar(){
   const reloj=quieto?0:t,dist=t-celebrar,edadGol=t-tuGol;
   const gol=estado==='gol';
   const zoom=quieto?0:curva(edadGol/.45)*(1-curva((edadGol-2.15)/.84));
   const temblor=gol&&!quieto?max(0,1-dist/.49):0;
   const x=quieto?0:10*sin(reloj*.54-.7)+camX*27+temblor*sin(56*t)*7;
   const y=quieto?0:3*cos(reloj*.72)+camY*12+temblor*cos(43*t)*5;
   const z=quieto?1:1+.018*curva(reloj/3)+.004*sin(reloj*.58)+zoom*.032;
   const sx=factor*1.086*z,sy=alto*(vertical?.915:1.066)/900*z;
   const ay=horizonte+.43*y*sy,ax=centroX+.43*x*sx;
   const pivot=vertical?795:800+(centroX/ancho-.5)*1473;
   g.setTransform(dpr,0,0,dpr,0,0);
   g.fillStyle='#101724';g.fillRect(0,0,ancho,alto);
   const intro=entrada.isConnected&&!quieto&&(!continuar||V.pausa)&&V.ev.every(e=>e.t==="nota")&&!pulso.open?1-curva((reloj-2.1)/1.7):0;
   if(!intro&&entrada.isConnected){entrada.remove();continuar?.()}
   if(arte.cataldi){
     const escala=max(ancho/1600,alto/900)*(1.05+.075*intro+.018*zoom);
     g.save();
     g.translate(ancho*.5+x*.36*factor,alto*.5+y*.45*factor);
     g.scale(escala,escala);g.translate(-800-80*intro*(1-ancho/(1600*escala)),-450-12*intro);
     g.drawImage(arte.cataldi,0,0,1600,900);
     if(!quieto)alientoLocal25(g,id,reloj,estado);
     const fuerza=gol?1:estado==='silencio'?.11:estado==='alentando'?.72:.4;
     g.globalCompositeOperation='screen';
     if(id.carbonero&&typeof bengalas75==='function')bengalas75(reloj,fuerza+intro*.4,halo,(n,x,y,w,h,o)=>{g.globalAlpha=o;celda(arte.humo,n,4,2,x,y,w,h);g.globalAlpha=1},quieto);
     else if(id.carbonero)for(const [cx,cy,k] of [[528,390,0],[1006,467,1],[1378,413,2]]){
       const pulsoLuz=.77+.14*sin(reloj*5+k)+.09*sin(reloj*13+k);
       halo(cx,cy,108,'255,130,34',(.16+intro*.37+fuerza*.29)*pulsoLuz);
       halo(cx,cy,24,'255,194,91',.86*pulsoLuz);
       const h=220+48*sin(k+reloj*.6);
       g.globalAlpha=.095+intro*.18+fuerza*.07;
       celda(arte.humo,(floor(reloj*5)+k*3)%8,4,2,cx-h*.42+sin(reloj*.72+k)*15,cy-h*.95,h*.9,h);
       g.globalAlpha=1
     }
     if(!quieto){
       for(let i=0;i<(chico?55:118)*id.escala;i++){
         const f=sin(i*152.3+reloj*(1.1+i%5));
         if(f<.84)continue;
         const fx=310+(i*743)%1220,fy=380+(i*157)%145;
         halo(fx,fy,3+5*fuerza,'205,228,255',(f-.84)*5);
         g.fillStyle='#ecf5ff';g.fillRect(fx,fy,1.6,1.6)
       }
       if(intro||gol)for(let i=0;i<58;i++){
         const d=(reloj*.21+i*.725)%1;
         g.globalAlpha=(intro||1)*sin(d*3.14);
         g.fillStyle=i%3?'#fad589':'#fff';
         g.fillRect(315+i*21+sin(d*7+i)*16,284+d*290,1+3*abs(sin(i+reloj*4)),2)
       }
     }
     g.restore()
   }else{
   g.save();g.translate(ax,ay);g.scale(sx,sy);g.translate(-pivot,-287);
   // La cancha queda quieta en la pintura de fondo. El movimiento vive
   // en la popular, el banco y el vidrio, cada uno en su propio plano.
   const telon=arte.pasto;
   g.drawImage(telon,0,0,1600,900);
   const extra=max(0,(alto-ay)/sy-613);
   if(extra)g.drawImage(telon,0,telon.height*.934,telon.width,telon.height*.066,0,899,1600,extra+4);
   if(zoom>0&&!id.base){
     g.save();g.globalAlpha=.14*zoom;g.globalCompositeOperation='screen';
     g.drawImage(arte.cielo,-45+x*.12,-79,1800,1012);g.restore();
   }
   if(!id.carbonero)pilares(pivot,sx);
   tribuna(reloj);
   if(id.carbonero){
    halo(961,77,130,'255,193,103',.145+.026*sin(3.8*reloj));
    halo(1345,265,165,'255,157,42',.068+.015*sin(2.6*reloj));
   }else if(id.base){
    // Partículas mínimas a contraluz, con la misma dirección que el sol.
    if(!quieto)for(let i=0;i<16;i++){
       const p=i*2.81,l=reloj*(.24+i*.003);
       g.fillStyle='rgba(255,239,189,'+(.28+.2*cos(i*.64+reloj))+')';
       g.fillRect(860+458*sin(p+l),441+105*cos(1.6*p+l),1.8,1.8);
    }
   }
   g.restore();
   // La marquesina queda detrás del hombro del DT. El vidrio es el plano más próximo.
   const bancoH=alto*(vertical?.46:.542)*(id.base?.83:1)*(1+zoom*.08),bancoW=bancoH*16/9;
   const bx=-bancoW*(vertical?.173:.117)+x*.82*sx;
   g.drawImage(arte.banco,bx,alto-bancoH+18+y*.8*sy,bancoW,bancoH);
   }
   const velo=g.createLinearGradient(0,alto*.59,0,alto);
   velo.addColorStop(0,'rgba(3,8,17,0)');velo.addColorStop(1,'rgba(3,7,12,.60)');g.fillStyle=velo;g.fillRect(0,alto*.59,ancho,alto*.41);
   g.save();g.globalAlpha=1-intro;g.translate(0,intro*alto*.13);
   if(!pulso.open||ratio>1.25)tecnico(zoom,x,y,sx,sy);g.restore();
   if(id.clima==='lluvia'){
     g.save();g.globalAlpha=quieto?.085:.27;
     celda(arte.lluvia,floor(reloj*12)%8,4,2,-5,-8,ancho+10,alto+16);
     g.globalAlpha=.31;g.drawImage(arte.vidrio,x*1.52*sx-ancho*.068,y*1.54*sy-alto*.053,ancho*1.136,alto*1.11);
     g.restore();
   }
   if(gol&&!quieto&&!id.base){
     g.save();g.globalAlpha=.65;celda(arte.papeles,floor(reloj*10)%8,4,2,0,0,ancho,alto);g.restore();
     // La ráfaga está limitada. Cada papel sigue una trayectoria con profundidad propia.
     for(let i=0;i<presupuesto*id.escala;i++){
       const a=(dist+i*.081)%2.75,p=i*.313,px=ancho*.5+ancho*.65*sin(6*p)+a*57*cos(p);
       const py=alto*(.48-.63*a*(.55+.5*sin(p))+.31*a*a);
       g.save();g.translate(px,py);g.rotate(p+a*4);
       g.fillStyle=i%3?id.primario:id.secundario;g.fillRect(-3,-2,5+3*sin(p),1+5*abs(cos(p*8+a*9)));g.restore();
     }
   }
   marc.style.setProperty('--e-tx',(.43*x*sx).toFixed(2)+'px');
   marc.style.setProperty('--e-ty',((.43*y+(id.base?58:0))*sy).toFixed(2)+'px');
 }
 function cancelar(){cancelAnimationFrame(raf);raf=0;previo=0}
 function agendar(){
   if(!raf&&!document.hidden&&c.isConnected)raf=requestAnimationFrame(tic);
 }
 function tic(ms){
   raf=0;
   if(!c.isConnected||document.hidden)return;
   if(!previo||ms-previo>=31){
     const dt=previo?min(.09,(ms-previo)/1000):0;
     previo=ms;
     if(!V.pausa||entrada.isConnected){
       // Con movimiento reducido cada minuto trae otra lámina. Un gol no
       // debe dejar la pose de festejo congelada hasta el siguiente tanto.
       t+=quieto?(V.min!==minuto?3.6:0):dt;
       const k=1-exp(-dt*5.7);camX+=k*(objetivoX-camX);camY+=k*(objetivoY-camY);
     }
     leerJuego();moverBloques(t);dibujar();
   }
   if(!quieto&&(!V.pausa||entrada.isConnected))agendar();else previo=0;
 }
 // En pausa y con movimiento reducido, un cambio de minuto o evento pide una sola actualización.
 // El vivo ya publica su propia estadística en el orden DT / rival.
 function leerTenencia(){
   const dato=pista.querySelector('#vvStats .st span');
   if(!dato)return;
   const propia=parseInt(dato.textContent,10);
   if(!Number.isFinite(propia))return;
   const a=propio?propia:100-propia;
   clave.textContent=a+'% · '+tr('Posesión est.','Posse est.','Est. poss.')+' · '+(100-a)+'%';
   clave.classList.add('cds-pos');clave.style.setProperty('--posesion',a+'%')
 }
 leerTenencia();
 const marcadorObserver=new MutationObserver(()=>{leerTenencia();agendar()});
 function inclinar(e){
   if(quieto||document.hidden||!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return;
   if(!origen)origen=[e.gamma,e.beta];
   const giro=(screen.orientation?.angle??window.orientation??0)*PI/180;
   const a=e.gamma-origen[0],b=e.beta-origen[1];
   objetivoX=max(-1,min(1,(a*cos(giro)+b*sin(giro))/14));
   objetivoY=max(-1,min(1,(b*cos(giro)-a*sin(giro))/16));
 }
 function inclinacion(){
   window.removeEventListener('deviceorientation',inclinar);
   if(!quieto&&window.DeviceOrientationEvent&&(activarSensor||typeof window.DeviceOrientationEvent.requestPermission!=='function'))oir(window,'deviceorientation',inclinar,{passive:true});
 }
 function acceso(){
   quieto=reducido.matches;
   if(quieto)camX=camY=objetivoX=objetivoY=0;
   lote='';origen=null;inclinacion();agendar();
 }
 function encuadrar(){origen=null;medir();agendar()}
 function puntero(e){
   if(quieto||V.pausa)return;
   objetivoX=lim(e.clientX/ancho)*2-1;objetivoY=lim(e.clientY/alto)*2-1;
 }
 function iniciar(){
   if(!g||!marc||!cont)throw Error('No está disponible el banco');
   const url=k=>'url("'+arte[k].src+'")';
   if(id.base){
     pista.classList.add('e25-formativas');
     pista.style.setProperty('--e-club',id.primario)
   }else pista.style.setProperty('--e-tablero',url('tablero'));
   pista.style.setProperty('--e-receptor',url('radio'));
   if(recibimiento&&!reducido.matches)escenario.append(entrada);
   pista.append(pulso);pista.prepend(escenario);pista.append(lectura,cerrar,historial);
   cont.append(visor);marc.append(sello);
   pista.classList.add('e25-activo');
   const titulo=tr('Resumen del partido','Resumo da partida','Match events');
   visor.setAttribute('aria-label',titulo);visor.setAttribute('aria-expanded','false');
   oir(lectura,'click',()=>abrirPanel(lector?'':'mapa'));
   oir(visor,'click',mostrarRelatos);oir(cerrar,'click',()=>abrirPanel(''));
   oir(escenario,'click',()=>{pulso.open=false;if(lector)abrirPanel('');if(audio)audio.open=false});
   oir(document,'keydown',e=>{if(e.key==='Escape'){pulso.open=false;if(lector)abrirPanel('');else if(audio)audio.open=false}});
   oir(cont,'click',()=>{previo=0;agendar()});
   oir(document,'vivo:bloque',({detail})=>{
     if(!detail||encuentro()!==V)return;
     consigna={dir:detail.dir,t};
     alinear();
     if(balon.hidden)ubicar(jugadores.map(({x,y})=>({x,y})));
     dibujar();agendar()
   });
   oir(pulso,'toggle',()=>{if(pulso.open&&balon.hidden){alinear();ubicar(jugadores.map(({x,y})=>({x,y})))}});
   oir(pulso,'toggle',()=>{if(pulso.open){entrada.remove();continuar?.()}dibujar()});
   oir(pista,'pointermove',puntero,{passive:true});
   oir(pista,'pointerdown',puntero,{passive:true});
   oir(pista,'pointerleave',()=>{objetivoX=objetivoY=0});
   oir(window,'resize',encuadrar);
   oir(document,'visibilitychange',()=>{if(document.hidden)cancelar();else{origen=null;agendar()}});
   oir(reducido,'change',acceso);
   for(const sel of ['#vvM','#vvMin','#vvFeed','#v14-jugada','#vvStats']){
     const el=pista.querySelector(sel);if(el)marcadorObserver.observe(el,{childList:true,subtree:true,characterData:true});
   }
   for(const e of V.ev)registrar(e.m,cronica(e));
   if(!lineas.length)registrar(0,inicioRadio);
   if(V.min>3&&!V.ev.length)caduca=-1;
   if(continuar){
     if(!entrada.isConnected)continuar();
     else{
       const salto=document.createElement('button');salto.type='button';salto.className='cds-saltar';salto.textContent=tr('Saltar recibimiento →','Pular recepção →','Skip intro →');
       pista.append(salto);
       const saltar=()=>{salto.remove();entrada.remove();continuar();agendar()};
       oir(salto,'click',saltar);
       const reloj=setTimeout(saltar,3900);
       abort.signal.addEventListener('abort',()=>{clearTimeout(reloj);salto.remove();continuar()},{once:true})
     }
   }
   medir();acceso();leerJuego();dibujar();
   if(quieto||V.pausa&&!entrada.isConnected)cancelar();else agendar();
 }
 function salir(){
   pista.classList.remove("cierre25");cancelar();abort.abort();marcadorObserver.disconnect();
   pulso.remove();escenario.remove();lectura.remove();visor.remove();sello.remove();historial.remove();cerrar.remove();
   marc?.style.removeProperty('--e-tx');marc?.style.removeProperty('--e-ty');marc?.removeAttribute('aria-label');
   pista.classList.remove('e25-activo','e25-formativas');
   for(const k of ['hinchada','gestoDt','e25Panel'])delete pista.dataset[k];
   for(const k of ['tablero','receptor','cx','apoyo','ancho','radio','club'])pista.style.removeProperty('--e-'+k);
   publico.destruir();atlasPopular.width=c.width=1;
 }
 return {V,c,iniciar,salir,inclinacion};
}

// Cortes locales opcionales por club. No se envían al servidor ni se guardan en S.
const canciones25=new Map();
function gradaSonora25(club,signal){
 let estado='',fuente,volumen,pos=0,pendiente=0,anterior;
 const oleada=oleada25(signal);
 const V=tmp.vivo;
 corazon25(signal,()=>audioEnEscena()&&tmp.vivo===V&&!V.rapido&&!reducido.matches&&estado!=='gol'&&estado!=='silencio'&&abs(V.marc[0]-V.marc[1])<=1?V.min:0);
 const menu=pista.querySelector('.mezcla-audio>div');
 const etiqueta=document.createElement('label'),archivos=document.createElement('input');
 const titulo=document.createElement('span');
 archivos.type='file';archivos.accept='audio/*';archivos.multiple=true;
 etiqueta.className='tv25-cantos';etiqueta.append(titulo,archivos);menu?.append(etiqueta);
 const buscar=document.createElement('a');
 buscar.href='https://www.youtube.com/results?search_query='+encodeURIComponent(tr('cantos hinchada ','cantos torcida ','football chants ')+club);
 buscar.target='_blank';buscar.rel='noopener noreferrer';
 buscar.textContent=tr('Buscar en YouTube','Buscar no YouTube','Search YouTube')+' · '+club+' ↗';
 buscar.style.cssText='display:block;color:#eee2c7;font-size:13px;padding:8px 0;text-decoration:underline';
 menu?.append(buscar);
 function rotular(){
   const n=canciones25.get(club)?.length||0;
   titulo.textContent=club+' · '+tr('Cantos locales','Cantos locais','Local chants')+(n?' ('+n+')':'')
 }
 rotular();
 function parar(){
   if(fuente){fuente.onended=null;fuente.stop();fuente.disconnect();volumen.disconnect();fuente=null}
 }
 function mezclar(){
   if(signal.aborted||typeof sonidoEstado==='undefined'||typeof audioEnEscena!=='function')return;
   const normal=sonidoEstado.amb?.g?.gain,c=typeof _ctxAudio==='undefined'?null:_ctxAudio;
   if(!c||c.state!=='running'||!audioEnEscena()||!mezclaAudio.cantos||mezclaAudio.ambiente<=0){oleada(0,0,false);parar();return}
   const lista=canciones25.get(club);
   const fondo=oleada(V.min,V.marc[0]-V.marc[1],!lista?.length&&estado!=='gol'&&estado!=='silencio'&&!V.rapido);
   const escala=({silencio:.16,llegando:.45,alentando:1.08,gol:.85,puteando:.72})[estado]??.75;
   if(normal){
     if(anterior!==normal){anterior=normal;normal.cancelScheduledValues(c.currentTime)}
     normal.setTargetAtTime(mezclaAudio.ambiente/100*escala*(lista?.length?.12:.4*fondo),c.currentTime,.28)
   }
   if(!lista?.length)return;
   if(!fuente){
     fuente=c.createBufferSource();volumen=c.createGain();volumen.gain.value=0;
     fuente.buffer=lista[pos++%lista.length];fuente.connect(volumen);volumen.connect(c.destination);
     fuente.onended=()=>{fuente.disconnect();volumen.disconnect();fuente=null;mezclar()};fuente.start()
   }
   volumen.gain.setTargetAtTime(mezclaAudio.ambiente/100*escala*.7,c.currentTime,.34)
 }
 archivos.onchange=async()=>{
   const lote=++pendiente;
   const lista=[];
   try{
     const c=contextoSonoro()||new OfflineAudioContext(1,1,32000);
     for(const file of Array.from(archivos.files).slice(0,4)){
       if(file.size>8000000)continue;
       const sonido=await c.decodeAudioData(await file.arrayBuffer());
       if(sonido.duration<=90)lista.push(sonido)
     }
     if(signal.aborted||lote!==pendiente)return;
     if(!lista.length)throw Error();
     parar();pos=0;canciones25.set(club,lista);rotular();mezclar()
   }catch{titulo.textContent=tr('Probá audios de hasta 90 s y 8 MB','Até 90 s e 8 MB','Use clips under 90 s and 8 MB')}
   archivos.value=''
 };
 const timer=setInterval(mezclar,380);
 document.addEventListener('visibilitychange',mezclar,{signal});
 signal.addEventListener('abort',()=>{clearInterval(timer);parar();etiqueta.remove();buscar.remove();if(typeof sincronizarAmbiente==='function'&&typeof tmp!=='undefined'&&tmp?.vivo)sincronizarAmbiente()},{once:true});
 return nuevo=>{estado=nuevo;mezclar()}
}

// El reloj de v14b acepta intervalos inclusivos. Conservar sus jugadas,
// pausas y callback final. Sólo espaciar los límites internos del cierre.
function demoraCierre25(m,dif){
 return m<80||abs(dif)>1?0:m<85?360:m<89?640:990
}
if(typeof correrVivo==='function'&&typeof sonar==='function'){
 const correr=correrVivo,sonido=sonar,cortes=new WeakMap();
 sonar=function(tipo){
   if(tipo==='pito'&&S.pant==='partido'&&tmp.vivo&&cortes.get(tmp.vivo)===tmp.vivo.min)return;
   return sonido.apply(this,arguments)
 };
 correrVivo=function(evs,desde,hasta,fin){
   const V=tmp.vivo;
   if(!encendido||S.esSeleccion||reducido.matches||hasta!==90||desde>80||V.rapido)return correr.apply(this,arguments);
   const vigente=()=>S.pant==='partido'&&tmp.vivo===V;
   function tramo(inicio){
     if(!vigente())return;
     if(inicio>=90||V.rapido||reducido.matches||!encendido){
       cortes.delete(V);return correr(evs,inicio,90,fin)
     }
     const limite=max(80,inicio);
     cortes.set(V,limite);
     correr(evs,inicio,limite,()=>{
       cortes.delete(V);
       const demora=demoraCierre25(limite,V.marc[0]-V.marc[1]);
       setTimeout(()=>tramo(limite+1),V.rapido?25:demora||(V.info.historico?260:180))
     })
   }
   tramo(desde)
 }
}

// Alternar fragmentos de la grabación de cancha, dejando el grito de
// gol reservado para el marcador. Cada capa se funde antes de detenerse.
function oleada25(signal){
 let actual=null;
 function cortar(){
   if(!actual)return;
   const {s,g}=actual,t=s.context.currentTime;
   g.gain.setTargetAtTime(0,t,.09);s.stop(t+.4);actual=null
 }
 signal.addEventListener('abort',cortar,{once:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cortar()},{signal});
 return function(m,dif,habilitado){
   if(!habilitado||!mezclaAudio.cantos||!mezclaAudio.ambiente||!mezclaAudio.activo||document.hidden){cortar();return 1}
   const c=contextoSonoro(),b=sonidoEstado.buffers.gol;
   const fase=m<4?1:m>=80&&m<=90&&abs(dif)<=1?3:m>=46&&m<58?2:0;
   if(!fase||!b||b.duration<46||!c||c.state!=='running'){cortar();return 1}
   const [a,z,v]=[[0,0,0],[38,45,.46],[23,30,.32],[10,20,.36]][fase];
   if(actual?.fase!==fase||actual.s.context!==c){
     cortar();
     const s=c.createBufferSource(),g=c.createGain();
     s.buffer=b;s.loop=true;s.loopStart=a;s.loopEnd=z;
     g.gain.value=0;s.connect(g);g.connect(c.destination);
     s.onended=()=>{s.disconnect();g.disconnect()};s.start(0,a);
     actual={fase,s,g}
   }
   actual.g.gain.setTargetAtTime(mezclaAudio.ambiente/100*v*(m>=86?1.23:1),c.currentTime,.28);
   return fase===1?.08:fase===2?.37:.22
 }
}

function corazon25(signal,leer){
 let siguiente=0;
 const latidos=new Set();
 function silencio(){
   for(const o of latidos)o.stop();
   latidos.clear();siguiente=0
 }
 function pulso(){
   const m=leer();
   if(!m||m<80||m>=90||document.hidden||!mezclaAudio.activo||!mezclaAudio.efectos){silencio();return}
   const c=contextoSonoro();
   if(!c||c.state!=='running'||c.currentTime<siguiente)return;
   const fuerza=(m-80)/9;
   siguiente=c.currentTime+.88-.30*fuerza;
   for(const segundo of [false,true]){
     const t=c.currentTime+(segundo?.165:0),vol=mezclaAudio.efectos/100*(.095+.15*fuerza)*(segundo?.68:1);
     const o=c.createOscillator(),g=c.createGain();
     o.type='triangle';o.frequency.setValueAtTime(segundo?142:118,t);o.frequency.exponentialRampToValueAtTime(segundo?72:54,t+.095);
     g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.012);
     g.gain.exponentialRampToValueAtTime(.0001,t+.15);
     o.connect(g);g.connect(c.destination);latidos.add(o);
     o.onended=()=>{latidos.delete(o);o.disconnect();g.disconnect()};o.start(t);o.stop(t+.16)
   }
 }
 const reloj=setInterval(pulso,65);
 document.addEventListener('visibilitychange',silencio,{signal});
 signal.addEventListener('abort',()=>{clearInterval(reloj);silencio()},{once:true})
}

// En una entrevista importa el club que ofrece el puesto. En cancha, el local.
// No se usa S.club como fuente implícita ni se guarda nada en la partida.
function identidad25(club,division=3){
 const nombre=club.n,pais=club.p,cat=club.nivHist??club.niv??3;
 const nivel=cat>=4?3:cat===3?2:1;
 const especial=({'Boca Juniors':'boca','River Plate':'river','Real Madrid':'madrid',
   'Barcelona':'barcelona','Peñarol':'penarol','Nacional':'nacional'})[nombre]||'';
 const region=pais==='España'?'espana':pais==='Uruguay'||pais==='Argentina'?'plata':'resto';
 const lugar=typeof LUGARES_CLUB!=='undefined'&&LUGARES_CLUB[nombre];
 const info=typeof CLUB_INFO!=='undefined'&&CLUB_INFO[nombre];
 const estadio=({'Boston River':'Estadio Campeones Olímpicos · Florida','Plaza Colonia':'Estadio Alberto Suppici'})[nombre]||lugar?.cancha||info?.est||nombre;
 // Sólo se imprime un nombre propio del predio si existe en el catálogo.
 const sede=lugar?.cantera||tr('Predio de ','Centro de treinos · ','Training ground · ')+nombre;
 const [primario,secundario]=club.c||['#F0D08C','#162232'];
 const generica=['','assets/v31/estadio-chico.jpg','assets/v31/estadio-medio.jpg','assets/v15/noche-europea.jpg'];
 const fondoEstadio=(lugar||typeof CANCHAS_ARTE!=='undefined'&&CANCHAS_ARTE[nombre])&&typeof arteCancha==='function'?arteCancha(club,3):generica[nivel];
 // Reservar los planos aéreos y el acceso al complejo para vistas de contexto.
 const aPie=['al-hilal','al-nassr','flamengo','inter-miami','juventus','la-galaxy'].includes(lugar?.id);
 const predio=especial==='penarol'?'assets/escenario/aromos/ciudad.webp':(especial||aPie)?arteCantera(club):
    nivel===3?'assets/v30/entrenamiento.jpg':nivel===2?'assets/v31/ciudad-deportiva-media.jpg':arte25('encuentro-predio');
 const despacho=!window.EdicionFicticia&&especial==='madrid'?arte25('bernabeu'):nivel===2?'assets/v31/oficina-media.jpg':arte25(nivel===3?'despacho-grande':'despacho-barrio');
 const ed=window.EdicionFicticia, fic=ed?.clubes.get(nombre);
 if(fic)return {nombre:fic.n,pais,nivel,estadio:fic.est,sede:fic.sede,especial:'',primario,secundario,region,
   fondoEstadio:arteCancha(club),predio:arteCantera(club),despacho,formativas:division<3,escudo:ed.emblema(fic)};
 return {nombre,pais,nivel,estadio,sede,especial,primario,secundario,region,fondoEstadio,predio,despacho,
   formativas:division<3,escudo:'escudos/'+slugClub(nombre)+'.png'};
}
function marcarClub25(el,id){
 el.dataset.club=id.nombre;
 el.dataset.nivel=String(id.nivel);
 el.dataset.sede=id.sede;
 el.dataset.estadio=id.estadio;
 el.dataset.casa=id.especial||'club';
 el.dataset.categoria=id.formativas?'base':'primera';
 el.style.setProperty('--e25-local',id.primario);
 el.style.setProperty('--e25-detalle',id.secundario);
}

// Las gradas comparten un plano de 1600 × 900. El número de filas y
// los sectores ocupados cambian con la sede y la categoría.
function crearPopular(id){
  'use strict';
  const plano = {
    // pasto-noche.png. La cabecera se corta antes de los palcos. El hueco
    // del codo, los peldaños, el travesaño y la red se ven entre la gente.
    grada: new Path2D(
      'M-8 280L196 411 195 415 -8 411Z '+
      'M285 269L402 273 451 419 320 418Z '+
      'M425 275L659 282 717 398 624 398 622 419 472 419Z '+
      'M679 282L846 286 920 421 761 420 761 398 738 398Z '+
      'M867 288L1073 293 1151 422 939 421Z '+
      'M1092 294L1157 296 1185 337 1185 340 1200 366 1200 374 1131 388 1162 420Z'
    ),
    // Extremos, cotas superiores e inferiores, paso lateral por espectador.
    gradas: [
      [-12,210,298,395,418,420,11.5,8.8],
      [282,1206,288,314,425,428,9.5,8]
    ],
    escaleras:[[414,283,461,419],[671,289,730,397],[857,294,930,419],[1086,300,1136,385]],
    // Base del palo, ancho, número de bandas e inclinación.
    banderas: [
      [18,350,37,5,-.07],[60,407,39,3,-.26],[116,398,32,2,-.14],
      [308,297,35,3,-.17],[337,394,34,2,.04],[384,328,25,2,.16],[407,406,36,5,-.24],
      [458,325,31,5,-.23],[476,391,25,2,-.05],[516,356,42,2,-.14],[553,404,31,3,.21],
      [597,308,36,2,.09],[621,368,28,5,-.14],[658,348,29,3,.07],[681,397,35,2,-.16],
      [701,328,32,2,-.22],[751,310,32,3,.06],[773,392,46,5,-.15],[820,353,35,2,-.27],
      [872,410,30,3,-.16],[898,382,25,2,-.09],[924,311,36,5,.11],[952,397,45,2,-.23],
      [987,355,26,2,-.12],[1025,411,32,3,-.06],[1061,334,27,3,.12],[1074,389,39,2,-.04],
      [1139,353,28,5,-.14]
    ],
    bombos:[[487,408,13],[504,404,15],[521,406,12],[799,405,14],[815,404,12],[831,405,14]],
    tiras:[[307,278,345,417,8],[320,278,362,417,10],[489,286,545,419,10],[504,286,567,419,8],
           [752,293,775,420,9],[767,293,793,420,10],[982,299,1004,421,9],[995,299,1026,421,8]],
    trapos:[[318,417,117,17,'LLEGO TARDE'],[789,418,167,18,'BARRIO PEÑAROL'],[1042,419,88,17,'MANYA']]
  };

  const {PI,sin,cos,abs,max,min,floor,ceil}=Math, tau=PI*2;
  const {primario,secundario,carbonero,escala,base,especial}=id;
  // Matices de tinta bajo reflectores, siempre partiendo de los colores del club.
  function tinta(hex,luz){
    const n=parseInt(hex.slice(1),16);
    return 'rgb('+[16,8,0].map(i=>{
      const v=n>>i&255;
      return Math.round(luz>0?v+(255-v)*luz:v+(v-8)*luz);
    }).join(',')+')'
  }
  const oro0=carbonero?'#e79b19':tinta(primario,-.09),oscuro=carbonero?'#161321':tinta(secundario,-.20);
  const luces=[.06,.22,-.06,.12,.15].map(k=>tinta(primario,k));
  const sombras=[-.44,-.10,-.31,-.23].map(k=>tinta(secundario,k));
  const fila=y=>420-(420-y)*escala;
  if(!carbonero){
    const sup=fila(274),sup2=fila(290);
    plano.grada=new Path2D('M-8 '+sup+' L1608 '+sup2+' V422 H-8Z');
    plano.gradas=[[-9,1608,sup+7,sup2+8,426,426,9.2,8.6]];
    plano.banderas.push([218,409,34,3,.13],[260,360,32,2,-.2],[1198,404,33,3,.22],
      [1254,368,38,3,.21],[1337,401,30,3,-.12],[1398,334,40,2,.1],[1498,395,28,2,.12],[1569,347,38,3,.16]);
    plano.banderas=plano.banderas.map(([x,y,w,n,r])=>[x,fila(y),w*(.52+.48*escala),n,r]);
    plano.escaleras=plano.escaleras.map(([x,y,a,b])=>[x,fila(y),a,fila(b)]);
    plano.tiras=escala<.5?[]:plano.tiras.map(([x,y,a,b,w])=>[x,fila(y),a,fila(b),w]);
    const cantos={
      boca:['LA BOCA','BARRIO DE LA BOCA','DALE BO'],
      river:['NÚÑEZ','LOS MILLONARIOS','RIVER'],
      nacional:['LA BLANCA','GRAN PARQUE CENTRAL','BOLSOS'],
      madrid:['HALA MADRID','MADRIDISTA','MADRID'],
      barcelona:['VISCA','SOM BLAUGRANA','BARÇA']
    };
    const voz=({Brasil:'VAMOS',Inglaterra:'COME ON',Alemania:'AUF GEHT’S',Francia:'ALLEZ',Italia:'FORZA','Estados Unidos':'LET’S GO','Arabia Saudita':'يلا'})[id.pais]||'VAMOS';
    const textos=id.neutral?[id.local.n,voz,id.visita.n]:base?['',id.nombre,'']:cantos[especial]||[voz,id.nombre,''];
    plano.trapos=plano.trapos.flatMap(([x,y,w,h],i)=>textos[i]?[[x,y,w,h,textos[i].toUpperCase()]]:[]);
  }
  const pulso=104/60, n=8, ancho=128, alto=52, variantes=12;
  const mezclar=(a,b,f)=>a+(b-a)*f;
  function azar(s){return ()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296)}
  function lienzo(w,h){
    const c=document.createElement('canvas'); c.width=w;c.height=h;
    return c.getContext('2d');
  }
  function mancha(c,color,forma){
    c.fillStyle=color;c.fill(forma);
  }
  // El contorno de cada pose se pinta de una sola vez. Las otras dos pasadas
  // resuelven los planos de piel y el borde de luz sobre las manos.
  // Las coordenadas de la cabeza siguen la línea de acción de cada dibujo.
  const gestos=[
    // 0. Acomodándose en la grada.
    [-1,18,'M-5 24L-13 27 -15 37 -11 46 -6 47 -6 52 10 52 9 45 15 36 12 27 5 24Z',
      'M-14 37L-11 43 -4 42 -5 38 -9 38 -10 35ZM12 34L9 37 5 44 11 42 15 36Z'],
    // 1. Caminando de perfil con el mate.
    [2,15,'M-4 21L-12 26 -15 39 -19 46 -15 48 -7 38 -9 52 9 52 8 37 17 35 14 25 7 22Z',
      'M-12 33L-15 39 -19 46 -16 47 -10 41 -8 34ZM10 31L12 35 17 35 19 30 16 27 14 30Z'],
    // 2. Cuello alzado, manos en la boca.
    [0,13,'M-6 21L-13 24 -17 35 -14 39 -9 36 -10 52 10 52 9 35 15 38 18 34 13 24 6 21Z',
      'M-14 37L-9 34 -4 22 -3 18 -7 18 -15 30ZM16 34L12 36 4 22 5 17 8 19 14 27Z'],
    // 3. Palmas a la altura de la cara.
    [-2,14,'M-7 21L-15 26 -19 33 -14 39 -10 35 -8 52 11 52 9 33 17 35 21 30 12 23 4 21Z',
      'M-17 34L-19 31 -5 21 -4 15 0 17 0 23 -12 36ZM19 33L15 34 1 22 2 15 6 16 7 21 21 29Z'],
    // 4. Aplauso abierto, torso hacia el frente.
    [2,16,'M-5 21L-11 26 -16 23 -20 15 -17 11 -12 17 -5 24 -6 52 12 52 10 28 17 25 21 11 17 9 12 19 5 23Z',
      'M-11 23L-17 20 -21 11 -18 7 -15 9 -11 18ZM11 21L16 16 16 10 21 7 22 11 19 21 14 23Z'],
    // 5. Palmas arriba.
    [1,15,'M-4 23L-13 22 -17 13 -3 1 2 0 6 4 15 13 12 23 8 28 10 52 -10 52 -9 29Z',
      'M-9 22L-16 15 -13 11 -3 1 0 1 -1 6 -10 14 -6 18ZM6 19L11 14 1 6 1 0 5 2 16 13 12 21Z'],
    // 6. Bufanda al viento.
    [-1,13,'M-7 21L-13 18 -17 5 -13 3 -8 15 -5 22 -7 51 10 52 9 27 15 18 17 4 13 3 8 17 4 21Z',
      'M-12 17L-17 6 -16 1 -13 2 -8 14ZM9 15L13 5 14 1 17 2 16 10 13 18Z'],
    // 7. Cantando y balanceando la bufanda.
    [-4,13,'M-9 22L-17 18 -20 9 -17 6 -12 13 -6 21 -8 52 12 52 8 24 13 17 11 4 7 3 6 17 2 21Z',
      'M-16 18L-20 9 -20 5 -16 4 -12 13ZM6 17L7 3 10 0 13 7 12 14Z'],
    // 8. Gruñido con dos manos en jarra.
    [4,19,'M-1 25L-11 28 -19 40 -7 47 -6 51 12 52 11 46 18 40 16 29 8 25Z',
      'M-15 33L-19 40 -10 46 -6 43 -13 39 -11 35ZM12 34L13 39 9 44 13 45 18 41 17 37Z'],
    // 9. Protesta con las palmas hacia arriba.
    [1,17,'M-5 24L-10 27 -16 34 -21 24 -24 25 -21 38 -14 39 -8 34 -8 52 12 52 10 33 18 35 24 22 20 21 15 27 10 24 6 23Z',
      'M-14 35L-20 26 -24 21 -25 24 -21 36 -15 39ZM14 32L18 33 23 24 24 19 19 20 17 25Z'],
    // 10. Indicando la línea.
    [-5,17,'M-9 23L-15 20 -23 10 -26 12 -19 24 -11 29 -7 51 10 51 12 41 15 34 8 25 1 22Z',
      'M-15 19L-23 10 -29 9 -23 15 -18 23ZM11 33L14 37 9 44 5 42Z'],
    // 11. Un puño al aire.
    [1,14,'M-6 21L-16 23 -17 8 -13 5 -10 13 -5 19 -9 52 10 52 8 33 14 39 18 35 13 24 6 21Z',
      'M-15 17L-18 10 -19 4 -15 2 -12 4 -12 13ZM13 31L16 34 17 39 12 39 10 35Z'],
    // 12. Salto con los puños arriba y camiseta al viento.
    [0,12,'M-5 19L-12 13 -19 3 -15 0 -9 7 -5 16 -10 52 9 52 8 27 16 15 20 2 16 1 9 13 4 18Z',
      'M-9 13L-17 8 -21 3 -19 0 -15 0 -7 10ZM12 12L15 3 19 0 22 3 17 15Z'],
    // 13. Abrazando al de al lado.
    [-3,13,'M-8 20L-17 18 -25 23 -24 28 -16 25 -10 30 -6 52 14 52 9 28 16 21 25 26 26 20 17 15 7 18 3 20Z',
      'M-14 20L-20 18 -26 24 -23 27 -16 25ZM13 17L20 16 26 21 24 25 15 21Z'],
    // 14. Saltando con los brazos abiertos.
    [4,11,'M-2 19L-15 12 -24 3 -27 6 -18 17 -8 24 -12 52 10 52 11 29 19 18 26 6 22 4 14 14 8 18Z',
      'M-13 13L-24 2 -27 5 -20 15 -16 16ZM16 15L23 5 27 6 22 15 19 19Z']
  ].map(([x,y,s,p])=>[x,y,new Path2D(s),new Path2D(p)]);
  const anchoPersona=60, altoPersona=54, hinchas=16;
  const poses=lienzo(anchoPersona*gestos.length,altoPersona*hinchas);
  function modelos(){
    const c=poses, rnd=azar(1891);
    const cara=new Path2D('M-5 -2L-3 -6 2 -6 5 -3 5 0 4 5 0 7 -4 5 -6 0Z');
    const luz=new Path2D('M-1 -3L4 -5 5 0 2 .5 3 5 0 5 -1 1Z');
    const pelo=new Path2D('M-6 1L-7 -4 -4 -8 0 -9 6 -7 7 -3 1 -3 -3 -1 -5 4Z');
    const gorro=new Path2D('M-7 -2L-6 -6 -2 -8 3 -7 6 -4 10 -3 8 -2 -1 -1Z');
    const boca=new Path2D('M-2 2L2 1 3 4 0 5 -2 4Z');
    for(let m=0;m<hinchas;m++){
      const tono=floor(rnd()*4), piel=['#642f22','#843f24','#a4532e','#b1784a'][tono];
      const foco=['#915238','#bc7844','#d08b4d','#edb16d'][tono];
      const oro=carbonero?['#cc7920','#e1991a','#faba26','#ac5d1d','#ffcc60'][m%5]:luces[m%5];
      const negro=['#10131b','#22222b','#0b111a','#28242c'][m%4];
      const segundo=carbonero?negro:sombras[m%4];
      const camiseta=m<10 ? (m<3?negro:segundo) : m<15 ? oro:'#baa884';
      for(let j=0;j<gestos.length;j++){
        const [x,y,s,p]=gestos[j], a=x*.61, b=y+6;
        c.save();c.translate(anchoPersona*(j+.5),altoPersona*m+1);
        if(m%2)c.scale(-1,1);
        const pecho=new Path2D('M'+(a-6)+' '+b+'l-6 6 4 13L-9 51 10 51 8 37 '+(a+11)+' '+(b+6)+' '+(a+5)+' '+b+'Z');
        c.lineWidth=1.7;c.strokeStyle='#0b0b16';c.stroke(s);c.stroke(pecho);
        mancha(c,camiseta,s);mancha(c,camiseta,pecho);
        c.save();c.clip(pecho);
        if(m%4!==0&&m!==15){
          const r=x/3;
          c.fillStyle=m<10?oro:segundo;
          if(especial==='river'){
            c.fillStyle='#f0eddf';c.fillRect(-13,b,26,32);
            c.strokeStyle=secundario;c.lineWidth=6;c.beginPath();c.moveTo(-13,48);c.lineTo(12,b);c.stroke()
          }else if(especial==='boca'){
            c.fillStyle=primario;c.fillRect(-13,b,26,32);
            c.fillStyle=secundario;c.fillRect(-13,b+6,26,8)
          }else if(especial==='madrid'||especial==='nacional'){
            c.fillStyle=oro;c.fillRect(-13,b,26,32);c.fillStyle=segundo;c.fillRect(-13,b,26,4)
          }else for(const u of [-6,1]){
            c.beginPath();c.moveTo(u+r*2,b);c.lineTo(u+5+r*2,b+2);c.lineTo(u+4,40);
            c.lineTo(u+6,49);c.lineTo(u,52);c.lineTo(u+1,43);c.lineTo(u-1+r,36);c.fill();
          }
        }
        c.fillStyle='rgba(7,11,29,.6)';
        c.beginPath();c.moveTo(-18,18);c.lineTo(a-4,b+4);c.lineTo(-3,41);
        c.lineTo(6,35);c.lineTo(1,42);c.lineTo(11,40);c.lineTo(13,55);c.lineTo(-15,55);c.fill();
        c.fillStyle=carbonero?'rgba(254,202,97,.48)':'#fff2ce66';
        c.beginPath();c.moveTo(a+2,b+2);c.lineTo(a+8,b-1);c.lineTo(a+12,b+8);
        c.lineTo(a+8,b+5);c.lineTo(8,35);c.lineTo(a+6,b+5);c.fill();
        c.restore();
        c.save();c.translate(x,y);
        mancha(c,piel,cara);mancha(c,foco,luz);mancha(c,negro,pelo);
        if(m%3===0)mancha(c,m%2?negro:oro,gorro);
        if(j!==0&&j!==1)mancha(c,'#421f29',boca);
        c.fillStyle='#ffe3a699';c.fillRect(2,-4,4,.9);c.fillRect(4,-1,1.3,3);c.restore();
        mancha(c,piel,p);
        c.save();c.clip(p);c.translate(2,2);mancha(c,foco,p);c.restore();
        if(j===6||j===7){
          const scarf=new Path2D(j===6?'M-19 0L-4 3 18 1 19 6 1 9 -19 5Z':'M-23 4L-9 5 14 0 14 5 1 8 -22 10Z');
          mancha(c,'#1a1621',scarf);c.translate(0,1.1);mancha(c,oro,scarf);
          c.strokeStyle='#251c19';c.lineWidth=1;c.stroke(scarf);
        }
        c.restore();
      }
    }
  }
  modelos();
  // Ritmo de cada cántico. Cada entrada es un dibujo completo. El resto
  // de la fila reacciona con una fracción de compás de retraso.
  const ritmos={
    llegando:{ritmo:.86,viento:.42,salto:.015,acciones:['00111100','11100011','00000110','00000200']},
    silencio:{ritmo:.38,viento:.14,salto:0,acciones:['00000000','00000000','88888888','00000000']},
    cantando:{ritmo:.88,viento:.68,salto:.08,acciones:['66777766','22232233','64334566','32222232','66677776']},
    alentando:{ritmo:1.20,viento:.98,salto:.19,acciones:['45543454','2bbcb223','4bcb4554','bb44bbcc','77666677']},
    puteando:{ritmo:1.02,viento:.33,salto:.04,acciones:['8aa9aa88','89999888','8aaa9aaa','92228992','99a9aa98']},
    gol:{ritmo:1.45,viento:1.3,salto:.33,acciones:['bccceecb','ecccecee','ceddddec','bcccecc6','ecbbceee']}
  };
  // Tres atlas de reacción como máximo. El del estado activo queda en el extremo reciente.
  const recientes=[];
  function liberar(r){
    if(r.atlas)for(const c of r.atlas)c.width=c.height=1;
    r.atlas=null;
  }
  const preparar=estado=>{
    const r=ritmos[estado];
    if(r.atlas){
      if(recientes[recientes.length-1]!==r){
        recientes.splice(recientes.indexOf(r),1);
        recientes.push(r);
      }
      return r;
    }
    if(recientes.length===3)liberar(recientes.shift());
    recientes.push(r);
    const rnd=azar(carbonero?1913:id.variante), c=lienzo(ancho*n,alto*variantes);
    for(let v=0;v<variantes;v++){
      for(let i=0;i<9;i++){
        const x0=13+12.4*i+rnd()*3.7, y0=12+rnd()*3, m=floor(rnd()*hinchas);
        const serie=rnd()<.14?'00000000':r.acciones[floor(rnd()*r.acciones.length)];
        const tam=.52+.13*rnd(),latencia=floor(rnd()*(estado==='silencio'?8:3));
        for(let k=0;k<n;k++){
          const f=(k+latencia)%n, pose=parseInt(serie[f],16);
          const paso=(1-cos(tau*f/n))*.5;
          const x=v%2 ? x0+sin(tau*f/n)*r.viento : x0-cos(tau*f/n)*r.viento;
          const y=y0-32*r.salto*paso;
          c.drawImage(poses.canvas,pose*anchoPersona,m*altoPersona,anchoPersona,altoPersona,
            k*ancho+x-tam*anchoPersona*.5, v*alto+y, tam*anchoPersona,tam*altoPersona);
        }
      }
    }
    const bajo=lienzo(ancho*n/2,alto*variantes/2);
    bajo.drawImage(c.canvas,0,0,bajo.canvas.width,bajo.canvas.height);
    r.atlas=[c.canvas,bajo.canvas];
    return r;
  };
  const grupos=[], puntos=[], rnd=azar(carbonero?1928:id.variante+37);
  for(const [iz,der,techoI,techoD,baseI,baseD,hI,hD] of plano.gradas){
    const filas=ceil((baseI+baseD-techoI-techoD)/((hI+hD)*.89));
    for(let j=0;j<filas;j++){
      const v=(j+1)/filas;
      let x=iz-4-rnd()*28;
      while(x<der){
        const u=(x-iz)/(der-iz), columna=mezclar(hI,hD,u)*(.82+v*.28);
        const y=mezclar(mezclar(techoI,techoD,u),mezclar(baseI,baseD,u),v);
        const w=columna*(9.3+rnd()*.68), paso=w*.91;
        const g={x,y:y+(rnd()-.5)*4,w,h:w*alto/ancho,fila:floor(rnd()*variantes),retardo:rnd()*.14,
          nivel:.7+.29*rnd(),orden:.6*rnd()+.4*(1-v)};
        const cerca=rnd()<.38;
        if(carbonero||g.nivel>(base?1.023-escala*.36:.972-escala*.32)){
          grupos.push(g);
          if(cerca)puntos.push(g)
        }
        x+=paso;
      }
    }
  }
  function resplandor(){
    const c=lienzo(56,56),g=c.createRadialGradient(28,28,0,28,28,28);
    g.addColorStop(0,'#fffced');g.addColorStop(.09,'#f7fcff');
    g.addColorStop(.29,'#bbbdf998');g.addColorStop(1,'#bbd5ff00');
    c.fillStyle=g;c.fillRect(0,0,56,56);return c.canvas;
  }
  const luz=resplandor();
  function hinchada(c,estado,t,calidad,edad,salida){
    const r=preparar(estado), opa=c.globalAlpha, gol=estado==='gol', llega=estado==='llegando';
    const u=gol?edad:t, dura=pulso*r.ritmo*.6;
    const lleno=llega?min(1,.27+edad*.19):1-salida;
    c.save();c.clip(plano.grada);
    for(const g of grupos){
      if(g.orden>lleno)continue;
      const paso=g.retardo+g.x*.00056;
      const f=gol?max(0,u-paso*.39)*dura : u*dura-paso;
      const cuadro=floor(n*(f-floor(f)));
      const z=g.w*calidad<82?2:1, w=ancho/z,h=alto/z;
      const alpha=llega||salida>0?min(1,(lleno-g.orden)*8):1;
      c.globalAlpha=opa*g.nivel*alpha;
      const camina=llega ? .14*g.w*(alpha-1):0;
      c.drawImage(r.atlas[z-1],cuadro*w,g.fila*h,w,h,g.x+camina,g.y-g.h,g.w,g.h);
    }
    // El rincón abierto se enfría contra el cielo. El reflector queda
    // sobre el tercer sector, a la izquierda de los palcos encendidos.
    c.globalAlpha=opa*(base?.48:1);
    const sombra=c.createLinearGradient(0,330,1200,330);
    for(const [u,col] of [[0,'#0b101575'],[.25,'#0812215e'],[.36,'#251f1a2c'],[.53,'#090f1958'],[.69,'#15141b35'],[.8,'#49351f24'],[1,'#0b0e1970']])sombra.addColorStop(u,col);
    c.fillStyle=sombra;c.fillRect(0,260,1600,175);
    const contraluz=c.createLinearGradient(0,275,-4,421);
    for(const [u,col] of [[0,'#12101c00'],[.23,'#10121d5c'],[.49,'#080e1a32'],[.66,'#160e1227'],[1,'#05060d6a']])contraluz.addColorStop(u,col);
    c.fillStyle=contraluz;c.fillRect(0,260,1600,175);
    c.globalCompositeOperation='lighter';
    const puntosLuz=estado==='cantando'?42:gol?82:estado==='silencio'?4:13;
    for(let i=0;!base&&puntos.length&&i<ceil(puntosLuz*calidad*escala);i++){
      const h=puntos[(i*41)%puntos.length];
      if(h.orden>lleno)continue;
      const p=t*(gol?1.07:.38)+i*.618;
      const b=(.5+.5*cos(tau*p))**4, radio=7+(gol?22:10)*b;
      const x=h.x+h.w*.46,y=h.y-.51*h.h;
      c.globalAlpha=opa*(.23+.58*b);
      c.drawImage(luz,x-radio/2,y-radio/2,radio,radio);
      if(b>.91)c.drawImage(luz,x-radio,y-1,radio*2,2);
    }
    c.restore();
  }
  // El peso describe la curva del paño. Los pliegues alteran la luz y el
  // contorno, las costuras viajan más despacio junto al asta.
  const borde=new Float32Array(19),largo=new Float32Array(19);
  function bandera(c,[x,y,w,n,ang],t,fuerza,calidad){
    const paso=x*.071+t*2.75;
    const vaiven=fuerza*(.68*sin(paso)+.31*sin(paso*1.51));
    const ola=t*(3.86+fuerza*1.58)+sin(paso)*.92+x*.113;
    const v=w*(.87+.082*sin(ola*.72)+.07*vaiven);
    const asta=w*(.71+.56*fuerza+.15*vaiven),h=w*(.51+.08*cos(x));
    const k=calidad<.72?11:18;
    c.save();c.translate(x,y);c.rotate(ang+vaiven*.33);c.translate(0,-asta);
    c.strokeStyle='#271623cf';c.lineWidth=2;c.beginPath();c.moveTo(0,-1);c.lineTo(0,asta);c.stroke();
    c.strokeStyle='#c79f68';c.lineWidth=.85;c.stroke();
    const g=c.createLinearGradient(0,0,v,h*.3);
    for(let j=0;j<=k;j++){
      const u=j/k, pliegue=u*9-ola, rizo=u*17-ola*1.87+x*.2;
      const caida=u*u*h*(.22+.58*(1-fuerza));
      borde[j]=caida+h*u*(.16*sin(pliegue)+.12*vaiven+.084*sin(rizo));
      largo[j]=h*(1-.08*u+u*(.14*cos(pliegue+.16)+.053*sin(rizo)));
      const normal=.44*cos(pliegue-.71)+.18*sin(rizo)+.17*cos(29*u-ola)-.21;
      g.addColorStop(u,(normal>0?'rgba(255,218,132,':'rgba(12,8,29,')+abs(normal)*.79+')');
    }
    function franja(a,b){
      const p=new Path2D();
      for(let i=0;i<=k;i++)p.lineTo(i*v/k,borde[i]+a*largo[i]);
      for(let i=k;i>=0;i--)p.lineTo(i*v/k,borde[i]+b*largo[i]);
      p.closePath();return p;
    }
    const tela=franja(0,1);mancha(c,oscuro,tela);
    if(especial==='nacional'){
      mancha(c,'#d42132',franja(0,.28));mancha(c,primario,franja(.28,.72));
    }else if(especial==='boca'){
      mancha(c,oro0,tela);mancha(c,secundario,franja(.34,.66));
    }else for(let i=n===2?0:1;i<n;i+=2)mancha(c,x%5?oro0:carbonero?'#d37a17':luces[2],franja(i/n,(i+1)/n));
    mancha(c,g,tela);
    for(let i=0;i<6;i++) {
      const a=(i+.17*sin(x+i))/6+.05;
      mancha(c,i%2?'rgba(247,180,64,.09)':'rgba(8,9,28,.14)',franja(a,a+.027));
    }
    mancha(c,'rgba(253,206,126,.19)',franja(.09,.13));
    mancha(c,'rgba(12,14,30,.21)',franja(.9,.96));
    c.strokeStyle='#faca6559';c.lineWidth=.65;c.stroke(tela);c.restore();
  }
  function telones(c,t,p){
    for(const [x,y,x2,y2,w] of plano.tiras){
      const z=w*1.6,s=p*2.1*cos(t*4.7+x);
      c.save();c.translate(x,y);
      const g=c.createLinearGradient(0,0,0,y2-y);
      g.addColorStop(0,carbonero?'#8f4014':tinta(primario,-.41));g.addColorStop(.44,carbonero?'#efa721':primario);g.addColorStop(.68,carbonero?'#b7721b':oro0);g.addColorStop(1,carbonero?'#f2b832':luces[1]);
      for(let j=0;j<3;j++){
        const a=[-.5,-.22,.27][j], b=[.5,.24,.35][j];
        c.fillStyle=[g,carbonero?'#1a1420d6':oscuro,'#ffe2a6ae'][j];
        c.beginPath();c.moveTo(a*w,0);
        c.quadraticCurveTo((x2-x)*.42+s+a*w*1.2,(y2-y)*.69,x2-x+a*z,y2-y);
        c.lineTo(x2-x+b*z,y2-y);
        c.quadraticCurveTo((x2-x)*.42+s+b*w*1.2,(y2-y)*.69,b*w,0);
        c.fill();
      }
      c.restore();
    }
  }
  function bombo(c,[x,y,w],t,p){
    c.save();c.translate(x,y);
    const f=abs(sin(t*pulso*PI))**1.55, h=w*.91;
    c.fillStyle='#2d1823';c.beginPath();c.ellipse(0,1,w*.64,h*.5,0,0,tau);c.fill();
    c.fillStyle='#bd6921';c.beginPath();c.ellipse(0,0,w*.54,h*.54,0,0,tau);c.fill();
    c.fillStyle='#e2a760';c.beginPath();c.ellipse(0,0,w*.44,h*.43,0,0,tau);c.fill();
    c.strokeStyle='#362230a0';c.lineWidth=1.2;c.stroke();
    c.fillStyle='#6b383b85';c.beginPath();c.arc(-w*.08,h*.01,h*.23,0,tau);c.fill();
    c.strokeStyle='#fcd182';c.lineWidth=.75;c.beginPath();c.arc(0,0,h*.47,4,6.2);c.stroke();
    const a=w*(.07+.42*f*p), b=-h*(.14+.81*f*p);
    c.strokeStyle='#48322b';c.lineWidth=1.6;c.beginPath();c.moveTo(w*.66,-h*.15);c.lineTo(a,b);c.stroke();
    c.fillStyle='#111727';c.beginPath();c.arc(a,b,1.94,0,tau);c.fill();
    c.restore();
  }
  // Letras a pincel de brocha, con costura y pequeñas variaciones de mano.
  const letras={
    A:'M0 8L2.3 .4 3.3 .3 5.2 8M.8 5.25L4 5',
    B:'M0 8L.2 0Q7 -.6 3.2 3.7Q7.9 7.8 .5 8M.5 4L3.3 3.7',
    D:'M0 0L.3 8Q5 8 5 3.3Q5 -.4 0 0',
    E:'M5 0L.2 .4 0 8 5 7.7M.8 4L4 3.8',
    G:'M5 2Q4 -.8 1 .8L.1 3 .2 6Q.5 8.6 4.9 7.7L5 4.5 3 4.6',
    I:'M2.6 0L2.2 8',
    L:'M.2 0L0 7.9 5 7.8',
    M:'M-.4 8L0 0 2.65 4.3 5 .1 5.1 8',
    N:'M0 8L0 0 5 8 5 0',
    Ñ:'M0 8L0 0 5 8 5 0M.4 -2.5Q1.6 -3.4 2.5 -2.6T5 -2.6',
    O:'M2 0Q5.3 -.4 5 4T2.4 8Q-.3 7.9 0 4T2 0',
    P:'M0 8L.2 0Q5.7 -.8 4.9 2.3Q4.3 4.4 .3 4.2',
    R:'M0 8L.3 .2Q6.1 -.6 4.5 2.5Q3.8 4.2 1 4L5.3 8',
    T:'M0 0L5 0M2.6 .4L2.2 8',
    Y:'M0 0L2.7 4 5.1 0M2.7 4L2.4 8'
  };
  function cartel([x,y,w,h,texto]){
    const c=lienzo((w+8)*2,(h+9)*2),r=azar(x);
    c.scale(2,2);c.translate(4,3);
    const cuelga=i=>h*.14*sin(i/w*PI)+h*.031*sin(42*i/w);
    const lona=new Path2D();
    lona.moveTo(-2,0);
    for(let i=0;i<=w;i+=2)lona.lineTo(i,cuelga(i));
    for(let i=w;i>=0;i-=2)lona.lineTo(i,cuelga(i)+h*(.91+.06*r()));
    lona.closePath();
    mancha(c,carbonero?'#13111b':tinta(secundario,-.72),lona);
    c.strokeStyle=carbonero?'#9e581c':primario;c.lineWidth=1;c.stroke(lona);
    c.strokeStyle=carbonero?'#f3bb48':tinta(primario,.68);c.lineJoin='bevel';c.lineCap='square';
    const paso=(w-12)/texto.length;
    if(/[\u0600-\u06ff]/.test(texto)){
      c.textAlign='center';c.fillStyle=c.strokeStyle;c.font='bold 14px sans-serif';c.fillText(texto,w/2,h*.77,w-9);
    }else for(let i=0;i<texto.length;i++){
      const letra=letras[texto[i]];
      if(texto[i]===' ')continue;
      const a=i*paso+6;
      c.save();c.translate(a,h*.21+cuelga(a)+r()-.5);c.rotate((r()-.5)*.087);
      c.transform(paso/7.6,0,-.052,h*(.064+.011*r()),0,0);
      if(letra){c.lineWidth=1.2+r()*.53;c.stroke(new Path2D(letra))}
      else{c.font='bold 10px sans-serif';c.fillStyle=c.strokeStyle;c.fillText(texto[i],0,8,6)}
      c.restore();
    }
    c.clip(lona);
    for(let i=0;i<w;i+=2+r()*7){
      c.fillStyle=r()>.65?'#ffce8319':'#13092144';c.beginPath();
      c.moveTo(i,0);c.lineTo(i+(r()-.5)*4,h*1.2);c.lineTo(i+r()*5,h*1.15);c.fill();
    }
    return [c.canvas,x-4,y-3,w+8,h+9];
  }
  const trapos=plano.trapos.map(cartel);
  // La valla y la red se pintan una vez en el borde de la cancha.
  function porteria(){
    const g=lienzo(302,110);
    g.scale(2,2);g.translate(16,12);
    g.fillStyle='#090e1a40';g.fillRect(-11,-5,116,36);
    g.beginPath();
    for(let i=-10;i<105;i+=4){g.moveTo(i,-5);g.lineTo(i+2,30)}
    for(let i=-5;i<31;i+=4){g.moveTo(-10,i);g.lineTo(105,i-.3)}
    for(let i=0;i<117;i+=4){g.moveTo(i,0);g.lineTo(i-11,-5)}
    for(let i=0;i<35;i+=4){g.moveTo(0,i);g.lineTo(-11,i-5)}
    g.lineWidth=.6;g.strokeStyle='#dad6c879';g.stroke();
    g.beginPath();g.moveTo(0,35);g.lineTo(0,0);g.lineTo(116,0);g.lineTo(116,35);
    g.lineWidth=3.5;g.strokeStyle='#2d2921';g.stroke();
    g.lineWidth=1.9;g.strokeStyle='#efe0bd';g.stroke();
    return g.canvas
  }
  const arco=carbonero?null:porteria();
  function banderon(c,t){
    // Las filas levantan una bandera por sectores, desde el costado al centro.
    const fase=t*4.72, x=671+17*cos(t*.64);
    c.save();c.translate(x,314+3*cos(fase*.59));
    function borde(u,v){
      const altura=sin(PI*u);
      return 55*v+2.5*sin(fase+u*8)+altura*(7*cos(13*u-fase+3*v)+2*sin(u*28-fase*2.3+v*3)+6*v);
    }
    function faja(a,b){
      const p=new Path2D();
      for(let i=0;i<=28;i++)p.lineTo(i*6.4+27*a,borde(i/28,a));
      for(let i=28;i>=0;i--)p.lineTo(i*6.4+27*b,borde(i/28,b));
      p.closePath();return p;
    }
    const pano=faja(0,1);
    c.save();c.translate(0,5);mancha(c,'#04031077',pano);c.restore();
    mancha(c,carbonero?'#171323':oscuro,pano);
    if(especial==='boca'||especial==='madrid'){
      mancha(c,primario,pano);mancha(c,secundario,faja(.34,.67));
    }else if(especial==='river'){
      mancha(c,primario,pano);c.save();c.clip(pano);c.fillStyle=secundario;
      c.fill(new Path2D('M10 72L143 -6H210L59 74Z'));c.restore();
    }else if(especial==='nacional'){
      mancha(c,'#ce1828',faja(0,.32));mancha(c,primario,faja(.32,.68));
    }else{
      mancha(c,carbonero?'#d69215':oro0,faja(.2,.42));
      mancha(c,carbonero?'#f5ac18':primario,faja(.58,.78))
    }
    const g=c.createLinearGradient(7,0,181,-6);
    for(let i=0;i<=28;i++){
      const u=i/28,k=.36*sin(13*u-fase)+.17*sin(24*u-fase*2.3)+.08*cos(u*53+fase)-.18;
      g.addColorStop(u,(k>0?'rgba(255,199,130,':'rgba(15,11,26,')+abs(k)+')');
    }
    mancha(c,g,pano);c.strokeStyle='#e6b25d70';c.lineWidth=1;c.stroke(pano);
    for(let i=1;i<13;i++)mancha(c,i%3?'#05072629':'#fdc5542b',faja(i/14,i/14+.023));
    c.restore();
  }
  function silbidos(c,t){
    const alpha=c.globalAlpha;
    c.fillStyle='#f1debb';
    for(let i=0;i<28;i++){
      const x=562+(i*137)%460,y=321+(i*47)%68;
      const p=t*9+2.6*i, a=5*sin(p), b=4*cos(p+i);
      c.globalAlpha=alpha*(.65+.21*cos(p+.4));
      c.beginPath();c.moveTo(x+a,y+b);c.lineTo(x+a+5,y+b-4);
      c.lineTo(x+a+9+2*sin(p),y+b-2);c.lineTo(x+a+4,y+b);c.lineTo(x+a+2,y+b+3);c.fill();
    }
  }
  function entradas(c,t,saliendo=false){
    if(t>=4.5)return;
    c.save();
    for(const [x1,y1,x2,y2] of plano.escaleras){
      for(let i=0;i<Math.round(5*escala);i++){
        const a=t*(.21+.04*cos(x1+i))+i*.21;
        const u=saliendo?1-(a-floor(a)):a-floor(a), h=19+8*u;
        const paso=floor(t*5+i)%2, persona=(x1+5*i)%hinchas;
        c.globalAlpha=.75*min(1,9*u,10*(1-u),4.5-t);
        c.drawImage(poses.canvas,paso*anchoPersona,persona*altoPersona,anchoPersona,altoPersona,
          mezclar(x1,x2,u)-h*.52,mezclar(y1,y2,u)-h+paso,h*1.08,h);
      }
    }
    c.restore();
  }
  function dibujar(ctx,estado,t,calidad=1,edad=t,salida=0){
    const r=ritmos[estado]||ritmos.cantando;
    const fotograma=floor(t*10)*.1;
    const energia=r.viento;
    ctx.save();ctx.imageSmoothingEnabled=true;
    hinchada(ctx,ritmos[estado]?estado:'cantando',fotograma,calidad,edad,salida);
    if(base){
      // El antepecho tapa los cortes de las figuras que están de pie.
      const tejido=ctx.createLinearGradient(0,407,0,439);
      tejido.addColorStop(0,'#09131500');tejido.addColorStop(.43,'#172921de');tejido.addColorStop(1,'#151b1642');
      ctx.fillStyle=tejido;ctx.fillRect(0,407,1600,32);ctx.fillStyle='#918769';ctx.fillRect(0,416,1600,1.6)
    }
    if(estado==='llegando')entradas(ctx,floor(edad*10)*.1);
    else if(salida>.035)entradas(ctx,fotograma%4.5,true);
    ctx.globalAlpha*=.86;
    telones(ctx,fotograma,energia);
    if(!base)for(const b of plano.bombos)bombo(ctx,b,fotograma,estado==='silencio'?0:energia);
    for(let i=0;i<plano.banderas.length;i++){
      if(!carbonero&&((i*17+id.variante)%37)>=37*escala)continue;
      if((estado==='silencio'&&i%4!==1)||(estado==='llegando'&&edad<.12*(i*11%27))||(estado==='puteando'&&i%3===1))continue;
      bandera(ctx,plano.banderas[i],fotograma,energia,calidad);
    }
    if(estado==='cantando'&&escala>.8)banderon(ctx,fotograma);
    if(estado==='puteando'&&escala>.5){ctx.save();silbidos(ctx,fotograma);ctx.restore()}
    for(const [img,x,y,w,h] of trapos)ctx.drawImage(img,x,y,w,h);
    if(arco)ctx.drawImage(arco,606,392,151,55);
    ctx.restore();
  }
  function destruir(){
    recientes.forEach(liberar);recientes.length=0;
    for(const [img] of trapos)img.width=img.height=1;
    if(arco)arco.width=1;
    luz.width=luz.height=poses.canvas.width=poses.canvas.height=1;
  }
  return {dibujar,destruir};
}

// Identidad de la institución que ofrece el trabajo. En una candidatura el
// equipo que se dirige todavía puede ser el anterior.
function oficina25(o){
 const club=o.club,identidad=identidad25(club,o.div);
 const {especial,region,nivel,estadio:casa}=identidad;
 const madrid=especial==='madrid',carbonero=especial==='penarol';
 const destino=o.div<3&&identidad.sede?identidad.sede:casa;
 const formal=nivel===3;
 const props=formal?['folio','magnetica','cafe']:['carpeta','pizarrita','taza'];
 // El coordinador de la cantera y el presidente de Primera comparten
 // la identidad del club. La elección del reparto no consume azar del juego.
 const propio=['boca','river','barcelona','penarol'].includes(especial);
 let reparto=nivel+(region==='plata'?1:region==='espana'?2:0);
 for(const letra of club.n)reparto=(reparto*31+letra.codePointAt(0))>>>0;
 const traje=especial==='nacional'||((reparto>>>3)&1)===1;
 const presidente=propio?'directiva-'+especial:traje?'presidencia':'presidente';
 const asesor=!madrid&&nivel>1&&(o.div<3||especial==='boca'||especial==='barcelona'||region==='resto'&&nivel===3);
 return {...identidad,club,madrid,carbonero,casa,destino,formal,props,presidente,asesor,
   division:typeof DIVISIONES!=='undefined'&&DIVISIONES[o.div]?tDiv(DIVISIONES[o.div].n):''};
}
function tamano25(){return innerWidth<=720||max(innerWidth,innerHeight)<=860?'chica':'grande'}
function arte25(k,tam=tamano25()){return typeof laminaDT75==='function'&&laminaDT75(k,tam)||'assets/escenario/'+tam+'/'+k+'.webp'}

// Un banderín de sobremesa. El escudo conserva su proporción y sus colores.
// El relieve depende de la luz y se compone una sola vez por reunión.
function banderin25(id,img){
 const pa=document.createElement('canvas');pa.width=240;pa.height=452;
 const l=pa.getContext('2d'),a=id.primario,b=id.secundario;
 const luz=l.createLinearGradient(0,0,224,0);
 for(const [u,c] of [[0,'#5c4222'],[.15,'#eccd86'],[.24,'#795328'],[.49,'#fedc98'],[.6,'#926431'],[.82,'#e8c27a'],[1,'#5b361c']])luz.addColorStop(u,c);
 l.fillStyle=luz;l.beginPath();l.ellipse(120,420,85,17,0,0,2*PI);l.fill();
 l.fillStyle='#382712';l.beginPath();l.ellipse(120,414,81,13,0,0,2*PI);l.fill();
 l.fillStyle=luz;l.fillRect(113,22,14,393);l.fillRect(17,43,206,6);
 l.beginPath();l.ellipse(120,21,11,16,0,0,2*PI);l.fill();
 const tela=()=>{l.beginPath();l.moveTo(33,47);l.lineTo(207,47);l.lineTo(207,286);l.lineTo(120,343);l.lineTo(33,286);l.closePath()};
 tela();l.lineWidth=10;l.strokeStyle=luz;l.stroke();l.fillStyle=a;l.fill();l.save();l.clip();
 l.fillStyle=b;l.fillRect(33,59,174,6);l.fillRect(33,257,174,6);
 const patron=typeof patronUniformeInterior==='function'?patronUniformeInterior(id.club):'liso';
 if(patron==='rayas')for(let i=42;i<207;i+=45)l.fillRect(i,65,22,192);
 if(patron==='franja')l.fillRect(30,139,180,56);
 if(patron==='banda'){l.beginPath();l.moveTo(25,77);l.lineTo(215,213);l.lineWidth=39;l.strokeStyle=b;l.stroke()}
 if(img.naturalWidth){
   const k=min(112/img.naturalWidth,142/img.naturalHeight),w=img.naturalWidth*k,h=img.naturalHeight*k;
   l.save();
   // Un filete de luz separa las insignias monocromas que comparten
   // color con el paño, sin repintar el escudo de la institución.
   l.shadowColor='#ffe8afde';l.shadowBlur=3;
   l.drawImage(img,120-w/2,161-h/2,w,h);
   l.shadowColor='#080a0b99';l.shadowBlur=6;l.shadowOffsetY=3;
   l.drawImage(img,120-w/2,161-h/2,w,h);l.restore();
 }
 const pliegue=l.createLinearGradient(30,0,206,10);
 for(const [u,c] of [[0,'#15162c40'],[.22,'#fff5dd22'],[.36,'#10112236'],[.55,'#fff4d014'],[.79,'#060b2033'],[1,'#eeb16c38']])pliegue.addColorStop(u,c);
 l.fillStyle=pliegue;l.fillRect(0,0,240,355);
 const tono=l.createLinearGradient(45,45,175,310);
 tono.addColorStop(0,'#ffdda62b');tono.addColorStop(.38,'#1420413c');tono.addColorStop(.68,'#18193258');tono.addColorStop(1,'#62331888');
 l.fillStyle=tono;l.fillRect(0,0,240,360);
 l.lineWidth=.85;
 for(let x=30;x<210;x+=1.7){
   l.strokeStyle=sin(x*357.31)>.18?'#fff5d722':'#18152527';l.beginPath();l.moveTo(x,44);l.lineTo(x+2*cos(x*51),353);l.stroke();
 }
 l.restore();
 return pa;
}

/* Recorrer ofertas y firmar en el mismo lugar. Todo el texto, el encaje, las
   acciones y el orden de las vacantes siguen siendo los del juego. */
(function invitaciones(){
 const root=document.getElementById('s-ofertas');
 if(!root)return;
 let actual=null,pendiente=0;
 function quitar(){
   if(!actual)return;
   actual.abort.abort();actual.plano.remove();actual.ubicacion.remove();
   delete root.dataset.e25Tramo;actual=null;
 }
 // La acción real de firmar cubre el papel. Sigue primera en el orden de
 // lectura, antes de rechazar y de desplegar las condiciones del club.
 function disponerFirma(signal){
   const acciones=root.querySelector(':scope>.acciones');
   const firmar=acciones?.querySelector('button[onclick="firmarProyecto()"]');
   if(!firmar)return;
   const restaurar=[];
   function mover(el,padre){
     if(!el)return;
     const punto=document.createComment('contrato');
     el.before(punto);padre.append(el);
     restaurar.push(()=>{if(punto.isConnected)punto.replaceWith(el)});
   }
   const rotulo=document.createElement('span');
   rotulo.append(...firmar.childNodes);firmar.append(rotulo);
   firmar.classList.add('e25-rubrica');
   const recibe=root.querySelector(':scope>.v52-recibe'),titulo=recibe?.querySelector(':scope>.etq');
   const detalle=document.createElement('details');
   if(titulo){
     const resumen=document.createElement('summary');
     detalle.className='e25-condiciones';detalle.append(resumen);acciones.after(detalle);
     mover(titulo,resumen);
     mover(root.querySelector(':scope>h3+p+p'),detalle);
     mover(recibe,detalle);
   }
   signal.addEventListener('abort',()=>{
     for(const restauracion of restaurar)restauracion();
     detalle.remove();firmar.classList.remove('e25-rubrica');
     rotulo.replaceWith(...rotulo.childNodes);
   },{once:true});
 }
 function actualizar(){
   pendiente=0;
   if(!encendido||typeof S==='undefined'||S.pant!=='ofertas'||!root.classList.contains('on')){
     quitar();return;
   }
   const lista=root.querySelector('.v14-vacantes');
   const firma=!lista&&root.querySelector('.v30-sello');
   if(!lista&&!firma){quitar();return}
   const tarjeta=lista?lista.querySelector('.oferta-actual'):root;
   const i=lista?[...lista.querySelectorAll(':scope>.v14-vacante')].indexOf(tarjeta):S.candidatura?.i;
   const oferta=S.ofertas?.[i],banner=tarjeta?.querySelector('.banner-club');
   if(!oferta||!banner){quitar();return}
   if(actual?.banner===banner&&actual.plano.isConnected)return;
   quitar();
   const id=oficina25(oferta),tam=tamano25(),tramo=firma?'firma':'oferta';
   const plano=document.createElement('div'),ubicacion=document.createElement('div');
   const abort=new AbortController();
   const sesion=actual={plano,ubicacion,banner,abort};
   plano.className='e25-expediente e25-'+tramo;plano.setAttribute('aria-hidden','true');
   marcarClub25(plano,id);
   const imagenes=[];
   function placa(k,clase,ruta){
     const img=new Image();img.className=clase;img.alt='';img.draggable=false;
     const src=ruta||arte25(k,tam);
     img.src=location.protocol==='file:'&&window.__papelLocal?.[src]||src;plano.append(img);imagenes.push(img.decode());
     return img;
   }
   if(firma){
     // Se baja la mirada hasta la madera. La lapicera y el escudo se leen
     // en primer plano, sin otro contrato de fondo.
     plano.dataset.fondo=placa('mesa','e25-madera').getAttribute('src');
   }else if(id.nivel===3&&!id.madrid){
     // Una sola cancha detrás de un marco perforado, sin superponer gradas.
     plano.dataset.fondo=id.formativas?id.predio:id.fondoEstadio;
     placa(null,'e25-cancha-ventana',plano.dataset.fondo);
     placa('sala','e25-vidriera');
     placa('mesa','e25-escritorio');
   }else{
     plano.dataset.fondo=id.despacho;
     placa(null,'e25-fondo',id.despacho);
     if(!id.madrid)placa('mesa','e25-escritorio');
   }
   const papel=document.createElement('div');papel.className='e25-documento';
   papel.append(placa(firma?'contrato':'folio','e25-cubierta'));
   const sello=new Image();sello.className='e25-membrete';sello.alt='';sello.src=id.escudo;
   imagenes.push(sello.decode().then(()=>{
     if(abort.signal.aborted||firma)return;
     const bandera=banderin25(id,sello);
     bandera.className='e25-insignia-mesa';
     plano.append(bandera);
   }).catch(()=>sello.remove()));
   papel.append(sello);
   if(firma){
     // El grabado pertenece al lomo de cuero y sigue su misma perspectiva.
     const lomo=document.createElement('canvas');lomo.className='e25-lomo';
     lomo.width=270;lomo.height=510;
     const tinta=lomo.getContext('2d');
     if(tinta){
       tinta.translate(136,254);tinta.rotate(-Math.PI/2+.086);
       tinta.textAlign='center';tinta.textBaseline='middle';
       tinta.font='500 31px Barlow, sans-serif';
       tinta.fillStyle='#090807';tinta.fillText(id.nombre.toUpperCase(),0,3,392);
       tinta.fillStyle='#dcbd81';tinta.fillText(id.nombre.toUpperCase(),0,0,392);
       tinta.fillRect(-24,28,48,1.5);
       tinta.font='italic 23px Georgia,serif';tinta.fillText(id.division,0,58,320);
       papel.append(lomo);
     }
   }
   plano.append(papel);
   sello.onerror=()=>sello.remove();
   ubicacion.className='e25-ubicacion';
   ubicacion.textContent=id.destino;
   ubicacion.title=id.formativas?id.casa:id.sede;
   const apuntar=e=>{
     if(reducido.matches||document.hidden)return;
     const k=innerWidth<660?6:13;
     plano.style.setProperty('--ex',((e.clientX/innerWidth-.5)*k).toFixed(2)+'px');
     plano.style.setProperty('--ey',((e.clientY/innerHeight-.5)*k).toFixed(2)+'px');
   };
   Promise.all([hoja(),...imagenes]).then(()=>{
     if(actual!==sesion||!banner.isConnected||!encendido||!root.classList.contains('on'))return;
     root.dataset.e25Tramo=tramo;
     root.append(plano);banner.after(ubicacion);
     if(firma)disponerFirma(abort.signal);
     grafito25(papel,firma,abort.signal);
     root.addEventListener('pointermove',apuntar,{signal:abort.signal,passive:true});
   }).catch(()=>{if(actual===sesion)quitar()});
 }
 function refrescar(){if(!pendiente)pendiente=requestAnimationFrame(actualizar)}
 new MutationObserver(refrescar).observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['class','data-oferta-noche','data-escena-noche']});
 new MutationObserver(refrescar).observe(portada,{subtree:true,attributes:true,attributeFilter:['aria-checked']});
 refrescar();
})();

// El papel se dibuja una vez, a la escala visible. Se retira el grafito
// en pasadas irregulares. El contrato original permanece debajo y es pulsable.
function grafito25(papel,firma,signal){
 if(reducido.matches||signal.aborted)return;
 const cubierta=papel.querySelector('.e25-cubierta');
 const w=Math.min(840,Math.ceil(cubierta.clientWidth*Math.min(2,devicePixelRatio||1)));
 if(!w||!cubierta.naturalWidth)return;
 const h=Math.round(w*cubierta.naturalHeight/cubierta.naturalWidth);
 const capa=document.createElement('canvas');
 capa.width=w;capa.height=h;capa.className='e25-grafito';
 const g=capa.getContext('2d',{willReadFrequently:true});
 if(!g)return;
 g.drawImage(cubierta,0,0,w,h);
 let pixels;
 try{pixels=g.getImageData(0,0,w,h)}catch{return}
 const data=pixels.data,luma=new Uint8Array(w*h);
 for(let j=0;j<luma.length;j++){
   const i=j*4;luma[j]=(data[i]*.28+data[i+1]*.57+data[i+2]*.15);
 }
 let semilla=421;
 const grano=()=>((semilla=Math.imul(semilla,1664525)+1013904223>>>0)/4294967296);
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
   const i=y*w+x,j=i*4;if(!data[j+3])continue;
   const l=luma[i],borde=Math.abs(luma[i+1]-luma[i-1])+Math.abs(luma[i+w]-luma[i-w]);
   const trama=(x+y)%6===0&&l<152?24:0;
   const tono=Math.max(42,135+l*.35-Math.min(126,borde*1.2)-trama+grano()*16);
   data[j]=tono+9;data[j+1]=tono;data[j+2]=tono*.86;
 }
 g.putImageData(pixels,0,0);papel.append(capa);
 let raf=0,inicio=0,anterior=0;
 const fin=()=>{cancelAnimationFrame(raf);capa.remove();document.removeEventListener('visibilitychange',visibilidad)};
 const visibilidad=()=>{if(document.hidden)cancelAnimationFrame(raf);else raf=requestAnimationFrame(pintar)};
 function pintar(ms){
   if(signal.aborted||reducido.matches||!capa.isConnected){fin();return}
   if(firma&&document.querySelector('.v31-delib')){raf=requestAnimationFrame(pintar);return}
   if(!inicio)inicio=ms;
   const t=lim((ms-inicio-240)/(firma?1950:1320));
   const avance=Math.floor(t*108);
   if(avance>anterior){
     g.globalCompositeOperation='destination-out';g.lineCap='round';
     for(let k=anterior;k<avance;k++){
       const y=h*(k/92-.09),dx=(k%2?1:-1)*w*.025;
       g.beginPath();g.moveTo(-w*.1,y+h*.09);g.quadraticCurveTo(w*.5+dx,y,w*1.1,y-h*.034);
       g.lineWidth=h*(.022+grano()*.045);g.strokeStyle='#000';g.stroke();
       for(let j=0;j<9;j++){
         const x=grano()*w;const p=y+h*(.14-x/w*.125+grano()*.06);
         g.beginPath();g.moveTo(x,p);g.lineTo(x+grano()*w*.23,p-h*.02);
         g.lineWidth=grano()*h*.006;g.strokeStyle='#0008';g.stroke()
       }
     }
     anterior=avance;
   }
   if(t>.88)capa.style.opacity=String((1-t)/.12);
   if(t===1)fin();else raf=requestAnimationFrame(pintar)
 }
 signal.addEventListener('abort',fin,{once:true});
 document.addEventListener('visibilitychange',visibilidad);
 raf=requestAnimationFrame(pintar)
}

// Real Madrid. Un único espacio pintado, con profundidad entre la tribuna,
// el vidrio, el escritorio y el primer término. Las actuaciones son cuadros
// enteros del DT y el directivo. No se articulan ni se deforman sus caras.
function mesaBernabeu25(sala,arte,g){
 const tomas=[
   {w:1672,h:941,img:arte['mesa-bernabeu'],x:[.43,.68,.896],y:[.881,.865,.824],
    vidrio:new Path2D('M411 0 H958 L955 278 Q908 290 858 324 L743 363 Q693 405 715 495 L621 500 Q611 507 610 658 L520 660 L476 630 Q329 580 193 510 Q207 442 274 358 L323 261 Q324 150 411 0 Z'),
    primer:new Path2D('M0 0 H391 Q393 86 338 164 Q330 305 257 379 L201 500 Q247 550 328 569 L472 626 Q530 651 572 804 L622 941 H0 Z'),
    lluvia:[300,0,677,640]},
   {w:941,h:1672,img:arte['mesa-vertical'],x:[.264,.61,.88],y:[.769,.751,.754],
    vidrio:new Path2D('M0 0 H727 V544 Q551 501 512 658 L511 743 L347 811 Q294 831 312 925 H236 Q218 925 217 950 V1065 L143 1070 Q103 1002 16 923 L91 747 Q205 483 145 393 Q83 319 0 272 Z'),
    primer:new Path2D('M0 281 Q136 341 166 458 Q177 527 116 626 Q84 777 4 922 Q102 985 145 1074 Q159 1178 121 1290 Q125 1573 167 1672 H0 Z'),
    lluvia:[50,220,659,847]}
 ];
 let w,h,dpr,v,a,pw,ph,ox,oy,interes=-1;
 // Nueve pasos de 100 ms con pausas en la pose que expresa cada actitud.
 const gestoDT=[[6,0,0,1,1,1,1,2,2],[0,3,3,4,4,4,5,5,5],[6,6,3,7,7,7,8,8,8]];
 const perf=['formador','ganador','bombero'];
 function encuadre(ancho,alto,pixel){
   w=ancho;h=alto;dpr=pixel;
   v=w/h<.948;a=tomas[v?1:0];
   sala.dataset.plano=v?'alto':'ancho';
   pw=v?max(w*1.058,h*.468):min(h*1.835,max(w*1.024,min(w*1.142,h*1.787)));
   ph=pw*a.h/a.w;
   ox=(w-pw)*(v?.78:pw<w?.5:.82);
   oy=v?min(h*.835-ph*.761,h*.979-ph*.863):min(h*.848-ph*.855,h-ph*.975);
   // El centro de cada objeto se registra con el encuadre.
   // Centros de los objetos en el cuadro pintado. Los tres son botones HTML
   // de tamaño completo, también utilizables sin puntero.
   const centros=a.x.map(x=>ox+pw*x);
   for(const [i,k] of perf.entries()){
     const px=centros[i];
     const espacio=min(i?px-centros[i-1]:2*px,i<2?centros[i+1]-px:2*(w-px));
     sala.style.setProperty('--x-'+k,px+'px');
     sala.style.setProperty('--ancho-'+k,Math.max(44,Math.min(espacio-3,w*(v?.299:.226)))+'px');
     sala.style.setProperty('--tope-'+k,(oy+ph*(a.y[i]-.085))+'px');
   }
   sala.style.setProperty('--pie',min(h*.956,oy+ph*(v?.885:.954))+'px');
 }
 function marcar(i){interes=i}
 function oscurecer(origen,tip,op=1){
   const c=g.createLinearGradient(0,origen,0,tip);
   c.addColorStop(0,'rgba(8,10,12,'+op+')');c.addColorStop(1,'rgba(8,10,12,0)');
   g.fillStyle=c;g.fillRect(0,min(origen,tip)-1,w,abs(tip-origen)+2);
 }
 function goteras(t){
   const [x,y,an,al]=a.lluvia;
   const pulso=sin(t*.9);
   g.lineCap='round';
   for(let i=0;i<25;i++){
     const k=(t*(.058+(i%6)*.012)+i*.739)%1;
     const px=x+an*((i*.618)%1)+1.6*sin(t+i),py=y+al*(k*.74+.26*k*k);
     const brillo=sin(PI*k)*(.34+.06*pulso);
     g.strokeStyle='rgba(207,225,235,'+brillo*.46+')';g.lineWidth=i%2?.86:1.1;
     g.beginPath();g.moveTo(px-.8,py-24-i%7);g.quadraticCurveTo(px+2,py-12,px,py);g.stroke();
     g.fillStyle='rgba(247,235,204,'+brillo*1.56+')';
     g.beginPath();g.ellipse(px,py,1,1.86,0,0,PI*2);g.fill();
   }
 }
 function interior(t,quieto,mx,my){
   const px=quieto?0:mx+.11*sin(t*.52),py=quieto?0:my+.1*cos(t*.43);
   const ancho=a.w,alto=a.h;
   g.save();
   const cierre=sala.dataset.fase==='final'&&v;
   const arriba=cierre?min(oy,h*.337-ph*.415):oy;
   g.translate(ox,arriba);g.scale(pw/ancho,ph/alto);
   // Al reposo se ve la pintura completa. El arrastre entre los tres
   // términos es menor en los puntos interactivos de la mesa.
   g.translate(px*4,py*2.3);
   g.drawImage(a.img,0,0,ancho,alto);
   if(!quieto){
     g.save();g.clip(a.vidrio);
     const dx=px*8,dy=py*5;
     // Desplazamiento de la grada detrás de la superficie mojada.
     const ax=v?343:540,ay=v?623:303;
     const zoom=1+.034*max(abs(px),abs(py));
     g.translate(ax*(1-zoom)-dx,ay*(1-zoom)-dy);
     g.scale(zoom,zoom);g.drawImage(a.img,0,0,ancho,alto);g.restore();
     g.save();g.clip(a.vidrio);goteras(t);g.restore();
     g.save();
     // Avance mínimo del hombro sobre el plano intermedio, con margen
     // suficiente para que no asome un segundo contorno del mismo saco.
     g.translate((v?7:12)*(px+1.12),0);
     g.clip(a.primer);g.drawImage(a.img,0,0,ancho,alto);g.restore();
   }
   if(interes>=0){
     const x=ancho*a.x[interes],y=alto*a.y[interes];
     g.save();g.translate(x,y);g.scale(1,v?.7:.49);
     const luz=g.createRadialGradient(0,0,0,0,0,ancho*(v?.183:.125));
     luz.addColorStop(0,'#ffe1a733');luz.addColorStop(1,'#d8893000');
     g.globalCompositeOperation='screen';g.fillStyle=luz;g.fillRect(-260,-260,520,520);
     g.restore();
   }
   g.restore();
   if(arriba>0)oscurecer(arriba-6,arriba+min(.2*ph,.155*h));
   if(arriba+ph<h)oscurecer(arriba+ph+6,arriba+ph-.122*ph);
   if(ox>1){
     const bordes=g.createLinearGradient(ox,0,ox+pw,0);
     bordes.addColorStop(0,'#080a0c');bordes.addColorStop(.1,'transparent');
     bordes.addColorStop(.90,'transparent');bordes.addColorStop(1,'#080a0c');
     g.fillStyle=bordes;g.fillRect(0,0,w,h);
   }
 }
 function conversacion(quieto,edad,j,r,mx){
   // Corte al candidato. Un gesto completo, tiempo para observar la
   // mano y regreso al otro lado de la mesa antes de leer el veredicto.
   const dt=!quieto&&edad<.94;
   const atlas=dt?arte['mesa-dt']:arte['mesa-respuesta'];
   const n=dt?3:2;
   const id=dt?gestoDT[j][min(8,floor(edad*10))]:!quieto&&edad<1.177?0:r==='corte'?3:r==='duda'?2:r==='ok'?1:0;
   const u=atlas.width/n,z=atlas.height/n;
   const pulso=quieto?0:curva(dt?edad/.94:(edad-.94)/.85);
   const alto=min(h*.98,max(h*(v?min(.737,.51+w/h*.25):.745),w*.561))*(1+.027*pulso);
   const ancho=alto*u/z;
   const x=(w-ancho)*(dt?.45:.676)+(quieto?0:mx*min(w*.006,9));
   const y=(h-alto)*(dt?.42:.38);
   g.drawImage(atlas,(id%n)*u+2,floor(id/n)*z+2,u-4,z-4,x,y,ancho,alto);
   if(y>0)oscurecer(y-4,y+alto*.109);
   if(y+alto<h)oscurecer(y+alto+4,y+alto*.906);
   if(ancho<w){
     const bordes=g.createLinearGradient(x,0,x+ancho,0);
     bordes.addColorStop(0,'#080a0c');bordes.addColorStop(.18,'transparent');
     bordes.addColorStop(.82,'transparent');bordes.addColorStop(1,'#080a0c');
     g.fillStyle=bordes;g.fillRect(0,0,w,h);
   }
 }
 function pintar(t,quieto,espera,edad,j,r,mx,my){
   if(!a)return;
   g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#080a0c';g.fillRect(0,0,w,h);
   if(espera)conversacion(quieto,edad,j,r,mx);
   else{
     g.save();
     if(!quieto&&sala.dataset.escucha==='grupo'){g.translate(-w*.006,-h*.005);g.scale(1.014,1.014)}
     interior(t,quieto,mx,my);
     g.restore()
   }
 }
 return {encuadre,pintar,marcar};
}

// Directiva. La presentación utiliza los botones del juego. Sólo el motor
// evalúa las respuestas y decide cuándo interrumpir la entrevista.
(function salaDirectiva(){
 const root=document.getElementById('s-ofertas');
 if(!root)return;
 let actual=null,cargando=false,fallo=null;
 const opciones=['formador','ganador','bombero'];
 const consulta=selector=>root.querySelector(selector);
 function datos(){
   if(!encendido||!root.classList.contains('on')||typeof S==='undefined'||S.pant!=='ofertas')return null;
   if(consulta('.v34-corte'))return {corte:true};
   const c=S.candidatura,o=c&&S.ofertas?.[c.i],q=consulta('.v14-pregunta');
   if(!o||!q||!consulta('.v14-escena.entrevista'))return null;
   const n=c.resp.length,botones=Array.from(root.querySelectorAll('.v14-respuestas button.card'));
   if(n>3||n<3&&(botones.length!==3||typeof PREGUNTAS_DT==='undefined'||!PREGUNTAS_DT[n]?.r.every(x=>opciones.includes(x.p))))return null;
   return {o,c,q,n,botones};
 }
 function desmontar(){
   if(actual)actual.destruir();
   actual=null;
 }
 async function revisar(){
   const d=datos();
   if(!d){desmontar();return}
   if(actual&&!d.corte&&d.o!==actual.oferta)desmontar();
   if(actual){
     if(actual.esperando()||actual.pregunta()===d.q)return;
     if(d.corte){desmontar();return}
     actual.presentar(d);return;
   }
   if(d.corte||cargando||fallo===d.q)return;
   cargando=true;
   // La presentación anterior ya tiene entrada propia. Evitar que asomen
   // sus tarjetas durante la decodificación, sin bloquearla si falta el arte.
   const entrada=reducido.matches?null:root.animate?.([{opacity:0},{offset:.52,opacity:0},{opacity:1}],450);
   try{
     const id=oficina25(d.o),arte={},tam=tamano25();
     const casa=casa25(id);
     if(casa){
       try{arte.propia=await capaCampo25(arte25(casa,'grande'));id.madrid=false}catch{}
     }
     const recursos=arte.propia?id.props:id.madrid?['mesa-bernabeu','mesa-vertical','mesa-dt','mesa-respuesta']:
       ['mesa',id.presidente,'contraplano',...id.props];
     async function leer(nombre,url=arte25(nombre,tam)){
       const img=new Image();img.decoding='async';img.src=url;
       await img.decode();arte[nombre]=img;
     }
     const capas=[hoja(),...recursos.map(n=>leer(n))];
     if(!id.madrid&&!arte.propia){
       if(id.asesor)capas.push(leer('dirigente'));
       // Las ventanas y los despachos ocupan planos separados. Las vistas
       // exteriores son opcionales, también con el juego sin conexión.
       if(id.nivel===3)capas.push(leer('sala'));
       else capas.push(leer('despacho',id.despacho).catch(()=>leer('despacho',arte25('despacho-barrio',tam))));
       if(id.nivel>1||id.nombre==='Rampla Juniors')capas.push(leer('exterior',id.formativas?id.predio:vistaClub25(id))
         .catch(()=>leer('exterior',arte25('ventana',tam))));
     }
     await Promise.all(capas);
     if(!id.madrid){
       const emblema=consulta('.v14-mesa .escudo img')||new Image();
       if(!emblema.src)emblema.src=id.escudo;
       try{await emblema.decode()}catch{}
       arte.banderin=banderin25(id,emblema);
     }
     const vigente=datos();if(!vigente||vigente.corte||vigente.o!==d.o)return;
     actual=abrir(arte,id);actual.presentar(vigente);
   }catch(e){
     fallo=datos()?.q;desmontar();
     console.warn('Se conserva la entrevista original.',e);
   }finally{
     entrada?.cancel();cargando=false;
     // En un salto rápido a otra candidatura puede cambiar la pregunta
     // mientras se decodifica la anterior.
     const vigente=datos();
     if(!actual&&vigente?.q&&vigente.q!==d.q)queueMicrotask(revisar);
   }
 }
 new MutationObserver(revisar).observe(root,{childList:true,attributes:true,attributeFilter:['class']});
 revisar();

 function textos(d){
   const n=d.n,nv=d.o.div<3?'base':d.o.club.niv>=4?'grande':d.o.club.niv>=3?'medio':'chico';
   const l=tr;
   const pregunta=[
    l('¿Cómo ves el fútbol?','Como você vê o futebol?','How do you see football?'),
    {base:l('Seis semanas con los pibes. ¿Qué trabajás?','Seis semanas com a base. O que treinar?','Six weeks with the academy. What do you work on?'),
     grande:l('¿Qué priorizás en pretemporada?','Sua prioridade na pré-temporada?','Your pre-season priority?'),
     medio:l('¿Cómo preparás un plantel corto?','Como preparar um elenco curto?','How do you prepare a thin squad?'),
     chico:l('Con poco tiempo para entrenar, ¿qué hacés?','Pouco tempo para treinar. O que fazer?','Little training time. What do you do?')}[nv],
    l('¿Qué objetivo firmarías hoy?','Que meta você assumiria hoje?','What target would you commit to?'),
    l('¿Por qué te elegiríamos a vos?','Por que escolher você?','Why should we choose you?')
   ][n];
   const nombres=[
    [l('Construir una idea','Construir uma ideia','Develop our game'),l('Jugar para ganar','Jogar para ganhar','Play to win'),l('Orden primero','Ordem primeiro','Shape first')],
    {base:[l('Enseñar a decidir','Ensinar a decidir','Teach decisions'),l('Amistosos fuertes','Amistosos fortes','Tough friendlies'),l('Físico y orden','Físico e ordem','Fitness and shape')],
     grande:[l('Instalar mi idea','Firmar a ideia','Instil my style'),l('Competir ya','Competir já','Match sharpness'),l('Cerrar el arco','Fechar o gol','Stop conceding')],
     medio:[l('Subir juveniles','Promover jovens','Promote youth'),l('Cinco partidos clave','Cinco jogos-chave','Five key games'),l('Cuidar las cargas','Dosar as cargas','Manage workloads')],
     chico:[l('Tres ideas claras','Três ideias claras','Three simple ideas'),l('Competir a diario','Competir todo dia','Daily competition'),l('Pelota parada','Bola parada','Set pieces')]}[nv],
    [nv==='base'?l('Tres entrenan con Primera','Três treinam com o time','Three to the seniors'):l('Dos titulares de la casa','Dois titulares da base','Two homegrown starters'),
     nv==='grande'?l('Pelear el título','Disputar o título','Challenge for the title'):nv==='base'?l('Ganar el torneo','Vencer a liga','Win the league'):l('Mitad de arriba','Metade de cima','Top half'),
     l('Identidad en un año','Identidade em um ano','A style in one year')]
   ][n];
   // La voz de cada mesa abrevia el planteo. Los botones y la filosofía
   // originales siguen disponibles en el detalle de cada pregunta.
   const base=nv==='base',club=d.o.club.n;
   const voz=l('es','pt','en')==='es'&&({
     'Real Madrid':base?[
       ['¿Cómo jugaría su cantera?', 'En Valdebebas queremos que los chicos pidan el balón y ataquen juntos.'],
       ['¿Qué les enseñaría primero?', 'Tienen 16 y 17 años. Dispone de seis semanas con ellos.'],
       ['¿Qué les podemos exigir?', 'Queremos un objetivo que podamos evaluar a final de temporada.'],
       ['¿Por qué confiarle la cantera?']
     ]:[
       ['¿Cómo jugaría su Madrid?', 'En el Bernabéu queremos el balón y gente en el área.'],
       ['¿Qué prioriza este verano?', 'Tiene seis semanas para poner a punto un vestuario lleno de figuras.'],
       ['¿Qué objetivo firmaría hoy?', 'Al final de la temporada volveremos a abrir esta carpeta.'],
       ['¿Por qué darle el banquillo?']
     ],
     'Peñarol':[
       ['¿Cómo va a jugar Peñarol?', 'Acá se aprieta arriba. Si sale uno, tienen que salir todos.'],
       base?['¿Qué les enseñás a los gurises?', 'Tienen 16 y 17 años. Son seis semanas de pretemporada.']:
         ['¿Cómo preparás el debut?', 'Tenés seis semanas. En la primera fecha ya hay que ganar.'],
       [base?'¿Qué les pedís a los gurises?':'¿Qué le prometés al hincha?', 'Decime una cosa que podamos medir a fin de año.'],
       ['¿Por qué vos para Peñarol?']
     ],
     'Boca Juniors':[
       base?['¿Cómo jugarían los pibes?', 'En Boca Predio ya se imaginan el debut en la Bombonera.']:
         ['¿Cómo jugaría tu Boca?', 'En la Bombonera te van a pedir que vayas al frente. ¿Cómo?'],
       [base?'¿Qué trabajarías en la cantera?':'¿Cómo llegás al debut?', 'Tenés seis semanas en Boca Predio.'],
       [base?'¿Qué les exigís a los pibes?':'¿Qué le prometés al hincha de Boca?', 'A fin de año te lo vamos a preguntar de nuevo.'],
       ['¿Por qué vos para Boca?']
     ],
     'River Plate':[
       [base?'¿Qué River querés formar?':'¿Cómo jugaría tu River?',base?'La idea tiene que verse desde las inferiores.':'Empatamos de local y el rival se encierra. ¿Qué equipo querés ver?'],
       [base?'¿Qué enseñás primero?':'¿Por dónde arrancás en River Camp?', 'Tenés seis semanas antes de empezar a competir.'],
       [base?'¿Cómo medimos si crecieron?':'¿Qué nos asegurás a fin de año?', 'Dejemos un objetivo por escrito.'],
       ['¿Por qué te elegimos para River?']
     ],
     'Barcelona':[
       [base?'¿Qué fútbol enseñarías en La Masia?':'¿Cómo jugaría tu Barça?',base?'Mañana te toca dirigir la primera sesión.':'El Camp Nou quiere reconocer al equipo desde la primera jugada.'],
       [base?'¿Qué trabajas con el grupo?':'¿Qué priorizas en la pretemporada?', 'Tienes seis semanas en la Ciutat Esportiva.'],
       [base?'¿Qué les pides a los chicos?':'¿A qué te comprometes con el socio?', 'Concretemos un objetivo para esta temporada.'],
       ['¿Por qué darte el banquillo del Barça?']
     ],
     'Nacional':[
       [base?'¿Cómo jugarían tus gurises?':'¿Cómo jugaría tu Nacional?',base?'En Los Céspedes los miran pensando en Primera.':'La gente del Parque quiere verse reflejada en el equipo.'],
       [base?'¿Qué les enseñás primero?':'¿Qué trabajás en Los Céspedes?', 'Tenés seis semanas antes del debut.'],
       [base?'¿Qué esperás de esta generación?':'¿Qué le prometés al socio tricolor?', 'Dejemos una meta para fin de año.'],
       ['¿Por qué vos para Nacional?']
     ],
     'Rampla Juniors':[
       ['¿Cómo jugaría tu Rampla?'],
       base?['¿Qué hacés con los gurises?', 'Tenés seis semanas con chicos de 16 y 17 años.']:
         nv==='chico'?['¿Cómo aprovechás la práctica?', 'La cancha es prestada y varios llegan directo del laburo.']:null,
       ['¿Qué le prometés a Rampla?', 'En el barrio se van a acordar de lo que digas hoy.'],
       ['¿Por qué te damos el equipo?']
     ]
   })[club]?.[n];
   // Reutilizar el perfil que evalúa la directiva, sin inventar objetivos.
   if(!voz&&l('es','pt','en')==='es'){
     const casa=identidad25(d.o.club,d.o.div),adn=adnClub(d.o.club).id;
     const texto=[
       [base?'¿Cómo querés formar en '+club+'?':'¿Qué equipo vamos a ver en '+casa.estadio+'?',tr(...ADN_TIPOS[adn].d)],
       [base?'¿Qué entrenás primero?':'¿Qué prioridad le das a la pretemporada?', 'Tenés seis semanas en '+club+'.'],
       [base?'¿Cómo sabemos que la categoría creció?':'¿A qué te comprometés con '+club+'?', 'Una meta que podamos revisar al cierre.'],
       ['¿Por qué te elegiríamos en '+club+'?',tr(...ADN_TIPOS[adn].d)]
     ][n];
     if(texto)return {pregunta:texto[0]||pregunta,contexto:texto[1],nombres};
   }
   return {pregunta:voz?.[0]||pregunta,contexto:voz?.[1],nombres};
 }
 function abrir(arte,id){
   const sala=document.createElement('div'),canvas=document.createElement('canvas'),g=canvas.getContext('2d',{alpha:false});
   if(!g)throw Error('Canvas no disponible');
   sala.className='e25-sala e25-frente';
   marcarClub25(sala,id);
   if(arte.propia){
     sala.dataset.casa=casa25(id);sala.classList.add('voz-despacho')
   }
   Object.assign(sala.dataset,{equipo:id.nombre,region:id.region,
     exterior:id.madrid?arte['mesa-bernabeu'].src:arte.exterior?.src||'',
     directivo:arte.propia?casa25(id):id.madrid?'mesa-respuesta':id.presidente,division:id.division});
   sala.setAttribute('role','dialog');sala.setAttribute('aria-modal','true');
   sala.setAttribute('aria-labelledby','e25-pregunta');sala.tabIndex=-1;
   canvas.setAttribute('aria-hidden','true');sala.append(canvas);
   const interfaz=document.createElement('div');interfaz.className='e25-dialogo';sala.append(interfaz);
   const app=document.getElementById('app'),antesInerte=app?.inert;
   const abort=new AbortController();
   const oir=(el,tipo,fn)=>el.addEventListener(tipo,fn,{signal:abort.signal});
   const nodo=(tag,padre,clase,txt)=>{
     const el=document.createElement(tag);el.className=clase;
     if(txt)el.textContent=txt;
     if(tag==='button')el.type='button';
     padre.append(el);return el;
   };
   let w=1,h=1,dpr=1,vertical=false,compacto=false,mesaY=0,tiempo=0,prev=0,raf=0,
     mx=0,my=0,tx=0,ty=0,origen=null,quieto=reducido.matches,cuadro=0,pres=0,
     d,accion=-1,desde=0,respuesta='',reaccion='',siguiente=null,espera=false,
     fila=null,matices=null,pistaTexto=null,subtitulo=null,reanudar=false;
   // La base del saco queda al borde del cuadro en horizontal. En vertical
   // cae en sombra sin tapar la veta de la mesa ni cortar el hombro.
   let reverso=null;
   function saco(){
     if(!vertical||w/h>=.7)return arte.contraplano;
     if(reverso)return reverso;
     reverso=document.createElement('canvas');const im=arte.contraplano;
     reverso.width=im.width;reverso.height=im.height;
     const ctx=reverso.getContext('2d'),lado=im.width/3;
     ctx.drawImage(im,0,0);ctx.globalCompositeOperation='destination-in';
     for(let y=0;y<3;y++){
       const fundido=ctx.createLinearGradient(0,lado*(y+.68),0,lado*(y+.985));
       fundido.addColorStop(0,'#000');fundido.addColorStop(.47,'#000c');fundido.addColorStop(1,'#0000');
       ctx.save();ctx.beginPath();ctx.rect(0,y*lado,im.width,lado);ctx.clip();
       ctx.fillStyle=fundido;ctx.fillRect(0,y*lado,im.width,lado);ctx.restore();
     }
     return reverso;
   }
   const palcoVoz=id.nombre==='Peñarol'?planosVoz25('entrevista',agendar,id):null;
   if(palcoVoz)sala.classList.add('voz-despacho');
   const mesaReal=id.madrid?mesaBernabeu25(sala,arte,g):null;
   const originales=[];
   let cerrarVoz;
   function devolver(){
     cerrarVoz?.();cerrarVoz=null;
     for(const [n,ancla] of originales.splice(0))if(ancla.isConnected)ancla.replaceWith(n);
   }
   function trasladar(n,padre){
     if(!n)return;
     const ancla=document.createComment('sala');n.before(ancla);originales.push([n,ancla]);padre.append(n);
   }
   function medir(){
     w=sala.clientWidth||innerWidth;h=sala.clientHeight||innerHeight;
     dpr=min(devicePixelRatio||1,1.8,Math.sqrt((w<=720?940000:1750000)/(w*h)));
     canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
     vertical=w/h<1.07;compacto=w/h<.66;
     mesaReal?.encuadre(w,h,dpr);
     mesaY=h*(compacto?.552:vertical?.59:.609);
     sala.style.setProperty('--mesa-y',mesaY+'px');
     sala.style.setProperty('--ancho-mesa',min(w,h*1.88)+'px');
     origen=null;agendar();
   }
   function avanzarGesto(){
     if(!espera||sala.dataset.fase!=='gesto')return;
     const edad=tiempo-desde;
     if(mesaReal){
       if(quieto||edad>=1.49)mostrarReaccion();
       return;
     }
     const secuencia=[[0,1,2,2,2,1,2],[0,3,4,4,5,5,5],[0,6,6,7,7,8,8]][accion];
     cuadro=secuencia[min(6,floor(edad*10))];
     if(quieto||edad>=.72){
       cuadro=secuencia[6];
       pres=reaccion==='ok'?1:reaccion==='corte'?3:reaccion==='duda'?2:0;
       mostrarReaccion();
     }
   }
   function sombra(x,y,rx,ry,op){
     g.save();g.translate(x,y);g.scale(rx,ry);
     const c=g.createRadialGradient(0,0,0,0,0,1);
     c.addColorStop(0,'rgba(9,4,2,'+op+')');c.addColorStop(1,'rgba(9,4,2,0)');
     g.fillStyle=c;g.fillRect(-1,-1,2,2);g.restore();
   }
   function despacho(x,y,t,a,b,izq){
     // El fondo se mueve menos que la ventana y la mesa. El marco
     // de la oficina media deja pasar el exterior sólo por el cristal.
     const grande=id.nivel===3,media=id.nivel===2;
     g.save();
     g.translate(izq+x*.43,y*.4-b*.016);
     if(grande){
       g.drawImage(arte.exterior,-x*.23-a*.014,-y*.19-b*.032,a*1.028,b*1.05);
     }else if(media){
       g.drawImage(arte.despacho,-a*.062,-b*.036,a*1.12,b*1.27);
     }else{
       // En la sede de barrio la lámpara de pared y la foto del plantel
       // enmarcan la cancha auxiliar. La ventana ya trae lluvia pintada.
       g.drawImage(arte.despacho,-a*.55,-b*.024,a*1.56,b*1.31);
     }
     g.save();
     if(media){
       g.scale(a/400,b/225);
       g.beginPath();g.moveTo(107,29);g.lineTo(251,25);g.lineTo(251,127);
       g.lineTo(230,127);g.quadraticCurveTo(230,105,218,105);
       g.lineTo(171,105);g.quadraticCurveTo(160,105,160,127);g.lineTo(107,127);g.closePath();
       g.moveTo(260,25);g.lineTo(394,21);g.lineTo(394,127);g.lineTo(260,127);g.closePath();g.clip();
       g.drawImage(arte.exterior,98-x*.14,-9-y*.09,310,173);
       // El vidrio aporta tinte, sin superponer dos canchas distintas.
       const reflejo=g.createLinearGradient(247,23,247,117);
       reflejo.addColorStop(0,'#07101db0');reflejo.addColorStop(.53,'#10192665');reflejo.addColorStop(1,'#0c171f90');
       g.fillStyle=reflejo;g.fillRect(106,20,291,108);
       g.setTransform(dpr,0,0,dpr,izq*dpr,0);
     }else if(!grande){
       g.beginPath();g.rect(.47*a,0,.48*a,b*.446);g.clip();
       if(arte.exterior){g.globalAlpha=.67;g.drawImage(arte.exterior,.47*a,-.05*b,.48*a,.54*b);g.globalAlpha=1}
     }
     if(!quieto){
       g.strokeStyle='#e3ebff35';g.lineWidth=.85;g.beginPath();
       for(let i=0;i<(compacto?24:49);i++){
         const px=((i*131.41-t*21)%a+a)%a,py=(i*59+t*(215+i%7*23))%(mesaY*.9);
         g.moveTo(px,py);g.lineTo(px-1.6,py+11+i%5*2);
       }
       g.stroke();
     }
     g.restore();
     if(grande)g.drawImage(arte.sala,0,0,a,b*1.02);
     // Reflejos del color institucional, detrás de los personajes.
     const tinte=g.createLinearGradient(0,0,a,b*.55);
     tinte.addColorStop(0,id.primario);tinte.addColorStop(1,id.secundario);
     g.fillStyle=tinte;g.globalAlpha=.086;g.fillRect(0,0,a,b*.72);g.globalAlpha=1;
     if(!grande){g.fillStyle=media?'#1017233b':'#27150a2b';g.fillRect(0,0,a,b*.72)}
     g.restore();
     if(arte.dirigente&&!vertical){
       const al=h*.54,an=al*arte.dirigente.width/arte.dirigente.height;
       const ax=w*.846+x*.53-an/2,ay=mesaY-al*.827+y*.57;
       g.save();g.globalAlpha=.93;
       g.drawImage(arte.dirigente,ax,ay,an,al);g.restore();
     }
     const altoMesa=max(b,(h-mesaY)*2.91);
     g.drawImage(arte.mesa,izq+x*.84,mesaY-altoMesa*.641+y*.78,a,altoMesa);
   }
   let ultimaVoz='',inicioVoz=0;
   function dibujar(){
     const t=quieto?0:tiempo,edad=t-desde;
     const voz=!quieto&&!espera&&d.n===3&&sala.dataset.senalVoz||'';
     if(voz!==ultimaVoz){ultimaVoz=voz;inicioVoz=t}
     const lapso=t-inicioVoz;
     const cara=sala.dataset.estadoSentido;
     const gesto=voz&&lapso<2.7?(cara==='atento'?0:lapso<.28?2:
       ({acuerdo:1,encendido:1,duda:2,incomodo:3,cerrado:3,desafiante:3})[cara]||0):0;
     if(!palcoVoz&&canvas.dataset.gestoVoz!==String(gesto))canvas.dataset.gestoVoz=String(gesto);
     if(arte.propia){
       const m=quieto?0:voz?curva(lapso/1.28)*(1-curva((lapso-2)/1.3)):espera?curva(edad/1.12):0;
       despachoCasa25(g,arte.propia,id,w,h,dpr,t,mx,my,voz?gesto:pres,m,d.n===3);return
     }
     if(palcoVoz?.(g,canvas.width,canvas.height,t,mx,my,espera||d.n===3,sala.dataset.escucha||sala.dataset.fase,sala.dataset.senalVoz))return;
     if(mesaReal){
       mesaReal.pintar(t,quieto,espera||!!gesto,gesto?1.5:edad,accion,gesto?['','ok','duda','corte'][gesto]:reaccion,mx,my);
       return;
     }
     // El corte acompaña el gesto, sostiene la reacción durante la
     // pregunta siguiente y libera el plano antes de volver al reposo.
     const vuelta=!quieto&&reanudar&&!espera?1-curva((edad-.22)/.66):0;
     const foco=!quieto&&espera?curva(edad/.73):vuelta;
     const mirada=voz?.66*curva(lapso/1.3)*(1-curva((lapso-2)/1.4)):!quieto&&espera?curva((edad-.31)/1.01):vuelta;
     if(reanudar&&!espera&&(quieto||edad>.66)){pres=0;reanudar=false}
     const golpe=accion===1&&!quieto?exp(-((edad-.436)**2)/.0016):0;
     const x=quieto?0:(desplazamiento()+sin(t*.48)*.27)*min(w*.015,21);
     const y=quieto?0:(my+cos(t*.63)*.22)*min(h*.011,11)+golpe*2.4;
     const a=max(w*1.052,h*(compacto?.81:vertical?1.09:1.52)),b=mesaY/.647;
     const izq=(w-a)/2;
     g.setTransform(dpr,0,0,dpr,0,0);
     g.fillStyle='#101726';g.fillRect(0,0,w,h);
     g.save();
     if(mirada){
       const avance=mirada*(compacto?.098:vertical?.115:.16);
       g.translate(-avance*w*.69,-avance*h*.43);g.scale(1+avance,1+avance);
     }
     despacho(x,y,t,a,b,izq);
     const base=mesaY+h*.047+y*.77;
     const traje=id.presidente!=='presidente';
     const altoP=min(h*(compacto?.345:vertical?.399:traje?.425:.393),w*(traje?.626:.437))*(1+foco*.038);
     const anchoP=altoP*(traje?1:896/625);
     const posP=w*(compacto?.625:vertical?.61:arte.dirigente?.608:.641)+x*.68;
     sombra(posP,base-3,anchoP*.565,altoP*.084,.87);
     const img=arte[id.presidente],cols=traje?2:4,u=img.width/cols,v=img.height/(traje?2:1);
     const pose=voz?gesto:pres;
     g.drawImage(img,(pose%cols)*u+1,floor(pose/cols)*v+1,u-2,v-2,posP-anchoP*.5,base-altoP,anchoP,altoP);
     const bandera=arte.banderin,fh=min(w*.196,h*.28),fw=fh*240/452;
     const fx=w*(vertical?.927:.897)+x*1.01,fy=base+fh*.039+y*.21;
     sombra(fx,fy-fh*.052,fw*.63,fh*.061,.84);
     g.save();g.globalAlpha=.105;
     g.translate(fx,fy-5);g.scale(1,-.35);
     g.drawImage(bandera,-fw*.5,-fh,fw,fh);g.restore();
     g.drawImage(bandera,fx-fw*.5,fy-fh,fw,fh);
     // Primer término. La cámara mira por encima del hombro del aspirante.
     // Cada gesto usa dibujos completos, incluida la mano del técnico.
     const dt=saco(),du=dt.width/3;
     // En vertical entramos al plano por la izquierda. La nuca y el
     // hombro cruzan la arista de la mesa y enmarcan al entrevistador.
     const lado=(vertical?min(w*.986,h*.687):min(w*.515,h*.723))*(1+foco*.018);
     const dx=(vertical?w*(compacto?.134:.183)-lado*.623:min(-w*.042,max(-w*.122,w*.327-lado)))+x*1.53;
     const dy=(vertical?max(h*(compacto?.397:.338),mesaY-lado*.357):h*1.012-lado)+y*1.13;
     g.drawImage(dt,(cuadro%3)*du+1,floor(cuadro/3)*du+1,du-2,du-3,dx,dy,lado,lado);
     g.restore();
     if(!quieto){
       for(let i=0;i<(compacto?8:18);i++){
         const px=(i*101.1)%(w*.38)+sin(i+t*.49)*8,py=mesaY-((i*47+t*6)%(mesaY*.54));
         g.fillStyle='rgba(255,218,140,'+(.22+.18*cos(i+t))+')';g.fillRect(px,py,i%2+1,1.4);
       }
     }
     if(fila)fila.style.setProperty('--e25-mover','translate3d('+(x*1.44).toFixed(1)+'px,'+(y*1.27).toFixed(1)+'px,0)');
   }
   function desplazamiento(){return mx+(!quieto&&espera?-.25*curva((tiempo-desde)/.8):0)}
   function cancelar(){cancelAnimationFrame(raf);raf=0;prev=0}
   function agendar(){if(!raf&&!document.hidden&&sala.isConnected)raf=requestAnimationFrame(tic)}
   function tic(ms){
     raf=0;if(document.hidden||!sala.isConnected)return;
     if(!prev||ms-prev>=31){
       const dt=prev?min(.11,(ms-prev)/1000):0;prev=ms;
       tiempo+=dt;
       const k=1-exp(-dt*6);mx+=k*(tx-mx);my+=k*(ty-my);
       avanzarGesto();dibujar();
     }
     if(!quieto)agendar();else prev=0;
   }

   function presentar(nueva){
     reanudar=!quieto&&!mesaReal&&sala.dataset.fase==='reaccion';
     devolver();d=nueva;cuadro=0;if(!reanudar)pres=0;espera=false;accion=-1;desde=tiempo;
     fila=matices=pistaTexto=null;
     const final=d.n===3;
     sala.dataset.paso=d.n;sala.dataset.fase=final?'final':'elegir';
     delete sala.dataset.reaccion;delete sala.dataset.eleccion;
     mesaReal?.marcar(-1);
     interfaz.replaceChildren();
     const cabeza=nodo('div',interfaz,'e25-cabecera');
     const volver=nodo('button',cabeza,'e25-volver','‹');
     volver.setAttribute('aria-label',tr('Volver','Voltar','Back'));
     const atras=final?consulta('.acciones button.sec'):consulta('.acciones button');
     volver.onclick=()=>{if(!espera&&atras?.isConnected)atras.click()};
     const sello=consulta('.v14-mesa .escudo');
     if(sello)cabeza.append(sello.cloneNode(true));
     else{const img=nodo('img',cabeza,'escudo');img.alt='';img.src=id.escudo}
     const quien=nodo('div',cabeza,'e25-club');
     nodo('strong',quien,'',d.o.club.n);
     const lugar=nodo('span',quien,'e25-lugar',id.destino);
     lugar.title=[id.division,id.destino,id.casa!==id.destino?id.casa:''].filter(Boolean).join(' · ');
     nodo('span',cabeza,'e25-cuenta','0'+(d.n+1)+' / 04');
     const data=textos(d),bloque=nodo('div',interfaz,'e25-pregunta');
     const nombre=consulta('.v30-entrevistador b')?.textContent;
     const cargo=consulta('.v30-entrevistador small')?.textContent.split(' · ')[0];
     nodo('div',bloque,'e25-firma',(nombre?nombre+'  ·  ':'')+(cargo||tr('Directiva','Diretoria','Board')));
     nodo('h2',bloque,'',data.pregunta).id='e25-pregunta';
     const filosofia=d.q.querySelector('.v34-filo')?.textContent;
     subtitulo=nodo('p',bloque,'e25-contexto',data.contexto||filosofia);
     if(final)finalizar();else{
       const ayuda=nodo('button',cabeza,'e25-pistas',tr('Ver riesgos','Ver riscos','Risks'));
       ayuda.setAttribute('aria-expanded','false');
       matices=nodo('aside',interfaz,'e25-matices');matices.hidden=true;
       const cerrar=nodo('button',matices,'e25-cerrar-pistas',tr('Cerrar','Fechar','Close')+'  ×');
       cerrar.onclick=()=>{matices.hidden=true;fila.inert=false;ayuda.setAttribute('aria-expanded','false');ayuda.focus({preventScroll:true})};
       ayuda.onclick=()=>{
         matices.hidden=!matices.hidden;fila.inert=!matices.hidden;ayuda.setAttribute('aria-expanded',String(!matices.hidden));
         if(!matices.hidden)cerrar.focus({preventScroll:true});
       };
       nodo('h3',matices,'',tr('Antes de responder','Antes de responder','Before answering'));
       const pregunta=d.q.cloneNode(true);pregunta.querySelector('.v34-filo')?.remove();
       if(data.contexto&&filosofia)nodo('p',matices,'e25-completa',filosofia);
       nodo('p',matices,'e25-completa',pregunta.textContent.trim());
       fila=nodo('div',interfaz,'e25-opciones');fila.setAttribute('role','group');
       fila.setAttribute('aria-labelledby','e25-pregunta');
       pistaTexto=nodo('p',mesaReal?bloque:interfaz,'e25-explicacion');
       d.botones.forEach((btn,i)=>{
         const perfil=PREGUNTAS_DT[d.n].r[i].p,j=opciones.indexOf(perfil);
         const b=nodo('button',fila,'e25-objeto'),corto=data.nombres[j];
         b.dataset.perfil=perfil;
         const frase=btn.querySelector('b').textContent.trim(),coste=btn.title;
         b.setAttribute('aria-label',corto+'. '+frase);
         if(!mesaReal){
           const base=nodo('span',b,'e25-util');
           const img=arte[id.props[j]];img.alt='';img.draggable=false;base.append(img);
           if(j===0&&id.formal){const sello=nodo('img',base,'e25-grabado');sello.alt='';sello.src=id.escudo}
         }
         nodo('i',b,'e25-punto');nodo('span',b,'e25-intencion',corto);
         const grupo=nodo('div',matices,'e25-desglose');
         nodo('b',grupo,'',corto);nodo('p',grupo,'',frase);
         if(coste)nodo('p',grupo,'e25-coste',coste);
         const riesgo=btn.querySelector('.v63-matiz')?.textContent;
         if(riesgo)nodo('p',grupo,'e25-riesgo',riesgo);
         const ver=()=>{if(!espera){pistaTexto.textContent=frase;mesaReal?.marcar(j);agendar()}};
         const salir=()=>{if(!espera&&pistaTexto.textContent===frase){pistaTexto.textContent='';mesaReal?.marcar(-1);agendar()}};
         b.onpointerenter=e=>{if(e.pointerType!=='touch')ver()};b.onpointerleave=salir;
         b.onfocus=ver;b.onblur=salir;
         b.onclick=()=>elegir(btn,b,j,perfil,frase);
       });
     }
     if(!sala.isConnected){
       document.body.append(sala);if(app)app.inert=true;
       medir();
     }
     sala.focus({preventScroll:true});
     dibujar();agendar();
   }
   function finalizar(){
     const region=nodo('div',interfaz,'e25-final');
     const campo=consulta('.v14-campo'),acciones=consulta('.acciones');
     const entrada=campo?.querySelector('textarea');
     if(!entrada||!acciones)throw Error('Falta la pregunta abierta');
     const form=nodo('div',region,'e25-manuscrito');
     const rotulo=nodo('label',form,'e25-rotulo',tr('Tu respuesta · opcional','Sua resposta · opcional','Your answer · optional'));
     rotulo.htmlFor=entrada.id;
     trasladar(campo,form);
     cerrarVoz=oirVoz25(entrada,'directiva',S.ofertas[S.candidatura.i].club,tipo=>{
       pres=0;
       sala.dataset.escucha=tipo;
       if(!quieto)dibujar()
     });
     trasladar(consulta('.v14-mic'),form);
     for(const [sel,titulo] of [['.v30-guia',tr('Pistas y ejemplos','Exemplos','Hints and examples')],['.v14-perfil',tr('Tu perfil y compromiso','Seu perfil e compromisso','Your profile and pledge')]]){
       const n=consulta(sel);if(!n)continue;
       const despliegue=nodo('details',form,'e25-detalles');
       nodo('summary',despliegue,'',titulo);trasladar(n,despliegue);
     }
     trasladar(acciones,region);
     region.scrollTop=0;
   }
   function elegir(btn,b,j,perfil,frase){
     if(espera||!btn.isConnected||matices&&!matices.hidden||consulta('.v14-pregunta')!==d.q)return;
     espera=true;accion=j;desde=tiempo;pres=0;reanudar=false;
     sala.dataset.fase='gesto';sala.dataset.eleccion=perfil;
     b.classList.add('e25-elegido');
     for(const z of interfaz.querySelectorAll('button'))z.disabled=true;
     pistaTexto.textContent='';
     interfaz.querySelector('.e25-pregunta .e25-firma').textContent=tr('Tu respuesta','Sua resposta','Your answer');
     subtitulo.textContent='«'+frase+'»';
     // El botón nativo recibe un único clic. La sala permanece montada mientras
     // el juego sustituye el contenido de la sección y emite su devolución.
     btn.click();siguiente=datos();
     if(!siguiente||siguiente.q===d.q){fallo=d.q;desmontar();return}
     const rx=consulta('.v34-reaccion');
     reaccion=siguiente.corte?'corte':rx?.classList.contains('ok')?'ok':rx?.classList.contains('mal')?'duda':'neutra';
     respuesta=siguiente.corte?consulta('.v34-corte .v14-pregunta')?.textContent:rx?.textContent;
     if(quieto){avanzarGesto();dibujar()}else agendar();
   }
   function mostrarReaccion(){
     if(sala.dataset.fase!=='gesto')return;
     sala.dataset.reaccion=reaccion;sala.dataset.fase='reaccion';
     const pie=nodo('div',interfaz,'e25-veredicto');
     const voz=nodo('div',pie,'e25-voz');voz.setAttribute('role','status');
     nodo('div',voz,'e25-firma',reaccion==='corte'?tr('Se termina la reunión','Fim da reunião','Meeting over'):
       tr('La directiva','Diretoria','Board'));
     nodo('p',voz,'',respuesta);
     const avanzar=nodo('button',pie,'e25-seguir',tr('Seguir','Continuar','Continue')+'  →');
     avanzar.onclick=()=>{
       if(!espera)return;
       espera=false;const nueva=datos();
       if(!nueva||nueva.corte){desmontar();return}
       presentar(nueva);
     };
     avanzar.focus({preventScroll:true});
   }
   function puntero(e){if(quieto)return;tx=lim(e.clientX/w)*2-1;ty=lim(e.clientY/h)*2-1}
   function inclinar(e){
     if(quieto||document.hidden||!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return;
     if(!origen)origen=[e.gamma,e.beta];
     const giro=(screen.orientation?.angle??window.orientation??0)*PI/180;
     const a=e.gamma-origen[0],b=e.beta-origen[1];
     tx=max(-1,min(1,(a*cos(giro)+b*sin(giro))/14));
     ty=max(-1,min(1,(b*cos(giro)-a*sin(giro))/16));
   }
   oir(sala,'pointermove',puntero);oir(sala,'pointerdown',puntero);
   oir(sala,'pointerleave',()=>{tx=ty=0});
   if(window.DeviceOrientationEvent&&(activarSensor||typeof window.DeviceOrientationEvent.requestPermission!=='function'))oir(window,'deviceorientation',inclinar);
   oir(window,'resize',medir);
   oir(document,'visibilitychange',()=>{if(document.hidden)cancelar();else{origen=null;agendar()}});
   oir(reducido,'change',()=>{quieto=reducido.matches;tx=ty=mx=my=0;origen=null;agendar()});
   oir(sala,'keydown',e=>{
     if(e.key==='Escape'&&matices&&!matices.hidden){matices.querySelector('button').click();e.preventDefault()}
   });
   return {presentar,get oferta(){return d?.o},pregunta:()=>d?.q,esperando:()=>espera,destruir(){
     cancelar();abort.abort();devolver();sala.remove();if(app)app.inert=antesInerte;
     // En un corte anticipado la directiva conserva el último gesto.
     // La nota y el botón de vacantes continúan siendo los de la partida.
     const cierre=consulta('.v34-corte');
     if(encendido&&cierre&&reaccion==='corte'){
       canvas.className='e25-despedida';cierre.prepend(canvas);
       cierre.querySelector('button')?.focus({preventScroll:true});
     }else canvas.width=1;
   }};
 }
})();

// La tribuna ya tiene su propia pista en v33. Sumamos únicamente el interior
// del túnel. No se toca el mezclador ni se usa el generador de la partida.
function acusticaTunel25(root,signal){
 let mezcla=null,gesto=false,ultimoPaso=-5,anuncio=null;
 const al=(el,tipo,fn,captura=false)=>el.addEventListener(tipo,fn,{signal,capture:captura});
 const permitido=()=>encendido&&!signal.aborted&&!document.hidden&&portada.classList.contains('on')&&
   typeof mezclaAudio!=='undefined'&&mezclaAudio.activo&&typeof contextoSonoro==='function';
 function preparar(c){
   const nodos=[],voces=new Set();
   const conectar=(n,dest)=>{n.connect(dest);nodos.push(n);return n};
   const ganancia=(v,dest)=>{const n=c.createGain();n.gain.value=v;return conectar(n,dest)};
   const salida=ganancia(0,c.destination),ambiente=ganancia(0,salida),efectos=ganancia(0,salida);
   // Dos reflexiones breves, de paredes a distinta distancia.
   const eco=ganancia(.24,salida);
   const retraso=c.createDelay(.25);retraso.delayTime.value=.082;conectar(retraso,eco);
   const retorno=ganancia(.27,retraso);
   const filtro=c.createBiquadFilter();filtro.type='lowpass';filtro.frequency.value=1780;
   conectar(eco,filtro);conectar(filtro,retorno);
   const tasa=24000;
   let semilla=8729;
   function rnd(){semilla=(Math.imul(1664525,semilla)+1013904223)>>>0;return semilla/2147483648-1}
   // Granos de lluvia estéreo. La base grave y el siseo tienen distintas
   // distancias y envolventes. El cierre circular evita un corte del viento.
   const dur=8,ruido=c.createBuffer(2,tasa*dur,tasa);
   for(let canal=0;canal<2;canal++){
     const a=ruido.getChannelData(canal);
     let bajo=0,brisa=0,agudo=0;
     for(let i=0;i<a.length;i++){
       const v=rnd();bajo+=.23*(v-bajo);brisa+=.027*(v-brisa);agudo+=.65*(v-agudo);
       a[i]=brisa*.30+(bajo-brisa)*.152+(agudo-bajo)*.042;
     }
     for(let k=0;k<dur*455;k++){
       const n=floor((1+rnd())*.5*a.length),f=.31+.28*rnd();
       const longitud=48+floor((1+rnd())*62),vol=(1+rnd())**3*.006;
       for(let i=0;i<longitud;i++)a[(n+i)%a.length]+=vol*(1-i/longitud)**3*(sin(i*f)*.63+rnd()*.37);
     }
     for(let i=0;i<180;i++)a[i]=a[i]*(i/180)+a[a.length-1]*(1-i/180);
   }
   const cama=ganancia(.55,ambiente),lluvia=c.createBufferSource();
   lluvia.buffer=ruido;lluvia.loop=true;conectar(lluvia,cama);
   const lfo=c.createOscillator();lfo.frequency.value=.081;
   conectar(lfo,ganancia(.109,cama.gain));lfo.start();lluvia.start();
   const crear=(seg,fn)=>{
     const b=c.createBuffer(1,Math.ceil(seg*tasa),tasa),m=b.getChannelData(0);
     let grave=0;
     for(let i=0;i<m.length;i++){
       const n=rnd();grave+=.061*(n-grave);m[i]=fn(i/tasa,n,grave);
     }
     return b;
   };
   const gota=crear(.39,(t,n,b)=>(1-exp(-t*1600))*(.12*n*exp(-t*260)+
     .19*sin(2*PI*(745*t+1250*t*t))*exp(-t*50)+.076*sin(2*PI*1570*t)*exp(-t*33)+b*.32*exp(-t*29)));
   const roce=crear(.32,(t,n,b)=>(1-exp(-350*t))*(.48*b*exp(-t*24)+.035*n*exp(-t*51)+
     .134*sin(2*PI*137*t)*exp(-t*30)+.058*sin(2*PI*273*t)*exp(-t*40)));
   const fondo=crear(.56,(t,n,b)=>(1-exp(-540*t))*(.35*sin(2*PI*(105*t-49*t*t))*exp(-t*17)+
     .23*b*exp(-t*28)+.061*n*exp(-t*112)));
   // La tormenta queda lejos. Dos llegadas filtradas por la boca del túnel.
   let grave=0,medio=0;
   const retumbo=crear(3.45,(t,n,b)=>{
     medio+=.053*(b-medio);grave+=.021*(medio-grave);
     const aire=(.65*grave+.29*medio+.025*b);
     const golpe=x=>x<=0?0:x*exp(-x*3.6)*9;
     return aire*(golpe(t)+.78*golpe(t-.68)+.47*golpe(t-1.04))*(1-t/3.45);
   });
   function emitir(buf,vol,vel,pan,grupo){
     if(!permitido()||c.state!=='running'||voces.size>=8)return;
     const s=c.createBufferSource(),g=c.createGain();
     s.buffer=buf;s.playbackRate.value=vel;g.gain.value=vol;
     let fin=g;
     if(c.createStereoPanner){fin=c.createStereoPanner();fin.pan.value=pan;g.connect(fin)}
     s.connect(g);fin.connect(grupo);
     const reverb=c.createGain();reverb.gain.value=grupo===ambiente?mezclaAudio.ambiente*.009:mezclaAudio.efectos*.009;
     fin.connect(reverb);reverb.connect(retraso);
     voces.add(s);
     s.onended=()=>{voces.delete(s);s.disconnect();g.disconnect();fin.disconnect();reverb.disconnect()};
     s.start();
   }
   function regular(){
     const a=c.currentTime;
     salida.gain.setTargetAtTime(1,a,.18);
     ambiente.gain.setTargetAtTime(mezclaAudio.ambiente*.009,a,.08);
     efectos.gain.setTargetAtTime(mezclaAudio.efectos*.009,a,.05);
   }
   function cerrar(inmediato){
     const a=c.currentTime,fin=inmediato||c.state!=='running';
     salida.gain.cancelScheduledValues(a);
     if(fin)salida.gain.setValueAtTime(0,a);else salida.gain.setTargetAtTime(0,a,.085);
     lluvia.stop(a+(fin?0:.38));lfo.stop(a+(fin?0:.38));
     function desconectar(){
       for(const s of voces)try{s.stop()}catch{}
       nodos.forEach(n=>n.disconnect());
     }
     if(fin)desconectar();else setTimeout(desconectar,430);
   }
   return {c,regular,cerrar,
    gotear:(pan,k)=>emitir(gota,.37+.07*k,.82+.23*k,pan,ambiente),
    lejos:()=>emitir(fondo,.30,.9,.42,ambiente),
    tormenta:()=>emitir(retumbo,.52,.97,.36,ambiente),
    paso:(i,aceptar)=>emitir(aceptar?fondo:roce,aceptar?.43:.25,(aceptar?1.07:.87)+i*.092,-.19,efectos)};
 }
 function parar(ya){if(mezcla){mezcla.cerrar(ya);mezcla=null}}
 function sincronizarAudio(){
   if(!permitido()||!(mezclaAudio.ambiente||mezclaAudio.efectos)){parar(true);return}
   // En un regreso desde el juego el contexto puede estar sonando ya.
   if(!gesto&&(typeof _ctxAudio==='undefined'||_ctxAudio?.state!=='running'))return;
   try{
     if(!mezcla){
       const c=contextoSonoro();if(!c)return;
       mezcla=preparar(c);
     }
     mezcla.regular();
   }catch{parar(true)}
 }
 function notar(e){
   if(!root.contains(e.target)&&e.type!=='keydown')return;
   gesto=true;
   const activar=e.target.closest?.('[data-audio-activar]');
   if(activar)anuncio={boton:activar,antes:activar.getAttribute('aria-pressed')==='true',cuando:performance.now()};
   queueMicrotask(sincronizarAudio);
 }
 // v33 también activa sonido en el primer pointerdown. Si ya respondió a
 // "Activar sonido", evitar que el click posterior lo silencie enseguida.
 al(window,'pointerdown',notar,true);al(window,'keydown',notar,true);
 al(root,'click',e=>{
   const b=e.target.closest?.('[data-audio-activar]');
   if(b&&b===anuncio?.boton&&!anuncio.antes&&performance.now()-anuncio.cuando<2400&&permitido()){
     e.preventDefault();e.stopImmediatePropagation();
     if(typeof guardarAudio==='function')guardarAudio();
   }
   anuncio=null;gesto=true;
   const op=e.target.closest('.noche-menu button:enabled');
   if(op&&mezclaAudio.efectos)mezcla?.paso(0,true);
   queueMicrotask(sincronizarAudio);
 },true);
 al(root,'input',sincronizarAudio);
 al(document,'visibilitychange',sincronizarAudio);
 const cambios=new MutationObserver(sincronizarAudio);
 cambios.observe(root,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
 signal.addEventListener('abort',()=>{cambios.disconnect();parar(false)},{once:true});
 sincronizarAudio();
 return {
   detalle(i){
     if(!mezcla||!mezclaAudio.efectos||mezcla.c.currentTime-ultimoPaso<.17)return;
     ultimoPaso=mezcla.c.currentTime;mezcla.paso(i,false);
   },
   gota(p,k){if(mezcla&&mezclaAudio.ambiente)mezcla.gotear(p,k)},
   lejos(){if(mezcla&&mezclaAudio.ambiente)mezcla.lejos()},
   trueno(){if(mezcla&&mezclaAudio.ambiente)mezcla.tormenta()}
 };
}

// Una noche en el túnel. La portada de Noche de copa sigue creando y
// atendiendo todos sus controles. Se desmonta al desactivar o cambiar de sala.
(function tunelPortada25(){
 let actual=null;
 const planos=[
   {arte:'inicio-tunel',w:1672,h:941,lampara:[1463,114],eje:[1170,382],
    abertura:new Path2D('M854 0H1672V22L1501 344V503L1495 505V662H864V508L861 475V340L802 162V115Z'),
    banco:new Path2D('M1289 844Q1288 822 1348 783L1345 767 1459 691 1504 677 1545 683Q1616 660 1640 684L1672 691V941H1320L1319 896Q1281 889 1289 844Z'),
    piso:new Path2D('M855 682L1494 685 1286 835 1277 941H618Z'),
    haces:[875,1497,664],huellas:[[870,796],[1156,842],[997,709],[1352,742],[779,887]],
    reflejos:[[876,768,102],[1157,816,101],[1427,708,52]]},
   {arte:'inicio-tunel-vertical',w:941,h:1672,lampara:[804,496],eje:[665,678],
    abertura:new Path2D('M625 0H941V592L850 762V885L845 896V1049H500V902L496 890V738L461 620V348Z'),
    banco:new Path2D('M542 1365Q540 1349 602 1309L600 1290 739 1176Q752 1167 803 1179Q891 1144 914 1189L941 1203V1672H580L577 1420Q534 1411 542 1365Z'),
    piso:new Path2D('M497 1062H848L930 1160 720 1165 530 1350 564 1672H156Z'),
    haces:[507,843,1049],huellas:[[481,1408],[673,1150],[477,1538],[553,1263],[814,1114]],
    reflejos:[[499,1203,162],[672,1155,108],[818,1110,72]]}
 ];
 function entrar(root){
   const abort=new AbortController(),signal=abort.signal;
   const oir=(el,tipo,fn)=>el.addEventListener(tipo,fn,{signal,passive:true});
   const canvas=document.createElement('canvas'),g=canvas.getContext('2d',{alpha:false});
   if(!g)return {root,salir(){}};
   canvas.className='tunel25';canvas.setAttribute('aria-hidden','true');
   const menu=root.querySelector('.noche-menu'),panel=root.querySelector('.noche-ajustes');
   const opciones=Array.from(menu.querySelectorAll('button'));
   const ambiente=acusticaTunel25(root,signal);
   const niveles=[];
   function mostrarVolumen(){
     for(const control of panel.querySelectorAll('.mezcla-audio input[type=range]')){
       const texto=document.createElement('span');
       texto.className='tunel25-nivel';texto.setAttribute('aria-hidden','true');
       const pintar=()=>{texto.textContent=control.value+' %'};
       pintar();control.before(texto);niveles.push(texto);oir(control,'input',pintar);
     }
   }
   let w=0,h=0,dpr=1,plano=null,img=null,cargo='',raf=0,anterior=0,origen=null,
     tx=0,ty=0,mx=0,my=0,t=0,entrada=0,turno=0,elegido=-1,impulso=-20,
     viento=0,objetivo=0,caida=0,ultimoEco=0,rasante=0;
   let quieto=reducido.matches;
   const punto=document.createElement('span');punto.className='tunel25-marca';punto.setAttribute('aria-hidden','true');
   let semilla=17431;
   const rnd=()=>((semilla=(Math.imul(1664525,semilla)+1013904223)>>>0)/4294967296);
   const gotas=Array.from({length:184},(_,i)=>({
     x:rnd(),y:rnd(),vel:.58+rnd()*.85,tam:4+rnd()*14,op:.10+rnd()*.42,frente:i<25
   }));
   const polvo=Array.from({length:34},()=>({x:rnd(),y:rnd(),v:rnd(),r:rnd()}));
   function parar(){if(raf)cancelAnimationFrame(raf);raf=anterior=0}
   function pedir(){if(!raf&&!document.hidden&&img&&!signal.aborted)raf=requestAnimationFrame(paso)}
   function seleccionar(){
     const i=opciones.findIndex(b=>b.classList.contains('elegido'));
     if(i<0)return;
     const b=opciones[i];
     if(elegido!==i&&elegido>=0){ambiente.detalle(i);impulso=t}
     elegido=i;objetivo=i===0?0:i===1?-.6:1;
     punto.style.setProperty('--inicio',b.offsetTop+'px');
     punto.style.setProperty('--altura',b.offsetHeight+'px');
     pedir();
   }
   function medir(){
     w=root.clientWidth;h=root.clientHeight;
     if(!w||!h)return;
     dpr=min(devicePixelRatio||1,2,Math.sqrt(2680000/(w*h)));
     const ancho=Math.round(w*dpr),alto=Math.round(h*dpr);
     if(ancho!==canvas.width||alto!==canvas.height){
       canvas.width=ancho;canvas.height=alto;
       if(img)dibujar();
     }
     const a=planos[w/h<.973?1:0],ruta=arte25(a.arte,w*dpr<=690&&h*dpr<=1200?'chica':'grande');
     seleccionar();origen=null;
     if(ruta!==cargo){
       cargo=ruta;const im=new Image();im.decoding='async';im.src=ruta;
       Promise.all([im.decode(),hoja()]).then(()=>{
         if(cargo!==ruta||signal.aborted)return;
         plano=a;img=im;dibujar();
         if(!canvas.isConnected){
           root.prepend(canvas);menu.append(punto);root.dataset.tunel='listo';
           mostrarVolumen();entrada=t;
         }
         seleccionar();pedir();
       }).catch(()=>{if(cargo===ruta)cargo=''});
     }
     pedir();
   }
   function halo(x,y,rx,ry,tono,op){
     g.save();g.translate(x,y);g.scale(rx,ry);
     const luz=g.createRadialGradient(0,0,0,0,0,1);
     luz.addColorStop(0,tono);luz.addColorStop(.36,tono+'79');luz.addColorStop(1,tono+'00');
     g.globalAlpha=lim(op);g.fillStyle=luz;g.fillRect(-1,-1,2,2);g.restore();
   }
   function intemperie(p,x,y){
     // Un cambio lento de luz entre las nubes, sin relámpagos ni cortes.
     const [a,b,fin]=p.haces,[lx,ly]=p.lampara,an=b-a;
     const follaje=sin(t*.77)+.46*sin(t*.39+.2);
     // Luz difusa que se desplaza con la bruma, siempre bajo la torre.
     g.save();g.globalCompositeOperation='screen';
     g.translate(lx,ly);g.rotate(-.56+.012*follaje);
     halo(-133,11,389,82,'#ffcb84',.085+follaje*.018);
     g.restore();
     halo(lx,ly,111,86,'#ffde9d',.13+.02*sin(t*2.6)+.009*sin(t*4.67));
     const cielo=(t+15)%23.6;
     const claridad=cielo<3.5?sin(cielo*PI/3.5)**3:0;
     halo(a+an*.47,ly+12,an*.79,204,'#889bbd',.12*claridad);
     const bruma=p===planos[0]?fin-260:fin-231;
     for(let i=0;i<9;i++){
       const pos=(.23+.13*i+.036*t)%1,op=sin(pos*PI)**2;
       halo(a+pos*an,bruma+sin(i*5+.55*t)*11,an*(.19+i*.015),14+i*2.8,'#f9d9a6',op*(.033+.007*follaje));
     }
     if(cielo<3.5&&cielo>=2.9&&rasante!==floor((t+15)/23.6)){
       rasante=floor((t+15)/23.6);ambiente.trueno();
     }
     const cantidad=w<600?99:gotas.length;
     const brisa=23+sin(.72*t)*12+cos(.28*t)*9;
     g.lineCap='round';
     for(let i=0;i<cantidad;i++){
       const s=gotas[i],c=s.frente?1.55:1;
       const f=(s.y+t*s.vel*c*.58)%1;
       const pos=(s.x+sin(t*.357+s.y*12)*.035+1)%1;
       const xx=a-26+(an+100)*pos-f*brisa+x*c*6,yy=ly-106+f*(fin-ly+116)+y*c*5;
       const dist=(xx-lx+(yy-ly)*1.1)/(an*.52);
       const op=sin(f*PI)*s.op*(.27+exp(-dist*dist*2)*.92);
       g.strokeStyle='rgba(255,231,186,'+op+')';g.lineWidth=s.frente?1.45:.83;
       g.beginPath();g.moveTo(xx,yy);g.lineTo(xx-s.tam*c*(brisa*.005),yy+s.tam*c);g.stroke();
     }
   }
   function piso(p){
     g.save();g.clip(p.piso);
     g.globalCompositeOperation='screen';
     for(const [x,y,r] of p.reflejos){
       halo(x+sin(t*.81+y)*4,y,r*.41,r,'#f4ae50',.13+.035*cos(t*1.2+x));
       for(let i=1;i<=7;i++){
         const fase=t*(1.05+.021*i)+x*.18+i*7.265;
         halo(x+sin(fase)*12,y+sin(19.12*i+x)*r*.82,9+4*sin(fase),1.6,'#ffe7ae',.1+.086*sin(fase));
       }
     }
     // Ondas elípticas en las tres distancias del suelo, una gota cercana
     // acompaña al eco de la canaleta. El resto queda en el murmullo.
     const intervalo=2.77;
     for(let i=0;i<p.huellas.length;i++){
       const [x,y]=p.huellas[i];
       const k=(t+intervalo*i*.384)%(intervalo*1.23);
       if(k>1.57)continue;
       const tamanio=.7+(i%3)*.13;
       if(k<.24)halo(x,y,2.8,3.2,'#ffdfa1',.6*(1-k/.24));
       for(let j=0;j<3;j++){
         const u=(k-j*.145)/1.21;if(u<=0||u>=1)continue;
         const r=(4+66*(1-(1-u)**2))*tamanio;
         g.lineWidth=.85+(1-u)*.85;g.strokeStyle='rgba(255,218,150,'+(.58*(1-u)**1.54)+')';
         g.beginPath();g.ellipse(x,y,r,r*.211,0,.15+j*.41,6.14+j*.41);g.stroke();
       }
     }
     g.restore();
     const n=floor(t/(intervalo*1.23));
     if(n!==caida){caida=n;ambiente.gota(.18+sin(n*3)*.36,cos(n*7.26))}
     const fondo=floor((t+5)/17.4);
     if(fondo!==ultimoEco){ultimoEco=fondo;ambiente.lejos()}
   }
   function seleccion(){
     if(elegido<0||!punto.isConnected)return;
     const x=menu.offsetLeft,y=menu.offsetTop+opciones[elegido].offsetTop+opciones[elegido].offsetHeight*.5;
     const radio=min(w*.32,h*.39,375),alto=min(67,h*.085);
     g.save();g.globalCompositeOperation='screen';
     halo(x+radio*.28,y,radio,alto*.68,'#dc9c40',.09+.016*sin(t*1.2));
     const rebote=exp(-max(0,t-impulso)*2.1);
     for(const s of polvo){
       const k=(s.x+t*(.047+s.v*.057))%1;
       const dx=x+k*radio*.91,dy=y+(s.y-.5)*(alto*.74)+sin(k*9+s.r*10)*alto*.115;
       const pow=sin(PI*k)*(.34+.18*sin(t*1.78+s.x*12)+rebote*.25);
       g.fillStyle='rgba(255,211,136,'+lim(pow)+')';
       g.beginPath();g.arc(dx,dy,(.37+.57*s.r)*min(1.14,w/690+.4),0,PI*2);g.fill();
     }
     g.restore();
   }
   function dibujar(){
     const p=plano,vertical=p===planos[1];
     const mx1=quieto?0:mx+.13*sin(t*.29)+.09*viento;
     const my1=quieto?0:my+.09*cos(t*.42)+.14*viento;
     const escala=max(w/p.w,h/p.h)*(quieto?1:1.055+.02*(1-curva((t-entrada)/6.8))+.0024*sin(t*.51));
     // Al pasar a 4:3 protegemos el reflector. En móvil apaisado se
     // recorta primero el piso para mantener la torre y el silbato en cuadro.
     const dx=w-escala*p.w,dy=h-escala*p.h;
     const encX=vertical?min(dx*.69,w-escala*873):min(dx*.70,w-escala*1552);
     const encY=vertical?dy*.558:max(dy*.398,-escala*36);
     const x=max(dx+escala*19,encX)-mx1*escala*(vertical?9:16),y=encY-my1*escala*9;
     g.setTransform(dpr,0,0,dpr,0,0);g.save();
     g.translate(x,y);g.scale(escala,escala);
     g.drawImage(img,0,0,p.w,p.h);
     if(!quieto){
       const [cx,cy]=p.eje;
       g.save();g.clip(p.abertura);
       const zoom=vertical?1.082:1.059;
       g.translate(cx*(1-zoom)+mx1*(vertical?6:12),cy*(1-zoom)+my1*6);
       g.scale(zoom,zoom);
       g.drawImage(img,0,0,p.w,p.h);
       intemperie(p,mx1,my1);g.restore();
       piso(p);
       // El banco se acerca a la cámara más que la pared y el horizonte.
       const avance=.032+.016*mx1+.005*my1;
       g.save();g.translate(-p.w*avance,-p.h*avance);g.scale(1+avance,1+avance);
       g.clip(p.banco);g.drawImage(img,0,0,p.w,p.h);
       const brillo=sin(.58*t+.53*mx1)**14;
       halo(vertical?750:1484,vertical?1240:724,18,8,'#ffcf85',.16+.23*brillo);
       g.restore();
     }
     g.restore();
     if(!quieto)seleccion();
   }
   function paso(ms){
     raf=0;if(!img||document.hidden||signal.aborted)return;
     const ajuste=panel.open;
     if(quieto||!anterior||ms-anterior>=32){
       const dt=anterior?min(.085,(ms-anterior)*.001):0;anterior=ms;t+=dt;
       const k=1-exp(-dt*3.25);
       mx+=((ajuste?0:tx)-mx)*k;my+=((ajuste?0:ty)-my)*k;viento+=(objetivo-viento)*k*.64;
       dibujar();
     }
     if(!quieto)pedir();else anterior=0;
   }
   function puntero(e){
     if(quieto||!w)return;
     tx=lim(e.clientX/w)*2-1;ty=lim(e.clientY/h)*2-1;
   }
   function inclinacion(e){
     if(quieto||document.hidden||!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return;
     if(!activarSensor&&typeof window.DeviceOrientationEvent?.requestPermission==='function')return;
     if(!origen)origen=[e.gamma,e.beta];
     const a=e.gamma-origen[0],b=e.beta-origen[1];
     const ang=(screen.orientation?.angle??window.orientation??0)*PI/180;
     tx=max(-1,min(1,(a*cos(ang)+b*sin(ang))/15));
     ty=max(-1,min(1,(b*cos(ang)-a*sin(ang))/15));
   }
   // Las flechas recorren las opciones habilitadas. Tab y los controles
   // del panel siguen con su comportamiento nativo.
   document.addEventListener('keydown',e=>{
     if(panel.open||e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return;
     if(e.target!==document.body&&!menu.contains(e.target))return;
     const paso=e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0;
     if(!paso)return;
     const libres=opciones.filter(b=>!b.disabled);
     if(!libres.length)return;
     e.preventDefault();
     const n=libres.indexOf(opciones[elegido]);
     libres[(n+paso+libres.length)%libres.length].focus({preventScroll:true});
   },{signal});
   const observar=new MutationObserver(seleccionar);observar.observe(menu,{subtree:true,attributes:true,attributeFilter:['class']});
   const medidas=new ResizeObserver(medir);medidas.observe(root);medidas.observe(menu);
   oir(root,'pointermove',puntero);oir(root,'pointerdown',puntero);
   oir(root,'click',e=>{if(panel.open&&!panel.contains(e.target))panel.open=false});
   oir(root,'focusin',e=>{if(panel.open&&menu.contains(e.target))panel.open=false});
   oir(root,'pointerleave',()=>{tx=ty=0});
   oir(window,'deviceorientation',inclinacion);
   oir(document,'visibilitychange',()=>{if(document.hidden)parar();else{origen=null;pedir()}});
   oir(reducido,'change',()=>{quieto=reducido.matches;tx=ty=mx=my=0;origen=null;pedir()});
   oir(window,'resize',medir);
   medir();
   return {root,salir(){
     abort.abort();parar();medidas.disconnect();observar.disconnect();
     niveles.forEach(n=>n.remove());
     punto.remove();canvas.remove();canvas.width=1;img=null;delete root.dataset.tunel;
   }};
 }
 function revisar(){
   const root=encendido&&portada.classList.contains('on')&&portada.querySelector('.noche-portada');
   if(actual?.root===root)return;
   actual?.salir();actual=null;
   if(root?.querySelector?.('.noche-menu'))actual=entrar(root);
 }
 const vigilar=new MutationObserver(revisar);
 vigilar.observe(portada,{childList:true,subtree:true,attributes:true,attributeFilter:['class','aria-checked']});
 revisar();
})();

// Creación del DT. v33 mantiene su única grabación de tribuna.
// El vestuario sólo aporta lluvia tras la puerta, papel, herrajes y escritura.
// Todos los sonidos usan el contexto del juego y un generador local.
function acusticaVestuario25(root,signal){
 let sala=null,exterior=false,paso=-1,ultimaLetra=-5,ultimoToque=-5;
 const audible=()=>encendido&&!signal.aborted&&!document.hidden&&root.classList.contains('on')&&
   typeof mezclaAudio!=='undefined'&&mezclaAudio.activo&&(mezclaAudio.ambiente||mezclaAudio.efectos);
 function montar(c){
   const nodos=[],voces=new Set();
   const unir=(n,a)=>{n.connect(a);nodos.push(n);return n};
   const nivel=(n,a)=>{const g=c.createGain();g.gain.value=n;return unir(g,a)};
   const master=nivel(0,c.destination),amb=nivel(0,master),fx=nivel(0,master);
   // Primera reflexión amortiguada por la ropa, algo más larga contra los azulejos.
   const pared=unir(c.createBiquadFilter(),master);
   pared.type='lowpass';pared.frequency.value=2250;
   for(const [ms,factor] of [[.031,.145],[.074,.072]]){
     const d=unir(c.createDelay(.1),nivel(factor,pared));d.delayTime.value=ms;fx.connect(d);
   }
   let semilla=8137;
   function ruido(){semilla=(Math.imul(1664525,semilla)+1013904223)>>>0;return semilla/2147483648-1}
   const hz=18000;
   // Dos canales independientes de viento detenido por los vidrios y granos
   // breves contra la chapa. Al mirar el estadio se oye el aire exterior.
   const techo=c.createBuffer(2,7*hz,hz);
   for(let j=0;j<2;j++){
     const a=techo.getChannelData(j);
     let aire=0,suelo=0;
     for(let i=0;i<a.length;i++){
       const n=ruido();aire+=.09*(n-aire);suelo+=.018*(aire-suelo);
       a[i]=.091*(aire-suelo)+.021*(n-aire);
     }
     for(let k=0;k<760;k++){
       const p=floor((ruido()+1)*.5*a.length),vol=.014*(1+ruido())**3;
       const largo=72+floor((1+ruido())*54);
       let golpe=0;
       for(let i=0;i<largo;i++){
         golpe+=.49*(ruido()-golpe);
         a[(p+i)%a.length]+=golpe*vol*(1-i/largo)**3;
       }
     }
     for(let i=0;i<128;i++)a[i]=a[i]*(i/128)+a[a.length-1]*(1-i/128);
   }
   const puerta=unir(c.createBiquadFilter(),amb);
   puerta.type='lowpass';puerta.frequency.value=740;puerta.Q.value=-2;
   const viento=nivel(.83,puerta),fuente=unir(c.createBufferSource(),viento);
   fuente.buffer=techo;fuente.loop=true;
   const soplo=unir(c.createOscillator(),nivel(.14,viento.gain));soplo.frequency.value=.083;

   // Una sola preparación de las muestras cortas. Fricción en bandas de
   // frecuencia distintas y golpes con las resonancias breves del material.
   function muestra(dur,fn){
     const b=c.createBuffer(1,Math.ceil(dur*hz),hz),a=b.getChannelData(0);
     let madera=0,fibra=0,grano=0;
     for(let i=0;i<a.length;i++){
       const n=ruido();
       grano+=.58*(n-grano);fibra+=.15*(grano-fibra);madera+=.035*(fibra-madera);
       a[i]=fn(i/hz,madera,fibra-madera,grano-fibra)*min(1,i/18,(a.length-1-i)/55);
     }
     return b;
   }
   const pulso=(t,p,s)=>exp(-(((t-p)/s)**2));
   const pluma=muestra(.117,(t,m,f,g)=>{
     const presion=pulso(t,.019,.013)+.73*pulso(t,.069,.023);
     return (.094*f+.062*g)*presion*(.73+.27*sin(431*t+2*sin(t*130)))+.045*m*exp(-72*t);
   });
   const hoja=muestra(.46,(t,m,f,g)=>{
     const vuelta=.41*pulso(t,.054,.026)+pulso(t,.156,.058)+.67*pulso(t,.284,.043);
     const borde=pulso(t,.112,.008)+.57*pulso(t,.236,.005)+.53*pulso(t,.294,.009);
     return (.095*m+.117*f+.042*g)*vuelta+.095*g*borde+.38*m*pulso(t,.32,.024);
   });
   const broche=muestra(.23,(t,m,f,g)=>{
     const clic=exp(-200*t)+.59*pulso(t,.049,.004);
     return (.26*g+.44*f)*clic+(.25*m+.17*sin(2*PI*204*t))*exp(-52*t)+.058*sin(2*PI*732*t)*exp(-77*t);
   });
   const puertaMetal=muestra(.61,(t,m,f,g)=>{
     const chapa=.14*sin(2*PI*96*t)+.075*sin(2*PI*185*t)+.023*sin(2*PI*431*t);
     return (chapa+.36*m)*exp(-13*t)+(.46*f+.13*g)*(exp(-65*t)+.54*pulso(t,.11,.018));
   });
   const sello=muestra(.32,(t,m,f,g)=>(.64*m+.16*sin(2*PI*(128*t-120*t*t)))*exp(-22*t)+
     (.41*f+.16*g)*(exp(-119*t)+.22*pulso(t,.109,.017)));

   function sonar(b,v,vel,pan,demora=0){
     if(!audible()||!mezclaAudio.efectos||voces.size>=6||c.state!=='running')return;
     const s=c.createBufferSource(),g=c.createGain();
     s.buffer=b;s.playbackRate.value=vel;g.gain.value=v;s.connect(g);
     const lado=c.createStereoPanner?.();
     if(lado){lado.pan.value=pan;g.connect(lado);lado.connect(fx)}else g.connect(fx);
     voces.add(s);
     s.onended=()=>{voces.delete(s);s.disconnect();g.disconnect();lado?.disconnect()};
     s.start(c.currentTime+demora);
   }
   function abrir(){
     const t=c.currentTime;
     puerta.frequency.setTargetAtTime(exterior?4800:740,t,.23);
     viento.gain.setTargetAtTime(exterior?1.14:.83,t,.31);
   }
   function regular(){
     amb.gain.setTargetAtTime(mezclaAudio.ambiente*.01,c.currentTime,.065);
     fx.gain.setTargetAtTime(mezclaAudio.efectos*.01,c.currentTime,.026);
   }
   function cerrar(ya){
     const t=c.currentTime,corte=ya||c.state!=='running',fin=t+(corte?0:.21);
     master.gain.cancelScheduledValues(t);
     if(corte)master.gain.setValueAtTime(0,t);else master.gain.setTargetAtTime(0,t,.044);
     for(const s of [fuente,soplo,...voces])try{s.stop(fin)}catch{}
     const soltar=()=>nodos.forEach(n=>n.disconnect());
     if(corte)soltar();else setTimeout(soltar,260);
   }
   abrir();regular();master.gain.setTargetAtTime(1,c.currentTime,.082);
   fuente.start();soplo.start();
   return {abrir,regular,cerrar,
     avanzar(i,atras){
       if(i===0&&!atras){sonar(puertaMetal,.46,.95,.51,.113);sonar(broche,.29,.86,.43,.221);return}
       sonar(hoja,.73,(atras?.86:1.02)+.046*ruido(),atras?.20:-.18);
       if(i===5)sonar(sello,.66,.95,-.13,.356);
     },
     elegir(i){sonar(broche,.38,.94+(i%5)*.03+.027*ruido(),-.22+.08*(i%5))},
     escribir(){sonar(pluma,.72+.09*ruido(),1+.23*ruido(),-.19+.04*ruido())}
   };
 }
 function apagar(ya){sala?.cerrar(ya);sala=null}
 function sincronizar(){
   if(!audible()){apagar(true);return}
   if(sala){sala.regular();return}
   // El primer gesto y la reanudación del contexto corresponden al juego.
   if(typeof _ctxAudio==='undefined'||_ctxAudio?.state!=='running')return;
   try{sala=montar(_ctxAudio)}catch{apagar(true)}
 }
 const actualizar=()=>queueMicrotask(sincronizar);
 document.addEventListener('visibilitychange',sincronizar,{signal});
 document.addEventListener('input',e=>{if(e.target.closest?.('.mezcla-audio'))actualizar()},{signal});
 document.addEventListener('click',e=>{if(!sala||e.target.closest?.('[data-audio-activar]'))actualizar()},{signal});
 if(typeof _ctxAudio!=='undefined')_ctxAudio?.addEventListener('statechange',sincronizar,{signal});
 signal.addEventListener('abort',()=>apagar(document.hidden),{once:true});
 sincronizar();
 return {
   paso(i){
     if(i===paso)return;
     const atras=i<paso;paso=i;
     sincronizar();sala?.avanzar(i,atras);
   },
   elegir(i=0){
     const t=performance.now();if(t-ultimoToque<87)return;
     ultimoToque=t;sala?.elegir(i);
   },
   pluma(){
     const t=performance.now();if(t-ultimaLetra<75)return;
     ultimaLetra=t;sala?.escribir();
   },
   tribuna(activa){
     if(exterior===!!activa)return;
     exterior=!!activa;sala?.abrir();
   }
 };
}

// Creación del DT · El casillero. Sólo presentación. Las láminas no se
// vuelven a cargar ni se escalan a otra resolución al tocar una respuesta.
function salaIdentidad25(root,signal){
 const lienzo=document.createElement('canvas');
 lienzo.className='e25-umbral';lienzo.setAttribute('aria-hidden','true');
 const g=lienzo.getContext('2d',{alpha:false});
 const banco=new Map(),mini=()=>innerWidth*min(devicePixelRatio||1,2)<965&&innerHeight<1090;
 const ruta=k=>arte25('inicio-'+k,mini()?'chica':'grande');
 const al=(o,e,fn)=>o.addEventListener(e,fn,{signal,passive:true});
 let w,h,px,t=0,ultimo=0,raf=0,base,anterior,actual,solicitud,inicio=0,origen,
     tx=0,ty=0,mx=0,my=0,quieto=reducido.matches,nombre='',tinta=-4;
 const uniforme=u=>u-floor(u);
 const textura=(r)=>{
   if(!banco.has(r)){
     const im=new Image();im.decoding='async';im.src=r;
     banco.set(r,im.decode().then(()=>im).catch(()=>{banco.delete(r);return null}));
     if(banco.size>7)banco.delete(banco.keys().next().value);
   }
   return banco.get(r);
 };
 const parar=()=>{cancelAnimationFrame(raf);raf=ultimo=0};
 const pedir=()=>{if(!raf&&base&&!signal.aborted&&!document.hidden)raf=requestAnimationFrame(animar)};
 function medir(){
   w=document.documentElement.clientWidth;h=innerHeight;
   if(!w||!h)return;
   px=min(devicePixelRatio||1,2,Math.sqrt(2700000/(w*h)));
   const a=Math.round(w*px),b=Math.round(h*px);
   if(lienzo.width!==a||lienzo.height!==b){
     lienzo.width=a;lienzo.height=b;origen=null;anterior=null;
     if(base&&actual)pintar();
   }
   pedir();
 }
 function montar(){
   if(lienzo.parentElement!==root)root.prepend(lienzo);
   medir();
 }
 function luz(x,y,rx,ry,rgb,op){
   g.save();g.translate(x,y);g.scale(rx,ry);
   const l=g.createRadialGradient(0,0,0,0,0,1);
   l.addColorStop(0,rgb);l.addColorStop(.42,rgb+'6a');l.addColorStop(1,rgb+'00');
   g.globalAlpha*=lim(op);g.fillStyle=l;g.fillRect(-1,-1,2,2);g.restore();
 }
 function sombra(x1,y1,x2,y2,paradas){
   const l=g.createLinearGradient(x1,y1,x2,y2);
   for(const [u,c] of paradas)l.addColorStop(u,c);
   return l;
 }
 function placa(){
   // Placa en perspectiva sobre el roble. El apellido se compone con texto,
   // nunca como HTML. No persiste ni da un nombre por defecto a la partida.
   const s=nombre.trim().toUpperCase();
   if(!s)return;
   g.save();g.transform(1,-.103,0,1,988,168);
   g.shadowColor='#100800d4';g.shadowBlur=5;g.shadowOffsetY=4;
   g.fillStyle=sombra(0,0,138,43,[[0,'#836035'],[.37,'#d9b170'],[.8,'#855427'],[1,'#b09664']]);
   g.fillRect(0,0,137,42);g.shadowColor='transparent';
   g.fillStyle='#231b12';g.fillRect(1,1,135,39);
   g.fillStyle=sombra(0,0,135,0,[[0,'#bc9463'],[.5,'#edcd94'],[1,'#bb8c57']]);g.fillRect(4,4,129,33);
   for(let i=0;i<55;i++){
     g.fillStyle=i%2?'#fff5c523':'#38220d1c';
     g.fillRect(4+uniforme(i*.71)*85,4+uniforme(i*.061)*32,9+i%38,.6);
   }
   for(const x of [9,128]){
     g.fillStyle='#fff1c0';g.beginPath();g.arc(x,21,2,0,2*PI);g.fill();
     g.fillStyle='#4b301b';g.beginPath();g.arc(x,20,2,0,2*PI);g.fill();
   }
   g.textAlign='center';g.textBaseline='middle';g.font='600 19px Barlow, sans-serif';
   g.fillStyle='#342012';g.fillText(s,68,21,103);
   if(!quieto)luz(152*lim((t-tinta)/.82),18,27,26,'#fff0bc',.24*lim(1-(t-tinta)));
   g.restore();
 }
 function vestuario(){
   const movil=w<=610&&w<h,angosto=w/h<1.04;
   const zona=movil?h*.59:h;
   const aumento=quieto?1:1.027+.015*curva(t/5.8);
   const s=max(w/1672,zona/941)*aumento;
   const a=movil?.864:angosto?.806:.914;
   const x=(w-1672*s)*a-mx*10*s;
   const y=(zona-941*s)*.45-my*7*s;
   g.save();g.translate(x,y);g.scale(s,s);g.drawImage(base,0,0,1672,941);
   placa();
   if(!quieto){
     // Ventana de lluvia al fondo. El banco y el cuaderno reciben la luz
     // de otra profundidad. Una corriente levanta el vapor del mate.
     g.save();g.beginPath();g.rect(1498,0,175,434);g.clip();
     g.translate(1586,207);g.scale(1.14,1.08);g.translate(-1586+mx*8,-207+my*5);
     g.drawImage(base,0,0,1672,941);
     luz(1590,91,105,112,'#bddbff',.12+.056*sin(t*.88));
     for(let i=0;i<38;i++){
       const f=uniforme(t*(.085+.035*(i%6))+i*.247),xx=1510+uniforme(i*.618)*156+sin(17*f+i)*1.2;
       const yy=6+425*f;g.lineWidth=i%4?.85:1.6;
       g.strokeStyle='rgba(202,222,236,'+(.52*sin(PI*f))+')';g.beginPath();
       g.moveTo(xx,yy);g.lineTo(xx+.8,yy-4-i%7);g.stroke();
     }
     g.restore();
     g.save();g.translate(1132,339);g.rotate(-.43);luz(-9,-2,4,17,'#ffd692',.45*lim(sin(t*1.4+.3*mx))**7);g.restore();
     for(let j=0;j<4;j++)for(let i=0;i<15;i++){
       const f=uniforme(t*.29+.185*j+i*.052);
       luz(1460+7*j+sin(f*7+j+t)*f*24+mx*f*18,675-f*127,5+9*f,9+12*f,'#e4e3cf',sin(PI*f)*.026);
     }
     luz(1298+35*sin(t*.22),149,220,390,'#ffbb69',.046+.011*sin(t*1.1));
   }
   g.restore();
   if(movil){
     g.fillStyle=sombra(0,zona*.47,0,zona,[[0,'#080a0b00'],[.67,'#080a0b9a'],[1,'#080a0b']]);
     g.fillRect(0,0,w,h);
   }
 }
 function polvo(frio){
   if(quieto)return;
   const cant=w<650?21:39;
   for(let i=0;i<cant;i++){
     const k=uniforme(i*.819-t*(.016+.011*(i%4)));
     const a=uniforme(i*.618- .03*cos(t*.27+i));
     const x=(.37+.63*a)*w+mx*(i%3+1)*9,y=k*h+my*(5+i%4*5);
     const op=(.12+.21*uniforme(i*.13))*sin(PI*k)**2;
     g.fillStyle='rgba(254,219,156,'+op+')';
     if(frio&&i%3){
       if(a>.37&&a<.82)continue;
       g.strokeStyle='rgba(212,228,239,'+op*.53+')';g.lineWidth=1;g.beginPath();
       const l=uniforme(t*.52+i*.29)*h;
       g.moveTo(x,l);g.lineTo(x-3,l+9);g.stroke();
     }else{
       g.beginPath();g.arc(x,y,.45+i%5*.23,0,PI*2);g.fill();
     }
   }
 }
 // Una sola capa auxiliar para el fundido de bordes de la lámina activa.
 // Se reutiliza durante el paneo. Nunca se interpolan rasgos ni articulaciones.
 function lamina(im,index,tipo){
   const c=document.createElement('canvas'),m=c.getContext('2d');
   const d=c.width=c.height=floor(im.width/2)-6;
   m.drawImage(im,(index%2)*(im.width/2)+3,floor(index/2)*(im.height/2)+3,d,d,0,0,d,d);
   m.globalCompositeOperation='destination-in';
   const retrato=tipo==='edad';
   for(const eje of [0,1]){
     const grad=m.createLinearGradient(0,0,eje?0:d,eje?d:0);
     grad.addColorStop(0,'#0000');
     grad.addColorStop(eje?(retrato?.048:.14):(retrato?.24:.13),'#000');
     grad.addColorStop(eje?(retrato?.71:.88):.93,'#000');
     grad.addColorStop(1,'#0000');m.fillStyle=grad;m.fillRect(0,0,d,d);
   }
   return c;
 }
 function agenda(){
   const n=actual.temporadas||0;
   const u=quieto?1:curva((t-inicio-.16)/.97);
   const tinta='#4b3324';
   g.save();g.globalCompositeOperation='multiply';g.textAlign='center';g.fillStyle=tinta;g.strokeStyle=tinta;
   // Croquis en la hoja izquierda, escala local 620 unidades.
   g.font='italic 22px Georgia,serif';g.fillText(nombre.trim()||tr('DT','DT','Coach'),186,162,172);
   g.lineWidth=1.8;g.globalAlpha=.77;
   g.strokeRect(104,194,169,225);g.strokeRect(144,194,89,36);g.strokeRect(144,383,89,36);
   g.beginPath();g.moveTo(104,305);g.lineTo(272,305);g.stroke();
   g.beginPath();g.arc(188,305,27,0,2*PI);g.stroke();
   for(const [x,y] of [[187,395],[129,343],[162,361],[207,360],[242,340],[185,332],[155,301],[213,297],[126,264],[196,247],[247,266]]){
     g.beginPath();g.arc(x,y,5,0,2*PI);g.fill();
   }
   if(!n){g.restore();return}
   g.globalAlpha=u;g.font='italic 93px Georgia,serif';
   g.fillText(String(n),439,272);
   g.font='italic 23px Georgia,serif';g.fillText(tr('temporadas','temporadas','seasons'),441,310);
   g.globalAlpha=1;g.strokeStyle='#613f27';g.lineCap='round';g.lineWidth=3;
   const dist=min(26,170/n);
   for(let j=0;j<n;j++){
     const k=lim(u*n-j),x=436+(j-(n-1)*.5)*dist;if(!k)continue;
     g.beginPath();g.moveTo(x+5,340);g.lineTo(x+5-10*k,340+(32+sin(13*j)*5)*k);g.stroke();
   }
   g.strokeStyle='#713128';g.lineWidth=2;g.beginPath();g.moveTo(383,321);g.quadraticCurveTo(436,315,383+109*u,318);g.stroke();
   g.restore();
 }
 function ilustrar(){
   const {tipo,lam,indice}=actual;
   const cara=tipo==='edad',libro=tipo==='libro',movil=w<=610&&w<h,alto=w<h*1.04;
   const arriba=movil||alto&&libro;
   const relacion=arriba?(cara?.49:libro?.495:.43):alto?.71:.966;
   const tam=arriba?min(w*1.04,h*relacion):min(w*(alto?.665:libro?.559:.636),h*relacion);
   const a=tam*(quieto?1:1+.024*curva((t-inicio)/2.5));
   const cx=(alto?.742:libro?.731:.748)*w;
   const x=arriba?w*.504-a/2:cx-a*.5;
   const y=arriba?max(0,(h*(cara?.488:libro?.48:.43)-a)*.5):(h-a)*(alto?.41:.51);
   const despl=quieto?0:1;
   g.fillStyle=sombra(0,0,0,h,[[0,cara?'#131921':'#211911'],[.69,cara?'#080b0e':'#0c0a08'],[1,'#060708']]);
   g.fillRect(0,0,w,h);
   // La sala o la tribuna se desplazan detrás del retrato y la libreta.
   // Al retroceder, ver() descarta las cargas de una elección anterior.
   const fondo=actual.fondo||base, altoF=arriba?h*.64:h;
   const escala=max(w/fondo.width,altoF/fondo.height)*(quieto?1:1.065+.018*curva((t-inicio)/4));
   const fw=fondo.width*escala,fh=fondo.height*escala;
   g.save();
   g.globalAlpha=actual.fondo?.78:.48;
   g.drawImage(fondo,(w-fw)*(actual.fondo?.5:.68)-mx*w*.014*despl,(altoF-fh)*.46-my*altoF*.012*despl,fw,fh);
   g.globalAlpha=1;
   g.fillStyle=arriba?sombra(0,0,0,altoF,[[0,'#080a0b26'],[.42,'#080a0b44'],[.83,'#080a0bec'],[1,'#080a0b']]):
     sombra(0,0,w,0,[[0,'#06090bf7'],[.25,'#06090bd8'],[.56,'#080b1080'],[1,'#06090b1a']]);
   g.fillRect(0,0,w,h);
   g.restore();
   g.save();g.translate(x+mx*despl*9,y+my*despl*6);g.scale(a/620,a/620);
   g.drawImage(lam,0,0,620,620);
   if(libro)agenda();
   if(!quieto&&cara)luz(167,213,120,254,'#f7b458',.059+.02*sin(.89*t));
   if(!quieto&&!cara&&!libro){
     if(indice===0)luz(562,79,166,159,'#bbdcff',.16+.035*sin(t*1.38));
     if(indice===1)luz(331,97,226,101,'#ffc65f',.21+.06*sin(t*.82));
     if(indice===2){
       luz(207,114,140,95,'#ffc980',.19+.04*sin(t*.72));
       g.save();g.beginPath();g.strokeStyle='#ffecbb';g.lineWidth=3;g.lineCap='round';
       const av=curva((t-inicio-.32)/1.45);
       g.moveTo(415,286);g.quadraticCurveTo(468,267,494,220);
       g.setLineDash([100*av,200]);g.globalAlpha=.68;g.stroke();g.restore();
     }
   }
   g.restore();polvo(cara);
 }
 function cancha(){
   const alto=w/h<=1.06?h*.55:h;
   const im=actual.im;
   const z=quieto?1:1.035+.022*curva((t-inicio)/6.4);
   const s=max(w/im.width,alto/im.height)*z;
   const a=im.width*s,b=im.height*s;
   const x=(w-a)*.55-mx*w*.012,y=(alto-b)*.46-my*alto*.009;
   g.drawImage(im,x,y,a,b);
   g.fillStyle=sombra(0,0,0,alto,[[0,'#07090a22'],[.55,'#07090a08'],[1,alto<h?'#080a0b':'#06090ab3']]);g.fillRect(0,0,w,alto);
   if(alto<h){g.fillStyle='#080a0b';g.fillRect(0,alto-1,w,h-alto+1)}
   if(!quieto){
     luz(w*.81+mx*14,alto*.19,314,137,'#ffcf89',.064+.018*sin(.8*t));
     for(let i=0;i<61;i++){
       const k=uniforme(t*(.19+.042*(i%8))+i*.723);
       const xx=w*(.21+.83*uniforme(i*.3819))+.025*w*k+mx*12,yy=alto*k;
       g.strokeStyle='rgba(245,233,205,'+(.29*sin(k*PI))+')';g.lineWidth=.6+i%2*.5;
       g.beginPath();g.moveTo(xx,yy);g.lineTo(xx+1+i%3,yy+6+i%11);g.stroke();
     }
   }
 }
 function pintar(){
   if(!w||!h||!actual||!base)return;
   g.setTransform(px,0,0,px,0,0);g.fillStyle='#080a0b';g.fillRect(0,0,w,h);
   if(actual.tipo==='cancha')cancha();
   else{
     if(actual.lam)ilustrar();else{vestuario();polvo(false)}
   }
   if(anterior){
     const u=quieto?1:curva((t-inicio)/(actual.tipo==='edad'?.62:.8));
     if(u<1){
       g.globalAlpha=1-u;g.drawImage(anterior,0,0,w,h);g.globalAlpha=1;
     }else anterior=null;
   }
 }
 function animar(ms){
   raf=0;
   if(!base||document.hidden||signal.aborted)return;
   if(quieto||!ultimo||ms-ultimo>=32){
     const dt=ultimo?min(.095,(ms-ultimo)/1000):0;
     ultimo=ms;t+=dt;
     const k=1-exp(-dt*3.32);
     mx+=(tx+.15*sin(t*.38)-mx)*k;my+=(ty+.12*cos(t*.51)-my)*k;
     if(quieto)mx=my=0;
     pintar();
   }
   if(!quieto)pedir();else ultimo=0;
 }
 function cambiar(o){
   if(!quieto&&actual&&lienzo.width>1){
     if(!anterior)anterior=document.createElement('canvas');
     anterior.width=lienzo.width;anterior.height=lienzo.height;
     anterior.getContext('2d').drawImage(lienzo,0,0);
   }
   actual=o;inicio=t;pintar();pedir();
 }
 async function ver(o){
   const key=JSON.stringify(o);
   solicitud=key;
   if(actual?.key===key)return;
   const foto=o.tipo==='cancha';
   const d=foto?o.ruta:o.tipo==='sala'?null:ruta(o.tipo==='edad'?'edades':'memorias');
   const [im,fondo]=await Promise.all([d?textura(d):null,o.fondo?textura(o.fondo):null]);
   if(signal.aborted||solicitud!==key)return;
   if(d&&!im){if(o.tipo!=='sala')ver({tipo:'sala',paso:o.paso});return}
   cambiar({...o,key,im,fondo,lam:im&&!foto?lamina(im,o.indice,o.tipo):null});
 }
 function inclinar(e){
   if(quieto||document.hidden||!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return;
   if(!activarSensor&&typeof window.DeviceOrientationEvent?.requestPermission==='function')return;
   if(!origen)origen=[e.gamma,e.beta];
   const ang=(screen.orientation?.angle??window.orientation??0)*PI/180;
   const a=e.gamma-origen[0],b=e.beta-origen[1];
   tx=max(-1,min(1,(a*cos(ang)+b*sin(ang))/16));ty=max(-1,min(1,(b*cos(ang)-a*sin(ang))/16));
 }
 function mano(e){if(!quieto&&w&&h){tx=lim(e.clientX/w)*2-1;ty=lim(e.clientY/h)*2-1}}
 al(root,'pointermove',mano);al(root,'pointerdown',mano);al(root,'pointerleave',()=>{tx=ty=0});
 al(window,'deviceorientation',inclinar);al(window,'resize',medir);
 al(document,'visibilitychange',()=>{parar();origen=null;if(!document.hidden)pedir()});
 al(reducido,'change',()=>{quieto=reducido.matches;tx=ty=mx=my=0;parar();pedir()});
 signal.addEventListener('abort',()=>{parar();anterior=base=actual=null;banco.clear();lienzo.remove();lienzo.width=lienzo.height=1},{once:true});
 return {
   montar,ver,
   listo:g?textura(ruta('vestuario')).then(im=>{if(!signal.aborted)base=im;return !!base}):Promise.resolve(false),
   precargar:k=>textura(ruta(k)),
   grabar(s){if(nombre!==s){nombre=s;tinta=t;pedir()}}
 };
}

// Creación en seis pasos. v32/v53 mantienen la elección, validación y navegación.
// Cada render del juego reemplaza el contenido del section, no la sesión visual.
(function primerPaso25(){
 const root=document.getElementById('s-identidad');
 if(!root)return;
 const selector='.v32-carta,.v32-club,.v32-paises .pill';
 const crear=(padre,tag,clase,valor)=>{
   const n=document.createElement(tag);n.className=clase;
   if(valor)n.textContent=valor;padre.append(n);return n;
 };
 const animar=(n,d=460,x=0,y=5)=>{
   if(!reducido.matches&&!document.hidden)n?.animate?.([{opacity:0,transform:'translate('+x+'px,'+y+'px)'},{opacity:1,transform:'none'}],{duration:d,easing:'cubic-bezier(.25,.68,.26,1)'});
 };
 const delClub=b=>{
   const n=b?.querySelector('span:last-child')?.textContent.trim();
   return n&&CLUBES.find(c=>c.n===n);
 };
 function sede(c){
   const id=identidad25(c);
   return {ruta:id.fondoEstadio,nombre:id.estadio};
 }
 let sesion=null;
 function entrar(){
   const vida=new AbortController(),signal=vida.signal;
   const escena=salaIdentidad25(root,signal);
   const audio=acusticaVestuario25(root,signal);
   let listo=false,paso=-1,contenido,opciones=[],efecto,rotulo,espera,pendiente,foco,seleccion,dt,club;
   const q=s=>root.querySelector(s);
   const al=(el,k,f,capture=false)=>el.addEventListener(k,f,{signal,capture});
   const limpiar=()=>{clearTimeout(espera);pendiente=null};
   const placa=()=>escena.grabar(q('#nom32')?.value||'');
   function verClub(c){
     if(!rotulo)return;
     if(!c){
       rotulo.hidden=true;delete rotulo.dataset.club;audio.tribuna(false);
       escena.ver({tipo:'cancha',paso,ruta:'assets/escenario/kling/inicio/tunel.webp'});return;
     }
     const {ruta,nombre}=sede(c);
     if(rotulo.dataset.club!==c.n){
       rotulo.hidden=false;marcarClub25(rotulo,identidad25(c));
       rotulo.dataset.estado=c===club?'elegido':'previa';
       rotulo.replaceChildren();
       const marca=crear(rotulo,'div','e25-institucion');
       crear(marca,'small','',c===club?tr('Tu elección','Sua escolha','Your choice'):tr('Vista previa','Prévia','Preview'));
       crear(marca,'strong','',c.n);crear(marca,'span','',nombre);
       rotulo.insertAdjacentHTML('beforeend',escudo(c,76));
       const insignia=rotulo.querySelector('.escudo');
       insignia?.setAttribute('aria-hidden','true');
       animar(marca,420,0,7);animar(insignia,490,0,-6);
     }
     audio.tribuna(true);escena.ver({tipo:'cancha',paso,ruta});
   }
   function efectoDe(b){
     if(!efecto)return;
     const indice=opciones.indexOf(b);
     if(efecto.dataset.vista===String(indice))return;
     efecto.dataset.vista=indice;efecto.replaceChildren();
     if(b){
       const cambio=b.querySelector('.cambia'),delta=b.querySelector('.deltas');
       if(cambio)efecto.append(cambio.cloneNode(true));
       if(delta?.textContent.trim()){
         // v32 ofrece la suma de edad y recorrido, también cuando se vuelve
         // a elegir edad después de haber confirmado el pasado.
         const total=delta.cloneNode(true);
         if(paso===2||tmp.e32?.origen)crear(total,'small','e25-total',tr('Edad + pasado','Idade + passado','Age + background'));
         efecto.append(total);
       }
       else if(paso===1||paso===2)crear(efecto,'small','e25-neutro',tr('Sin cambios de confianza','Sem mudança de confiança','No change in confidence'));
       animar(efecto,390,0,3);
     }else{
       efecto.textContent=paso===4?tr('Podés seguir dirigiendo al final del ciclo.','Você pode continuar no fim do ciclo.','You can keep coaching after this run.'):
         paso===1?tr('La edad influye en cómo te reciben.','A idade muda como te recebem.','Age shapes first impressions.'):
         tr('Tu recorrido cambia la primera impresión.','Sua trajetória muda a primeira impressão.','Your background shapes first impressions.');
     }
     if(paso===1&&b)escena.ver({tipo:'edad',paso,indice});
     else if(paso===2&&b)escena.ver({tipo:'memoria',paso,indice});
     else if(paso===4)escena.ver({tipo:'libro',paso,indice:3,fondo:club?sede(club).ruta:null,temporadas:MODOS[indice]?.temporadas||0});
     else if(paso===2&&dt>=0)escena.ver({tipo:'edad',paso,indice:dt});
     else escena.ver({tipo:'sala',paso});
   }
   function mostrar(b){
     if(!listo||!contenido?.isConnected)return;
     if(paso===3)verClub(b?delClub(b):club);else efectoDe(b);
   }
   function anticipar(b){
     if(!listo||!b||b.classList.contains('pill'))return;
     limpiar();pendiente=b;
     espera=setTimeout(()=>{if(pendiente===b&&b.isConnected)mostrar(b)},paso===3?100:65);
   }
   function volver(){
     limpiar();
     espera=setTimeout(()=>{if(seleccion||paso===3)mostrar(seleccion)},155);
   }
   function resumen(datos,nom){
     const ficha=q('.v32-resumen');
     const tit=q('.v32-q'),sub=ficha.querySelector('.v32-sub');
     if(!tit||!sub)return;
     const perfil=crear(ficha,'div','e25-perfil');
     const cargo=crear(perfil,'span','e25-datos',[datos[0]?.textContent,datos[1]?.textContent].filter(Boolean).join(' · '));
     const objetivo=crear(perfil,'div','e25-objetivo');
     const insignia=datos[2]?.querySelector('.escudo')?.cloneNode(true);
     if(insignia){insignia.setAttribute('aria-hidden','true');objetivo.append(insignia)}
     crear(objetivo,'span','',tr('Soñás con dirigir a ','Você sonha em treinar o ','You dream of coaching ')+(club?.n||datos[2]?.textContent||''));
     crear(perfil,'span','e25-duracion',datos[3]?.textContent);
     sub.after(perfil);cargo.title=nom;
     const cab=crear(ficha,'strong','e25-apellido',nom||'DT');
     perfil.before(cab);elegirFoto25(cab);
     const balance=ficha.querySelector('.deltas');
     if(!balance?.textContent.trim())crear(ficha,'p','e25-neutro',tr('Te juzgan por tu trabajo.','Seu trabalho é o que conta.','Your work will speak for itself.'));
     const notas=ficha.querySelector('ul'),ayuda=ficha.querySelector('.v30-ayuda');
     if(notas||ayuda){
       const mas=crear(ficha,'details','e25-mas');
       crear(mas,'summary','',tr('Por qué te reciben así','Por que te recebem assim','What shapes this reaction'));
       if(notas)mas.append(notas);if(ayuda)mas.append(ayuda);
     }
     if(dt>=0)escena.ver({tipo:'edad',paso,indice:dt,fondo:club?sede(club).ruta:null});else escena.ver({tipo:'sala',paso});
   }
   function preparar(nodo){
     limpiar();contenido=nodo;
     const anterior=paso;
     paso=root.querySelectorAll('.v32-prog .ok').length;
     const cambia=paso!==anterior;
     const ficha=q('.v32-ficha'),datos=[...(ficha?.querySelectorAll('dd')||[])];
     const perfil=typeof S!=='undefined'?S.dt:null;
     const nombre=typeof S!=='undefined'?S.nombre:'';
     const nom=nombre||'DT';
     dt=RANGOS_DT.findIndex(r=>r.id===perfil?.rango);
     club=typeof tmp!=='undefined'&&tmp.e32?.hincha?CLUBES.find(c=>c.n===tmp.hincha):null;
     root.dataset.e25Inicio=String(paso);
     escena.montar();audio.paso(paso);if(paso!==3)audio.tribuna(false);
     opciones=[...contenido.querySelectorAll('.v32-carta,.v32-club')];
     seleccion=opciones.find(b=>b.classList.contains('sel'));rotulo=efecto=null;
     const etq=q(':scope>.etq'),h=q('.v32-q'),progreso=q('.v32-prog');
     if(etq&&paso>0&&paso<5)crear(etq,'span','e25-quien',[nom,paso>1&&datos[0]?.textContent].filter(Boolean).join('  ·  '));
     if(progreso){
       progreso.setAttribute('role','img');
       if(cambia&&!reducido.matches)progreso.querySelector('.on')?.animate?.([{transform:'scaleX(0)',transformOrigin:'left'},{transform:'scaleX(1)',transformOrigin:'left'}],{duration:750,easing:'ease-out'});
     }
     if(h){h.tabIndex=-1;h.setAttribute('aria-live','polite')}
     const sonido=crear(root,'button','e25-oir');
     sonido.type='button';sonido.dataset.audioActivar='';
     sonido.setAttribute('aria-pressed',String(mezclaAudio.activo));
     sonido.textContent=mezclaAudio.activo?tr('Silenciar','Silenciar','Mute'):tr('Activar sonido','Ativar som','Enable sound');
     sonido.addEventListener('click',()=>activarAudio());
     for(const b of root.querySelectorAll(selector)){
       b.setAttribute('aria-pressed',String(b.matches('.sel,.on')));
       const badge=b.querySelector('.escudo');if(badge)badge.setAttribute('aria-hidden','true');
     }
     const siguiente=q('.v32-acc .btn:not(.sec)');
     if(siguiente?.textContent.endsWith('→')){
       siguiente.textContent=siguiente.textContent.slice(0,-1);
       crear(siguiente,'span','e25-flecha','→');
     }
     if(!paso){
       const n=q('#nom32');if(n){n.setAttribute('aria-label',h.textContent);n.setAttribute('enterkeyhint','next')}
       const sub=q('.v32-sub');
       if(sub)sub.textContent=tr('Así te van a llamar el plantel, la prensa y la directiva.','É assim que o elenco, a imprensa e a diretoria vão te chamar.','This is how the team, press and board will address you.');
       placa();escena.ver({tipo:'sala',paso});
       escena.precargar('edades');
     }else{
       escena.grabar(nombre||'');
       if(paso===5)resumen(datos,nom);
       else if(paso===3){
         rotulo=crear(root,'div','e25-sede');rotulo.hidden=true;
         rotulo.setAttribute('aria-live','polite');
         if(club){
           const marca=crear(q('.v32-acc'),'small','e25-fijo',club.n);
           marca.setAttribute('aria-label',tr('Tu elección','Sua escolha','Your choice')+' · '+club.n);
           marca.hidden=!!seleccion;
         }
         verClub(club);
         const sub=q('.v32-sub');
         if(sub)sub.textContent=tr('Es tu meta. Tu primer trabajo será en otro club.','É sua meta. O primeiro emprego será em outro clube.','Your goal. Your first job will be at another club.');
       }else{
         const lista=q('.v32-cartas');
         if(paso===4)opciones.forEach((b,i)=>crear(b,'span','e25-largo',MODOS[i].temporadas+' '+tr('temporadas','temporadas','seasons')));
         efecto=crear(lista.parentElement,'div','e25-efecto');
         efecto.setAttribute('aria-live','polite');efecto.setAttribute('aria-atomic','true');
         lista.after(efecto);efectoDe(seleccion);
         if(paso===1)escena.precargar('memorias');
       }
     }
     if(cambia){
       animar(contenido,630,0,8);
       if(anterior>=0&&!reducido.matches){
         for(const [i,b] of opciones.entries())if(i<6)b.animate?.([{opacity:0,transform:'translateX(-5px)'},{opacity:1,transform:'none'}],{duration:500,delay:48*i,fill:'backwards',easing:'ease-out'});
       }
       if(anterior>=0&&window.scrollY>0)window.scrollTo({top:0,behavior:'instant'});
     }
     if(foco){
       const b=[...contenido.querySelectorAll('button')].find(e=>e.getAttribute('onclick')===foco.accion);
       const lista=q('.v32-sueno');
       if(lista&&foco.scroll!==undefined)lista.scrollTop=foco.scroll;
       if(lista){
         if(seleccion&&foco.scroll===undefined)lista.scrollTop=max(0,seleccion.offsetTop-lista.offsetTop-lista.clientHeight+seleccion.offsetHeight+3);
         lista.classList.toggle('e25-cambio',!!b?.matches('.pill'));
       }
       if(!cambia&&b?.matches(selector)){
         b.classList.add('e25-confirmado');
         if(!reducido.matches&&b.matches('.v32-carta,.v32-club')){
           siguiente?.animate?.([{filter:'brightness(1)'},{filter:'brightness(1.38)',offset:.38},{filter:'brightness(1)'}],{duration:720});
         }
       }
       if(foco.teclas){
         if(b)b.focus({preventScroll:true});
         else if(paso!==0)h?.focus({preventScroll:true});
       }
       foco=null;
     }
   }
   al(root,'click',e=>{
     const b=e.target.closest(selector+',.v32-acc button');
     if(!b)return;
     limpiar();
     foco={accion:b.getAttribute('onclick'),teclas:e.detail===0,scroll:b.closest('.v32-sueno')?.scrollTop};
     if(b.matches(selector))audio.elegir(max(0,opciones.indexOf(b)));
   },true);
   al(root,'input',e=>{if(e.target.id==='nom32'){placa();audio.pluma()}});
   al(root,'pointerover',e=>{
     const b=e.target.closest(selector+',.v32-acc button:enabled');
     if(b&&e.pointerType!=='touch'&&!b.contains(e.relatedTarget)){
       b.classList.add('e25-apunta');if(b.matches(selector))anticipar(b);
     }
   });
   al(root,'pointerout',e=>{
     const b=e.target.closest(selector+',.v32-acc button');
     if(b&&e.pointerType!=='touch'&&!b.contains(e.relatedTarget)){
       b.classList.remove('e25-apunta');if(b.matches(selector))volver();
     }
   });
   al(root,'focusin',e=>{if(e.target.matches(selector))anticipar(e.target)});
   al(root,'focusout',e=>{if(e.target.matches(selector))volver()});
   al(root,'keydown',e=>{
     if(e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||!e.target.matches(selector))return;
     const horizontales=e.target.closest('.v32-paises');
     const grupo=horizontales||e.target.parentElement;
     const botones=[...grupo.querySelectorAll('button')];
     const i=botones.indexOf(e.target),cols=max(1,botones.filter(b=>b.offsetTop===botones[0].offsetTop).length);
     const d={ArrowLeft:-1,ArrowRight:1,ArrowDown:cols,ArrowUp:-cols}[e.key];if(!d)return;
     e.preventDefault();
     const sig=botones[(i+d+botones.length)%botones.length];
     sig.focus({preventScroll:true});
     if(grupo.classList.contains('v32-sueno')){
       const r=sig.getBoundingClientRect(),c=grupo.getBoundingClientRect();
       if(r.top<c.top)grupo.scrollTop-=c.top-r.top;
       else if(r.bottom>c.bottom)grupo.scrollTop+=r.bottom-c.bottom;
     }
   });
   function leer(){
     if(!listo||signal.aborted||!encendido||!root.classList.contains('on'))return;
     const nodo=q('.v32-paso');if(nodo&&nodo!==contenido)preparar(nodo);
   }
   Promise.all([escena.listo,hoja()]).then(([ok])=>{if(ok){listo=true;leer()}}).catch(()=>{if(!signal.aborted)vida.abort()});
   return {leer,salir(){
     limpiar();vida.abort();delete root.dataset.e25Inicio;
     root.querySelectorAll('.e25-sede,.e25-fijo,.e25-efecto,.e25-oir,.e25-quien,.e25-largo,.e25-perfil,.e25-apellido,.tv25-foto').forEach(n=>n.remove());
     q('.e25-flecha')?.replaceWith('→');
     const mas=q('.e25-mas');if(mas){mas.querySelector('summary')?.remove();mas.replaceWith(...mas.childNodes)}
   }};
 }
 function revisar(){
   if(!encendido||!root.classList.contains('on')){
     if(sesion){sesion.salir();sesion=null}
   }else if(!sesion)sesion=entrar();
   else sesion.leer();
 }
 const vigilar=new MutationObserver(revisar);
 vigilar.observe(root,{childList:true,attributes:true,attributeFilter:['class']});
 vigilar.observe(portada,{subtree:true,attributes:true,attributeFilter:['aria-checked']});
 revisar();
})();

// La cancha y los gestos son ilustraciones de cada plan. El marcador de tinta
// deriva de la longitud del trazo para permanecer estable durante la animación.
function trazoIdea25(cnv){
// Doble filete del equipo propio. La tiza dorada continúa señalando a
// los protagonistas de la jugada y la cruz sigue reservada para el rival.
const camiseta=cnv.dataset.camiseta,vivo=cnv.dataset.vivo;
const ctx=cnv.getContext('2d'),orden=['protagonista','vertigo','equilibrio','contra'],ejemplos=['ofe','tdef','def','tofe'];
const clamp=lim,ease=curva;
const cases=[
 {key:[3,5,10],
 side:[[6,50],[27,66],[43,10],[43,88],[50,48],[27,34],[73,88],[62,68],[76,49],[64,26],[72,8]],
 rivals:[[94,50],[80,14],[82,37],[82,61],[80,82],[53,17.6],[62,42],[60,58],[56,79],[40,37],[42,62]]},
 {key:[9,11,10],
 side:[[15,50],[41,65],[48,16],[45,83],[53,48],[41,38],[71,69],[54,62],[74,44],[61,34],[67,12]],
 rivals:[[94,50],[83,10],[85,28],[84,64],[80,87],[67,23],[68,53],[54,75],[54,9],[48,31],[47,58]]},
 {key:[5,10,8],
 side:[[6,50],[27,58],[30,22],[30,74],[34,41],[27,39],[47,85],[35,59],[57,44],[48,35],[46,10]],
 rivals:[[94,50],[69,18],[79,38],[79,64],[70,86],[38,8],[60,29],[57,65],[42,90],[35,29],[36,65]]},
 {key:[5,11,9],
 side:[[6,50],[21,66],[26,15],[27,83],[32,54],[21,38],[50,88],[40,73],[56,49],[37,25],[54,24]],
 rivals:[[94,50],[46,8],[62,37],[61,62],[57,80],[34,16],[42,54],[47,65],[34,82],[30,38],[28,65]]}
];
let book=false,small=false,idx=0;
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),pixel=([x,y])=>[x*10.5,y*6.8];
const tint=()=>book?'#934119':'#ffda88',pen=()=>book?'#39291c':'#f6d18c';
const paper=()=>book?'#e1c7a2':'#142023';
function stroke(color,w=2,alpha=1,dash=[]){
 ctx.strokeStyle=color;ctx.lineWidth=small?w+1.05:w;ctx.globalAlpha=alpha;ctx.setLineDash(dash);ctx.stroke();ctx.globalAlpha=1;ctx.setLineDash([]);
}
function fill(color,alpha=1){ctx.fillStyle=color;ctx.globalAlpha=alpha;ctx.fill();ctx.globalAlpha=1}
function path(points,close=false){
 ctx.beginPath();ctx.moveTo(...points[0]);points.slice(1).forEach(p=>ctx.lineTo(...p));if(close)ctx.closePath();
}
function haze([x,y],r,c,alpha){
 const bg=ctx.createRadialGradient(x,y,0,x,y,r);bg.addColorStop(0,c);bg.addColorStop(1,'transparent');
 ctx.globalAlpha=alpha;ctx.fillStyle=bg;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.globalAlpha=1;
}
function mark([x,y],r,seed,run=1,offset=0){
 ctx.beginPath();
 for(let q=0;q<=64*run;q++){
  const a=offset+q/64*6.55+seed, l=r+Math.sin(a*3+seed)*.73+Math.sin(a*5.7-seed)*.41;
  const X=x+Math.cos(a)*(l+.45),Y=y+Math.sin(a)*(l-.4);q?ctx.lineTo(X,Y):ctx.moveTo(X,Y);
 }
}
// El pequeño temblor depende de la distancia, nunca del tiempo.
function ink(a,b,seed,amount=1){
 const x=b[0]-a[0],y=b[1]-a[1],length=Math.hypot(x,y)||1;
 ctx.beginPath();ctx.moveTo(...a);
 for(let r=4;r<length;r+=4){
  const v=(.49*Math.sin(r/21+seed)+.31*Math.cos(r/7+seed)+.38*Math.sin(r/53))*amount;
  ctx.lineTo(a[0]+x*r/length-y*v/length,a[1]+y*r/length+x*v/length);
 }
 ctx.lineTo(...b);
}


function pitch(){
 const c=book?'#392617':'#c0cbbf',a=book?.6:.55;
 const ln=(u,v)=>{ink(u,v,u[0]+v[1],book?1.46:.65);stroke(c,book?2.4:1.9,a)};
 if(!book)haze([510,340],670,'#517774',.2);
 for(let end=0;end<2;end++){
  ctx.save();if(end){ctx.translate(1050,680);ctx.scale(-1,-1)}
  ln([0,0],[1050,0]);ln([0,0],[0,680]);
  for(const [x,y] of [[165,138.4],[55,248.4],[-24,303.4]]){
   ln([0,y],[x,y]);ln([x,y],[x,680-y]);ln([x,680-y],[0,680-y]);
  }
  ctx.beginPath();ctx.arc(110,340,91.5,-.926,.926);stroke(c,2,a);
  ctx.beginPath();ctx.arc(110,340,2.8,0,7);fill(c,a);
  ctx.beginPath();ctx.arc(0,0,11,0,1.571);stroke(c,2,a);
  ctx.beginPath();ctx.arc(0,680,11,-1.571,0);stroke(c,2,a);
  ctx.restore();
 }
 ln([525,0],[525,680]);mark([525,340],91.5,3);stroke(c,2,a);
}
function arrow(a,b,t=1,dash=false,margin=26,alpha=1){
 const L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(t<=0||L<38+margin)return;
 const s=mix(a,b,26/L),e=mix(s,mix(a,b,1-margin/L),t);
 ink(s,e,2.8,1.3);stroke(tint(),dash?2.8:4.2,alpha,dash?[8,8]:[]);
 if(t<.15)return;
 ctx.save();ctx.translate(...e);ctx.rotate(Math.atan2(e[1]-a[1],e[0]-a[0]));
 path([[-16,-8],[0,0],[-17,7]]);stroke(tint(),dash?3:4,alpha);ctx.restore();
}
function patch(vertices,f){
 if(f<=0)return;
 path(vertices,true);fill(book?'#c17919':'#ecb256',f*(book?.24:.115));
 ctx.save();ctx.clip();
 const xs=vertices.map(p=>p[0]),ys=vertices.map(p=>p[1]),top=Math.min(...ys),bot=Math.max(...ys),h=bot-top;
 for(let x=Math.min(...xs);x<Math.max(...xs)+h;x+=10){
   ink([x,top],[x-h,bot],x,1.9);stroke(tint(),1.5,(book?.26:.29)*f)
 }ctx.restore();
}
function player(point,n,active){
 const [x,y]=point;
 if(active&&!book)haze(point,58,'#fcb33e',.58);
 mark(point,21,n*.88);
 if(!book)fill(active?'#f6d494':'#121d1d');else if(active)fill('#dda94c',.78);
 stroke(book?'#3a281b':active?'#fff4c6':'#ebc986',book?3.1:2.3,.96);
 if(camiseta&&!book&&!active){
   ctx.beginPath();ctx.arc(x,y,18.4,0,2*PI);stroke(camiseta,3.8,.94);
   ctx.beginPath();ctx.arc(x,y,18.4,-.9,.9);stroke(vivo,3.8,.94);
 }
 ctx.save();ctx.translate(x,y);ctx.rotate(book?-.045*(n%3):-.018);
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=(book||small?'600 ':'500 ')+(small?'29':'23')+'px E25Barlow, Barlow, sans-serif';
 ctx.fillStyle=book||active?'#211b12':'#ffe4aa';ctx.fillText(n,0,.5);ctx.restore();
}
function rival([x,y],i,watch){
 ctx.save();ctx.translate(x,y);ctx.rotate(.105*Math.sin(i*12));const c=book?'#623827':'#bdcccf';
 if(watch){mark([0,0],21,1);stroke(c,1.8,.9)}
 ink([-11,-12],[10,12],i,1.25);stroke(c,book?4.3:3.7,.85);ink([11,-12],[-10,12],i+1);stroke(c,book?4.1:3.6,.85);ctx.restore();
}
function ball(pt){
 const [x,y]=pt;
 if(!book)haze(pt,25,'#ffffe8',.53);
 ctx.beginPath();ctx.arc(x,y,9,0,7);fill(book?'#fcf5dc':'#fffef4');stroke('#161c1d',2);
 path([[x,y-4],[x+4,y-1],[x+2,y+4],[x-3,y+3],[x-4,y-2]],true);fill('#221d15')
}
function draw(t,estilo,fase,libreta){
 book=libreta;
 idx=orden.indexOf(estilo.id);
 const ancho=cnv.clientWidth;
 const targetW=Math.min(2276,Math.round(ancho*Math.max(1.55,Math.min(2,devicePixelRatio))));
 if(!targetW)return;
 if(cnv.width!==targetW){cnv.width=targetW;cnv.height=Math.round(targetW*768/1138)}
 small=ancho<560;
 const data=cases[idx];
 ctx.setTransform(cnv.width/1138,0,0,cnv.height/768,0,0);ctx.clearRect(0,0,1138,768);ctx.translate(44,44);ctx.lineCap='round';ctx.lineJoin='round';
 if(estilo.banco){
   function circulo(p,dorsal,activo,i){
     if(typeof dorsal==='number'||/^[0-9]+$/.test(dorsal))return player(p,Number(dorsal),activo);
     mark(p,21,i);fill(activo?'#f3d592':'#142223');stroke('#efcf90',2.2);
     ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';
     ctx.fillStyle=activo?'#10191b':'#fae3a7';ctx.font='500 18px E25Barlow, sans-serif';
     ctx.fillText(dorsal,p[0],p[1],36);ctx.restore()
   }
   return estilo.banco({ctx,ink,stroke,fill,mark,pitch,haze,rival,ball,arrow,mix,circulo})
 }
 const part=(u,v)=>clamp((t-u)/(v-u)),move=(u,v)=>ease(part(u,v)),P=[null,...data.side.map(pixel)],R=data.rivals.map(pixel);
 const startPos=P.slice(),go=(i,to,u,v)=>P[i]=mix(P[i],pixel(to),move(u,v)),opp=(i,to,u,v)=>R[i]=mix(R[i],pixel(to),move(u,v));
 const touch=(n,x,y)=>[P[n][0]+x,P[n][1]+y];
 let bl,ring,emphasis,watch=-1;
 // Con pelota parada se acerca el área. Las cifras permanecen derechas.
 if(fase==='abp'){
   const defiende=['zonaPura','hombre','mixta'].includes(estilo.quieta);
   ctx.save();ctx.translate(15,defiende?674:6);ctx.rotate(-PI/2);
   if(!defiende)ctx.translate(-1575,0);
   ctx.scale(1.5,1.5);pitch();ctx.restore();
   otraFase(estilo,fase,t);return;
 }
 pitch();
 if(fase && (estilo.modelo||fase!==ejemplos[idx])){otraFase(estilo,fase,t);return}
 if(idx===0){
  const a=move(.21,.56),b=move(.59,.88);
  go(5,[49,42],.09,.51);go(10,[67,24],.39,.81);go(11,[75,8],.37,.86);
  opp(5,[48.5,14.2],.13,.5);opp(6,[59,41],.49,.88);
  const pre=mix(P[3],P[10],.45),first=mix(touch(3,13,24),touch(5,-8,-27),a);
  bl=t<.555?first:t<.59?mix(first,touch(5,21,-18),part(.555,.59)):mix(touch(5,21,-18),touch(10,-21,18),b);
  if(t>.88){
   const angle=2.43-2.28*move(.88,.976);
   bl=touch(10,29*Math.cos(angle),29*Math.sin(angle));
  }
  watch=t<.42?5:-1;
  const trace=.38+.62*move(.13,.52);
  patch([P[3],P[5],P[10]],trace);
  path([P[3],P[6],P[5]]);stroke(pen(),1.9,.55,[7,9]);
  ink(P[3],P[10],.2);stroke(pen(),2.2,.59,[6,8]);
  ink(P[3],pre,0);stroke(book?'#842f17':'#ffbb8c',3,(1-move(.14,.35))*.87,[9,6]);
  arrow(P[3],P[5],move(.12,.50));arrow(P[5],P[10],move(.51,.83),false,42);
  ring=P[10];emphasis=move(.81,.995)
 }else if(idx===1){
  const r=move(.18,.85);
  go(9,[81,34],.2,.79);go(11,[78,12],.13,.75);go(10,[63,28],.23,.79);
  go(5,[57,43],.35,.85);go(8,[58,60],.31,.88);go(7,[75,64],.29,.86);
  patch([startPos[11],R[1],R[2],startPos[9],startPos[10]],.54+r*.4);
  for(const [n,to] of [[11,[78,12]],[9,[81,34]],[10,[63,28]]]){
   const orig=n===10?pixel([59,38]):startPos[n];
   arrow(orig,pixel(to),move(.03,.33),true,26,.96-.12*r)
  }
  bl=mix([R[3][0]-23,R[3][1]-13],[R[2][0]+18,R[2][1]+23],move(0,.37));
  watch=t>.32?2:3;ring=R[2];emphasis=move(.74,.98)
 }else if(idx===2){
  go(11,[46,18],.1,.75);go(7,[46,75],.1,.82);go(10,[45,46],.12,.68);go(8,[37,56],.15,.75);go(5,[37,40],.24,.67);
  go(4,[30,72],.28,.85);go(9,[56,36],.14,.78);
  bl=mix([R[2][0]-20,R[2][1]-15],[R[1][0]-22,R[1][1]+15],move(.045,.50));
  watch=t<.38?2:1;
  patch([P[6],P[10],P[8],P[2]],.27+.73*move(.18,.72));
  path([P[3],P[6],P[2],P[4]]);stroke(pen(),2,.65);
  path([P[11],P[5],P[8],P[7]]);stroke(pen(),3,.78);
  path([P[10],P[5],P[8]]);stroke(pen(),2,.7,[7,8]);
  for(const [n,to] of [[11,[46,18]],[7,[46,75]]])arrow([startPos[n][0],startPos[n][1]+(n===11?-28:28)],pixel(to),move(0,.22),true,26,.95);
  ring=P[5];emphasis=move(.74,.98)
 }else{
  const r=move(.17,.91),dest=pixel([78,20]);
  go(11,[78,20],.12,.92);go(9,[75,46],.16,.9);go(10,[53,23],.29,.94);go(7,[60,88],.22,.91);
  opp(2,[70,33],.36,.97);opp(3,[68,55],.36,.98);opp(1,[59,12],.31,.87);
  patch([pixel([65,7]),pixel([85,7]),pixel([85,30]),pixel([65,30])],.55+.4*move(.12,.42));
  arrow(startPos[11],dest,move(.045,.49),true,40,.83);
  arrow(startPos[9],pixel([75,46]),move(.14,.63),true,27,.73);
  arrow(P[5],dest,move(.12,.82),false,42);
  bl=mix(touch(5,22,-17),[dest[0]+25,dest[1]+5],r);bl[1]-=15*Math.sin(Math.PI*r);
  ring=P[11];emphasis=move(.84,1)
 }
 R.forEach((p,j)=>rival(p,j,j===watch));
 for(let i=1;i<=11;i++)player(P[i],i,data.key.includes(i));
 if(emphasis>0){
   mark(ring,36,1.35,emphasis*(idx===0||idx===3?.82:1),-.66);stroke(tint(),3.7,.97);
   mark(ring,38,1.4,emphasis*.45,-.35);stroke(tint(),1.5,.75);
 }
 ball(bl)
}



// En las demás combinaciones se usa la transición real entre las posiciones de
// las cuatro fases de la formación elegida. El tiempo de la vista no toca el reloj del juego.
function otraFase(estilo,fase,t){
 const j=jugada25(estilo,fase,t);
 const xy=([x,y])=>{
   if(fase==='abp'){
     const defiende=['zonaPura','hombre','mixta'].includes(estilo.quieta);
     return defiende?[15+3*y,674-x*1575/560]:[15+3*y,6+(560-x)*1575/560]
   }
   return [min(1028,max(22,x*1050/560)),min(658,max(22,y*2))]
 };
 const mapa=estilo.f==='4-3-3'?[1,3,6,2,4,5,8,10,11,9,7]:estilo.f==='4-4-2'?[1,3,6,2,4,11,5,8,7,10,9]:[1,3,6,2,4,5,8,11,10,7,9];
 const llegada=curva((t-.22)/.24);
 for(const z of j.zonas)patch(z.map(xy),llegada*.82);
 if(j.linea){ink(xy([j.linea,18]),xy([j.linea,322]),1);stroke(tint(),2,llegada,[6,9])}
 for(const [a,b] of j.trayectos)arrow(xy(a),xy(b),curva(t/.44),true,26,.78);
 const paso=lim((t-.38)/.56)*j.pases.length;
 let balon;
 j.pases.forEach(([u,v],i)=>{
   const a=xy(u),b=xy(v),w=lim(paso-i);
   if(w>0)arrow(a,b,lim(w*1.34),false,29,i===floor(paso)?1:.72);
   if(!i||w>0)balon=mix(a,b,w);
 });
 const equipo=j.nos.map(xy),oponentes=j.rival.map(xy);
 if(j.pares)for(const [i,k] of j.pares){
   ink(equipo[i],oponentes[k],i);stroke(tint(),3.6,.91,[6,4])
 }
 oponentes.forEach((p,i)=>rival(p,i,!!j.pares?.some(par=>par[1]===i)));
 equipo.forEach((p,i)=>player(p,mapa[i],j.apoyo.includes(i)));
 if(balon){
   const destino=equipo.find(q=>Math.hypot(q[0]-balon[0],q[1]-balon[1])<22);
   if(destino)balon=[destino[0]+(destino[0]>1000?-25:25),destino[1]-12];
   ball(balon)
 }
}

return draw;
}
// Muestras breves para la tiza y el impacto contra la madera. La tribuna es de v33.
function sonidoTiza25(signal,digital){
 let c,rasgo,golpe,voz;
 function parar(){if(voz){try{voz.stop()}catch{}voz=null}}
 signal.addEventListener('abort',parar,{once:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)parar()},{signal});
 function hacer(golpear){
   const hz=24000,b=c.createBuffer(1,Math.ceil(hz*(golpear?.39:digital?.24:1.47)),hz),a=b.getChannelData(0);
   let s=3451,medio=0,grave=0;
   for(let i=0;i<a.length;i++){
     const t=i/hz;s=(Math.imul(s,1664525)+1013904223)>>>0;
     const r=s/2147483648-1;medio+=.57*(r-medio);grave+=.12*(medio-grave);
     const raspado=sin(PI*t/.32)**4*(.46+.24*sin(42*t)+.12*sin(259*t));
     a[i]=(golpear?
       (.26*sin(2*PI*t*158)+.11*sin(2*PI*t*294)+grave)*exp(-24*t)+.48*medio*exp(-93*t):
       digital?(.19*sin(2*PI*416*t)+.04*sin(2*PI*624*t)+.06*medio)*exp(-25*t):
       ((medio-grave)*.208+.021*sin(2*PI*(1220*t+16*sin(11*t))))*raspado)*min(1,i/22,(a.length-i)/200);
   }
   return b;
 }
 return tipo=>{
   parar();
   if(!tipo||signal.aborted||document.hidden||typeof mezclaAudio==='undefined'||!mezclaAudio.activo||!mezclaAudio.efectos||typeof _ctxAudio==='undefined'||_ctxAudio?.state!=='running')return;
   c=_ctxAudio;
   const s=voz=c.createBufferSource(),g=c.createGain();
   s.buffer=tipo==='golpe'?(golpe??=hacer(true)):(rasgo??=hacer(false));
   g.gain.value=mezclaAudio.efectos/100*(tipo==='golpe'?.91:.76);
   s.connect(g);g.connect(c.destination);s.onended=()=>{s.disconnect();g.disconnect();if(voz===s)voz=null};s.start();
 };
}

// La presentación rápida de v65 sólo expone el identificador. Estos cuatro
// mapas describen sus elecciones para la vista previa. No escriben en tmp.
const modelo25={
 protagonista:{ofe:'posicional',def:'alto',tdef:'presion',tofe:'pausa'},
 vertigo:{ofe:'directo',def:'alto',tdef:'presion',tofe:'contra'},
 equilibrio:{ofe:'posicional',def:'medio',tdef:'repliegue',tofe:'pausa'},
 contra:{ofe:'directo',def:'bajo',tdef:'repliegue',tofe:'contra'}
};
function momentos25(e){
 const m=e.modelo||modelo25[e.id],puntos={};
 for(const fase of ['ofe','tdef','def','tofe']){
   puntos[fase]=posIdea(e.f,m,fase).map(p=>[5.6*p.y,3.4*(100-p.x)]);
 }
 const anchas=m.def==='alto',base=m.def==='bajo';
 const poses={};
 for(const fase of ['ofe','tdef','def','tofe']){
   const de=puntos[{ofe:'tofe',tdef:'ofe',def:'tdef',tofe:'def'}[fase]],a=puntos[fase];
   const rivales=[[539,170],[479,55],[465,128],[465,213],[481,286],[382,73],[366,165],[383,267],[281,77],[251,212],[285,296]];
   const corrimiento=fase==='ofe'?0:fase==='tdef'?24:anchas?-9:base?167:82;
   const rival=rivales.map(([x,y],i)=>{
     x-=i?corrimiento:corrimiento*.17;
     const candidatos=[[0,0],[0,31],[-23,-19],[31,2],[0,-33],[34,-27],[-40,8],[-10,53]];
     const delta=candidatos.find(([u,v])=>x+u>10&&x+u<550&&y+v>10&&y+v<330&&
        a.every(([X,Y])=>Math.hypot(X-x-u,Y-y-v)>28));
     return delta?[x+delta[0],y+delta[1]]:[x,y];
   });
   poses[fase]={de,a,rival};
 }
 return poses;
}
// En cada fase se ve la reorganización completa desde la fase inmediatamente
// anterior. Al terminar quedan marcados los espacios y el recorrido del balón.
function jugada25(e,momento,t){
 if(momento==='abp')return quieta25(e.quieta,t);
 const {a,de,rival}=e.poses[momento],modelo=e.modelo||modelo25[e.id];
 const nos=a.map(([x,y],i)=>{
   const u=curva((t-(i%4)*.022)/.36);
   return [de[i][0]*(1-u)+x*u,de[i][1]*(1-u)+y*u];
 });
 const apoyo=[],pases=[],zonas=[],trayectos=[];
 let corte,robo,perdida,linea;
 const cuatro=e.f==='4-4-2',tres=e.f==='4-3-3',nueve=tres?9:10;
 function unir(...ids){
   const pts=ids.map(i=>Array.isArray(i)?i:a[i]);apoyo.push(...ids.filter(i=>typeof i==='number'));
   for(let i=1;i<pts.length;i++)pases.push([pts[i-1],pts[i]]);
 }
 function franja(x,X,y=16,Y=324){zonas.push([[x,y],[X,y],[X,Y],[x,Y]])}
 function seguir(ids){
   for(const i of ids)if(Math.hypot(de[i][0]-a[i][0],de[i][1]-a[i][1])>40)trayectos.push([de[i],a[i]]);
 }
 if(momento==='ofe'){
   if(modelo.ofe==='posicional'){
     const ids=tres?[3,4,7,5]:[3,4,6,8];
     const [b,c,d,f]=ids;
     zonas.push([a[b],a[c],a[d]],[a[b],a[d],a[f]]);
     unir(b,c,d,b,f,d);
   }else{
     const extremo=cuatro?9:7;
     seguir([extremo,nueve]);unir(2,nueve,extremo);
     franja(405,536,178,294);
   }
 }else if(momento==='def'){
   const alto=modelo.def==='alto',bajo=modelo.def==='bajo';
   const [x,X]=alto?[348,538]:bajo?[23,211]:[201,370];
   franja(x,X);linea=alto?348:X;
   const centro=alto?[406,44]:bajo?[212,114]:[354,165];
   if(alto){
     const dos=tres?[7,10]:[8,9];
     for(const i of dos){apoyo.push(i);trayectos.push([a[i],centro])}
     unir([522,119],centro);corte=centro;
   }else{
     apoyo.push(1,2,3,4,5,6,7,8);
     seguir([1,4]);unir([centro[0]+106,211],centro,[centro[0]+32,32]);
   }
   perdida=0;
 }else if(momento==='tdef'){
   const bola=[394,147];perdida=1;
   unir([316,202],bola);
   if(modelo.tdef==='presion'){
     franja(312,434,85,213);
     const distancia=([x,y])=>Math.hypot(x-bola[0],y-bola[1]);
     const cerca=a.map((_,i)=>i).sort((i,j)=>distancia(a[i])-distancia(a[j])).slice(0,3);
     for(const i of cerca){apoyo.push(i);trayectos.push([a[i],bola])}
   }else{
     seguir([1,4,6,7,8]);franja(76,238);linea=238;
   }
   unir(bola,modelo.tdef==='presion'?[404,72]:[286,111]);
 }else{
   const salida=modelo.def==='bajo'?3:tres?7:6;
   const pos=a[salida];
   unir([pos[0]+55,pos[1]-43],salida);corte=pos;robo=1;
   if(modelo.tofe==='contra'){
     if(cuatro){
       seguir([9,10]);unir(salida,7,9,[491,286]);
       franja(351,536,192,304);
     }else{
       seguir([7,10]);unir(salida,8,10,[566,152]);
       franja(397,534,82,246);
     }
   }else{
     const b=tres?5:3,c=tres?3:5;
     zonas.push([pos,a[b],a[c]]);unir(salida,c,b);
   }
 }
 return {nos,rival,apoyo,zonas,trayectos,pases,corte,robo,perdida,linea};
}

// Ensayo sobre el campo horizontal. La ejecución de cada pelota quieta
// sigue perteneciendo al problema que ofrece el banco durante el partido.
function quieta25(id,t){
 const defendiendo=['zonaPura','mixta','hombre'].includes(id),libre=id==='tlLateral';
 const salida=libre?[380,36]:[551,10];
 const arranque=[[34,170],[336,65],[324,199],[449,95],[456,208],[422,163],[401,251],salida,[459,247],[465,152],[478,192]];
 const marca=[[547,172],[520,105],[510,146],[506,187],[517,223],[476,114],[480,217],[442,163],[423,75],[383,262],[271,144]];
 const va=arranque.map(p=>p.slice()),riv=marca.map(p=>p.slice());
 const corto=id==='cornerCorto',primero=id==='primerPalo';
 va[3]=[516,130];va[9]=[504,167];va[10]=[520,209];va[5]=[454,165];
 if(corto){va[8]=[494,48];va[3]=[485,110];riv[8]=[514,76]}
 if(libre){va[8]=[470,239];va[6]=[412,213]}
 // El rival hace las mismas carreras en los tres ensayos. Sólo cambia
 // la referencia de cada defensor, para poder comparar sin mover la cámara.
 const pares=id==='hombre'?[[1,3],[2,9],[3,10],[5,5],[6,8]]:
             id==='mixta'?[[2,9],[3,10]]:[];
 if(defendiendo){
   va[3]=[506,114];va[9]=[503,157];va[10]=[506,205];va[8]=[457,236];
   marca[1]=[532,112];marca[2]=[530,146];marca[3]=[530,194];marca[4]=[532,226];
   marca[5]=[488,85];marca[6]=[430,254];marca[7]=[464,183];
   marca.forEach((p,i)=>{riv[i]=p.slice()});
   for(const [i,j] of pares){
     const dx=i===5?24:21,dy=i===1?-10:i===6?11:-4;
     marca[i]=[arranque[j][0]+dx,arranque[j][1]+dy];
     riv[i]=[va[j][0]+dx,va[j][1]+dy];
   }
 }
 const izq=([x,y])=>defendiendo?[560-x,y]:[x,y];
 const interp=(a,b,u)=>a.map((p,i)=>izq(p.map((x,j)=>x+(b[i][j]-x)*u)));
 const u=curva((t-.1)/.48),local=defendiendo?marca:arranque,fin=defendiendo?riv:va;
 const objetivo=corto?va[8]:primero?va[3]:libre?va[9]:va[10];
 const centro=corto?[489,176]:primero?va[9]:defendiendo?[341,95]:[548,168];
 const zonas=id==='zonaPura'?[[494,84,544,137],[494,139,544,192],[494,194,544,248]]:
   id==='mixta'?[[498,83,545,130],[487,218,545,250]]:id==='hombre'?[]:
   corto?[[472,18,554,80]]:primero?[[485,99,542,152]]:libre?[[466,136,534,192]]:[[484,187,542,240]];
 return {pares,nos:interp(local,fin,u),rival:interp(defendiendo?arranque:marca,defendiendo?va:riv,u),
   pases:[[salida,objetivo],[objetivo,centro]].map(p=>p.map(izq)),
   apoyo:defendiendo?[1,2,3,4,5]:[7,corto?8:primero?3:libre?9:10],
   trayectos:local.flatMap((a,i)=>Math.hypot(a[0]-fin[i][0],a[1]-fin[i][1])>13?[[izq(a),izq(fin[i])]]:[]),
   zonas:zonas.map(([x,y,X,Y])=>[[x,y],[X,y],[X,Y],[x,Y]].map(izq))};
}

// Un mismo reloj para el apunte y la mirada. No vuelve a elegir ni reinicia
// el gesto al cambiar de soporte. El bucle se detiene al completar el dibujo.
function miradaIdea25(escena,arte,signal){
 const campo=escena.querySelector('.e25-aula'),pintar=trazoIdea25(campo);
 const sonar=sonidoTiza25(signal,false),libro=escena.querySelector('.e25-libro'),lapiz=escena.querySelector('.e25-repetir');
 const al=(n,k,f)=>n.addEventListener(k,f,{signal});
 let pagina=false,plan,fase,t=1,marca=0,raf=0,fin=0;
 const mate=arte.cuaderno.cloneNode(false);
 for(const [n,c] of [[arte.mirada,'retrato'],[arte.cuaderno,'hoja'],[mate,'mate']]){
   n.className='e25-fondo e25-'+c;n.alt='';n.draggable=false;escena.prepend(n)
 }
 const rotulo=()=>{
   const s=pagina?tr('Volver al DT','Voltar ao técnico','Back to coach'):tr('Cuaderno','Caderno','Notebook');
   libro.title=s;libro.setAttribute('aria-label',s);libro.setAttribute('aria-pressed',String(pagina));
   libro.querySelector('span').textContent=s;
   const u=reducido.matches?tr('Paso a paso','Passo a passo','Step by step'):tr('Repetir jugada','Repetir jogada','Replay move');
   lapiz.title=u;lapiz.setAttribute('aria-label',u);
   campo.setAttribute('aria-label',raf?tr('Pausar','Pausar','Pause'):t<1&&!reducido.matches?tr('Continuar','Continuar','Resume'):u);
 };
 function ver(){if(plan&&!signal.aborted)pintar(t,plan,fase,pagina)}
 function parar(){cancelAnimationFrame(raf);raf=0;marca=0;sonar(null);rotulo()}
 function paso(ahora){
   if(marca)t=min(1,t+min(110,ahora-marca)/3900);
   marca=ahora;ver();
   if(t<1)raf=requestAnimationFrame(paso);else parar()
 }
 function iniciar(){if(!raf&&!signal.aborted&&!document.hidden){raf=requestAnimationFrame(paso);rotulo()}}
 function repetir(){
   if(fin)return;
   parar();t=reducido.matches?(t===1?0:t<.55?.55:1):0;ver();
   if(!reducido.matches){sonar('tiza');iniciar()}
 }
 function pausar(){if(!fin){if(raf)parar();else if(t===1||reducido.matches)repetir();else iniciar()}}
 al(campo,'click',pausar);
 al(campo,'keydown',ev=>{if(ev.key===' '||ev.key==='Enter'){ev.preventDefault();pausar()}});
 al(lapiz,'click',repetir);
 al(libro,'click',()=>{
   if(fin)return;
   pagina=!pagina;
   escena.classList.toggle('e25-papel',pagina);rotulo();ver();
 });
 al(reducido,'change',()=>{parar();t=1;ver()});
 let reanudar=false;
 al(document,'visibilitychange',()=>{
   if(document.hidden){reanudar=!!raf;parar()}
   else if(reanudar&&!reducido.matches&&t<1&&!fin)iniciar()
 });
 const tam=new ResizeObserver(ver);tam.observe(campo);
 signal.addEventListener('abort',()=>{parar();clearTimeout(fin);tam.disconnect();campo.width=campo.height=1},{once:true});
 document.fonts.ready.then(ver);
 rotulo();
 return {
   ver(e,k){
     if(!e||fin)return;
     parar();plan=e;fase=k;t=reducido.matches?1:0;ver();
     if(!reducido.matches){sonar('tiza');iniciar()}
   },
   sellar(f){
     if(fin)return;
     parar();t=1;ver();sonar('golpe');escena.dataset.fase='sellada';
     fin=setTimeout(f,reducido.matches?0:620)
   },
   silenciar:()=>sonar(null)
 }
}

// Adaptador de v65. La vista previa nunca elige. Cada decisión se delega
// exactamente una vez al control original del juego, incluso si v65 lo repinta.
// Sólo en esta sesión. No altera probabilidades ni escribe en la partida.
const ensayosBanco25=new WeakMap();
(function ideaPintada25(){
 const root=document.getElementById('s-idea');if(!root)return;
 const ficha={
   protagonista:[['Posesión','Posse','Possession'],['Liberá al 10','Solte o 10','Free the 10']],
   vertigo:[['Presión alta','Pressão alta','High press'],['Forzá el error','Force o erro','Force a mistake']],
   equilibrio:[['Bloque medio','Bloco médio','Mid block'],['Cerrá el medio','Feche o meio','Protect the middle']],
   contra:[['Contra','Contra','Counter'],['Atacá el espacio','Ataque o espaço','Attack the space']]
 };
 const q=s=>root.querySelector(s);
 let actual,esperando,fallo;
 const fuente=()=>encendido&&root.matches('.on.v65-rapida')&&typeof S!=='undefined'&&S.candidatura&&q('.v65-estilos');
 function datos(panel){
   const estilos=[...panel.querySelectorAll('.v65-grid .v65-est')].map(b=>{
     const id=/elegirEstilo65\('([^']+)'\)/.exec(b.getAttribute('onclick'))?.[1];
     const f=b.querySelector('.v65-f')?.textContent.trim();
     const barra=b.querySelector('.v65-barra');
     if(!ficha[id]||!barra||!ONCE[f])return null;
     const pct=parseFloat(b.querySelector('em')?.textContent),pide=parseFloat(barra.querySelector('s')?.style.left);
     if(!Number.isFinite(pct)||!Number.isFinite(pide))return null;
     const [titulo,verbo]=ficha[id];
     // El umbral procede de la oferta. La distancia sólo matiza la actuación.
     const aceptacion=barra.classList.contains('no')?-1:pct-pide<12||pct<56?0:1;
     return {b,id,f,pct,pide,aceptacion,titulo:tr(...titulo),verbo:tr(...verbo),poses:momentos25({id,f})};
   });
   const enviar=panel.querySelector('.v43-nav button:not(.sec)'),manual=panel.querySelector('.v43-nav .sec');
   const o=S.ofertas?.[S.candidatura.i];
   if(estilos.length!==4||estilos.some(e=>!e)||!o||!enviar||!manual)return;
   return {estilos,enviar,manual,o};
 }
 function montar(panel,d,arte){
   const vida=new AbortController(),signal=vida.signal;
   const escena=document.createElement('div');
   escena.className='e25-idea';escena.dataset.fase='elegir';
   const identidad=identidad25(d.o.club,d.o.div);
   marcarClub25(escena,identidad);
   escena.setAttribute('role','region');escena.setAttribute('aria-label',tr('Tu idea táctica','Sua ideia tática','Your tactics'));
   const al=(n,k,f)=>n.addEventListener(k,f,{signal});
   function crear(p,tag,clase,txt){
     const n=document.createElement(tag);n.className=clase;
     if(txt)n.textContent=txt;if(tag==='button')n.type='button';p.append(n);return n;
   }
   const plano=crear(escena,'canvas','e25-aula');
   const porque=S.candidatura?.porque?.trim();
   if(porque){
     const dato=voz25(porque,d.o.club,'directiva',{});
     const nota=balanceVoz25(escena,dato.cita||tr('La directiva','A diretoria','The board'),dato.final);
     const cerrar=crear(nota,'button','', '×');cerrar.setAttribute('aria-label',tr('Cerrar','Fechar','Close'));
     al(cerrar,'click',()=>nota.remove());
     const timer=setTimeout(()=>nota.remove(),7800);signal.addEventListener('abort',()=>clearTimeout(timer),{once:true});
     al(escena,'pointerdown',e=>{if(!nota.contains(e.target))nota.remove()});
   }
   plano.dataset.camiseta=identidad.primario;
   plano.dataset.vivo=identidad.secundario;
   plano.setAttribute('role','button');plano.tabIndex=0;
   const tabla=crear(escena,'div','e25-tabla');
   escena.dataset.sala=arte.analisis?'analisis':'vestuario';
   const firma=crear(tabla,'div','e25-club-idea');
   firma.title=identidad.formativas?identidad.sede:identidad.estadio;
   firma.insertAdjacentHTML('beforeend',escudo(d.o.club,40));
   crear(firma,'span','',d.o.club.n);
   const sistema=crear(firma,'strong','');
   const decir=crear(tabla,'div','e25-consigna');decir.setAttribute('role','status');
   const grupo=crear(tabla,'div','e25-ideas');
   grupo.setAttribute('role','group');grupo.setAttribute('aria-label',tr('Estilos','Estilos','Styles'));
   const botones=d.estilos.map(e=>{
     const b=crear(grupo,'button','e25-estilo');b.dataset.id=e.id;
     b.setAttribute('aria-label',e.titulo+' · '+e.f+' · '+e.verbo);
     crear(b,'span','',e.titulo);return b;
   });
   const fases=crear(escena,'div','e25-momentos');
   fases.setAttribute('role','group');fases.setAttribute('aria-label',tr('Momentos del juego','Momentos do jogo','Phases of play'));
   const pasos={ofe:3,tdef:4,def:1,tofe:2};
   const momentos=[['ofe','Con pelota','Com bola','In possession'],['tdef','Pérdida','Perda','Loss'],
     ['def','Sin pelota','Sem bola','Defending'],['tofe','Recuperación','Recuperação','Recovery'],['abp','Pelota parada','Bola parada','Set pieces']].map(([fase,...etiqueta])=>{
       const b=crear(fases,'button','e25-momento');
       b.setAttribute('aria-label',tr(...etiqueta));
       const iconos={abp:'M5 22V2L19 6L5 10M2 22H22M5 16Q11 16 11 22',
         ofe:'M8 12a4 4 0 1 1 8 0 4 4 0 1 1-8 0M2 12a10 10 0 1 1 20 0 10 10 0 1 1-20 0',
         tdef:'M19 12H5 M11 6 5 12 11 18M22 7v10',
         def:'M4 5V16L12 21 20 16V5L12 3Z M8 9h8M8 13h8',
         tofe:'M5 12H19 M13 6 19 12 13 18M2 7v10'
       };
       b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+iconos[fase]+'"/></svg>';
       crear(b,'span','',tr(...etiqueta));
       b.dataset.fase=fase;b.setAttribute('aria-pressed','false');return b;
     });
   const pie=crear(escena,'div','e25-pie');
   const libro=crear(escena,'button','e25-libro');
   const repetir=crear(escena,'button','e25-repetir');
   function icono(b,ruta,etiqueta){
     b.innerHTML='<svg aria-hidden="true" viewBox="0 0 28 26"><path d="'+ruta+'"/></svg>';
     if(etiqueta)crear(b,'span','',etiqueta)
   }
   icono(libro,'M14 6Q9 2 2 4v17q7-2 12 1 5-3 12-1V4q-7-2-12 2v16M6 9l4 .6M6 13l4 .6m8-4 4-.6m-4 4.6 4-.6',' ');
   icono(repetir,'M6 7a10 10 0 1 1-1.2 10M6 2v6h6');
   const riesgos=crear(pie,'button','e25-riesgos',tr('Riesgos','Riscos','Risks'));
   riesgos.setAttribute('aria-label',tr('Ver riesgos','Ver riscos','View risks'));
   riesgos.title=riesgos.getAttribute('aria-label');
   const enviar=crear(pie,'button','e25-entregar',tr('Confirmar','Confirmar','Confirm'));
   const ajuste=crear(pie,'button','e25-ajustar',tr('Ajustar','Ajustar','Adjust'));
   ajuste.title=d.manual.textContent.trim();ajuste.setAttribute('aria-label',ajuste.title);
   icono(ajuste,'M2 6h22M2 13h22M2 20h22M9 3v6m8 1v6M8 17v6');
   icono(riesgos,'M14 3 26 23H2ZM14 10v5m0 4v.4');
   const audio=crear(escena,'button','e25-oir');audio.dataset.audioActivar='';
   audio.textContent=mezclaAudio.activo?tr('Silenciar','Silenciar','Mute'):tr('Activar sonido','Ativar som','Enable sound');
   audio.setAttribute('aria-pressed',String(mezclaAudio.activo));
   const mas=crear(escena,'dialog','e25-notas');
   const titulo=crear(mas,'h2','');titulo.id='e25-titulo-riesgo';mas.setAttribute('aria-labelledby',titulo.id);
   const texto=crear(mas,'p',''),num=crear(mas,'strong',''),precio=crear(mas,'p',''),linea=crear(mas,'p','');
   const cerrar=crear(mas,'button','',tr('Volver a la pizarra','Voltar ao quadro','Back to board'));
   const lectura={
     protagonista:tr('El rival tapa al 10. El 3 se apoya en el 5 para encontrarlo por dentro.','O rival fecha a linha para o 10. O 3 usa o 5 para encontrá-lo por dentro.','The lane to the 10 is blocked. The 3 plays through the 5 to find him inside.'),
     vertigo:tr('El 9 aprieta al zaguero. El 11 y el 10 le cierran las dos salidas cortas.','O 9 pressiona o zagueiro. O 11 e o 10 fecham as duas saídas curtas.','The 9 presses the centre-back. The 11 and the 10 close both short options.'),
     equilibrio:tr('Los volantes se juntan delante de los zagueros. Sin pase por dentro, el rival sale por la banda.','Os volantes se aproximam dos zagueiros. Sem passe por dentro, o adversário sai pela lateral.','The midfield stays close to the back line. With the middle blocked, the opposition plays wide.'),
     contra:tr('El 5 recupera y busca la espalda del lateral. El 11 pica y el 9 acompaña por dentro.','O 5 recupera e lança nas costas do lateral. O 11 dispara e o 9 acompanha por dentro.','The 5 wins it and plays behind the full-back. The 11 breaks away and the 9 goes through the middle.')
   };
   const riesgo={
     protagonista:tr('Si saltean la presión, queda espacio a tu espalda.','Se superarem a pressão, há espaço nas costas.','If they beat the press, there is space behind you.'),
     vertigo:tr('Si el rival supera la primera presión, queda espacio detrás de los volantes.','Se o rival sair da pressão, há espaço atrás dos meias.','If they beat the press, there is space behind the midfield.'),
     equilibrio:tr('Les das tiempo para ordenarse y espacio por las bandas.','Eles têm tempo para se organizar e espaço pelos lados.','They have time to regroup and room out wide.'),
     contra:tr('Recuperás lejos del arco rival y podés quedar encerrado.','Você recupera longe do gol e pode ficar preso.','You win it far from goal and can get pinned back.')
   };
   const riesgosPorFase={
     posicional:['Una pérdida en la salida deja al rival de frente al arco.','Uma perda na saída deixa o adversário de frente para o gol.','Losing it in the build-up gives them a clear run at goal.'],
     directo:['Si perdés la segunda pelota, volvés a defender.','Se perder a segunda bola, volta a defender.','Lose the second ball and you’re defending again.'],
     alto:['Un pase largo puede dejar a los zagueros corriendo hacia su arco.','Um passe longo pode deixar os zagueiros correndo para trás.','A long pass can turn the centre-backs towards their own goal.'],
     medio:['Dejás libre la banda para que el rival avance.','Você deixa o corredor livre para o rival avançar.','They have space to advance down the wings.'],
     bajo:['Protegés el área, pero les das tiempo para rematar de afuera.','Você protege a área, mas dá tempo para chutes de longe.','You protect the box but concede time for long shots.'],
     presion:['Si salen del primer encierro, quedan pocos para cubrir.','Se escaparem da primeira pressão, sobra pouca cobertura.','Beat the first press and there is little cover.'],
     repliegue:['Mientras volvés, el rival gana metros sin oposición.','Enquanto você recua, o adversário avança livre.','While you drop back, they gain ground unopposed.'],
     pausa:['Con el pase de seguridad, les das tiempo para ordenarse.','O passe seguro dá tempo para eles se organizarem.','The safe pass buys them time to regroup.'],
     contra:['Si cortan ese primer pase, tu equipo queda partido.','Se cortarem o primeiro passe, o time fica partido.','If they intercept the first pass, your team is split.']
   };
   let marcado=d.estilos.find(e=>e.b.getAttribute('aria-pressed')==='true'),vista,orden=false,volver,espera;
   document.body.append(escena);
   let sala;
   try{sala=miradaIdea25(escena,arte,signal)}catch(err){vida.abort();escena.remove();throw err}
   function soltar(){clearTimeout(espera);clearTimeout(volver)}
   let fase=null,fija=null;
   // La fila de estilos se convierte en las consignas de un momento.
   const cortas={
     posicional:['Posicional','Posicional','Positional'],directo:['Directo','Direto','Direct'],
     alto:['Alto','Alto','High'],medio:['Medio','Médio','Mid'],bajo:['Bajo','Baixo','Low'],
     presion:['Presionar','Pressionar','Press'],repliegue:['Replegar','Recuar','Drop'],
     pausa:['Asegurar','Manter','Keep'],contra:['Contraatacar','Contra-atacar','Counter'],
     primerPalo:['1.er palo','1ª trave','Near post'],segundoPaloAlto:['2.º palo','2ª trave','Far post'],
     cornerCorto:['Corto','Curto','Short'],tlLateral:['Libre lateral','Falta lateral','Wide free kick'],
     zonaPura:['Zona','Zona','Zonal'],hombre:['Al hombre','Individual','Man'],mixta:['Mixta','Mista','Mixed']
   };
   const indicaciones={
     posicional:['Formá triángulos por dentro','Triângulos por dentro','Build inside triangles'],
     directo:['Buscá al 9 y llegá al rebote','Busque o 9 e a sobra','Find the 9 and the second ball'],
     alto:['Saltá al pase lateral','Pressione no passe lateral','Press the sideways pass'],
     medio:['Tapá al pivote rival','Feche o volante','Screen their pivot'],
     bajo:['Cerrá el área y protegé el rebote','Proteja a área e a sobra','Guard the box and second ball'],
     presion:['El más cerca salta, el resto cierra','Um pressiona, os outros cobrem','Nearest presses, others cover'],
     repliegue:['Frená el avance y juntá líneas','Atrase e compacte','Delay and get compact'],
     pausa:['Primer pase al apoyo libre','Passe para o apoio livre','Find the free support'],
     contra:['Atacá la espalda del lateral','Ataque atrás do lateral','Run behind their fullback']
   };
   const quieta={
     primerPalo:['Peiná en el primero','Desvie na primeira','Flick at the near post'],
     segundoPaloAlto:['Atacá el segundo palo','Ataque a segunda trave','Attack the far post'],
     cornerCorto:['Dos contra uno en la esquina','Dois contra um no canto','Overload the corner'],
     tlLateral:['Cruzá detrás de la línea','Cruze atrás da linha','Cross behind the line'],
     zonaPura:['Protegé tu zona','Proteja sua zona','Hold your zone'],
     mixta:['Dos al hombre, resto en zona','Dois no homem, resto em zona','Mark two, protect space'],
     hombre:['Seguí a tu marca','Acompanhe o seu homem','Track your runner']
   };
   const filas={ofe:['posicional','directo'],def:['alto','medio','bajo'],tdef:['presion','repliegue'],tofe:['pausa','contra'],
     favor:['primerPalo','segundoPaloAlto','cornerCorto','tlLateral'],contra:['zonaPura','hombre','mixta']};
   const ensayo={favor:'primerPalo',contra:'mixta'};
   let lado='favor';const practicado={};
   const botonera=crear(tabla,'div','e25-ideas e25-ordenes');
   botonera.hidden=true;botonera.setAttribute('role','group');
   const actualM=e=>e.modelo||modelo25[e.id];
   const ensayoActual=()=>SOLUCIONES_PARADA.find(s=>s.id===ensayo[lado]);
   function consignas(){
     grupo.hidden=!!fija;botonera.hidden=!fija;botonera.replaceChildren();
     if(!fija)return;
     const e=marcado||vista||d.estilos[0],abp=fija==='abp';
     botonera.setAttribute('aria-label',abp?tr('Ensayo','Ensaio','Rehearsal'):L(MOMENTO[fija].n));
     const hacer=(txt,fn)=>{const b=crear(botonera,'button','e25-estilo',txt);b.onclick=()=>{if(!orden&&actualPanel()){soltar();fn()}};return b};
     hacer('‹ '+tr('Estilos','Estilos','Styles'),()=>{fija=null;mostrar(e,null);consignas();botones[d.estilos.indexOf(e)]?.focus()});
     if(abp)hacer(lado==='favor'?tr('A favor ⇄','A favor ⇄','For ⇄'):tr('En contra ⇄','Contra ⇄','Against ⇄'),()=>{
       lado=lado==='favor'?'contra':'favor';fase=null;mostrar(e,fija);consignas();
     });
     for(const id of filas[abp?lado:fija]){
       const b=hacer(tr(...cortas[id]),()=>{
         if(abp){ensayo[lado]=id;practicado[lado]=id}
         else {
           if(marcado!==e)botones[d.estilos.indexOf(e)].click();
           if(marcado!==e)return;
           const op=q('#v14-ctl button[onclick="v14Momento(\''+fija+'\',\''+id+'\')"]');
           if(!op){ajuste.click();return}
           op.click();
           e.modelo={...tmp.m};e.poses=momentos25(e);
           const c=S.candidatura;
           e.pct=Math.round(100*encajeADN(e.modelo,tmp.arq,c.compromiso,d.o.club,d.o.div,c.porque).v);
           e.aceptacion=e.pct<e.pide?-1:e.pct-e.pide<12||e.pct<56?0:1;
         }
         fase=null;mostrar(e,fija);consignas();botonera.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
       });
       b.dataset.orden=id;b.setAttribute('aria-pressed',String(id===(abp?ensayo[lado]:actualM(e)[fija])));
     }
   }

   function mostrar(e,k=fija){
     if(orden||signal.aborted)return;
     if(vista!==e||fase!==k){
       vista=e;fase=k;
       sistema.textContent=e?.f||'';
       if(e)e.quieta=ensayo[lado];
       decir.textContent=k==='abp'?tr(...quieta[ensayo[lado]]):k?tr(...indicaciones[actualM(e)[k]]):e?.modelo?tr(...indicaciones[e.modelo.ofe]):e?.verbo||tr('¿Cómo jugamos?','Como vamos jogar?','How do we play?');
       escena.dataset.dibujo=e?.id||'base';escena.dataset.respuesta=e?['reserva','duda','asiente'][e.aceptacion+1]:'';
       escena.dataset.momento=k||'';
       for(const m of momentos)m.setAttribute('aria-pressed',String(k===m.dataset.fase));
       sala.ver(e||null,k||(e?.modelo?'ofe':null));
       if(!reducido.matches)decir.animate?.([{opacity:.08},{opacity:1}],{duration:410});
     }
     for(const [i,b] of botones.entries()){
       b.setAttribute('aria-pressed',String(d.estilos[i]===marcado));
       b.classList.toggle('e25-ensayo',d.estilos[i]===e);
     }
     escena.dataset.elegido=marcado?.id||'';
     ajuste.title=fija&&fija!=='abp'&&marcado?tr('Ajustar','Ajustar','Adjust')+' · '+L(opMomento(fija,actualM(marcado)[fija]).n):d.manual.textContent.trim();
     ajuste.setAttribute('aria-label',ajuste.title);
     riesgos.disabled=!e;enviar.disabled=d.enviar.disabled||!marcado;
   }
   function explorar(e,demora){
     soltar();if(mas.open||orden)return;
     espera=setTimeout(()=>mostrar(e),demora);
   }
   const actualPanel=()=>fuente()===panel&&!signal.aborted;
   for(const [i,b] of momentos.entries()){
     const examinar=()=>{
       soltar();if(orden||mas.open)return;
       fija=fija===b.dataset.fase?null:b.dataset.fase;
       mostrar(marcado||vista||d.estilos[0],fija);consignas();
     };
     al(b,'click',examinar);
     al(b,'pointerenter',ev=>{
       if(fija||ev.pointerType==='touch'||orden||mas.open)return;
       soltar();espera=setTimeout(()=>mostrar(marcado||vista||d.estilos[0],b.dataset.fase),150);
     });
     al(b,'pointerleave',()=>{clearTimeout(espera);if(!fija&&!orden)mostrar(marcado||vista,null)});
     al(b,'keydown',ev=>{
       const n={ArrowRight:1,ArrowLeft:-1}[ev.key];
       if(n){ev.preventDefault();const sig=momentos[(i+n+momentos.length)%momentos.length];sig.focus();sig.click()}
     });
   }
   al(fases,'pointerleave',ev=>{
     if(ev.pointerType!=='touch'&&fase!==fija)volver=setTimeout(()=>mostrar(marcado||vista||d.estilos[0]),130);
   });
   for(const [i,b] of botones.entries()){
     const e=d.estilos[i];
     al(b,'pointerenter',ev=>{if(ev.pointerType!=='touch')explorar(e,48)});
     al(b,'pointerleave',ev=>{if(ev.pointerType!=='touch')clearTimeout(espera)});
     al(b,'focus',()=>explorar(e,0));
     al(b,'keydown',ev=>{
       const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[ev.key];
       if(!k||ev.altKey||ev.metaKey||ev.ctrlKey)return;
       ev.preventDefault();botones[(i+k+4)%4].focus();
     });
     al(b,'click',()=>{
       soltar();if(orden||!actualPanel())return;
       if(marcado===e)fija=null;
       if(marcado!==e){
         e.b.click();
         const nuevo=fuente(),info=nuevo&&datos(nuevo);
         if(!info||info.enviar.disabled||info.estilos[i].b.getAttribute('aria-pressed')!=='true')return;
         panel=nuevo;d.enviar=info.enviar;d.manual=info.manual;
         d.estilos.forEach((s,j)=>{Object.assign(s,info.estilos[j]);delete s.modelo});
         marcado=e;
       }
       mostrar(e);
       if(!reducido.matches)b.animate?.([{opacity:.54},{opacity:1}],{duration:440});
     });
   }
   al(grupo,'pointerleave',()=>{clearTimeout(espera);if(marcado&&vista!==marcado)volver=setTimeout(()=>mostrar(marcado),160)});
   for(const n of [enviar,riesgos,ajuste])for(const k of ['focus','pointerenter'])al(n,k,()=>{
     soltar();if(marcado&&(vista!==marcado||fase!==fija))mostrar(marcado);
   });
   al(audio,'click',()=>{activarAudio();if(!mezclaAudio.activo)sala.silenciar()});
   al(riesgos,'click',()=>{
     const e=marcado||vista;
     if(!e||orden||!actualPanel())return;
     soltar();
     if(fija==='abp'){
       const s=ensayoActual();titulo.textContent=tr(...s.t);texto.textContent=tr(...s.si);
       num.textContent=tr('Riesgo','Risco','Risk');precio.textContent=tr(...s.no);
       linea.textContent=tr('Ensayo. La orden se decide en el banco.','Ensaio. Decida no banco.','Rehearsal. Decide on the bench.');mas.showModal();return
     }
     const accion=fija&&actualM(e)[fija],detalle=accion&&opMomento(fija,accion);
     titulo.textContent=(detalle?L(detalle.n):e.modelo?tr('Tu modelo','Seu modelo','Your plan'):e.titulo)+' · '+e.f;
     texto.textContent=detalle?L(detalle.d):e.modelo?MOMENTOS.map(m=>L(opMomento(m.id,e.modelo[m.id]).n)).join(' · '):lectura[e.id];
     num.textContent=d.o.club.n+' · '+e.pct+'% '+tr('de encaje','de encaixe','fit');
     precio.textContent=e.pide?tr('El club pide un ','O clube pede ','The club wants ')+e.pide+'%.':tr('El club acepta cualquier idea.','O clube aceita qualquer ideia.','The club accepts any style.');
     linea.textContent=detalle?tr(...riesgosPorFase[accion]):e.modelo?(contradicciones(e.modelo).map(v=>L(v))[0]||tr(...riesgosPorFase[e.modelo.def])):riesgo[e.id];mas.showModal();
   });
   al(cerrar,'click',()=>mas.close());
   al(mas,'click',ev=>{if(ev.target===mas){const r=mas.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)mas.close()}});
   al(ajuste,'click',()=>{
     if(orden||!actualPanel())return;
     const paso=marcado&&pasos[fija];
     d.manual.click();
     if(paso)q('.v43-pasos li:nth-child('+(paso+1)+') button')?.click();
   });
   al(enviar,'click',()=>{
     if(orden||!marcado||!actualPanel()||d.enviar.disabled)return;
     soltar();mostrar(marcado,fase);orden=true;escena.dataset.fase='golpe';
     botonera.hidden=true;decir.textContent=tr('Tu idea','Sua ideia','Your idea');
     for(const b of [...botones,...momentos,riesgos,enviar,ajuste])b.disabled=true;
     sala.sellar(()=>{
       if(!actualPanel()||d.enviar.disabled)return;
       d.enviar.click();
       if(S.candidatura?.aprobada)ensayosBanco25.set(S,{club:d.o.club.n,div:d.o.div,...practicado});
     });
   });
   mostrar(marcado||d.estilos[0]);
   root.setAttribute('data-e25-idea','');
   return {panel:()=>panel,salir(){soltar();vida.abort();if(mas.open)mas.close();escena.remove();root.removeAttribute('data-e25-idea')}};
 }
 async function revisar(){
   const panel=fuente();
   if(actual&&actual.panel()!==panel){actual.salir();actual=null}
   if(!panel||actual||esperando||fallo===panel)return;
   const d=datos(panel);if(!d)return;
   esperando=true;
   const c=d.o.club,arte={analisis:(c.nivHist??c.niv??3)>=4},tam=tamano25();
   const fundido=reducido.matches?null:root.animate?.([{opacity:0},{opacity:0,offset:.75},{opacity:1}],620);
   try{
     await Promise.all([hoja(),...['mirada','cuaderno'].map(async k=>{
       const im=new Image();im.decoding='async';
       im.src=arte25('idea-'+k,tam);await im.decode();
       arte[k]=im;
     })]);
     if(fuente()===panel)actual=montar(panel,d,arte);
   }catch(err){fallo=panel;console.warn('La pizarra sigue en modo clásico.',err)}
   finally{fundido?.cancel();esperando=false;if(fuente()!==panel)revisar()}
 }
 const vigilar=new MutationObserver(revisar);
 vigilar.observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 vigilar.observe(portada,{subtree:true,attributes:true,attributeFilter:['aria-checked']});
 revisar();
})();

// Frases visuales, por movimiento y nunca por su puntuación. Se prioriza
// cualquier texto breve que venga del motor. El original queda en el detalle.
function frasesBanco25(X,opciones,relato){
 const s=X.sit,es=tr('es','pt','en')==='es';
 const base={
 salida:['Dos puntas contra nuestros dos zagueros.','El 5 entre centrales','Largo al 9','Salgamos por abajo'],
 bajo:['Nos cerraron el medio.','Cambio de frente','Centro al 9','Filtrala por dentro'],
 alta:['Hay espacio detrás de su defensa.','Pase al espacio','Tocá para atraer','Bajá a recibir'],
 banda:['Nuestro lateral está dos contra uno.','Que baje el extremo','Todos a la banda','Aguantá solo'],
 diez:['El 10 recibe y gira solo.','Achiquen y cierren','Seguilo a todos lados','Todos al área'],
 contra:['Cada pérdida nos deja tres contra dos.','Quedan tres atrás','Cortá la contra','Vuelvan más rápido'],
 pelotazo:['El 9 de ellos baja todo.','Anticipá al 9','Apretá al lanzador','Retrocedan juntos'],
 medio:['Somos dos contra tres en el medio.','Extremo por dentro','Que baje el 9','Corran los dos'],
 mano:['Nuestro extremo gana cada duelo.','Atraé y cambiá','Buscalo siempre','Cerrate por dentro'],
 ventaja:['Ganamos por uno. Quedan quince.','Tenela en campo rival','Atrás y de contra','Busquemos el segundo'],
 cinco:['Tres zagueros y dos carrileros.','Abran para el interior','Centros al área','Dos puntas arriba'],
 presion:['Siempre llegamos tarde a la presión.','Salten al lateral','Hombre a hombre','Sólo va el 9']
 };
 const voces={
  cincoCentrales:'El 5 entre centrales',cincoCostado:'El 5 al costado',lateralQueda:'Quedate de tercero',arqueroTercero:'Sumá al arquero',interiorBaja:'Bajá con el 5',lateralAdentro:'Lateral por dentro',conduccion:'Conducí hasta atraer',tercerHombre:'Buscá al tercero',pared:'Hacé la pared',atraerSaltar:'Atraé y soltá',cambioFrente:'Cambio de frente',paseInterior:'Buscá entre líneas',largo9:'Largo al 9',largoExtremo:'Largo al extremo',espalda:'Buscá la espalda',rotacion:'Roten por banda',saqueCorto:'Sacá en corto',alternar:'Alterná corto y largo',
  trampaBanda:'Salten al lateral',trampaCinco:'Salten al 5',trampaArquero:'Forzá el pase atrás',hombreAHombre:'Hombre a hombre',saltoLateral:'Saltá al carrilero',trampaCentral:'Encierren por dentro',esperarGatillo:'Esperen el error',soloSaque:'Sólo en el saque',ganarSegunda:'Ganá la segunda',dosAlExtremo:'Dos al extremo',
  achicar:'Adelanten la línea',bascular:'Todos hacia la pelota',ayudaExtremo:'Ayudá al lateral',volanteLinea5:'Línea de cinco',centralSalta:'Que salte el central',marcaCrack:'Marca personal',lineaAdelantada:'Tiren el offside',zonaArea:'En zona atrás',cerrarCarril:'Cierren por dentro',doblarExtremo:'Doblen al extremo',temporizar:'Aguantá de pie',faltaTactica:'Cortá lejos del área',
  triangulo:'Triangulen en banda',doblaFuera:'Pasá por fuera',extremoAdentro:'Cerrate, lateral afuera',sobrecarga:'Junten por un lado',pausa:'Volvé a empezar',interiorCarril:'Abrite entre líneas',rompeLinea:'Filtrala al 9',nueveBaja:'Arrastrá al central',lateralDentro:'Pasá por dentro',
  atrasFondo:'Pase atrás',segundoPalo:'Al segundo palo',primerPalo:'Al primer palo',ocupar:'Ocupen el área',temprano:'Centro de tres cuartos',filtrado:'Filtrala al hueco',rupturaLejano:'Picá del otro lado',nueveDescarga:'Descargá de espaldas',mediaDistancia:'Probá de lejos',recorte:'Recortá y pegale',unoContraUno:'Encará por afuera',segundaLinea:'Lleguen desde atrás',dosPuntas:'Crucen los puntas',
  verticalYa:'Vertical ya',conduce:'Salí conduciendo',ladoDebilT:'Atacá el lado débil',rematar:'Pegale ya',seguridad:'Pase seguro',pausaT:'Pausa y orden',faltaRecibida:'Protegé la pelota',
  contrapresion:'Tres a la pelota',taparPase:'Tapá el primer pase',faltaTac:'Cortá la contra',repliegue:'Todos atrás',temporizarT:'Retrocedé sin entrar',cerrarCentro:'Mandalo afuera',
  segundoPaloAlto:'Al más alto',bloqueos:'Liberen al cabeceador',cornerCorto:'Córner corto',bordeArea:'Al borde del área',tlLateral:'Entre arquero y defensa',tlFrontal:'Directo al arco',remateFrontal:'Corta y remate',lateralLargo:'Lateral al área',lateralCorto:'Lateral corto',saqueArco:'Leé la presión',tresAtras:'Quedan tres atrás',zonaPura:'Marquen en zona',mixta:'Marca mixta',hombre:'Hombre a hombre',hombrePrimerPalo:'Uno al primer palo',dejarArriba:'Dejen uno arriba',barrera:'Armen la barrera'
 };
 const texto=v=>Array.isArray(v)?tr(...v):v;
 const breve=(v,n)=>{const a=String(v||'').trim().split(/\s+/);return a.length<=n?a.join(' '):a.slice(0,n).join(' ').replace(/[,;:]$/,'')+'…'};
 // Una observación y no la solución. El relato completo sigue en la libreta.
 const mirada={
  'gen-progresion':[
   'Nos sobra uno en la banda.','Su lateral quedó mano a mano.','Su lateral sigue al extremo por dentro.','Se volcaron todos a un costado.',
   'Están atrás, sin dejar huecos.','Queda un hueco entre líneas.','El 9 recibe con marca encima.','El central sigue al 9 a todos lados.',
   'Nadie sale al que conduce.','Están mirando sólo al que recibe.','Su extremo persigue a nuestro lateral.','Por dentro somos cuatro contra tres.',
   'Los cinco se volcaron a una banda.','Nos cerraron todas las salidas.'],
  'gen-finalizacion':[
   'Defienden mirando su arco.','Nos taparon el primer palo.','El arquero sale a todo.','La defensa quedó arriba y desordenada.',
   'Hay espacio entre central y lateral.','Marcan al hombre en la medialuna.','Quedó libre la medialuna.','Le dejan el perfil bueno al extremo.',
   'Todos miran hacia la otra banda.','Sólo marcan a quienes ya entraron.','Los centrales persiguen a los puntas.','Llegamos cuatro contra una defensa en zona.'],
  'gen-recuperar':[
   '¡Nuestra! Su defensa quedó arriba.','¡Nuestra! Tiene campo por delante.','¡Nuestra! Están todos de este lado.','¡La ganamos cerca del área rival!',
   '¡Nuestra! Nos rodearon, sin pase adelante.','¡Nuestra! Ellos ya están ordenados.','¡Nuestra! Vuelven a presionar.','La recuperamos atrás. Ellos ya volvieron.'],
  'gen-perder':[
   '¡Perdimos! Hay tres cerca.','Su contra depende de un pase vertical.','Se escapa el más rápido.','Nos vienen tres contra dos.',
   '¡Perdimos! No tenemos a nadie cerca.','¡Perdimos! Atrás nos falta uno.','El que conduce va directo al arco.','La perdimos arriba. Atrás quedamos justos.'],
  'gen-parada':[
   'Córner nuestro. Tenemos al más alto.','Córner. El del primer palo es bajo.','Córner. Ganan arriba y marcan al hombre.','Córner. Ganan arriba y defienden en zona.',
   'Córner. Despejan corto y dejan la medialuna.','Tiro libre lateral. Su arquero sale mal.','Tiro libre frontal. Tenemos buena pegada.','Lateral cerca del área. Tenemos buen sacador.',
   'Lateral nuestro. Queremos tenerla.','Sacamos de arco.','Córner nuestro. Dejaron dos arriba.','Córner en contra. Son peligrosos en carrera.',
   'Córner en contra. Tienen buenos cabeceadores.','Córner. Siempre atacan el primer palo.','Tiro libre frontal para ellos.','Tiro libre lateral. Su lanzador es impreciso.']
 };
 const auxiliar=base[s.id];
 const explicacion=(relato||'').trim();
 function leer(){
   if(auxiliar)return auxiliar[0];
   const a=s.A;
   if(s.id==='gen-salida')return 'En la salida, '+a.n+' contra '+a.cb+'.';
   if(s.id==='gen-presion')return 'Salen con '+a.cb+' centrales y '+(a.piv===2?'doble 5.':'un 5.');
   if(s.id==='gen-defensa')return a.por==='banda'?(a.centros?'Nos llueven centros por la derecha.':'Nos atacan por la derecha.'):'Nos reciben entre líneas.';
   return mirada[s.id]?.[a?.caso]
 }
 const inicial=texto(s.aviso)||(es&&leer())||explicacion.split(/[.:]/)[0];
 const vocesOp=opciones.map((op,k)=>{
   const grito=texto(op.grito)||(es&&(voces[op.sol]||auxiliar?.[k+1]));
   return grito||breve(texto(op.t),7);
 });
 return {aviso:breve(inicial,8),voces:vocesOp,relato:explicacion};
}

// La orientación de v16 es ascendente. Giramos el dibujo 90° para que el
// ataque avance hacia la derecha. No se devuelve ningún dato al simulador.
function planoBanco25(campo,X,original,opciones){
 const trazar=trazoIdea25(campo);
 const s=X.sit;
 const pos=([a,b])=>[max(15,min(1035,10.5*b)),max(15,min(665,6.8*(100-a)))];
 const propios=s.mi.map(pos),otros=s.el.map(pos),inicio=pos(s.pel);
 const distancia=([x,y],[a,b])=>Math.hypot(x-a,y-b);
 const secundarios=[...original.querySelectorAll('#v16-cancha .ctx')].map(n=>[pos([parseFloat(n.style.left),parseFloat(n.style.bottom)]),n.classList.contains('mi')]);
 const acciones=opciones.map(op=>{
   const pasos=Object.entries(op.mv||{}).filter(([i])=>propios[i]).map(([i,p])=>[+i,pos(p)]);
   const pista=(op.b||[]).map(pos);
   const activos=pasos.filter(([i,p])=>distancia(propios[i],p)>14);
   const receptor=pista.find(p=>activos.some(([,q])=>distancia(p,q)<12));
   const destino=receptor||(activos.length>1?activos[0][1]:pista.at(-1))||activos[0]?.[1]||inicio;
   return {pasos,pista,destino}
 });
 const amenaza=[...otros].sort((a,b)=>distancia(a,inicio)-distancia(b,inicio)).slice(0,2);
 const ocupados=[inicio,...propios,...otros,...acciones.flatMap(a=>a.pasos.map(([,p])=>p))];
 let marcas=[];
 function ubicar(botones){
   const scale=1138/max(200,campo.clientWidth),separacion=max(74,48*scale),margen=max(6,22*scale-43);
   marcas=[];
   for(const [i,a] of acciones.entries()){
     const [x,y]=a.destino;
     let mejor,coste=Infinity;
     // Primero, el destino exacto. Si hay una ficha u otra orden bajo el
     // dedo, se desplaza lo mínimo y se conecta a su punto con una guía.
     for(let radio=0;radio<=440;radio+=15){
       if(coste<radio)break;
       const n=radio?24:1;
       for(let k=0;k<n;k++){
         const r=k*PI*2/n-PI/2,v=[x+cos(r)*radio,y+sin(r)*radio];
         if(v[0]<margen||v[0]>1050-margen||v[1]<margen||v[1]>680-margen)continue;
         if(marcas.some(m=>max(abs(v[0]-m[0]),abs(v[1]-m[1]))<separacion))continue;
         const d=radio+ocupados.reduce((p,o)=>p+max(0,25+max(34,18*scale)-distancia(v,o))*8,0)+secundarios.reduce((p,[o])=>p+max(0,10+max(27,14*scale)-distancia(v,o))*2,0);
         if(d<coste){coste=d;mejor=v}
       }
     }
     const m=mejor||[90+220*i,600];
     marcas.push(m);const el=botones[i];
     el.style.left=(m[0]+44)/11.38+'%';el.style.top=(m[1]+44)/7.68+'%'
   }
 }
 // Mantener identidad visual aunque cambie el casillero libre más cercano.
 let anterior=null,reloj=0;
 const mundo=([x,y])=>[100-y/6.8,x/10.5];
 function contexto(pelota,mis,ejecutar,t,mix){
   if(typeof window.once22!=='function')return secundarios;
   const claves=mis.map((p,i)=>[...mundo(p),...s.mi[i].slice(2)]);
   const forma=window.once22({...s,mi:claves},X.c,mundo(pelota));
   const destinos=['el','mi'].flatMap(k=>forma[k].map(j=>({p:pos([j.x,j.y]),mio:k==='mi',rol:j.r,por:j.por})));
   const dt=min(.12,max(0,t-reloj));reloj=t;
   if(!ejecutar||!anterior||reducido.matches)anterior=destinos;
   else{
     const libres=new Set(destinos);
     const siguientes=anterior.map(j=>{
       let mejor,coste=Infinity;
       for(const d of libres){
         if(d.mio!==j.mio)continue;
         const precio=distancia(j.p,d.p)+(j.por!==d.por?1500:j.rol===d.rol?0:42);
         if(precio<coste){mejor=d;coste=precio}
       }
       if(!mejor)return j;
       libres.delete(mejor);
       const u=min(1-Math.exp(-dt*9),dt*385/max(1,distancia(j.p,mejor.p)));
       return {...mejor,p:mix(j.p,mejor.p,u)}
     });
     anterior=siguientes
   }
   const ocupados=[...mis,...otros];
   return anterior.map(j=>{
     let [x,y]=j.p;
     for(const [a,b] of ocupados){
       const dx=x-a,dy=y-b,d=Math.hypot(dx,dy);
       if(d<32){x=a+32*(d?dx/d:1);y=b+32*(d?dy/d:0)}
     }
     const p=[max(15,min(1035,x)),max(15,min(665,y))];ocupados.push(p);return [p,j.mio]
   })
 }
 function pintar({indice,elegible,ejecutar,recorrido,t,juzgar}){
   trazar(0,{banco:({ctx,ink,stroke,fill,mark,pitch,haze,rival,ball,arrow,mix,circulo})=>{
     pitch();
     const accion=acciones[indice],mis=propios.slice();
     if(elegible){
       for(const [i,m] of marcas.entries()){
         const des=acciones[i].destino;
         if(distancia(des,m)>20){
           ink(des,m,i);stroke('#eaca8a',2.3,i===indice?.97:.70,[5,6]);
           mark(des,4,i);fill('#eaca8a',.86)
         }
       }
     }
     for(const [i,p] of otros.entries()){
       if(!ejecutar&&amenaza.includes(p)){
         haze(p,63,'#ed5032',.46);mark(p,21,4,.94);stroke('#f08867',2.7,.87)
       }
       rival(p,i,false)
     }
     let pelota=inicio;
     if(accion){
       for(const [i,p] of accion.pasos){
         const a=propios[i],u=ejecutar?curva(t/.88):1;
         if(ejecutar)mis[i]=mix(a,p,u);
         else if(distancia(a,p)>18){
           mark(p,21,i);fill('#f6d487',.24);stroke('#ffe4ab',2.6,.86,[5,4])
         }
         arrow(a,p,u,true,21,.8)
       }
       const lista=ejecutar?recorrido:accion.pista;
       let a=inicio;
       for(const [i,b] of lista.entries()){
         const u=ejecutar?curva((t-b.desde)/.54):1;
         const p=ejecutar?b.p:b;
         if(u>0){
           arrow(a,p,u,false,17,ejecutar?.93:.72);
           if(ejecutar)pelota=mix(a,p,u)
         }
         a=p
       }
     }
     for(const [p,mio] of contexto(pelota,mis,ejecutar,t,mix)){
       
       if(mio){mark(p,12,1);stroke('#e4c993',2.7,.35)}
       else{ink([p[0]-8,p[1]-8],[p[0]+8,p[1]+8],1);stroke('#a0b3bf',3.2,.39);ink([p[0]+8,p[1]-8],[p[0]-8,p[1]+8],2);stroke('#a0b3bf',3.2,.39)}
     }
     for(const [i,p] of mis.entries()){
       const activo=!!accion?.pasos.some(([j])=>j===i);
       circulo(p,s.mi[i][2]||'',activo,i);
     }
     if(mis.some(p=>distancia(p,pelota)<18))pelota=[pelota[0]+22,pelota[1]-14];
     if(juzgar){mark(pelota,21,1.4,.93);stroke(X.res?.sale?'#f6d280':'#f68e6c',3,.92)}
     ball(pelota)
   }},null,false)
 }
 return {pintar,ubicar,pos}
}

// v33 ya reproduce la popular durante la temporada. Sólo se modula el
// volumen de esa misma pista mientras está abierto el problema del banco.
function tribunaBanco25(signal){
 let actual=null,previo=-1;
 signal.addEventListener('abort',()=>{
   if(actual&&typeof sonidoEstado!=='undefined'&&sonidoEstado.amb===actual&&typeof sincronizarAmbiente==='function')sincronizarAmbiente()
 },{once:true});
 return nivel=>{
   if(document.hidden||signal.aborted||typeof sonidoEstado==='undefined'||typeof mezclaAudio==='undefined')return;
   const pista=sonidoEstado.amb;
   if(!pista||!mezclaAudio.activo||!mezclaAudio.cantos){actual=null;return}
   const volumen=nivel*mezclaAudio.ambiente/100;
   if(pista===actual&&previo===volumen)return;
   const g=pista.g;
   if(g?.context?.state!=='running')return;
   g.gain.setTargetAtTime(volumen,g.context.currentTime,volumen<previo?.12:.38);
   actual=pista;previo=volumen
 }
}
// Cada uno de los tres ayudantes conserva sus cuatro gestos completos.
// Una veladura cambia la campera en los cuatro dibujos sólo al abrir la escena.
function indumentariaBanco25(imagen,equipo){
 if(equipo.especial==='penarol')return imagen;
 const lienzo=document.createElement('canvas');
 const w=lienzo.width=imagen.width,h=lienzo.height=imagen.height;
 const g=lienzo.getContext('2d');
 g.drawImage(imagen,0,0,w,h);
 g.globalCompositeOperation='source-atop';
 const color=equipo.region==='plata'?equipo.secundario:equipo.primario;
 for(let i=0;i<2;i++){
   const alto=h/2,y=i*alto;
   const velo=g.createLinearGradient(0,y+alto*.45,0,y+alto);
   velo.addColorStop(0,'#10182700');
   velo.addColorStop(.48,color+'33');
   velo.addColorStop(1,color+'60');
   g.fillStyle=velo;g.fillRect(0,y,w,alto);
 }
 return lienzo
}
// Campo inmóvil. La grada reacciona a favor del dueño de casa.
// Cada gesto es una celda completa, con el mismo registro de hombros y cabeza.
function gradaBanco25(canvas,arte,signal,id,local){
 const g=canvas.getContext('2d',{alpha:false}),popular=crearPopular(id);
 let objetivoX=0,objetivoY=0,x=0,y=0;
 const ver=(a,b)=>{objetivoX=a;objetivoY=b};
 balanceo25(signal,ver); const fondo=canvas.parentElement;
 fondo.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')ver(e.clientX/innerWidth-.5,e.clientY/innerHeight-.5)},{signal});
 fondo.addEventListener('pointerleave',()=>ver(0,0),{signal});
 signal.addEventListener('abort',()=>{popular.destruir();canvas.width=canvas.height=1},{once:true});
 function foto(img,n,c,f,x,y,w,h){
   const u=img.width/c,v=img.height/f;
   g.drawImage(img,n%c*u+2,floor(n/c)*v+2,u-4,v-4,x,y,w,h)
 }
 function dibujar(t,fase,seg,resp,solo){
   const quieto=reducido.matches;
   const W=canvas.clientWidth,H=canvas.clientHeight,ratio=min(1.65,devicePixelRatio||1,1920/max(W,1));
   if(!W||!H)return;
   const w=Math.round(W*ratio),h=Math.round(H*ratio);
   if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
   const vertical=W/H<=1.1,altura=vertical?min(H*.37,W*.73):H;
   if(quieto){t=0;x=0;y=0}else{x+=.17*(objetivoX-x);y+=.17*(objetivoY-y)}
   const pulso=quieto?0:sin(.66*t);
   const enfasis=quieto?0:curva(t/2.8);
   const estado=fase==='resultado'?(local===!!resp?.sale?'alentando':'silencio'):fase==='ejecucion'?'alentando':'cantando';
   g.setTransform(ratio,0,0,ratio,0,0);
   g.fillStyle='#0b1113';g.fillRect(0,0,W,H);
   const z=altura/900*(1.12+.024*enfasis);
   g.save();g.translate(W*(vertical?.53:.312)+x*10+pulso*1.8,-.022*altura+y*5);g.scale(z,z);g.translate(-966,0);
   g.drawImage(arte.pasto,0,0,1600,900);if(!arte.cataldi)popular.dibujar(g,estado,t,.85,seg);
   if(id.carbonero&&!arte.cataldi){
     const luz=g.createRadialGradient(960,76,0,960,76,185);
     luz.addColorStop(0,'#ffbe55a0');luz.addColorStop(1,'#eba94b00');g.fillStyle=luz;g.fillRect(770,-100,385,385);
   }
   g.restore();
   const bh=altura*(id.base?.58:.78),bw=bh*16/9;
   if(!arte.cataldi)g.drawImage(arte.banco,-bw*.23+x*18,altura-bh+7+y*7,bw,bh);
   g.fillStyle=id.base?'rgba(27,27,21,.11)':'rgba(3,9,14,.20)';g.fillRect(0,0,W,altura);
   const dt=solo||fase==='ejecucion'||fase==='resultado',d=dt?seg:t;
   const h1=vertical?min(W*.52,altura*.9):min(W*.422,altura*.72);
   const cx=W*(vertical?.185:.14)+x*24,base=altura*(vertical?1.01:.89)+y*9;
   if(dt){
     let i=1;
     if(fase==='ejecucion')i=quieto?3:d<.13?0:d<.29?2:d<.64?3:d<1.45?4:d<1.75?2:1;
     if(fase==='resultado')i=resp?.sale?(quieto||seg>.75?1:2):5;
     const alto=h1*1.14;
     foto(arte.tecnico,i,3,2,cx-alto*[.41,.40,.28,.29,.29,.39][i],base-alto,alto,alto)
   }else{
     const tramo=quieto?1.23:fase==='elegir'&&seg>11.6?1+((seg-11.6)%8):t;
     const i=tramo<.32?0:tramo<.51?1:tramo<1.84?2:tramo<2.05?1:tramo<3.7?3:0;
     foto(arte.ayudante,i,2,2,cx-h1*[.383,.38,.39,.50][i],base-h1,h1,h1)
   }
   if(!quieto&&id.clima==='lluvia'){g.save();g.globalAlpha=.19;foto(arte.lluvia,floor(t*12)%8,4,2,-6,-4,W+12,altura+8);g.restore()}
   const sombra=g.createLinearGradient(0,altura*(vertical?.54:.50),0,altura*(vertical?1.02:.91));
   sombra.addColorStop(0,'#080f1200');sombra.addColorStop(.76,'#080f12df');sombra.addColorStop(1,'#080f12');
   g.fillStyle=sombra;g.fillRect(0,0,W,H);
   const velo=g.createLinearGradient(W*(vertical?.23:.19),0,W*(vertical?.57:.46),0);
   velo.addColorStop(0,'#0a111300');velo.addColorStop(.76,'#0a1113f5');velo.addColorStop(1,'#0a1113');
   g.fillStyle=velo;g.fillRect(0,0,W,H);
   if(!vertical){
     const derrame=g.createRadialGradient(.65*W,H*.5,0,.65*W,H*.5,.58*W);
     derrame.addColorStop(0,'#23332f49');derrame.addColorStop(1,'#253a3500');g.fillStyle=derrame;g.fillRect(W*.38,0,W*.62,H)
   }
 }
 return dibujar;
}

// Banco de local y visitante. Consumimos la situación y el orden ya resueltos por el
// juego. Sólo sus controles originales pueden registrar y ejecutar una orden.
(function decisionesBanco25(){
 const $=q=>document.querySelector(q);
 const vigente=(r,x)=>encendido&&r?.isConnected&&r===$('#v16-sit')&&typeof tmp!=='undefined'&&tmp.sit===x;
 let sesion=null,pendiente=null,omitida=null;
 function candidatos(r,x){
   if(!vigente(r,x)||!x?.sit||x.res||tmp.labActivo||S.sinBanco||S.esSeleccion||!S.club||!x.rival?.club)return;
   const mio=i=>!!S.temp?.equipos?.[i]?.yo;
   const cruce=x.jor?.partidos?.find(p=>mio(p.a)||mio(p.b));
   const emitido=tmp.vivo?.jor===x.jor?tmp.vivo.info:null;
   const local=cruce?mio(cruce.a):emitido?.soyA??x.jor?.soyA??true;
   const id=sedeBanda25(local?S.club:x.rival.club,local?x.rival.club:S.club,cruce?.neutral||x.jor?.neutral||emitido?.neutral);
   const botones=[...r.querySelectorAll('.v16-ops .card')],ops=opsDe(x.sit,x.c);
   if(![3,4].includes(botones.length)||botones.length!==ops.length||!r.querySelector('#v19-confirmar')||!r.querySelector('#v16-cancha .pel'))return;
   if(!botones.every((b,i)=>b.getAttribute('onclick')==='marcarOrden('+i+')'))return;
   return {botones,ops,id,local}
 }
 async function montar(r,x,eleccion){
   const {id,local}=eleccion,arte={},tam=tamano25();
   const propio=identidad25(S.club,S.division);
   // Los atlas son ficticios. El auxiliar viaja con su equipo.
   const reparto={plata:['cuaderno','lapiz','banco'],espana:['banco','lapiz','cuaderno'],resto:['lapiz','cuaderno','banco']};
   const casas={penarol:'banco',nacional:'lapiz',boca:'cuaderno',river:'lapiz',madrid:'cuaderno',barcelona:'banco'};
   const rol=casas[propio.especial]||reparto[propio.region][propio.nivel-1];
   const auxiliar='ayudante-'+rol;
   const [fondo]=await Promise.all([fondoBanda25(id),hoja(),...['pasto','tecnico','banco','lluvia',auxiliar].map(async k=>{
     const im=new Image();im.decoding='async';im.src=arte25(k,tam);await im.decode();arte[k===auxiliar?'ayudante':k]=im
   })]);
   if(!vigente(r,x)||x.res||omitida===r)return;
   arte.cataldi=await tribunaLocal25(id,tam,fondo,arte.pasto);
   if(!vigente(r,x)||x.res||omitida===r)return;
   arte.pasto=arte.cataldi||componerBanda25(id,fondo,arte.pasto);
   arte.ayudante=indumentariaBanco25(arte.ayudante,propio);
   const vida=new AbortController(),{signal}=vida;
   const al=(el,evento,fn)=>el.addEventListener(evento,fn,{signal});
   const root=document.createElement('div');root.className='e25-banda';root.dataset.etapa='leer';
   identificarBanda25(root,id);
   root.dataset.auxiliar=S.sinAyudante?'':rol;
   root.dataset.equipo=propio.nombre;
   root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');
   root.setAttribute('aria-label',tr('Desde el banco','Do banco','From the dugout'));
   const crear=(p,t,c,s='')=>{const n=document.createElement(t);n.className=c;n.textContent=s;if(t==='button')n.type='button';p.append(n);return n};
   const boton=(p,c,t)=>crear(p,'button',c,t);
   const icono=(b,d)=>b.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>');
   const q=sel=>r.querySelector(sel);
   const {botones,ops}=eleccion;
   const s=x.sit,frase=frasesBanco25(x,ops,q('.v16-relato')?.textContent);
   const partido=crear(root,'canvas','bd-escena');partido.setAttribute('aria-hidden','true');
   const cab=crear(root,'div','bd-cab');
   for(const club of [id.local,id.visita]){
     const lado=crear(cab,'span','bd-equipo');lado.title=club.n;lado.setAttribute('aria-label',club.n);
     lado.insertAdjacentHTML('beforeend',escudo(club,32));crear(lado,'span','',club.n);
     if(club===id.local)crear(cab,'i','','·')
   }
   crear(root,'span','bd-estadio',id.lugar);
   if(Number.isInteger(x.jor?.k))crear(cab,'small','',tr('Fecha','Rodada','Round')+' '+(x.jor.k+1));
   const sentido=crear(cab,'span','bd-sentido');
   sentido.innerHTML='<svg viewBox="0 0 64 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M1 8H7M11 8H17M21 8H58L49 2M58 8L49 14"/></svg>';
   sentido.title=tr('Atacás hacia la derecha','Ataque para a direita','Attacking right');
   const zona=crear(root,'div','bd-plano');
   const cancha=crear(zona,'canvas','bd-cancha');
   cancha.setAttribute('aria-label',tr('Atacás hacia la derecha','Ataque para a direita','Attacking right'));
   const libre=crear(root,'div','bd-voz');
   const titulo=crear(libre,'p','bd-firma');
   const orden=crear(libre,'p','bd-grito',frase.aviso);
   orden.setAttribute('aria-live','polite');
   const resultado=crear(libre,'div','bd-resumen');
   const pie=crear(root,'div','bd-pie');
   const aux=crear(pie,'div','bd-aux');
   const ayuda=boton(aux,'bd-pista',tr('Pista','Dica','Hint'));
   icono(ayuda,'M2 5Q7 3 12 6Q17 3 22 5V20Q17 18 12 21Q7 18 2 20ZM12 6V21');
   const audio=boton(aux,'bd-audio','');
   const marcaAudio=()=>{
     const si=typeof mezclaAudio!=='undefined'&&mezclaAudio.activo;
     audio.setAttribute('aria-pressed',String(!!si));
     audio.title=si?tr('Silenciar','Silenciar','Mute'):tr('Activar sonido','Ativar som','Enable sound');audio.setAttribute('aria-label',audio.title);
     audio.replaceChildren();icono(audio,'M3 9H7L13 4V20L7 15H3Z'+(si?'M16 8Q20 12 16 16M19 5Q25 12 19 19':'M16 9l6 6m0-6-6 6'))
   };
   const tribuna=tribunaBanco25(signal);
   marcaAudio();
   const volver=boton(aux,'bd-lista','');
   volver.title=tr('Ver interfaz original','Ver interface original','Show original controls');volver.setAttribute('aria-label',volver.title);
   icono(volver,'M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11');
   const aviso=crear(pie,'span','bd-aviso');
   const decidir=boton(pie,'bd-dar',tr('Ver órdenes','Ver ordens','Show orders'));
   const notas=crear(root,'dialog','bd-notas');
   const cerrar=boton(notas,'bd-cerrar',tr('Volver','Voltar','Back'));
   const detalle=crear(notas,'div','bd-detalle');
   const ficha=(txt,t)=>crear(detalle,t?'h3':'p','',txt);
   const libreta=ensayosBanco25.get(S);
   const ensayada=op=>s.id==='gen-parada'&&op.sol&&libreta?.club===S.club?.n&&libreta.div===S.division&&
     op.sol===libreta[s.A.favor?'favor':'contra'];
   const botonesOrden=ops.map((op,k)=>{
     const b=boton(zona,'bd-marca','ABCD'[k]);
     b.setAttribute('aria-label','ABCD'[k]+' · '+tr(...op.t));b.setAttribute('aria-pressed','false');
     return b
   });
   let etiqueta=-1,fija=-1,resuelta=-1,inicio=0,t=0,ultima=0,raf=0,refrescar=true;
   let jugando=false,terminada=false;
   let recorrido=[],ojo,ajustar;
   const pelota=q('#v16-cancha .pel');
   const sonido=sonidoTiza25(signal,false);
   function salir(){
     if(signal.aborted)return;
     vida.abort();cancelAnimationFrame(raf);ojo?.disconnect();ajustar?.disconnect();
     if(notas.open)notas.close();root.remove();delete r.dataset.e25Banco
   }
   function clasica(){
     omitida=r;salir();
     (q('#v16-seguir')||q('#v36-ver')||q('.v16-ops .card'))?.focus({preventScroll:true})
   }
   function fallo(err){console.warn('Se conserva la decisión original.',err);clasica()}
   document.body.append(root);
   try{
     const dibujar=gradaBanco25(partido,arte,signal,id,local),plano=planoBanco25(cancha,x,r,ops);
     const valido=()=>!signal.aborted&&vigente(r,x);
     const etapa=()=>root.dataset.etapa;
     const anunciar=(a,b)=>{titulo.textContent=a;orden.textContent=b};
     const familia=ID_FAMILIA[s.id]||({bajo:'progresion',alta:'progresion',banda:'defensa',diez:'defensa',contra:'perder',pelotazo:'defensa',mano:'finalizacion',cinco:'progresion'})[s.id]||s.id;
     const faseJuego=({
       salida:tr('Salida','Saída','Build-up'),presion:tr('Presión','Pressão','Pressing'),
       defensa:tr('Defensa','Defesa','Defending'),progresion:tr('Progresión','Progressão','Progression'),
       finalizacion:tr('Ataque','Ataque','Attack'),recuperar:tr('Tras recuperar','Após recuperar','After recovery'),
       perder:tr('Tras perderla','Após perder','After losing it'),parada:tr('Pelota parada','Bola parada','Set piece'),
       medio:tr('Mediocampo','Meio-campo','Midfield'),ventaja:tr('Con ventaja','Em vantagem','In the lead')
     })[familia];
     const avisoInicial=()=>anunciar(faseJuego||(S.sinAyudante?tr('Desde el banco','Do banco','From the bench'):tr('Tu ayudante','Seu auxiliar','Your assistant')),frase.aviso);
     const inicial=()=>tr('Tocá una marca','Toque uma marca','Pick a mark');
     function rehacer(){
       if(!valido())return;
       plano.ubicar(botonesOrden);refrescar=true;cuadro(true)
     }
     function ver(k){
       if(!valido()||etapa()!=='elegir'||jugando)return;
       etiqueta=k;
       botonesOrden.forEach((b,i)=>{b.classList.toggle('bd-mira',i===k);b.setAttribute('aria-pressed',String(fija===i))});
       if(k===-1)avisoInicial();
       else anunciar((ensayada(ops[k])?tr('Ensayada','Ensaiada','Rehearsed'):tr('Orden','Ordem','Call'))+'  ·  '+'ABCD'[k],frase.voces[k]);
       decidir.hidden=fija<0||k!==fija;
       decidir.textContent=tr('Gritar','Gritar','Shout')+' '+('ABCD'[fija]||'');
       aviso.textContent=k<0?inicial():fija===k?tr('Tocá otra vez','Toque outra vez','Tap again'):tr('Elegí esta orden','Escolha esta ordem','Choose this call');
       root.classList.toggle('bd-trazando',k!==-1);
       refrescar=true;pedir()
     }
     function elegir(){
       if(!valido()||etapa()!=='leer')return;
       const foco=document.activeElement===decidir;
       inicio=t;root.dataset.etapa='elegir';ver(-1);
       if(foco)zona.focus({preventScroll:true})
     }
     function veredicto(){
       if(terminada||!x.res||!q('#v16-seguir'))return;
       terminada=true;root.dataset.etapa='resultado';inicio=t;
       const R=x.res;
       const aciertos=S.cuaderno?.[s.p]?.a||0;
       const domina=aciertos>=DOMINIO,buena=R.lectura===1;
       const nombre=t3(...PRINCIPIOS[s.p].n);
       const nivel=domina?tr('Automatismo','Automatismo','Automatic'):tr('Cuaderno','Caderno','Notebook');
       anunciar(nivel+'  '+aciertos+'/'+DOMINIO,nombre);
       const rayas=crear(titulo,'span','bd-tinta');
       rayas.setAttribute('aria-hidden','true');
       for(let i=0;i<DOMINIO;i++)crear(rayas,'i',i<aciertos?'llena':'');
       root.classList.toggle('bd-suma',buena);
       if(buena){
         sonido('tiza');
         if(domina){
           root.classList.add('bd-dominio');
           const golpe=setTimeout(()=>{if(!signal.aborted&&root.isConnected)sonido('golpe')},480);
           signal.addEventListener('abort',()=>clearTimeout(golpe),{once:true})
         }
       }
       const lectura=R.lectura===1?tr('Lectura +1','Leitura +1','Read +1'):R.lectura===.5?tr('Lectura a medias','Leitura parcial','Partial read'):tr('Mala lectura','Má leitura','Wrong read');
       const lec=crear(resultado,'span',R.lectura===1?'acierto':R.lectura===0?'error':'mitad',lectura);
       icono(lec,'M9 20v-4a8 8 0 1 1 11-7l2 4h-3v5h-5v3M7 10q-1-3 2-3 1-3 4-1 3-1 3 2 2 3-1 4H9q-3 0-2-2M12 7v4');
       const sale=crear(resultado,'span',R.sale?'acierto':'error',R.sale?tr('Salió','Saiu','Executed'):tr('Falló la ejecución','Falhou a execução','Execution failed'));
       icono(sale,'M3 5h6l2 5 5 3 5 1 1 4H2ZM6 18v2m5-2v2m7-2v2M10 11l-2 2m5-1-2 2');
       decidir.hidden=false;decidir.textContent=tr('Seguir','Seguir','Continue');
       ayuda.hidden=false;ayuda.lastChild.textContent=tr('Repasar','Rever','Review');
       const fuerza=Math.round((R.mult-1)*1000)/10;
       const efecto=tr('Fuerza este partido','Força nesta partida','Match strength')+' '+(fuerza>0?'+':'')+fuerza+'%';
       aviso.setAttribute('role','status');
       aviso.textContent=efecto;
       if(!domina){
         const falta=DOMINIO-aciertos;
         crear(aviso,'strong','',falta===1?tr('Un acierto para automatizar','Um acerto para automatizar','One more to master'):tr('Faltan '+falta+' aciertos','Faltam '+falta+' acertos',falta+' more to master'))
       }
       if(domina)crear(aviso,'strong','',tr('La próxima la resuelven solos','Na próxima resolvem sozinhos','Next time they handle it'));
       if(x.planilla?.despues&&typeof lineaPlanilla==='function'){
         const hoja=crear(zona,'div','bd-planilla');
         hoja.setAttribute('role','status');hoja.innerHTML=lineaPlanilla(x);
         const renglon=hoja.querySelector('.pl-tachado>b');
         if(renglon){renglon.title=renglon.textContent;renglon.textContent=renglon.title.split(' — ')[0]}
         const regla=hoja.querySelector('.pl-regla');
         if(regla)regla.textContent=tr('Cada acierto nuevo tacha una jugada. Cada tercio sube un nivel.','Cada novo acerto risca uma jogada. Cada terço sobe um nível.','Cross off new reads. Each third earns a level.');
         if(x.planilla.subio)crear(hoja,'strong','bd-sello',tr('Nivel ','Nível ','Level ')+x.planilla.despues.nivel);
       }
       refrescar=true;decidir.focus({preventScroll:true})
     }
     function cuadro(forzar){
       if(!valido()||document.hidden)return;
       const seg=t-inicio;
       if(etapa()==='leer'&&(reducido.matches||t>=2.85))elegir();
       if(jugando&&!terminada&&q('#v16-seguir')&&(reducido.matches||seg>=max(2.95,(recorrido.at(-1)?.desde||0)+.57)))veredicto();
       if(refrescar||jugando&&!terminada||forzar){
         plano.pintar({indice:jugando?resuelta:etiqueta,elegible:etapa()==='elegir',ejecutar:jugando,recorrido,t:reducido.matches?100:seg,juzgar:terminada});
         refrescar=false
       }
       const fase=etapa();
       const alienta=local===!!x.res?.sale;
       tribuna((notas.open?.06:fase==='resultado'?(alienta?.49:.035):fase==='ejecucion'?.28:
         fase==='elegir'&&seg>=9?.36:.16)*id.escala);
       dibujar(t,fase,t-inicio,x.res,S.sinAyudante)
     }
     function paso(ms){
       raf=0;if(!valido()||document.hidden)return;
       if(ultima&&ms-ultima<(jugando&&!terminada?30:63)){pedir();return}
       t+=ultima?min(.135,(ms-ultima)*.001):0;ultima=ms;
       try{cuadro(false)}catch(e){fallo(e);return}
       if(!reducido.matches)pedir()
     }
     function pedir(){if(!raf&&!document.hidden&&!signal.aborted)raf=requestAnimationFrame(paso)}
     function sincronizarSonido(){
       if(signal.aborted)return;
       if(audio.getAttribute('aria-pressed')!==String(mezclaAudio.activo))marcaAudio();
       pedir();
       if(mezclaAudio.activo&&typeof sonidoEstado!=='undefined')sonidoEstado.cargando?.then(pedir,()=>{})
     }
     // El primer pointerdown del juego puede habilitar el audio antes de
     // nuestro click. Se cumple lo que ofrecía el icono al iniciar el toque.
     al(audio,'click',()=>{
       if((audio.getAttribute('aria-pressed')==='true')===mezclaAudio.activo)activarAudio();
       sincronizarSonido()
     });
     for(const evento of ['pointerdown','keydown'])al(root,evento,e=>{
       if(!audio.contains(e.target)&&audio.getAttribute('aria-pressed')!==String(mezclaAudio.activo))sincronizarSonido()
     });
     function registrarPaso(){
       if(!x.res||!jugando||terminada||!valido())return;
       // La última posición puede haber sido desviada al rival por el motor.
       const p=plano.pos([parseFloat(pelota.style.left),parseFloat(pelota.style.bottom)]);
       const a=recorrido.at(-1)?.p||plano.pos(s.pel);
       if(p.every(Number.isFinite)&&Math.hypot(a[0]-p[0],a[1]-p[1])>.1){
         recorrido.push({p,desde:max(t-inicio,(recorrido.at(-1)?.desde??-.57)+.55)});
       }
       refrescar=true;pedir()
     }
     function gritar(){
       if(!valido()||jugando||fija<0||x.res||etapa()!=='elegir'||notas.open)return;
       const k=fija;
       if(!botones[k]?.isConnected||botones[k].disabled){clasica();return}
       jugando=true;resuelta=k;inicio=t;root.dataset.etapa='ejecucion';
       ayuda.hidden=decidir.hidden=true;aviso.textContent='';zona.focus({preventScroll:true});
       anunciar(tr('Desde el banco','Do banco','From the bench'),frase.voces[k]);
       try{
         q('#v36-ver')?.click();
         botones[k].click();
         if(!x.res&&x.marcada===k)q('#v19-confirmar')?.click();
         if(!x.res||x.res.k!==k){clasica();return}
         sonido('tiza');refrescar=true;pedir()
       }catch(err){fallo(err)}
     }
     function marcar(k){
       if(!valido()||jugando||etapa()!=='elegir'||notas.open)return;
       if(k===fija){gritar();return}
       fija=k;ver(k);sonido('tiza')
     }
     botonesOrden.forEach((b,k)=>{
       al(b,'pointerenter',e=>{if(e.pointerType==='mouse')ver(k)});
       al(b,'pointerleave',e=>{if(e.pointerType==='mouse')ver(fija)});
       al(b,'focus',()=>ver(k));al(b,'click',()=>marcar(k))
     });
     al(zona,'click',e=>{if(e.target===cancha){if(etapa()==='leer')elegir();else{fija=-1;ver(-1)}}});
     al(decidir,'click',()=>{
       if(!valido())return;
       if(terminada){q('#v16-seguir')?.click();return}
       if(etapa()==='leer')elegir();else gritar()
     });
     function repasar(){
       const R=x.res;
       notas.classList.add('bd-repaso');
       const campo=crear(detalle,'div','bd-estudio');
       crear(campo,'div','bd-tema',tr(...PRINCIPIOS[s.p].n));
       const dibujo=crear(campo,'canvas','bd-esquema');
       const claves=crear(campo,'div','bd-claves');
       crear(claves,'span','',tr('Pelota','Bola','Ball'));
       crear(claves,'span','',tr('Jugador','Jogador','Player'));
       const planoEstudio=planoBanco25(dibujo,x,r,ops);
       const texto=crear(detalle,'div','bd-lectura');
       const opciones=crear(texto,'div','bd-ensayos');
       const textoOrden=crear(texto,'div','bd-argumento');
       textoOrden.setAttribute('aria-live','polite');
       const rotulo=crear(textoOrden,'small','');
       const voz=crear(textoOrden,'h3','');
       const motivo=crear(textoOrden,'p','');
       const info=crear(texto,'details','bd-registro');
       crear(info,'summary','',tr('Resultado de tu orden','Resultado da sua ordem','Your outcome')+' · '+'ABCD'[R.k]);
       for(const dato of [q('.v16-veredicto > div:nth-child(2) span')?.textContent,q('.v16-efecto')?.textContent,q('.v16-dots')?.getAttribute('aria-label')]){
         if(dato)crear(info,'p','',dato)
       }
       info.hidden=!info.querySelector('p');
       const marcas=ops.map((op,i)=>{
         const b=boton(opciones,'','ABCD'[i]);
         b.setAttribute('aria-label','ABCD'[i]+' · '+tr(...op.t));
         b.classList.toggle('bd-propia',i===R.k);
         b.onclick=()=>mostrar(i);
         return b
       });
       function mostrar(i){
         marcas.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
         rotulo.textContent=i===R.k?tr('Tu orden','Sua ordem','Your call'):tr('Alternativa','Alternativa','Alternative');
         voz.textContent=tr(...ops[i].t);
         motivo.textContent=tr(...ops[i].pq);
         dibujo.setAttribute('aria-label',voz.textContent);
         planoEstudio.pintar({indice:i,ejecutar:false,t:0});
         info.open=false;
       }
       notas.showModal();
       mostrar(R.k);
       notas.scrollTop=0
     }
     al(ayuda,'click',()=>{
       detalle.replaceChildren();
       if(terminada){repasar();pedir();return
       }else{
         ficha(tr('Leé la jugada','Leia o lance','Read the play'),true);
         ficha(frase.relato);
         if(!S.sinAyudante&&!S.cuaderno?.[s.p]?.v&&s.pista)ficha(tr(...s.pista));
         if(fija>=0)ficha(tr(...ops[fija].t));
         const consejo=q('.v29-ayu')?.textContent;
         if(consejo&&!S.sinAyudante)ficha(consejo)
       }
       notas.showModal();pedir()
     });
     al(cerrar,'click',()=>notas.close());al(notas,'close',pedir);al(volver,'click',clasica);
     al(root,'keydown',e=>{
       if(notas.open||e.altKey||e.metaKey||e.ctrlKey)return;
       if(e.key==='Tab'){
         const focos=[...root.querySelectorAll('button')].filter(b=>b.getClientRects().length&&!b.disabled);
         const i=focos.indexOf(document.activeElement);
         if(i<0||i===(e.shiftKey?0:focos.length-1)){
           e.preventDefault();focos.at(e.shiftKey?-1:0)?.focus({preventScroll:true})
         }
         return
       }
       if(e.key==='Escape'&&!jugando){fija=-1;ver(-1)}
       if(e.repeat||jugando)return;
       const i='abcd'.indexOf(e.key.toLowerCase());
       if(i>=0&&i<ops.length){e.preventDefault();elegir();marcar(i)}
     });
     al(reducido,'change',()=>{ultima=0;refrescar=true;pedir()});
     al(document,'visibilitychange',()=>{ultima=0;cancelAnimationFrame(raf);raf=0;if(!document.hidden){refrescar=true;pedir()}});
     ojo=new MutationObserver(registrarPaso);
     ojo.observe(pelota,{attributes:true,attributeFilter:['style']});
     ojo.observe(q('#v16-cuerpo'),{subtree:true,childList:true});
     ajustar=new ResizeObserver(()=>{try{rehacer()}catch(e){fallo(e)}});ajustar.observe(zona);
     zona.tabIndex=-1;
     avisoInicial();rehacer();
     r.dataset.e25Banco='';root.tabIndex=-1;root.focus({preventScroll:true});
     document.fonts.ready.then(()=>{refrescar=true;pedir()});pedir();
     return {r,x,salir}
   }catch(e){salir();throw e}
 }
 async function revisar(){
   const r=$('#v16-sit'),x=typeof tmp==='undefined'?null:tmp?.sit;
   if(sesion&&(!vigente(sesion.r,sesion.x)||omitida===sesion.r)){sesion.salir();sesion=null}
   if(omitida!==r)omitida=null;
   if(!encendido||!r||!x||sesion||pendiente||omitida===r)return;
   pendiente=r;
   try{
     const eleccion=candidatos(r,x);
     if(eleccion)sesion=await montar(r,x,eleccion);
   }catch(err){omitida=r;console.warn('Sigue disponible el problema original.',err)}
   finally{pendiente=null;if(r!==$('#v16-sit'))revisar()}
 }
 const vigilar=new MutationObserver(revisar);
 vigilar.observe(document.body,{childList:true});
 vigilar.observe(portada,{subtree:true,attributes:true,attributeFilter:['aria-checked']});
 revisar()
})();

// Cada retrato acompaña la ficha de carrera incluso después de un pase.
// Un nombre ambiguo o sin correspondencia deja la camiseta original.
const retratos25=new Map([
  ['Sebastián Britos','britos'],['Washington Aguerre','aguerre'],
  ['Germán Pezzella','pezzella'],['Maximiliano Olivera','olivera'],
  ['Abel Hernández','hernandez'],['Javier Cabrera','cabrera']
].map(([nombre,slug])=>[claveRegistroReal(nombre,'Peñarol'),slug]));
function retratoJugador25(j){
 if(!encendido||!j?.nom)return '';
 const base='assets/escenario/rostros/';
 if(j.real||j.idReal){
   const clave=j.idReal||claveRegistroReal(j.nom,j.de||S.club?.n);
   const slug=retratos25.get(clave);
   if(!slug||claveJugadorReal(j.nom)!==claveJugadorReal(registroJugadoresReales.get(clave)?.nom||''))return '';
   return base+slug+'.webp'
 }
 if(!(j.canteraDT||j.canterano||j.subido))return '';
 // La edad afecta el dibujo, nunca la identidad. No se generan datos al leer.
 const familia=1+hashTxt(j.nom+'|'+j.g)%6;
 const edad=j.ed<23?'joven':j.ed<31?'adulto':'veterano';
 return base+'base-'+familia+'-'+edad+'.webp'
}
function futbolistas25(){
 const cap=capitanDe(),result=[];
 for(const j of new Set([cap,...S.plantel])){
   const ruta=retratoJugador25(j);
   if(!ruta)continue;
   result.push({j,ruta})
 }
 return result
}

// Primer entrenamiento. Sólo usa el contexto ya desbloqueado por el juego.
function sonidoEncuentro25(signal){
 let sala=null,tribuna=null,turno=0;
 function preparar(c){
   const hz=16000,voces=new Set();
   let semilla=77891,amb=-1,fx=-1;
   const azar=()=>((semilla=(Math.imul(1664525,semilla)+1013904223)>>>0)/2147483648)-1;
   const {sin,exp,PI,min}=Math;
   const ambiente=c.createGain(),efectos=c.createGain();
   for(const g of [ambiente,efectos]){g.gain.value=0;g.connect(c.destination)}
   function muestra(seg,canales,pintar){
     const b=c.createBuffer(canales,Math.round(seg*hz),hz);
     for(let j=0;j<canales;j++){
       const a=b.getChannelData(j);
       let hojas=0,aire=0,grave=0;
       for(let i=0;i<a.length;i++){
         hojas+=.59*(azar()-hojas);aire+=.13*(hojas-aire);grave+=.032*(aire-grave);
         a[i]=pintar(i/hz,grave,aire-grave,hojas-aire)*min(1,i/70,(a.length-i-1)/112);
       }
     }
     return b
   }
   // Ráfagas entre los árboles y dos llamadas breves, a distinta distancia.
   const campo=muestra(11,2,(t,g,m,h)=>{
     const brisa=.76+.19*sin(t*1.15)+.1*sin(t*2.85);
     return brisa*(.105*g+.047*m)+.009*h*brisa**3
   });
   for(const [lado,desde,tono] of [[0,2.1,1700],[1,8.42,1430]]){
     const a=campo.getChannelData(lado);
     for(const [d,f] of [[0,tono],[.17,tono*.82],[.28,tono*.95]]){
       const ini=Math.round((desde+d)*hz);
       for(let i=0;i<1600;i++){
         const t=i/hz,fase=2*PI*(f*t+2500*t*t-24000*t*t*t)+.5*sin(t*220);
         a[ini+i]+=.005*sin(PI*t*10)**2*(sin(fase)+.14*sin(2*fase))
       }
     }
   }
   const suela=muestra(.39,1,(t,g,m,h)=>{
     const roce=exp(-(((t-.105)/.052)**2));
     return (.62*g+.19*m+.046*h)*exp(-24*t)+roce*(.15*g+.069*m+.024*h)
   });
   const tela=muestra(.48,1,(t,g,m,h)=>(.069*m+.026*h)*sin(t*PI/.48)**2*(.7+.3*sin(41*t)));
   function emitir(b,d,v,ritmo=1){
     if(voces.size>=9)return;
     const s=c.createBufferSource(),g=c.createGain();
     s.buffer=b;s.loop=b===campo;s.playbackRate.value=ritmo;g.gain.value=v;
     s.connect(g);g.connect(s.loop?ambiente:efectos);voces.add(s);
     s.onended=()=>{voces.delete(s);s.disconnect();g.disconnect()};
     s.start(c.currentTime+d)
   }
   emitir(campo,0,1);
   return {c,mezclar(){
     if(amb!==mezclaAudio.ambiente){amb=mezclaAudio.ambiente;ambiente.gain.setTargetAtTime(amb/100,c.currentTime,.09)}
     if(fx!==mezclaAudio.efectos){fx=mezclaAudio.efectos;efectos.gain.setTargetAtTime(fx/100,c.currentTime,.025)}
   },gesto(e){
     if(!mezclaAudio.efectos)return;
     if(e==='llegan'||e==='sale'){
       const pasos=e==='llegan'?[.25,.43,.58,.82]:[.74,.48,.23];
       pasos.forEach((vol,i)=>emitir(suela,i*.33+.05*azar()+.06,vol,1+.15*azar()))
     }else if(e==='paso')emitir(suela,0,.64,.93+.1*azar());
     else if(e==='habla'||e==='capitan')emitir(tela,0,.8,e==='habla'?.84:1.12)
   },cerrar(){
     for(const s of voces)try{s.stop()}catch{}
     ambiente.disconnect();efectos.disconnect()
   }}
 }
 function apagar(){sala?.cerrar();sala=null}
 function sonar(e){
   if(signal.aborted||document.hidden||typeof mezclaAudio==='undefined'||!mezclaAudio.activo||
     typeof _ctxAudio==='undefined'||_ctxAudio?.state!=='running'){apagar();return}
   try{
     if(sala?.c!==_ctxAudio){apagar();sala=preparar(_ctxAudio)}
     sala.mezclar();sala.gesto(e);
     // v33 puede terminar de decodificar la tribuna después de entrar.
     const pista=typeof sonidoEstado!=='undefined'&&sonidoEstado.amb;
     if(pista&&(pista!==tribuna||pista.g.gain.value>.001))pista.g.gain.setTargetAtTime(0,_ctxAudio.currentTime,.12);
     tribuna=pista
   }catch{apagar()}
 }
 if(!signal.aborted){
   const sync=()=>sonar('sync');
   document.addEventListener('visibilitychange',sync,{signal});
   document.addEventListener('click',()=>queueMicrotask(sync),{signal});
   document.addEventListener('input',ev=>{if(ev.target.closest?.('.mezcla-audio'))sync()},{signal});
   turno=setInterval(sync,320);
   signal.addEventListener('abort',()=>{
     clearInterval(turno);apagar();
     if(tribuna&&sonidoEstado.amb===tribuna&&typeof sincronizarAmbiente==='function')sincronizarAmbiente()
   },{once:true});
   sync()
 }
 return sonar
}

// El campo se elige por sede. Las figuras de la charla son ficticias.
// El caché en memoria sólo retiene las cinco hojas compartidas por los clubes.
const hojasDeCampo25=new Map();
async function capaCampo25(url,comun=false){
 if(hojasDeCampo25.has(url))return hojasDeCampo25.get(url);
 const im=new Image();im.decoding='async';im.src=url;
 const lista=im.decode().then(()=>im).catch(err=>{hojasDeCampo25.delete(url);throw err});
 if(comun)hojasDeCampo25.set(url,lista);
 return lista
}
function lienzoCampo25(w,h){
 const c=document.createElement('canvas');c.width=w;c.height=h;return c
}
function vestirRonda25(im,mascara,id){
 // Un mismo material para el peto y una segunda tinta para los hombros.
 // La piel, el pelo y la luz del contraluz quedan fuera de las máscaras.
 const w=tamano25()==='chica'?990:im.width,h=Math.round(w*im.height/im.width);
 const c=lienzoCampo25(w,h),g=c.getContext('2d');
 const oscuro=x=>['#111111','#0A0A0A','#000000'].includes(x.toUpperCase());
 const vivo=oscuro(id.secundario)?id.primario:id.secundario;
 const peto=oscuro(id.primario)?id.secundario:id.primario;
 g.drawImage(mascara,0,0,w,h);
 g.globalCompositeOperation='multiply';
 g.fillStyle=peto;g.fillRect(0,0,w*.79,h);
 g.fillStyle=vivo;g.fillRect(w*.79,0,w*.21,h);
 g.globalCompositeOperation='destination-in';g.drawImage(mascara,0,0,w,h);
 g.globalCompositeOperation='destination-over';g.drawImage(im,0,0,w,h);
 return c
}
function campoCorto25(im,id){
 // Un solo plano de fondo a resolución moderada. El desenfoque se calcula
 // aquí, no en cada movimiento del puntero. La mirada queda a altura humana.
 const w=tamano25()==='chica'?864:1280,h=w*9/16;
 const c=lienzoCampo25(w,h),g=c.getContext('2d');
 const zoom=id.especial==='madrid'?1.68:id.especial==='barcelona'?1.28:1;
 const dx=id.especial==='nacional'?-.02:id.especial==='madrid'?-.51:-.04;
 const dy=id.especial==='madrid'?-.39:id.especial==='barcelona'?-.097:-.038;
 g.fillStyle='#23352d';g.fillRect(0,0,w,h);
 g.filter='blur('+Math.round(w/540)+'px) saturate(.88)';
 g.drawImage(im,w*dx,h*dy,w*(zoom+.08),h*(zoom+.08));
 g.filter='none';
 const luz=g.createLinearGradient(0,0,w,h*.62);
 luz.addColorStop(0,'#071c328a');luz.addColorStop(.5,'#1b16122a');luz.addColorStop(1,'#efa95825');
 g.fillStyle=luz;g.fillRect(0,0,w,h);
 return c
}
async function arteAromos25(id){
 // v75-presentacion.js pone su propio video: alcanza con lienzos mínimos que lleven el tiempo de la charla.
 if(window.presentacion75){const m=()=>lienzoCampo25(6,4);return {fondo:new URL(id.predio,document.baseURI).href,ciudad:m(),dt:m(),grupo:m(),replica:m()}}
 const ruta=n=>'assets/escenario/aromos/charla-'+n+'.webp';
 const [predio,dt,grupo,replica,...telas]=await Promise.all([
   capaCampo25(id.predio).catch(()=>capaCampo25(arte25('encuentro-predio'))),
   ...['tecnico','grupo','replica',...(id.especial==='penarol'?[]:['grupo-tela','replica-tela'])]
     .map(n=>capaCampo25(ruta(n),true))
 ]);
 return {fondo:predio.src,ciudad:campoCorto25(predio,id),dt,
   grupo:telas.length?vestirRonda25(grupo,telas[0],id):grupo,
   replica:telas.length?vestirRonda25(replica,telas[1],id):replica}
}

// Primera charla de cada club. Las figuras son actores ficticios, sin identidad
// individual. El número sale de la partida. Los retratos sólo acompañan la ficha.
function charlaAromos25(raiz,foto,arte,cantidad,audio,signal){
 const lienzo=document.createElement('canvas'),c=lienzo.getContext('2d',{alpha:false});
 if(!c)return;
 raiz.classList.add('pe-aromos');lienzo.className='pe-ronda25';foto.append(lienzo);
 lienzo.dataset.plantel=String(cantidad);lienzo.dataset.encuadre='lateral';
 lienzo.dataset.predio=arte.fondo;
 const boton=document.createElement('button'),voz=document.createElement('p');
 boton.type='button';boton.className='pe-ensayo';voz.className='pe-voz';voz.setAttribute('aria-live','polite');
 raiz.append(voz,boton);
 const al=(n,t,f)=>n.addEventListener(t,f,{signal});
 const {cos,sin,PI,min,max,abs,exp}=Math,lim=(x,a,b)=>max(a,min(b,x));
 const curva=t=>{const u=lim(t,0,1);return u*u*(3-2*u)};
 // La toma muestra una parte del plantel entre los hombros del grupo.
 let anim=0,w=0,h=0,px=0,py=0,ex=0,ey=0,ultimo=0,reloj=0,pend=null,acto=null,editor=null,espera=0;
 let fase='',fin=false,aviso=0,previa='';
 const estado=()=>raiz.dataset.paso;
 const pausa=()=>document.hidden||raiz.querySelector('.pe-detalle[open]');
 const elegirTexto=()=>editor?.value.trim()||raiz.querySelector('.pe-cita')?.textContent.trim()||'';
 function intencion(texto){
   if(window.MotorSentido){
     const m=window.MotorSentido,frase=m.leerFrase(texto,m.contextoJuego({fase:'presentacion'}));
     const cap=m.oyentesEscena('presentacion').find(o=>o.rol==='capitan');
     return cap?m.tipoEscena(m.reaccionDe(cap,frase,m.contextoJuego()).estado,frase):'escucha'
   }
   const a=lecturaDiscurso(texto);
   if(a.agresion||/\b(se vaya|afuera|se van)\b/i.test(texto))return 'tension';
   if(a.concreta||a.tonos.includes('tactica'))return 'tarea';
   return a.grupo?'grupo':'escucha'
 }
 function rotular(){
   boton.hidden=!['libre','llegada','express'].includes(fase);
   boton.textContent=acto?.habla?(pend?tr('Seguir','Seguir','Continue'):tr('Volver','Voltar','Back')):tr('Ensayar la charla','Ensaiar a fala','Rehearse team talk');
   boton.dataset.enCurso=acto?.habla?'1':'0'
 }
 function terminar(confirmar){
   const ejecutar=pend;
   acto=pend=null;voz.textContent='';raiz.classList.remove('pe-hablando');rotular();
   if(confirmar&&ejecutar&&raiz.isConnected&&!signal.aborted)ejecutar()
 }
 function reaccionar(tipo,habla=false){
   if(acto?.habla)return;
   acto={tipo,habla,t:reloj,sonido:0}
 }
 function hablar(texto,continuar){
   if(acto?.habla)return;
   if(continuar&&(!texto||reducido.matches)){continuar();return}
   const frase=texto||tr('Cuando recuperemos la pelota, el primer pase va al costado. Si uno pierde la marca, otro lo cubre.','Quando recuperarmos a bola, o primeiro passe vai para o lado.','When we win it back, the first pass goes wide.');
   clearTimeout(espera);
   const tipo=intencion(frase);
   reaccionar(tipo,true);pend=continuar;acto.habla=true;
   const partes=frase.match(/[^.?!]+[.?!]?/g)||[frase];
   const cita=(partes.find(t=>intencion(t)===tipo)||partes[0]).trim();
   voz.textContent='«'+(cita.length>116?cita.slice(0,112).replace(/\s+\S*$/,'')+'…':cita)+'»';
   acto.duracion=lim(voz.textContent.length*.057,3.7,6.5);
   raiz.classList.add('pe-hablando');rotular();boton.focus({preventScroll:true});audio('habla');pintar(0)
 }
 al(boton,'click',()=>acto?.habla?terminar(true):hablar(elegirTexto(),null));
 al(raiz,'keydown',e=>{if(e.key==='Escape'&&acto?.habla)terminar(false)});
 function cambio(){
   terminar(false);fase=estado();editor=raiz.querySelector('.pe-editor textarea');previa='';rotular();
   if(fase==='capitan')reaccionar('pregunta');
   if(fase==='cierre')reaccionar(raiz.querySelector('.pe-resta')?'tension':'grupo');
   pintar(0)
 }
 const pasos=new MutationObserver(cambio);pasos.observe(raiz,{attributes:true,attributeFilter:['data-paso']});
 al(raiz,'intencion25',ev=>{
   if(estado()==='libre'&&!acto?.habla&&!reducido.matches)reaccionar(ev.detail)
 });
 al(raiz,'click',e=>{
   if(estado()!=='express'||!e.target.closest('.pe-guion .pe-eleccion')||reducido.matches)return;
   reaccionar(intencion(elegirTexto()))
 });
 // Cada gesto es un dibujo de cuerpo entero hasta la cintura. Las pausas
 // sostienen una intención y evitan repetir un ciclo mientras el DT habla.
 const gestos={
   tarea:[[0,0],[.12,1],[.24,2],[.39,3],[.58,2],[.7,4],[.87,1],[.95,0]],
   grupo:[[0,0],[.1,1],[.37,4],[.56,2],[.7,1],[.89,0]],
   tension:[[0,5],[.13,1],[.2,3],[.49,2],[.63,3],[.84,0],[.94,5]],
   escucha:[[0,0],[.12,2],[.41,4],[.65,1],[.84,0]],
   pregunta:[[0,5]]
 };
 function pose(t,quieto){
   if(fase==='capitan')return 5;
   if(quieto)return acto?.habla?({grupo:1,tension:3,tarea:2,escucha:4}[acto.tipo]??0):0;
   if(!acto)return fase==='cierre'?5:0;
   const q=t/(acto.habla?acto.duracion:2.9);
   let i=0;
   for(const [inicio,k] of gestos[acto.tipo]){if(inicio>q)break;i=k}
   return i
 }
 function retrato(idx,x,y,alto){
   const im=arte.dt,cw=im.width/3,ch=im.height/2;
   // Anclas de ojos en cada toma, para que el cambio de plano no salte.
   const baseX=[.409,.407,.392,.398,.399,.414][idx];
   const baseY=[.196,.193,.216,.21,.205,.19][idx];
   c.drawImage(im,(idx%3)*cw+1,Math.floor(idx/3)*ch+1,cw-2,ch-4,
     x-baseX*alto,y-baseY*alto,alto,alto)
 }
 function encuadre(t,quieto){
   const estrecho=lim((1.55-w/h)/.63,0,1);
   const entrada=quieto?1:curva(reloj/2.85);
   const quien=fase==='capitan';
   const habla=acto?.habla;
   const sube=quieto||!habla?0:curva(t/.96)*curva((acto.duracion-t)/.56);
   const respuesta=quien?(quieto?1:curva(t/.87)):0;
   const zoom=1+.025*entrada+.063*sube+.036*respuesta;
   const pos=quieto?0:px*.016+.004*sin(reloj*.46)-.028*(1-entrada);
   const alt=quieto?0:py*.012+.002*cos(reloj*.74);
   // Tres distancias de cámara. Las miradas atraviesan el mismo horizonte.
   const hMirada=h*(.405+.044*estrecho+alt+.008*sube);
   const izq=w*(.621-.155*estrecho+1.42*pos-.086*sube+.072*respuesta);
   const ojo=w*(.756-.066*estrecho+pos-.056*sube+.088*respuesta);
   const altura=max(.745*h,izq/1.45)*zoom;
   const altoDT=h*(.835-.07*estrecho)*zoom;
   const im=arte.ciudad;
   const anchoF=max(w,h*16/9)*(1.105+.22*(zoom-1));
   const altoF=anchoF*9/16;
   c.drawImage(im,(w-anchoF)*.5+pos*w*.25,(h-altoF)*.28+h*alt*.45,anchoF,altoF);
   // El reflejo roza el pelo desde la parte alta del predio.
   const halo=c.createRadialGradient(ojo,h*.1,0,ojo,h*.1,h*.7);
   halo.addColorStop(0,'#ffe3a857');halo.addColorStop(1,'#f1ab4b00');
   c.fillStyle=halo;c.fillRect(0,0,w,h);
   if(!quieto)for(let k=0;k<14;k++){
     const p=k*2.24+reloj*(.044+.003*(k%4));
     const x=w*(.58+.41*sin(p))+pos*w*.6;
     const y=h*(.36+.21*cos(k*1.56+reloj*.14));
     c.globalAlpha=.23+.14*cos(reloj+k);
     c.fillStyle='#ffe9b6';c.beginPath();c.arc(x,y,max(.6,h*.001),0,PI*2);c.fill();
   }
   c.globalAlpha=1;
   // Contraplano del capitán. La cámara da aire al interlocutor y el DT escucha.
   const grupo=quien?arte.replica:arte.grupo;
   const ancho=altura*grupo.width/grupo.height;
   const yGrupo=hMirada-altura*.286+alt*h*.56;
   c.drawImage(grupo,izq-ancho,yGrupo,ancho,altura);
   retrato(pose(t,quieto),ojo,hMirada-h*.029,altoDT);
   const sombra=c.createLinearGradient(0,h*.62,0,h*.99);
   sombra.addColorStop(0,'#060b0d00');sombra.addColorStop(.56,'#060b0d70');sombra.addColorStop(.92,'#060b0dfe');sombra.addColorStop(1,'#060b0d');
   c.fillStyle=sombra;c.fillRect(0,h*.62,w,h*.38);
 }

 function pintar(delta){
   if(!w||!h||fin)return;
   reloj+=delta;
   const quieto=reducido.matches;
   if(quieto&&acto?.habla&&pend){terminar(true);return}
   const t=acto?reloj-acto.t:0;
   if(acto?.habla&&!quieto){
     if(t>=acto.duracion){terminar(true);return}
     if(t>.52&&acto.sonido===0){audio('habla');acto.sonido++}
     if(t>1.96&&acto.sonido===1){audio(acto.tipo==='tension'?'paso':'capitan');acto.sonido++}
   }
   const coef=1-exp(-delta*4.4);
   px+=(ex-px)*coef;py+=(ey-py)*coef;
   const hablando=fase==='capitan'||fase==='cierre'||!!acto?.habla||!!raiz.querySelector('.voz25:not([hidden])');
   const cerca=!completo(hablando)&&hablando;
   if(grupo?.(c,w,h,reloj,px,py,cerca,acto?.tipo||fase,raiz.dataset.senalVoz||(acto?.habla?'ensayo':null))){
     lienzo.dataset.encuadre=cerca?'capitan':'semicirculo';return
   }
   encuadre(t,quieto)
 }
 function ciclo(ts){
   if(signal.aborted||document.hidden||reducido.matches){anim=0;return}
   if(ts-ultimo>=1000/30-1){
     const delta=ultimo?min(.1,(ts-ultimo)/1000):.016;ultimo=ts;
     if(!pausa())pintar(delta)
   }
   if(!fin)anim=requestAnimationFrame(ciclo)
 }
 function ajustar(){
   const r=lienzo.getBoundingClientRect();if(!r.width||!r.height)return;
   const f=min(devicePixelRatio||1,2,1820/r.width,1120/r.height);
   w=lienzo.width=Math.round(r.width*f);h=lienzo.height=Math.round(r.height*f);

   c.imageSmoothingQuality='medium';pintar(0)
 }
 function activar(){
   if(anim)cancelAnimationFrame(anim);anim=0;ultimo=0;
   if(!document.hidden){ajustar();if(!reducido.matches)anim=requestAnimationFrame(ciclo)}
 }
 const completo=botonPlano25(raiz,signal,()=>pintar(0));
 const grupo=planosVoz25('presentacion',activar);
 if(grupo)sensorVoz25(signal,(x,y)=>{ex=x;ey=y});
 const visor=new ResizeObserver(ajustar);visor.observe(lienzo);
 al(raiz,'pointermove',e=>{
  if(reducido.matches||pausa())return;
  ex=lim(1-2*e.clientX/innerWidth,-1,1);ey=lim(1-2*e.clientY/innerHeight,-1,1)
 });
 al(raiz,'pointerleave',()=>{ex=ey=0});
 al(document,'visibilitychange',activar);al(reducido,'change',activar);
 signal.addEventListener('abort',()=>{
   fin=true;clearTimeout(espera);visor.disconnect();pasos.disconnect();cancelAnimationFrame(anim);
   for(const c of [lienzo,...Object.values(arte)])if(c instanceof HTMLCanvasElement)c.width=c.height=1
 },{once:true});
 activar();return hablar
}

// Primer entrenamiento. Se conserva una sola escena mientras el juego
// sustituye los controles del discurso, del capitán y de la devolución.
(function primerEntrenamiento25(){
 const club=document.getElementById('s-club');if(!club)return;
 const q=s=>club.querySelector(s),lista=s=>[...club.querySelectorAll(s)];
 let actual=null,cargando=false,omitida=null;
 function fuente(){
   if(!encendido||!club.matches('.on')||typeof tmp==='undefined'||!tmp?.pres||!S.club||!S.plantel?.length)return;
   const primera=q('.v14-escena.practica');
   if(!primera||primera===omitida)return;
   const modo=lista('button.v34-modo'),rapidas=lista('.v14-respuestas button[onclick^="usarPresentacion34"]');
   const texto=q('#presentacion-dt')||(actual?.misma(primera)&&document.querySelector('.e25-encuentro #presentacion-dt'));
   const hablar=q('.acciones button.btn:not(.sec)'),micro=q('.v14-mic');
   const pregunta=q('.v14-pregunta'),respuestas=lista('.v14-respuestas button[onclick^="responderCapitan"]');
   const trazas=q('.lec-chips');
   const tipo=modo.length===2?'llegada':rapidas.length===3?'express':texto&&hablar?'libre':
     pregunta&&respuestas.length===3?'capitan':trazas&&hablar&&tmp.pres.paso===2?'cierre':null;
   if(!tipo)return;
   return {primera,tipo,modo,rapidas,texto,hablar,micro,pregunta,respuestas,trazas,pres:tmp.pres}
 }
 function iniciar(arte){
   const vida=new AbortController(),{signal}=vida;
   const al=(n,t,fn)=>n.addEventListener(t,fn,{signal});
   const poner=(padre,t,c,txt='')=>{
     const n=document.createElement(t);n.className='pe-'+c;n.textContent=txt;
     if(t==='button')n.type='button';padre.append(n);return n
   };
   const boton=(p,c,txt,fn)=>{const b=poner(p,'button',c,txt);b.addEventListener('click',fn);return b};
   const linea=(p,d)=>p.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>');
   const raiz=poner(document.body,'div','mundo');
   marcarClub25(raiz,arte.id);
   raiz.classList.add('e25-encuentro');raiz.setAttribute('role','region');raiz.tabIndex=-1;
   const etapa=tr('Primer entrenamiento','Primeiro treino','First training session');
   raiz.setAttribute('aria-label',etapa);
   const foto=poner(raiz,'div','estampa');foto.setAttribute('aria-hidden','true');
   const fondo=poner(foto,'div','campo');
   // El grupo se reconstruye al entrar. El predio queda libre para poder
   // quitar a un referente vendido o mostrar a uno recién incorporado.
   const retratos=arte.jugadores,propios=retratos.filter(a=>a.j.real);
   // Tres planos de hombros y torso. Los retratos de cantera son bustos
   // para la ficha y la cinta, sin un cuerpo entero para la escena de grupo.
   const retratados=arte.aromos?[]:propios.slice(0,3);
   const grupo=poner(foto,'div','referentes');
   grupo.dataset.cantidad=retratados.length;
   if(retratados.length)raiz.classList.add('pe-con-rostros');
   const centros=[
     [],[[73,23,48]],[[84,22,40],[62,28,48]],
     [[53,28,36],[89,23,38],[70,30,48]]
   ];
   retratados.slice().reverse().forEach(({j,imagen},i)=>{
     const img=imagen.cloneNode(),[x,y,ancho]=centros[retratados.length][i];
     img.alt='';img.dataset.jugador=j.nom;img.draggable=false;
     img.style.cssText='--izq:'+x+'%;--arriba:'+y+'%;--ancho:'+ancho+'%;--fila:'+i;
     grupo.append(img)
   });
   for(const nombre of arte.aromos?[]:retratados.length?['predio']:['predio','llegan','ronda']){
     if(nombre==='llegan')arte.llegan=arte.ronda.cloneNode();
     const img=arte[nombre];img.className='pe-'+nombre;img.alt='';img.draggable=false;fondo.append(img)
   }
   const luz=poner(foto,'div','bruma');
   // Semillas de pasto a contraluz. Nada aleatorio en el estado del partido.
   for(let i=0;i<19;i++){
     const p=poner(luz,'i','gota');
     p.style.cssText='left:'+(36+i*23%64)+'%;top:'+(5+i*53%78)+'%;animation-delay:-'+(i*1.71)+'s;animation-duration:'+(7+i%6)+'s'
   }
   const primer=poner(foto,'div','figura');
   function mostrarCapitan(){
     primer.replaceChildren();
     if(arte.aromos)return;
     const cap=capitanDe(),e=retratos.find(a=>a.j===cap&&a.imagen.getAttribute('src')===retratoJugador25(cap));
     raiz.classList.toggle('pe-sin-cara',!e);
     if(!e)return;
     const img=e.imagen.cloneNode();img.className='pe-actor';img.dataset.jugador=cap.nom;
     img.alt='';img.draggable=false;primer.append(img)
   }
   const cab=poner(raiz,'div','club');
   cab.insertAdjacentHTML('afterbegin',escudo(S.club,42));
   const rotulo=poner(cab,'div','ubicacion');
   poner(rotulo,'b','nombre',S.club.n);
   const lugar=arte.id.sede;
   const categoria=arte.id.formativas&&DIVISIONES[S.division]?tDiv(DIVISIONES[S.division].n):etapa;
   poner(rotulo,'span','lugar',[lugar,categoria].filter(Boolean).join('  ·  '));
   const cuerpo=poner(raiz,'div','guion');
   const pie=poner(raiz,'div','pie');
   const apoyo=poner(pie,'div','apoyo'),atajos=poner(pie,'div','atajos');
   const dlg=poner(raiz,'dialog','detalle');
   const volver=boton(dlg,'volver',tr('Volver','Voltar','Back'),()=>dlg.close());
   linea(volver,'M20 12H4M10 6L4 12L10 18');
   const interior=poner(dlg,'div','hoja');
   const audio=sonidoEncuentro25(signal);
   const ronda=arte.aromos&&charlaAromos25(raiz,foto,arte.aromos,S.plantel.length,audio,signal);
   function presentar(texto,b){
     if(!ronda)return dar(b);
     ronda(texto,()=>dar(b))
   }
   let d,pasada,activo=true,ocupado=false,final=false,liberar=()=>{},fin=null;
   function cerrar(){
     if(!activo)return;
     activo=false;clearTimeout(fin);liberar();vida.abort();
     if(dlg.open)dlg.close();raiz.remove();delete club.dataset.e25Encuentro
   }
   function original(){
     omitida=d?.primera;cerrar();actual=null;
     club.querySelector('textarea,button')?.focus({preventScroll:true})
   }
   const sonido=boton(atajos,'audio','',()=>{
     if((sonido.getAttribute('aria-pressed')==='true')===mezclaAudio.activo)activarAudio();
     iconoAudio();audio('sync')
   });
   function iconoAudio(){
     const si=typeof mezclaAudio!=='undefined'&&mezclaAudio.activo;
     sonido.replaceChildren();sonido.setAttribute('aria-pressed',String(!!si));
     sonido.title=si?tr('Silenciar','Silenciar','Mute'):tr('Activar sonido','Ativar som','Enable sound');
     sonido.setAttribute('aria-label',sonido.title);
     linea(sonido,'M3 9H7L13 4V20L7 15H3Z'+(si?'M16 8Q20 12 16 16M19 5Q25 12 19 19':'M16 9l6 6m0-6-6 6'))
   }
   iconoAudio();
   for(const t of ['pointerdown','keydown'])al(raiz,t,e=>{
     if(!sonido.contains(e.target)&&typeof mezclaAudio!=='undefined'&&sonido.getAttribute('aria-pressed')!==String(mezclaAudio.activo)){
       iconoAudio();audio('sync')
     }
   });
   const salir=boton(atajos,'lista','',original);
   salir.title=tr('Ver interfaz original','Ver interface original','Original controls');salir.setAttribute('aria-label',salir.title);
   linea(salir,'M3 6h1m5 0h12M3 12h1m5 0h12M3 18h1m5 0h12');
   const mirada=(x,y)=>{
     const f=reducido.matches?0:1;
     fondo.style.transform='translate3d('+(-10*x*f)+'px,'+(-6*y*f)+'px,0)';
     luz.style.transform='translate3d('+(-21*x*f)+'px,'+(-12*y*f)+'px,0)';
   };
   al(raiz,'pointermove',e=>{if(e.pointerType==='mouse'&&!dlg.open&&!document.hidden)mirada(e.clientX/innerWidth-.5,e.clientY/innerHeight-.5)});
   al(raiz,'pointerleave',()=>mirada(0,0));
   al(reducido,'change',()=>mirada(0,0));
   al(document,'visibilitychange',()=>raiz.classList.toggle('pe-pausa',document.hidden));
   al(dlg,'click',e=>{if(e.target===dlg){const b=dlg.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dlg.close()}});
   al(raiz,'keydown',e=>{
     if(e.key!=='Tab'||dlg.open)return;
     const bs=[...raiz.querySelectorAll('button,textarea')].filter(b=>!b.disabled&&b.getClientRects().length);
     const i=bs.indexOf(document.activeElement);
     if(i<0||i===(e.shiftKey?0:bs.length-1)){e.preventDefault();bs.at(e.shiftKey?-1:0)?.focus({preventScroll:true})}
   });
   function abrir(t){
     interior.replaceChildren();poner(interior,'h2','titulo',t);dlg.showModal();dlg.scrollTop=0
   }
   function ayuda(t,accion){
     const b=boton(apoyo,'ayuda',t,accion);linea(b,'M2 5Q7 3 12 6Q17 3 22 5V20Q17 18 12 21Q7 18 2 20ZM12 6V21')
   }
   function dar(b){
     if(ocupado||!activo||!d.primera.isConnected||!b?.isConnected||b.disabled||!club.matches('.on'))return;
     if(dlg.open)dlg.close();
     ocupado=true;
     try{b.click()}finally{ocupado=false}
   }
   function cabecera(etiqueta,titulo){
     poner(cuerpo,'p','momento',etiqueta);
     if(titulo)poner(cuerpo,'h2','titulo',titulo)
   }
   const eleccion=(p,txt,fn)=>boton(p,'eleccion',txt,fn);
   function menu(opciones,previa){
     const caja=poner(cuerpo,'div','menu');
     const botones=opciones.map(([titulo,hacer],i)=>{
       const b=eleccion(caja,titulo,hacer);
       b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')foco(i)});
       b.addEventListener('focus',()=>foco(i));return b
     });
     function foco(k){
       botones.forEach((b,i)=>b.classList.toggle('pe-activa',k===i));
       previa?.(k)
     }
     foco(0)
   }
   function llegada(){
     cabecera(S.plantel.length+' '+tr('jugadores','jogadores','players'),tr('Te están esperando.','Eles estão esperando.','They’re waiting for you.'));
     const pistas=[tr('Escribí o dictá tus charlas, arengas y respuestas a la prensa.','Escreva ou dite as conversas e entrevistas.','Write or dictate team talks and press answers.'),
       tr('Elegí frases preparadas y jugá los momentos clave.','Escolha frases prontas e jogue os lances principais.','Pick prepared lines and play the key moments.')];
     const info=poner(cuerpo,'p','bajada');
     menu([[tr('Con mis palabras','Com minhas palavras','In my own words'),()=>dar(d.modo[0])],['Express',()=>dar(d.modo[1])]],k=>{info.textContent=pistas[k]});
     cuerpo.append(info);
     ayuda(tr('Cómo influye','Como funciona','How it works'),()=>{
       abrir(tr('La primera charla','A primeira conversa','Your first team talk'));
       pistas.forEach((s,i)=>{poner(interior,'h3','sub',d.modo[i].querySelector('b').textContent.replace(/^[^A-Za-zÀ-ÿ]+/,''));poner(interior,'p','explica',s)});
       lista('.v14-guia li').forEach(n=>poner(interior,'p','explica',n.textContent))
     })
   }

   function express(){
     cabecera(tr('Express','Express','Express'),tr('¿Cómo arrancás?','Como vai começar?','How do you start?'));
     const titulos=[
       tr('Dar la primera consigna','Dar a primeira instrução','Give them a task'),
       tr('El puesto se gana entrenando','A vaga se ganha no treino','Earn your place in training'),
       tr('Exigir que dejen todo','Exigir entrega total','Demand total commitment')
     ];
     const textos=d.rapidas.map(b=>b.querySelector('b').textContent.trim());
     const caja=poner(cuerpo,'div','menu'),frase=poner(cuerpo,'blockquote','cita');
     frase.setAttribute('aria-live','polite');
     let k=0;
     // Al atravesar las otras opciones para ir a «Hablarles» se conserva
     // la frase elegida. La cita y el control delegado comparten índice.
     const botones=titulos.map((texto,i)=>eleccion(caja,texto,()=>seleccionar(i)));
     function seleccionar(i){
       if(i!==k)audio('paso');
       k=i;frase.textContent=textos[k];
       botones.forEach((b,j)=>{
         b.classList.toggle('pe-activa',k===j);b.setAttribute('aria-pressed',String(k===j))
       })
     }
     seleccionar(0);
     boton(cuerpo,'continuar',tr('Hablarles','Falar','Speak'),()=>presentar(textos[k],d.rapidas[k]));
     const cambiar=q('.acciones button.sec');
     if(cambiar)boton(apoyo,'ayuda',tr('Cambiar modo','Mudar modo','Change mode'),()=>dar(cambiar))
   }
   function libre(){
     cabecera(tr('Con tus palabras','Com suas palavras','In your own words'),tr('Te escuchan.','Estão ouvindo.','They’re listening.'));
     const editor=poner(cuerpo,'div','editor');
     // Se mantiene el mismo nodo, ID y handler de entrada del juego. v30 escribe
     // directamente en él, también en los resultados parciales del dictado.
     const anclas=[];
     function prestar(el,p){
       if(!el)return;
       const sitio=document.createComment('presentación');el.before(sitio);anclas.push([el,sitio]);p.append(el)
     }
     const etiqueta=d.texto.getAttribute('aria-label');
     d.texto.setAttribute('aria-label',tr('Tu presentación','Sua apresentação','Your introduction'));
     prestar(d.texto,editor);
     const cerrarVoz=oirVoz25(d.texto,'presentacion',S.club,tipo=>raiz.dispatchEvent(new CustomEvent('intencion25',{detail:tipo})));
     const pieVoz=poner(editor,'div','dictado');
     if(d.micro)prestar(d.micro,pieVoz);
     const contador=poner(pieVoz,'span','contador');
     function contar(){contador.textContent=d.texto.value.length+' / '+d.texto.maxLength}
     contar();d.texto.addEventListener('input',contar);
     const enviar=boton(cuerpo,'continuar',tr('Hablarles','Falar','Speak'),()=>presentar(d.texto.value.trim(),d.hablar));
     const vacio=()=>{enviar.textContent=d.texto.value.trim()?tr('Hablarles','Falar','Speak'):tr('Dejar que hablen','Deixar o grupo falar','Let them speak')};
     d.texto.addEventListener('input',vacio);vacio();
     ayuda(tr('Ver ejemplo','Ver exemplo','See example'),()=>{
       abrir(tr('Tu primera charla','Sua primeira conversa','Your first talk'));
       poner(interior,'p','explica',q('.v14-guia p')?.textContent||'');
       poner(interior,'p','explica',tr('En iPad también podés tocar el campo y dictar con el micrófono del teclado.','No iPad, você pode usar o microfone do teclado.','On iPad you can also use the keyboard microphone.'))
     });
     liberar=()=>{
       cerrarVoz();d.texto.removeEventListener('input',contar);d.texto.removeEventListener('input',vacio);
       if(etiqueta===null)d.texto.removeAttribute('aria-label');else d.texto.setAttribute('aria-label',etiqueta);
       for(const [el,sitio] of anclas)if(sitio.isConnected)sitio.replaceWith(el);
       const estado=pieVoz.querySelector('.v30-voz');if(estado&&d.micro?.isConnected)d.micro.after(estado)
     }
   }
   function hablarCapitan(){
     const cap=typeof capitanDe==='function'?capitanDe():null;
     const cargo=tr('Capitán','Capitão','Captain');
     const palabras=d.pres.texto?.trim()||'',leido=lecturaDiscurso(palabras);
     const sentir=escuchaFinal25('presentacion',palabras);
     if(sentir){
       const distancia=leido.agresion||['cerrado','desafiante'].includes(sentir.cap)||sentir.media<=0;
       corteRespuesta25(foto,distancia?3:2);
       if(distancia&&!reducido.matches)sonidoSala25(3)
     }
     const resumen=poner(cuerpo,'div','escucha');
     const lectura=[];
     if(leido.concreta)lectura.push(tr('Tarea concreta','Tarefa concreta','Clear task'));
     if(leido.grupo)lectura.push(tr('Grupo','Grupo','Team'));
     if(leido.agresion)lectura.push(tr('Amenaza','Ameaça','Threat'));
     if(!lectura.length)lectura.push(!palabras?tr('Hiciste silencio','Você ficou em silêncio','You stayed silent'):tr('Sin consigna concreta','Sem instrução concreta','No specific instruction'));
     const detalle=()=>{
       abrir(tr('Lo que escucharon','O que ouviram','What they heard'));
       const fuente=q('.lec-texto');
       const cita=poner(interior,'blockquote','texto');
       if(fuente)cita.append(...[...fuente.childNodes].map(el=>el.cloneNode(true)));
       else cita.textContent=palabras||lectura[0];
       const tonos=q('.lec-devolucion .lec-barras');
       if(tonos)interior.append(tonos.cloneNode(true));
       lista('.noche-lectura-pasos li').slice(1).forEach(l=>poner(interior,'p','explica',l.textContent))
     };
     const palabrasClave=boton(resumen,'reconoce','',detalle);
     linea(palabrasClave,'M2 10v4m4-7v10m4-14v18m4-14v10m4-12v14m4-9v4');
     palabrasClave.setAttribute('aria-label',tr('Revisar lo que escucharon','Revisar o que ouviram','Review what they heard'));
     if(palabras){
       const foco=leido.agresion?null:leido.concreta?'tactica':leido.grupo?'grupo':null;
       const dato=voz25(palabras,S.club,'presentacion',{dom:foco,lectura:leido});
       const impacto=[leido.concreta&&tr('Tarea clara','Tarefa clara','Clear task'),leido.grupo&&tr('Más confianza','Mais confiança','More trust'),leido.agresion&&tr('Menos confianza','Menos confiança','Less trust')].filter(Boolean);
       lectura.splice(0,lectura.length,dato.cita||dato.tono,S.club.n+' · '+(impacto.join(' · ')||tr('Sin efecto directo','Sem efeito direto','No direct effect')))
     }
     lectura.forEach((v,i)=>{const b=poner(palabrasClave,'span','clave',v);b.style.animationDelay=(.18+i*.36)+'s'});
     cabecera((cap?.nom?cap.nom+'  ·  ':'')+cargo,d.pregunta.textContent.trim());
     const zona=poner(cuerpo,'div','menu');
     d.respuestas.forEach((b,i)=>{
       const original=b.querySelector('b').textContent.trim();
       const opcion=eleccion(zona,original,()=>{
         if(ocupado||!activo||!b.isConnected||final)return;
         // La resolución nativa es síncrona. En pretemporada corta puede
         // cambiar de pantalla antes de que vuelva el control al navegador.
         const pres=d.pres;
         dar(b);
         if(pres.paso===2&&Array.isArray(pres.efectos)&&tmp.pres!==pres&&activo){
           final=true;mostrarCierre(pres.efectos,true)
         }
       });
       opcion.style.setProperty('--k',i);
     });
     ayuda(tr('Mi charla','Minha fala','My talk'),detalle);
     const cinta=q('#v34-cap button');
     if(cinta){
       boton(apoyo,'cinta',tr('Cambiar capitán','Trocar capitão','Change captain'),()=>{
         if(!q('.v34-capis'))dar(cinta);
         const opciones=lista('.v34-capis button');
         if(!opciones.length){original();return}
         abrir(tr('¿Quién lleva la cinta?','Quem usa a braçadeira?','Who wears the armband?'));
         const nota=q('#v34-cap small');if(nota)poner(interior,'p','explica',nota.textContent);
         opciones.forEach(b=>{
           const el=eleccion(interior,b.textContent.trim(),()=>dar(b));
           const jugador=retratos.find(({j})=>b.textContent.trim().startsWith(j.nom+' · '));
           if(jugador){const im=jugador.imagen.cloneNode();im.alt='';im.className='pe-mini';el.prepend(im)}
         })
       })
     }
     const hecho=q('#v34-cap .v34-efecto');
     if(hecho)poner(cuerpo,'p','cambio',hecho.textContent);
     mostrarCapitan();audio('capitan')
   }
   function mostrarCierre(ef,breve){
     if(dlg.open)dlg.close();cuerpo.replaceChildren();apoyo.replaceChildren();cuerpo.scrollTop=0;
     raiz.dataset.paso='cierre';salir.hidden=breve;
     audio('sale');mostrarCapitan();
     cabecera(tr('Primera charla','Primeira conversa','First team talk'),tr('Así lo tomaron.','A reação do grupo.','How they took it.'));
     const grupo=poner(cuerpo,'div','eco');
     ef.forEach((v,i)=>{
       const l=poner(grupo,'p','efecto');l.style.setProperty('--k',i);
       for(const parte of v.split(/([+−-]\d+)/)){
         if(/^[+−-]\d/.test(parte))poner(l,'strong',parte[0]==='+'?'suma':'resta',parte);
         else l.append(parte)
       }
     });
     const continuar=()=>{if(breve){cerrar();actual=null;revisar()}else dar(d.hablar)};
     boton(cuerpo,'continuar',breve?tr('Seguir','Seguir','Continue'):d.hablar.textContent.trim(),continuar);
     if(breve){
       const parar=()=>{clearTimeout(fin);fin=null};
       const armar=()=>{
         parar();if(!document.hidden&&!reducido.matches)fin=setTimeout(continuar,2600+ef.length*540)
       };
       al(document,'visibilitychange',armar);
       al(raiz,'focusin',parar);al(raiz,'pointerdown',parar);al(raiz,'keydown',parar);
       armar()
     }
   }
   function mostrar(datos){
     liberar();liberar=()=>{};pasada=d?.tipo;d=datos;
     if(dlg.open)dlg.close();
     cuerpo.replaceChildren();apoyo.replaceChildren();cuerpo.scrollTop=0;
     raiz.dataset.paso=d.tipo;
     if(d.tipo==='llegada')llegada();
     if(d.tipo==='express')express();
     if(d.tipo==='libre')libre();
     if(d.tipo==='capitan')hablarCapitan();
     if(d.tipo==='cierre')mostrarCierre([...d.trazas.children].map(n=>n.textContent),false);
     club.dataset.e25Encuentro='';raiz.focus({preventScroll:true});
     if(!pasada)audio('llegan');else if(d.tipo!=='capitan')audio('paso')
   }
   return {cerrar,mostrar,esFinal:()=>final,misma:p=>d?.primera===p}
 }
 async function revisar(){
   if(actual?.esFinal()&&encendido)return;
   const datos=fuente();
   if(!datos){actual?.cerrar();actual=null;return}
   if(actual?.misma(datos.primera)||cargando)return;
   cargando=true;
   try{
     if(!actual){
       const tam=tamano25(),arte={id:identidad25(S.club,S.division)};
       const retratos=Promise.all(futbolistas25().map(async ({j,ruta})=>{
         const imagen=new Image();imagen.src=ruta;
         try{await imagen.decode();return {j,imagen}}catch{return null}
       }));
       const cargar=async k=>{
         const im=new Image();im.decoding='async';im.src=arte25('encuentro-'+k,tam);await im.decode();arte[k]=im
       };
       const mundo=async()=>{
         if(!S.esSeleccion){
           try{arte.aromos=await arteAromos25(arte.id);return}catch(error){console.warn('No se pudo componer el predio.',error)}
         }
         await cargar('predio')
       };
       const [futbolistas]=await Promise.all([retratos,hoja(),mundo()]);
       arte.jugadores=futbolistas.filter(Boolean);
       if(!arte.aromos&&!arte.jugadores.some(a=>a.j.real))await cargar('ronda');
       if(fuente()?.primera!==datos.primera)return;
       actual=iniciar(arte)
     }
     actual.mostrar(datos)
   }catch(err){
     omitida=datos.primera;actual?.cerrar();actual=null;console.warn('Se conserva el primer encuentro original.',err)
   }finally{cargando=false;if(fuente()?.primera!==datos.primera)revisar()}
 }
 const cambios=new MutationObserver(revisar);
 cambios.observe(club,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 cambios.observe(portada,{subtree:true,attributes:true,attributeFilter:['aria-checked']});
 revisar()
})();

// Retratos de plantel. Solo se decora la ficha del futbolista que figura en
// pantalla. Ni un apellido suelto ni la pertenencia a un club identifican a nadie.
(function fichasDePlantel25(){
 const pantallas=['s-plantel','s-planteo','s-ruleta'].map(id=>document.getElementById(id)).filter(Boolean);
 const puestos=new Map(),svgNS='http://www.w3.org/2000/svg';
 let idRecorte=0;
 function dibujo(etiqueta,atributos){
   const nodo=document.createElementNS(svgNS,etiqueta);
   for(const [k,v] of Object.entries(atributos))nodo.setAttribute(k,v);
   return nodo;
 }
 function enCancha(grupo,url){
   const aro=grupo.querySelector(':scope > circle[r="23"]'),valor=grupo.querySelector(':scope > text[font-size="24"]');
   if(!aro||!valor)return;
   const cx=Number(aro.getAttribute('cx')),cy=Number(aro.getAttribute('cy'));
   const recorte='e25-cara-'+(++idRecorte);
   const retrato=dibujo('svg',{x:cx-21,y:cy-21,width:61,height:47,overflow:'visible'});
   const clip=dibujo('clipPath',{id:recorte});
   clip.append(dibujo('rect',{width:42,height:42,rx:21}));
   const nivel=dibujo('text',{x:45,y:36,'text-anchor':'middle','font-size':19,'font-weight':800});
   nivel.style.fill=valor.getAttribute('fill'); // cine.css trata el último texto SVG como un apellido.
   nivel.textContent=valor.textContent;
   // Mantenemos la zona pulsable, el aro de compatibilidad, la cantera y el nombre.
   retrato.append(clip,dibujo('rect',{width:42,height:42,rx:21,fill:'#24292b'}),
     dibujo('image',{href:url,x:-10,y:-1,width:62,height:62,'clip-path':'url(#'+recorte+')'}),
     dibujo('rect',{x:29,y:16,width:32,height:26,rx:11,fill:aro.getAttribute('fill'),stroke:aro.getAttribute('stroke'),'stroke-width':1.5}),nivel);
   return retrato;
 }
 function enLista(imagen){
   const caja=document.createElement('span');
   imagen.alt='';imagen.draggable=false;
   caja.append(imagen);
   return caja;
 }
 function colocar(lugar,jugador,url){
   const imagen=new Image(),entrada={jugador,url};
   puestos.set(lugar,entrada);
   imagen.src=url;
   Promise.all([hoja(),imagen.decode()]).then(async()=>{
     // La pantalla entra con un desplazamiento. Esperarlo deja el retrato fijo.
     const entradaDePantalla=lugar.closest('.v31-entra > *')?.getAnimations?.().find(a=>a.animationName==='v31sube');
     if(entradaDePantalla)await entradaDePantalla.finished.catch(()=>{});
     if(!encendido||puestos.get(lugar)!==entrada||!lugar.isConnected||!S?.plantel?.includes(jugador))return;
     const nodo=lugar.namespaceURI===svgNS?enCancha(lugar,url):enLista(imagen);
     if(!nodo)return;
     nodo.classList.add('e25-futbolista');
     nodo.setAttribute('aria-hidden','true');
     entrada.nodo=nodo;lugar.append(nodo);
   }).catch(()=>{}); // Sin conexión o sin retrato se conserva íntegro el indicador original.
 }
 function repasar(){
   const pantalla=encendido&&pantallas.find(p=>p.classList.contains('on'));
   const plantel=pantalla&&typeof S!=='undefined'&&S?.plantel;
   const nuevas=new Map();
   if(Array.isArray(plantel)){
     // El fondo declarado en línea se consume en css/atmosfera.css.
     // Resolver aquí la URL relativa al documento evita pedir /css/assets/.
     if(pantalla.id==='s-plantel'){
       const inicio=pantalla.querySelector('.escena-club.inicio-temporada');
       const ruta=inicio?.style.getPropertyValue('--escena').trim().match(/^url\(["']?(assets\/[\w./-]+)["']?\)$/);
       if(ruta)inicio.style.setProperty('--escena','url("'+new URL(ruta[1],document.baseURI).href+'")');
     }
     const anotar=(lugar,j)=>{
       if(!lugar||!j||!plantel.includes(j))return;
       const url=retratoJugador25(j);
       if(url)nuevas.set(lugar,{jugador:j,url});
     };
     const unico=nombre=>{
       const coincidencias=plantel.filter(j=>j.nom===nombre);
       return coincidencias.length===1?coincidencias[0]:null;
     };
     const porIndice=el=>{
       const m=/^verJugadorInterior\((\d+),(true|false)\)$/.exec(el.getAttribute('onclick'));
       if(m)return m[2]==='true'?window.__banco?.[m[1]]:window.__once?.[m[1]]?.jug;
     };
     if(pantalla.id==='s-ruleta'){
       // En la última noche del mercado a veces llama el propio jugador.
       const cierre=tmp?.cierre,ev=cierre?.eventos?.[cierre.i];
       const llamada=pantalla.querySelector('.reloj + .card > span.mini');
       if(ev?.id==='pideIrse'&&ev.j&&llamada?.nextElementSibling?.textContent.startsWith(ev.j.nom+' '))anotar(llamada,ev.j);
     }else{
       pantalla.querySelectorAll('.persona-fila, .cine-titular').forEach(el=>{
         const j=porIndice(el);
         if(j&&el.querySelector('b')?.textContent===j.nom)anotar(el.querySelector(':scope > span:first-child'),j);
       });
       pantalla.querySelectorAll('.ficha-persona').forEach(el=>{
         anotar(el.querySelector('.cine-posicion'),unico(el.querySelector('h3')?.textContent));
       });
       pantalla.querySelectorAll('.cancha-cuaderno > g[aria-label]').forEach(el=>{
         const nombre=el.getAttribute('aria-label').split(', ')[0];
         const j=el.hasAttribute('onclick')?porIndice(el):unico(nombre);
         if(j?.nom===nombre)anotar(el,j);
       });
     }
   }
   for(const [lugar,previo] of puestos){
     const actual=nuevas.get(lugar);
     if(actual?.jugador===previo.jugador&&actual.url===previo.url&&(!previo.nodo||previo.nodo.parentNode===lugar))continue;
     previo.nodo?.remove();puestos.delete(lugar);
   }
   for(const [lugar,actual] of nuevas)if(!puestos.has(lugar))colocar(lugar,actual.jugador,actual.url);
 }
 const cambios=new MutationObserver(registros=>{
   if(!encendido&&!puestos.size)return;
   for(const r of registros){
     if(r.type==='attributes')return repasar();
     if([...r.addedNodes,...r.removedNodes].some(n=>!n.classList?.contains('e25-futbolista')))return repasar();
   }
 });
 const clases=new MutationObserver(repasar);
 for(const p of pantallas){
   cambios.observe(p,{childList:true,subtree:true});
   clases.observe(p,{attributes:true,attributeFilter:['class']});
 }
 cambios.observe(portada,{attributes:true,attributeFilter:['aria-checked'],subtree:true});
 repasar();
})();

// Salida del vestuario. Los botones, las respuestas y el once siguen siendo los del juego.
(()=>{
 const pantallas=['club','prensa','plantel'].map(k=>document.getElementById('s-'+k)).filter(Boolean);
 let actual,frame;
 function soltar(){
   if(!actual)return;
   const {root,fondo,info,banco}=actual;
   root.removeAttribute('data-sala25');if(actual.modo==='micro'){root.classList.remove('tv25-propia');if(actual.fondo.parentNode===root)root.querySelectorAll('.tv25-cinta,.tv25-corte,.tv25-hablar').forEach(n=>n.remove())}
   fondo.remove();
   if(info?.parentNode){info.replaceWith(...Array.from(info.children).slice(1))}
   if(banco?.isConnected&&!banco.abiertoAntes)banco.open=false;
   actual=null;
 }
 function revisar(){
   frame=null;
   const root=encendido&&pantallas.find(p=>p.classList.contains('on'));
   const modo=root&&S.club&&(root.querySelector('button[onclick^="elegirPrensa"]')?'puerta':
     root.id==='s-prensa'&&root.querySelector('#discurso-libre,.v62-frases,button[onclick^="cerrarConferencia"]')?'micro':
     root.querySelector('.gestion-editorial')?'once':'');
   if(!modo){soltar();return}
   if(actual?.fondo.parentNode!==root||actual.modo!==modo||actual.club!==S.club.n){
     soltar();
     const id=identidad25(S.club,S.division),fondo=document.createElement('div');
     fondo.className='sala25';fondo.setAttribute('aria-hidden','true');marcarClub25(fondo,id);
     const cancha=modo==='once',sala=modo==='micro';
     const imagen=cancha?(typeof LUGARES_CLUB!=='undefined'&&LUGARES_CLUB[id.nombre]&&!id.especial?arteCantera(S.club):id.predio):sala&&id.nivel===3?'assets/v31/sala-prensa-grande.jpg':
       id.nivel===1?'assets/v14/prensa.jpg':'assets/cine/prensa.webp';
     fondo.style.setProperty('--ambiente','url("'+new URL(imagen,document.baseURI).href+'")');
     fondo.innerHTML='<div class="s25-fondo"></div><div class="s25-luz"></div><div class="s25-cerca"></div>';
     if(sala&&id.nivel===3)fondo.lastElementChild.innerHTML='<i class="s25-monitor"><i></i></i>';
     root.dataset.sala25=modo;
     root.prepend(fondo);
     actual={root,fondo,modo,club:id.nombre};
     if(sala)aire25(root,!!root.querySelector('button[onclick^="cerrarConferencia"]'));
     if(cancha){
       const franja=root.querySelector(':scope>.v21-franja');
       if(franja){
         const info=document.createElement('details'),titulo=document.createElement('summary');
         titulo.textContent=id.nombre+'  ·  '+id.sede;
         franja.before(info);info.className='s25-sede';info.append(titulo,franja);actual.info=info;const pres=root.querySelector(":scope>.v21-pres");if(pres)info.append(pres);
       }
     }
   }
   const banco=root.querySelector('.gestion-banco')?.closest('details');
   if(banco&&actual.banco!==banco){
     actual.banco=banco;banco.abiertoAntes=banco.open;banco.open=true;
   }
 }
 const programar=()=>{if(frame==null)frame=requestAnimationFrame(revisar)};
 const obs=new MutationObserver(programar);
 for(const p of pantallas){
   obs.observe(p,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
   p.addEventListener('pointermove',e=>{
     if(actual?.root!==p||reducido.matches||document.hidden||e.pointerType==='touch')return;
     const s=actual.fondo.style;
     s.setProperty('--sx',((e.clientX/innerWidth-.5)*22).toFixed(1)+'px');
     s.setProperty('--sy',((e.clientY/innerHeight-.5)*14).toFixed(1)+'px');
   },{passive:true});
 }
 obs.observe(portada,{subtree:true,attributes:true,attributeFilter:['aria-checked']});
 programar();
})();

// Ficha privada de esta sesión. La imagen no se incorpora a la partida.
let fotoDT25='',carreraFoto25;
function elegirFoto25(cab){
 if(carreraFoto25!==S&&fotoDT25){URL.revokeObjectURL(fotoDT25);fotoDT25=''}
 carreraFoto25=S;
 const control=document.createElement('div');control.className='tv25-foto';
 const foto=new Image(),elegir=document.createElement('input'),etiqueta=document.createElement('label'),borrar=document.createElement('button');
 elegir.type='file';elegir.accept='image/png,image/jpeg,image/webp';
 foto.alt=tr('Tu foto','Sua foto','Your photo');
 etiqueta.textContent=tr('Foto para esta sesión','Foto desta sessão','Photo for this session');
 etiqueta.append(elegir);borrar.type='button';borrar.textContent=tr('Quitar','Remover','Remove');
 control.append(foto,etiqueta,borrar);cab.after(control);
 function actualizar(){foto.hidden=borrar.hidden=!fotoDT25;if(fotoDT25)foto.src=fotoDT25;else foto.removeAttribute('src')}
 borrar.onclick=()=>{URL.revokeObjectURL(fotoDT25);fotoDT25='';actualizar()};
 elegir.onchange=async()=>{
   const archivo=elegir.files[0];if(!archivo)return;
   elegir.value='';const u=URL.createObjectURL(archivo),i=new Image();i.src=u;
   try{
     await i.decode();if(!control.isConnected){URL.revokeObjectURL(u);return}
     borrar.click();fotoDT25=u;actualizar()
   }catch{URL.revokeObjectURL(u);etiqueta.firstChild.textContent=tr('Probá otra foto','Tente outra foto','Try another photo')}
 };
 actualizar()
}

function aire25(root,fin){
 const cab=root.querySelector('.noche-medio');
 const sesion=aire25.sesion;
 const tarjeta=document.createElement('div');tarjeta.className='tv25-cinta';
 if(!fin){
   aire25.sesion={club:S.club.n,cab:cab?.cloneNode(true)};
   const propio=root.querySelector('.v62-propia');
   if(propio){
     const micro=document.createElement('button');micro.type='button';micro.className='tv25-hablar';
     micro.textContent=tr('Responder al aire','Responder ao vivo','Answer live');
     root.querySelector('.v62-frases').before(micro);
     micro.onclick=()=>{
       propio.open=true;
       propio.querySelector('#discurso-libre')?.focus({preventScroll:true});
       propio.scrollIntoView({block:'nearest'});
     };
     propio.addEventListener('toggle',()=>{micro.hidden=propio.open;root.classList.toggle('tv25-propia',propio.open)});
   }
 }else if(sesion?.club===S.club.n&&sesion.cab&&!cab){
   root.querySelector('h2')?.before(sesion.cab)
 }
 const emisor=root.querySelector('.noche-medio');
 if(fin&&emisor?.querySelector('div span'))emisor.querySelector('div span').textContent=tr('Después de la conferencia','Após a coletiva','After the press conference');
 const nombre=emisor?.querySelector('b')?.textContent||tr('Sala de prensa','Sala de imprensa','Press room');
 const estado=fin?tr('Último momento','Última hora','Breaking news'):tr('En vivo','Ao vivo','Live');
 const linea=document.createElement('strong');linea.textContent=estado;
 tarjeta.append(linea,document.createTextNode(S.club.n+'  /  '+tr('Ficción','Ficção','Fiction')));
 const titulo=root.querySelector('h2');
 if(fin&&titulo){
   const evento=S.diarioDT?.at(-1);
   const nota=evento?.tipo==='prensa'&&({
     grupo:tr('El DT respalda al plantel','O técnico apoia o grupo','Coach backs the squad'),
     resultado:tr('El DT se juega por el resultado','O técnico promete resultado','Coach promises results'),
     idea:tr('El DT defiende su idea de juego','O técnico defende sua ideia','Coach stands by the game plan'),
     cassette:tr('El DT evita dar pistas','O técnico não dá pistas','Coach keeps plans under wraps')
   })[evento.intencion];
   if(nota)titulo.textContent=nota;
 }
 (emisor||titulo)?.before(tarjeta);
 if(fotoDT25&&S===carreraFoto25){const foto=new Image();foto.className='tv25-avatar';foto.alt='DT';foto.src=fotoDT25;tarjeta.prepend(foto)}
 const cortina=document.createElement('div');cortina.className='tv25-corte';cortina.setAttribute('aria-hidden','true');
 const marca=emisor?.querySelector('img')?.cloneNode(true);
 if(marca)cortina.append(marca);
 const programa=document.createElement('b');programa.textContent=nombre;
 const rotulo=document.createElement('small');rotulo.textContent=estado+'   /   '+S.club.n;
 cortina.append(programa,rotulo);
 const debate=emisor?.dataset.medio==='f90';
 if(debate)debate25(root,fin,marca);
 if(fin){
   const nota=S.diarioDT?.at(-1),sentir=escuchaFinal25('prensa',tmp.borradorPrensa);
   if(nota?.tipo==='prensa'){
     const duda=nota.cassette||nota.intencion==='cassette'||sentir?.media<0||sentir?.riesgos.includes('promesa_imposible');
     corteRespuesta25(root.querySelector('.deb25-estudio')||root,duda?5:4)
   }
 }
 if(!reducido.matches){
   if(!debate)root.append(cortina);cortina.onanimationend=e=>{if(e.target===cortina)cortina.remove()};
   setTimeout(()=>cortina.remove(),1600);
   if(typeof _ctxAudio!=='undefined'&&_ctxAudio?.state==='running'&&mezclaAudio.activo&&!document.hidden){
     const c=_ctxAudio;
     (fin?[440,660,880]:[196,294,392]).forEach((freq,i)=>{
       const osc=c.createOscillator(),g=c.createGain(),t=c.currentTime+i*.105;
       osc.frequency.value=freq;osc.type='triangle';g.gain.setValueAtTime(0,t);
       g.gain.linearRampToValueAtTime(.07*mezclaAudio.efectos/100,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+.36);
       osc.connect(g);g.connect(c.destination);osc.start(t);osc.stop(t+.38)
     })
   }
 }
}

function debate25(root,fin,marca){
 const tv=document.createElement('section');
 tv.className='deb25';tv.dataset.fin=String(fin);
 const crear=(padre,tag,clase,txt='')=>{
   const n=document.createElement(tag);n.className=clase;n.textContent=txt;padre.append(n);return n
 };
 const en=tr('En vivo','Ao vivo','Live');
 const rotulo=crear(tv,'div','deb25-id');
 if(marca)rotulo.append(marca.cloneNode(true));
 crear(rotulo,'b','',en);crear(rotulo,'small','',tr('Ficción','Ficção','Fiction'));
 const escena=crear(tv,'div','deb25-estudio');
 const a=crear(escena,'div','deb25-toma deb25-izq'),b=crear(escena,'div','deb25-toma deb25-der');
 const placas=crear(tv,'div','deb25-placas');
 const barra=crear(placas,'span','deb25-rol'),pregunta=crear(placas,'strong','deb25-texto');
 pregunta.setAttribute('aria-live','polite');
 const club=S.club.n,f=S.formacion||S.sistemaPref;
 const reciente=S.temp?.mis||[],ultimo=reciente.at(-1);
 const temas=[
   ['¿Y si te presionan arriba?','¡Lo van a ahogar en la salida!','¿Sostenés el '+f+' bajo presión?'],
   ['¿Hay paciencia en '+club+'?','¡Acá perdés dos y te silban!','¿Qué le prometés a la gente?'],
   ['¿Quién manda en el vestuario?','¡El capitán quiere otro sistema!','¿Cambiás el '+f+' si te lo pide?']
 ];
 const indice=((debate25.ultimo??Math.floor(Math.random()*3))+1)%3;debate25.ultimo=indice;
 const tema=ultimo?[club+' · '+ultimo.gf+' – '+ultimo.gc,ultimo.gf>ultimo.gc?'¡Así cualquiera defiende la idea!':'¡El resultado también cuenta!',ultimo.gf>ultimo.gc?'¿El equipo ya juega como querés?':'¿Qué vas a cambiar el domingo?']:temas[indice];
 const editor=root.querySelector('.ficha-sit p'),evento=S.diarioDT?.at(-1);
 const reaccion=({idea:'¡Pero si te tapan la salida, profe!',grupo:'¿Y quién se hace cargo si pierden?',resultado:'¡Guarden esta frase!',cassette:'¡No me contestaste la pregunta!'})[evento?.intencion];
 const es=tr('es','pt','en')==='es';
 const titular=root.querySelector('h2')?.textContent||club;
 const planos=fin?[
   ['2','',club,es&&reaccion||titular],
   ['3','2',tr('Último momento','Última hora','Breaking news')+'  /  '+club,titular]
 ]:[
   ['0','',club,es?tema[0]:titular],
   ['2','',tr('B. Ledesma  /  Panel','B. Ledesma  /  Painel','B. Ledesma  /  Panel'),es?tema[1]:titular],
   ['1','2',tr('Pregunta al DT','Pergunta ao técnico','Question for the coach')+'  /  '+club,es?tema[2]:editor?.textContent||titular]
 ];
 const final=planos.length-1;
 let actual=-1,reloj;
 const mostrar=k=>{
   if(!tv.isConnected)return;
   clearTimeout(reloj);actual=k;
   const [izq,der,rol,texto]=planos[k];
   tv.dataset.plano=izq;tv.classList.toggle('deb25-doble',!!der);
   a.dataset.camara=izq;b.dataset.camara=der;
   a.getAnimations().forEach(x=>x.cancel());
   barra.textContent=rol;pregunta.textContent=texto;
   if(!reducido.matches){
     placas.animate([{transform:'translateX(-6%)',opacity:0},{transform:'none',opacity:1}],{duration:240,easing:'ease-out'});
     a.animate([{scale:'1'},{scale:'1.035'}],{duration:3400,easing:'ease-out',fill:'forwards'})
   }
   if(k<final)reloj=setTimeout(()=>mostrar(k+1),k===0?1550:1760);
 };
 const repetir=crear(tv,'button','deb25-repetir',tr('Repetir','Repetir','Replay'));
 repetir.type='button';repetir.onclick=()=>mostrar(0);
 const acciones=root.querySelector('.v62-frases');
 if(fotoDT25&&S===carreraFoto25){
   const perfil=new Image();perfil.src=fotoDT25;perfil.className='tv25-avatar';perfil.alt='DT';rotulo.append(perfil)
 }
 const respuestas=[tr('Sostengo mi idea','Mantenho a ideia','Stick to the plan'),tr('Respaldo al grupo','Confio no grupo','Back the squad'),tr('Vamos a ganar','Vamos vencer','We’ll win'),tr('Partido a partido','Jogo a jogo','One game at a time')];
 acciones?.querySelectorAll('button').forEach((boton,i)=>{
   boton.title=boton.firstChild.textContent;boton.textContent=respuestas[i]||boton.title;
   const ver=()=>{if(actual!==final)mostrar(final);b.dataset.camara=i===1||i===3?'3':'2'};
   boton.addEventListener('pointerenter',ev=>{if(ev.pointerType==='mouse')ver()});
   boton.addEventListener('focus',ver)
 });
 const hablar=root.querySelector('.tv25-hablar');
 if(hablar){hablar.textContent=tr('Hablar o escribir','Falar ou escrever','Speak or type');hablar.onclick=(()=>{
   const anterior=hablar.onclick;
   return ()=>{mostrar(final);anterior()}
 })()}
 const omitir=root.querySelector('button[onclick^="tmp.lecturaPrensa"]');
 const pie=crear(tv,'div','deb25-pie');
 if(hablar)pie.append(hablar);
 if(acciones)pie.append(acciones);
 if(omitir)pie.append(omitir);
 if(fin){
   const efecto=root.querySelector('.efecto'),seguir=root.querySelector('[onclick^="cerrarConferencia"]');
   if(efecto)pie.append(efecto);if(seguir)pie.append(seguir)
 }
 root.prepend(tv);mostrar(reducido.matches?final:0);
 escena.onclick=()=>mostrar(final);
}

// Plantel A. Previsualización local de la dupla, confirmación por el control de juego.
let kitDelCampo25;
(function campoPlantel25(){
const root=document.getElementById("s-plantel");if(!root)return;
const defs=`<defs>

<linearGradient id="can25-folds"><stop stop-color="white" stop-opacity=".15"/><stop offset=".125" stop-opacity=".02"/><stop offset=".23" stop-opacity=".4"/><stop offset=".3" stop-color="white" stop-opacity=".14"/><stop offset=".4" stop-opacity=".06"/><stop offset=".55" stop-opacity=".2"/><stop offset=".68" stop-color="white" stop-opacity=".08"/><stop offset=".81" stop-opacity=".46"/><stop offset="1" stop-color="white" stop-opacity=".19"/></linearGradient>
<linearGradient id="can25-light" x2=".25" y2="1"><stop stop-color="#ffffe0" stop-opacity=".47"/><stop offset=".29" stop-color="#ffffff" stop-opacity=".08"/><stop offset="1" stop-opacity=".35"/></linearGradient>
<path id="can25-forma" d="M34 4Q50 10 66 4L85 11Q89 12 91 18L99 41 82 48 76 36 78 88 Q50 93 22 88 L24 36 18 48 1 41 9 18Q11 12 15 11Z"/>
<pattern id="can25-red" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4V0H4" fill="none" stroke="#fff" stroke-width=".8"/></pattern>
</defs>`;
function shirt(id,gk=false){return `<svg aria-hidden="true" class="cp-kit" viewBox="-1 1 102 94"><use href="#can25-forma" fill="${gk?'#cd882c':id.primario}" stroke="#ebe9dd99" stroke-width="1.3"/>
${gk?'':`${franja(id)}`}
<path d="M34 4Q50 14 66 4Q60 24 50 23Q39 22 34 4" fill="#081325" stroke="#bbb49c" stroke-width="1.2"/>
<path d="M2 38L19 45M81 45L98 38" stroke="#f5e7cf" stroke-width="3"/><path d="M3 35L20 42M80 42L97 35" stroke="${id.secundario}" stroke-width="2"/>
<path d="M23 35L18 14 26 26 28 58M77 37L84 14 74 28 72 54M23 86L38 50 32 82 51 75 43 88M74 85L64 61 67 83" fill="#03091c" opacity=".3"/>
<use href="#can25-forma" fill="url(#can25-folds)"/><use href="#can25-forma" fill="url(#can25-light)"/>
<path d="M11 17Q13 12 32 6M69 6L86 13M24 85Q47 89 76 85" fill="none" stroke="#fff6dc" opacity=".47"/>
<image href="${id.escudo}" x="60" y="25" width="13" height="13"/></svg>`}
const lineas=`<svg aria-hidden="true" class="cp-lineas" viewBox="0 0 1050 680" preserveAspectRatio="none"><g stroke="currentColor" stroke-width="2" fill="none"><path d="M1 1H1049V679H1ZM525 0V680M0 138H165V542H0M1050 138H885V542H1050M0 248H55V432H0M1050 248H995V432H1050M165 267A91.5 91.5 0 0 1 165 413M885 267A91.5 91.5 0 0 0 885 413M1 13Q12 12 13 1M1037 1Q1038 12 1049 13M1 667Q12 668 13 679M1037 679Q1038 668 1049 667"/><circle cx="525" cy="340" r="91.5"/><path fill="url(#can25-red)" d="M0 303H-23V377H0M1050 303H1073V377H1050"/></g><path d="M525 340h1M110 340h1M940 340h1" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>`;
function franja(id){
 const color=id.secundario;
 if(id.especial==='boca')return `<path fill="${color}" d="M24 36H76V56H24Z"/>`;
 if(id.especial==='river')return '<path fill="#cc2031" d="M24 64L76 9L82 14L76 34L23 88Z"/>';
 if(['penarol','barcelona'].includes(id.especial))return `<path fill="${color}" d="M27 9H36V89H27ZM45 20H55V90H45ZM64 9H73V89H64Z"/>`;
 if(['madrid','nacional'].includes(id.especial))return '';
 return `<path d="M41 20H59V89H41Z" fill="#eee6d6"/><path d="M42.5 20H57.5V90H42.5Z" fill="${color}"/>`;
}
kitDelCampo25={shirt,defs,lineas};
let vista,gestion,ultimo;
function montar(g){
 const once=window.__once,banco=window.__banco;
 if(once?.length!==11||!banco||typeof cambiarDesdeTitular!=='function')return;
 const id=identidad25(S.club,S.division),el=document.createElement('section');
 const txt=s=>escapeHTML(String(s)),reserva=tr('Suplentes','Reservas','Bench'),libre=tr('Elegí un titular o un suplente.','Escolha um titular ou reserva.','Choose a starter or substitute.');
 const nombre=j=>txt(j.nom.trim().replace(/^(\S)\S*\s+/,'$1. '));
 const detalle=j=>txt(j.nom+' · '+posTxt(j)+' · '+condicionInterior(j)+(j.canteraDT?' · '+tr('Cantera','Base','Academy'):''));
 const vale=(i,k)=>disponible(banco[k])&&(typeof window.penalidadPuesto==='function'||encaje(banco[k],once[i].rol)<2);
 const marca=(j,r)=>{
   if(encaje(j,r)<2)return '';
   if(!window.puestoConocido?.(j,r))return '¿?';
   const valor=window.ajustePuesto(j,r);
   return valor>0?'+'+valor:String(valor).replace('-','−')
 };
 const rendimiento=(j,r)=>marca(j,r)==='¿?'?'¿?':Math.max(28,efectivo(j)+(window.ajustePuesto?.(j,r)??-(window.penalidadPuesto?.(j,r)||0)));
 const capaz=k=>once.some((o,i)=>vale(i,k));
 const texto=ultimo&&ultimo.club===id.nombre&&once.some(o=>o.jug.nom===ultimo.entra)?ultimo:null;
 ultimo=null;
 el.className='cp-escena';if(tmp.selBanco)g.classList.add('cp-abierta');
 const dibujo=(o,i)=>{
   // Girar los ejes de la formación. Dar aire al central y al pivote en línea de tres.
   const triple=once.filter(p=>p.rol==='DFC').length===3;
   let x=o.y,y=o.x;
   if(triple&&o.rol==='DFC')x=24;

      if(o.rol==='POR')x=6.5;
   if(o.rol==='DC'&&y!==50)y=y<50?36:64;

   if(o.rol==='DFC'&&!triple){x=21;y=y<50?34:66}
   if(o.rol==='MC'&&!triple&&once.some(p=>p.rol==='MCD')){x=55;y=y<50?24:76}
   if(triple&&o.rol==='MC'&&y!==50&&once.filter(p=>p.rol==='MC').length===3)y=y<50?31:69;
   if(triple&&o.rol==='MC'&&y===50)x=60;
   const anchoMovil=y;
   if(triple&&once.some(p=>p.rol==='CAI')){
     if(o.rol==='MC'&&y!==50){x=41;y=y<50?29:71}
     if(o.rol==='CAI'||o.rol==='CAD')x=56;
   }
   const escala=1/(1-(y/100-.5)*.24);
   const j=o.jug,signo=marca(j,o.rol),dato=signo==='¿?'?efectivo(j):o.rt;
   return `<button type="button" class="cp-j" data-i="${i}" style="--x:${50+(x-50)*escala}%;--y:${50+(y-50)*escala}%;--a:${anchoMovil}%;--b:${100-x}%" aria-label="${detalle(j)} · ${txt(tRol(o.rol))} · ${dato}" title="${detalle(j)}">
    <span>${shirt(id,o.rol==='POR')}<em>${dato}</em>${signo?'<i class="dt25-ajuste '+(signo.startsWith('+')?'dt25-oro':'')+'">'+signo+'</i>':o.adapta?'<i>!</i>':''}</span><b>${nombre(j)}${j.canteraDT?' ✦':''}</b></button>`;
 };
 el.innerHTML=`<svg width="0" height="0" aria-hidden="true" style="position:absolute">${defs}</svg>
 <div class="cp-espacio"><div class="cp-lienzo"><div class="cp-piso">${lineas}</div>${once.map(dibujo).join('')}</div></div>
 <div class="cp-lateral"><div class="cp-dupla"></div><div class="cp-cab"></div>
 <div class="cp-lista">${banco.map((j,k)=>`<button type="button" data-k="${k}" class="cp-res" title="${detalle(j)}" aria-label="${detalle(j)} · ${efectivo(j)}" ${capaz(k)?'':'disabled'}>
 <span>${txt(siglaRol(posDe(j)[0]))}</span><b>${txt(j.nom)}${j.canteraDT?' ✦':''}${!disponible(j)||j.fat>=55||Math.abs(j.forma)>=2?`<small>${txt(condicionInterior(j))}</small>`:''}</b><em>${efectivo(j)}</em></button>`).join('')}</div></div>
 <div class="cp-pie"><button type="button" class="cp-volver"></button><span role="status"></span><button type="button" class="cp-ok">${tr('Confirmar cambio','Confirmar troca','Confirm substitution')} →</button></div>`;
 const q=s=>el.querySelector(s),tit=[...el.querySelectorAll('.cp-j')],sup=[...el.querySelectorAll('.cp-res')];
 let sale=-1,entra=-1;
 const volver=q('.cp-volver'),ok=q('.cp-ok'),aviso=q('[role=status]');
 function actualizar(){
   const a=once[sale],b=banco[entra],listo=a&&b&&vale(sale,entra);
   el.classList.toggle('cp-compara',!!a);
   el.toggleAttribute('data-eligiendo',!!(a||b));
   tit.forEach((n,i)=>{
     n.setAttribute('aria-pressed',String(i===sale));n.disabled=!!b&&!vale(i,entra);
     const comparar=b&&(!a||sale===i);
     const em=n.querySelector('em'),m=comparar?marca(b,once[i].rol):'';
     em.dataset.base??=em.textContent;
     em.textContent=comparar?(m||efectivo(b)):em.dataset.base;
     const previo=n.querySelector('i');if(previo)previo.hidden=!!comparar;
     em.classList.toggle('dt25-oro',m.startsWith('+'));
   });
   sup.forEach((n,k)=>{
     const perdida=a?marca(banco[k],a.rol):'';
     const nota=n.querySelector('em');
     nota.textContent=perdida||efectivo(banco[k]);
     nota.classList.toggle('cp-costo',perdida.startsWith('−'));nota.classList.toggle('dt25-oro',perdida.startsWith('+'));
     n.setAttribute('aria-label',detalle(banco[k])+' · '+efectivo(banco[k])+(perdida?' '+perdida:''));
     n.hidden=!!a&&!vale(sale,k);n.setAttribute('aria-pressed',String(k===entra));
   });
   const cantidad=sup.filter(n=>!n.hidden).length;
   q('.cp-cab').textContent=(a?tr('Disponibles','Disponíveis','Available'):reserva)+'  ·  '+cantidad;
   if(!a)insigniaDT25(q('.cp-cab'));
   const par=(j,et,v)=>`<div><small>${et}</small>${j?shirt(id,a.rol==='POR'):'<strong>?</strong>'}<b>${j?nombre(j)+' · '+v:'—'}</b></div>`;
   q('.cp-dupla').innerHTML=a?`<p>${txt(tRol(a.rol))}</p><div>${par(a.jug,tr('↓ Sale','↓ Sai','↓ Off'),marca(a.jug,a.rol)==='¿?'?'¿?':a.rt)}${par(b,tr('↑ Entra','↑ Entra','↑ On'),b&&rendimiento(b,a.rol))}</div>`:'';
   const pistaPuesto=listo&&window.corazonadaPuesto?.(b,a.rol);
   if(pistaPuesto){
     const mensaje=document.createElement('small');mensaje.className='dt25-pista';
     mensaje.setAttribute('role','status');mensaje.textContent=pistaPuesto;
     q('.cp-dupla').append(mensaje)
   }
   volver.textContent=a||b?tr('← Cancelar','← Cancelar','← Cancel'):tr('Fichas y detalles','Fichas e detalhes','Player details');
   ok.hidden=!listo;
   const fuera=listo&&marca(b,a.rol);
   ok.textContent=tr('Confirmar cambio','Confirmar troca','Confirm substitution')+(fuera?' · '+fuera:'')+' →';
   aviso.textContent=listo?'↓ '+a.jug.nom+'    ↑ '+b.nom:a?(cantidad?tr('Elegí el relevo','Escolha a troca','Choose a replacement'):tr('Sin relevo disponible','Sem reserva disponível','No eligible replacement')):b?b.nom+' · '+posTxt(b):texto?'↑ '+texto.entra+'   ↓ '+texto.sale:libre;
 }
 function limpiar(){
   sale=entra=-1;actualizar();q('.cp-lista').scrollTop=0;
 }
 el.addEventListener('click',e=>{
   const n=e.target.closest('button');if(!n||n.disabled)return;
   if(n===volver){
     if(sale>=0||entra>=0){limpiar();return}
     g.classList.toggle('cp-abierta');
     if(g.classList.contains('cp-abierta'))g.scrollIntoView({block:'start'});
     return;
   }
   if(n===ok){
     if(window.__once!==once||window.__banco!==banco||!vale(sale,entra))return;
     ultimo={club:id.nombre,entra:banco[entra].nom,sale:once[sale].jug.nom};
     cambiarDesdeTitular(sale,entra);
     const dialogo=document.getElementById('v73-fuera');
     if(dialogo){
       const transaccion=ultimo;
       dialogo.addEventListener('close',()=>{if(ultimo===transaccion)ultimo=null},{once:true})
     }
     return;
   }
   if(n.dataset.i!=null)sale=sale===+n.dataset.i?-1:+n.dataset.i;
   if(n.dataset.k!=null)entra=entra===+n.dataset.k?-1:+n.dataset.k;
   actualizar();
   if(matchMedia('(max-width:900px)').matches){
     const destino=sale>=0?el.querySelector('.cp-pie'):el.querySelector('.cp-espacio');
     destino.scrollIntoView({block:'nearest',behavior:reducido.matches?'instant':'smooth'});
   }
   if(sale>=0&&entra<0)q('.cp-lista').scrollTop=0;
 });
 el.addEventListener('keydown',e=>{if(e.key==='Escape')limpiar()});
 function previo(n){
   if(entra>=0||sale>=0)n=null;
   tit.forEach((t,i)=>t.toggleAttribute('data-cubre',!!n&&vale(i,+n.dataset.k)&&/^(?:$|\+|0)/.test(marca(banco[+n.dataset.k],once[i].rol))));
 }
 for(const n of sup){
   n.onpointerenter=n.onfocus=()=>previo(n);
   n.onpointerleave=n.onblur=()=>previo(null);
 }
 el.addEventListener('click',()=>previo(null));
 el.addEventListener('pointermove',e=>{
   if(reducido.matches||e.pointerType==='touch'||document.hidden)return;
   el.style.setProperty('--dx',(e.clientX/innerWidth-.5)*12+'px');
   el.style.setProperty('--dy',(e.clientY/innerHeight-.5)*8+'px');
 },{passive:true});
 actualizar();g.before(el);gestion=g;vista=el;
 if(texto){volver.focus({preventScroll:true});if(matchMedia('(max-width:900px)').matches)el.scrollIntoView({block:'nearest'})}
}
const pausa=document.getElementById("s-club");
function revisar(){
 const sede=root.matches('.on[data-sala25=once]')?root:
   pausa?.matches('.on.m25-parada[data-once25=si]')?pausa:null;
 const g=encendido&&sede?sede.querySelector('.gestion-editorial'):null;
 if(g===gestion)return;
 vista?.remove();gestion?.classList.remove('cp-abierta');vista=gestion=null;
 if(g)montar(g);
}
const cambios=new MutationObserver(revisar);
if(pausa)cambios.observe(pausa,{childList:true,attributes:true,attributeFilter:['data-once25','class']});
cambios.observe(root,{childList:true,attributes:true,attributeFilter:['data-sala25','class']});
revisar();
})();

// Una sola elección. Los tres botones y el inicio de temporada siguen en su sitio.
(function focoAnual25(){
 const root=document.getElementById('s-planteo');
 if(!root)return;
 let previo,pendiente=false;
 root.addEventListener('click',e=>{
   if(e.target.closest('.fp25 .v14-focos .card'))pendiente=true;
 },true);
 function montar(){
   const plan=root.querySelector('.v14-plan');
   if(previo&&plan===previo.plan&&encendido){
     const comparar=root.querySelector('[data-detalle="comparar-focos"]');
     if(comparar&&!comparar.querySelector('.fp-rival')){
       const filas=comparar.querySelectorAll('p');
       plan.querySelectorAll('.v14-focos .card').forEach((b,i)=>{
         const duelo=b.querySelector('.v37-duelo'),ver=b.querySelector('.v37-ver');
         if(!filas[i]||!ver)return;
         const nota=document.createElement('span');nota.className='fp-rival';
         nota.textContent=ver.textContent+(duelo?' · '+Array.from(duelo.children,n=>n.textContent).join(' '):'');
         filas[i].append(nota);
       });
     }
     return;
   }
   if(previo&&(!encendido||previo.plan!==plan)){
     const {plan:p,titulo,nota}=previo;
     if(p.isConnected){
       p.classList.remove('fp25');root.querySelectorAll('.fp-rival').forEach(n=>n.remove());
       p.querySelector('h2').textContent=titulo;
       p.querySelector('#v14-foco-efecto').textContent=nota;
       p.querySelectorAll('.fp-dato,.fp-titulo').forEach(n=>n.remove());
       p.querySelectorAll('.v14-focos button').forEach(n=>n.removeAttribute('aria-pressed'));
     }
     previo=null;
   }
   if(!encendido||!plan||previo||!root.classList.contains('on'))return;
   const opciones=[...plan.querySelectorAll('.v14-focos button.card')];
   const h=plan.querySelector('h2'),efecto=plan.querySelector('#v14-foco-efecto');
   if(opciones.length!==3||!h||!efecto)return;
   let datos;
   try{datos=lecturaFoco()}catch{return}
   if(datos.length!==opciones.length||datos.some((d,i)=>!opciones[i].getAttribute('onclick')?.includes("'"+d.F.id+"'")))return;
   previo={plan,titulo:h.textContent,nota:efecto.textContent};
   plan.classList.add('fp25');
   h.textContent=tr('¿Qué vas a entrenar más?','O que você vai treinar mais?','What will you focus on?');
   const cab=document.createElement('div');cab.className='fp-titulo';
   cab.textContent=tr('Rivales que te superan en cada fase','Rivais que levam vantagem em cada fase','Opponents with an edge in each phase');
   opciones[0].parentElement.before(cab);
   let elegido;
   opciones.forEach((b,i)=>{
     const d=datos[i],marca=document.createElement('span');
     marca.className='fp-dato';
     marca.textContent=d.n?d.pierde+tr(' de ',' de ',' of ')+d.n:'—';
     b.append(marca);b.setAttribute('aria-pressed',String(b.classList.contains('sel')));
     if(b.classList.contains('sel'))elegido=b;
   });
   efecto.textContent=elegido?tr('El efecto depende del rival y de tu plan.','O efeito depende do rival e do plano.','The effect depends on your opponent and plan.'):tr('Elegí qué entrenar. Podés cambiarlo cada temporada.','Escolha uma fase para liberar a temporada.','Choose a phase to unlock the season.');
   if(elegido&&!datos[opciones.indexOf(elegido)].pierde)efecto.textContent=tr('Ya competís bien en esta fase. El beneficio puede ser menor.','Você já compete bem aqui. O ganho pode ser menor.','You already do well here. The benefit may be smaller.');
   const n=elegido&&datos[opciones.indexOf(elegido)].pierde;
   if(n)efecto.textContent=tr('Trabajás un punto débil ante '+n+(n===1?' rival.':' rivales.'),'Você treina uma fraqueza contra '+n+(n===1?' rival.':' rivais.'),'You target a weakness against '+n+(n===1?' opponent.':' opponents.'));
   if(pendiente&&elegido)elegido.focus({preventScroll:true});
   pendiente=false;
 }
 const obs=new MutationObserver(montar);
 obs.observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 obs.observe(portada,{attributes:true,subtree:true,attributeFilter:['aria-checked']});
 montar();
})();

// Plan B. La primera capa se dedica a elegir. El trabajo de cancha se abre a pedido.
(function planLiga25(){
 const raiz=document.getElementById('s-planteo');
 if(!raiz)return;
 const tareas={
 tres:['Salida con arquero y tres apoyos contra tres que presionan. Puntúa el pase al volante que queda detrás de la primera línea.','Si el 5 baja, un interior debe ofrecerse más arriba.','El receptor puede girar y jugar hacia adelante.'],
 laterales:['Dos carriles exteriores. Atraé la presión con un central y buscá al lateral libre del lado opuesto.','Si los dos laterales suben, protegé el centro ante una pérdida.','El lateral recibe de frente y tiene un pase interior.'],
 largo:['El arquero juega largo al 9. Dos volantes se escalonan para disputar el rebote y cubrir una pérdida.','Si todos atacan el duelo, nadie cubre la segunda pelota.','Tras el primer contacto, el equipo conserva o recupera la pelota.'],
 presion:['Salida rival desde el arquero. Cuando juega al lateral, el extremo salta, el 9 cierra la vuelta y el interior tapa el pase por dentro.','Si te saltan en largo, un central disputa y el otro cubre la espalda. El 5 va al rebote.','Forzás un pase atrás o un envío largo y controlás la segunda pelota.'],
 medio:['Defendé dos puertas interiores en mitad de cancha. Al pase a banda, el volante salta y el bloque se desplaza junto.','El extremo opuesto debe cerrarse sin perder de vista el cambio de frente.','El rival circula por fuera y no recibe de frente entre líneas.'],
 repliegue:['Defendé el área ante centros y pases atrás. Un jugador sale al poseedor y los demás reparten primer palo, segundo palo y rebote.','Si todos retroceden hasta el arco, queda libre la frontal.','El despeje encuentra una salida y evita un segundo ataque.'],
 centros:['Ataque por banda. El 9 rompe al primer palo, el extremo opuesto llega al segundo y el interior espera el pase atrás.','Dejá cobertura para el contraataque si rechazan el centro.','El remate llega desde una zona libre, sin que dos atacantes ocupen el mismo espacio.'],
 dentro:['En tres cuartos, el 9 fija a un central y un interior recibe entre líneas. El extremo inicia la diagonal al perfilarse el pasador.','Si el rival cierra el pase, conservá amplitud para salir por fuera.','Un compañero recibe a espaldas de la defensa sin quedar adelantado.'],
 cambio:['Juntá pases en una banda. Cuando el bloque rival se cierre, el 5 cambia de frente al extremo opuesto.','Si el extremo se cierra antes del pase, perdés amplitud.','El extremo recibe con tiempo para encarar antes de que llegue la ayuda.']
 };
 const esc=v=>escapeHTML(String(v));
 // Esquemas de entrenamiento. Las posiciones ilustran la consigna, no son datos de seguimiento.
 function dibujo(op){
   const rutas={
     tres:['38,66 103,35 108,99 172,67 254,33 248,99','142,46 147,93 213,70','M163 67L101 67','M47 61L93 38 M114 32L241 32',50,67],
     laterales:['30,67 94,36 94,99 174,61 235,20 239,111','137,33 144,84 222,59','M238 111L302 111','M102 37Q159 118 227 110',105,41],
     largo:['30,66 92,30 99,103 192,44 192,96 300,62','134,67 179,18 263,35 317,74','M199 93L264 77 M201 46L261 51','M41 59Q171 -20 292 54',43,66],
     presion:['76,69 137,30 154,96 190,63 230,32 273,79','114,72 192,20 269,19 298,57 302,106 354,68','M236 26L256 19 M280 74Q289 70 290 61 M147 30L177 22','M292 49L277 28',309,52],
     medio:['79,26 79,68 79,108 159,31 159,70 159,108 236,61','129,52 212,33 213,96 280,58','M168 31L199 31 M161 60L181 49 M159 98L171 80','M271 54L224 37',270,66],
     repliegue:['31,67 79,42 73,72 86,104 149,61 169,29','103,54 105,83 208,19 215,93','M160 29L194 21 M137 61L114 64','M200 15Q129 10 93 35',220,21],
     centros:['130,63 208,36 222,107 270,67 294,17','212,71 271,29 303,55 313,83 354,67','M276 60L320 41 M232 107L313 97 M214 43L256 61','M305 18Q344 28 331 86',306,13],
     dentro:['80,73 165,37 220,78 254,25 275,93','193,53 259,59 293,79 354,66','M264 26Q302 24 324 53 M280 85L285 69','M231 76L315 58',232,83],
     cambio:['97,64 159,91 182,28 249,27 270,108','150,40 213,48 264,52 245,15 354,66','M277 105L323 104','M191 31Q263 52 262 96',193,24]
   };
   const ruta=rutas[op.id];if(!ruta)return '';
   const [equipo,rival,mueve,pase,x,y]=ruta;
   const jugadores=(s,propio)=>s.split(' ').map(par=>`<g transform="translate(${par})">${propio?'<circle r="6.6" fill="#efcc86" stroke="#fff4ce" stroke-width="1.2"/>':'<path d="M-5 -5L5 5M5 -5L-5 5" stroke="#d6e2dd" stroke-width="2.4" stroke-linecap="round"/>'}</g>`).join('');
   const inv=['tres','largo','laterales','medio','repliegue'].includes(op.id);
   return `<svg viewBox="0 0 390 134" aria-hidden="true" class="lb-croquis">
     <defs><marker id="lb-flecha" viewBox="0 0 8 8" markerWidth="5" markerHeight="5" refX="7" refY="4" orient="auto-start-reverse"><path d="M0 0L8 4L0 8Z" fill="#f9d48e"/></marker></defs>
     <g transform="${inv?'translate(390 0) scale(-1 1)':''}" stroke="#d0decc" stroke-opacity=".43" stroke-width="1.15" fill="none">
       <path d="M7 6H378V128H7ZM378 21H316V113H378M378 43H354V91H378M378 54H386V80H378M316 49Q297 67 316 85M82 6V128"/><circle cx="82" cy="67" r="32"/><circle cx="336" cy="67" r="1.6"/></g>
     <g fill="none" stroke-width="2"><path d="${pase}" stroke="#f9d48e" stroke-dasharray="5 4" marker-end="url(#lb-flecha)"/>${mueve.split(' M').map((s,i)=>`<path class="lb-trazo" d="${i?'M':''}${s}" pathLength="1" stroke="#f9d48e" marker-end="url(#lb-flecha)"/>`).join('')}</g>
     ${jugadores(rival,false)}${jugadores(equipo,true)}<circle cx="${x}" cy="${y}" r="4" fill="white" stroke="#152120"/>
   </svg>`;
 }

 let recordar=null,observadorTabla;
 function pintar(plan){
   const f=plan.querySelector('.v14-focos'),datos=lecturaFoco(),btn=[...f.querySelectorAll('.card')];
   const liga=S.temp,lista=(liga.equipos.length?liga.equipos:liga.copa?.equipos||[]).filter(e=>!e.yo);
   if(!lista.length||lista.some(e=>!e.club?.n)||datos.length!==btn.length)return;
   const yo=yoParaPlan(),auto=autoSiJuego(tmp.f,tmp.e);
   const cruces=datos.map(d=>lista.map(e=>ventaja(d.F.id,d.op.id,yo,{f:e.f,e:e.e,attrs:e.attrs},auto)));
   const indices=lista.map((_,i)=>i);
   const sel=btn.findIndex(e=>e.classList.contains('sel')),rec=btn.findIndex(b=>b.querySelector('.v37-badge'));
   const k=sel<0?Math.max(0,rec):sel,d=datos[k],op=d.op;
   const fases=[tr('Salida','Saída','Build-up'),tr('Defensa','Defesa','Defence'),tr('Llegada','Ataque','Attack')];
   const estado=v=>v.adv<-.05?'−':v.adv>.05?'+':'=';
   const peor=indices.reduce((a,b)=>cruces[k][b].adv<cruces[k][a].adv?b:a);
   const tareasES=typeof IDIOMA==='undefined'||IDIOMA==='es';
   const he=tr('Ver ejercicio','O que treinar','What to practise');
   const teoria=tareasES&&tareas[op.id];
   const texto=teoria?teoria[0]:L(d.F.ctx);
   const nombres=document.createElement('div');nombres.className='lb-nombres';
   nombres.innerHTML=`<b>${tr('Rival','Rival','Opponent')}</b>`+lista.map((e,i)=>`<button type="button" data-rival="${i}">${escudo(e.club,24)}<span>${esc(e.club.n)}</span></button>`).join('');
   const panel=document.createElement('aside');panel.className='lb-informe';
   const consejo=sel<0?tr('Sugerencia','Sugestão','Suggestion'):tr('Tu prioridad','Sua prioridade','Your priority');
   const modelo=tmp.m||S.modelo||{};
   const guia=tr('Los cinco momentos','Por que estes três focos?','Why these three priorities?');
   const intro=tr('Son tres duelos que el juego compara rival por rival. Con pelota separa la salida y la llegada. Sin pelota evalúa cómo frenás su salida. Las transiciones se definen en tu modelo y la pelota parada se resuelve en el partido.','A equipe treina todos os momentos. Escolha onde investir mais tempo. A tabela compara três situações contra cada rival.','Your squad trains every moment of play. Pick one for extra time. The table compares three situations against each opponent.');
   panel.innerHTML=`<small>${consejo}</small><h3>${esc(L(op.n))}</h3>${dibujo(op)}
   <div class="lb-caso" aria-live="polite"></div>
   <details><summary>${he}</summary><p>${esc(L(op.d))}</p><p>${esc(texto)}</p>${teoria?`<b>Si sale mal</b><p>${teoria[1]}</p><b>Cómo lo evaluás</b><p>${teoria[2]}</p>`:''}</details>
   <details><summary>${guia}</summary><p>${intro}</p>
   ${MOMENTOS.map(m=>{
      const eleccion=opMomento(m.id,modelo[m.id]);
      return `<b>${esc(L(m.n))} · ${esc(L(eleccion?.n))}</b><p>${esc(L(eleccion?.d))}</p>`
   }).join('')}
   <b>${tr('Pelota parada','Bola parada','Set pieces')}</b><p>${tr('En el partido podés resolver jugadas a favor y en contra. Por ejemplo, defender el primer palo y asignar quién toma el rebote.','No jogo há decisões ofensivas e defensivas, como proteger a primeira trave e cobrir o rebote.','Match decisions include attacking and defending set pieces, such as guarding the near post and covering the rebound.')}</p>
   <button class="lb-modelo" type="button">${tr('Ajustar los cuatro momentos de juego','Ajustar os quatro momentos','Adjust the four moments of play')} →</button></details>`;
   function rival(i){
     const e=lista[i],v=cruces[k][i];
     for(const b of nombres.querySelectorAll('[data-rival]'))b.setAttribute('aria-pressed',String(Number(b.dataset.rival)===i));
     f.querySelectorAll('[data-fila]').forEach(n=>n.toggleAttribute('data-cruce',Number(n.dataset.fila)===i));
     const caso=panel.querySelector('.lb-caso');
     let razon=porQue(d.F.id,op.id,{...v,coh:false},e.club.n);
     if(tareasES&&op.id==='presion'){
       razon=v.por.startsWith('saltan')?'Pueden saltar la presión en largo. Coordiná quién disputa y quién cubre.':
         v.mios<v.suyos?'Presionás con '+v.mios+' contra '+v.suyos+'. Orientá el pase hacia la banda para aislar al receptor.':
         'Presionás con '+v.mios+' contra '+v.suyos+'. Si uno salta tarde, les dejás una salida corta.';
       if(v.por.includes('mano'))razon+=' Atrás quedás mano a mano.';
     }
     caso.innerHTML=`<div class="lb-equipo">${escudo(e.club,27)}<b>${esc(e.club.n)}</b><span>${esc(e.f)}</span></div><p>${esc(razon)}</p>`;
   }
   const indice=lista.findIndex(e=>e.club.n===recordar?.nombre);

   nombres.onclick=e=>{const n=e.target.closest('[data-rival]');if(n){rival(+n.dataset.rival);nombres.dataset.consulta=n.dataset.rival}};
   panel.querySelector('.lb-modelo').onclick=()=>{
     const det=raiz.querySelector('details.v14-detalle');
     if(det){det.open=true;det.scrollIntoView({block:'start'});det.querySelector('summary')?.focus({preventScroll:true})}
   };
   const wrap=document.createElement('div');wrap.className='lb-tabla';
   f.before(wrap);wrap.append(f);f.prepend(nombres);wrap.after(panel);
   const posicion=recordar?.scroll;
   recordar=null;
   f.addEventListener('click',evento=>{
     if(!evento.target.closest('.card'))return;
     const j=evento.target.closest('[data-signo]')?.dataset.fila??nombres.dataset.consulta;
     recordar={nombre:lista[j]?.club.n,scroll:wrap.scrollTop};
   },true);
   btn.forEach((b,i)=>{
     const c=document.createElement('span');c.className='lb-col';
     c.innerHTML=`<b>${fases[i]}<small>${datos[i].pierde} / ${lista.length}</small></b>`+cruces[i].map((v,j)=>`<span data-fila="${j}" data-signo="${estado(v)}" aria-label="${esc(lista[j].club.n)} ${estado(v)}">${estado(v)}</span>`).join('');
     b.append(c);
   });
   const activo=indice>=0?indice:peor;
   rival(activo);
   const pag=document.createElement('button');
   pag.type='button';pag.className='lb-pag';
   const cabecera=nombres.querySelector('b');
   const filas=[...nombres.querySelectorAll('[data-rival]')];
   const actualizarPagina=()=>{
     const alto=filas[0].offsetHeight;
     if(!alto)return;
     const n=Math.max(1,Math.floor((wrap.clientHeight-cabecera.offsetHeight+1)/alto));
     const primero=Math.min(lista.length-1,Math.round(wrap.scrollTop/alto));
     const fin=wrap.scrollTop+wrap.clientHeight>=wrap.scrollHeight-2?lista.length:Math.min(lista.length,primero+n);
     pag.hidden=wrap.scrollHeight<=wrap.clientHeight+1;
     pag.textContent=(primero+1)+'–'+fin+' / '+lista.length+(fin===lista.length?' ↑':' ↓');
     pag.setAttribute('aria-label',fin===lista.length?tr('Volver al inicio','Voltar ao início','Back to top'):tr('Más rivales','Mais adversários','More opponents'));
     pag.onclick=()=>wrap.scrollTo({top:fin===lista.length?0:fin*alto,behavior:reducido.matches?'instant':'smooth'});
   };
   cabecera.append(pag);
   wrap.addEventListener('scroll',actualizarPagina,{passive:true});
   observadorTabla?.disconnect();if(typeof ResizeObserver==='function'){
     observadorTabla=new ResizeObserver(actualizarPagina);
     observadorTabla.observe(wrap);
   }
   requestAnimationFrame(()=>{
     if(!wrap.isConnected)return;
     wrap.scrollTop=posicion??(activo*filas[0].offsetHeight>wrap.clientHeight-cabecera.offsetHeight-filas[0].offsetHeight?activo*filas[0].offsetHeight:0);
     actualizarPagina();
   });
   btn[k].classList.add('lb-fase');
   plan.classList.add('lb-activo');
   plan.querySelector('h2').textContent=tr('¿Dónde te sacan ventaja?','Qual é o foco da temporada?','Where will you focus this season?');
   const corto=plan.querySelector('.v37-corto')||raiz.querySelector('.v37-corto');
   if(corto){
     corto.dataset.original=corto.textContent;
     corto.textContent=tr('Trabajás todo el modelo. Elegís una prioridad extra. El efecto depende del rival y del plan que uses.','Você treina todo o modelo e escolhe uma prioridade extra. O efeito depende do rival e do plano.','Train the full model and pick one extra priority. Its effect depends on the opponent and plan.');
   }
   const leyenda=plan.querySelector('.fp-titulo');
   leyenda.innerHTML='<span>− '+tr('Ventaja rival','Rival','Opponent')+'</span><span>= '+tr('Parejo','Equilíbrio','Even')+'</span><span>+ '+tr('Ventaja tuya','Você','You')+'</span>';
   const ef=plan.querySelector('#v14-foco-efecto');
   ef.textContent=sel<0?tr('Elegí una columna para entrenarla. Tocá un rival para analizarlo.','Escolha uma coluna. Toque no rival para ver o duelo.','Choose a column. Tap an opponent to see the match-up.'):
    d.pierde?tr('Entrenás una debilidad ante '+d.pierde+' de '+d.n+' rivales.','Você treina uma fraqueza contra '+d.pierde+' de '+d.n+' rivais.','You target a weakness against '+d.pierde+' of '+d.n+' opponents.'):
    tr('Ningún rival tiene ventaja en esta fase.','Nenhum adversário leva vantagem nessa fase.','No opponent has an edge in this phase.');
 }
 raiz.addEventListener('pointermove',e=>{
   if(!encendido||reducido.matches||document.hidden||e.pointerType==='touch'||!raiz.querySelector('.lb-activo'))return;
   raiz.style.setProperty('--lb-x',(e.clientX/innerWidth-.5)*22+'px');
   raiz.style.setProperty('--lb-y',(e.clientY/innerHeight-.5)*12+'px');
 },{passive:true});
 function actualizar(){
   const p=raiz.querySelector('.fp25:not(.lb-activo)');
   if(encendido&&p&&raiz.classList.contains('on'))pintar(p);
   const viejo=raiz.querySelector('.lb-activo:not(.fp25)');
   if(viejo){observadorTabla?.disconnect();const corto=raiz.querySelector('.v37-corto[data-original]');if(corto){corto.textContent=corto.dataset.original;delete corto.dataset.original}
     const w=viejo.querySelector('.lb-tabla');
     viejo.querySelectorAll('.lb-col,.lb-informe,.lb-nombres').forEach(n=>n.remove());
     viejo.querySelector('.lb-fase')?.classList.remove('lb-fase');w.replaceWith(w.firstElementChild);viejo.classList.remove('lb-activo');
   }
 }
 new MutationObserver(actualizar).observe(raiz,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 actualizar();
})();

// El eje horizontal sigue a la pantalla. La primera lectura fija el agarre neutro.
function balanceo25(signal,ver){
 const sensor=window.DeviceOrientationEvent;
 if(!sensor)return;
 let base;
 const centro=()=>{base=null;ver(0,0)};
 const limitar=n=>Math.max(-1,Math.min(1,n));
 window.addEventListener('deviceorientation',e=>{
   if(document.hidden||reducido.matches||!encendido||(!activarSensor&&typeof sensor.requestPermission==='function'))return;
   if(!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return;
   const rad=Math.PI/180,giro=(screen.orientation?.angle??window.orientation??0)*rad;
   const a=Math.sin(e.gamma*rad)*Math.max(.65,Math.cos(e.beta*rad)),b=Math.sin(e.beta*rad);
   const u=a*Math.cos(giro)+b*Math.sin(giro),v=b*Math.cos(giro)-a*Math.sin(giro);
   if(!base||base.giro!==giro)base={u,v,giro};
   ver(limitar((u-base.u)*3.6),limitar((v-base.v)*2.4))
 },{signal,passive:true});
 window.addEventListener('orientationchange',centro,{signal});
 document.addEventListener('visibilitychange',centro,{signal});
 reducido.addEventListener('change',centro,{signal})
}

(function jornadas25(){
 const raiz=document.getElementById('s-temporada');
 if(!raiz)return;
 const crear=(p,t,c,s='')=>{const n=document.createElement(t);n.className=c;n.textContent=s;p.append(n);return n};let actual=null;
 function sincronizarFecha(){
   const fila=encendido&&raiz.classList.contains('on')&&typeof S!=='undefined'&&!S.esSeleccion&&raiz.querySelector('#tkPartidos .tk-p.yo');
   if(actual?.fila===fila)return;
   actual?.vida.abort();actual=null;
   if(!fila)return;
   const j=S.temp?.jornadas?.[S.temp.j],p=j?.res?.find(e=>e.yo);
   if(!p?.A?.club||!p.B?.club)return;
   if([...fila.querySelectorAll('.tk-eq')].some((e,i)=>e.textContent.trim()!==[p.A.club.n,p.B.club.n][i]))return;
   const vida=new AbortController();
   actual={vida,fila};
   pulsoLiga25(fila,p,vida.signal);
   const agenda=calendario25(S.temp,j,fila,vida.signal);
   posicionesFecha25(j,fila,vida.signal,agenda);
   // El ticker ya resolvió la jornada. Solo cambia su reloj de presentación.
   if(typeof MS_MIN!=='undefined'){
     const originales={...MS_MIN};
     MS_MIN[1]=190;MS_MIN[3]=63;MS_MIN[10]=19;
     let respiro,golHasta=0;
     const reloj=raiz.querySelector('#tkMin');
     const ritmo=()=>{
       const m=parseInt(reloj?.textContent,10)||0;
       const [a,b]=fila.querySelector('.tk-mar').textContent.match(/\d+/g)?.map(Number)||[0,0];
       const cierre=!reducido.matches&&demoraCierre25(m,a-b);
       fila.classList.toggle('cierre25',!!cierre&&tmp.vel===1);
       MS_MIN[1]=max(190,cierre||0,performance.now()<golHasta?580:0)
     };
     const avance=new MutationObserver(ritmo);
     if(reloj)avance.observe(reloj,{childList:true,characterData:true,subtree:true});
     const relojGol=new MutationObserver(()=>{
       if(tmp.vel!==1||tmp.saltar||!fila.isConnected)return;
       const minuto=parseInt(raiz.querySelector('#tkMin')?.textContent,10);
       if(!(minuto<89))return;
       clearTimeout(respiro);
       golHasta=performance.now()+(minuto>=41&&minuto<=45?0:2650);ritmo();
       respiro=setTimeout(ritmo,2655)
     });
     relojGol.observe(fila.querySelector('.tk-mar'),{childList:true,subtree:true,characterData:true});
     vida.signal.addEventListener('abort',()=>{
       avance.disconnect();fila.classList.remove("cierre25");relojGol.disconnect();clearTimeout(respiro);Object.assign(MS_MIN,originales)
     },{once:true})
   }
   if(j.sit?.auto){
     const sit=SITUACIONES.find(s=>s.id===j.sit.id);
     if(sit&&PRINCIPIOS[sit.p]){
       const logro=crear(fila,'div','j25-auto');logro.setAttribute('role','status');
       const bono=Math.round((j.sit.mult-1)*100);
       crear(logro,'small','',tr('Resuelto solo · Fuerza','Resolvido sozinho · Força','Automatic · Strength')+' +'+bono+'%');
       crear(logro,'span','',tr(...PRINCIPIOS[sit.p].n));
       const aviso=sonidoTiza25(vida.signal,false);
       aviso('golpe');
       const segundo=setTimeout(()=>aviso('golpe'),310);
       const ocultar=()=>logro.remove();
       const timer=setTimeout(ocultar,4400);
       vida.signal.addEventListener('abort',()=>{clearTimeout(segundo);clearTimeout(timer);ocultar()},{once:true})
     }
   }
   montar(fila,sedeBanda25(p.A.club,p.B.club,j.neutral||p.neutral),vida.signal,!!p.A.yo,!!(j.neutral||p.neutral)).catch(e=>{vida.abort();console.warn('Jornada 2.5D',e)})
 }
 async function montar(fila,id,signal,soyLocal,neutral){
   const tam=tamano25(),arte={};
   await Promise.all([hoja(),fondoBanda25(id).then(f=>arte.fondo=f),...['pasto','banco','lluvia'].map(async k=>{
     if(k==='lluvia'&&id.clima!=='lluvia')return;
     const img=new Image();img.src=arte25(k,tam);await img.decode();arte[k]=img
   })]);
   if(signal.aborted||!fila.isConnected)return;
   const cataldi=await tribunaLocal25(id,tam,arte.fondo,arte.pasto);
   if(signal.aborted||!fila.isConnected)return;
   const fondo=cataldi||componerBanda25(id,arte.fondo,arte.pasto),popular=crearPopular(id);
   const palco=document.createElement('div');palco.className='j25-palco';
   const lienzo=crear(palco,'canvas','j25-vista');lienzo.setAttribute('aria-hidden','true');
   crear(palco,'span','j25-sede',id.lugar);
   if(!activarSensor&&typeof window.DeviceOrientationEvent?.requestPermission==='function'&&matchMedia('(pointer:coarse)').matches){
     const permiso=crear(palco,'button','j25-sensor',tr('Activar inclinación','Ativar inclinação','Enable tilt'));
     permiso.type='button';
     permiso.onclick=async()=>{
       await pedirSensor();
       if(activarSensor)permiso.remove();
       else permiso.textContent=tr('Sin permiso de movimiento','Sem permissão de movimento','Motion access denied')
     }
   }
   const g=lienzo.getContext('2d',{alpha:false});
   const marcador=fila.querySelector('.tk-mar');
   const goles=()=>marcador.textContent.match(/\d+/g)?.map(Number)||[0,0];
   let tanteo=goles(),t=0,ultimo=0,gol=-10,local=false,raf=0,visible=true;
   let x=0,y=0,px=0,py=0,salida=0;
   const reloj=raiz.querySelector('#tkMin');
   if(reloj){
     // Fuera del texto de .tk-mar para que el minuto nunca cuente como gol.
     const minuto=crear(palco,'span','j25-minuto');
     minuto.setAttribute('aria-hidden','true');
     const actualizar=()=>{
       const valor=reloj.textContent.trim();
       minuto.textContent=valor;
       if(/^\d+['′]?$/.test(valor)){
         minuto.textContent=String(parseInt(valor,10));crear(minuto,'i','','′')
       }
     };
     const observador=new MutationObserver(actualizar);
     observador.observe(reloj,{childList:true,characterData:true,subtree:true});actualizar();
     signal.addEventListener('abort',()=>observador.disconnect(),{once:true})
   }
   const nuestros=identidad25(soyLocal?id.local:id.visita,S.division);
   const color=nuestros.primario||'#ffda91';
   const veredicto=crear(palco,'span','j25-ambiente');
   veredicto.hidden=true;
   const ver=(a,b)=>{px=a;py=b};
   balanceo25(signal,ver);
   window.addEventListener('pointermove',e=>{
     if(e.pointerType==='mouse'&&!reducido.matches)ver(2*e.clientX/innerWidth-1,2*e.clientY/innerHeight-1)
   },{signal,passive:true});
   const cambio=new MutationObserver(()=>{
     const n=goles();
     if(n[0]>tanteo[0]||n[1]>tanteo[1]){gol=t;local=n[0]>tanteo[0]}
     tanteo=n;pedir()
   });
   const pausa=raiz.querySelector('#tkPausa');if(pausa)cambio.observe(pausa,{childList:true,characterData:true,subtree:true});cambio.observe(marcador,{childList:true,subtree:true,characterData:true});
   function pedir(){
     if(!raf&&visible&&!document.hidden&&!signal.aborted)raf=requestAnimationFrame(pintar)
   }
   function pintar(ms){
     raf=0;
     if(!visible||document.hidden||signal.aborted)return;
     const fijo=reducido.matches||document.getElementById('tkPausa')?.textContent.trim()==='▶';
     if(!fijo&&ms-ultimo<39){pedir();return}
     if(!fijo)pedir();
     const w=lienzo.clientWidth,h=lienzo.clientHeight;
     if(!w||!h)return;
     const dt=fijo||!ultimo?0:Math.min(.1,(ms-ultimo)/1000);t+=dt;ultimo=ms;
     const r=Math.min(1.6,devicePixelRatio||1,1500/w);
     if(lienzo.width!==Math.round(w*r)||lienzo.height!==Math.round(h*r)){
       lienzo.width=Math.round(w*r);lienzo.height=Math.round(h*r)
     }
     x=fijo?0:x+.17*(px-x);y=fijo?0:y+.17*(py-y);
     const edad=t-gol,reaccion=!reducido.matches&&edad<4.3;
     const minuto=parseInt(reloj?.textContent,10)||0;
     const margen=tanteo[1]-tanteo[0];
     if(!neutral&&!soyLocal&&margen>=3&&minuto>=60){
       const meta=Math.min(.63,.16+(minuto-60)*.013+(margen-3)*.07);
       salida=reducido.matches?meta:Math.max(salida,Math.min(meta,salida+dt*.115))
     }
     const baja=salida>.08;
     const nuestroGol=reaccion&&local===soyLocal;
     const ambiente=reaccion&&!nuestroGol?tr('Gol en contra','Gol adversário','Goal conceded'):nuestroGol?(soyLocal?tr('Explota la tribuna','Explode a torcida','The stands erupt'):tr('Festeja la visita','Festa visitante','Away fans celebrate')):
       baja&&!reaccion&&margen>=3?tr('Se van los locales','A torcida vai embora','Home fans head out'):'';
     if(ambiente!==veredicto.textContent){veredicto.textContent=ambiente;veredicto.hidden=!ambiente}
     const gradaLocal=neutral?nuestroGol:local;
     const estado=reaccion?(gradaLocal?'gol':'silencio'):baja?'silencio':t<.7?'llegando':tanteo[0]<tanteo[1]?'alentando':'cantando';
     const impulso=reaccion?Math.sin(Math.PI*edad/4.3):0;
     const z=Math.max(w/1500,h/650)*(1.04+.035*impulso+(fijo?0:.012*Math.sin(t*.85)));
     g.setTransform(r,0,0,r,0,0);
     g.save();g.translate(w*.5+8*x,h*.54+4*y);g.scale(z,z);g.translate(-800,id.fotoUY?-490:cataldi?-436:-350);
     g.drawImage(fondo,0,0,1600,900);
     g.translate(x*17+(fijo?0:4*Math.sin(.38*t)),0);
     g.save();
     g.globalAlpha=reaccion?.94:.81;
     if(cataldi){
       if(!fijo)alientoLocal25(g,id,t,estado);
       g.globalAlpha=baja?salida*.78:reaccion?(gradaLocal?.13:.36):.035+.016*Math.sin(t*2);
       g.fillStyle=baja||reaccion&&!gradaLocal?'#03080d':'#f2ab46';g.fillRect(0,0,1600,900);
       if(reaccion&&gradaLocal&&id.carbonero){
         g.globalCompositeOperation='screen';
         for(const [fx,fy] of [[528,390],[1006,467],[1378,413]]){
           const luz=g.createRadialGradient(fx,fy,0,fx,fy,105+26*Math.sin(edad*5+fx));
           luz.addColorStop(0,'#ffc86e');luz.addColorStop(1,'#ed640000');
           g.globalAlpha=.42+.36*impulso;g.fillStyle=luz;g.fillRect(fx-140,fy-140,280,280)
         }
       }
     }else popular.dibujar(g,estado,fijo?3:t*.46,.72,reaccion?edad*.59:t*.46,salida);
     g.restore();
     const niebla=g.createLinearGradient(0,110,0,465);
     niebla.addColorStop(0,'rgba(181,198,202,.12)');
     niebla.addColorStop(.6,'rgba(17,26,35,.15)');
     niebla.addColorStop(1,'rgba(6,12,18,0)');
     g.fillStyle=niebla;g.fillRect(-80,110,1760,355);
     g.restore();
     const alto=h*1.25,ancho=alto*16/9;
     if(!cataldi)g.drawImage(arte.banco,-ancho*.29+x*36,h-alto*.81+y*11,ancho,alto);
     if(!fijo&&arte.lluvia){
       const i=Math.floor(t*12)%8,a=arte.lluvia.width/4,b=arte.lluvia.height/2;
       g.globalAlpha=.32;g.drawImage(arte.lluvia,i%4*a,Math.floor(i/4)*b,a,b,-22+x*19,-6,w+44,h+12);g.globalAlpha=1
     }
     if(reaccion&&!id.base&&(gradaLocal||nuestroGol)){
       const visita=!gradaLocal;
       g.save();
       if(visita){g.translate(.68*w,0);g.scale(.32,1)}
       g.globalAlpha=.85;
       for(let i=0;i<(visita?42:82);i++){
         g.fillStyle=i%3===0?'#fff2cc':nuestroGol?color:id.primario;
         const u=(i*137.51+edad*24+x*22)%(w+55);
         const v=edad*h*.46-(i*31)%h;
         g.fillRect(u+9*Math.sin(i+edad*2),v,5*Math.sin(i+edad*4),2.5)
       }
       g.restore();
       g.save();g.globalCompositeOperation='screen';
       if(visita){
         // El pulmón de la visita ocupa un extremo, sin teñir la popular local.
         const luz=g.createRadialGradient(w*.81,h*.52,0,w*.81,h*.52,h*.55);
         luz.addColorStop(0,color);luz.addColorStop(1,'#00000000');
         g.fillStyle=luz;g.globalAlpha=.16+.26*impulso;g.fillRect(w*.6,0,w*.4,h)
       }
       for(let i=0;i<48;i++){
         const brillo=Math.sin(i*41.4+edad*(4+i%7));
         if(brillo<.81)continue;
         const x0=w*(visita?.73+.25*(i*37%53)/53:.04+.91*(i*37%53)/53),y0=h*(.32+.31*(i*7%29)/29);
         const flash=g.createRadialGradient(x0,y0,0,x0,y0,7);
         flash.addColorStop(0,'#f9ffff');flash.addColorStop(1,'#abdfff00');
         g.fillStyle=flash;g.globalAlpha=(brillo-.81)*4;g.fillRect(x0-7,y0-7,14,14)
       }
       g.restore()
     }
   }
   const vista=typeof IntersectionObserver==='function'?new IntersectionObserver(([e])=>{visible=e.isIntersecting;ultimo=0;pedir()}):null;
   const tamano=typeof ResizeObserver==='function'?new ResizeObserver(pedir):null;
   document.addEventListener('visibilitychange',pedir,{signal});
   reducido.addEventListener('change',pedir,{signal});
   signal.addEventListener('abort',()=>{
     cancelAnimationFrame(raf);vista?.disconnect();tamano?.disconnect();cambio.disconnect();popular.destruir();
     palco.remove();raiz.classList.remove('j25-activa')
   },{once:true});
   fila.prepend(palco);raiz.classList.add('j25-activa');
   vista?.observe(lienzo);tamano?.observe(lienzo);pedir()
 }
 new MutationObserver(sincronizarFecha).observe(raiz,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
 sincronizarFecha()
})();
// La simulación ya sumó la fecha completa. En una copia, sustituir cada
// resultado final por el marcador que el jugador puede ver en este instante.
function posicionesFecha25(j,fila,signal,agenda){
 if(j.t!=='liga'||typeof ordenTabla!=='function')return;
 const TT=S.temp,campo=TT.ac?(j.k<TT.nFechas/2?'tabA':'tabC'):'tab';
 const rivales=j.res.find(p=>p.yo),equipos=[rivales.A,rivales.B];
 const nombres=[...fila.querySelectorAll('.tk-eq')];
 const celdas=j.res.map((p,i)=>document.getElementById('tkm-'+i));
 if(celdas.some(n=>!n)||nombres.length!==2)return;
 const puntos=(a,b)=>a>b?3:a===b?1:0;
 const tabla=document.createElement('details');tabla.className='j25-tabla';
 const cab=document.createElement('summary'),lista=document.createElement('div');
 const yo=TT.equipos.findIndex(e=>e.yo||e.club.n===S.club.n);
 const tituloTabla=tr('Tabla en vivo','Tabela ao vivo','Live table');
 cab.textContent=tituloTabla;
 tabla.append(cab,lista);(agenda||fila).append(tabla);
 tabla.addEventListener('keydown',e=>{if(e.key==='Escape'){tabla.open=false;cab.focus()}});
 const anotados=new Map();
 const poner=(p,t)=>{const el=document.createElement('span');el.textContent=t;p.append(el);return el};
 const observar=new MutationObserver(actualizar);
 function actualizar(){
   const copia=TT.equipos.map(e=>({[campo]:{...e[campo]}}));
   function ajustar(e,a,b,x,y){
     const f=copia[TT.equipos.indexOf(e)]?.[campo];
     if(!f)return;
     f.pts+=puntos(x,y)-puntos(a,b);f.gf+=x-a;f.gc+=y-b;
   }
   j.res.forEach((p,i)=>{
     const [a,b]=(celdas[i].textContent.match(/\d+/g)||['0','0']).map(Number);
     ajustar(p.A,p.ga,p.gb,a,b);ajustar(p.B,p.gb,p.ga,b,a)
   });
   const orden=ordenTabla(copia,campo);
   const lugar=orden.findIndex(o=>o.i===yo);
   const desde=Math.max(0,Math.min(lugar-2,orden.length-5));
   const grupo=document.createDocumentFragment();
   const h=document.createElement('div');h.className='j25-col';
   poner(h,'#');poner(h,tr('Club','Clube','Club'));poner(h,'DG');poner(h,tr('Pts','Pts','Pts'));grupo.append(h);
   for(const [k,{e,i}] of orden.entries()){
     if(k>=desde&&k<desde+5){
       const r=document.createElement('div'),d=e[campo],dif=d.gf-d.gc;
       if(yo===i)r.className='j25-mio';
       const anterior=anotados.get(i);
       if(anterior!=null&&anterior!==k)r.dataset.cambio=anterior>k?'sube':'baja';
       poner(r,k+1);poner(r,TT.equipos[i].club.n);poner(r,(dif>0?'+':'')+dif);poner(r,d.pts);
       grupo.append(r)
     }
     anotados.set(i,k)
   }
   lista.replaceChildren(grupo);
   nombres.forEach((n,i)=>{
     const puesto=orden.findIndex(r=>TT.equipos[r.i]===equipos[i])+1;
     if(!puesto)return;
     const titulo=tr('Puesto en vivo','Posição ao vivo','Live position')+' · '+puesto;
     n.dataset.puesto=puesto+'°';n.title=titulo;
     n.setAttribute('aria-label',equipos[i].club.n+' · '+titulo)
   })
 }
 actualizar();
 celdas.forEach(n=>observar.observe(n,{childList:true,characterData:true,subtree:true}));
 signal.addEventListener('abort',()=>{
   observar.disconnect();tabla.remove();
   nombres.forEach(n=>{delete n.dataset.puesto;n.removeAttribute('title');n.removeAttribute('aria-label')})
 },{once:true})
}
// Gesto opcional. Solo pulsa un control que ya ofrece el juego.
(function posturaPorGesto(){
 if(!window.DeviceOrientationEvent||!matchMedia('(any-pointer:coarse)').matches)return;
 const raices=['s-temporada','s-partido'].map(id=>document.getElementById(id)).filter(Boolean);
 let activo=false,actual,vida;
 function conectar(){
   const caja=encendido&&!reducido.matches&&document.querySelector('#s-partido.on #v24-dial,#s-temporada.on #v20-postura');
   if(caja===actual)return;
   if(caja&&actual&&actual.id===caja.id&&caja.previousElementSibling?.matches('.j25-gesto')){actual=caja;return}
   vida?.abort();actual=caja;
   if(!caja)return;
   vida=new AbortController();
   const {signal}=vida;
   const vivo=caja.id==='v24-dial';
   const b=document.createElement('button');
   b.className='j25-gesto';b.type='button';caja.before(b);
   signal.addEventListener('abort',()=>b.remove(),{once:true});
   let escucha,rumbo=0,desde=0,bloqueo=false,pausa,ultima=0;
   const texto=()=>vivo?tr('Segundo tiempo','Segundo tempo','Second half'):tr('Próxima fecha','Próxima rodada','Next match');
   function mostrar(){
     b.setAttribute('aria-pressed',String(activo));
     b.textContent=activo?texto()+'  ·  '+tr('← Replegar   /   Atacar →','← Recuar   /   Atacar →','← Defend   /   Attack →'):tr('Dirigir al inclinar','Comandar inclinando','Tilt to coach');
     b.style.removeProperty('--carga')
   }
   function reiniciar(){
     rumbo=0;bloqueo=false;ultima=0;clearTimeout(pausa);mostrar()
   }
   function iniciar(){
     escucha?.abort();reiniciar();
     if(!activo)return;
     escucha=new AbortController();
     const fin=escucha.signal;
     fin.addEventListener('abort',()=>clearTimeout(pausa),{once:true});
     pausa=setTimeout(()=>{activo=false;iniciar();b.textContent=tr('Sin señal · Reintentar','Sem sinal · Tentar novamente','No motion · Retry')},4000);
     balanceo25(fin,(x,y)=>{
       clearTimeout(pausa);
       const ahora=performance.now(),lado=Math.sign(x);
       const destino=actual?.querySelector('.v20-pills');
       if(!activo||!destino||!destino.getClientRects().length||document.hidden||document.querySelector('dialog[open],.e25-banda,#v16-sit,#v16-cuaderno,.v48-tira')||!actual.closest('.on[id^="s-"]')||Math.abs(y)>.88){
         bloqueo=true;rumbo=0;return
       }
       if(Math.abs(x)<.27){if(bloqueo||rumbo)reiniciar();return}
       if(bloqueo)return;
       if(Math.abs(x)<.69){if(rumbo)reiniciar();return}
       const botones=[...destino.querySelectorAll('button[role=radio]')],i=botones.findIndex(n=>n.getAttribute('aria-checked')==='true');
       const siguiente=botones[i+lado];
       if(i<0||!siguiente||siguiente.disabled){if(rumbo)reiniciar();return}
       if(rumbo!==lado||ahora-ultima>280){desde=ahora;rumbo=lado}
       ultima=ahora;
       const carga=Math.min(1,(ahora-desde)/550);
       b.style.setProperty('--carga',carga*100+'%');
       b.textContent=texto()+' · '+(lado<0?'← ':'')+siguiente.textContent+(lado>0?' →':'');
       if(carga<1)return;
       bloqueo=true;rumbo=0;
       b.textContent=texto()+' · '+siguiente.textContent+' ✓';
       siguiente.click()
     })
   }
   b.onclick=async()=>{
     if(!activo&&!activarSensor)await pedirSensor();
     if(signal.aborted)return;
     if(!activarSensor){b.textContent=tr('Movimiento sin permiso','Sem permissão','Motion access denied');return}
     activo=!activo;iniciar()
   };
   signal.addEventListener('abort',()=>escucha?.abort(),{once:true});
   iniciar()
 }
 const observador=new MutationObserver(conectar);
 for(const raiz of raices)observador.observe(raiz,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 reducido.addEventListener('change',conectar);conectar()
})();

async function tribunaLocal25(id,tam,exterior,pasto){
 if(!id.neutral&&!id.base&&id.especial==='boca'){
   try{return await capaCampo25(arte25('bombonera-banco','grande'))}catch{}
 }
 if(!id.neutral&&!id.base&&!id.fotoUY&&casa25(id)){
   try{
     const im=await capaCampo25(arte25(casa25(id),'grande'));
     return await gradaLocal25(id,exterior,pasto,im)
   }catch{}
 }
 if(!id.carbonero&&!id.fotoUY)return gradaLocal25(id,exterior,pasto);
 const img=new Image();img.src=id.fotoUY?'assets/escenario/uruguay/'+id.fotoUY+'.webp':arte25('cataldi',tam);
 try{await img.decode();return img}catch{return null}
}

// La libreta lee el progreso de la carrera. No almacena ni simula aciertos.
(function libreta25(){
 let volver;
 function revisar(){
   const d=document.getElementById('v16-cuaderno');
   if(!d&&volver){volver.focus({preventScroll:true});volver=null}
   if(!encendido||!d||d.classList.contains('lib25'))return;
   const lista=d.querySelector('.v16-lista'),btn=d.querySelector('.acciones button:not(.pl-abrir)');
   if(!lista||!btn||typeof PRINCIPIOS==='undefined')return;
   const ids=Object.keys(PRINCIPIOS),cu=S.cuaderno||{};
   if(ids.length!==lista.children.length)return;
   volver=document.activeElement;
   const texto=(p,tag,txt,cl='')=>{const el=document.createElement(tag);el.textContent=txt;el.className=cl;p.append(el);return el};
   d.classList.add('lib25');
   const h=d.querySelector('h2');h.textContent=tr('Lo que aprendió tu equipo','O que seu time aprendeu','What your team learned');
   d.querySelector('[role=dialog]').setAttribute('aria-label',h.textContent);
   const nav=document.createElement('div');nav.className='lib25-filtros';lista.before(nav);
   const progresos=ids.map((id,i)=>({el:lista.children[i],id,n:Math.min(DOMINIO,cu[id]?.a||0),v:!!cu[id]}));
   const activos=progresos.filter(p=>p.v).sort((a,b)=>b.n-a.n);
   const filtros=[
     [tr('En práctica','Em treino','In training'),activos.filter(p=>p.n<DOMINIO)],
     [tr('Automatismos','Automatismos','Mastered'),activos.filter(p=>p.n===DOMINIO)]
   ];
   const falta=ids.length-activos.length;
   const nota=d.querySelector('.v14-nota');
   nota.textContent=tr('Tres lecturas correctas y el equipo lo resuelve solo.','Três leituras certas e o time resolve sozinho.','Three correct reads and the team takes over.');
   const vacio=texto(lista,'p','','lib25-vacio');
   const botones=filtros.map(([nom,grupo],i)=>{
     const b=texto(nav,'button',nom+' · '+grupo.length);b.type='button';b.onclick=()=>ver(i);return b
   });
   texto(nav,'span',falta+tr(' por descubrir',' para descobrir',' undiscovered'));
   activos.forEach(({el,n,id})=>{
     el.replaceChildren();
     const f=texto(el,'details',''),s=texto(f,'summary','');
     texto(s,'b',tr(...PRINCIPIOS[id].n));
     const pasos=texto(s,'span',n+'/'+DOMINIO,'lib25-n');
     for(let i=0;i<DOMINIO;i++)texto(pasos,'i','',n>i?'hecho':'');
     if(!laminaLib25(f,id,texto))texto(f,'p',tr(...PRINCIPIOS[id].d));
     texto(f,'small',n===DOMINIO?tr('El equipo ya decide solo.','O time já decide sozinho.','Your team decides automatically.'):tr('Veces que apareció','Vezes que apareceu','Times encountered')+' · '+cu[id].v)
   });
   function ver(i){
     botones.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
     const grupo=filtros[i][1];
     vacio.hidden=!!grupo.length;
     vacio.textContent=i?tr('Todavía no hay automatismos.','Ainda sem automatismos.','Nothing mastered yet.'):tr('Acá vas a ver las jugadas que estés entrenando.','Aqui você verá as jogadas em treino.','Plays in training will appear here.');
     lista.replaceChildren(vacio,...grupo.map(p=>p.el));lista.scrollTop=0;
     const primero=grupo[0]?.el.querySelector("details");if(primero){primero.open=false;primero.open=true}
   }
   if(typeof verPlanilla==='function'){
     const pl=d.querySelector('.pl-abrir');
     if(pl)pl.hidden=true;
     const fases=texto(nav,'button',pl?.textContent||tr('Planilla','Lista','Sheet'));fases.type='button';
     fases.onclick=()=>{
       verPlanilla();
       const hoja=document.getElementById('pl-planilla');
       if(!hoja)return;
       const grupos=[...hoja.querySelectorAll('.pl-fase')];hoja.remove();
       botones.forEach(b=>b.setAttribute('aria-pressed','false'));fases.setAttribute('aria-pressed','true');
       nota.textContent=tr('Cada tercio de una fase suma un nivel de automatismo.','Cada terço da fase soma um nível.','Each third of a phase adds a level.');
       grupos.forEach(g=>g.open=false);lista.replaceChildren(...grupos);lista.scrollTop=0
     };
     const original=nota.textContent;
     botones.forEach(b=>b.addEventListener('click',()=>{nota.textContent=original;fases.setAttribute('aria-pressed','false')}));
   }
   ver(!filtros[0][1].length&&activos.length?1:0);
   botones.find(b=>b.getAttribute('aria-pressed')==='true').focus({preventScroll:true});
   d.addEventListener('keydown',e=>{
     if(e.key==='Escape'){e.stopPropagation();btn.click()}
     if(e.key==='Tab'){
       if(e.shiftKey&&document.activeElement===botones[0]){e.preventDefault();btn.focus()}
       else if(!e.shiftKey&&document.activeElement===btn){e.preventDefault();botones[0].focus()}
     }
   })
 }
 new MutationObserver(revisar).observe(document.body,{childList:true})
})();


// Una jugada de ejemplo por principio, sin sorteos ni consultas a la próxima situación.
function ejemploLib25(id){
 const fijo=SITUACIONES.find(s=>s.p===id);
 if(fijo){
   const opciones=typeof fijo.ops==='function'?fijo.ops({yo:{m:{ofe:'posicional'}}}):fijo.ops;
   return [fijo,opciones.find(o=>o.L===1)]
 }
 const fuentes=[
   [SOLUCIONES_SALIDA,()=>({...fichasSalida({cb:2,n:2,hombre:true}),pel:[50,5]})],
   [SOLUCIONES_DEFENSA,()=>fichasDefensa({linea:4,por:'banda'})],
   [SOLUCIONES_PROGRESION,()=>({...fichasProgresion(),el:rivalProgresion({medios:4})})],
   [SOLUCIONES_FINALIZACION,()=>fichasFinalizacion({fuera:true})],
   [SOLUCIONES_RECUPERAR,()=>fichasTransicion({fam:'rec'})],
   [SOLUCIONES_PERDER,()=>fichasTransicion({fam:'per'})],
   [SOLUCIONES_PARADA,()=>fichasParada({favor:id==='parada',caso:CASOS_PARADA.findIndex(c=>c[5]===(id==='parada'?'favor':'contra'))})]
 ];
 for(const [cat,armar] of fuentes){
   const o=cat.find(op=>op.p===id);
   if(!o)continue;
   const s=armar(),mv={};
   for(const [rol,punto] of Object.entries(o.mv||{})){
     const n=s.roles?s.roles.findIndex(r=>r[0]===rol):Number(rol);
     if(s.mi[n])mv[n]=punto
   }
   return [s,{...o,mv}]
 }
}
function laminaLib25(f,id,texto){
 const ejemplo=ejemploLib25(id);
 if(!ejemplo?.[1])return;
 const [sit,op]=ejemplo;
 const caja=texto(f,'div','','lib25-jugada');
 const lienzo=texto(caja,'canvas','','lib25-pizarra');
 lienzo.setAttribute('aria-label',tr(...op.t));
 const copy=texto(caja,'div','','lib25-explica');
 texto(copy,'strong',tr(...op.t));
 texto(copy,'p',tr(...PRINCIPIOS[id].d));
 const plano=planoBanco25(lienzo,{sit},caja,[op]);
 const recorrido=(op.b||[]).map((p,i)=>({p:plano.pos(p),desde:.36+i*.55}));
 let frame=0;
 const repetir=texto(copy,'button',tr('↻ Repetir jugada','↻ Repetir jogada','↻ Replay'));
 repetir.type='button';repetir.hidden=reducido.matches;
 function reproducir(){
   cancelAnimationFrame(frame);
   const inicio=performance.now();
   function pintar(ms){
     if(!f.open||!f.isConnected||!lienzo.clientWidth||document.hidden)return;
     const t=(ms-inicio)/1400;
     const ejecutar=!reducido.matches;
     plano.pintar({indice:0,ejecutar,recorrido,t});
     if(ejecutar&&t<Math.max(1,.4+recorrido.length*.55))frame=requestAnimationFrame(pintar)
   }
   frame=requestAnimationFrame(pintar)
 }
 repetir.onclick=reproducir;
 f.addEventListener('toggle',()=>{
   if(!f.open){cancelAnimationFrame(frame);return}
   const lista=f.closest('.v16-lista');
   lista.querySelectorAll('details[open]').forEach(o=>{if(o!==f)o.open=false});
   lista.scrollTop+=f.getBoundingClientRect().top-lista.getBoundingClientRect().top;
   reproducir()
 });
 return true
}
function calendario25(TT,actual,fila,signal){
 const raiz=fila.closest('#s-temporada'),reloj=raiz?.querySelector('.tk-reloj');
 if(!reloj)return;
 const calendario=document.createElement('div');calendario.className='j25-agenda';
 const tira=document.createElement('ol');tira.setAttribute('aria-label',tr('Calendario','Calendário','Schedule'));calendario.append(tira);
 const indice=TT.jornadas.indexOf(actual);
 const yo=TT.equipos.findIndex(e=>e.yo);
 const desde=Math.max(0,Math.min(indice-2,TT.jornadas.length-5));
 let hoy;
 TT.jornadas.slice(desde,desde+5).forEach((j,k)=>{
   const ahora=j===actual,antes=desde+k<indice,liga=j.t==='liga';
   const item=document.createElement('li');tira.append(item);
   const p=j.partidos?.find(x=>x.a===yo||x.b===yo);
   const jugado=antes&&j.res?.find(x=>x.yo);
   const cruza=ahora&&j.res?.find(x=>x.yo);
   const rival=p?TT.equipos[p.a===yo?p.b:p.a]?.club:((jugado||cruza)?.A?.yo?(jugado||cruza).B.club:(jugado||cruza)?.A?.club);
   const fecha=liga?tr('Fecha ','Rodada ','Matchday ')+(j.k+1):tr('Copa','Copa','Cup');
   const rot=document.createElement('small');rot.textContent=fecha;item.append(rot);
   const linea=document.createElement('span');item.append(linea);
   if(rival){linea.innerHTML=escudo(rival,19);item.className='j25-con-rival'}
   const nombre=document.createElement('b');
   nombre.textContent=rival?.n||(!liga?tr('Por definir','A definir','TBD'):tr('Libre','Folga','Bye'));
   if(antes&&!jugado&&!liga)nombre.textContent='—';
   if(jugado){
     const a=jugado.A.yo?jugado.ga:jugado.gb,b=jugado.A.yo?jugado.gb:jugado.ga;
     nombre.textContent=a+'–'+b;item.dataset.res=a>b?'g':a<b?'p':'e'
   }
   linea.append(nombre);item.title=fecha+' · '+(rival?.n||nombre.textContent)+(jugado?' · '+nombre.textContent:'');
   item.setAttribute('aria-label',item.title);
   if(ahora){hoy=item;item.setAttribute('aria-current','step')}
 });
 reloj.before(calendario);
 const centrar=()=>{if(hoy)tira.scrollLeft=hoy.offsetLeft-(tira.clientWidth-hoy.offsetWidth)/2};
 const resize=new ResizeObserver(centrar);resize.observe(tira);
 signal.addEventListener('abort',()=>{resize.disconnect();calendario.remove()},{once:true});
 return calendario
}


// Esta liga no registra pases. Estimar tramos sin consultar el resultado
// precalculado ni consumir azar de la partida.
function pulsoLiga25(fila,p,signal){
 const reloj=document.getElementById('tkMin'),mar=fila.querySelector('.tk-mar');
 if(!reloj||!mar)return;
 const panel=document.createElement('div');panel.className='j25-tenencia';
 panel.innerHTML='<b></b><div><span></span><div class="j25-curva" aria-hidden="true"></div></div><b></b>';
 const [iz,der]=panel.querySelectorAll('b'),leyenda=panel.querySelector('span'),curva=panel.querySelector('.j25-curva');
 fila.append(panel);
 const local=p.A.club.n,visita=p.B.club.n,signo=p.A.yo?1:-1;
 const mapa=p.mapa||window.mapaPartido?.(p);
 const titulo=tr('Dominio','Domínio','Control');
 const propio=v=>p.A.yo?v:100-v;
 const nuestro=p.A.yo?iz:der,rival=p.A.yo?der:iz;
 panel.hidden=!mapa?.control?.length;
 fila.dataset.gradaLocal=local;
 const audio=sonidoFecha25(signal,local);
 let anterior=0,ga=0,gb=0,suma=0,control=50,fin=false;
 function ver(){
   if(!fila.isConnected||signal.aborted)return;
   const valor=parseInt(reloj.textContent,10),final=!Number.isFinite(valor),m=final?90:min(90,valor);
   const [a,b]=mar.textContent.match(/\d+/g)?.map(Number)||[0,0];
   const gol=a>ga||b>gb;
   if(!panel.hidden){
     if(m<anterior){curva.replaceChildren();anterior=0;suma=0}
     for(let i=anterior;i<m;i++){
       control=propio(mapa.control[i]);suma+=control;
       const bar=document.createElement('i');
       bar.style.height=abs(control-50)*.32+'px';
       bar.className=control>=50?'local':'visita';curva.append(bar)
     }
     const pc=m===90?propio(mapa.pos):m?Math.round(suma/m):50;
     nuestro.textContent=pc+'%';rival.textContent=(100-pc)+'%';
     const tramo=final||!m||m===45||control===50?'':(control>50)===!!p.A.yo?local:visita;
     leyenda.textContent=titulo+(tramo?tr(' · Ahora ', ' · Agora ', ' · Now ')+tramo:'');
     panel.setAttribute('aria-label',titulo+' · '+local+' '+iz.textContent+' · '+visita+' '+der.textContent);
     nuestro.style.color='#edc16e';rival.style.color='#90cde7'
   }
   if(!tmp.saltar&&!fin){
     if(!anterior&&m>0&&m<=2)audio.pito(1);
     if(m===45&&anterior<45)audio.pito(2);
     if(gol)audio.gol((a>ga)===(signo===1));
     if(final)audio.pito(3)
   }
   anterior=m;ga=a;gb=b;fin=final;audio.fin=fin;audio.min=m;audio.dif=a-b
 }
 const obs=new MutationObserver(ver);
 for(const el of [reloj,mar])obs.observe(el,{childList:true,subtree:true,characterData:true});
 signal.addEventListener('abort',()=>{obs.disconnect();panel.remove()},{once:true});ver()
}
function sonidoFecha25(signal,local){
 const original=sonar;
 // v33 dispara un gol desde el resultado final al iniciar la fecha.
 // Durante la reproducción sólo el marcador de nuestro partido lo anuncia.
 function filtro(tipo){
   if(S.pant==='temporada'&&(tipo==='gol'||tipo==='golrival'))return;
   return original.apply(this,arguments)
 }
 sonar=filtro;
 const activo=()=>mezclaAudio.activo&&!document.hidden&&S.pant==='temporada'&&!tmp.saltar&&!tmp.pausa;
 const golpes=ritmoLocal25(local);
 let paso=0,retorno=0;
 const api={
   pito(n){if(activo())window.silbatoV33?.(n)},
   gol(favor){
     if(!activo()||!mezclaAudio.efectos)return;
     if(sonidoEstado.buffers.gol)original(favor?'gol':'golrival');
     retorno=performance.now()+(favor?2400:1700)
   }
 };
 const oleada=oleada25(signal);
 corazon25(signal,()=>activo()&&tmp.vel===1&&!reducido.matches&&!api.fin&&performance.now()>retorno&&abs(api.dif)<=1?api.min:0);
 const pulso=()=>{
   const suena=activo()&&api.min>0&&!api.fin,amb=sonidoEstado.amb;
   const fondo=oleada(api.min,api.dif,suena&&tmp.vel===1&&performance.now()>retorno);
   const volumen=mezclaAudio.ambiente/100*(performance.now()<retorno?.16:paso%16<8?.72:.51);
   if(!suena||!mezclaAudio.cantos||!volumen)return;
   const c=contextoSonoro();if(!c||c.state!=='running')return;
   if(amb)amb.g.gain.setTargetAtTime(volumen*fondo,c.currentTime,.2);

   if(golpes.includes(paso++%16)&&!demoraCierre25(api.min,api.dif)){
     const o=c.createOscillator();o.frequency.setValueAtTime(125,c.currentTime);
     o.frequency.exponentialRampToValueAtTime(49,c.currentTime+.16);
     efectoFuente(c,o,volumen*.32,.23)
   }
 };
 const boton=document.createElement('button');
 boton.type='button';boton.className='j25-sonido';boton.dataset.audioActivar='';
 boton.setAttribute('aria-pressed',String(mezclaAudio.activo));
 let intencion;
 const recordar=e=>{if(e.target===boton)intencion=!mezclaAudio.activo};
 window.addEventListener('pointerdown',recordar,{capture:true,signal});
 window.addEventListener('keydown',recordar,{capture:true,signal});
 boton.addEventListener('click',()=>{
   if(intencion!==mezclaAudio.activo)activarAudio();
   intencion=undefined;
   actualizarAudioUI()
 },{signal});
 const palco=document.querySelector('#s-temporada .tk-p.yo');
 palco?.append(boton);actualizarAudioUI();
 signal.addEventListener('abort',()=>boton.remove(),{once:true});
 const timer=setInterval(pulso,355+hashS(local)%55);
 document.addEventListener('visibilitychange',pulso,{signal});
 signal.addEventListener('abort',()=>{
   if(sonar===filtro)sonar=original;
   clearInterval(timer);sincronizarAmbiente()
 },{once:true});
 return api
}

// La respuesta de v28 vuelve a crear los hijos del diálogo. Los botones
// originales conservan la decisión y el efecto. Aquí sólo cambia el encuadre.
(function tension25(){
 let vida,anterior;
 function revisar(){
   const cuerpo=encendido&&document.getElementById('v28-cuerpo');
   const tira=cuerpo&&cuerpo.querySelector('.v48-tira');
   if(anterior===tira)return;
   vida?.abort();anterior=tira;
   if(!tira)return;
   vida=new AbortController();
   const {signal}=vida,panel=cuerpo.closest('.v48-panel');
   const tipo=tmp.tension?.tipo,fin=!!cuerpo.querySelector('.acciones');
   if(!panel||!tipo)return;
   const serie=tipo==='arbitro'||tipo==='gritoGol';
   panel.classList.add('t25');panel.classList.toggle('t25-fin',fin);panel.classList.toggle('t25-serie',serie);
   cuerpo.querySelector('.t25-pasos')?.remove();
   const opciones=cuerpo.querySelector('button.card')?.parentElement;
   opciones?.classList.add('t25-opciones');
   const al=(el,tipo,fn)=>el.addEventListener(tipo,fn,{signal});
   const mover=(x,y)=>{
     if(signal.aborted||reducido.matches||document.hidden)return;
     cuerpo.style.setProperty('--tx',x*12+'px');cuerpo.style.setProperty('--ty',y*6+'px')
   };
   balanceo25(signal,mover);
   al(panel,'pointermove',e=>{if(e.pointerType==='mouse')mover(2*e.clientX/innerWidth-1,2*e.clientY/innerHeight-1)});
   let timer;
   signal.addEventListener('abort',()=>{clearTimeout(timer);panel.classList.remove('t25','t25-fin','t25-serie')},{once:true});
   if(fin){
     panel.scrollTop=cuerpo.scrollTop=0;
     cuerpo.querySelector('.acciones button')?.focus({preventScroll:true})
   }
   if(!serie)return;
   const tomas=[...tira.querySelectorAll('figure')];
   if(tipo==='arbitro'){
     const camaras=['assets/v27/arbitro.jpg','assets/v31/sala-prensa-grande.jpg','assets/cine/prensa.webp'];
     const toma=tmp.tension;
     if(!revisar.planos)revisar.planos=new WeakMap();
     if(!revisar.planos.has(toma)){
       revisar.turno=((revisar.turno||0)+1)%2;
       revisar.planos.set(toma,revisar.turno)
     }
     const variante=revisar.planos.get(toma);
     tomas.forEach((v,i)=>{
       const fondo=v.querySelector('svg');
       if(!fondo)return;
       if(i===1){
         v.classList.add('tv25-var');
         const linea=document.createElement('div');linea.className='tv25-linea';
         linea.innerHTML='<i></i><i></i><i></i><i></i>';v.prepend(linea);
         const placa=document.createElement('strong');placa.textContent=tr('Fuera de juego  /  Recreación','Impedimento  /  Reconstituição','Offside  /  Illustration');linea.append(placa)
       }else{
         fondo.style.setProperty('background','url("'+camaras[i===0?0:1+variante]+'") center '+(i===0?(variante?'32%':'50%'):'40%')+' / cover no-repeat','important');
       }
     })
   }
   const pasos=document.createElement('div');pasos.className='t25-pasos';
   if(!fin)tira.after(pasos);
   let indice=0;
   const botones=tomas.map((v,i)=>{
     const b=document.createElement('button');b.type='button';b.textContent='0'+(i+1);
     b.setAttribute('aria-label',v.querySelector('figcaption').textContent);
     al(b,'click',()=>mostrar(i,false));pasos.append(b);return b
   });
   function mostrar(k,auto){
     clearTimeout(timer);indice=k;
     tomas.forEach((v,i)=>{
       v.classList.toggle('t25-actual',i===k);v.setAttribute('aria-hidden',String(i!==k));
       botones[i].setAttribute('aria-pressed',String(i===k))
     });
     if(auto&&k<tomas.length-1&&!reducido.matches&&!document.hidden)timer=setTimeout(()=>mostrar(k+1,true),3500)
   }
   mostrar(fin?tomas.length-1:0,!fin);
   if(!fin)al(tira,'click',e=>{if(e.isTrusted)mostrar((indice+1)%tomas.length,false)});
   al(document,'visibilitychange',()=>{if(document.hidden)clearTimeout(timer)});
   al(reducido,'change',()=>clearTimeout(timer))
 }
 new MutationObserver(revisar).observe(document.body,{childList:true,subtree:true});
 revisar()
})();

// Parada y mercado. La disponibilidad, el reloj y los pases siguen en el motor.
(function pases25(){
 const club=document.getElementById('s-club'),mercado=document.getElementById('s-mercado');
 if(!club||!mercado)return;
 let vida,ancla,abierto=false;
 function nodo(p,tag,clase,txt=''){
   const n=document.createElement(tag);n.className=clase;n.textContent=txt;p.append(n);return n
 }
 function ambiente(root,ruta,signal){
   const fondo=nodo(root,'div','m25-fondo');fondo.setAttribute('aria-hidden','true');
   const plano=nodo(fondo,'div','m25-plano');
   plano.style.backgroundImage='url("'+new URL(ruta,document.baseURI).href+'")';
   nodo(fondo,'div','m25-luz');
   function mover(x,y){
     if(reducido.matches||document.hidden)return;
     if(root===mercado){root.style.setProperty('--lx',x*10+'px');root.style.setProperty('--ly',y*5+'px')}
     fondo.style.setProperty('--mx',x*14+'px');fondo.style.setProperty('--my',y*8+'px')
   }
   balanceo25(signal,mover);
   window.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')mover(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1)},{signal});
   signal.addEventListener('abort',()=>fondo.remove(),{once:true})
 }
 function parada(gestion,signal){
   const id=identidad25(S.club,S.division),boton=club.querySelector('[onclick="abrirMercadoMitad()"]');
   const acc=club.querySelector(':scope>.acciones');
   if(!acc)return;
   club.classList.add('m25-parada');
   ambiente(club,(S.division<3?id.predio:id.fondoEstadio)||'assets/v27/noche-mercado.jpg',signal);
   const titulo=club.querySelector('h2');
   const sede=nodo(club,'div','m25-sede',S.division<3?id.sede:id.estadio);
   titulo.before(sede);
   const res=club.querySelector('.resultado');
   if(res&&S.temp.ac){
     const primero=ordenTabla(S.temp.equipos,'tabA')[0]?.e;
     if(primero)res.insertAdjacentHTML('afterbegin',escudo(primero.club,30))
   }
   const balance=club.querySelector('.v30-parada-balance');
   const tabla=S.temp.equipos.find(e=>e.yo)?.tab;
   if(balance&&tabla){
     const serie=nodo(balance,'div','m25-serie');
     nodo(serie,'span','',tr('Ganados · empates · perdidos','Vitórias · empates · derrotas','Wins · draws · losses'));
     nodo(serie,'b','',tabla.g+'  ·  '+tabla.e+'  ·  '+tabla.p)
   }
   if(boton){
     boton.textContent=tr('Mercado de pases','Mercado de transferências','Transfer window');
     nodo(boton,'small','',tr('Presupuesto','Orçamento','Budget')+'  '+S.presupuesto);
   }
   const cambiar=nodo(acc,'button','btn sec m25-once',tr('Ajustar el once','Ajustar escalação','Edit lineup'));
   cambiar.type='button';acc.insertBefore(cambiar,acc.querySelector('[onclick="seguirSegunda()"]'));
   const sistema=nodo(acc,'label','m25-sistema',tr('Sistema','Sistema','Formation'));
   acc.insertBefore(sistema,cambiar);
   const selector=nodo(sistema,'select','');
   for(const f of FORMACIONES)selector.add(new Option(f,f,false,f===S.formacion));
   selector.onchange=()=>{
     if(signal.aborted||!FORMACIONES.includes(selector.value)||selector.value===S.formacion)return;
     club.dataset.once25='si';
     cambiarSistemaCine(selector.value);
     pintarParada();
     requestAnimationFrame(()=>{
       if(!club.matches('.on.m25-parada'))return;
       club.querySelector('.m25-sistema select')?.focus({preventScroll:true});
       club.querySelector('.cp-escena')?.scrollIntoView({block:'nearest'})
     })
   };
   const abierto=club.dataset.once25==='si';
   function abrir(si){
     club.dataset.once25=si?'si':'no';cambiar.setAttribute('aria-expanded',String(si));
     cambiar.textContent=si?tr('Ocultar once','Ocultar time','Hide lineup'):tr('Ajustar el once','Ajustar escalação','Edit lineup')
   }
   abrir(abierto);
   gestion.id='m25-detalles';
   cambiar.setAttribute('aria-controls','m25-detalles');
   cambiar.onclick=()=>{
     const mostrar=club.dataset.once25!=='si';
     abrir(mostrar);
     requestAnimationFrame(()=>{
       if(signal.aborted)return;
       const destino=mostrar?club.querySelector('.cp-escena')||gestion:titulo;
       destino.scrollIntoView({block:'start',behavior:reducido.matches?'instant':'smooth'})
     })
   };
   signal.addEventListener('abort',()=>{
     sistema.remove();gestion.removeAttribute('id');cambiar.remove();sede.remove();club.classList.remove('m25-parada');
     if(!club.classList.contains('on'))delete club.dataset.once25
   },{once:true})
 }
 // La ronda sobrevive a los repintados de pintarMercado. La ficha puede
 // cambiar por una compra, por una respuesta o porque se adelantó el rival.
 let ronda;
 // Dirección de la llamada. Se barajan planos y formas de hablar por
 // separado. No se toca el generador que decide el mercado.
 const bolsas=new Map();
 function sacar(tipo,n){
   let bolsa=bolsas.get(tipo);
   if(!bolsa){bolsa={pendientes:[]};bolsas.set(tipo,bolsa)}
   if(!bolsa.pendientes.length)bolsa.pendientes=Array.from({length:n},(_,i)=>i);
   const opciones=bolsa.pendientes.filter(i=>i!==bolsa.ultimo);
   const valor=window.crypto?.getRandomValues?.(new Uint32Array(1))[0]??Date.now();
   bolsa.ultimo=opciones[valor%opciones.length];
   bolsa.pendientes.splice(bolsa.pendientes.indexOf(bolsa.ultimo),1);
   return bolsa.ultimo
 }
 function perfilLinea(){
   return {tono:sacar('tono',3),timbre:sacar('timbre',3),frases:{}}
 }
 function vozLinea(c,estado,original,perfil){
   if(tr('es','pt','en')!=='es')return original;
   const t=c.negociacion;
   const quien=typeof apellido==='function'?apellido(c.j.nom):c.j.nom;
   const precio=c.costo;
   const frase=(situacion,...textos)=>{
     const i=perfil.frases[situacion]??=sacar(situacion,textos.length);
     return textos[i]
   };
   if(estado==='llama'){
     return [
       `Piden ${precio}. ¿Qué les contesto?`,
       `Profe, ¿les hacemos una oferta?`,
       `Me acaban de confirmar el precio. Piden ${precio}.`
     ][perfil.tono]
   }
   if(estado==='firma')return frase('firma',`Cerramos en ${precio}. Ya firmó.`,`Listo, profe. ${quien} es tuyo por ${precio}.`,`Firma confirmada por ${precio}.`)+' · Saldo '+S.presupuesto;
   if(estado==='perdido')return frase('perdido','Llegamos tarde. Aceptaron la otra oferta.',`Me acaban de avisar que ${quien} firmó con el otro club.`,'Se cerró el pase con el otro equipo.');
   if(estado==='fin')return frase('fin',`Dejamos acá. Si cambiás de idea, el precio sigue en ${precio}.`,`Corto por ahora. Sigue disponible por ${precio}.`);
   if(!t)return original;
   if(t.mensaje?.startsWith('La oferta supera'))return original;
   if(t.contra){
     if(t.rondas)return frase('rebaja',`Bajaron a ${t.contra} para cerrar hoy. ¿Aceptás?`,`Sirvió esperar. Ahora lo largan por ${t.contra}.`,`Conseguí que bajaran el precio a ${t.contra}.`);
     return frase('contra',`No aceptaron los ${t.oferta}. Quieren ${t.contra}.`,`Me rechazaron la oferta. Cierran por ${t.contra}.`,`Dicen que con ${t.oferta} no alcanza. Piden ${t.contra}.`)
   }
   return t.urgente?frase('urgente','Quieren resolverlo hoy. ¿Cuánto les ofrezco?','Me pidieron una cifra para cerrar hoy.',`Quieren darle salida a ${quien} hoy. Te escucho.`):
     frase('esperan','Ya me llamaron de otros clubes. Pueden esperar.','Hay más interesados y el club no tiene apuro.',`Ya preguntaron por ${quien}. Están dispuestos a esperar.`)
 }
 // Posiciones que el juego ya asignó al crear la ficha. Ataque a la derecha.
 function mapaPase(b,j){
   const ubicacion={POR:[10,39],DFC:[29,39],LTI:[33,12],LTD:[33,66],CAI:[51,10],CAD:[51,68],MCD:[48,39],MC:[60,39],MCO:[79,39],MI:[68,12],MD:[68,66],EXI:[93,12],EXD:[93,66],DC:[104,39]};
   const puntos=(j.real&&!j.posVerificada?[]:j.pos).map(r=>ubicacion[r]).filter(Boolean);
   const zona={POR:10,DEF:30,MED:60,ATA:99}[j.g];if(!puntos.length&&!zona)return;
   const mapa=nodo(b,'span','m25-mapa');mapa.setAttribute('aria-hidden','true');
   mapa.innerHTML='<svg viewBox="0 0 120 78" fill="none" stroke="currentColor" stroke-width="1"><rect x="2" y="2" width="116" height="74"/><path d="M60 2v74M2 17h17v44H2m116 0h-17V17h17M2 29h6v20H2m116 0h-6V29h6"/><circle cx="60" cy="39" r="10"/>'+
     (puntos.length?'':'<rect x="'+(zona-8)+'" y="4" width="16" height="70" fill="#ffda8744" stroke="none"/>')+puntos.map(([x,y],i)=>'<circle class="'+(i?'apoyo':'principal')+'" cx="'+x+'" cy="'+y+'" r="'+(i?3.2:4.3)+'"/>').join('')+'</svg>'
 }
 function fichaPase(b,c){
   const j={...c.j};
   j.pos=posDe(j);
   b.dataset.estado=c.estado;
   const nombre=b.querySelector('.nm'),media=b.querySelector('.rt'),puesto=b.querySelector('.pos-s');
   const origen=b.querySelector('.ps:not(:has(.pos-s))'),efecto=b.querySelector('.imp');
   const fila=nodo(b,'span','m25-cabeza');
   const nota=nodo(fila,'span','m25-media');
   nota.append(media);nodo(nota,'small','',tr('Media','Nota','Rating'));
   mapaPase(fila,j);
   const info=nodo(b,'span','m25-info');
   info.append(nombre);
   const roles=j.real&&!j.posVerificada?tGrupo(j.g)+' (est.)':j.pos.map(siglaRol).join(' · ');
   nodo(info,'span','m25-rol',(roles||puesto?.textContent||j.g)+'   /   '+j.ed+' '+tr('años','anos','y/o'));
   const pie=nodo(b,'span','m25-compra');
   const aviso=b.querySelector('.sello');
   const costo=nodo(pie,'span','m25-importe',String(c.costo));
   costo.prepend(document.createTextNode(tr('Costo ','Custo ','Cost ')));
   if(!b.disabled){
     nodo(pie,'strong','',tr('Fichar →','Contratar →','Sign →'));
     b.title=tr('Fichar a ','Contratar ','Sign ')+j.nom
   }else if(aviso){
     nodo(pie,'strong','',c.estado==='mio'?tr('Fichado','Contratado','Signed'):c.estado==='rival'?tr('Lo fichó otro','Foi contratado','Taken'):tr('Faltan ','Faltam ','Short by ')+Math.ceil(c.costo-S.presupuesto))
   }
   const detalle=nodo(b,'span','m25-informe');
   if(puesto)nodo(detalle,'span','ps',puesto.textContent);
   if(origen)detalle.append(origen);
   if(c.estado==='libre'){
     const entra=b.querySelector('.entra');
     if(entra)detalle.append(entra);
     if(efecto)detalle.append(efecto);
     if(!b.disabled)nodo(detalle,'span','m25-saldo',tr('Saldo tras el pase ','Saldo após a compra ','Remaining ')+(S.presupuesto-c.costo))
   }
   b.replaceChildren(fila,info,pie,detalle)
 }
 function sonidoLinea(signal,perfil){
   let pista,contexto,aire;
   const permitido=()=>!signal.aborted&&!document.hidden&&encendido&&mercado.classList.contains('on')&&
     typeof mezclaAudio!=='undefined'&&mezclaAudio.activo&&typeof contextoSonoro==='function';
   function cortar(){
     if(!pista)return;
     try{aire?.stop();pista.disconnect()}catch{}
     pista=aire=contexto=null
   }
   function preparar(){
     if(!permitido()){cortar();return false}
     if(pista)return true;
     const c=contextoSonoro();if(!c)return false;
     contexto=c;pista=c.createGain();pista.connect(c.destination);
     // Ruido de oficina filtrado, sin consumir azar de la partida.
     const buf=c.createBuffer(1,c.sampleRate*2,c.sampleRate),v=buf.getChannelData(0);
     let semilla=537;
     for(let i=0;i<v.length;i++){semilla=(Math.imul(1664525,semilla)+1013904223)>>>0;v[i]=semilla/2147483648-1}
     aire=c.createBufferSource();aire.loop=true;aire.buffer=buf;
     const filtro=c.createBiquadFilter(),vol=c.createGain();
     filtro.type='lowpass';filtro.frequency.value=780;
     vol.gain.setValueAtTime(0,c.currentTime);vol.gain.linearRampToValueAtTime(mezclaAudio.ambiente*.001,c.currentTime+.5);
     aire.connect(filtro);filtro.connect(vol);vol.connect(pista);aire.start();return true
   }
   function tocar(evento){
     try{
       if(!preparar()||!mezclaAudio.efectos)return;
       const c=contexto;
       function nota(f,retardo,dur,v,fin=f,tipo='sine'){
         const ini=c.currentTime+retardo,osc=c.createOscillator(),g=c.createGain();
         osc.type=tipo;osc.frequency.setValueAtTime(f,ini);osc.frequency.exponentialRampToValueAtTime(fin,ini+dur);
         g.gain.setValueAtTime(.0001,ini);g.gain.exponentialRampToValueAtTime(v*mezclaAudio.efectos/100,ini+.009);
         g.gain.exponentialRampToValueAtTime(.0001,ini+dur);
         osc.connect(g);g.connect(pista);osc.start(ini);osc.stop(ini+dur+.02)
       }
       if(evento==='llama'){
         const [a,b,pausa]=[[740,988,.44],[659,880,.49],[784,932,.39]][perfil.timbre];for(const t of [0,pausa]){nota(132,t,.33,.22,112,'triangle');nota(a,t,.34,.095);nota(b,t+.1,.32,.065)}
       }else if(evento==='atiende'){
         nota(1180,0,.07,.11,440);nota(440,.08,.24,.08);nota(660,.14,.21,.05)
       }else if(evento==='firma'){
         nota(220,0,.18,.32,62,'triangle');[392,493.88,587.33].forEach((f,i)=>nota(f,.07+i*.09,.62,.095))
       }else if(evento==='cuelga'){nota(410,0,.17,.1);nota(294,.14,.21,.095)}
       else if(evento==='oferta'){nota(520,0,.16,.1,490);nota(735,.09,.22,.09)}
     }catch{cortar()}
   }
   signal.addEventListener('abort',cortar,{once:true});
   document.addEventListener('visibilitychange',()=>{if(document.hidden)cortar();else tocar('ambiente')},{signal});
   return tocar
 }
 function llamada(lista){
   const cartas=S.cartas,c=cartas[0],trato=c?.negociacion;
   if(!c)return;
   const primera=ronda?.cartas!==cartas;
   if(primera){
     ronda?.vida.abort();
     const vida=new AbortController();
     const perfil=perfilLinea();ronda={vida,cartas,perfil,audio:sonidoLinea(vida.signal,perfil),estados:[]}
   }
   const previo=ronda.estados,firmado=cartas.find((e,i)=>e.estado==='mio'&&previo[i]==='libre');
   const enLinea=mercado.querySelector(':scope>.gd-construccion');
   const estado=enLinea?(trato?'habla':'llama'):c.estado==='mio'?'firma':c.estado==='rival'?'perdido':'fin';
   const cambio=ronda.estado!==estado;
   const texto=trato?.mensaje||'';
   const cierre=estado==='firma'||estado==='perdido'||estado==='fin';
   const evento=firmado?'firma':primera&&!enLinea?'ambiente':cambio?(estado==='llama'?'llama':cierre?'cuelga':'atiende'):
     texto!==ronda.texto?'oferta':'';
   ronda.texto=texto;ronda.estado=estado;ronda.estados=cartas.map(e=>e.estado);
   if(evento)ronda.audio(evento);
   if(firmado){
     const caja=lista.querySelectorAll('.jug')[cartas.indexOf(firmado)];
     caja?.classList.add('m25-firmado')
   }
   if(S.division!==3||(!enLinea&&!trato&&estado==='fin'))return;
   const canal=enLinea||nodo(mercado,'div','gd-construccion');

   canal.classList.add('m25-linea');canal.dataset.estado=estado;
   if(cambio)canal.classList.add('m25-cambio');
   lista.after(canal);
   const ficha=nodo(canal,'div','m25-dialogo');
   const estadoVoz=nodo(ficha,'div','m25-estado');
   const ondas=nodo(estadoVoz,'span','m25-ondas');ondas.setAttribute('aria-hidden','true');
   for(let i=0;i<15;i++){const barra=nodo(ondas,'i','');barra.style.setProperty('--i',i);barra.style.height=(3+Math.abs(Math.sin(i*1.83))*13)+'px'}
   nodo(estadoVoz,'span','',tr('Representante de ','Agente de ','Agent for ')+apellido(c.j.nom));
   canal.querySelector(':scope>b')?.remove();
   const mensaje=canal.querySelector(':scope>p')||nodo(ficha,'p','');
   mensaje.setAttribute('role','status');ficha.append(mensaje);
   if(!enLinea)mensaje.textContent=estado==='firma'?tr('Firmó por ','Assinou por ','Signed for ')+c.costo+' · '+tr('Saldo ','Saldo ','Balance ')+S.presupuesto:
     estado==='perdido'?tr('Se adelantaron. Ya no está disponible.','Chegaram antes. Não está mais disponível.','They moved first. No longer available.'):
     tr('Todavía podés pagar el precio de lista.','Ainda dá para pagar o preço pedido.','You can still pay the asking price.');
   else if(!trato)mensaje.textContent=tr('Soy su representante. Piden ','Sou o agente dele. Pedem ','I represent him. They want ')+c.costo+tr('. ¿Hacemos una oferta?','. Fazemos uma oferta?','. Make an offer?');
   mensaje.textContent=vozLinea(c,estado,mensaje.textContent,ronda.perfil);
   if(estado==='llama'){
     const telefono=nodo(estadoVoz,'span','m25-tel');
     telefono.setAttribute('aria-hidden','true');
     telefono.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M7 3H4Q2 4 3 8Q6 18 16 21Q20 22 21 20V17L16 14L14 16Q10 14 8 10L10 8Z M14 3Q20 4 21 10 M14 7Q16 7 17 10"/></svg>';
     estadoVoz.prepend(telefono)
   }
   const acciones=nodo(ficha,'div','m25-responder');
   for(const b of canal.querySelectorAll(':scope>button')){
     if(!trato)b.textContent=tr('Negociar','Negociar','Negotiate');
     acciones.append(b)
   }
   if(trato&&!cierre){
     const importe=trato.contra||trato.oferta;
     const cifras=nodo(ficha,'small','m25-cifras',tr('Pedido ','Pedido ','Asking ')+c.costo+'   ·   '+(trato.contra?tr('Contraoferta ','Contraproposta ','Counter '):tr('Tu oferta ','Sua oferta ','Your offer '))+importe);
     if(importe>S.presupuesto){
       nodo(cifras,'strong','',tr('Faltan ','Faltam ','Short by ')+Math.ceil(importe-S.presupuesto));
     }
     acciones.before(cifras)
   }
   if(estado==='habla'&&cambio)acciones.querySelector('button')?.focus({preventScroll:true});
 }
 function fichas(lista,signal){
   mercado.classList.add('m25-pases');
   ambiente(mercado,'assets/v14/llamada.jpg',signal);
   const titulo=mercado.querySelector('h2');const plantel=mercado.querySelector('.panel-plantel');if(plantel){plantel.open=abierto;plantel.addEventListener('toggle',()=>{abierto=plantel.open},{signal})}
   nodo(titulo,'small','',tr('Disponible','Disponível','Available')+'  '+S.presupuesto);
   lista.querySelectorAll('.jug').forEach((b,i)=>{if(S.cartas[i])fichaPase(b,S.cartas[i])});
   const ampliar=mercado.querySelector('[onclick^="ampliarMercado"]');
   if(ampliar){
     const rotulo=()=>{ampliar.textContent=lista.classList.contains('ampliadas')?tr('Ocultar detalle','Ocultar detalhes','Hide details'):tr('Impacto en el once','Impacto no time','Impact on XI')};
     rotulo();ampliar.addEventListener('click',rotulo,{signal})
   }
   llamada(lista);
   signal.addEventListener('abort',()=>{mercado.classList.remove('m25-pases')},{once:true})
 }
 function revisar(){
   const root=encendido&&typeof S!=='undefined'&&S?.club&&!S.esSeleccion&&(club.matches('.on')&&club.querySelector('[onclick="seguirSegunda()"]')?club:mercado.matches('.on')?mercado:null);
   const actual=root&&root.querySelector(root===club?'.gestion-editorial':'.mercado-cartas');
   if(root!==mercado){abierto=false;ronda?.vida.abort();ronda=null}if(actual===ancla)return;
   vida?.abort();ancla=actual;
   if(!actual)return;
   vida=new AbortController();
   (root===club?parada:fichas)(actual,vida.signal)
 }
 const observar=new MutationObserver(revisar);
 for(const root of [mercado,club])observar.observe(root,{childList:true,attributes:true,attributeFilter:['class']});
 revisar()
})();

// Conservar el techo y la perspectiva de la sede. Público de las láminas
// del juego, compuesto una sola vez en la franja baja, sin figuras dibujadas.
async function gradaLocal25(id,exterior,pasto,casa){
 const c=componerBanda25(id,exterior,pasto),g=c.getContext('2d');
 const gente=casa?null:await capaCampo25('assets/v31/estadio-medio.jpg',true).catch(()=>null);
 g.save();g.setTransform(c.width/1600,0,0,c.height/900,0,0);g.globalAlpha=1;
 if(casa){
   fotoCasa25(casa,5,g,0,-90,1600,516);
   const sombra=g.createLinearGradient(0,275,0,440);
   sombra.addColorStop(0,'#080c1433');sombra.addColorStop(1,'#080a10bc');
   g.fillStyle=sombra;g.fillRect(0,0,1600,439)
 }
 if(gente){
   const h=id.base?58:[0,86,118,149][id.nivel],w=id.base?670:1600;
   const franja=lienzoCampo25(w,h),p=franja.getContext('2d');
   p.drawImage(gente,gente.width*.08,gente.height*.31,gente.width*.85,gente.height*.19,0,0,w,h);
   p.globalCompositeOperation='destination-in';
   const fundido=p.createLinearGradient(0,0,0,h);
   fundido.addColorStop(0,'transparent');fundido.addColorStop(.45,'#000b');fundido.addColorStop(1,'#000');
   p.fillStyle=fundido;p.fillRect(0,0,w,h);
   g.globalAlpha=id.base?.56:.78;
   g.drawImage(franja,id.base?130+id.variante%660:0,426-h)
 }
 g.restore();return c
}
function alientoLocal25(g,id,t,estado){
 if(estado==='silencio'||id.base)return;
 const gol=estado==='gol',sube=estado==='alentando'||estado==='puteando';
 g.save();g.globalCompositeOperation='screen';
 for(let i=0;i<4;i++){
   const x=210+i*390,y=id.fotoUY?420:360;
   const luz=g.createRadialGradient(x,y,0,x,y,248);
   luz.addColorStop(0,i%2?id.primario:id.secundario);luz.addColorStop(1,'transparent');
   g.globalAlpha=(gol?.32:sube?.15:.075)*(.56+.44*Math.sin(t*(gol?3:1.4)-i));
   g.fillStyle=luz;g.fillRect(x-250,y-250,500,500)
 }
 g.restore()
}

// Cada lámina contiene cuatro respuestas de la directiva, el vestuario y la popular.
function casa25(id){
 const casa=id.nombre==='Rampla Juniors'?'rampla':id.especial;
 return ['boca','river','madrid','barcelona','nacional','rampla'].includes(casa)?'casa-'+casa:''
}
function fotoCasa25(im,i,g,x,y,w,h){
 const a=im.width/2,b=im.height/3;
 g.drawImage(im,(i%2)*a+5,floor(i/2)*b+6,a-10,b-12,x,y,w,h)
}
function despachoCasa25(g,im,id,w,h,dpr,t,x,y,pose,foco,final){
 const vertical=w<h,cara=({boca:.584,river:.516,madrid:.56,barcelona:.59,nacional:.57,rampla:.608})[casa25(id).slice(5)];
 const alto=min(h*(vertical?.49:.59),w*.69);
 const ancho=max(w*1.04,alto*2.28),altoReal=ancho/2.28;
 const px=w*(vertical?.54:.697),py=h*(vertical?.32:.282);
 const izq=min(0,max(w-ancho,px-ancho*cara))+x*5,arriba=max(0,py-altoReal*.238)+y*3;
 g.save();g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#060b0d';g.fillRect(0,0,w,h);
 const z=1+.075*foco;
 g.translate(px,py);g.scale(z,z);g.translate(-px,-py);
 fotoCasa25(im,pose,g,izq,arriba,ancho,altoReal);
 const luz=g.createLinearGradient(0,arriba,0,arriba+altoReal);
 for(const [u,v] of [[0,1],[.09,.11],[.32,0],[.67,.05],[1,1]])luz.addColorStop(u,'rgba(6,11,13,'+v+')');
 g.fillStyle=luz;g.fillRect(0,arriba-1,w,altoReal+3);
 const borde=g.createLinearGradient(0,0,w,0);
 borde.addColorStop(0,'#03090ce8');borde.addColorStop(vertical?.36:.49,'#03090c22');borde.addColorStop(1,'#03090c22');
 g.fillStyle=borde;g.fillRect(0,0,w,h);
 g.restore()
}

// La cancha, los vivos de entrenamiento y el escudo pertenecen al club de la charla.
// El mismo negativo de tela se usa para todos los colores y tamaños.
function vistaClub25(id){
 const uy=id.pais==='Uruguay'&&canchasUY25[id.nombre];
 return uy?'assets/escenario/uruguay/'+uy+'.webp':id.fondoEstadio
}
async function laminaVoz25(nombre,tipo,id,tam){
 const ruta=tipo+'-'+nombre;
 const base=await capaCampo25(arte25(ruta,tam));
 if(id.especial==='penarol'||nombre==='entrevista')return base;
 const campo=nombre==='presentacion',gesto=tipo==='gestos';
 const [tela,estadio]=await Promise.all([
   capaCampo25(arte25('tela-'+ruta,'grande')),
   capaCampo25(campo?id.predio:vistaClub25(id)).catch(()=>null)
 ]);
 const w=base.width,h=base.height,c=lienzoCampo25(w,h),g=c.getContext('2d');
 g.drawImage(tela,0,0,w,h);
 g.globalCompositeOperation='multiply';
 // Peto en el predio. En vestuario usamos ropa de práctica oscura y brazalete del club.
 g.fillStyle=campo?id.primario:'#24272b';g.fillRect(0,0,w,h);
 if(!campo){
   for(let k=0;k<(gesto?4:2);k++){
     const u=w/(gesto?2:1),v=h/2,x=gesto?k%2*u:0,y=gesto?floor(k/2)*v:k*v;
     const banda=gesto||k===1;
     g.fillStyle=id.primario;
     if(banda)g.fillRect(x+u*.824,y+v*.398,u*.09,v*.158);
     else g.fillRect(x,y,u,v*.145)
   }
 }
 g.globalCompositeOperation='destination-in';g.drawImage(tela,0,0,w,h);
 g.globalCompositeOperation='destination-over';g.drawImage(base,0,0);
 g.globalCompositeOperation='source-over';
 for(let i=0;i<(gesto?4:2);i++){
   const cerca=gesto||i===1;
   const a=w/(gesto?2:1),b=h/2;
   g.save();g.translate(gesto?(i%2)*a:0,gesto?floor(i/2)*b:i*b);
   g.scale(a/740,b/416);g.beginPath();g.rect(0,0,740,416);g.clip();
   if(campo){
     // Perfil superior de los dos planos. Mantener la luz de amanecer en el pasto.
     const borde=cerca?'M0 0H740V42L696 37L672 62L666 91L609 74L582 92L557 49L533 54L505 76L475 68L448 94L421 91Q375 27 312 86L287 73L269 73L244 108L209 90L166 106L138 68L111 71L85 98L74 52L30 44L0 90Z':
     'M0 0H740V125L697 122Q672 86 652 124L620 135Q596 100 581 134L563 133Q547 97 527 133L514 132Q494 96 479 134L466 129Q450 98 427 135L418 125Q399 95 387 122Q361 88 343 117Q325 90 306 125L287 139Q274 99 249 135L230 128Q210 95 192 134L177 132Q160 98 139 137L131 140Q108 103 91 141L89 136Q70 101 46 139L0 158Z';
     g.clip(new Path2D(borde));
     g.fillStyle='#665c50';g.fillRect(0,0,740,180);
     if(estadio){g.globalAlpha=.82;g.drawImage(estadio,-8,-104,756,360);g.globalAlpha=1}
     const sol=g.createLinearGradient(0,0,0,144);sol.addColorStop(0,'#0c162c28');sol.addColorStop(1,'#fddda57a');g.fillStyle=sol;g.fillRect(0,0,740,177)
   }else if(!cerca){
     // El túnel del vestuario abre a la cancha del local.
     g.fillStyle='#050c12';g.fillRect(339,54,60,49);
     if(estadio){g.globalAlpha=.64;g.drawImage(estadio,339,54,60,49);g.globalAlpha=1}
   }
   g.restore();
 }
 return c
}
function selloVoz25(g,w,h,id,escudo){
 if(!escudo.complete||!escudo.naturalWidth)return;
 const alto=min(w*.054,h*.094),x=w*.045,y=h*.12;
 g.save();g.shadowColor='#000';g.shadowBlur=9;
 g.drawImage(escudo,x,y,alto,alto);
 g.fillStyle='#fff3d9';g.font='500 '+max(11,alto*.37)+'px Barlow,sans-serif';
 g.textBaseline='middle';g.fillText(id.estadio,x+alto*1.32,y+alto*.52,w*.49);g.restore()
}

// Primeros planos de Peñarol. Cuatro dibujos íntegros por escena.
// El corte entre grupos pasa por la espalda quieta del DT. No se articulan rostros.
function gestosVoz25(nombre,repintar,id){
 const sala=nombre==='entrevista',campo=nombre==='presentacion';
 let atlas,fueraFoco;
 // Una máscara suave por pose. El fondo cambia de foco sin filtros por fotograma.
 function profundidad(){
   fueraFoco??=lienzoCampo25(286,160);
   const f=fueraFoco.getContext('2d');
   f.clearRect(0,0,286,160);f.drawImage(plano,0,0,286,160);
   const x=sala?143:campo?60:222,y=sala?53:63;
   const mascara=f.createRadialGradient(x,y,31,x,y,95);
   mascara.addColorStop(0,'transparent');mascara.addColorStop(1,'#000');
   f.globalCompositeOperation='destination-in';f.fillStyle=mascara;f.fillRect(0,0,286,160);f.globalCompositeOperation='source-over'
 }
 let listo=false,ultimo='',inicio=0,clave='',plano,frente;
 laminaVoz25(nombre,'gestos',id,'grande').then(im=>{atlas=im;listo=true;repintar()}).catch(e=>console.warn('Gestos',e));
 const silueta=new Path2D(sala?
   'M73 468 L102 327 Q121 215 209 194 L321 159 Q285 -5 427 2 Q543 12 513 164 L639 226 756 468Z':
   campo?'M189 468 L229 325 Q239 250 326 239 L345 202 361 191 Q298 70 408 60 Q504 53 454 189 L479 234 522 258 535 232 559 239 591 208 610 242 585 287 628 393 626 468Z':
   'M110 468 Q123 245 202 224 L255 194 282 166 Q219 10 364 7 Q474 18 426 168 L431 216 Q536 263 543 468Z');
 function componer(a,b){
   if(!plano){
     plano=document.createElement('canvas');frente=document.createElement('canvas');
     plano.width=frente.width=832;plano.height=frente.height=466
   }
   const ctx=plano.getContext('2d'),capa=frente.getContext('2d');
   const imagen=i=>ctx.drawImage(atlas,2+i%2*836,2+floor(i/2)*471,832,466,0,0,832,466);
   imagen(a);
   if(!sala&&a!==b){
     ctx.save();ctx.beginPath();
     if(campo)ctx.rect(415,0,417,466);else ctx.rect(0,0,351,466);
     ctx.clip();imagen(b);ctx.restore()
   }
   capa.clearRect(0,0,832,466);capa.save();capa.clip(silueta);capa.drawImage(plano,0,0);capa.restore()
 }
 return function dibujar(g,t,dx,dy,estado,voz){
   if(!listo)return false;
   const turno=voz||'';
   if(turno!==ultimo){ultimo=turno;inicio=t}
   const edad=t-inicio;
   let a=0,b=0;
   if(turno&&!reducido.matches){
     // Una sola actuación por intención estable, con una pausa para los compañeros.
     if(estado==='tension'){
       a=edad<.19?0:edad<.53?1:edad<3.6?3:0;
       b=edad<.79?0:edad<3.19?3:0
     }else if(estado==='grupo'||estado==='tarea'){
       a=edad<.13?0:edad<.43?1:edad<(estado==='grupo'?2.44:1.39)?2:0;
       b=edad<.72?0:edad<2.02?2:0
     }else if(sala){
       a=edad>.26&&edad<1.12?1:0
     }else if(estado==='escucha'&&!sala){
       a=edad>.32&&edad<1.15?2:0
     }
   }
   if(sala){
     b=0;
     if(turno&&turno.startsWith('pres:')){
       const cara=turno.split(':')[1];
       a=reducido.matches||edad>2.65?0:({
         atento:0,acuerdo:edad<.38?1:2,encendido:2,duda:edad<.85?1:0,
         incomodo:edad<.58?1:3,cerrado:3,desafiante:3
       })[cara]||0
     }
   }
   const par=a+':'+b;
   if(par!==clave){
     clave=par;componer(a,b);profundidad();
     g.canvas.dataset.gestoVoz=par
   }
   const fuerza=turno&&!reducido.matches?curva(edad/1.24)*(1-curva((edad-2.05)/1.46)):0;
   const cx=sala?595:campo?257:891,cy=sala?244:263;
   const z=1+fuerza*(estado==='tension'?.079:.05);
   g.save();g.translate(cx,cy);g.scale(z,z);g.translate(-cx,-cy);
   g.drawImage(plano,0,0,1182,665);
   g.save();g.translate(550-4*dx,343-2*dy);g.scale(1.026,1.026);
   g.drawImage(frente,-550,-343,1182,665);g.restore();
   if(fuerza){g.globalAlpha=.72*fuerza;g.drawImage(fueraFoco,0,0,1182,665)}
   g.restore();
   return true
 }
}

// Dos tomas por escena. Coordenadas de las siluetas en el original de 1182 x 665.
// El primer plano crece desde su base para cubrir el margen de paralaje.
function planosVoz25(nombre,alCargar,id=identidad25(S.club,S.division)){
 if(nombre==='presentacion'&&window.presentacion75)return null;
 const emblema=new Image();emblema.src=id.escudo;
 const sala=nombre==='entrevista',campo=nombre==='presentacion';
 const perfiles=sala?[
 'M0 0H155 Q202 56 164 155 L134 195 158 257 259 332 Q321 395 355 665 H0Z',
 'M40 665 Q48 329 222 291 L360 240 Q326 143 371 71 Q412 -10 543 25 Q660 54 605 230 L643 267 Q851 321 927 665Z'
 ]:campo?[
 'M481 665 L499 399 499 354 401 289 409 244 497 280 538 250 548 229 Q523 159 589 173 Q630 188 598 232 L635 268 661 368 629 430 650 665Z',
 'M210 665 Q230 414 319 362 L455 310 491 264 Q452 117 536 95 Q685 44 688 212 L663 269 710 327 760 348 786 322 784 290 855 326 830 380 Q893 436 887 665Z'
 ]:[
 'M422 665 L391 499 Q388 343 510 319 L522 301 Q481 183 578 189 Q657 192 629 298 L678 326 754 357 781 472 825 471 791 530 740 560 731 665Z',
 'M44 665 Q96 466 315 414 L362 364 Q309 165 413 92 Q635 -2 619 243 L586 332 618 380 Q751 436 754 665Z'
 ];
 let salaClub;
 if(!campo&&!sala&&casa25(id))capaCampo25(arte25(casa25(id),'grande')).then(im=>{salaClub=im;alCargar()}).catch(()=>{});
 let img;const capas=[],gestos=gestosVoz25(nombre,alCargar,id);
 const nivel=innerWidth*(devicePixelRatio||1)>860?'grande':'chica';
 laminaVoz25(nombre,'voz',id,nivel).then(im=>{img=im;
   for(let k=0;k<2;k++){
     const lamina=document.createElement('canvas'),g=lamina.getContext('2d');
     if(!g)return;
     lamina.width=img.width;lamina.height=img.height/2;
     g.scale(lamina.width/1182,lamina.height/665);
     const borde=new Path2D(perfiles[k]);
     g.fill(borde);g.lineWidth=6;g.stroke(borde);
     g.globalCompositeOperation='source-in';
     g.drawImage(img,0,(sala?1-k:k)*lamina.height+1,img.width,lamina.height-2,0,0,1182,665);
     capas.push(lamina)
   }
   alCargar()
 }).catch(e=>console.warn('Plano de voz',e));
 let mezcla=0,antes=0,inicio,latido=0,previa='';
 return function pintar(g,w,h,t,x,y,cerca,estado,voz){
   if(capas.length!==2)return false;
   const fijo=reducido.matches;
   if(inicio===undefined)inicio=t;
   const dt=min(.1,max(0,t-antes));antes=t;
   const clave=(voz||'')+'|'+estado;
   if(clave!==previa){latido=t;previa=clave}
   
   mezcla=fijo?+cerca:min(1,max(0,mezcla+dt*(cerca?1.15:-.94)));
   const paso=curva(mezcla),pulso=fijo?0:sin(PI*lim((t-latido)/1.8));
   const atencion=estado==='tension'?-1:estado==='grupo'?1:.45;
   const dx=fijo?0:sin(t*.51)*.32+x*.68+.34*pulso*atencion,dy=fijo?0:cos(t*.46)*.28+y*.72;
   g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle='#060b0d';g.fillRect(0,0,w,h);
   const alto=sala?h*.75:campo?h*.98:h;
   function toma(k){
     const retrato=sala&&k,abierto=!sala&&!k;
     const escala=abierto?w/1182*(fijo?1:1.022+.009*pulso):(retrato?max(w*.715/1182,h*.531/665):max(w/1182,alto/665))*(fijo?1:1.034+.036*curva((t-inicio)/6)+.009*pulso);
     const ancho=1182*escala,hh=665*escala;
     const fx=sala?(k?.427:.81):campo?.5:k?.61:.5;
     const fy=sala?(k?.08:.43):campo?.32:.19;
     const centro=lim((w/h-.65)/.55);
     const margen=retrato?.5*w+.156*w*centro-.5*ancho-(w-ancho)*fx:0;
     const ox=(w-ancho)*fx-dx*escala*10+margen,oy=(abierto?(h>hh?(h-hh)*(campo?.28:.5):(h-hh)*.32):retrato?h*(.15-.101*centro): (alto-hh)*fy)-dy*escala*6;
     g.save();g.translate(ox,oy);g.scale(escala,escala);
     if(!k&&salaClub){
       fotoCasa25(salaClub,4,g,0,0,1182,665);
     }else if(!k||!gestos(g,t,dx,dy,estado,voz)){
     g.drawImage(img,0,(sala?1-k:k)*img.height/2+1,img.width,img.height/2-2,0,0,1182,665);
     const ax=sala&&!k?0:550,ay=sala&&k?264:425;
     g.save();g.translate(ax-dx*5,ay-dy*3);g.scale(1.037,1.037);g.drawImage(capas[k],-ax,-ay,1182,665);g.restore();
     }
     if(abierto&&hh<h){
       const borde=g.createLinearGradient(0,0,0,665);
       for(const [u,v] of [[0,1],[.16,0],[.67,0],[1,1]])borde.addColorStop(u,'rgba(6,11,13,'+v+')');
       g.fillStyle=borde;g.fillRect(-1,-1,1184,667)
     }
     if(sala&&k){
       for(const [x1,y1,x2,y2] of [[0,0,285,0],[0,0,0,76],[0,665,0,570],[1182,0,1084,0]]){
         const fundir=g.createLinearGradient(x1,y1,x2,y2);
         fundir.addColorStop(0,'#060b0d');fundir.addColorStop(1,'#060b0d00');g.fillStyle=fundir;g.fillRect(0,0,1182,665)
       }
     }
     if(!fijo){
       const luzX=(sala?130:campo?75:610)+dx*48, luzY=campo?75:15;
       const luz=g.createRadialGradient(luzX,luzY,1,luzX,luzY,470);
       luz.addColorStop(0,'rgba(255,206,135,'+(.105+.039*sin(t*1.4)+.055*pulso)+')');
       luz.addColorStop(1,'rgba(255,206,135,0)');
       g.fillStyle=luz;g.fillRect(0,0,1182,665);
       // Desplazar el foco de luz del capitán al grupo sin deformar caras.
       if(k&&!sala&&estado&&estado!=='escucha'){
         const xs=campo?[226,422,785,961]:[849,660,242,117];
         xs.forEach((cx,j)=>{
           const u=sin(PI*lim((t-latido-j*.17)/1.62));
           if(u<.001)return;
           const cy=campo?303:232;
           const foco=g.createRadialGradient(cx,cy,8,cx,cy,150);
           foco.addColorStop(0,estado==='tension'?'rgba(5,18,23,'+u*.19+')':'rgba(255,222,165,'+u*.104+')');
           foco.addColorStop(1,'transparent');g.fillStyle=foco;g.fillRect(cx-150,cy-150,300,300)
         })
       }
       g.fillStyle='#ffdf9e';
       for(let j=0;j<32;j++){
         const u=(j*317+sin(j+t*.42)*15+50)%1182,v=665-((j*149+t*(4+j%7))%665);
         g.globalAlpha=.17*(1+sin(t*.83+j));g.beginPath();g.arc(u,v,.45+j%4*.32,0,2*PI);g.fill()
       }
     }
     g.restore()
   }
   // Corte por sombra para que no se superpongan dos rostros durante el cambio.
   toma(paso<.5?0:1);
   if(paso>0&&paso<1){g.fillStyle='rgba(4,9,11,'+(.97*Math.pow(sin(PI*paso),5))+')';g.fillRect(0,0,w,h)}
   const sombra=g.createLinearGradient(0,0,0,h);
   sombra.addColorStop(0,sala?'#03080897':campo?'#03080888':'#04080822');
   sombra.addColorStop(.32,'#060b0d00');sombra.addColorStop(sala?.47:.56,'#060b0d00');
   sombra.addColorStop(sala?.74:1,sala||campo?'#060b0d':'#060b0d80');
   g.fillStyle=sombra;g.fillRect(0,0,w,h);
   if(sala){
     const velo=g.createLinearGradient(0,0,w*.51,0);
     velo.addColorStop(0,'#050c10bb');velo.addColorStop(1,'#050c1000');g.fillStyle=velo;g.fillRect(0,0,w,h)
   }
   if(!sala&&!campo)selloVoz25(g,w,h,id,emblema);g.restore();return true
 }
}

function sensorVoz25(signal,mover){
 let cero;
 window.addEventListener('deviceorientation',e=>{
   if(reducido.matches||document.hidden||!Number.isFinite(e.gamma)||!Number.isFinite(e.beta))return;
   const giro=screen.orientation?.angle??window.orientation??0;
   if(!cero||cero[2]!==giro)cero=[e.gamma,e.beta,giro];
   const a=e.gamma-cero[0],b=e.beta-cero[1],r=giro*PI/180;
   mover(max(-1,min(1,(a*cos(r)+b*sin(r))/14)),max(-1,min(1,(b*cos(r)-a*sin(r))/16)))
 },{passive:true,signal})
}
function botonPlano25(raiz,signal,pintar){
 const b=document.createElement('button');b.type='button';b.className='dt25-plano';
 b.textContent=tr('Ver plantel','Ver elenco','Squad view');b.setAttribute('aria-pressed','false');
 b.addEventListener('click',()=>{
   const abierto=b.getAttribute('aria-pressed')!=='true';
   b.setAttribute('aria-pressed',String(abierto));
   b.textContent=abierto?tr('Ver reacciones','Ver reações','Reactions'):tr('Ver plantel','Ver elenco','Squad view');
   pintar()
 },{signal});
 raiz.append(b);signal.addEventListener('abort',()=>b.remove(),{once:true});
 return (disponible)=>{
   if(b.hidden===disponible)b.hidden=!disponible;
   return b.getAttribute('aria-pressed')==='true'
 }
}
function cineArenga25(raiz){
 const foto=raiz.querySelector('.escena-vestuario');
 if(!foto)return;
 const lienzo=document.createElement('canvas'),g=lienzo.getContext('2d',{alpha:false});
 if(!g)return;
 const control=new AbortController(),signal=control.signal;
 let x=0,y=0,mx=0,my=0,raf=0,reloj=0,prev=0;
 const mover=(a,b)=>{mx=a;my=b};
 sensorVoz25(signal,mover);
 window.addEventListener('pointermove',e=>mover(2*e.clientX/innerWidth-1,2*e.clientY/innerHeight-1),{signal});
 const pintar=planosVoz25('arenga',()=>{
   if(signal.aborted)return;
   raiz.classList.add('voz-vestuario');foto.append(lienzo);visor.observe(foto);ajustar()
 });
 let frase='',entrada=0,abierto=false;
 const completo=botonPlano25(foto,signal,cuadro);
 function cuadro(){
   const hablando=!!raiz.querySelector('.voz25:not([hidden]),.gd-charla-respuesta,#discurso-revision:not(:empty)');
   const nueva=raiz.dataset.senalVoz||'';
   const boton=foto.querySelector('.dt25-plano');
   if(nueva!==frase){
     const volver=abierto&&boton?.getAttribute('aria-pressed')==='true';
     frase=nueva;entrada=reloj;abierto=false;if(volver)boton.click();
   }
   const cerca=!completo(hablando)&&hablando;
   if(frase&&cerca&&!abierto&&!reducido.matches&&reloj-entrada>3.65){
     abierto=true;boton.click();return
   }
   pintar(g,lienzo.width,lienzo.height,reloj,x,y,cerca,raiz.dataset.escucha,raiz.dataset.senalVoz)
 }
 function ciclo(ms){
   raf=0;if(!raiz.isConnected||document.hidden||signal.aborted)return;
   if(ms-prev>=32||reducido.matches){
     const dt=min(.1,(ms-prev)/1000);prev=ms;reloj+=dt;
     const k=1-exp(-5*dt);x+=(mx-x)*k;y+=(my-y)*k;cuadro()
   }
   if(!reducido.matches)raf=requestAnimationFrame(ciclo)
 }
 function ajustar(){
   const {width:w,height:h}=foto.getBoundingClientRect();if(!w||!h)return;
   const f=min(devicePixelRatio||1,1600/w,2);
   lienzo.width=Math.round(w*f);lienzo.height=Math.round(h*f);
   cuadro();if(!raf)raf=requestAnimationFrame(ciclo)
 }
 const visor=new ResizeObserver(ajustar);
 document.addEventListener('visibilitychange',ajustar,{signal});reducido.addEventListener('change',ajustar,{signal});
 const cambio=new MutationObserver(()=>{if(reducido.matches)cuadro()});
 cambio.observe(raiz,{childList:true,subtree:true});
 return ()=>{control.abort();cancelAnimationFrame(raf);visor.disconnect();cambio.disconnect();lienzo.remove();raiz.classList.remove('voz-vestuario')}
}

// La vista preliminar sólo lee. La nota y los efectos pertenecen al juego.
function voz25(texto,club,modo,ev=null){
 const t=texto.trim(),l=ev?.lectura||lecturaDiscurso(t);
 const palabras=[...t.matchAll(/\S+/g)];
 const hasta=i=>t.slice(0,palabras[i].index+palabras[i][0].length);
 // Encontrar la palabra que completó el último reconocimiento, conservando
 // todo el prefijo para las negaciones y las expresiones de varias palabras.
 function ultimo(prueba){
   if(!palabras.length||!prueba(l))return -1;
   let a=0,b=palabras.length-1;
   while(a<b){
     const i=(a+b)>>1;
     if(prueba(lecturaDiscurso(hasta(i))))b=i;else a=i+1
   }
   return a
 }
 const cita=i=>{
   if(i<0)return '';
   let inicio=i,fin=i;
   while(fin<i+3&&fin+1<palabras.length&&!/[.!?;,:]$/.test(palabras[fin][0]))fin++;
   while(inicio>0&&i-inicio<4&&!/[.!?;,:]$/.test(palabras[inicio-1][0]))inicio--;
   return '«'+hasta(fin).slice(palabras[inicio].index).replace(/\s+/g,' ').replace(/[,;:.!?]+$/,'').replace(/^(.{106}).{4,}$/u,'$1…')+'»'
 };
 const adn=adnClub(club).id,identidad=tr(...ADN_TIPOS[adn].n);
 const neutral=tr('Siguen escuchando','Continuam ouvindo','Still listening');
 let tono='',i=-1,tipo='escucha',gesto=neutral;
 let directiva=null;
 if(modo==='directiva'){
   const claves=lecturaPorQue(t,adn);
   if(t.length>12&&claves.length){
     for(let k=palabras.length-1;k>=0;k--){
       const termino=normalizarCharla(palabras[k][0]).replace(/^[^a-z]+|[^a-z]+$/g,'');
       if(claves.includes(termino)){i=k;break}
     }
     // El evaluador de directiva coteja raíces, no entiende una negación.
     const duda=i<0||/\b(no|ni|nunca|never|not|nao)\b/.test(normalizarCharla(hasta(i)).split(/\s+/).slice(-4).join(' '));
     if(!duda)directiva={indice:i,tipo:'grupo',tono:identidad,cita:cita(i),gesto:tr('El presidente asiente','O presidente concorda','The chair nods'),final:club.n+' · '+tr('Encaja con su identidad','Combina com a identidade','Matches the club identity')+' · '+identidad};
     else directiva={indice:i,tipo,tono:tr('Por aclarar','A esclarecer','Unclear'),cita:i<0?'':cita(i),gesto:tr('El presidente escucha','O presidente escuta','The chair listens'),final:club.n+' · '+tr('Coincidencia de palabras, sin interpretar el sentido','Coincidência de palavras, sem interpretar o sentido','Word match only, not meaning')};
   }

 }
 i=-1;
 const objetivo=ev?.dom;
 const tope=objetivo?l.conteo[objetivo]:l.total;
 if(tope){
   i=ultimo(x=>(objetivo?x.conteo[objetivo]:x.total)>=tope);
   const previo=i>0?lecturaDiscurso(hasta(i-1)):null;
   tono=objetivo||l.ranking.find(k=>l.conteo[k]>(previo?.conteo[k]||0))
 }
 let advertencia='';
 for(const [clave,nombre] of [['garantia',tr('Promesa de resultado','Promessa de resultado','Guarantee')],['agresion',tr('Agresión','Agressão','Aggression')]]){
   if(!l[clave])continue;
   const j=ultimo(x=>x[clave]);
   if(!ev&&j>=0&&/\b(no|ni|nunca|never|not|nao)\b/.test(normalizarCharla(hasta(j)).split(/\s+/).slice(-4).join(' ')))continue;
   if((j>=i||ev)&&!(ev&&modo==='presentacion'&&clave==='garantia')){
     i=j;advertencia=nombre
   }
 }
 if(modo==='directiva'&&!ev&&advertencia&&(!directiva||i>=directiva.indice))return {tipo:'tension',tono:advertencia,cita:cita(i),gesto:tr('La directiva duda','A direção hesita','The board hesitates')};
 const nombre=advertencia||(tono?nomTono(tono):tr('Sin intención clara','Sem intenção clara','No clear intent'));
 if(directiva){
   if(ev||directiva.indice>=i)return directiva;
   return {...directiva,tono:nombre,cita:cita(i),tipo:'escucha',gesto:tr('El presidente escucha','O presidente escuta','The chair listens')}
 }
 const base={tono:nombre,cita:cita(i)};
 if(modo==='directiva')return {...base,tipo,gesto:tr('El presidente escucha','O presidente escuta','The chair listens'),final:club.n+' · '+(t.length<=12?tr('Respuesta demasiado breve para evaluarla','Resposta curta demais','Too short to assess'):tr('Faltó conectar con el perfil','Faltou conectar com o perfil','Missing a link to the club profile')+' · '+identidad)};
 if(advertencia){tipo='tension';gesto=tr('Se tensan las miradas','Olhares tensos','Tense looks')}
 else if(tono==='grupo'){tipo='grupo';gesto=tr('El grupo asiente','O grupo concorda','Players nod')}
 else if(tono==='tactica'){tipo='tarea';gesto=tr('Siguen la consigna','Seguem a instrução','Following the instruction')}
 else if(tono)gesto=tr('El capitán levanta la vista','O capitão levanta o olhar','The captain looks up');
 if(modo==='arenga'&&!ev&&!advertencia&&tono){
   const once=tmp.vivo.arenga.once;
   const referente=once.find(o=>o.jug===capitanDe())||once[0];
   if(referente){
     const jugador=referente.jug;
     const respuesta=REACCION[caracter({...jugador})][tono];
     gesto=(/\d/.test(jugador.nom)?jugador.nom:apellido(jugador.nom))+' '+(respuesta>0?tr('asiente','concorda','nods'):respuesta<0?tr('frunce el ceño','franze a testa','frowns'):tr('escucha','escuta','listens'));
     tipo=respuesta>0?'grupo':respuesta<0?'tension':'escucha'
   }
 }
 return {...base,tipo,gesto}
}
// Una sesión por editor. El motor ya observa el dictado de #discurso-libre.
function escucharEscena25(campo,escena,ver){
 const motor=window.MotorSentido,ctl=new AbortController(),{signal}=ctl;
 const ses=campo.__sentido?.activa?campo.__sentido:motor.observar(campo,{escena});
 campo.__sentido=ses;
 ses.oyentes=motor.oyentesEscena(escena);ses.ctx.fase=escena;
 const tareas=new Set(),hasta=new Map();
 let nombre='',previo='',serie=0;
 function programar(fn,ms){
   const id=setTimeout(()=>{tareas.delete(id);if(campo.isConnected&&encendido&&!signal.aborted)fn()},ms);
   tareas.add(id)
 }
 function limpiar(){
   tareas.forEach(clearTimeout);tareas.clear();hasta.clear();nombre='';ver.reset?.()
 }
 function micro({detail:d}){
   if(!campo.isConnected||!encendido)return;
   if(!campo.value.trim()){limpiar();return}
   if(!campo.value.includes(d.texto))return;
   const nom=d.nombrados.at(-1)||'';
   if(nom&&nombre!==nom)ver.mirar?.(nom,ses.oyentes);
   nombre=nom
 }
 function frase({detail:d}){
   if(!ses.frases.includes(d)||!campo.isConnected||!encendido||!campo.value.includes(d.frase))return;
   const n=++serie;
   ver.grupo?.(d,n,programar);
   for(const r of d.reacciones){
     const o=ses.oyentes.find(x=>x.id===r.id);
     if(!o)continue;
     const espera=Math.max(r.demora||0,(hasta.get(r.id)||0)-performance.now());
     hasta.set(r.id,performance.now()+espera+(r.intensidad===2?1750:440));
     programar(()=>ver.gesto(r,d.sentido,o,n,programar),espera)
   }
 }
 window.addEventListener('sentido:micro',micro,{signal});
 window.addEventListener('sentido:frase',frase,{signal});
 function editar(){
   const texto=campo.value;
   if(!texto.trim()||!texto.startsWith(previo)&&!texto.startsWith(ses.leido)){
     clearTimeout(ses.timer);
     limpiar();ses.leido=''
   }
   previo=texto;
   const revision=campo.closest('.gd-charla')?.querySelector('#discurso-revision');
   if(revision?.childElementCount&&texto.trim()!==tmp.vivo?.arenga?.textoRevisado)revision.replaceChildren()
 }
 campo.addEventListener('input',editar,{signal});
 return ()=>{ctl.abort();limpiar();if(ses.activa)ses.dejar();if(campo.__sentido===ses)delete campo.__sentido;ver.salir?.()}
}

const estadosActuacion25=['espera','atento','acuerdo','encendido','duda','incomodo','cerrado','desafiante'];
// Conservar el cuadro saliente durante el primer golpe del gesto.
function enlaceDibujo25(el,ms){
 if(reducido.matches||!el.isConnected||!el.offsetWidth)return;
 el.querySelector('.enlace25')?.remove();
 const previo=document.createElement('span'),fondo=getComputedStyle(el);
 previo.className='enlace25';previo.setAttribute('aria-hidden','true');
 for(const prop of ['backgroundImage','backgroundPosition','backgroundSize'])previo.style[prop]=fondo[prop];
 const camiseta=el.querySelector('.franjas25');
 if(camiseta){
   const copia=camiseta.cloneNode();copia.getContext('2d').drawImage(camiseta,0,0);previo.append(copia)
 }
 el.append(previo);
 const a=previo.animate([{opacity:1},{opacity:0}],{duration:ms,easing:'ease-out',fill:'forwards'});
 a.onfinish=a.oncancel=()=>previo.remove()
}
function retratoActuacion25(actor){
 const el=document.createElement('div');
 el.className='act25-actor';el.dataset.actor=actor;
 el.style.backgroundImage='url("'+arte25('actuar-'+actor,'grande')+'")';
 function cuadro(estado){
   const i=Math.max(0,estadosActuacion25.indexOf(estado));
   if(el.dataset.estado===estadosActuacion25[i])return;
   if(el.dataset.estado)enlaceDibujo25(el,145);
   el.dataset.estado=estadosActuacion25[i];
   el.style.backgroundPosition=(i%4*100/3)+'% '+(i>=4?100:0)+'%';
 }
 let ciclo=0;
 function espera(){ciclo++;cuadro('espera')}
 function actuar(estado,fuerte,despues){
   const k=++ciclo;
   despues(()=>{if(ciclo===k)cuadro(estado)},110);
   despues(()=>{if(ciclo===k)espera()},fuerte?1620:1080)
 }
 espera();return {el,cuadro,actuar,espera}
}
function reparto25(oyentes){
 const libres=new Set([0,1,2,3,4]),mapa=new Map();
 const lista=oyentes.filter(o=>o.rol!=='hinchada').slice(0,5);
 for(const o of lista){
   const i=o.rol==='capitan'?0:({lider:1,nervioso:2,agrandado:3,calenton:4,frio:4})[o.perfil];
   if(libres.delete(i))mapa.set(o.id,i)
 }
 for(const o of lista)if(!mapa.has(o.id)){
   const i=libres.values().next().value;libres.delete(i);mapa.set(o.id,i)
 }
 return mapa
}
function vestuarioSentido25(campo,escena){
 const exterior=escena==='presentacion',descanso=escena==='entretiempo';
 const raiz=campo.closest('.gd-charla,.e25-encuentro'),c=lienzoCampo25(832,466),g=c.getContext('2d');
 const plano=!descanso&&raiz.querySelector(exterior?'.pe-estampa':'.escena-vestuario');
 const audio=new AbortController(),tribuna=tribunaBanco25(audio.signal);
 const reparto=reparto25(MotorSentido.oyentesEscena(escena));
 const caras=Array.from(reparto.values(),i=>retratoActuacion25(i));
 const tira=document.createElement('div');tira.className='act25-tira';tira.hidden=true;
 tira.setAttribute('aria-hidden','true');tira.append(...caras.map(a=>a.el));
 let volver;
 function primerPlano(){
   tira.hidden=false;c.hidden=true;clearTimeout(volver);volver=setTimeout(()=>{tira.hidden=true;c.hidden=!!plano},3250);
 }
 c.className='sentido25';c.hidden=false;c.setAttribute('aria-hidden','true');if(plano){c.classList.add('sentido25-cerca');c.hidden=true;plano.append(c)}else campo.before(c);
 c.after(tira);if(plano)tira.classList.add('act25-escena');
 // Cinco zonas de actuación y dos grupos del segundo plano, en coordenadas del atlas.
 const zonas=(exterior?[
 'M94 466L126 252 162 158 252 135 323 244 303 466Z',
 'M504 203L604 142 675 199 680 424 484 466Z',
 'M0 42L109 90 127 257 80 466H0Z',
 'M655 182L790 92 832 158V466H689Z',
 'M240 40L320 32 350 163 286 203 240 130Z',
 'M77 3H240V123L118 154Z',
 'M482 0H811L715 128 537 166Z'
 ]:[
 'M493 0H684L764 174 771 466H516L495 300 536 180Z',
 'M0 136L100 85 201 131 229 267 199 466H0Z',
 'M411 74L502 32 551 154 492 290 421 214Z',
 'M121 0H276L261 188 196 136 120 88Z',
 'M0 0H121L111 84 0 148Z',
 'M424 0H578L563 73 506 37 430 87Z',
 'M622 0H832V466H775L766 163 697 96Z'
 ]).map(p=>new Path2D(p));
 const puntos=exterior?[[207,195],[598,196],[61,161],[724,199],[288,104],[157,66],[655,81]]:[[626,135],[128,172],[464,158],[217,72],[78,68],[514,42],[695,54]];
 const poses=zonas.map(()=>0),turnos=zonas.map(()=>0);
 let atlas,nom='',foco=-1,vivo=true,apagar;
 function dibujar(){
   if(!atlas||!vivo)return;
   const toma=i=>g.drawImage(atlas,2+i%2*836,2+floor(i/2)*471,832,466,0,0,832,466);
   toma(0);
   for(const i of [5,6,4,3,2,1,0])if(poses[i]){g.save();g.clip(zonas[i]);toma(poses[i]);g.restore()}
   c.dataset.poses=poses.join('');c.dataset.foco=String(foco);
   c.style.transformOrigin='center';
   if(foco>=0)c.style.transformOrigin=(puntos[foco][0]/8.32)+'% '+(puntos[foco][1]/4.66)+'%';
 }
 laminaVoz25(exterior?'presentacion':'arenga','gestos',identidad25(S.club,S.division),'grande').then(im=>{atlas=im;dibujar()}).catch(()=>c.remove());
 function mirar(nomActual,lista){
   const i=lista.findIndex(o=>o.nombre===nomActual);
   if(i<0)return;
   nom=nomActual;foco=i<5?i:4;
   if(!turnos[foco])caras[foco]?.cuadro('atento');
   primerPlano();dibujar();clearTimeout(apagar);
   apagar=setTimeout(()=>{if(!turnos[foco])caras[foco]?.espera();foco=-1;dibujar()},2650)
 }
 function actuar(i,pose,n,despues,fuerte){
   turnos[i]=n;poses[i]=pose;dibujar();
   despues(()=>{if(turnos[i]===n){turnos[i]=0;poses[i]=0;dibujar()}},fuerte?1660:1120)
 }
 return escucharEscena25(campo,escena,{
   mirar,
   grupo(d,n,despues){
     primerPlano();
     const pose=d.clima>.35?2:d.clima<-.35?1:0;
     for(const i of [5,6])despues(()=>actuar(i,pose,n,despues,true),550+(i-5)*310);
     const orden=d.sentido.acto==='orden_tactica'&&d.sentido.concrecion===2;
     c.dataset.orden=String(orden);
     const pizarra=raiz.closest('.entretiempo-cuaderno')?.querySelector('.d25-campo');
     if(orden&&pizarra&&!reducido.matches)pizarra.animate([{opacity:.72},{opacity:1}],{duration:980})
   },
   gesto(r,s,o,n,despues){
     if(r.rol==='hinchada'){
       const nivel=({encendido:.51,acuerdo:.29,atento:.14,duda:.08,incomodo:.06,cerrado:.045,desafiante:.32})[r.estado];
       tribuna(nivel);raiz.dataset.publico=r.estado;
       despues(()=>{delete raiz.dataset.publico;tribuna(.14)},1650);
       return
     }
     const i=o.nombre===nom&&+o.id.slice(1)>=5?4:+o.id.slice(1);
     if(i>=5||i===4&&nom&&o.nombre!==nom&&foco===4)return;
     primerPlano();turnos[i]=n;
     caras[i]?.actuar(r.estado,r.intensidad===2,despues);
     despues(()=>{if(turnos[i]===n)turnos[i]=0},r.intensidad===2?1630:1090)
   },
   reset(){clearTimeout(apagar);tira.hidden=true;caras.forEach(a=>a.espera());foco=-1;nom='';turnos.fill(0);poses.fill(0);clearTimeout(volver);c.hidden=!!plano;delete raiz.dataset.publico;if(exterior)tribuna(.14);dibujar()},
   salir(){audio.abort();vivo=false;c.remove();tira.remove()}
 })
}
function oirVoz25(campo,modo,club,reaccion){
 if(window.MotorSentido&&modo==='directiva'){
   const sala=campo.closest('.e25-sala');
   if(sala){
     const silla=retratoActuacion25(5);
     silla.el.classList.add('act25-directiva');silla.el.setAttribute('aria-hidden','true');
     sala.append(silla.el);
     function reset(){
       silla.espera();
       delete sala.dataset.senalVoz;delete sala.dataset.estadoSentido;reaccion('escucha')
     }
     return escucharEscena25(campo,'presidente',{reset,salir(){silla.el.remove()},gesto(r,s,o,n,despues){
       const estado=s.riesgos?.includes('promesa_imposible')?'cerrado':r.estado;
       const clave='pres:'+estado+':'+n;
       silla.actuar(estado,r.intensidad===2,despues);
       sala.dataset.estadoSentido=estado;sala.dataset.senalVoz=clave;
       reaccion(MotorSentido.tipoEscena(estado,s));
       despues(()=>{if(sala.dataset.senalVoz===clave)reset()},2800)
     }})
   }
 }
 if(window.MotorSentido&&modo==='arenga')return vestuarioSentido25(campo,campo.closest('#gd-charla-descanso')?'entretiempo':'arenga');
 if(window.MotorSentido&&modo==='presentacion')return vestuarioSentido25(campo,'presentacion');
 let reloj,componiendo=false;
 const oyente=campo.closest('.e25-sala,.pe-aromos,.gd-charla');
 const caja=document.createElement('div');
 caja.className='voz25';caja.hidden=true;caja.setAttribute('role','status');caja.setAttribute('aria-atomic','true');
 if(modo==='arenga')campo.before(caja);else (campo.closest('.v14-campo')||campo).after(caja);
 function refrescar(){
   clearTimeout(reloj);
   const texto=campo.value.trim();
   if(modo==='arenga'&&texto!==tmp.vivo.arenga.textoRevisado){
     const anterior=campo.closest('.voz-editor')?.querySelector('#discurso-revision');
     if(anterior?.childElementCount)anterior.replaceChildren()
   }
   if(!texto){if(oyente)delete oyente.dataset.senalVoz;caja.hidden=true;caja.replaceChildren();reaccion?.('escucha');return}
   if(componiendo)return;
   reloj=setTimeout(()=>{
     if(!campo.isConnected||!caja.isConnected||!encendido||texto!==campo.value.trim())return;
     const dato=voz25(texto,club,modo);
     const linea=document.createElement('strong'),pie=document.createElement('span');
     linea.textContent=dato.tono+(dato.cita?'  '+dato.cita:'');
     pie.textContent=tr('Por ahora','Por enquanto','For now')+' · '+dato.gesto;
     if(caja.textContent===linea.textContent+pie.textContent)return;
     caja.dataset.tipo=dato.tipo;caja.replaceChildren(linea,pie);caja.hidden=false;
     if(oyente)oyente.dataset.senalVoz=dato.tipo+'|'+dato.tono;
     reaccion?.(dato.tipo)
   },650)
 }
 const inicio=()=>{componiendo=true;clearTimeout(reloj)};
 const fin=()=>{componiendo=false;refrescar()};
 campo.addEventListener('compositionstart',inicio);campo.addEventListener('compositionend',fin);
 campo.addEventListener('input',refrescar);refrescar();
 return ()=>{clearTimeout(reloj);if(oyente)delete oyente.dataset.senalVoz;caja.remove();campo.removeEventListener('input',refrescar);campo.removeEventListener('compositionstart',inicio);campo.removeEventListener('compositionend',fin)}
}
function balanceVoz25(padre,frase,razon){
 const box=document.createElement('div');box.className='voz25 balance25';
 const linea=document.createElement('strong'),pie=document.createElement('span');
 linea.textContent=frase;pie.textContent=razon;box.append(linea,pie);padre.prepend(box);return box
}

function prensaSentido25(campo){
 const periodista=retratoActuacion25(6),marco=document.createElement('div'),cara=periodista.el;
 marco.className='sentido25-prensa';marco.setAttribute('aria-hidden','true');marco.append(cara);
 campo.before(marco);
 // En televisión el contraplano ocupa la segunda cámara del debate.
 const root=campo.closest('#s-prensa');
 const ajustar=()=>{
   if(!campo.isConnected)return;
   const camara=root.querySelector('.deb25-der');
   const abierta=campo.getClientRects().length>0;
   if(camara&&abierta&&camara.getBoundingClientRect().bottom>100){
     if(marco.parentNode!==camara)camara.append(marco)
   }else if(marco.parentNode!==campo.parentNode)campo.before(marco)
 };
 const tam=new ResizeObserver(ajustar);tam.observe(campo);
 const ficha=campo.closest('details');ficha?.addEventListener('toggle',ajustar);
 function enfocar(){if(root.querySelector('.deb25:not(.deb25-doble)'))root.querySelector('.deb25-estudio')?.click();ajustar()}
 campo.addEventListener('focus',enfocar);
 return escucharEscena25(campo,'prensa',{
   gesto(r,s,o,n,despues){
     const riesgos=s.riesgos||[];
     const titular=s.acto==='culpar'||riesgos.includes('ironia')||riesgos.includes('promesa_imposible');
     periodista.actuar(titular?'encendido':riesgos.includes('frase_hecha')?'duda':r.estado,r.intensidad===2,despues)
   },
   reset:periodista.espera,salir(){tam.disconnect();campo.removeEventListener('focus',enfocar);ficha?.removeEventListener('toggle',ajustar);marco.remove()}
 })
}
// La devolución usa la evaluación definitiva, nunca vuelve a puntuar al DT.
// Insertos de respuesta. El dictamen y los efectos siguen en el motor.
// La franja ocre de la camiseta recibe el color local. Conservar luz y pliegues.
function franjas25(destino,img,i,filas=2){
 const club=S.club;
 if(!club||club.n==='Peñarol'||!img.naturalWidth)return;
 const tonos=(club.c||[]).filter(c=>/^#[a-f0-9]{6}$/i.test(c)).map(c=>[1,3,5].map(k=>parseInt(c.slice(k,k+2),16)));
 const color=tonos.find(c=>Math.max(...c)>95)||[211,214,218];
 const lienzo=document.createElement('canvas'),g=lienzo.getContext('2d');
 if(!g)return;
 const w=lienzo.width=Math.floor(img.naturalWidth/2)-10,h=lienzo.height=Math.floor(img.naturalHeight/filas)-12;
 g.drawImage(img,i%2*(w+10)+5,Math.floor(i/2)*(h+12)+6,w,h,0,0,w,h);
 let pix;try{pix=g.getImageData(0,0,w,h)}catch{return}
 const a=pix.data;
 for(let k=0;k<a.length;k+=4){
   const r=a[k],v=a[k+1],b=a[k+2],d=r-b;
   if(d<28||v<=b||r<=v)continue;
   const tono=(v-b)/d;
   if(tono<.475||tono>.86)continue;
   const u=lim((tono-.475)*11)*lim((d-28)/38);
   for(let j=0;j<3;j++)a[k+j]+=(color[j]*d/195+b*.75-a[k+j])*u
 }
 g.putImageData(pix,0,0);lienzo.className='franjas25';destino.querySelector(':scope > .franjas25')?.remove();destino.append(lienzo)
}
function corteRespuesta25(base,i){
 if(!base||!encendido)return;
 const toma=document.createElement('div'),f=document.createElement('i');
 toma.className='corte25';toma.dataset.toma=i;
 f.style.backgroundPosition=(i%2?100:0)+'% '+Math.floor(i/2)*50+'%';
 toma.append(f);
 if((i===2||i===3)&&S.club?.n!=='Peñarol'){
   const img=new Image();img.onload=()=>franjas25(f,img,i,3);img.src=arte25('actuar-8','grande')
 }
 if(i===5){
   const q=document.createElement('span');
   q.textContent=tr('¿Y en la cancha, cómo?','E em campo, como?','How, on the pitch?');toma.append(q)
 }
 base.append(toma);
 if(!reducido.matches){
   const cerca={transform:'scale(1.095)'},lejos={transform:'scale(1.015)'};
   f.animate(i===3?[cerca,lejos]:[lejos,cerca],{duration:2400,easing:'ease-in-out',fill:'forwards'});
   toma.animate([{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.85},{opacity:0}],{duration:2550});
 }
 setTimeout(()=>toma.remove(),2550)
}
new MutationObserver(lista=>{
 if(!encendido)return;
 for(const m of lista)for(const n of m.addedNodes)
   if(n.classList?.contains('v31-delib'))corteRespuesta25(n,S.candidatura?.aprobada?0:1)
}).observe(document.body,{childList:true});
function escuchaFinal25(tipo,texto){
 if(!texto||!window.leerDiscursoSentido||!window.MotorSentido)return null;
 const oy=MotorSentido.oyentesEscena(tipo);
 const l=leerDiscursoSentido(texto,MotorSentido.contextoJuego({fase:tipo}),oy);
 const r=oy.flatMap(o=>l.por[o.id]);
 return {media:r.reduce((s,x)=>s+x.valor,0)/Math.max(1,r.length),
   cap:l.por[oy.find(o=>o.rol==='capitan')?.id]?.at(-1)?.estado,
   riesgos:l.lecturas.flatMap(x=>x.riesgos||[])}
}
function climaFinal25(ev){
 const cap=typeof capitanDe==='function'?capitanDe():null;
 const lider=ev.reacciones.find(r=>r.j===cap);
 const media=ev.reacciones.reduce((s,r)=>s+r.valor,0)/Math.max(1,ev.reacciones.length);
 if(ev.veredicto===tr('Te escucharon, pero no les dijiste nada.','Escutaram, mas você não disse nada.','They listened, but you said nothing.'))return {lider,media,pose:0};
 const rechazo=lider?.valor<=-.3||media<=-.25||ev.garantia||['cerrado','desafiante'].includes(lider?.estadoSentido)&&media<0;
 const positivo=media>=.25||(ev.ejes?.motivar>=.75&&media>-.1);
 return {lider,media,pose:rechazo?2:positivo?1:Math.abs(media)<.08&&!ev.ejes?.idea?0:3}
}
function sonidoSala25(pose){
 if(document.hidden||!mezclaAudio.activo||!mezclaAudio.efectos||pose===2)return;
 const ctx=contextoSonoro();if(!ctx||ctx.state!=='running')return;
 // Reflexiones breves de las palmas o roce de banco. Sin muestras externas.
 const aplauso=pose===1;
 const dur=aplauso?.095:.52,buf=ctx.createBuffer(1,Math.floor(ctx.sampleRate*dur),ctx.sampleRate);
 const data=buf.getChannelData(0);let semilla=47;
 for(let j=0;j<data.length;j++){semilla=(semilla*16807)%2147483647;data[j]=(semilla/1073741824-1)*Math.exp(-j/data.length*5)}
 for(let i=0;i<(aplauso?18:2);i++){
   const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),gain=ctx.createGain();
   f.type='bandpass';f.frequency.value=aplauso?1050+i%5*340:410;f.Q.value=.72;
   gain.gain.value=mezclaAudio.efectos/100*(aplauso?.23:.08);
   s.buffer=buf;s.connect(f).connect(gain).connect(ctx.destination);
   s.start(ctx.currentTime+.18+(i%3)*.061+Math.floor(i/3)*.225)
 }
}
function falloTocable25(nodo,ev){
 const pesos=new Map();
 for(const r of ev.reacciones)if(r.frasePeso)pesos.set(r.frasePeso,(pesos.get(r.frasePeso)||0)+1);
 const cap=ev.veredicto===tr('Perdiste al capitán.','Você perdeu o capitão.','You lost the captain.')&&climaFinal25(ev).lider;
 const frase=cap?.frasePeso||[...pesos].sort((a,b)=>b[1]-a[1])[0]?.[0];
 nodo.textContent=ev.veredicto;
 if(!frase)return;
 const b=document.createElement('button'),cita=document.createElement('span');
 b.type='button';b.className='eco25-abrir';b.textContent=ev.veredicto;
 b.setAttribute('aria-expanded','false');
 cita.className='eco25-frase';cita.hidden=true;cita.textContent='«'+frase+'»';
 cita.id='eco25-cita-'+(++falloTocable25.secuencia);
 b.setAttribute('aria-controls',cita.id);
 b.onclick=()=>{
   cita.hidden=!cita.hidden;b.setAttribute('aria-expanded',String(!cita.hidden));
   if(!cita.hidden)cita.scrollIntoView({block:'nearest',behavior:'instant'})
 };
 nodo.replaceChildren(b,cita)
}
falloTocable25.secuencia=0;
function cierreCharla25(caja,A){
 const ev=A.eval,{pose}=climaFinal25(ev),detalle=document.createElement('details'),titulo=document.createElement('summary');
 titulo.textContent=tr('Ver la lectura completa','Ver a leitura completa','Full breakdown');
 detalle.append(titulo,...caja.childNodes);detalle.hidden=true;
 const escena=document.createElement('div'),plano=document.createElement('div'),fallo=document.createElement('p');
 escena.className='eco25';plano.className='eco25-plano';escena.append(plano);
 fallo.className='eco25-fallo';fallo.hidden=true;
 caja.classList.add('eco25-cierre');caja.append(escena,fallo,detalle);
 const mostrar=()=>{
   if(!caja.isConnected)return;
   falloTocable25(fallo,ev);fallo.hidden=detalle.hidden=false
 };
 const rapido=document.querySelector('.p75d:not(.p75d-sale)');
 if(rapido&&A.intermedio){
   escena.hidden=true;mostrar();
   const sincronizar=()=>{
     const h=rapido.querySelector('.p75d-guion h2');
     if(!rapido.isConnected||h){
       vigilar.disconnect();
       if(h){rapido.querySelector('.p75d-guion p')?.remove();falloTocable25(h,ev)}
     }
   };
   const vigilar=new MutationObserver(sincronizar);vigilar.observe(rapido,{subtree:true,childList:true});
   setTimeout(()=>vigilar.disconnect(),15000);sincronizar();return
 }
 const fotograma=(i,segunda=false)=>{
   if(plano.dataset.pose)enlaceDibujo25(plano,220);
   if(segunda)plano.style.backgroundImage='url("'+imagen.src+'")';
   plano.style.backgroundPosition=(i%2?100:0)+'% '+(i>=2?100:0)+'%';plano.dataset.pose=i;franjas25(plano,plano.style.backgroundImage?imagen:img,i)};
 const empezar=()=>{
   if(!caja.isConnected)return;
   for(let d=caja.closest('details');d;d=d.parentElement.closest('details'))d.open=true;
   const ultimo=A.intermedio?(pose===1?2:pose===2?3:null):pose===1?1:null;
   const giro=i=>{
     if(!caja.isConnected||!encendido||!imagen.naturalWidth)return;
     fotograma(i,true)
   };
   const centrar=()=>{if(caja.isConnected&&encendido)caja.scrollIntoView({block:'center',behavior:'instant'})};
   centrar();if(A.intermedio)setTimeout(centrar,280);
   if(reducido.matches){fotograma(pose);if(ultimo!=null)giro(ultimo);mostrar();return}
   if(ultimo!=null){
     if(!A.intermedio)setTimeout(()=>giro(0),800);
     setTimeout(()=>giro(ultimo),A.intermedio?950:1480)
   }
   fotograma(0);
   plano.animate([{transform:'scale(1.02)',transformOrigin:'48% 52%'},{transform:'scale(1.105)',transformOrigin:pose===2?'44% 63%':'55% 33%'}],{duration:2000,easing:'ease-in-out',fill:'forwards'});
   setTimeout(()=>{if(!caja.isConnected||!encendido)return;fotograma(pose);sonidoSala25(pose)},360);
   setTimeout(mostrar,2000)
 };
 const imagen=new Image();imagen.src=arte25('actuar-9','grande');
 const img=new Image();img.src=arte25('actuar-7','grande');
 Promise.race([img.decode(),new Promise((_,no)=>setTimeout(no,1800))]).then(empezar,()=>{escena.hidden=true;mostrar()})
}
(function arengaVoz25(){
 let entrada,quitar,activo,fin,reportero,cerrarPrensa;
 function actualizar(){
   const micro=encendido&&window.MotorSentido&&document.querySelector('#s-prensa.on #discurso-libre');
   if(micro!==reportero){cerrarPrensa?.();reportero=micro;cerrarPrensa=micro?prensaSentido25(micro):null}
   const actual=encendido&&pista.querySelector('.arenga.gd-charla');
   if(activo!==actual){fin?.();activo=actual;fin=actual&&S.club&&!S.esSeleccion?cineArenga25(actual):null}
   const campo=encendido&&pista.querySelector('.gd-charla #discurso-libre');
   if(entrada!==campo){
     quitar?.();entrada=campo;
     if(campo){
       const grupo=campo.closest('.gd-charla');
       quitar=oirVoz25(campo,'arenga',S.club,tipo=>{
         grupo.dataset.escucha=tipo;
         const foto=grupo.querySelector('.escena-vestuario');
         if(foto&&!grupo.classList.contains('voz-vestuario')&&!reducido.matches)foto.animate([{filter:'brightness(.9)'},{filter:'brightness(1.18)'},{filter:'brightness(1)'}],{duration:800})
       });
     }
   }
   if(!encendido)return;
   const caja=pista.querySelector('.gd-charla-respuesta'),A=typeof tmp!=='undefined'&&tmp?.vivo?.arenga;
   if(!caja||!A?.eval||caja.classList.contains('eco25-cierre')||caja.querySelector('.balance25'))return;
   if(A.eval.veredicto){cierreCharla25(caja,A);return}
   const ev=A.eval,nota=caja.querySelector('.lec-nota'),detalle=caja.querySelector('.lec-devolucion');
   if(!nota||!detalle)return;
   const dato=voz25(A.borrador,S.club,'arenga',ev);
   const pide=Object.keys(A.ctx.c).sort((a,b)=>A.ctx.c[b]-A.ctx.c[a]).slice(0,2);
   const encaja=pide.includes(ev.dom);
   const motivo=ev.repetida?tr('Ya escucharon este mensaje','Já ouviram essa mensagem','They heard this before'):
     ev.amenaza?tr('La amenaza restó confianza','A ameaça reduziu a confiança','The threat hurt trust'):
     ev.garantia?tr('Prometer el resultado sumó presión','Prometer o resultado criou pressão','A guarantee added pressure'):
     encaja?tr('El grupo pedía','O grupo pedia','The team needed')+' '+nomTono(ev.dom):
     tr('El grupo necesitaba','O grupo precisava de','The team needed')+' '+pide.map(nomTono).join(' + ');
   const plegar=document.createElement('details'),titulo=document.createElement('summary');
   titulo.textContent=tr('Ver la lectura completa','Ver a leitura completa','Full breakdown');
   plegar.append(titulo);caja.before(plegar);caja.prepend(nota);
   plegar.append(...Array.from(caja.children).filter(n=>n!==nota));
   caja.append(plegar);
   const resumen=balanceVoz25(caja,dato.cita?dato.tono+' · '+dato.cita:nomTono(ev.dom),S.club.n+' · '+motivo);
   resumen.after(nota)
 }
 const cambios=new MutationObserver(actualizar);
 cambios.observe(pista,{subtree:true,childList:true});
 const prensa=document.getElementById('s-prensa');
 if(prensa)cambios.observe(prensa,{subtree:true,childList:true,attributeFilter:['class']});
 actualizar()
})();

// Ambas mitades se muestran desde el banco del DT, atacando hacia la derecha.
function llegadas25(padre,eventos,soyA,nombre){
 if(!padre||padre.querySelector('.zc25'))return;
 const sectores=[new Uint16Array(18),new Uint16Array(18)];
 for(const e of eventos||[]){
   if(!Number.isInteger(e.zona)||e.zona<1||e.zona>18||!['a','b'].includes(e.l))continue;
   const mio=(e.l==='a')===!!soyA;
   sectores[mio?0:1][mio?e.zona-1:18-e.zona]++
 }
 const tope=max(...sectores[0],...sectores[1]);if(!tope)return;
 const d=document.createElement('details'),s=document.createElement('summary');
 d.className='zc25';s.textContent=tr('Llegadas por zona','Chegadas por zona','Attacks by zone')+(nombre?' · '+nombre:'');d.append(s);
 const n=sectores.map(a=>a.reduce((x,y)=>x+y,0));
 const txt=document.createElement('p');txt.textContent=tr('Tu equipo','Seu time','Your team')+' '+n[0]+' →    ·    ← '+n[1]+' '+tr('Rival','Rival','Opponent');d.append(txt);
 const campo=document.createElement('div');d.append(campo);
 for(let i=0;i<18;i++){
   const a=sectores[0][i],b=sectores[1][i],cel=document.createElement('span');
   cel.style.background='linear-gradient(105deg,rgba(234,180,69,'+a/tope*.66+'),rgba(82,163,210,'+b/tope*.68+'))';
   cel.textContent=a&&b?a+' / '+b:a||b||'';cel.title=tr('Zona','Zona','Zone')+' '+(i+1)+' · '+a+' / '+b;
   cel.style.color=a?'#fff2c6':'#bbe5ff';campo.append(cel)
 }
 padre.append(d)
}
(function resumenLiga25(){
 const temp=document.getElementById('s-temporada');if(!temp)return;
 new MutationObserver(ms=>{
   if(!encendido||!temp.matches('.on')||!ms.some(m=>m.target.id==='tkFeed'||m.target===temp))return;
   const j=S.temp?.jornadas?.[S.temp.j-1],p=j?.res?.find(r=>r.yo);
   if(!p)return;
   llegadas25(temp.querySelector('#tkFeed'),(p.mapa||window.mapaPartido?.(p))?.llegadas,p.A.yo,(p.A.yo?p.B:p.A).club.n)
 }).observe(temp,{childList:true,subtree:true})
})();
function profundidadDescanso25(panel){
 const control=new AbortController();
 const mover=(x,y)=>{
   if(reducido.matches||!panel.isConnected)return;
   panel.style.setProperty('--d25-x',x*8+'px');panel.style.setProperty('--d25-y',y*5+'px')
 };
 balanceo25(control.signal,mover);
 panel.addEventListener('pointermove',e=>mover(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1),{signal:control.signal});
 const observador=new MutationObserver(()=>{if(!panel.isConnected){control.abort();observador.disconnect()}});
 observador.observe(pista,{childList:true,subtree:true})
}

// La orden siempre se confirma en los botones de vivo.js. La tiza es ilustrativa.
(function descanso25(){
 function pizarra(panel,V){
   const hoja=panel.querySelector('.cuaderno-cancha'),dec=panel.querySelector('.entretiempo'),ops=dec?.querySelector('.pv-ops');
   if(!hoja||!ops||!V?.ops2)return;
   panel.classList.add('d25');profundidadDescanso25(panel);requestAnimationFrame(()=>{if(panel.isConnected)panel.scrollIntoView({behavior:'instant',block:'start'})});
   const mas=document.createElement('details'),titulo=document.createElement('summary');
   titulo.textContent=tr('Mapa y principios','Mapa e princípios','Map and principles');
   mas.append(titulo,...hoja.childNodes);hoja.append(mas);
   const fig=document.createElement('figure');
   fig.className='d25-campo';hoja.prepend(fig);
   fig.innerHTML='<header><span>45′</span>'+escudo(V.A.club,30)+' <b>'+V.marc.join(' – ')+'</b> '+escudo(V.B.club,30)+'</header><svg viewBox="0 0 600 380" aria-hidden="true"><g fill="none" stroke="#e9d9b3" stroke-opacity=".49" stroke-width="2"><path d="M4 4H596V376H4Z M300 4V376 M4 79H94V301H4 M596 79H506V301H596 M4 132H38V248H4 M596 132H562V248H596"/><circle cx="300" cy="190" r="52"/></g><g class="d25-tiza"></g></svg><figcaption></figcaption>';
   const svg=fig.querySelector('.d25-tiza'),fichas=[];
   function trazo(tag,attrs){
     const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
     for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
     svg.append(el);return el
   }
   const zona=trazo('rect',{width:176,height:105,rx:4,opacity:.15});
   const pase=trazo('path',{stroke:'#ffda8a',fill:'none','stroke-width':4,'stroke-dasharray':'9 7'});
   const once=(V.info.soyA?V.A:V.B).once;
   const base=once?.length===11&&once.every(o=>Number.isFinite(o.x)&&Number.isFinite(o.y))?once.map(o=>[6*o.y,3.8*o.x]):[[40,190],[169,51],[136,137],[136,243],[169,329],[222,190],[315,108],[315,272],[393,51],[440,190],[393,329]];
   for(const [x,y] of base)fichas.push(trazo('circle',{cx:x,cy:y,r:10,fill:'#e7c477',stroke:'#1a1a16','stroke-width':3}));
   const pelota=trazo('circle',{r:6,fill:'white'});
   function ver(i){
     const o=V.ops2[i];if(!o)return;
     for(const el of [pase,zona,pelota])el.removeAttribute('visibility');
     const [tipo,id]=o.k.split(':'),cierra=tipo==='x'||tipo==='k',costado=id==='bandaI'?-1:id==='bandaD'?1:0;
     const y=190+costado*(cierra?-115:115),x=cierra?65:370;
     svg.style.transformOrigin=(x+88)+'px '+y+'px';
     zona.setAttribute('x',x);zona.setAttribute('y',y-53);zona.setAttribute('fill',cierra?'#aedcd8':'#ffd171');
     const puntos=base.map(([a,b],j)=>{
       if(!j)return [a,b];
       if(cierra)return [a*.71,190+(b-190)*.78+(y-190)*.31];
       if(tipo==='r')return [a+76,b];
       if(costado&&a<220&&(costado<0?b<90:b>290))return [510,y+33*costado];
       if(id==='robo')return [a+69,190+(b-190)*.71];
       return [a+28,b+(y-190)*.19]
     });
     puntos.forEach(([a,b],j)=>{fichas[j].setAttribute('cx',a);fichas[j].setAttribute('cy',b)});
     const destinos=cierra?[[145,y-70],[145,y],[145,y+70]]:id==='cambio'?[[245,308],[410,84],[520,96]]:costado?[[320,y],[420,y],[530,y+costado*35]]:id==='pared'?[[300,120],[475,190],[300,120]]:[[264,207],[363,134],[499,187]];
     const recorrido=[];
     for(const [u,v] of destinos){
       let mejor=1,dist=Infinity;
       puntos.forEach(([a,b],j)=>{const d=(a-u)**2+(b-v)**2;if(j&&j!==recorrido.at(-1)&&d<dist){dist=d;mejor=j}});
       recorrido.push(mejor)
     }
     pase.setAttribute('d','M'+recorrido.map(j=>puntos[j].join(' ')).join(' L'));
     const fin=puntos[recorrido[recorrido.length-1]];
     pelota.setAttribute('cx',fin[0]+13);pelota.setAttribute('cy',fin[1]);
     fig.querySelector('figcaption').textContent=tr('Esquema','Esquema','Diagram')+' · '+o.t;
     ops.querySelectorAll('button').forEach((b,j)=>b.toggleAttribute('data-ver',i===j))
   }
   const volver=()=>{
     if(V.sel2!=null){ver(V.sel2);return}
     fichas.forEach((c,i)=>{c.setAttribute('cx',base[i][0]);c.setAttribute('cy',base[i][1])});
     for(const el of [pase,zona,pelota])el.setAttribute('visibility','hidden');
     ops.querySelectorAll('button').forEach(b=>b.removeAttribute('data-ver'));
     fig.querySelector('figcaption').textContent=tr('Tu once · Elegí un ajuste','Seu time · Escolha um ajuste','Your XI · Choose an adjustment')
   };
   ops.querySelectorAll('button').forEach((b,i)=>{
     b.addEventListener('pointerenter',()=>ver(i));b.addEventListener('focus',()=>ver(i));
     b.addEventListener('blur',volver)
   });ops.addEventListener('pointerleave',volver);volver();
   const charla=dec.querySelector('#gd-charla-descanso');
   if(charla){
     const d=document.createElement('details'),s=document.createElement('summary');
     s.textContent=charla.querySelector('h3')?.textContent||tr('Charla','Palestra','Talk');
     charla.before(d);d.append(s,charla);d.open=!!V.arenga?.borrador
   }
 }
 function revisar(){
   if(!encendido)return;
   const p=pista.querySelector('#vvPanel .entretiempo-cuaderno:not(.d25)');
   if(p)pizarra(p,tmp.vivo);
   const fin=pista.querySelector('#vvPanel .vivo-final:not(.d25-final)');
   const foto=fin?.querySelector('.v31-banner');
   if(fin){
     fin.classList.add('d25-final');const imagen=foto?.dataset.url||identidad25(S.club,S.division).fondoEstadio;
     fin.style.setProperty('--fondo-final','url("'+new URL(imagen,document.baseURI).href+'")');
     profundidadDescanso25(fin);
     const V=tmp.vivo;
     llegadas25(fin.querySelector('.v35-detalle,.vf-analisis'),V.ev.filter(e=>e.t==='gol'||e.t==='llegada'),V.info.soyA)

   }
 }
 new MutationObserver(revisar).observe(pista,{childList:true,subtree:true})
})();

// La misma toma autorizada del juego, con tempo, frase de bombos y acústica del local.
function ritmoLocal25(nombre){
 const codigo=hashS(nombre)>>>0;
 return BOMBOS_CANCHA[nombre]||[0,2+(codigo%3),5+((codigo>>>3)%3),8,10+((codigo>>>5)%3),13+((codigo>>>8)%3)]
}
(function tribuna25(){
 if(typeof sincronizarAmbiente!=='function'||typeof efectoFuente!=='function'||typeof audioEnEscena!=='function')return;
 const anterior=sincronizarAmbiente,efecto=efectoFuente,vivo=audioEnEscena;
 function local(){
   if(S.pant==='partido'&&tmp.vivo?.min>0&&pista.dataset.fase==='vivo'&&vivo()&&!pista.querySelector('.arenga,.entretiempo'))return tmp.vivo.A?.club?.n||S.club?.n;
   if(S.pant==='temporada'&&!tmp.pausa&&!tmp.saltar&&parseInt(document.getElementById('tkMin')?.textContent)>0)return document.querySelector('.tk-p.yo')?.dataset.gradaLocal
 }
 audioEnEscena=function(){return vivo()&&(!encendido||!!local())};
 efectoFuente=function(c,fuente){
   if(encendido&&fuente.buffer&&fuente.buffer===sonidoEstado.buffers.cantos&&!local())return;
   return efecto.apply(this,arguments)
 };
 sincronizarAmbiente=function(){
   if(!encendido)return anterior.apply(this,arguments);
   const nombre=local();
   if(!nombre){
     const a=sonidoEstado.amb;
     if(a){const t=a.s.context.currentTime;a.g.gain.setTargetAtTime(0,t,.05);a.s.stop(t+.24);sonidoEstado.amb=null}
     return
   }
   anterior.apply(this,arguments);
   const a=sonidoEstado.amb;
   if(!a||a.local25===nombre)return;
   a.local25=nombre;
   const codigo=hashS(nombre)>>>0,c=a.s.context;
   a.s.playbackRate.value=.965+(codigo%71)/1000;
   // Respuesta corta de la tribuna opuesta. El volumen y el silencio siguen al mismo bus.
   const retardo=c.createDelay(.25),eco=c.createGain(),filtro=c.createBiquadFilter();
   retardo.delayTime.value=.066+(codigo%103)*.001;
   filtro.type='lowpass';filtro.frequency.value=1450+((codigo>>>7)%2400);
   eco.gain.value=.09+((codigo>>>4)%10)*.01;
   a.s.connect(retardo);retardo.connect(filtro);filtro.connect(eco);eco.connect(a.g);
   a.s.addEventListener('ended',()=>{retardo.disconnect();filtro.disconnect();eco.disconnect()},{once:true})
 }
})();

// Vista del nivel. El motor de v73 decide cuándo se gana experiencia.
function insigniaDT25(padre){
 const n=window.nivelDT?.();if(!n)return;
 const marca=document.createElement('span'),barra=document.createElement('progress');
 marca.className='dt25-marca';
 const rotulo=tr('Nivel','Nível','Level')+' '+n.nivel+' · '+n.nombre;
 marca.textContent=rotulo;
 barra.max=1;barra.value=n.progreso;
 barra.setAttribute('aria-label',rotulo);
 marca.title=n.xp+(n.sig?' / '+n.sig:'')+' XP';
 barra.setAttribute('aria-valuetext',marca.title);
 marca.append(barra);padre.append(marca)
}
(function ascensoDT25(){
 const temporada=document.getElementById('s-temporada');if(!temporada)return;
 const vistos=new WeakSet();
 let cartel,timer;
 const cola=[];
 function premiar(){
   if(!cola.length)return;
   const id=identidad25(S.club,S.division),leyenda=cola.shift(),kit=kitDelCampo25;
   const puesto=(ONCE[S.formacion||S.sistemaPref]||Object.values(ONCE).flat()).map(([rol,x,y])=>({rol,x,y})).find(o=>leyenda.includes(' '+tRol(o.rol)+' '));
   const x=puesto?.y??50,y=puesto?.x??50;
   cartel=document.createElement('div');cartel.className='dt25-ascenso dt25-hallazgo';cartel.setAttribute('role','status');
   cartel.innerHTML=('<svg width="0" height="0" style="position:absolute">'+kit.defs+'</svg><div class="dt25-grada"></div><div class="dt25-mapa">'+kit.lineas+kit.shirt(id)+'</div><span></span>').replaceAll('can25-','premio25-');
   cartel.querySelector('.dt25-grada').style.backgroundImage='url("'+id.fondoEstadio+'")';
   const grada=cartel.querySelector('.dt25-grada');
   for(let i=0;i<21;i++){
     const bandera=document.createElement('i');
     bandera.style.cssText='left:'+i*5+'%;background:linear-gradient('+id.primario+' 33%,'+id.secundario+' 33% 66%,'+id.primario+' 66%);animation-delay:-'+(i*137%700)+'ms';
     grada.append(bandera)
   }
   const camiseta=cartel.querySelector('.cp-kit');
   camiseta.style.left=x+'%';camiseta.style.top=y+'%';
   cartel.querySelector('span').textContent=leyenda;
   document.body.append(cartel);timer=setTimeout(siguiente,3050)
 }
 function siguiente(){quitar();mostrar()}
 function quitar(){clearTimeout(timer);cartel?.remove();cartel=null}
 function mostrar(){
   if(!encendido||!temporada.matches('.on')||document.hidden){cola.length=0;quitar();return}
   const primero=tmp?.feed?.[0];
   const entradas=temporada.querySelectorAll('#tkFeed .fd');
   for(const [i,f] of (tmp.feed||[]).slice(0,8).entries()){
     if(!entradas[i]?.textContent.startsWith(f.txt)||vistos.has(f)||!/^(Descubrimiento|Descoberta|Discovery): /.test(f.txt))continue;
     vistos.add(f);cola.push(f.txt.split(': ').slice(1).join(': '))
   }
   if(!cartel&&cola.length){premiar();return}
   if(cartel||!primero||vistos.has(primero)||!/^((N[ií]vel)|Level) \d+: /.test(primero.txt))return;
   if(!temporada.querySelector('#tkFeed .fd')?.textContent.startsWith(primero.txt))return;
   vistos.add(primero);
   const n=window.nivelDT?.();if(!n)return;
   quitar();
   cartel=document.createElement('div');cartel.className='dt25-ascenso';cartel.setAttribute('role','status');
   const cifra=document.createElement('strong'),cuerpo=document.createElement('div'),etiqueta=document.createElement('small');
   cifra.textContent=n.nivel;
   etiqueta.textContent=tr('Subiste de nivel','Você subiu de nível','Level up')+' · '+n.xp+' XP';
   cuerpo.append(etiqueta,document.createTextNode(n.nombre));cartel.append(cifra,cuerpo);
   document.body.append(cartel);timer=setTimeout(siguiente,3050)
 }
 // El resumen puede redibujarse sin que haya otro ascenso.
 new MutationObserver(ms=>{
   if(ms.some(m=>m.target===temporada||m.target.id==='tkFeed'))mostrar()
 }).observe(temporada,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)quitar()})
})();
})();
