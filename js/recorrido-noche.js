// Recorrido visual en revisión. No modifica resultados, probabilidades ni guardados.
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
   svg.insertAdjacentHTML('afterbegin',`<defs><pattern id="${id}" width="202" height="640" patternUnits="userSpaceOnUse" x="20" y="20"><rect width="202" height="640" fill="#17452c"/><rect width="101" height="640" fill="#245938"/></pattern><radialGradient id="${id}-luz" cx="75%" cy="0%" r="95%"><stop stop-color="#dce9c0" stop-opacity=".21"/><stop offset=".6" stop-color="#121f13" stop-opacity=".08"/><stop offset="1" stop-color="#020b06" stop-opacity=".45"/></radialGradient></defs><rect class="noche-terreno" x="20" y="20" width="1010" height="640" style="fill:url(#${id})"/><rect class="noche-luz-campo" x="20" y="20" width="1010" height="640" style="fill:url(#${id}-luz)"/>`);
   // Textura nativa, determinista: no consume el azar de la partida ni carga otra imagen.
   let briznas='',rocio='';
   for(let i=0;i<380;i++){
    const x=(i*73.37)%256,y=(i*127.63)%256,l=1.4+(i%7)*.45;
    briznas+=`M${x.toFixed(1)} ${y.toFixed(1)}l${((i%3-1)*.7).toFixed(1)} -${l.toFixed(1)} `;
    if(i%19===0)rocio+=`M${x.toFixed(1)} ${y.toFixed(1)}l.5 -.8 `;
   }
   svg.querySelector('defs').insertAdjacentHTML('beforeend',`<filter id="${id}-grano" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".65 .25" numOctaves="3" seed="17"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".10"/></feComponentTransfer><feBlend in="SourceGraphic" mode="soft-light"/></filter><pattern id="${id}-hierba" width="256" height="256" patternUnits="userSpaceOnUse"><path d="${briznas}" stroke="#b9d49b" stroke-opacity=".15" stroke-width=".65" fill="none"/><path d="${rocio}" stroke="#f0f4d8" stroke-opacity=".4" stroke-width=".8" stroke-linecap="round"/></pattern><radialGradient id="${id}-humedad" cx="72%" cy="8%" r="90%"><stop stop-color="#e2f0cb" stop-opacity=".14"/><stop offset=".25" stop-color="#b9d1b6" stop-opacity=".08"/><stop offset=".75" stop-color="#142e20" stop-opacity="0"/></radialGradient><radialGradient id="${id}-ficha" cx="30%" cy="22%" r="85%"><stop stop-color="#fff" stop-opacity=".75"/><stop offset=".34" stop-color="#fff" stop-opacity=".12"/><stop offset=".68" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".48"/></radialGradient>`);
   const terreno=svg.querySelector('.noche-terreno');terreno.setAttribute('filter',`url(#${id}-grano)`);
   svg.querySelector('.noche-luz-campo').insertAdjacentHTML('afterend',`<rect class="noche-hierba" x="20" y="20" width="1010" height="640" style="fill:url(#${id}-hierba)"/><rect class="noche-humedad" x="20" y="20" width="1010" height="640" style="fill:url(#${id}-humedad)"/>`);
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
    if(clave&&nivelVisual(candidata)<3)foto='assets/v14/sala.jpg';
   }
  }else if(pant==='club'&&root.querySelector('.v14-escena.practica')){escena='vestuario';foto=S.division<3?'assets/v31/llegada-plantel.jpg':'assets/v14/vestuario-plantel.jpg';llegadaPlantel(root);}
  else if(pant==='plantel'){
   escena='plantel';foto=S.club?lugar(S.club,true):'assets/v30/entrenamiento.jpg';
   marcarPuestos(root);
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
  if(S.pant!=='plantel')return selectorAnterior.apply(this,arguments);
  const root=document.getElementById('s-plantel');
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
  root.querySelector('.gestion-banco').prepend(panel);panel.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
 };
 const bancoAnterior=elegirBanco;
 elegirBanco=function(i){if(S.pant==='plantel'&&tmp.selBanco===window.__banco?.[i]){cancelarCambioOnce();return;}return bancoAnterior.apply(this,arguments);};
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
  if(discurso&&tmp.pres?.paso===2&&!vistos.has(discurso)){vistos.add(discurso);revelar(discurso,t3('El vestuario reacciona…','O grupo reage…','The squad reacts…'));entrada(document.querySelector('#s-club h2'));}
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
