// v62 — Pendientes del playtest del 1/12:
//  60. «Lo mismo si te rechazan antes»: cuando el club te dice que no, también ves la decisión del club
//      (tu encaje contra lo que pedían y la voz del entrevistador), no sólo la lista de razones.
//  66. El modo express ahora vale también para arengas, entretiempo y prensa: tres frases armadas por momento,
//      y la caja de texto queda plegada por si querés escribir la tuya.
//  69. Estado de grabación claro: mientras dictás aparece una píldora fija arriba con el tiempo y un botón para
//      detener, aunque el teclado del iPad tape el botón original.
(function(){
if(typeof document==='undefined')return;
const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'');
const css=`
.v62-recibe{display:grid;gap:10px;margin:12px 0}
.v62-barra{position:relative;height:10px;border-radius:999px;background:#ffffff14}
.v62-barra i{position:absolute;inset:0 auto 0 0;border-radius:999px;background:linear-gradient(90deg,#c0392b,#e8604c);animation:v62barra 1.1s .2s both}
@keyframes v62barra{from{width:0}}
.v62-barra s{position:absolute;top:-5px;bottom:-5px;width:2px;background:var(--ambar,#e9c84a);text-decoration:none}
.v62-voz{margin:0;padding:12px 16px;border-left:3px solid #e8604c;background:#ffffff08;border-radius:0 12px 12px 0;font-style:italic;line-height:1.5}
.v62-voz cite{display:block;margin-top:6px;font-style:normal;font-size:.85em;opacity:.7}
.v62-frases{display:grid;gap:8px;margin:.4em 0 .6em}
.v62-frases button{text-align:left;white-space:normal;line-height:1.35}
.v62-frases small{display:block;opacity:.7;font-weight:400;margin-top:2px}
.v62-propia>summary{cursor:pointer;opacity:.85;margin:.2em 0}
.v62-rec{position:fixed;top:max(10px,env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);z-index:9999;display:flex;gap:10px;align-items:center;
 background:#c0392b;color:#fff;border-radius:999px;padding:8px 10px 8px 14px;box-shadow:0 6px 24px #0008;font-weight:700}
.v62-rec i{width:10px;height:10px;border-radius:50%;background:#fff;animation:v62lat 1s ease-in-out infinite}
@keyframes v62lat{50%{opacity:.25}}
.v62-rec button{background:#fff;color:#c0392b;border:0;border-radius:999px;padding:6px 12px;font-weight:800}
@media (prefers-reduced-motion:reduce){.v62-rec i,.v62-barra i{animation:none}}
`;
try{const st=document.createElement('style');st.id='v62-css';st.textContent=css;document.head.appendChild(st);}catch(e){}

/* ---------- 60. la decisión del club también cuando te dicen que no ---------- */
if(typeof confirmarIdea==='function'&&typeof encajeADN==='function'){
 const _ci=confirmarIdea;
 confirmarIdea=function(){
  const c=S.candidatura,o=c&&S.ofertas&&S.ofertas[c.i];
  const snap=c&&o?{m:tmp.m,arq:tmp.arq,comp:c.compromiso,porque:c.porque,o}:null;
  const r=_ci.apply(this,arguments);
  try{
   if(!snap||S.candidatura)return r;                     // sólo si el club dijo que no
   const root=document.getElementById('s-ofertas'),lista=root&&root.querySelector('.v14-razones');
   if(!lista||root.querySelector('.v62-recibe'))return r;
   const e=encajeADN(snap.m,snap.arq,snap.comp,snap.o.club,snap.o.div,snap.porque),u=umbralClub(snap.o);
   const pct=Math.round(e.v*100),pide=Math.round(u*100),falta=Math.max(1,pide-pct);
   const buena=e.razones.find(x=>x.ok),mala=e.razones.find(x=>!x.ok);
   const nomE=window.entrevistadorV30?entrevistadorV30(snap.o).nom:t3('El presidente','O presidente','The chairman');
   const tono=falta<=8?t3('Te lo digo de frente: estuvo cerca.','Vou ser franco: foi por pouco.','I will be straight with you: it was close.')
    :t3('Lo votamos y no hubo dudas.','Votamos e não houve dúvida.','We voted and there was no doubt.');
   const voz=`“${esc(S.nombre||'')}, ${t3('lo hablamos en la comisión.','conversamos na diretoria.','we talked it through with the board.')} ${tono} `
    +(buena?t3(`Nos gustó esto: ${esc(buena.txt.replace(/\.$/,'').toLowerCase())}. `,`Gostamos disto: ${esc(buena.txt.replace(/\.$/,'').toLowerCase())}. `,`We liked this: ${esc(buena.txt.replace(/\.$/,'').toLowerCase())}. `):'')
    +(mala?t3(`Lo que nos frenó: ${esc(mala.txt.replace(/\.$/,'').toLowerCase())}.”`,`O que nos travou: ${esc(mala.txt.replace(/\.$/,'').toLowerCase())}.”`,`What held us back: ${esc(mala.txt.replace(/\.$/,'').toLowerCase())}.”`):t3('Buscamos otro perfil.”','Buscamos outro perfil.”','We want a different profile.”'));
   lista.insertAdjacentHTML('beforebegin',`<div class="v62-recibe"><p class="etq">${t3('LA DECISIÓN DEL CLUB','A DECISÃO DO CLUBE','THE CLUB\'S DECISION')}</p>
    <div class="v62-barra"><i style="width:${Math.max(4,Math.min(100,pct))}%"></i><s style="left:${pide}%"></s></div>
    <p class="mini">${t3(`Tu encaje con ${esc(snap.o.club.n)}: <b>${pct}%</b>. Pedían ${pide}%: te faltaron ${falta} puntos.`,`Seu encaixe: ${pct}%. Pediam ${pide}%.`,`Your fit with ${esc(snap.o.club.n)}: <b>${pct}%</b>. They needed ${pide}%: you were ${falta} points short.`)}</p>
    <blockquote class="v62-voz">${voz}<cite>— ${esc(nomE)}</cite></blockquote></div>`);
  }catch(err){}
  return r;
 };
}

/* ---------- 66. express también en arengas, entretiempo y prensa ---------- */
function frasesPara(ctx){
 if(ctx==='prensa')return [
  [t3('Sostengo la idea: si el rival complica, ajustamos detalles, pero jugamos a lo nuestro.','Mantenho a ideia: ajustamos detalhes, mas jogamos do nosso jeito.','I stand by the idea: if they make it hard we adjust details, but we play our way.'),t3('Sostener la idea','Manter a ideia','Stand by the idea'),'idea'],
  [t3('Lo primero es el grupo. Confío en estos jugadores y los voy a defender siempre.','O grupo vem primeiro. Confio nestes jogadores.','The group comes first. I trust these players and I will always defend them.'),t3('Cuidar al grupo','Proteger o grupo','Protect the group'),'grupo'],
  [t3('La gente quiere ganar y vamos a ganar. Ese es el compromiso.','A torcida quer vencer e vamos vencer.','The fans want to win and we will win. That is the commitment.'),t3('Prometer resultados','Prometer resultados','Promise results'),'resultado'],
  [t3('Partido a partido. Respetamos al rival y vamos a dar lo mejor.','Jogo a jogo. Respeitamos o rival.','One game at a time. We respect the opponent and will give our best.'),t3('No dar pistas','Não dar pistas','Give nothing away'),'cassette']];
 const V=typeof tmp!=='undefined'&&tmp.vivo,A=V&&V.arenga;
 if(A&&A.intermedio&&V.marc){const yo=V.info&&V.info.soyA?0:1,d=V.marc[yo]-V.marc[1-yo];
  if(d>0)return [[t3('Vamos bien. Mismo orden, nada de regalar la pelota atrás, y matamos cuando se abran.','Vamos bem. Mesma ordem, sem dar a bola atrás.','We are doing well. Same shape, no giveaways at the back, and we kill it when they open up.'),t3('Cuidar la ventaja','Cuidar a vantagem','Protect the lead')],
   [t3('No se terminó nada. Presión arriba como en el primer minuto: el segundo gol los entierra.','Não acabou nada. Pressão alta: o segundo gol os enterra.','Nothing is over. Press high like minute one: a second goal buries them.'),t3('Ir por más','Ir por mais','Go for more')],
   [t3('Están cansados y nosotros no. Pelota al piso, paciencia y que corran ellos.','Eles estão cansados. Bola no chão e paciência.','They are tired and we are not. Ball on the floor, patience, let them chase.'),t3('Manejar el partido','Controlar o jogo','Manage the game')]];
  if(d<0)return [[t3('Tranquilos, hay tiempo. Más amplitud y siempre un apoyo cerca del que tiene la pelota.','Calma, há tempo. Mais amplitude e apoio perto da bola.','Calm, there is time. More width and always a support near the ball.'),t3('Ordenar','Organizar','Reorganise')],
   [t3('Así no. Primera pelota, segunda pelota y cada duelo como si fuera el último.','Assim não. Primeira bola, segunda bola e cada duelo.','Not like this. First ball, second ball, every duel like it is the last.'),t3('Sacudir','Sacudir','Shake them up')],
   [t3('El plan es bueno, falta valentía. Pidan la pelota entre líneas, que el espacio está.','O plano é bom, falta coragem. Peçam a bola entre linhas.','The plan is good, we lack courage. Ask for the ball between the lines; the space is there.'),t3('Confianza en la idea','Confiança na ideia','Trust the idea')]];
  return [[t3('Partido parejo: el que se ordena primero lo gana. Mismo plan, más concentración.','Jogo parelho: quem se organizar primeiro ganha.','Even game: whoever gets organised first wins it. Same plan, more focus.'),t3('Ordenar','Organizar','Reorganise')],
   [t3('Hay que arriesgar un poco más: laterales arriba y llegamos con cinco.','É preciso arriscar mais: laterais no ataque.','We need to risk a bit more: full-backs up and we arrive with five.'),t3('Arriesgar','Arriscar','Take risks')],
   [t3('Ellos también tienen miedo. La primera que tengamos, adentro.','Eles também têm medo. A primeira que tivermos, para dentro.','They are scared too. The first chance we get, we put it away.'),t3('Carácter','Caráter','Character')]];
 }
 return [[t3('Confíen en lo que entrenamos: presión arriba y la pelota al piso. Cada uno sabe su tarea.','Confiem no que treinamos: pressão alta e bola no chão.','Trust what we trained: press high and keep the ball on the floor. Everyone knows their job.'),t3('La idea','A ideia','The idea')],
  [t3('Partido de paciencia: ordenados atrás, sin regalar nada, y cuando haya espacio, a lastimar.','Jogo de paciência: organizados atrás e, com espaço, machucar.','A patient game: organised at the back, give nothing away, and hurt them when space opens.'),t3('Orden','Ordem','Order')],
  [t3('Hoy se gana con carácter: primera pelota, segunda pelota y no dejamos de correr.','Hoje se ganha com caráter: primeira e segunda bola.','Today we win with character: first ball, second ball, and we never stop running.'),t3('Carácter','Caráter','Character')]];
}
window.frasesPara62=frasesPara;
window.fraseExpress62=function(ctx,i){
 const f=frasesPara(ctx)[i];const ta=document.getElementById('discurso-libre');if(!f||!ta)return;
 const d=ta.closest('details');if(d)d.open=true;
 ta.value=f[0];ta.dispatchEvent(new Event('input',{bubbles:true}));
 if(typeof revisarDiscurso==='function')revisarDiscurso(ctx);
 // En la prensa, la frase armada ya trae su intención: se responde sin pasos extra.
 if(ctx==='prensa'&&f[2]){const sel=document.getElementById('intencion-prensa');if(sel&&[...sel.options].some(o=>o.value===f[2])){sel.value=f[2];if(typeof responderPrensa==='function')responderPrensa();}}
};
if(typeof editorDiscurso==='function'){
 const _ed=editorDiscurso;
 editorDiscurso=function(ctx,valor){
  const html=_ed.apply(this,arguments);
  try{
   if(S.modoVoz!=='express')return html;
   const fr=frasesPara(ctx);
   const botones=fr.map((f,i)=>`<button class="btn sec" onclick="fraseExpress62('${ctx}',${i})">${esc(f[0])}<small>${esc(f[1])}</small></button>`).join('');
   return `<p class="mini">${t3('Modo express: elegí una frase. El vestuario y la prensa la leen igual que si la escribieras.','Modo express: escolha uma frase.','Express mode: pick a line. The squad and the press read it as if you had written it.')}</p>
    <div class="v62-frases">${botones}</div>
    <details class="v62-propia"><summary>${t3('Escribir o dictar la mía','Escrever ou ditar a minha','Write or dictate my own')}</summary>${html}</details>`;
  }catch(e){return html;}
 };
}

/* ---------- 69. estado de grabación siempre a la vista ---------- */
let pill=null,t0=0,reloj=null;
function mostrar(on){
 if(on&&!pill){
  t0=Date.now();pill=document.createElement('div');pill.className='v62-rec';pill.setAttribute('role','status');
  pill.innerHTML=`<i></i><span>${t3('Grabando','Gravando','Recording')} <b>0:00</b></span><button type="button">${t3('Detener','Parar','Stop')}</button>`;
  pill.querySelector('button').onclick=()=>{const b=document.querySelector('.v30-rec');if(b)b.click();else if(typeof detenerDictado==='function')detenerDictado();mostrar(false);};
  document.body.appendChild(pill);
  reloj=setInterval(()=>{if(!pill)return;const s=Math.floor((Date.now()-t0)/1000);pill.querySelector('b').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');},500);
 }else if(!on&&pill){pill.remove();pill=null;clearInterval(reloj);}
}
if(typeof MutationObserver!=='undefined')new MutationObserver(()=>mostrar(!!document.querySelector('.v30-rec'))).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class'],childList:true});
})();
