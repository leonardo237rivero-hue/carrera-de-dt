// v72: carga sin parpadeo del Escenario 2.5D.
// Problema: al entrar a una pantalla con escena 2.5D se veía primero la versión
// anterior (por ejemplo la pizarra vertical del problema táctico) hasta que la
// escena terminaba de bajar y decodificar sus pinturas.
// 1) Hoja de estilos de la escena desde el arranque.
// 2) Precarga en segundo plano de las pinturas del tamaño de este dispositivo.
// 3) Cortina: la versión anterior queda oculta hasta que monta la escena 2.5D,
//    con un tope de tiempo por si la escena no corresponde o el arte no carga.
// Solo presentación: no toca estado, simulación ni guardado.
(function(){
 if(typeof document==='undefined'||typeof MutationObserver==='undefined'||typeof window==='undefined')return;
 const activo=()=>{
   let on=true;
   try{on=localStorage.getItem('cdt-escenario-25d')!=='0'}catch{}
   const u=new URLSearchParams(location.search).get('escenario');
   if(u==='0'||u==='1')on=u==='1';
   return on;
 };
 const raiz=document.documentElement;
 const version=typeof VERSION_JUEGO!=='undefined'?VERSION_JUEGO:'';

 // 1) Estilos de la escena desde el arranque.
 function estilos(){
   const href='css/escenario-25d.css?v='+version;
   if([...document.styleSheets].some(s=>s.href&&s.href.endsWith(href)))return;
   if(document.getElementById('v72-e25-css'))return;
   const l=document.createElement('link');l.rel='stylesheet';l.href=href;l.id='v72-e25-css';
   document.head.append(l);
 }

 // 2) Precarga de pinturas compartidas (mismos nombres en chica/ y grande/).
 const PINTURAS=('pasto tecnico banco lluvia ayudante-banco ayudante-cuaderno ayudante-lapiz grito fuego humo flash papeles vidrio cielo radio tablero '+
   'inicio-tunel inicio-tunel-vertical inicio-vestuario inicio-edades inicio-memorias idea-mirada idea-cuaderno '+
   'sala mesa ventana presidente carpeta pizarrita taza contraplano contrato folio magnetica cafe despacho-grande despacho-barrio '+
   'dt-compite dt-explica bernabeu mesa-bernabeu mesa-dt mesa-respuesta mesa-vertical encuentro-predio encuentro-ronda').split(' ');
 const tam=()=>innerWidth<=720||Math.max(innerWidth,innerHeight)<=860?'chica':'grande';
 async function precargar(){
   const ahorro=navigator.connection&&(navigator.connection.saveData||/2g/.test(navigator.connection.effectiveType||''));
   if(ahorro||!activo())return;
   const t=tam(),cache=('caches' in window)?await caches.keys().then(k=>k.find(n=>n.startsWith('cdt-'))).then(n=>n&&caches.open(n)).catch(()=>null):null;
   for(const n of PINTURAS){
     const url='assets/escenario/'+t+'/'+n+'.webp';
     try{
       if(cache&&await cache.match(url))continue;
       await new Promise(ok=>{const go=()=>fetch(url,{priority:'low'}).then(r=>r.ok&&r.blob()).catch(()=>{}).finally(ok);
         (window.requestIdleCallback||setTimeout)(go,{timeout:2000})});
     }catch{}
   }
 }

 // 3) Cortina.
 const css=document.createElement('style');
 css.textContent=
  'html[data-v72-sit] #v16-sit{visibility:hidden!important}'+
  'html[data-v72-sec] main>section.on,html[data-v72-cab] #cab{visibility:hidden!important}'+
  'html[data-v72-sec] main>section.on .e25-escena,html[data-v72-sec] main>section.on [class*="25"]{visibility:visible!important}';
 document.head.append(css);
 const ESCENA=/(^|\s)(e25-[a-z-]+|[a-z]+25[a-z-]*|bd-[a-z-]+)(\s|$)/;
 const CON_ESCENA=new Set(['s-portada','s-identidad','s-ofertas','s-idea']);
 const espera={sit:0,sec:0};let cab=0;
 function cubrir(tipo,ms){
   if(!activo())return;
   raiz.setAttribute('data-v72-'+tipo,'');
   if(tipo==='sec'){clearTimeout(cab);raiz.setAttribute('data-v72-cab','')}
   clearTimeout(espera[tipo]);espera[tipo]=setTimeout(()=>descubrir(tipo),ms);
 }
 function descubrir(tipo){
   clearTimeout(espera[tipo]);espera[tipo]=0;
   // El encabezado vuelve cuando la escena ya terminó de aparecer: no se trasluce en el fundido.
   if(tipo==='sec'){clearTimeout(cab);cab=setTimeout(()=>raiz.removeAttribute('data-v72-cab'),750)}
   requestAnimationFrame(()=>requestAnimationFrame(()=>raiz.removeAttribute('data-v72-'+tipo)));
 }
 const esEscena=n=>n.nodeType===1&&typeof n.className==='string'&&ESCENA.test(n.className);
 new MutationObserver(ms=>{
   for(const m of ms){
     if(m.type==='attributes'){
       const s=m.target;
       if(!s.matches||!s.matches('main>section'))continue;
       const antes=(m.oldValue||'');
       if(m.attributeName==='class'&&s.classList.contains('on')&&!antes.split(' ').includes('on')){
         if(CON_ESCENA.has(s.id))cubrir('sec',1500);
         else if(s.id==='s-partido'&&s.dataset.fase==='vivo')cubrir('sec',1500);
         // El primer encuentro también tiene escena propia: que no asome la ficha anterior.
         else if(s.id==='s-club'&&s.querySelector('.v14-escena.practica')&&!document.querySelector('.e25-encuentro'))cubrir('sec',4000);
         // Otra pantalla, sin escena propia: la cortina no puede quedar de la anterior.
         else if(raiz.hasAttribute('data-v72-sec')){clearTimeout(espera.sec);raiz.removeAttribute('data-v72-sec');clearTimeout(cab);raiz.removeAttribute('data-v72-cab')}
       }
       if(m.attributeName==='data-fase'&&s.id==='s-partido'&&s.classList.contains('on')&&s.dataset.fase==='vivo'&&antes!=='vivo')cubrir('sec',1500);
       continue;
     }
     for(const n of m.addedNodes){
       if(n.nodeType!==1)continue;
       if(n.id==='v16-sit'){cubrir('sit',1800);continue}
       if(raiz.hasAttribute('data-v72-sit')&&(n.classList?.contains('e25-banda')))descubrir('sit');
       if(raiz.hasAttribute('data-v72-sec')&&esEscena(n))descubrir('sec');
     }
     for(const n of m.removedNodes){if(n.id==='v16-sit'&&!document.getElementById('v16-sit'))descubrir('sit')}
   }
 }).observe(document.body||document.documentElement,{subtree:true,childList:true,attributes:true,attributeOldValue:true,attributeFilter:['class','data-fase']});

 if(activo())estilos();
 addEventListener('load',()=>setTimeout(precargar,2500),{once:true});
})();
