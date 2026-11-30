// v29 — El lado oscuro, el ayudante que opina y la pretemporada que entrena problemas.
// 1) Un contratista te ofrece plata o un club de afuera si ponés a su jugador. Aceptar no se ve… hasta que se ve.
// 2) El ayudante dice qué haría él. A veces tiene razón y a veces no; no hacerle caso no tiene castigo.
// 3) Pretemporada: elegís dos amistosos y cada uno entrena una familia de problemas. En la temporada se nota.

/* ---------- 1. el lado oscuro ---------- */
function suplenteConContratista(){const once=(typeof armarOnce==='function')?armarOnce(S.plantel,S.formacion||S.sistemaPref,S.fijos).map(o=>o.jug):[];
 return S.plantel.filter(j=>j.g!=='POR'&&!once.includes(j)).sort((a,b)=>b.rt-a.rt)[R.e(0,2)]||null;}
function aceptarOscuro(j,tipo){S.oscuro={j:j.nom,tipo,desde:S.temporada,riesgo:.07};if(j){S.fijos=(S.fijos||[]).filter(x=>x!==j);S.fijos.push(j);}}
TENSIONES.contratista={etq:['UN CONTRATISTA TE ESPERA EN EL ESTACIONAMIENTO','UM EMPRESÁRIO ESPERA NO ESTACIONAMENTO','AN AGENT IS WAITING IN THE CAR PARK'],
 txt:(X)=>t3(`Es el representante de ${X.j?X.j.nom:'un suplente tuyo'}. "Ponelo de titular las próximas fechas y en junio te consigo un club en Europa. O, si preferís, lo arreglamos en efectivo."`,`É o empresário de ${X.j?X.j.nom:'um reserva'}.`,`He represents ${X.j?X.j.nom:'one of your subs'}. "Start him for the next few games and in June I get you a club in Europe. Or, if you prefer, we settle it in cash."`),
 ops:[
  {t:['"No me interesa." Y te vas','"Não me interessa."','"Not interested." And you walk off'],f:()=>{vt({dir:1});return t3('Te fuiste sin mirar atrás. Él va a buscar a otro.','Foi embora.','You walked off without looking back. He will try someone else.');}},
  {t:['Aceptar: lo ponés y no se habla más','Aceitar','Accept: you start him and nothing more is said'],f:(X)=>{aceptarOscuro(X.j,'titular');S.presupuesto=clamp(S.presupuesto+6,0,120);return t3(`Trato hecho. ${X.j?apellido(X.j.nom):'Su jugador'} juega. Aparecen 6 de presupuesto "por gestión". Nadie sabe nada… por ahora.`,`Trato feito.`,`Deal. ${X.j?apellido(X.j.nom):'His player'} starts. 6 in budget turns up "for services". Nobody knows… for now.`);}},
  {t:['Denunciarlo a la directiva','Denunciar à diretoria','Report him to the board'],f:(X)=>{vt({dir:4,ves:-2});if(X.j)X.j.enojado=true;return t3('La directiva te respalda y le cierra la puerta. El jugador se enteró y no te habla.','A diretoria apoia.','The board backs you and shuts him out. The player found out and is not talking to you.');}}]};
// entra en la rueda de tensiones: cada tanto, sin importar el resultado
const _elegirTensionV28=elegirTension;
elegirTension=function(jor,R){
 const t=_elegirTensionV28(jor,R);if(t)return t;
 const T=S.temp,h=hashS((S.club&&S.club.n)+'|osc|'+S.temporada+'|'+T.j);
 if(!S.oscuro&&S.division===3&&T.j>3&&h%11===0&&!(T.ultTension!=null&&T.j-T.ultTension<3)){const j=suplenteConContratista();if(j){R.j=j;return 'contratista';}}
 return null;
};
// también llama en la noche del cierre
LLAMADAS_CIERRE.push({id:'comision',peso:1,aplica:()=>S.division===3&&!S.oscuro,arma(){const g=R.el(['DEF','MED','ATA']),j=jugadorCierre(g,R.e(-4,1)),c=precioCompra(j);
 return {quien:t3('Un contratista','Um empresário','A fixer'),txt:t3(`Te ofrece a ${j.nom} por ${c}, que no es lo que vale. "Si lo traés, una parte vuelve para vos. Nadie se entera."`,`Oferece ${j.nom}: "uma parte volta para você".`,`He offers you ${j.nom} for ${c}, more than he is worth. "Sign him and a cut comes back to you. Nobody will know."`),j,costo:c,
  ops:[{t:t3(`Traerlo y quedarte con la parte (−${c})`,`Contratar e ficar com a parte (−${c})`,`Sign him and take the cut (−${c})`),puede:()=>S.presupuesto>=c,f:()=>{const m=ficharCierre(j,c);aceptarOscuro(null,'comision');return m+' '+t3('Tu parte ya está. El club pagó de más.','A sua parte já está.','Your cut is in. The club overpaid.');}},
   {t:t3('Cortarle el teléfono','Desligar','Hang up on him'),pasivo:true,f:()=>t3('Le cortaste. Mejor así.','Desligou.','You hung up. Better that way.')}]};}});
// cada partido, lo oscuro puede salir a la luz
const _registrarFeedV28=registrarFeed;
registrarFeed=function(jor){
 _registrarFeedV28(jor);
 const O=S.oscuro;if(!O||!resultadoMio(jor))return;
 O.riesgo=Math.min(.25,(O.riesgo||.07)+.015);
 if(hashS((S.club&&S.club.n)+'|escandalo|'+S.temporada+'|'+S.temp.j)%1000<O.riesgo*1000){
  vt({dir:-18,hin:-12,ves:-6});S.oscuro=null;S.escandalos=(S.escandalos||0)+1;
  const txt=t3(`Escándalo: salió a la luz lo del contratista${O.j?' y '+O.j:''}. La directiva te pide explicaciones.`,`Escândalo: veio à tona o acordo com o empresário.`,`Scandal: the deal with the agent${O.j?' and '+O.j:''} has come out. The board wants answers.`);
  if(tmp.feed)tmp.feed.unshift({txt:'🗞️ '+txt,c:'p',les:[]});
 }
};

/* ---------- 2. el ayudante opina ---------- */
const _abrirSituacionV28=abrirSituacion;
abrirSituacion=function(jor,rival,sit,c,clave){
 _abrirSituacionV28(jor,rival,sit,c,clave);
 const caja=document.getElementById('v16-sit');if(!caja||S.sinAyudante||!Array.isArray(sit.ops)||!sit.ops.length)return;
 const h=hashS(clave+'|ayu'),buena=sit.ops.findIndex(o=>o.L===1),acierta=h%10<6;
 let k=acierta?buena:-1;if(k<0){const otras=sit.ops.map((o,i)=>i).filter(i=>i!==buena);k=otras[(h>>>4)%otras.length];}
 const o=sit.ops[k];if(!o)return;
 const dest=caja.querySelector('.v16-pista')||caja.querySelector('.v25-leo')||caja.querySelector('.v24-dt')||caja.querySelector('.etq');
 const frases=[['Yo iría por','Eu iria de','I would go for'],['Para mí es','Para mim é','For me it is'],['Te lo digo de una:','Digo logo:','Straight up:']];
 const f=frases[(h>>>8)%frases.length];
 if(dest)dest.insertAdjacentHTML('afterend',`<p class="v29-ayu" style="margin:.3em 0 .6em;font-size:.9em"><b>${t3('Tu ayudante','Seu auxiliar','Your assistant')}:</b> «${t3(...f)} ${String.fromCharCode(65+k)}: ${t3(...o.t)}». <span class="mini" style="opacity:.7">${t3('Es su opinión: la decisión es tuya.','É a opinião dele: a decisão é sua.','His opinion: your call.')}</span></p>`);
 if(tmp.sit)tmp.sit.ayudante=k;
};

/* ---------- 3. pretemporada: amistosos que entrenan problemas ---------- */
const AMISTOSOS=[
 {fam:'salida',n:['Contra uno que presiona arriba','Contra um que pressiona alto','Against a high press'],d:['Entrenás la salida desde el fondo.','Treina a saída.','You train playing out from the back.']},
 {fam:'presion',n:['Contra uno que sale jugando','Contra um que sai jogando','Against a side that builds from the back'],d:['Entrenás cuándo y cómo presionar.','Treina a pressão.','You train when and how to press.']},
 {fam:'defensa',n:['Contra uno que ataca con mucha gente','Contra um que ataca com muita gente','Against a side that floods forward'],d:['Entrenás la defensa organizada.','Treina a defesa.','You train your defensive shape.']},
 {fam:'progresion',n:['Contra un bloque medio','Contra um bloco médio','Against a mid block'],d:['Entrenás cómo pasar del medio.','Treina a progressão.','You train progressing through midfield.']},
 {fam:'finalizacion',n:['Contra un equipo metido atrás','Contra um time fechado','Against a deep block'],d:['Entrenás la llegada y el remate.','Treina a finalização.','You train arriving and finishing.']},
 {fam:'transiciones',n:['Partido de ida y vuelta','Jogo de ida e volta','An end-to-end game'],d:['Entrenás qué hacer al ganar y al perder la pelota.','Treina as transições.','You train what to do when you win and lose the ball.']},
 {fam:'parada',n:['Doble turno de pelota parada','Turno duplo de bola parada','Double set-piece session'],d:['Entrenás córners, tiros libres y laterales.','Treina bola parada.','You train corners, free kicks and throw-ins.']}];
function familiaDeSit(sit){const f=sit&&ID_FAMILIA[sit.id];return f==='recuperar'||f==='perder'?'transiciones':f;}
function entrenada(fam){return !!(S.entrenado&&S.entrenado[fam]===S.temporada);}
const _irPlanteoV28=irPlanteo;
irPlanteo=function(){
 if(S.esSeleccion||S.temporada<2||S.amistososTemp===S.temporada||S.mercadoMitad===S.temporada){_irPlanteoV28();return;}
 S.amistososTemp=S.temporada;tmp.amis=[];pintarAmistosos();ir('ruleta');
};
function pintarAmistosos(){
 const el=$('#s-ruleta');if(!el)return;const sel=tmp.amis;
 el.innerHTML=`<p class="etq">${t3('PRETEMPORADA','PRÉ-TEMPORADA','PRE-SEASON')}</p><h2 class="disp">${t3('Elegí dos amistosos','Escolha dois amistosos','Pick two friendlies')}</h2>
  <p class="mini">${t3('Cada amistoso entrena una familia de problemas. En la temporada, cuando aparezca uno de esos, lo vas a leer mejor y va a pagar más.','Cada amistoso treina uma família de problemas.','Each friendly trains one family of problems. During the season, those will pay more when you read them right.')}</p>
  <div style="display:grid;gap:8px;margin:10px 0">${AMISTOSOS.map((a,i)=>{const on=sel.includes(a.fam);return `<button class="card" aria-pressed="${on}" style="${on?'border-color:var(--verde)':''}" onclick="elegirAmistoso('${a.fam}')"><b>${on?'✓ ':''}${t3(...a.n)}</b><div class="mini">${t3(...a.d)}</div></button>`;}).join('')}</div>
  <div class="acciones"><button class="btn" ${sel.length===2?'':'disabled'} onclick="confirmarAmistosos()">${t3('Jugar los amistosos','Jogar os amistosos','Play the friendlies')}</button><button class="btn sec" onclick="confirmarAmistosos(true)">${t3('Saltear','Pular','Skip')}</button></div>`;
}
function elegirAmistoso(fam){const s=tmp.amis;const i=s.indexOf(fam);if(i>=0)s.splice(i,1);else{if(s.length>=2)s.shift();s.push(fam);}pintarAmistosos();}
function confirmarAmistosos(saltear){
 if(!saltear){S.entrenado=S.entrenado||{};tmp.amis.forEach(f=>S.entrenado[f]=S.temporada);}
 _irPlanteoV28();
}
const _resolverSituacionV28=resolverSituacion;
resolverSituacion=function(sit,c,k,clave){
 const r=_resolverSituacionV28(sit,c,k,clave);const fam=familiaDeSit(sit);
 if(fam&&entrenada(fam)&&r.mult>1){r.mult=Math.round((1+(r.mult-1)*1.3)*1000)/1000;r.entrenado=true;}
 return r;
};
const _abrirSituacionV29b=abrirSituacion;
abrirSituacion=function(jor,rival,sit,c,clave){
 _abrirSituacionV29b(jor,rival,sit,c,clave);
 const fam=familiaDeSit(sit);if(!fam||!entrenada(fam))return;
 const etq=document.querySelector('#v16-sit .etq');if(etq)etq.insertAdjacentHTML('beforeend',` · <span style="color:var(--verde)">${t3('LO ENTRENASTE EN PRETEMPORADA','TREINOU NA PRÉ-TEMPORADA','TRAINED IN PRE-SEASON')}</span>`);
};

/* ---------- arte opcional (ver assets/v27/PEDIDO_ARTE.md): si el archivo existe, se usa; si no, queda el fondo liso ---------- */
const ARTE_V27={};
if(typeof Image!=='undefined')['noche-mercado','arbitro','grito','periodista','criticas','contratista','amistoso'].forEach(n=>{const i=new Image();i.onload=()=>{ARTE_V27[n]=true;};i.src='assets/v27/'+n+'.jpg';});
function fondoV27(el,n){if(!el||!ARTE_V27[n]||el.querySelector(':scope > .v27-arte'))return;el.insertAdjacentHTML('afterbegin',`<div class="v27-arte" role="img" aria-label="" style="height:clamp(120px,24vw,200px);margin:0 0 12px;border-radius:10px;background:linear-gradient(180deg,rgba(10,14,13,0) 55%,rgba(10,14,13,.65)),url(assets/v27/${n}.jpg) center 28%/cover"></div>`);}
const _pintarCierreArte=pintarCierre;
pintarCierre=function(){_pintarCierreArte();fondoV27($('#s-ruleta'),'noche-mercado');};
const _abrirTensionArte=abrirTension;
abrirTension=function(tipo,R){_abrirTensionArte(tipo,R);const m={arbitro:'arbitro',gritoGol:'grito',periodista:'periodista',criticas:'criticas',contratista:'contratista'}[tipo];fondoV27(document.querySelector('#v28-cuerpo'),m);};
const _pintarAmistososArte=pintarAmistosos;
pintarAmistosos=function(){_pintarAmistososArte();fondoV27($('#s-ruleta'),'amistoso');};
