// v75: entretiempo perdiendo. Antes de la pizarra, el DT entra al vestuario y le habla al equipo.
// Usa la charla que ya existía (frases de v62, evaluarCharla de charlas.js): acá no hay números nuevos.
//   llegada   la cámara lo rodea y frena con el equipo mirando el piso
//   pregunta  las tres frases del marcador, tus palabras, o derecho a la pizarra
//   habla     hace el gesto mientras sale la frase
//   respuesta levantan la mirada todos, algunos o ninguno, según cómo cayó la charla
(function(){
 if(typeof entretiempo!=='function'||typeof darCharlaPropia!=='function'||!window.frasesPara62)return;
 const RUTA='assets/escenario/kling/entretiempo/descanso',C=1/24,SILENCIO=1000,GESTO=48,TODOS=127,ALGUNOS=84;
 const reducido=matchMedia('(prefers-reduced-motion:reduce)');
 const chico=()=>navigator.connection?.saveData||/2g|3g/.test(navigator.connection?.effectiveType||'');
 const perdiendo=V=>{const k=V?.info?.soyA?0:1;return !!V?.marc&&V.marc[k]<V.marc[1-k];};
 // La cara del comienzo es la de 33 a 42 y se ve una vez por carrera; después, y a otras edades, llega de espaldas.
 function edad(){const e=edadDT();return e<33?'-joven':e<43?(S.descanso75?'-joven':''):e<56?'-maduro':'-veterano';}
 let listo=null;
 function preparar(){
   const k=edad(),src=RUTA+k+(chico()?'-chico':'')+'.mp4';
   if(listo?.src===src)return listo;
   const foto=new Image();foto.alt='';foto.draggable=false;foto.decoding='async';foto.src=RUTA+(k==='-joven'?'':k)+'.webp';
   let v=null;
   if(!reducido.matches){
     v=document.createElement('video');v.muted=v.defaultMuted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.disablePictureInPicture=true;v.tabIndex=-1;
     fetch(src).then(r=>{if(!r.ok)throw 0;return r.blob();}).then(b=>{v.url=URL.createObjectURL(b);v.src=v.url;v.load();v.dispatchEvent(new Event('bajado'));}).catch(()=>v.dispatchEvent(new Event('error')));
   }
   return listo={src,foto,v,frena:k?43:72};
 }
 // Se baja durante el primer tiempo, y sólo si vas perdiendo.
 const _a=arrancarVivo;arrancarVivo=function(){
   const r=_a.apply(this,arguments),V=tmp.vivo;
   const t=setInterval(()=>{if(tmp?.vivo!==V||V.min>=45)return clearInterval(t);if(V.min>=20&&perdiendo(V)){preparar();clearInterval(t);}},700);
   return r;
 };
 const _e=entretiempo;entretiempo=function(){
   const r=_e.apply(this,arguments);
   try{if(perdiendo(tmp.vivo)&&document.getElementById('discurso-libre')&&!document.querySelector('.p75d'))montar(tmp.vivo);}
   catch(x){document.querySelector('.p75d')?.remove();console.warn('Entretiempo directo a la pizarra.',x);}
   return r;
 };

 // En vertical entra la mitad del cuadro: la ventana sigue al DT y termina en los jugadores de la izquierda.
 const GUIA=[[-72,.61],[-40,.6],[-34,.45],[-18,.26],[0,.03]];
 const sigue=n=>{let i=1;while(i<GUIA.length-1&&GUIA[i][0]<n)i++;const a=GUIA[i-1],b=GUIA[i],u=Math.max(0,Math.min(1,(n-a[0])/(b[0]-a[0])));return a[1]+(b[1]-a[1])*u*u*(3-2*u);};
 const azar=(a,b)=>a+Math.random()*(b-a);
 function montar(V){
   const {foto,v,frena}=preparar();listo=null;S.descanso75=(S.descanso75||0)+1;
   const yo=V.info.soyA?0:1,frases=frasesPara62('arenga'),raiz=document.createElement('div');
   raiz.className='p75d';raiz.dataset.paso='llegada';raiz.tabIndex=-1;raiz.setAttribute('role','dialog');raiz.setAttribute('aria-modal','true');
   raiz.setAttribute('aria-label',t3('Entretiempo en el vestuario','Intervalo no vestiário','Half-time in the dressing room'));
   raiz.innerHTML=`<div class="p75d-marco"></div><canvas class="p75d-aire" width="960" height="540"></canvas><i class="p75d-sombra"></i>
    <div class="p75d-marcador">${escudo(V.A.club,30)}<b>${V.marc[0]} – ${V.marc[1]}</b>${escudo(V.B.club,30)}<span>${t3('Entretiempo','Intervalo','Half-time')}</span></div>
    <div class="p75d-guion" aria-live="polite"></div><button type="button" class="p75d-saltar">${t3('Saltar','Pular','Skip')}</button>`;
   const q=s=>raiz.querySelector(s),marco=q('.p75d-marco'),guion=q('.p75d-guion'),aire=q('.p75d-aire'),saltar=q('.p75d-saltar');
   marco.append(foto);if(v)marco.append(v);document.body.append(raiz);document.documentElement.classList.add('p75d-abierto');raiz.focus({preventScroll:true});
   let sirve=false,fin=false,plazo=0,raf=0,antes=0,reloj=0,z=1.01,meta=frena,alFrenar=null,quieto=false;
   const paso=p=>{raiz.dataset.paso=p;};
   const poner=html=>{guion.innerHTML=html;};
   const correrHasta=(n,luego)=>{
     if(!v||!sirve){luego();return;}
     meta=n;alFrenar=luego;quieto=false;v.play().catch(()=>{quieto=true;alFrenar=null;luego();});
   };
   function preguntar(){
     if(fin||raiz.dataset.paso!=='llegada')return;clearTimeout(plazo);paso('pregunta');saltar.remove();
     const d=V.marc[1-yo]-V.marc[yo];
     poner(`<h2>${d>1?t3('Nadie habla.','Ninguém fala.','Nobody speaks.'):t3('Nadie levanta la cabeza.','Ninguém levanta a cabeça.','Nobody looks up.')}</h2>
      <div class="p75d-menu">${frases.map((f,i)=>`<button type="button" data-i="${i}" style="--k:${i}"><b>${escapeHTML(f[1])}</b><span>${escapeHTML(f[0])}</span></button>`).join('')}</div>
      <p class="p75d-otras"><button type="button" data-propia>${t3('Con mis palabras','Com minhas palavras','In my own words')}</button><button type="button" data-pizarra>${t3('Ir a la pizarra','Ir ao quadro','Go to the board')}</button></p>`);
     guion.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>hablar(+b.dataset.i));
     q('[data-propia]').onclick=()=>cerrar(true);q('[data-pizarra]').onclick=()=>cerrar();
   }
   function hablar(i){
     if(raiz.dataset.paso!=='pregunta')return;
     // Los mismos pasos que escribirla y confirmarla en la pizarra.
     fraseExpress62('arenga',i);darCharlaPropia();
     const A=V.arenga;if(!A?.aplicada)return cerrar(true);
     paso('habla');poner(`<blockquote>${escapeHTML(frases[i][0])}</blockquote>`);
     const r=A.resultado,hasta=r>.15?TODOS:r<-.15?GESTO:ALGUNOS;
     const responder=()=>{
       if(fin)return;paso('respuesta');
       poner(`<h2>${r>=-.15&&(!v||!sirve||reducido.matches)?(r>.15?t3('Te escuchan.','Eles te escutam.','They are listening.'):t3('Algunos te escuchan.','Alguns te escutam.','Some of them listen.')):r>.15?t3('Te miran.','Olham para você.','They look at you.'):r<-.15?t3('Siguen mirando el piso.','Continuam olhando para o chão.','They keep staring at the floor.'):t3('Algunos levantan la mirada.','Alguns levantam o olhar.','Some of them look up.')}</h2><p>${A.informe}</p>
        <button type="button" class="p75d-seguir">${t3('A la pizarra','Ao quadro','To the board')}</button>`);
       q('.p75d-seguir').onclick=()=>cerrar();
     };
     const espera=new Promise(ok=>setTimeout(ok,reducido.matches||!sirve?2600:3400));
     correrHasta(frena+GESTO,()=>{const seguir=()=>hasta===GESTO?responder():correrHasta(frena+hasta,responder);v&&sirve?(hasta===GESTO?espera.then(responder):seguir()):espera.then(responder);});
   }
   function cerrar(propia){
     if(fin)return;fin=true;clearTimeout(plazo);cancelAnimationFrame(raf);document.documentElement.classList.remove('p75d-abierto');
     removeEventListener('keydown',tecla,true);raiz.classList.add('p75d-sale');
     if(propia){
       const campo=document.getElementById('discurso-libre');
       for(let d=campo?.closest('details');d;d=d.parentElement.closest('details'))d.open=true;
       setTimeout(()=>{campo?.scrollIntoView({block:'center'});campo?.focus({preventScroll:true});},60);
     }
     setTimeout(()=>{if(v){v.pause();if(v.url)URL.revokeObjectURL(v.url);v.removeAttribute('src');v.load();}raiz.remove();},reducido.matches?0:520);
   }
   function llegar(){
     if(raiz.dataset.paso!=='llegada')return;clearTimeout(plazo);
     if(v&&sirve){v.pause();if(v.currentTime<frena*C-.05){marco.classList.remove('ve');v.addEventListener('seeked',()=>marco.classList.add('ve'),{once:true});v.currentTime=frena*C;}}
     quieto=true;alFrenar=null;preguntar();
   }
   const sinVideo=()=>{if(fin||sirve)return;v?.remove();llegar();};
   function tecla(e){
     if(e.key==='Escape'){e.preventDefault();raiz.dataset.paso==='llegada'?llegar():cerrar();return;}
     if(raiz.dataset.paso==='llegada'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();llegar();return;}
     if(e.key!=='Tab')return;
     const b=[...raiz.querySelectorAll('button')];if(!b.length){e.preventDefault();return;}
     const i=b.indexOf(document.activeElement);e.preventDefault();b[(i+(e.shiftKey?-1:1)+b.length)%b.length].focus();
   }
   addEventListener('keydown',tecla,true);
   raiz.addEventListener('click',()=>{if(raiz.dataset.paso==='llegada')llegar();});
   if(!v)llegar();
   else{
     v.addEventListener('playing',()=>{sirve=true;marco.classList.add('ve');clearTimeout(plazo);plazo=setTimeout(llegar,9000);},{once:true});
     v.addEventListener('error',sinVideo,{once:true});plazo=setTimeout(sinVideo,3000);
     alFrenar=()=>{clearTimeout(plazo);plazo=setTimeout(llegar,SILENCIO);};
     const correr=()=>{if(!fin&&raiz.dataset.paso==='llegada')v.play().catch(sinVideo);};
     v.src?correr():v.addEventListener('bajado',correr,{once:true});
   }

   // Polvo en la luz de las lámparas y un acercamiento que nunca vuelve atrás.
   const motas=Array.from({length:34},()=>({x:azar(0,960),y:azar(0,400),r:Math.random()<.14?azar(8,16):azar(1.2,3.4),v:azar(2,7),k:azar(.3,1.1),f:azar(0,6.3)}));
   const g=aire.getContext('2d'),grano=document.createElement('canvas');grano.width=grano.height=32;
   {const c=grano.getContext('2d'),d=c.createRadialGradient(16,16,0,16,16,16);d.addColorStop(0,'rgba(255,226,170,1)');d.addColorStop(.35,'rgba(255,200,120,.45)');d.addColorStop(1,'rgba(255,190,110,0)');c.fillStyle=d;c.fillRect(0,0,32,32);}
   function pintar(ts){
     if(fin)return;if(!raiz.isConnected){fin=true;return;}raf=requestAnimationFrame(pintar);
     const dt=Math.min(.05,antes?(ts-antes)/1000:.016);antes=ts;
     if(v&&sirve&&!quieto&&(v.currentTime>=meta*C-.004||v.ended)){v.pause();quieto=true;const f=alFrenar;alFrenar=null;f?.();}
     if(v&&sirve)v.style.objectPosition=innerHeight>innerWidth?(100*sigue(v.currentTime/C-frena)).toFixed(2)+'% 30%':'';
     if(raiz.dataset.paso==='llegada'&&!quieto)return;
     reloj+=dt;const p=raiz.dataset.paso,qz=1.01+.06*(1-Math.exp(-reloj/16))+(p==='habla'?.035:p==='respuesta'?.06:0);
     z+=(qz-z)*(1-Math.exp(-dt*.9));marco.style.transform=`scale(${z.toFixed(5)})`;
     g.globalCompositeOperation='source-over';g.clearRect(0,0,960,540);g.globalCompositeOperation='lighter';
     for(const m of motas){
       m.y+=m.v*dt;m.x+=Math.sin(reloj*m.k+m.f)*4*dt;if(m.y>430){m.y=-10;m.x=azar(0,960);}
       g.globalAlpha=Math.max(0,(m.r>7?.1:.5)*(.55+.45*Math.sin(reloj*1.3*m.k+m.f))*Math.min(1,reloj/1.5)*Math.max(0,1-m.y/430));
       g.drawImage(grano,m.x-m.r,m.y-m.r,m.r*2,m.r*2);
     }
   }
   if(!reducido.matches)raf=requestAnimationFrame(pintar);
 }
})();
