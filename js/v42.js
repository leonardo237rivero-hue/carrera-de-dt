// v42 — El mapa de zonas se mueve (playtest 126 y 127: "el fútbol es dinámico, ¿cómo se mide eso?").
// En el informe del rival, antes de la foto fija de las 18 zonas, aparece "La película del partido":
// el mismo mapa más grande, recorriendo los momentos del juego uno por uno —cuando la tenés vos,
// cuando la tienen ellos y en las transiciones— con la pelota dibujando por dónde aparece la ventaja
// en cada momento. Usa los mismos patrones y valores con los que el motor juega el partido.
(function(){
if(typeof pintarPrevia!=='function'||typeof svgZonas!=='function')return;
const esc=s=>escapeHTML(String(s??''));
// recorrido típico de cada patrón, en zonas (desde tu campo hacia el arco rival)
const RUTA={tercer:[8,11,14],pared:[8,11,14],bandaI:[4,7,13],bandaD:[6,9,15],cambio:[7,9,15],ruptura:[8,11,17],segunda:[2,11,17],contra:[5,11,17],robo:[14,17]};
const TRANS=['contra','robo'];
const W=300,H=390;

function momentos(an){
 const org=l=>l.filter(p=>!TRANS.includes(p.id)).slice().sort((a,b)=>b.v-a.v).slice(0,2);
 const tr=l=>l.filter(p=>TRANS.includes(p.id)).slice().sort((a,b)=>b.v-a.v)[0];
 const M=[];
 M.push({k:'mio',t:t3('Cuando la tenés vos','Quando você tem a bola','When you have the ball'),pats:org(an.mis).map(p=>({p,mio:true}))});
 M.push({k:'suyo',t:t3('Cuando la tienen ellos','Quando eles têm a bola','When they have the ball'),pats:org(an.sus).map(p=>({p,mio:false}))});
 const tm=tr(an.mis),ts=tr(an.sus),tp=[];if(tm)tp.push({p:tm,mio:true});if(ts)tp.push({p:ts,mio:false});
 M.push({k:'trans',t:t3('En las transiciones','Nas transições','In transition'),pats:tp});
 return M;
}
function ruta(p,mio){const r=RUTA[p.id]||[11,14];return mio?r:r.map(z=>espejoZona(z));}
function dibujo(m){
 const o={ancho:W,alto:H},calor=Array(19).fill(0),calor2=Array(19).fill(0);
 m.pats.forEach(({p,mio})=>{ruta(p,mio).forEach(z=>{(mio?calor:calor2)[z]=Math.max((mio?calor:calor2)[z],.35+Math.max(0,Math.min(.6,p.v)));});});
 let lineas='';
 m.pats.forEach(({p,mio},i)=>{
  const pts=ruta(p,mio).map(z=>centroZona(z,o)),d='M'+pts.map(q=>`${q.x} ${q.y}`).join(' L'),col=mio?(p.v>0?'#8fe0a8':'#f0d77a'):(p.v>0?'#ff8a7a':'#f0d77a');
  lineas+=`<path d="${d}" class="v42-ruta" stroke="${col}" style="--k:${i}"/>
   <circle r="6" class="v42-pel" fill="#fff"><animateMotion dur="2.4s" begin="${i*0.5}s" repeatCount="indefinite" path="${d}" keyPoints="0;1;1" keyTimes="0;.75;1" calcMode="linear"/></circle>`;
 });
 const svg=svgZonas({ancho:W,alto:H,calor,calor2,color:'89,194,122',color2:'232,96,76'});
 return svg.replace('</svg>',lineas+'</svg>');
}
function lectura(m,rv){
 if(!m.pats.length)return t3('Nada claro en este momento: se juega parejo.','Nada claro neste momento.','Nothing clear in this moment: it is even.');
 return m.pats.map(({p,mio})=>{
  const n=L(p.p.n),z=mio?p.zona:espejoZona(p.zona);
  if(mio)return p.v>0.05?t3(`Les ganás con <b>${esc(n)}</b> (zona ${z}).`,`Vence com <b>${esc(n)}</b> (zona ${z}).`,`You beat them with <b>${esc(n)}</b> (zone ${z}).`):t3(`<b>${esc(n)}</b> (zona ${z}) está parejo: no alcanza solo.`,`<b>${esc(n)}</b> está equilibrado.`,`<b>${esc(n)}</b> (zone ${z}) is even.`);
  return p.v>0.05?t3(`Te lastiman con <b>${esc(n)}</b> en tu zona ${z}.`,`Machucam com <b>${esc(n)}</b> na sua zona ${z}.`,`They hurt you with <b>${esc(n)}</b> in your zone ${z}.`):t3(`<b>${esc(n)}</b> lo tenés controlado.`,`<b>${esc(n)}</b> está controlado.`,`<b>${esc(n)}</b> is under control.`);
 }).join(' ');
}
function panel(an,rv){
 const M=momentos(an);
 return `<div class="v42-peli" data-i="0">
  <p class="v42-k">${t3('LA PELÍCULA DEL PARTIDO','O FILME DO JOGO','THE MATCH AS A FILM')}</p>
  <p class="v42-intro">${t3('Los números de cada zona son una foto. Pero el fútbol se mueve: lo que el juego mide es <b>cada momento por separado</b> y en qué zonas aparece la superioridad en cada uno. Mirá cómo cambia.','Os números são uma foto. O jogo mede cada momento separado.','The numbers per zone are a photo. Football moves: the game measures <b>each moment separately</b> and where the superiority shows up in each.')}</p>
  <div class="v42-tabs">${M.map((m,i)=>`<button class="pill ${i?'':'on'}" data-m="${i}">${i+1} · ${esc(m.t)}</button>`).join('')}</div>
  <div class="v42-grid"><div class="v42-mapa">${dibujo(M[0])}</div>
   <div><p class="v42-tit">${esc(M[0].t)}</p><p class="v42-lee">${lectura(M[0],rv)}</p>
   <p class="mini v42-ley"><span class="v42-c ok"></span>${t3('tu ventaja','sua vantagem','your edge')} <span class="v42-c mal"></span>${t3('la de ellos','a deles','theirs')} <span class="v42-c par"></span>${t3('parejo','equilibrado','even')} · ${t3('la pelota marca el recorrido','a bola marca o percurso','the ball traces the route')}</p></div></div>
 </div>`;
}
function activar(caja,an,rv){
 const M=momentos(an);let i=0,auto=true,timer=null;
 const ver=k=>{i=k;caja.dataset.i=k;caja.querySelectorAll('.v42-tabs .pill').forEach((b,j)=>b.classList.toggle('on',j===k));
  caja.querySelector('.v42-mapa').innerHTML=dibujo(M[k]);caja.querySelector('.v42-tit').textContent=M[k].t;caja.querySelector('.v42-lee').innerHTML=lectura(M[k],rv);
  caja.querySelector('.v42-mapa').classList.remove('v42-entra');void caja.offsetWidth;caja.querySelector('.v42-mapa').classList.add('v42-entra');};
 caja.querySelectorAll('.v42-tabs .pill').forEach(b=>b.onclick=()=>{auto=false;clearInterval(timer);ver(+b.dataset.m);});
 const reduce=typeof window!=='undefined'&&window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduce)timer=setInterval(()=>{if(!document.body.contains(caja)){clearInterval(timer);return;}if(!auto)return;const d=caja.closest('details');if(d&&!d.open)return;ver((i+1)%M.length);},4200);
}
const _pv=pintarPrevia;
pintarPrevia=function(){
 const r=_pv.apply(this,arguments);
 try{
  const V=tmp.vivo,an=V&&V.an0,root=document.getElementById('s-partido');if(!an||!root||root.querySelector('.v42-peli'))return r;
  const grid=root.querySelector('.pv-grid');if(!grid)return r;
  grid.insertAdjacentHTML('beforebegin',panel(an,V.info.rival));
  activar(root.querySelector('.v42-peli'),an,V.info.rival);
 }catch(e){}
 return r;
};

const css=`
.v42-peli{margin:12px 0 16px;padding:14px 16px;border:1px solid #ffffff1f;border-radius:14px;background:#ffffff07}
.v42-k{font-size:11px;font-weight:800;letter-spacing:.14em;color:var(--ambar,#e9c84a);margin:0 0 6px}
.v42-intro{margin:0 0 10px;max-width:70ch}
.v42-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}
.v42-grid{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:18px;align-items:start}
@media(max-width:640px){.v42-grid{grid-template-columns:1fr}}
.v42-mapa svg{width:100%;height:auto;display:block}
.v42-mapa.v42-entra{animation:v42in .45s both}@keyframes v42in{from{opacity:.2;transform:scale(.98)}}
.v42-ruta{fill:none;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:7 6;animation:v42dash 1.2s linear infinite}
@keyframes v42dash{to{stroke-dashoffset:-26}}
.v42-pel{filter:drop-shadow(0 0 4px #fff)}
.v42-tit{font-weight:800;font-size:18px;margin:2px 0 6px}.v42-lee{margin:0 0 10px;line-height:1.5}
.v42-ley{display:flex;align-items:center;gap:6px;flex-wrap:wrap;opacity:.8}
.v42-c{display:inline-block;width:12px;height:12px;border-radius:3px}.v42-c.ok{background:#59c27a}.v42-c.mal{background:#e8604c}.v42-c.par{background:#e9c84a}
@media(prefers-reduced-motion:reduce){.v42-ruta{animation:none}}
`;
try{if(typeof document!=='undefined'&&document.createElement){const st=document.createElement('style');st.textContent=css;const pa=document.head||document.documentElement;if(pa&&pa.appendChild)pa.appendChild(st);}}catch(e){}
})();
