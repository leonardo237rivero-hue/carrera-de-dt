// v73: libertad de puestos y ayuda al debut (playtest 20/12).
// AYUDA AL DEBUT: medido con 200 partidos por nivel (primeras 5 fechas), un club de
// nivel 1 en Primera perdía el 62 % y recibía goleadas (3+) en el 23 %. Con la ayuda
// activada (por defecto, se apaga en Ajustes) el equipo propio rinde +10 % (nivel 1)
// o +2 % (nivel 2; +4 % en formativas) la primera temporada y la mitad la segunda. No consume azar.
// Se puede poner a cualquier jugador
// disponible en cualquier puesto. Si no es su posición, el juego avisa cuánto rinde
// menos y pide confirmar con «Probar igual» o «Volver». El motor ya aplicaba la
// penalidad (AJUSTE_ENC: −4 si es un puesto parecido, −10 si no tiene nada que ver);
// solo la interfaz lo impedía. Lesionados y suspendidos siguen sin poder entrar.
(function(){
 if(typeof reemplazar!=='function'||typeof encaje!=='function')return;
 const W=typeof window!=='undefined'?window:globalThis;
 const pen=(j,rol)=>AJUSTE_ENC[encaje(j,rol)]||0;
 W.penalidadPuesto=globalThis.penalidadPuesto=pen;
 const L=(es,pt,en)=>t3(es,pt,en);

 // Cambio forzado: misma lógica que js/edicion.js, sin el bloqueo por puesto.
 W.reemplazarFueraDePuesto=globalThis.reemplazarFueraDePuesto=function(i){
   const entra=tmp.selBanco,once=W.__once,slot=once?.[i];
   if(!entra||!slot||!disponible(entra)||!S.plantel.includes(entra))return false;
   const puestos=once.map(o=>o.jug.nom);puestos[i]=entra.nom;
   const f=W.__formacionGestion||tmp.cambio?.f||S.formacion||S.sistemaPref;
   S.onceFijado={club:S.club.n,f,puestos};S.fijos=puestos.map(n=>S.plantel.find(j=>j.nom===n)).filter(Boolean);
   const sale=slot.jug;
   if(typeof cerrarSelectorOnce==='function')cerrarSelectorOnce();else tmp.selBanco=null;
   tmp.vistaJugador=entra;
   tmp.ultimoCambio={entra:entra.nom,sale:sale.nom,rol:slot.rol,fuera:true};
   if(window[W.__rep])window[W.__rep]();
   return true;
 };

 function confirmar(entra,slot,seguir){
   const viejo=document.getElementById('v73-fuera');if(viejo){viejo.close?.();viejo.remove();}
   const rol=tRol(slot.rol),n=pen(entra,slot.rol),antes=efectivo(entra),despues=Math.max(28,antes-n);const sabido=W.puestoConocido?.(entra,slot.rol);
   const d=document.createElement('dialog');d.id='v73-fuera';d.className='selector-once v73-fuera';
   d.setAttribute('aria-labelledby','v73-titulo');
   d.innerHTML=`<p class="etq">${L('FUERA DE PUESTO','FORA DE POSIÇÃO','OUT OF POSITION')}</p>
    <h2 id="v73-titulo">${L(`¿${escapeHTML(entra.nom)} de ${rol}?`,`${escapeHTML(entra.nom)} de ${rol}?`,`${escapeHTML(entra.nom)} as ${rol}?`)}</h2>
    <p>${sabido?L(`Juega de ${escapeHTML(posTxt(entra))}.`,`Joga de ${escapeHTML(posTxt(entra))}.`,`Plays as ${escapeHTML(posTxt(entra))}.`):L(`Juega de ${escapeHTML(posTxt(entra))}. En principio rinde ${n} menos: de ${antes} a ${despues}.`,
      `Joga de ${escapeHTML(posTxt(entra))}. Nessa posição rende ${n} a menos: de ${antes} para ${despues}.`,
      `Plays as ${escapeHTML(posTxt(entra))}. In this role he loses ${n}: from ${antes} to ${despues}.`)}</p>
    <p class="v73-nota">${W.textoFueraV73?.(entra,slot.rol)||W.corazonadaPuesto?.(entra,slot.rol)||((ROL[slot.rol]?.g==='POR')!==(entra.g==='POR')?L('El arco no se improvisa: acá no hay sorpresa.','O gol não se improvisa: aqui não há surpresa.','You can’t improvise in goal: no surprise here.'):null)||L('Nadie sabe cómo rinde ahí hasta que juega. Puede costar… o podés descubrir un puesto nuevo.','Ninguém sabe como rende ali até jogar. Pode custar… ou você descobre uma posição nova.','Nobody knows how he does there until he plays. It may cost… or you may discover a new role.')}</p>
    <div class="v73-acciones"><button class="btn sec" data-v73="volver">${L('Volver','Voltar','Back')}</button>
    <button class="btn" data-v73="probar">${L('Probar igual','Testar assim','Try anyway')}</button></div>`;
   d.addEventListener('click',e=>{
     const a=e.target.closest('[data-v73]')?.dataset.v73;if(!a)return;
     d.close();d.remove();if(a==='probar')seguir();
   });
   d.addEventListener('cancel',e=>{e.preventDefault();d.close();d.remove();});
   document.body.appendChild(d);
   if(typeof d.showModal!=='function')return;
   d.showModal();d.querySelector('[data-v73="probar"]')?.focus();
 }

 const _reemplazar=reemplazar;
 reemplazar=function(i,...resto){
   const entra=tmp.selBanco,slot=W.__once?.[i];
   if(entra&&slot&&disponible(entra)&&S.plantel.includes(entra)&&encaje(entra,slot.rol)>=2){
     confirmar(entra,slot,()=>{tmp.selBanco=entra;W.reemplazarFueraDePuesto(i);});
     return false;
   }
   return _reemplazar.call(this,i,...resto);
 };

 // Selector clásico: habilitar los disponibles que no son del puesto, con su costo.
 if(typeof mostrarSelectorOnce==='function'){
   const _mostrar=mostrarSelectorOnce;
   mostrarSelectorOnce=function(slotIdx){
     const r=_mostrar.apply(this,arguments);
     const d=document.getElementById('cambio-once');if(!d)return r;
     const entra=tmp.selBanco,once=W.__once||[],banco=W.__banco||[],lista=d.querySelector('.selector-opciones');
     let sumados=0;
     d.querySelectorAll('.selector-opcion:disabled').forEach(b=>{
       const on=b.getAttribute('onclick')||'';let j,rol;
       let m=on.match(/^reemplazar\((\d+)\)/);
       if(m&&entra){j=entra;rol=once[+m[1]]?.rol;}
       m=on.match(/^cambiarDesdeTitular\((\d+),(\d+)\)/);
       if(m){j=banco[+m[2]];rol=once[+m[1]]?.rol;}
       if(!j||!rol||!disponible(j))return;
       b.disabled=false;b.classList.add('v73-fuera-opcion');
       const em=b.querySelector('em');if(em)em.textContent=L(`Fuera de puesto · rinde −${pen(j,rol)}`,`Fora de posição · rende −${pen(j,rol)}`,`Out of position · −${pen(j,rol)}`);
       lista.appendChild(b);sumados++;
     });
     if(sumados){
       d.querySelector('.selector-vacio')?.remove();
       const det=d.querySelector('.selector-descartados');
       if(det&&!det.querySelector('button'))det.remove();
       else if(det){const s=det.querySelector('summary');if(s)s.textContent=L('No disponibles','Indisponíveis','Unavailable')+' ('+det.querySelectorAll('button').length+')';}
     }
     return r;
   };
 }


 // Ayuda al debut.
 const AYUDA='cdt-ayuda-debut';
 const ayudaOn=()=>{try{return localStorage.getItem(AYUDA)!=='0'}catch{return true}};
 W.ayudaDebut=globalThis.ayudaDebut=function(){
   if(!ayudaOn()||!S.club||S.esSeleccion)return 1;
   const t=S.temporada||1;if(t>2)return 1;
   const niv=S.club.niv||3;
   let m=S.division===3?(niv<=1?1.10:niv===2?1.02:1):(niv<=2?1.04:1);
   if(t===2)m=1+(m-1)/2;
   return m;
 };
 if(typeof miEquipo==='function'){
   const _mi=miEquipo;
   miEquipo=function(){const e=_mi.apply(this,arguments);if(e&&Number.isFinite(e.mult))e.mult*=W.ayudaDebut();return e};
 }
 // Interruptor en Ajustes de la portada.
 function interruptorAyuda(){
   const panel=document.querySelector('.noche-ajustes .noche-panel');
   if(!panel||panel.querySelector('#v73-ayuda'))return;
   const b=document.createElement('button');b.type='button';b.id='v73-ayuda';b.setAttribute('role','switch');
   const pinta=()=>{const on=ayudaOn();b.setAttribute('aria-checked',String(on));
     b.innerHTML='<span>'+L('Ayuda al debut','Ajuda na estreia','Debut help')+'<small style="display:block;opacity:.7;font-size:12px">'+L('Primeras temporadas con clubes chicos','Primeiras temporadas com clubes pequenos','First seasons with small clubs')+'</small></span><strong style="color:'+(on?'#efce83':'#cfccc4')+'">'+(on?L('Sí','Sim','On'):L('No','Não','Off'))+'</strong>';};
   b.style.cssText='display:flex;align-items:center;justify-content:space-between;min-height:46px;width:100%;border:none;border-bottom:1px solid #c6ad734a;color:#f2ede0;background:transparent;font:500 16px Barlow,sans-serif;padding:6px 2px;cursor:pointer;text-align:left';
   b.onclick=()=>{try{localStorage.setItem(AYUDA,ayudaOn()?'0':'1')}catch{}pinta()};
   pinta();panel.appendChild(b);
 }
 if(typeof MutationObserver!=='undefined'&&typeof document!=='undefined'&&document.body&&document.querySelector){
   new MutationObserver(interruptorAyuda).observe(document.body,{childList:true,subtree:true});interruptorAyuda();
 }

 if(typeof document!=='undefined'&&document.head&&document.createElement){
   const css=document.createElement('style');
   css.textContent='.v73-fuera-opcion em{color:#d0ad64}.v73-fuera{max-width:28rem}.v73-fuera .v73-nota{opacity:.75;font-style:italic}.v73-acciones{display:flex;gap:.6rem;justify-content:flex-end;margin-top:1rem}.v73-acciones .btn{min-width:8rem}';
   document.head.appendChild(css);
 }
})();

// v73.1: DESCUBRIR PUESTOS (pedido de Leo, 22/12). Poner a alguien fuera de puesto
// no es solo un castigo: algunos jugadores tienen un talento escondido para otro
// puesto y rinden MÁS que en el suyo. Nadie lo sabe hasta que juega ahí un partido.
// - Cada par jugador+puesto tiene un resultado fijo (no se puede «tirar el dado» de nuevo):
//   puesto parecido 30 % de talento (+2 a +6), puesto lejano 12 % (0 a +4);
//   menores de 24 años, el doble de chance. Arquero ↔ campo: nunca, y tampoco se aprende.
// - Sin talento: arranca con la penalidad de siempre y aprende 1 punto por partido
//   jugado ahí, hasta −1 (parecido) o −5 (lejano).
// - Después del primer partido se revela en el resumen de la fecha y queda guardado.
(function(){
 if(typeof onceTemporada!=='function'||typeof encaje!=='function'||typeof AJUSTE_ENC==='undefined')return;
 const W=typeof window!=='undefined'?window:globalThis;
 const L=(es,pt,en)=>t3(es,pt,en);
 const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0)/4294967296;};
 const reg=()=>(S.puestosV73=S.puestosV73||{});
 const clave=(j,rol)=>j.nom+'|'+rol;
 const esArquero=r=>typeof ROL!=='undefined'&&ROL[r]&&ROL[r].g==='POR';
 function talento(j,rol){
   const n=encaje(j,rol);if(n<2)return null;
   if(esArquero(rol)!==(j.g==='POR'))return null;
   const joven=Number.isFinite(j.ed)&&j.ed<24?2:1;
   const p=(n===2?0.30:0.12)*joven,u=hash(clave(j,rol)+'|t'),v=hash(clave(j,rol)+'|v');
   if(u>=p)return null;
   return n===2?2+Math.floor(v*5):Math.floor(v*5);
 }
 // Ajuste real (positivo suma) de un jugador en un puesto que no es el suyo.
 function ajuste(j,rol){
   const n=encaje(j,rol);if(n<2)return -AJUSTE_ENC[n];
   if(esArquero(rol)!==(j.g==='POR'))return -AJUSTE_ENC[n];
   const t=talento(j,rol);if(t!=null)return t;
   const pj=reg()[clave(j,rol)]?.pj||0,piso=n===2?1:5;
   return -Math.max(piso,AJUSTE_ENC[n]-pj);
 }
 W.ajustePuesto=globalThis.ajustePuesto=ajuste;
 W.puestoConocido=globalThis.puestoConocido=(j,rol)=>!!reg()[clave(j,rol)];

 // El motor arma el once en onceTemporada (forma y cansancio incluidos) y resta
 // 10/4 fijos; acá se cambia por el ajuste real del jugador en ese puesto. El once
 // automático sigue eligiendo por la penalidad conocida: descubrir es decisión del DT.
 if(typeof onceTemporada==='function'){
   const _ot=onceTemporada;
   onceTemporada=function(plantel){
     const once=_ot.apply(this,arguments);
     if(!S||plantel!==S.plantel||!Array.isArray(once))return once;
     once.forEach(o=>{if(!o?.jug||!S.plantel.includes(o.jug))return;const n=encaje(o.jug,o.rol);if(n<2)return;
       const a=ajuste(o.jug,o.rol),ef=Number.isFinite(o.ef)?o.ef:efectivo(o.jug);
       o.rt=Math.max(28,ef+a);o.talento=a>0;});
     return once;
   };
 }

 // Quién jugó fuera de puesto en el último equipo armado para un partido.
 const _mi=miEquipo;
 miEquipo=function(){
   const e=_mi.apply(this,arguments);
   try{tmp.v73fuera=(e?.once||[]).filter(o=>o?.jug&&encaje(o.jug,o.rol)>=2).map(o=>({nom:o.jug.nom,rol:o.rol}));}catch(_){}
   return e;
 };
 W.__asentarPuestosV73=globalThis.__asentarPuestosV73=()=>asentar();
 function asentar(){
   const lista=tmp.v73fuera||[];tmp.v73fuera=null;const avisos=[];
   lista.forEach(({nom,rol})=>{
     const j=S.plantel.find(x=>x.nom===nom);if(!j)return;
     const k=clave(j,rol),r=reg(),nuevo=!r[k];
     r[k]={pj:(r[k]?.pj||0)+1};
     const a=ajuste(j,rol),ap=typeof apellido==='function'?apellido(nom):nom;
     if(nuevo&&a>0)avisos.push({c:'g',txt:L(`Descubrimiento: ${ap} de ${tRol(rol)} rinde +${a}.`,`Descoberta: ${ap} de ${tRol(rol)} rende +${a}.`,`Discovery: ${ap} as ${tRol(rol)} gives +${a}.`)});
     else if(nuevo)avisos.push({c:'e',txt:L(`${ap} de ${tRol(rol)}: rinde ${a}. Si sigue ahí, aprende.`,`${ap} de ${tRol(rol)}: rende ${a}. Se continuar, aprende.`,`${ap} as ${tRol(rol)}: ${a}. Keep him there and he learns.`)});
   });
   return avisos;
 }
 if(typeof registrarFeed==='function'){
   const _feed=registrarFeed;
   registrarFeed=function(jor){
     const r=_feed.apply(this,arguments);
     if(jor?.res?.some?.(x=>x.yo)&&tmp.feed){asentar().forEach(a=>tmp.feed.unshift({...a,les:[]}));}
     return r;
   };
 }
 // Los partidos grandes (en vivo) también pasan por registrarFeed al cerrar: un solo registro.
 // Texto del aviso: si ya se sabe, el número real; si no, la duda.
 W.textoFueraV73=function(j,rol){
   if(!W.puestoConocido(j,rol))return null;
   const a=ajuste(j,rol);
   return a>0?L(`Ya lo probaste ahí: rinde +${a}.`,`Você já testou: rende +${a}.`,`You tried him there: +${a}.`)
     :L(`Ya lo probaste ahí: rinde ${a}.`,`Você já testou: rende ${a}.`,`You tried him there: ${a}.`);
 };
})();

// v73.2: NIVEL DEL DT (juntada 20/12, punto 7). La carrera deja experiencia:
//   ganar 3, empatar 1 (en copa +1); principio del cuaderno dominado +6;
//   descubrir un talento +5; charla o arenga que prendió +2; título +20 (copa media +8).
// Diez niveles. Desde el nivel 3, «ojo para los puestos»: al probar a alguien fuera de
// puesto, a veces tenés una corazonada si ahí hay talento (acierta 7 de 10 y a veces
// se equivoca); desde el 6, la corazonada no falla. Solo informa: no cambia el motor.
// API para la interfaz: window.nivelDT() → {nivel,nombre,xp,base,sig,progreso}.
(function(){
 if(typeof registrarFeed!=='function')return;
 const W=typeof window!=='undefined'?window:globalThis;
 const L=(es,pt,en)=>t3(es,pt,en);
 const UMBRAL=[0,15,40,80,130,200,290,400,540,720];
 const NOMBRES=[['Debutante','Estreante','Rookie'],['Aprendiz de banco','Aprendiz de banco','Bench apprentice'],['Con oficio','Com ofício','Seasoned'],
  ['Lector de partidos','Leitor de jogo','Game reader'],['Estratega','Estrategista','Strategist'],['De vestuario','De vestiário','Dressing-room man'],
  ['Referente','Referência','Reference'],['Maestro de la pizarra','Mestre da prancheta','Master of the board'],['Leyenda del banco','Lenda do banco','Bench legend'],['Prócer','Prócer','Icon']];
 const st=()=>{S.dtNivel=S.dtNivel||{xp:0,dom:null,dia:null,tit:null,des:0};return S.dtNivel;};
 function nivelDe(xp){let n=0;while(n+1<UMBRAL.length&&xp>=UMBRAL[n+1])n++;return n;}
 W.nivelDT=globalThis.nivelDT=function(){
   const x=st().xp,n=nivelDe(x),base=UMBRAL[n],sig=UMBRAL[n+1]??null;
   return {nivel:n+1,nombre:L(...NOMBRES[n]),xp:x,base,sig,progreso:sig?Math.min(1,(x-base)/(sig-base)):1};
 };
 const dominadosYa=()=>typeof dominados==='function'?dominados():0;
 const charlasBuenas=()=>(S.diarioDT||[]).filter(e=>(e.tipo==='charla'||e.tipo==='arenga')&&(Number(e.efecto)>0||Number(e.delta)>0)).length;
 const titulos=()=>(S.titulos||[]).reduce((s,t)=>s+(t.tipo==='media'?8:20),0);
 function sumar(n,avisos){
   if(!n)return;const d=st(),antes=nivelDe(d.xp);d.xp+=n;const ahora=nivelDe(d.xp);
   if(ahora>antes&&avisos)avisos.push({c:'g',txt:L(`Nivel ${ahora+1}: ${NOMBRES[ahora][0]}.`,`Nível ${ahora+1}: ${NOMBRES[ahora][1]}.`,`Level ${ahora+1}: ${NOMBRES[ahora][2]}.`)});
 }
 // Lo acumulado antes de esta versión no se regala: se toma como punto de partida.
 function base(){const d=st();if(d.dom==null)d.dom=dominadosYa();if(d.dia==null)d.dia=charlasBuenas();if(d.tit==null)d.tit=titulos();}
 function revisar(avisos){
   base();const d=st();
   const dom=dominadosYa(),dia=charlasBuenas(),tit=titulos();
   if(dom>d.dom)sumar(6*(dom-d.dom),avisos);d.dom=Math.max(d.dom,dom);
   if(dia>d.dia)sumar(2*(dia-d.dia),avisos);d.dia=Math.max(d.dia,dia);
   if(tit>d.tit)sumar(tit-d.tit,avisos);d.tit=Math.max(d.tit,tit);
   const des=Object.keys(S.puestosV73||{}).filter(k=>{const[nom,rol]=k.split('|');const j=S.plantel?.find(x=>x.nom===nom);return j&&W.ajustePuesto?.(j,rol)>0;}).length;
   if(des>d.des)sumar(5*(des-d.des),avisos);d.des=Math.max(d.des,des);
 }
 W.__revisarNivelDT=globalThis.__revisarNivelDT=revisar;
 const _feed=registrarFeed;
 registrarFeed=function(jor){
   const r=_feed.apply(this,arguments);
   try{
     const p=jor?.res?.find?.(x=>x.yo);if(!p)return r;
     const soyA=p.A?.yo,gf=soyA?p.ga:p.gb,gc=soyA?p.gb:p.ga;
     const gano=p.pen?(p.gana==='a')===soyA:gf>gc,emp=!p.pen&&gf===gc;
     const avisos=[];sumar((gano?3:emp?1:0)+(jor.t==='copa'&&(gano||emp)?1:0),avisos);revisar(avisos);
     if(tmp.feed)avisos.forEach(a=>tmp.feed.unshift({...a,les:[]}));
   }catch(_){}
   return r;
 };
 if(typeof finTemporada==='function'){
   const _fin=finTemporada;
   finTemporada=function(){const r=_fin.apply(this,arguments);try{revisar(null);}catch(_){}return r;};
 }
 // Corazonada (nivel 3+): determinística por jugador y puesto, no se puede «volver a tirar».
 const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0)/4294967296;};
 W.corazonadaPuesto=globalThis.corazonadaPuesto=function(j,rol){
   const n=W.nivelDT().nivel;if(n<3||W.puestoConocido?.(j,rol))return null;
   if(encaje(j,rol)<2||(typeof ROL!=='undefined'&&(ROL[rol]?.g==='POR')!==(j.g==='POR')))return null;
   const hay=(W.ajustePuesto?.(j,rol)||0)>0,u=hash(j.nom+'|'+rol+'|c');
   const dice=n>=6?hay:(hay?u<0.7:u<0.1);
   return dice?L('Tenés una corazonada: ahí hay algo.','Você tem um palpite: ali tem algo.','You have a hunch: there’s something there.'):null;
 };
})();

// v73.3: MAPA DEL PARTIDO REAL (juntada 20/12, punto 13). Los partidos de liga solo
// guardaban goles y rojas; la «posesión estimada» se inventaba en la pantalla. Ahora
// cada partido mío trae p.mapa, calculado desde el motor:
//  - control[0..89]: quién domina cada minuto (0-100, lado A), según fuerzas reales
//    (Fa/Fb), modelo de juego (posicional/directo, bloque alto/bajo), marcador y rojas.
//  - pos: posesión promedio del lado A.
//  - llegadas: [{m,l,zona,gol}] con zona 1-18 (zonas.js), salidas de los patrones
//    del análisis táctico; los goles conservan su minuto y zona reales.
//  - zonas: {a:[19],b:[19]} cuántas llegadas por zona (lado A ataca hacia la 16-18).
// Usa su propio azar (derivado del partido): no cambia resultados ni partidas guardadas.
// Los partidos en vivo ya traen sus llegadas; se reaprovechan.
// API: window.mapaPartido(p) devuelve p.mapa (o lo arma si falta).
(function(){
 if(typeof jugarPartido!=='function')return;
 const W=typeof window!=='undefined'?window:globalThis;
 const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
 const rng=semilla=>{let x=semilla||1;return()=>{x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;return x/4294967296;};};
 const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 const modeloDe=e=>e?.yo?(S.modelo||null):(e?.modelo||null);
 function sesgo(e){
   const m=modeloDe(e)||(typeof modeloDeEstilo==='function'&&e?.e?modeloDeEstilo(e.e):null)||{};
   return (m.ofe==='posicional'?6:m.ofe==='directo'?-4:0)+(m.def==='alto'?3:m.def==='bajo'?-5:0)+(m.tofe==='pausa'?2:m.tofe==='contra'?-2:0);
 }
 function zonasDe(e,an){
   const lista=an?(e.an?an.mis:an.sus):null;
   if(lista&&lista.length){const ok=lista.filter(p=>p.v>-0.6);if(ok.length)return ok.map(p=>({z:p.zona,w:Math.max(0.04,p.v+0.55)}));}
   return [{z:13,w:1},{z:14,w:1.3},{z:15,w:1},{z:17,w:0.6}];
 }
 const pick=(l,u)=>{let t=l.reduce((s,x)=>s+x.w,0)*u;for(const x of l){t-=x.w;if(t<=0)return x.z;}return l[l.length-1].z;};
 function armar(A,B,r,clave){
   const R=rng(hash(clave)),Fa=r.Fa||0,Fb=r.Fb||0;
   const base=cl(50+(Fa-Fb)*0.9+sesgo(A)-sesgo(B),22,78);
   const goles=(r.ev||[]).filter(e=>e.t==='gol'),rojas=(r.ev||[]).filter(e=>e.t==='roja');
   const control=[];let inercia=0,ga=0,gb=0;
   for(let m=1;m<=90;m++){
     goles.filter(g=>g.m===m).forEach(g=>g.l==='a'?ga++:gb++);
     const rj=rojas.reduce((s,x)=>s+(x.m<=m?(x.l==='a'?-8:8):0),0);
     inercia=cl(0.72*inercia+(R()*2-1)*11,-22,22);
     control.push(Math.round(cl(base+inercia+cl((gb-ga)*4,-10,10)+rj,12,88)));
   }
   const pos=Math.round(control.reduce((s,v)=>s+v,0)/90);
   // llegadas: las del vivo si existen; si no, desde los goles esperados y el dominio.
   let lleg=(r.ev||[]).filter(e=>(e.t==='llegada'||e.t==='gol')&&e.zona).map(e=>({m:e.m,l:e.l,zona:e.zona,gol:e.t==='gol'}));
   if(!lleg.some(x=>!x.gol)){
     const an=A.an||B.an,lam=d=>cl(LAMBDA_BASE*Math.exp(d/K_PARTIDO),0.4,3.4);
     [['a',lam(Fa-Fb),zonasDe(A,an)],['b',lam(Fb-Fa),zonasDe(B,an)]].forEach(([l,la,zs])=>{
       const n=Math.round(la*3+R()*3);
       for(let i=0;i<n;i++){
         let m=1;for(let k=0;k<6;k++){m=1+Math.floor(R()*90);const c=control[m-1];if(R()<(l==='a'?c:100-c)/100)break;}
         lleg.push({m,l,zona:pick(zs,R()),gol:false});
       }
     });
   }
   lleg.sort((x,y)=>x.m-y.m);
   const zonas={a:Array(19).fill(0),b:Array(19).fill(0)};
   lleg.forEach(x=>{const z=x.l==='a'?x.zona:(typeof espejoZona==='function'?espejoZona(x.zona):19-x.zona);if(z>=1&&z<=18)zonas[x.l][z]++;});
   return {control,pos,llegadas:lleg,zonas};
 }
 const _jp=jugarPartido;
 jugarPartido=function(A,B){
   const r=_jp.apply(this,arguments);
   try{if(r&&(A?.yo||B?.yo)){r.mapa=armar(A,B,r,`${S.temporada}|${S.temp?.j}|${A.club?.n}|${B.club?.n}`);tmp.v73mapa={a:A.club?.n,b:B.club?.n,mapa:r.mapa};}}catch(_){}
   return r;
 };
 // La fila de la jornada no guardaba nada más que goles: se le agrega el mapa.
 if(typeof jugarJornada==='function'){
   const _jj=jugarJornada;
   jugarJornada=function(jor){
     tmp.v73mapa=null;
     const r=_jj.apply(this,arguments);
     try{
       const f=jor?.res?.find?.(x=>x.yo);
       if(f&&!f.mapa){
         const u=tmp.v73mapa;
         if(u&&u.a===f.A?.club?.n&&u.b===f.B?.club?.n)f.mapa=u.mapa;
         else if(jor.forzado){const fz=jor.forzado;f.mapa=armar(f.A,f.B,{...fz,ev:(fz.evTodos||fz.ev||[])},`${S.temporada}|${S.temp?.j}|vivo|${f.A?.club?.n}`);}
       }
     }catch(_){}
     tmp.v73mapa=null;
     return r;
   };
 }
 // El vivo registra todas sus llegadas con zona: se guardan para el mapa.
 if(typeof finVivo==='function'){
   const _fv=finVivo;
   finVivo=function(){const r=_fv.apply(this,arguments);try{const V=tmp.vivo;if(V?.res&&Array.isArray(V.ev))V.res.evTodos=V.ev.filter(e=>(e.t==='llegada'||e.t==='gol')&&e.zona).map(e=>({m:e.m,l:e.l,t:e.t,zona:e.zona}));}catch(_){}return r;};
 }
 W.mapaPartido=globalThis.mapaPartido=function(p){
   if(!p)return null;if(p.mapa)return p.mapa;
   try{if(p.A&&p.B)p.mapa=armar(p.A,p.B,p,`${S.temporada}|${p.A.club?.n}|${p.B.club?.n}|${p.ga}-${p.gb}`);}catch(_){return null;}
   return p.mapa||null;
 };
})();
