// Ejecutar desde la raíz con Chrome y Playwright instalados.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),z=require('node:zlib');
const {chromium}=require(require.resolve('playwright',{paths:[__dirname,path.dirname(process.execPath)]}));
const root=process.cwd();
const server=http.createServer((req,res)=>{
 const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(!file.startsWith(root+path.sep)||!fs.statSync(file,{throwIfNoEntry:false})?.isFile()){res.writeHead(404);return res.end()}
 let data=fs.readFileSync(file);
 const ext=path.extname(file).slice(1);
 res.setHeader('Content-Type',({js:'text/javascript',css:'text/css',html:'text/html',mp4:'video/mp4',mp3:'audio/mpeg',webp:'image/webp',jpg:'image/jpeg'})[ext]||'application/octet-stream');
 if(['html','js','css','svg'].includes(ext)){data=z.gzipSync(data);res.setHeader('Content-Encoding','gzip')}
 res.setHeader('Content-Length',data.length);res.end(data)
});
server.listen(0,'127.0.0.1',async()=>{
 let browser;
 try{
 browser=await chromium.launch({channel:'chrome'});
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,serviceWorkers:'block'});
 const c=await p.context().newCDPSession(p);
 await c.send('Network.enable');
 await c.send('Network.emulateNetworkConditions',{offline:false,latency:80,downloadThroughput:1250000,uploadThroughput:375000,connectionType:'cellular4g'});
 let bytes=0;const sizes={};
 c.on('Network.dataReceived',e=>{bytes+=e.encodedDataLength});
 p.on('response',r=>{sizes[new URL(r.url()).pathname]=Number(r.headers()['content-length']||0)});
 p.on('pageerror',e=>console.error(e.message));
 await p.goto('http://127.0.0.1:'+server.address().port+'/index.html?escenario=1',{waitUntil:'commit'});
 const first=await p.waitForSelector('.t75-capa.andando,.noche-portada[data-c75="listo"]',{timeout:30000});
 console.log('primera ms',await p.evaluate(()=>performance.now()));
 if(await first.evaluate(n=>n.matches('.t75-capa')))await first.evaluate(n=>n.click());
 await p.waitForSelector('.noche-portada[data-c75="listo"]',{timeout:30000});
 console.log('menú ms, FCP ms, bytes',await p.evaluate(()=>[performance.now(),performance.getEntriesByName('first-contentful-paint')[0]?.startTime]),bytes);
 await p.waitForTimeout(1800);
 console.log('recursos únicos',Object.keys(sizes).length,Object.values(sizes).reduce((a,b)=>a+b,0),Object.entries(sizes).sort((a,b)=>b[1]-a[1]).slice(0,9));
 if(process.argv.includes('--escenas')){
 const inicio=new Set(Object.keys(sizes));
 for(const paso of ['creacion','oferta','entrevista','idea','firma','charla','previa','prensa','plantel','plan','mercado']){
   const q=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block'}),lista=new Map();
   q.on('response',r=>{const ruta=new URL(r.url()).pathname;if(r.ok()&&/\/(assets|escudos)\//.test(ruta)&&!inicio.has(ruta))lista.set(ruta,+r.headers()['content-length'])});
   await q.goto('http://127.0.0.1:'+server.address().port+'/assets/escenario/revision/clubes.html?abrir=1&paso='+paso,{waitUntil:'domcontentloaded'});
   await q.waitForTimeout(1100);
   console.log(paso,await q.evaluate(()=>document.querySelector('section.on')?.id),lista.size,[...lista.values()].reduce((a,b)=>a+b,0));
   await q.close()
 }
 }
 }finally{await browser?.close();server.close()}
});
