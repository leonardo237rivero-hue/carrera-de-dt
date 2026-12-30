// v10: núcleo completo offline; un script ausente nunca recibe HTML.
const VERSION='cdt-v73-39-0';
const NUCLEO=['./','index.html','manifest.webmanifest','css/estilos.css','css/direccion.css',
 'js/tactica.js','js/decisiones.js','js/datos.js','js/planteles.js','js/i18n/core.js','js/i18n/textos.js','js/i18n/datos-i18n.js','js/i18n/pool-pt.js','js/i18n/pool-en.js','js/i18n/pool-extra.js','js/i18n/aplicar.js',
 'js/nucleo.js','js/cancha.js','js/ui.js','js/club.js','js/momentos.js','js/zonas.js','js/temporada.js','js/seleccion.js','js/idea.js','js/vivo.js','js/vestuario.js','js/juego.js','js/ciclo.js','js/comunicacion.js','js/direccion.js','js/interiores.js','css/interiores.css','css/cine.css','js/cine.js','js/recorrido.js','js/charlas.js','js/oficio.js','js/ajustes.js','js/v14.js','js/v14b.js','css/v14.css','css/edicion.css','js/edicion.js','js/atmosfera.js','js/sonido.js','js/v16.js','js/v17.js','js/v18.js','js/v19.js','js/v20.js','js/v21.js','js/v21b.js','js/v22.js','js/v23.js','js/v23b.js','js/v24.js','js/v24b.js','js/v25.js','js/textos-leo.js','js/v26.js','js/v27.js','js/v28.js','js/v29.js','js/puestos.js','js/v30.js','js/v31.js','js/v32.js','css/v16.css','css/atmosfera.css','assets/cine/acceso.webp','assets/cine/tribuna.webp','assets/cine/vestuario.webp','assets/cine/prensa.webp','assets/interiores/entrenador.webp'];

// HTML y precaché deben pedir exactamente la misma revisión de JS/CSS.
// Evita mezclar el HTML nuevo con archivos aún frescos de la caché HTTP anterior.
const ARTE_V14=["sala.jpg","practica.jpg","diario.jpg","llamada.jpg","dt-joven.jpg","dt-medio.jpg","dt-maduro.jpg","dt-veterano.jpg","sala-grande.jpg","practica-ronda.jpg","prensa.jpg","vestuario-plantel.jpg","cierre-vestuario.jpg","festejo.jpg","revelacion.jpg"].map(n=>'assets/v14/'+n);
const ARTE_V15=['penarol','nacional','boca','river','racing','noche-europea'].map(n=>'assets/v15/'+n+'.jpg').concat(['assets/audio/tribuna-cantos.mp3','assets/audio/tribuna-gol.mp3']);
const ARTE_V151=['penarol','nacional','barcelona','penarol-cantera','nacional-cantera','barcelona-cantera'].map(n=>'assets/v15.1/'+n+'.jpg');
const CLUBES_ARTE=[
 'al-ahli','al-ettifaq','al-hilal','al-ittihad','al-nassr','al-shabab','argentinos-juniors',
 'arsenal','aston-villa','atalanta','athletic-club','atlanta-united','atletico-de-madrid','atletico-mineiro',
 'bahia','barcelona','bayer-leverkusen','bayern-munchen','boca-juniors','borussia-dortmund','boston-river',
 'botafogo','cerro-largo','cerro','chelsea','columbus-crew','corinthians','cruzeiro',
 'danubio','defensor-sporting','eintracht-frankfurt','estudiantes','fiorentina','flamengo','fluminense',
 'gremio','huracan','independiente','inter-miami','inter','internacional','juventus',
 'la-galaxy','lafc','lanus','lazio','lille','liverpool-fc','liverpool',
 'lyon','manchester-city','manchester-united','marsella','milan','monaco','montevideo-wanderers',
 'nacional','napoli','newcastle','newell-s-old-boys','niza','palmeiras','paris-saint-germain',
 'penarol','platense','plaza-colonia','progreso','racing-club','racing-de-montevideo','rampla-juniors',
 'rb-leipzig','real-betis','real-madrid','real-sociedad','river-plate-de-montevideo','river-plate','roma',
 'rosario-central','san-lorenzo','sao-paulo','seattle-sounders','sevilla','stuttgart','talleres',
 'tottenham','valencia','vasco-da-gama','velez-sarsfield','villarreal'
];
const ARTE_V161=["boca-juniors","river-plate","flamengo","corinthians","real-madrid","liverpool-fc","manchester-united","milan","juventus","bayern-munchen","borussia-dortmund","paris-saint-germain","marsella","inter-miami","la-galaxy","al-hilal","al-nassr"].flatMap(n=>['assets/v16.1/'+n+'.jpg','assets/v16.1/'+n+'-cantera.jpg']);
const BANCO_Y_PREDIO=['chica','grande'].flatMap(tam=>
 ['inicio-tunel','inicio-tunel-vertical','pasto','tecnico','banco','lluvia','ayudante-banco','encuentro-predio','encuentro-ronda'].map(n=>'assets/escenario/'+tam+'/'+n+'.webp'))
 .concat(['ciudad','charla-tecnico','charla-grupo','charla-replica','charla-grupo-tela','charla-replica-tela'].map(n=>'assets/escenario/aromos/'+n+'.webp'));
// Versión liviana de los interiores y efectos para la primera visita sin red.
// Las láminas grandes quedan guardadas a medida que se usan.
const ESCENAS_25D=[
 'voz-entrevista','voz-presentacion','voz-arenga',
 'ayudante-cuaderno','ayudante-lapiz',
 'bernabeu','cafe','carpeta','cielo','contraplano',
 'contrato','despacho-barrio','despacho-grande','dirigente','dt-compite',
 'dt-explica','flash','folio','fuego','grito',
 'humo','inicio-edades','inicio-memorias','inicio-vestuario','magnetica',
 'mesa-bernabeu','mesa-dt','mesa-respuesta','mesa-vertical','mesa',
 'papeles','pizarrita','directiva-boca','directiva-river','directiva-barcelona','directiva-penarol',
 'presidencia','presidente','radio',
 'sala','tablero','taza','ventana','vidrio'
].map(n=>'assets/escenario/chica/'+n+'.webp').concat(
 'assets/escenario/grande/tela-voz-arenga.webp','assets/escenario/grande/tela-voz-presentacion.webp',
 'assets/escenario/grande/tela-gestos-arenga.webp','assets/escenario/grande/tela-gestos-presentacion.webp',
 'assets/escenario/grande/bombonera-banco.webp','assets/escenario/grande/casa-boca.webp','assets/escenario/grande/casa-river.webp','assets/escenario/grande/casa-madrid.webp','assets/escenario/grande/casa-barcelona.webp','assets/escenario/grande/casa-nacional.webp','assets/escenario/grande/casa-rampla.webp',
 'assets/escenario/grande/gestos-entrevista.webp','assets/escenario/grande/gestos-presentacion.webp','assets/escenario/grande/gestos-arenga.webp',
 'assets/escenario/grande/voz-entrevista.webp','assets/escenario/grande/voz-presentacion.webp','assets/escenario/grande/voz-arenga.webp',
 'assets/v30/entrenamiento.jpg','assets/v31/ciudad-deportiva-media.jpg',
 'assets/v31/oficina-media.jpg','assets/v31/estadio-medio.jpg','assets/v31/estadio-chico.jpg');
const ROSTROS=['aguerre','britos','cabrera','hernandez','olivera','pezzella']
 .concat([1,2,3,4,5,6].flatMap(i=>['joven','adulto','veterano'].map(edad=>'base-'+i+'-'+edad)))
 .map(n=>'assets/escenario/rostros/'+n+'.webp');
// El juego usa los escudos 2D; modelos y renders anteriores quedan archivados fuera del precache.
const PRECACHE=NUCLEO.concat('assets/escenario/grande/actuar-8.webp','assets/escenario/grande/actuar-9.webp','assets/escenario/grande/actuar-7.webp',...Array.from({length:7},(_,i)=>'assets/escenario/grande/actuar-'+i+'.webp'),'assets/escenario/grande/gestos-prensa.webp','js/v75-portada.js','css/v75-portada.css','js/v75-edades.js','css/v75-edades.css','js/v75-gol.js','css/v75-gol.css','js/v75-entrada.js','css/v75-entrada.css','js/v75-presentacion.js','css/v75-presentacion.css','js/v75-descanso.js','css/v75-descanso.css','js/v75-trailer.js','css/v75-trailer.css','js/fichas.js','js/planilla.js','js/vivo-gestos.js','js/edicion-ficticia.js','js/jugada-disenada.js','js/telemetria.js','assets/escenario/kling/entretiempo/descanso.webp','assets/escenario/kling/presentacion/plantel.webp','assets/escenario/kling/estadio/penarol.webp','assets/escenario/kling/banco/grande/tecnico.webp','assets/escenario/kling/banco/grande/tecnico-maduro.webp','assets/escenario/kling/banco/grande/tecnico-veterano.webp','assets/escenario/kling/banco/grande/grito.webp','assets/escenario/kling/banco/grande/grito-maduro.webp','assets/escenario/kling/banco/grande/grito-veterano.webp','assets/escenario/kling/banco/chica/tecnico.webp','assets/escenario/kling/banco/chica/tecnico-maduro.webp','assets/escenario/kling/banco/chica/tecnico-veterano.webp','assets/escenario/kling/banco/chica/grito.webp','assets/escenario/kling/banco/chica/grito-maduro.webp','assets/escenario/kling/banco/chica/grito-veterano.webp','assets/escenario/kling/inicio/nombre.webp','assets/escenario/kling/inicio/profesional.webp','assets/escenario/kling/inicio/amateur.webp','assets/escenario/kling/inicio/estudio.webp','assets/escenario/kling/inicio/tunel.webp','assets/escenario/kling/inicio/libreta.webp','assets/escenario/kling/inicio/ficha-joven.webp','assets/escenario/kling/inicio/ficha-medio.webp','assets/escenario/kling/inicio/ficha-maduro.webp','assets/escenario/kling/inicio/ficha-veterano.webp','assets/escenario/kling/edades/lluvia-joven.webp','assets/escenario/kling/edades/lluvia-medio.webp','assets/escenario/kling/edades/lluvia-maduro.webp','assets/escenario/kling/edades/lluvia-veterano.webp','assets/escenario/kling/portada/final.jpg','js/portada-noche.js','css/portada-noche.css','js/recorrido-noche.js','css/recorrido-noche.css','js/escenario-25d.js','css/escenario-25d.css','assets/escenario/chica/idea-mirada.webp','assets/escenario/chica/idea-cuaderno.webp','assets/escenario/grande/idea-mirada.webp','assets/escenario/grande/idea-cuaderno.webp','assets/escenario/letras/Barlow-Regular.ttf','assets/escenario/letras/Barlow-Medium.ttf','assets/escenario/letras/newsreader.ttf','assets/escenario/letras/archivo.ttf','assets/escenario/letras/archivo600.ttf','js/v33.js','js/v34.js','js/v35.js','js/v36.js','js/v37.js','js/v38.js','js/v40.js','js/v41.js','js/v42.js','js/v43.js','js/v44.js','js/v46.js','js/v48.js','js/v49.js','js/v51.js','js/v52.js','js/v53.js','js/v56.js','js/v58.js','js/v59.js','js/v61.js','js/v62.js','js/v63.js','js/v64.js','js/v65.js','js/v66.js','js/v67.js','js/v68.js','js/v69.js','js/v70.js','js/v72.js','js/v73.js','js/sentido.js','assets/v32/portada-noche.jpg','assets/v32/cesped-corto-a.webp','assets/v32/historieta-tensiones.webp','assets/v32/medios/as.svg','assets/v32/medios/marca.svg','assets/v32/medios/el-pais.svg','assets/v32/medios/chiringuito.webp','assets/v32/medios/f90.webp','assets/v32/medios/espectador.webp','assets/v32/medios/observador.webp','assets/v32/medios/athletic.webp','assets/v32/medios/bild.webp','assets/v32/medios/corriere.webp','assets/v32/medios/donos.webp','assets/v32/medios/doppelpass.webp','assets/v32/medios/equipe.webp','assets/v32/medios/espnfc.webp','assets/v32/medios/gazzetta.webp','assets/v32/medios/kicker.webp','assets/v32/medios/lance.webp','assets/v32/medios/riyadiyah.webp','assets/v32/medios/skysport24.webp','assets/v32/medios/ssc.webp','assets/v32/medios/thmanyah.webp','assets/v32/medios/sun.webp','assets/v32/medios/talksport.webp','assets/v32/medios/times.webp','assets/v30/ofertas.jpg','assets/v30/entrevista-grande.jpg','assets/v31/firma-contrato.jpg','assets/v31/llegada-plantel.jpg').map(p=>/\.(js|css)$/.test(p)?p+'?v=73.39.0':p).concat('js/salida-limpia/pases.js','js/salida-limpia/rival.js','js/salida-limpia/motor.js',ESCENAS_25D,BANCO_Y_PREDIO,ROSTROS,ARTE_V14,ARTE_V15,ARTE_V151,ARTE_V161,CLUBES_ARTE.map(n=>'escudos/'+n+'.png'));
// v73.12: al instalar entra sólo el código (más lo que ya estaba guardado de la versión anterior).
// El arte se completa después, de a dos archivos y sin competir con la partida, cuando la página avisa.
const ES_ARTE=u=>/(^|\/)(assets|escudos)\//.test(u);
const CODIGO=PRECACHE.filter(u=>!ES_ARTE(u));
async function heredar(c){
 for(const k of await caches.keys()){
  if(!k.startsWith('cdt-')||k===VERSION)continue;
  const vieja=await caches.open(k);
  for(const r of await vieja.keys()){
   if(!ES_ARTE(new URL(r.url).pathname)||await c.match(r))continue;
   const copia=await vieja.match(r);if(copia)await c.put(r,copia);
  }
 }
}
let completando=null;
async function completar(){
 const c=await caches.open(VERSION),faltan=PRECACHE.filter(ES_ARTE);
 const tanda=async()=>{while(faltan.length){const u=faltan.shift();try{if(!await c.match(u)){const r=await fetch(u,{priority:'low'});if(r.ok)await c.put(u,r);}}catch(e){return;}}};
 await Promise.all([tanda(),tanda()]);
}
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(async c=>{await c.addAll(CODIGO);await heredar(c).catch(()=>{});}).then(()=>self.skipWaiting())));
self.addEventListener('message',e=>{if(e.data==='completar')e.waitUntil(completando||(completando=completar().finally(()=>{completando=null;})));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('cdt-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
 const url=new URL(req.url);
 // v75: los videos piden por tramos (Range); van directo a la red, sin pasar por la caché.
 if(url.pathname.endsWith('.mp4'))return;
 // v72: el arte, el audio, los escudos y los archivos con ?v= salen de la caché al
 // instante y se renuevan en segundo plano. El resto sigue pidiendo red primero.
 const fijo=req.mode!=='navigate'&&(/\/(assets|escudos)\//.test(url.pathname)||url.searchParams.has('v'));
 if(fijo){
  e.respondWith(caches.open(VERSION).then(async c=>{
   const guardado=await c.match(req);
   const red=fetch(req).then(res=>{if(res.ok)c.put(req,res.clone());return res;});
   if(guardado){e.waitUntil(red.catch(()=>{}));return guardado;}
   return red.catch(async()=>{
    if(url.pathname.includes('/assets/escenario/grande/')){
     const chica=await caches.match(req.url.replace('/assets/escenario/grande/','/assets/escenario/chica/'));
     if(chica)return chica;
    }
    return (await caches.match(req))||new Response('',{status:503,statusText:'Offline resource unavailable'});
   });
  }));
  return;
 }
 e.respondWith(fetch(req).then(res=>{if(res.ok){const copia=res.clone();e.waitUntil(caches.open(VERSION).then(c=>c.put(req,copia)));}return res;}).catch(async()=>{
  const r=await caches.match(req);if(r)return r;
  if(req.mode==='navigate')return caches.match('index.html');
  return new Response('',{status:503,statusText:'Offline resource unavailable'});
 }));
});
