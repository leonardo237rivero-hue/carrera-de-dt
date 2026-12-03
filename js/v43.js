// v43 — La propuesta táctica, una decisión por vez (playtest 43–50, propuesta A elegida por Leo).
// Antes la pantalla mostraba sistema y cuatro momentos juntos. Ahora es un recorrido guiado:
//   0 sistema → 1 dónde recuperás → 2 qué hacés al recuperar → 3 cómo atacás → 4 qué hacés al perderla → resumen.
// Cada paso tiene una sola decisión, qué buscás y qué exponés, y la cancha horizontal (de Codex) más viva:
// zona de recuperación sombreada, jugadores que respiran y la pelota que hace la jugada típica de esa opción.
// No cambia reglas ni el encaje con el club: usa los mismos MOMENTOS, posIdea y v14Momento.
(function(){
if(typeof pintarIdea!=='function'||typeof v14Momento!=='function')return;
const esc=s=>escapeHTML(String(s??''));
const IDX={ofe:0,def:1,tdef:2,tofe:3};
const PASOS=[
 {k:'sis',t:['¿Con qué dibujo arrancás?','Com que desenho começa?','Which shape do you start with?'],s:['El sistema es la base. En cada momento del partido el equipo se mueve desde ahí.','O sistema é a base.','The shape is the base. In every moment the team moves from there.']},
 {k:'def',t:['¿Dónde querés recuperar la pelota?','Onde quer recuperar a bola?','Where do you want to win the ball back?'],s:['Elegí la altura del bloque. Mirá cómo se mueve todo el equipo, no un jugador.','Escolha a altura do bloco.','Pick the height of your block. Watch the whole team move.']},
 {k:'tofe',t:['La recuperaste. ¿Y ahora?','Recuperou. E agora?','You won it. Now what?'],s:['Los primeros segundos después de robar deciden si atacás a un rival desordenado.','Os primeiros segundos decidem.','The first seconds after winning it decide if you catch them disorganised.']},
 {k:'ofe',t:['¿Cómo atacás cuando la tenés?','Como ataca com a bola?','How do you attack with the ball?'],s:['Con la pelota buscás superioridad: más jugadores, mejor ubicados o mejores donde está la pelota.','Com a bola busca superioridade.','With the ball you look for superiority where the ball is.']},
 {k:'tdef',t:['La perdiste. ¿Qué hace el equipo?','Perdeu. O que o time faz?','You lost it. What does the team do?'],s:['El momento más peligroso: el equipo está abierto para atacar.','O momento mais perigoso.','The most dangerous moment: your team is spread out to attack.']},
 {k:'fin',t:['Tu idea, completa','Sua ideia, completa','Your idea, complete'],s:['Repasala momento por momento antes de presentarla. Podés volver a cualquier paso.','Revise antes de apresentar.','Review it moment by moment before you present it.']}
];
const BUSCA={
 def:{alto:[['Recuperar cerca del área rival.','Recuperar perto da área rival.','Win it near their box.'],['Un pase que supere la presión te deja corriendo hacia tu arco.','Um passe que supere a pressão deixa você correndo para trás.','A pass that beats the press leaves you running back.']],
      medio:[['Cerrar el centro y robar en tres cuartos.','Fechar o centro e roubar no meio.','Shut the middle and win it in midfield.'],['Los dejás salir jugando y pueden llegar por afuera.','Deixa sair jogando e chegar por fora.','You let them build and they can go round you.']],
      bajo:[['Que no haya espacio a tu espalda.','Sem espaço nas costas.','No space in behind you.'],['Recuperás lejos del gol y pasás mucho tiempo sin la pelota.','Recupera longe do gol.','You win it far from goal and spend long without the ball.']]},
 tofe:{contra:[['Atacar antes de que se ordenen.','Atacar antes que se organizem.','Attack before they reorganise.'],['Si sale mal, la perdés con el equipo largo.','Se der errado, perde com o time longo.','If it fails, you lose it with the team stretched.']],
       pausa:[['Asegurar la pelota y ordenarte.','Garantir a bola e se organizar.','Keep the ball and get organised.'],['Les das tiempo para replegarse.','Dá tempo para recuarem.','You give them time to drop back.']]},
 ofe:{posicional:[['Superioridad por dentro con pases y apoyos.','Superioridade por dentro com passes.','Superiority inside with passing and support.'],['Si la perdés en la salida, te agarran mal parado.','Se perder na saída, pega você desorganizado.','Lose it while building and you are caught out.']],
      directo:[['Profundidad rápida y ganar la segunda pelota.','Profundidade rápida e segunda bola.','Quick depth and win the second ball.'],['Tenés menos la pelota: tu defensa trabaja más.','Tem menos a bola: sua defesa trabalha mais.','You have the ball less: your defence works more.']]},
 tdef:{presion:[['Recuperarla en cinco segundos, cerca del área rival.','Recuperar em cinco segundos.','Win it back within five seconds near their box.'],['Si superan esa presión, quedan pocos atrás.','Se superam a pressão, ficam poucos atrás.','If they beat it, few are left behind.']],
       repliegue:[['Volver rápido y ordenado detrás de la pelota.','Voltar rápido e organizado.','Get back quickly behind the ball.'],['Les cedés metros y la iniciativa.','Cede metros e a iniciativa.','You concede ground and the initiative.']]}
};
// zona de recuperación (en % del largo de la cancha, tu arco a la izquierda)
const ZONA={alto:[62,96],medio:[36,66],bajo:[4,38]};
// jugada típica: lista de roles por los que pasa la pelota
const JUG={ofe:{posicional:['DFC','MCD','MC','EXD','DC'],directo:['DFC','DC','MC']},tofe:{contra:['MC','EXI','DC'],pausa:['MC','MCD','DFC','MC']}};

function paso(){return Math.max(0,Math.min(PASOS.length-1,tmp.pasoIdea||0));}
function claveCand(){return S.candidatura?S.candidatura.club+'|'+(S.candidatura.i):'';}
function aplicar(){
 const root=document.getElementById('s-idea'),grid=root&&root.querySelector('.v14-idea');if(!grid||!S.candidatura)return;
 const P=PASOS[paso()],k=P.k;root.dataset.paso43=k;
 // cabecera del paso
 let cab=root.querySelector('.v43-cab');
 if(!cab){cab=document.createElement('div');cab.className='v43-cab';grid.before(cab);}
 cab.innerHTML=`<ol class="v43-pasos">${PASOS.map((x,i)=>`<li class="${i<paso()?'ok':i===paso()?'on':''}"><button onclick="irPaso43(${i})">${i===PASOS.length-1?'✓':String(i).padStart(2,'0')}</button></li>`).join('')}</ol>
  <h3 class="v43-tit">${esc(t3(...P.t))}</h3><p class="v43-sub">${esc(t3(...P.s))}</p>`;
 // qué se ve de la columna izquierda
 const izq=grid.firstElementChild;
 izq.querySelectorAll(':scope > .lbl-sel, :scope > .pills').forEach(e=>e.hidden=k!=='sis');
 const filas=izq.querySelectorAll('.mom-fila');
 filas.forEach((f,i)=>{f.hidden=!(k==='fin'||IDX[k]===i);f.classList.toggle('v43-foco',IDX[k]===i);});
 const nota=izq.querySelector('.nota-dato');if(nota)nota.hidden=k!=='fin';
 // buscás / exponés
 izq.querySelector('.v43-be')?.remove();
 if(BUSCA[k]){const b=BUSCA[k][tmp.m[k]];if(b)izq.insertAdjacentHTML('beforeend',`<div class="v43-be"><div><b>${t3('Buscás','Busca','You look for')}</b><p>${esc(t3(...b[0]))}</p></div><div><b>${t3('Exponés','Expõe','You expose')}</b><p>${esc(t3(...b[1]))}</p></div></div>`);}
 // navegación
 izq.querySelector('.v43-nav')?.remove();
 izq.insertAdjacentHTML('beforeend',`<div class="v43-nav">${paso()>0?`<button class="btn sec" onclick="irPaso43(${paso()-1})">← ${t3('Atrás','Voltar','Back')}</button>`:''}${k!=='fin'?`<button class="btn" onclick="irPaso43(${paso()+1})">${t3('Siguiente','Próximo','Next')} →</button>`:''}</div>`);
 const fases=root.querySelector('#v14-fases');if(fases)fases.hidden=k!=='fin';
 const acc=root.querySelector(':scope > .acciones');
 if(acc){const pres=acc.querySelector('.btn:not(.sec)');if(pres)pres.hidden=k!=='fin';}
 // la cancha muestra el momento del paso
 const fase=k==='sis'?'ofe':k==='fin'?(tmp.faseIdea||'ofe'):k;
 if(tmp.faseIdea!==fase||k!=='fin'){tmp.faseIdea=fase;try{moverIdea();}catch(e){}}
 dibujarExtras(fase);setTimeout(()=>{try{if(S.pant==='idea')dibujarExtras(fase);}catch(e){}},90);
}
// sobre la pizarra horizontal de Codex: zona sombreada y la jugada de la pelota
function dibujarExtras(fase){
 const svg=document.querySelector('#s-idea .noche-pizarra');if(!svg)return;
 svg.querySelector('.v43-capa')?.remove();
 const ns='http://www.w3.org/2000/svg',g=document.createElementNS(ns,'g');g.setAttribute('class','v43-capa');
 const X=y=>20+y*10.1,Y=x=>660-x*6.4;
 let h='';
 if(fase==='def'||fase==='tdef'){const z=fase==='def'?ZONA[tmp.m.def]:(tmp.m.tdef==='presion'?[58,92]:[10,45]);
  h+=`<rect class="v43-zona" x="${X(z[0])}" y="34" width="${X(z[1])-X(z[0])}" height="612" rx="6"/><text class="v43-zt" x="${(X(z[0])+X(z[1]))/2}" y="60" text-anchor="middle">${fase==='def'?t3('ACÁ RECUPERÁS','AQUI RECUPERA','YOU WIN IT HERE'):t3('ACÁ LA VAS A BUSCAR','AQUI VAI BUSCAR','YOU HUNT IT HERE')}</text>`;}
 const roles=(JUG[fase]||{})[tmp.m[fase]];
 if(roles){
  const ps=posIdea(tmp.f,tmp.m,fase),usados=new Set(),pts=[];
  roles.forEach(r=>{let i=ps.findIndex((p,j)=>p.rol===r&&!usados.has(j));if(i<0)i=ps.findIndex(p=>p.rol.startsWith(r.slice(0,2)));if(i<0)return;usados.add(i);pts.push([X(ps[i].y),Y(ps[i].x)]);});
  if(pts.length>1){const d='M'+pts.map(p=>p.join(' ')).join(' L');
   h+=`<path class="v43-ruta" d="${d}"/><circle class="v43-pel" r="9"><animateMotion dur="${(pts.length*0.7).toFixed(1)}s" repeatCount="indefinite" path="${d}" keyPoints="0;1;1" keyTimes="0;.8;1" calcMode="linear"/></circle>`;}
 }
 g.innerHTML=h;svg.insertBefore(g,svg.querySelector('g[data-jugador]'));
}
window.irPaso43=function(i){tmp.pasoIdea=Math.max(0,Math.min(PASOS.length-1,i));aplicar();const c=document.querySelector('#s-idea .v43-cab');if(c&&c.getBoundingClientRect().top<0)c.scrollIntoView({behavior:'smooth',block:'start'});};

const _pi=pintarIdea;
pintarIdea=function(){
 if(S.candidatura&&tmp.paso43Clave!==claveCand()){tmp.paso43Clave=claveCand();tmp.pasoIdea=0;}
 const r=_pi.apply(this,arguments);
 try{aplicar();}catch(e){}
 return r;
};
const _vm=v14Momento;
v14Momento=function(){const r=_vm.apply(this,arguments);try{aplicar();}catch(e){}return r;};
if(typeof moverIdea==='function'){const _mv=moverIdea;moverIdea=function(){const r=_mv.apply(this,arguments);try{if(S.pant==='idea'&&PASOS[paso()].k==='fin')dibujarExtras(tmp.faseIdea||'ofe');}catch(e){}return r;};}

const css=`
#s-idea [hidden]{display:none!important}
.v43-pasos li::before,.v43-pasos li::marker{content:none!important;display:none!important}
.v43-cab{margin:6px 0 14px}
.v43-pasos{display:flex;gap:6px;list-style:none;margin:0 0 10px;padding:0;flex-wrap:wrap}
.v43-pasos button{min-width:40px;min-height:34px;border-radius:999px;border:1px solid #ffffff30;background:transparent;color:inherit;font-weight:800;font-size:12px;letter-spacing:.06em;cursor:pointer}
.v43-pasos li.on button{background:var(--ambar,#d0ad64);color:#111;border-color:transparent}
.v43-pasos li.ok button{border-color:#8fe0a8;color:#8fe0a8}
.v43-tit{font-size:clamp(22px,2.6vw,30px);margin:0 0 4px;animation:v43in .4s both}
.v43-sub{margin:0;opacity:.85;max-width:60ch;animation:v43in .4s .08s both}
@keyframes v43in{from{opacity:0;transform:translateY(8px)}}
#s-idea .mom-fila.v43-foco{animation:v43in .4s both}
#s-idea .mom-fila.v43-foco button{font-size:17px;padding:12px 16px;min-height:48px}
.v43-be{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:14px 0;padding:12px 14px;border-top:1px solid #ffffff1f;animation:v43in .4s both}
.v43-be b{color:var(--ambar,#d0ad64);font-size:14px}.v43-be p{margin:4px 0 0;font-size:14px;line-height:1.45}
.v43-nav{display:flex;gap:12px;margin-top:14px;flex-wrap:wrap}
.noche-pizarra g[data-jugador] circle{transform-box:fill-box;transform-origin:center;animation:v43resp 2.6s ease-in-out infinite}
.noche-pizarra g[data-jugador]:nth-of-type(odd) circle{animation-delay:-1.3s}
@keyframes v43resp{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}
.v43-zona{fill:#d0ad64;fill-opacity:.12;stroke:#d0ad64;stroke-opacity:.55;stroke-width:2;stroke-dasharray:10 8;animation:v43zona .5s both}
@keyframes v43zona{from{fill-opacity:0;stroke-opacity:0}}
.v43-zt{fill:#d0ad64;font-size:20px;font-weight:800;letter-spacing:.14em}
.v43-ruta{fill:none;stroke:#fff;stroke-opacity:.55;stroke-width:3;stroke-dasharray:12 10;animation:v43dash 1.2s linear infinite}
@keyframes v43dash{to{stroke-dashoffset:-44}}
.v43-pel{fill:#fff;filter:drop-shadow(0 0 6px #fff)}
@media(max-width:700px){.v43-be{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.noche-pizarra g[data-jugador] circle,.v43-ruta,.v43-tit,.v43-sub{animation:none}}
`;
try{if(typeof document!=='undefined'&&document.createElement){const st=document.createElement('style');st.textContent=css;const pa=document.head||document.documentElement;if(pa&&pa.appendChild)pa.appendChild(st);}}catch(e){}
})();
