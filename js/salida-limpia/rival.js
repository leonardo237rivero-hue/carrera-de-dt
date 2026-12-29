// Coordenadas de Unreal, tiempos en cuadros de 1/60 s. El ataque va hacia X decreciente.
export const VEL_RIVAL = 8, ACCEL_TICKS = 13, PRESS_STOP = 90;
export const X_MIN = -1130, X_MAX = 1400, Y_MIN = -860, Y_MAX = 860;
export const CONTROL_TICKS = Object.freeze({primera:6, orientado:18, espaldas:30, null:24});
export const PERFILES = Object.freeze({
  AMATEUR: Object.freeze({nombre:'AMATEUR', retardo:22, radio_press:380, n_press:1, bascula:.25, paso:.25, memoria:null, castigo:0}),
  PROFESIONAL: Object.freeze({nombre:'PROFESIONAL', retardo:12, radio_press:520, n_press:1, bascula:.5, paso:.4, memoria:3, castigo:10}),
  ELITE_BIELSA: Object.freeze({nombre:'ELITE BIELSA', retardo:5, radio_press:700, n_press:2, bascula:.7, paso:.55, memoria:2, castigo:16})
});
export const ORDEN_PERFILES = Object.freeze(Object.keys(PERFILES));

export function perfil_con_urgencia(perfil, goles) {
  const u = Math.max(0, Math.min(2, Math.trunc(goles)));
  return {...perfil, radio_press:perfil.radio_press * (1 + .15*u),
    retardo:u ? Math.max(2, perfil.retardo - 3*u) : perfil.retardo};
}

// Math.hypot de V8 puede diferir un bit de Python. Conservar el resto de
// cada cuadrado y corregir la raíz antes de propagarlo al próximo pase.
function restoCuadrado(x) {
  const t = 134217729*x, alto = t - (t-x), bajo = x-alto;
  return ((alto*alto - x*x) + 2*alto*bajo) + bajo*bajo;
}
function distancia(a,b) {
  const x = a[0]-b[0], y = a[1]-b[1], suma = x*x + y*y;
  if (!suma) return 0;
  const error = x*x >= y*y ? (x*x-suma)+y*y : (y*y-suma)+x*x;
  const h = Math.sqrt(suma);
  const resto = (suma-h*h) + error + restoCuadrado(x) + restoCuadrado(y) - restoCuadrado(h);
  return h + resto/(2*h);
}

export function distancia_carrera(ticks, retardo) {
  const t = Math.max(0, ticks-retardo);
  return t <= ACCEL_TICKS ? .5*VEL_RIVAL*t*t/ACCEL_TICKS : VEL_RIVAL*(t-ACCEL_TICKS*.5);
}
function hacia(p,q,dist,freno=0) {
  const largo = distancia(p,q);
  if (largo <= freno || largo < 1e-6) return p;
  const k = Math.min(dist,largo-freno)/largo;
  return [p[0]+(q[0]-p[0])*k, p[1]+(q[1]-p[1])*k];
}
function limitar([x,y]) {
  return [Math.max(X_MIN,Math.min(X_MAX,x)), Math.max(Y_MIN,Math.min(Y_MAX,y))];
}

export function reaccion(rivales, pases, perfil, fijos=[]) {
  const marcas = new Set(fijos), estados = [rivales.map(p=>[...p])], presionan = [];
  for (const {desde:a,hasta:b,ticks=40,control=CONTROL_TICKS.null} of pases) {
    const pos = estados.at(-1);
    const corre = distancia_carrera(ticks+control,perfil.retardo);
    const saltan = pos.map((p,i)=>({i,d:distancia(p,b)}))
      .filter(({i,d})=>!marcas.has(i) && d<=perfil.radio_press)
      .sort((a,b)=>a.d-b.d).slice(0,perfil.n_press).map(o=>o.i);
    const dx = perfil.paso*(b[0]-a[0]), dy = perfil.bascula*(b[1]-a[1]);
    estados.push(pos.map((p,i)=>{
      if (marcas.has(i)) return [...p];
      if (saltan.includes(i)) return limitar(hacia(p,b,corre,PRESS_STOP));
      return limitar(hacia(p,limitar([p[0]+dx,p[1]+dy]),corre*.8));
    }));
    presionan.push(saltan);
  }
  return [estados,presionan];
}

export function pase_clave(pases) {
  let mejor = null, avance = -Infinity;
  pases.forEach(({desde,hasta},i)=>{
    const dx = desde[0]-hasta[0];
    if (dx>avance) { mejor=i; avance=dx; }
  });
  return avance<150 ? null : mejor;
}
export function patron({hasta:[x,y],tipo='pie'}) {
  return [x>550?1:x>-350?2:3, y< -300?0:y<=300?1:2, tipo];
}
export function texto_patron([t,c,tipo]) {
  return (tipo==='espacio'?'ESPACIO':'PIE')+' '+['IZQ','CENTRO','DER'][c]+' T'+t;
}
// Las tuplas Python se serializan como "tercio,carril,tipo". Conservar
// la memoria recibida para poder evaluar varias alternativas sin sesgo.
export function registrar(memoria,pases) {
  const k = pase_clave(pases);
  if (k===null) return {...memoria};
  const clave = patron(pases[k]).join(',');
  return {...memoria,[clave]:(memoria[clave]??0)+1};
}
export function castigo_memoria(memoria,pases,perfil) {
  const k = pase_clave(pases);
  if (perfil.memoria!=null && k!==null && (memoria[patron(pases[k]).join(',')]??0)>=perfil.memoria)
    return [k,perfil.castigo];
  return [null,0];
}
