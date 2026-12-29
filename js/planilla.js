// La planilla de los problemas: cada problema que leés bien se tacha, y cada fase del juego
// que vas tachando le da automatismos a tu equipo.
// Playtest (29/12): «lo de los problemas todavía no se siente, no hay feedback». Hasta ahora el
// progreso era por principio (12 + los de los generadores) y se veía solo en el cuaderno. Ahora:
//  · Hay un catálogo fijo, por fase del juego. Cada problema distinto tiene su renglón.
//  · Al acertar la lectura, el renglón se tacha y lo ves en el momento (fase, cuántos van, qué falta).
//  · Cada fase tiene 3 niveles de automatismo (un tercio, dos tercios y la fase entera tachada).
//    Cada nivel suma en todos los partidos (+0,5 % de rendimiento) y en los problemas de esa fase
//    (+4 % de que la orden salga). Una fase entera tachada es un sello en la planilla.
//  · La primera vez que aparece un problema se explica la regla en una línea.
// No consume S.rng: las pruebas de regresión y los resultados ya simulados no cambian.

const FASES_PLANILLA=[
 {id:'construccion',n:['Salida y construcción','Saída e construção','Build-up'],d:['Sacar la pelota limpia desde atrás y pasar la primera presión.','Sair jogando e passar a primeira pressão.','Playing out cleanly and beating the first press.']},
 {id:'finalizacion',n:['Llegada y finalización','Chegada e finalização','Final third'],d:['Romper el último bloque y llegar al área con ventaja.','Romper o último bloco e chegar à área com vantagem.','Breaking the last block and reaching the box with an edge.']},
 {id:'defensa',n:['Defensa organizada','Defesa organizada','Organised defence'],d:['Defender juntos: alturas, basculación, quién salta y cuándo.','Defender juntos: alturas, basculação, quem salta e quando.','Defending together: heights, shifting, who steps out and when.']},
 {id:'recuperar',n:['Al recuperar','Ao recuperar','On winning it back'],d:['Los segundos después de ganar la pelota: ir o asegurar.','Os segundos depois de ganhar a bola: ir ou garantir.','The seconds after winning the ball: go or secure it.']},
 {id:'perder',n:['Al perder','Ao perder','On losing it'],d:['Los segundos después de perderla: presionar, cortar o volver.','Os segundos depois de perder: pressionar, cortar ou voltar.','The seconds after losing it: press, stop it or get back.']},
 {id:'parada',n:['Pelota parada','Bola parada','Set pieces'],d:['Córners, tiros libres y laterales: a favor y en contra.','Escanteios, faltas e laterais: a favor e contra.','Corners, free kicks and throw-ins: for and against.']}
];
const FIJAS_FASE={salida:'construccion',medio:'construccion',bajo:'finalizacion',alta:'finalizacion',mano:'finalizacion',cinco:'finalizacion',
 banda:'defensa',diez:'defensa',pelotazo:'defensa',ventaja:'defensa',presion:'defensa',contra:'perder'};

// El catálogo completo: [{k, fase, nombre}] — un renglón por problema distinto
function catalogoPlanilla(){
 if(catalogoPlanilla.c)return catalogoPlanilla.c;
 const L=[],es=x=>Array.isArray(x)?x:[x,x,x];
 SITUACIONES.forEach(s=>{const P=PRINCIPIOS[s.p];L.push({k:'f:'+s.id,fase:FIJAS_FASE[s.id]||'defensa',n:P?P.n:[s.id,s.id,s.id],sub:s.rel&&Array.isArray(s.rel)?s.rel:null});});
 // defensa organizada: línea de 4 o de 5 × altura del bloque × por dónde te atacan
 for(const linea of [4,5])for(const bloque of ['alto','medio','bajo'])for(const [por,centros] of [['centro',false],['banda',false],['banda',true]]){
  const A={linea,bloque,por,centros,crack:false};
  L.push({k:'d:'+linea+bloque+por+(centros?'c':''),fase:'defensa',nom:()=>nombreArquetipoDefensa(A)});
 }
 CASOS_PROGRESION.forEach((c,i)=>L.push({k:'g:prog'+i,fase:'construccion',n:c[0],sub:c[1]}));
 CASOS_FINALIZACION.forEach((c,i)=>L.push({k:'g:fin'+i,fase:'finalizacion',n:c[0],sub:c[1]}));
 CASOS_RECUPERAR.forEach((c,i)=>L.push({k:'g:rec'+i,fase:'recuperar',n:c[0],sub:c[1]}));
 CASOS_PERDER.forEach((c,i)=>L.push({k:'g:per'+i,fase:'perder',n:c[0],sub:c[1]}));
 CASOS_PARADA.forEach((c,i)=>L.push({k:'g:pp'+i,fase:'parada',n:c[0],sub:c[1]}));
 return catalogoPlanilla.c=L;
}
function nombreRenglon(r){return r.nom?r.nom():t3(...r.n)+(r.sub?' — '+t3(...r.sub).replace(/\.$/,''):'');}
// qué renglón es el problema que está en pantalla
function renglonDe(sit){
 if(!sit)return null;
 if(!sit.gen)return 'f:'+sit.id;
 const A=sit.A||{};
 if(sit.id==='gen-defensa')return 'd:'+A.linea+A.bloque+A.por+(A.por==='banda'&&A.centros?'c':'');
 const fam={'gen-progresion':'prog','gen-finalizacion':'fin','gen-recuperar':'rec','gen-perder':'per','gen-parada':'pp'}[sit.id];
 return fam&&A.caso!=null?'g:'+fam+A.caso:null;
}
function faseDe(k){const r=catalogoPlanilla().find(x=>x.k===k);return r?r.fase:null;}
function planillaDT(){return S.planilla||(S.planilla={});}
// nivel de automatismo de una fase: 0 a 3
function estadoFase(fase){
 const total=catalogoPlanilla().filter(r=>r.fase===fase).length,P=planillaDT();
 const hechos=catalogoPlanilla().filter(r=>r.fase===fase&&P[r.k]&&P[r.k].t).length;
 const nivel=hechos>=total?3:hechos>=Math.ceil(total*2/3)?2:hechos>=Math.ceil(total/3)?1:0;
 const proximo=nivel>=3?null:[Math.ceil(total/3),Math.ceil(total*2/3),total][nivel];
 return {total,hechos,nivel,falta:proximo==null?0:proximo-hechos};
}
function totalPlanilla(){const P=planillaDT(),L=catalogoPlanilla();return {total:L.length,hechos:L.filter(r=>P[r.k]&&P[r.k].t).length};}
function nivelesAutomatismo(){return FASES_PLANILLA.reduce((s,f)=>s+estadoFase(f.id).nivel,0);}

// 1) el automatismo por fase rinde en todos los partidos
const _miEquipoPlanilla=miEquipo;
miEquipo=function(rival){
 const yo=_miEquipoPlanilla(rival);
 try{const n=nivelesAutomatismo();if(n&&yo&&yo.mult!=null)yo.mult*=1+n*.005;}catch(e){}
 return yo;
};
// 2) y en los problemas de esa fase la orden sale más seguido
const _resolverPlanilla=resolverSituacion;
resolverSituacion=function(sit,c,k,clave){
 const r=_resolverPlanilla(sit,c,k,clave);
 try{
  const fase=faseDe(renglonDe(sit)),n=fase?estadoFase(fase).nivel:0;
  if(n&&r&&!r.sale&&r.p!=null){
   const p2=Math.min(.92,r.p+n*.04);
   // misma tirada que el resultado original: solo cambia el umbral
   if(azarSituacion(clave+'|'+k)<p2){
    r.sale=true;r.p=p2;r.ayudaAutomatismo=n;
    const op=r.op;r.mult=op.premio!=null?1+op.premio:EFECTO_SIT[op.L*2][1];
   }
  }else if(n&&r&&r.p!=null)r.p=Math.min(.92,r.p+n*.04);
 }catch(e){}
 return r;
};
// 3) al elegir, se anota y (si la lectura es buena) se tacha
const _elegirPlanilla=elegirSituacion;
elegirSituacion=function(k){
 const X=tmp.sit,ya=X&&X.res;
 const out=_elegirPlanilla.apply(this,arguments);
 try{
  if(X&&X.res&&!ya){
   const key=renglonDe(X.sit),P=planillaDT();
   if(key){
    const fase=faseDe(key),antes=fase?estadoFase(fase):null,reg=P[key]||(P[key]={v:0});
    reg.v++;const nuevo=X.res.lectura===1&&!reg.t;if(X.res.lectura===1)reg.t=reg.t||S.temporada||1;
    const despues=fase?estadoFase(fase):null;
    X.planilla={key,fase,nuevo,ya:!!reg.t&&!nuevo,antes,despues,subio:!!(antes&&despues&&despues.nivel>antes.nivel),primera:!S.planillaVista};
    S.planillaVista=true;
    if(typeof document!=='undefined'&&document.dispatchEvent&&typeof CustomEvent!=='undefined')
     document.dispatchEvent(new CustomEvent('planilla:tachado',{detail:Object.assign({nombre:nombreRenglon(catalogoPlanilla().find(r=>r.k===key)),lectura:X.res.lectura},X.planilla)}));
   }
  }
 }catch(e){}
 return out;
};
// 4) la devolución lo dice: qué tachaste, cómo va la fase y qué te da
function lineaPlanilla(X){
 const D=X&&X.planilla;if(!D||!D.fase)return '';
 const F=FASES_PLANILLA.find(f=>f.id===D.fase),E=D.despues,r=catalogoPlanilla().find(x=>x.k===D.key);
 const barras=Array.from({length:E.total},(_,i)=>`<i class="${i<E.hechos?'on':''}${D.nuevo&&i===E.hechos-1?' nuevo':''}"></i>`).join('');
 const cab=D.nuevo?t3('Tachado de la planilla','Riscado da lista','Crossed off'):D.ya?t3('Ya lo tenías tachado','Já estava riscado','Already crossed off'):t3('Sigue sin tachar','Ainda não riscado','Not crossed off yet');
 const niv=E.nivel>=3?t3('Fase dominada: el equipo la juega de memoria.','Fase dominada: o time joga de memória.','Phase mastered: the team plays it from memory.')
  :D.subio?t3(`¡Automatismo nivel ${E.nivel} en esta fase! Tu equipo rinde un poco más en todos los partidos.`,`Automatismo nível ${E.nivel} nesta fase!`,`Level ${E.nivel} automatism in this phase! Your team plays a little better in every match.`)
  :t3(`${E.falta} ${E.falta===1?'problema más':'problemas más'} para el automatismo nivel ${E.nivel+1}.`,`Faltam ${E.falta} para o nível ${E.nivel+1}.`,`${E.falta} more for level ${E.nivel+1}.`);
 const regla=D.primera?`<p class="pl-regla">${t3(`Hay ${catalogoPlanilla().length} problemas en ${FASES_PLANILLA.length} fases del juego. Cada lectura correcta tacha uno. Cuantos más tachás de una fase, más automatismos tiene tu equipo en esa fase.`,`Há ${catalogoPlanilla().length} problemas em ${FASES_PLANILLA.length} fases do jogo. Cada leitura correta risca um.`,`There are ${catalogoPlanilla().length} problems across ${FASES_PLANILLA.length} phases of play. Every right read crosses one off. The more you cross off in a phase, the more automatisms your team has there.`)}</p>`:'';
 return `<div class="pl-tachado ${D.nuevo?'nuevo':''} ${D.subio?'subio':''}" data-fase="${D.fase}">
  <small>${cab} · ${t3(...F.n)} ${E.hechos}/${E.total}</small>
  <b class="${D.nuevo||D.ya?'tachado':''}">${escapeHTML(nombreRenglon(r))}</b>
  <span class="pl-barra" aria-hidden="true">${barras}</span>
  <span class="pl-nivel">${niv}</span>${X.res&&X.res.ayudaAutomatismo?`<span class="pl-ayuda">${t3('Salió gracias al automatismo de la fase.','Saiu graças ao automatismo.','It came off thanks to the phase automatism.')}</span>`:''}${regla}</div>`;
}
const _mostrarPlanilla=mostrarResultadoSituacion;
mostrarResultadoSituacion=function(){
 const r=_mostrarPlanilla.apply(this,arguments);
 try{
  const cuerpo=typeof document!=='undefined'&&document.getElementById('v16-cuerpo');
  if(cuerpo&&!cuerpo.querySelector('.pl-tachado')){
   const html=lineaPlanilla(tmp.sit),acc=cuerpo.querySelector('.acciones');
   if(html){if(acc)acc.insertAdjacentHTML('beforebegin',html);else cuerpo.insertAdjacentHTML('beforeend',html);}
  }
 }catch(e){}
 return r;
};
// 5) la planilla completa: se abre desde el cuaderno
function verPlanilla(){
 const P=planillaDT(),d=document.createElement('div');d.id='pl-planilla';d.className='v16-sit';
 const T0=totalPlanilla();
 d.innerHTML=`<div class="v16-panel planilla" role="dialog" aria-modal="true" aria-label="${t3('Planilla de problemas','Lista de problemas','Problem sheet')}"><div class="v16-der">
  <p class="etq">${t3('LA PLANILLA DEL DT','A LISTA DO TÉCNICO','THE COACH’S SHEET')}</p>
  <h2 class="disp">${T0.hechos} ${t3('de','de','of')} ${T0.total} ${t3('problemas tachados','problemas riscados','problems crossed off')}</h2>
  <p class="v14-nota">${t3('Cada lectura correcta tacha un renglón. Un tercio de una fase tachado es automatismo nivel 1; dos tercios, nivel 2; la fase entera, nivel 3. Cada nivel suma en todos tus partidos y hace que las órdenes de esa fase salgan más seguido.','Cada leitura correta risca uma linha. Um terço de uma fase é nível 1; dois terços, nível 2; a fase inteira, nível 3.','Every right read crosses off a line. A third of a phase is level 1; two thirds, level 2; the whole phase, level 3. Each level helps in every match and makes orders in that phase come off more often.')}</p>
  ${FASES_PLANILLA.map(F=>{const E=estadoFase(F.id),filas=catalogoPlanilla().filter(r=>r.fase===F.id);
   return `<details class="pl-fase nivel${E.nivel}" ${E.hechos?'open':''}><summary><b>${t3(...F.n)}</b><span>${E.hechos}/${E.total}</span><span class="pl-sellos">${[1,2,3].map(n=>`<i class="${E.nivel>=n?'on':''}"></i>`).join('')}</span></summary>
    <p class="mini">${t3(...F.d)}</p><ol>${filas.map(r=>{const x=P[r.k];return `<li class="${x&&x.t?'tachado':x?'visto':'nuevo'}">${x?escapeHTML(nombreRenglon(r)):t3('Todavía no te tocó','Ainda não apareceu','Not seen yet')}</li>`;}).join('')}</ol></details>`;}).join('')}
  <div class="acciones"><button class="btn" onclick="document.getElementById('pl-planilla').remove()">${T('volver')}</button></div></div></div>`;
 document.body.appendChild(d);
}
const _verCuadernoPlanilla=verCuaderno;
verCuaderno=function(){
 _verCuadernoPlanilla.apply(this,arguments);
 try{
  const acc=document.querySelector('#v16-cuaderno .acciones');
  if(acc&&!acc.querySelector('.pl-abrir')){const T0=totalPlanilla();acc.insertAdjacentHTML('afterbegin',`<button class="btn sec pl-abrir" onclick="document.getElementById('v16-cuaderno').remove();verPlanilla()">${t3('Planilla','Lista','Sheet')} ${T0.hechos}/${T0.total}</button>`);}
 }catch(e){}
};
// estilos mínimos (Astra los reemplaza con el arte de la libreta)
(function(){
 if(typeof document==='undefined'||!document.head||!document.createElement)return;
 try{const st=document.createElement('style');st.id='planilla-css';st.textContent=`
.pl-tachado{margin:.8rem 0;padding:.7rem .9rem;border-left:3px solid #e6c56a;background:rgba(0,0,0,.22);display:grid;gap:.3rem}
.pl-tachado small{opacity:.8;letter-spacing:.04em;text-transform:uppercase;font-size:.72rem}
.pl-tachado b{font-size:1rem}.pl-tachado b.tachado{text-decoration:line-through;text-decoration-thickness:2px;text-decoration-color:#e6c56a}
.pl-tachado.nuevo b.tachado{animation:plTacha .9s ease-out both}
@keyframes plTacha{from{text-decoration-color:transparent}to{text-decoration-color:#e6c56a}}
.pl-barra{display:flex;gap:2px;flex-wrap:wrap}.pl-barra i{width:9px;height:9px;border-radius:2px;background:rgba(255,255,255,.18)}.pl-barra i.on{background:#e6c56a}.pl-barra i.nuevo{animation:plPop .6s .5s both}
@keyframes plPop{from{transform:scale(2.2);opacity:0}to{transform:none;opacity:1}}
.pl-tachado.subio .pl-nivel{color:#ffe28c;font-weight:700}.pl-regla{font-size:.85rem;opacity:.85;margin:.2rem 0 0}.pl-ayuda{font-size:.85rem;color:#bfe3a0}
.pl-fase{margin:.4rem 0;border:1px solid rgba(255,255,255,.12);border-radius:8px;padding:.4rem .7rem}
.pl-fase summary{display:flex;gap:.8rem;align-items:center;cursor:pointer}.pl-fase summary b{flex:1}
.pl-sellos{display:flex;gap:3px}.pl-sellos i{width:12px;height:12px;border-radius:50%;border:1px solid #e6c56a}.pl-sellos i.on{background:#e6c56a}
.pl-fase ol{margin:.4rem 0 0;padding-left:1.4rem;font-size:.86rem;display:grid;gap:.15rem}
.pl-fase li.tachado{text-decoration:line-through;text-decoration-color:#e6c56a;opacity:.85}.pl-fase li.nuevo{opacity:.45;font-style:italic}
`;document.head.appendChild(st);}catch(e){}
})();
if(typeof window!=='undefined'){window.verPlanilla=verPlanilla;window.catalogoPlanilla=catalogoPlanilla;window.estadoFase=estadoFase;window.renglonDe=renglonDe;}
