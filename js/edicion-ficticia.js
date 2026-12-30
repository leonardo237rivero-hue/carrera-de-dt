// Edición de presentación. Las claves del calendario, fichajes y guardados siguen intactas.
(()=>{
'use strict';
const edicion=new URLSearchParams(location.search).get('edicion');
let activa=edicion==='ficticia';
try{if(!edicion)activa=localStorage.getItem('cdt:ficticia')==='1'}catch{}
function ajustes(){
  const panel=document.querySelector('.noche-ajustes .noche-panel');
  if(!panel||panel.querySelector('#edicion-ficticia'))return;
  const b=document.createElement('button');b.id='edicion-ficticia';b.type='button';
  b.setAttribute('role','switch');b.setAttribute('aria-checked',String(activa));
  b.textContent=t3('Edición ficticia','Edição fictícia','Fictional edition')+' · '+(activa?t3('Sí','Sim','On'):t3('No','Não','Off'));
  b.style.cssText='width:100%;min-height:44px;background:none;border:0;color:#e6ca88;cursor:pointer';
  b.onclick=()=>{
    try{localStorage.setItem('cdt:ficticia',activa?'0':'1')}catch{}
    const url=new URL(location.href);url.searchParams.set('edicion',activa?'real':'ficticia');location.replace(url)
  };
  panel.append(b)
}
if(typeof MutationObserver!=='undefined'){
  ajustes();
  new MutationObserver(ajustes).observe(document.getElementById('s-portada'),{childList:true,subtree:true})
}
if(!activa)return;
const catalogo={
'Uruguay':'Ferroviario del Prado|Club del Parque|Atlético del Faro|Franja del Este|Belvedere Azul|Bohemios del Sur|Villa Bahía|Escuela del Oeste|Club Arroyo Chico|Colonia del Plata|Deportivo Tacuarí|Aurora del Pantano|Picapiedra FC|Darseneros del Puerto',
'Argentina':'Deportivo Ribera|Banda de Núñez|Academia del Sur|Diablos del Puente|Atlético Boedo Sur|Leones del Bosque|Fortín del Oeste|Deportivo Parque Sur|Canallas del Paraná|Atlético La Estación|Granates del Sur|Globo de Barracas|Semillero del Plata|Calamares FC',
'Brasil':'Rubro da Lagoa|União Paulista Verde|Operários do Tietê|Tricolor da Serra|Atlético dos Pampas|Colorado do Sul|União das Laranjeiras|Estrela da Baía|Galo da Serra|Celeste das Minas|Navegantes do Rio|Tricolor do Dique',
'España':'Corona de Castilla|Atlètic del Litoral|Deportivo Manzanares|Unión del Nervión|Costa Donostiarra|Leones de la Ría|Cerámica CF|Turia Deportivo|Verdiblancos del Sur',
'Inglaterra':'Eastford Sky|Mersey Harbour|Northbank Cannons|Westbridge Blue|Trafford Borough|White Hart Athletic|Tyne Rovers|Midlands Claret',
'Italia':'Navigli Nerazzurri|Ambrosiana Rossa|Torino Bianconero|Golfo Azzurro|Capitolina Calcio|Aquila Celeste|Orobica Blu|Arno Viola',
'Alemania':'Isar Rot|Westfalen Gold|Werkstadt SV|Sachsen Rot|Adler am Main|Neckar Weiss',
'Francia':'Étoile de Seine|Union du Vieux Port|Sporting du Rhône|AS du Rocher|Nord Métropole|Côte des Aigles',
'Estados Unidos':'Biscayne Flamingos|Angels Black|Pacific Orbit|Cascadia Waves|Peachtree Stripes|Ohio Foundry',
'Arabia Saudita':'Al Qamar Azul|Riyadh Gold|Jeddah Stripes|Al Rawda Green|Al Shamal White|Dammam Coast'
};
const clubes=new Map(), nombres=new Map(), alias=new Map(), usados=new Set();
const agregar=(a,b)=>{if(a&&a!==b){alias.set(a,b);if(a!==a.toUpperCase())alias.set(a.toUpperCase(),b.toUpperCase())}};
const hash=s=>{let n=0;for(const c of s)n=(Math.imul(n,31)+c.codePointAt(0))>>>0;return n};
const bases={"Uruguay":["Peñarol","Nacional","Defensor Sporting","Danubio","Liverpool","Montevideo Wanderers","Cerro","Racing de Montevideo","Boston River","Plaza Colonia","Cerro Largo","Progreso","Rampla Juniors","River Plate de Montevideo"],"Argentina":["Boca Juniors","River Plate","Racing Club","Independiente","San Lorenzo","Estudiantes","Vélez Sarsfield","Newell's Old Boys","Rosario Central","Talleres","Lanús","Huracán","Argentinos Juniors","Platense"],"Brasil":["Flamengo","Palmeiras","Corinthians","São Paulo","Grêmio","Internacional","Fluminense","Botafogo","Atlético Mineiro","Cruzeiro","Vasco da Gama","Bahia"],"España":["Real Madrid","Barcelona","Atlético de Madrid","Sevilla","Real Sociedad","Athletic Club","Villarreal","Valencia","Real Betis"],"Inglaterra":["Manchester City","Liverpool FC","Arsenal","Chelsea","Manchester United","Tottenham","Newcastle","Aston Villa"],"Italia":["Inter","Milan","Juventus","Napoli","Roma","Lazio","Atalanta","Fiorentina"],"Alemania":["Bayern München","Borussia Dortmund","Bayer Leverkusen","RB Leipzig","Eintracht Frankfurt","Stuttgart"],"Francia":["Paris Saint-Germain","Marsella","Lyon","Mónaco","Lille","Niza"],"Estados Unidos":["Inter Miami","LAFC","LA Galaxy","Seattle Sounders","Atlanta United","Columbus Crew"],"Arabia Saudita":["Al Hilal","Al Nassr","Al Ittihad","Al Ahli","Al Shabab","Al Ettifaq"]};
for(const c of CLUBES){
  const i=bases[c.p]?.indexOf(c.n),n=catalogo[c.p]?.split('|')[i]||'Atlético '+hash(c.n);
  const est=({Inglaterra:'Ground',Alemania:'Arena',Francia:'Stade',Italia:'Stadio',Brasil:'Estádio','Estados Unidos':'Field','Arabia Saudita':'Park'}[c.p]||'Estadio')+' '+n;
  const lugar=LUGARES_CLUB[c.n],info=CLUB_INFO[c.n];
  clubes.set(c.n,{n,c:c.c,est,sede:'Campus '+n});agregar(c.n,n);
  for(const nombre of [info?.est,lugar?.cancha])agregar(nombre,est);
  agregar(lugar?.cantera,'Campus '+n);
  if(info){info.ap='';info.dt='';info.est=est}
}
const registros=Object.entries(PLANTELES).flatMap(([club,grupos])=>Object.values(grupos).flat().map(item=>({club,nom:datoReal(item).nom})));
const reales=new Set(registros.map(j=>j.nom));
for(const j of registros){
  if(nombres.has(j.nom))continue;
  const pais=CLUBES.find(c=>c.n===j.club)?.p||'Uruguay';
  const pool=poolNombres(pais);
  let i=hash(j.nom+'|'+pais),nom;
  const total=pool.a.length*pool.n.length;
  for(let k=0;k<total*(pool.a.length+1);k++,i++){
    const base=pool.n[Math.floor(i/pool.a.length)%pool.n.length]+' '+pool.a[i%pool.a.length];
    nom=k<total?base:base+' '+pool.a[Math.floor(k/total)-1];
    if(!nom.split(" ").some(x=>reales.has(x)||clubes.has(x))&&!reales.has(base)&&!reales.has(nom)&&!usados.has(nom)&&apellido(nom)!==apellido(j.nom))break
  }
  usados.add(nom);nombres.set(j.nom,nom);
  agregar(j.nom,nom);
  agregar(j.nom[0]+'. '+apellido(j.nom),nom[0]+'. '+apellido(nom))
}
for(const [n,nom] of nombres)agregar(n,nom);
const regex=new RegExp('(?<![\\p{L}\\p{N}])(?:'+[...alias.keys()].sort((a,b)=>b.length-a.length)
  .map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![\\p{L}\\p{N}])','gu');
const texto=s=>s.replace(regex,x=>alias.get(x));
const emblema=c=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(escudoSVG(c,96).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));
window.EdicionFicticia={clubes,nombres,texto,emblema};
const ap=apellido;
apellido=n=>ap(nombres.get(n)||n);
escudo=(c,size)=>escudoSVG(clubes.get(c.n)||c,size);
const campo=nombreCancha;
nombreCancha=(c,d=3)=>clubes.has(c?.n)?clubes.get(c.n)[d<3?'sede':'est']:campo(c,d);
arteCantera=()=> 'assets/v14/practica-ronda.jpg';
arteCancha=(c,d=3)=>d<3?arteCantera():c?.niv>=4?'assets/v15/noche-europea.jpg':'assets/v14/revelacion.jpg';
if(typeof MutationObserver==='undefined')return;
const sellos=new Map([...clubes].map(([n,c])=>[slugClub(n),emblema(c)]));
function limpiar(n){
  if(n.nodeType===3){
    if(!n.parentElement||n.parentElement.closest('script,style,textarea,[contenteditable]'))return;
    const t=texto(n.data);if(t!==n.data)n.data=t;
    return
  }
  if(n.nodeType!==1)return;
  for(const a of ['title','aria-label','alt','data-estadio']){
    const v=n.getAttribute(a);
    if(v&&texto(v)!==v)n.setAttribute(a,texto(v))
  }
  if(n.tagName==='IMG'){
    const id=n.getAttribute('src')?.match(/(?:^|\/)escudos\/([^/?]+)\.png/)?.[1];
    if(sellos.has(id))n.src=sellos.get(id)
  }
}
function recorrer(n){
  limpiar(n);if(n.nodeType!==1)return;
  const w=document.createTreeWalker(n,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
  while(w.nextNode())limpiar(w.currentNode)
}
recorrer(document.body);
new MutationObserver(ms=>{
  for(const m of ms)if(m.type==='childList')m.addedNodes.forEach(recorrer);else limpiar(m.target)
}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['title','alt','aria-label','src','data-estadio']});
})();
