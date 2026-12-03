// Recorrido visual en revisión. No modifica resultados, probabilidades ni guardados.
(function(){
 let pendiente=false;
 function lugar(club,juveniles){
  if(LUGARES_CLUB[club.n])return juveniles?arteCantera(club):arteCancha(club,3);
  if(juveniles)return club.niv>=4?'assets/v30/entrenamiento.jpg':club.niv===3?'assets/v31/ciudad-deportiva-media.jpg':'assets/v31/cantera-chica.jpg';
  return (CANCHAS_ARTE[club.n]||club.niv>=4)?arteCancha(club,3):club.niv===3?'assets/v31/estadio-medio.jpg':'assets/v31/estadio-chico.jpg';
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
  }else if(pant==='ofertas'){
   const lista=root.querySelector('.v14-vacantes');
   if(lista){
    escena='ofertas';
    const tarjetas=[...lista.querySelectorAll(':scope>.v14-vacante')];
    let indice=Math.min(Number(root.dataset.ofertaNoche)||0,tarjetas.length-1);
    const club=S.ofertas?.[indice]?.club;
    foto=club?lugar(club,S.ofertas[indice].div<3):'assets/v30/ofertas.jpg';
    tarjetas.forEach((t,i)=>{t.hidden=i!==indice;t.classList.toggle('oferta-actual',i===indice);});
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
    foto=escena==='firma'?'assets/v31/firma-contrato.jpg':candidata?.niv>=4?'assets/v30/entrevista-grande.jpg':'assets/v14/sala.jpg';
   }
  }else if(pant==='club'&&root.querySelector('.v14-escena.practica')){escena='vestuario';foto=S.division<3?'assets/v31/llegada-plantel.jpg':'assets/v14/vestuario-plantel.jpg';}
  else if(pant==='plantel'){
   escena='plantel';foto=S.club?lugar(S.club,true):'assets/v30/entrenamiento.jpg';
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
  root.dataset.escenaNoche=escena;
  if(foto)root.style.setProperty('--foto-noche',`url("${new URL(foto,document.baseURI).href}")`);else root.style.removeProperty('--foto-noche');
  document.body.classList.toggle('noche-inmersiva',!!escena);
 }
 function programar(){if(pendiente)return;pendiente=true;requestAnimationFrame(actualizar);}
 // Los marcadores en vivo no cambian esta presentación. Evitar trabajo por cada tick.
 new MutationObserver(()=>{if(S.pant!=='partido'&&S.pant!=='temporada')programar();}).observe(document.querySelector('main'),{childList:true,subtree:true});
 const anterior=ir;ir=function(){const r=anterior.apply(this,arguments);programar();return r;};
 window.actualizarRecorridoNoche=actualizar;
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
