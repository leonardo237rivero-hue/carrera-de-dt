'use strict';
const verificar=require('./sl-comparar.js');
const assert=require('node:assert/strict');

async function main() {
  const r=await import('../js/salida-limpia/rival.js');
  const presion=new Set(), castigos=new Set();
  verificar('rival',require('./sl-rival.json'),([nombre,goles,posiciones,fijos,pases,repeticiones])=>{
    const perfil=r.perfil_con_urgencia(r.PERFILES[nombre],goles);
    const reaccion=r.reaccion(posiciones,pases,perfil,fijos);
    for (const grupo of reaccion[1]) presion.add(grupo.length);
    let memoria={};
    for(let i=0;i<repeticiones;i++) memoria=r.registrar(Object.freeze(memoria),pases);
    const k=r.pase_clave(pases), clave=k===null?null:r.patron(pases[k]);
    const castigo=r.castigo_memoria(memoria,pases,perfil);
    castigos.add(castigo[1]);
    return [perfil,reaccion,k,clave,clave?r.texto_patron(clave):null,memoria,castigo];
  });
  assert.deepEqual(presion,new Set([0,1,2]));
  assert.deepEqual(castigos,new Set([0,10,16]));
  // Empates en el radio límite: prevalece el orden original, salvo marca fija.
  const pase={desde:[150,0],hasta:[0,0]};
  const rivales=[[380,0],[-380,0]];
  assert.deepEqual(r.reaccion(rivales,[pase],r.PERFILES.AMATEUR)[1],[[0]]);
  assert.deepEqual(r.reaccion(rivales,[pase],r.PERFILES.AMATEUR,[0])[1],[[1]]);
  assert.equal(r.pase_clave([pase,pase]),0);
  assert.deepEqual(r.patron({hasta:[550,-300]}),[2,1,'pie']);
  assert.deepEqual(r.patron({hasta:[-350,300]}),[3,1,'pie']);
}
main().catch(e=>{console.error(e);process.exitCode=1});
