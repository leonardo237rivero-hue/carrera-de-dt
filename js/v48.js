// v48 — Los momentos de tensión se cuentan como historieta (playtest 121:
// "¿por qué el Betis me grita en la cara? Hacer como una historieta narrativa que te ponga inmerso").
// Antes: un párrafo y las opciones. Ahora: tres viñetas que entran de a una, con globos de diálogo,
// cartelas y siluetas con los colores de cada club. La tercera viñeta explica POR QUÉ pasa
// (lo que dijiste en la semana, lo que viene arrastrando el rival), y recién después aparecen las opciones.
// Tocar la historieta la completa de golpe. Con movimiento reducido aparece entera.
(function(){
if(typeof abrirTension!=='function')return;
const esc=s=>escapeHTML(String(s??''));
function hash(s){let h=7;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))>>>0;return h;}
function colorClub(n,i){try{const c=(typeof CLUBES!=='undefined'?CLUBES:[]).find(x=>x.n===n);if(c&&c.c){const v=c.c.find(x=>typeof luz!=='function'||luz(x)>=50)||c.c[0];return v;}}catch(e){}return i?'#e8604c':'#59c27a';}
function miColor(){try{const c=S.club.c;return c.find(x=>typeof luz!=='function'||luz(x)>=50)||c[0];}catch(e){return '#59c27a';}}

/* ---------- siluetas ---------- */
// x,y: pies; pose: parado | corre | grita | brazos | sentado | micro
function tipo(x,y,col,pose,esc2){
 const s=esc2||1,c=col;
 const cabeza=`<circle cx="${x}" cy="${y-62*s}" r="${9*s}" fill="#111"/>`;
 const torso=`<path d="M${x-11*s} ${y-50*s} Q${x} ${y-56*s} ${x+11*s} ${y-50*s} L${x+9*s} ${y-22*s} L${x-9*s} ${y-22*s}Z" fill="${c}" stroke="#111" stroke-width="2"/>`;
 let brazos,piernas;
 if(pose==='corre'){brazos=`<path d="M${x-10*s} ${y-46*s} L${x-24*s} ${y-36*s} M${x+10*s} ${y-46*s} L${x+22*s} ${y-60*s}" stroke="#111" stroke-width="${5*s}" stroke-linecap="round"/>`;piernas=`<path d="M${x-5*s} ${y-22*s} L${x-20*s} ${y-4*s} M${x+5*s} ${y-22*s} L${x+16*s} ${y-8*s} L${x+24*s} ${y}" stroke="#111" stroke-width="${6*s}" stroke-linecap="round" fill="none"/>`;}
 else if(pose==='grita'){brazos=`<path d="M${x-10*s} ${y-46*s} L${x-26*s} ${y-72*s} M${x+10*s} ${y-46*s} L${x+26*s} ${y-72*s}" stroke="#111" stroke-width="${5*s}" stroke-linecap="round"/>`;piernas=`<path d="M${x-5*s} ${y-22*s} L${x-12*s} ${y} M${x+5*s} ${y-22*s} L${x+12*s} ${y}" stroke="#111" stroke-width="${6*s}" stroke-linecap="round"/>`;}
 else if(pose==='brazos'){brazos=`<path d="M${x-10*s} ${y-46*s} L${x-20*s} ${y-28*s} M${x+10*s} ${y-46*s} L${x+20*s} ${y-28*s}" stroke="#111" stroke-width="${5*s}" stroke-linecap="round"/>`;piernas=`<path d="M${x-5*s} ${y-22*s} L${x-8*s} ${y} M${x+5*s} ${y-22*s} L${x+8*s} ${y}" stroke="#111" stroke-width="${6*s}" stroke-linecap="round"/>`;}
 else if(pose==='micro'){brazos=`<path d="M${x-10*s} ${y-46*s} L${x-18*s} ${y-30*s} M${x+10*s} ${y-46*s} L${x+20*s} ${y-58*s}" stroke="#111" stroke-width="${5*s}" stroke-linecap="round"/><rect x="${x+16*s}" y="${y-72*s}" width="${8*s}" height="${14*s}" rx="${3*s}" fill="#ddd" stroke="#111"/>`;piernas=`<path d="M${x-5*s} ${y-22*s} L${x-8*s} ${y} M${x+5*s} ${y-22*s} L${x+8*s} ${y}" stroke="#111" stroke-width="${6*s}" stroke-linecap="round"/>`;}
 else {brazos=`<path d="M${x-10*s} ${y-46*s} L${x-14*s} ${y-24*s} M${x+10*s} ${y-46*s} L${x+14*s} ${y-24*s}" stroke="#111" stroke-width="${5*s}" stroke-linecap="round"/>`;piernas=`<path d="M${x-5*s} ${y-22*s} L${x-7*s} ${y} M${x+5*s} ${y-22*s} L${x+7*s} ${y}" stroke="#111" stroke-width="${6*s}" stroke-linecap="round"/>`;}
 return `<g>${piernas}${torso}${brazos}${cabeza}</g>`;
}
const fondo=(t)=>({
 noche:`<rect width="300" height="200" fill="#16202a"/><rect y="120" width="300" height="80" fill="#1f6b33"/><g fill="#ffffff22">${[30,90,150,210,270].map(x=>`<rect x="${x}" y="120" width="30" height="80"/>`).join('')}</g><circle cx="40" cy="22" r="10" fill="#fff6c8" opacity=".85"/><circle cx="260" cy="22" r="10" fill="#fff6c8" opacity=".85"/>`,
 arco:`<rect width="300" height="200" fill="#16202a"/><rect y="140" width="300" height="60" fill="#1f6b33"/><path d="M70 140 V50 H230 V140" fill="none" stroke="#eee" stroke-width="6"/><g stroke="#ffffff40">${[90,110,130,150,170,190,210].map(x=>`<path d="M${x} 50 V140"/>`).join('')}${[70,90,110].map(y=>`<path d="M70 ${y} H230"/>`).join('')}</g>`,
 banco:`<rect width="300" height="200" fill="#1b2530"/><rect y="150" width="300" height="50" fill="#1f6b33"/><rect x="10" y="88" width="280" height="62" rx="6" fill="#26323f" stroke="#111" stroke-width="2"/><rect x="10" y="80" width="280" height="12" fill="#3a4a5a"/>`,
 tv:`<rect width="300" height="200" fill="#20140f"/><rect x="24" y="22" width="252" height="150" rx="10" fill="#0b0b0b" stroke="#444" stroke-width="6"/><rect x="34" y="32" width="232" height="130" fill="#2b4256"/><rect x="34" y="134" width="232" height="28" fill="#c0392b"/>`,
 sala:`<rect width="300" height="200" fill="#2a2320"/><rect x="0" y="150" width="300" height="50" fill="#3a2e28"/><rect x="60" y="30" width="180" height="70" fill="#1b2530" stroke="#111" stroke-width="3"/>`,
 puerta:`<rect width="300" height="200" fill="#1a1f26"/><rect x="40" y="20" width="220" height="140" fill="#2c3440" stroke="#111" stroke-width="3"/><path d="M150 20 V160" stroke="#111" stroke-width="3"/><rect y="160" width="300" height="40" fill="#3b3b3b"/>`
})[t];
const globo=(x,y,w,txt,cola)=>{
 const h=42,cx=cola||x+w*0.3;
 return `<g class="v48-globo"><path d="M${x} ${y} h${w} a8 8 0 0 1 8 8 v${h-16} a8 8 0 0 1 -8 8 H${cx+10} l-10 14 l-2 -14 H${x} a8 8 0 0 1 -8 -8 v-${h-16} a8 8 0 0 1 8 -8z" fill="#fff" stroke="#111" stroke-width="2.5"/>
  <foreignObject x="${x-4}" y="${y+2}" width="${w+8}" height="${h-4}"><div xmlns="http://www.w3.org/1999/xhtml" class="v48-gt">${esc(txt)}</div></foreignObject></g>`;
};
const onoma=(x,y,txt,rot)=>`<text x="${x}" y="${y}" class="v48-ono" transform="rotate(${rot||-8} ${x} ${y})">${esc(txt)}</text>`;
function vin(f,cart,extra){return {f,cart,extra};}

/* ---------- guiones ---------- */
function guion(tipoT,R){
 const yo=miColor(),el=colorClub(R.riv,1),h=hash(R.riv+'|'+(S.temp&&S.temp.j));
 const dij=[t3(`En la previa dijiste que su 9 "no te quitaba el sueño".`,`Na véspera você disse que o 9 deles "não tirava seu sono".`,`Before the game you said their striker "doesn't keep you up at night".`),
  t3(`En la ida lo dejaste en ridículo con un gesto desde el banco. No se olvidó.`,`No primeiro jogo você o ridicularizou.`,`In the first leg you mocked him from the bench. He didn't forget.`),
  t3(`Toda la semana tu hinchada lo cantó: "¡Pecho frío!". Te lo dedica a vos.`,`Sua torcida cantou "pecho frío" a semana toda.`,`All week your fans chanted "no heart!" at him. He dedicates it to you.`)][h%3];
 if(tipoT==='gritoGol')return [
  vin(fondo('arco')+`<circle cx="190" cy="112" r="9" fill="#fff" stroke="#111" stroke-width="2"/>`+tipo(120,170,el,'grita',1.1)+onoma(212,70,t3('¡GOL!','GOL!','GOAL!')),t3(`Gol de ${R.riv}.`,`Gol do ${R.riv}.`,`${R.riv} score.`)),
  vin(fondo('noche')+tipo(90,180,el,'corre',1.15)+`<path d="M130 150 h80" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/>`+globo(150,30,130,t3('¡Esta es para vos, profe!','Essa é pra você!','This one is for you, coach!'),120),t3('No festeja con los suyos: viene derecho a tu área técnica.','Vem direto pra sua área técnica.','He does not celebrate with his team: he heads straight for your technical area.')),
  vin(fondo('banco')+tipo(60,150,yo,'brazos')+tipo(110,150,yo,'grita')+tipo(160,150,yo,'brazos')+tipo(250,170,yo,'parado',1.2)+globo(30,14,140,t3('¡¿Qué hacés, flaco?!','Que é isso?!','What are you doing, mate?!'),110),t3('Tu banco se levanta entero. Todos te miran a vos.','Seu banco se levanta. Todos olham pra você.','Your whole bench is on its feet. Everyone looks at you.'))];
 if(tipoT==='arbitro')return [
  vin(fondo('noche')+tipo(110,180,el,'corre')+tipo(150,182,yo,'brazos')+`<path d="M138 175 l8 -8" stroke="#ff5" stroke-width="3"/>`+tipo(240,180,'#222','brazos',1.05)+onoma(186,72,t3('¡PIIIT!','PIII!','PHWEET!')),t3(`Contra ${R.riv}: penal. Nadie vio el contacto.`,`Pênalti. Ninguém viu contato.`,`Against ${R.riv}: penalty. Nobody saw any contact.`)),
  vin(fondo('arco')+`<circle cx="160" cy="118" r="9" fill="#fff" stroke="#111" stroke-width="2"/>`+tipo(120,170,yo,'grita')+tipo(260,180,'#222','brazos')+`<path d="M270 120 l14 -26" stroke="#ff5" stroke-width="4"/>`+globo(26,20,120,t3('¡Estaba habilitado!','Estava em posição legal!','He was onside!'),80),t3('Después, tu gol: el línea levanta la bandera por un offside que nadie ve.','Depois anulam seu gol.','Then your goal: the linesman flags an offside nobody can see.')),
  vin(fondo('sala')+tipo(150,170,yo,'parado',1.2)+tipo(60,180,'#556','micro')+tipo(240,180,'#556','micro')+globo(70,20,160,t3('Profe, ¿le robaron el partido?','Te roubaram?','Coach, were you robbed?'),120),t3(`Los micrófonos te esperan. ${['Lo que digas va a estar en todos lados.','El presidente mira desde la oficina.','Tu hinchada quiere escucharte.'][h%3]}`,`Os microfones te esperam.`,`The microphones are waiting.`))];
 if(tipoT==='periodista')return [
  vin(fondo('tv')+tipo(150,160,'#7a8a9a','micro',1.1)+`<text x="150" y="153" class="v48-zocalo">${esc(t3('"EL EQUIPO NO TIENE IDEA"','"O TIME NÃO TEM IDEIA"','"THE TEAM HAS NO IDEA"'))}</text>`,t3('Lunes, programa de la noche.','Segunda, programa da noite.','Monday, late-night show.')),
  vin(fondo('tv')+tipo(150,160,'#7a8a9a','grita',1.1)+`<text x="150" y="153" class="v48-zocalo">${esc(t3('"YA LE BUSCAN REEMPLAZO"','"JÁ BUSCAM SUBSTITUTO"','"THEY ARE LOOKING FOR A REPLACEMENT"'))}</text>`+globo(26,40,110,t3('¡Fuente propia!','Fonte própria!','My own source!'),120),t3('Martes y miércoles, lo mismo. Tres programas seguidos.','Três programas seguidos.','Tuesday and Wednesday, the same. Three shows in a row.')),
  vin(fondo('sala')+tipo(150,170,yo,'parado',1.2)+`<rect x="200" y="120" width="40" height="30" fill="#ddd" stroke="#111"/>`+globo(40,20,170,t3('¿Viste lo que dicen de vos?','Viu o que dizem de você?','Did you see what they are saying?'),90),t3('Miércoles a la noche. Te llega un mensaje del presidente.','Quarta à noite. Mensagem do presidente.','Wednesday night. A message from the president.'))];
 return [
  vin(fondo('sala')+tipo(150,170,'#556','micro',1.1)+onoma(60,70,t3('RADIO','RÁDIO','RADIO'),-6),t3(`${R.racha} partidos sin ganar. En la radio piden cambios.`,`${R.racha} jogos sem vencer.`,`${R.racha} games without a win. The radio wants changes.`)),
  vin(`<rect width="300" height="200" fill="#111a24"/>`+[0,1,2,3].map(i=>`<rect x="${30+i*8}" y="${20+i*42}" width="${220-i*10}" height="32" rx="8" fill="#1e2b3a" stroke="#3d5166"/><text x="${44+i*8}" y="${41+i*42}" class="v48-red">${esc([t3('#FueraDT','#ForaDT','#CoachOut'),t3('¿Hasta cuándo?','Até quando?','How long?'),t3('Así no','Assim não','Not like this'),t3('Que cambie algo','Mude algo','Change something')][i])}</text>`).join(''),t3('En las redes, peor.','Nas redes, pior.','Online, worse.')),
  vin(fondo('puerta')+[50,90,130,170,210,250].map((x,i)=>tipo(x,190,yo,i%2?'grita':'brazos',.9)).join('')+globo(80,10,140,t3('¡Queremos ganar!','Queremos ganhar!','We want to win!'),120),t3('Y en la puerta del club, los de siempre. Te esperan a vos.','E na porta do clube.','And at the club gates, the usual crowd. They are waiting for you.'))];
}

function historieta(tipoT,R){
 const V=guion(tipoT,R);
 return `<div class="v48-tira" data-n="${V.length}">${V.map((v,i)=>`<figure class="v48-vin" style="--i:${i}">
   <svg viewBox="0 0 300 200" role="img" aria-label="${esc(v.cart)}">${v.f}<rect x="1.5" y="1.5" width="297" height="197" fill="none" stroke="#111" stroke-width="3"/></svg>
   <figcaption class="v48-cart">${esc(v.cart)}</figcaption></figure>`).join('')}</div>
   <p class="mini v48-tocar">${t3('Tocá la historieta para verla entera.','Toque para ver tudo.','Tap the strip to see it all.')}</p>`;
}

const _ab=abrirTension;
abrirTension=function(tipoT,R){
 const out=_ab.apply(this,arguments);
 try{
  const c=document.getElementById('v28-cuerpo');if(!c)return out;
  const h2=c.querySelector('h2');const panel=c.closest('.v16-panel');if(panel){panel.style.maxWidth='860px';panel.classList.add('v48-panel');}
  if(h2){h2.classList.add('v48-res');h2.insertAdjacentHTML('beforebegin',historieta(tipoT,R));}
  const tira=c.querySelector('.v48-tira'),resto=[...c.children].filter(x=>!x.classList.contains('v48-tira')&&!x.classList.contains('etq')&&!x.classList.contains('v48-tocar')&&!x.classList.contains('v27-arte'));
  const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fin=()=>{if(c.dataset.v48)return;c.dataset.v48='1';tira.classList.add('v48-todo');resto.forEach(x=>x.classList.remove('v48-oculto'));const t=c.querySelector('.v48-tocar');if(t)t.remove();};
  if(reduce){fin();return out;}
  resto.forEach(x=>x.classList.add('v48-oculto'));
  tira.addEventListener('click',fin);
  setTimeout(fin,3*1100+500);
 }catch(e){}
 return out;
};

const css=`
.v48-panel{grid-template-columns:minmax(0,1fr)!important}
.v48-panel .v27-arte{display:none!important}
.v48-tira{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:6px 0 12px;cursor:pointer}
@media(max-width:640px){.v48-tira{grid-template-columns:1fr}}
.v48-vin{margin:0;background:#f4ecd8;border:3px solid #111;box-shadow:4px 4px 0 #000a;display:flex;flex-direction:column;opacity:0;transform:translateY(10px) rotate(-.6deg);animation:v48in .55s calc(var(--i)*1.1s) both}
.v48-vin:nth-child(2){transform:translateY(10px) rotate(.5deg)}
.v48-tira.v48-todo .v48-vin{animation:none;opacity:1;transform:none}
@keyframes v48in{to{opacity:1;transform:none}}
.v48-vin svg{display:block;width:100%;height:auto;background:#16202a}
.v48-cart{margin:0;padding:7px 9px;background:#f2d35b;color:#111;font:700 13px/1.35 'Barlow Condensed','Barlow',system-ui,sans-serif;border-top:3px solid #111}
.v48-gt{font:800 11.5px/1.15 'Barlow Condensed','Barlow',system-ui,sans-serif;color:#111;padding:4px 6px;text-transform:uppercase}
.v48-ono{font:900 30px 'Barlow Condensed',Impact,system-ui,sans-serif;fill:#ffd23f;stroke:#111;stroke-width:2.5;paint-order:stroke}
.v48-zocalo{font:800 12px 'Barlow Condensed',system-ui,sans-serif;fill:#fff;text-anchor:middle}
.v48-red{font:700 14px system-ui,sans-serif;fill:#cfe0f0}
.v48-res{display:none!important}
.v48-oculto{display:none!important}
.v48-tocar{opacity:.6;margin:-4px 0 8px}
@media(prefers-reduced-motion:reduce){.v48-vin{animation:none;opacity:1;transform:none}}
`;
try{if(typeof document!=='undefined'&&document.createElement){const st=document.createElement('style');st.textContent=css;const pa=document.head||document.documentElement;if(pa&&pa.appendChild)pa.appendChild(st);}}catch(e){}
})();
