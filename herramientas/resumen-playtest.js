'use strict';
// node herramientas/resumen-playtest.js exportacion1.json exportacion2.json
const fs=require('node:fs');
const archivos=process.argv.slice(2);
if(!archivos.length)throw Error('Indicá uno o más JSON de playtest');
const sesiones=new Map();
for(const f of archivos){
  const {sesiones:datos}=JSON.parse(fs.readFileSync(f,'utf8'));
  for(const s of datos){
    const prev=sesiones.get(s.id);
    if(!prev||duracion(s)>=duracion(prev))sesiones.set(s.id,s);
  }
}
function duracion(s){return s.pantallas.reduce((t,p)=>t+p.ms,0)}
const tiempos=[],salidas=new Map(),fases=new Map();
let voz=0,charlas=0,ordenes=0,gritos=0;
for(const s of sesiones.values()){
  if(s.primeraPelotaMs!=null)tiempos.push(s.primeraPelotaMs);
  if(s.abandono)salidas.set(s.abandono,(salidas.get(s.abandono)||0)+1);
  for(const d of s.decisiones){
    const f=fases.get(d.fase)||[0,0];f[0]+=Number(d.lectura===1);f[1]++;fases.set(d.fase,f)
  }
  charlas+=s.charlas.length;voz+=s.charlas.filter(c=>c.modo==='voz').length;
  ordenes+=Object.values(s.bloque).reduce((a,b)=>a+b,0);gritos+=s.bloque.voz||0
}
const pct=(a,b)=>b?a+'/'+b+' ('+(a*100/b).toFixed(1)+'%)':'—';
console.table([
 ['Sesiones',sesiones.size],['Primera pelota · media',tiempos.length?(tiempos.reduce((a,b)=>a+b,0)/tiempos.length/1000).toFixed(1)+' s':'—'],
 ['Llegaron a la pelota',pct(tiempos.length,sesiones.size)],
 ...Array.from(salidas,([k,n])=>['Abandono · '+k,pct(n,sesiones.size)]),
 ...Array.from(fases,([k,[a,b]])=>['Buena lectura · '+k,pct(a,b)]),
 ['Charlas con voz',pct(voz,charlas)],['Órdenes por voz',pct(gritos,ordenes)]
].map(([metrica,valor])=>({metrica,valor})));
