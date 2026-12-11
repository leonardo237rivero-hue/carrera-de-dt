// v63 — Playtest 28: «respuestas con más matices (gestión, riesgos)».
// Cada respuesta de la entrevista muestra debajo lo que arriesgás (una línea, para no sumar densidad);
// lo que implica gestionarla queda al mantener el dedo o pasar el mouse.
// No cambia la puntuación: es la misma respuesta, ahora con su costo a la vista, como en una entrevista real.
// El matiz se ajusta a la pregunta (concepción, pretemporada, objetivo) y al tamaño del club.
(function(){
if(typeof entrevistaDT!=='function'||typeof document==='undefined')return;
const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'');
const nivel=o=>o.div<3?'formativas':o.club.niv>=4?'grande':o.club.niv>=3?'medio':'chico';
const M={
 0:{formador:[['Necesitás horas de entrenamiento y jugadores que acepten aprender.','Precisa de horas de treino e jogadores dispostos a aprender.','You need training hours and players willing to learn.'],['Los primeros resultados pueden tardar.','Os primeiros resultados podem demorar.','The first results may take time.']],
    ganador:[['Análisis del rival cada semana y un plantel competitivo.','Análise do rival toda semana e elenco competitivo.','Weekly opponent analysis and a competitive squad.'],['Sin una idea propia, el equipo depende de lo que haga el rival.','Sem ideia própria, o time depende do rival.','Without an idea of your own, the team depends on the opponent.']],
    bombero:[['Disciplina táctica y un grupo que acepte sacrificarse.','Disciplina tática e um grupo disposto a se sacrificar.','Tactical discipline and a group willing to sacrifice.'],['Si no ganás, te acusan de especulador.','Se não vencer, vão te chamar de retranqueiro.','If you do not win, they call you negative.']]},
 1:{formador:[['Sesiones largas de táctica y paciencia de la directiva.','Sessões longas de tática e paciência da diretoria.','Long tactical sessions and a patient board.'],['Llegar a la primera fecha con el equipo verde.','Chegar à primeira rodada com o time verde.','Reaching matchday one with an unready team.']],
    ganador:[['Cargas altas y amistosos exigentes.','Cargas altas e amistosos exigentes.','High workloads and tough friendlies.'],['Más lesiones a mitad de año.','Mais lesões no meio do ano.','More injuries mid-season.']],
    bombero:[['Mucho trabajo sin pelota y de pelota parada.','Muito trabalho sem bola e de bola parada.','Lots of work without the ball and on set pieces.'],['Un equipo que no sabe atacar cuando lo necesita.','Um time que não sabe atacar quando precisa.','A team that cannot attack when it needs to.']]},
 2:{formador:[['Minutos para los juveniles aunque se pierdan puntos.','Minutos para os jovens mesmo perdendo pontos.','Minutes for academy players even if points are lost.'],['La directiva mide la tabla aunque firme otra cosa.','A diretoria olha a tabela mesmo assinando outra coisa.','The board watches the table whatever it signs.']],
    ganador:[['Refuerzos y un once que juegue casi siempre.','Reforços e um onze que jogue quase sempre.','Signings and a settled starting eleven.'],['Si no llegás al objetivo, quedás expuesto en marzo.','Se não cumprir o objetivo, fica exposto em março.','Miss the target and you are exposed by March.']],
    bombero:[['Un proceso de doce meses con objetivos intermedios.','Um processo de doze meses com metas intermediárias.','A twelve-month process with interim goals.'],['Sin resultados mínimos, el proceso no llega a los doce meses.','Sem resultados mínimos, o processo não chega a doze meses.','Without minimum results, the process never reaches month twelve.']]}
};
// matiz extra según el club: lo que ese contexto vuelve más caro
function extra(nv,p,n){
 if(nv==='grande'&&p==='formador')return ['En un grande, el tiempo es lo que menos hay.','Num grande, tempo é o que menos há.','At a big club, time is the scarcest thing.'];
 if(nv==='chico'&&p==='ganador')return ['Con este presupuesto, prometer resultados es apostar fuerte.','Com este orçamento, prometer resultados é apostar alto.','On this budget, promising results is a big bet.'];
 if(nv==='formativas'&&p==='ganador')return ['En formativas, ganar sin formar se ve mal arriba.','Na base, vencer sem formar pega mal.','In the academy, winning without developing looks bad upstairs.'];
 return null;
}
const css=`.v63-matiz{display:block;margin-top:6px;font-size:.82em;line-height:1.35;opacity:.85;font-weight:400}
.v63-matiz span{display:block}.v63-matiz em{font-style:normal;font-weight:700;letter-spacing:.02em}
.v63-matiz .r em{color:#e8604c}.v63-matiz .g em{color:#8fd3a6}`;
try{const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);}catch(e){}

const _ent=entrevistaDT;
entrevistaDT=function(){
 const r=_ent.apply(this,arguments);
 try{
  const c=S.candidatura,o=c&&S.ofertas&&S.ofertas[c.i];if(!o)return r;
  const n=c.resp.length;if(n>2||!M[n])return r;
  const nv=nivel(o);
  document.querySelectorAll('#s-ofertas .v14-respuestas .card').forEach((card,k)=>{
   if(card.querySelector('.v63-matiz'))return;
   const x=typeof PREGUNTAS_DT!=='undefined'&&PREGUNTAS_DT[n]&&PREGUNTAS_DT[n].r[k];if(!x||!M[n][x.p])return;
   const [g,rr]=M[n][x.p],ex=n===0?extra(nv,x.p,n):null; // el matiz del club, una sola vez
   card.title=t3(...g);
   card.insertAdjacentHTML('beforeend',`<small class="v63-matiz"><span class="r"><em>${t3('Riesgo','Risco','Risk')}:</em> ${esc(t3(...rr))}${ex?' '+esc(t3(...ex)):''}</span></small>`);
  });
 }catch(e){}
 return r;
};
})();
