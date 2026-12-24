const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const sandbox={self:{addEventListener(){}}};
vm.runInNewContext(fs.readFileSync(path.join(root,'sw.js'),'utf8')+'\nglobalThis.precache=PRECACHE;',sandbox);
const urls=[...html.matchAll(/(?:src|href)="((?:js|css)\/[^\"]+)"/g)].map(m=>m[1]);
assert(urls.length>25);
for(const u of urls){assert(u.endsWith('?v=73.12.0'),u);assert(sandbox.precache.includes(u),'No precache: '+u);assert(fs.existsSync(path.join(root,u.split('?')[0])),u);}
const escenario=sandbox.precache.filter(u=>u.startsWith('assets/escenario/'));
for(const n of ['ciudad','charla-tecnico','charla-grupo','charla-replica','charla-grupo-tela','charla-replica-tela']){
 const u='assets/escenario/aromos/'+n+'.webp';assert(escenario.includes(u),'No precache: '+u);
}
for(const u of escenario)assert(fs.existsSync(path.join(root,u)),'Falta recurso de Escenario 2.5D: '+u);
for(const tam of ['chica','grande']){
 for(const n of ['inicio-tunel','inicio-tunel-vertical','pasto','tecnico','banco','lluvia','ayudante-banco','encuentro-predio','encuentro-ronda']){
  const u='assets/escenario/'+tam+'/'+n+'.webp';assert(escenario.includes(u),'No precache: '+u);
 }
}
const rostros=fs.readdirSync(path.join(root,'assets/escenario/rostros')).filter(n=>n.endsWith('.webp'));
// La versión pequeña también cubre una primera entrada sin red desde escritorio.
for(const n of ['ayudante-cuaderno','ayudante-lapiz','bernabeu','mesa-bernabeu','mesa-vertical','mesa-dt','mesa-respuesta',
 'inicio-vestuario','inicio-edades','inicio-memorias','presidente','directiva-boca','directiva-river','directiva-barcelona','directiva-penarol',
 'presidencia','dirigente','contraplano',
 'despacho-barrio','despacho-grande','mesa','sala','ventana','cafe','carpeta','taza','pizarrita','folio',
 'magnetica','contrato','flash','fuego','humo','papeles','banco','tecnico','lluvia','grito','vidrio','cielo','radio','tablero']){
 const url='assets/escenario/chica/'+n+'.webp';
 assert(escenario.includes(url),'No precache: '+url);
 assert(fs.existsSync(path.join(root,'assets/escenario/grande/'+n+'.webp')),n);
}
for(const f of ['v30/entrenamiento','v31/oficina-media','v31/ciudad-deportiva-media','v31/estadio-chico','v31/estadio-medio']){
 const url='assets/'+f+'.jpg';
 assert(sandbox.precache.includes(url)&&fs.existsSync(path.join(root,url)),url);
}
const escudos=sandbox.precache.filter(u=>u.startsWith('escudos/'));
assert(new Set(escudos).size>=89,'Faltan escudos del catálogo');
for(const u of escudos)assert(fs.existsSync(path.join(root,u)),u);
assert.equal(new Set(sandbox.precache).size,sandbox.precache.length,'Recurso duplicado en el precache');
assert(rostros.length>=24);
for(const n of rostros)assert(escenario.includes('assets/escenario/rostros/'+n),'Falta retrato en el precache: '+n);
const arte=sandbox.precache.filter(u=>u.startsWith('assets/v14/'));
assert.equal(arte.length,15);
for(const u of arte)assert(fs.existsSync(path.join(root,u)),'Falta arte: '+u);
const nuevos=sandbox.precache.filter(u=>u.startsWith('assets/v15/')||u.startsWith('assets/audio/'));
assert.equal(nuevos.length,8);
for(const u of nuevos){const p=path.join(root,u);assert(fs.existsSync(p),'Falta recurso: '+u);if(u.endsWith('.jpg'))assert(fs.statSync(p).size<400000,'Imagen demasiado pesada: '+u);}
const lugares=sandbox.precache.filter(u=>u.startsWith('assets/v15.1/'));
assert.equal(lugares.length,6);
for(const u of lugares){const p=path.join(root,u);assert(fs.existsSync(p),'Falta lugar: '+u);assert(fs.statSync(p).size<400000,'Imagen demasiado pesada: '+u);}
for(const club of ['penarol','nacional','barcelona']){const u='escudos/'+club+'.png';assert(sandbox.precache.includes(u));assert(fs.existsSync(path.join(root,u)));}
const ampliacion=sandbox.precache.filter(u=>u.startsWith('assets/v16.1/'));
assert.equal(ampliacion.length,34);
for(const u of ampliacion){const p=path.join(root,u);assert(fs.existsSync(p),'Falta lugar: '+u);assert(fs.statSync(p).size<400000,'Imagen demasiado pesada: '+u);}
const renders=sandbox.precache.filter(u=>u.startsWith('assets/escudos-3d/'));
assert.equal(renders.length,0,'Los modelos archivados no se descargan al jugar');
// Las ilustraciones de v31 ya no se prueban en el navegador: tienen que estar todas.
const fuente31=fs.readFileSync(path.join(root,'js/v31.js'),'utf8'),lista31=k=>[...new RegExp('const '+k+'=\\[([\\s\\S]*?)\\];').exec(fuente31)[1].matchAll(/'([^']+)'/g)].map(m=>m[1]);
for(const k of ['V30','V31'])for(const n of lista31(k))assert(fs.existsSync(path.join(root,'assets',k.toLowerCase(),n+'.jpg')),'Falta ilustración: '+n);
console.log('OK: '+urls.length+' scripts/estilos, '+rostros.length+' retratos, banco, predio, 40 lugares de 20 clubes, escudos 2D y arte/audio anterior disponibles offline.');
