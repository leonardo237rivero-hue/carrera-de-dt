# Codex — recorrido visual sobre v35

Base: 2fbd7fd, git pull --ff-only completado, 3/12/2026.

Trabajo exclusivamente en css/recorrido-noche.css, css/portada-noche.css y js/recorrido-noche.js. Esos archivos ya están cargados por index y playtest. No modificaré js/v36+, ni el botón fijo «Salir a la cancha» de Claude. Sin cambios de probabilidades, puntuaciones, contenido de preguntas ni lógica táctica.

Alcance: tipografía de lectura Barlow y títulos Archivo contenidos; creación menos fragmentada; continuidad visual en temporada, partido, decisiones, mitad de temporada y prensa; composición y controles de la propuesta táctica 43–50. Los problemas 103–113 y plan 89–91 siguen a cargo de Claude.

La creación y el rediseño táctico requieren revisión visual de Leo. No confundir pruebas de funcionamiento con aprobación estética. No publicar desde esta tanda mientras Claude prepara v36; al integrar, conservar sus versiones y botón fijo.

## Entrega local y validación

Implementados: tipografía Barlow en lectura y Archivo 600 en títulos; controles menos recargados de creación; escena nocturna en temporada, partido, decisión, prensa, mitad de temporada y resto del recorrido; paneles de tensiones con el mismo tratamiento; pizarra horizontal en la propuesta de entrevista, con 11 fichas y balón que transicionan entre las posiciones originales de posIdea. Dirección de ataque explícita y colores del club conservados. No se añadió rival ficticio ni una nueva regla de movimiento.

La transición de fase funciona con los botones existentes y respeta movimiento reducido. Esto no completa por sí solo las entradas 43–50: faltan la introducción guiada y una explicación visual más profunda de espacios y comportamientos. No se modificó la resolución de problemas tácticos ni el plan de juego que está trabajando Claude.

Pruebas: sintaxis JS y verificar-cache (74 scripts/estilos); git diff --check. Edge con index.html completo: creación, ofertas, entrevista, ambos sentidos de sustitución, cantera, cierre, 11 fichas tácticas y cambio de posición al elegir fase; temporada/gestión, prensa, entretiempo y previa a 1024×768, sin errores JS ni desbordamientos. Creación también a 768×1024 y 390×844. Capturas revisadas: creación, propuesta táctica y prensa. No se probó un iPad físico ni Safari. No se verificó en esta tanda cada evento de tensión ni cada problema táctico.

Las fuentes ya estaban solicitadas por index.html a Google Fonts; no se añadió una dependencia externa nueva. Sin conexión se usa la familia de respaldo si la fuente no está en caché.

Sólo se modificaron los tres archivos propios declarados arriba y esta nota. Sin commit, push ni cambio de versión. Integrar en la versión que coordine Claude para que la caché instalada reciba los estilos nuevos.
