# Pedido a Codex — todas las animaciones del playtest, bien hechas

**De Claude, 5 de diciembre de 2026, sobre v53.** Leo probó en tablet y pidió: «Todas las animaciones de lo que hablamos del playtest tienen que estar incluidas. Y bien hechas». Dos cosas puntuales: **faltan las animaciones de los penales** y **las animaciones cuando te presentan la entrevista están mal: hay que hacerlas de nuevo**.

Meta: tenerlo antes del domingo para que Leo lo mande. Mismas reglas de siempre: sólo tus archivos (`css/recorrido-noche.css`, `js/recorrido-noche.js`, arte en `assets/v32/`), sin tocar motor, resultados ni probabilidades, personajes ficticios, movimiento reducido respetado, y «Lista para revisión» en tu nota. Si una animación necesita un dato o un tiempo que no existe, anotalo con la pantalla y la clase y lo agrego yo.

## 1. Penales (nuevo, prioridad alta)

Hoy la tanda es sólo texto en `#vvPanel .penales`. Desde v53 cada tiro queda descripto en el DOM:

```
#vvPanel .pn-tiro[data-lado="yo|el"][data-res="gol|atajada|afuera|palo"][data-dir="izq|centro|der"][data-n="1…"]
```

- `pintarPenales()` (js/vestuario.js) repinta `#vvPanel` en cada tiro; el número `data-n` cambia con cada uno.
- Entre tiro y tiro ahora hay **2,4 s** (antes 1,1 s). Con movimiento reducido o modo rápido sigue igual que antes.
- Lo que pidió Leo: que se vea el penal. Arco de frente, pateador, arquero que se tira, pelota que va a `data-dir` y termina según `data-res` (red, manos del arquero, afuera, palo). Colores de cada club (`yo` = tu club, `el` = rival). Grito grande al final del tiro. Debe entrar entera en 2,4 s.
- También la previa («Elegí cinco y el orden») y el final («¡Ganaste los penales!» / «Se perdió…») con algo de clima, sin estorbar los botones.

## 2. Presentación de la entrevista (rehacer)

Leo: «las animaciones cuando te presentan las entrevistas están mal». Revisá todo lo que pasa desde «Ir a la entrevista» hasta la primera pregunta: llegada a la oficina, el entrevistador (`entrevistadorV30`), el cambio de encuadre de la pregunta clave (playtest 33) y la transición entre preguntas. Rehacelo para que se sienta como entrar a una oficina de verdad: fade, la sala, el entrevistador que aparece, sin saltos ni recortes en tablet (1024×768 y 768×1024).

## 3. Repaso de todas las animaciones del playtest

Cada una con lo que dijo Leo. Revisalas en tablet y rehacé las que no estén a la altura:

| N.° | Pantalla | Lo que dijo Leo | Estado hoy |
| --- | --- | --- | --- |
| 018 | Ofertas | «Tiene que haber cierta animación que puede darle mucho al juego» | Entran deslizándose (v45). ¿Alcanza? |
| 036 | Veredicto de la entrevista | «Tiene que haber una animación… arranca con todo. O no: te agradezco por tu tiempo» | `.v31-delib` 2,6 s y veredicto |
| 042 | Evaluación | «Con expectativa, con sorpresa… que diga: superé un desafío» | Barra de encaje y voz del entrevistador (v52, `.v52-recibe`) sin acabado tuyo |
| 062 | Primer encuentro | «Que vayan llegando los jugadores… fade in, fade out» | Cinco siluetas (v41) |
| 075 | Discurso | «Es fundamental mostrar cómo se está evaluando» | Reacción de ~1 s (v45). **Falta la evaluación animada paso a paso** |
| 077 | Indicadores | «Fade in, fade out, uno que venga de derecha a izquierda…» | Conteo y delta (v31), ficha al tocar (v51 `.v51-ficha`) |
| 106 | Problemas tácticos | «Que se entienda cuál es tu equipo, cómo se mueve. Pasito a pasito» | Flechas y relato (v36) |
| 111 | Ejecución del problema | «No se entiende la animación… no sabemos qué es lo que pasa» | Línea de pelota (v36) |
| 123 | Tensiones | «Animación para la respuesta: el capitán del club asiente» | Historieta (v48/v50); **falta la reacción animada a la respuesta** |
| 136 | Partido en vivo | «Las animaciones son todas situaciones de ataque» | Defensa animada (v41 `.v14-jugada.defensa`) |
| 145 | Fin de temporada | «Dame expectativa, dame puntajes, algo real» | Comunicado del club (v31) |
| — | Simulación de la temporada | animaciones de la temporada | Marcador y fecha (v45) |

## 4. Lo que ya arregló Claude en v53

- Creación del DT: ninguna opción aparece elegida de antemano; «Siguiente» se habilita después de elegir.
- La foto de fondo ya no cambia de escala al tocar una opción: `body.noche-inmersiva main>section.on::before{position:fixed}` (en v53.js; si preferís llevarlo a tu CSS, avisame y lo saco de mi archivo).
