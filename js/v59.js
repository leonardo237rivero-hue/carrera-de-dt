// v59 — Prensa con voz propia (Leo 10/12: «muy pesado, muy genérico; necesito personalización»).
// Codex puso la identidad visual de cada medio (recorrido-noche.js). Acá cambia lo que DICEN:
// el titular de «periodista» y «críticas» y la pregunta de la sala de prensa dependen del medio,
// del club (grande o no), de la tabla y de la racha. Mismo medio que elige Codex, mismas decisiones y efectos.
(function(){
if(typeof TENSIONES==='undefined')return;
// Medios por país. España, Argentina y Uruguay los eligió Leo (10/12); el resto, investigados el 10/12/2026
// (programas y diarios vigentes de cada país). Arabia Saudita: SSC cerró en octubre de 2025; la liga la transmite Thmanyah. Tipo: tv = mesa de debate, radio = programa de la tarde, diario = tapa.
const MEDIOS={
 chiringuito:['El Chiringuito','tv'],f90:['ESPN F90','tv'],espectador:['El Espectador Deportes','radio'],
 marca:['MARCA','diario'],as:['AS','diario'],pais:['El País','diario'],observador:['El Observador','diario'],
 donos:['Os Donos da Bola','tv'],lance:['Lance!','diario'],
 talksport:['talkSPORT','radio'],sun:['The Sun','diario'],times:['The Times','diario'],
 skysport24:['Sky Sport 24','tv'],gazzetta:['La Gazzetta dello Sport','diario'],corriere:['Corriere dello Sport','diario'],
 doppelpass:['Doppelpass','tv'],kicker:['Kicker','diario'],bild:['Bild','diario'],
 equipesoir:["L'Équipe du Soir",'tv'],equipe:["L'Équipe",'diario'],
 espnfc:['ESPN FC','tv'],athletic:['The Athletic','diario'],
 thmanyah:['Thmanyah','tv'],riyadiyah:['Arriyadiyah','diario']
};
const MEDIO={},TIPO={};Object.entries(MEDIOS).forEach(([k,[n,t]])=>{MEDIO[k]=n;TIPO[k]=t;});
const PAIS={España:{aire:'chiringuito',diarios:['marca','as']},Argentina:{aire:'f90',diarios:[]},Uruguay:{aire:'espectador',diarios:['pais','observador']},
 Brasil:{aire:'donos',diarios:['lance']},Inglaterra:{aire:'talksport',diarios:['sun','times']},Italia:{aire:'skysport24',diarios:['gazzetta','corriere']},
 Alemania:{aire:'doppelpass',diarios:['kicker','bild']},Francia:{aire:'equipesoir',diarios:['equipe']},'Estados Unidos':{aire:'espnfc',diarios:['athletic']},
 'Arabia Saudita':{aire:'thmanyah',diarios:['riyadiyah']}};
function medioDe(tipo){
 try{const p=PAIS[S.club.p];if(!p)return null;
  const d=p.diarios.length?p.diarios[Math.max(0,(Number(S.temporada)||1)-1)%p.diarios.length]:null;
  return tipo==='criticas'?(d||p.aire):p.aire;}catch(e){return null;}
}
function contexto(){
 const c={club:S.club.n,grande:false,abajo:false,arriba:false,pos:null};
 try{c.grande=(typeof nivelDe==='function'?nivelDe(S.club):S.club.niv)>=4;}catch(e){}
 try{const p=typeof posicionDe==='function'?posicionDe(S.club.n):null;if(p){c.pos=p.pos;c.abajo=p.pos>Math.ceil(p.de*.7);c.arriba=p.pos<=3;}}catch(e){}
 return c;
}
const e=s=>typeof escapeHTML==='function'?escapeHTML(String(s)):String(s);

const _per=TENSIONES.periodista.txt;
TENSIONES.periodista.txt=function(R){
 const id=medioDe('periodista');if(!id)return _per(R);
 const c=contexto(),m=MEDIO[id],n=R.racha||2,club=e(c.club);
 const extra=c.grande?t3(' En un grande no hay paciencia.',' Num grande não há paciência.',' At a big club there is no patience.')
  :c.abajo?t3(` Con el equipo ${c.pos}.º, ya miran la tabla de abajo.`,` Com o time em ${c.pos}º, já olham para baixo.`,` With the team ${c.pos}th, they are looking down the table.`):'';
 if(id==='chiringuito')return t3(`En ${m}, la mesa entera contra vos: «${club} lleva ${n} sin ganar y el míster no tiene plan B». Uno jura que el presidente ya tiene otro nombre.${extra}`,
  `No ${m}, a mesa inteira contra você: «${club} está há ${n} sem vencer». Um jura que o presidente já tem outro nome.${extra}`,
  `On ${m}, the whole panel against you: “${club} are ${n} without a win and the coach has no plan B.” One swears the president already has another name.${extra}`);
 if(TIPO[id]==='tv')return t3(`En ${m} arman el debate: «¿Tiene que seguir el DT de ${club}?». Tres contra uno. Con ${n} sin ganar, ya tiran nombres para reemplazarte.${extra}`,
  `No ${m}, o debate: «O técnico do ${club} deve continuar?». Três contra um. Com ${n} sem vencer, já citam substitutos.${extra}`,
  `On ${m} the debate is set: “Should the ${club} coach stay?” Three against one. With ${n} without a win, they are already naming replacements.${extra}`);
 return t3(`${m} abre la tarde con ${club}: ${n} partidos sin ganar. El conductor dice que «el equipo no tiene idea» y que la directiva ya te busca reemplazo.${extra}`,
  `${m} abre a tarde com o ${club}: ${n} jogos sem vencer. O apresentador diz que «o time não tem ideia».${extra}`,
  `${m} opens the afternoon with ${club}: ${n} games without a win. The host says “the team has no idea” and the board is already looking for a replacement.${extra}`);
};

const _cri=TENSIONES.criticas.txt;
TENSIONES.criticas.txt=function(R){
 const id=medioDe('criticas');if(!id)return _cri(R);
 const c=contexto(),m=MEDIO[id],n=R.racha||4,club=e(c.club);
 if(TIPO[id]==='diario'){
  const tit=c.grande?t3('un grande sin rumbo','um grande sem rumo','a big club adrift'):c.abajo?t3('mirando para abajo','olhando para baixo','looking down the table'):t3('a la deriva','à deriva','adrift');
  if(id==='athletic')return t3(`En ${m}: «${club}, ${tit}». ${n} partidos sin ganar y en la puerta del club te piden que cambies algo.`,`No ${m}: «${club}, ${tit}». ${n} jogos sem vencer.`,`${m}: “${club}, ${tit}.” ${n} games without a win and the fans want change.`);
  return t3(`Tapa de ${m}: «${club}, ${tit}». ${n} partidos sin ganar y en la puerta del club te piden que cambies algo.`,
   `Capa do ${m}: «${club}, ${tit}». ${n} jogos sem vencer e pedem mudanças.`,
   `${m} front page: “${club}, ${tit}.” ${n} games without a win and at the club gates they want change.`);
 }
 return t3(`En ${m} lo pasan en loop: ${n} sin ganar. En las redes y en la puerta del club te piden que cambies algo.`,
  `No ${m} repetem sem parar: ${n} sem vencer. Pedem mudanças.`,
  `${m} keeps replaying it: ${n} without a win. Online and at the club gates they want change.`);
};

// La línea genérica de v30 («la radio del barrio…») contradecía al medio real y sumaba texto: fuera.
if(typeof abrirTension==='function'){
 const _at=abrirTension;
 abrirTension=function(tipo,R){
  const r=_at.apply(this,arguments);
  try{if((tipo==='periodista'||tipo==='criticas')&&medioDe(tipo))document.querySelectorAll('#v28-cuerpo .v30-contexto').forEach(x=>x.remove());}catch(err){}
  return r;
 };
}

// Sala de prensa: la pregunta cambia con cómo te está yendo.
if(typeof abrirConferencia==='function'){
 const _ac=abrirConferencia;
 abrirConferencia=function(){
  const r=_ac.apply(this,arguments);
  try{
   const id=medioDe('periodista');const p=document.querySelector('#s-prensa .ficha-sit p');if(!id||!p)return r;
   const mis=(S.temp&&S.temp.mis)||[],f=String(S.formacion||S.sistemaPref||'');let sin=0,gan=0;
   for(let i=mis.length-1;i>=0&&mis[i].gf<=mis[i].gc;i--)sin++;
   for(let i=mis.length-1;i>=0&&mis[i].gf>mis[i].gc;i--)gan++;
   const c=contexto(),club=c.club;let q=null;
   if(sin>=2)q=t3(`Llevan ${sin} sin ganar. Si el rival te complica, ¿cambiás todo o sostenés el ${f}?`,`São ${sin} sem vencer. Muda tudo ou mantém o ${f}?`,`${sin} without a win. If it gets hard, do you change everything or keep the ${f}?`);
   else if(gan>=2)q=t3(`${club} viene de ${gan} triunfos con el ${f}. Si el rival te complica, ¿lo tocás o no se toca nada?`,`${club} vem de ${gan} vitórias com o ${f}. Mexe ou não?`,`${club} have won ${gan} in a row with the ${f}. If it gets hard, do you touch it?`);
   else if(c.grande)q=t3(`En ${club} se exige ganar desde el primer día. Con tu ${f}, si el rival te complica, ¿cambiás todo o sostenés la idea?`,`No ${club} exige-se vencer desde o primeiro dia. Muda tudo ou mantém a ideia?`,`At ${club} you must win from day one. With your ${f}, do you change everything or stand by the idea?`);
   if(q)p.textContent='«'+q+'» — '+MEDIO[id];
  }catch(err){}
  return r;
 };
}
})();
