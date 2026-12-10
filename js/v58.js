// v58 — playtest 9/12: volumen general más bajo, otros partidos de la fecha siempre a la vista
// y menos texto en los problemas tácticos.
(function(){
 // 1) Volumen: todo lo que sale por los parlantes pasa por un compresor y un volumen general.
 //    Así bajan juntos el silbato, el grito de gol y la tribuna, vengan del archivo que vengan.
 const VOL_GENERAL=.35;
 const AN=typeof window!=='undefined'&&window.AudioNode;
 if(AN&&AN.prototype&&!AN.prototype.__v58){
  const conectar=AN.prototype.connect;
  const maestro=c=>{
   if(c.__v58m)return c.__v58m;
   const comp=c.createDynamicsCompressor(),g=c.createGain();
   try{comp.threshold.value=-20;comp.knee.value=12;comp.ratio.value=6;comp.attack.value=.004;comp.release.value=.25;}catch(e){}
   g.gain.value=VOL_GENERAL;conectar.call(comp,g);conectar.call(g,c.destination);
   c.__v58m=comp;return comp;
  };
  AN.prototype.connect=function(dest,...r){
   try{if(dest&&this.context&&dest===this.context.destination)return conectar.call(this,maestro(this.context),...r);}catch(e){}
   return conectar.call(this,dest,...r);
  };
  AN.prototype.__v58=true;
 }
 if(typeof document==='undefined'||typeof MutationObserver==='undefined')return;

 // 2) Otros resultados de la fecha: se ven siempre, como antes (era lo más simple y lo que más gustaba).
 const abrir=()=>{document.querySelectorAll('#tkPartidos .noche-otros').forEach(d=>{if(!d.open)d.open=true;});};
 const st=document.createElement('style');
 st.textContent='body #s-temporada #tkPartidos details.noche-otros{border:0;padding:0;margin:0;background:none;box-shadow:none}'
  +'body #s-temporada #tkPartidos details.noche-otros>summary{display:none}'
  +'body #s-temporada #tkPartidos details.noche-otros>.tk-p{margin-top:12px}';
 document.head.append(st);
 const main=document.querySelector('main');
 if(main)new MutationObserver(abrir).observe(main,{childList:true,subtree:true});
 abrir();

 // 3) Problemas tácticos («interpretar el partido»): un amigo jugador dijo que es muy denso.
 //    · Paso 1: fuera lo repetido (colores y «el problema», que ya dice el título). Lo de las fichas que laten, sólo la primera vez.
 //    · Paso 2: la explicación general sólo la primera vez; cada orden queda en título, %, quién la ejecuta y riesgo corto.
 //      El detalle del riesgo queda al apoyar el dedo / pasar el mouse (title).
 const primera=()=>{try{return (S.sitVistas56||0)<=1;}catch(e){return true;}};
 const ocultar=e=>{if(e&&!e.classList.contains('v56-oculto'))e.classList.add('v56-oculto');};
 function podar(r){
  const nuevo=primera();
  const lis=[...r.querySelectorAll('.v36-leer li')];
  if(lis.length){ocultar(lis[0]);lis.forEach(li=>{if(li.querySelector('b'))ocultar(li);else if(!li.classList.contains('v36-pista')&&li!==lis[0]&&!nuevo)ocultar(li);});}
  if(!r.querySelector('.v36-leer'))r.querySelectorAll('.v30-ayuda').forEach(ocultar);
  if(!nuevo){r.querySelectorAll('.v30-ayuda,.v19-ayuda').forEach(ocultar);ocultar(r.querySelector('.mini'));}
  r.querySelectorAll('.v36-tag').forEach(t=>{
   if(t.dataset.v58)return;const txt=t.textContent.trim(),pct=(txt.match(/[−-]\s?\d+\s?%/)||[''])[0],cab=txt.split(':')[0].trim();
   if(cab&&cab!==txt){t.title=txt;t.textContent=pct?cab+' · '+pct:cab;}t.dataset.v58='1';});
  r.querySelectorAll('button small').forEach(s=>{
   if(s.dataset.v58)return;const p=s.textContent.split('·');if(p.length>1){const u=p[p.length-1].trim();s.textContent=u.charAt(0).toUpperCase()+u.slice(1);}s.dataset.v58='1';});
 }
 new MutationObserver(()=>{const r=document.getElementById('v16-sit');if(r)podar(r);}).observe(document.body,{childList:true,subtree:true});
})();
