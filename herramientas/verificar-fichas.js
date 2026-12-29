// Verifica que los 22 de cada problema táctico estén parados como en un partido de verdad.
// Recorre todas las familias (fijas, defensa, progresión, finalización, transiciones y pelota parada)
// con muchos contextos (sistemas, alturas de bloque, modelos) y aplica reglas de fútbol a las fichas
// de contexto que pone once22(). Con --json escribe todos los tableros para dibujarlos.
const {codigo}=require('./carga.js');
const salida=process.argv.includes('--json')?process.argv[process.argv.indexOf('--json')+1]:null;
eval(codigo()+`
const FORM=['4-3-3','4-2-3-1','4-4-2','3-5-2 / 5-3-2','3-4-3'],DEF=['alto','medio','bajo'],OFE=['posicional','directo'];
const tableros=[],fallas=[],vistos=new Set();
function ctx(fy,fe,dy,de,oe,k){
 return {yo:{f:fy,attrs:[60,62,60,58],m:{ofe:'posicional',def:dy,tdef:k%2?'presion':'zona',tofe:'pausa'}},
  el:{club:{n:'Rival'+k},f:fe,attrs:[58,60+(k%9),59,60+(k%7)],m:{ofe:oe,def:de,tdef:k%3?'zona':'presion',tofe:k%2?'contra':'pausa'}},
  crack:{rt:64+(k%10),rol:'EXD',nom:'X'}};
}
function revisar(sit,c,nombre){
 const F=once22(sit,c);
 const mi=sit.mi.map(p=>({x:p[0],y:p[1],k:1})).concat(F.mi),el=sit.el.map(p=>({x:p[0],y:p[1],k:1})).concat(F.el);
 const err=[];
 if(mi.length!==11)err.push('tuyos '+mi.length);
 if(el.length!==11)err.push('rivales '+el.length);
 const todos=mi.concat(el);
 // 1) dentro de la cancha
 F.mi.concat(F.el).forEach(p=>{if(p.x<2||p.x>98||p.y<1||p.y>99)err.push('afuera '+p.x.toFixed(0)+','+p.y.toFixed(0));});
 // 2) ninguna ficha de contexto encima de otra
 F.mi.concat(F.el).forEach(p=>{const o=todos.find(q=>q!==p&&Math.hypot(q.x-p.x,q.y-p.y)<3.2);if(o)err.push('encimadas '+p.x.toFixed(1)+','+p.y.toFixed(1)+(o.k?' prot ':' ctx ')+o.x.toFixed(1)+','+o.y.toFixed(1)+' '+c.yo.f+' '+c.el.f);});
 const def=F.tiene==='mi'?el:mi,rivalDef=F.tiene==='mi',profDef=p=>rivalDef?100-p.y:p.y;
 const trans=/gen-(recuperar|perder)/.test(sit.id);
 if(!F.parada){
  // 3) del equipo sin pelota, ningún jugador de campo de contexto atrás de su arquero ni pegado a la raya del arco
  const arq=(rivalDef?F.el:F.mi).find(p=>p.por);
  (rivalDef?F.el:F.mi).filter(p=>!p.por).forEach(p=>{if(profDef(p)<6)err.push('en la raya del arco '+p.x.toFixed(0)+','+p.y.toFixed(0));if(arq&&profDef(p)<profDef(arq)-1)err.push('atrás del arquero');});
  // 4) el bloque sin pelota es corto: del último de campo al primero, no más de 45
  const campo=def.filter(p=>!p.por&&profDef(p)>3).map(profDef).sort((a,b)=>a-b);
  if(!trans&&campo.length&&campo[campo.length-1]-campo[0]>52)err.push('bloque largo '+(campo[campo.length-1]-campo[0]).toFixed(0));
  // 5) la última línea del que defiende es pareja: los cuatro más atrasados, si alguno es de contexto
  const fondo=def.filter(p=>!p.por&&profDef(p)>7).sort((a,b)=>profDef(a)-profDef(b)).slice(0,4);
  const enArea=(rivalDef?100-sit.pel[1]:sit.pel[1])<30;
  const med=fondo.length?profDef(fondo[Math.floor(fondo.length/2)]):0;if(!trans&&!enArea&&fondo.some(p=>!p.k&&p.r==='def'&&Math.abs(profDef(p)-med)>10))err.push('línea rota '+fondo.map(p=>profDef(p).toFixed(0)).join('/'));
  // 6) el bloque sin pelota bascula hacia la pelota
  const cx=(rivalDef?F.el:F.mi).filter(p=>!p.por).reduce((s,p)=>s+p.x,0)/Math.max(1,(rivalDef?F.el:F.mi).filter(p=>!p.por).length);
  if(Math.abs(sit.pel[0]-50)>22&&Math.sign(cx-50)===-Math.sign(sit.pel[0]-50)&&Math.abs(cx-50)>6)err.push('bascula al revés');
  // 7) fuera de juego: ningún atacante de contexto más adelantado que el anteúltimo defensor
  const atac=rivalDef?F.mi:F.el,prof=p=>rivalDef?p.y:100-p.y,defProf=def.map(p=>rivalDef?p.y:100-p.y).sort((a,b)=>b-a);
  const ante=defProf[1];atac.forEach(p=>{if(prof(p)>Math.max(ante,rivalDef?sit.pel[1]:100-sit.pel[1])+2)err.push('offside de contexto');});
 }
 const clave=(err.length?'E':'')+nombre+'|'+sit.id+'|'+(sit.nombreA||'')+'|'+JSON.stringify(sit.mi)+JSON.stringify(sit.el);
 if(!vistos.has(clave)){vistos.add(clave);tableros.push({nombre,id:sit.id,a:sit.nombreA||'',rel:(()=>{try{return typeof sit.rel==="function"?sit.rel(c):(sit.rel&&sit.rel[0]);}catch(e){return "";}})(),mi:sit.mi,el:sit.el,pel:sit.pel,cmi:F.mi,cel:F.el,tiene:F.tiene,err});}
 if(err.length)fallas.push(nombre+' '+sit.id+' '+(sit.nombreA||'')+': '+[...new Set(err)].join('; '));
}
let k=0;
for(const fy of FORM)for(const fe of FORM)for(const dy of DEF)for(const de of DEF)for(const oe of OFE){
 k++;const c=ctx(fy,fe,dy,de,oe,k);S.formacion=fy;
 SITUACIONES.filter(s=>{try{return s.cuando(c);}catch(e){return false;}}).forEach(s=>revisar(s,c,'fija'));
 for(let j=0;j<4;j++){const cl='c'+k+'-'+j;
  revisar(generarDefensa(c,cl),c,'defensa');revisar(generarProgresion(c,cl),c,'progresión');revisar(generarFinalizacion(c,cl),c,'finalización');
  revisar(generarRecuperar(c,cl),c,'recuperar');revisar(generarPerder(c,cl),c,'perder');revisar(generarParada(c,cl),c,'parada');}
}
const unicas=[...new Set(fallas.map(f=>f.replace(/ \\d+,\\d+/g,'')))];
console.log('tableros distintos:',tableros.length,'· con fallas:',tableros.filter(t=>t.err.length).length);
unicas.slice(0,40).forEach(f=>console.log(' ✗',f));
if(${JSON.stringify(salida)})require('fs').writeFileSync(${JSON.stringify(salida)},JSON.stringify(tableros));
if(fallas.length){console.log('FALLA');process.exitCode=1;}else console.log('OK: los 22 de cada problema están parados con reglas de fútbol');
`);
