// v51 — Qué significa cada indicador de arriba (playtest 77: "indicadores animados y qué significa cada uno").
// Tocar Directiva, Hinchada, Vestuario o Plata abre una ficha corta: qué es, cómo estás hoy,
// qué lo mueve y qué efecto tiene en el juego. Los efectos son los del motor:
//  · vestuario: cohesión del equipo (rinde hasta 6% más o menos según el número);
//  · hinchada: empuje de local (a favor arriba de 50, en contra abajo);
//  · directiva: si al cierre del año queda debajo de tu umbral (según tu perfil), te echan;
//  · plata: refuerzos en el mercado.
// La primera vez que aparece la cabecera con números, un aviso chico dice "tocá un número para ver qué significa".
(function(){
if(typeof cabecera!=='function')return;
const esc=s=>escapeHTML(String(s??''));
function umbral(){try{return S.arq&&S.arq.id==='ganador'?26:S.arq&&S.arq.id==='bombero'?12:18;}catch(e){return 18;}}
function ficha(k){
 const v=k==='pl'?(S.presupuesto||0):Math.round((S.vars&&S.vars[k])||0);
 const tono=k==='pl'?(v>=40?'ok':v<15?'mal':'med'):(v>=60?'ok':v<40?'mal':'med');
 const F={
  dir:{n:T('directiva'),que:t3('Lo que piensan de vos el presidente y la comisión.','O que a diretoria pensa de você.','What the president and the board think of you.'),
   hoy:v>=60?t3('Te bancan: hay margen para equivocarse.','Te bancam.','They back you: there is room for mistakes.'):v<40?t3('Te miran de reojo.','Te olham de lado.','They are wary of you.'):t3('Esperan resultados, sin apuro.','Esperam resultados.','They expect results, no rush.'),
   mueve:t3('Ganar, cumplir el objetivo del año, cómo manejás la prensa y las crisis.','Vencer, cumprir o objetivo, imprensa e crises.','Winning, meeting the season goal, how you handle the press and crises.'),
   efecto:t3(`Si al cierre del año queda debajo de ${umbral()}, te echan.`,`Se fechar o ano abaixo de ${umbral()}, você é demitido.`,`If it ends the year below ${umbral()}, you are sacked.`)},
  hin:{n:T('hinchada'),que:t3('Cómo te ve la tribuna.','Como a torcida te vê.','How the stands see you.'),
   hoy:v>=60?t3('Está con vos.','Está com você.','They are with you.'):v<40?t3('Desconfían.','Desconfiam.','They doubt you.'):t3('Expectantes.','Expectantes.','Waiting to see.'),
   mueve:t3('Ganar, el clásico (vale doble), jugar como prometiste y los imprevistos.','Vencer, o clássico e os imprevistos.','Winning, the derby (counts double), playing as you promised, and the unexpected moments.'),
   efecto:v>=50?t3('De local empuja a favor: tu equipo rinde un poco más en casa.','Em casa empurra a favor.','At home it pushes for you: your team gives a little more.'):t3('De local pesa en contra: tu equipo rinde un poco menos en casa.','Em casa pesa contra.','At home it weighs against you: your team gives a little less.')},
  ves:{n:T('vestuario'),que:t3('Si el grupo te compra o no.','Se o grupo te compra.','Whether the squad buys into you.'),
   hoy:v>=60?t3('El grupo te compra.','O grupo te compra.','The squad buys in.'):v<40?t3('Grupo partido.','Grupo rachado.','A split squad.'):t3('Te escuchan. Hay que ganárselos.','Te escutam.','They listen. You still have to win them over.'),
   mueve:t3('Tus charlas, a quién ponés, cómo tratás a los referentes y a los pibes, ganar.','Suas conversas, quem escala, vencer.','Your talks, who you pick, how you treat the leaders and the kids, winning.'),
   efecto:(()=>{const d=Math.round((0.94+v/100*0.12-1)*100);if(Math.abs(d)<1)return t3('Cohesión: hoy el equipo rinde lo que da el plantel. Arriba de 60 rinde más; abajo de 40, menos.','Coesão: rende o que o elenco dá.','Cohesion: today the team performs at the squad\'s level. Above 60 it gives more; below 40, less.');
    return d>0?t3(`Cohesión: el equipo rinde ${d}% más de lo que da el plantel.`,`Coesão: rende ${d}% a mais.`,`Cohesion: the team performs ${d}% above the squad's level.`):t3(`Cohesión: el equipo rinde ${-d}% menos de lo que da el plantel.`,`Coesão: rende ${-d}% a menos.`,`Cohesion: the team performs ${-d}% below the squad's level.`);})()},
  pl:{n:T('plata'),que:t3('El presupuesto para el mercado.','O orçamento do mercado.','The transfer budget.'),
   hoy:v>=40?t3('Hay para traer refuerzos de verdad.','Dá para reforços.','Enough for real signings.'):v<15?t3('Casi nada: se arma con lo que hay y con los pibes.','Quase nada.','Almost nothing: make do with what you have and the kids.'):t3('Alcanza para un refuerzo puntual.','Dá para um reforço.','Enough for one targeted signing.'),
   mueve:t3('Taquilla cuando ganás de local, premios de copa, clasificar a la copa internacional y el balance del año.','Bilheteria, prêmios e o balanço do ano.','Gate money when you win at home, cup prizes, qualifying for the continental cup and the end-of-year balance.'),
   efecto:t3('Con más plata, mejores refuerzos en el mercado.','Mais dinheiro, melhores reforços.','More money, better signings in the market.')}
 }[k];
 if(!F)return '';
 return `<div class="v51-ficha" role="dialog"><div class="v51-top"><b>${esc(F.n)}</b><span class="v51-num ${tono}">${v}</span><button class="v51-x" aria-label="${t3('Cerrar','Fechar','Close')}">×</button></div>
  <p class="v51-hoy ${tono}">${esc(F.hoy)}</p>
  <dl><dt>${t3('Qué es','O que é','What it is')}</dt><dd>${esc(F.que)}</dd>
  <dt>${t3('Qué lo mueve','O que move','What moves it')}</dt><dd>${esc(F.mueve)}</dd>
  <dt>${t3('Qué hace en el juego','O que faz no jogo','What it does in the game')}</dt><dd>${esc(F.efecto)}</dd></dl></div>`;
}
let abierta=null;
function cerrar(){abierta=null;document.querySelectorAll('.v51-ficha').forEach(x=>x.remove());}
function abrir(h,k){
 cerrar();abierta=k;
 h.insertAdjacentHTML('beforeend',ficha(k));
 const f=h.querySelector('.v51-ficha');if(!f)return;
 const r=f.getBoundingClientRect();if(r.right>window.innerWidth-8)f.style.left=`${Math.max(8-h.getBoundingClientRect().left,window.innerWidth-8-r.width-h.getBoundingClientRect().left)}px`;
 f.querySelector('.v51-x').onclick=e=>{e.stopPropagation();cerrar();};
 try{S.v51visto=true;}catch(e){}
}
if(typeof document!=='undefined'&&document.addEventListener){
 document.addEventListener('click',e=>{if(!e.target.closest('.v51-ficha')&&!e.target.closest('#cab .hstat'))cerrar();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')cerrar();});
}

const _cab=cabecera;
cabecera=function(){
 const out=_cab.apply(this,arguments);
 try{
  const c=document.getElementById('cab');if(!c||c.hidden||!S.vars)return out;
  const orden=S.esSeleccion?['dir','hin','ves']:['dir','hin','ves','pl'];
  const hs=c.querySelectorAll('.hstat');if(!hs.length)return out;
  hs.forEach((h,i)=>{const k=orden[i];if(!k||h.dataset.v51)return;h.dataset.v51=k;h.tabIndex=0;h.setAttribute('role','button');
   h.setAttribute('aria-label',(h.querySelector('span')||{}).textContent+' — '+t3('qué significa','o que significa','what it means'));
   h.addEventListener('click',e=>{if(e.target.closest('.v51-ficha'))return;e.stopPropagation();h.querySelector('.v51-ficha')?cerrar():abrir(h,k);});
   h.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();abrir(h,k);}});});
  if(abierta){const i=orden.indexOf(abierta);if(hs[i]&&!hs[i].querySelector('.v51-ficha')){const k=abierta;abrir(hs[i],k);}}
  if(!S.v51visto&&!c.querySelector('.v51-aviso')){const p=hs[hs.length-1].parentElement;if(p)p.insertAdjacentHTML('beforeend',`<span class="v51-aviso">${t3('Tocá un número para ver qué significa','Toque um número para ver o que significa','Tap a number to see what it means')}</span>`);}
  if(S.v51visto)c.querySelectorAll('.v51-aviso').forEach(x=>x.remove());
 }catch(e){}
 return out;
};

const css=`
#cab .hstat[data-v51]{position:relative;cursor:pointer}
#cab .hstat[data-v51]:hover span,#cab .hstat[data-v51]:focus-visible span{text-decoration:underline dotted;text-underline-offset:3px}
#cab .hstat[data-v51]:focus-visible{outline:2px solid var(--ambar,#e9c84a);outline-offset:3px}
.v51-ficha{position:absolute;top:calc(100% + 8px);left:0;z-index:950;width:min(320px,calc(100vw - 24px));padding:12px 14px;border-radius:12px;background:#0f1412;border:1px solid #e9c84a55;box-shadow:0 16px 40px #000c;text-align:left;cursor:default;animation:v51in .2s both;white-space:normal}
@keyframes v51in{from{opacity:0;transform:translateY(-4px)}}
.v51-top{display:flex;align-items:center;gap:8px;margin-bottom:6px}.v51-top b{font-size:15px}
.v51-num{font-weight:800;padding:1px 8px;border-radius:999px;background:#ffffff14}
.v51-num.ok,.v51-hoy.ok{color:#8fe0a8}.v51-num.mal,.v51-hoy.mal{color:#ff9a8a}.v51-num.med,.v51-hoy.med{color:#f0d77a}
.v51-x{margin-left:auto;background:none;border:0;color:inherit;font-size:20px;line-height:1;cursor:pointer;padding:0 4px;min-width:32px;min-height:32px}
.v51-hoy{margin:0 0 8px;font-weight:700}
.v51-ficha dl{margin:0;display:grid;gap:2px}
.v51-ficha dt{font-size:10px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;opacity:.6;margin-top:6px}
.v51-ficha dd{margin:0;font-size:13px;line-height:1.4}
.v51-aviso{font-size:11px;opacity:.65;align-self:center;white-space:nowrap;animation:v51in .4s .6s both}
@media(max-width:640px){.v51-aviso{display:none}}
`;
try{if(typeof document!=='undefined'&&document.createElement){const st=document.createElement('style');st.textContent=css;const pa=document.head||document.documentElement;if(pa&&pa.appendChild)pa.appendChild(st);}}catch(e){}
})();
