// v27 — La última noche del mercado (reemplaza a la ruleta).
// De 21:00 a medianoche van llegando llamadas, una por vez, cada una con su reloj.
// El azar ya no es una rueda: es fútbol. Un grande pregunta por tu figura, otro club se mete en la puja,
// el que ibas a traer no pasa la revisión, el representante sube el precio a último momento,
// la tribuna pide que vuelva uno que ya jugó acá, un jugador tuyo pide irse.
const CIERRE_SEG=15; // segundos para decidir cada llamada; si no contestás, pasa lo que pasa cuando no hacés nada
function nivelMercado(){return nivelBaseDe(S.club.niv,S.division)+S.temporada*2;}
function mejorDelPlantel(excluir){return S.plantel.filter(j=>j.g!=='POR'&&!(excluir||[]).includes(j)).sort((a,b)=>b.rt-a.rt)[0];}
function precioVenta(j){return clamp(Math.round((j.rt-30)/2.2+R.e(0,6)),6,60);}
function precioCompra(j){return clamp(Math.round(Math.max(4,(j.rt-nivelMercado()+12))*1.6+R.e(-3,6)),4,70);}
function jugadorCierre(g,delta,edad){const j=nuevoJugador(g,nivelMercado()+delta,S.division,edad||null,S.club.p);j.nuevo=true;prepJug(j);return j;}
function lineaImpacto(j){const im=impactoDe(j),u=im.dif.map((d,x)=>d?`${tAtr(x)} ${im.antes[x]}→${im.desp[x]}`:null).filter(Boolean);
 return u.length?`<span style="color:var(--verde)">${t3('Entra al once','Entra no time','Makes the XI')}: ${u.join(' · ')}</span>`:`<span style="color:var(--tenue)">${t3('Hoy iría al banco.','Hoje iria para o banco.','He would start on the bench.')}</span>`;}
// las llamadas posibles de la noche
const LLAMADAS_CIERRE=[
 {id:'grandePregunta',peso:3,aplica:()=>S.division===3&&S.plantel.length>14,arma(){const j=mejorDelPlantel();if(!j)return null;const oferta=precioVenta(j)+R.e(4,10);
  return {quien:t3('Un club más grande','Um clube maior','A bigger club'),txt:t3(`Preguntan por ${j.nom}. Ponen ${oferta} arriba de la mesa y quieren la respuesta ya.`,`Perguntam por ${j.nom}. Oferecem ${oferta}.`,`They want ${j.nom}. ${oferta} on the table, and they want an answer now.`),j,
   ops:[{t:t3(`Venderlo (+${oferta})`,`Vender (+${oferta})`,`Sell him (+${oferta})`),f:()=>{quitarJugador(j);S.presupuesto=clamp(S.presupuesto+oferta,0,120);vars({hin:-4,ves:-2});return t3(`Se fue ${j.nom}. Entraron ${oferta}; la tribuna no lo entiende.`,`Saiu ${j.nom}.`,`${j.nom} is gone. ${oferta} in; the stands are not happy.`);}},
    {t:t3('Pedir más','Pedir mais','Ask for more'),f:()=>{if(R.r(0,1)<.45){const m=oferta+R.e(5,10);quitarJugador(j);S.presupuesto=clamp(S.presupuesto+m,0,120);vars({hin:-3});return t3(`Aflojaron: ${m} y se lo llevan.`,`Cederam: ${m}.`,`They caved: ${m} and he goes.`);}vars({ves:2});return t3('Cortaron la llamada. Se queda, y él se enteró de que lo pediste caro.','Desligaram. Ele fica.','They hung up. He stays, and he heard you priced him high.');}},
    {t:t3('No se vende','Não se vende','Not for sale'),pasivo:true,f:()=>{vars({hin:3,ves:1});return t3(`${apellido(j.nom)} se queda. La tribuna lo canta.`,`${apellido(j.nom)} fica.`,`${apellido(j.nom)} stays. The stands sing his name.`);}}]};}},
 {id:'oportunidad',peso:4,aplica:()=>true,arma(){const g=R.el(['DEF','MED','ATA','DEF','MED','ATA','POR']),j=jugadorCierre(g,R.e(3,10)),c=precioCompra(j);
  return {quien:t3('Un representante','Um empresário','An agent'),txt:t3(`Tiene a ${j.nom} (${tGrupo(j.g)}, ${j.ed} años, nivel ${j.rt}). Su club lo larga por ${c}. Si no lo tomás vos, lo llama otro.`,`Tem ${j.nom} por ${c}.`,`He has ${j.nom} (${tGrupo(j.g)}, ${j.ed}, level ${j.rt}). His club will let him go for ${c}. If you pass, someone else gets the call.`),j,costo:c,
   ops:[{t:t3(`Traerlo (−${c})`,`Contratar (−${c})`,`Sign him (−${c})`),puede:()=>S.presupuesto>=c,f:()=>ficharCierre(j,c)},
    {t:t3('Lo dejo pasar','Deixo passar','Let it go'),pasivo:true,f:()=>t3('Colgaste. A los diez minutos lo anuncia otro club.','Desligou. Outro clube anuncia.','You hung up. Ten minutes later another club announces him.')}]};}},
 {id:'puja',peso:3,aplica:()=>S.presupuesto>=12,arma(){const g=R.el(['DEF','MED','ATA']),j=jugadorCierre(g,R.e(5,11)),c=precioCompra(j),sube=c+R.e(4,9);
  return {quien:t3('Tu secretario técnico','Seu diretor técnico','Your scout'),txt:t3(`Teníamos cerrado a ${j.nom} por ${c}, pero se metió otro club y ofrece más. Si querés que venga, hay que poner ${sube}.`,`Outro clube entrou na briga por ${j.nom}: agora custa ${sube}.`,`We had ${j.nom} agreed for ${c}, but another club jumped in. To get him now it takes ${sube}.`),j,costo:sube,
   ops:[{t:t3(`Subir a ${sube}`,`Subir para ${sube}`,`Go up to ${sube}`),puede:()=>S.presupuesto>=sube,f:()=>ficharCierre(j,sube)},
    {t:t3('Que se lo lleven','Que levem','Let them have him'),pasivo:true,f:()=>t3('Ganó la puja el otro. Te queda la plata.','O outro ganhou.','The other club won the race. You keep the money.')}]};}},
 {id:'revision',peso:2,aplica:()=>S.presupuesto>=8,arma(){const g=R.el(['DEF','MED','ATA']),j=jugadorCierre(g,R.e(6,12)),c=Math.round(precioCompra(j)*.6);
  return {quien:t3('El médico del club','O médico do clube','The club doctor'),txt:t3(`${j.nom} llegó para firmar pero la revisión mostró una rodilla tocada. Te lo dejan a ${c}, la mitad de lo que vale. Puede andar bien… o no.`,`${j.nom} não passou na revisão. Custa ${c}.`,`${j.nom} came to sign but the medical showed a dodgy knee. You can have him for ${c}, half his value. He may be fine… or not.`),j,costo:c,
   ops:[{t:t3(`Firmarlo igual (−${c})`,`Assinar mesmo assim (−${c})`,`Sign him anyway (−${c})`),puede:()=>S.presupuesto>=c,f:()=>{if(R.r(0,1)<.4){j.rt=Math.max(30,j.rt-R.e(6,10));j.lesionCronica=true;}const m=ficharCierre(j,c);return j.lesionCronica?m+' '+t3('La rodilla no aguanta: rinde menos de lo que prometía.','O joelho não aguenta.','The knee will not hold up: he plays below his level.'):m+' '+t3('La rodilla aguantó.','O joelho aguentou.','The knee held up.');}},
    {t:t3('Me bajo','Desisto','Walk away'),pasivo:true,f:()=>t3('Te bajaste. El médico respira.','Desistiu.','You walked away. The doctor breathes again.')}]};}},
 {id:'ultimoPrecio',peso:2,aplica:()=>S.presupuesto>=10,arma(){const g=R.el(['DEF','MED','ATA']),j=jugadorCierre(g,R.e(4,10)),c=precioCompra(j),extra=R.e(3,8);
  return {quien:t3('El representante de '+apellido(j.nom),'O empresário de '+apellido(j.nom),apellido(j.nom)+"'s agent"),txt:t3(`Ya estaba todo arreglado: ${j.nom} venía por ${c}. A último momento pide ${extra} más "para la comisión". Si no, el jugador no se sube al avión.`,`Pede ${extra} a mais de comissão.`,`It was all agreed: ${j.nom} for ${c}. At the last minute he wants ${extra} more "for the commission". Otherwise the player does not get on the plane.`),j,costo:c+extra,
   ops:[{t:t3(`Pagar la comisión (−${c+extra})`,`Pagar (−${c+extra})`,`Pay it (−${c+extra})`),puede:()=>S.presupuesto>=c+extra,f:()=>ficharCierre(j,c+extra)},
    {t:t3('No le pago ni un peso más','Não pago mais nada','Not a penny more'),pasivo:true,f:()=>{if(R.r(0,1)<.35){return ficharCierre(j,c)+' '+t3('Era un amague: firmó por lo acordado.','Era blefe: assinou.','He was bluffing: signed for the agreed fee.');}vars({dir:1});return t3('Se cayó la operación. La directiva valora que no te dejaste apretar.','A operação caiu.','The deal is off. The board likes that you did not get squeezed.');}}]};}},
 {id:'vuelveIdolo',peso:2,aplica:()=>S.division===3,arma(){const g=R.el(['MED','ATA','DEF']),j=jugadorCierre(g,R.e(-2,4),R.e(32,35)),c=Math.max(4,Math.round(precioCompra(j)*.5));j.volvio=true;
  return {quien:t3('La tribuna','A torcida','The fans'),txt:t3(`En las redes piden que vuelva ${j.nom}, que jugó acá hace años. Ya tiene ${j.ed}, pero la gente lo quiere. Sale ${c}.`,`A torcida pede a volta de ${j.nom}. Custa ${c}.`,`Fans online want ${j.nom} back; he played here years ago. He is ${j.ed} now, but the people love him. ${c}.`),j,costo:c,
   ops:[{t:t3(`Traerlo de vuelta (−${c})`,`Trazer de volta (−${c})`,`Bring him home (−${c})`),puede:()=>S.presupuesto>=c,f:()=>{const m=ficharCierre(j,c);vars({hin:6,ves:2});return m+' '+t3('La gente te lo agradece.','A torcida agradece.','The fans love you for it.');}},
    {t:t3('No es momento','Não é o momento','Not now'),pasivo:true,f:()=>{vars({hin:-2});return t3('No volvió. Algunos no te lo perdonan.','Não voltou.','He did not come back. Some will not forgive you.');}}]};}},
 {id:'pideIrse',peso:2,aplica:()=>S.plantel.length>15,arma(){const cand=S.plantel.filter(x=>x.g!=='POR').sort((a,b)=>b.rt-a.rt).slice(2,8),j=R.el(cand);if(!j)return null;const cobro=precioVenta(j);
  return {quien:apellido(j.nom),txt:t3(`${j.nom} te pide hablar. Tiene una oferta de afuera y quiere irse esta noche. Ofrecen ${cobro}.`,`${j.nom} quer sair. Oferecem ${cobro}.`,`${j.nom} wants a word. He has an offer from abroad and wants to leave tonight. ${cobro} on offer.`),j,
   ops:[{t:t3(`Dejarlo ir (+${cobro})`,`Deixar sair (+${cobro})`,`Let him go (+${cobro})`),f:()=>{quitarJugador(j);S.presupuesto=clamp(S.presupuesto+cobro,0,120);vars({ves:2});return t3(`Se fue ${j.nom}, agradecido. El vestuario ve que cumplís.`,`Saiu ${j.nom}.`,`${j.nom} leaves, grateful. The dressing room sees you keep your word.`);}},
    {t:t3('Se queda','Fica','He stays'),pasivo:true,f:()=>{vars({ves:-4});j.enojado=true;return t3(`Se queda, pero con cara larga. Va a costar recuperarlo.`,`Fica, contrariado.`,`He stays, but sulking. Winning him back will take work.`);}}]};}}
];
function vars(d){Object.entries(d).forEach(([k,v])=>{if(S.vars&&S.vars[k]!=null)S.vars[k]=clamp(S.vars[k]+v,0,100);});}
function quitarJugador(j){S.plantel=S.plantel.filter(x=>x!==j);S.fijos=(S.fijos||[]).filter(x=>x!==j);}
function ficharCierre(j,c){S.presupuesto=clamp(S.presupuesto-c,0,120);S.plantel.push(j);(tmp.cierre.fichados=tmp.cierre.fichados||[]).push(j);return t3(`Firmó ${j.nom}.`,`Assinou ${j.nom}.`,`${j.nom} signed.`);}
// arma la noche: entre 4 y 5 llamadas, sin repetir tipo dos veces seguidas
function armarNoche(){
 const n=R.e(4,5),out=[];let ult=null;
 for(let i=0;i<n*4&&out.length<n;i++){
  const pool=LLAMADAS_CIERRE.filter(L=>L.id!==ult&&L.aplica()),tot=pool.reduce((a,L)=>a+L.peso,0);if(!tot)break;
  let r=R.r(0,tot),L=pool[0];for(const x of pool){if(r<x.peso){L=x;break;}r-=x.peso;}
  const ev=L.arma();if(ev){ev.id=L.id;out.push(ev);ult=L.id;}
 }
 return out;
}
function horaCierre(i,n){const min=21*60+Math.round(i*(180/Math.max(1,n)));return String(Math.floor(min/60)%24).padStart(2,'0')+':'+String(min%60).padStart(2,'0');}
abrirRuleta=function(){
 if(S.esSeleccion){siguienteDecision();return;}
 clearInterval(tmp.cierreTimer);
 tmp.cierre={eventos:armarNoche(),i:0,log:[],fichados:[]};
 pintarCierre();ir('ruleta');
};
function pintarCierre(){
 const C=tmp.cierre,ev=C.eventos[C.i],n=C.eventos.length;clearInterval(tmp.cierreTimer);
 const el=$('#s-ruleta');if(!el)return;
 if(!ev){
  el.innerHTML=`<p class="etq">${t3('00:00 · CERRÓ EL MERCADO','00:00 · FECHOU O MERCADO','00:00 · THE WINDOW IS SHUT')}</p>
   <h2 class="disp">${t3('Se terminó la noche','Acabou a noite','The night is over')}</h2>
   <div style="display:grid;gap:8px;margin:12px 0">${C.log.map(x=>`<div class="card" style="cursor:default"><span class="mini">${x.h} · ${escapeHTML(x.quien)}</span><div>${x.res}</div></div>`).join('')||`<p>${t3('No sonó el teléfono.','O telefone não tocou.','The phone never rang.')}</p>`}</div>
   ${panelPlantel()}
   <div class="acciones"><button class="btn" onclick="siguienteDecision()">${T('seguir')}</button></div>`;
  cabecera();return;
 }
 const hora=horaCierre(C.i,n);
 el.innerHTML=`<p class="etq">${t3('ÚLTIMA NOCHE DEL MERCADO','ÚLTIMA NOITE DO MERCADO','DEADLINE NIGHT')} · ${C.i+1}/${n}</p>
  <div style="display:flex;align-items:baseline;gap:14px;flex-wrap:wrap"><h2 class="disp" style="font-variant-numeric:tabular-nums;margin:0">${hora}</h2><span class="mini">${t3('cierra a medianoche','fecha à meia-noite','shuts at midnight')} · ${t3('presupuesto','orçamento','budget')} <b>${Math.round(S.presupuesto)}</b></span></div>
  <div class="reloj" style="margin:10px 0"><i id="cierreBar" style="width:100%"></i></div>
  <div class="card" style="cursor:default;border-color:var(--ambar)"><span class="mini">📞 ${escapeHTML(ev.quien)}</span>
   <p style="font-size:1.05em;margin:.4em 0">${ev.txt}</p>${ev.j&&ev.costo!=null?`<div class="mini">${lineaImpacto(ev.j)}</div>`:''}</div>
  <div style="display:grid;gap:8px;margin-top:10px">${ev.ops.map((o,k)=>{const ok=!o.puede||o.puede();return `<button class="card" ${ok?'':'disabled'} onclick="decidirCierre(${k})"><b>${o.t}</b>${ok?'':` <span class="mini" style="color:var(--rojo)">${t3('no te alcanza','não dá','can\'t afford')}</span>`}${o.pasivo?` <span class="mini">· ${t3('si no contestás, pasa esto','se não responder, acontece isto','if you do not answer, this happens')}</span>`:''}</button>`;}).join('')}</div>
  ${panelPlantel()}`;
 const t0=Date.now(),reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 tmp.cierreTimer=setInterval(()=>{const t=(Date.now()-t0)/1000,b=$('#cierreBar');if(b)b.style.width=clamp(100-t/CIERRE_SEG*100,0,100)+'%';
  if(t>=CIERRE_SEG){clearInterval(tmp.cierreTimer);const k=ev.ops.findIndex(o=>o.pasivo);decidirCierre(k<0?ev.ops.length-1:k,true);}},reduce?1000:150);
}
function decidirCierre(k,porTiempo){
 const C=tmp.cierre;if(!C)return;const ev=C.eventos[C.i];if(!ev)return;const o=ev.ops[k];if(!o||(o.puede&&!o.puede()))return;
 clearInterval(tmp.cierreTimer);
 const res=(porTiempo?t3('No contestaste a tiempo. ','Não respondeu a tempo. ','You did not answer in time. '):'')+o.f();
 C.log.push({h:horaCierre(C.i,C.eventos.length),quien:ev.quien,res});C.i++;cabecera();
 const el=$('#s-ruleta');
 if(el){el.innerHTML=`<p class="etq">${horaCierre(C.i-1,C.eventos.length)}</p><div class="card" style="cursor:default"><b>${res}</b></div><div class="acciones"><button class="btn" onclick="pintarCierre()">${C.i<C.eventos.length?t3('Suena el teléfono…','O telefone toca…','The phone rings…'):t3('Medianoche','Meia-noite','Midnight')}</button></div>`;}
}
