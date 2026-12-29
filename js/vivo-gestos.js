// Partido en vivo: mover el bloque con el celular y gritar desde la raya.
// Idea de Leo (29/12): «inclinarlo para tirar el equipo hacia arriba, inclinarlo para el otro lado
// para tirar el equipo hacia abajo». Hasta ahora la postura solo se cambiaba en el entretiempo.
//  · Inclinar el teléfono hacia adelante (o la flecha ▲, o la tecla ↑) adelanta el bloque un escalón:
//    segura → equilibrada → ambiciosa → todo. Hacia atrás lo baja.
//  · Gritar desde la raya: con el micrófono (o escribiendo) le das una orden al equipo. El motor de
//    sentido lee la frase: si pide subir o presionar, adelanta; si pide cerrarse, repliega; un insulto
//    no mueve nada y el capitán lo anota.
//  · La orden no es instantánea: el equipo tarda 2 minutos en acomodarse, y entre una orden y otra
//    tienen que pasar 5 minutos de partido (si no, nadie entiende qué querés).
//  · Lo que queda del tiempo se vuelve a jugar desde ese minuto con la postura nueva, con la misma
//    cuenta de siempre (jugarMitad). Los goles que ya pasaron no se tocan.

const ESCALA_BLOQUE=['segura','equilibrada','ambiciosa','todo'];
const GESTOS_VIVO={espera:2,pausa:5};
function posturaEnVivo(){const V=tmp.vivo;return (V&&V.postVivo)||(V&&V.min>45&&V.post2)||posturaActual();}
function nombreBloque(id){return {segura:t3('Replegado','Recuado','Deep block'),equilibrada:t3('Equilibrado','Equilibrado','Balanced'),ambiciosa:t3('Adelantado','Adiantado','High block'),todo:t3('Todo arriba','Tudo no ataque','All out')}[id]||id;}

// vuelve a jugar lo que queda de la mitad desde el minuto m, con la postura nueva
function rejugarDesde(m,postura){
 const V=tmp.vivo;if(!V||!V.A||!V.B)return false;
 const primera=m<45,hasta=primera?45:90,mitad=primera?V.p1:V.p2;if(!mitad||!mitad.ev||m>=hasta)return false;
 const prev=posturaActual,post2=V.post2;
 try{
  if(primera)posturaActual=()=>postura;else V.post2=postura;
  const nuevo=jugarMitad(V.A,V.B,V.info.neutral,m+1,hasta);
  // se reemplazan solo los eventos que todavía no pasaron
  for(let i=mitad.ev.length-1;i>=0;i--)if(mitad.ev[i].m>m)mitad.ev.splice(i,1);
  nuevo.ev.forEach(e=>mitad.ev.push(e));mitad.ev.sort((a,b)=>a.m-b.m);
 }finally{posturaActual=prev;if(primera)V.post2=post2;}
 if(!primera)V.post2=postura;else V.post2=postura;
 return true;
}
function moverBloque(dir,origen,frase){
 const V=tmp.vivo;if(!V||S.pant!=='partido'||V.min>=90||V.min<1||S.esSeleccion)return false;
 const ahora=V.min,ult=V.ultimaOrdenBloque;
 if(ult!=null&&ahora-ult<GESTOS_VIVO.pausa){avisoBloque(t3(`Esperá: dieron una orden hace ${ahora-ult}'. Se tienen que acomodar.`,`Espere: deram uma ordem há ${ahora-ult}'.`,`Wait: they had an order ${ahora-ult}' ago. Let them settle.`),'mal');return false;}
 const act=posturaEnVivo(),i=ESCALA_BLOQUE.indexOf(act),j=clamp(i+dir,0,ESCALA_BLOQUE.length-1);
 if(j===i){avisoBloque(dir>0?t3('Ya están todos arriba.','Já estão todos no ataque.','Everyone is already up.'):t3('Ya están replegados.','Já estão recuados.','They are already deep.'),'');return false;}
 const nuevo=ESCALA_BLOQUE[j],desde=Math.min(ahora+GESTOS_VIVO.espera,ahora<45?44:89);
 if(!rejugarDesde(desde,nuevo))return false;
 V.postVivo=nuevo;V.ultimaOrdenBloque=ahora;
 (V.ordenesBloque=V.ordenesBloque||[]).push({m:ahora,de:act,a:nuevo,origen,frase:frase||''});
 V.ev.push({m:ahora,t:'nota',txt:(dir>0?'▲ ':'▼ ')+nombreBloque(nuevo)+(frase?` · «${frase}»`:'')+(origen==='inclinar'?' · 📱':origen==='voz'?' · 🎙':'')});
 if(typeof pintarFeedVivo==='function')pintarFeedVivo();
 try{navigator.vibrate&&navigator.vibrate(dir>0?[30,40,30]:60);}catch(e){}
 try{typeof sonar==='function'&&sonar('pito');}catch(e){}
 pintarBloqueVivo();avisoBloque(dir>0?t3('El equipo da un paso adelante.','O time dá um passo à frente.','The team steps up.'):t3('El equipo se mete atrás.','O time recua.','The team drops off.'),'ok');
 if(typeof document!=='undefined'&&document.dispatchEvent&&typeof CustomEvent!=='undefined')document.dispatchEvent(new CustomEvent('vivo:bloque',{detail:{de:act,a:nuevo,dir,origen,min:ahora}}));
 return true;
}

/* ---------- la barra del bloque ---------- */
function bloqueVivoHTML(){
 const id=posturaEnVivo(),i=ESCALA_BLOQUE.indexOf(id);
 return `<div class="gv-bloque" id="gvBloque" data-nivel="${i}">
  <button class="gv-flecha" aria-label="${t3('Bajar el bloque','Baixar o bloco','Drop the block')}" onclick="moverBloque(-1,'boton')">▼</button>
  <div class="gv-escala" aria-hidden="true">${ESCALA_BLOQUE.map((k,n)=>`<i class="${n===i?'on':''}"></i>`).join('')}</div>
  <div class="gv-txt"><b>${nombreBloque(id)}</b><span id="gvAviso">${t3('Inclinar, flechas o gritar','Inclinar, setas ou gritar','Tilt, arrows or shout')}</span></div>
  <button class="gv-flecha" aria-label="${t3('Adelantar el bloque','Adiantar o bloco','Push the block up')}" onclick="moverBloque(1,'boton')">▲</button>
  <button class="gv-btn ${gv.activo?'on':''}" id="gvIncl" onclick="activarInclinacion()" title="${t3('Mover el bloque inclinando el teléfono','Mover o bloco inclinando o telefone','Move the block by tilting the phone')}">📱</button>
  <button class="gv-btn" id="gvVoz" onclick="gritarDesdeLaRaya()" title="${t3('Gritarle al equipo','Gritar para o time','Shout to the team')}">🎙</button>
 </div><div class="gv-grito" id="gvGrito" hidden><input id="gvFrase" maxlength="120" placeholder="${t3('¡Arriba, presionen la salida!','Para cima, pressionem!','Push up, press them!')}" onkeydown="if(event.key==='Enter')gritoEscrito()"><button class="btn sec" onclick="gritoEscrito()">${t3('Gritar','Gritar','Shout')}</button></div>`;
}
function pintarBloqueVivo(){
 const c=typeof document!=='undefined'&&document.getElementById('gvBloque');
 if(c){const tmpD=document.createElement('div');tmpD.innerHTML=bloqueVivoHTML();c.replaceWith(tmpD.firstElementChild);return;}
 const s=typeof document!=='undefined'&&document.getElementById('s-partido'),cab=s&&s.querySelector('.vivo-cab');
 if(cab)cab.insertAdjacentHTML('afterend',bloqueVivoHTML());
}
function avisoBloque(txt,cls){const a=typeof document!=='undefined'&&document.getElementById('gvAviso');if(a){a.textContent=txt;a.className=cls||'';}}
const _pintarVivoGestos=pintarVivo;
pintarVivo=function(){_pintarVivoGestos.apply(this,arguments);try{if(!S.esSeleccion)pintarBloqueVivo();}catch(e){}};
// en el entretiempo el dial arranca donde dejaste el bloque
const _entretiempoGestos=entretiempo;
entretiempo=function(){const V=tmp.vivo;if(V&&V.postVivo)V.post2=V.postVivo;return _entretiempoGestos.apply(this,arguments);};
const _segundoGestos=segundoTiempo;
segundoTiempo=function(){const V=tmp.vivo;if(V&&V.post2)V.postVivo=V.post2;V&&(V.ultimaOrdenBloque=null);const r=_segundoGestos.apply(this,arguments);try{pintarBloqueVivo();}catch(e){}return r;};

/* ---------- inclinación ---------- */
const gv={activo:false,base:null,dir:0,desde:0,listo:true};
function eje(e){
 // el eje "adelante/atrás" depende de cómo está agarrado el teléfono
 const ang=(screen.orientation&&screen.orientation.angle)||window.orientation||0;
 if(ang===90)return -(e.gamma||0);if(ang===-90||ang===270)return e.gamma||0;
 return e.beta||0;
}
function alInclinar(e){
 if(!gv.activo||S.pant!=='partido')return;
 const v=eje(e);if(gv.base==null){gv.base=v;return;}
 const d=v-gv.base,dir=d<-18?1:d>18?-1:0,t=Date.now();
 if(dir===0){gv.dir=0;gv.listo=true;return;}
 if(dir!==gv.dir){gv.dir=dir;gv.desde=t;return;}
 // hay que sostenerlo un poco, y volver al centro antes de la próxima
 if(gv.listo&&t-gv.desde>700){gv.listo=false;moverBloque(dir,'inclinar');}
}
async function activarInclinacion(){
 if(gv.activo){gv.activo=false;window.removeEventListener('deviceorientation',alInclinar);pintarBloqueVivo();avisoBloque(t3('Inclinación apagada.','Inclinação desligada.','Tilt off.'));return;}
 try{
  if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function'){
   const r=await DeviceOrientationEvent.requestPermission();if(r!=='granted'){avisoBloque(t3('Sin permiso para el movimiento del teléfono.','Sem permissão de movimento.','No motion permission.'),'mal');return;}
  }
  if(typeof DeviceOrientationEvent==='undefined'){avisoBloque(t3('Este dispositivo no tiene sensor: usá las flechas.','Sem sensor: use as setas.','No sensor here: use the arrows.'),'mal');return;}
  gv.activo=true;gv.base=null;gv.dir=0;gv.listo=true;
  window.addEventListener('deviceorientation',alInclinar);
  pintarBloqueVivo();avisoBloque(t3('Inclinación activa: hacia adelante sube, hacia vos baja.','Inclinação ativa: para frente sobe, para você desce.','Tilt on: away from you pushes up, towards you drops.'),'ok');
 }catch(e){avisoBloque(t3('No se pudo activar la inclinación.','Não foi possível ativar.','Could not enable tilt.'),'mal');}
}
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('keydown',e=>{
 if(S.pant!=='partido'||!tmp.vivo||/INPUT|TEXTAREA/.test((e.target&&e.target.tagName)||''))return;
 if(e.key==='ArrowUp'){e.preventDefault();moverBloque(1,'tecla');}
 if(e.key==='ArrowDown'){e.preventDefault();moverBloque(-1,'tecla');}
});

/* ---------- el grito desde la raya ---------- */
const RE_SUBIR=/\b(arriba|adelant\w*|sub(a|an|amos|ime|ir)\b|presion\w*|apret\w*|aprieten|a buscar\w*|vamos por|al ataque|ataquen|salgan|muerdan|ahogu\w*|achiqu\w*|tir(en|emos) la l[ií]nea)/i;
const RE_BAJAR=/\b(atr[aá]s|baj(en|emos|ar)\b|cerr\w*|replieg\w*|repleg\w*|aguant\w*|ordenad\w*|ordenen|cuid(en|emos)|no se desordenen|metanse|m[eé]tanse|juntos atr[aá]s|calma)/i;
function leerGrito(frase){
 const s=typeof MotorSentido!=='undefined'?MotorSentido.leerFrase(frase,{escena:'vivo'}):null;
 const insulto=!!(s&&s.riesgos&&s.riesgos.includes('insulto'));
 // las negaciones invierten: «no se tiren atrás» es subir
 const neg=/\bno\s+(se\s+)?(tiren|metan|queden|vayan)\b/i.test(frase);
 let dir=RE_SUBIR.test(frase)&&!RE_BAJAR.test(frase)?1:RE_BAJAR.test(frase)&&!RE_SUBIR.test(frase)?-1:0;
 if(neg&&/atr[aá]s/i.test(frase))dir=1;
 return {dir:insulto?0:dir,insulto,sentido:s};
}
function aplicarGrito(frase,origen){
 frase=String(frase||'').trim();if(!frase)return;
 const g=leerGrito(frase),V=tmp.vivo;
 if(g.insulto){V&&V.ev.push({m:V.min,t:'nota',txt:t3('El capitán mira al banco y no dice nada.','O capitão olha para o banco.','The captain looks at the bench and says nothing.')});pintarFeedVivo();avisoBloque(t3('Con insultos no te siguen.','Com insultos não te seguem.','Insults will not move them.'),'mal');return;}
 if(!g.dir){V&&V.ev.push({m:V.min,t:'nota',txt:`🎙 «${frase}»`});pintarFeedVivo();avisoBloque(t3('Te escucharon, pero no entendieron si subir o bajar.','Ouviram, mas não entenderam.','They heard you, but not whether to push up or drop.'),'');return;}
 moverBloque(g.dir,origen,frase);
}
function gritoEscrito(){const i=document.getElementById('gvFrase');if(!i)return;aplicarGrito(i.value,'voz');i.value='';document.getElementById('gvGrito').hidden=true;}
function gritarDesdeLaRaya(){
 const caja=document.getElementById('gvGrito'),SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){if(caja){caja.hidden=false;const i=document.getElementById('gvFrase');i&&i.focus();}return;}
 try{
  const r=new SR();r.lang=(typeof idioma!=='undefined'&&idioma==='pt')?'pt-BR':(typeof idioma!=='undefined'&&idioma==='en')?'en-US':'es-UY';r.interimResults=false;r.maxAlternatives=1;
  const b=document.getElementById('gvVoz');b&&b.classList.add('on');avisoBloque(t3('Te escuchan…','Estão ouvindo…','Listening…'),'');
  r.onresult=e=>{const t=e.results[0][0].transcript;aplicarGrito(t,'voz');};
  r.onerror=()=>{if(caja){caja.hidden=false;}};r.onend=()=>{b&&b.classList.remove('on');};
  r.start();
 }catch(e){if(caja)caja.hidden=false;}
}
(function(){
 if(typeof document==='undefined'||!document.head||!document.createElement)return;
 try{const st=document.createElement('style');st.textContent=`
.gv-bloque{display:flex;align-items:center;gap:.5rem;margin:.5rem 0;padding:.45rem .6rem;border-radius:10px;background:rgba(0,0,0,.28);flex-wrap:wrap}
.gv-flecha,.gv-btn{min-width:42px;min-height:42px;border-radius:9px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.07);color:inherit;font-size:1.1rem}
.gv-btn.on{background:#e6c56a;color:#111}
.gv-escala{display:flex;flex-direction:column-reverse;gap:3px}.gv-escala i{width:26px;height:5px;border-radius:3px;background:rgba(255,255,255,.2)}.gv-escala i.on{background:#e6c56a}
.gv-txt{flex:1;min-width:140px;display:grid}.gv-txt span{font-size:.8rem;opacity:.85}.gv-txt span.ok{color:#bfe3a0}.gv-txt span.mal{color:#f3a08a}
.gv-grito{display:flex;gap:.4rem;margin:.3rem 0}.gv-grito input{flex:1;min-height:40px;border-radius:8px;padding:0 .6rem}
`;document.head.appendChild(st);}catch(e){}
})();
if(typeof window!=='undefined'){window.moverBloque=moverBloque;window.activarInclinacion=activarInclinacion;window.gritarDesdeLaRaya=gritarDesdeLaRaya;window.gritoEscrito=gritoEscrito;window.leerGrito=leerGrito;}
