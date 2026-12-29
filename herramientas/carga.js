// Carga todos los módulos del juego en Node, con un DOM de mentira.
const fs=require('fs'), path=require('path');
const raiz=path.join(__dirname,'..');
const ORDEN=['tactica','decisiones','datos','planteles',
  'i18n/core','i18n/textos','i18n/datos-i18n','i18n/pool-pt','i18n/pool-en','i18n/pool-extra','i18n/aplicar',
  'nucleo','cancha','ui','club','momentos','zonas','temporada','seleccion','idea','vivo','vestuario','juego','ciclo','comunicacion','direccion','interiores','cine','recorrido','charlas','oficio','ajustes','v14','v14b','edicion','atmosfera','sonido','v16','v17','v18','v19','v20','v21','v21b','v22','v23','v23b','v24','v24b','v25','textos-leo','v26','v27','v28','v29','puestos','v30','v31','v32','v33','v34','v35','v36','v37','v38','v40','v41','v42','v43','v44','v46','v48','v49','v51','v52','v53','v56','v58','v59','v61','v62','v63','v64','v65','v66','v67','v68','v69','v70','v72','v73','sentido','fichas','planilla','vivo-gestos'];
function codigo(){
  return ORDEN.filter(f=>fs.existsSync(path.join(raiz,'js',f+'.js')))
    .map(f=>fs.readFileSync(path.join(raiz,'js',f+'.js'),'utf8')).join('\n')
    .replace(/\nsetIdioma\(idiomaGuardado\(\)\);\nportada\(\);\s*$/,'\n');
}
const stub={style:{setProperty(){},removeProperty(){}},classList:{add:()=>{},remove:()=>{}},querySelectorAll:()=>[],
  addEventListener:()=>{},dataset:{},setAttribute(){}};
global.window={matchMedia:()=>({matches:true}),scrollTo:()=>{}};
global.document={querySelector:()=>null,querySelectorAll:()=>[],getElementById:()=>null,documentElement:stub,
  createElement:()=>stub,body:{appendChild:()=>{},removeChild:()=>{}}};
global.navigator={language:'es'};
global.setInterval=()=>0; global.clearInterval=()=>{}; global.setTimeout=(f)=>0; global.clearTimeout=()=>{};
global.requestAnimationFrame=()=>0; global.performance={now:()=>0};
module.exports={codigo,ORDEN};
