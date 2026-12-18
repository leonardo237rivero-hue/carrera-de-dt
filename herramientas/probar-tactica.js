// Desde la raíz, node herramientas/probar-tactica.js
// Prueba local del selector de clubes con almacenamiento efímero.
'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require(require.resolve('playwright',{paths:[__dirname,path.dirname(process.execPath)]}));
require('./probar-clubes.js');
(async()=>{
 const chrome=process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe';
 const browser=await chromium.launch({executablePath:require('node:fs').existsSync(chrome)?chrome:undefined});
 try{
   const u=pathToFileURL(path.resolve(__dirname,'../assets/escenario/revision/clubes.html'));
   u.search=new URLSearchParams({abrir:1,paso:'idea',div:3,club:'Defensor Sporting'});
   const errores=[];
   for(const [width,height] of [[1024,768],[768,1024],[390,844]]){
     const p=await browser.newPage({viewport:{width,height},hasTouch:true,offline:true,reducedMotion:'reduce'});
     p.setDefaultTimeout(10000);
     p.on('pageerror',e=>errores.push(e.message));
     await p.goto(u.href);
     if(width!==390)await p.locator('.e25-estilo[data-id=protagonista]').tap();
     const modelo={def:'medio',ofe:'directo',tdef:'repliegue',tofe:'contra'};
     for(const [fase,id] of Object.entries(modelo)){
       await p.locator('.e25-momento[data-fase='+fase+']').tap();
       await p.locator('[data-orden='+id+']').tap();
       assert.equal(await p.evaluate(k=>tmp.m[k],fase),id);
     }
     await p.locator('[data-fase=abp].e25-momento').tap();
     for(const lado of ['favor','contra']){
       const ordenes=p.locator('.e25-ordenes [data-orden]');
       assert.equal(await ordenes.count(),lado==='favor'?4:3);
       for(let i=0;i<await ordenes.count();i++){
         await ordenes.nth(i).tap();
         assert.equal(await ordenes.nth(i).getAttribute('aria-pressed'),'true');
         await p.locator('.e25-riesgos').tap();
         await p.locator('.e25-notas button').tap();
       }
       if(lado==='favor')await p.locator('.e25-ordenes button').nth(1).tap();
     }
     await p.locator('.e25-libro').tap();
     await p.locator('.e25-entregar').tap();
     await p.locator('.e25-expediente.e25-firma').waitFor();
     assert.deepEqual(await p.evaluate(()=>S.modeloPref),modelo);
     assert.equal(await p.locator('.e25-grafito').count(),0);
     if(width===1024){
       // Armar una situación compatible sin depender del sorteo de la fecha.
       const k=await p.evaluate(()=>{
         firmarProyecto();
         if(window.__sigueIdioma&&necesitaIdioma())elegirIdiomaClub(true);
         S.formacion=S.sistemaPref;S.estilo=S.estiloPref;S.plan=planDelModelo(S.modelo);
         armarTemporada();
         const tt=S.temp,jor=tt.jornadas.find(j=>j.t==='liga'&&j.partidos?.some(p=>tt.equipos[p.a].yo));
         tt.j=tt.jornadas.indexOf(jor);
         const rival=rivalDeJornada(jor);
         tmp={vel:1,pausa:true,saltar:false,posPrev:{},feed:[],tabla:tt.ac?'tabA':'tab'};
         pintarTicker();ir('temporada');
         const c=contextoSituacion(rival);
         for(let i=0;i<200;i++){
           const clave='ensayo-'+i,sit=generarParada(c,clave);
           const idx=opsDe(sit,c).findIndex(o=>['mixta','tlLateral'].includes(o.sol));
           if(idx<0)continue;
           abrirSituacion(jor,rival,sit,c,clave);return idx;
         }
         throw Error('Falta una jugada coincidente');
       });
       await p.locator('.e25-banda[data-etapa=elegir] .bd-marca').nth(k).focus();
       await p.locator('.e25-banda').getByText(/ensayada/i).first().waitFor();
       console.log('OK recuerdo de pelota parada');
     }
     await p.close();
     console.log(width,height,'OK');
   }
   assert.deepEqual(errores,[]);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
