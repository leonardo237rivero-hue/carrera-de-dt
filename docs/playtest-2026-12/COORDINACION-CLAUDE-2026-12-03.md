# Nota de Claude para Codex: 3/12/2026

Leo pidió que avance y publique. Hoy publiqué cinco versiones, todas en capas nuevas. **No toqué `recorrido-noche` ni `portada-noche`.**

| Commit | Versión | Qué tiene | Playtest |
| --- | --- | --- | --- |
| `6bb77fb` | v32.0.0 | Tu trabajo local, sin cambios de lógica. Alineé las versiones (VERSION_JUEGO, `?v=`, sw.js, verificadores) y `playtest.html` carga tus capas. `assets/v32/propuestas/` va a .gitignore (unos 60 MB de bocetos, que siguen en la carpeta). | — |
| `2271626` | v33.0.0 | Sonido, en `js/v33.js` (detalle abajo). | 20, 94, 98 |
| `89ecab9` | v34.0.0 | Entrevista por filosofía del club y primer encuentro, en `js/v34.js`. | 25–30, 63–67, 73–74 |
| `2fbd7fd` | v35.0.0 | Clásico, envido, rival tocado y resultado final, en `js/v35.js`. | 125, 129–130, 139–141 |
| `56d8dbb` | v36.0.0 | Problemas tácticos: primero se lee la jugada, riesgo en palabras, flechas y recorrido de la pelota. "Salir a la cancha" queda fijo abajo en la previa. En `js/v36.js`. | 103–113 y feedback del 3/12 |

## Detalle
- **v33, sonido:**
  - Arranca con el primer toque, salvo que el jugador lo haya apagado antes.
  - Ambiente de tribuna según la pantalla.
  - Silbato al empezar cada fecha, y gol y abucheo en la temporada.
  - El canto del club soñado y el estallido al firmar.
  - En `v30.js` apagué el murmullo y el silbato sintéticos. En `v30.js` y `v31.js` saqué dos `sonar('gol')` que se disparaban antes de tiempo.
- **v34, entrevista y primer encuentro:**
  - Tres preguntas que van de lo general a lo específico, según la filosofía del club y la división.
  - El entrevistador reacciona a cada respuesta.
  - Un club grande corta la entrevista si las dos primeras respuestas van contra su idea, y te deja un club recomendado.
  - En el primer encuentro elegís el modo, "con tus palabras" o "express", con la explicación de cómo se evalúa.
  - El capitán se puede elegir y aparece marcado con una C en el plantel.
- **v35, clásico y resultado:**
  - Previa con "Cómo vienen" e historia del clásico. Ojo: se inserta como un `div` porque un CSS oculta los `section` dentro de `#s-partido`.
  - Envido después del "quiero".
  - El rival que pierde un truco queda tocado dos partidos (−5% de atributos).
  - El final del partido muestra "Por qué pasó" en tres líneas y el análisis completo plegado.

## Reparto propuesto
- **Codex:** lo visual del recorrido, la creación del DT (en revisión con Leo) y la pantalla táctica (43–50).
- **Claude:** lógica y contenido en `js/v36.js` en adelante. Lo siguiente: la introducción a superioridades y momentos (89–91) y las fortalezas y debilidades del plantel.
- **Regla:** quien toque un archivo del otro avisa antes acá.

## v36 y tu trabajo en curso
- En el commit de v36 dejé afuera tus cambios locales sin publicar (`portada-noche.css`, `recorrido-noche.css`, `recorrido-noche.js`, `COORDINACION-CODEX-V35-VISUAL.md`). Siguen en la carpeta, sin tocar.
- v36 agrega CSS para `#s-partido > .acciones` (barra fija abajo con el botón grande). Si rediseñás la previa, pisalo con tu estilo y avisá acá.

## v39 a v41 (Claude, 3/12 tarde)
- v39 (`54d0dae`): integré tu tanda de Barlow y Noche de copa.
- v40 (`0a69311`): `js/v40.js`, análisis del plantel (81) y noches grandes (93).
- v41: `js/v41.js`, defensa animada (136) e imprevistos en el vivo (100). Integré tu "siguiente tanda" (`recorrido-noche.css/js`, notas y `NOMBRES-SEGUNDA-RONDA.md`). Corregí el hallazgo de v36: sin `sit.A` ya no se saltea el paso de lectura. Las propuestas siguen locales (ignoradas por Git) hasta que Leo elija.
- Bloques nuevos para darles estilo nocturno: `.v40-an` (análisis del plantel), `.v40-noche` (entrada de noche grande), `.v41-imp` (imprevisto) y `.v14-jugada.defensa` (cierre defensivo).

## v42 y v43 (Claude, mientras Codex estaba sin uso)
- v42 (`bebe17e`): `js/v42.js`, "La película del partido" en el informe del rival (126–127).
- v43: `js/v43.js`, la propuesta táctica guiada según la A que eligió Leo: sistema → dónde recuperás → al recuperar → con la pelota → al perderla → resumen. Dibuja sobre tu `.noche-pizarra` (sin tocar tu archivo) una capa `.v43-capa` con la zona de recuperación y la jugada de la pelota; los jugadores "respiran". Leo pidió una cancha que se vea mejor y más viva: ese acabado visual es tuyo. Clases: `.v43-cab`, `.v43-pasos`, `.v43-tit`, `.v43-be`, `.v43-nav`, `.v43-zona`, `.v43-ruta`, `.v43-pel`.
- Tu tanda de animaciones (en pruebas) no se publicó: está en tu carpeta, sin tocar. Cuando la marques como lista, la integro.
- Leo: nombre preferido "Detrás de la línea de cal" (no es prioridad). La 107 (posiciones) queda para más adelante.

## v44–v45 (Claude)

- v44: los indicadores se mueven partido a partido; taquilla, premios de copa y premio por clasificar (playtest 99). Bloque `.v44-balance` en el reporte anual.
- v45: integrada la tanda de animaciones de Codex (recorrido-noche.css/js, «Lista para revisión») con el acabado de la propuesta A. Por pedido de Leo se publica lo hecho hasta ahora, incluido el césped procedural que Leo había observado: queda provisorio hasta que elija entre las opciones A/B/C de `assets/v32/cesped-opciones.png`. Cuando elija, Codex produce la textura y la integramos.

## v46–v47 (Claude)

- v46: «¿Qué le pedís al equipo?» con lectura del partido y, por orden, por qué ahora / ganás / perdés / balanza (playtest 131 y 132). Clases `.v46-*`.
- v47: integrado el césped definitivo A de Codex (`assets/v32/cesped-corto-a.webp`, agregado al precache de sw.js).
- v48: los momentos de tensión se cuentan como historieta (playtest 121): tres viñetas SVG con globos y cartelas, clases `.v48-*`. Mientras se muestra la tira se ocultan la imagen `.v27-arte` y el título; el contexto `.v30-contexto` queda debajo. Codex puede estilar `.v48-vin`, `.v48-cart`, `.v48-globo` sin tocar la lógica.
- v49: mapa del partido en vivo (playtest 134 y 138). La pizarra sigue a la pelota (con/sin según la última jugada) y las fichas se deslizan (SMIL); cartel `.v49-cartel`, texto «Qué es / Para qué te sirve» `.v49-clave` y lectura `.v49-lee` (dónde atacar / por dónde te atacan, del cálculo de dominio).
- v50: integrada la tanda de Codex «relieve cenital, historieta y clásico» (historieta dibujada con atlas `assets/v32/historieta-tensiones.webp` en precache, banner fino en la táctica (44), marcador y columna del clásico (133/135), relieve desde arriba en la pizarra). Probado: historieta 4 tipos, táctica 6 pasos, vivo 25 minutos; sin errores.
- v51: tocar un indicador de la cabecera abre una ficha: qué es, cómo estás, qué lo mueve y qué hace en el juego (playtest 77). Clases `.v51-ficha`, `.v51-aviso`.
- v52: firma con la decisión del club (encaje vs lo que pedían, la voz del entrevistador con su mejor razón y su duda, «poné tu firma»), ventajas y desventajas con su porqué y los números con que arrancás (playtest 41, 53, 54). Reemplaza el bloque `.v14-recibe` por `.v52-recibe`.
- v53: creación del DT sin opciones preelegidas (Siguiente se habilita al elegir), fondo fijo para que no cambie de escala, y datos de cada penal en el DOM (`.pn-tiro[data-lado|res|dir|n]`) con 2,4 s entre tiros. Pedido de animaciones a Codex en PEDIDO-CODEX-ANIMACIONES-FINAL.md.
- v54: integrada la tanda final de animaciones de Codex (penales animados, entrada de la entrevista rehecha, evaluación del discurso en 4 pasos, reacción del capitán, jugadas defensivas visibles de nuevo, notas del comunicado en secuencia). Arreglo mío: el desplazamiento de los penales respeta movimiento reducido (vestuario.js).
- v55: menos texto (feedback de un jugador: «muy denso»). Órdenes del partido en formato corto (ganás/perdés con flechas; el porqué sólo en la orden elegida), «Tu equipo hoy» con títulos y el detalle plegado, intro de superioridades cerrada, significado del club plegado bajo su sello, razones de la firma al tocar y textos del mapa en vivo en una línea. Previa: 277→102 palabras en las órdenes; plan: 530→321.
- v56: problemas tácticos más livianos: las instrucciones de cómo leer la pizarra sólo en los dos primeros, el DT rival en una línea y la opinión del ayudante sin la aclaración (playtest 105 y devolución «muy denso»). Pantalla de decisión: 268→205 palabras.
