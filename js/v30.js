// v30 — Correcciones del playtest del 1/12/2026 (iPad, v27, Barcelona Quinta).
//  1. Dictado que no se corta en las pausas, se puede reanudar y muestra que está grabando.
//  2. Entrevista con nombre y cara: quién te entrevista, preguntas con tu nombre, guía y cómo se evalúa la respuesta abierta.
//  3. Firma: "Rechazar y ver otros clubes" en vez de volver a la entrevista; si te dicen que no, te recomiendan otro club.
//  4. Colores reales de los clubes en las pizarras y las jugadas (blaugrana, no verde).
//  5. El resultado de cada problema se ve grande y en el centro.
//  6. Barra de la temporada explicada: cuaderno, ayudante, postura, sonido.
//  7. Momentos de tensión con contexto y con la reacción del grupo.
//  8. Previa: cómo leer el mapa de zonas, qué es el truco, qué ganás y qué perdés con cada orden.
//  9. Mitad de temporada: primero el balance, después el parte físico; mercado más claro.
// 10. Fin de temporada: comunicado oficial del club y notas del año.
(function(){
const T3=(a,b,c)=>[a,b,c];
const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'');
const h=s=>(typeof hashS==='function'?hashS(String(s)):0)>>>0||String(s).split('').reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);

/* ---------- estilos ---------- */
const css=`
.v30-rec{background:#c0392b!important;color:#fff!important;border-color:#c0392b!important;animation:v30pulso 1.2s ease-in-out infinite}
@keyframes v30pulso{0%,100%{box-shadow:0 0 0 0 #c0392b88}50%{box-shadow:0 0 0 8px #c0392b00}}
textarea.v30-grabando{outline:2px solid #c0392b;outline-offset:2px}
.v30-voz{font-size:.86em;margin:.35em 0 0;opacity:.92}
.v30-voz b{color:#e8604c}
.v30-entrevistador{display:flex;gap:10px;align-items:center;margin:.2em 0 .6em}
.v30-entrevistador .av{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font-weight:800;background:var(--c1,#333);color:#fff;border:2px solid var(--c2,#999);flex:none}
.v30-entrevistador small{display:block;opacity:.75}
.v30-guia{border:1px dashed currentColor;border-radius:10px;padding:.7em .8em;margin:.6em 0;font-size:.92em}
.v30-guia .pills{margin-top:.4em}
.v30-eval{margin:.4em 0 0;font-size:.9em}
.v30-eval .ok{color:#59c27a}.v30-eval .mal{color:#e8604c}
.v30-sello{display:block;margin:.4em auto .8em;text-align:center;font:800 1.5em/1.1 var(--disp,inherit);letter-spacing:.06em;text-transform:uppercase;color:#fff;padding:.5em .9em;border-radius:10px;background:linear-gradient(110deg,var(--c1,#12406E),var(--c2,#A50044));box-shadow:0 8px 30px #0008;animation:v30sello .9s cubic-bezier(.2,1.6,.4,1) both}
.v30-sello small{display:block;font-size:.5em;letter-spacing:.12em;opacity:.9;font-weight:700}
@keyframes v30sello{0%{transform:scale(2.4) rotate(-8deg);opacity:0}100%{transform:scale(1) rotate(-1.5deg);opacity:1}}
.v30-ayuda{font-size:.82em;opacity:.85;margin:.25em 0 0;line-height:1.35}
.v30-escala{display:flex;justify-content:space-between;gap:8px;font-size:.78em;opacity:.8;margin-top:4px}
.v30-veredicto-grande{text-align:center;font:900 2.1em/1 var(--disp,inherit);letter-spacing:.04em;padding:.35em .2em;border-radius:12px;margin:0 0 .6em;animation:v30sello .7s cubic-bezier(.2,1.5,.4,1) both}
.v30-veredicto-grande.ok{background:#1f7a46;color:#fff}.v30-veredicto-grande.mal{background:#8e2a20;color:#fff}.v30-veredicto-grande.med{background:#8a6a12;color:#fff}
.v30-veredicto-grande small{display:block;font-size:.38em;letter-spacing:.1em;margin-top:.35em;font-weight:700;opacity:.95}
#v28-ten .card{padding:.55em .75em;min-height:0}
#v28-ten .card b{font-size:.95em}
.v30-contexto{font-size:.92em;opacity:.9;margin:.2em 0 .5em}
.v30-reaccion{margin-top:8px;padding:.55em .7em;border-left:3px solid var(--ambar,#e9c84a);font-size:.95em;animation:v30entra .5s ease both}
@keyframes v30entra{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.v30-explica{border:1px solid #ffffff2e;border-radius:10px;padding:.6em .8em;margin:.5em 0 .8em;font-size:.9em;background:#ffffff08}
.v30-explica b{display:block;margin-bottom:.2em}
.v30-explica ul{margin:.3em 0 0 1.1em;padding:0}
.pv-ops .card .v30-gana,.pv-ops .card .v30-pierde{display:block;font-size:.88em;margin-top:.3em}
.v30-gana{color:#59c27a}.v30-pierde{color:#e8604c}
.marcador-editorial{margin-top:clamp(8px,4vh,40px)!important}
.banner-club{max-height:var(--v30-banner,none)}
body.v30-fino .banner-club{--v30-banner:96px;overflow:hidden}
body.v30-fino .banner-club img{max-height:96px;object-fit:cover}
.v30-comunicado{border-radius:12px;padding:1em 1.1em;margin:0 0 1em;background:#f6f3ea;color:#1a1a1a;border-top:8px solid var(--c1,#333);box-shadow:0 8px 24px #0006}
.v30-comunicado .cab{display:flex;gap:10px;align-items:center;border-bottom:2px solid var(--c2,#999);padding-bottom:.5em;margin-bottom:.6em}
.v30-comunicado .cab small{display:block;letter-spacing:.12em;font-weight:800;font-size:.72em;opacity:.7}
.v30-comunicado p{margin:.4em 0;line-height:1.45}
.v30-comunicado .firma{font-style:italic;text-align:right;opacity:.8}
.v30-notas{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin:.8em 0}
.v30-notas div{background:#fff;border-radius:8px;padding:.5em;text-align:center;border:1px solid #0001}
.v30-notas b{display:block;font-size:1.7em;font-weight:900}
.v30-notas span{font-size:.78em;opacity:.75}
.v30-notas .final{background:var(--c1,#333);color:#fff}
.v30-parada-balance{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin:.6em 0}
.v30-parada-balance div{border:1px solid #ffffff2e;border-radius:10px;padding:.55em .7em}
.v30-parada-balance b{display:block;font-size:1.35em}
.v30-mercado-btn{font-size:1.05em;padding:.8em 1.2em}
.ritmo-carrera{border:2px solid var(--ambar,#e9c84a);border-radius:12px;padding:.8em;margin-top:1em}
.ritmo-carrera label{font-weight:800;font-size:1.05em}
`;
try{if(typeof document!=='undefined'&&document.createElement){const st=document.createElement('style');st.id='v30-css';st.textContent=css;const pa=document.head||document.documentElement;if(pa&&pa.appendChild)pa.appendChild(st);}}catch(e){}

/* ---------- 1. dictado ---------- */
// iPad: el dictado de una sola frase se cortaba a los dos segundos y una segunda instancia no arrancaba.
// Ahora es continuo, se reinicia solo después de cada pausa, el botón alterna grabar/detener y el texto aparece mientras hablás.
const D={r:null,id:null,btn:null,quiere:false,base:'',reinicios:[],vioTexto:false,alEscribir:null,status:null,reloj:null};
const esIOS=()=>typeof navigator!=='undefined'&&(/iP(ad|hone|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1));
function textoVoz(){return esIOS()?t3('Si no aparece el texto, tocá el cuadro y usá el 🎤 del teclado del iPad: siempre funciona.','Se o texto não aparecer, toque na caixa e use o 🎤 do teclado.','If no text appears, tap the box and use the keyboard 🎤.'):t3('Si no aparece el texto, también podés escribir.','Se o texto não aparecer, pode escrever.','If no text appears, you can type.');}
function estadoVoz(html){
 let s=D.status;if(!s||!s.isConnected){const el=document.getElementById(D.id);if(!el)return;s=el.parentElement.querySelector('.v30-voz');if(!s){s=document.createElement('p');s.className='v30-voz';s.setAttribute('role','status');(D.btn&&D.btn.isConnected?D.btn:el).insertAdjacentElement('afterend',s);}D.status=s;}
 s.innerHTML=html;
}
function pintarBoton(on){
 const b=D.btn;if(!b||!b.isConnected)return;
 if(!b.dataset.v30txt)b.dataset.v30txt=b.innerHTML;
 b.classList.toggle('v30-rec',on);b.setAttribute('aria-pressed',String(on));
 b.innerHTML=on?'■ '+t3('Detener · grabando','Parar · gravando','Stop · recording'):b.dataset.v30txt;
 const el=document.getElementById(D.id);if(el)el.classList.toggle('v30-grabando',on);
}
function unir(partes){const out=[];partes.forEach(t=>{const a=t.trim();if(!a)return;const u=out[out.length-1];if(u&&a.toLowerCase().startsWith(u.toLowerCase()))out[out.length-1]=a;else if(!(u&&u.toLowerCase().endsWith(a.toLowerCase())))out.push(a);});return out.join(' ');}
function lanzarVoz(){
 const M=motorDictado();if(!M){pararVoz();return;}
 const r=new M();D.r=r;
 r.lang={es:'es-UY',pt:'pt-BR',en:'en-US'}[typeof IDIOMA!=='undefined'?IDIOMA:'es']||'es-UY';r.continuous=true;r.interimResults=true;r.maxAlternatives=1;
 r.onresult=e=>{
  if(D.r!==r)return;const el=document.getElementById(D.id);if(!el)return;
  const partes=[];for(let i=0;i<e.results.length;i++)partes.push(e.results[i][0].transcript);
  const dicho=unir(partes);if(!dicho)return;
  D.vioTexto=true;el.value=(D.base+' '+dicho).trim().slice(0,el.maxLength>0?el.maxLength:1800);
  el.dispatchEvent(new Event('input',{bubbles:true}));if(D.alEscribir)D.alEscribir(el.value);
  estadoVoz(`<b>● ${t3('Grabando','Gravando','Recording')}</b> · ${t3('las pausas no cortan. Tocá Detener cuando termines.','as pausas não cortam. Toque Parar ao terminar.','pauses do not stop it. Press Stop when done.')}`);
 };
 r.onerror=e=>{
  if(D.r!==r)return;
  if(e.error==='not-allowed'||e.error==='service-not-allowed'||e.error==='audio-capture'){D.quiere=false;estadoVoz(t3('El micrófono no está habilitado para el juego. ','Microfone não habilitado. ','Microphone not allowed. ')+textoVoz());}
 };
 r.onend=()=>{
  if(D.r!==r)return;
  const el=document.getElementById(D.id);if(el)D.base=el.value.trim();
  if(!D.quiere||!el){pararVoz();return;}
  const ahora=Date.now();D.reinicios=D.reinicios.filter(t=>ahora-t<4000);D.reinicios.push(ahora);
  if(D.reinicios.length>4){pararVoz();estadoVoz(t3('El dictado se cortó varias veces. Tocá Dictar para seguir. ','O ditado caiu várias vezes. Toque Ditar para seguir. ','Dictation kept stopping. Tap Dictate to continue. ')+textoVoz());return;}
  setTimeout(()=>{if(D.quiere&&D.r===r){try{lanzarVoz();}catch(err){pararVoz();estadoVoz(t3('Tocá Dictar de nuevo para seguir. ','Toque Ditar de novo. ','Tap Dictate again. ')+textoVoz());}}},200);
 };
 r.start();
}
function pararVoz(){
 D.quiere=false;clearTimeout(D.reloj);const r=D.r;D.r=null;
 if(r){try{r.stop();}catch(e){try{r.abort();}catch(e2){}}}
 pintarBoton(false);
 if(D.status&&D.status.isConnected&&/Grabando|Gravando|Recording|Escuchando|Ouvindo|Listening/.test(D.status.textContent))estadoVoz(t3('Listo. Revisá el texto antes de seguir.','Pronto. Revise o texto.','Done. Review the text.'));
}
function arrancarVoz(id,btn,alEscribir){
 if(D.quiere&&D.id===id){pararVoz();return;}
 pararVoz();
 const el=document.getElementById(id);if(!el||!motorDictado())return;
 Object.assign(D,{id,btn,quiere:true,base:el.value.trim(),reinicios:[],vioTexto:false,alEscribir:alEscribir||null,status:null});
 pintarBoton(true);
 estadoVoz(`<b>● ${t3('Escuchando','Ouvindo','Listening')}</b> · ${t3('hablá tranquilo, el texto va apareciendo.','fale com calma, o texto vai aparecendo.','speak calmly, the text appears as you go.')}`);
 try{lanzarVoz();}catch(e){pararVoz();estadoVoz(t3('El dictado no arrancó. ','O ditado não começou. ','Dictation did not start. ')+textoVoz());return;}
 D.reloj=setTimeout(()=>{if(D.quiere&&!D.vioTexto)estadoVoz(`<b>● ${t3('Grabando','Gravando','Recording')}</b> · ${t3('todavía no llegó texto. ','ainda não chegou texto. ','no text yet. ')}${textoVoz()}`);},6000);
}
if(typeof dictarEn==='function'){
 dictarEn=function(id,btn){arrancarVoz(id,btn);};
}
if(typeof dictarDiscurso==='function'){
 dictarDiscurso=function(ctx){arrancarVoz('discurso-libre',document.getElementById('dictar-discurso'),v=>guardarBorradorDiscurso(ctx,v));};
 detenerDictado=function(){if(D.quiere)pararVoz();};
}
if(typeof ir==='function'){const _ir=ir;ir=function(p){if(D.quiere)pararVoz();return _ir.apply(this,arguments);};}
window.pararDictadoV30=pararVoz;

/* ---------- 2. entrevista ---------- */
const NOMBRES_DIR={
 'España':[['Jordi','Josep','Xavier','Marc','Oriol','Albert'],['Puigdemunt','Roca','Ferrer','Vilaró','Soler','Casals']],
 'Uruguay':[['Gustavo','Washington','Ruben','Néstor','Daniel','Álvaro'],['Pereyra','Silveira','Olivera','Techera','Barrios','Viera']],
 'Argentina':[['Horacio','Claudio','Marcelo','Gustavo','Rubén','Sergio'],['Ferraro','Pellegrini','Domínguez','Ledesma','Bustos','Aguirre']],
 'Brasil':[['Ricardo','Marcelo','Paulo','Rogério','Anderson','Luiz'],['Albuquerque','Pimentel','Siqueira','Moraes','Teixeira','Castro']],
 'Inglaterra':[['Graham','Stuart','Neil','Martin','Gary','Ian'],['Whitmore','Ashby','Calloway','Pryce','Hollins','Booth']],
 'Italia':[['Giancarlo','Massimo','Roberto','Stefano','Paolo','Luca'],['Ferretti','Bellandi','Carraro','Mancuso','Pellegatti','Rinaldi']],
 'Alemania':[['Jürgen','Matthias','Stefan','Ralf','Thomas','Uwe'],['Hartmann','Kessler','Brandt','Vogel','Lindner','Krämer']],
 'Francia':[['Philippe','Laurent','Didier','Olivier','Patrice','Stéphane'],['Moreau','Lefèvre','Garnier','Chevalier','Rousseau','Marchand']],
 'Estados Unidos':[['Brian','Kevin','Mark','Chris','Jason','Tom'],['Whitaker','Donnelly','Harper','Sullivan','Brooks','Keller']],
 'Arabia Saudita':[['Fahad','Abdullah','Saud','Majed','Turki','Nasser'],['Al-Harthi','Al-Qahtani','Al-Otaibi','Al-Shehri','Al-Mutairi','Al-Zahrani']]};
function entrevistador(o){
 const N=NOMBRES_DIR[o.club.p]||NOMBRES_DIR['Uruguay'],k=h(o.club.n+'|dir');
 const nom=N[0][k%N[0].length]+' '+N[1][(k>>4)%N[1].length];
 const cargo=o.div<3?t3('coordinador de formativas','coordenador da base','academy director'):o.club.niv>=4?t3('director deportivo','diretor esportivo','sporting director'):t3('presidente','presidente','chairman');
 return {nom,cargo,ini:nom.split(' ').map(x=>x[0]).join('')};
}
window.entrevistadorV30=entrevistador;
function nombreDT(){return (S.nombre||'').trim()||t3('profe','professor','coach');}
function contextoDiv(o){return o.div<3?t3('en formativas el funcionamiento importa más que el resultado','na base o funcionamento importa mais que o resultado','in the academy how you play matters more than results'):o.club.niv>=4?t3('acá la tribuna no tiene paciencia','aqui a torcida não tem paciência','the stands here have no patience'):t3('acá cada punto vale oro','aqui cada ponto vale ouro','every point counts here');}
const GUIA_PORQUE={
 protagonista:[T3('Quiero que mis equipos tengan la pelota y ataquen con muchos.','Quero que meus times tenham a bola.','I want my teams to keep the ball and attack in numbers.'),T3('Salimos jugando desde el arquero, con paciencia y valentía.','Saímos jogando desde o goleiro.','We play out from the keeper, patient and brave.')],
 pragmatico:[T3('Primero ordeno la defensa: un equipo que no recibe goles compite siempre.','Primeiro organizo a defesa.','First I organise the defence: a team that does not concede always competes.'),T3('Sé cerrar partidos y salir rápido de contra.','Sei fechar jogos e sair rápido.','I know how to close games and break fast.')],
 intenso:[T3('Mis equipos presionan arriba y corren los noventa minutos.','Meus times pressionam alto.','My teams press high and run for ninety minutes.'),T3('Quiero recuperar rápido después de perderla, con intensidad.','Quero recuperar rápido após perder.','I want to win it back fast, with intensity.')],
 cantera:[T3('Vengo a formar: quiero ver a los pibes de la casa en Primera.','Venho formar: quero os garotos da casa na Primeira.','I come to develop: I want home-grown kids in the first team.'),T3('Para mí el club son sus juveniles; les voy a dar minutos.','Para mim o clube são seus jovens.','To me the club is its youth; I will give them minutes.')]};
if(typeof entrevistaDT==='function'){
 const _ent=entrevistaDT;
 entrevistaDT=function(){
  _ent.apply(this,arguments);
  try{
   const c=S.candidatura;if(!c)return;const o=S.ofertas[c.i];if(!o)return;
   const E=entrevistador(o),root=document.getElementById('s-ofertas');if(!root)return;
   const n=c.resp.length,etq=root.querySelector('p.etq');
   if(etq)etq.textContent=`${t3('ENTREVISTA','ENTREVISTA','INTERVIEW')} · ${E.nom.toUpperCase()}, ${E.cargo.toUpperCase()}`;
   const q=root.querySelector('blockquote.v14-pregunta');
   if(q){
    const [c1,c2]=o.club.c;
    q.insertAdjacentHTML('beforebegin',`<div class="v30-entrevistador" style="--c1:${c1};--c2:${c2}"><span class="av">${esc(E.ini)}</span><div><b>${esc(E.nom)}</b><small>${esc(E.cargo)} · ${esc(o.club.n)}</small></div></div>`);
    if(n===0)q.innerHTML=t3(`${esc(nombreDT())}, gracias por venir. Te vamos a hacer cuatro preguntas para conocerte. La primera: ¿qué es lo primero que hacés cuando llegás a un club?`,`${esc(nombreDT())}, obrigado por vir. Quatro perguntas para te conhecer. Primeira: o que você faz ao chegar a um clube?`,`${esc(nombreDT())}, thanks for coming. Four questions to get to know you. First: what is the first thing you do when you arrive at a club?`);
    if(n===1)q.innerHTML=t3(`Bien. Ahora, ${esc(nombreDT())}: entendemos que ${contextoDiv(o)}. Pero si perdés tres partidos seguidos, ¿qué hacés con la presión?`,`Bem, ${esc(nombreDT())}: entendemos que ${contextoDiv(o)}. Mas se perder três seguidos, o que faz com a pressão?`,`Good. Now, ${esc(nombreDT())}: we understand ${contextoDiv(o)}. But if you lose three in a row, how do you handle the pressure?`);
    if(n===2)q.innerHTML=t3(`Última de las rápidas. Si firmás con ${esc(o.club.n)}, ¿qué nos prometés?`,`Se assinar com o ${esc(o.club.n)}, o que nos promete?`,`If you sign for ${esc(o.club.n)}, what do you promise us?`);
    if(n>=3){
     q.innerHTML=t3(`${esc(nombreDT())}, ya vimos que estás preparado. Ahora olvidate de las opciones: contanos con tus palabras qué entrenador sos y por qué tendríamos que elegirte a vos.`,`${esc(nombreDT())}, esqueça as opções: conte com suas palavras que treinador você é e por que escolher você.`,`${esc(nombreDT())}, forget the options: tell us in your own words what kind of coach you are and why it should be you.`);
     const adn=adnClub(o.club).id,ej=(GUIA_PORQUE[adn]||GUIA_PORQUE.protagonista).map(x=>t3(...x));
     const campo=root.querySelector('.v14-campo');
     if(campo&&!root.querySelector('.v30-guia')){
      campo.insertAdjacentHTML('beforebegin',`<div class="v30-guia"><b>${t3('Cómo se evalúa','Como se avalia','How it is judged')}</b>
       <p class="v30-ayuda">${t3(`El club busca un perfil <b>${t3(...ADN_TIPOS[adn].n).toLowerCase()}</b>. Suma si hablás de lo que le importa, decís de dónde venís y qué vas a hacer acá. No se evalúa la voz ni la ortografía: se leen las ideas.`,`O clube busca um perfil ${t3(...ADN_TIPOS[adn].n).toLowerCase()}. Soma falar do que importa, de onde vem e o que fará aqui.`,`The club wants a <b>${t3(...ADN_TIPOS[adn].n).toLowerCase()}</b> profile. It counts if you talk about what they care about, where you come from and what you will do. Ideas are read, not your voice or spelling.`)}</p>
       <p class="v30-ayuda">${t3('¿No sabés cómo arrancar? Tocá un ejemplo y cambialo a tu manera:','Não sabe começar? Toque um exemplo:','Not sure how to start? Tap an example and make it yours:')}</p>
       <div class="pills">${ej.map((x,i)=>`<button class="pill" onclick="usarEjemploPorQueV30(${i})">${esc(x.split(' ').slice(0,5).join(' '))}…</button>`).join('')}</div>
       <p class="v30-eval" id="v30-eval"></p></div>`);
      window.__v30ejemplos=ej;
      const ta=document.getElementById('v14-porque');if(ta){ta.addEventListener('input',()=>evalPorQue(o));evalPorQue(o);}
     }
    }
   }
  }catch(e){}
 };
}
window.usarEjemploPorQueV30=function(i){const ta=document.getElementById('v14-porque');if(!ta)return;ta.value=((ta.value.trim()?ta.value.trim()+' ':'')+(window.__v30ejemplos||[])[i]).trim();ta.dispatchEvent(new Event('input',{bubbles:true}));ta.focus();};
function evalPorQue(o){
 const box=document.getElementById('v30-eval'),ta=document.getElementById('v14-porque');if(!box||!ta)return;
 const t=ta.value.trim();if(t.length<13){box.innerHTML=`<span>${t3('Todavía no dijiste nada. Una o dos frases alcanzan.','Ainda não disse nada.','Nothing yet. One or two sentences are enough.')}</span>`;return;}
 const pal=typeof lecturaPorQue==='function'?lecturaPorQue(t,adnClub(o.club).id):[];
 box.innerHTML=pal.length?`<span class="ok">✔ ${t3('Coincide con el club','Combina com o clube','It fits the club')}: ${pal.map(esc).join(', ')}</span>`:`<span class="mal">✖ ${t3('Todavía no nombraste lo que le importa a este club. Mirá los ejemplos.','Ainda não falou do que importa a este clube.','You have not mentioned what this club cares about yet. See the examples.')}</span>`;
}

/* ---------- 3. veredicto, firma y rechazo ---------- */
function clubRecomendado(o){
 const usados=new Set(S.ofertas.map(x=>x.club.n));
 const cand=CLUBES.filter(c=>c.p===o.club.p&&!usados.has(c.n)&&c.niv<o.club.niv&&c.niv>=Math.max(1,o.club.niv-2));
 if(!cand.length)return null;return cand[h(o.club.n+'|rec|'+(S.rechazos||[]).length)%cand.length];
}
function sumarRecomendado(o,porQue){
 const c=clubRecomendado(o);if(!c)return null;
 const div=c.niv<=2?3:o.div<3?o.div:3;
 S.ofertas.push({club:c,div,recomendado:o.club.n,txt:{es:`${porQue} ${o.club.n} te recomendó acá: “no es tu momento con nosotros, pero en ${c.n} podés crecer y demostrar tu idea”.`,pt:`${o.club.n} recomendou você ao ${c.n}.`,en:`${o.club.n} recommended you to ${c.n}: "not your time with us, but there you can grow".`}});
 return c;
}
if(typeof confirmarIdea==='function'){
 const _conf=confirmarIdea;
 confirmarIdea=function(){
  const c=S.candidatura,o=c&&S.ofertas[c.i];
  _conf.apply(this,arguments);
  try{
   if(!o)return;const root=document.getElementById('s-ofertas');if(!root)return;
   const [c1,c2]=o.club.c;root.style.setProperty('--c1',c1);root.style.setProperty('--c2',c2);
   if(S.candidatura&&S.candidatura.aprobada){
    const t=root.querySelector('h2.disp');if(t&&!root.querySelector('.v30-sello'))t.insertAdjacentHTML('beforebegin',`<div class="v30-sello">${t3('¡Te eligieron!','Escolheram você!','They picked you!')}<small>${esc(o.club.n)} · ${t3('poné tu firma','assine','sign here')}</small></div>`);
    if(typeof sonar==='function')try{sonar('gol');}catch(e){}
    root.querySelectorAll('button.btn.sec').forEach(b=>{if(/entrevistaDT/.test(b.getAttribute('onclick')||''))b.outerHTML=`<button class="btn sec" onclick="rechazarPropuestaV30()">${t3('Rechazar y ver otros clubes','Recusar e ver outros clubes','Decline and see other clubs')}</button>`;});
   }else if(!S.candidatura&&(S.rechazos||[]).some(r=>r.club===o.club.n)){
    const rec=sumarRecomendado(o,'');
    const acc=root.querySelector('.acciones');
    if(rec&&acc)acc.insertAdjacentHTML('beforebegin',`<div class="alerta"><b>${t3('Te dejan una puerta abierta.','Deixam uma porta aberta.','They leave a door open.')}</b> ${t3(`${esc(o.club.n)} le pasó tu nombre a ${esc(rec.n)}. La vas a ver entre las vacantes.`,`${esc(o.club.n)} passou seu nome ao ${esc(rec.n)}.`,`${esc(o.club.n)} passed your name on to ${esc(rec.n)}. You will find it among the vacancies.`)}</div>`);
   }
  }catch(e){}
 };
}
window.rechazarPropuestaV30=function(){
 const c=S.candidatura;if(!c)return;const o=S.ofertas[c.i];
 S.rechazadasPorMi=(S.rechazadasPorMi||[]).concat(o.club.n);
 S.ofertas.splice(c.i,1);S.candidatura=null;
 const rec=sumarRecomendado(o,t3('Les dijiste que no, y lo respetaron.','Você disse não, e respeitaram.','You said no, and they respected it.'));
 pintarOfertas();
 const root=document.getElementById('s-ofertas');
 if(root)root.insertAdjacentHTML('afterbegin',`<div class="alerta"><b>${t3('Rechazaste a','Você recusou o','You turned down')} ${esc(o.club.n)}.</b> ${rec?t3(`Te recomendaron en ${esc(rec.n)}. Las otras propuestas siguen en pie.`,`Recomendaram você ao ${esc(rec.n)}.`,`They recommended you to ${esc(rec.n)}. The other offers still stand.`):t3('Las otras propuestas siguen en pie.','As outras propostas continuam.','The other offers still stand.')}</div>`);
};

/* ---------- 4. colores de los clubes en pizarras y jugadas ---------- */
const lumi=c=>{const m=/^#?([0-9a-f]{6})$/i.exec(String(c||''));if(!m)return 128;const n=parseInt(m[1],16);return .299*(n>>16)+.587*(n>>8&255)+.114*(n&255);};
const dist=(a,b)=>{const p=x=>{const n=parseInt(String(x).replace('#',''),16);return [n>>16,n>>8&255,n&255];};const A=p(a),B=p(b);return Math.hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2]);};
function vestido(club){
 const [a,b]=club.c;if(!b||dist(a,b)<60)return a;
 return `linear-gradient(90deg,${a} 0 50%,${b} 50% 100%)`;
}
window.vestidoV30=vestido;
function vestirCancha(caja,mio,rival){
 if(!caja)return;
 const tm=lumi(mio.c[0])<140?'#fff':'#111';
 caja.querySelectorAll('.tk.mi').forEach(el=>{el.style.background=vestido(mio);el.style.color=tm;el.style.boxShadow='0 0 0 2px #fff,0 2px 6px #000a';});
 if(rival){
  let rv=rival;if(dist(rival.c[0],mio.c[0])<110&&rival.c[1])rv={c:[rival.c[1],rival.c[0]]};
  caja.querySelectorAll('.tk.el').forEach(el=>{el.style.background=vestido(rv);el.style.boxShadow='0 0 0 2px #111,0 2px 6px #000a';});
  const ley=document.querySelectorAll('.v19-leyenda i');if(ley[0])ley[0].style.background=vestido(mio);if(ley[1])ley[1].style.background=vestido(rv);
 }
}
if(typeof abrirSituacion==='function'){
 const _abr=abrirSituacion;
 abrirSituacion=function(jor,rival){
  const r=_abr.apply(this,arguments);
  try{vestirCancha(document.getElementById('v16-cancha'),S.club,rival&&rival.club);
   const etq=document.querySelector('#v16-sit .v16-der p.etq');
   if(etq&&!document.querySelector('#v16-sit .v30-ayuda'))etq.insertAdjacentHTML('afterend',`<p class="v30-ayuda">${t3('Una jugada que el equipo tiene que resolver mejor. Mirá la pizarra: tus fichas son las de tus colores y atacás hacia arriba. Elegí qué gritás desde el banco.','Um lance que o time precisa resolver melhor. Suas fichas têm suas cores e você ataca para cima.','A play your team must solve better. Your pieces wear your colours and you attack upwards. Choose what you shout.')}</p>`);
  }catch(e){}
  return r;
 };
}
// jugadas animadas del partido: los colores de verdad, con borde para que se vean sobre el pasto
if(typeof coloresDuelo==='function'){
 const _cd=coloresDuelo;
 coloresDuelo=function(mi,su){
  try{
   const a=mi.c[0];let b=su.c[0];
   if(dist(a,b)<120)b=(su.c.find(x=>dist(x,a)>=120))||_cd(mi,su).b;
   return {a,b,ga:vestido(mi),gb:dist(su.c[0],a)<120?b:vestido(su)};
  }catch(e){return _cd(mi,su);}
 };
}
if(typeof MutationObserver!=='undefined'&&typeof document!=='undefined'){
 const obs=new MutationObserver(()=>{
  const V=typeof tmp!=='undefined'&&tmp.vivo;if(!V||!V.cols||!V.cols.ga)return;
  document.querySelectorAll('.v14-jug-cancha .tk:not([data-v30])').forEach(el=>{
   el.dataset.v30='1';const bg=el.style.background||'',hex=x=>{const d=document.createElement('i');d.style.color=x;return d.style.color;};
   const col=el.style.backgroundColor;
   if(col&&col===hex(V.cols.a))el.style.background=V.cols.ga;else if(col&&col===hex(V.cols.b))el.style.background=V.cols.gb;
   el.style.boxShadow='0 0 0 2px #ffffffcc,0 2px 5px #0009';
  });
 });
 const go=()=>{try{obs.observe(document.body,{childList:true,subtree:true});}catch(e){}};
 try{if(document.body&&document.body.nodeType)go();else if(document.addEventListener)document.addEventListener('DOMContentLoaded',go);}catch(e){}
}

/* ---------- 5. el resultado del problema, grande y en el centro ---------- */
if(typeof mostrarResultadoSituacion==='function'){
 const _mrs=mostrarResultadoSituacion;
 mostrarResultadoSituacion=function(){
  const r=_mrs.apply(this,arguments);
  try{
   const X=tmp.sit,R=X&&X.res,cuerpo=document.getElementById('v16-cuerpo');
   if(R&&cuerpo&&!cuerpo.querySelector('.v30-veredicto-grande')){
    const cls=R.sale&&R.lectura===1?'ok':!R.sale&&R.lectura===0?'mal':R.sale?'med':'mal';
    const tit=R.sale?(R.lectura===1?t3('¡SALIÓ!','SAIU!','IT WORKED!'):t3('SALIÓ… DE ARRIBA','SAIU… NA SORTE','IT WORKED… LUCKILY')):(R.lectura===1?t3('BIEN PENSADA, NO SALIÓ','BEM PENSADA, NÃO SAIU','RIGHT IDEA, DID NOT WORK'):t3('NO SALIÓ','NÃO SAIU','IT DID NOT WORK'));
    const sub=R.lectura===1?t3('Leíste bien la jugada','Leu bem o lance','You read it right'):R.lectura===.5?t3('Leíste la mitad','Leu pela metade','Half a read'):t3('La lectura no era esa','A leitura não era essa','That was not the read');
    cuerpo.insertAdjacentHTML('afterbegin',`<div class="v30-veredicto-grande ${cls}" role="status">${tit}<small>${sub}</small></div>`);
    if(typeof sonar==='function')try{sonar(R.sale?'gol':'uy');}catch(e){}
   }
  }catch(e){}
  return r;
 };
}

/* ---------- 6. la barra de la temporada, explicada ---------- */
if(typeof pintarTicker==='function'){
 const _pt=pintarTicker;
 pintarTicker=function(){
  _pt.apply(this,arguments);
  try{
   const cu=document.getElementById('tkCuaderno');
   if(cu&&!cu.dataset.v30){cu.dataset.v30='1';const n=Object.keys(cuadernoDT()).length;cu.innerHTML=`📓 ${t3('Cuaderno','Caderno','Notebook')} ${n}/${N_PRINCIPIOS}`;cu.title=t3(`Principios de juego que tu equipo ya encontró: ${n} de ${N_PRINCIPIOS}. Cada problema bien leído suma; con tres lecturas buenas, el equipo lo resuelve solo.`,`Princípios encontrados: ${n} de ${N_PRINCIPIOS}.`,`Principles your team has found: ${n} of ${N_PRINCIPIOS}.`);}
   const ay=document.getElementById('tkAyudante');
   if(ay&&!document.getElementById('v30-ayuda-tk')){
    (ay.parentElement||ay).insertAdjacentHTML('afterend',`<p id="v30-ayuda-tk" class="v30-ayuda">${t3('📓 Cuaderno: los principios de juego que ya descubriste. · Ayudante: te da pista y porcentajes en cada problema. Sin ayudante jugás a ciegas, pero si acertás el premio sube 25 %.','📓 Caderno: princípios descobertos. · Auxiliar: dá dica e porcentagens. Sem auxiliar, o prêmio sobe 25 %.','📓 Notebook: the principles you have found. · Assistant: gives hints and odds. Without him you play blind, but a right call pays 25% more.')}</p>`);
   }
   const tem=document.getElementById('s-temporada');
   if(tem&&typeof mezclaAudio!=='undefined'&&!mezclaAudio.activo&&!document.getElementById('v30-sonido')){
    const reloj=tem.querySelector('.tk-reloj');
    if(reloj)reloj.insertAdjacentHTML('afterend',`<button id="v30-sonido" class="tkv" onclick="activarSonidoV30()">🔊 ${t3('Activar sonido: tribuna, silbato y goles','Ativar som: torcida, apito e gols','Turn on sound: crowd, whistle and goals')}</button>`);
   }
  }catch(e){}
 };
}
window.activarSonidoV30=function(){
 try{if(typeof activarAudio==='function'&&!mezclaAudio.activo)activarAudio();else{mezclaAudio.activo=true;guardarAudio();}}catch(e){}
 try{silbato(1);}catch(e){}
 const b=document.getElementById('v30-sonido');if(b)b.remove();
};
// sonidos propios, sin archivos: silbato del árbitro y murmullo de tribuna en la temporada
let _ctx30=null;
function ctx30(){if(typeof mezclaAudio==='undefined'||!mezclaAudio.activo)return null;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;_ctx30=_ctx30||new C();if(_ctx30.state==='suspended')_ctx30.resume().catch(()=>{});return _ctx30;}catch(e){return null;}}
function silbato(n){
 const c=ctx30();if(!c)return;const vol=(mezclaAudio.efectos||60)/100*.22;
 for(let i=0;i<(n||1);i++){
  const t=c.currentTime+i*.42,o=c.createOscillator(),m=c.createOscillator(),mg=c.createGain(),g=c.createGain();
  o.type='square';o.frequency.value=2650;m.frequency.value=38;mg.gain.value=140;m.connect(mg);mg.connect(o.frequency);
  o.connect(g);g.connect(c.destination);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.02);g.gain.setValueAtTime(vol,t+(i===n-1?.55:.25));g.gain.linearRampToValueAtTime(0,t+(i===n-1?.62:.3));
  o.start(t);m.start(t);o.stop(t+.7);m.stop(t+.7);
 }
}
window.silbatoV30=silbato;
let murmullo=null;
function murmulloTemporada(on){
 const c=ctx30();
 if(!on||!c){if(murmullo){try{murmullo.g.gain.setTargetAtTime(0,murmullo.c.currentTime,.3);const m=murmullo;setTimeout(()=>{try{m.s.stop();}catch(e){}},900);}catch(e){}murmullo=null;}return;}
 if(murmullo)return;
 const len=c.sampleRate*3,buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);let last=0;
 for(let i=0;i<len;i++){const w=Math.random()*2-1;last=(last+.02*w)/1.02;d[i]=last*3.2;}
 const s=c.createBufferSource();s.buffer=buf;s.loop=true;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=520;f.Q.value=.6;
 const g=c.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(c.destination);s.start();
 g.gain.setTargetAtTime((mezclaAudio.ambiente||30)/100*.18,c.currentTime,.8);murmullo={c,s,g};
}
if(typeof ir==='function'){
 const _ir2=ir;
 ir=function(p){const r=_ir2.apply(this,arguments);try{murmulloTemporada(p==='temporada');}catch(e){}return r;};
}
if(typeof tickerSiguiente==='function'){
 const _ts=tickerSiguiente;
 tickerSiguiente=function(){
  const antes=S&&S.temp?S.temp.j:null;const r=_ts.apply(this,arguments);
  try{if(S.pant==='temporada'){murmulloTemporada(true);if(S.temp&&S.temp.j!==antes&&Date.now()-(window.__v30pito||0)>5000){window.__v30pito=Date.now();silbato(S.temp.j%2?1:3);}}}catch(e){}
  return r;
 };
}
// postura: qué pasa si subís o bajás
if(typeof pintarPostura==='function'){
 const _pp=pintarPostura;
 pintarPostura=function(){
  _pp.apply(this,arguments);
  try{const caja=document.getElementById('v20-postura');if(caja&&!caja.querySelector('.v30-escala'))caja.querySelector('.v20-pills')?.insertAdjacentHTML('afterend',`<div class="v30-escala"><span>◀ ${t3('Más segura: menos goles en los dos arcos','Mais segura: menos gols nos dois gols','Safer: fewer goals at both ends')}</span><span>${t3('Más ambiciosa: más goles tuyos… y de ellos','Mais ambiciosa: mais gols seus… e deles','Bolder: more goals for you… and them')} ▶</span></div>`);}catch(e){}
 };
}
// el selector de ritmo es el modo de juego: que se lea como tal
if(typeof selectorRitmo==='function'){
 const _sr=selectorRitmo;
 selectorRitmo=function(){return _sr.apply(this,arguments)+`<p class="v30-ayuda" style="margin-top:-.4em">${t3('Esto es tu modo de juego: cuántos partidos vivís desde el banco y cuántos se simulan. Lo podés cambiar cuando quieras.','Este é seu modo de jogo: quantos jogos você vive do banco. Pode mudar quando quiser.','This is your game mode: how many matches you live from the bench. Change it any time.')}</p>`;};
}

/* ---------- 7. momentos de tensión: contexto y reacción ---------- */
const CONTEXTO_TENSION={
 gritoGol:[T3('La semana pasada dijiste en la radio que su 9 "no la toca nunca". Él se acordó.','Na semana passada você disse que o 9 deles "nunca toca na bola". Ele lembrou.','Last week you said on the radio their striker "never touches the ball". He remembered.'),T3('En el partido de ida lo sacaste de la cancha con una marca personal. Hoy se cobró.','No jogo de ida você o anulou com marcação individual. Hoje cobrou.','In the first leg you shut him out with a man-marker. Today he got even.'),T3('Su DT se pasó la semana diciendo que tu equipo "juega lento". El gol era el mensaje.','O técnico deles passou a semana dizendo que seu time "joga lento".','Their coach spent the week saying your team "plays slow". The goal was the message.')],
 arbitro:[T3('Es el mismo árbitro que te cobró un penal dudoso hace dos fechas.','É o mesmo árbitro do pênalti duvidoso de duas rodadas atrás.','It is the same referee who gave that dubious penalty two rounds ago.'),T3('El VAR no lo llamó. En la tribuna ya están cantando contra la terna.','O VAR não chamou. A torcida já canta contra a arbitragem.','VAR did not call him over. The stands are already singing at the officials.')],
 periodista:[T3('Es el mismo que pidió tu cabeza después de la primera derrota.','É o mesmo que pediu sua cabeça após a primeira derrota.','It is the same one who called for your head after the first defeat.'),T3('Dicen que tiene línea directa con un dirigente que no te quería.','Dizem que fala direto com um dirigente que não te queria.','They say he has a direct line to a director who never wanted you.')],
 criticas:[T3('Tres partidos sin ganar y la radio del barrio ya habla de "ciclo cumplido".','Três jogos sem vencer e já falam em "ciclo encerrado".','Three without a win and the local radio already talks of "the end of an era".')],
 contratista:[T3('Lo viste dos veces en la platea esta semana. Siempre mirando al mismo pibe.','Você o viu duas vezes na arquibancada, sempre olhando o mesmo garoto.','You saw him twice in the stands this week, always watching the same kid.')]};
const REACCION_TENSION={
 arbitro:[T3('{cap} asiente: "Bien, profe. Que hablen ellos."','{cap} concorda: "Boa, professor."','{cap} nods: "Good, boss. Let them talk."'),T3('En el vestuario te aplauden. Arriba, la directiva frunce el ceño.','No vestiário aplaudem. A diretoria franze a testa.','The dressing room applauds. Upstairs, the board frowns.'),T3('{cap} te escribe: "¿Era necesario, profe?" El celular no para de sonar.','{cap} escreve: "Era necessário?"','{cap} texts you: "Was that necessary, boss?" Your phone will not stop.')],
 gritoGol:[T3('{cap} te mira y asiente. El banco se sienta. Nadie se distrae.','{cap} olha e concorda. O banco senta.','{cap} looks over and nods. The bench sits down. Nobody loses focus.'),T3('{cap} corre a separarte. El cuarto árbitro anota algo en su libreta.','{cap} corre para te separar. O quarto árbitro anota algo.','{cap} runs to pull you away. The fourth official writes something down.'),T3('{cap} sonríe de costado: "Lo anotamos, profe."','{cap} sorri: "Anotado, professor."','{cap} half-smiles: "Noted, boss."')],
 periodista:[T3('El plantel ni se enteró. Seguís con lo tuyo.','O elenco nem soube.','The squad did not even notice.'),T3('{cap} se ríe en el entrenamiento: "Le diste, profe." La prensa se ofende.','{cap} ri no treino: "Mandou bem."','{cap} laughs at training: "You told him, boss." The press take offence.'),T3('Al otro día la nota sale más blanda. Nadie sabe por qué.','No dia seguinte a matéria sai mais branda.','Next day the piece is softer. Nobody knows why.')],
 criticas:[T3('{cap} junta al grupo: "Con el profe, a muerte."','{cap} reúne o grupo: "Com o professor."','{cap} gathers the group: "With the boss, all the way."'),T3('La tribuna aplaude el cambio. Algunos del plantel se miran.','A torcida aplaude a mudança. Alguns se olham.','The stands applaud the change. Some players exchange looks.'),T3('Puertas cerradas. Sale {cap} primero y dice: "Quedó todo adentro."','Portas fechadas. {cap} sai e diz: "Ficou tudo lá dentro."','Doors shut. {cap} walks out first: "It stays in there."')],
 contratista:[T3('Te vas sin mirar atrás. {cap} no sabe nada, y es mejor así.','Você vai embora sem olhar para trás.','You walk away without looking back.'),T3('El pibe entra. En el vestuario alguien pregunta por qué.','O garoto entra. Alguém pergunta por quê.','The kid plays. Someone in the dressing room asks why.'),T3('La directiva te agradece en voz baja. El contratista ya no te saluda.','A diretoria agradece baixinho.','The board thanks you quietly. The agent no longer says hello.')]};
function nombreCapitan(){try{const c=typeof capitanDe==='function'?capitanDe():null;return c?(typeof apellido==='function'?apellido(c.nom):c.nom):t3('El capitán','O capitão','The captain');}catch(e){return t3('El capitán','O capitão','The captain');}}
if(typeof abrirTension==='function'){
 const _at=abrirTension;
 abrirTension=function(tipo,R){
  const r=_at.apply(this,arguments);
  try{const L=CONTEXTO_TENSION[tipo];const hh=document.querySelector('#v28-cuerpo h2');if(L&&hh&&!document.querySelector('#v28-cuerpo .v30-contexto'))hh.insertAdjacentHTML('afterend',`<p class="v30-contexto">${t3(...L[h(tipo+'|'+(S.temp&&S.temp.j))%L.length])}</p>`);}catch(e){}
  return r;
 };
}
if(typeof decidirTension==='function'){
 const _dt=decidirTension;
 decidirTension=function(tipo,k){
  const r=_dt.apply(this,arguments);
  try{const L=REACCION_TENSION[tipo],c=document.getElementById('v28-cuerpo'),acc=c&&c.querySelector('.acciones');
   if(L&&L[k]&&acc&&!c.querySelector('.v30-reaccion'))acc.insertAdjacentHTML('beforebegin',`<div class="v30-reaccion">${esc(t3(...L[k]).replace(/\{cap\}/g,nombreCapitan()))}</div>`);}catch(e){}
  return r;
 };
}

/* ---------- 8. previa: mapa, truco, órdenes ---------- */
if(typeof pintarPrevia==='function'){
 const _pv=pintarPrevia;
 pintarPrevia=function(){
  const r=_pv.apply(this,arguments);
  try{
   const root=document.getElementById('s-partido');if(!root)return r;
   const dets=root.querySelectorAll('details.previa-detalle');
   if(dets[0]&&!dets[0].querySelector('.v30-explica'))dets[0].querySelector('summary').insertAdjacentHTML('afterend',`<div class="v30-explica"><b>${t3('Cómo leer este mapa','Como ler este mapa','How to read this map')}</b>${t3('La cancha está partida en 18 zonas: 6 franjas de atrás para adelante y 3 carriles (izquierda, centro, derecha). Vos atacás hacia arriba.','O campo tem 18 zonas: 6 faixas e 3 corredores. Você ataca para cima.','The pitch has 18 zones: 6 bands from back to front and 3 lanes. You attack upwards.')}<ul><li>${t3('Verde: zonas donde tenés más y mejores jugadores. Por ahí te conviene atacar.','Verde: onde você tem mais e melhores jogadores.','Green: where you have more and better players. Attack there.')}</li><li>${t3('Rojo: zonas donde ellos son superiores. Por ahí te van a buscar.','Vermelho: onde eles são superiores.','Red: where they are stronger. They will come at you there.')}</li><li>${t3('Es una foto de partida: en el partido se mueve. Lo que pase de verdad lo ves en el entretiempo.','É uma foto inicial: no jogo se move. O real aparece no intervalo.','It is a starting snapshot: in the match it moves. What really happens shows at half-time.')}</li></ul></div>`);
   if(dets[1]&&!dets[1].querySelector('.v30-explica'))dets[1].querySelector('summary').insertAdjacentHTML('afterend',`<div class="v30-explica"><b>${t3('Un juego dentro del juego','Um jogo dentro do jogo','A game within the game')}</b>${t3('Como en el truco: podés subir la apuesta antes del partido. Si ganás, la hinchada y la directiva te dan más, y el rival queda tocado para sus próximos partidos. Si perdés, pagás más caro. Si no querés arriesgar, no cantes nada.','Como no truco: pode aumentar a aposta. Se ganhar, ganha mais; se perder, paga mais caro.','Like the card game truco: raise the stakes before kick-off. Win and fans and board give you more, and the rival is rattled for their next games. Lose and it costs more. Do not want the risk? Stay quiet.')}</div>`);
   root.querySelectorAll('.pv-ops .card').forEach(card=>{
    if(card.dataset.v30)return;card.dataset.v30='1';
    const sub=card.querySelector('.sub'),co=card.querySelector('.costo');
    if(sub){sub.classList.add('v30-gana');sub.innerHTML='✔ '+t3('Por qué te conviene: ','Por que convém: ','Why it helps: ')+sub.innerHTML;}
    if(co){co.classList.add('v30-pierde');co.innerHTML='✖ '+t3('Qué arriesgás: ','O que arrisca: ','What you risk: ')+co.innerHTML.replace(/^\s*(Costo|Custo|Cost)\s*:\s*/i,'');}
   });
   const h3=[...root.querySelectorAll('h3')].find(x=>/pedís al equipo|pede ao time|ask of the team/i.test(x.textContent));
   if(h3&&!root.querySelector('#v30-ctx-ops')){const V=tmp.vivo,rv=V&&V.info.rival;h3.insertAdjacentHTML('afterend',`<p id="v30-ctx-ops" class="v30-ayuda">${t3(`Elegí una sola cosa para insistir esta noche${rv?' contra '+esc(rv.club.n):''}. Cargar una jugada mete más gente ahí; cerrar la de ellos te quita gente arriba. Nada es gratis.`,`Escolha uma só coisa para insistir esta noite. Nada é de graça.`,`Pick one thing to push tonight${rv?' against '+esc(rv.club.n):''}. Loading a move adds bodies there; shutting theirs takes bodies from up front. Nothing is free.`)}</p>`);}
  }catch(e){}
  return r;
 };
}
// el mapa del partido en vivo: qué estás mirando y para qué sirve
if(typeof zonasVivo==='function'){
 const _zv=zonasVivo;
 zonasVivo=function(){
  let html=_zv.apply(this,arguments);
  try{const dom=tmp.vivo&&tmp.vivo.vistaMapa==='dominio';
   html=html.replace(/<p class="clave-mapa">[\s\S]*?<\/p>/,`<p class="clave-mapa">${dom?t3('DOMINIO · cada zona toma el color del equipo que la controla (más jugadores y mejores). Los números son las llegadas de cada uno por ahí. Sirve para saber qué cerrar en el entretiempo.','DOMÍNIO · cada zona tem a cor de quem a controla. Os números são chegadas. Serve para saber o que fechar no intervalo.','CONTROL · each zone takes the colour of the side controlling it. Numbers are attacks through it. Use it to decide what to shut at half-time.'):t3('PIZARRA · cómo se paran los dos equipos cuando vos tenés la pelota. Es la posición de partida, no se mueve en vivo. El número es cómo rinde hoy cada jugador; borde punteado = rival. Un número bajo en una zona = ahí te ganan.','QUADRO · como os times se posicionam quando você tem a bola. Posição inicial, não se move. O número é o rendimento de hoje.','BOARD · how both sides line up when you have the ball. Starting positions, not live. The number is each player\'s form today; dashed border = rival. A low number in a zone = you are losing there.')}</p>`);}catch(e){}
  return html;
 };
}

/* ---------- 9. mitad de temporada ---------- */
if(typeof pintarParada==='function'){
 const _pp2=pintarParada;
 pintarParada=function(){
  const r=_pp2.apply(this,arguments);
  try{
   const root=document.getElementById('s-club'),est=root&&root.querySelector('.parada-est');
   if(est&&!root.querySelector('.v30-parada-balance')){
    const TT=S.temp,mio=TT.equipos.length?TT.equipos[0].tab:null,pos=TT.equipos.length?ordenTabla(TT.equipos,'tab').findIndex(x=>x.e.yo)+1:null;
    const sits=TT.sits||[],bien=sits.filter(s=>s.lectura===1).length;
    const bal=`<div class="v30-parada-balance">${pos?`<div><span>${t3('Posición','Posição','Position')}</span><b>${pos}º</b></div>`:''}${mio?`<div><span>${t3('Puntos','Pontos','Points')}</span><b>${mio.g*3+mio.e}</b></div><div><span>${t3('Goles','Gols','Goals')}</span><b>${mio.gf}-${mio.gc}</b></div>`:''}<div><span>${t3('Problemas bien leídos','Problemas bem lidos','Problems read right')}</span><b>${bien}/${sits.length}</b></div><div><span>${t3('Directiva / Hinchada','Diretoria / Torcida','Board / Fans')}</span><b>${Math.round(S.vars.dir)} / ${Math.round(S.vars.hin)}</b></div></div>`;
    const p=est.previousElementSibling&&est.previousElementSibling.tagName==='P'?est.previousElementSibling:null;
    (p||est).insertAdjacentHTML('beforebegin',bal);
    const det=document.createElement('details');det.className='v30-parte';det.innerHTML=`<summary>${t3('Parte físico del plantel · lesionados, cansados y encendidos','Parte física · lesionados, cansados e voando','Fitness report · injured, tired and on fire')}</summary>`;
    est.before(det);det.appendChild(est);const nota=det.nextElementSibling;if(nota&&nota.classList.contains('mini'))det.appendChild(nota);
   }
   root&&root.querySelectorAll('button').forEach(b=>{if(/abrirMercado|mercado/i.test(b.getAttribute('onclick')||'')&&!b.dataset.v30){b.dataset.v30='1';b.classList.add('v30-mercado-btn');b.innerHTML='🛒 '+t3('Abrir el mercado de pases','Abrir o mercado','Open the transfer market');}});
  }catch(e){}
  return r;
 };
}

/* ---------- 10. fin de temporada: el comunicado del club y las notas del año ---------- */
const DIARIOS={'España':'Diario Gol','Uruguay':'El Pique','Argentina':'La Tribuna','Brasil':'Gazeta da Bola','Inglaterra':'The Terrace','Italia':'Il Pallone','Alemania':'Der Anstoß','Francia':'Le Vestiaire','Estados Unidos':'Pitchside','Arabia Saudita':'Al Malaab'};
function nota10(x){return Math.max(1,Math.min(10,Math.round(x*10)/10));}
function notasTemporada(){
 const T=S.temp||{},sits=T.sits||[],bien=sits.filter(s=>s.lectura===1).length+sits.filter(s=>s.lectura===.5).length*.5;
 const eq=T.equipos&&T.equipos.length?ordenTabla(T.equipos,'tab'):[],pos=eq.findIndex(x=>x.e.yo)+1,n=eq.length||1;
 const res=pos?10-(pos-1)/(Math.max(1,n-1))*7:5;
 const idea=sits.length?3+bien/sits.length*7:5;
 const ves=2+((S.vars&&S.vars.ves)||50)/100*8,hin=2+((S.vars&&S.vars.hin)||50)/100*8,dir=2+((S.vars&&S.vars.dir)||50)/100*8;
 const fin=(res*.35+idea*.25+ves*.15+hin*.1+dir*.15);
 return [[t3('Resultados','Resultados','Results'),res],[t3('Idea de juego','Ideia de jogo','Game idea'),idea],[t3('Vestuario','Vestiário','Dressing room'),ves],[t3('Hinchada','Torcida','Fans'),hin],[t3('Directiva','Diretoria','Board'),dir],[t3('Nota del año','Nota do ano','Season grade'),fin]].map(([k,v])=>[k,nota10(v)]);
}
window.notasTemporadaV30=notasTemporada;
if(typeof cronicaTemporada==='function'){
 const _ct=cronicaTemporada;
 cronicaTemporada=function(){
  let html=_ct.apply(this,arguments);
  try{
   const club=S.club,[c1,c2]=club.c,notas=notasTemporada(),fin=notas[notas.length-1][1];
   const tono=fin>=7.5?t3(`La Comisión Directiva de ${esc(club.n)} felicita a ${esc(S.nombre||'nuestro DT')} y a su cuerpo técnico por una temporada que queda en la historia del club.`,`A diretoria do ${esc(club.n)} parabeniza o treinador por uma temporada histórica.`,`The board of ${esc(club.n)} congratulates the coaching staff on a season for the club's history books.`):fin>=5.5?t3(`La Comisión Directiva de ${esc(club.n)} valora el trabajo de ${esc(S.nombre||'nuestro DT')} y confirma su continuidad para la próxima temporada, con el compromiso de seguir creciendo.`,`A diretoria valoriza o trabalho e confirma a continuidade.`,`The board values the work done and confirms continuity, committed to further growth.`):t3(`La Comisión Directiva de ${esc(club.n)} se reunió con ${esc(S.nombre||'el DT')} para analizar la temporada. Se acordaron objetivos claros para el próximo año: la paciencia tiene un límite.`,`A diretoria analisou a temporada com o treinador. Objetivos claros: a paciência tem limite.`,`The board met the coach to review the season. Clear targets for next year: patience has its limits.`);
   const com=`<div class="v30-comunicado" style="--c1:${c1};--c2:${c2}"><div class="cab">${typeof escudo==='function'?escudo(club,40):''}<div><small>${t3('COMUNICADO OFICIAL','COMUNICADO OFICIAL','OFFICIAL STATEMENT')}</small><b>${esc(club.n)}</b></div></div>
    <p>${tono}</p>
    <div class="v30-notas">${notas.map(([k,v],i)=>`<div class="${i===notas.length-1?'final':''}"><span>${k}</span><b>${v.toFixed(1)}</b></div>`).join('')}</div>
    <p class="firma">${t3('Dirección Deportiva','Direção Esportiva','Sporting Directorate')} · ${esc(club.n)} · ${t3('Temporada','Temporada','Season')} ${S.temporada}</p></div>`;
   const diario=DIARIOS[club.p]||'Diario Gol';
   html=html.replace(/<strong>[^<]*<\/strong>/,`<strong>${esc(diario.toUpperCase())}</strong>`);
   return com+html;
  }catch(e){return html;}
 };
}
// para un club grande, la foto del "año de la revelación" (canchita de barrio) no corresponde
if(typeof datosEdicion==='function'){
 const _de=datosEdicion;
 datosEdicion=function(){const d=_de.apply(this,arguments);try{if(d&&d.foto==='revelacion'&&S.club&&S.club.niv>=4)d.foto=ARTE_V30.ok['temporada-grande']?'../v30/temporada-grande':(d.positivo?'festejo':'vestuario-plantel');}catch(e){}return d;};
}
const ARTE_V30={ok:{}};window.ARTE_V30=ARTE_V30;
if(typeof Image!=='undefined')['temporada-grande','clasico','ofertas','entrenamiento'].forEach(n=>{const im=new Image();im.onload=()=>{ARTE_V30.ok[n]=1;};im.src='assets/v30/'+n+'.jpg';});

/* ---------- 11. banner más fino después de la primera pantalla ---------- */
if(typeof ir==='function'){
 const _ir3=ir;
 ir=function(p){const r=_ir3.apply(this,arguments);try{document.body.classList.toggle('v30-fino',!(p==='ofertas'&&S.candidatura&&S.candidatura.aprobada)&&p!=='identidad'&&p!=='portada');}catch(e){}return r;};
}
})();
