// v34 — Entrevista con la filosofía de cada club y primer encuentro con el plantel (playtest 25–30, 63–67, 73–74).
// Entrevista: las tres preguntas van de lo general a lo específico (concepción del fútbol → pretemporada → objetivo
// que firmarías), cambian según la filosofía del club y la división, el entrevistador reacciona a cada respuesta,
// y un club grande te puede cortar la entrevista si tus dos primeras respuestas van contra su forma de pensar.
// Primer encuentro: antes de hablar elegís cómo vivir la carrera (con tus palabras o express) con la explicación
// de cómo se evalúa lo que decís; el capitán se puede cambiar y queda marcado con la C.
(function(){
const esc=s=>escapeHTML(String(s??''));
const X=(es,en,pt)=>[es,pt||es,en||es];
const h=s=>(typeof hashS==='function'?hashS(String(s)):0)>>>0;

/* ---------- entrevista ---------- */
const FILOSOFIA={
 protagonista:X('En este club creemos en tener la pelota y en atacar con muchos.','At this club we believe in keeping the ball and attacking in numbers.','Neste clube acreditamos em ter a bola e atacar com muitos.'),
 pragmatico:X('En este club valoramos el orden y saber competir cada partido.','At this club we value order and knowing how to compete every game.','Neste clube valorizamos a ordem e saber competir.'),
 intenso:X('En este club queremos un equipo que presione, que corra y que no regale nada.','At this club we want a team that presses, runs and gives nothing away.','Neste clube queremos um time que pressione e corra.'),
 cantera:X('En este club, el club son sus juveniles. Todo empieza abajo.','At this club, the club is its youth. Everything starts at the bottom.','Neste clube, o clube são seus jovens.')};
const PREFERIDO={protagonista:'formador',pragmatico:'bombero',intenso:'ganador',cantera:'formador'};
function nivel(o){return o.div<3?'formativas':o.club.niv>=4?'grande':o.club.niv>=3?'medio':'chico';}
function preguntasPara(o){
 const nv=nivel(o),nom=o.club.n;
 const q1={q:X('Empecemos por lo general. ¿Cómo concebís el fútbol?','Let us start broad. How do you see football?','Comecemos pelo geral. Como você concebe o futebol?'),
  r:[{p:'formador',t:X('Como un juego de asociaciones: el equipo se construye entrenando una idea.','As a game of combinations: a team is built by training an idea.','Como um jogo de associações: o time se constrói treinando uma ideia.'),eco:X('Le interesa cómo vas a construir.','They like how you would build.')},
     {p:'ganador',t:X('Como una competencia: cada partido se gana con lo que el rival te deja.','As a competition: each game is won with what the rival allows.','Como uma competição: cada jogo se ganha com o que o rival deixa.'),eco:X('Les gusta que hables de ganar.','They like that you talk about winning.')},
     {p:'bombero',t:X('Como un equilibrio: primero no regalar nada, después crear.','As a balance: first give nothing away, then create.','Como um equilíbrio: primeiro não dar nada, depois criar.'),eco:X('Valoran que pienses en el orden.','They value that you think about order.')}]};
 const q2={
  formativas:{q:X(`Tenés seis semanas de pretemporada con chicos de 16 y 17 años en ${nom}. ¿En qué las usás?`,`Six weeks of pre-season with 16 and 17-year-olds at ${nom}. What do you use them for?`),
   r:[{p:'formador',t:X('Principios de juego y toma de decisiones: que entiendan por qué hacen cada cosa.','Game principles and decision-making: they must understand why.')},
      {p:'ganador',t:X('Ritmo competitivo: amistosos fuertes para que aprendan a ganar.','Competitive rhythm: tough friendlies so they learn to win.')},
      {p:'bombero',t:X('Base física y orden sin pelota: sin eso no hay idea que aguante.','Physical base and shape without the ball: no idea survives without it.')}]},
  grande:{q:X(`Seis semanas y un plantel caro. En ${nom} lo que no se trabaja en pretemporada se paga en octubre. ¿Qué priorizás?`,`Six weeks and an expensive squad. At ${nom} what is not worked on in pre-season is paid for in October. Your priority?`),
   r:[{p:'formador',t:X('Instalar la idea de juego, aunque tarde en verse: después dura años.','Install the game idea, even if it takes time: then it lasts for years.')},
      {p:'ganador',t:X('Llegar a la primera fecha en ritmo de competencia: el club no espera.','Arrive at matchday one at full competitive pace: the club does not wait.')},
      {p:'bombero',t:X('Que el equipo no reciba goles tontos: con este plantel, arriba aparece solo.','Stop the silly goals: with this squad, goals up front come on their own.')}]},
  medio:{q:X(`${nom} tiene un plantel corto y el presupuesto justo. ¿Cómo armás la pretemporada?`,`${nom} has a thin squad and a tight budget. How do you plan pre-season?`),
   r:[{p:'formador',t:X('Subo juveniles a entrenar con el plantel: necesito más jugadores que entiendan la idea.','I bring academy kids up to train: I need more players who get the idea.')},
      {p:'ganador',t:X('Identifico los cinco partidos que se pueden ganar y preparo el equipo para esos.','I pick the five games we can win and prepare the team for those.')},
      {p:'bombero',t:X('Cuido las cargas: con pocos jugadores, una lesión te arruina el año.','I manage the workload: with few players, one injury ruins the year.')}]},
  chico:{q:X(`En ${nom} se entrena en una cancha prestada y el plantel trabaja de otra cosa. ¿Qué hacés con eso?`,`At ${nom} you train on a borrowed pitch and the players have day jobs. What do you do with that?`),
   r:[{p:'formador',t:X('Pocas ideas y muy claras: tres conceptos bien aprendidos valen más que diez.','Few, very clear ideas: three concepts learned well beat ten.')},
      {p:'ganador',t:X('Convierto cada entrenamiento en una competencia: acá se juega por algo.','I turn every session into a competition: here you play for something.')},
      {p:'bombero',t:X('Orden y pelota parada: es lo que se entrena con poco tiempo y gana puntos.','Shape and set pieces: what you can train with little time and still win points.')}]}}[nv];
 const q3={q:X(`Última de las rápidas. ¿Qué objetivo firmarías hoy con ${nom}?`,`Last quick one. What target would you sign today with ${nom}?`),
  r:[{p:'formador',c:'cantera',t:nv==='formativas'?X('Que al final del año tres chicos entrenen con la Primera.','By the end of the year, three kids training with the first team.'):X('Que dos jugadores de la casa terminen el año como titulares.','Two home-grown players finishing the year as starters.')},
     {p:'ganador',c:'resultados',t:nv==='grande'?X('Pelear el título desde la primera fecha.','Fight for the title from matchday one.'):nv==='formativas'?X('Ganar el torneo de la categoría.','Win the age-group league.'):X('Terminar en la mitad de arriba de la tabla.','Finish in the top half of the table.')},
     {p:'bombero',c:'proceso',t:X('Un equipo reconocible en doce meses, aunque cueste al principio.','A recognisable team within twelve months, even if it is hard at first.')}]};
 return [q1,q2,q3];
}
const PREGUNTAS_BASE=PREGUNTAS_DT.slice();
function cargarPreguntas(o){const P=preguntasPara(o);PREGUNTAS_DT.splice(0,PREGUNTAS_DT.length,...P);}
function reaccion(o,k,n){
 const adn=adnClub(o.club).id,pref=PREFERIDO[adn],r=PREGUNTAS_DT[n].r[k],E=(window.entrevistadorV30?entrevistadorV30(o):{nom:t3('El presidente','O presidente','The chairman')}).nom.split(' ')[0];
 if(r.p===pref)return {ok:true,txt:t3(`${E} asiente y anota algo. ${r.eco?t3(...r.eco):''}`,`${E} concorda e anota algo.`,`${E} nods and writes something down. ${r.eco?t3(...r.eco):''}`)};
 return {ok:false,txt:t3(`Se miran entre ellos. No era lo que esperaban en un club ${t3(...ADN_TIPOS[adn].n).toLowerCase()}.`,`Eles se olham. Não era o que esperavam.`,`They glance at each other. Not what a ${t3(...ADN_TIPOS[adn].n).toLowerCase()} club expected.`)};
}
function cortarEntrevista(o){
 S.rechazos=S.rechazos||[];S.rechazos.push({club:o.club.n,motivo:'entrevista',t:S.temporada||0,idea:null});
 S.candidatura=null;
 const E=window.entrevistadorV30?entrevistadorV30(o).nom:t3('El presidente','O presidente','The chairman');
 const rec=CLUBES.filter(c=>c.p===o.club.p&&c.niv<o.club.niv&&c.niv>=o.club.niv-2&&!S.ofertas.some(x=>x.club.n===c.n));
 const c=rec.length?rec[h(o.club.n+'|corte')%rec.length]:null;
 if(c)S.ofertas.push({club:c,div:c.niv<=2?3:o.div,recomendado:o.club.n,txt:{es:`Te cortaron la entrevista en ${o.club.n}, pero ${E} le pasó tu nombre a ${c.n}: "piensa distinto a nosotros, pero tiene ideas".`,pt:`${o.club.n} recomendou você ao ${c.n}.`,en:`${o.club.n} cut your interview short, but passed your name to ${c.n}.`}});
 $('#s-ofertas').innerHTML=`<div class="v34-corte"><p class="etq">${t3('ENTREVISTA','ENTREVISTA','INTERVIEW')} · ${esc(o.club.n)}</p>
  <h2 class="disp">${t3('Te frenan acá.','Param você aqui.','They stop you here.')}</h2>
  <blockquote class="v14-pregunta">${t3(`“${esc(nombreDT34())}, te agradecemos, pero no coincide con nuestra forma de pensar. Acá buscamos otro perfil.”`,`“Obrigado, mas não combina com nossa forma de pensar.”`,`“${esc(nombreDT34())}, thank you, but it does not match how we think. We are looking for a different profile.”`)}</blockquote>
  <p class="v14-nota">${t3(`${esc(o.club.n)} es un club ${t3(...ADN_TIPOS[adnClub(o.club).id].n).toLowerCase()}: ${t3(...ADN_TIPOS[adnClub(o.club).id].d)} Tus dos primeras respuestas fueron por otro lado.`,`Suas respostas foram por outro lado.`,`${esc(o.club.n)} is a ${t3(...ADN_TIPOS[adnClub(o.club).id].n).toLowerCase()} club. Your first two answers went another way.`)}</p>
  ${c?`<div class="alerta"><b>${t3('Te dejan una puerta abierta.','Deixam uma porta aberta.','They leave a door open.')}</b> ${t3(`Le pasaron tu nombre a ${esc(c.n)}. Lo vas a ver entre las vacantes.`,`Passaram seu nome ao ${esc(c.n)}.`,`They passed your name to ${esc(c.n)}. You will find it among the vacancies.`)}</div>`:''}
  <div class="acciones"><button class="btn" onclick="pintarOfertas()">${t3('Ver las otras vacantes','Ver as outras vagas','See the other vacancies')}</button></div></div>`;
 ir('ofertas');
 try{if(typeof sonar==='function')sonar('uy');}catch(e){}
}
function nombreDT34(){return (S.nombre||'').trim()||t3('profe','professor','coach');}
if(typeof entrevistaDT==='function'){
 const _ent=entrevistaDT;
 entrevistaDT=function(){
  const c=S.candidatura,o=c&&S.ofertas[c.i];
  if(!o)return _ent.apply(this,arguments);
  cargarPreguntas(o);
  const n=c.resp.length;
  // corte anticipado: club grande y las dos primeras respuestas contra su filosofía
  if(n===2&&o.club.niv>=4&&!c.v34sigue){
   const pref=PREFERIDO[adnClub(o.club).id];
   if(c.resp.every((k,i)=>PREGUNTAS_DT[i].r[k].p!==pref)){cortarEntrevista(o);return;}
  }
  const r=_ent.apply(this,arguments);
  try{
   const root=document.getElementById('s-ofertas'),q=root&&root.querySelector('blockquote.v14-pregunta');
   if(q&&n<3){
    q.innerHTML=`<small class="v34-filo">${t3(...FILOSOFIA[adnClub(o.club).id])}</small>${n===0?esc(nombreDT34())+', '+(t=>t.charAt(0).toLowerCase()+t.slice(1))(t3(...PREGUNTAS_DT[n].q)):t3(...PREGUNTAS_DT[n].q)}`;
    root.querySelectorAll('.v14-respuestas .card b').forEach((b,k)=>{const x=PREGUNTAS_DT[n].r[k];if(x)b.textContent=t3(...x.t);});
   }
   if(q&&n>0&&n<=3){const rx=reaccion(o,c.resp[n-1],n-1);q.insertAdjacentHTML('beforebegin',`<p class="v34-reaccion ${rx.ok?'ok':'mal'}">${esc(rx.txt)}</p>`);}
  }catch(e){}
  return r;
 };
}
// fuera de una candidatura las preguntas vuelven a las originales (por si otra pantalla las lee)
if(typeof pintarOfertas==='function'){const _po=pintarOfertas;pintarOfertas=function(){PREGUNTAS_DT.splice(0,PREGUNTAS_DT.length,...PREGUNTAS_BASE);return _po.apply(this,arguments);};}

/* ---------- primer encuentro: cómo vivís la carrera ---------- */
const PRESENTACIONES_EXPRESS=[
 {t:X('Vengo a trabajar con ustedes, no a mandarlos. Cuando recuperemos la pelota, el primer pase va al costado. Si alguno pierde la marca, avisa y otro lo cubre.','I am here to work with you, not to boss you. When we win the ball back, the first pass goes wide. If someone loses his man, he shouts and another covers.'),d:X('Tarea concreta y grupo: suma comprensión y confianza.','Concrete task and group: understanding and trust go up.')},
 {t:X('Acá juega el que mejor entrena, se llame como se llame. Quiero un equipo que corra para el de al lado.','Whoever trains best plays here, whatever his name. I want a team that runs for the man next to him.'),d:X('Habla del grupo: suma confianza. No da una tarea.','Talks about the group: trust goes up. No concrete task.')},
 {t:X('El que no esté dispuesto a dejar todo, que levante la mano ahora y se vaya.','Whoever is not ready to give everything, raise your hand now and leave.'),d:X('Suena a amenaza: baja la confianza.','Sounds like a threat: trust goes down.')}];
function elegirModo34(m){
 S.modoVoz=m;
 if(m==='express'){S.ritmoPartidos=S.ritmoPartidos||'esencial';}
 document.body.classList.toggle('v34-express',m==='express');
 presentacionPlantel();
}
window.elegirModo34=elegirModo34;
window.usarPresentacion34=function(i){const P=tmp.pres;if(!P)return;P.texto=t3(...PRESENTACIONES_EXPRESS[i].t);P.paso=1;presentacionPlantel();};
if(typeof presentacionPlantel==='function'){
 const _pp=presentacionPlantel;
 presentacionPlantel=function(){
  const P=tmp.pres||(tmp.pres={paso:0,texto:''});
  if(P.paso===0&&!S.modoVoz){
   $('#s-club').innerHTML=escenaPlantel(`<p class="etq">${t3('PRIMER ENCUENTRO','PRIMEIRO ENCONTRO','FIRST MEETING')} · ${esc(S.club.n)}</p>
    <h2 class="disp">${t3('Antes de hablarles: ¿cómo querés vivir tu carrera?','Antes de falar: como quer viver sua carreira?','Before you speak: how do you want to live your career?')}</h2>
    <p>${t3('En este juego, lo que decís cuenta. Lo vas a usar en esta presentación, en las arengas, en el entretiempo y con la prensa.','Neste jogo, o que você diz conta.','In this game, what you say counts: here, in team talks, at half-time and with the press.')}</p>
    <div class="v34-modos">
     <button class="card v34-modo" onclick="elegirModo34('hablar')"><b>🎙️ ${t3('Con tus palabras','Com suas palavras','In your own words')}</b><span>${t3('Escribís o dictás lo que le decís al plantel. El juego lee lo que dijiste y el vestuario reacciona.','Você escreve ou dita.','You type or dictate what you say. The game reads it and the dressing room reacts.')}</span><small>${t3('Más inmersivo. Recomendado.','Mais imersivo.','More immersive. Recommended.')}</small></button>
     <button class="card v34-modo" onclick="elegirModo34('express')"><b>⚡ ${t3('Express','Express','Express')}</b><span>${t3('Elegís entre frases armadas. Mismo efecto en el vestuario, más rápido.','Escolhe frases prontas.','You pick ready-made lines. Same effect on the squad, faster.')}</span><small>${t3('Para partidas cortas o en el celular.','Para partidas curtas.','For short sessions or on the phone.')}</small></button>
    </div>
    <details class="v14-guia" open><summary>${t3('Cómo se evalúa lo que decís','Como se avalia o que você diz','How what you say is judged')}</summary>
     <ul><li>${t3('Si das una <b>tarea concreta</b> (qué hacer, cuándo y dónde): sube la comprensión de tu idea.','Tarefa concreta: sobe a compreensão.','A <b>concrete task</b> (what, when, where): understanding goes up.')}</li>
      <li>${t3('Si hablás del <b>grupo</b>: sube la confianza.','Falar do grupo: sobe a confiança.','Talking about the <b>group</b>: trust goes up.')}</li>
      <li>${t3('Si <b>amenazás</b>: baja la confianza.','Ameaçar: cai a confiança.','A <b>threat</b>: trust goes down.')}</li>
      <li>${t3('No importa la ortografía ni la voz: se leen las ideas. Lo podés cambiar después.','Não importa a ortografia.','Spelling and voice do not matter: ideas are read. You can change this later.')}</li></ul></details>`);
   ir('club');return;
  }
  if(P.paso===0&&S.modoVoz==='express'){
   $('#s-club').innerHTML=escenaPlantel(`<p class="etq">${t3('PRIMER ENCUENTRO','PRIMEIRO ENCONTRO','FIRST MEETING')} · ${esc(S.club.n)}</p><h2 class="disp">${t3('Ahora te escucha el plantel.','Agora o grupo escuta você.','Now the squad is listening.')}</h2>
    <p>${t3('Elegí cómo te presentás.','Escolha como se apresenta.','Choose how you introduce yourself.')}</p>
    <div class="v14-respuestas">${PRESENTACIONES_EXPRESS.map((x,i)=>`<button class="card" onclick="usarPresentacion34(${i})"><span class="letra-orden">${'ABC'[i]}</span><b>“${t3(...x.t)}”</b><small class="v34-efecto">${t3(...x.d)}</small></button>`).join('')}</div>
    <div class="acciones"><button class="btn sec" onclick="S.modoVoz=null;presentacionPlantel()">${t3('Cambiar a hablar con mis palabras','Mudar para minhas palavras','Switch to my own words')}</button></div>`);
   ir('club');return;
  }
  const r=_pp.apply(this,arguments);
  try{
   if(P.paso===1){
    const etq=[...document.querySelectorAll('#s-club p.etq')].find(e=>/CAPIT|CAPTAIN/.test(e.textContent));
    if(etq&&!document.getElementById('v34-cap'))etq.insertAdjacentHTML('afterend',`<p id="v34-cap" class="v34-cap">${S.capitanNom?t3(`Elegiste a ${esc(S.capitanNom)} como capitán.`,`Você escolheu ${esc(S.capitanNom)}.`,`You chose ${esc(S.capitanNom)} as captain.`):t3('Es tu capitán de entrada: el más grande del grupo. ¿Preferís otro?','É seu capitão. Prefere outro?','He is your captain to start: the senior player. Prefer someone else?')} <button class="btn sec chico" onclick="elegirCapitan34()">${t3('Elegir otro capitán','Escolher outro capitão','Pick another captain')}</button></p>`);
   }
  }catch(e){}
  return r;
 };
}
/* ---------- capitán elegible y marcado ---------- */
if(typeof capitanDe==='function'){
 const _cap=capitanDe;
 capitanDe=function(){const n=S.capitanNom&&S.plantel&&S.plantel.find(j=>j.nom===S.capitanNom);return n||_cap.apply(this,arguments);};
}
window.elegirCapitan34=function(){
 const cand=S.plantel.slice().sort((a,b)=>(b.rt+b.ed*.6)-(a.rt+a.ed*.6)).slice(0,6);
 const caja=document.getElementById('v34-cap');if(!caja)return;
 caja.innerHTML=`<b>${t3('¿Quién lleva la cinta?','Quem usa a braçadeira?','Who wears the armband?')}</b><span class="v34-capis">${cand.map(j=>`<button class="pill" onclick="ponerCapitan34(${JSON.stringify(j.nom).replace(/"/g,'&quot;')})">${esc(j.nom)} · ${j.ed} ${T('anios')} · ${typeof posTxt==='function'?posTxt(j):''}</button>`).join('')}</span><small>${t3('Elegir a un joven sobre el referente tiene costo: el mayor lo siente.','Escolher um jovem tem custo.','Picking a youngster over the senior has a cost: the veteran feels it.')}</small>`;
};
window.ponerCapitan34=function(nom){
 const antes=capitanDe();S.capitanNom=nom;const j=capitanDe();
 if(antes&&j&&antes.nom!==j.nom&&typeof vinculoJugador==='function'){const v=vinculoJugador(antes);v.confianza=clamp(v.confianza-6,0,100);const w=vinculoJugador(j);w.confianza=clamp(w.confianza+5,0,100);}
 presentacionPlantel();
 const c=document.getElementById('v34-cap');if(c)c.insertAdjacentHTML('beforeend',`<small class="v34-efecto">${t3(`La cinta es de ${esc(nom)}. ${antes&&antes.nom!==nom?esc(antes.nom)+' −6 confianza; '+esc(nom)+' +5.':''}`,`A braçadeira é de ${esc(nom)}.`,`The armband goes to ${esc(nom)}.`)}</small>`);
};
// la C en el plantel: se marca al capitán en cualquier lista del plantel
function marcarCapitan(){
 try{const cap=S.club&&S.plantel&&capitanDe();if(!cap)return;const root=document.getElementById('s-plantel');if(!root)return;
  root.querySelectorAll('.v34-c').forEach(x=>x.remove());
  const nodos=[...root.querySelectorAll('b,strong,.nom,span')].filter(e=>e.childElementCount===0&&e.textContent.trim()===cap.nom);
  nodos.slice(0,3).forEach(e=>e.insertAdjacentHTML('afterend',`<span class="v34-c" title="${t3('Capitán','Capitão','Captain')}">C</span>`));
 }catch(e){}
}
if(typeof pintarPlantel==='function'){const _pl=pintarPlantel;pintarPlantel=function(){const r=_pl.apply(this,arguments);marcarCapitan();return r;};}

/* ---------- express: sin cajas de texto obligatorias ---------- */
try{if(S&&S.modoVoz==='express')document.body.classList.add('v34-express');}catch(e){}

const css=`
.v34-filo{display:block;font-size:.62em;letter-spacing:.02em;opacity:.8;margin-bottom:.45em;font-style:normal}
.v34-reaccion{margin:.2em 0 .6em;font-size:.92em;padding:.45em .7em;border-left:3px solid;animation:v31fade .5s both}
.v34-reaccion.ok{border-color:#59c27a}.v34-reaccion.mal{border-color:#e8604c}
.v34-modos{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;margin:1em 0}
.v34-modo{display:flex;flex-direction:column;gap:.4em;text-align:left;padding:1.1em}
.v34-modo b{font-size:1.15em}.v34-modo small{opacity:.75}
.v34-efecto{display:block;margin-top:.35em;opacity:.8;font-size:.85em}
.v34-cap{display:flex;flex-wrap:wrap;gap:.5em;align-items:center;font-size:.92em}
.v34-capis{display:flex;flex-wrap:wrap;gap:6px;width:100%}
.v34-c{display:inline-grid;place-items:center;width:1.25em;height:1.25em;margin-left:.35em;border-radius:50%;background:var(--ambar,#e9c84a);color:#111;font-weight:900;font-size:.72em;vertical-align:middle}
.btn.chico{padding:.35em .7em;font-size:.85em}
`;
try{if(typeof document!=='undefined'&&document.createElement){const st=document.createElement('style');st.textContent=css;const pa=document.head||document.documentElement;if(pa&&pa.appendChild)pa.appendChild(st);}}catch(e){}
})();
