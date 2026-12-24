// v75: la llegada al partido. La cámara sale de la hinchada, cruza la cancha y termina en el lugar del DT.
// Ocupa el recibimiento que ya existía (.cds-llegada, 3,9 s, con su botón de saltar) y se funde con el estadio
// en 2.5D, que es el último cuadro del mismo video. Si el video no llega a tiempo, queda el recibimiento de siempre.
// Para sumar un estadio: kling/estadio/{clave}.webp, {clave}-entrada.mp4, -entrada-chico.mp4 y -entrada.mp3, y su línea en ESTADIO.
(function(){
 const RUTA='assets/escenario/kling/estadio/',ESTADIO={'Peñarol':'penarol'};
 const reducido=matchMedia('(prefers-reduced-motion:reduce)');
 const chico=()=>Math.min(screen.width,screen.height)*(devicePixelRatio||1)<=1100&&Math.max(innerWidth,innerHeight)<=1000||navigator.connection?.saveData;
 let v=null,ruido=null;
 const clave=()=>{const i=tmp?.vivo?.info;if(!i||i.neutral||S.esSeleccion)return '';return ESTADIO[i.soyA?S.club?.n:i.rival?.club?.n]||'';};
 function preparar(){
   const k=!reducido.matches&&clave();if(!k||tmp.vivo.min>1){v=null;return;}
   v=document.createElement('video');v.className='n75-vuelo';v.muted=v.defaultMuted=true;v.playsInline=true;
   v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='auto';v.disablePictureInPicture=true;v.tabIndex=-1;
   v.setAttribute('aria-hidden','true');v.src=RUTA+k+'-entrada'+(chico()?'-chico':'')+'.mp4';
   ruido=new Audio();ruido.preload='auto';ruido.src=RUTA+k+'-entrada.mp3';
 }
 // Respeta la mezcla del juego: apagado o con ambiente en cero, el vuelo va mudo.
 function sonar(a){
   const m=typeof mezclaAudio!=='undefined'?mezclaAudio:null;
   if(!a||!m||!m.activo||!(m.ambiente>0))return;
   a.volume=Math.min(1,m.ambiente/100);a.play().catch(()=>{});
 }
 function callar(a){
   if(!a||a.paused)return;
   const base=a.volume,t=performance.now(),paso=()=>{const u=(performance.now()-t)/500;if(u>=1){a.pause();return;}a.volume=base*(1-u);requestAnimationFrame(paso);};paso();
 }
 function entrar(escena,cartel){
   const x=v,a=ruido;v=ruido=null;if(!x)return;
   const tapa=document.createElement('div');tapa.className='n75-tapa';tapa.setAttribute('aria-hidden','true');tapa.append(x);
   cartel.before(tapa);escena.classList.add('n75');
   let fuera=false;
   const salir=()=>{if(fuera)return;fuera=true;mira.disconnect();callar(a);tapa.classList.add('chau');setTimeout(()=>{x.pause();tapa.remove();escena.classList.remove('n75');},620);};
   // El recibimiento termina solo, con "Saltar" o al abrir la pizarra: en los tres casos se va el cartel.
   const mira=new MutationObserver(()=>{if(!cartel.isConnected)salir();});mira.observe(escena,{childList:true});
   x.addEventListener('playing',()=>{if(!fuera){tapa.classList.add('on');sonar(a);}},{once:true});x.addEventListener('error',salir);
   setTimeout(()=>{if(!tapa.classList.contains('on'))salir();},900);
   x.play().catch(salir);
 }
 if(typeof arrancarVivo==='function'){
   const antes=arrancarVivo;arrancarVivo=function(){const r=antes.apply(this,arguments);preparar();return r;};
 }
 const pista=document.getElementById('s-partido');
 if(pista)new MutationObserver(l=>{
   for(const m of l)for(const n of m.addedNodes)if(n.classList?.contains('e25-escena')){const c=n.querySelector('.cds-llegada');if(c)entrar(n,c);}
 }).observe(pista,{childList:true});

 // Bengalas de la tribuna en 1600 x 900. Cada una nace en un lugar al azar, arde unos segundos y se apaga:
 // el fondo es una pintura fija y esto le da vida sin repetir un loop.
 const azar=(a,b)=>a+Math.random()*(b-a);let lista=[],ultimo=0;
 window.bengalas75=(t,fuerza,halo,humo,quieto)=>{
   if(t<ultimo||t-ultimo>3)lista=[];ultimo=t;
   const quiero=Math.round(9+fuerza*17);
   while(lista.length<quiero){const de=quieto?0:azar(0,1.6),viejo=!lista.length||t<.5;lista.push({x:azar(95,1540),y:azar(445,628),n:t+de-(viejo?azar(0,4):0),v:azar(3.2,8.5),k:azar(0,50),r:azar(.75,1.35),h:Math.random()<.42});}
   lista=lista.filter(b=>t-b.n<b.v);
   for(const b of lista){
     const e=t-b.n;if(e<0)continue;
     const vida=Math.min(1,e/.35,(b.v-e)/1.3),tit=.74+.16*Math.sin(t*13+b.k)+.1*Math.sin(t*29+b.k*3),x=b.x+Math.sin(t*2.3+b.k)*2.5,y=b.y+Math.sin(t*3.1+b.k)*2;
     if(b.h){const h=92*b.r+e*13;humo((Math.floor(t*5+b.k))%8,x-h*.42+e*5,y-h*.96-e*4,h*.9,h,Math.max(0,.17*vida));}
     halo(x,y,64*b.r,'255,112,28',.34*vida*tit);halo(x,y,17*b.r,'255,176,70',.85*vida*tit);halo(x,y-1,6*b.r,'255,244,206',vida);
   }
 };
})();
