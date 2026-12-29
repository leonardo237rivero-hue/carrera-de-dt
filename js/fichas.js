// v74 — Las fichas de los problemas se paran como un equipo de verdad.
// Playtest (29/12): «tengo la pelota por el carril derecho y el lateral rival del otro lado
// está en la raya con el golero». El resto de los 22 (los que no son protagonistas del problema)
// salía de una plantilla corrida en bloque, sin mirar la pelota ni la altura de la línea.
// Ahora cada equipo se ubica con reglas de fútbol:
//  · Sin pelota: línea de fondo plana a la altura del bloque, el bloque bascula hacia la pelota,
//    el equipo queda corto (unos 35 m entre líneas) y el arquero se adelanta si la línea está alta.
//  · Con pelota: centrales escalonados detrás de la pelota, laterales abiertos, volantes cerca,
//    delanteros en la última línea rival sin quedar en fuera de juego.
//  · Pelota parada: el que defiende se mete en el área; el que ataca deja dos o tres atrás.
// Los protagonistas del problema no se mueven: el resto se acomoda alrededor de ellos.
// once22() se exporta para la escena 2.5D (Astra): con otra posición de la pelota devuelve el
// equipo ya basculado, así la animación puede mover el bloque entero y no solo la pelota.

const FORMA74={alto:46,medio:34,bajo:22};
function lineasOnce74(f){
 const base=(ONCE[f]||ONCE['4-4-2']).filter(r=>r[0]!=='POR').map(([rol,x,y])=>({rol,x,y}));
 const def=base.filter(r=>r.y<=30).sort((a,b)=>a.x-b.x),med=base.filter(r=>r.y>30&&r.y<70).sort((a,b)=>a.x-b.x),del=base.filter(r=>r.y>=70).sort((a,b)=>a.x-b.x);
 return {def,med,del};
}
// reparte n jugadores a lo ancho, centrados en cx, con un ancho total w
function aLoAncho74(n,cx,w){
 if(n<=1)return [clamp(cx,8,92)];
 const r=[];for(let i=0;i<n;i++)r.push(cx-w/2+w*i/(n-1));
 // si se pasa de la raya, se corre todo el grupo hacia adentro
 const sobra=Math.max(0,4-r[0])-Math.max(0,r[r.length-1]-96);
 return r.map(x=>clamp(x+sobra,4,96));
}
// distancia de la pelota al arco del equipo (en las coordenadas del equipo: 0 = su arco)
function propio74(p,rival){return rival?[100-p[0],100-p[1]]:[p[0],p[1]];}
function mundo74(p,rival){return rival?[100-p[0],100-p[1]]:[p[0],p[1]];}

// Devuelve las 11 posiciones (arquero primero) de un equipo, en sus coordenadas propias.
function formaEquipo74({f,conBalon,pel,bloque,parada,ataca,ultimaRival,anclas}){
 const A=(anclas||[]).filter(p=>p[1]>9).map(p=>p[1]).sort((a,b)=>a-b);
 const L=lineasOnce74(f),b=propio74(pel,false),bx=b[0],by=b[1];
 const nD=L.def.length,nM=L.med.length,nA=L.del.length;
 const out={por:[50,4],def:[],med:[],del:[]};
 if(parada){
  const pool=[];
  if(!ataca){
   // defienden la pelota parada: ocho en el área (dos filas), dos afuera para la segunda pelota
   const cx=50+(bx-50)*.12;
   aLoAncho74(4,cx,34).forEach(x=>pool.push([x,7]));
   aLoAncho74(4,cx,26).forEach(x=>pool.push([x,12]));
   pool.push([38,24],[62,26]);
   out.por=[50,3];
  }else{
   // atacan la pelota parada: tres atrás cuidando la contra, siete arriba
   pool.push([30,46],[50,52],[70,46]);
   aLoAncho74(4,50,36).forEach((x,i)=>pool.push([x,i%2?84:78]));
   aLoAncho74(3,50,18).forEach(x=>pool.push([x,88]));
   out.por=[50,8];
  }
  return [out.por].concat(pool).map((p,i)=>Object.assign(p,{r:i===0?'por':i<=4?'def':'med'}));
 }
 if(!conBalon){
  // sin pelota: la línea no pasa la altura del bloque y retrocede cuando la pelota se acerca
  const alto=FORMA74[bloque]||FORMA74.medio;
  let linea=clamp(Math.min(alto,by-13),nD>=5?9:11,alto);
  // si el problema ya muestra a su línea de fondo, el resto se para a esa altura
  if(A.length&&A[0]<=linea+8){const juntos=A.filter(y=>y<=A[0]+6);if(juntos.length>=2||A[0]<linea)linea=clamp(juntos.reduce((s,y)=>s+y,0)/juntos.length,7,60);}
  const cx=50+(bx-50)*.45;
  const anchoD=nD>=5?60:46,anchoM=nM>=5?58:nM>=4?50:34;
  out.def=aLoAncho74(nD,cx,anchoD).map(x=>[x,linea]);
  // los de la línea de cinco: los carrileros apenas más arriba que los centrales
  if(nD>=5){out.def[0][1]+=1.5;out.def[nD-1][1]+=1.5;}
  let med=Math.min(linea+12,Math.max(linea+8,by-4));
  const medios=A.filter(y=>y>linea+6&&y<linea+24);if(medios.length)med=medios.reduce((s,y)=>s+y,0)/medios.length;
  out.med=aLoAncho74(nM,cx,anchoM).map((x,i,a)=>[x,med+((a.length===3&&i===1)||(a.length===2)?-1.5:0)]);
  const arriba=Math.max(linea+14,Math.min(med+13,Math.max(med+6,by+2),linea+34,by-12));
  out.del=aLoAncho74(nA,50+(bx-50)*.35,nA>=3?40:18).map(x=>[x,arriba]);
  out.por=[50,clamp(linea*.3,4,13)];
  return etiquetar74(out);
 }
 // con pelota: centrales detrás de la pelota, laterales abiertos y arriba, volantes cerca
 const limite=ultimaRival!=null?ultimaRival-1.5:96;
 const fondo=clamp(by-24,8,58);
 const cxs=nD>=5?aLoAncho74(3,50+(bx-50)*.2,40):aLoAncho74(2,50+(bx-50)*.2,28);
 const laterales=nD>=5?[[8,clamp(fondo+22,20,limite)],[92,clamp(fondo+22,20,limite)]]:[[10,clamp(fondo+12,16,limite)],[90,clamp(fondo+12,16,limite)]];
 // el lateral del lado de la pelota sube un poco más
 if(bx>=50)laterales[1][1]=clamp(laterales[1][1]+6,16,limite);else laterales[0][1]=clamp(laterales[0][1]+6,16,limite);
 out.def=[laterales[0]].concat(cxs.map(x=>[x,fondo]),[laterales[1]]).slice(0,nD).sort((a,b)=>a[0]-b[0]);
 if(nD===3)out.def=cxs.concat([50]).slice(0,3).sort((a,b)=>a-b).map(x=>[x,fondo]);
 const med=clamp(by-4,fondo+10,limite);
 out.med=aLoAncho74(nM,50+(bx-50)*.3,nM>=5?84:nM>=4?70:44).map((x,i,a)=>[x,clamp(med+((i===0||i===a.length-1)&&a.length>=4?6:0)+(a.length===3&&i===1?-8:0),fondo+8,limite)]);
 out.del=aLoAncho74(nA,50+(bx-50)*.2,nA>=3?72:22).map(x=>[x,clamp(Math.max(med+16,by+10),fondo+20,limite)]);
 out.por=[50,clamp(fondo*.35,4,20)];
 return etiquetar74(out);
}

function etiquetar74(o){return [Object.assign(o.por,{r:'por'})].concat(o.def.map(p=>Object.assign(p,{r:'def'})),o.med.map(p=>Object.assign(p,{r:'med'})),o.del.map(p=>Object.assign(p,{r:'del'})));}
// quién tiene la pelota: la ficha protagonista más cercana
function poseedor74(sit){
 const d=p=>Math.hypot(p[0]-sit.pel[0],p[1]-sit.pel[1]);
 const m=Math.min(...sit.mi.map(d)),e=Math.min(...sit.el.map(d));
 return m<=e?'mi':'el';
}
function esParada74(sit){return sit.id==='gen-parada'||(sit.A&&sit.A.fam==='pp');}

// Los 22 en coordenadas de la cancha (y=0 tu arco). Los protagonistas quedan donde están.
function once22(sit,c,pel){
 c=c||(tmp.sit&&tmp.sit.c)||{yo:{f:S.formacion,m:{}},el:{f:'4-4-2',m:{}}};
 const P=pel||sit.pel,tiene=poseedor74(sit),parada=esParada74(sit);
 const favor=parada?(sit.A?!!sit.A.favor:tiene==='mi'):false;
 const yoM=(c.yo&&c.yo.m)||{},elM=(c.el&&c.el.m)||{};
 // primero el que defiende, para saber dónde está su última línea
 const elForma=formaEquipo74({f:(c.el&&c.el.f)||'4-4-2',conBalon:tiene==='el',pel:propio74(P,true),bloque:elM.def||'medio',parada,ataca:parada&&!favor,anclas:sit.el.map(p=>propio74(p,true))});
 const elMundo=elForma.map(p=>Object.assign(mundo74(p,true),{r:p.r})),el=completar74(sit.el,elMundo,true);
 // fuera de juego: el anteúltimo rival (contando al arquero), con los rivales ya ubicados
 const yRivales=el.map(p=>p.y).concat(sit.el.map(p=>p[1])).sort((a,b)=>b-a),anteultimo=yRivales[1]!=null?yRivales[1]:96;
 const miForma=formaEquipo74({f:(c.yo&&c.yo.f)||S.formacion||'4-4-2',conBalon:tiene==='mi',pel:P,bloque:yoM.def||'medio',parada,ataca:parada&&favor,ultimaRival:Math.max(P[1],anteultimo),anclas:sit.mi});
 const mi=completar74(sit.mi,miForma,false);
 if(tiene==='mi'&&!parada)mi.forEach(p=>{if(!p.por&&p.y>Math.max(P[1],anteultimo)-1)p.y=Math.max(P[1],anteultimo)-1.5;});
 // nadie de contexto encima de otro
 const ocup=sit.mi.map(p=>({x:p[0],y:p[1]})).concat(sit.el.map(p=>({x:p[0],y:p[1]})));
 separar74(mi,ocup);separar74(el,ocup);
 return {mi,el,tiene,parada};
}
// los protagonistas ocupan el lugar más cercano de la forma; el resto queda en la forma
function completar74(clave,forma,rival){
 const libres=forma.map((p,i)=>({x:p[0],y:p[1],i,por:i===0,r:p.r}));
 const pares=[];
 clave.forEach((k,ki)=>libres.forEach((p,pi)=>pares.push([Math.hypot(p.x-k[0],(p.y-k[1])*1.2)+(p.por?(Math.abs(k[1]-(rival?96:4))<8?0:40):0),ki,pi])));
 pares.sort((a,b)=>a[0]-b[0]);
 const usadoK=new Set(),usadoP=new Set();
 for(const [,ki,pi] of pares){if(usadoK.has(ki)||usadoP.has(pi))continue;usadoK.add(ki);usadoP.add(pi);if(usadoK.size===clave.length)break;}
 return libres.filter((p,pi)=>!usadoP.has(pi)).slice(0,Math.max(0,11-clave.length)).map(p=>({x:p.x,y:p.y,por:p.por,r:p.r}));
}
function separar74(ctx,ocupados){
 // cada ficha de contexto busca el lugar libre más cercano a donde debería estar (primero a lo ancho)
 const libre=(x,y)=>ocupados.every(q=>Math.hypot(q.x-x,q.y-y)>=5);
 ctx.forEach(p=>{
  if(!libre(p.x,p.y)){
   let mejor=null;
   for(let r=2;r<=16&&!mejor;r+=2)for(const [dx,dy] of [[r,0],[-r,0],[r,r/2],[-r,r/2],[r,-r/2],[-r,-r/2],[0,r/2],[0,-r/2]]){
    const x=clamp(p.x+dx,4,96),y=clamp(p.y+dy,3,97);if(libre(x,y)){mejor=[x,y];break;}
   }
   if(mejor){p.x=mejor[0];p.y=mejor[1];}
  }
  ocupados.push(p);
 });
}

// la cancha de los problemas usa la forma nueva
canchaSituacion=function(sit){
 const c=(tmp.sit&&tmp.sit.c)||{yo:{f:S.formacion,m:{}},el:{f:'4-4-2',m:{}}},cA=S.club.c[0],tx=typeof txtSobre==='function'?txtSobre(cA):'#111';
 const F=once22(sit,c);
 return `<div class="v16-cancha v19" id="v16-cancha"><i class="ar-g"></i><i class="ar-c"></i><i class="medio"></i><i class="ar-g abajo"></i><i class="ar-c abajo"></i>
  ${F.el.map(p=>`<span class="tk el ctx" style="left:${p.x.toFixed(1)}%;bottom:${p.y.toFixed(1)}%"></span>`).join('')}
  ${F.mi.map(p=>`<span class="tk mi ctx" style="left:${p.x.toFixed(1)}%;bottom:${p.y.toFixed(1)}%;background:${cA}"></span>`).join('')}
  ${sit.el.map(p=>`<span class="tk el" style="left:${p[0]}%;bottom:${p[1]}%"></span>`).join('')}
  ${sit.mi.map((p,i)=>`<span class="tk mi" data-i="${i}" style="left:${p[0]}%;bottom:${p[1]}%;background:${cA};color:${tx}">${p[2]||''}</span>`).join('')}
  <span class="pel" style="left:${sit.pel[0]}%;bottom:${sit.pel[1]}%"></span><em>${t3('ATACÁS ↑','ATACA ↑','ATTACKING ↑')}</em>
  <b class="v19-estado" id="v19-estado">${t3('Situación inicial','Situação inicial','Starting situation')}</b></div>
  <p class="v19-leyenda"><span><i style="background:${cA}"></i>${escapeHTML(S.club.n)}</span><span><i class="el"></i>${escapeHTML((tmp.sit&&tmp.sit.rival&&tmp.sit.rival.club.n)||'')}</span><span class="mini">${t3('11 contra 11 · resaltados, los del problema','11 contra 11 · em destaque, os do problema','11 v 11 · highlighted: the players in the problem')}</span></p>`;
};
// tiro libre frontal a favor: la barrera son tres de los que estaban en el borde del área, no tres más
const _fichasParada74=fichasParada;
fichasParada=function(A){const F=_fichasParada74(A);if(F.el.length>11){const sobran=F.el.length-11;F.el=F.el.filter((p,i)=>!(p[1]===60&&i>=F.el.length-3-sobran-2&&i<7+2)).slice(0,11);}if(F.el.length>11)F.el=F.el.slice(0,11);return F;};
if(typeof window!=='undefined')window.once22=once22;
