// v44 — Los indicadores de arriba se mueven partido a partido (playtest 99).
//  · Cada partido tuyo mueve directiva, hinchada y vestuario un poco (el clásico, el doble).
//  · La plata entra durante la temporada: taquilla cuando ganás de local y premio por pasar
//    cada ronda de copa (más en la copa internacional). Clasificar a la copa internacional
//    paga un premio al cierre.
//  · La cabecera ya marca cada subida o bajada (v31): ahora también se mueve la plata durante el año.
//  · El reporte de fin de temporada cuenta cuánto se movió partido a partido.
//  Para no inflar todo, el cierre de temporada descuenta la mitad de lo ya ganado o perdido en el año.
(function(){
const esc=s=>escapeHTML(String(s??''));
const sgn=v=>(v>0?'+':v<0?'−':'')+Math.abs(Math.round(v));

/* ---------- 1. cada partido mueve los números ---------- */
function acc(){const T=S.temp;if(!T)return null;return T.v44||(T.v44={dir:0,hin:0,ves:0,plata:0,taq:0,premios:0});}
function mover(k,v){if(!v)return;S.vars[k]=clamp((S.vars[k]||0)+v,0,100);const a=acc();if(a)a[k]+=v;}
if(typeof registrarMio==='function'){
 const _rm=registrarMio;
 registrarMio=function(yo,rival,soyA,r,comp,jor){
  const out=_rm.apply(this,arguments);
  try{
   const gf=soyA?r.ga:r.gb,gc=soyA?r.gb:r.ga;
   const pen=r.pen?(soyA?r.pen:[r.pen[1],r.pen[0]]):null;
   const gano=pen?pen[0]>pen[1]:gf>gc,emp=!pen&&gf===gc;
   const copa=jor&&jor.t==='copa',conti=copa&&S.temp.copa&&S.temp.copa.tipo==='conti';
   const k=rival&&rival.clasico?2:1;
   if(gano){mover('hin',2*k);mover('dir',1);mover('ves',1);}
   else if(!emp){mover('hin',-2*k);mover('dir',-1);mover('ves',-1);}
   if(copa&&gano){mover('hin',2);mover('dir',1);}
   if(!S.esSeleccion){
    let p=0;const a=acc();
    if(soyA&&gano){p+=1;a.taq+=1;}
    if(copa&&gano){const pr=conti?5:3;p+=pr;a.premios+=pr;}
    if(p){S.presupuesto=clamp((S.presupuesto||0)+p,0,120);a.plata+=p;}
   }
   if(typeof cabecera==='function')cabecera();
  }catch(e){}
  return out;
 };
}

/* ---------- 2. cierre: no contar dos veces y premio por clasificar ---------- */
if(typeof aplicarCierre==='function'){
 const _ac=aplicarCierre;
 aplicarCierre=function(res){
  const a=(S.temp&&S.temp.v44)||null;
  if(a&&res){res.dDir=Math.round(res.dDir-a.dir/2);res.dHin=Math.round(res.dHin-a.hin/2);res.v44=Object.assign({},a);}
  const out=_ac.apply(this,arguments);
  try{
   if(res&&!S.esSeleccion&&S.clasifConti){const pr=6;S.presupuesto=clamp((S.presupuesto||0)+pr,0,120);res.v44=res.v44||{dir:0,hin:0,ves:0,plata:0,taq:0,premios:0};res.v44.clasif=pr;}
  }catch(e){}
  return out;
 };
}
if(typeof pintarReporte==='function'){
 const _pr=pintarReporte;
 pintarReporte=function(){
  const out=_pr.apply(this,arguments);
  try{
   const a=S.calc&&S.calc.v44,root=document.getElementById('s-resolucion');
   if(a&&root&&!root.querySelector('.v44-balance')){
    const ch=(n,v)=>`<span class="v44-chip ${v>0?'sube':v<0?'baja':''}">${esc(n)} <b>${sgn(v)}</b></span>`;
    const plata=S.esSeleccion?'':`<p class="mini">${t3('Plata que entró en el año','Dinheiro que entrou no ano','Money in during the year')}: ${t3('taquilla','bilheteria','gate')} <b>+${a.taq}</b> · ${t3('premios de copa','prêmios de copa','cup prizes')} <b>+${a.premios}</b>${a.clasif?` · ${t3('clasificar a la copa internacional','classificar para a copa internacional','qualifying for the continental cup')} <b>+${a.clasif}</b>`:''}.</p>`;
    const html=`<div class="v44-balance"><p class="v44-k">${t3('PARTIDO A PARTIDO','JOGO A JOGO','MATCH BY MATCH')}</p>
     <p>${t3('Así se fueron moviendo tus números durante la temporada, antes del balance final:','Assim seus números se moveram durante a temporada:','How your numbers moved during the season, before the final review:')}</p>
     <div class="v44-chips">${ch(T('directiva'),a.dir)}${ch(T('hinchada'),a.hin)}${ch(T('vestuario'),a.ves)}${S.esSeleccion?'':ch(T('plata'),a.plata+(a.clasif||0))}</div>${plata}</div>`;
    const anc=root.querySelector('.diario-edicion');
    if(anc)anc.insertAdjacentHTML('afterend',html);else root.insertAdjacentHTML('afterbegin',html);
   }
  }catch(e){}
  return out;
 };
}

const css=`
.v44-balance{margin:14px 0;padding:12px 14px;border-radius:12px;background:#ffffff08;border:1px solid #ffffff1a}
.v44-balance p{margin:0 0 8px}
.v44-k{font-size:11px;font-weight:800;letter-spacing:.14em;color:var(--ambar,#e9c84a)}
.v44-chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px}
.v44-chip{padding:4px 10px;border-radius:999px;background:#ffffff10;font-size:13px}
.v44-chip.sube{background:#59c27a26;color:#8fe0a8}.v44-chip.baja{background:#e8604c26;color:#ff9a8a}
`;
try{if(typeof document!=='undefined'&&document.createElement){const st=document.createElement('style');st.textContent=css;const pa=document.head||document.documentElement;if(pa&&pa.appendChild)pa.appendChild(st);}}catch(e){}
})();
