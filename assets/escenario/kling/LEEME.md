# Prueba con Kling · partido en vivo

Objetivo: clips de 2 a 5 segundos para los momentos fuertes del partido (gol, atajada, tribuna, DT).
Estilo: tipo Arcane llevado al fútbol, realista pintado. Todo original: sin escudos reales, sin sponsors, sin texto.

## Paso a paso (castellano)
1. Entrá a kling.ai → **Video** → **Image to Video**. Elegí el modelo **Kling 4.5 Preview**.
2. Subí la imagen base (`base-1-delantero.png`, etc.).
3. Copiá el prompt de abajo (en inglés, que Kling lo entiende mejor) y pegalo.
4. Duración: **5 s**. Formato: **16:9**. Calidad: primero **480p Draft** (borrador, gratis).
5. Si el borrador sale bien, repetilo en **1080p**. Si sale mal, probá la otra variante o generalo de nuevo.
6. Bajá el MP4 y guardalo en `assets/escenario/kling/videos/` con este nombre: `1a-gol.mp4`, `1b-afuera.mp4`, `2a-ataja.mp4`…
7. Avisale a Claude: los comprime y los mete en el juego.

Tip: si cambia la cara o aparece texto, sumá al final: *"keep the same face and outfit, no text"*.

## Step by step (English)
1. Go to kling.ai → **Video** → **Image to Video**. Pick **Kling 4.5 Preview**.
2. Upload the base image.
3. Paste the prompt below.
4. Length **5 s**, aspect **16:9**, start with **480p Draft**.
5. If the draft looks right, render it again at **1080p**.
6. Download the MP4 into `assets/escenario/kling/videos/` using the names below.
7. Tell Claude: it compresses them and adds them to the game.

---

Cola común para todos los prompts / common ending for every prompt:
`Painterly stylized 3D animation, cinematic stadium lighting at night, rich skin and fabric texture, consistent face and outfit throughout, single continuous shot, no cuts, no text, no logos, no watermark.`

## 1 · Delantero (`base-1-delantero.png`)
**1a-gol.mp4** — gol al ángulo / top-corner goal
`The striker in the yellow and black kit takes two quick strides into the box and strikes the ball hard with his right foot; the ball curls into the top corner and the net ripples. Broadcast camera slowly pushes in. ` + cola común

**1b-afuera.mp4** — remate afuera / shot goes wide
`The striker in the yellow and black kit shoots from the edge of the box; the ball skims just past the post. He puts both hands on his head in frustration. Broadcast camera holds steady. ` + cola común

## 2 · Arquero (`base-2-arquero.png`)
**2a-ataja.mp4** — ataja / big save
`The goalkeeper is mid-dive and pushes the ball away with his fingertips; he lands, rolls and gets up fast, shouting to his defenders. Slight slow motion at the touch. ` + cola común

**2b-gol-en-contra.mp4** — se la clavan / beaten
`The goalkeeper dives full stretch but the ball flies past his gloves into the net; he lands and stays on the grass for a moment, head down. ` + cola común

## 3 · Tribuna (`base-3-tribuna.png`)
**3a-festejo.mp4** — explota en festejo / goal celebration
`The crowd explodes in celebration: fans jump, hug and wave yellow and black flags, flares glow red through the smoke, confetti falls. Handheld camera sways gently with the crowd. ` + cola común

**3b-tension.mp4** — murmullo tenso / tense murmur
`The crowd is tense and quiet, fans biting their nails and holding their heads, smoke drifting slowly under the floodlights. Camera slowly pans along the stand. ` + cola común

**3c-silbidos.mp4** — silbidos / jeering
`The crowd whistles and jeers, some fans stand and wave their arms angrily, others turn away. Camera holds steady. ` + cola común

## 4 · DT (`base-4-dt.png`)
**4a-grita.mp4** — grita la indicación / shouts instructions
`The coach steps to the edge of the technical area, points firmly to the left and shouts an instruction to his players, then claps twice. Camera slowly pushes in from behind his shoulder. ` + cola común

**4b-se-agarra.mp4** — se agarra la cabeza / hands on head
`The coach watches a missed chance, puts both hands on his head, turns half away from the pitch and exhales. Camera holds steady. ` + cola común

---

## 5 · Genéricos para los 89 clubes / generic clips for every club
Planos de detalle sin camisetas a la vista: sirven para cualquier club, así no hay que generar un clip por equipo.
Generalos desde texto (Text to Video), sin imagen base.

**5a-red.mp4** — la pelota infla la red / ball hits the net
`Extreme close-up of a football smashing into the back of the net at night, the net bulges and ripples, floodlight glare, slow motion. ` + cola común

**5b-guantes.mp4** — guantes que rechazan / gloves punch the ball away
`Extreme close-up of goalkeeper gloves punching a football away under floodlights, rain droplets flying, slow motion. ` + cola común

**5c-botin.mp4** — botín que le pega / boot strikes the ball
`Low close-up of a football boot striking the ball on wet grass, water spraying off the ball, slow motion. ` + cola común

**5d-poste.mp4** — pelota al palo / ball hits the post
`Close-up of a football hitting the goalpost and bouncing away, the post vibrates, floodlight glare, slow motion. ` + cola común

**5e-tribuna-contraluz.mp4** — tribuna a contraluz / backlit crowd
`Backlit silhouettes of a huge crowd jumping and singing under stadium floodlights, smoke and flares, no visible colours or flags. ` + cola común
