'use strict';
const verificar = require('./sl-comparar.js');
const assert = require('node:assert/strict');
const casos = require('./sl-pases.json');
async function main(){
  const p=await import('../js/salida-limpia/pases.js');
  assert.deepEqual(p.analizar_secuencia({seq:[]}),[[],null]);
  assert.equal(p.fuera_de_juego(-130,300,[[-100,50]]),false);
  assert.equal(p.fuera_de_juego(-131,300,[[-100,50]]),true);
  assert.equal(p.dist_pt_seg(3,4,0,0,0,0),5);
  // Conservar las dos penalizaciones del patrón leído (-10 y -16).
  const factores=new Set();
  verificar('pases',casos,j=>{
    const salida=p.analizar_secuencia(j);
    for(const [,fs] of salida[0]) for(const f of fs)
      factores.add(f.replace(/MID\d+/g,'J').replace(/\d+v\d+/g,'NvM'));
    return salida;
  });
  console.log(factores.size+' variantes de factores');
  assert.equal(factores.size,29);
}
main().catch(e=>{console.error(e);process.exitCode=1});
