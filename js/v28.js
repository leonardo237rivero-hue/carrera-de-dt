// v28 — Momentos de tensión: el árbitro, el gol gritado en la cara, el periodista que te opera, la lluvia de críticas.
// Aparecen después de algunos partidos, con dos o tres salidas. Callarte cuesta poco; contestar te puede dar tribuna…
// o una sanción: si te suspenden, mirás los partidos desde la tribuna y no hay órdenes desde el banco.
const TENSIONES={
 arbitro:{etq:['EL ÁRBITRO','O ÁRBITRO','THE REFEREE'],
  txt:(R)=>t3(`Contra ${R.riv} te cobraron un penal que no fue y te anularon un gol por un offside que nadie vio. Te esperan los micrófonos.`,`Contra ${R.riv} marcaram um pênalti que não foi.`,`Against ${R.riv} you got a penalty given that never was and a goal ruled out for an offside nobody saw. The microphones are waiting.`),
  ops:[
   {t:['Callarte: "Los árbitros también se equivocan"','Calar-se','Keep quiet: "Referees make mistakes too"'],f:()=>{vt({dir:2,hin:-2});return t3('La directiva valora la calma. En la tribuna algunos te piden más sangre.','A diretoria valoriza a calma.','The board values your calm. Some fans wanted more fight.');}},
   {t:['Quejarte en la conferencia','Reclamar na coletiva','Complain at the press conference'],f:()=>{vt({hin:4});if(R.r(0,1)<.3){S.presupuesto=clamp(S.presupuesto-4,0,120);vt({dir:-2});return t3('La tribuna te banca. El tribunal te multa: −4 de presupuesto.','Multa: −4.','The fans back you. The disciplinary panel fines you: −4 budget.');}return t3('La tribuna te banca y el tribunal no dijo nada.','A torcida apoia.','The fans back you and the panel lets it go.');}},
   {t:['Tirar la bomba en redes','Soltar a bomba nas redes','Go nuclear on social media'],f:()=>{vt({hin:7,ves:2});if(R.r(0,1)<.55){const n=R.e(1,2);suspenderDT(n);vt({dir:-4});return t3(`Explotó. La gente te ama, el tribunal no: ${n} ${n>1?'fechas':'fecha'} de suspensión. Mirás desde la tribuna.`,`Suspensão de ${n} rodada(s).`,`It blew up. The fans love you, the panel does not: ${n}-match ban. You watch from the stands.`);}return t3('Explotó en redes y zafaste: no hubo sanción. La tribuna te tiene de ídolo.','Escapou da punição.','It blew up online and you got away with it. The fans adore you.');}}]},
 gritoGol:{etq:['TE GRITARON EL GOL EN LA CARA','GRITARAM O GOL NA SUA CARA','THEY CELEBRATED IN YOUR FACE'],
  txt:(R)=>t3(`Con el ${R.gc} de ${R.riv}, el que lo hizo se vino corriendo a tu área técnica a gritártelo en la cara. Tu banco se levantó entero.`,`O jogador do ${R.riv} veio gritar na sua cara.`,`After ${R.riv}'s goal, the scorer ran straight to your technical area to scream it in your face. Your whole bench is on its feet.`),
  ops:[
   {t:['Tragártela y seguir','Engolir e seguir','Swallow it and move on'],f:()=>{vt({ves:2,dir:1,hin:-1});return t3('No le diste el gusto. Tu capitán te mira y asiente.','Não deu o gosto.','You did not give him the satisfaction. Your captain looks at you and nods.');}},
   {t:['Ir a encararlo','Ir para cima','Go and confront him'],f:()=>{vt({hin:4,ves:1});if(R.r(0,1)<.4){suspenderDT(1);return t3('Te expulsaron. Una fecha afuera, pero la tribuna te aplaudió hasta el túnel.','Expulso: uma rodada.','You were sent off. One match out, but the stands applauded you all the way to the tunnel.');}return t3('Se armó un tumulto y el árbitro no vio nada. Tus jugadores salieron con otra cara.','Confusão, e o árbitro não viu.','A scuffle, and the ref missed it. Your players came out fired up.');}},
   {t:['Guardártela para la revancha','Guardar para a revanche','Save it for the rematch'],f:(R)=>{(S.revancha=S.revancha||{})[R.riv]=S.temporada;vt({ves:1});return t3(`Anotado. La próxima con ${R.riv} el vestuario ya sabe lo que se juega.`,`Anotado para a revanche.`,`Noted. Next time against ${R.riv} the dressing room knows what is at stake.`);}}]},
 periodista:{etq:['UN PERIODISTA TE OPERA EN CONTRA','UM JORNALISTA ESTÁ CONTRA VOCÊ','A JOURNALIST IS GUNNING FOR YOU'],
  txt:(R)=>t3(`Tres programas seguidos pidiendo tu cabeza. Dice que "el equipo no tiene idea" y que la directiva ya te busca reemplazo.`,`Pede a sua cabeça há três programas.`,`Three shows in a row calling for your head. He says "the team has no idea" and that the board is already looking for your replacement.`),
  ops:[
   {t:['Ignorarlo','Ignorar','Ignore him'],f:()=>{vt({hin:-2});return t3('Sigue pegando, pero no le diste letra.','Segue batendo.','He keeps hitting you, but you gave him nothing to work with.');}},
   {t:['Contestarle al aire','Responder ao vivo','Answer him on air'],f:()=>{vt({hin:3,dir:-2});if(R.r(0,1)<.35){vt({dir:-3});return t3('Se armó escándalo: dos días de tapa. El presidente te llamó.','Virou escândalo.','It became a scandal: two days on the front pages. The president called you.');}return t3('Le ganaste el ida y vuelta. La gente se ríe de él, no de vos.','Você ganhou a discussão.','You won the exchange. People are laughing at him, not you.');}},
   {t:['Llamarlo para tomar un café, en off','Chamar para um café, em off','Invite him for a coffee, off the record'],f:()=>{if(R.r(0,1)<.5){vt({dir:1,hin:1});return t3('Bajó el tono. Ahora dice que "hay que darle tiempo".','Baixou o tom.','He toned it down. Now he says "give him time".');}vt({dir:-3});return t3('Publicó lo que le dijiste en off. Error de principiante.','Publicou o off.','He published your off-the-record words. Rookie mistake.');}}]},
 criticas:{etq:['LLUEVEN LAS CRÍTICAS','CHOVEM CRÍTICAS','THE CRITICISM POURS IN'],
  txt:(R)=>t3(`${R.racha} partidos sin ganar. En la radio, en las redes y en la puerta del club te piden que cambies algo.`,`${R.racha} jogos sem vencer.`,`${R.racha} games without a win. On the radio, online and at the club gates they want you to change something.`),
  ops:[
   {t:['Bancar la idea: "Vamos a salir jugando igual"','Manter a ideia','Stick to the idea: "We keep playing out from the back"'],f:()=>{vt({ves:3,hin:-2});return t3('El plantel te siente firme. La tribuna te da una semana más.','O elenco sente firmeza.','The squad feels your conviction. The fans give you one more week.');}},
   {t:['Cambiar algo para la tribuna','Mudar algo para a torcida','Change something for the fans'],f:()=>{vt({hin:3,ves:-2});return t3('La tribuna lo celebra. En el vestuario algunos sienten que los soltaste.','A torcida celebra.','The fans cheer it. In the dressing room some feel you dropped them.');}},
   {t:['Juntar al plantel a puertas cerradas','Reunir o elenco a portas fechadas','Hold a players-only meeting'],f:()=>{if(R.r(0,1)<.6){vt({ves:5});return t3('Salieron todos juntos de la reunión. Se nota.','Saíram unidos.','They all came out of the meeting together. It shows.');}vt({ves:-3});return t3('Se filtró lo que hablaron. Peor que antes.','Vazou a conversa.','What was said leaked. Worse than before.');}}]}
};
function vt(d){Object.entries(d).forEach(([k,v])=>{if(S.vars&&S.vars[k]!=null)S.vars[k]=clamp(S.vars[k]+v,0,100);});}
function suspenderDT(n){S.suspensionDT=(S.suspensionDT||0)+n;}
function resultadoMio(jor){const p=jor&&jor.res&&jor.res.find(x=>x.yo);if(!p)return null;const soyA=p.A.yo,gf=soyA?p.ga:p.gb,gc=soyA?p.gb:p.ga;return {gf,gc,riv:(soyA?p.B:p.A).club.n,gano:p.pen?(p.gana==='a')===soyA:gf>gc,emp:!p.pen&&gf===gc};}
function rachaSinGanar(){const m=(S.temp&&S.temp.mis)||[];let n=0;for(let i=m.length-1;i>=0;i--){if(m[i].gf>m[i].gc)break;n++;}return n;}
function elegirTension(jor,R){
 const T=S.temp;if(!T||S.esSeleccion)return null;
 const k=T.j,h=hashS((S.club&&S.club.n)+'|ten|'+S.temporada+'|'+k);
 if(T.ultTension!=null&&k-T.ultTension<3)return null;
 const racha=rachaSinGanar();R.racha=racha;
 if(racha>=4&&h%3===0)return 'criticas';
 if(racha>=2&&!R.gano&&h%4===1)return 'periodista';
 if(!R.gano&&!R.emp&&R.gc>0&&h%5===2)return 'gritoGol';
 if(!R.gano&&h%5===3)return 'arbitro';
 return null;
}
const _registrarFeedV27=registrarFeed;
registrarFeed=function(jor){
 _registrarFeedV27(jor);
 const R=resultadoMio(jor);if(!R)return;
 // sanción: se cumple fecha a fecha
 if(jor.__suspendido){S.suspensionDT=Math.max(0,(S.suspensionDT||0)-1);if(tmp.feed&&tmp.feed[0])tmp.feed[0].txt+=` <span style="display:block;font-size:.86em;opacity:.85">↳ ${t3('Lo miraste desde la tribuna (suspendido).','Assistiu da arquibancada.','You watched from the stands (banned).')}</span>`;}
 // la revancha
 if(S.revancha&&S.revancha[R.riv]!=null&&R.gano){delete S.revancha[R.riv];vt({ves:3,hin:2});if(tmp.feed&&tmp.feed[0])tmp.feed[0].txt+=` <span style="display:block;font-size:.86em;opacity:.85">↳ ${t3('Revancha cumplida.','Revanche cumprida.','Revenge served.')}</span>`;}
 const tipo=elegirTension(jor,R);if(tipo&&!tmp.saltar){tmp.tensionPendiente={tipo,R};S.temp.ultTension=S.temp.j;}
};
// sin DT en el banco no hay órdenes: los problemas del partido no aparecen
const _elegirSituacionV26=elegirSituacionPara;
elegirSituacionPara=function(c,clave){if((S.suspensionDT||0)>0)return null;return _elegirSituacionV26(c,clave);};
const _jugarJornadaV27=jugarJornada;
jugarJornada=function(jor){if((S.suspensionDT||0)>0&&jor.res==null){jor.__suspendido=true;jor.aviso=t3('Suspendido: mirás desde la tribuna, sin órdenes desde el banco.','Suspenso: assiste da arquibancada.','Banned: you watch from the stands, no orders from the bench.');}return _jugarJornadaV27(jor);};
const _tickerV27=tickerSiguiente;
tickerSiguiente=function(){
 if(tmp.tensionPendiente&&S.pant==='temporada'&&!tmp.saltar){const P=tmp.tensionPendiente;tmp.tensionPendiente=null;abrirTension(P.tipo,P.R);return;}
 tmp.tensionPendiente=null;_tickerV27();
};
function abrirTension(tipo,R){
 const T=TENSIONES[tipo];document.querySelectorAll('#v28-ten').forEach(x=>x.remove());
 const d=document.createElement('div');d.id='v28-ten';d.className='v16-sit';
 d.innerHTML=`<div class="v16-panel" role="dialog" aria-modal="true" style="max-width:640px"><div class="v16-der" id="v28-cuerpo">
  <p class="etq" style="color:#e8604c">${t3('MOMENTO DE TENSIÓN','MOMENTO DE TENSÃO','FLASHPOINT')} · ${t3(...T.etq)}</p>
  <h2 class="disp" style="font-size:1.35em">${T.txt(R)}</h2>
  <p class="mini">${t3('¿Qué hacés?','O que você faz?','What do you do?')}</p>
  <div style="display:grid;gap:8px">${T.ops.map((o,k)=>`<button class="card" onclick="decidirTension('${tipo}',${k})"><b>${t3(...o.t)}</b></button>`).join('')}</div>
 </div></div>`;
 tmp.tension={tipo,R};document.body.appendChild(d);
}
function decidirTension(tipo,k){
 const X=tmp.tension;if(!X||X.hecho)return;X.hecho=true;
 const res=TENSIONES[tipo].ops[k].f(X.R);cabecera();
 (S.temp.tensiones=S.temp.tensiones||[]).push({tipo,k,riv:X.R.riv,j:S.temp.j});
 const c=$('#v28-cuerpo');if(c)c.innerHTML+=`<div class="card" style="cursor:default;margin-top:12px;border-color:var(--ambar)"><b>${res}</b>${(S.suspensionDT||0)>0?`<div class="mini" style="color:#e8604c;margin-top:4px">${t3('Suspendido','Suspenso','Banned')}: ${S.suspensionDT} ${t3(S.suspensionDT>1?'fechas':'fecha',S.suspensionDT>1?'rodadas':'rodada',S.suspensionDT>1?'matches':'match')}</div>`:''}</div>
  <div class="acciones"><button class="btn" onclick="cerrarTension()">${T('seguir')}</button></div>`;
 c&&c.querySelectorAll('button.card').forEach((b,i)=>{b.disabled=true;if(i===k){b.style.borderColor='var(--ambar)';b.style.opacity='1';}else b.style.opacity='.45';});
}
function cerrarTension(){document.querySelectorAll('#v28-ten').forEach(x=>x.remove());tmp.tension=null;tickerSiguiente();}
