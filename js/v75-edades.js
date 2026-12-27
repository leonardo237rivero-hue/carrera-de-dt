// v75: "¿Con qué edad arrancás?" con el DT vivo.
//   Elegir   → aparece el DT de esa edad esperando en la banda, con la tribuna fuera de foco detrás.
//   Cambiar  → mismo hombre, mismo lugar: se lo ve envejecer.
//   Paso 6    → recién al terminar la ficha y tocar "Buscar trabajo" estalla la tribuna y aparece el apellido.
// No toca v32.js ni escenario-25d.js. Para quitarlo: sacar este script y su CSS.
(function(){
 if(typeof pintarIdentidad!=='function'||typeof pasoDT32!=='function')return;
 const RUTA='assets/escenario/kling/edades/',PASO=1,ULTIMO=5,CRUCE=600;
 const chico=navigator.connection?.saveData||/2g|3g/.test(navigator.connection?.effectiveType||'');
 const sec=document.getElementById('s-identidad'),reducido=matchMedia('(prefers-reduced-motion:reduce)');
 const calma={};let capa,marco,sombra,actual='',festejo=null,ruido,relevo=0;

 const nuevo=(src,cls)=>{
   const v=document.createElement('video');
   v.muted=v.defaultMuted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');
   v.preload='auto';v.disablePictureInPicture=true;v.tabIndex=-1;v.className=cls;v.src=src;return v;
 };
 function crear(){
   capa=document.createElement('div');capa.className='e75-capa';capa.setAttribute('aria-hidden','true');
   marco=document.createElement('div');marco.className='e75-marco';
   sombra=document.createElement('i');sombra.className='e75-sombra';capa.append(marco,sombra);
   for(const r of RANGOS_DT){
     const c=document.createElement('div'),im=new Image();c.className='e75-cara';
     im.alt='';im.decoding='async';im.src=RUTA+'espera-'+r.id+'.webp';c.append(im);calma[r.id]=c;marco.append(c);
   }
 }
 // El video empieza y termina en la misma imagen que la foto: arranca encima sin que se note y se repite sin corte.
 // Se baja recién al elegir esa edad. Si no llega (sin red, ahorro de datos), queda la foto.
 function vivir(id){
   const c=calma[id];let v=c.querySelector('video');
   if(reducido.matches)return;
   if(!v){
     v=nuevo(RUTA+'espera-'+id+(chico?'-chico':'')+'.mp4','e75-espera');v.loop=true;
     v.addEventListener('playing',()=>v.classList.add('on'));v.addEventListener('error',()=>v.remove());
     c.append(v);
   }
   v.play().catch(()=>{});
 }
 const parar=id=>calma[id]?.querySelector('video')?.pause();
 // Se elige sólo si el jugador tocó una edad (el botón Siguiente está habilitado).
 // En el paso siguiente el mismo DT se queda hasta que responde: si no, volvería el retrato anterior, que es otro hombre.
 const paso=()=>tmp?.p32||0;
 const elegida=()=>!!sec.querySelector('.v32-carta.sel')===(paso()===PASO)?dtPerfil().rango:'';
 const enPaso=()=>sec.classList.contains('on')&&(paso()===PASO||paso()===PASO+1);

 function sincronizar(){
   if(festejo)return;
   if(!enPaso()){guardar();botones();setTimeout(botones,60);return;}
   if(!capa)crear();
   if(capa.parentNode!==sec){sec.prepend(capa);void capa.offsetWidth;}
   mostrar(elegida());botones();setTimeout(botones,60);
 }
 function mostrar(id){
   const antes=calma[actual],c=calma[id];
   capa.classList.toggle('viva',!!c);
   if(antes!==c){
     // La edad nueva entra por encima, en el mismo lugar; la anterior se va recién cuando quedó tapada.
     clearTimeout(relevo);
     for(const k in calma)calma[k].classList.remove('sale');
     if(antes&&c)antes.classList.add('sale');
     antes?.classList.remove('on');void marco.offsetWidth;c?.classList.add('on');
     relevo=setTimeout(()=>{for(const k in calma)if(k!==actual){calma[k].classList.remove('sale');parar(k);}},CRUCE+60);
   }
   actual=id;if(c)vivir(id);
 }
 function guardar(){
   if(!capa)return;
   for(const k in calma){calma[k].classList.remove('on','sale');parar(k);}
   actual='';capa.classList.remove('viva');capa.remove();
 }
 // Al volver a la pestaña el navegador deja el video en pausa: se retoma.
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&actual&&!festejo)vivir(actual);});

 // Chispas del botón: invitan a confirmar sin apurar.
 function botones(){
   const b=paso()===ULTIMO&&sec.querySelector('.v32-acc .btn:not(.sec)');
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
 // El festejo es el cierre de los seis pasos: ya se sabe quién es, de dónde viene y con qué sueña.
 const previo=window.buscarVacantes;
 if(typeof previo==='function')window.buscarVacantes=buscarVacantes=function(){
   if(festejo)return;
   if(paso()!==ULTIMO||!sec.classList.contains('on')||reducido.matches)return previo.apply(this,arguments);
   if(!capa)crear();
   if(capa.parentNode!==sec){sec.prepend(capa);void capa.offsetWidth;}
   celebrar(dtPerfil().rango,()=>previo.call(window));
 };
 function celebrar(id,seguir){
   const v=nuevo(RUTA+id+'-gol'+(chico?'-chico':'')+'.mp4','e75-gol'),r=RANGOS_DT.find(x=>x.id===id);
   const nombre=document.createElement('p');nombre.className='e75-nombre';
   const b=document.createElement('b'),s=document.createElement('span');
   b.textContent=(S.nombre||'').trim()||t3('El DT','O treinador','The coach');
   s.textContent=`${t3('Director técnico','Treinador','Head coach')} · ${t3(...r.n)} ${t3('años','anos','years')}`;
   nombre.append(b,s);
   let hecho=false,plazo;
   const fin=()=>{
     if(hecho)return;hecho=true;clearTimeout(plazo);
     removeEventListener('keydown',tecla,true);capa.removeEventListener('pointerdown',fin);
     sec.classList.remove('e75-festeja');seguir();
     if(!sec.classList.contains('on')){festejo=null;v.remove();nombre.remove();capa.classList.remove('festeja');guardar();return;}
     sec.prepend(capa);void capa.offsetWidth;
     capa.classList.remove('festeja');v.classList.remove('on');v.pause();
     festejo=null;sincronizar();
     setTimeout(()=>{v.remove();nombre.remove();},700);
   };
   const tecla=e=>{if(e.key==='Tab')return;e.preventDefault();e.stopPropagation();if(!e.repeat&&performance.now()-festejo>250)fin();};
   festejo=performance.now();marco.append(v);capa.append(nombre);
   const arrancar=()=>{
     if(hecho||v.classList.contains('on'))return;
     v.classList.add('on');capa.classList.add('viva','festeja');sec.classList.add('e75-festeja');sonar();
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
