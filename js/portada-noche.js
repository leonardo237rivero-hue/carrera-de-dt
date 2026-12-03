// Dirección aprobada: Noche de copa. Conserva el inicio y los guardados existentes.
(function(){
 const anterior=portada;
 portada=function(){
  anterior();
  const root=document.getElementById('s-portada'),g=leerGuardado();
  root.innerHTML=`<div class="noche-portada">
   <div class="noche-contenido"><header class="noche-marca"><h1>CARRERA DE DT</h1><p>${t3('Una historia por construir','Uma história por construir','A story yet to be written')}</p></header>
   <nav class="noche-menu" aria-label="${t3('Menú principal','Menu principal','Main menu')}">
    <button class="${g?'':'elegido'}" onclick="identidad()">${t3('Nueva carrera','Nova carreira','New career')}</button>
    <button class="${g?'elegido':''}" onclick="continuarGuardado()" ${g?'':'disabled'}>${t3('Continuar','Continuar','Continue')}${g?`<small>${escapeHTML(g.estado.club.n)} · ${t3('Temporada','Temporada','Season')} ${g.estado.temporada||1}</small>`:''}</button>
    <button onclick="abrirDuelo()">${T('duelo')}</button>
   </nav></div>
   <footer class="noche-pie"><details class="noche-ajustes"><summary>${t3('Ajustes','Ajustes','Settings')}</summary><div class="noche-panel"><p>${t3('Idioma','Idioma','Language')}</p><div class="idiomas">${IDIOMAS.map(x=>`<button class="lang ${IDIOMA===x.id?'on':''}" onclick="cambiarIdioma('${x.id}')" aria-pressed="${IDIOMA===x.id}">${x.n}</button>`).join('')}</div><div id="noche-audio"></div></div></details><button data-audio-activar onclick="activarAudio()" aria-pressed="false"></button><span class="noche-capitulo">${t3('Tu próximo capítulo','Seu próximo capítulo','Your next chapter')}</span></footer>
  </div>`;
  instalarAudioUI(root.querySelector('#noche-audio'));
  const menu=root.querySelector('.noche-menu');
  menu.addEventListener('focusin',e=>seleccionar(e.target));
  menu.addEventListener('pointerover',e=>seleccionar(e.target.closest('button')));
  function seleccionar(b){if(!b||b.disabled||b.tagName!=='BUTTON')return;menu.querySelectorAll('button').forEach(x=>x.classList.toggle('elegido',x===b));}
  root.querySelector('.noche-ajustes').addEventListener('keydown',e=>{if(e.key==='Escape'){e.currentTarget.open=false;e.currentTarget.querySelector('summary').focus();}});
 };
})();
