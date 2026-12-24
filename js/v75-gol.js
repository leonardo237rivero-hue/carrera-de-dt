// v75: el DT en los goles que pesan. Usa los mismos clips que "¿Con qué edad arrancás?".
//   Cuándo: gol propio que empata, da ventaja o llega desde el 80' con el partido abierto. Dos por partido como máximo.
//   Si el club tiene clip de hinchada, primero estalla la tribuna y después corta al DT.
//   Para sumar un club: assets/escenario/kling/hinchada/{clave}.mp4 y {clave}-chico.mp4, y su línea en HINCHADA.
//   La edad sale de edadDT(), así que cambia con los años de carrera.
// Envuelve celebrarGol y usa V.pausa, que ya frena el reloj. El sonido lo sigue poniendo sonidoGol.
(function(){
 if(typeof celebrarGol!=='function')return;
 const RUTA='assets/escenario/kling/edades/',GENTE='assets/escenario/kling/hinchada/',HINCHADA={'Peñarol':'penarol'},MAXIMO=2,reducido=matchMedia('(prefers-reduced-motion:reduce)');
 const chico=()=>Math.min(screen.width,screen.height)*(devicePixelRatio||1)<=1100&&Math.max(innerWidth,innerHeight)<=1000||navigator.connection?.saveData;
 const tramo=()=>{const e=edadDT();return e<33?'joven':e<43?'medio':e<56?'maduro':'veterano';};
 // El mismo hombre en el banco: láminas 'tecnico' y 'grito' de escenario-25d, con canas desde los 43.
 window.laminaDT75=(k,tam)=>{
   if(k==='cataldi')return 'assets/escenario/kling/estadio/penarol.webp';
   if(k!=='tecnico'&&k!=='grito')return '';
   const t=S?.club?tramo():'medio';
   return 'assets/escenario/kling/banco/'+tam+'/'+k+(t==='maduro'||t==='veterano'?'-'+t:'')+'.webp';
 };
 let listos={},abierta=null;

 // Los videos se preparan al empezar el partido: en el gol tienen que salir en el acto.
 function video(src){
   if(listos[src])return listos[src];
   const v=document.createElement('video');v.muted=v.defaultMuted=true;v.playsInline=true;
   v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='auto';v.disablePictureInPicture=true;v.tabIndex=-1;v.src=src;
   return listos[src]=v;
 }
 function preparar(){
   const f=(chico()?'-chico':'')+'.mp4',gente=!S.esSeleccion&&HINCHADA[S.club?.n],l=[];
   if(gente)l.push(video(GENTE+gente+f));
   l.push(video(RUTA+tramo()+'-gol'+f));
   for(const k in listos)if(!l.includes(listos[k])&&!abierta)delete listos[k];
   return l;
 }
 function pesa(e,V){
   if(e.l!==soyLado()||V.rapido||reducido.matches||document.hidden||(V.dt75||0)>=MAXIMO)return false;
   const dif=(V.marc[0]-V.marc[1])*(soyLado()==='a'?1:-1);
   return dif===0||dif===1||e.m>=80&&dif===2;
 }
 const correr=(v,desde)=>{try{v.currentTime=desde;}catch(x){}v.playbackRate=v.src.includes('/edades/')?.88:1;v.play().catch(()=>{});};
 function mostrar(e,V){
   const l=preparar(),v=l[0],dt=l.at(-1),d=document.createElement('div');d.className='g75';d.setAttribute('role','status');
   const marco=document.createElement('div');marco.className='g75-marco';marco.append(...l);
   l.forEach(x=>{x.classList.toggle('ve',x===v);x.onplaying=x.onended=x.ontimeupdate=null;});
   const txt=document.createElement('div');txt.className='g75-txt';
   const [arr,gol,fila]=['span','b','div'].map(t=>txt.appendChild(document.createElement(t)));fila.className='g75-fila';
   const [quien,res]=['strong','em'].map(t=>fila.appendChild(document.createElement(t)));
   arr.textContent=`${e.m}' · ${S.club.n}`;gol.textContent=t3('GOL','GOL','GOAL');quien.textContent=e.nom||'';res.textContent=V.marc.join(' – ');
   d.append(marco,txt);
   const antes=V.pausa;let hecho=false,plazo;
   const fin=()=>{
     if(hecho)return;hecho=true;clearTimeout(plazo);removeEventListener('keydown',tecla,true);
     document.querySelector('.gol-momento')?.remove();d.classList.add('chau');abierta=null;
     setTimeout(()=>{l.forEach(x=>{x.pause();try{x.currentTime=0}catch(e){}});d.remove();if(tmp.vivo===V)V.pausa=antes;},380);
   };
   const tecla=x=>{if(x.key==='Tab')return;x.preventDefault();x.stopPropagation();if(!x.repeat)fin();};
   abierta=fin;V.pausa=true;V.dt75=(V.dt75||0)+1;
   // Si el video no sale en 0,9 s se sigue de largo: queda el festejo de siempre y no gasta una de las dos.
   plazo=setTimeout(()=>{if(!d.classList.contains('on')){V.dt75--;hecho=true;abierta=null;removeEventListener('keydown',tecla,true);l.forEach(x=>x.pause());d.remove();listos={};if(tmp.vivo===V)V.pausa=antes;}},900);
   v.onplaying=()=>{if(hecho||d.classList.contains('on'))return;d.classList.add('on');clearTimeout(plazo);plazo=setTimeout(fin,7500);setTimeout(()=>d.addEventListener('pointerdown',fin),300);};
   // Corte seco de la tribuna al DT, que ya viene corriendo por debajo.
   if(dt!==v){
     const cortar=()=>{if(hecho||dt.classList.contains('ve'))return;correr(dt,.12);dt.classList.add('ve');v.classList.remove('ve');};
     v.ontimeupdate=()=>{if(v.duration&&v.currentTime>v.duration-.18)cortar();};v.onended=cortar;
   }
   dt.onended=()=>{clearTimeout(plazo);plazo=setTimeout(fin,650);};
   addEventListener('keydown',tecla,true);
   document.body.append(d);
   correr(v,dt===v?.08:0);
 }
 const anterior=celebrarGol;
 celebrarGol=function(e){
   const V=tmp.vivo,nuevo=V&&!e._celebrado,r=anterior.apply(this,arguments);
   if(nuevo&&!abierta&&pesa(e,V))mostrar(e,V);
   return r;
 };
 const pintar=pintarVivo;
 pintarVivo=function(){const r=pintar.apply(this,arguments);if(!reducido.matches&&tmp.vivo&&!tmp.vivo.rapido)preparar();return r;};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)abierta?.();});
})();
