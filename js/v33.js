// v33 — Sonido en todo el recorrido (playtest 1/12: entradas 20, 94 y 98).
// Antes la tribuna y el gol solo sonaban en el partido en vivo y si el jugador activaba el audio a mano.
// Ahora: el sonido arranca solo con el primer toque (salvo que el jugador lo haya apagado),
// hay ambiente de estadio en menú, recorrido y temporada con volúmenes distintos,
// silbato y gritos de gol/abucheo en la simulación de la temporada, el canto del club soñado y el estallido al firmar.
// Usa las dos grabaciones con licencia CC BY 4.0 de assets/audio (ver CREDITOS.md) y síntesis propia.
(function(){
if(typeof mezclaAudio==='undefined'||typeof sincronizarAmbiente!=='function')return;
window.__sonidoV33=true;
const CLAVE='cdt-audio-v15';
let eligioAntes=false;try{eligioAntes=localStorage.getItem(CLAVE)!==null;}catch(e){}

// 1) Activado por defecto con el primer toque. Si el jugador lo apagó alguna vez, se respeta.
function primerToque(){
 document.removeEventListener('pointerdown',primerToque,true);document.removeEventListener('keydown',primerToque,true);
 if(!eligioAntes&&!mezclaAudio.activo){mezclaAudio.activo=true;try{S.sonido=true;}catch(e){}}
 if(mezclaAudio.activo){const c=contextoSonoro();if(c&&c.state==='suspended')c.resume().catch(()=>{});cargarSonidos();setTimeout(sincronizarAmbiente,60);}
 try{actualizarAudioUI();}catch(e){}
}
if(typeof document!=='undefined'&&document.addEventListener){document.addEventListener('pointerdown',primerToque,true);document.addEventListener('keydown',primerToque,true);}

// 2) Ambiente según la pantalla: el menú y el recorrido suenan bajito; la temporada, a estadio; el partido, como siempre.
const VOL_ESCENA={portada:.16,identidad:.10,ofertas:.12,idea:.10,club:.15,plantel:.12,temporada:.35,resolucion:.18};
function escenaSonora(){
 if(!mezclaAudio.activo||document.hidden)return null;
 if(S.pant==='partido')return (tmp.vivo&&!tmp.vivo.pausa&&!tmp.vivo.res)?'partido':null;
 if(S.pant==='laboratorio')return null;
 return VOL_ESCENA[S.pant]!=null?S.pant:null;
}
// audioEnEscena sigue significando "partido en vivo" (lo usa el bombo de sonido.js); el ambiente de las demás pantallas lo maneja escenaSonora.
audioEnEscena=function(){return escenaSonora()==='partido';};
function grandeClub(){try{return S.club&&contextoInstitucional(S.club,S.division,S.esSeleccion).id==='grande';}catch(e){return false;}}
sincronizarAmbiente=function(){
 const esc=escenaSonora();
 if(!esc){if(sonidoEstado.amb){const a=sonidoEstado.amb;try{a.g.gain.setTargetAtTime(0,a.s.context.currentTime,.25);setTimeout(()=>{try{a.s.stop();}catch(e){}},900);}catch(e){}sonidoEstado.amb=null;}return;}
 const c=contextoSonoro();if(!c||c.state!=='running')return;
 const buf=sonidoEstado.buffers.cantos;
 if(!mezclaAudio.cantos||!mezclaAudio.ambiente){if(sonidoEstado.amb){try{sonidoEstado.amb.s.stop();}catch(e){}sonidoEstado.amb=null;}return;}
 if(buf&&!sonidoEstado.amb){const s=c.createBufferSource(),g=c.createGain();s.buffer=buf;s.loop=true;s.connect(g);g.connect(c.destination);g.gain.value=0;s.start(0,Math.random()*Math.max(1,buf.duration-2));sonidoEstado.amb={s,g};}
 if(sonidoEstado.amb){
  const base=esc==='partido'?(grandeClub()?.38:.24):VOL_ESCENA[esc]*(grandeClub()?1.25:1);
  sonidoEstado.amb.g.gain.setTargetAtTime(mezclaAudio.ambiente/100*base,c.currentTime,.6);
 }
};
// detenerAudio no corta el ambiente al cambiar de pantalla: lo baja o lo sube sincronizarAmbiente
const _det=detenerAudio;
detenerAudio=function(){sonidoEstado.fuentes.forEach(s=>{try{s.stop();}catch(e){}});sonidoEstado.fuentes.clear();if(!escenaSonora()&&sonidoEstado.amb){try{sonidoEstado.amb.s.stop();}catch(e){}sonidoEstado.amb=null;}};
window.detenerAudioCompletoV33=_det;
if(typeof ir==='function'){const _ir=ir;ir=function(){const r=_ir.apply(this,arguments);try{sincronizarAmbiente();}catch(e){}return r;};}
document.addEventListener&&document.addEventListener('visibilitychange',()=>{try{sincronizarAmbiente();}catch(e){}});

// 3) Efectos fuera del partido: gol, abucheo, silbato.
const _sonar=sonar;
sonar=function(tipo){
 if(S.pant==='partido')return _sonar.apply(this,arguments);
 if(!mezclaAudio.activo||document.hidden)return;
 const c=contextoSonoro();if(!c||c.state!=='running')return;
 const vol=mezclaAudio.efectos/100;if(!vol)return;
 if((tipo==='gol'||tipo==='golrival')&&sonidoEstado.buffers.gol){
  const b=sonidoEstado.buffers.gol,s=c.createBufferSource();s.buffer=b;
  efectoFuente(c,s,vol*(tipo==='gol'?.55:.22),Math.min(tipo==='gol'?4:2.2,b.duration-(sonidoEstado.inicioGol||0)),sonidoEstado.inicioGol||0);
  if(tipo==='golrival')abucheo(c,vol*.5);
  return;
 }
 if(tipo==='pito')return silbato(1);
 if(tipo==='uy')return abucheo(c,vol*.45);
 return _sonar.apply(this,arguments);
};
function abucheo(c,v){
 // "uhhh" de tribuna: ruido filtrado que baja de tono
 const len=c.sampleRate*1.4,buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);let l=0;
 for(let i=0;i<len;i++){l=(l+.04*(Math.random()*2-1))/1.04;d[i]=l*4;}
 const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime;
 s.buffer=buf;f.type='bandpass';f.Q.value=3;f.frequency.setValueAtTime(420,t);f.frequency.exponentialRampToValueAtTime(190,t+1.3);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.25);g.gain.linearRampToValueAtTime(0,t+1.4);
 s.connect(f);f.connect(g);g.connect(c.destination);s.start(t);s.stop(t+1.45);
}
function silbato(n){
 const c=contextoSonoro();if(!c||c.state!=='running'||!mezclaAudio.efectos)return;
 const vol=mezclaAudio.efectos/100*.16;
 for(let i=0;i<(n||1);i++){
  const t=c.currentTime+i*.38,largo=i===n-1?.55:.22,o=c.createOscillator(),m=c.createOscillator(),mg=c.createGain(),g=c.createGain();
  o.type='sine';o.frequency.value=2850;m.frequency.value=34;mg.gain.value=180;m.connect(mg);mg.connect(o.frequency);
  o.connect(g);g.connect(c.destination);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.015);g.gain.setValueAtTime(vol,t+largo-.05);g.gain.linearRampToValueAtTime(0,t+largo);
  o.start(t);m.start(t);o.stop(t+largo+.05);m.stop(t+largo+.05);
 }
}
window.silbatoV33=silbato;

// 4) La temporada suena: silbato al empezar cada fecha, gol a favor, gol en contra.
function mio(){try{const e=S.temp&&S.temp.equipos&&S.temp.equipos.find(x=>x.yo);return e&&e.tab?{gf:e.tab.gf,gc:e.tab.gc,j:S.temp.j}:null;}catch(e){return null;}}
if(typeof tickerSiguiente==='function'){
 const _ts=tickerSiguiente;let ultimoPito=0;
 tickerSiguiente=function(){
  const antes=mio();const r=_ts.apply(this,arguments);
  try{
   if(S.pant==='temporada'&&mezclaAudio.activo){
    const ahora=mio();
    if(antes&&ahora){
     const af=ahora.gf-antes.gf,ec=ahora.gc-antes.gc;
     if(ahora.j!==antes.j&&Date.now()-ultimoPito>4000){ultimoPito=Date.now();silbato(3);}
     if(af>0)setTimeout(()=>sonar('gol'),350);else if(ec>0)setTimeout(()=>sonar('golrival'),350);
    }
    sincronizarAmbiente();
   }
  }catch(e){}
  return r;
 };
}

// 5) El club soñado tiene su canto, una vez por sesión, cuando aparece en la bolsa de trabajo.
let cantoSueno=false;
function cantarSueno(){
 if(cantoSueno||!mezclaAudio.activo)return;const c=contextoSonoro();const b=sonidoEstado.buffers.cantos;if(!c||c.state!=='running'||!b)return;
 cantoSueno=true;const s=c.createBufferSource();s.buffer=b;
 efectoFuente(c,s,mezclaAudio.efectos/100*.5,Math.min(6,b.duration),Math.random()*Math.max(0,b.duration-7));
}
if(typeof pintarOfertas==='function'){const _po=pintarOfertas;pintarOfertas=function(){const r=_po.apply(this,arguments);try{if(S.clubHincha)setTimeout(cantarSueno,500);}catch(e){}return r;};}

// 6) Firmar: la tribuna estalla. Rechazo: silbido bajo.
if(typeof confirmarIdea==='function'){
 const _ci=confirmarIdea;
 confirmarIdea=function(){const r=_ci.apply(this,arguments);try{setTimeout(()=>{if(S.candidatura&&S.candidatura.aprobada)sonar('gol');else sonar('uy');},2300);}catch(e){}return r;};
}
})();
