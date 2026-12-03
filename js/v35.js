// v35 — Clásico con historia, envido, golpe anímico y resultados creíbles (playtest 125, 129–130, 131, 139–141).
//  · Previa: "Cómo vienen" (últimos cinco y posición de los dos equipos) y, si es clásico, la historia del cruce.
//  · Truco: después del "quiero" podés cantar envido (sube un escalón más y arriesga el vestuario).
//    Si ganás un partido con truco, el rival queda tocado: rinde menos sus dos partidos siguientes.
//  · Final del partido: tres claves en lenguaje de fútbol (llegadas, eficacia, tu orden) y el detalle plegado.
(function(){
const esc=s=>escapeHTML(String(s??''));
const h=s=>(typeof hashS==='function'?hashS(String(s)):0)>>>0;

/* ---------- forma reciente ---------- */
function formaDe(nombre){
 const TT=S.temp;if(!TT||!TT.jornadas)return [];
 const out=[];
 TT.jornadas.forEach(j=>(j.res||[]).forEach(f=>{
  if(!f.A||!f.B)return;
  if(f.A.club.n===nombre)out.push(f.ga>f.gb?'G':f.ga<f.gb?'P':'E');
  else if(f.B.club.n===nombre)out.push(f.gb>f.ga?'G':f.gb<f.ga?'P':'E');
 }));
 return out.slice(-5);
}
function posicionDe(nombre){
 try{const TT=S.temp;if(!TT||!TT.equipos||!TT.equipos.length)return null;const t=ordenTabla(TT.equipos,'tab');const i=t.findIndex(x=>x.e.club.n===nombre);return i>=0?{pos:i+1,de:t.length,pts:t[i].e.tab.g*3+t[i].e.tab.e}:null;}catch(e){return null;}
}
const LETRA={G:()=>t3('G','V','W'),E:()=>t3('E','E','D'),P:()=>t3('P','D','L')};
function chipsForma(f){return f.length?f.map(x=>`<i class="v35-f ${x}">${LETRA[x]()}</i>`).join(''):`<small>${t3('Todavía no jugó','Ainda não jogou','No games yet')}</small>`;}
function lecturaForma(f){const g=f.filter(x=>x==='G').length,p=f.filter(x=>x==='P').length;return f.length<3?'':g>=3?t3('viene enchufado','vem embalado','in form'):p>=3?t3('viene golpeado','vem mal','struggling'):t3('irregular','irregular','patchy');}

/* ---------- historia del clásico ---------- */
function claveClasico(a,b){return [a,b].sort().join(' vs ');}
function historiaClasico(rv){
 S.clasicos=S.clasicos||{};const k=claveClasico(S.club.n,rv.club.n);
 if(!S.clasicos[k]){
  // antecedentes de ficción, fijos para esta partida: el clásico ya existía antes de que llegaras
  const r=[];for(let i=0;i<5;i++){const x=h(k+'|'+i)%10;r.push(x<4?'G':x<7?'E':'P');}
  const total=40+h(k+'|t')%60,gan=Math.round(total*(.32+(h(k+'|g')%16)/100)),per=Math.round(total*(.32+(h(k+'|p')%16)/100));
  S.clasicos[k]={previos:r,total,gan,per,emp:Math.max(0,total-gan-per),mios:[]};
 }
 return S.clasicos[k];
}
const FRASES_CLASICO=[
 ['La última vez en su cancha se definió en el descuento. En la tribuna nadie se olvidó.','A última vez se decidiu nos acréscimos.','Last time at their ground it was settled in stoppage time. Nobody in the stands has forgotten.'],
 ['Hace dos años, un 3-0 en contra le costó el puesto al DT anterior.','Há dois anos, um 3-0 custou o cargo ao técnico anterior.','Two years ago, a 3-0 defeat cost the previous coach his job.'],
 ['El capitán de ellos se crió en tu barrio. Cada clásico es personal.','O capitão deles cresceu no seu bairro.','Their captain grew up in your neighbourhood. Every derby is personal.'],
 ['Hace cinco clásicos que el que hace el primer gol no pierde.','Há cinco clássicos quem marca primeiro não perde.','For five derbies, whoever scores first has not lost.']];

/* ---------- previa ---------- */
if(typeof pintarPrevia==='function'){
 const _pv=pintarPrevia;
 pintarPrevia=function(){
  const r=_pv.apply(this,arguments);
  try{
   const V=tmp.vivo,root=document.getElementById('s-partido');if(!V||!root||root.querySelector('.v35-vienen'))return r;
   const rv=V.info.rival,fm=formaDe(S.club.n),fr=formaDe(rv.club.n),pm=posicionDe(S.club.n),pr=posicionDe(rv.club.n);
   let html=`<div class="v35-vienen"><p class="etq">${t3('CÓMO VIENEN','COMO VÊM','CURRENT FORM')}</p><div class="v35-dos">
    <div>${escudo(S.club,30)}<b>${esc(S.club.n)}</b><span>${chipsForma(fm)}</span><small>${pm?`${pm.pos}º · ${pm.pts} pts`:''} ${lecturaForma(fm)}</small></div>
    <div>${escudo(rv.club,30)}<b>${esc(rv.club.n)}</b><span>${chipsForma(fr)}</span><small>${pr?`${pr.pos}º · ${pr.pts} pts`:''} ${lecturaForma(fr)}</small></div></div>`;
   const toc=(S.tocados||{})[rv.club.n];if(toc>0)html+=`<p class="v35-nota ok">${t3(`${esc(rv.club.n)} viene tocado de un truco perdido: rinde menos (${toc} partido${toc>1?'s':''} más).`,`${esc(rv.club.n)} vem abalado.`,`${esc(rv.club.n)} are rattled from a lost truco: they play below par (${toc} more).`)}</p>`;
   if(V.info.tipo==='clasico'){
    const H=historiaClasico(rv),mios=H.mios.slice(-3);
    html+=`<div class="v35-historia"><p class="etq">${t3('LA HISTORIA DEL CLÁSICO','A HISTÓRIA DO CLÁSSICO','THE DERBY HISTORY')}</p>
     <p><b>${H.total+H.mios.length}</b> ${t3('clásicos','clássicos','derbies')} · ${esc(S.club.n)} ${H.gan+H.mios.filter(x=>x==='G').length} · ${t3('empates','empates','draws')} ${H.emp+H.mios.filter(x=>x==='E').length} · ${esc(rv.club.n)} ${H.per+H.mios.filter(x=>x==='P').length}</p>
     <p>${t3('Últimos cinco antes de tu llegada','Últimos cinco antes de você','Last five before you arrived')}: ${chipsForma(H.previos)}${mios.length?` · ${t3('con vos','com você','with you')}: ${chipsForma(mios)}`:''}</p>
     <p class="v35-relato">${t3(...FRASES_CLASICO[h(claveClasico(S.club.n,rv.club.n)+'|f'+S.temporada)%FRASES_CLASICO.length])}</p></div>`;
   }
   html+=`</div>`;
   root.firstElementChild.insertAdjacentHTML('afterend',html);
   // envido: sólo si el truco quedó aceptado y no se cantó todavía
   const T2=V.truco,caja=root.querySelector('.v14-truco.cantado');
   if(caja&&T2&&!T2.pendiente&&T2.nivel>=2&&T2.nivel<4&&!T2.envido)caja.insertAdjacentHTML('beforeend',`<div class="v35-envido"><button class="btn" onclick="cantarEnvido35()">${t3('¡Envido! (vale','Envido! (vale','Envido! (worth')} ×${T2.nivel+1})</button><small>${t3('Subís un escalón más. Si ganás, la tribuna te lleva en andas y el rival queda tocado dos fechas. Si perdés por dos o más, el vestuario lo paga (−4).','Sobe mais um degrau. Se perder por dois, o vestiário paga (−4).','One step higher. Win and the fans carry you and the rival is rattled for two games. Lose by two or more and the dressing room pays (−4).')}</small></div>`);
   if(T2&&T2.envido&&caja)caja.insertAdjacentHTML('beforeend',`<p class="v35-nota">${t3('Cantaste envido: el partido vale','Cantou envido: vale','You called envido: worth')} ×${T2.nivel}.</p>`);
  }catch(e){}
  return r;
 };
}
window.cantarEnvido35=function(){
 const V=tmp.vivo,T2=V&&V.truco;if(!T2||T2.envido||T2.pendiente)return;
 T2.envido=true;T2.nivel=Math.min(4,T2.nivel+1);
 try{sonar('gol');}catch(e){}
 pintarPrevia();
};

/* ---------- golpe anímico: el que pierde un truco queda tocado ---------- */
if(typeof finVivo==='function'){
 const _fv=finVivo;
 finVivo=function(){
  const r=_fv.apply(this,arguments);
  try{
   const V=tmp.vivo;if(!V||!V.res)return r;
   const yo=soyLado(),gf=yo==='a'?V.res.ga:V.res.gb,gc=yo==='a'?V.res.gb:V.res.ga,pen=V.res.pen;
   const gano=pen?((pen[0]>pen[1])===(yo==='a')):gf>gc,emp=gf===gc&&!pen,rv=V.info.rival;
   const T2=V.truco,caja=document.querySelector('#vvPanel .vf-caja');
   if(T2&&T2.nivel>=2&&!T2.v35){
    T2.v35=true;
    if(gano){S.tocados=S.tocados||{};S.tocados[rv.club.n]=2;}
    if(!gano&&!emp&&T2.envido&&gc-gf>=2){S.vars.ves=clamp(S.vars.ves-4,0,100);cabecera();}
    if(caja)caja.querySelector('.vf-analisis')?.insertAdjacentHTML('beforeend',gano?`<div class="ok">${t3(`${esc(rv.club.n)} queda tocado: rinde menos sus próximos dos partidos.`,`${esc(rv.club.n)} fica abalado.`,`${esc(rv.club.n)} are rattled: they play below par for their next two games.`)}</div>`:(T2.envido&&gc-gf>=2?`<div class="mal">${t3('Envido perdido por dos o más: vestuario −4.','Envido perdido: vestiário −4.','Envido lost by two or more: dressing room −4.')}</div>`:''));
   }
   if(V.info.tipo==='clasico'){const H=historiaClasico(rv);if(!V.v35clasico){V.v35clasico=true;H.mios.push(gano?'G':emp?'E':'P');}}
   if(caja&&!caja.querySelector('.v35-claves'))clavesResultado(V,caja,yo,gf,gc,gano,emp);
  }catch(e){}
  return r;
 };
}
// el tocado rinde menos: sus atributos bajan un 5% en sus dos partidos siguientes
if(typeof jugarPartido==='function'){
 const _jp=jugarPartido;
 jugarPartido=function(A,B){
  const toc=S.tocados||{},args=[...arguments];
  const bajar=e=>{if(!e||!e.club||!(toc[e.club.n]>0)||!Array.isArray(e.attrs))return e;toc[e.club.n]--;return Object.assign({},e,{attrs:e.attrs.map(x=>Math.round(x*.95))});};
  args[0]=bajar(A);args[1]=bajar(B);
  return _jp.apply(this,args);
 };
}

/* ---------- el resultado, creíble y en tres líneas ---------- */
function clavesResultado(V,caja,yo,gf,gc,gano,emp){
 const el=yo==='a'?'b':'a',ll=l=>V.ev.filter(e=>e.l===l&&(e.t==='llegada'||e.t==='gol')).length;
 const lm=ll(yo),le=ll(el),efm=lm?Math.round(gf/lm*100):0,efe=le?Math.round(gc/le*100):0;
 const Fm=yo==='a'?V.res.Fa:V.res.Fb,Fe=yo==='a'?V.res.Fb:V.res.Fa,dif=Fm&&Fe?Math.round((Fm/Fe-1)*100):0;
 const claves=[];
 // 1. llegadas: quién jugó mejor
 claves.push(lm>le+2?t3(`Fuiste más: ${lm} llegadas contra ${le}.`,`Foi mais: ${lm} chegadas contra ${le}.`,`You were the better side: ${lm} attacks to ${le}.`):le>lm+2?t3(`Ellos fueron más: ${le} llegadas contra ${lm}.`,`Eles foram mais: ${le} contra ${lm}.`,`They were the better side: ${le} attacks to ${lm}.`):t3(`Partido parejo: ${lm} llegadas tuyas, ${le} de ellos.`,`Jogo parelho: ${lm} a ${le}.`,`Even game: ${lm} attacks each way to ${le}.`));
 // 2. eficacia: por qué el resultado no siempre sigue al juego
 if(gano&&le>lm)claves.push(t3(`Ganaste sin ser superior: convertiste ${gf} de ${lm} (${efm}%). El fútbol también es eso.`,`Ganhou sem ser superior.`,`You won without being better: ${gf} from ${lm} (${efm}%). Football is that too.`));
 else if(!gano&&!emp&&lm>le)claves.push(t3(`Perdiste jugando mejor: ellos convirtieron ${gc} de ${le} (${efe}%), vos ${gf} de ${lm}. Faltó puntería, no idea.`,`Perdeu jogando melhor: faltou pontaria.`,`You lost playing better: they scored ${gc} from ${le} (${efe}%), you ${gf} from ${lm}. Finishing, not the idea.`));
 else claves.push(t3(`Eficacia: ${efm}% tuya, ${efe}% de ellos.`,`Eficácia: ${efm}% sua, ${efe}% deles.`,`Finishing: ${efm}% yours, ${efe}% theirs.`));
 // 3. diferencia de nivel
 if(Math.abs(dif)>=4)claves.push(dif>0?t3(`En el papel eras ${dif}% más fuerte${gano?': cumpliste.':': no alcanzó.'}`,`No papel era ${dif}% mais forte.`,`On paper you were ${dif}% stronger${gano?': job done.':': not enough.'}`):t3(`En el papel ellos eran ${-dif}% más fuertes${gano?': lo diste vuelta con la idea.':'.'}`,`No papel eles eram ${-dif}% mais fortes.`,`On paper they were ${-dif}% stronger${gano?': you turned it with the idea.':'.'}`));
 const an=caja.querySelector('.vf-analisis');
 const html=`<div class="v35-claves"><p class="etq">${t3('POR QUÉ PASÓ','POR QUE ACONTECEU','WHY IT HAPPENED')}</p><ul>${claves.map(c=>`<li>${esc(c)}</li>`).join('')}</ul></div>`;
 if(an){
  an.insertAdjacentHTML('beforebegin',html);
  const det=document.createElement('details');det.className='v35-detalle';det.innerHTML=`<summary>${t3('Ver el análisis completo (goles, zonas y tus órdenes)','Ver a análise completa','See the full analysis (goals, zones, your orders)')}</summary>`;
  an.before(det);det.appendChild(an);
 }
}

const css=`
.v35-vienen{border:1px solid #ffffff24;border-radius:12px;padding:.8em 1em;margin:.6em 0 1em;background:#ffffff08}
.v35-dos{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.v35-dos>div{display:flex;flex-direction:column;gap:.3em}
.v35-dos>div>b{display:flex;align-items:center;gap:.4em}
.v35-f{display:inline-grid;place-items:center;width:1.5em;height:1.5em;margin-right:3px;border-radius:4px;font-style:normal;font-weight:800;font-size:.8em;color:#fff}
.v35-f.G{background:#2e8b57}.v35-f.E{background:#7a7a7a}.v35-f.P{background:#b23a2e}
.v35-historia{margin-top:.8em;padding-top:.7em;border-top:1px dashed #ffffff30}
.v35-historia p{margin:.25em 0}
.v35-relato{font-style:italic;opacity:.92}
.v35-nota{font-size:.9em;margin:.5em 0 0}.v35-nota.ok{color:#59c27a}
.v35-envido{display:flex;flex-direction:column;gap:.35em;margin-top:.6em}
.v35-envido small{opacity:.85}
.v35-claves{text-align:left;margin:.6em 0}
.v35-claves ul{margin:.3em 0 0 1.1em;padding:0}.v35-claves li{margin:.25em 0}
.v35-detalle{text-align:left;margin:.4em 0 .8em}.v35-detalle summary{cursor:pointer;opacity:.85}
@media (max-width:600px){.v35-dos{grid-template-columns:1fr}}
`;
try{if(typeof document!=='undefined'&&document.createElement){const st=document.createElement('style');st.textContent=css;const pa=document.head||document.documentElement;if(pa&&pa.appendChild)pa.appendChild(st);}}catch(e){}
})();
