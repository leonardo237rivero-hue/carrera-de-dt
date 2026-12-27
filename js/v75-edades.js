// v75: las láminas de los seis pasos y "¿Con qué edad arrancás?" con el DT vivo.
//   Elegir   → aparece el DT de esa edad esperando en la banda, con la tribuna fuera de foco detrás.
//   Cambiar  → mismo hombre, mismo lugar: se lo ve envejecer.
//   Paso 6    → recién al terminar la ficha y tocar "Buscar trabajo" estalla la tribuna y aparece el apellido.
// No toca v32.js ni escenario-25d.js. Para quitarlo: sacar este script y su CSS.
(function(){
 if(typeof pintarIdentidad!=='function'||typeof pasoDT32!=='function')return;
 const RUTA='assets/escenario/kling/edades/',INICIO='assets/escenario/kling/inicio/',PASO=1,CLUB=3,ULTIMO=5,CRUCE=600;
 // Pasado de futbolista, en el orden de las tres respuestas del paso 3.
 const PASADOS=['profesional','amateur','estudio'];
 const esEdad=id=>RANGOS_DT.some(r=>r.id===id);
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
   for(const r of RANGOS_DT)cara(r.id);
 }
 // Una lámina por escena. Se crea la primera vez que hace falta.
 function cara(id){
   if(!id||calma[id])return calma[id];
   const c=document.createElement('div'),im=new Image();c.className='e75-cara';
   im.alt='';im.decoding='async';im.src=esEdad(id)?RUTA+'lluvia-'+id+'.webp':INICIO+id+'.webp';
   c.append(im);if(id==='libreta')c.append(hoja());
   calma[id]=c;marco.append(c);return c;
 }
 // La libreta: el juego escribe el apellido y las temporadas sobre las hojas en blanco.
 const SVG='http://www.w3.org/2000/svg';
 const trazo=(padre,tipo,atr,texto)=>{const n=document.createElementNS(SVG,tipo);for(const k in atr)n.setAttribute(k,atr[k]);if(texto!=null)n.textContent=texto;padre.append(n);return n;};
 function hoja(){
   const v=document.createElementNS(SVG,'svg');v.setAttribute('viewBox','0 0 1920 1080');v.setAttribute('class','e75-hoja');
   const c=trazo(v,'g',{class:'e75-cancha'});
   trazo(c,'path',{d:'M1034 424l250 -2 3 368 -254 2zM1033 607l254 -2M1096 424l1 58 126 -1 0 -58M1095 791l1 -57 127 -1 1 58M1121 607a39 39 0 1 0 78 -1a39 39 0 1 0 -78 1'});
   for(const [x,y] of [[1160,768],[1070,690],[1122,712],[1196,711],[1250,684],[1158,655],[1112,590],[1206,584],[1068,520],[1160,488],[1252,522]])trazo(c,'circle',{cx:x,cy:y,r:7.5});
   trazo(v,'text',{class:'e75-apellido',x:1159,y:378});
   trazo(v,'text',{class:'e75-cuantas',x:1540,y:560});
   trazo(v,'text',{class:'e75-palabra',x:1540,y:622});
   trazo(v,'g',{class:'e75-rayas'});
   return v;
 }
 function escribir(){
   const v=calma.libreta?.querySelector('svg');if(!v)return;
   const cartas=[...sec.querySelectorAll('.v32-carta')],i=cartas.findIndex(c=>c.classList.contains('sel'));
   const n=typeof MODOS!=='undefined'&&i>=0?MODOS[i]?.temporadas||0:0;
   const ap=v.querySelector('.e75-apellido');ap.textContent=(S.nombre||'').trim()||t3('DT','DT','Coach');
   ap.removeAttribute('textLength');if(ap.textContent.length>13){ap.setAttribute('textLength','320');ap.setAttribute('lengthAdjust','spacingAndGlyphs');}
   if(v.dataset.n===String(n))return;v.dataset.n=n;
   v.querySelector('.e75-cuantas').textContent=n||'';
   v.querySelector('.e75-palabra').textContent=n?t3('temporadas','temporadas','seasons'):'';
   const g=v.querySelector('.e75-rayas');g.replaceChildren();
   // De a cinco, como se cuentan los partidos en la pared.
   for(let k=0;k<n;k++){
     const grupo=Math.floor(k/5),de=k%5,grupos=Math.ceil(n/5),ancho=grupos*118-26,x0=1540-(n<5?(n-1)*11:ancho/2)+grupo*118;
     const d=de<4?`M${x0+de*22+3} 676l${-5+k%3} ${58+k%2*4}`:`M${x0-12} 726l92 -42`;
     trazo(g,'path',{d,pathLength:1,style:`animation-delay:${(.12+k*.09).toFixed(2)}s`});
   }
 }
 // El video empieza y termina en la misma imagen que la foto: arranca encima sin que se note y se repite sin corte.
 // Se baja recién al elegir esa edad. Si no llega (sin red, ahorro de datos), queda la foto.
 function vivir(id){
   const c=calma[id];let v=c.querySelector('video');
   if(reducido.matches||!esEdad(id)&&!PASADOS.includes(id))return;
   if(!v){
     v=nuevo((esEdad(id)?RUTA+'lluvia-':INICIO)+id+(chico?'-chico':'')+'.mp4','e75-espera');v.loop=true;
     v.addEventListener('playing',()=>v.classList.add('on'));v.addEventListener('error',()=>v.remove());
     c.append(v);
   }
   v.play().catch(()=>{});
 }
 const parar=id=>calma[id]?.querySelector('video')?.pause();
 // Se elige sólo si el jugador tocó una edad (el botón Siguiente está habilitado).
 // En el paso siguiente el mismo DT se queda hasta que responde: si no, volvería el retrato anterior, que es otro hombre.
 const paso=()=>tmp?.p32||0;
 const elegida=()=>{
   const p=paso(),cartas=[...sec.querySelectorAll('.v32-carta')],i=cartas.findIndex(c=>c.classList.contains('sel'));
   if(p===0)return 'nombre';
   if(p===PASO)return i>=0?dtPerfil().rango:'';
   if(p===PASO+1)return i>=0?PASADOS[i]:dtPerfil().rango;
   if(p===ULTIMO-1)return 'libreta';
   return p===ULTIMO&&dtPerfil().rango?'ficha-'+dtPerfil().rango:'';
 };
 // El paso del club muestra el estadio que se elige: ahí no hay lámina.
 const enPaso=()=>sec.classList.contains('on')&&paso()!==CLUB;

 function sincronizar(){
   if(festejo)return;
   if(!enPaso()){guardar();botones();setTimeout(botones,60);return;}
   if(!capa)crear();
   if(capa.parentNode!==sec){sec.prepend(capa);void capa.offsetWidth;}
   mostrar(elegida());if(paso()===ULTIMO-1)escribir();botones();setTimeout(botones,60);
 }
 function mostrar(id){
   const antes=calma[actual],c=cara(id);
   capa.classList.toggle('viva',!!c);if(id)capa.dataset.escena=id;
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
