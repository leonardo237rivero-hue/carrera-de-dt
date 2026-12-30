// v75: portada "Centro de la cancha". Reemplaza a la vista el túnel de la portada.
// Intro de 5 s (una vez por visita) y después un loop de 8 s que nunca se detiene:
// ni en el menú ni durante el pase a Nueva carrera, Continuar o Duelo.
// No toca portada-noche.js ni escenario-25d.js. Para volver al túnel, quitar este script y su CSS.
(function(){
 if(typeof portada!=='function')return;
 const RUTA='assets/escenario/kling/portada/';
 const FUNDIDO=.3,MENU=3.3; // s: cruce intro→loop y momento en que ya prendieron todas las torres
 const sec=document.getElementById('s-portada'),reducido=matchMedia('(prefers-reduced-motion:reduce)');
 const chico=innerWidth<=720||navigator.connection?.saveData||/2g|3g/.test(navigator.connection?.effectiveType||'');
 const suf=chico?'-chico':'';
 let capa,intro,loop,viento,vistaIntro=false,enLoop=false,salida=0,root=null;

 function video(n,poster){
   const v=document.createElement('video');
   v.muted=v.defaultMuted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');
   v.preload='auto';v.disablePictureInPicture=true;v.tabIndex=-1;v.className='c75-'+n;
   v.poster=RUTA+(chico?poster.replace('.jpg','.webp'):poster);v.src=RUTA+n+suf+'.mp4';return v;
 }
 function crear(){
   capa=document.createElement('div');capa.className='c75-capa';capa.setAttribute('aria-hidden','true');
   const marco=document.createElement('div');marco.className='c75-marco';capa.append(marco);
   if(reducido.matches){marco.innerHTML=`<img src="${RUTA}final.jpg" alt="">`;return;}
   loop=video('loop','final.jpg');loop.loop=true;loop.preload='none';
   intro=video('intro','inicio.jpg');marco.append(loop,intro);
   const pasar=()=>{
     if(enLoop)return;enLoop=true;vistaIntro=true;
     const ver=()=>{intro.classList.add('fuera');setTimeout(()=>{intro.pause();intro.remove();},FUNDIDO*1000+120);};
     loop.play().then(ver).catch(ver);menu();sonar();
   };
   const mirar=()=>{
     if(enLoop||!intro.isConnected)return;
     if(intro.currentTime>=MENU)menu();
     if(intro.duration&&intro.currentTime>=intro.duration-FUNDIDO)return pasar();
     requestAnimationFrame(mirar);
   };
   intro.addEventListener('playing',mirar,{once:true});
   // Primero la intro entera; el loop recién después, para no repartir la conexión.
   const pedir=()=>{if(loop.preload==='auto'||!loop.paused)return;loop.preload='auto';loop.load();};
   intro.addEventListener('canplaythrough',pedir,{once:true});setTimeout(pedir,2500);
   intro.addEventListener('ended',pasar);intro.addEventListener('error',pasar);
   loop.addEventListener('error',menu);
   // Si el video no arranca (ahorro de batería, red lenta), el menú aparece igual.
   setTimeout(()=>{if(intro.currentTime===0)menu();},2500);
 }
 function correr(){
   if(reducido.matches||!capa)return;
   const v=enLoop?loop:intro;
   if(v.paused)v.play().catch(()=>menu());
 }
 function menu(){vistaIntro=true;if(root)abrir(root);}
 function abrir(r){
   if(r.dataset.c75==='listo')return;r.dataset.c75='listo';
   r.querySelectorAll('[data-c75-espera]').forEach(x=>{x.inert=false;x.removeAttribute('data-c75-espera');});
 }

 // Sonido propio de los videos, sólo si el jugador activó el audio.
 function sonar(){
   const m=typeof mezclaAudio!=='undefined'?mezclaAudio:null;
   const si=m&&m.activo&&m.ambiente>0&&!document.hidden&&sec.classList.contains('on')&&enLoop;
   if(!si){viento?.pause();return;}
   if(!viento){viento=new Audio(RUTA+'loop.mp3');viento.loop=true;}
   viento.volume=Math.min(1,m.ambiente/100*.8);viento.play().catch(()=>{});
 }
 for(const n of ['actualizarAudioUI','cambiarMezcla'])if(typeof window[n]==='function'){
   const f=window[n];window[n]=function(){const r=f.apply(this,arguments);sonar();return r;};
 }

 const anterior=portada;
 portada=function(){
   const r=anterior.apply(this,arguments);
   root=sec.querySelector('.noche-portada');
   const nav=root?.querySelector('.noche-menu');if(!nav)return r;
   // Con otro nombre de clase el túnel de escenario-25d no se monta: ni su lienzo ni su lluvia.
   nav.classList.replace('noche-menu','c75-menu');
   root.classList.add('c75');root.dataset.tunel='c75';
   if(!capa)crear();
   volver();root.prepend(capa);correr();
   const partes=[root.querySelector('.noche-marca'),nav,root.querySelector('.noche-pie')];
   if(chico||vistaIntro||reducido.matches){root.dataset.c75='listo';root.classList.add('c75-directo');}
   else partes.forEach(x=>{if(x&&!x.matches('.noche-marca')){x.inert=true;x.setAttribute('data-c75-espera','');}});
   root.addEventListener('pointerdown',()=>{menu();correr();sonar();});
   teclado(root,nav);niveles(root);sonar();
   return r;
 };
 function teclado(r,nav){
   const op=[...nav.querySelectorAll('button')],panel=r.querySelector('.noche-ajustes');
   r.addEventListener('click',e=>{if(panel.open&&!panel.contains(e.target))panel.open=false;});
   nav.addEventListener('focusin',()=>{panel.open=false;});
 }
 document.addEventListener('keydown',e=>{
   if(!root?.isConnected||!sec.classList.contains('on')||e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey)return;
   if(root.dataset.c75!=='listo'){menu();if(e.key==='Enter'||e.key===' ')e.preventDefault();return;}
   const nav=root.querySelector('.c75-menu'),panel=root.querySelector('.noche-ajustes');
   const paso=e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0;
   if(!paso||panel.open||e.target!==document.body&&!nav.contains(e.target))return;
   const libres=[...nav.querySelectorAll('button:enabled')],n=libres.findIndex(b=>b.classList.contains('elegido'));
   e.preventDefault();libres[(n+paso+libres.length)%libres.length].focus({preventScroll:true});
 });
 function niveles(r){
   r.querySelectorAll('.mezcla-audio input[type=range]').forEach(c=>{
     const t=document.createElement('span');t.className='tunel25-nivel';t.setAttribute('aria-hidden','true');
     const p=()=>{t.textContent=c.value+' %';};p();c.before(t);c.addEventListener('input',p);
   });
 }

 // Al salir, el video sigue vivo por encima de la pantalla nueva y se funde.
 function volver(){clearTimeout(salida);capa.classList.remove('saliendo');capa.style.top='';}
 function salir(){
   // Sólo si la portada está a la vista: el juego toca la clase de esta sección en otros cambios de pantalla.
   if(!capa||!root||capa.parentNode!==root)return;
   clearTimeout(salida);
   document.body.append(capa);
   if(reducido.matches){capa.remove();return;}
   if(!enLoop){enLoop=true;vistaIntro=true;if(intro.currentTime<intro.duration-FUNDIDO){intro.play().catch(()=>{});loop.play().catch(()=>{});}}
   else loop.play().catch(()=>{});
   void capa.offsetWidth;capa.classList.add('saliendo');viento?.pause();
   salida=setTimeout(()=>{loop.pause();intro.pause();intro.remove();capa.remove();capa.classList.remove('saliendo');},950);
 }
 new MutationObserver(()=>{
   if(!sec.classList.contains('on'))salir();
   else if(root?.isConnected&&capa&&capa.parentNode!==root){volver();root.prepend(capa);correr();sonar();}
 }).observe(sec,{attributes:true,attributeFilter:['class']});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&sec.classList.contains('on'))correr();sonar();});
})();
