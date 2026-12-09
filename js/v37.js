// v37 — Plan de juego para el jugador casual (playtest 89–92).
//  1. Antes de decidir, 30 segundos de fútbol: los tres momentos del juego y los tipos de superioridad,
//     con un 3 contra 2 que se mueve. Se ve abierta la primera vez; después queda a un toque.
//  2. "Tu equipo hoy": tres fortalezas y tres debilidades del once contra la liga, y qué conviene entrenar.
//  3. Las tarjetas de foco: un veredicto grande (Fuerte / Parejo / Flojo), el duelo de números contra
//     el rival más importante ("3 v 2") y una sola línea. Entran animadas.
//  4. "Tu tiempo en el banco" deja de ser un desplegable chico: tres tarjetas grandes con lo que significa cada modo.
(function(){
if(typeof pintarPlan!=='function'||typeof lecturaFoco!=='function')return;
const esc=s=>escapeHTML(String(s??''));

/* ---------- datos: fortalezas y debilidades ---------- */
const ATR_TXT=[
 {f:['Definición','Definição','Finishing'],bien:['tus delanteros castigan cada centro y cada pelotazo','seus atacantes castigam cada cruzamento','your forwards punish crosses and long balls'],mal:['te cuesta convertir lo que generás','custa converter o que cria','you struggle to finish what you create']},
 {f:['Juego por dentro','Jogo por dentro','Play through the middle'],bien:['salís jugando y rompés líneas con pases','sai jogando e quebra linhas','you play out and break lines'],mal:['si te presionan, la pelota quema','se pressionam, a bola queima','under pressure the ball burns']},
 {f:['Defensa','Defesa','Defending'],bien:['el bloque aguanta aunque te ataquen mucho','o bloco aguenta','your block holds even under pressure'],mal:['atrás sufrís cuando te atacan con gente','atrás sofre quando atacam com gente','you suffer when they attack in numbers']},
 {f:['Presión','Pressão','Pressing'],bien:['recuperás la pelota cerca del arco rival','recupera a bola perto do gol rival','you win the ball high up the pitch'],mal:['cuando presionás, te saltan','quando pressiona, passam por você','when you press, they play through you']}
];
function promedioLiga(){
 const TT=S.temp,riv=(TT.equipos.length?TT.equipos:(TT.copa?TT.copa.equipos:[])).filter(e=>!e.yo&&e.attrs);
 if(!riv.length)return [60,60,60,60];
 return [0,1,2,3].map(i=>riv.reduce((s,e)=>s+e.attrs[i],0)/riv.length);
}
function equipoHoy(L3){
 const yo=yoParaPlan(),pro=promedioLiga(),items=[];
 yo.attrs.forEach((v,i)=>{const d=v-pro[i];items.push({s:d/8,tit:t3(...ATR_TXT[i].f),txt:Math.abs(d)<2?t3('en la media de la liga: ni te salva ni te hunde','na média da liga','league average: neither saves nor sinks you'):t3(...(d>0?ATR_TXT[i].bien:ATR_TXT[i].mal)),dato:`${v} ${t3('vs','vs','vs')} ${Math.round(pro[i])} ${t3('de la liga','da liga','league avg')}`,fase:i===1?'salida':i===3?'defensa':i===0?'llegada':null});});
 L3.forEach(x=>{if(!x.n)return;const s=(x.gana-x.pierde)/x.n;
  items.push({s,tit:t3(...[x.F.n.es,x.F.n.pt,x.F.n.en]),fase:x.F.id,
   txt:s>=0?t3(`“${L(x.op.n)}” le gana a ${x.gana} de ${x.n} rivales`,`“${L(x.op.n)}” vence ${x.gana} de ${x.n}`,`“${L(x.op.n)}” beats ${x.gana} of ${x.n} opponents`)
    :t3(`“${L(x.op.n)}” pierde contra ${x.pierde} de ${x.n} rivales`,`“${L(x.op.n)}” perde para ${x.pierde} de ${x.n}`,`“${L(x.op.n)}” loses to ${x.pierde} of ${x.n} opponents`),dato:''});});
 items.sort((a,b)=>b.s-a.s);
 return {fuertes:items.slice(0,3),flojas:items.slice(-3).reverse()};
}
// lo que más partidos te hace perder: ahí el foco reduce la desventaja a la mitad
function recomendado(L3){let m=null;L3.forEach(x=>{if(!m||x.pierde>m.pierde||(x.pierde===m.pierde&&x.gana<m.gana))m=x;});return m;}

/* ---------- 1. los momentos y las superioridades ---------- */
function bloqueIntro(abierta){
 return `<details class="v37-intro" ${abierta?'open':''} ontoggle="if(this.open){S.introSup37=1}">
 <summary><span>${t3('Antes de decidir · 30 segundos de fútbol','Antes de decidir · 30 segundos de futebol','Before you decide · 30 seconds of football')}</span><small>${t3('Los momentos del partido y las superioridades','Os momentos e as superioridades','Match moments and superiorities')}</small></summary>
 <div class="v37-intro-cuerpo">
  <div class="v37-mom">
   <p class="v37-k">${t3('1 · UN PARTIDO TIENE MOMENTOS','1 · UM JOGO TEM MOMENTOS','1 · A MATCH HAS MOMENTS')}</p>
   <ol>
    <li><b>${t3('Salir con la pelota','Sair com a bola','Building out')}</b><span>${t3('Tu arquero la tiene y ellos suben a apretar.','Seu goleiro tem a bola e eles sobem.','Your keeper has it and they push up.')}</span></li>
    <li><b>${t3('Recuperarla','Recuperar','Winning it back')}</b><span>${t3('La tienen ellos. ¿Los apretás arriba o los esperás?','Eles têm. Pressiona ou espera?','They have it. Press high or wait?')}</span></li>
    <li><b>${t3('Llegar al arco','Chegar ao gol','Getting to goal')}</b><span>${t3('Cerca del área: por dentro, por afuera o con centros.','Perto da área: por dentro, por fora ou cruzando.','Near the box: inside, wide or crosses.')}</span></li>
   </ol>
   <p class="mini">${t3('Abajo ves cómo le va a tu idea en cada uno. Este año entrenás uno a fondo.','Abaixo você vê cada um. Este ano treina um a fundo.','Below you see each one. This year you train one in depth.')}</p>
  </div>
  <div class="v37-sup">
   <p class="v37-k">${t3('2 · SE GANA CON SUPERIORIDAD','2 · GANHA-SE COM SUPERIORIDADE','2 · YOU WIN WITH SUPERIORITY')}</p>
   <svg class="v37-3v2" viewBox="0 0 120 70" aria-hidden="true"><rect x="1" y="1" width="118" height="68" rx="6"/>
    <circle class="mi a" cx="30" cy="50" r="6"/><circle class="mi b" cx="60" cy="56" r="6"/><circle class="mi c" cx="90" cy="50" r="6"/>
    <circle class="el a" cx="48" cy="26" r="6"/><circle class="el b" cx="72" cy="26" r="6"/><circle class="pel" cx="60" cy="49" r="3"/></svg>
   <ul>
    <li><b>${t3('Numérica','Numérica','Numerical')}</b> · ${t3('ser más donde está la pelota: 3 contra 2. Uno siempre queda libre.','ser mais onde está a bola: 3 contra 2.','more players where the ball is: 3 v 2. One is always free.')}</li>
    <li><b>${t3('Posicional','Posicional','Positional')}</b> · ${t3('pararte donde no te pueden marcar: entre líneas, a la espalda.','posicionar-se onde não marcam: entre linhas.','standing where they cannot mark you: between the lines.')}</li>
    <li><b>${t3('De calidad','De qualidade','Quality')}</b> · ${t3('tu mejor jugador contra el más flojo de ellos.','seu melhor contra o mais fraco deles.','your best player against their weakest.')}</li>
   </ul>
   <p class="mini">${t3('En cada tarjeta vas a ver el duelo en números, por ejemplo “3 v 2”: si tenés más, ese momento es tuyo.','Em cada cartão verá o duelo em números, ex.: “3 v 2”.','Each card shows the duel in numbers, e.g. “3 v 2”: more means that moment is yours.')}</p>
  </div>
 </div></details>`;
}

/* ---------- 2. tu equipo hoy ---------- */
function bloqueEquipo(L3,rec){
 const E=equipoHoy(L3);
 const fila=(x,cl)=>`<li class="${cl}"><b>${esc(x.tit)}</b></li>`;
 const filaLarga=(x,cl)=>`<li class="${cl}"><b>${esc(x.tit)}</b><span>${esc(x.txt)}${x.dato?` <small>(${esc(x.dato)})</small>`:''}</span></li>`;
 return `<div class="v37-equipo">
  <p class="v37-k">${t3('TU EQUIPO HOY · LO QUE VE TU AYUDANTE','SEU TIME HOJE','YOUR TEAM TODAY')}</p>
  <div class="v37-fd"><div><h4>${t3('Fortalezas','Fortalezas','Strengths')}</h4><ul>${E.fuertes.map(x=>fila(x,x.s>=0?'ok':'neutro')).join('')}</ul></div>
  <div><h4>${t3('Debilidades','Fraquezas','Weaknesses')}</h4><ul>${E.flojas.map(x=>fila(x,x.s<0?'mal':'neutro')).join('')}</ul></div></div>
  <details class="v37-mas"><summary>${t3('Ver el detalle de tu ayudante','Ver o detalhe','See your assistant\'s detail')}</summary><div class="v37-fd v37-fd-largo"><ul>${E.fuertes.map(x=>filaLarga(x,x.s>=0?'ok':'neutro')).join('')}</ul><ul>${E.flojas.map(x=>filaLarga(x,x.s<0?'mal':'neutro')).join('')}</ul></div></details>
  ${rec?`<p class="v37-reco">${t3('Qué entrenar','O que treinar','What to train')}: <b>${esc(L(rec.F.n))}</b>. ${rec.pierde?t3(`Es donde más partidos se te escapan (${rec.pierde} de ${rec.n} rivales).`,`É onde mais escapa (${rec.pierde} de ${rec.n}).`,`It's where you lose most (${rec.pierde} of ${rec.n}).`):t3('No perdés en ningún momento: cualquiera suma, este es el más parejo.','Não perde em nenhum: este é o mais equilibrado.','You lose nowhere: this is the tightest one.')}</p>`:''}
 </div>`;
}

/* ---------- 3. tarjetas de foco, claras y animadas ---------- */
function tarjeta(x,i,rec,rv){
 const n=x.n||1,r=(x.gana-x.pierde)/n;
 const ver=r>=.5?['fuerte',t3('Fuerte','Forte','Strong')]:r>-.15?['parejo',t3('Parejo','Equilibrado','Even')]:['flojo',t3('Flojo','Fraco','Weak')];
 let duelo='';
 try{if(rv){const v=ventaja(x.F.id,x.op.id,yoParaPlan(),{f:rv.f,e:rv.e,attrs:rv.attrs},autoSiJuego(tmp.f,tmp.e));if(v&&v.mios!=null&&v.suyos!=null)duelo=`<span class="v37-duelo ${v.mios>v.suyos?'ok':v.mios<v.suyos?'mal':''}"><b>${v.suyos?`${v.mios} v ${v.suyos}`:t3('Libre','Livre','Free')}</b><small>${rv.clasico?t3('en el clásico','no clássico','in the derby'):esc(rv.club.n)}</small></span>`;}}catch(e){}
 const linea=x.pierde?t3(`Te cuesta contra ${x.pierde} de ${x.n} rivales.`,`Custa contra ${x.pierde} de ${x.n}.`,`Struggles against ${x.pierde} of ${x.n}.`):t3(`Le ganás a casi todos (${x.gana} de ${x.n}).`,`Vence quase todos (${x.gana} de ${x.n}).`,`Beats almost everyone (${x.gana} of ${x.n}).`);
 return `<small>${esc(L(x.F.n))}</small>${rec&&rec.F.id===x.F.id?`<em class="v37-badge">${t3('Recomendado','Recomendado','Recommended')}</em>`:''}
  <div class="v37-cab"><span class="v37-ver ${ver[0]}">${ver[1]}</span>${duelo}</div>
  <b>${esc(L(x.op.n))}</b>
  <span class="v14-foco-dato v37-barra"><i class="mal" style="--w:${x.n?x.pierde/x.n*100:0}%"></i><i class="ok" style="--w:${x.n?x.gana/x.n*100:0}%"></i></span>
  <span class="sub">${linea}</span>`;
}

/* ---------- 4. tu tiempo en el banco ---------- */
const RITMOS=[
 ['esencial',['Esencial','Essencial','Essential'],['Vivís una noche grande y las finales. El resto lo juega tu plan.','Vive uma noite grande e as finais.','You live one big night and the finals.'],'★'],
 ['completo',['Más intervención','Mais intervenção','More involvement'],['Hasta dos noches grandes y las finales desde el banco.','Até duas noites e as finais.','Up to two big nights and the finals.'],'★★'],
 ['resumen',['Resumen','Resumo','Summary'],['Simulás toda la campaña con tu plan. Rápido, sin partidos en vivo.','Simula a campanha toda.','Simulate the whole campaign with your plan.'],'▶▶']
];
function bloqueRitmo(){
 const act=typeof ritmoCarrera==='function'?ritmoCarrera():'esencial';
 return `<div class="v37-ritmo"><p class="v37-k">${t3('TU MODO DE JUEGO','SEU MODO DE JOGO','YOUR GAME MODE')}</p>
  <h3>${t3('¿Cuánto querés vivir desde el banco?','Quanto quer viver do banco?','How much do you want to live from the bench?')}</h3>
  <p class="mini">${t3('Los partidos que no vivís se simulan con tu plan. Lo podés cambiar cuando quieras.','Os jogos que não vive são simulados.','Matches you skip are simulated with your plan. Change it any time.')}</p>
  <div class="v37-ritmos">${RITMOS.map(([id,n,d,ic])=>`<button class="card ${act===id?'sel':''}" onclick="elegirRitmo37('${id}')"><span class="v37-ic">${ic}</span><b>${t3(...n)}</b><span class="sub">${t3(...d)}</span></button>`).join('')}</div></div>`;
}
window.elegirRitmo37=function(id){try{cambiarRitmoCarrera(id);}catch(e){}document.querySelectorAll('.v37-ritmos .card').forEach(b=>b.classList.toggle('sel',b.getAttribute('onclick').includes(`'${id}'`)));};

/* ---------- armado ---------- */
const _pl=pintarPlan;
pintarPlan=function(){
 const r=_pl.apply(this,arguments);
 try{
  if(tmp.paso>0)return r;
  const root=document.querySelector('#s-planteo .v14-plan');if(!root||root.querySelector('.v37-intro'))return r;
  const L3=lecturaFoco(),rec=recomendado(L3),rv=S.rivalPlan;
  const h2=root.querySelector('h2');
  if(h2)h2.insertAdjacentHTML('afterend',bloqueIntro(false));
  const focos=root.querySelector('.v14-focos');
  if(focos){
   const p=focos.previousElementSibling;
   if(p&&p.tagName==='P'){p.className='v37-corto';p.textContent=t3('Elegí UNO para entrenar a fondo este año. Donde te cuesta, el entrenamiento te reduce la desventaja a la mitad.','Escolha UM para treinar a fundo. Onde custa, a desvantagem cai pela metade.','Pick ONE to train in depth. Where you struggle, training halves the disadvantage.');}
   focos.insertAdjacentHTML('beforebegin',bloqueEquipo(L3,rec));
   focos.classList.add('v37-focos');
   [...focos.querySelectorAll('.card')].forEach((b,i)=>{const x=L3[i];if(!x)return;b.innerHTML=tarjeta(x,i,rec,rv);b.style.setProperty('--k',i);});
  }
  const rit=root.querySelector('.ritmo-carrera');
  if(rit){rit.insertAdjacentHTML('afterend',bloqueRitmo());rit.remove();}
  const nota=[...document.querySelectorAll('#s-planteo p')].find(p=>/modo de juego: cuántos partidos/.test(p.textContent));if(nota)nota.remove();
 }catch(e){console.error(e)}
 return r;
};

const css=`
.v37-k{font:800 11px var(--cond,inherit);letter-spacing:.14em;color:var(--ambar,#e9c84a);margin:0 0 8px}
.v37-intro{border:1px solid #ffffff1f;border-radius:14px;background:linear-gradient(135deg,#ffffff0a,#ffffff03);margin:10px 0 16px;overflow:hidden}
.v37-intro>summary{cursor:pointer;list-style:none;padding:14px 16px;display:flex;flex-direction:column;gap:2px}
.v37-intro>summary::-webkit-details-marker{display:none}
.v37-intro>summary span{font-weight:800;font-size:16px}.v37-intro>summary span::before{content:"▸ ";color:var(--ambar,#e9c84a)}
.v37-intro[open]>summary span::before{content:"▾ "}
.v37-intro>summary small{opacity:.7}
.v37-intro-cuerpo{display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:0 16px 16px;animation:v31fade .45s both}
@media(max-width:760px){.v37-intro-cuerpo{grid-template-columns:1fr}}
.v37-mom ol{margin:0;padding-left:1.2em;display:grid;gap:8px}.v37-mom li b{display:block}.v37-mom li span{opacity:.8;font-size:.92em}
.v37-sup ul{margin:8px 0;padding-left:1.1em;display:grid;gap:6px;font-size:.94em}
.v37-3v2{width:100%;max-width:240px;display:block;margin:2px 0 6px}
.v37-3v2 rect{fill:#1d5e35;stroke:#ffffff40}
.v37-3v2 .mi{fill:#7fc4ff;stroke:#fff;stroke-width:1.2}.v37-3v2 .el{fill:#f0d77a;stroke:#333;stroke-width:1.2}
.v37-3v2 .pel{fill:#fff;animation:v37pase 3.6s ease-in-out infinite}
.v37-3v2 .el.a{animation:v37sal 3.6s ease-in-out infinite}
@keyframes v37pase{0%,15%{transform:translate(0,0)}35%,55%{transform:translate(-30px,1px)}75%,100%{transform:translate(30px,1px)}}
@keyframes v37sal{0%,15%{transform:translate(0,0)}35%,55%{transform:translate(-14px,14px)}75%,100%{transform:translate(0,8px)}}
.v37-corto{font-size:15px;margin:4px 0 10px}
.v37-equipo{border:1px solid #ffffff1a;border-radius:14px;padding:14px 16px;margin:6px 0 14px;background:#ffffff06}
.v37-mas{margin:6px 0}.v37-mas summary{cursor:pointer;font-size:12px;opacity:.7}.v37-fd-largo{margin-top:8px}
.v37-fd{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:620px){.v37-fd{grid-template-columns:1fr}}
.v37-fd h4{margin:0 0 6px;font-size:14px}.v37-fd ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.v37-fd li{padding-left:12px;border-left:3px solid #ffffff30;animation:v31fade .45s both}
.v37-fd li::before,.v37-fd li::after{content:none!important;display:none!important}
.v37-fd li.ok{border-color:var(--verde,#59c27a)}.v37-fd li.mal{border-color:var(--rojo,#e8604c)}
.v37-fd li b{display:block;font-size:14px}.v37-fd li span{font-size:13px;opacity:.85}.v37-fd li small{opacity:.65}
.v37-reco{margin:12px 0 0;padding:10px 12px;border-radius:10px;background:#e9c84a14;border:1px solid #e9c84a40}
.v37-focos .card{position:relative;animation:v37entra .5s both;animation-delay:calc(var(--k,0) * .12s)}
@keyframes v37entra{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.v37-cab{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:6px 0 4px}
.v37-ver{font-weight:900;font-size:13px;letter-spacing:.06em;text-transform:uppercase;padding:3px 9px;border-radius:999px}
.v37-ver.fuerte{background:#59c27a26;color:#8fe0a8}.v37-ver.parejo{background:#e9c84a22;color:#f0d77a}.v37-ver.flojo{background:#e8604c26;color:#ff9a8a}
.v37-duelo{display:flex;flex-direction:column;align-items:flex-end;line-height:1}
.v37-duelo b{font-size:26px!important;margin:0!important;font-weight:900}.v37-duelo small{font-size:10px!important;letter-spacing:.05em!important;text-transform:none!important}
.v37-duelo.ok b{color:#8fe0a8}.v37-duelo.mal b{color:#ff9a8a}
.v37-badge{position:absolute;top:-9px;right:12px;font-style:normal;font-size:11px;font-weight:800;background:var(--ambar,#e9c84a);color:#111;padding:2px 8px;border-radius:999px}
.v37-barra i{width:0;transition:width .9s cubic-bezier(.2,.8,.2,1)}
.v37-focos .card .v37-barra i{animation:v37barra .9s .25s both}
@keyframes v37barra{from{width:0}to{width:var(--w)}}
.v37-focos .card .v37-barra i{width:var(--w)}
.v37-ritmo{margin:22px 0 8px;padding:16px;border:1px solid #e9c84a55;border-radius:14px;background:linear-gradient(135deg,#e9c84a12,#ffffff04)}
.v37-ritmo h3{margin:0 0 4px;font-size:20px}
.v37-ritmos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:12px}@media(max-width:620px){.v37-ritmos{grid-template-columns:1fr}}
.v37-ritmos .card{margin:0;padding:14px;text-align:left}.v37-ritmos .card b{display:block;font-size:17px;margin:4px 0}
.v37-ritmos .card.sel{outline:2px solid var(--ambar,#e9c84a)}
.v37-ic{font-size:13px;color:var(--ambar,#e9c84a);letter-spacing:.1em}
`;
try{if(typeof document!=='undefined'&&document.createElement){const st=document.createElement('style');st.textContent=css;const pa=document.head||document.documentElement;if(pa&&pa.appendChild)pa.appendChild(st);}}catch(e){}
})();
