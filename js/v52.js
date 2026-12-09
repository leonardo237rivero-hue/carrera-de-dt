// v52 — La firma cuenta por qué te eligieron, dónde arrancás con ventaja y dónde en contra
// (playtest 41, 53 y 54).
// 41: "tiene que mostrar en la decisión del club si tenerte o no: mirá, esta es tu evaluación".
// 53: "hacer una narrativa después: ahí sí se aprueba y decís: che, bueno, poné tu firma".
// 54: "¿qué cosas favorece tu forma de pensar? ¿Dónde arrancás con ventajas? ¿Dónde no? Decir por qué".
// Debajo del proyecto, el bloque "Cómo te reciben" pasa a ser:
//   · La decisión del club: tu encaje contra lo que pedían (la misma cuenta que decide si te contratan),
//     y lo que dice el entrevistador, con su mejor razón y su mayor duda, cerrando con "poné tu firma".
//   · Dónde arrancás con ventaja / Dónde arrancás en contra, cada punto con su porqué.
//   · Con qué números arrancás (directiva, hinchada, vestuario) y por qué.
(function(){
if(typeof confirmarIdea!=='function'||typeof encajeADN!=='function')return;
const esc=s=>escapeHTML(String(s??''));
const sgn=v=>(v>0?'+':v<0?'−':'')+Math.abs(v);

function porQueADN(adn){return t3(...ADN_TIPOS[adn].d);}
function bloque(o,e,u,p,nombreE){
 const adn=e.adn,pct=Math.round(e.v*100),pide=Math.round(u*100);
 const buenas=e.razones.filter(r=>r.ok),malas=e.razones.filter(r=>!r.ok);
 const mejor=buenas[0],duda=malas[0];
 const holgura=pct-pide;
 const tono=holgura>=25?t3('No hubo discusión.','Não houve discussão.','There was no debate.'):holgura>=10?t3('Lo votamos y salió claro.','Votamos e foi claro.','We voted and it was clear.'):t3('Te lo digo de frente: estuvo cerca.','Vou ser franco: foi apertado.','I will be straight with you: it was close.');
 const voz=`“${esc(S.nombre||'')}, ${t3('lo hablamos en la comisión.','conversamos na diretoria.','we talked it through with the board.')} ${tono} ${mejor?t3(`Nos convenció esto: ${esc(mejor.txt.replace(/\.$/,'').toLowerCase())}.`,`Nos convenceu: ${esc(mejor.txt.replace(/\.$/,'').toLowerCase())}.`,`What convinced us: ${esc(mejor.txt.replace(/\.$/,'').toLowerCase())}.`):''} ${duda?t3(`Nos preocupa una cosa: ${esc(duda.txt.replace(/\.$/,'').toLowerCase())}. Lo vamos a mirar.`,`Nos preocupa: ${esc(duda.txt.replace(/\.$/,'').toLowerCase())}.`,`One thing worries us: ${esc(duda.txt.replace(/\.$/,'').toLowerCase())}. We will be watching.`):''} ${t3('Poné tu firma.','Assine aqui.','Put your signature here.')}”`;
 const efectos=[['dir',T('directiva')],['hin',T('hinchada')],['ves',T('vestuario')]].map(([k,n])=>`<span class="v52-d ${p[k]>0?'p':p[k]<0?'n':''}">${esc(n)} <b>${p[k]?sgn(p[k]):'0'}</b></span>`).join('');
 const item=(r,cl)=>`<li class="${cl}${r.pq?' v52-tiene':''}" ${r.pq?'tabindex="0" onclick="this.classList.toggle(\'abierto\')"':''}><b>${esc(r.txt)}</b>${r.pq?`<span>${esc(r.pq)}</span>`:''}</li>`;
 let adnUsado=false;
 const conPq=r=>{
  if(r.pq)return r;const t=r.txt;let pq='';
  if(/formativ|academy|base/i.test(t))pq=t3('En formativas al DT se lo mide por cuántos chicos suben, no por la tabla.','Na base mede-se quantos garotos sobem.','In the academy a coach is judged by how many kids step up, not by the table.');
  else if(/querían oír|lo que les importa|queriam ouvir|wanted to hear|what matters/i.test(t))pq=t3('Es lo que respondiste en "¿por qué vos?": lo leyeron con lupa.','Foi sua resposta ao "por que você?".','It is what you answered to "why you?": they read it closely.');
  else if(/jugador|player/i.test(t))pq=t3('Ex profesional: el vestuario y la tribuna ya saben quién sos.','Ex-profissional: já te conhecem.','A former pro: the squad and the stands already know who you are.');
  else if(/ganar|paciencia|win|patience/i.test(t))pq=t3('En un grande el resultado manda desde la primera fecha.','Num grande o resultado manda.','At a big club results rule from day one.');
  else if(/verde|green/i.test(t))pq=t3('Poca experiencia para un banco de Primera en un club grande.','Pouca experiência para esse banco.','Little experience for a first-team bench at a big club.');
  else if(!adnUsado){adnUsado=true;pq=t3(`El club es ${t3(...ADN_TIPOS[adn].n).toLowerCase()}: ${porQueADN(adn).toLowerCase()}`,`O clube é ${t3(...ADN_TIPOS[adn].n).toLowerCase()}.`,`The club is ${t3(...ADN_TIPOS[adn].n).toLowerCase()}: ${porQueADN(adn).toLowerCase()}`);}
  return Object.assign({},r,{pq});
 };
 const notasPos=[],notasNeg=[];
 (p.notas||[]).forEach(n=>{const neg=/no tanto|verde|"¿y este|nunca jugaste|desconf|nem tanto|never played|too green/i.test(n);(neg?notasNeg:notasPos).push({txt:n,pq:t3('Por tu perfil de entrenador (edad y pasado).','Pelo seu perfil.','Because of your coaching profile (age and background).')});});
 return `<div class="v52-recibe">
  <p class="etq">${t3('LA DECISIÓN DEL CLUB','A DECISÃO DO CLUBE','THE CLUB\'S DECISION')}</p>
  <div class="v52-encaje"><div class="v52-barra"><i style="width:${clamp(pct,4,100)}%"></i><s style="left:${pide}%"></s></div>
   <p class="mini">${t3(`Tu encaje con ${esc(o.club.n)}: <b>${pct}%</b>. Pedían ${pide}% para contratarte.`,`Seu encaixe: ${pct}%. Pediam ${pide}%.`,`Your fit with ${esc(o.club.n)}: <b>${pct}%</b>. They needed ${pide}% to hire you.`)}</p></div>
  <blockquote class="v52-voz">${voz}<cite>— ${esc(nombreE)}</cite></blockquote>
  <div class="v52-cols">
   <div><p class="v52-k ok">${t3('DÓNDE ARRANCÁS CON VENTAJA','ONDE COMEÇA COM VANTAGEM','WHERE YOU START AHEAD')}</p><ul>${buenas.map(r=>item(conPq(r),'ok')).join('')}${notasPos.map(r=>item(r,'ok')).join('')||''}</ul>${!buenas.length&&!notasPos.length?`<p class="mini">${t3('Ninguna clara.','Nenhuma clara.','None clear.')}</p>`:''}</div>
   <div><p class="v52-k mal">${t3('DÓNDE ARRANCÁS EN CONTRA','ONDE COMEÇA EM DESVANTAGEM','WHERE YOU START BEHIND')}</p><ul>${malas.map(r=>item(conPq(r),'mal')).join('')}${notasNeg.map(r=>item(r,'mal')).join('')}</ul>${!malas.length&&!notasNeg.length?`<p class="mini">${t3('Nada en contra: arrancás derecho.','Nada contra.','Nothing against you: a clean start.')}</p>`:''}</div>
  </div>
  <p class="v52-k">${t3('CON QUÉ NÚMEROS ARRANCÁS','COM QUE NÚMEROS COMEÇA','THE NUMBERS YOU START WITH')}</p>
  <div class="v52-efectos">${efectos}</div>
 </div>`;
}

const _ci=confirmarIdea;
confirmarIdea=function(){
 const c=S.candidatura,o=c&&S.ofertas&&S.ofertas[c.i];
 const snap=c&&o?{m:tmp.m,arq:tmp.arq,comp:c.compromiso,porque:c.porque,o}:null;
 const r=_ci.apply(this,arguments);
 try{
  if(!snap)return r;
  const root=document.getElementById('s-ofertas'),viejo=root&&root.querySelector('.v14-recibe');
  if(!viejo)return r;
  const e=encajeADN(snap.m,snap.arq,snap.comp,snap.o.club,snap.o.div,snap.porque),u=umbralClub(snap.o),p=prejuicioDT(snap.o.club,snap.o.div);
  const nomE=window.entrevistadorV30?entrevistadorV30(snap.o).nom:t3('El presidente','O presidente','The chairman');
  viejo.outerHTML=bloque(snap.o,e,u,p,nomE);
 }catch(err){}
 return r;
};

const css=`
.v52-recibe{display:grid;gap:12px;margin:14px 0}
.v52-encaje{display:grid;gap:6px}
.v52-barra{position:relative;height:10px;border-radius:999px;background:#ffffff14;overflow:visible}
.v52-barra i{position:absolute;inset:0 auto 0 0;border-radius:999px;background:linear-gradient(90deg,#59c27a,#8fe0a8);animation:v52barra 1.1s .2s both}
@keyframes v52barra{from{width:0}}
.v52-barra s{position:absolute;top:-5px;bottom:-5px;width:2px;background:var(--ambar,#e9c84a);text-decoration:none}
.v52-voz{margin:0;padding:12px 16px;border-left:3px solid var(--ambar,#e9c84a);background:#ffffff08;border-radius:0 12px 12px 0;font-size:1.05em;line-height:1.5;font-style:italic;animation:v52voz .6s .9s both}
@keyframes v52voz{from{opacity:0;transform:translateY(6px)}}
.v52-voz cite{display:block;margin-top:6px;font-style:normal;font-size:.85em;opacity:.7}
.v52-cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
@media(max-width:640px){.v52-cols{grid-template-columns:1fr}}
.v52-cols ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.v52-cols li{padding:8px 10px;border-radius:10px;background:#ffffff08;display:grid;gap:3px}
.v52-cols li.ok{border-left:3px solid #59c27a}.v52-cols li.mal{border-left:3px solid #e8604c}
.v52-cols li::before{content:none!important}
.v52-cols li span{display:none;font-size:.88em;opacity:.75;line-height:1.4}
.v52-cols li.abierto span{display:block}
.v52-cols li.v52-tiene{cursor:pointer}.v52-cols li.v52-tiene b::after{content:' ›';opacity:.5}
.v52-cols li.abierto b::after{content:' ⌄'}
.v52-k{font-size:11px;font-weight:800;letter-spacing:.14em;margin:0 0 6px;opacity:.85}
.v52-k.ok{color:#8fe0a8}.v52-k.mal{color:#ff9a8a}
.v52-efectos{display:flex;gap:8px;flex-wrap:wrap}
.v52-d{padding:4px 10px;border-radius:999px;background:#ffffff10;font-size:13px}
.v52-d.p{background:#59c27a26;color:#8fe0a8}.v52-d.n{background:#e8604c26;color:#ff9a8a}
@media(prefers-reduced-motion:reduce){.v52-barra i,.v52-voz{animation:none}}
`;
try{if(typeof document!=='undefined'&&document.createElement){const st=document.createElement('style');st.textContent=css;const pa=document.head||document.documentElement;if(pa&&pa.appendChild)pa.appendChild(st);}}catch(e){}
})();
