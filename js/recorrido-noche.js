// Recorrido visual en revisión. No modifica resultados, probabilidades ni guardados.
// Carga de la capa opcional de presentación y su interruptor en Ajustes.
if(typeof document!=='undefined'&&document.currentScript?.src&&!document.getElementById('e25-carga')){
 const modulo=document.createElement('script');
 modulo.id='e25-carga';
 modulo.src=document.currentScript.src.replace('recorrido-noche.js','escenario-25d.js');
 document.head.append(modulo);
}
(function(){
 let pendiente=false;
 let pizarraId=0;
 let ofertaAnimada=null;
 // El nivel deportivo cambia con el plantel; la sede no se achica por una mala campaña.
 const nivelVisual=club=>club?.nivHist??club?.niv??3;
 const llegadasVistas=new Set();
 function marcarPuestos(root){
  const j=tmp.selBanco||tmp.vistaJugador;
  const fichas=root.querySelectorAll('.cancha-cuaderno g[role="button"]');
  fichas.forEach((g,i)=>{
   const rol=window.__once?.[i]?.rol,vale=!!(j&&rol&&encaje(j,rol)<2);
   g.classList.toggle('noche-puesto-posible',vale);
   let aro=g.querySelector('.noche-aro');
   if(vale&&!aro){const c=g.querySelector('circle');if(c){aro=document.createElementNS('http://www.w3.org/2000/svg','circle');aro.classList.add('noche-aro');aro.setAttribute('cx',c.getAttribute('cx'));aro.setAttribute('cy',c.getAttribute('cy'));aro.setAttribute('r','32');aro.setAttribute('aria-hidden','true');g.append(aro);}}
   if(!vale&&aro)aro.remove();
  });
  let nota=root.querySelector('.noche-puestos-nota');
  if(j&&!nota){nota=document.createElement('p');nota.className='noche-puestos-nota';nota.setAttribute('role','status');root.querySelector('.pizarra-titulares')?.append(nota);}
  if(nota){const texto=j?t3('Puestos compatibles con ','Posições compatíveis com ','Compatible positions for ')+j.nom+' · '+posTxt(j):'';if(nota.textContent!==texto)nota.textContent=texto;nota.hidden=!j;}
 }
 function llegadaPlantel(root){
  if(root.querySelector('.noche-llegada')||!S.plantel?.length||(tmp.pres?.paso||0)>0)return;
  const fila=document.createElement('div');fila.className='noche-llegada';
  const clave=S.club.n+'|'+S.division+'|'+S.temporada;
  if(!llegadasVistas.has(clave)){fila.classList.add('noche-llegada-animada');llegadasVistas.add(clave);}
  fila.setAttribute('aria-label',t3('El plantel llega al encuentro','O elenco chega ao encontro','The squad arrives for the meeting'));
  const colores=paletaCine(S.club);
  fila.innerHTML=S.plantel.slice(0,5).map((j,i)=>`<div style="--llegada:${i};--camiseta:${colores.principal};--ribete:${colores.secundario}"><svg class="noche-jugador-llega" viewBox="0 0 64 80" aria-hidden="true"><circle cx="32" cy="15" r="10"/><path d="M22 29L10 36L3 55L14 60L20 48L20 76H44V48L50 60L61 55L54 36L42 29L32 34Z"/></svg><span>${escapeHTML(apellido(j.nom))}</span></div>`).join('');
  root.querySelector('.v14-escena.practica')?.after(fila);
 }
 function pizarraHorizontal(root){
  const original=root.querySelector('#v14-cancha');if(!original)return;
  let svg=root.querySelector('.noche-pizarra');
  if(!svg){
   const ns='http://www.w3.org/2000/svg';svg=document.createElementNS(ns,'svg');
   svg.classList.add('noche-pizarra');svg.setAttribute('viewBox','0 0 1050 680');svg.setAttribute('role','img');
   svg.innerHTML='<rect x="20" y="20" width="1010" height="640" rx="2"/><path d="M525 20V660 M20 138H180V542H20 M1030 138H870V542H1030 M20 248H80V432H20 M1030 248H970V432H1030"/><circle class="linea" cx="525" cy="340" r="92"/>';
   const id='noche-campo-'+(++pizarraId);
   // Una sola imagen cubre el terreno: sin mosaico, costuras ni grano procedural.
   const cesped=new URL('assets/v32/cesped-corto-a.webp',document.baseURI).href;
   svg.insertAdjacentHTML('afterbegin',`<defs><radialGradient id="${id}-ficha" cx="30%" cy="22%" r="85%"><stop stop-color="#fff" stop-opacity=".75"/><stop offset=".34" stop-color="#fff" stop-opacity=".12"/><stop offset=".68" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".48"/></radialGradient></defs><rect class="noche-terreno" x="20" y="20" width="1010" height="640" style="fill:#1d462b"/><image class="noche-terreno-imagen" x="20" y="20" width="1010" height="640" href="${cesped}" preserveAspectRatio="none" aria-hidden="true"/>`);
   // Luz rasante estática sobre la textura real; no usa ruido ni cambia la geometría.
   svg.querySelector('defs').insertAdjacentHTML('beforeend',`<linearGradient id="${id}-rasante" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#eef4c9" stop-opacity=".12"/><stop offset=".4" stop-color="#dfe8bc" stop-opacity="0"/><stop offset="1" stop-color="#020d06" stop-opacity=".25"/></linearGradient>`);
   svg.querySelector('.noche-terreno-imagen').insertAdjacentHTML('afterend',`<rect class="noche-relieve" x="20" y="20" width="1010" height="640" style="fill:url(#${id}-rasante)"/>`);
   for(let i=0;i<11;i++){const g=document.createElementNS(ns,'g');g.dataset.jugador=i;g.innerHTML=`<ellipse class="noche-ficha-sombra" cx="2" cy="9" rx="20" ry="13"/><circle class="noche-ficha-base" r="18"/><circle class="noche-ficha-brillo" r="16" style="fill:url(#${id}-ficha)"/><path class="noche-ficha-reflejo" d="M-11 -8A14 14 0 0 1 6 -13"/><text y="-30" text-anchor="middle"></text>`;svg.append(g);}
   const pelota=document.createElementNS(ns,'circle');pelota.classList.add('balon');pelota.setAttribute('r','7');svg.append(pelota);original.after(svg);
  }
  const fase=tmp.faseIdea||'ofe',club=S.club||S.ofertas?.[S.candidatura?.i]?.club;
  svg.style.setProperty('--camiseta',club?.c?.[0]||'#d0ad64');svg.style.setProperty('--ribete',club?.c?.[1]||'#111');
  const nombre=t3('Tu equipo · atacás hacia la derecha','Seu time · ataca para a direita','Your team · attacking to the right');
  let direccion=root.querySelector('.noche-direccion');if(!direccion){direccion=document.createElement('p');direccion.className='noche-direccion';svg.after(direccion);}if(direccion.textContent!==nombre+' →')direccion.textContent=nombre+' →';
  svg.setAttribute('aria-label',nombre+' · '+t3(...FASES_IDEA.find(f=>f[0]===fase)[1]));
  posIdea(tmp.f,tmp.m,fase).forEach((p,i)=>{const g=svg.querySelector(`[data-jugador="${i}"]`);g.style.transform=`translate(${20+p.y*10.1}px,${660-p.x*6.4}px)`;const t=g.querySelector('text');if(t.textContent!==p.rol)t.textContent=p.rol;});
  const pe=PELOTA_IDEA[fase],balon=svg.querySelector('.balon');balon.style.transform=`translate(${20+pe[1]*10.1}px,${660-pe[0]*6.4}px)`;
  root.querySelectorAll('#v14-fases button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.f===fase)));
 }
 function lugar(club,juveniles){
  if(LUGARES_CLUB[club.n])return juveniles?arteCantera(club):arteCancha(club,3);
  const nivel=nivelVisual(club);
  if(juveniles)return nivel>=4?'assets/v30/entrenamiento.jpg':nivel===3?'assets/v31/ciudad-deportiva-media.jpg':'assets/v31/cantera-chica.jpg';
  if(CANCHAS_ARTE[club.n])return arteCancha(club,3);
  return nivel>=4?'assets/v15/noche-europea.jpg':nivel===3?'assets/v31/estadio-medio.jpg':'assets/v31/estadio-chico.jpg';
 }
 function actualizar(){
  pendiente=false;
  const root=document.querySelector('main>section.on');if(!root)return;
  const pant=S.pant,esc=escapeHTML;
  document.body.classList.toggle('recorrido-noche',pant!=='portada');
  const candidata=S.candidatura&&S.ofertas?.[S.candidatura.i]?.club;
  let foto='',escena='';
  if(pant==='identidad'){
   escena='identidad';
   const club=CLUBES.find(c=>c.n===tmp.hincha);
   foto=tmp.p32===3&&club?lugar(club,false):'assets/v30/ofertas.jpg';
   // La ficha acompaña la pregunta; en móvil queda después de las acciones.
   const ficha=root.querySelector('.v32-ficha');if(ficha)ficha.setAttribute('aria-label',t3('Resumen de tu DT','Resumo do treinador','Coach summary'));
  }else if(pant==='idea'){
   escena='tactica';foto='assets/v14/practica.jpg';pizarraHorizontal(root);
  }else if(pant==='ofertas'){
   const lista=root.querySelector('.v14-vacantes');
   if(lista){
    escena='ofertas';
    const tarjetas=[...lista.querySelectorAll(':scope>.v14-vacante')];
    let indice=Math.min(Number(root.dataset.ofertaNoche)||0,tarjetas.length-1);
    const club=S.ofertas?.[indice]?.club;
    foto=club?lugar(club,S.ofertas[indice].div<3):'assets/v30/ofertas.jpg';
    tarjetas.forEach((t,i)=>{t.hidden=i!==indice;t.classList.toggle('oferta-actual',i===indice);});
    const activa=tarjetas[indice];
    if(activa&&activa!==ofertaAnimada){ofertaAnimada=activa;if(!matchMedia('(prefers-reduced-motion:reduce)').matches)activa.animate([{opacity:.25,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'});}
    let nav=root.querySelector('.noche-oferta-nav');
    if(!nav){
     nav=document.createElement('nav');nav.className='noche-oferta-nav';nav.setAttribute('aria-label',t3('Recorrer ofertas','Percorrer propostas','Browse offers'));
     nav.innerHTML='<button type="button" data-dir="-1">←</button><span aria-live="polite"></span><button type="button" data-dir="1">→</button>';
     lista.before(nav);
     nav.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;root.dataset.ofertaNoche=String(Math.max(0,Math.min(tarjetas.length-1,Number(root.dataset.ofertaNoche||0)+Number(b.dataset.dir))));actualizar();});
    }
    const texto=t3('Oferta','Proposta','Offer')+' '+(indice+1)+' / '+tarjetas.length;
    if(nav.querySelector('span').textContent!==texto)nav.querySelector('span').textContent=texto;
    const botones=nav.querySelectorAll('button');botones[0].disabled=indice===0;botones[1].disabled=indice===tarjetas.length-1;
    botones[0].setAttribute('aria-label',t3('Oferta anterior','Proposta anterior','Previous offer'));botones[1].setAttribute('aria-label',t3('Siguiente oferta','Próxima proposta','Next offer'));
   }else{
    escena=root.querySelector('.v30-sello')?'firma':'entrevista';
    const clave=!!root.querySelector('#v14-porque');
    foto=escena==='firma'?'assets/v31/firma-contrato.jpg':nivelVisual(candidata)>=4?'assets/v30/entrevista-grande.jpg':nivelVisual(candidata)===3?'assets/v31/oficina-media.jpg':'assets/v31/oficina-chica.jpg';
    root.classList.toggle('noche-pregunta-clave',clave);
    // La misma sede permanece reconocible; la pregunta personal cambia el encuadre.
    // En grandes, la vitrina existente añade el contexto de la historia del club.
    if(clave&&nivelVisual(candidata)>=4){const historia=typeof arteV31==='function'?arteV31('historia-'+slugClub(candidata.n)):null;if(historia)foto=historia;}
    if(clave&&nivelVisual(candidata)<=3)foto='assets/v14/sala.jpg';
   }
  }else if(pant==='club'&&root.querySelector('.v14-escena.practica')){escena='vestuario';foto=S.division<3?'assets/v31/llegada-plantel.jpg':'assets/v14/vestuario-plantel.jpg';llegadaPlantel(root);}
  else if(pant==='plantel'){
   escena='plantel';foto=S.club?lugar(S.club,true):'assets/v30/entrenamiento.jpg';
   marcarPuestos(root);
   // El once aparece antes: el diagnóstico sigue disponible, con su veredicto a la vista.
   const analisis=root.querySelector('.v40-an');
   if(analisis&&!analisis.closest('.noche-analisis')){
    const detalle=document.createElement('details');detalle.className='noche-analisis';
    const titulo=document.createElement('summary');
    titulo.textContent=(analisis.querySelector('.v40-k')?.textContent||'')+' · '+(analisis.querySelector('.v40-ver')?.textContent||'');
    analisis.before(detalle);detalle.append(titulo,analisis);
   }
   const cantera=root.querySelector('.panel-cantera');
   if(cantera&&!cantera.closest('.noche-cantera')){
    const detalle=document.createElement('details');detalle.className='noche-cantera';
    detalle.open=S.division<3;
    const titulo=document.createElement('summary');titulo.textContent=t3('Cantera · evolución y promoción de juveniles','Base · evolução e promoção dos jovens','Academy · development and youth promotion');
    cantera.before(detalle);detalle.append(titulo,cantera);
   }
  }
  else if(pant==='resolucion'&&S.calc){
   escena='balance';
   const d=datosEdicion();foto='assets/v14/'+d.foto+'.jpg';
   const comunicado=root.querySelector('.v30-comunicado');
   if(comunicado&&!comunicado.closest('.noche-comunicado')){
    const detalle=document.createElement('details');detalle.className='noche-comunicado';
    const titulo=document.createElement('summary');titulo.textContent=t3('Decisión de la directiva y notas del año','Decisão da diretoria e notas do ano','Board decision and season ratings');
    comunicado.before(detalle);detalle.append(titulo,comunicado);
   }
   if(!root.querySelector('.noche-balance')){
    const hero=document.createElement('div');hero.className='noche-balance';
    hero.innerHTML=`<p class="etq">${t3('CIERRE DE TEMPORADA','FIM DE TEMPORADA','SEASON REVIEW')}</p><h2>${esc(d.headline)}</h2><p>${esc(S.club.n)} · ${t3('Temporada','Temporada','Season')} ${S.temporada}</p><p>${esc(d.pie||'')}</p><dl><div><dt>${t3('Posición','Posição','Position')}</dt><dd>${S.calc.pos?S.calc.pos+' / '+S.calc.equipos:'—'}</dd></div><div><dt>${t3('Directiva','Diretoria','Board')}</dt><dd>${Math.round(S.vars.dir)} / 100</dd></div></dl><button class="btn" type="button">${t3('Leer la crónica de tu temporada ↓','Ler a crônica da temporada ↓','Read your season story ↓')}</button>`;
    hero.querySelector('button').onclick=()=>root.querySelector('.diario-edicion')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'start'});
    root.prepend(hero);
   }
  }
  if(!escena&&['temporada','partido','decision','prensa','club','planteo','mercado','persuasion','ruleta','banco','final'].includes(pant)){
   escena=pant;
   foto=pant==='prensa'?'assets/v31/sala-prensa-grande.jpg':pant==='club'&&root.querySelector('.v30-parada-balance')?'assets/v31/mitad-temporada.jpg':S.club?lugar(S.club,S.division<3):'assets/v14/practica.jpg';
  }
  root.dataset.escenaNoche=escena;
  if(pant==='club'&&root.querySelector('.gestion-editorial'))marcarPuestos(root);
  if(foto)root.style.setProperty('--foto-noche',`url("${new URL(foto,document.baseURI).href}")`);else root.style.removeProperty('--foto-noche');
  document.body.classList.toggle('noche-inmersiva',!!escena);
 }
 function programar(){if(pendiente)return;pendiente=true;requestAnimationFrame(actualizar);}
 // Los marcadores en vivo no cambian esta presentación. Evitar trabajo por cada tick.
 new MutationObserver(()=>{if(S.pant!=='partido'&&S.pant!=='temporada')programar();}).observe(document.querySelector('main'),{childList:true,subtree:true});
 const anterior=ir;ir=function(){const r=anterior.apply(this,arguments);programar();return r;};
 window.actualizarRecorridoNoche=actualizar;
 const moverAnterior=moverIdea;
 moverIdea=function(){const r=moverAnterior.apply(this,arguments);if(S.pant==='idea')pizarraHorizontal(document.getElementById('s-idea'));return r;};
 // Plantel: elegir suplente y destino sin tapar el once con un modal.
 const selectorAnterior=mostrarSelectorOnce;
 mostrarSelectorOnce=function(slot){
  const root=document.getElementById('s-'+S.pant);
  if(!['plantel','club'].includes(S.pant)||!root?.querySelector('.gestion-editorial'))return selectorAnterior.apply(this,arguments);
  root.querySelector('.noche-selector-once')?.remove();
  if(tmp.selBanco){
   const destinos=root.querySelector('.cambio-destinos');
   const primero=destinos?.querySelector('button');
   if(primero)primero.focus({preventScroll:true});
   return;
  }
  const sale=window.__once?.[slot];if(!sale)return;
  const panel=document.createElement('div');panel.className='noche-selector-once';
  const titulo=document.createElement('p');titulo.textContent=t3('Sale: ','Sai: ','Off: ')+sale.jug.nom;panel.append(titulo);
  (window.__banco||[]).forEach((j,i)=>{
   const b=document.createElement('button');b.className='btn sec';b.type='button';b.disabled=!disponible(j)||encaje(j,sale.rol)>=2;
   b.textContent=j.nom+' · '+posTxt(j);b.onclick=()=>cambiarDesdeTitular(slot,i);panel.append(b);
  });
  const cancelar=document.createElement('button');cancelar.className='btn sec';cancelar.textContent=t3('Cancelar','Cancelar','Cancel');cancelar.onclick=cancelarCambioOnce;panel.append(cancelar);
  root.querySelector('.gestion-banco').prepend(panel);const desplegable=panel.closest('details');if(desplegable)desplegable.open=true;panel.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
 };
 const bancoAnterior=elegirBanco;
 elegirBanco=function(i){if(['plantel','club'].includes(S.pant)&&tmp.selBanco===window.__banco?.[i]){cancelarCambioOnce();return;}return bancoAnterior.apply(this,arguments);};
 programar();
})();

// Animación de presentación: observa valores resueltos; nunca cambia el estado del juego.
(function(){
 const reducido=matchMedia('(prefers-reduced-motion:reduce)'),activas=new Set(),finalizadores=new Set();
 function animar(el,frames,opciones){
  if(!el||reducido.matches||!el.animate)return null;
  const a=el.animate(frames,opciones);activas.add(a);a.finished.catch(()=>{}).finally(()=>activas.delete(a));return a;
 }
 function movimientoSVG(){document.querySelectorAll('#s-idea .noche-pizarra,.v42-mapa svg').forEach(svg=>{if(reducido.matches){svg.pauseAnimations?.();svg.setCurrentTime?.(0);}else svg.unpauseAnimations?.();});}
 reducido.addEventListener('change',()=>{if(reducido.matches){activas.forEach(a=>a.cancel());finalizadores.forEach(f=>f());}movimientoSVG();});
 // v31 conserva el único contador y delta. Sólo animamos la barra y damos valor accesible.
 const cabAnterior=cabecera;
 cabecera=function(){
  const anchos=[...document.querySelectorAll('#cab .hbar i')].map(e=>e.style.width);
  const r=cabAnterior.apply(this,arguments);
  document.querySelectorAll('#cab .hstat').forEach((s,i)=>{
   const b=s.querySelector('b'),barra=s.querySelector('.hbar i');if(!b)return;
   const valor=b.textContent,delta=s.querySelector('.v31-delta');
   b.dataset.final=valor;b.setAttribute('aria-hidden','true');
   s.setAttribute('aria-label',(s.querySelector('span')?.textContent||'')+': '+valor+(delta?' ('+delta.textContent+')':''));
   if(delta&&barra&&anchos[i])animar(barra,[{width:anchos[i]},{width:barra.style.width}],{duration:700,easing:'ease-out'});
  });return r;
 };
 const vistos=new WeakSet(),marcadores=new WeakMap();let agendado=false,fecha='',sesion=null;
 function entrada(el){animar(el,[{opacity:.15,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'});}
 function revelar(el,texto){
  if(reducido.matches)return;
  const contenido=document.createElement('div');contenido.className='noche-revela-contenido';contenido.append(...el.childNodes);
  const aviso=document.createElement('p');aviso.className='noche-expectativa';aviso.textContent=texto;aviso.setAttribute('aria-hidden','true');el.classList.add('noche-revela');el.append(contenido,aviso);
  animar(contenido,[{opacity:0},{opacity:0,offset:.45},{opacity:1}],{duration:950,easing:'ease-out'});
  animar(aviso,[{opacity:1},{opacity:1,offset:.45},{opacity:0}],{duration:950,easing:'ease-out'});
  const quitar=()=>{aviso.remove();contenido.replaceWith(...contenido.childNodes);el.classList.remove('noche-revela');finalizadores.delete(quitar);};finalizadores.add(quitar);setTimeout(quitar,950);
 }
 function revisar(){
  agendado=false;movimientoSVG();
  if(sesion!==S){sesion=S;fecha='';}
  document.querySelectorAll('.v40-an,.v40-noche .v40-c,.v41-imp .v41-caja,#v16-cuerpo .v16-veredicto').forEach(el=>{if(vistos.has(el))return;vistos.add(el);entrada(el);});
  const discurso=document.querySelector('#s-club.on .lec-chips');
  if(discurso&&tmp.pres?.paso===2&&!vistos.has(discurso)){vistos.add(discurso);entrada(document.querySelector('#s-club h2'));}
  // La ejecución es el segundo bloque de la evaluación. La lectura permanece visible.
  document.querySelectorAll('#v16-cuerpo .v30-veredicto-grande,#v16-cuerpo .v16-veredicto>div:nth-child(2)').forEach(resultado=>{
   if(!vistos.has(resultado)){vistos.add(resultado);revelar(resultado,t3('La pelota sigue…','A bola segue…','The ball is still moving…'));}
  });
  if(S.pant==='temporada'){
   const f=document.getElementById('tkFecha'),actual=f?.textContent||'';
   if(actual!==fecha){if(fecha&&f)entrada(f);fecha=actual;}
   document.querySelectorAll('#s-temporada .tk-mar').forEach(el=>{const valor=el.textContent,antes=marcadores.get(el);marcadores.set(el,valor);if(antes!=null&&valor!==antes)animar(el,[{color:'#f5d990',backgroundColor:'#c7a45b45',transform:'scale(1.09)'},{color:'#e9e6dc',backgroundColor:'transparent',transform:'scale(1)'}],{duration:620,easing:'ease-out'});});
   const ultimo=document.querySelector('#tkFeed .fd');if(ultimo&&!vistos.has(ultimo)){vistos.add(ultimo);entrada(ultimo);}
  }
 }
 new MutationObserver(cambios=>{
  // Ignorar el contador de la cabecera: no iniciar una revisión en cada fotograma.
  if(cambios.every(m=>(m.target.nodeType===1?m.target:m.target.parentElement)?.closest('#cab')))return;
  if(!agendado){agendado=true;requestAnimationFrame(revisar);}
 }).observe(document.body,{subtree:true,childList:true,characterData:true});
})();

// Acabado final v53: consume DOM y lecturas ya resueltas. No usa RNG ni decide resultados.
(function(){
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),vistos=new WeakSet(),tiros=new WeakMap(),animaciones=new Set();
 let pendiente=false,serial=0,entrevistaClave='',fotoAnterior='';
 function mover(el,frames,duration=500,delay=0){
  if(!el||reduce.matches)return null;
  const a=el.animate(frames,{duration,delay,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'});animaciones.add(a);
  a.finished.catch(()=>{}).finally(()=>animaciones.delete(a));return a;
 }
 function aparecer(el,delay=0,duration=480){return mover(el,[{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],duration,delay);}
 reduce.addEventListener('change',()=>{if(reduce.matches)animaciones.forEach(a=>a.cancel());});
 function persona(){return '<path d="M-16 -35L-25 -8L-10 -3L0 -21L10 -3L25 -8L16 -35Z" fill="currentColor" stroke="#111b18" stroke-width="3"/><path d="M-9 -6L-14 28" stroke="#182320" stroke-width="10" stroke-linecap="round"/><path class="noche-pierna" d="M9 -6L14 28" stroke="#182320" stroke-width="10" stroke-linecap="round"/><path d="M-17 -30L-35 -10M17 -30L35 -10" stroke="#d4b391" stroke-width="7" stroke-linecap="round"/><circle cy="-48" r="11" fill="#d4b391"/><path d="M-11 -50Q-9 -67 9 -55L11 -49" fill="#252721"/>';}
 function escenaPenal(){
  const id='noche-pen-'+(++serial);
  return `<svg class="noche-penal" viewBox="0 0 840 420" aria-hidden="true"><defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="#0a1417"/><stop offset="1" stop-color="#29362b"/></linearGradient><pattern id="${id}-red" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#c9d1bd" stroke-opacity=".35"/></pattern><radialGradient id="${id}-bal"><stop stop-color="#fff"/><stop offset=".65" stop-color="#edeedd"/><stop offset="1" stop-color="#7b8371"/></radialGradient></defs><rect width="840" height="420" fill="url(#${id})"/><path d="M0 92H840M0 110H840M0 128H840" stroke="#9c9c7944" stroke-width="3"/><path d="M0 240H840V420H0Z" fill="#224631"/><image href="assets/v32/cesped-corto-a.webp" x="0" y="240" width="840" height="180" preserveAspectRatio="none" opacity=".27"/><path d="M0 275H840M0 350H840" stroke="#adc397" stroke-opacity=".06" stroke-width="35"/><path d="M120 420L200 260H640L720 420" fill="none" stroke="#d8e1c1" stroke-opacity=".5" stroke-width="2"/><g class="noche-red"><path d="M220 80H620V260H220Z" fill="url(#${id}-red)"/><path d="M220 80L240 105H600L620 80M240 105V260M600 105V260" fill="none" stroke="#dae2d0" stroke-opacity=".4"/></g><path class="noche-postes" d="M220 260V80H620V260" fill="none" stroke="#e8e6d7" stroke-width="7"/><ellipse cx="420" cy="255" rx="34" ry="7" fill="#040a08" opacity=".5"/><g transform="translate(420 220)"><g class="noche-arquero" style="color:var(--pen-defensa)">${persona()}</g></g><ellipse cx="411" cy="391" rx="25" ry="8" fill="#040a08" opacity=".6"/><g transform="translate(395 355)"><g class="noche-pateador" style="color:var(--pen-ataque)">${persona()}</g></g><circle class="noche-pelota-penal" cx="0" cy="0" r="9" fill="url(#${id}-bal)" stroke="#162019" stroke-width="1.5"/><circle cx="420" cy="353" r="3" fill="#eee4cb"/></svg>`;
 }
 function penal(){
  const caja=document.querySelector('#vvPanel .penales');if(!caja)return;
  const P=tmp.vivo?.pen,tiro=caja.querySelector('.pn-tiro'),n=tiro?.dataset.n;
  if(!P||vistos.has(caja))return;vistos.add(caja);
  caja.classList.add('noche-penales');caja.dataset.fase=P.fase;
  const vista=document.createElement('div');vista.className='noche-penal-vista';vista.innerHTML=escenaPenal();
  const rival=tmp.vivo?.info?.rival?.club,pares=typeof coloresDuelo==='function'?coloresDuelo(S.club,rival):{a:'#ddc479',b:'#c7dce3'};
  vista.style.setProperty('--pen-ataque',tiro?.dataset.lado==='el'?pares.b:pares.a);
  vista.style.setProperty('--pen-defensa',tiro?.dataset.lado==='el'?pares.a:pares.b);
  if(tiro)tiro.prepend(vista);else caja.querySelector('.pn-orden')?.before(vista);
  const pelota=vista.querySelector('.noche-pelota-penal');pelota.style.transform='translate(420px,353px)';
  if(!n){aparecer(vista);if(P.fase==='fin')aparecer(tiro?.querySelector('b'),120);return;}
  const res=tiro.dataset.res,dir=tiro.dataset.dir,sgn=dir==='izq'?-1:dir==='der'?1:0;
  const x=res==='palo'?(sgn<0?220:620):res==='afuera'?(sgn===0?420:420+sgn*290):420+sgn*150;
  const y=res==='afuera'&&sgn===0?40:res==='gol'?180:195;
  const end=res==='palo'?[420+sgn*105,310]:res==='atajada'?[x,255]:[x,y];
  const final=`translate(${end[0]}px,${end[1]}px) scale(.66)`;
  pelota.style.transform=final;
  const keeper=vista.querySelector('.noche-arquero'),k=res==='atajada'?sgn:sgn===0?-1:-sgn;
  const kFinal=`translate(${k*104}px,25px) rotate(${k*65}deg)`;keeper.style.transform=kFinal;
  const ya=tiros.get(P)===n;tiros.set(P,n);
  vista.dataset.resultado=res;vista.dataset.direccion=dir;
  if(ya||reduce.matches||tmp.vivo.rapido)return;
  mover(vista.querySelector('.noche-pateador'),[{transform:'translate(-13px,20px)'},{transform:'translate(8px,-8px)',offset:.65},{transform:'translate(4px,0)'}],650);
  mover(vista.querySelector('.noche-pateador .noche-pierna'),[{transform:'none'},{transform:'rotate(-36deg)',offset:.45},{transform:'rotate(38deg)',offset:.7},{transform:'none'}],650);
  mover(keeper,[{transform:'none',offset:0},{transform:'none',offset:.35},{transform:kFinal}],1100);
  mover(pelota,[{transform:'translate(420px,353px) scale(1)',offset:0},{transform:'translate(420px,353px) scale(1)',offset:.32},{transform:`translate(${x}px,${y}px) scale(.66)`,offset:.76},{transform:final}],1400);
  if(res==='gol')mover(vista.querySelector('.noche-red'),[{opacity:1},{opacity:.45},{opacity:1}],400,1000);
  if(res==='palo')mover(vista.querySelector('.noche-postes'),[{transform:'none'},{transform:'translateX(2px)'},{transform:'none'}],180,1000);
  aparecer(tiro.querySelector('.pn-res'),1200,420);
 }
 function oficina(){
  const root=document.querySelector('#s-ofertas.on'),c=S.candidatura;
  if(!root||!c||root.querySelector('.v14-vacantes')){root?.classList.remove('noche-entrevista');entrevistaClave='';fotoAnterior='';return;}
  if(c.aprobada)return;
  const firma=root.querySelector('.v30-entrevistador'),q=root.querySelector('.v14-pregunta');if(!q)return;
  const key=S.ofertas?.[c.i]?.club?.n+'|'+c.resp.length;
  if(key===entrevistaClave)return;
  const primera=!entrevistaClave;entrevistaClave=key;
  root.classList.add('noche-entrevista');
  const foto=root.style.getPropertyValue('--foto-noche');
  if(foto&&foto!==fotoAnterior){
   const velo=document.createElement('div');velo.className='noche-umbral';velo.setAttribute('aria-hidden','true');
   velo.style.backgroundImage=fotoAnterior?`linear-gradient(90deg,#070a09f5,#070a09b0),${fotoAnterior}`:'linear-gradient(#080c0b,#080c0b)';
   root.prepend(velo);const a=mover(velo,[{opacity:1},{opacity:0}],primera?900:650);if(a)a.finished.finally(()=>velo.remove()).catch(()=>{});else velo.remove();fotoAnterior=foto;
  }
  aparecer(firma,primera?180:0);aparecer(root.querySelector('.v34-reaccion'),100);
  aparecer(q,primera?350:160,520);aparecer(root.querySelector('.v14-respuestas')||root.querySelector('.v14-campo'),primera?520:280);
 }
 function discurso(){
  const root=document.querySelector('#s-club.on');if(!root||!tmp.pres)return;
  const leido=root.querySelector('.lec-devolucion');
  if(leido&&!vistos.has(leido)){
   vistos.add(leido);const l=lecturaDiscurso(tmp.pres.texto||'');
   const pasos=document.createElement('ol');pasos.className='noche-lectura-pasos';
   const filas=[t3('Tus palabras: lo subrayado es lo que reconoció el juego.','Suas palavras: o jogo reconheceu o que está marcado.','Your words: highlights show what the game recognised.'),
    l.concreta?t3('Tarea concreta reconocida.','Tarefa concreta reconhecida.','Concrete task recognised.'):t3('No se reconoció una tarea concreta.','Nenhuma tarefa concreta reconhecida.','No concrete task recognised.'),
    l.grupo?t3('Referencia al grupo reconocida.','Referência ao grupo reconhecida.','Reference to the group recognised.'):t3('No se reconoció una referencia al grupo.','Nenhuma referência ao grupo reconhecida.','No reference to the group recognised.'),
    l.agresion?t3('Amenaza reconocida: afecta la confianza.','Ameaça reconhecida: afeta a confiança.','Threat recognised: affects trust.'):t3('Sin amenazas reconocidas.','Sem ameaças reconhecidas.','No threats recognised.')];
   filas.forEach((txt,i)=>{const li=document.createElement('li');li.textContent=txt;pasos.append(li);aparecer(li,i*420);});leido.append(pasos);
   leido.querySelectorAll('.lec-texto mark').forEach((m,i)=>mover(m,[{backgroundColor:'transparent'},{backgroundColor:getComputedStyle(m).backgroundColor}],450,Math.min(i*90,900)));
   leido.querySelectorAll('.lec-barra b').forEach((b,i)=>mover(b,[{width:'0%'},{width:b.style.width}],650,400+i*120));
  }
  const efectos=root.querySelector('.lec-chips');
  if(efectos&&tmp.pres.paso===2&&!vistos.has(efectos)){vistos.add(efectos);efectos.classList.add('noche-evaluacion');[...efectos.children].forEach((el,i)=>aparecer(el,Math.min(i*350,2100),450));}
 }
 function capitan(){
  const el=document.querySelector('#v28-cuerpo .v30-reaccion');if(!el||vistos.has(el))return;vistos.add(el);
  const txt=el.textContent,asiente=/asiente|concorda|nods/.test(txt),sonrie=/sonríe|ríe|sorri|ri no|smil|laugh/.test(txt);
  // Sólo dibujar los gestos que ya narra v30. No inventar aprobación por una decisión.
  if(asiente||sonrie){
   const dibujo=document.createElement('span');dibujo.className='noche-capitan';dibujo.setAttribute('aria-hidden','true');
   dibujo.style.setProperty('--camiseta',S.club?.c?.[0]||'#a6af99');
   dibujo.innerHTML='<svg viewBox="0 0 120 140"><path d="M10 140L16 102Q32 84 60 85Q88 84 104 102L110 140Z" fill="var(--camiseta)" stroke="#d8c58d" stroke-width="2"/><path d="M26 107L30 140M94 107L90 140" stroke="#080e0c" stroke-width="3"/><path d="M17 117L32 120" stroke="#f2e5b7" stroke-width="8"/><g class="noche-cabeza"><path d="M49 72L48 90Q60 103 73 90L70 70" fill="#b7906b"/><path d="M36 38Q33 17 60 16Q86 17 84 43L80 69Q60 94 41 70Z" fill="#cfad84" stroke="#171f18" stroke-width="2"/><path d="M35 43Q27 13 57 11Q88 8 86 40L77 30L51 27L40 45Z" fill="#283027"/><path d="M44 49L53 48M67 48L76 49M60 48L57 62L64 63" fill="none" stroke="#343729" stroke-width="2"/><path class="noche-boca" d="M51 71Q61 75 70 70" fill="none" stroke="#563e2b" stroke-width="2"/></g></svg>';
   el.prepend(dibujo);const head=dibujo.querySelector('.noche-cabeza');
   if(asiente)mover(head,[{transform:'rotate(0deg)'},{transform:'translateY(5px) rotate(6deg)',offset:.35},{transform:'none',offset:.7},{transform:'translateY(2px)'},{transform:'none'}],1000,180);
   else mover(dibujo,[{transform:'translateY(3px)'},{transform:'translateY(-2px)'},{transform:'none'}],700,150);
  }
  aparecer(el,80,550);
 }
 function acabados(){
  document.querySelectorAll('.v52-recibe,.v51-ficha,.v30-notas,.v36-relato').forEach(el=>{
   if(vistos.has(el)||!el.getClientRects().length)return;vistos.add(el);
   if(el.matches('.v52-recibe')){
    const demora=document.querySelector('.v31-delib')?2300:0;
    aparecer(el.querySelector('.v52-voz'),demora+450);
    el.querySelectorAll('.v52-cols>div,.v52-efectos').forEach((x,i)=>aparecer(x,demora+700+i*180));
    const barra=el.querySelector('.v52-barra i');if(barra)mover(barra,[{width:'0%'},{width:barra.style.width}],900,demora);
   }else if(el.matches('.v30-notas'))[...el.children].forEach((x,i)=>aparecer(x,i*180));
   else if(el.matches('.v51-ficha'))aparecer(el,0,240);
   else [...el.children].forEach((x,i)=>aparecer(x,i*600,400));
  });
 }
 function revisar(){pendiente=false;animaciones.forEach(a=>{if(!a.effect?.target?.isConnected)a.cancel();});penal();oficina();discurso();capitan();acabados();}
 function agendar(){if(!pendiente){pendiente=true;requestAnimationFrame(revisar);}}
 new MutationObserver(agendar).observe(document.body,{subtree:true,childList:true});
 document.addEventListener('toggle',e=>{if(e.target.matches?.('details'))agendar();},true);
 agendar();
})();

// Lectura breve v55: plegar contexto conservando nodos, acciones y estado del motor.
(function(){
 let pendiente=false,sesion=null;const abiertos=new Map(),marcas=new WeakMap();
 const L=(es,pt,en)=>t3(es,pt,en);
 function plegar(el,key,titulo){
  if(!el||el.parentElement?.classList.contains('noche-detalle'))return;
  const d=document.createElement('details'),s=document.createElement('summary');d.className='noche-detalle';d.dataset.detalle=key;s.textContent=titulo;d.open=abiertos.get(key)||false;
  el.before(d);d.append(s,el);d.addEventListener('toggle',()=>abiertos.set(key,d.open));return d;
 }
 function apoyo(root,selector){
  const items=[...root.querySelectorAll(selector)].filter(e=>!e.closest('.noche-apoyo')&&!e.parentElement.closest('.noche-detalle,.v14-detalle'));
  if(!items.length)return;let pie=root.querySelector(':scope>.noche-apoyo');
  if(!pie){pie=document.createElement('aside');pie.className='noche-apoyo';pie.setAttribute('aria-label',L('Más información','Mais informações','More information'));root.append(pie);}pie.append(...items);
 }
 function varios(root,selector,key,titulo){root.querySelectorAll(selector).forEach((el,i)=>plegar(el,key+'-'+i,titulo));}
 function breve(){
  pendiente=false;if(sesion!==S){sesion=S;abiertos.clear();}
  const root=document.querySelector('main>section.on');if(!root)return;
  varios(root,'.contexto-club','contexto',L('Exigencia del club','Exigência do clube','Club expectations'));
  if(S.pant==='planteo'){
   varios(root,'.v14-plan-cancha','once-plan',L('Ver mi once','Ver meu time','View my XI'));
   const focos=root.querySelector('.v14-focos');
   if(focos&&!root.querySelector('[data-detalle="comparar-focos"]')){
    const filas=[...focos.querySelectorAll('.card>.sub')];
    if(filas.length){const lista=document.createElement('div');filas.forEach(f=>{const p=document.createElement('p'),b=document.createElement('b');b.textContent=f.parentElement.querySelector('small')?.textContent+' · ';p.append(b,f);lista.append(p);});focos.after(lista);plegar(lista,'comparar-focos',L('Comparar rivales','Comparar rivais','Compare opponents'));}
   }
   varios(root,'.v37-equipo','ayudante',L('Informe del ayudante','Relatório do auxiliar','Assistant report'));
   varios(root,'.v37-ritmo','ritmo',L('Modo de juego','Modo de jogo','Game mode'));
   const modo=root.querySelector('.v37-ritmo'),rotulo=modo?.parentElement.querySelector(':scope>summary'),elegido=modo?.querySelector('.card.sel b')?.textContent;
   if(rotulo&&elegido){const texto=L('Modo de juego','Modo de jogo','Game mode')+' · '+elegido;if(rotulo.textContent!==texto)rotulo.textContent=texto;}
   varios(root,'.firma-principios','principios',L('Mi idea de juego','Minha ideia','My playing identity'));
   varios(root,'.v37-corto','entrenar',L('Qué cambia al entrenar','O que muda ao treinar','What training changes'));
  }
  if(['plantel','club'].includes(S.pant)&&root.querySelector('.gestion-editorial')){
   varios(root,'.gestion-banco','banco',L('Banco · elegir un cambio','Banco · escolher uma troca','Bench · make a substitution'));
   varios(root,'.firma-principios','principios',L('Mi idea de juego','Minha ideia','My playing identity'));
  }
  if(S.pant==='ofertas'){
   varios(root,'.v38-hist','historia',L('Cómo llegó esta oferta','Como chegou a proposta','How this offer arrived'));
   varios(root,'.v30-guia','guia',L('Cómo se evalúa · ejemplos','Como se avalia · exemplos','Assessment · examples'));
   varios(root,'.v14-perfil','perfil',L('Tu perfil y compromiso','Seu perfil e compromisso','Your profile and commitment'));
   varios(root,'.v52-voz','voz',L('La devolución del entrevistador','A resposta do entrevistador','Interviewer feedback'));
   varios(root,'.v52-cols','encaje',L('Ventajas y riesgos','Vantagens e riscos','Strengths and risks'));
  }
  if(S.pant==='idea'){
   varios(root,'.v14-adn-panel>ul','razones',L('Por qué encaja','Por que combina','Why it fits'));
   varios(root,'.mom-d','comportamiento',L('Ver comportamiento','Ver comportamento','See behaviour'));
   varios(root,'.modelo-sel>.nota-dato','coordinacion',L('Coordinación del equipo','Coordenação do time','Team coordination'));
  }
  if(S.pant==='planteo')apoyo(root,'.noche-detalle,.v37-intro,.v14-detalle');
  if(['plantel','club'].includes(S.pant)&&root.querySelector('.gestion-editorial'))apoyo(root,':scope>[data-detalle^="contexto"],:scope>.noche-analisis,:scope>.noche-cantera,:scope>[data-detalle^="principios"]');
  if(S.pant==='temporada')jornada(root);
 }
 function jornada(root){
  varios(root,'#v30-ayuda-tk','ayuda-jornada',L('Ayuda de la jornada','Ajuda da rodada','Matchday help'));
  varios(root,'.v20-cab>span','postura',L('Qué cambia','O que muda','What changes'));
  const tabla=root.querySelector('#tkTabla')?.parentElement;if(tabla&&!tabla.matches('.noche-detalle'))plegar(tabla,'tabla',L('Tabla y copas','Tabela e copas','Table and cups'));
  varios(root,'#tkFeed','historial',L('Últimas fechas','Últimas rodadas','Recent rounds'));
  const postura=root.querySelector('#v20-postura');
  if(postura&&!postura.querySelector('.noche-balance-postura')&&typeof POSTURAS!=='undefined'){
   const at=POSTURAS[posturaActual()].at,v=document.createElement('div');v.className='noche-balance-postura';
   const etiqueta=document.createElement('span');etiqueta.textContent=at+' '+L('atacan','atacam','attack')+' · '+(10-at)+' '+L('vigilan','vigiam','cover');
   const puntos=document.createElement('span');puntos.className='noche-reparto';puntos.setAttribute('aria-hidden','true');
   for(let i=0;i<10;i++){const punto=document.createElement('i');punto.className=i<at?'ataca':'vigila';puntos.append(punto);}v.append(etiqueta,puntos);postura.querySelector('.v20-pills')?.after(v);
  }
  const partidos=root.querySelector('#tkPartidos');if(!partidos)return;
  const otros=[...partidos.querySelectorAll(':scope>.tk-p:not(.yo)')];
  if(otros.length){let d=partidos.querySelector('.noche-otros');if(!d){d=document.createElement('details');d.className='noche-detalle noche-otros';const s=document.createElement('summary');s.textContent=L('Otros resultados','Outros resultados','Other results');d.append(s);d.open=abiertos.get('otros')||false;d.addEventListener('toggle',()=>abiertos.set('otros',d.open));partidos.append(d);}d.append(...otros);}
  const yo=partidos.querySelector('.tk-p.yo');if(!yo)return;
  const marcador=yo.querySelector('.tk-mar'),actual=marcador?.textContent||'',antes=marcas.get(yo);marcas.set(yo,actual);
  if(antes&&antes!==actual){
   const a=antes.match(/^(\d+)\s*[-–]\s*(\d+)/),b=actual.match(/^(\d+)\s*[-–]\s*(\d+)/);
   if(a&&b){const delta=[+b[1]-a[1],+b[2]-a[2]],lado=delta[0]===1&&delta[1]===0?0:delta[1]===1&&delta[0]===0?1:-1;
    if(lado>=0){yo.querySelector('.noche-gol-jornada')?.remove();const aviso=document.createElement('p');aviso.className='noche-gol-jornada';aviso.setAttribute('role','status');aviso.textContent=L('¡Gol!','Gol!','Goal!')+' · '+(yo.querySelectorAll('.tk-eq')[lado]?.textContent.trim()||'');yo.append(aviso);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)aviso.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:350});setTimeout(()=>aviso.remove(),1800);}
   }
  }
 }
 function agendar(){if(!pendiente){pendiente=true;requestAnimationFrame(breve);}}
 document.querySelector('main').addEventListener('click',agendar);
 new MutationObserver(agendar).observe(document.querySelector('main'),{childList:true,subtree:true,characterData:true});
 agendar();
})();



/* Prensa por país: identidad visual local, sin alterar sucesos ni decisiones. */
(function prensaNocturna(){
 'use strict';
 const medios={
  chiringuito:{n:'El Chiringuito',f:'chiringuito.webp',tipo:'tv'},
  f90:{n:'ESPN F90',f:'f90.webp',tipo:'tv'},
  espectador:{n:'El Espectador Deportes',f:'espectador.webp',tipo:'radio'},
  marca:{n:'MARCA',f:'marca.svg',tipo:'diario'},
  as:{n:'AS',f:'as.svg',tipo:'diario'},
  pais:{n:'El País',f:'el-pais.svg',tipo:'diario'},
  observador:{n:'El Observador',f:'observador.webp',tipo:'diario'},
  donos:{n:'Os Donos da Bola',f:'donos.webp',tipo:'tv'},
  lance:{n:'Lance!',f:'lance.webp',tipo:'diario'},
  talksport:{n:'talkSPORT',f:'talksport.webp',tipo:'radio'},
  sun:{n:'The Sun',f:'sun.webp',tipo:'diario'},
  times:{n:'The Times',f:'times.webp',tipo:'diario'},
  skysport24:{n:'Sky Sport 24',f:'skysport24.webp',tipo:'tv'},
  gazzetta:{n:'La Gazzetta dello Sport',f:'gazzetta.webp',tipo:'diario',fondo:'claro'},
  corriere:{n:'Corriere dello Sport',f:'corriere.webp',tipo:'diario',fondo:'claro'},
  // Marca de la emisora + nombre del programa; ver FUENTES-INTERNACIONALES.md.
  doppelpass:{n:'Doppelpass',f:'doppelpass.webp',tipo:'tv',fondo:'claro',logo:'SPORT1'},
  kicker:{n:'Kicker',f:'kicker.webp',tipo:'diario'},
  bild:{n:'Bild',f:'bild.webp',tipo:'diario'},
  equipesoir:{n:"L'Équipe du Soir",f:'equipe.webp',tipo:'tv',logo:"L'Équipe"},
  equipe:{n:"L'Équipe",f:'equipe.webp',tipo:'diario'},
  espnfc:{n:'ESPN FC',f:'espnfc.webp',tipo:'tv'},
  athletic:{n:'The Athletic',f:'athletic.webp',tipo:'digital'},
  thmanyah:{n:'Thmanyah',f:'thmanyah.webp',tipo:'tv',fondo:'claro'},
  riyadiyah:{n:'Arriyadiyah',f:'riyadiyah.webp',tipo:'diario'}

 };
 const paises={España:{aire:'chiringuito',diarios:['marca','as']},Argentina:{aire:'f90',diarios:[]},Uruguay:{aire:'espectador',diarios:['pais','observador']},
  Brasil:{aire:'donos',diarios:['lance']},Inglaterra:{aire:'talksport',diarios:['sun','times']},Italia:{aire:'skysport24',diarios:['gazzetta','corriere']},
  Alemania:{aire:'doppelpass',diarios:['kicker','bild']},Francia:{aire:'equipesoir',diarios:['equipe']},'Estados Unidos':{aire:'espnfc',diarios:['athletic']},
  'Arabia Saudita':{aire:'thmanyah',diarios:['riyadiyah']}};
 const L=(es,pt,en)=>typeof t3==='function'?t3(es,pt,en):es;
 function cabecera(id,contexto){
  const m=medios[id],el=document.createElement('header');el.className='noche-medio';el.dataset.medio=id;
  const img=document.createElement('img');img.src='assets/v32/medios/'+m.f;img.alt=m.logo||m.n;img.width=148;img.height=54;if(m.fondo)img.dataset.fondo=m.fondo;
  img.addEventListener('error',()=>{img.hidden=true;el.classList.add('sin-logo')},{once:true});
  const texto=document.createElement('div'),nombre=document.createElement('b'),bajada=document.createElement('span');nombre.textContent=m.n;bajada.textContent=contexto;texto.append(nombre,bajada);
  const ficcion=document.createElement('small');ficcion.textContent=L('Ficción de la partida','Ficção da partida','In-game fiction');el.append(img,texto,ficcion);return el;
 }
 function diario(p){const lista=p.diarios;return lista.length?lista[Math.max(0,(Number(S.temporada)||1)-1)%lista.length]:null;}
 function contexto(){return (S.club.n||'')+' · '+L('Temporada','Temporada','Season')+' '+(S.temporada||1);}
 function aplicar(){
  pendiente=false;if(typeof S==='undefined'||!S.club)return;const p=paises[S.club.p];if(!p)return;
  const tension=document.querySelector('#v28-cuerpo');
  if(tension&&!tension.dataset.nochePrensa){
   const boton=tension.querySelector('button[onclick*="decidirTension"]'),tipo=boton?.getAttribute('onclick')?.match(/decidirTension\('([^']+)'/)?.[1];
   if(tipo==='periodista'||tipo==='criticas'){
    const id=tipo==='criticas'?(diario(p)||p.aire):p.aire;
    tension.dataset.nochePrensa=medios[id].tipo;tension.closest('.v16-panel')?.classList.add('noche-prensa-panel');
    tension.prepend(cabecera(id,contexto()));
    const escena=document.createElement('div');escena.className='noche-prensa-escena';escena.setAttribute('aria-hidden','true');
    if(medios[id].tipo==='radio')for(let i=0;i<35;i++){const barra=document.createElement('i');barra.style.setProperty('--onda',String(15+(i*37%67)));barra.style.setProperty('--retardo',(-i*.09)+'s');escena.append(barra);}
    tension.querySelector('.noche-medio').after(escena);
    // La tira duplicaba el relato y demoraba las opciones. El resultado sigue siendo el original.
    const h=tension.querySelector('h2');if(h){h.classList.add('noche-prensa-titular');if(medios[id].tipo==='tv'){escena.removeAttribute('aria-hidden');escena.append(h);}}
   }
  }
  const sala=document.querySelector('#s-prensa');
  if(sala?.querySelector('.v14-prensa-escena')&&!sala.querySelector('.noche-medio'))sala.querySelector('.v14-prensa-escena').after(cabecera(p.aire,L('Pregunta de la prensa','Pergunta da imprensa','Press question')+' · '+S.club.n));
  document.querySelectorAll('.diario-masthead').forEach(m=>{
   const id=diario(p);if(!id||m.dataset.nocheMedio===id)return;
   m.dataset.nocheMedio=id;const nombre=m.querySelector(':scope>strong');if(nombre)nombre.hidden=true;
   m.querySelector('.noche-medio')?.remove();m.prepend(cabecera(id,contexto()));
  });
 }
 let pendiente=false;function agendar(){if(!pendiente){pendiente=true;requestAnimationFrame(aplicar);}}
 new MutationObserver(agendar).observe(document.body,{childList:true,subtree:true});agendar();
})();
