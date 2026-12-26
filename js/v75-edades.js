// v75: "¿Con qué edad arrancás?" con el DT vivo.
//   Elegir   → aparece el DT de esa edad. Dolly in lento en capas (estadio, partículas, DT, partículas):
//              se dibuja en vivo, sin video, así que no hay loop que se note.
//   Cambiar  → mismo hombre, mismo encuadre: se lo ve envejecer.
//   Siguiente→ estalla la tribuna, aparece el apellido y recién ahí pasa al paso 3.
// No toca v32.js ni escenario-25d.js. Para quitarlo: sacar este script y su CSS.
(function(){
 if(typeof pintarIdentidad!=='function'||typeof pasoDT32!=='function')return;
 const RUTA='assets/escenario/kling/edades/',PASO=1,CRUCE=500;
 const chico=navigator.connection?.saveData||/2g|3g/.test(navigator.connection?.effectiveType||'');
 const sec=document.getElementById('s-identidad'),reducido=matchMedia('(prefers-reduced-motion:reduce)');
 const calma={};let capa,marco,fondo,luces,atras,delante,actual='',festejo=null,ruido;

 const nuevo=(src,cls)=>{
   const v=document.createElement('video');
   v.muted=v.defaultMuted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');
   v.preload='auto';v.disablePictureInPicture=true;v.tabIndex=-1;v.className=cls;v.src=src;return v;
 };
 function crear(){
   capa=document.createElement('div');capa.className='e75-capa';capa.setAttribute('aria-hidden','true');
   marco=document.createElement('div');marco.className='e75-marco';capa.append(marco);
   fondo=new Image();fondo.alt='';fondo.src=RUTA+'estadio.jpg';fondo.className='e75-fondo';
   luces=document.createElement('div');luces.className='e75-luces';
   atras=lienzo('e75-atras');delante=lienzo('e75-delante');marco.append(fondo,luces,atras);
   for(const r of RANGOS_DT){
     const im=new Image();im.alt='';im.decoding='async';im.src=RUTA+r.id+'.webp';im.className='e75-cara';calma[r.id]=im;
     marco.append(calma[r.id]);
   }
   marco.append(delante);
 }
 // Se elige sólo si el jugador tocó una edad (el botón Siguiente está habilitado).
 // En el paso siguiente el mismo DT se queda hasta que responde: si no, volvería el retrato anterior, que es otro hombre.
 const paso=()=>tmp?.p32||0;
 const elegida=()=>!!sec.querySelector('.v32-carta.sel')===(paso()===PASO)?dtPerfil().rango:'';
 const enPaso=()=>sec.classList.contains('on')&&(paso()===PASO||paso()===PASO+1);

 function sincronizar(){
   if(festejo)return;
   if(!enPaso()){guardar();return;}
   if(!capa)crear();
   if(capa.parentNode!==sec){sec.prepend(capa);void capa.offsetWidth;}
   mostrar(elegida());botones();setTimeout(botones,60);
 }
 function mostrar(id){
   const antes=calma[actual],v=calma[id];
   capa.classList.toggle('viva',!!v);
   if(antes!==v){
     // La cara nueva entra por encima; la anterior se va recién cuando quedó tapada.
     clearTimeout(relevo);
     for(const k in calma)calma[k].classList.remove('sale');
     if(antes&&v)antes.classList.add('sale');
     antes?.classList.remove('on');void marco.offsetWidth;v?.classList.add('on');
     relevo=setTimeout(()=>antes?.classList.remove('sale'),CRUCE+60);
   }
   if(v&&!antes)reloj=0;
   actual=id;if(v)animar();
 }
 function guardar(){
   if(!capa)return;
   for(const k in calma)calma[k].classList.remove('on','sale');
   actual='';capa.classList.remove('viva');capa.remove();cancelAnimationFrame(cuadro);cuadro=0;
 }

 // ---- Escena en vivo ----
 const AN=960,AL=540,azar=(a,b)=>a+Math.random()*(b-a);
 let cuadro=0,previoT=0,reloj=0,relevo=0,mx=0,my=0,px=0,py=0,destellos=[],proximo=0;
 function lienzo(cls){const c=document.createElement('canvas');c.width=AN;c.height=AL;c.className=cls;return c;}
 // Mota desenfocada, dibujada una sola vez por color.
 const mota=(r,g,b)=>{
   const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),d=x.createRadialGradient(32,32,0,32,32,32);
   d.addColorStop(0,`rgba(${r},${g},${b},1)`);d.addColorStop(.25,`rgba(${r},${g},${b},.55)`);d.addColorStop(1,`rgba(${r},${g},${b},0)`);
   x.fillStyle=d;x.fillRect(0,0,64,64);return c;
 };
 const BRASA=mota(255,190,104),FRIA=mota(176,208,255),BLANCA=mota(255,250,238);
 const nace=(cerca,ya)=>{
   const lejos=!cerca;
   return {x:azar(0,AN),y:ya?azar(0,AL):AL+20,vx:azar(-5,9)*(cerca?1.9:1),vy:-azar(9,24)*(cerca?1.8:1),
     r:lejos?azar(2.2,5.4):Math.random()<.3?azar(16,38):azar(3.5,8.5),f:azar(0,6.28),k:azar(.5,1.4),
     o:lejos?azar(.35,.9):1,im:Math.random()<.72?BRASA:FRIA};
 };
 const LEJOS=Array.from({length:52},()=>nace(false,true)),CERCA=Array.from({length:40},()=>nace(true,true));
 function motas(g,l,cerca,dt,t){
   for(let i=0;i<l.length;i++){
     const p=l[i];p.x+=(p.vx+Math.sin(t*p.k+p.f)*9)*dt;p.y+=p.vy*dt;
     if(p.y<-40||p.x<-50||p.x>AN+50){l[i]=nace(cerca,false);continue;}
     const borde=Math.min(1,(AL-p.y)/90,(p.y+30)/120),titila=.62+.38*Math.sin(t*2.1*p.k+p.f*3);
     g.globalAlpha=Math.max(0,borde*titila*(p.r>14?.16:p.o));
     g.drawImage(p.im,p.x-p.r,p.y-p.r,p.r*2,p.r*2);
   }
 }
 function escena(dt){
   reloj+=dt;const t=reloj;
   px+=(mx-px)*Math.min(1,dt*2.2);py+=(my-py)*Math.min(1,dt*2.2);
   // Acercamiento que nunca frena de golpe ni vuelve a empezar; después queda una deriva muy lenta.
   const z=.155*(1-Math.exp(-t/7.5)),vaiven=1-Math.exp(-t/5);
   const dx=(Math.sin(t*.21)*.42+Math.sin(t*.093+1)*.3)*vaiven,resp=Math.sin(t*1.45)*.11;
   // La cara se arma al 120 % (CSS) y se achica: así el acercamiento nunca estira píxeles.
   const hombre=`translate(${((dx+px*.55)/1.2).toFixed(3)}%,${((resp*vaiven+py*.3)/1.2).toFixed(3)}%) scale(${((1.012+z)/1.2).toFixed(5)})`;
   for(const k in calma)calma[k].style.transform=hombre;
   const gol=marco.querySelector('.e75-gol');if(gol)gol.style.transform=hombre;
   const atr=`translate(${(-dx*.55-px*.5).toFixed(3)}%,${(-py*.25).toFixed(3)}%) scale(${(1.03+z*.3).toFixed(5)})`;
   fondo.style.transform=luces.style.transform=atras.style.transform=atr;
   delante.style.transform=`translate(${(dx*2+px*1.6).toFixed(3)}%,0) scale(${(1.05+z*2).toFixed(5)})`;
   luces.style.opacity=(.5+.22*Math.sin(t*.6)+.12*Math.sin(t*1.37+2)).toFixed(3);

   let g=atras.getContext('2d');g.globalCompositeOperation='source-over';g.clearRect(0,0,AN,AL);g.globalCompositeOperation='lighter';
   motas(g,LEJOS,false,dt,t);
   // Flashes de cámaras en la tribuna.
   if(t>proximo||proximo-t>3){proximo=t+azar(.12,.75);destellos.push({x:azar(0,AN),y:azar(AL*.2,AL*.56),n:t,r:azar(5,13)});}
   destellos=destellos.filter(d=>t>=d.n&&t-d.n<.32);
   for(const d of destellos){const u=(t-d.n)/.32;g.globalAlpha=(u<.2?u/.2:1-(u-.2)/.8)*.9;g.drawImage(BLANCA,d.x-d.r,d.y-d.r,d.r*2,d.r*2);}
   g=delante.getContext('2d');g.globalCompositeOperation='source-over';g.clearRect(0,0,AN,AL);g.globalCompositeOperation='lighter';
   motas(g,CERCA,true,dt,t);
 }
 function animar(){
   if(cuadro||reducido.matches)return;
   previoT=performance.now();
   const paso=n=>{
     if(!capa.isConnected||!actual){cuadro=0;return;}
     cuadro=requestAnimationFrame(paso);
     escena(Math.min(.05,Math.max(0,(n-previoT)/1000)));previoT=n;
   };
   cuadro=requestAnimationFrame(paso);
 }
 addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=.5-e.clientX/innerWidth;my=.5-e.clientY/innerHeight;}},{passive:true});

 // Chispas del botón: invitan a confirmar sin apurar.
 function botones(){
   const b=paso()===PASO&&sec.querySelector('.v32-acc .btn:not(.sec)');
   if(!b||b.disabled||b.querySelector('.e75-chispas'))return;
   b.classList.add('e75-listo');
   const c=document.createElement('span');c.className='e75-chispas';c.setAttribute('aria-hidden','true');
   if(!reducido.matches)for(let i=0;i<12;i++){
     const p=document.createElement('i');
     p.style.cssText=`left:${4+(i*37)%92}%;--dx:${((i*29)%34)-17}px;--dy:${-26-(i*17)%34}px;--t:${(1.9+(i*7%10)/9).toFixed(2)}s;--d:${(-i*.43).toFixed(2)}s;--s:${2+i%3}px`;
     c.append(p);
   }
   b.append(c);
 }

 function sonar(){
   const m=typeof mezclaAudio!=='undefined'?mezclaAudio:null;
   if(!m||!m.activo||!(m.ambiente>0))return;
   ruido=ruido||new Audio(RUTA+'gol.mp3');ruido.currentTime=0;
   ruido.volume=Math.min(1,m.ambiente/100);ruido.play().catch(()=>{});
 }
 const previo=window.pasoDT32;
 window.pasoDT32=pasoDT32=function(n){
   if(festejo)return;
   if(n!==PASO+1||paso()!==PASO||!actual||!capa||reducido.matches)return previo.apply(this,arguments);
   celebrar(()=>previo.call(window,n));
 };
 function celebrar(seguir){
   const v=nuevo(RUTA+actual+'-gol'+(chico?'-chico':'')+'.mp4','e75-gol'),r=RANGOS_DT.find(x=>x.id===actual);
   const nombre=document.createElement('p');nombre.className='e75-nombre';
   const b=document.createElement('b'),s=document.createElement('span');
   b.textContent=(S.nombre||'').trim()||t3('El DT','O treinador','The coach');
   s.textContent=`${t3('Director técnico','Treinador','Head coach')} · ${t3(...r.n)} ${t3('años','anos','years')}`;
   nombre.append(b,s);
   let hecho=false,plazo;
   const fin=()=>{
     if(hecho)return;hecho=true;clearTimeout(plazo);
     removeEventListener('keydown',tecla,true);capa.removeEventListener('pointerdown',fin);
     // El paso 3 se arma debajo; la cámara vuelve a la derecha y el DT queda en calma.
     sec.classList.remove('e75-festeja');seguir();
     if(!sec.classList.contains('on')){festejo=null;v.remove();nombre.remove();capa.classList.remove('festeja');guardar();return;}
     sec.prepend(capa);void capa.offsetWidth;
     capa.classList.remove('festeja');v.classList.remove('on');v.pause();
     festejo=null;sincronizar();
     setTimeout(()=>{v.remove();nombre.remove();},700);
   };
   const tecla=e=>{if(e.key==='Tab')return;e.preventDefault();e.stopPropagation();if(!e.repeat&&performance.now()-festejo>250)fin();};
   festejo=performance.now();marco.insertBefore(v,delante);capa.append(nombre);
   const arrancar=()=>{
     if(hecho||v.classList.contains('on'))return;
     v.classList.add('on');capa.classList.add('festeja');sec.classList.add('e75-festeja');sonar();
     setTimeout(()=>capa.addEventListener('pointerdown',fin),250);
   };
   v.addEventListener('playing',arrancar,{once:true});v.addEventListener('ended',()=>setTimeout(fin,350));v.addEventListener('error',fin);
   addEventListener('keydown',tecla,true);
   // Si el video no arranca en 1,2 s, el jugador pasa igual. Nunca queda trabado.
   plazo=setTimeout(()=>{if(!v.classList.contains('on'))fin();else plazo=setTimeout(fin,3500);},1200);
   v.play().catch(fin);
 }

 const pintar=pintarIdentidad;
 pintarIdentidad=function(){const r=pintar.apply(this,arguments);sincronizar();return r;};
 new MutationObserver(()=>{if(!sec.classList.contains('on')&&!festejo)guardar();}).observe(sec,{attributes:true,attributeFilter:['class']});
})();
