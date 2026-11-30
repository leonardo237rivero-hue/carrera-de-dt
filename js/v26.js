// v26 — Textos con tu voz: lo que Leo reescribe en la planilla "Textos de Carrera de DT" reemplaza al texto original.
// Los textos nuevos viven en js/textos-leo.js (TEXTOS_LEO: [id, texto original, tu versión]). Solo cambian en español.
// Lo que va entre llaves, como {club}, se completa con el dato real del momento.
(function(){
 const lista=(typeof TEXTOS_LEO!=='undefined'?TEXTOS_LEO:[]).filter(x=>x&&x[1]&&x[2]&&x[2].trim()&&x[2].trim()!==x[1]);
 const exactos=new Map(),moldes=[];
 const esc=s=>s.replace(/[.*+?^$()|[\]\\]/g,'\\$&');
 lista.forEach(([id,orig,nuevo])=>{
  if(!/\{[A-Za-z_áéíóúñ0-9]+\}/.test(orig)){exactos.set(orig,nuevo);return;}
  const nombres=[];const re=new RegExp('^'+orig.split(/(\{[A-Za-z_áéíóúñ0-9]+\})/).map(p=>{const m=p.match(/^\{(.+)\}$/);if(m){nombres.push(m[1]);return '([\\s\\S]*?)';}return esc(p);}).join('')+'$');
  moldes.push({re,nombres,nuevo,prefijo:orig.split('{')[0]});
 });
 function cambiar(s){
  if(typeof s!=='string'||!s)return s;
  const e=exactos.get(s);if(e!=null)return e;
  for(const M of moldes){if(M.prefijo&&!s.startsWith(M.prefijo))continue;const m=s.match(M.re);if(m){const v={};M.nombres.forEach((n,i)=>v[n]=m[i+1]);return M.nuevo.replace(/\{([A-Za-z_áéíóúñ0-9]+)\}/g,(x,n)=>v[n]!=null?v[n]:x);}}
  return s;
 }
 window.textoLeo=cambiar;window.TEXTOS_LEO_ACTIVOS=lista.length;
 if(!lista.length)return;
 // 1) lo que pasa por L(): todo t3(...) y los objetos {es,pt,en}
 const _L=L;
 L=function(o){const r=_L(o);return (IDIOMA==='es'||!o||typeof o!=='object'||!o[IDIOMA])?cambiar(r):r;};
 // 2) los textos que están escritos sueltos en las tablas de datos (decisiones, prensa, presidente...)
 const recorrer=(v,prof)=>{if(prof>6||v==null)return v;if(typeof v==='string')return cambiar(v);
  if(Array.isArray(v)){for(let i=0;i<v.length;i++){if(typeof v[i]==='string'){if(v.length===3&&i>0&&v.every(x=>typeof x==='string'))continue;v[i]=cambiar(v[i]);}else recorrer(v[i],prof+1);}return v;}
  if(typeof v==='object'){for(const k of Object.keys(v)){if(k==='pt'||k==='en')continue;if(typeof v[k]==='string')v[k]=cambiar(v[k]);else recorrer(v[k],prof+1);}}return v;};
 ['POOL','POOL_FORMATIVAS','POOL_REPUTACION','POLITICAS_PRENSA','IDOLOS','PREGUNTAS_DT','PREGUNTAS_CAPITAN','TITULARES_EDICION','TITULARES_SUERTE','RANGOS_DT','ARQ','SESGO_PERFIL','RECORDS','CLUB_INFO']
  .forEach(n=>{try{const v=eval(n);recorrer(v,0);}catch(e){}});
})();
