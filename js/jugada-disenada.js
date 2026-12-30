// Un único problema de salida por clásico, entre la arenga y el saque.
(()=>{
'use strict';
if(typeof document==='undefined'||typeof arrancarVivo!=='function'||!window.HTMLDialogElement)return;
const vistos=new WeakSet();
const original=arrancarVivo, resolver=resolverSituacion, mostrar=mostrarResultadoSituacion;
// El resultado de SL sustituye la tirada de las órdenes. elegirSituacion conserva
// el cuaderno, la planilla, sus eventos y el historial del partido.
resolverSituacion=function(sit,...args){
  const x=tmp.sit;
  if(x?.diseno && x.sit===sit)return x.diseno;
  return resolver.call(this,sit,...args);
};
mostrarResultadoSituacion=function(...args){
  if(tmp.sit?.diseno)return tmp.sit.terminar();
  return mostrar.apply(this,args)
};
arrancarVivo=function(...args){
  const V=tmp.vivo;
  if(!S.temp||S.esSeleccion||!V||!(V.info.tipo==='clasico'||V.info.rival.clasico))return original.apply(this,args);
  if(vistos.has(V))return;
  vistos.add(V);
  const seguir=()=>{if(tmp.vivo===V)original.apply(this,args)};
  Promise.all([import('./salida-limpia/pases.js'),import('./salida-limpia/rival.js'),import('./salida-limpia/motor.js')])
    .then(modulos=>{if(tmp.vivo===V)abrir(V,seguir,...modulos)})
    .catch(e=>{console.warn('Salida Limpia no disponible',e);document.getElementById('sl-diseno')?.remove();seguir()});
};
const uu=([x,y])=>[1450-27*y,17.2*(x-50)];
const cancha=([x,y])=>[50+y/17.2,(1450-x)/27];
const esperar=ms=>new Promise(ok=>setTimeout(ok,matchMedia('(prefers-reduced-motion: reduce)').matches?0:ms));
function abrir(V,seguir,pases,rival,motor){
  const sit=SITUACIONES.find(s=>s.id==='salida'), c=contextoSituacion(V.info.rival);
  const forma=once22(sit,c,sit.pel), clave=[S.club.n,S.temporada,V.jor.k,V.info.rival.club.n,'salida'].join('|');
  const nivel=estadoFase(faseDe(renglonDe(sit))).nivel;
  const puntos=sit.mi.map(p=>p.slice(0,2)).concat(forma.mi.map(p=>[p.x,p.y]));
  const rivales=sit.el.map(p=>({pos:uu(p),gk:false})).concat(forma.el.map(p=>({pos:uu([p.x,p.y]),gk:p.por})))
    .map((r,i)=>({...r,id:'R'+i}));
  if(!document.getElementById('sl-estilo')){
    const estilo=document.createElement('style');estilo.id='sl-estilo';estilo.textContent="#sl-diseno{background:radial-gradient(ellipse at 60% 35%,#1f322e,#091312 82%);border:1px solid #baa47470;color:#f4eedf;padding:clamp(10px,2.5vw,28px);width:min(96vw,840px);max-height:98dvh;box-sizing:border-box;overflow:auto;font:500 16px Barlow,sans-serif}\n#sl-diseno::backdrop{background:#010606e8}\n#sl-diseno header{font-size:12px;color:#e3be75;letter-spacing:.2em}\n#sl-diseno h2{margin:6px 0;font:24px Georgia,serif}\n#sl-diseno p{min-height:2.4em;margin:8px 0}\n.sl-campo{position:relative;width:100%;aspect-ratio:1.55;background:repeating-linear-gradient(90deg,#0000 0 10%,#0001 10% 20%),radial-gradient(ellipse,#244339,#0b211f);border:1px solid #c0c4ac88;touch-action:none;user-select:none}\n.sl-campo svg,.sl-lineas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.sl-lineas{background:linear-gradient(90deg,transparent 33.1%,#edcc7b85 33.2% 33.5%,transparent 33.6% 49.85%,#fff5 50% 50.1%,transparent 50.2%)}\n.sl-lineas:before,.sl-lineas:after{content:'';position:absolute;top:22%;height:56%;width:16%;border:1px solid #fff5}\n.sl-lineas:after{right:0}\n.sl-campo line{stroke:#f3db8e;stroke-width:.5;stroke-dasharray:1.5 .7}\n#sl-diseno .sl-campo :is(button,i){position:absolute;transform:translate(-50%,-50%);width:clamp(23px,5%,38px);height:auto;aspect-ratio:1;min-height:0;min-width:0;border-radius:50%;display:grid;place-items:center;padding:0;margin:0;font:600 clamp(12px,2vw,16px) Barlow,sans-serif;box-shadow:0 3px 4px #0009}\n#sl-diseno .sl-propio{background:#f5cf77;color:#191a16;cursor:grab;border:1px solid #ffe8ba;z-index:2}\n#sl-diseno .sl-movido{outline:2px solid #79bba2}\n#sl-diseno .sl-foco{outline:3px solid #fff}\n.sl-rival{background:#223043;color:#d4e7f5;border:1px solid #758eab;pointer-events:none}\n.sl-rival.sl-salta{background:#a44930}\n#sl-diseno .sl-campo .sl-balon{width:10px;background:#fff;z-index:3;pointer-events:none;translate:0 -13px}\n.sl-pases{min-height:2em;color:#efcf8d;padding:10px 0}\n#sl-diseno footer{display:flex;justify-content:space-between}\n#sl-diseno footer button{min-height:46px;padding:0 14px;background:none;color:inherit;cursor:pointer;border:0}\n#sl-diseno footer button.sl-accion{background:#e6c37c;color:#111;font-weight:bold;margin-left:auto}\n#sl-diseno button:disabled{opacity:.46}\n@media(prefers-reduced-motion:no-preference){.sl-campo i{transition:top .68s,left .68s,background .3s}}\n@media(orientation:landscape) and (max-height:650px){#sl-diseno form{display:grid;grid-template-columns:59% 39%;gap:1%;align-items:center}#sl-diseno .sl-campo{grid-area:1/1/6/2}#sl-diseno footer button{padding:0 5px;font-size:13px}}";document.head.append(estilo)
  }
  const dlg=document.createElement('dialog');
  dlg.id='sl-diseno';
  dlg.innerHTML=`<form onsubmit="return false"><header>CLÁSICO · SALIDA LIMPIA</header>
    <h2>Salí de la presión</h2><p role="status"></p>
    <div class="sl-campo"><div class="sl-lineas"></div><svg viewBox="0 0 100 100" preserveAspectRatio="none"></svg><i class="sl-balon"></i></div>
    <div class="sl-pases"></div><footer><button type="button" class="sl-deshacer">Deshacer</button><button type="button" class="sl-accion"></button></footer></form>`;
  const q=s=>dlg.querySelector(s), campo=q('.sl-campo'), balon=q('.sl-balon'), estado=q('p'), accion=q('.sl-accion'), atras=q('.sl-deshacer');
  const mov=new Map(),seq=[0], jugadores=[], enemigos=[];
  let etapa='mover', elegido=null, arrastre=null;
  const colocar=(el,[x,y])=>{el.style.left=y+'%';el.style.top=(100-x)+'%'};
  function ficha(p,clase,n){
    const b=document.createElement(clase==='sl-propio'?'button':'i');
    b.className=clase;b.textContent=n;colocar(b,p);campo.append(b);return b
  }
  for(const r of rivales)enemigos.push(ficha(cancha(r.pos),'sl-rival','×'));
  puntos.forEach((p,i)=>{
    const b=ficha(p,'sl-propio',sit.mi[i]?.[2]??String(12+i));
    b.type='button';b.setAttribute('aria-label','Jugador '+b.textContent);
    jugadores.push(b);
    b.onpointerdown=e=>{
      if(etapa!=='mover'||!i||arrastre)return;
      arrastre={i,x:e.clientX,y:e.clientY};b.setPointerCapture(e.pointerId)
    };
    b.onpointermove=e=>{
      if(arrastre?.i!==i)return;
      if(Math.hypot(e.clientX-arrastre.x,e.clientY-arrastre.y)>6)arrastre.activo=true;
      if(arrastre.activo)colocar(b,coordenada(e))
    };
    b.onpointercancel=()=>{arrastre=null;dibujar()};
    b.onpointerup=e=>{
      if(arrastre?.i!==i)return;
      const activo=arrastre.activo;arrastre=null;
      if(activo){mover(i,coordenada(e));b.dataset.arrastrado='1';setTimeout(()=>delete b.dataset.arrastrado,350)}
    };
    b.onclick=e=>{
      e.stopPropagation();if(b.dataset.arrastrado){delete b.dataset.arrastrado;return}
      if(etapa==='pasar'&&seq.length<4&&seq.at(-1)!==i){seq.push(i);dibujar()}
      else if(etapa==='mover'&&i){elegido=i;dibujar()}
    };
    b.onkeydown=e=>{
      if(etapa!=='mover'||!i||!e.key.startsWith('Arrow'))return;
      e.preventDefault();const [x,y]=ubicacion(i);
      mover(i,[x+({ArrowUp:5,ArrowDown:-5}[e.key]||0),y+({ArrowRight:5,ArrowLeft:-5}[e.key]||0)])
    }
  });
  function coordenada(e){
    const r=campo.getBoundingClientRect();
    return [100-100*(e.clientY-r.top)/r.height,100*(e.clientX-r.left)/r.width]
  }
  const ubicacion=i=>mov.get(i)||puntos[i];
  campo.onclick=e=>{if(etapa==='mover'&&elegido!==null)mover(elegido,coordenada(e))};
  function mover(i,p){
    const destino=p.map(x=>Math.max(5,Math.min(95,x)));
    if((mov.has(i)||mov.size<3)&&!puntos.some((_,k)=>k!==i&&Math.hypot(...ubicacion(k).map((v,n)=>v-destino[n]))<7)){
      if(Math.hypot(...puntos[i].map((v,n)=>v-destino[n]))<3)mov.delete(i);
      else mov.set(i,destino)
    }
    elegido=null;dibujar()
  }
  function analizar(){
    const jugada={seq:seq.map(i=>'L'+i),propios:Object.fromEntries(puntos.map((_,i)=>['L'+i,uu(ubicacion(i))])),
      rivales,perfil:rival.PERFILES.PROFESIONAL,automatismo:(S.cuaderno?.[sit.p]?.a||0)>=DOMINIO};
    const [res,react]=pases.analizar_secuencia(jugada);
    const tramos=pases.pases_de(jugada).map((p,i)=>({...p,prob:Math.min(97,res[i][0]+4*nivel),factores:res[i][1],ok:true}));
    return {tramos,react}
  }
  function dibujar(){
    const mueve=etapa==='mover';
    jugadores.forEach((b,i)=>{
      colocar(b,ubicacion(i));b.classList.toggle('sl-movido',mov.has(i));
      b.classList.toggle('sl-foco',i===(mueve?elegido:seq.at(-1)))
    });
    colocar(balon,ubicacion(0));
    estado.textContent=mueve?'Arrastrá 2 o 3 compañeros. Atacás hacia la derecha.':'Tocá hasta 3 receptores en orden. Superá el primer tercio.';
    const {tramos}=analizar();
    q('.sl-pases').textContent=mueve?mov.size+' de 3 movimientos':tramos.map((p,i)=>jugadores[seq[i]].textContent+' → '+jugadores[seq[i+1]].textContent+' · '+p.prob+'%').join('   /   ')||'Sale el arquero';
    q('svg').innerHTML=tramos.map(p=>{
      const [a,b]=cancha(p.desde),[x,y]=cancha(p.hasta);
      return '<line x1="'+b+'" y1="'+(100-a)+'" x2="'+y+'" y2="'+(100-x)+'"/>'
    }).join('');
    accion.textContent=mueve?'Elegir pases →':'Jugar →';accion.disabled=mueve?mov.size<2:!tramos.length;
    atras.disabled=mueve&&!mov.size
  }
  atras.onclick=()=>{
    if(etapa==='pasar'){if(seq.length>1)seq.pop();else etapa='mover'}
    else mov.delete([...mov.keys()].at(-1));
    dibujar()
  };
  accion.onclick=()=>{
    if(etapa==='mover'){jugadores.forEach(b=>delete b.dataset.arrastrado);elegido=null;etapa='pasar';dibujar();return}
    if(etapa!=='pasar')return;
    etapa='jugando';accion.disabled=atras.disabled=true;
    jugar().catch(e=>{console.error(e);cerrar()})
  };
  const previo=tmp.sit;
  function cerrar(){
    dlg.close();dlg.remove();tmp.sit=previo;
    const activa=S.sitActiva;
    if(V.jor.sit?.mult)S.sitActiva={rival:V.info.rival.club.n,mult:V.jor.sit.mult};
    try{seguir()}finally{S.sitActiva=activa}
  }
  async function jugar(){
    const {tramos,react}=analizar(), inicio=uu(sit.pel), propios=puntos.map((_,i)=>uu(ubicacion(i))), otros=rivales.map(r=>r.pos);
    const evaluar=lista=>motor.evaluar_jugada(1,lista,inicio,propios,otros);
    const plan=evaluar(tramos), lectura=plan.progreso&&plan.calidad_diseno>=50?1:plan.progreso||plan.calidad_diseno>=50 ? .5 : 0;
    const [indices,estados,saltan]=react;
    let prob=1, usados=0;
    for(const [i,p] of tramos.entries()){
      usados++;prob*=p.prob/100;
      p.ok=azarSituacion(clave+'|'+i)<p.prob/100;
      estado.textContent='Pase '+usados+' · '+p.prob+'%';
      indices.forEach((k,n)=>{
        colocar(enemigos[k],cancha(estados[i+1][n]));
        enemigos[k].classList.toggle('sl-salta',saltan[i].includes(n))
      });
      colocar(balon,cancha(p.ok?p.hasta:p.desde.map((x,k)=>(x+p.hasta[k])/2)));
      await esperar(830);if(!p.ok)break;
    }
    const ev=evaluar(tramos.slice(0,usados)), sale=ev.sigue;
    const k=sit.ops.findIndex(o=>o.L===lectura),op={...sit.ops[k],mv:{},b:[],t:['Salida diseñada','Saída desenhada','Designed play']};
    const diseno={op,k,lectura,sale,p:prob,quien:ejecutor(c,op),rivalAttr:c.el.attrs[op.vs],mult:EFECTO_SIT[lectura*2][sale?1:0]};
    const base=document.createElement('div');base.hidden=true;base.innerHTML='<div id="v16-cancha"></div>';dlg.append(base);
    tmp.sit={sit,c,jor:V.jor,rival:V.info.rival,clave,diseno,terminar(){
      estado.textContent=(lectura===1?'Lectura correcta':lectura===.5?'Lectura parcial':'Lectura arriesgada')+' · '+(sale?'Superaste la presión':ev.error||'Sin avance')+' · '+ev.puntos+' pts';
      q('.sl-pases').textContent=tmp.sit.planilla?.nuevo?'✓ Salida tachada en la planilla':ev.sup_texto;
      accion.textContent='A la cancha →';accion.disabled=false;accion.onclick=cerrar;atras.hidden=true;accion.focus()
    }};
    elegirSituacion(k)
  }
  dlg.oncancel=e=>e.preventDefault();
  document.body.append(dlg);dlg.showModal();dibujar()
}
})();
