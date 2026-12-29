'use strict';
const assert = require('node:assert/strict');
const {isDeepStrictEqual} = require('node:util');

// Comparación estructural estricta, incluidas coordenadas y orden de factores.
function verificar(nombre, casos, calcular) {
  assert.equal(casos.length, 2000);
  let diferencias=0, primera;
  for (const [i,[entrada,esperado]] of casos.entries()) {
    const real=calcular(entrada);
    if (!isDeepStrictEqual(real,esperado)) {
      diferencias++;
      primera??={i,real,esperado};
    }
  }
  console.log('Salida Limpia · '+nombre+' · '+casos.length+' casos · '+diferencias+' diferencias');
  if (primera) {
    console.error('Primer caso distinto en '+nombre+': '+primera.i);
    assert.deepStrictEqual(primera.real,primera.esperado);
  }
}
module.exports=verificar;
