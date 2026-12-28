// Portero de la IA de Carrera de DT (Vercel). Guarda la clave de Anthropic y le pide a
// Claude Haiku el formulario de sentido de UNA frase. Nunca devuelve la clave ni texto libre largo.
// Variables de entorno (en Vercel): ANTHROPIC_API_KEY (obligatoria), ORIGENES (opcional,
// separados por coma; por defecto el sitio del juego), TOPE_DIARIO (pedidos por IP y día, 400).
const MODELO='claude-haiku-5-5';
const ORIGENES=(process.env.ORIGENES||'https://leonardo237rivero-hue.github.io').split(',').map(s=>s.trim());
const TOPE=Number(process.env.TOPE_DIARIO||400);
const cuenta=new Map();
const SISTEMA=`Sos el lector de sentido de un juego de fútbol rioplatense. El jugador es el DT y habla
(dictado o escrito) a su plantel, al presidente, a la prensa o a la hinchada. Recibís UNA frase y el
contexto. Devolvés SOLO un JSON con este formulario, sin texto extra:
{"acto": "orden_tactica|motivar|calmar|exigir|culpar|elogiar|autocritica|prometer|amenazar|preguntar|broma|identidad|otro",
 "destinatario": "grupo|jugador|rival|arbitro|hinchada|directiva|prensa",
 "nombrados": [nombres del plantel mencionados, tal como figuran en la lista],
 "postura": "nosotros|ustedes|yo",
 "energia": -2..2, "calidez": -2..2, "exigencia": 0..2, "concrecion": 0..2,
 "encaje": -2..2, "credibilidad": -2..2,
 "riesgos": ["insulto","humillacion","promesa_imposible","frase_hecha","ironia","contradiccion","palabras_sueltas"],
 "resumen": "hasta 8 palabras, en castellano rioplatense",
 "confianza": 0..1}
Reglas: leé la intención, no las palabras sueltas. Una negación cambia el sentido («no quiero ver a nadie
con miedo» es calmar). La ironía cuenta como culpar con el riesgo "ironia". «concrecion» es 2 solo si
dice quién, qué y cuándo. «encaje» mira el marcador (dif = goles propios − rivales), el minuto y la fase.
«credibilidad» baja con promesas imposibles, frases hechas o contradicciones con lo dicho antes.
Ante la duda, valores neutros (0) y confianza baja. Nunca juzgues acento, volumen ni ortografía.`;
module.exports=async (req,res)=>{
  const origen=req.headers.origin||'';
  if(ORIGENES.includes(origen)){res.setHeader('Access-Control-Allow-Origin',origen);res.setHeader('Vary','Origin');}
  res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS');res.setHeader('Access-Control-Allow-Headers','Content-Type');
  if(req.method==='OPTIONS')return res.status(204).end();
  if(req.method!=='POST'||!ORIGENES.includes(origen))return res.status(403).json({error:'origen'});
  const ip=(req.headers['x-forwarded-for']||'').split(',')[0]||'?',dia=new Date().toISOString().slice(0,10),k=ip+'|'+dia;
  const n=(cuenta.get(k)||0)+1;cuenta.set(k,n);if(n>TOPE)return res.status(429).json({error:'tope'});
  const {frase,contexto}=req.body||{};
  if(typeof frase!=='string'||!frase.trim()||frase.length>600)return res.status(400).json({error:'frase'});
  const ctx={fase:contexto?.fase||'',minuto:contexto?.minuto||0,dif:contexto?.dif||0,
    nombresPlantel:(contexto?.nombresPlantel||[]).slice(0,30),previas:(contexto?.previas||[]).slice(-4)};
  try{
    const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json',
      'x-api-key':process.env.ANTHROPIC_API_KEY,'anthropic-version':'2023-06-01'},
      body:JSON.stringify({model:MODELO,max_tokens:300,temperature:0,
        system:[{type:'text',text:SISTEMA,cache_control:{type:'ephemeral'}}],
        messages:[{role:'user',content:`Contexto: ${JSON.stringify(ctx)}\nFrase: «${frase.trim()}»`}]})});
    if(!r.ok)return res.status(502).json({error:'ia',estado:r.status});
    const d=await r.json(),txt=(d.content||[]).map(c=>c.text||'').join('');
    const json=JSON.parse(txt.slice(txt.indexOf('{'),txt.lastIndexOf('}')+1));
    return res.status(200).json(json);
  }catch(e){return res.status(502).json({error:'lectura'});}
};
