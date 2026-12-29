// Datos planos como sl_pases.py. Una secuencia devuelve [resultados, reacción].
// Cada resultado contiene [probabilidad, factores en orden, id que tapa o null].
import * as rival from './rival.js';

export const INTERCEPT_RADIUS = 250, BALL_SPEED_UU = 30, MIN_PASS_TICKS = 20, MAX_PASS_TICKS = 95, X_MITAD = 100;
const limitar = p=>Math.max(5, Math.min(97,p));
const distancia = ([x,y],[a,b])=>Math.sqrt((x-a)**2+(y-b)**2);
export const short_label = id=>id.replace(/^[^_]*_[^_]*_/,'');
export function dist_pt_seg(px,py,ax,ay,bx,by) {
  const dx=bx-ax, dy=by-ay, l2=dx*dx+dy*dy;
  const t=l2<1 ? 0 : Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/l2));
  return distancia([px,py],[ax+t*dx,ay+t*dy]);
}

export function analizar_pase(desde,receptor,rivales,propios,eff=null,destino=null,eff_recv=null) {
  const [x,y]=desde, meta=destino??receptor, [a,b]=meta;
  const largo=distancia(desde,meta), k=Math.min(120,.3*largo)/Math.max(1,largo);
  const salida=eff?.length?eff:rivales;
  let linea=Infinity, zona=Infinity, tapa=null;
  const R=INTERCEPT_RADIUS;
  salida.forEach((pos,i)=>{
    const d=dist_pt_seg(...pos,x+(a-x)*k,y+(b-y)*k,a,b);
    if (d<linea) {
      linea=d;
      if (d<R*1.8) tapa=i;
    }
    zona=Math.min(zona,distancia(eff_recv?.[i]??pos,meta));
  });
  let p=62;
  const factores=[];
  function sumar(n,texto) { p+=n; factores.push(texto); }
  if (linea>=R*2.2) sumar(22,'Linea limpia +22');
  else if (linea>=R*1.3) sumar(8,'Linea libre +8');
  else if (linea>=R*.7) sumar(-8,'Linea comprometida -8');
  else sumar(-20,'Linea TAPADA -20');
  if (zona>=R*1.6) sumar(12,'Zona libre +12');
  else if (zona<R) sumar(-14,'Zona presionada -14');
  if (largo>1600) sumar(-12,'Pase largo -12');
  else if (largo>900) sumar(-5,'Pase medio -5');
  const centro=[(x+a)/2,(y+b)/2], radio=Math.max(500,largo*.6);
  const dentro=pos=>distancia(pos,centro)<radio;
  const n=propios.filter(dentro).length, m=salida.filter(dentro).length;
  if (n-m>=2) sumar(12,'Sup. numerica '+n+'v'+m+' +12');
  else if (n-m<=-2) sumar(-8,'Inf. numerica '+n+'v'+m+' -8');
  return [limitar(p),factores,tapa];
}
export function fuera_de_juego(rx,px,rivales) {
  return rx<X_MITAD && rivales.length>0 && rx<Math.min(px,...rivales.map(p=>p[0]))-30;
}
export function espacio_dest(j,i) {
  if (j.espacio?.[i]) return j.espacio[i];
  if (i+1>=j.seq.length) return null;
  const id=j.seq[i+1];
  if (j.desmarques?.[id]) return j.desmarques[id].destino;
  const [x,y]=j.propios[id];
  return [Math.max(-1100,x-600),Math.max(-860,Math.min(860,y+(y>600?-80:y< -600?80:0)))];
}
export function pases_de(j) {
  return j.seq.slice(1).map((id,i)=>{
    const desde=j.propios[j.seq[i]], tipo=j.tipos?.[i]??'pie';
    const hasta=tipo==='espacio'?espacio_dest(j,i):j.propios[id];
    const ticks=Math.trunc(Math.max(MIN_PASS_TICKS,Math.min(MAX_PASS_TICKS,distancia(desde,hasta)/BALL_SPEED_UU)));
    const control=rival.CONTROL_TICKS[j.recepcion?.[i]]??rival.CONTROL_TICKS.null;
    return {desde,hasta,tipo,ticks,control};
  });
}
function personal(j,id) {
  const m=j.marcas?.[id];
  return m?.tipo==='personal' && m.marca!=null;
}
export function reaccion(j) {
  if (j.seq.length<2 || !j.perfil) return null;
  const campo=j.rivales.flatMap((r,i)=>r.gk?[]:[i]);
  const fijos=campo.flatMap((k,n)=>personal(j,j.rivales[k].id)?[n]:[]);
  return [campo,...rival.reaccion(campo.map(i=>j.rivales[i].pos),pases_de(j),j.perfil,fijos)];
}
export function eff_positions(j,i,react=null) {
  const eff=j.rivales.map(r=>r.pos);
  if (react) {
    const [campo,est]=react, k=Math.max(0,Math.min(i,est.length-1));
    campo.forEach((idx,n)=>eff[idx]=est[k][n]);
  }
  j.rivales.forEach(({id},idx)=>{
    if (!personal(j,id)) return;
    const dm=j.desmarques?.[j.marcas[id].marca];
    if (dm && i>=({antes:0,durante:1,despues:2}[dm.timing]??99)) eff[idx]=dm.destino;
  });
  return eff;
}

export function analizar_secuencia(j) {
  const {seq,propios,rivales,desmarques={}}=j;
  if (seq.length<2) return [[],null];
  const riv=rivales.map(r=>r.pos), prop=Object.values(propios);
  const react=reaccion(j), pases=pases_de(j), res=[];
  // Se aplican los topes después de cada factor, nunca sobre la suma final.
  function ajustar(i,n,texto) {
    res[i][0]=limitar(res[i][0]+n);
    res[i][1].push(texto);
  }
  pases.forEach(({desde,tipo,hasta},i)=>{
    const eff=eff_positions(j,i,react), llegada=react?eff_positions(j,i+1,react):null;
    const id=seq[i+1], rec=propios[id];
    const [p,f,k]=analizar_pase(desde,rec,riv,prop,eff,hasta,llegada);
    res.push([p,f,k===null?null:rivales[k].id]);
    if (desmarques[id]?.tipo!=='ruptura' && fuera_de_juego(rec[0],desde[0],eff.filter((_,n)=>!rivales[n].gk))) {
      res[i][0]=5;
      f.push('FUERA DE JUEGO: receptor adelantado');
    }
    if (tipo==='espacio') ajustar(i,-5,'Pase al ESPACIO -5');
    if (j.automatismo) ajustar(i,10,'Automatismo +10');
  });
  if (res.length>=2 && res[0][0]>=50 &&
      eff_positions(j,1,react).every(p=>distancia(p,propios[seq[2]])>=INTERCEPT_RADIUS*1.5))
    ajustar(1,18,'TERCER HOMBRE libre +18');

  if (riv.length) {
    const campo=rivales.filter(r=>!r.gk);
    const linea=campo.length?Math.min(...campo.map(r=>r.pos[0])):-1250;
    for (const [id,dm] of Object.entries(desmarques)) {
      if (dm.tipo!=='ruptura') continue;
      const n=short_label(id), idx=seq.indexOf(id), i=idx<0?res.length-1:Math.max(0,idx-1);
      const espalda=dm.destino[0]<linea+60, tiempo=dm.timing??'reactivo';
      if (tiempo==='antes' && espalda) ajustar(i,-18,'FUERA DE JUEGO '+n+' -18');
      else if (tiempo==='reactivo') {
        if (espalda) ajustar(i,14,'RUPTURA leida '+n+' +14');
        else ajustar(i,7,'Desmarque reactivo '+n+' +7');
      } else if (tiempo==='durante' && espalda) ajustar(i,8,'Ruptura sincronizada '+n+' +8');
      else if (tiempo==='despues' && espalda) ajustar(i,-6,'Ruptura tardia '+n+' -6');
    }
    res.forEach((_,i)=>{
      const id=seq[i+1], n=short_label(id), rec=propios[id];
      const presion=riv.some(p=>distancia(p,rec)<INTERCEPT_RADIUS*1.7);
      const sigue=i+1<res.length;
      switch (j.recepcion?.[i]) {
        case 'orientado':
          if (presion) ajustar(i,-10,'Orientado bajo presion '+n+' -10');
          else if (sigue) ajustar(i+1,8,'Recepcion orientada '+n+' +8');
          break;
        case 'primera':
          if (presion) ajustar(i,8,'De primera vence presion '+n+' +8');
          else ajustar(i,-4,'De primera innecesaria '+n+' -4');
          if (sigue) ajustar(i+1,-6,'De primera, menos control '+n+' -6');
          break;
        case 'espaldas':
          if (presion) ajustar(i,10,'De espaldas protege '+n+' +10');
          if (sigue && propios[seq[i+2]][0]<rec[0]-80) ajustar(i+1,-10,'De espaldas no progresa '+n+' -10');
          else if (sigue) ajustar(i+1,8,'Descarga al tercer hombre '+n+' +8');
      }
    });
  }
  if (j.memoria!=null && j.perfil) {
    const [k,pts]=rival.castigo_memoria(j.memoria,pases,j.perfil);
    if (k!=null) ajustar(k,-pts,'RIVAL TE LEYO el patron -'+pts);
  }
  return [res,react];
}
