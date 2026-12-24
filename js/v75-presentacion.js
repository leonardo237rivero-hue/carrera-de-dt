// v75: la presentación ante el plantel, con el DT y los jugadores de Kling. Vale para todos los clubes.
// No toca los textos ni la lógica: se apoya en el primer encuentro de escenario-25d (.e25-encuentro.pe-aromos)
// y sigue su data-paso y la clase pe-hablando.
//   llegada   corre el vuelo hasta FRENA, con el plantel ya de frente, y recién ahí aparecen las opciones
//   hablando  sigue el mismo video: el DT abre la mano mientras sale su frase
//   capitan   la cámara se le acerca al capitán, que hace la pregunta
//   cierre    vuelve al plano de todos
// La cara del principio es la del DT de 33 a 42. Las otras edades arrancan de espaldas, con canas desde los 43.
(function(){
 if(typeof presentacionPlantel!=='function')return;
 const RUTA='assets/escenario/kling/presentacion/plantel',CUADRO=1/30,SILENCIO=1100,reducido=matchMedia('(prefers-reduced-motion:reduce)');
 const chico=()=>Math.min(screen.width,screen.height)*(devicePixelRatio||1)<=1100&&Math.max(innerWidth,innerHeight)<=1000||navigator.connection?.saveData;
 // frena: último cuadro antes de que mueva la mano. origen y paso: cuadro del clip original, para seguir al DT en vertical.
 // Entre que frena y que aparece el texto pasan SILENCIO ms: el plantel te mira.
 function edad(){
   const e=edadDT();
   if(e<33)return {k:'-joven',frena:90*CUADRO,origen:58,paso:11.67};
   if(e<43)return {k:'',frena:166*CUADRO,origen:0,paso:16.8};
   return {k:e<56?'-maduro':'-veterano',frena:90*CUADRO,origen:58,paso:11.67};
 }
 let listo=null;window.presentacion75=true;
 function preparar(){
   const d=edad(),src=RUTA+d.k+(chico()?'-chico':'')+'.mp4';
   if(listo?.src===src)return listo;
   const foto=new Image();foto.decoding='async';foto.alt='';foto.draggable=false;foto.src=RUTA+(d.k==='-joven'?'':d.k)+'.webp';
   let v=null;
   if(!reducido.matches){
     v=document.createElement('video');v.muted=v.defaultMuted=true;v.playsInline=true;
     v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='auto';v.disablePictureInPicture=true;v.tabIndex=-1;
     // Se baja entero: así "Saltar" y las edades que arrancan más adelante caen siempre en el cuadro justo.
     fetch(src).then(r=>{if(!r.ok)throw 0;return r.blob();}).then(b=>{v.url=URL.createObjectURL(b);v.src=v.url;v.load();v.dispatchEvent(new Event('bajado'));}).catch(()=>v.dispatchEvent(new Event('error')));
   }
   return listo={src,foto,v,d};
 }
 // La entrevista con el club viene justo antes: da tiempo a bajar el video.
 if(typeof entrevistaDT==='function'){const _e=entrevistaDT;entrevistaDT=function(){const r=_e.apply(this,arguments);try{if(!S.esSeleccion)preparar();}catch(x){}return r;};}
 const _p=presentacionPlantel;presentacionPlantel=function(){try{if(!S.esSeleccion&&!tmp?.pres?.paso)preparar();}catch(x){}return _p.apply(this,arguments);};

 const azar=(a,b)=>a+Math.random()*(b-a);
 const mota=(()=>{const c=document.createElement('canvas');c.width=c.height=48;const g=c.getContext('2d'),d=g.createRadialGradient(24,24,0,24,24,24);
   d.addColorStop(0,'rgba(255,240,205,1)');d.addColorStop(.3,'rgba(255,222,160,.5)');d.addColorStop(1,'rgba(255,214,150,0)');g.fillStyle=d;g.fillRect(0,0,48,48);return c;})();

 const GUIA=[[10,.6],[24,.757],[36,.865],[48,.716],[56,.53],[64,.4],[80,.46]];
 const sigue=n=>{let i=1;while(i<GUIA.length-1&&GUIA[i][0]<n)i++;const [a,b]=[GUIA[i-1],GUIA[i]],u=Math.max(0,Math.min(1,(n-a[0])/(b[0]-a[0])));return a[1]+(b[1]-a[1])*u*u*(3-2*u);};
 function montar(raiz){
   const estampa=raiz.querySelector('.pe-estampa');
   if(!raiz.classList.contains('pe-aromos')||!estampa||raiz.classList.contains('p75'))return;
   const {foto,v,d}=preparar();listo=null;
   const capa=document.createElement('div'),marco=document.createElement('div'),aire=document.createElement('canvas');
   capa.className='p75-capa';marco.className='p75-marco';aire.className='p75-aire';aire.width=960;aire.height=540;
   marco.append(foto);if(v)marco.append(v);capa.append(marco,aire);estampa.append(capa);raiz.classList.add('p75');
   const saltar=document.createElement('button');saltar.type='button';saltar.className='p75-saltar';saltar.textContent=t3('Saltar','Pular','Skip');
   let llego=false,sirve=false,habla=false,raf=0,antes=0,reloj=0,z=1.02,x=0,y=0,mx=0,my=0,fin=false,plazo=0,freno=false;

   function llegar(){
     if(llego)return;llego=true;clearTimeout(plazo);saltar.remove();raiz.classList.remove('p75-llega');
     if(v&&sirve){v.pause();v.style.objectPosition='';if(!freno&&v.currentTime<d.frena-.06){marco.classList.remove('ve');v.currentTime=d.frena;v.addEventListener('seeked',()=>marco.classList.add('ve'),{once:true});}}
     raiz.focus({preventScroll:true});
   }
   function sinVideo(){sirve=false;if(v){v.pause();v.remove();}llegar();}
   function hablar(){
     if(!v||!sirve)return;
     llegar();habla=true;
     if(v.ended||v.currentTime>d.frena+.3){v.currentTime=d.frena;}
     v.play().catch(()=>{});
   }
   if(v&&raiz.dataset.paso==='llegada'){
     raiz.classList.add('p75-llega');raiz.append(saltar);
     v.addEventListener('playing',()=>{if(fin)return;sirve=true;marco.classList.add('ve');clearTimeout(plazo);plazo=setTimeout(llegar,10000);},{once:true});
     v.addEventListener('error',sinVideo,{once:true});
     plazo=setTimeout(()=>{if(!sirve)sinVideo();},3500);
     const correr=()=>{if(!fin&&!llego)v.play().catch(sinVideo);};v.src?correr():v.addEventListener('bajado',correr,{once:true});
     // Un toque en cualquier lado o una tecla saltea la llegada, sin apretar lo que hay debajo.
     const corta=e=>{if(llego||e.key==='Tab')return;e.preventDefault();e.stopPropagation();llegar();};
     raiz.addEventListener('click',corta,true);raiz.addEventListener('keydown',corta,true);
   }else{
     llego=true;
     if(v){const poner=()=>{sirve=true;v.currentTime=d.frena;v.addEventListener('seeked',()=>marco.classList.add('ve'),{once:true});};v.readyState>=1?poner():v.addEventListener('loadedmetadata',poner,{once:true});v.addEventListener('error',()=>{sirve=false;v.remove();},{once:true});}
   }

   const motas=Array.from({length:46},()=>({x:azar(0,960),y:azar(0,540),r:Math.random()<.16?azar(9,20):azar(1.6,4.4),v:azar(4,13),k:azar(.4,1.3),f:azar(0,6.3)}));
   function pintar(ts){
     if(fin)return;
     if(!raiz.isConnected)return cerrar();
     raf=requestAnimationFrame(pintar);
     const dt=Math.min(.05,antes?(ts-antes)/1000:.016);antes=ts;
     if(v&&sirve&&!habla&&!v.paused&&v.currentTime>=d.frena){v.pause();if(!llego&&!freno){freno=true;clearTimeout(plazo);plazo=setTimeout(llegar,SILENCIO);}}
     if(!llego&&!freno){
       // En vertical se ve un cuarto del cuadro: la ventana sigue al DT mientras la cámara lo rodea.
       if(v&&sirve&&innerHeight>innerWidth)v.style.objectPosition=(100*sigue(d.origen+v.currentTime*d.paso)).toFixed(2)+'% 24%';
       return;
     }
     reloj+=dt;
     const paso=raiz.dataset.paso,cap=paso==='capitan',f=1-Math.exp(-dt*(cap?1.5:1.15));
     // El acercamiento lento sigue siempre hacia adelante: nunca vuelve al principio.
     const lento=.05*(1-Math.exp(-reloj/14)),alto=innerHeight>innerWidth*.95;
     const qz=(cap?(alto?1.35:1.62):habla?1.1:paso==='cierre'?1.06:1.02)+lento;
     const qx=(cap?(alto?-6:-4):0)-mx*.7+Math.sin(reloj*.23)*.35,qy=(cap?(alto?4:7):0)-my*.4+Math.sin(reloj*.9)*.1;
     z+=(qz-z)*f;x+=(qx-x)*f;y+=(qy-y)*f;
     marco.style.transform=`translate(${x.toFixed(3)}%,${y.toFixed(3)}%) scale(${z.toFixed(5)})`;
     const g=aire.getContext('2d');g.globalCompositeOperation='source-over';g.clearRect(0,0,960,540);g.globalCompositeOperation='lighter';
     for(const p of motas){
       p.x-=p.v*dt;p.y+=Math.sin(reloj*p.k+p.f)*5*dt-p.v*.25*dt;
       if(p.x<-25||p.y<-25){p.x=azar(300,985);p.y=azar(60,540);if(p.x<960)p.x=985;}
       g.globalAlpha=Math.max(0,(p.r>8?.13:.62)*(.6+.4*Math.sin(reloj*1.7*p.k+p.f))*Math.min(1,reloj/1.5));
       g.drawImage(mota,p.x-p.r,p.y-p.r,p.r*2,p.r*2);
     }
   }
   const mover=e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;}};
   raiz.addEventListener('pointermove',mover);
   const mira=new MutationObserver(()=>{
     const ahora=raiz.classList.contains('pe-hablando');
     if(ahora&&!habla)hablar();else if(!ahora&&habla){habla=false;
       // Fue un ensayo: baja la mano para volver a esperar.
       if(['llegada','libre','express'].includes(raiz.dataset.paso)&&v&&sirve){v.pause();marco.classList.remove('ve');setTimeout(()=>{if(fin||habla)return;v.currentTime=d.frena;v.addEventListener('seeked',()=>marco.classList.add('ve'),{once:true});},420);}
     }
   });
   mira.observe(raiz,{attributes:true,attributeFilter:['class','data-paso']});
   function cerrar(){if(fin)return;fin=true;cancelAnimationFrame(raf);clearTimeout(plazo);mira.disconnect();if(v){v.pause();if(v.url)URL.revokeObjectURL(v.url);v.removeAttribute('src');v.load();}}
   if(!reducido.matches)raf=requestAnimationFrame(pintar);
 }
 new MutationObserver(l=>{for(const m of l)for(const n of m.addedNodes)if(n.classList?.contains('e25-encuentro'))try{montar(n);}catch(x){console.warn('Se conserva la presentación anterior.',x);n.classList.remove('p75','p75-llega');n.querySelector('.p75-capa')?.remove();n.querySelector('.p75-saltar')?.remove();}}).observe(document.body,{childList:true});
})();
