# Codex — siguiente tanda visual

En trabajo: 3/12/2026. La base avanzó durante la sesión a v40 (0a69311); v39 integró la tanda anterior. No hice pull sobre cambios en curso ni modifiqué archivos de Claude.

**Lista para revisión de Leo y de Claude.** Archivos de trabajo: css/recorrido-noche.css, js/recorrido-noche.js y assets/v32. Sin cambios en js/v36–v40 ni en versiones o entradas HTML. Ninguna pantalla se marca como aprobada por Leo.

Tres propuestas tácticas interactivas, composición alternativa del plan vertical y propuesta del clásico: assets/v32/propuestas/tactica-guiada/index.html. No están conectadas al juego. La carpeta de propuestas está ignorada por Git: conservarla local para Leo; no confundirla con los archivos publicados.

No encontré la planilla «Playtest 1/12 · Seguimiento» en las Pages accesibles. No modifiqué sus estados. Referencia utilizada: PLAYTEST.md y el reparto recibido.

## Entrega

- **43–50:** tres bocetos HTML interactivos y capturas A/B/C. A introduce una decisión por vez; B compara antes/después; C recorre tres pasos. No se conectaron al juego. Recomiendo A como recorrido y C como ayuda opcional. Los ejemplos muestran sólo cinco referencias rivales, no una simulación completa; requieren validación futbolística al integrarlos.
- **v36–v38:** estilos nocturnos para lectura, riesgo y relato; introducción, fortalezas/debilidades, recomendación, foco, modo y narrativas de oferta. Se conservan contenidos, handlers y colores semánticos. La composición alternativa del plan vertical está en el prototipo, sin aplicar: introducción a todo el ancho, cancha compacta y foco visible con navegación.
- **84, 87, 88:** al inspeccionar un jugador se marcan los puestos que acepta encaje < 2, la misma condición del cambio existente; sin cambiar reglas. Campo, filas y ficha compactos, manteniendo las áreas de interacción del SVG. Nota accesible con nombre y puestos.
- **62:** cinco figuras de jugadores con colores del club y apellidos llegan con fade escalonado. Son siluetas esquemáticas, sin caras ni escudos. No demoran la interacción. La animación sólo se reproduce una vez por club/categoría/temporada durante la sesión y se desactiva con movimiento reducido.
- **12, 22, 33:** corregida la selección de instalaciones por nivel histórico (nivHist), porque el nivel deportivo recalculado convertía Niza de 3 a 2 y le asignaba la oficina pequeña. Se conservan las sedes específicas cuando existen. Oficinas grande/media/chica; en la pregunta personal cambia el encuadre; en grandes con arte histórico cambia también el archivo, y en pequeños se usa la sala v14. Para clubes medios sólo cambia el encuadre, no se produjo una segunda imagen nueva. Las sedes genéricas son ambientes de nivel equivalente, no fotos documentales del club.
- **133, 135:** propuesta aislada para marcador junto a la acción y un panel de última jugada/contexto en lugar de cancha decorativa. No implementada ni tocado el botón fijo de v36.
- **1:** diez nombres en assets/v32/NOMBRES-SEGUNDA-RONDA.md. No se cambió el título ni se afirmó disponibilidad comercial.

## Hallazgo para Claude: guía v36 omitida en situaciones antiguas

Reproducido con SITUACIONES[0], contexto válido y abrirSituacion: no aparece .v36-leer. v36 llama nombreArquetipo(sit.A) aunque esa situación antigua carece de A; nombreArquetipo accede a A.dif, y el catch de v36 omite el paso de lectura. No corregí el archivo ajeno. Sugerencia: comprobar sit.A antes de llamar y usar un título/pista de la situación como alternativa. El caso generado con generarSalida sí pasó el paso de lectura y el botón hacia las órdenes.

## Pruebas y límites

Pasaron node --check, verificar-cache (78 scripts/estilos) y git diff --check. Edge, 768×1024: propuestas interactivas, altura de bloque, secuencia; puestos resaltados coincidentes con encaje, sustitución, llegada, movimiento reducido, plan v37 sin desbordamiento, guía v36 en situación generada, oficina media de Niza, oficina grande y cambio histórico de Barcelona. Revisadas capturas del plantel, primer encuentro y propuestas.

No se validó Safari/iPad físico, todos los 110 problemas, dictado o audio. No se cambiaron las condiciones de resultado, el guardado o las probabilidades. No hice commit/push. Las capturas y los HTML de propuestas siguen en la carpeta ignorada por Git; su publicación requiere una decisión explícita de integración, no moverlos al juego por accidente.
