// v41 — El partido también se defiende y trae imprevistos (playtest 136 y 100).
//  1. Cuando una llegada animada no termina en gol, se ve cómo se defendió: un corte, el arquero que ataja
//     o la presión que la recupera (según tu plan defensivo cuando defendés vos). Antes solo se veía el ataque.
//  2. Imprevistos en el partido en vivo: una vez por partido (no siempre), en un minuto que no sabés,
//     pasa algo — lluvia, un penal que no cobran, bengalas, un pibe que pide entrar, el DT rival que provoca —
//     y decidís. La decisión mueve la directiva, la hinchada o el vestuario. No toca el marcador.
(function(){
const esc=s=>escapeHTML(String(s??''));

/* ---------- 1. la defensa también se ve ---------- */
function cierreDefensivo(e){
 const V=tmp.vivo,mio=e.l===soyLado();
 if(mio)return {grito:t3('¡ATAJÓ!','DEFENDEU!','SAVED!'),pie:t3('Su arquero llegó justo. La próxima entra.','O goleiro chegou a tempo.','Their keeper got there just in time.'),arquero:true};
 const d=(S.plan&&S.plan.defensa)||'medio';
 if(d==='presion')return {grito:t3('¡RECUPERADA!','RECUPERADA!','WON BACK!'),pie:t3('Tu presión la recuperó antes del área: así se defiende arriba.','Sua pressão recuperou antes da área.','Your press won it back before the box.')};
 if(d==='medio')return {grito:t3('¡CORTE!','CORTE!','CUT OUT!'),pie:t3('El bloque cerró el centro y tu central la cortó.','O bloco fechou o meio e seu zagueiro cortou.','The block shut the middle and your centre-back cut it out.')};
 return {grito:t3('¡TAPÓ!','DEFENDEU!','BLOCKED!'),pie:t3('Replegados y juntos: tu arquero la sacó al córner.','Recuados e juntos: seu goleiro mandou para escanteio.','Deep and compact: your keeper tipped it wide.')};
}
function defender(e,listo){
 const V=tmp.vivo,caja=document.getElementById('v14-jugada');
 if(!caja||!V||S.pant!=='partido'){listo();return;}
 const cancha=caja.querySelector('.v14-jug-cancha'),pel=caja.querySelector('.pel');
 if(!cancha||!pel){listo();return;}
 const C=cierreDefensivo(e),mio=e.l===soyLado();
 caja.className='v14-jugada on defensa '+(mio?'mia':'rival');
 const bx=parseFloat(pel.style.left),by=parseFloat(pel.style.top);
 let quien=C.arquero?caja.querySelector('.tk.d.por'):null;
 if(!quien){let mejor=1e9;caja.querySelectorAll('.tk.d:not(.por)').forEach(t=>{const dx=parseFloat(t.style.left)-bx,dy=parseFloat(t.style.top)-by,dd=dx*dx+dy*dy;if(dd<mejor){mejor=dd;quien=t;}});}
 const pie=caja.querySelector('.v14-jug-pie'),grito=caja.querySelector('.v14-jug-grito');
 if(pie)pie.textContent='';if(grito)grito.textContent='';
 const vigente=()=>S.pant==='partido'&&tmp.vivo===V&&document.body.contains(caja);
 setTimeout(()=>{if(!vigente()){listo();return;}
  if(quien){quien.classList.add('receptor');quien.style.left=bx+'%';quien.style.top=by+'%';}
  setTimeout(()=>{if(!vigente()){listo();return;}
   const sale=C.arquero?[bx<50?bx-24:bx+24,8]:[bx+(bx<50?-18:18),Math.min(92,by+30)];
   pel.style.left=sale[0]+'%';pel.style.top=sale[1]+'%';
   if(grito)grito.textContent=C.grito;if(pie)pie.textContent=C.pie;
   setTimeout(()=>{caja.className='v14-jugada';listo();},1300);
  },560);
 },120);
}
if(typeof animarJugada==='function'){
 const _aj=animarJugada;
 animarJugada=function(e,listo){
  if(!e||e.t==='gol')return _aj.call(this,e,listo);
  return _aj.call(this,e,()=>{try{defender(e,listo);}catch(err){listo();}});
 };
}

/* ---------- 2. imprevistos ---------- */
const IMPREVISTOS=[
 {id:'lluvia',t:['Se larga un diluvio. La pelota frena en los charcos y el rival empieza a tirar pelotazos.','Cai um temporal. A bola para nas poças.','A downpour. The ball stops in the puddles and the rival goes long.'],
  a:{t:['Pelota al piso igual: es nuestra idea','Bola no chão: é nossa ideia','Keep it on the ground: it is our idea'],ef:{ves:3,hin:-1}},
  b:{t:['Que la revienten y a pelear la segunda','Chutão e brigar pela segunda','Hit it long and fight for the second ball'],ef:{hin:3,ves:-2}}},
 {id:'penal',t:['Te bajan en el área y el árbitro dice que siga. La tribuna estalla.','Derrubam na área e o árbitro manda seguir.','A clear foul in the box and the ref waves play on.'],
  a:{t:['Protestar con todo, que se escuche','Protestar com tudo','Protest loudly'],ef:{hin:4,dir:-3}},
  b:{t:['Calma: "seguimos, muchachos"','Calma: "seguimos"','Stay calm: "keep going, lads"'],ef:{dir:3,hin:-2}}},
 {id:'bengalas',t:['Bengalas en la tribuna: el árbitro para el partido y mira al banco.','Sinalizadores na torcida: o jogo para.','Flares in the stands: the ref stops play and looks at you.'],
  a:{t:['Ir a pedirle calma a la hinchada','Pedir calma à torcida','Walk over and ask the fans for calm'],ef:{dir:4,hin:-2}},
  b:{t:['No te metés: es cosa de ellos','Não se mete','Stay out of it'],ef:{hin:2,dir:-3}}},
 {id:'pibe',t:['Un pibe del banco se para al lado tuyo: "déjeme entrar, profe, estoy listo".','Um garoto do banco: "me deixa entrar, professor".','A kid on the bench: "let me on, boss, I\'m ready".'],
  a:{t:['Lo hacés debutar','Faz ele estrear','You give him his debut'],ef:{ves:4,hin:2,dir:-1}},
  b:{t:['"Hoy no, tu momento va a llegar"','"Hoje não"','"Not today, your time will come"'],ef:{ves:-2,dir:1}}},
 {id:'dtrival',t:['El DT rival te grita desde su área técnica. Las cámaras los enfocan a los dos.','O técnico rival grita com você.','The rival coach shouts at you. The cameras are on both of you.'],
  a:{t:['Le respondés','Responde','You answer back'],ef:{hin:3,dir:-3}},
  b:{t:['Ni lo mirás: hablás con tu ayudante','Ignora','You ignore him and talk to your assistant'],ef:{ves:2,dir:1}}},
 {id:'figura',t:['Tu figura se toca el isquio y te mira. Quiere seguir.','Sua estrela sente a coxa e quer seguir.','Your star feels his hamstring and wants to play on.'],
  a:{t:['Que siga: lo necesitamos','Que siga','Let him play on'],ef:{hin:2,ves:-3}},
  b:{t:['Lo cuidás: afuera','Poupa ele','Protect him: off he comes'],ef:{ves:3,hin:-2}}}
];
const NOM={dir:()=>T('directiva'),hin:()=>T('hinchada'),ves:()=>T('vestuario')};
function plan(V){
 if(V.imp37!==undefined)return V.imp37;
 const seed=(V.info&&V.info.rival&&V.info.rival.club.n||'x')+(S.temp&&S.temp.j||0)+(S.anosDirigiendo||0);
 let h=11;for(const ch of seed)h=(h*31+ch.charCodeAt(0))>>>0;
 V.imp37=(h%10)<7?{min:20+(h>>>4)%55,imp:IMPREVISTOS[(h>>>8)%IMPREVISTOS.length],hecho:false}:null;
 return V.imp37;
}
function mostrar(V,P){
 V.pausa=true;P.hecho=true;
 const d=document.createElement('div');d.className='v41-imp';d.setAttribute('role','dialog');
 const I=P.imp;
 d.innerHTML=`<div class="v41-caja"><p class="v41-k">${V.min}' · ${t3('IMPREVISTO','IMPREVISTO','THE UNEXPECTED')}</p><p class="v41-t">${esc(t3(...I.t))}</p>
  <div class="v41-ops">${['a','b'].map(k=>`<button class="btn ${k==='b'?'sec':''}" data-k="${k}">${esc(t3(...I[k].t))}</button>`).join('')}</div>
  <p class="mini v41-nota">${t3('No cambia el marcador: cambia cómo te miran.','Não muda o placar: muda como te veem.','It will not change the score: it changes how they see you.')}</p></div>`;
 document.body.appendChild(d);
 if(typeof sonar==='function')try{sonar('uy');}catch(e){}
 d.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{
  const op=I[b.dataset.k],txt=[];
  Object.entries(op.ef).forEach(([k,v])=>{S.vars[k]=clamp((S.vars[k]||0)+v,0,100);txt.push(`${NOM[k]()} ${v>0?'+':''}${v}`);});
  try{V.ev.push({m:V.min,t:'nota',txt:`⚡ ${t3(...op.t)} (${txt.join(' · ')})`});if(typeof pintarFeedVivo==='function')pintarFeedVivo();}catch(e){}
  try{if(typeof cabecera==='function')cabecera();}catch(e){}
  d.querySelector('.v41-caja').innerHTML=`<p class="v41-k">${t3('DECIDISTE','DECIDIU','YOU DECIDED')}</p><p class="v41-t">${esc(t3(...op.t))}</p><p class="v41-ef">${txt.map(esc).join(' · ')}</p>`;
  setTimeout(()=>{d.classList.add('fuera');setTimeout(()=>d.remove(),350);V.pausa=false;},1500);
 });
}
if(typeof window!=="undefined"&&typeof window.requestAnimationFrame==="function")setInterval(()=>{
 try{
  const V=tmp&&tmp.vivo;if(!V||S.pant!=='partido'||!V.min||V.res&&V.cerrado||V.rapido||tmp.labActivo)return;
  if(V.min>=90||V.pausa||document.querySelector('.v41-imp')||document.querySelector('#v14-jugada.on'))return;
  const P=plan(V);if(!P||P.hecho||V.min<P.min)return;
  mostrar(V,P);
 }catch(e){}
},120);

const css=`
.v14-jugada.defensa .v14-jug-grito{color:#8fd3ff;text-shadow:0 0 18px #4aa8ff}
.v41-imp{position:fixed;inset:0;z-index:9000;display:grid;place-items:center;background:#000a;padding:16px max(16px,env(safe-area-inset-left,0px));animation:v41in .3s both}
.v41-imp.fuera{animation:v41out .3s both}@keyframes v41in{from{opacity:0}}@keyframes v41out{to{opacity:0}}
.v41-caja{max-width:520px;width:100%;background:#0f1412;border:1px solid #e9c84a66;border-radius:14px;padding:20px;box-shadow:0 20px 60px #000c;animation:v41sube .4s both}
@keyframes v41sube{from{transform:translateY(16px) scale(.97);opacity:0}}
.v41-k{font-size:12px;font-weight:800;letter-spacing:.16em;color:var(--ambar,#e9c84a);margin:0 0 8px}
.v41-t{font-size:19px;line-height:1.4;margin:0 0 14px}
.v41-ops{display:grid;gap:10px}.v41-ops .btn{width:100%;text-align:left}
.v41-nota{opacity:.7;margin:12px 0 0}.v41-ef{font-weight:800;color:#f0d77a;margin:0}
`;
try{if(typeof document!=='undefined'&&document.createElement){const st=document.createElement('style');st.textContent=css;const pa=document.head||document.documentElement;if(pa&&pa.appendChild)pa.appendChild(st);}}catch(e){}
})();
