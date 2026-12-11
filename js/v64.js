// v64 — Playtest 47 y 48: la pantalla táctica explica cada sistema y muestra los espacios.
//  48. Info sistema por sistema: en el paso «¿Con qué dibujo arrancás?» cada sistema dice cómo ocupa la cancha
//      (líneas, cuántos presionan, quién da la amplitud), qué buscás y qué exponés.
//  47. Espacios y comportamientos colectivos: la cancha sombrea el espacio que deja cada sistema y, en el paso
//      de dónde recuperás, el espacio que queda a la espalda o delante del bloque elegido.
// Sólo explica y dibuja: no cambia el motor, el encaje con el club ni las reglas.
(function(){
if(typeof document==='undefined'||typeof pintarIdea!=='function')return;
const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'');
// z: zonas que deja libres, en % del largo (tu arco a la izquierda) y del ancho (0 = abajo).
const SIS={
 '4-3-3':{oc:['Tres líneas; tres arriba presionan a los centrales; la amplitud la dan los extremos.','Três linhas; três na frente pressionam; amplitude com os pontas.','Three lines; the front three press the centre-backs; the wingers give width.'],
  b:['Presión alta con tres y superioridad en el medio con el pivote.','Pressão alta com três e superioridade no meio.','A high press with three and an extra man in midfield through the pivot.'],
  e:['La espalda de los laterales cuando suben.','As costas dos laterais quando sobem.','The space behind the full-backs when they push on.'],
  z:[[[18,48],[0,22]],[[18,48],[78,100]]],zt:['ESPALDA DE LOS LATERALES','COSTAS DOS LATERAIS','BEHIND THE FULL-BACKS']},
 '4-4-2':{oc:['Dos líneas de cuatro bien juntas; dos puntas presionan; la amplitud la dan los volantes por fuera.','Duas linhas de quatro; dois atacantes pressionam.','Two tight banks of four; two strikers press; the wide midfielders give width.'],
  b:['Orden, bloque compacto y dos delanteros para jugar directo.','Ordem, bloco compacto e dois atacantes.','Order, a compact block and two strikers to play direct.'],
  e:['El espacio entre tus líneas, donde un rival recibe de frente.','O espaço entre as linhas.','The gap between your lines, where an opponent can receive facing forward.'],
  z:[[[38,56],[30,70]]],zt:['ENTRE LÍNEAS','ENTRE LINHAS','BETWEEN THE LINES']},
 '4-2-3-1':{oc:['Doble pivote que protege; un enganche detrás del 9; extremos que bajan a defender.','Duplo volante; um meia atrás do 9.','A double pivot for cover; a No. 10 behind the striker; wingers who track back.'],
  b:['Equilibrio: dos que cuidan atrás y cuatro que atacan.','Equilíbrio: dois atrás e quatro no ataque.','Balance: two who protect and four who attack.'],
  e:['El 9 queda solo si el enganche no llega; poca presión arriba.','O 9 fica sozinho; pouca pressão na frente.','The striker is isolated if the No. 10 does not arrive; little pressure up front.'],
  z:[[[70,92],[0,30]],[[70,92],[70,100]]],zt:['POCA GENTE ARRIBA','POUCA GENTE NA FRENTE','FEW UP FRONT']},
 '3-5-2 / 5-3-2':{oc:['Tres centrales y carrileros; sin la pelota son cinco atrás; dos puntas; tres en el medio.','Três zagueiros e alas; sem bola são cinco atrás.','Three centre-backs and wing-backs; five at the back without the ball; two strikers; three in midfield.'],
  b:['Solidez atrás y dos puntas para salir rápido.','Solidez atrás e dois atacantes.','Solidity at the back and two strikers to break quickly.'],
  e:['Las bandas en tu campo cuando los carrileros quedan altos, y poca presión sobre la salida rival.','As laterais quando os alas sobem e pouca pressão na saída rival.','The flanks in your half when the wing-backs are high, and little pressure on their build-up.'],
  z:[[[14,40],[0,16]],[[14,40],[84,100]]],zt:['BANDAS','LATERAIS','FLANKS']},
 '3-4-3':{oc:['Tres centrales; carrileros que hacen toda la banda; tres arriba para presionar.','Três zagueiros; alas que fazem a lateral inteira.','Three centre-backs; wing-backs who cover the whole flank; three up front to press.'],
  b:['Superioridad en la salida y mucha gente en ataque.','Superioridade na saída e muita gente no ataque.','An extra man in build-up and lots of bodies in attack.'],
  e:['Las bandas a la espalda de los carrileros y el medio con sólo dos.','As laterais nas costas dos alas e o meio com dois.','The flanks behind the wing-backs, and a midfield of only two.'],
  z:[[[10,38],[0,18]],[[10,38],[82,100]],[[42,58],[32,68]]],zt:['BANDAS Y MEDIO','LATERAIS E MEIO','FLANKS AND MIDFIELD']}
};
// espacio que deja la altura del bloque al defender
const BLOQUE={alto:{z:[[6,40],[8,92]],t:['ESPACIO A TU ESPALDA','ESPAÇO NAS COSTAS','SPACE IN BEHIND']},
 medio:{z:[[30,64],[0,16]],z2:[[30,64],[84,100]],t:['POR AFUERA','POR FORA','DOWN THE FLANKS']},
 bajo:{z:[[40,70],[20,80]],t:['DELANTE DEL BLOQUE','NA FRENTE DO BLOCO','IN FRONT OF THE BLOCK']}};
const X=y=>20+y*10.1,Y=w=>660-w*6.4;
function rects(zs,t){let h='';zs.forEach(([l,a],i)=>{const x=X(l[0]),w=X(l[1])-X(l[0]),y=Y(a[1]),hh=Y(a[0])-Y(a[1]);
 h+=`<rect class="v64-hueco" x="${x}" y="${y}" width="${w}" height="${hh}" rx="8"/>`;if(i===0)h+=`<text class="v64-ht" x="${x+w/2}" y="${y+hh/2+7}" text-anchor="middle">${esc(t3(...t))}</text>`;});return h;}
function dibujar(){
 const root=document.getElementById('s-idea'),svg=root&&root.querySelector('.noche-pizarra');if(!svg)return;
 svg.querySelector('.v64-capa')?.remove();
 const k=root.dataset.paso43;let h='';
 if(k==='sis'){const s=SIS[tmp.f];if(s)h=rects(s.z,s.zt);}
 else if(k==='def'){const b=BLOQUE[tmp.m&&tmp.m.def];if(b)h=rects(b.z2?[b.z,b.z2]:[b.z],b.t);}
 if(!h)return;
 const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','v64-capa');g.innerHTML=h;
 svg.insertBefore(g,svg.querySelector('g[data-jugador]'));
}
function ficha(){
 const root=document.getElementById('s-idea');if(!root)return;
 if(root.dataset.paso43!=='sis'){root.querySelectorAll('.v64-sis').forEach(x=>x.remove());return;}
 const izq=root.querySelector('.v14-idea')?.firstElementChild;if(!izq)return;
 izq.querySelector('.v64-sis')?.remove();
 const s=SIS[tmp.f];if(!s)return;
 const nav=izq.querySelector('.v43-nav');
 const html=`<div class="v64-sis"><p class="v64-oc"><b>${esc(tmp.f)}</b> · ${esc(t3(...s.oc))}</p>
  <div class="v43-be"><div><b>${t3('Buscás','Busca','You look for')}</b><p>${esc(t3(...s.b))}</p></div><div><b>${t3('Exponés','Expõe','You expose')}</b><p>${esc(t3(...s.e))}</p></div></div></div>`;
 if(nav)nav.insertAdjacentHTML('beforebegin',html);else izq.insertAdjacentHTML('beforeend',html);
}
function todo(){try{ficha();dibujar();setTimeout(()=>{try{dibujar();}catch(e){}},120);}catch(e){}}
['pintarIdea','v14Momento','v14Sistema','irPaso43','moverIdea'].forEach(n=>{
 const f=window[n];if(typeof f!=='function')return;
 window[n]=function(){const r=f.apply(this,arguments);todo();return r;};
});
const css=`.v64-hueco{fill:#e8604c;fill-opacity:.2;stroke:#e8604c;stroke-opacity:.6;stroke-width:2;stroke-dasharray:6 6;animation:v64in .5s both}
.v64-ht{fill:#f2a08f;font-size:17px;font-weight:800;letter-spacing:.12em}
@keyframes v64in{from{fill-opacity:0;stroke-opacity:0}}
.v64-sis{margin-top:10px}.v64-oc{margin:0;font-size:14px;line-height:1.45;opacity:.9}.v64-oc b{color:var(--ambar,#d0ad64)}
@media(prefers-reduced-motion:reduce){.v64-hueco{animation:none}}`;
try{const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);}catch(e){}
})();
