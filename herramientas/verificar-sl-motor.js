'use strict';
const verificar=require('./sl-comparar.js');
const assert=require('node:assert/strict');
const banco=require('./sl-pases.json');
async function main() {
  const motor=await import('../js/salida-limpia/motor.js');
  const pases=await import('../js/salida-limpia/pases.js');
  const claves=new Set(), probabilidades=new Set();
  verificar('motor',require('./sl-motor.json'),({partes,dist,azar})=>{
    const evs=partes.map(([indice,aciertos],i)=>{
      const [j]=banco[indice];
      const [resultados]=pases.analizar_secuencia(j);
      const tramos=pases.pases_de(j).map((p,k)=>{
        const [prob,factores]=resultados[k];
        return {...p,prob,factores,ok:aciertos[k]};
      });
      const ev=motor.evaluar_jugada(i+1,tramos,tramos[0].desde,Object.values(j.propios),j.rivales.map(r=>r.pos));
      claves.add(ev.clave);
      return ev;
    });
    const final=motor.resolver_finalizacion(evs,dist,()=>azar);
    probabilidades.add(final.prob);
    return [evs,evs.map(motor.desglose),final,motor.puntuacion_secuencia(evs),motor.puntuacion_secuencia(evs,final)];
  });
  assert.deepEqual(claves,new Set(Object.keys(motor.BASE)));
  assert.deepEqual(probabilidades,new Set([10,25,40,60,85]));
  assert.equal(motor.resolver_finalizacion([],200,()=>.25).gol,false);
  assert.equal(motor.en_zona_finalizacion(-650),true);
}
main().catch(e=>{console.error(e);process.exitCode=1});
