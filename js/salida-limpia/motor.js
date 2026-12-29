// Puntuación táctica de Salida Limpia. La tirada de gol la aporta el llamador.
export const X_ARCO_PROPIO=1450, X_ARCO_RIVAL=-1250, LIMITE_T1=550, LIMITE_T2=-350, X_FINALIZACION=-650;
export const RADIO_SUPERIORIDAD=950, ADELANTE_SUP=300, DIST_LLEGADA_SUCIA=200, DIST_LLEGADA_PRESION=425;
export const JUGADAS=Object.freeze({
  1:Object.freeze({nombre:'SALIDA',objetivo_x:LIMITE_T1,rival:'presiona alto',texto_obj:'supera la presion'}),
  2:Object.freeze({nombre:'PROGRESION',objetivo_x:LIMITE_T2,rival:'bloque medio',texto_obj:'avanza al ultimo tercio'}),
  3:Object.freeze({nombre:'LLEGADA',objetivo_x:X_FINALIZACION,rival:'bloque bajo',texto_obj:'llega limpio a finalizar'})
});
export const BASE=Object.freeze({LIMPIA:100,SIN_AVANCE:40,PERDIDA_LEJOS:-30,PERDIDA_CERCA:-70,DESPERDICIO:-90,SUCIA:-20});
export const ETIQUETA=Object.freeze({
  LIMPIA:'LIMPIA',SIN_AVANCE:'SIN AVANCE',PERDIDA_LEJOS:'PERDIDA',PERDIDA_CERCA:'PERDIDA CERCA DEL ARCO',
  DESPERDICIO:'JUGADA CLARA DESPERDICIADA',SUCIA:'PERDIDA ESPERABLE'
});

export const tercio_de_x=x=>x>LIMITE_T1?1:x>LIMITE_T2?2:3;
export const en_zona_finalizacion=x=>x<=X_FINALIZACION;
export function superioridad([x,y],propios,rivales) {
  const cx=x-ADELANTE_SUP;
  const cerca=([a,b])=>(a-cx)**2+(b-y)**2<=RADIO_SUPERIORIDAD**2;
  const np=propios.filter(cerca).length, nr=rivales.filter(cerca).length;
  return [np-nr,np,nr];
}
export function texto_superioridad(dif,np,nr) {
  return np+'v'+nr+(dif>=2?' CLARA':dif===1?'':dif===0?' IGUALDAD':' INFERIORIDAD');
}
export const mod_oportunidad=dif=>dif>=2?1.5:dif===1?1.2:dif===0?1:.8;

export function riesgo_pase(desde,hasta,tipo,rivales) {
  const avance=desde[0]-hasta[0];
  if (tipo==='espacio') return 'alto';
  if (avance<100) return 'bajo';
  const superados=rivales.filter(([x])=>hasta[0]<x && x<desde[0]).length;
  return superados>=2 || avance>1400 ? 'alto' : 'medio';
}
export function riesgo_jugada(riesgos) {
  if (riesgos.includes('alto')) return 'alto';
  return !riesgos.length || riesgos.includes('medio') ? 'medio' : 'bajo';
}
export function mod_riesgo(riesgo,ok) {
  if (riesgo==='alto') return ok?1.3:1.4;
  if (riesgo==='bajo') return ok ? .9 : .7;
  return 1;
}
export function tipo_error(factores) {
  const txt=factores.join(' ').toUpperCase();
  if (txt.includes('FUERA DE JUEGO')) return 'LINEA CORTADA';
  if (txt.includes('TARDIA')) return 'FUERA DE TIEMPO';
  if (/TAPADA|COMPROMETIDA/.test(txt)) return 'INTERCEPCION';
  return /PRESIONADA|BAJO PRESION/.test(txt)?'ANTICIPACION':'INTERCEPCION';
}

// round de Python resuelve un empate hacia el entero par, también en pérdidas.
function entero(n) {
  const piso=Math.floor(n);
  return n-piso===.5 ? piso+Math.abs(piso%2) : Math.round(n);
}
// Suma compensada de Python 3.12 para las tres contribuciones ponderadas.
function sumar(valores) {
  let total=0,resto=0;
  for (const v of valores) {
    const t=total+v;
    resto+=Math.abs(total)>=Math.abs(v)?(total-t)+v:(v-t)+total;
    total=t;
  }
  return total+resto;
}

export function evaluar_jugada(jugada,pases,pelota_inicio,propios,rivales) {
  if (!pases.length) throw new RangeError('Se necesita al menos un pase');
  const info=JUGADAS[jugada]??JUGADAS[1];
  const sup=superioridad(pelota_inicio,propios,rivales), dif=sup[0];
  const riesgo=riesgo_jugada(pases.map(p=>riesgo_pase(p.desde,p.hasta,p.tipo,rivales)));
  const fallo=pases.find(p=>!p.ok);
  const calidad_diseno=sumar(pases.map(p=>p.prob))/pases.length;
  let oportunidad=mod_oportunidad(dif), riesgoAplicado=mod_riesgo(riesgo,!fallo);
  let clave, pelota_fin, progreso=false, especial=null, error=null;
  if (!fallo) {
    pelota_fin=[...pases.at(-1).hasta];
    progreso=pelota_fin[0]<=info.objetivo_x;
    clave=progreso?'LIMPIA':'SIN_AVANCE';
    if (progreso && riesgo==='alto' && dif>=1) {
      riesgoAplicado=1.5;
      especial='RIESGO CORRECTO';
    }
  } else {
    pelota_fin=fallo.desde.map((x,i)=>(x+fallo.hasta[i])/2);
    error=tipo_error(fallo.factores??[]);
    if (tercio_de_x(pelota_fin[0])===1) {
      clave='PERDIDA_CERCA';
      oportunidad=1;
    } else if (dif>=2) clave='DESPERDICIO';
    else if (dif<=0 && calidad_diseno<50) {
      clave='SUCIA';
      oportunidad=riesgoAplicado=1;
    } else clave='PERDIDA_LEJOS';
  }
  const base=BASE[clave];
  return {jugada,nombre:info.nombre,clave,etiqueta:ETIQUETA[clave],limpia:!fallo,progreso,sigue:progreso,
    base,mod_oportunidad:oportunidad,mod_riesgo:riesgoAplicado,riesgo,superioridad:dif,
    sup_texto:texto_superioridad(...sup),calidad_diseno,especial,error,pelota_inicio:[...pelota_inicio],
    pelota_fin,puntos:entero(base*oportunidad*riesgoAplicado)};
}
export function desglose(ev) {
  const signo=n=>n>=0?'+'+n:String(n);
  return 'J'+ev.jugada+' '+ev.nombre+': '+ev.etiqueta+'  '+signo(ev.base)+
    ' x'+ev.mod_oportunidad.toFixed(1)+' x'+ev.mod_riesgo.toFixed(1)+' = '+signo(ev.puntos);
}
export const calidad_jugada=puntos=>Math.max(0,Math.min(1,puntos/150));
export function calidad_llegada(evals) {
  const pesos=[0,.2,.3,.5];
  return sumar(evals.map(e=>(pesos[e.jugada]??0)*calidad_jugada(e.puntos)));
}
export const presion_llegada=d=>d<DIST_LLEGADA_SUCIA?'sucia':d<DIST_LLEGADA_PRESION?'presion':'limpia';
export function prob_gol(calidad,presion) {
  if (presion==='sucia') return 10;
  if (presion==='presion') return 25;
  return calidad>=.75?85:calidad>=.5?60:40;
}
export function texto_llegada(calidad,presion) {
  if (presion==='sucia') return 'LLEGADA SUCIA';
  if (presion==='presion') return 'LLEGADA CON PRESION';
  return 'LLEGADA LIMPIA - '+(calidad>=.75?'ALTA CALIDAD':calidad>=.5?'CALIDAD MEDIA':'CALIDAD BAJA');
}
export function bonus_finalizacion(gol,prob) {
  if (!gol) return prob>=60?30:0;
  return prob>=85?150:prob>=60?100:60;
}
export function resolver_finalizacion(evals,distancia,rng) {
  const calidad=calidad_llegada(evals), presion=presion_llegada(distancia);
  const prob=prob_gol(calidad,presion), tirada=rng()*100, gol=tirada<prob;
  let peor=null;
  for (const ev of evals)
    if (!peor || calidad_jugada(ev.puntos)<calidad_jugada(peor.puntos)) peor=ev;
  return {calidad,presion,prob,tirada,gol,texto:texto_llegada(calidad,presion),
    bonus:bonus_finalizacion(gol,prob),peor_jugada:peor?.jugada??null};
}
export function puntuacion_secuencia(evals,final=null) {
  return evals.reduce((total,e)=>total+e.puntos,0)+(final?.bonus??0);
}
