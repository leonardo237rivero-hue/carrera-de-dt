// v38 — Cada oferta cuenta su historia (playtest 11, 13–16).
//  · Cómo llegó: te estudiaron, un compañero del curso te recomendó, te recuerdan como jugador…
//    según tu pasado y el club (siempre la misma para el mismo club, no cambia al volver a la pantalla).
//  · Qué significa este club: en un grande lo difícil es sostenerse y subir desde abajo;
//    en uno mediano podés ser ídolo y fundar una época; en uno chico sos la vitrina.
//  · Un sello con la dificultad real de esa oferta.
(function(){
if(typeof pintarOfertas!=='function')return;
const esc=s=>escapeHTML(String(s??''));
function hash(s){let h=7;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))>>>0;return h;}

const ORIGEN={
 estudio:[['Leyeron tu trabajo final del curso de entrenador y te llamaron: “queremos a alguien con método”.','Leram seu trabalho final do curso: “queremos alguém com método”.','They read your coaching-course thesis: “we want someone with a method”.'],
  ['Un compañero del curso de entrenador trabaja ahí y te recomendó: “tiene método, escúchenlo”.','Um colega do curso de treinador recomendou você.','A classmate from your coaching course works there and recommended you.']],
 amateur:[['Un compañero del curso de entrenador te recomendó: “dirigió en el barrio y los pibes lo siguen”.','Um colega do curso recomendou você.','A classmate from your coaching course recommended you: “the kids follow him”.'],
  ['El coordinador vio un video de tus entrenamientos y pidió tu nombre.','O coordenador viu um vídeo dos seus treinos.','The coordinator saw a video of your sessions and asked for your name.']],
 pro:[['Te recuerdan como jugador. El gerente deportivo quiere saber si como entrenador sos igual de competitivo.','Lembram de você como jogador.','They remember you as a player. The director wants to know if you compete the same way as a coach.'],
  ['Un excompañero tuyo es parte del cuerpo técnico y dio tu nombre.','Um ex-companheiro deu seu nome.','A former teammate is on the staff and put your name forward.']]
};
const GRANDE_ORIGEN=['Te estudiaron. Mandaron a alguien a ver tus entrenamientos y leyeron tus informes: “vimos cómo interpretás el fútbol”.','Estudaram você: “vimos como interpreta o futebol”.','They studied you: “we saw how you read football”.'];

function nivel(o){
 if(o.club.niv>=5)return o.div<3?'grande-abajo':'grande';
 if(o.club.niv>=3)return 'medio';
 return 'chico';
}
const SIGNIFICA={
 'grande-abajo':{t:['Delante tuyo hay una fila de entrenadores esperando Primera: subir cuesta años y nadie te regala nada. Si tu categoría sale campeona, te miran.','Um gigante, mas de baixo. Subir custa anos.','A giant, but from the bottom. There is a queue for the first team: climbing takes years.'],
  sello:['Subir a Primera: muy difícil','Subir à Primeira: muito difícil','Reaching the first team: very hard'],cl:'dificil'},
 'grande':{t:['Acá llegar no es lo difícil: lo difícil es sostenerse. Un empate se discute, dos derrotas son crisis y la tribuna no espera.','Aqui o difícil é se manter.','Here arriving is not the hard part: staying is.'],
  sello:['Sostenerte: muy difícil','Se manter: muito difícil','Keeping the job: very hard'],cl:'dificil'},
 'medio':{t:['Un club con hambre: hace años que no gana algo grande. Acá podés ser ídolo. El que lo logre, funda una época y le ponen su nombre a una tribuna.','Um clube com fome: aqui pode ser ídolo.','A hungry club: here you can become an idol and found an era.'],
  sello:['Ser ídolo: posible','Ser ídolo: possível','Becoming an idol: possible'],cl:'posible'},
 'chico':{t:['Nadie te mira, y por eso es la mejor vitrina. Si lo hacés competir, te van a llamar de todos lados. Si fallás, casi nadie se entera.','Ninguém olha: é a melhor vitrine.','Nobody is watching, which makes it the best shop window.'],
  sello:['Riesgo bajo · vitrina','Risco baixo · vitrine','Low risk · shop window'],cl:'facil'}
};

function historia(o,i){
 const d=dtPerfil(),niv=nivel(o);
 let origen;
 if(o.recomendado)origen=t3(`${o.recomendado} dio tu nombre después de la entrevista.`,`${o.recomendado} deu seu nome.`,`${o.recomendado} put your name forward after the interview.`);
 else if(niv==='grande'||niv==='grande-abajo')origen=t3(...GRANDE_ORIGEN);
 else{const pool=ORIGEN[d.origen]||ORIGEN.amateur;origen=t3(...pool[(hash(o.club.n)+i)%pool.length]);}
 const s=SIGNIFICA[niv];
 return `<div class="v38-hist">
  <p><span class="v38-k">${t3('CÓMO LLEGÓ','COMO CHEGOU','HOW IT CAME')}</span>${esc(origen)}</p>
  <details class="v38-sig"><summary><span class="v38-sello ${s.cl}">${esc(t3(...s.sello))}</span> <span class="v38-ver">${t3('¿Qué significa?','O que significa?','What does it mean?')}</span></summary><p>${esc(t3(...s.t))}</p></details></div>`;
}

const _po=pintarOfertas;
pintarOfertas=function(){
 const r=_po.apply(this,arguments);
 try{
  const tarjetas=document.querySelectorAll('#s-ofertas .v14-vacantes > .v14-vacante');
  tarjetas.forEach((art,i)=>{const o=S.ofertas[i];if(!o||art.querySelector('.v38-hist'))return;
   const p=art.querySelector(':scope > p');if(p)p.insertAdjacentHTML('afterend',historia(o,i));});
 }catch(e){}
 return r;
};

const css=`
.v38-hist{display:grid;gap:8px;margin:8px 0 10px;padding:10px 12px;border-radius:10px;background:#00000038;border-left:3px solid var(--ambar,#e9c84a)}
.v38-hist p{margin:0;font-size:.95em;line-height:1.45}
.v38-k{display:block;font-size:10px;font-weight:800;letter-spacing:.14em;opacity:.7;margin-bottom:2px}
.v38-sig summary{cursor:pointer;list-style:none;display:flex;gap:8px;align-items:center}.v38-sig summary::-webkit-details-marker{display:none}.v38-ver{font-size:11px;opacity:.6;text-decoration:underline dotted}.v38-sig p{margin-top:6px}
.v38-sello{justify-self:start;font-size:12px;font-weight:800;padding:3px 10px;border-radius:999px}
.v38-sello.dificil{background:#e8604c2b;color:#ff9a8a}.v38-sello.posible{background:#e9c84a26;color:#f0d77a}.v38-sello.facil{background:#59c27a26;color:#8fe0a8}
`;
try{if(typeof document!=='undefined'&&document.createElement){const st=document.createElement('style');st.textContent=css;const pa=document.head||document.documentElement;if(pa&&pa.appendChild)pa.appendChild(st);}}catch(e){}
})();
