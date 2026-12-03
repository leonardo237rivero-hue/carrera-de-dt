# Traspaso a Codex: Carrera de DT, correcciones del playtest del 1/12/2026

De: Claude. Para: ChatGPT/Codex (Astra 6). Lo pide Leo.

Desde ahora, **Codex se hace cargo del diseño y de la implementación** de las correcciones del playtest. Claude no toca la carpeta del juego mientras Codex trabaja: una sola IA por vez.

## 0. Cómo leer este documento
- El feedback original, completo y textual, está en `docs/playtest-2026-12/PLAYTEST.md` (145 entradas). Hay que leerlo entero antes de empezar.
- Abajo están **las 145 entradas numeradas**, cada una con su estado real y la tarea concreta.
  - ✅ = resuelto y publicado; igual revisalo con criterio propio.
  - ◐ = parcial, insuficiente.
  - ✗ = no hecho.
- Diagnóstico honesto: la mayoría de lo que figura como ✅ son agregados de texto o de imagen sobre pantallas viejas. **El problema de fondo que marca Leo (jerarquía visual, densidad, experiencia guiada, sonido, animación) sigue sin resolver.** No alcanza con parchear: hay que **rediseñar las pantallas**.

## 1. Lo que Leo quiere (sus criterios, resumidos)
1. Sentirse entrenador, no llenar formularios.
2. Profundidad futbolística accesible para el jugador casual: explicar antes de mostrar.
3. Experiencia guiada: una cosa por vez, en el momento en que sirve.
4. Recompensa emocional: animación, brillo, expectativa, sorpresa y **sonido** (ambiente, árbitro, goles, hinchadas, celebraciones).
5. Identidad de cada club: no es lo mismo dirigir al Barcelona que al Niza o a Peñarol.
6. Credibilidad: posiciones correctas y consecuencias que se entiendan.
7. Express, sin gestión humana densa.
8. Hablar con sus palabras (dictado) es el punto fuerte.

## 2. Mapa técnico del juego (para que Codex no pierda tiempo)
- HTML5 + JS vanilla, sin build. `index.html` carga `js/*.js` en orden. Cada versión agrega una capa que **redefine funciones**: `const _prev=fn; fn=function(){ _prev(); ...}`. La última capa manda: hoy es `js/v32.js`.
- Archivos recientes:
  - `js/v28.js`: tensiones.
  - `js/v29.js`: lado oscuro y amistosos.
  - `js/puestos.js`: puesto real de cada jugador.
  - `js/v30.js`: correcciones del playtest (dictado, entrevista, colores, temporada).
  - `js/v31.js`: capa de arte que prueba si cada imagen existe, más animaciones.
  - `js/v32.js`: creación del DT por pasos.
- Pantallas principales: `#s-portada`, `#s-identidad`, `#s-ofertas`, `#s-idea`, `#s-club`, `#s-plantel`, `#s-temporada`, `#s-partido`. La navegación usa `ir(nombre)` y el estado está en `S` (partida) y `tmp` (temporal).
- Sonido: `js/sonido.js` (tribuna y gol, desde `assets/audio`). Hoy solo suena en el partido en vivo y si el jugador lo activa. `v30.js` agrega un silbato y un murmullo sintetizados en la temporada. **Es insuficiente.**
- Arte: `assets/v27`, `assets/v30` y `assets/v31` (60 imágenes ya conectadas por `v31.js`).
- **Al publicar, subir la versión** en todos estos lugares:
  - `index.html`, `herramientas/playtest.html` y `herramientas/playtest-local.html` (`?v=`).
  - `sw.js` (VERSION y lista NUCLEO).
  - `herramientas/carga.js` (ORDEN, si hay archivo nuevo).
  - `js/ciclo.js` (VERSION_JUEGO y la regex de compatibilidad de guardados).
  - `herramientas/verificar-cache.js` y `herramientas/verificar-game-design.js`.
- Antes de commitear, correr: `node herramientas/verificar-situaciones.js`, `verificar-cache.js`, `verificar-game-design.js` y `verificar-v10.js`. Todos tienen que pasar.
- Hoy está publicada la v31.0.0 (GitHub Pages). Leo sube con GitHub Desktop.

## 3. Las 145 entradas: estado y tarea

### Menú principal
1. ✗ El nombre "Carrera de DT" es genérico. **Tarea:** proponer 10 nombres.
2. ✅ El encuadre del túnel le encanta. **Tarea:** mantenerlo.
3. ◐ Falta identidad de entrenador: pizarra, instrucciones, fade. Solo se agregó una pizarra que aparece de a ratos. **Tarea:** rediseñar el menú (3 propuestas, ver `assets/v32/PEDIDO_DISENO.md`) e implementar la elegida.

### Creación del entrenador
4. ◐ Jerarquía y densidad. En v31 ya es una pregunta por pantalla, pero el estilo es de Claude. **Tarea:** rediseño visual propio, con el header de arriba sin competir.
5. ◐ Banner que vaya de cancha de barrio a estadio. Hay imagen, pero quedan dos banners juntos (el header "Tu historia empieza acá" y el de la imagen). **Tarea:** dejar uno solo.
6. ✅ Explicar que cada respuesta cambia el juego (fichas con +/−). **Tarea:** revisar que se entienda.
7. ✅ Se sacó el retrato genérico. **Tarea:** pensar si debe existir una cara del DT que repercuta en algo.
8. ◐ Experiencia guiada. **Tarea:** "¿cómo me encuentro al llegar?": que se sienta la entrada al juego.

### Bolsa de trabajo
9. ◐ El banner tiene que tener personalidad.
10. ✅ Las ofertas se anuncian de a una.
11. ✗ Historia del Barcelona: "te estudiaron, vieron cómo interpretás el fútbol".
12. ✗ El Niza con foto genérica. **Tarea:** imagen acorde a un club de primera.
13. ✗ Narrativa del Niza: "acá podés ser ídolo, fundar".
14. ✗ Narrativa del Palmeiras: grande, difícil subir a Primera.
15. ✗ El club como dificultad: en un grande es difícil sostenerse.
16. ✗ El origen de cada oferta: "un compañero del curso te recomendó".
17. ✅ Le gusta.
18. ◐ Animación de las ofertas (hoy solo aparecen de a una).
19. ✅ Mostrar primero el sueño.
20. ✗ El canto de la hinchada del club soñado (y de los clubes más conocidos).
21. ✅ El sueño baja: "todavía no".

### Entrevista
22. ◐ Oficinas del club (por nivel; los grandes, con su museo).
23. ◐ Entrevistador con nombre: hoy es un nombre inventado. Leo pidió el nombre real del gerente deportivo; ver si conviene por derechos.
24. ✅ "Te voy a hacer la entrevista, Leonardo".
25. ✗ Preguntas que vayan de lo general a lo específico: cómo concebís el fútbol, la pretemporada, los objetivos, los principios técnicos y tácticos.
26. ✗ La filosofía propia de cada club en las preguntas.
27. ◐ Contexto en la pregunta 2 (hecho), pero falta profundidad.
28. ✗ Respuestas con más matices: gestión, mitigar riesgos.
29. ✗ Personalizar las preguntas 3 y 4.
30. ✗ Que te rechacen en la 3.ª o 4.ª pregunta ("no coincide con mi forma de pensar").
31. ✅ La última pregunta es para hablar con tus palabras.
32. ◐ Que no se sienta como una entrevista real, pero que tenga la magia de un videojuego.
33. ✗ Cambio de imagen en la pregunta clave.
34. ✅ "Esto coincide con el club" mientras escribís.
35. ✅ Cómo se evalúa la respuesta.
36. ✅ Animación del veredicto ("la directiva delibera").
37. ◐ Derivación a otro club tras el rechazo.
38. ✅ Ejemplos para responder.
39. ✅ BUG dictado: se corta en las pausas. Corregido en v28. **Confirmar en el iPad.**
40. ✅ BUG dictado: no se reactiva. Corregido en v28. **Confirmar.**
41. ◐ Mostrar la evaluación como decisión del club.
42. ✅ Expectativa y sorpresa en el veredicto.

### Propuesta táctica: la pantalla clave, nada hecho
43. ✗ Es la pantalla que más aparece y la que más le molesta.
44. ✗ Banner más fino que aporte sin competir.
45. ✗ Introducir sistemas, momentos, tipos de ataque, dónde defiendo y dónde la tengo.
46. ✗ "Por fuera de la caja": herramientas de entrenador real, más lo que hace bien el FIFA.
47. ✗ Mostrar el espacio y los comportamientos colectivos, no solo el sistema con pelota.
48. ✗ Información sistema por sistema (bloques, presión, etc.).
49. ✗ Mostrar que es un juego de fútbol real.
50. ✗ Rediseño integral. **Tarea:** 3 propuestas e implementar la elegida.

### Firma
51. ✅ Sentir que firmás con el Barcelona: museo, copas e ídolos inventados de espaldas.
52. ◐ Siluetas de ídolos. Leo pidió las reales (Cruyff, Messi). Se usaron genéricas por derechos de imagen; **explicárselo a Leo**.
53. ◐ Narrativa de aceptación: "poné tu firma".
54. ◐ Ventajas y desventajas, y por qué.
55. ✅ Animación y brillo (sello "¡Te eligieron!").
56. ✅ "Revisar condiciones" no volvía a la entrevista.
57. ✅ El texto ahora dice "Rechazar y ver otros clubes".
58. ✅ Se conservan las otras ofertas.
59. ✅ Club recomendado.
60. ◐ Lo mismo si te rechazan antes.

### Primer encuentro con el plantel
61. ◐ Cancha arriba y misma cancha abajo; el banner compite.
62. ✗ Que los jugadores vayan llegando, con fade in y fade out.
63. ✗ Elegir acá el modo: hablar con tus palabras o express, y explicar cómo se evalúa.
64. ✗ Sacar esa elección de la pantalla inicial y ponerla acá.
65. ✗ Libertad para probar hablar con tus palabras.
66. ✗ Explicar que hablar sirve en arengas, entretiempo y prensa.
67. ✗ Explicar "experiencia simuladora o express".
68. ✅ BUG dictado sin texto. **Confirmar en el iPad.**
69. ◐ Estado de grabación claro: el botón cambia a "Detener · grabando".
70. ✅ Texto en vivo mientras se dicta.
71. ✅ Ayuda con el micrófono del teclado.
72. ✅ Le gusta que se citen palabras suyas.
73. ✗ El capitán tiene que figurar después en tu plantel (marcarlo con una C).
74. ✗ Poder elegir otro capitán.
75. ✗ Animación de la evaluación del discurso.
76. ✅ Le gusta.

### Pretemporada y plantel
77. ◐ Indicadores con animación (los números se mueven) y "qué significa cada cosa" sin tutorial.
78. ◐ Imagen recurrente que ocupa mucho espacio.
79. Regla de diseño: no meter gestión humana densa.
80. ✗ Mejor flujo y diseño de la pantalla del plantel.
81. ✗ Análisis del plantel: nivel, ¿sostengo la idea o me adapto?
82. ✅ BUG posiciones (Abel Hernández). Unos 600 jugadores con puesto real.
83. ◐ Base de datos confiable: completar los puestos que faltan.
84. ✗ Al tocar un jugador, resaltar dónde puede ir.
85. ✗ Reemplazo directo, sin abrir otra pantalla.
86. ✅ Le gusta "La idea que entrenamos".
87. ✗ La cancha y la lista de jugadores, más chicas.
88. ✗ Las fichas de jugadores, más chicas.

### Plan de juego
89. ✗ Introducir las superioridades y los momentos al jugador casual.
90. ✗ Tres fortalezas y tres debilidades del equipo, y qué entrenar.
91. ✗ Mucha información y sin animación en las tarjetas de enfrentamiento.
92. ◐ El selector "Tu tiempo en el banco" es el modo de juego: tiene que ser protagonista.
93. ✗ Que los partidos grandes se vivan con intensidad.
94. ✗ **SONIDO AMBIENTE DE FONDO.** Hoy no hay. **Tarea:** música o ambiente de estadio en menús y temporada, activado por defecto tras el primer toque.

### Jornada en vivo
95. ✅ Le gusta.
96. ✅ Le gusta.
97. ✅ Explicación de las posturas (escala de riesgo).
98. ✗ **Sonido de árbitro, goles a favor y en contra.** **Tarea:** silbato real, gol, "uh" y abucheo en la simulación de la temporada.
99. ◐ Los indicadores suben y bajan; falta conectarlo con plata y copas.
100. ✗ Sorpresa e imprevistos.
101. ✗ Diseño general: entrar por todos los canales (visual, auditivo).
102. ✅ Le gusta.

### Problemas tácticos
103. ◐ Tienen que verse mejor.
104. ✗ Introducir antes la jugada que hay que trabajar.
105. ✗ El texto está mal distribuido y mal animado.
106. ✗ Animación paso a paso de cómo se mueve tu equipo.
107. ◐ Algunos posicionamientos son incorrectos (falta identificarlos).
108. ✅ Colores de cada equipo.
109. ◐ Comunicar el riesgo, no solo el porcentaje.
110. ✅ Le gusta (aprendizaje aplicable).
111. ◐ La animación de la ejecución no se entiende.
112. ✅ El resultado, grande y centrado.
113. ◐ Generar expectativa antes del resultado.

### Mitad de temporada
114. ✅ Primero el balance, no los lesionados.
115. ◐ Todo muy grande abajo.
116. ✅ El mercado, más claro.

### Controles
117. ✅ Explicación del cuaderno.
118. ✅ Explicación del ayudante.

### Tensiones
119. ✅ Le gusta el concepto.
120. ✅ Imagen nueva.
121. ◐ Narrativa: hay una línea de contexto; Leo pidió "historieta".
122. ✅ Opciones más chicas.
123. ✅ Reacción del capitán.

### Clásico
124. ✅ Imagen de rivalidad.
125. ✗ La historia del clásico.
126. ◐ Explicar el mapa de zonas antes de mostrarlo: hay texto, el diseño es el mismo.
127. ✗ El fútbol es dinámico: ¿cómo se mide?
128. ✅ Explicación del truco.
129. ✗ Envido: multiplicar y arriesgar más.
130. ✗ Ganancia anímica: el rival rinde menos después.
131. ✗ "¿Qué le pido al equipo?" sin contexto.
132. ◐ Qué gano y qué pierdo (etiquetas agregadas).

### Simulación del clásico
133. ◐ Marcador muy arriba.
134. ◐ Qué es la pizarra (texto).
135. ✗ La imagen de la cancha a la izquierda no sirve.
136. ✗ Las animaciones son todas de ataque.
137. ✅ Colores de los equipos.
138. ◐ Para qué sirven Pizarra y Dominio (texto).

### Contexto y resultado
139. ✗ Cómo vienen los equipos esta temporada y las anteriores.
140. ✗ Demasiada información en el resultado final.
141. ✗ Poca credibilidad de "por qué no se dio".

### Fin de temporada
142. ✅ Formato oficial (comunicado del club).
143. ✅ Imagen congruente con un club grande.
144. ✅ Medio ficticio por país.
145. ✅ Notas del año.

## 4. Prioridad sugerida (Leo decide)
1. **Sonido** (94, 98, 20): ambiente de estadio, silbato, gol y cantos. Lo más visible que falta.
2. **Pantalla táctica** (43–50) y **menú** (1–3): diseño e implementación.
3. **Primer encuentro** (61–67, 73–75): elegir modo, capitán, llegada animada.
4. **Plantel** (80–88), **plan de juego** (89–93) y **problemas tácticos** (103–113).
5. Narrativas de ofertas y entrevista (11–16, 25–30), clásico y truco (125–132), resultado final (139–141).

## 5. Reglas
- Sin logos, escudos ni personas reales en el arte (derechos de imagen).
- No romper guardados: cualquier versión nueva entra en la regex de `js/ciclo.js`.
- Mostrarle a Leo cada pantalla rediseñada antes de seguir con la siguiente.
