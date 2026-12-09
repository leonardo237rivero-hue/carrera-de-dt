// v46 — "¿Qué le pedís al equipo?" con contexto, y qué ganás y qué perdés (playtest 131 y 132).
// Antes cada opción tenía un nombre, una razón genérica y un costo en una línea.
// Ahora, arriba, una lectura del partido en una frase. Y en cada opción, tres partes:
//   · Por qué ahora: qué tiene este partido que hace que esa orden tenga sentido.
//   · Ganás: cómo cambia esa jugada (de "parejo" a "ventaja", zona por zona).
//   · Perdés: qué jugada de ellos crece por la orden, o cuál tuya se queda corta, y por qué.
// Las cifras salen de aplicarEnfasis, la misma cuenta que usa el motor cuando arranca el partido.
(function(){
if(typeof pintarPrevia!=='function'||typeof aplicarEnfasis!=='function')return;
const esc=s=>escapeHTML(String(s??''));
const nivel=v=>v>0.3?t3('ventaja clara','vantagem clara','clear edge'):v>0.05?t3('ventaja','vantagem','edge'):v>-0.05?t3('parejo','equilibrado','even'):t3('en contra','contra','against you');
const nivelSuyo=v=>v>0.3?t3('muy peligroso','muito perigoso','very dangerous'):v>0.05?t3('peligroso','perigoso','dangerous'):v>-0.05?t3('parejo','equilibrado','even'):t3('controlado','controlado','under control');
const clonar=an=>({...an,mis:an.mis.map(x=>({...x})),sus:an.sus.map(x=>({...x}))});
const nom=p=>L(p.p.n);
const may=t=>{t=String(t||'');return t.charAt(0).toUpperCase()+t.slice(1);};

function efecto(an,op){
 const [k,id]=op.k.split(':');
 const nuevo=aplicarEnfasis(clonar(an),{cargar:k==='c'?[id]:[],cerrar:k==='x'?[id]:[]});
 const antes=l=>Object.fromEntries(l.map(p=>[p.id,p.v]));
 const aM=antes(an.mis),aS=antes(an.sus);
 const subenSuyos=nuevo.sus.filter(p=>p.v-(aS[p.id]??p.v)>0.04).sort((a,b)=>b.v-a.v);
 const bajanMios=nuevo.mis.filter(p=>(aM[p.id]??p.v)-p.v>0.04);
 return {k,id,nuevo,aM,aS,subenSuyos,bajanMios,dV:nuevo.ventaja-an.ventaja};
}

function lecturaPartido(an){
 const m=an.mis[0],s=an.sus[0];
 const a=m?t3(`Les ganás con <span class="v46-n">${esc(nom(m))}</span> (zona ${m.zona}, ${nivel(m.v)})`,`Vence com <span class="v46-n">${esc(nom(m))}</span>`,`You beat them with <span class="v46-n">${esc(nom(m))}</span> (zone ${m.zona}, ${nivel(m.v)})`):'';
 const b=s?t3(`te lastiman con <span class="v46-n">${esc(nom(s))}</span> por tu zona ${espejoZona(s.zona)} (${nivelSuyo(s.v)})`,`machucam com <span class="v46-n">${esc(nom(s))}</span>`,`they hurt you with <span class="v46-n">${esc(nom(s))}</span> through your zone ${espejoZona(s.zona)} (${nivelSuyo(s.v)})`):'';
 return `<div class="v46-lee"><p class="v46-k">${t3('LECTURA DEL PARTIDO','LEITURA DO JOGO','READING THE MATCH')}</p>
  <p>${[a,b].filter(Boolean).join(t3(', y ',', e ',', and '))}.</p>
  </div>`;
}

function porQue(an,op,E){
 if(E.k==='c'){const p=an.mis.find(x=>x.id===E.id);if(!p)return '';
  const top=an.mis[0]&&an.mis[0].id===p.id;
  return (top?t3('Es tu mejor carta en este partido. ','É sua melhor carta. ','It is your best card in this match. '):t3('Es tu segunda vía. ','É sua segunda via. ','It is your second route. '))+esc(may(razones(p)))+'.';}
 const p=an.sus.find(x=>x.id===E.id);if(!p)return '';
 return t3(`Es por donde más te lastiman: entran por tu zona ${espejoZona(p.zona)}. `,`É por onde mais machucam. `,`It is where they hurt you most: they come through your zone ${espejoZona(p.zona)}. `)+esc(may(razones(p)))+'.';
}
function gana(an,E){
 if(E.k==='c'){const a=E.aM[E.id],p=E.nuevo.mis.find(x=>x.id===E.id);if(!p)return '';
  return `<span class="v46-n">${esc(nom(p))}</span>: ${nivel(a)} → <i>${nivel(p.v)}</i>`;}
 const a=E.aS[E.id],p=E.nuevo.sus.find(x=>x.id===E.id);if(!p)return '';
 return `${t3('Su','O',"Their")} <span class="v46-n">${esc(nom(p))}</span>: ${nivelSuyo(a)} → <i>${nivelSuyo(p.v)}</i>`;
}
function pierde(an,E,op,largo){
 const partes=[];
 E.subenSuyos.slice(0,largo?2:1).forEach(p=>partes.push(`${t3('Su','O','Their')} <span class="v46-n">${esc(nom(p))}</span> → <i>${nivelSuyo(p.v)}</i>`));
 E.bajanMios.slice(0,1).forEach(p=>partes.push(`${t3('Tu','Seu','Your')} <span class="v46-n">${esc(nom(p))}</span> → <i>${nivel(p.v)}</i>`));
 const porque=largo&&op.costo?`<span class="v46-pq">${esc(may(String(op.costo).replace(/^(Costo|Custo|Cost):\s*/,'')))}</span>`:'';
 return (partes.join(' · ')||t3('Alguien deja su puesto.','Alguém deixa o posto.','Someone leaves his post.'))+porque;
}
function balance(E){
 const d=E.dV;
 if(d>0.05)return {cl:'ok',t:t3('En la balanza: te conviene','Na balança: compensa','On balance: worth it')};
 if(d>-0.05)return {cl:'par',t:t3('En la balanza: cambia poco, depende de qué querés cuidar','Na balança: muda pouco','On balance: changes little, depends on what you want to protect')};
 return {cl:'mal',t:t3('En la balanza: arriesgado','Na balança: arriscado','On balance: risky')};
}

const _pv=pintarPrevia;
pintarPrevia=function(){
 const r=_pv.apply(this,arguments);
 try{
  const V=tmp.vivo,an=V&&V.an0,root=document.getElementById('s-partido');if(!an||!root||!V.ops)return r;
  const caja=root.querySelector('.pv-ops');if(!caja||caja.dataset.v46)return r;
  caja.dataset.v46='1';
  if(!root.querySelector('.v46-lee'))caja.insertAdjacentHTML('beforebegin',lecturaPartido(an));
  caja.querySelectorAll(':scope > .card').forEach((c,i)=>{const op=V.ops[i];if(!op)return;
   const E=efecto(an,op),B=balance(E);c.dataset.dv=E.dV.toFixed(3);
   c.classList.add('v46-op');
   const sel=V.sel===i;
   c.innerHTML=`<b class="v46-t">${op.t}</b>
    <div class="v46-fila gana"><span class="v46-l">${t3('Ganás','Ganha','You gain')}</span><span>${gana(an,E)}</span></div>
    <div class="v46-fila pierde"><span class="v46-l">${t3('Perdés','Perde','You lose')}</span><span>${pierde(an,E,op,sel)}</span></div>
    ${sel?`<div class="v46-fila"><span class="v46-l">${t3('Por qué ahora','Por que agora','Why now')}</span><span>${porQue(an,op,E)}</span></div>`:`<span class="v46-mas">${t3('Tocá para ver por qué','Toque para ver por quê','Tap to see why')}</span>`}
    <div class="v46-bal ${B.cl}">${B.t}</div>`;
  });
 }catch(e){}
 return r;
};

const css=`
.v46-lee{margin:4px 0 12px;padding:10px 14px;border-left:3px solid var(--ambar,#e9c84a);background:#ffffff08;border-radius:0 10px 10px 0}
.v46-lee p{margin:0 0 6px;line-height:1.45}.v46-lee p:last-child{margin:0}
.v46-k{font-size:11px;font-weight:800;letter-spacing:.14em;color:var(--ambar,#e9c84a)}
.pv-ops:has(.v46-op){display:grid!important;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
.pv-ops .card.v46-op{width:auto!important;margin:0!important;display:grid;gap:8px;text-align:left;align-content:start}
.v46-t{font-size:1.05em}
.v46-fila{display:grid;grid-template-columns:64px minmax(0,1fr);gap:8px;font-size:.92em;line-height:1.4}
.v46-l{font-size:10px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;opacity:.65;padding-top:3px}
.v46-fila.gana .v46-l{color:#8fe0a8;opacity:1}.v46-fila.pierde .v46-l{color:#ff9a8a;opacity:1}
.v46-fila i{font-style:normal;font-weight:700}
.v46-n{font-weight:800}
.v46-pq{display:block;opacity:.75;margin-top:3px}
.v46-mas{font-size:11px;opacity:.55}
.v46-bal{justify-self:start;font-size:12px;font-weight:800;padding:3px 10px;border-radius:999px;background:#ffffff12}
.v46-bal.ok{background:#59c27a26;color:#8fe0a8}.v46-bal.mal{background:#e8604c26;color:#ff9a8a}.v46-bal.par{background:#e9c84a22;color:#f0d77a}
@media(max-width:520px){.v46-fila{grid-template-columns:1fr;gap:2px}}
`;
try{if(typeof document!=='undefined'&&document.createElement){const st=document.createElement('style');st.textContent=css;const pa=document.head||document.documentElement;if(pa&&pa.appendChild)pa.appendChild(st);}}catch(e){}
})();
