const fs=require('node:fs'),assert=require('node:assert/strict'),{codigo}=require('./carga');
global.location={search:'?edicion=ficticia'};
eval(codigo()+'\n'+fs.readFileSync(__dirname+'/../js/edicion-ficticia.js','utf8')+`
const fic=window.EdicionFicticia, unicos=new Set();
let total=0;
for(const c of CLUBES){
 const nuevo=fic.clubes.get(c.n);
 assert(nuevo && !nuevo.n.startsWith('Atlético 0'),c.n);
 assert(!unicos.has(nuevo.n),nuevo.n);unicos.add(nuevo.n);
 assert.equal(fic.texto(c.n),nuevo.n,c.n);
 assert.equal(fic.texto(nuevo.n),nuevo.n);
 assert.equal(nombreCancha(c),nuevo.est);
 assert(!escudo(c).includes('escudos/'));
 const visible=fic.texto(bannerClub(c).replace(/<[^>]*>/g,' '));
 assert(visible.includes(nuevo.n)&&!visible.includes(c.n),visible);
 for(const lista of Object.values(PLANTELES[c.n]||{}))for(const item of lista){
   const nom=datoReal(item).nom;
   const t=fic.texto(nom);
   assert(t!==nom&&fic.nombres.get(nom)===t,nom+' -> '+t);
   assert.equal(fic.texto(t),t,nom+' -> '+t);
   total++
 }
}
console.log(PAISES.length+' ligas, '+unicos.size+' clubes y '+total+' registros de plantel verificados');
`);
