// Mide el motor de sentido contra el corpus. Falla solo si alguna negación se lee al revés
// o si el acierto de la capa local cae debajo del piso acordado.
const assert=require('assert');
const {codigo}=require('./carga');
eval(codigo());
const corpus=require('./corpus-sentido');
const M=globalThis.MotorSentido;assert(M,'MotorSentido no cargó');
const plantel=['Juan Martínez','Diego Rodríguez','Pablo Cabrera','Nicolás Silva','Matías Núñez'].map(nom=>({nom}));
let okActo=0,okDest=0;const fallos=[],negMal=[];
const porActo={};
corpus.forEach(c=>{
 const s=M.leerFrase(c.f,{plantel,dif:c.dif||0,fase:'entretiempo'});
 const dest=c.dest||'grupo';
 const bien=s.acto===c.acto;if(bien)okActo++;else fallos.push(`  [${c.acto} → ${s.acto}] ${c.f}`);
 if(s.destinatario===dest)okDest++;
 (porActo[c.acto]=porActo[c.acto]||[0,0])[1]++;if(bien)porActo[c.acto][0]++;
 if(c.neg&&(['culpar','amenazar'].includes(s.acto)||s.calidez<0))negMal.push(c.f);
});
const n=corpus.length,pA=okActo/n,pD=okDest/n;
console.log(`Corpus: ${n} frases · acto ${Math.round(pA*100)}% · destinatario ${Math.round(pD*100)}%`);
console.log(Object.entries(porActo).map(([a,[b,t]])=>`${a} ${b}/${t}`).join(' · '));
if(process.argv.includes('-v'))console.log(fallos.join('\n'));
// oyentes: la misma frase cae distinto según el carácter
const s=M.leerFrase('Muy lindo lo de ustedes, eh.',{dif:-3});
const r=['lider','nervioso','calenton'].map(p=>M.reaccionDe({id:p,perfil:p,confianza:50},s));
assert(r.every(x=>['cerrado','incomodo','duda','desafiante'].includes(x.estado)),'la ironía no puede caer bien: '+JSON.stringify(r));
const t=M.leerFrase('Martínez, vos cerrás por adentro cuando sube el lateral.',{plantel});
const rm=M.reaccionDe({id:'m',nombre:'Juan Martínez',perfil:'frio',confianza:50},t);
assert(rm.intensidad===2&&['acuerdo','atento','encendido'].includes(rm.estado),'el nombrado tiene que reaccionar: '+JSON.stringify(rm));
assert.deepStrictEqual(negMal,[],'negaciones leídas al revés: '+negMal.join(' | '));
assert(pA>=0.8,`acierto de acto bajo: ${Math.round(pA*100)}%`);
console.log('OK: motor de sentido (negaciones sanas, oyentes coherentes).');
