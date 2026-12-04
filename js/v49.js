// v49 — La pizarra y el dominio del partido en vivo se entienden y sirven para algo (playtest 134 y 138).
// 134: "No sé qué estoy viendo: si tengo la pelota, si no, si es dinámico o estático, por qué es estático".
// 138: "Dominio, pizarra… ¿de qué me sirve tener esa información?".
//  · La pizarra deja de ser una foto fija: sigue a la pelota. Cuando la última jugada fue tuya, se ven
//    los dos equipos como se paran con tu pelota; cuando fue de ellos, al revés. Un cartel dice cuál es,
//    y las fichas se deslizan de una forma a la otra cuando cambia.
//  · Debajo de cada vista, en dos líneas: qué es y para qué te sirve.
//  · "Lo que te dice ahora": la zona que dominás y la que perdés, sacadas del mismo cálculo de dominio,
//    con lo que podés hacer en el entretiempo.
(function(){
if(typeof zonasVivo!=='function'||typeof formaIdea!=='function')return;

function zonaTxt(z){
 const f=Math.ceil(z/3),c=(z-1)%3;
 const lado=[t3('por la izquierda','pela esquerda','down the left'),t3('por el centro','pelo centro','through the middle'),t3('por la derecha','pela direita','down the right')][c];
 const alt=f<=2?t3('cerca de tu área','perto da sua área','near your box'):f===3?t3('en tu mitad','no seu campo','in your half'):f===4?t3('en la mitad de ellos','no campo deles','in their half'):t3('cerca de su área','perto da área deles','near their box');
 return `${alt} ${lado}`;
}
function momento(V){
 const yo=soyLado();
 for(let i=V.ev.length-1;i>=0;i--){const e=V.ev[i];if(e.m>V.min)continue;if((e.t==='llegada'||e.t==='gol')&&e.l)return e.l===yo?'con':'sin';}
 return 'con';
}
function dominio(V){
 try{
  const yo=soyLado(),aj=Array(19).fill(0);const sumar=(z,v)=>{if(z>=1&&z<=18)aj[z]+=v;};
  V.ev.forEach(e=>{if(e.m>V.min)return;if(e.t!=='llegada'&&e.t!=='gol')return;const w=e.t==='gol'?0.12:0.05;
   if(e.l===yo){sumar(e.zona,w);sumar(e.zona-3,w/2);}else{const z=espejoZona(e.zona);sumar(z,-w);sumar(z+3,-w/2);}});
  const base=ajusteEnfasis(null,(V.A.an||V.B.an),V.enf);for(let z=1;z<=18;z++)aj[z]=clamp(aj[z]+base[z],-0.6,0.6);
  const mio=V.info.soyA?V.A:V.B,el=V.info.rival;
  return dominioZonas(mio,el,S.modelo||modeloDeEstilo(S.estilo),el.modelo||modeloDeEstilo(el.e),aj);
 }catch(e){return null;}
}
function lectura(V){
 const Z=dominio(V);if(!Z)return '';
 let mejor=null,peor=null;
 for(let z=1;z<=18;z++){const d=Z[z]&&Z[z].dom;if(d==null)continue;const f=Math.ceil(z/3);
  if(f>=4&&(!mejor||d>Z[mejor].dom))mejor=z;
  if(f<=3&&(!peor||d<Z[peor].dom))peor=z;}
 if(!mejor||!peor)return '';
 const fuerte=Z[mejor].dom>0.08,flojo=Z[peor].dom<-0.08;
 const a=fuerte?t3(`<b>Dónde atacar:</b> ganás ${zonaTxt(mejor)}. Por ahí van a aparecer tus llegadas.`,`Onde atacar: ${zonaTxt(mejor)}.`,`<b>Where to attack:</b> you win ${zonaTxt(mejor)}. That is where your chances will come.`):t3('<b>Dónde atacar:</b> en campo de ellos no ganás ninguna zona clara. Te va a costar llegar.','Onde atacar: nenhuma zona clara.','<b>Where to attack:</b> you win no clear zone in their half. Chances will be hard to come by.');
 const b=flojo?t3(`<b>Por dónde te atacan:</b> perdés ${zonaTxt(peor)}. Si sigue así, en el entretiempo pedí cerrar por ahí.`,`Por onde atacam: ${zonaTxt(peor)}.`,`<b>Where they attack you:</b> you lose ${zonaTxt(peor)}. If it stays like this, ask to close it at half-time.`):t3('<b>Por dónde te atacan:</b> atrás tenés todo controlado.','Atrás está tudo controlado.','<b>Where they attack you:</b> everything is under control at the back.');
 return `<div class="v49-lee"><span class="v49-k">${t3('LO QUE TE DICE AHORA','O QUE ELE DIZ AGORA','WHAT IT TELLS YOU NOW')}</span><p>${a}</p><p>${b}</p></div>`;
}
// las fichas se deslizan desde donde estaban (SMIL, sin depender de que el SVG sobreviva al repintado)
function animarFichas(html,V){
 const prev=V.pos49||[],ahora=[];let i=0,j=0;
 html=html.replace(/<circle cx="([\d.]+)" cy="([\d.]+)" r="18"([^>]*?)\/>/g,(m,x,y,resto)=>{
  const k=i++,p=prev[k];ahora[k]=[x,y];
  if(!p||(p[0]===x&&p[1]===y))return m;
  return `<circle cx="${x}" cy="${y}" r="18"${resto}><animate attributeName="cx" from="${p[0]}" to="${x}" dur=".9s" fill="freeze" calcMode="spline" keySplines=".3 0 .2 1" keyTimes="0;1"/><animate attributeName="cy" from="${p[1]}" to="${y}" dur=".9s" fill="freeze" calcMode="spline" keySplines=".3 0 .2 1" keyTimes="0;1"/></circle>`;
 });
 html=html.replace(/<text x="([\d.]+)" y="([\d.]+)" text-anchor="middle" font-size="18"([^>]*)>/g,(m,x,y,resto)=>{
  const k=j++,p=prev[k];if(!p||(p[0]===ahora[k]?.[0]&&p[1]===ahora[k]?.[1]))return m;
  const py=(+p[1]+6).toFixed(2);
  return `<text x="${x}" y="${y}" text-anchor="middle" font-size="18"${resto}><animate attributeName="x" from="${p[0]}" to="${x}" dur=".9s" fill="freeze"/><animate attributeName="y" from="${py}" to="${y}" dur=".9s" fill="freeze"/>`;
 });
 V.pos49=ahora;
 return html;
}

const _zv=zonasVivo;
zonasVivo=function(){
 const V=tmp.vivo;
 if(!V)return _zv.apply(this,arguments);
 const dom=V.vistaMapa==='dominio',mom=dom?null:momento(V);
 let html;
 if(!dom&&mom==='sin'){
  const fi=formaIdea;
  formaIdea=function(f,e,fase,m){return fi.call(this,f,e,fase==='con'?'sin':fase==='sin'?'con':fase,m);};
  try{html=_zv.apply(this,arguments);}finally{formaIdea=fi;}
 }else html=_zv.apply(this,arguments);
 try{
  const cambio=!dom&&V.mom49&&V.mom49!==mom;
  if(!dom){V.mom49=mom;html=animarFichas(html,V);}
  const cartel=dom?'':`<div class="v49-cartel ${mom}${cambio?' cambia':''}">${mom==='con'?t3('AHORA · TENÉS LA PELOTA','AGORA · VOCÊ TEM A BOLA','NOW · YOU HAVE THE BALL'):t3('AHORA · LA TIENEN ELLOS','AGORA · ELES TÊM A BOLA','NOW · THEY HAVE THE BALL')}</div>`;
  const clave=dom
   ?`<p class="clave-mapa v49-clave"><b>${t3('Qué es','O que é','What it is')}:</b> ${t3('quién gana cada zona de la cancha. Tu color: ahí tenés más y mejores jugadores; el de ellos: ahí te superan. Se mueve con cada llegada.','quem ganha cada zona.','who wins each zone of the pitch. Your colour: you have more and better players there; theirs: they outnumber you. It shifts with every attack.')}<br><b>${t3('Para qué te sirve','Para que serve','What it is for')}:</b> ${t3('elegir qué cerrar o qué cargar en el entretiempo.','escolher o que fechar no intervalo.','choosing what to close or overload at half-time.')}</p>`
   :`<p class="clave-mapa v49-clave"><b>${t3('Qué es','O que é','What it is')}:</b> ${t3('cómo se paran los dos equipos en este momento. Cambia sola: con tu pelota ves tu forma de atacar; con la de ellos, tu forma de defender. Borde cortado: rival.','como os dois times se posicionam agora. Muda sozinho.','how both teams line up right now. It changes on its own: with your ball you see your attacking shape; with theirs, your defending shape. Dashed edge: opponent.')}<br><b>${t3('Para qué te sirve','Para que serve','What it is for')}:</b> ${t3('ver dónde sobra o falta gente. Si ellos tienen uno más en un costado, es por donde te van a atacar.','ver onde sobra ou falta gente.','to see where you have players to spare or short. If they have one more on a flank, that is where they will attack.')}</p>`;
  html=html.replace(/<p class="clave-mapa">[\s\S]*?<\/p>/,'');
  html=html.replace(/(<div class="mapa-interior">[\s\S]*?<\/div>)/,`$1${cartel}`);
  html=html.replace(/<\/div>\s*$/,`${clave}${lectura(V)}</div>`);
 }catch(e){}
 return html;
};

const css=`
.v49-cartel{display:inline-block;margin:6px 0 4px;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:800;letter-spacing:.12em}
.v49-cartel.con{background:#59c27a26;color:#8fe0a8}.v49-cartel.sin{background:#e8604c26;color:#ff9a8a}
.v49-cartel.cambia{animation:v49pulso .9s both}@keyframes v49pulso{0%{transform:scale(.85);opacity:.3}60%{transform:scale(1.08)}}
.v49-clave{line-height:1.45}
.v49-lee{margin-top:8px;padding:8px 10px;border-left:3px solid var(--ambar,#e9c84a);background:#ffffff08;border-radius:0 8px 8px 0}
.v49-lee p{margin:2px 0;font-size:.9em;line-height:1.4}
.v49-k{display:block;font-size:10px;font-weight:800;letter-spacing:.14em;color:var(--ambar,#e9c84a)}
@media(prefers-reduced-motion:reduce){.v49-cartel.cambia{animation:none}}
`;
try{if(typeof document!=='undefined'&&document.createElement){const st=document.createElement('style');st.textContent=css;const pa=document.head||document.documentElement;if(pa&&pa.appendChild)pa.appendChild(st);}}catch(e){}
})();
