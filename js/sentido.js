// MOTOR DE SENTIDO (Claude, 27/12/2026) — las charlas se leen por sentido, no por palabras.
// Documento de diseño: «Motor de sentido — charlas que se entienden en tiempo real».
//
// Idea central: la IA (o esta lectura local) solo TRADUCE cada frase a un formulario de
// sentido; cómo reacciona cada oyente lo DECIDE el juego con reglas propias.
//
//   Capa 1 · lectura local (este archivo): instantánea, sin internet, siempre disponible.
//   Capa 2 · IA en línea (opcional): MotorSentido.usarCapa2(fn) recibe una función async
//            (frase, contexto) => formulario parcial; lo que devuelva pisa a la capa 1.
//   Capa 3 · reglas de oyentes (este archivo): valores + estado + memoria → estado de reacción.
//
// Eventos para las escenas (window):
//   'sentido:micro'  {texto, nombrados:[nom], energia}            mientras se habla
//   'sentido:frase'  {frase, sentido, reacciones:[…], clima}        al cerrar cada frase
//   'sentido:final'  {frases, informe}                              al terminar
// Reacción: {id, nombre, rol, estado, intensidad (1|2), demora (ms)}.
// Estados: atento · acuerdo · encendido · duda · incomodo · cerrado · desafiante.
// Nunca se puntúan acento, volumen ni fluidez. Una lectura dudosa da valores neutros.
(function(){
 const G=typeof window!=='undefined'?window:globalThis;
 const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
   .replace(/[¡¿]/g,' ').replace(/[^a-z0-9\s.,;:!?'-]/g,' ').replace(/\s+/g,' ').trim();
 const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 const hay=(t,re)=>re.test(t);
 const cuenta=(t,re)=>(t.match(new RegExp(re.source,'g'))||[]).length;

 /* ---------- vocabulario por función (no por tono) ---------- */
 const RE={
  // imperativos de 2ª plural (ustedes) y de vos, los más usados en un vestuario
  imperativo:/\b(presionen|corran|jueguen|toquen|salgan|bajen|suban|cierren|cubran|abran|marquen|pasenla|tirenla|metan|aguanten|aguanta|piensen|miren|escuchen|hablen|ayuden|vayan|vengan|respiren|disfruten|confien|demuestren|dejen|peleen|ganen|recuperen|achiquen|esperen|aprieten|tengan|hagan|busquen|pongan|ataquen|defiendan|empujen|levanten|olvidense|olvidate|tranquilicense|calmense|calmate|concentrense|concentrate|pasala|tocala|jugala|tirala|andate|vení|metele|dale|metanle|denle|corre vos)\b/,
  prohibicion:/\b(ni se les ocurra|ni se te ocurra|que no se les ocurra|prohibido|no (regalen|regales|tiren|tires|pierdan|pierdas|reboten|se duerman|te duermas|se desordenen|se desesperen|se apuren|salgan jugando|la revoleen|la revolees|regalen la pelota|hagan faltas|protesten|protestes|discutan|se metan con|se dejen))\b/,
  condicional:/\b(si (nos|ellos|el|la|los|vienen|salen|presionan|tenemos|perdemos|recuperamos|la tienen|la pierden|nos presionan)|cuando (recuperemos|recuperen|la perdamos|perdamos|salgamos|ataquemos|tengamos|ellos)|en cuanto|apenas)\b/,
  tactica:/\b(presion|presionar|presionen|bloque|marca|marcas|marcar|lateral|laterales|espalda|espaldas|pelota|pase|pases|salida|centro|centros|centrales|central|triangulo|ordenad|toquenla|tocarla|corto|hablen entre ustedes|hablense|comuniquense|lo que entrenamos|lo que practicamos|lo que trabajamos|cerca de|pegado a|al lado del|orden|distancia|distancias|zona|zonas|segunda pelota|transicion|linea|lineas|recuper|perfil|amplitud|profundidad|volante|volantes|extremo|extremos|punta|puntas|banda|bandas|area|corner|pelota parada|offside|cobertura|cubrir|diagonal|pared|tercer hombre|entre lineas|al pie|al espacio|cambio de frente|repliegue|retroceder|achicar|anticipar|anticipo|duelos|carril|interior|pivote|enganche|doble cinco|arquero|arco|la larga|en largo|en corto)/,
  cuando:/\b(cuando|si|apenas|en cuanto|cada vez que|antes de|despues de|en el primer|en los primeros|minuto|minutos|al principio|al final|en el arranque)\b/,
  calma:/\b(respir|tranquil|calma|paciencia|seren|sin apuro|no se apuren|cabeza fria|relaj|disfrut|sin miedo|confien|confianza|jugar como sabemos|lo que sabemos|despacio|con la cabeza|recien empieza|queda mucho|queda un monton|hay tiempo)/,
  miedoNegado:/\b(no (quiero|quiero ver) (a nadie )?(con miedo|asustad|achicad|temblando)|que nadie (se achique|tenga miedo|se esconda)|no (tengan|tengas) miedo|no se (achiquen|asusten|escondan|me achiquen)|no se me achiquen|sin miedo|nada de miedo|no hay que tener miedo)\b/,
  identidad:/\b(camiseta|escudo|historia|club|barrio|orgull|grandeza|tradicion|los colores|esta casa|nuestra gente|la gente|hinchada|tribuna|familia|pueblo|ciudad|honor|dignidad)\b/,
  energia:/\b(vamos|dale|dejen (todo|el alma|la vida)|a muerte|con todo|a ganar|a comerlos|salgan a comer|meta|metan|huevo|garra|fuego|con el cuchillo entre los dientes|a matar o morir|ahora|ya|corazon|con el alma|embarr|cara de perro|se gana|les ganamos|arriesg|no se rindan|no bajen los brazos|no aflojen|levanta la cabeza|arriba)\b/,
  grupo:/\b(juntos|equipo|companer|grupo|ayud|cubr|herman|todos|unid|el de al lado|uno al otro|entre todos|familia|nosotros)\b/,
  elogio:/\b(muy bien|bien hecho|excelente|impecable|felicit|orgulloso de ustedes|me encanto|se lo merecen|lo merecen|que bien|bravo|gran (partido|trabajo|primer tiempo)|enorme|estuvieron bien|estuvieron barbaro|lo hicieron bien|eso es|bien ahi|asi se juega|asi se hace|como nunca|sigan asi|impecab)/,
  ironiaMarca:/\b(muy lindo|que lindo|barbaro|brillante|felicitaciones|genial|precioso|hermoso|de diez|espectacular)\b.*\b(eh|che|lo de ustedes|eso|no)\b|\b(muy lindo|que lindo|felicitaciones|barbaro) lo de ustedes\b/,
  autocritica:/\b(me equivoque|fue mi culpa|es mi culpa|la culpa es mia|asumo (la|toda|yo)|me hago cargo|error mio|me equivoque yo|lo plantee mal|plantee mal|yo los puse|perdon(en)? (muchachos|por)|les pido perdon|mi responsabilidad)\b/,
  culpa:/\b(por culpa de|me dejaron|nos dejaron|regalaron|no corrieron|no corrio|no marcaron|no metieron|no aparecieron|se durmieron|se escondieron|de vacaciones|parecen (nenes|turistas|de vacaciones|jubilados)|caminando|no les importa|no les da|son unos|no sirven|me fallaron|nos fallaron|me hicieron quedar|dan verguenza|no estuvieron a la altura|algunos (parecen|no|se))\b/,
  insulto:/\b(inutiles|idiotas|verguenza|humill|fracasados|cagones|pechos frios|tarados|burros|mancos|ineptos|basura|no sirven para nada|los voy a matar)\b/,
  promesaImposible:/\b(ganamos seguro|vamos a ganar seguro|garantizo|les garantizo|te lo aseguro|les aseguro que ganamos|campeones seguro|no perdemos mas|vamos a ganar todo|salimos campeones seguro)\b/,
  promesa:/\b(les prometo|prometo|si ganamos|si clasificamos|les doy|tienen (el lunes|libre|asado)|el lunes libre|asado|premio)\b/,
  amenaza:/\b(el que no (corra|corre|marca|marque|meta|mete|quiera|quiere)|el que no .{1,20}(sale|afuera|no juega|no vuelve|se va)|se van (al banco|afuera)|no vuelve a jugar|van a ver|lo saco|los saco|te saco|te vas afuera|afuera el que)\b/,
  cassette:/\b(partido a partido|lo importante es sumar|respeto al rival|daremos todo|hay que seguir trabajando|el futbol es asi|son once contra once|el rival tambien juega)\b/,
  pregunta:/^(quien|quienes|como|donde|por que|cuanto|cuantos|alguien)\b/,
  nosotros:/\b(nosotros|vamos|tenemos|podemos|sabemos|somos|estamos|juguemos|hagamos|salgamos|ganemos|nuestro|nuestra|nuestros|nuestras|nos|hemos|queremos|necesitamos|debemos|merecemos)\b/,
  ustedes:/\b(ustedes|les|los quiero|tienen que|quiero que|necesito que|deben|pueden|saben|son|estan|hicieron|jugaron|corrieron)\b/,
  yo:/\b(yo|me|mi|confio|creo|quiero|necesito|pido|exijo|les pido|les digo|asumo|siento|estoy)\b/,
  exigencia:/\b(tienen que|hay que|exijo|quiero que|necesito que|no alcanza|no me alcanza|dar mas|meter mas|mas intensidad|correr mas|obligacion|ropa de trabajo|nos comen|nos pasan por arriba|actitud|sin excusas|no negocio|no se negocia|a full|al cien|el cien por cien)\b/,
  calidez:/\b(confio|creo en ustedes|los quiero|orgulloso|tranquilos|estoy con ustedes|los banco|banco a muerte|abrazo|gracias|lo van a hacer|ustedes pueden|son mejores|se lo merecen|confio en ustedes)\b/,
  rival:/\b(ellos|estos|el rival|los rivales|esos|contrario|enfrente|los de enfrente)\b/,
  arbitro:/\b(arbitro|juez|el referi|el linea|el var)\b/,
  broma:/\b(jaja|jeje|ja ja|mentira|ojo eh|ni mi abuela)\b/
 };
 const PUESTOS=[
  [/\b(el (1|uno)|arquero|el golero|el arquero)\b/,'POR'],[/\b(el (2|6|dos|seis)|los centrales|central)\b/,'DFC'],
  [/\b(el (4|cuatro)|lateral derecho|el lateral)\b/,'LD'],[/\b(el (3|tres)|lateral izquierdo)\b/,'LI'],
  [/\b(el (5|cinco)|el volante central|el pivote)\b/,'MCD'],[/\b(el (8|ocho)|el interior)\b/,'MC'],
  [/\b(el (10|diez)|el enganche)\b/,'MCO'],[/\b(el (7|siete)|el (11|once)|los extremos|el extremo)\b/,'EXT'],
  [/\b(el (9|nueve)|el punta|el centrodelantero|el delantero)\b/,'DC']
 ];

 /* ---------- capa 1: lectura local de UNA frase ---------- */
 function nombradosEn(t,plantel){
  const out=[];
  (plantel||[]).forEach(j=>{
   const ap=norm(String(j.nom||'').split(' ').slice(1).join(' ')||j.nom),pi=norm(String(j.nom||'').split(' ')[0]);
   if(ap&&ap.length>2&&new RegExp('\\b'+ap.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b').test(t))out.push(j.nom);
   else if(j.apodo&&new RegExp('\\b'+norm(j.apodo)+'\\b').test(t))out.push(j.nom);
   else if(pi&&pi.length>3&&new RegExp('^'+pi+'\\b|, ?'+pi+'\\b').test(t))out.push(j.nom);
  });
  return [...new Set(out)];
 }
 function leerFrase(texto,ctx={}){
  const t=norm(texto),palabras=t.split(/\s+/).filter(Boolean).length;
  const S0={acto:'otro',destinatario:'grupo',nombrados:[],puesto:null,postura:'nosotros',energia:0,calidez:0,exigencia:0,
   concrecion:0,encaje:0,credibilidad:0,riesgos:[],resumen:'',confianza:0.3,capa:1,texto:String(texto||'').trim()};
  if(!t)return S0;
  const s={...S0};
  const pregunta=/\?\s*$/.test(String(texto).trim())||RE.pregunta.test(t);
  const voseo=/(^|[\s,])(\w+(á|é|í)(la|le|lo|las|los|me|nos)?|\w+(ala|ale|alo|ela|ele|ila|ile)|dale|metele|tocala|jugala|pasala|tirala|ayudense|ponganse|levanta)(?=[\s,.!?]|$)/i.test(String(texto).replace(/\b(está|estás|más|acá|allá|ahí|así|sí|también|jamás|después|será|qué|cómo|dónde|quién|recién|además|atrás|detrás|papá|mamá|tenés|sabés|podés|querés|vas|vos)\b/gi,' '))&&!/\?\s*$/.test(String(texto).trim());
  const exhort=/\b(hagamos|juguemos|salgamos|arriesguemos|toquemos|presionemos|vayamos|pongamos|metamos|cerremos|corramos|ayudemos|demos|dejemos|ganemos|aguantemos|cambiemos)\b/.test(t)||/\b\w{3,}(enla|anla|enle|anle|enlo|anlo|ense|anse)\b/.test(t);
  const imper=hay(t,RE.imperativo)||voseo||exhort,prohib=hay(t,RE.prohibicion),cond=hay(t,RE.condicional);
  const tac=cuenta(t,RE.tactica)+(PUESTOS.some(([re])=>re.test(t))?1:0),cuando=hay(t,RE.cuando);
  const miedoNo=hay(t,RE.miedoNegado),calma=hay(t,RE.calma)||miedoNo;
  const ident=hay(t,RE.identidad),ener=cuenta(t,RE.energia),grupo=hay(t,RE.grupo);
  const autoc=hay(t,RE.autocritica),culpa=hay(t,RE.culpa),insulto=hay(t,RE.insulto);
  const promI=hay(t,RE.promesaImposible),prom=hay(t,RE.promesa),amen=hay(t,RE.amenaza);
  const dif=Number.isFinite(ctx.dif)?ctx.dif:0;
  const ironia=/\b(muy lindo|que lindo|felicitaciones|brillante|barbaro|genial|espectacular|precioso|de diez)\b/.test(t)&&(dif<=-2||/\b(eh|lo de ustedes)\b/.test(t));
  const cass=hay(t,RE.cassette),rivalMal=hay(t,RE.rival)&&/\b(miedo|muertos|nerviosos|cansados|asustados|temblando)\b/.test(t);
  const deber=/\b(hay que|tiene que|tienen que|tenemos que|te quiero|los quiero)\b/.test(t);
  const elogio=hay(t,RE.elogio)&&!ironia;
  // destinatario
  s.nombrados=nombradosEn(t,ctx.plantel);
  const pz=PUESTOS.find(([re])=>re.test(t));s.puesto=pz?pz[1]:null;
  if(s.nombrados.length===1||(s.puesto&&!/\blos\b/.test(t.match(pz[0])[0]||'')))s.destinatario='jugador';
  else if(hay(t,RE.arbitro))s.destinatario='arbitro';
  else if(/\b(hinchada|gente|tribuna)\b/.test(t)&&/\b(para|por) (la )?(gente|hinchada)|la gente (vino|esta|nos)\b/.test(t))s.destinatario='grupo';
  // postura
  const nN=cuenta(t,RE.nosotros),nU=cuenta(t,RE.ustedes),nY=cuenta(t,RE.yo);
  s.postura=autoc?'yo':(culpa&&nU>=nN)?'ustedes':(nN>=nU&&nN>=1)?'nosotros':(nU>nN?'ustedes':(nY>0?'yo':'nosotros'));
  // acto, por prioridad
  const nombradoCalido=s.nombrados.length>0&&hay(t,RE.calidez);
  if(insulto)s.acto='culpar';
  else if(cass&&!imper)s.acto='otro';
  else if(s.destinatario==='arbitro'&&/\b(penal|bombe|roba|cobra|falta|amarilla|roja|offside)\b/.test(t))s.acto='culpar';
  else if(autoc)s.acto='autocritica';
  else if(ironia)s.acto='culpar';
  else if(culpa)s.acto='culpar';
  else if(amen)s.acto='amenazar';
  else if(promI||prom)s.acto='prometer';
  else if(pregunta)s.acto='preguntar';
  else if((prohib||imper||cond||deber)&&tac>=1)s.acto='orden_tactica';
  else if(rivalMal)s.acto='motivar';
  else if(nombradoCalido)s.acto='motivar';
  else if(prohib&&!calma)s.acto='exigir';
  else if(calma)s.acto='calmar';
  else if(elogio)s.acto='elogiar';
  else if(hay(t,RE.exigencia)&&!ener)s.acto='exigir';
  else if(ident&&!ener)s.acto='identidad';
  else if(ener||imper||/!/.test(texto))s.acto='motivar';
  else if(tac>=2)s.acto='orden_tactica';
  else if(ident)s.acto='identidad';
  else if(hay(t,RE.broma))s.acto='broma';
  else if(grupo)s.acto='motivar';
  // escalas
  const excl=(String(texto).match(/!/g)||[]).length;
  s.energia=cl(Math.round((ener*0.8+excl*0.6+(imper?0.5:0)+(insulto?1:0)-(calma?1:0))),-2,2);
  s.calidez=cl((hay(t,RE.calidez)?1:0)+(grupo?1:0)+(elogio?1:0)+(autoc?1:0)+(miedoNo?1:0)-(culpa?1:0)-(ironia?1:0)-(insulto?2:0)-(amen?1:0),-2,2);
  s.exigencia=cl((prohib?2:0)+(hay(t,RE.exigencia)?1:0)+(amen?1:0)+(culpa?1:0),0,2);
  const quien=s.destinatario==='jugador'||!!s.puesto;
  s.concrecion=cl((tac>=1?1:0)+((tac>=2&&(imper||prohib||cond))||(tac>=1&&(quien||cuando))?1:0),0,2);
  // riesgos
  if(insulto)s.riesgos.push('insulto');
  if(insulto||/\b(humill|dan verguenza|no sirven)\b/.test(t))s.riesgos.push('humillacion');
  if(promI)s.riesgos.push('promesa_imposible');
  if(cass)s.riesgos.push('frase_hecha');
  if(ironia)s.riesgos.push('ironia');
  // frase genérica: corta, sin tarea, sin nombre, sin calidez concreta («Vamos a jugar al fútbol»)
  const generica=palabras<=7&&s.energia<2&&tac===0&&!s.nombrados.length&&!hay(t,RE.calidez)&&!autoc&&!culpa&&!insulto&&!promI&&!prom&&!amen&&!pregunta&&!miedoNo;
  if(generica)s.riesgos.push('generica');
  // palabras sueltas: muchas palabras «de charla» y ningún verbo conjugado
  const sueltas=palabras<=8&&!/\b\w+(an|en|amos|emos|imos|as|es|o|a|ar|er|ir)\b/.test(t.replace(/\b(camiseta|orgullo|juntos|hinchada|garra|grupo|equipo|historia|escudo|familia|corazon|todo|nada|vamos)\b/g,''));
  if(sueltas&&(ident||grupo)&&!imper)s.riesgos.push('palabras_sueltas');
  // credibilidad
  s.credibilidad=cl((promI?-2:0)+(cass?-1:0)+(s.riesgos.includes('generica')?-1:0)+(s.riesgos.includes('palabras_sueltas')?-1:0)+(autoc?1:0)+(s.concrecion===2?1:0),-2,2);
  // encaje con el momento
  const min=ctx.minuto||0,fase=ctx.fase||'';
  let e=0;
  if(s.acto==='calmar')e+=dif>=1?1:(dif<=-2&&min>=70?-1:0);
  if(s.acto==='motivar'||s.acto==='exigir')e+=dif<0?1:(dif>=2?-1:0);
  if(s.acto==='orden_tactica')e+=(fase==='entretiempo'||fase==='vivo')?1:0;
  if(s.acto==='culpar')e+=dif>=1?-2:-1;
  if(s.acto==='elogiar')e+=dif>=0?1:-1;
  if(s.acto==='prometer'&&promI)e-=1;
  s.encaje=cl(e,-2,2);
  // confianza de la lectura local
  s.confianza=s.acto==='otro'?0.2:cl(0.45+(imper||prohib?0.1:0)+(s.nombrados.length?0.1:0)+(tac?0.05:0)-(palabras>30?0.1:0),0.2,0.8);
  s.resumen=resumir(s);
  return s;
 }
 function resumir(s){
  const a=s.destinatario==='jugador'?(s.nombrados[0]?String(s.nombrados[0]).split(' ').slice(-1)[0]:'un jugador'):'grupo';
  const al=a==='grupo'?'al grupo':'a '+a;
  const R={orden_tactica:`Le da una tarea concreta ${al}`,motivar:`Empuja ${al}`,calmar:`Le pide calma ${al}`,exigir:`Le exige ${al}`,
   culpar:s.riesgos.includes('ironia')?`Ironiza contra ${a==='grupo'?'el grupo':a}`:`Culpa ${al}`,elogiar:`Elogia ${al}`,autocritica:'Asume la culpa',prometer:s.riesgos.includes('promesa_imposible')?'Promete lo que no puede':'Promete algo',
   amenazar:`Amenaza ${al}`,preguntar:`Le pregunta ${al}`,broma:'Afloja con una broma',identidad:'Habla de identidad',otro:'Sin mensaje claro'};
  return R[s.acto]||R.otro;
 }

 /* ---------- capa 3: oyentes ---------- */
 // pesos por valor: cómo le cae cada rasgo de la frase a cada carácter (de −2 a +2)
 const VALORES={
  lider:{generica:-0.6,nosotros:1.5,ustedes:-1,autocritica:2,culpar:-1.5,calidez:1,energia:1,concrecion:0.5,identidad:1.5,credibilidad:1},
  nervioso:{generica:-0.4,calmar:2,culpar:-2,energia:-0.6,exigencia:-1,concrecion:1.5,calidez:1.2,amenazar:-2,credibilidad:0.5},
  agrandado:{generica:-0.3,elogio:1.5,nombrado:1,culpar:-2,energia:0.8,concrecion:0.5,exigencia:-0.5,amenazar:-1.5},
  frio:{generica:-1.5,concrecion:2,energia:-0.3,calidez:0.2,culpar:-0.5,palabras_sueltas:-2,frase_hecha:-1.5,credibilidad:1.2},
  calenton:{generica:-0.2,energia:1.5,culpar:-1,calmar:0.5,exigencia:0.5,ironia:-2,insulto:-2},
  tranquilo:{generica:-1,concrecion:1,calidez:1,credibilidad:1.5,energia:0.3,culpar:-1,promesa_imposible:-2},
  presidente:{generica:-1,credibilidad:2,promesa_imposible:-2,frase_hecha:-0.5,identidad:1,culpar:-0.5,concrecion:1,calidez:0.3},
  periodista:{generica:-1.5,frase_hecha:-2,energia:0.8,culpar:1,ironia:1.5,promesa_imposible:1,autocritica:1,concrecion:0.5},
  hinchada:{identidad:2,energia:1.5,culpar:-0.5,calidez:1,frase_hecha:-1}
 };
 function rasgos(s,oyente){
  const f={energia:s.energia,calidez:s.calidez,exigencia:s.exigencia,concrecion:s.concrecion,credibilidad:s.credibilidad,
   nosotros:s.postura==='nosotros'?1:0,ustedes:s.postura==='ustedes'?1:0,nombrado:oyente.nombre&&s.nombrados.includes(oyente.nombre)?1:0};
  ['calmar','culpar','autocritica','amenazar','identidad','prometer'].forEach(a=>f[a]=s.acto===a?1:0);
  f.elogio=s.acto==='elogiar'?1:0;
  s.riesgos.forEach(r=>f[r]=1);
  return f;
 }
 function reaccionDe(oyente,s,ctx={}){
  const val=VALORES[oyente.perfil]||VALORES.tranquilo,f=rasgos(s,oyente);
  let v=0;Object.entries(val).forEach(([k,w])=>{v+=(f[k]||0)*w;});
  v+=(s.encaje||0)*0.8+(s.calidez||0)*0.4;
  if(f.nombrado)v+=(s.calidez||0)*1.2+(s.acto==='culpar'||s.acto==='amenazar'?-1.5:0.4);
  const conf=Number.isFinite(oyente.confianza)?oyente.confianza:50;v+=(conf-50)/40;
  // memoria: lo que ya escuchó en esta charla pesa menos (repetición)
  const m=oyente.memoria||(oyente.memoria={actos:{}});m.actos[s.acto]=(m.actos[s.acto]||0)+1;
  if(m.actos[s.acto]>=3&&s.acto!=='orden_tactica')v-=0.8*(m.actos[s.acto]-2);
  const dirigido=f.nombrado===1,golpe=s.riesgos.includes('insulto')||s.riesgos.includes('humillacion');
  let estado='atento';
  if(golpe&&(oyente.perfil==='calenton'||oyente.perfil==='agrandado'||oyente.perfil==='lider'))estado='desafiante';
  else if(v<=-2.2)estado=(s.acto==='culpar'||s.acto==='amenazar')?'cerrado':'incomodo';
  else if(v<=-0.9)estado=s.exigencia>=1&&s.calidez<=0?'incomodo':'duda';
  else if(v>=2.6&&s.energia>=1)estado='encendido';
  else if(v>=1.1)estado='acuerdo';
  else estado=(s.concrecion===0&&s.credibilidad<0)?'duda':'atento';
  const fuerte=Math.abs(v)>=3||dirigido||golpe;
  const base={lider:250,calenton:200,agrandado:350,frio:600,tranquilo:500,nervioso:800,presidente:700,periodista:400,hinchada:300}[oyente.perfil]||500;
  return {id:oyente.id,nombre:oyente.nombre||null,rol:oyente.rol||'jugador',perfil:oyente.perfil,estado,intensidad:fuerte?2:1,
   demora:base+(dirigido?-150:0),valor:Math.round(v*100)/100};
 }
 function oyentesDesdePlantel(n=5){
  if(typeof S==='undefined'||!S||!Array.isArray(S.plantel))return [];
  const car=j=>typeof caracter==='function'?caracter(j):'tranquilo';
  const cap=typeof capitanDe==='function'?capitanDe():null;
  const lista=S.plantel.filter(j=>typeof disponible!=='function'||disponible(j)).slice().sort((a,b)=>b.rt-a.rt);
  const elegidos=[cap,...lista].filter(Boolean).filter((j,i,a)=>a.indexOf(j)===i).slice(0,n);
  return elegidos.map((j,i)=>{const v=typeof vinculoJugador==='function'?vinculoJugador(j):{confianza:50};
   return {id:'j'+i,nombre:j.nom,rol:j===cap?'capitan':'jugador',perfil:car(j),confianza:v.confianza,jugador:j};});
 }

 /* ---------- sesión de escucha en tiempo real ---------- */
 let capa2=null;
 const emitir=(tipo,detalle)=>{try{if(typeof CustomEvent!=='undefined'&&G.dispatchEvent)G.dispatchEvent(new CustomEvent(tipo,{detail:detalle}));}catch(_){}};
 function contextoJuego(extra={}){
  const ctx={fase:extra.fase||'',minuto:0,dif:0,plantel:(typeof S!=='undefined'&&S&&S.plantel)||[],...extra};
  try{const V=typeof tmp!=='undefined'&&tmp&&tmp.vivo;if(V&&V.marc&&!Number.isFinite(extra.dif)){const yo=typeof soyLado==='function'?(soyLado()==='a'?0:1):0;ctx.dif=V.marc[yo]-V.marc[1-yo];ctx.minuto=V.min||0;ctx.fase=ctx.fase||'vivo';}}catch(_){}
  return ctx;
 }
 function nuevaSesion(opc={}){
  const ses={ctx:contextoJuego(opc.contexto||{}),oyentes:opc.oyentes||(opc.escena?oyentesEscena(opc.escena):oyentesDesdePlantel(opc.cuantos||5)),frases:[],leido:'',pendiente:'',timer:null,activa:true};
  ses.cerrarFrase=async function(frase){
   frase=String(frase||'').trim();if(!frase||!ses.activa)return null;
   let s=leerFrase(frase,ses.ctx);
   if(capa2){try{const extra=await Promise.race([capa2(frase,{...ses.ctx,plantel:undefined,nombresPlantel:(ses.ctx.plantel||[]).map(j=>j.nom),previas:ses.frases.slice(-4).map(x=>x.sentido.resumen)}),new Promise(r=>setTimeout(()=>r(null),2500))]);
     if(extra&&typeof extra==='object'){s={...s,...extra,capa:2,riesgos:Array.isArray(extra.riesgos)?extra.riesgos:s.riesgos,nombrados:Array.isArray(extra.nombrados)?extra.nombrados:s.nombrados};s.resumen=extra.resumen||resumir(s);}}catch(_){}}
   const reacciones=ses.oyentes.map(o=>reaccionDe(o,s,ses.ctx));
   const pesos=reacciones.map(r=>r.rol==='capitan'?2:1),clima=Math.round(reacciones.reduce((a,r,i)=>a+r.valor*pesos[i],0)/pesos.reduce((a,b)=>a+b,0)*100)/100;
   const item={frase,sentido:s,reacciones,clima};ses.frases.push(item);emitir('sentido:frase',item);
   return item;
  };
  // texto completo hasta ahora (parcial del dictado o lo tipeado)
  ses.escuchar=function(textoTotal,{final=false}={}){
   const total=String(textoTotal||'');if(!ses.activa)return;
   const nuevo=total.startsWith(ses.leido)?total.slice(ses.leido.length):total;
   const tn=norm(nuevo);
   emitir('sentido:micro',{texto:nuevo,nombrados:nombradosEn(tn,ses.ctx.plantel),energia:cl(cuenta(tn,RE.energia)+((nuevo.match(/!/g)||[]).length?1:0),0,2)});
   // cerrar las frases terminadas por puntuación
   const partes=nuevo.split(/(?<=[.!?;])\s+/);
   const completas=final?partes:partes.slice(0,-1);
   completas.filter(p=>p.trim()).forEach(p=>ses.cerrarFrase(p));
   const consumido=final?nuevo:completas.join(' ')+(completas.length?' ':'');
   if(completas.length)ses.leido=total.slice(0,total.length-nuevo.length)+consumido;
   if(final)ses.leido=total;
   // pausa: si el resto queda quieto 700 ms, se cierra como frase
   clearTimeout(ses.timer);
   const resto=total.slice(ses.leido.length);
   if(!final&&resto.trim().split(/\s+/).length>=3)ses.timer=setTimeout(()=>{if(total.slice(ses.leido.length)===resto){ses.leido=total;ses.cerrarFrase(resto);}},700);
  };
  ses.terminar=function(){
   ses.activa=false;clearTimeout(ses.timer);
   const informe=ses.oyentes.map(o=>{const rs=ses.frases.map(f=>({f,r:f.reacciones.find(x=>x.id===o.id)})).filter(x=>x.r);
    const peso=rs.slice().sort((a,b)=>Math.abs(b.r.valor)-Math.abs(a.r.valor))[0];
    return {id:o.id,nombre:o.nombre,perfil:o.perfil,total:Math.round(rs.reduce((a,x)=>a+x.r.valor,0)*100)/100,
     frase:peso?peso.f.frase:null,estado:peso?peso.r.estado:'atento'};});
   const detalle={frases:ses.frases,informe};emitir('sentido:final',detalle);return detalle;
  };
  return ses;
 }
 // observa un textarea (dictado o tipeo) y alimenta una sesión
 function observar(caja,opc={}){
  if(!caja)return null;const ses=nuevaSesion(opc);let ultimo='';
  const tic=setInterval(()=>{if(!caja.isConnected){clearInterval(tic);ses.terminar();return;}
   if(caja.value!==ultimo){ultimo=caja.value;ses.escuchar(ultimo,{final:false});}},300);
  ses.dejar=()=>{clearInterval(tic);ses.escuchar(caja.value,{final:true});return ses.terminar();};
  return ses;
 }

 // Escenas: quién escucha en cada situación del juego.
 //  vestuario / arenga / entretiempo → los 22 (5 en primer plano: capitán + los de más rating),
 //  presidente / directiva → uno; prensa → periodista; presentacion → hinchada (+ grupo).
 function oyentesEscena(tipo){
  if(tipo==='presidente'||tipo==='directiva')return [{id:'pres',nombre:'Presidente',rol:'presidente',perfil:'presidente',confianza:typeof S!=='undefined'&&S&&S.vars?50+((S.vars.dir||50)-50)/2:50,primerPlano:true}];
  if(tipo==='prensa')return [{id:'prensa',nombre:'Periodista',rol:'periodista',perfil:'periodista',confianza:50,primerPlano:true}];
  if(tipo==='presentacion'||tipo==='hinchada')return [{id:'hinchada',nombre:'Hinchada',rol:'hinchada',perfil:'hinchada',confianza:50,primerPlano:true},...oyentesDesdePlantel(5)];
  const todos=oyentesDesdePlantel(22);todos.forEach((o,i)=>o.primerPlano=i<5);return todos;
 }
 // Puente con las reacciones 2.5D que ya existen (escenario-25d.js): escucha · grupo · tarea · tension · pregunta.
 const TIPO_ESCENA={atento:'escucha',acuerdo:'grupo',encendido:'grupo',duda:'pregunta',incomodo:'tension',cerrado:'tension',desafiante:'tension'};
 function tipoEscena(estado,sentido){return estado==='acuerdo'&&sentido&&sentido.acto==='orden_tactica'?'tarea':(TIPO_ESCENA[estado]||'escucha');}
 // Capa 2: el portero en línea (Vercel). Se enciende con la dirección; si falla o tarda, manda la capa 1.
 const PREF_IA='cdt-ia-profunda';
 function conectarIA(url){
  if(!url)return capa2=null;
  capa2=async(frase,ctx)=>{
   if(typeof fetch!=='function'||(typeof navigator!=='undefined'&&navigator.onLine===false))return null;
   try{if(typeof localStorage!=='undefined'&&localStorage.getItem(PREF_IA)==='0')return null;}catch(_){}
   const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({frase,contexto:ctx})});
   if(!r.ok)return null;const j=await r.json();
   return j&&typeof j.acto==='string'?j:null;
  };
  return true;
 }
 const API={version:'1.1',conectarIA,oyentesEscena,tipoEscena,leerFrase,reaccionDe,nuevaSesion,observar,oyentesDesdePlantel,contextoJuego,VALORES,
  usarCapa2(fn){capa2=typeof fn==='function'?fn:null;},normalizar:norm};
 G.MotorSentido=API;
 if(typeof globalThis!=='undefined')globalThis.MotorSentido=API;
 // Enganche automático: cualquier editor de discurso del juego se escucha en vivo.
 if(typeof document!=='undefined'&&document.body&&typeof MutationObserver!=='undefined'){
  const vigilar=()=>{const c=document.getElementById('discurso-libre');if(c&&!c.__sentido){c.__sentido=observar(c,{});}};
  try{new MutationObserver(vigilar).observe(document.body,{childList:true,subtree:true});vigilar();}catch(_){}
 }
})();

// PUNTAJE POR SENTIDO (27/12/2026): la nota y el efecto de la charla ya no salen solo de las
// palabras. Se lee el discurso entero con el motor, cada jugador del once lo escucha con su
// carácter y su vínculo, y ese valor se mezcla 60/40 con la cuenta vieja (que sigue sabiendo
// lo que necesitaba el vestuario ese día). Las señales tarea/apoyo/amenaza/garantía también
// salen del sentido: «ni se les ocurra regalar la pelota» ya cuenta como tarea concreta.
(function(){
 const G=typeof window!=='undefined'?window:globalThis;
 if(typeof evaluarCharla!=='function'||!G.MotorSentido)return;
 const M=G.MotorSentido,clamp1=v=>Math.max(-1,Math.min(1,v));
 G.leerDiscursoSentido=globalThis.leerDiscursoSentido=function(texto,ctx,oyentes){
  const frases=String(texto||'').split(/(?<=[.!?;])\s+|\n+/).map(s=>s.trim()).filter(Boolean);
  const lecturas=frases.map(f=>M.leerFrase(f,ctx));
  const por={};(oyentes||[]).forEach(o=>{o.memoria={actos:{}};por[o.id]=lecturas.map(s=>M.reaccionDe(o,s,ctx));});
  return {frases,lecturas,por};
 };
 const _ev=evaluarCharla;
 evaluarCharla=function(A,senales,intencion,estado){
  const r=_ev.apply(this,arguments);
  try{
   if(!A||!A.borrador||!Array.isArray(r.reacciones))return r;
   let dif=0;try{const V=tmp&&tmp.vivo;if(A.intermedio&&V){const k=V.info.soyA?0:1;dif=V.marc[k]-V.marc[1-k];}}catch(_){}
   const ctx={dif,fase:A.intermedio?'entretiempo':'previa',plantel:(estado||S).plantel};
   const car=j=>typeof caracter==='function'?caracter(j):'tranquilo';
   const oy=r.reacciones.map((x,i)=>({id:'o'+i,nombre:x.j.nom,perfil:car(x.j),confianza:typeof vinculoJugador==='function'?vinculoJugador(x.j).confianza:50}));
   const L=leerDiscursoSentido(A.borrador,ctx,oy);if(!L.lecturas.length)return r;
   const ls=L.lecturas;
   r.sentido={frases:L.frases.map((f,i)=>({frase:f,acto:ls[i].acto,resumen:ls[i].resumen,riesgos:ls[i].riesgos}))};
   r.tarea=r.tarea||ls.some(s=>s.acto==='orden_tactica'&&s.concrecion>=1);
   r.apoyo=r.apoyo||ls.some(s=>s.calidez>0&&s.postura==='nosotros')||ls.some(s=>s.acto==='autocritica');
   r.amenaza=r.amenaza||ls.some(s=>s.acto==='amenazar'||s.riesgos.includes('insulto')||s.riesgos.includes('humillacion'));
   r.garantia=r.garantia||ls.some(s=>s.riesgos.includes('promesa_imposible'));
   r.reacciones.forEach((x,i)=>{
    const vs=L.por['o'+i].map(q=>q.valor),prom=vs.reduce((a,b)=>a+b,0)/vs.length;
    const peso=vs.reduce((b,v,k)=>Math.abs(v)>Math.abs(vs[b])?k:b,0);
    x.valorSentido=clamp1(prom/4);x.frasePeso=L.frases[peso];x.estadoSentido=L.por['o'+i][peso].estado;
    x.valor=clamp1(x.valor*0.4+x.valorSentido*0.6);
   });
   r.valor=r.reacciones.reduce((n,x)=>n+x.valor,0)/Math.max(1,r.reacciones.length);
   r.nota=Math.round(Math.max(0,Math.min(10,5.5+r.valor*9))*10)/10;r.efecto=Math.round(r.valor*60)/1000;
   // Tres ejes distintos (Astra, 27/12): convencer ≠ motivar ≠ transmitir una idea.
   const prom=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
   const cap=typeof capitanDe==='function'?capitanDe():null;
   const esRef=x=>x.j===cap||(x.j.ed||0)>=30||car(x.j)==='lider',esJoven=x=>(x.j.ed||99)<=23;
   const refs=r.reacciones.filter(esRef),jov=r.reacciones.filter(esJoven);
   r.ejes={
    convencer:Math.round(prom(refs.length?refs.map(x=>x.valorSentido):r.reacciones.map(x=>x.valorSentido))*100)/100,
    motivar:ls.some(s=>s.acto==='culpar'||s.riesgos.includes('insulto'))?-0.5:Math.round(Math.max(...ls.map(s=>s.energia),0)/2*100)/100,
    idea:Math.round(Math.max(...ls.map(s=>s.acto==='orden_tactica'?s.concrecion:0),0)/2*100)/100
   };
   const vc=cap&&r.reacciones.find(x=>x.j===cap),T=(es,pt,en)=>typeof t3==='function'?t3(es,pt,en):es;
   const todos=prom(r.reacciones.map(x=>x.valor)),pRef=prom(refs.map(x=>x.valor)),pJov=prom(jov.map(x=>x.valor));
   const prometio=ls.some(s=>s.riesgos.includes('promesa_imposible'));
   r.veredicto=prometio&&!(vc&&vc.valor<=-0.85)?T('Prometiste de más: no te creen.','Você prometeu demais: não acreditam.','You promised too much: they do not believe you.')
    :vc&&vc.valor<=-0.3?T('Perdiste al capitán.','Você perdeu o capitão.','You lost the captain.')
    :todos>=0.25&&r.ejes.idea>=0.5?T('El vestuario está con vos, y sabe qué hacer.','O vestiário está com você, e sabe o que fazer.','The room is with you, and knows what to do.')
    :todos>=0.25&&r.ejes.idea<0.5?T('El vestuario está con vos. Falta decirles cómo.','O vestiário está com você. Falta dizer como.','The room is with you. Now tell them how.')
    :jov.length&&refs.length&&pJov>=0.15&&pRef<0?T('Convenciste a los jóvenes. Los referentes todavía dudan.','Você convenceu os jovens. Os líderes ainda duvidam.','You won over the young ones. The leaders still doubt.')
    :refs.length&&pRef>=0.15&&pJov<0?T('Los referentes te siguen. A los jóvenes no les llegó.','Os líderes seguem você. Aos jovens não chegou.','The leaders follow you. It did not reach the young ones.')
    :r.ejes.motivar>=0.75&&r.ejes.idea<0.5&&todos>-0.1?T('Los encendiste, pero nadie sabe qué hacer sin la pelota.','Você os acendeu, mas ninguém sabe o que fazer sem a bola.','You fired them up, but nobody knows what to do without the ball.')
    :ls.every(s=>s.riesgos.includes('generica')||s.acto==='otro')?T('Te escucharon, pero no les dijiste nada.','Escutaram, mas você não disse nada.','They listened, but you said nothing.')
    :todos<=-0.25?T('Se te fue el vestuario.','O vestiário escapou de você.','You lost the room.')
    :T('El vestuario quedó dividido.','O vestiário ficou dividido.','The room is split.');
  }catch(_){}
  return r;
 };
 // en la devolución, qué frase pesó más en el grupo (una línea, sin números nuevos)
 if(typeof devolucionCharla==='function'){
  const _dev=devolucionCharla;
  devolucionCharla=function(A){
   const h=_dev.apply(this,arguments);const r=A&&A.eval;if(!r||!r.reacciones)return h;
   const cuenta={};r.reacciones.forEach(x=>{if(x.frasePeso)cuenta[x.frasePeso]=(cuenta[x.frasePeso]||0)+1;});
   const top=Object.entries(cuenta).sort((a,b)=>b[1]-a[1])[0];if(!top)return h;
   const s=(r.sentido?.frases||[]).find(f=>f.frase===top[0]);
   const esc=typeof escapeHTML==='function'?escapeHTML:(x=>x);
   return h+`<p class="mini"><b>${t3('La frase que más pesó','A frase que mais pesou','The line that landed')}:</b> «${esc(top[0])}»${s?' — '+esc(s.resumen):''}</p>`;
  };
 }
})();
