// v75: el tráiler al entrar al juego. Se ve una vez por carga de la página, antes de la portada.
//   Tocar, hacer clic o apretar una tecla → se funde y aparece la portada, con su intro desde el principio.
//   Si termina solo, hace lo mismo. Si no hay red, no arranca o se pidió menos movimiento, va directo a la portada.
//   Los navegadores no dejan sonar un video antes del primer toque: ahí arranca mudo y ofrece "Activar sonido".
// Envuelve portada(); no toca las capas anteriores. Para quitarlo: sacar este script y su CSS.
(function(){
 if(typeof portada!=='function')return;
 const RUTA='assets/escenario/kling/',FUNDIDO=900,ESPERA=7000;
 const red=navigator.connection,chico=red?.saveData||/2g|3g/.test(red?.effectiveType||''),suf=chico?'-chico':'';
 const vertical=matchMedia('(max-aspect-ratio:1/1)');
 const anterior=portada;
 // En celular, reservar el tráiler completo para una elección explícita.
 if((chico||innerWidth<=720)&&!new URLSearchParams(location.search).has('trailer')){
   portada=function(){
     const r=anterior.apply(this,arguments);
     const panel=document.querySelector('.noche-ajustes .noche-panel');
     if(panel&&!panel.querySelector('.ver-trailer')){
       const a=document.createElement('a'),url=new URL(location.href);
       url.searchParams.set('trailer','1');a.href=url.href;a.className='ver-trailer';
       a.textContent=t3('Ver tráiler','Ver trailer','Watch trailer');a.style.color='#e6ca88';panel.append(a)
     }
     return r
   };
   return;
 }
 let visto=false,capa,v,boton,saliendo=false,quieto=0,reloj=0,previa;

 portada=function(){
   if(visto||matchMedia('(prefers-reduced-motion:reduce)').matches||navigator.onLine===false){visto=true;return anterior.apply(this,arguments);}
   if(capa)return salir();
   mostrar();
 };
 const fuente=()=>RUTA+'trailer/trailer'+(vertical.matches?'-vertical':'')+suf+'.mp4';
 // Si el jugador apagó el sonido del juego alguna vez, el tráiler arranca callado.
 function quiereSonido(){
   let eligio=false;try{eligio=localStorage.getItem('cdt-audio-v15')!==null;}catch(e){}
   return typeof mezclaAudio==='undefined'||!eligio||mezclaAudio.activo;
 }
 function mostrar(){
   // Con esta pantalla puesta, el ambiente de la portada no suena debajo del tráiler.
   try{S.pant='trailer';}catch(e){}
   capa=document.createElement('div');capa.className='t75-capa';
   v=document.createElement('video');v.className='t75-video';v.playsInline=true;v.setAttribute('playsinline','');
   v.preload='auto';v.disablePictureInPicture=true;v.tabIndex=-1;v.setAttribute('aria-label',t3('Tráiler de Carrera de DT','Trailer de Carrera de DT','Carrera de DT trailer'));
   v.src=fuente();
   const pista=document.createElement('p');pista.className='t75-pista';
   pista.textContent=matchMedia('(pointer:coarse)').matches?t3('Tocá para entrar','Toque para entrar','Tap to enter'):t3('Clic para entrar','Clique para entrar','Click to enter');
   boton=document.createElement('button');boton.type='button';boton.className='t75-sonido';
   boton.addEventListener('click',e=>{e.stopPropagation();v.muted=!v.muted;if(v.paused)v.play().catch(()=>{});rotulo();});
   capa.append(v,pista,boton);document.body.append(capa);
   document.documentElement.classList.add('t75-abierto');
   capa.addEventListener('click',salir);
   window.addEventListener('keydown',tecla,true);
   document.addEventListener('visibilitychange',visible);
   vertical.addEventListener('change',girar);
   v.addEventListener('ended',salir);v.addEventListener('error',salir);
   v.addEventListener('volumechange',rotulo);
   v.addEventListener('playing',()=>capa.classList.add('andando'),{once:true});
   // La portada se va bajando mientras tanto, después del tráiler.
   v.addEventListener('canplaythrough',adelantar,{once:true});
   v.muted=!quiereSonido();rotulo();arrancar();
   reloj=setInterval(vigilar,500);
 }
 function arrancar(){
   if(document.hidden||saliendo)return;
   v.play().catch(e=>{
     if(saliendo||e.name==='AbortError')return;
     if(!v.muted){v.muted=true;rotulo();v.play().catch(e=>{if(e.name!=='AbortError')salir();});}
     else salir();
   });
 }
 // Sin avanzar durante varios segundos (red cortada, ahorro de batería), se entra igual.
 let ultimo=-1;
 function vigilar(){
   if(document.hidden||v.currentTime!==ultimo){ultimo=v.currentTime;quieto=0;return;}
   quieto+=500;if(quieto>=ESPERA)salir();
 }
 function visible(){if(document.hidden)v.pause();else arrancar();}
 function girar(){
   if(saliendo)return;
   const t=v.currentTime;v.src=fuente();
   v.addEventListener('loadedmetadata',()=>{v.currentTime=t;arrancar();},{once:true});
 }
 function adelantar(){
   if(chico||saliendo)return;
   previa=document.createElement('video');previa.muted=true;previa.preload='auto';previa.src=RUTA+'portada/intro.mp4';
   new Image().src=RUTA+'portada/inicio.jpg';
 }
 function rotulo(){
   if(!boton)return;const m=v.muted;
   boton.textContent=m?t3('Activar sonido','Ativar som','Turn sound on'):t3('Silenciar','Silenciar','Mute');
   boton.classList.toggle('mudo',m);
 }
 function tecla(e){
   if(e.altKey||e.metaKey||e.ctrlKey||/^(Tab|Shift|Alt|Control|Meta|CapsLock|F\d+|Audio.*)$/.test(e.key))return;
   if(e.target===boton&&(e.key==='Enter'||e.key===' '))return;
   e.preventDefault();if(!e.repeat)salir();
 }
 function salir(){
   if(saliendo)return;saliendo=visto=true;
   clearInterval(reloj);window.removeEventListener('keydown',tecla,true);
   document.removeEventListener('visibilitychange',visible);vertical.removeEventListener('change',girar);
   document.documentElement.classList.remove('t75-abierto');
   anterior();
   void capa.offsetWidth;capa.classList.add('saliendo');
   const t0=performance.now(),vol=v.volume;
   const bajar=()=>{
     const k=Math.min(1,(performance.now()-t0)/FUNDIDO);v.volume=vol*(1-k);
     if(k<1)return setTimeout(bajar,40);
     v.pause();v.removeAttribute('src');v.load();capa.remove();previa?.removeAttribute('src');previa=null;
   };
   bajar();
 }
})();
