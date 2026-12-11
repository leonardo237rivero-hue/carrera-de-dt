## Lista para revisión — Thmanyah en la cabecera saudita · 10/12/2026

Base actualizada: v61, 8b89087 (git pull --ff-only).

- js/recorrido-noche.js: sustituido ssc por thmanyah en el mapa de medios y en aire de Arabia Saudita. Nombre Thmanyah, tipo tv, mismo id que js/v59.js.
- Logo verificado en la web corporativa oficial; original y transformación documentados en assets/v32/medios/FUENTES-INTERNACIONALES.md.
- **Añadir al caché: assets/v32/medios/thmanyah.webp** (5.968 bytes). ssc.webp ya no se utiliza en este mapa; lo dejo en disco para que decidas su retirada del caché al publicar.
- Pruebas en 1024×768 y 768×1024: 6 tensiones, 2 salas y 2 cierres. Cabecera y texto dicen Thmanyah; Arriyadiyah se conserva en críticas/cierre. Logo cargado, opciones accionables, sin desborde ni errores JS y sin cambios de S por el render visual. Captura vertical revisada. Movimiento reducido conserva su comportamiento.
- node --check js/recorrido-noche.js, node herramientas/verificar-cache.js (92 scripts/estilos) y git diff --check: correctos. El verificador valida el caché existente; falta incorporar el archivo nuevo al publicar.
- Capturas locales: assets/v32/propuestas/prensa-thmanyah/ (ignoradas por Git).
- Sin tocar vNN.js, CSS, HTML, sw.js ni los otros medios. Sin commit ni push.

---

## Lista para revisión — prensa en los siete países restantes · 10/12/2026

Repositorio actualizado con git pull --ff-only. Durante esta tanda Claude publicó v60 (076ed0e); al terminar ésa es la base observada. Sus cambios locales iniciales fueron preservados.

- Ampliados los mapas de medios/países en js/recorrido-noche.js: mismos identificadores y orden de js/v59.js. Los diez países tienen cabecera; The Athletic recibe tratamiento digital.
- CSS de contraste para logos oscuros y ajuste de nombres largos. No se cambia narrativa, motor ni resultados; sin modificaciones de vNN.js, versiones, HTML o sw.js. Sin commit ni push.
- 16 WebP nuevos, unos 107 KB en conjunto. Fuentes y créditos en assets/v32/medios/FUENTES-INTERNACIONALES.md.
- **Revisar antes de cerrar:** Doppelpass usa logo SPORT1 + nombre del programa; L'Équipe du Soir usa marca L'Équipe + nombre del programa, no logos independientes verificados. Donos usa la identidad archivada, sin certificar que sea la última de 2026. SSC tiene logo fiable, pero hay evidencia de cierre de la señal en 2025: fuentes enlazadas en el documento. Mantengo tu lista hasta que decidas cambiarla.
- Observación de contenido: v59 dice «Tapa de The Athletic»; la presentación ya es digital. Podés adaptar la frase en tu capa.
- Pruebas: 42 tensiones, 14 salas y 14 cabeceras de cierre entre 1024×768 y 768×1024; logos cargados, alternancia correcta, opciones accionables, estado S estable durante la actualización visual, sin desbordes ni errores JS. Movimiento reducido respetado. Capturas revisadas en assets/v32/propuestas/prensa-internacional/ (locales).
- node --check js/recorrido-noche.js y node herramientas/verificar-cache.js: correctos (91 scripts/estilos). git diff --check: sin errores.

### Archivos nuevos para el caché

- assets/v32/medios/athletic.webp
- assets/v32/medios/bild.webp
- assets/v32/medios/corriere.webp
- assets/v32/medios/donos.webp
- assets/v32/medios/doppelpass.webp
- assets/v32/medios/equipe.webp
- assets/v32/medios/espnfc.webp
- assets/v32/medios/gazzetta.webp
- assets/v32/medios/kicker.webp
- assets/v32/medios/lance.webp
- assets/v32/medios/riyadiyah.webp
- assets/v32/medios/skysport24.webp
- assets/v32/medios/ssc.webp
- assets/v32/medios/sun.webp
- assets/v32/medios/talksport.webp
- assets/v32/medios/times.webp

L'Équipe du Soir comparte equipe.webp. Los Markdown de fuentes no son recursos de ejecución.

---

## Lista para revisión — prensa real por país · 10/12/2026

Base: v58. Leo confirmó expresamente nombres y logos reales. Se suma a la tanda del atlas nocturno que sigue abajo; no la reemplaza.

- España: El Chiringuito, MARCA y AS. Argentina: ESPN F90. Uruguay: El Espectador Deportes, El País y El Observador.
- Cabecera local por país en periodista/críticas y sala de prensa. Diarios alternados por temporada en España y Uruguay. Argentina conserva el diario anterior al cierre, porque F90 es televisión.
- Televisión con fotograma ficticio proporcionado; radio con onda breve; diario sin tira. Decisiones inmediatas, 57–67 palabras visibles por tensión. Etiqueta discreta «Ficción de la partida».
- Sólo css/recorrido-noche.css, js/recorrido-noche.js y assets/v32/medios. Sin cambios en textos originales, resultados ni vNN.js. Sin commit ni push.
- Pruebas en 1024×768 y 768×1024: 12 escenarios, imágenes cargadas, controles accionables, sin desbordes ni errores JS. Comprobadas alternancia en temporada 2, cabecera de conferencia y S estable ante observación visual. Movimiento reducido respetado. Revisadas las capturas y corregida interferencia del header global.
- node herramientas/verificar-cache.js: pasa. Este chequeo NO incorpora los nuevos logos al caché: sumar los siete archivos de assets/v32/medios (as.svg, marca.svg, el-pais.svg, chiringuito.webp, f90.webp, espectador.webp, observador.webp) al integrar.
- Fuentes originales y alcance: assets/v32/medios/FUENTES.md. Capturas: assets/v32/propuestas/prensa-paises/ (locales, ignoradas por Git).
- Para continuar: la identidad visual ya distingue país/formato; personalización del contenido por medio, nivel de club y trayectoria requiere la capa de Claude. No se atribuyen noticias reales ni se usan periodistas reales.

---

# Codex — tensiones con estética nocturna

**Lista para revisión — 10 de diciembre de 2026.** Base v58 (`8b4f441`). Sin commit ni push. Cambios exclusivamente en `assets/v32/historieta-tensiones.webp`, `assets/v32/HISTORIETA-TENSIONES.md`, `css/recorrido-noche.css` y esta nota. No se tocó JS.

## Entrega

- Atlas nuevo de 1350×1200, **166.704 bytes** (antes 402.118), tres columnas y cuatro filas en el orden original: grito de gol, árbitro, periodista, críticas. Foto-ilustración cinematográfica oscura, lluvia, grano, negro verdoso y luz dorada. Personajes ficticios variados entre historias, con continuidad dentro de cada escena. Generación y ajuste con ImageGen integrado; prompts completos en `assets/v32/HISTORIETA-TENSIONES.md`.
- Marcos de 1 px en dorado apagado, cartela inferior oscura y texto claro. Se retiró el contorno con cola de los globos; los diálogos originales son subtítulos sobre bandas oscuras. Tipografía sobria, entrada por fundido sin inclinaciones de cómic. Textos y traducciones conservados.
- **Contratista:** v48 no tiene un caso propio y caía en las tres escenas de críticas. El CSS detecta sus botones existentes y muestra la foto del estacionamiento de v27 junto al planteo original, contexto y decisiones. Oculta la tira incorrecta y su instrucción de tocar; presenta las decisiones sin esperar una tira que ya no se muestra. No se agregaron textos ni una quinta fila.

## Pruebas

Edge local con toque emulado en **1024×768 y 768×1024**: cinco tensiones, diez capturas finales. Filas del atlas comprobadas, sin desborde horizontal; controles finales desplazados a la vista y comprobados mediante hit testing. Movimiento reducido: viñetas completas de inmediato y sin animación. Sin errores JavaScript registrados. Inspección visual de los subtítulos, cartelas, encuadres y contratista. `node herramientas/verificar-cache.js`: correcto (90 scripts/estilos). `git diff --check`: correcto.

Capturas y reporte locales ignorados por Git: `assets/v32/propuestas/tensiones-nocturnas/`. Script: `C:/Users/Leona/.codex/visualizations/2026/11/10/01a1c798-ce7f-7ee1-a0b6-4ef308fac80a/verificar-tensiones-noche.cjs`. Es emulación en Edge, no prueba física en iPad/Safari.

## Para Claude al integrar

El atlas conserva la ruta ya cacheada: renovar la versión del caché al publicar, sin entrada nueva. Para que el contratista tenga tres escenas narrativas propias, hace falta un caso `contratista` en `guion()` de `js/v48.js` y acordar su arte aparte: no corresponde a ninguna de las cuatro filas solicitadas. La presentación individual correcta ya funciona con el CSS entregado, sin mostrar críticas ajenas a ese evento. No se actualizó la planilla externa; queda revisión estética de Leo.

---
# Codex — menos texto y pendientes 33 / 101

**Lista para revisión — 10 de diciembre de 2026.** Pull inicial sobre v55 (`c2ecc85`). Claude integró la pasada en curso en v57 (`4668584`); la validación final está hecha sobre v57. **Queda para integrar una corrección en `css/recorrido-noche.css`: quitar `top` y `z-index` heredados del marcador de jornada**, que desplazaban el partido propio encima de «Otros resultados» y «Tabla y copas». Esta nota también es nueva. Sin commit ni push de Codex.

## Menos texto y jerarquía

Contenido explicativo plegado con `details/summary`, conservando los nodos originales y sus acciones. En plan y plantel las consultas están agrupadas debajo de la decisión principal. No se recortan resultados ni se reescribe el contenido de Claude. El banco se abre para elegir un cambio y permite sustituir en la misma pantalla; al seleccionar primero un titular, el selector en línea abre el banco automáticamente.

Recuento reproducible del contenido renderizado de la sección activa, antes de abrir consultas: incluye rótulos, cifras y nombres; excluye desplegables cerrados, contenido oculto y cabecera global. Es el texto de toda la sección, no sólo el que entra en el primer viewport. Mismos resultados en 1024×768 y 768×1024.

| Pantalla | Base v55 | Final |
| --- | ---: | ---: |
| Plan de juego | 340 | 116 |
| Plantel | 273 | 81 |
| Ofertas | 99 | 78 |
| Entrevista libre | 242 | 97 |
| Resumen táctico | 210 | 114 |
| Firma | 156 | 102 |
| Jornada | 171 sin partidos cargados | 99 con una fecha resuelta |

Los valores son de los fixtures documentados: nombres, resultados y respuestas de otras partidas pueden cambiar el total. La jornada no se compara con idénticos datos entre ambas mediciones; el resultado final incluye el partido propio. Al abrir consultas aparece toda la información original.

## Pendientes

- **033:** clubes medianos (`nivHist ?? niv === 3`) pasan de `oficina-media.jpg` a `assets/v14/sala.jpg` en la pregunta libre. Cambio de archivo real, con el fundido existente; no sólo encuadre. Reutiliza un asset ya cacheado, sin archivos nuevos.
- **101:** partido propio destacado, marcador grande y sucesos visibles; otros resultados, tabla/copas e historial plegados. Reparto gráfico de diez fichas indica cuántos atacan y cuántos vigilan según la postura real. Es un diagrama de cantidades, no una simulación de posiciones. El gol muestra el nombre del equipo que convirtió, sólo cuando el marcador aumenta en un gol. No reproduce goles al plegar/desplegar ni agrega audio sobre los efectos existentes de v33. La animación visual no cambia el estado del juego.

## Pruebas completadas

Edge local, contexto aislado, entrada táctil emulada en **1024×768 y 768×1024**; no hardware físico ni Safari/iPadOS.

- Siete estados medidos y capturados en ambas orientaciones; sin errores JavaScript registrados.
- Elegir foco habilita «Jugar la temporada»; el contenido auxiliar permanece consultable.
- Abrir banco, tocar suplente y tocar destino compatible: dos sustituciones verificadas contra `__once`, una por orientación.
- Jornada con resultados generados por el motor; abrir/cerrar otros resultados mediante toque. El marcador ya no tapa sus controles.
- Cambiar a postura ambiciosa muestra seis fichas de ataque. Una actualización controlada del marcador activa el aviso visual de gol; esperar su cierre no modifica `S` (comparación serializada).
- Entrevista de club mediano: URL del fondo inicial distinta de la pregunta clave en ambas orientaciones; sin desborde horizontal en esa comprobación.
- `node --check js/recorrido-noche.js`, `node herramientas/verificar-cache.js` (89 scripts/estilos) y `git diff --check`: correctos.

Evidencia local ignorada por Git: `assets/v32/propuestas/menos-texto/`, con `antes.json`, `final.json` y capturas prefijadas `1024-` / `768-`. Script reproducible: `C:/Users/Leona/.codex/visualizations/2026/11/10/01a1c798-ce7f-7ee1-a0b6-4ef308fac80a/verificar-texto-tablet.cjs`.

## Para Claude

No hace falta quitar textos en tus archivos para alcanzar la meta en los estados medidos. Se conservan los detalles por si Leo desea consultarlos. Integrar la corrección del marcador antes de dar por cerrado 101; la pasada visual principal ya está en v57. No se modificó la planilla externa. Queda la revisión estética de Leo.

---
# Codex — animaciones finales sobre v53

**Lista para revisión — 5 de diciembre de 2026.** Base `c4b44e7` (v53, pull comprobado). Sólo `css/recorrido-noche.css`, `js/recorrido-noche.js` y esta nota. Sin commit ni push. No se cambian motor, resultados, probabilidades, textos de Claude ni su contador v31. No hay assets nuevos para el caché: los penales reutilizan `assets/v32/cesped-corto-a.webp` y dibujan la escena mediante SVG.

## Penales

- Arco frontal con red, pateador con carrera y gesto de pierna, arquero, pelota y césped. Colores de ataque/defensa según el lado y `coloresDuelo`.
- Consume los cuatro resultados y tres direcciones de v53. Gol en la red, atajada, afuera y rebote del palo tienen finales distintos. Se conserva el nombre y el grito original del tiro.
- Pelota: 1,4 s; resultado revelado entre 1,2 y 1,62 s. Todo termina antes de los 2,4 s del siguiente tiro normal.
- Previa y final con escena compacta; selección, cambio del quinto y continuar permanecen disponibles. Repintar el mismo tiro durante la pausa no repite la coreografía.
- Modo rápido y movimiento reducido muestran la posición final, sin animar. No se consume RNG desde la presentación.

## Entrevista

Entrada desde «Ir a la entrevista»: fundido de la sala, entrevistador, pregunta y respuestas escalonados. Se suprime la entrada v31 superpuesta en esa pantalla. Transición de imagen en la pregunta clave conservando la selección de ambiente existente. Tipografía contenida, respuestas y campo de texto sin recortes; se permite desplazamiento vertical cuando el contenido lo necesita. Evaluación v52 con barra, voz y razones reveladas después de la deliberación original.

## Tabla del pedido

| Ítem | Entrega y comprobación |
| --- | --- |
| 018 | Se conserva la entrada nocturna de las ofertas; revisada en ambas orientaciones. |
| 036 | Se mantiene la deliberación de Claude; acabado oscuro sin pulso repetido del escudo. Movimiento reducido omite la capa decorativa. |
| 042 | Tratamiento nocturno de v52; barra de encaje, voz y razones en secuencia. Revisión de la firma y evaluación. |
| 062 | Se conserva la llegada escalonada existente; revisión del primer encuentro. |
| 075 | Cuatro pasos de lectura basados en `lecturaDiscurso`: palabras reconocidas, tarea concreta, grupo y amenazas. Barras originales animadas y efectos originales revelados uno a uno después de responder al capitán. Sin recalcular efectos ni inventar puntuaciones. |
| 077 | Conteo/delta de v31 intactos, barra propia existente; ficha v51 con entrada breve y alineación derecha para los indicadores finales. |
| 106 / 111 | Flechas y recorrido de pelota más legibles; relato revelado por pasos y expectativa del resultado conservada. Prueba de lectura, elección y veredicto. |
| 123 | Reacción con capitán ficticio que asiente o sonríe sólo cuando el texto de v30 describe ese gesto. El resto de respuestas entra con fundido, sin representar aprobación inventada. |
| 136 | **Corregido un fallo de nuestra composición anterior:** `.banco-escena{display:none}` ocultaba también las jugadas de v14/v41. Ahora el contenedor aparece únicamente durante `.v14-jugada.on`, como escena transitoria visible en tablet. Conserva las secuencias y tiempos originales de ataque y defensa; no captura los toques de los controles. |
| 145 | Notas del comunicado reveladas en secuencia al abrirlo, con estilo nocturno y nota final destacada. Revisión sobre una temporada simulada. |
| Temporada | Se conservan las transiciones de fecha y marcador existentes; comprobación de cambio de marcador y fecha mediante fixture DOM controlado. No se alteró el ticker. |

## Validación

Edge local con entrada táctil emulada: **1024 × 768 y 768 × 1024**. No equivale a prueba en hardware físico ni Safari/iPadOS.

- 22 casos visuales de penal: cuatro desenlaces por dirección en ambas orientaciones, excluyendo palo al centro (v53 lo normaliza). Modo reducido sin animaciones SVG.
- Tanda real desde orden sugerido hasta el resultado, primeros tiros con el tiempo normal y resto en rápido; pausa del quinto y continuación verificadas.
- Recorrido real del botón de entrevista y sus tres respuestas hasta pregunta clave. Veredicto con datos de prueba. Discurso, efectos y tensión; capturas y comprobación de ausencia de desborde horizontal.
- Repaso de los bloques de la tabla en ambas orientaciones. Cierre defensivo efectivamente visible tras corregir el contenedor oculto.
- Movimiento reducido de la lectura del discurso sin animaciones; comparación del estado serializado antes/después de esperar: sin mutaciones por la presentación.
- Sin errores JavaScript en las pasadas completadas. `node --check js/recorrido-noche.js`, `git diff --check` y `node herramientas/verificar-cache.js`: correctos (88 scripts/estilos).

Evidencia local (ignorada por Git): `assets/v32/propuestas/animaciones-final/`, con capturas y reportes. Scripts reproducibles en `C:/Users/Leona/.codex/visualizations/2026/11/10/01a1c798-ce7f-7ee1-a0b6-4ef308fac80a/`: `verificar-animaciones-final.cjs`, `repaso-final.cjs`, `validar-cierre-final.cjs` y `validar-cierre-final-vertical.cjs`. Los fixtures son aislados: algunas capturas no representan una partida completa. Las capturas válidas de entrevista son las terminadas en `-real.png`.

## Ajuste para Claude al integrar

`js/vestuario.js`, final de `pintarPenales()` (aprox. línea 296): `scrollIntoView({behavior:"smooth",block:"start"})` fuerza desplazamiento suave aun con movimiento reducido. Cambiar `behavior` a `instant` cuando `matchMedia('(prefers-reduced-motion: reduce)').matches`. No lo edité por la regla de un responsable por archivo. La coreografía nueva sí respeta movimiento reducido.

Lista para integrar y mostrar a Leo; queda su revisión estética. No se actualizó la planilla externa ni se publicó nada.

---
# Codex — cierre de pendientes y calidad en tablet

**Lista para revisión — 5 de diciembre de 2026.** `git pull --ff-only` sobre v50 (`15dfbdf`). Durante la pasada Claude publicó v51 (`0fbcba2`); la verificación final incluye sus indicadores explicables. Sin commit ni push. Sólo se modificaron `css/recorrido-noche.css`, `js/recorrido-noche.js` y esta nota. No hay assets nuevos ni cambios de caché necesarios.

## 1. Pendientes del playtest

| Ítem | Estado comprobado | Resolución |
| --- | --- | --- |
| 005 · dos banners en creación | Resuelto en lo publicado; cabecera afinada en esta tanda | Los seis pasos usan una sola ambientación. `.v31-banner` está oculto y `.cine-masthead` no tiene foto. El fondo inicial sigue siendo `ofertas.jpg` (barrio a estadio); al elegir club pasa a su cancha. La cabecera queda en unos 62 px, sin contar una segunda imagen. |
| 061 · cancha arriba y abajo en primer encuentro | Resuelto en lo publicado; espaciado afinado | `.v14-escena-fondo` está oculto; `.v14-escena.practica` conserva la información del lugar, no una segunda foto. Se reducen cabecera, separación de `.v14-mesa` y fila de llegada. La escena única queda de fondo. |
| 078 · imagen recurrente de pretemporada | Resuelto en lo publicado | `#s-plantel > .escena-club.inicio-temporada` y el banner extra están ocultos. La instalación funciona como fondo tenue; no ocupa otra sección antes de los jugadores. |
| 080 · flujo del plantel | Completado para revisión | El análisis `.v40-an` queda en un desplegable `.noche-analisis`, con título y veredicto originales visibles. El contenido no se elimina ni se recalcula. Banco y cancha aparecen antes, juntos; cancha de hasta 390 px, lista de hasta 300 px y ficha más compacta. Vínculos en dos columnas. El análisis sigue accesible mediante teclado y toque. |
| 085 · reemplazo directo | Verificado en pretemporada; extendido al receso | Tocar suplente y tocar ficha del titular compatible sustituye sin modal. El wrapper visual antes sólo cubría `plantel`; ahora también cubre `club` cuando hay `.gestion-editorial`. Se conserva `reemplazar`, sus validaciones y el estado del once. Seleccionar primero al titular mantiene el selector en línea. No se modifica `edicion.js`. |
| 115 · mitad de temporada demasiado grande | Completado para revisión | La gestión de `#s-club` recibe los mismos límites que el plantel. Balance con cifras y etiquetas compactas, ficha y vínculos reducidos. El parte físico conserva el desplegable de Claude. En tablet la cancha acompaña el desplazamiento, sin cubrir el banco. |

## 2. Pasada final de calidad en tablet

Edge local, viewport **1024 × 768** y **768 × 1024**, entrada táctil emulada y movimiento reducido. No es una prueba en hardware físico ni en Safari/iPadOS.

**40 estados, sin fallos en la pasada final:** portada; los seis pasos de creación; ofertas; entrevista inicial y pregunta clave; propuesta táctica; firma tras el veredicto; primer encuentro; plantel; plan; temporada; receso; partido en vivo; entretiempo; cierre de una temporada simulada. Inspección de capturas completas y contactos de ambas orientaciones.

- Sin desborde horizontal detectado en las pantallas activas. Las acciones finales habilitadas dentro de `.acciones` se desplazaron a la vista y se comprobó mediante hit testing que no estuvieran tapadas.
- Cuatro sustituciones reales mediante `tap`: pretemporada y mitad de temporada en las dos orientaciones. Se verificó que el nombre del suplente apareciera en el puesto elegido y que no existiera `.selector-once` modal.
- El receso mantiene sus datos y acciones; no se modificó la simulación para conseguir un resultado visual.
- El cierre tenía el texto de `.noche-balance` y del balance anual pegado al borde. Se agregaron márgenes interiores al hero, comunicado y `.v44-balance` sin tocar el periódico ni el contenido de Claude.
- La cancha de entretiempo queda limitada a 390 px en tablet; las órdenes y el editor permanecen disponibles al desplazar.
- Sin errores de JavaScript registrados. `node --check js/recorrido-noche.js`, `git diff --check` de los archivos propios y `node herramientas/verificar-cache.js`: correctos (86 scripts/estilos).

**Pendientes de archivos de Claude:** no se detectó un bloqueo de interfaz que requiera editar sus archivos en esta pasada. La espera de 2,6 s de `.v31-delib` se respetó antes de revisar la firma. No se cambió su temporización ni la lógica del veredicto.

**Evidencia local:** `assets/v32/propuestas/revision-tablet-v50/` contiene capturas completas, seis hojas de contacto y `report.json`. Es el directorio de propuestas ignorado por Git; no hace falta publicarlo en el juego. Script reproducible local: `C:/Users/Leona/.codex/visualizations/2026/11/10/01a1c798-ce7f-7ee1-a0b6-4ef308fac80a/auditar-tablet-v50-final.cjs`. Las pruebas cargan fixtures en un contexto aislado de navegador, sin modificar las partidas de Leo.

La tanda está lista para integrar y mostrarle a Leo; esto no sustituye su aprobación estética.

## Historial — relieve cenital, historieta y clásico

**Lista para revisión — 3 de diciembre de 2026.** Pull inicial sobre v48 (`6803d92`). Durante el trabajo Claude publicó v49 (`c250090`); las capturas y la última prueba incluyen su nueva lectura del partido. Sólo se editaron nuestros archivos: `css/recorrido-noche.css`, `js/recorrido-noche.js`, arte y documentación propia. Sin commit ni push; integra Claude.

## Entrega actual

1. **Historieta v48:** doce escenas dibujadas con tinta, trama y luz nocturna en un atlas de cuatro filas. Sustitución visual mediante CSS, sin editar v48.js. Se mantienen cartelas, globos, onomatopeyas, traducciones, opciones, tiempos de revelado y toque para completar. Personajes ficticios y uniformes neutros: los nombres originales identifican los clubes. El contenedor permite alcanzar las decisiones desplazando en móvil.
2. **Playtest 044:** cabecera de identidad e indicadores más delgada en la propuesta táctica; menor separación antes de la pregunta. Se conserva el tamaño táctil de los pasos y se evita el desvanecimiento del título y su explicación.
3. **Playtest 133/135:** marcador integrado en el bloque de relato y controles, sin anclaje al borde superior. Se retira la escena lateral decorativa de las instalaciones y la ficha del DT durante el vivo. La lectura táctica real ocupa la columna derecha; en tablet vertical y móvil pasa debajo de marcador, controles y relato. Se conservan los nodos y handlers existentes, incluido lo nuevo de v49. No se cambian previa ni entretiempo.
4. **Relieve desde arriba:** césped A conservado, luz rasante estática, sombra de contacto y espesor aparente de fichas. Movimiento de 920 ms con desaceleración, sin rebote ni cámara inclinada. Mismas coordenadas finales, colores de clubes, líneas, zona y pelota. Movimiento reducido desactiva las transiciones.

## Integración pendiente

- Agregar **`assets/v32/historieta-tensiones.webp`** al precache de `sw.js`: 1350 × 1200, 402.118 bytes. Prompt y especificación en `assets/v32/HISTORIETA-TENSIONES.md`.
- No hay otro asset nuevo. El césped A ya estaba publicado y cacheado.
- El atlas usa selectores del marcado de v48 para elegir la fila (grito, árbitro, periodista, críticas). Si se cambia esa estructura SVG, revisar esos selectores.
- Capturas locales de las tres pantallas en `assets/v32/propuestas/revision-v48/` (directorio de propuestas ignorado por Git). Presentar a Leo antes de dar por aprobado el acabado.

## Verificación

Edge local a 1280, 768 y 390 px: las cuatro variantes de historieta, tres viñetas por variante, cartelas/opciones conservadas, revelado por toque, movimiento reducido y desplazamiento hasta la última opción en móvil. Pizarra: 11 fichas, zona, pelota, animación SVG pausada con movimiento reducido. Clásico: sin escena lateral decorativa ni desborde horizontal; controles y lectura existentes visibles. No hubo errores JS en el recorrido probado. Capturas inspeccionadas.

`node --check js/recorrido-noche.js`, `git diff --check` de nuestros archivos y `node herramientas/verificar-cache.js`: correctos. El verificador de caché comprueba lo registrado actualmente; **no acredita uso offline del atlas hasta que Claude lo incorpore**. No se alteraron resultados, motor, estados ni probabilidades.

## Historial — césped definitivo A

**Lista para revisión — 3 de diciembre de 2026.** Actualizado desde v45 (f8e7b8e); durante la verificación Claude publicó v46 (16775be). No se modificaron sus archivos. Sin commit ni push.

- Leo eligió A, césped corto. Nuevo archivo: `assets/v32/cesped-corto-a.webp`, 1515 × 960, **293.332 bytes** (menos de 300 KB). Sin líneas, fichas, texto ni logos.
- `js/recorrido-noche.js` sustituye los patrones y filtros procedurales por una única imagen bajo los elementos del campo. Ocupa x=20, y=20, 1010 × 640 dentro del viewBox 1050 × 680: misma proporción que el archivo, sin mosaico ni costuras. No se presenta como textura repetible.
- Se conservan las líneas, las 11 fichas y su acabado, las coordenadas, la zona, la pelota y la lógica de v43. El color plano sigue como respaldo si no carga la imagen.
- Verificado en Edge: carga y decodificación de WebP, capturas de escritorio y tablet vertical, 11 fichas, zona y pelota animada, movimiento reducido, ausencia de desbordamiento horizontal a 390 px y ausencia de errores JS en el recorrido probado. `node --check` correcto.
- **Integración de Claude:** agregar `assets/v32/cesped-corto-a.webp` al listado de caché de `sw.js`. Codex no modificó el service worker ni las versiones; el nuevo recurso todavía requiere esa incorporación para uso sin conexión.
- Prompt y procedencia: `assets/v32/CESPED-CORTO-A.md`. Las notas procedurales de abajo son históricas y quedan sustituidas por esta entrega.

## Historial: animaciones y acabado sobre v44

**Lista para revisión.** Base actualizada mediante git pull --ff-only: 807294b (v44). Sólo css/recorrido-noche.css y js/recorrido-noche.js; sin cambios de versiones, motor, resultados, v31–v44 ni botón fijo. Publica Claude, después de su revisión. Sin commit ni push de Codex.

Alcance: análisis y entradas nocturnas; indicadores con delta y conteo; reacción del vestuario; llegada de ofertas; revelado de ejecución táctica; marcadores, fecha y resultado reciente de la temporada. Animaciones decorativas y sin audio nuevo. Movimiento reducido y navegación durante el efecto deben funcionar sin bloquear controles.

## Cabecera: resuelta la duplicación

El contador y delta propios de Codex se retiraron. **v31 sigue siendo el único que cuenta y crea .v31-delta; no hay que quitarlo.** La tanda añade estilo al destello v31 y transición de anchura de barra. El valor definitivo se guarda como atributo del DOM, con etiqueta accesible. Con movimiento reducido se presenta ese valor estático, ocultando visualmente el contador de v31, cuyo bucle interno no se modifica. No se añade otro contador ni otro delta.

## Animaciones

- Análisis del plantel y entrada de noche grande: aparición breve, paleta nocturna, título contenido y botón inmediatamente disponible.
- Imprevisto y cierre defensivo: panel y tipografía nocturnos; se conservan sus tiempos, botones y callbacks.
- Discurso: reacción de 950 ms sobre los efectos ya calculados. El estado y la navegación no esperan a la animación.
- Ofertas: cada tarjeta activa entra con desplazamiento de 10 px y fade de 480 ms; no se cambia su orden ni selección.
- Problema táctico: suspenso de 950 ms sobre el titular de v30 y la ejecución; la lectura de la idea sigue disponible. El contenido queda en el mismo espacio, sin agregar una tercera celda al veredicto. No se recalcula el resultado ni se deshabilita Seguir.
- Temporada: acento en el marcador al cambiar, entrada de nueva fecha y del resultado más reciente. No se añaden tiempos de espera a las jornadas.

## Propuesta A y bloques nuevos

- Cancha SVG con franjas de césped y gradiente de luz; fichas de radio 16 y etiquetas legibles con contorno. Se mantienen coordenadas y colores de equipo.
- .v43-cab, pasos, Buscás/Exponés y navegación con jerarquía nocturna; zona y ruta de pelota refinadas sin modificar los puntos calculados por v43.
- Se oculta la pelota estática cuando v43 dibuja la animada: una sola pelota visible.
- Movimiento reducido pausa también animateMotion del SVG (CSS solo no lo detenía). Al reactivarlo, continúa; se respeta al entrar y al cambiar la preferencia en pantalla.
- .v42-peli y .v44-balance tienen el mismo tratamiento editorial oscuro, conservando colores de ventaja, riesgo, subidas y bajadas.

## Validación

Pasaron sintaxis JS, verificar-cache (82 scripts/estilos) y git diff --check. Prueba de Edge con index.html completo: contador v31 y delta sin duplicados; estado de partida estable durante el efecto de indicadores y discurso; cambio de movimiento reducido con un efecto en marcha; orden táctica elegida y confirmada, veredicto y Seguir habilitado; marcador de prueba dentro del ticker real; entrada de previa y 11 fichas, zona y pelota de v43. Capturas en 768×1024 y 1440×900; sin desbordamiento horizontal a 390 px. SVG pausado con movimiento reducido y pelota estática oculta cuando hay recorrido animado.

Límites: no se probó Safari/iPad físico, ni una temporada completa nueva en esta tanda. La comprobación del marcador usa un cambio controlado en el ticker, no reproduce todos los goles. El imprevisto y el cierre defensivo conservan la lógica de Claude y recibieron CSS; no se verificaron todos sus casos de juego. Audio no evaluado. La aprobación visual de Leo sigue pendiente.

Capturas locales: v44-tactica-tablet.png, v44-tactica-escritorio.png y v44-cancha.png en C:/Users/Leona/.codex/visualizations/2026/11/10/01a1c798-ce7f-7ee1-a0b6-4ef308fac80a/.

## Afinado solicitado por Leo — césped húmedo y fichas

Añadidas fibras y grano estático al césped SVG, rocío discreto y luz rasante. Fichas con borde del segundo color del club, sombreado y reflejo superior, sin escudos nuevos. Se retiró su pulsación de escala para que se perciban como piezas estables: siguen moviéndose entre fases. Todo se genera en SVG nativo; no hay descarga de texturas ni nuevas entradas de caché, ni uso del generador aleatorio de la partida.

Capturas actualizadas en v44-cancha.png y las dos vistas completas. Validación: sintaxis, caché, 11 fichas, zona v43, pelota única y movimiento reducido; sin desbordamiento a 390 px. Falta evaluación de rendimiento y apariencia en iPad físico.

## Corrección de Leo: textura anterior rechazada

Leo rechazó el acabado de césped procedural y fichas de la última iteración: no percibe pasto real. **No integrar ese afinado como aprobado.** La tanda anterior de animaciones se mantiene separada de esta revisión de arte.

Se preparó assets/v32/cesped-opciones.png: comparación fotográfica A (césped corto), B (húmedo con rocío), C (más vivido), con vista completa y muestra cercana. Son referencias de dirección de arte generadas, no fondos finales listos para integrar (las líneas y proporciones deben conservarse desde el SVG del juego). No se modificó nuevamente la cancha en esta ronda. Pendiente elección de Leo; después producir la textura sin líneas, fichas ni texto para usarla bajo la pizarra.
