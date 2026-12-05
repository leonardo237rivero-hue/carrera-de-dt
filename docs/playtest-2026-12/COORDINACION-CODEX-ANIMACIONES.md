# Codex — relieve cenital, historieta y clásico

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
