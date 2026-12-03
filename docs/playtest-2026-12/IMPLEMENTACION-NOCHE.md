# Seguimiento de implementación — dirección Noche de copa
2 de diciembre de 2026.

Fuente: PLAYTEST.md, 145 observaciones. Las decisiones posteriores de Leo prevalecen sobre propuestas anteriores. Continuidad-06 y el prototipo de basculación fueron rechazados y no se implementan como referencia visual. No se afirma acceso a las 35 capturas originales completas.

## Entrega local actual
- Portada: halo difuso, marca lateral y foco de teclado sin caja; sin partículas ni efectos que distraigan.
- Creación: seis pasos existentes con presentación integrada, textos contenidos, efectos visibles y ficha después de la pregunta en móvil.
- Favorito: estadio del club seleccionado como escena. La cobertura de estadios propios sigue limitada a los recursos disponibles.
- Ofertas: una por vez, navegación anterior/siguiente; se preservan acciones y rechazos.
- Entrevista y firma: fondos y controles coherentes con la dirección aprobada. Firma aún sin prueba end-to-end de aceptación en esta ronda.
- Presentación al plantel: escena por categoría y controles integrados.
- Plantel: retirados banners redundantes; cantera en desplegable, sin eliminar su contenido; cambios de jugadores sin modal en esta pantalla, con validación de puesto existente.
- Cierre: apertura a partir de datosEdicion, no un texto de triunfo fijo. Conserva crónica, tabla y análisis.

## Evidencia
Prueba de navegador Edge aislado: creación, ofertas, entrevista, presentación, plantel y simulación hasta cierre. Cambio de suplente a titular y flujo inverso; los otros diez jugadores conservan sus puestos. Sin errores JS en estos recorridos. Ancho móvil 390px comprobado en creación, entrevista y balance; no equivale a probar iPad físico ni dictado.

Verificar-cache y verificar-atmosfera pasan. Los cambios visuales no significan que las 145 observaciones estén cerradas. Aún faltan adaptación táctica horizontal y animaciones, personalización editorial completa, verificación del dictado en dispositivo, claridad de causalidad y auditoría de las otras mecánicas.

Sin commit ni publicación. La versión de recursos del navegador es 31.0.3; se mantiene compatible el formato de guardado del motor.

## Registro por observación
| N.º | Observación | Estado | Alcance / pendiente |
| --- | --- | --- | --- |
| 001 | Nombre del videojuego | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 002 | Composición visual del menú | Dirección posterior aplicada | Portada Noche de copa elegida por Leo; foco difuso, sin DT en la portada. |
| 003 | Identidad visual del entrenador | Dirección posterior aplicada | Portada Noche de copa elegida por Leo; foco difuso, sin DT en la portada. |
| 004 | Jerarquía visual y experiencia de usuario | Parcial · implementado visualmente | Creación guiada, jerarquía, ficha subordinada y estadio elegido. Falta validación de Leo. |
| 005 | Banner superior | Parcial · implementado visualmente | Creación guiada, jerarquía, ficha subordinada y estadio elegido. Falta validación de Leo. |
| 006 | Personalización y consecuencias | Parcial · implementado visualmente | Creación guiada, jerarquía, ficha subordinada y estadio elegido. Falta validación de Leo. |
| 007 | Retrato del entrenador | Parcial · implementado visualmente | Creación guiada, jerarquía, ficha subordinada y estadio elegido. Falta validación de Leo. |
| 008 | Experiencia inicial guiada | Parcial · implementado visualmente | Creación guiada, jerarquía, ficha subordinada y estadio elegido. Falta validación de Leo. |
| 009 | Continuidad visual | Parcial · implementado visualmente | Ofertas secuenciales con fondo por club/categoría. Textos y casos específicos pendientes de auditoría. |
| 010 | Presentación de las propuestas | Parcial · implementado visualmente | Ofertas secuenciales con fondo por club/categoría. Textos y casos específicos pendientes de auditoría. |
| 011 | Narrativa del Barcelona | Parcial · implementado visualmente | Ofertas secuenciales con fondo por club/categoría. Textos y casos específicos pendientes de auditoría. |
| 012 | Imagen del Niza | Parcial · implementado visualmente | Ofertas secuenciales con fondo por club/categoría. Textos y casos específicos pendientes de auditoría. |
| 013 | Narrativa del Niza | Parcial · implementado visualmente | Ofertas secuenciales con fondo por club/categoría. Textos y casos específicos pendientes de auditoría. |
| 014 | Narrativa del Palmeiras | Parcial · implementado visualmente | Ofertas secuenciales con fondo por club/categoría. Textos y casos específicos pendientes de auditoría. |
| 015 | Dificultad asociada al club | Parcial · implementado visualmente | Ofertas secuenciales con fondo por club/categoría. Textos y casos específicos pendientes de auditoría. |
| 016 | Origen narrativo de las ofertas | Parcial · implementado visualmente | Ofertas secuenciales con fondo por club/categoría. Textos y casos específicos pendientes de auditoría. |
| 017 | Valoración general de la bolsa de trabajo | Parcial · implementado visualmente | Ofertas secuenciales con fondo por club/categoría. Textos y casos específicos pendientes de auditoría. |
| 018 | Animaciones de las ofertas | Parcial · implementado visualmente | Ofertas secuenciales con fondo por club/categoría. Textos y casos específicos pendientes de auditoría. |
| 019 | Presentación del club soñado | Parcial · implementado visualmente | Ofertas secuenciales con fondo por club/categoría. Textos y casos específicos pendientes de auditoría. |
| 020 | Ambientación sonora del club soñado | Parcial · implementado visualmente | Ofertas secuenciales con fondo por club/categoría. Textos y casos específicos pendientes de auditoría. |
| 021 | Secuencia narrativa del club soñado | Parcial · implementado visualmente | Ofertas secuenciales con fondo por club/categoría. Textos y casos específicos pendientes de auditoría. |
| 022 | Continuidad visual y personalización | Parcial · interfaz | Entrevista integrada, lectura y controles. Dictado real en iPad y veredictos pendientes. |
| 023 | Identidad del entrevistador | Parcial · interfaz | Entrevista integrada, lectura y controles. Dictado real en iPad y veredictos pendientes. |
| 024 | Introducción personalizada | Parcial · interfaz | Entrevista integrada, lectura y controles. Dictado real en iPad y veredictos pendientes. |
| 025 | Profundidad y progresión de las preguntas | Parcial · interfaz | Entrevista integrada, lectura y controles. Dictado real en iPad y veredictos pendientes. |
| 026 | Filosofía de cada club | Parcial · interfaz | Entrevista integrada, lectura y controles. Dictado real en iPad y veredictos pendientes. |
| 027 | Contextualización de las preguntas | Parcial · interfaz | Entrevista integrada, lectura y controles. Dictado real en iPad y veredictos pendientes. |
| 028 | Profundidad de las respuestas | Parcial · interfaz | Entrevista integrada, lectura y controles. Dictado real en iPad y veredictos pendientes. |
| 029 | Personalización del cuestionario | Parcial · interfaz | Entrevista integrada, lectura y controles. Dictado real en iPad y veredictos pendientes. |
| 030 | Rechazo anticipado del entrenador | Parcial · interfaz | Entrevista integrada, lectura y controles. Dictado real en iPad y veredictos pendientes. |
| 031 | Respuesta abierta y expresión personal | Parcial · interfaz | Entrevista integrada, lectura y controles. Dictado real en iPad y veredictos pendientes. |
| 032 | Tono entre simulación y videojuego | Parcial · interfaz | Entrevista integrada, lectura y controles. Dictado real en iPad y veredictos pendientes. |
| 033 | Pregunta clave y cambio visual | Parcial · interfaz | Entrevista integrada, lectura y controles. Dictado real en iPad y veredictos pendientes. |
| 034 | Feedback de evaluación | Parcial · interfaz | Entrevista integrada, lectura y controles. Dictado real en iPad y veredictos pendientes. |
| 035 | Transparencia de la evaluación | Parcial · interfaz | Entrevista integrada, lectura y controles. Dictado real en iPad y veredictos pendientes. |
| 036 | Resolución con animación | Parcial · interfaz | Entrevista integrada, lectura y controles. Dictado real en iPad y veredictos pendientes. |
| 037 | Derivación a otro club | Parcial · interfaz | Entrevista integrada, lectura y controles. Dictado real en iPad y veredictos pendientes. |
| 038 | Guía para la respuesta abierta | Parcial · interfaz | Entrevista integrada, lectura y controles. Dictado real en iPad y veredictos pendientes. |
| 039 | Dictado: interrupción prematura | Parcial · interfaz | Entrevista integrada, lectura y controles. Dictado real en iPad y veredictos pendientes. |
| 040 | Dictado: imposibilidad de reactivar el micrófono | Parcial · interfaz | Entrevista integrada, lectura y controles. Dictado real en iPad y veredictos pendientes. |
| 041 | Evaluación como decisión del club | Parcial · interfaz | Entrevista integrada, lectura y controles. Dictado real en iPad y veredictos pendientes. |
| 042 | Expectativa y sorpresa en la evaluación | Parcial · interfaz | Entrevista integrada, lectura y controles. Dictado real en iPad y veredictos pendientes. |
| 043 | Importancia del sistema táctico | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 044 | Banner superior | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 045 | Introducción guiada al fútbol | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 046 | Innovación y herramientas de entrenador real | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 047 | Espacios y comportamientos colectivos | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 048 | Experiencia inicial y sistemas recurrentes | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 049 | Identidad y profundidad del videojuego | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 050 | Revisión integral del diseño táctico | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 051 | Identidad y sentido de pertenencia | Parcial · estilos conectados | Firma ambientada. Falta prueba completa de aceptación/rechazo en esta ronda. |
| 052 | Historia e identidad visual del club | Parcial · estilos conectados | Firma ambientada. Falta prueba completa de aceptación/rechazo en esta ronda. |
| 053 | Narrativa de aceptación | Parcial · estilos conectados | Firma ambientada. Falta prueba completa de aceptación/rechazo en esta ronda. |
| 054 | Explicación de ventajas y desventajas | Parcial · estilos conectados | Firma ambientada. Falta prueba completa de aceptación/rechazo en esta ronda. |
| 055 | Impacto emocional y audiovisual | Parcial · estilos conectados | Firma ambientada. Falta prueba completa de aceptación/rechazo en esta ronda. |
| 056 | Comportamiento de Revisar condiciones | Parcial · estilos conectados | Firma ambientada. Falta prueba completa de aceptación/rechazo en esta ronda. |
| 057 | Texto del botón secundario | Parcial · estilos conectados | Firma ambientada. Falta prueba completa de aceptación/rechazo en esta ronda. |
| 058 | Conservar las ofertas anteriores | Parcial · estilos conectados | Firma ambientada. Falta prueba completa de aceptación/rechazo en esta ronda. |
| 059 | Recomendación de un nuevo club | Parcial · estilos conectados | Firma ambientada. Falta prueba completa de aceptación/rechazo en esta ronda. |
| 060 | Nuevas oportunidades tras un rechazo | Parcial · estilos conectados | Firma ambientada. Falta prueba completa de aceptación/rechazo en esta ronda. |
| 061 | Banner y jerarquía visual | Parcial · presentación | Escena, tipografía y acciones. No se reescribió la evaluación del discurso. |
| 062 | Presentación y animaciones | Parcial · presentación | Escena, tipografía y acciones. No se reescribió la evaluación del discurso. |
| 063 | Selección del modo de experiencia | Parcial · presentación | Escena, tipografía y acciones. No se reescribió la evaluación del discurso. |
| 064 | Momento de elección del modo de juego | Parcial · presentación | Escena, tipografía y acciones. No se reescribió la evaluación del discurso. |
| 065 | Libertad para probar la comunicación abierta | Parcial · presentación | Escena, tipografía y acciones. No se reescribió la evaluación del discurso. |
| 066 | Comunicación como mecánica de juego | Parcial · presentación | Escena, tipografía y acciones. No se reescribió la evaluación del discurso. |
| 067 | Simulación frente a experiencia express | Parcial · presentación | Escena, tipografía y acciones. No se reescribió la evaluación del discurso. |
| 068 | Fallo de dictado | Parcial · presentación | Escena, tipografía y acciones. No se reescribió la evaluación del discurso. |
| 069 | Claridad del estado de grabación | Parcial · presentación | Escena, tipografía y acciones. No se reescribió la evaluación del discurso. |
| 070 | Feedback visual en tiempo real | Parcial · presentación | Escena, tipografía y acciones. No se reescribió la evaluación del discurso. |
| 071 | Alternativa mediante el teclado del iPad | Parcial · presentación | Escena, tipografía y acciones. No se reescribió la evaluación del discurso. |
| 072 | Reconocimiento de palabras del discurso | Parcial · presentación | Escena, tipografía y acciones. No se reescribió la evaluación del discurso. |
| 073 | Coherencia narrativa del capitán | Parcial · presentación | Escena, tipografía y acciones. No se reescribió la evaluación del discurso. |
| 074 | Elección del capitán | Parcial · presentación | Escena, tipografía y acciones. No se reescribió la evaluación del discurso. |
| 075 | Animaciones y feedback del discurso | Parcial · presentación | Escena, tipografía y acciones. No se reescribió la evaluación del discurso. |
| 076 | Comunicación abierta como fortaleza | Parcial · presentación | Escena, tipografía y acciones. No se reescribió la evaluación del discurso. |
| 077 | Presentación animada de los indicadores | Parcial · plantel | Cambio en ambos sentidos sin modal probado; diez posiciones preservadas. Cantera accesible en desplegable. Cancha horizontal y análisis siguen pendientes. |
| 078 | Repetición de imágenes y espacio visual | Parcial · plantel | Cambio en ambos sentidos sin modal probado; diez posiciones preservadas. Cantera accesible en desplegable. Cancha horizontal y análisis siguen pendientes. |
| 079 | Alcance de la gestión humana | Parcial · plantel | Cambio en ambos sentidos sin modal probado; diez posiciones preservadas. Cantera accesible en desplegable. Cancha horizontal y análisis siguen pendientes. |
| 080 | Diseño y flujo de presentación del plantel | Parcial · plantel | Cambio en ambos sentidos sin modal probado; diez posiciones preservadas. Cantera accesible en desplegable. Cancha horizontal y análisis siguen pendientes. |
| 081 | Análisis del plantel y adaptación táctica | Parcial · plantel | Cambio en ambos sentidos sin modal probado; diez posiciones preservadas. Cantera accesible en desplegable. Cancha horizontal y análisis siguen pendientes. |
| 082 | Posiciones incorrectas de futbolistas reales | Parcial · plantel | Cambio en ambos sentidos sin modal probado; diez posiciones preservadas. Cantera accesible en desplegable. Cancha horizontal y análisis siguen pendientes. |
| 083 | Fiabilidad de la base de datos | Parcial · plantel | Cambio en ambos sentidos sin modal probado; diez posiciones preservadas. Cantera accesible en desplegable. Cancha horizontal y análisis siguen pendientes. |
| 084 | Sustitución de jugadores | Parcial · plantel | Cambio en ambos sentidos sin modal probado; diez posiciones preservadas. Cantera accesible en desplegable. Cancha horizontal y análisis siguen pendientes. |
| 085 | Interacción directa | Parcial · plantel | Cambio en ambos sentidos sin modal probado; diez posiciones preservadas. Cantera accesible en desplegable. Cancha horizontal y análisis siguen pendientes. |
| 086 | Resumen del modelo de juego | Parcial · plantel | Cambio en ambos sentidos sin modal probado; diez posiciones preservadas. Cantera accesible en desplegable. Cancha horizontal y análisis siguen pendientes. |
| 087 | Tamaño y distribución de los elementos | Parcial · plantel | Cambio en ambos sentidos sin modal probado; diez posiciones preservadas. Cantera accesible en desplegable. Cancha horizontal y análisis siguen pendientes. |
| 088 | Tamaño de las fichas | Parcial · plantel | Cambio en ambos sentidos sin modal probado; diez posiciones preservadas. Cantera accesible en desplegable. Cancha horizontal y análisis siguen pendientes. |
| 089 | Introducción a los conceptos tácticos | Parcial · plantel | Cambio en ambos sentidos sin modal probado; diez posiciones preservadas. Cantera accesible en desplegable. Cancha horizontal y análisis siguen pendientes. |
| 090 | Fortalezas y debilidades del equipo | Parcial · plantel | Cambio en ambos sentidos sin modal probado; diez posiciones preservadas. Cantera accesible en desplegable. Cancha horizontal y análisis siguen pendientes. |
| 091 | Densidad de la información táctica | Parcial · plantel | Cambio en ambos sentidos sin modal probado; diez posiciones preservadas. Cantera accesible en desplegable. Cancha horizontal y análisis siguen pendientes. |
| 092 | Jerarquía visual del modo de competición | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 093 | Intensidad de los partidos importantes | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 094 | Ambientación sonora general | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 095 | Inicio real del juego | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 096 | Núcleo divertido de la simulación | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 097 | Explicación de las posturas | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 098 | Diseño sonoro del partido | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 099 | Evolución de los indicadores superiores | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 100 | Emoción, sorpresa e imprevistos | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 101 | Calidad de diseño e introducción a la información | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 102 | Simpleza con profundidad | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 103 | Evolución de la mecánica | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 104 | Contextualización del problema | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 105 | Distribución de la información | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 106 | Animaciones y movimientos | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 107 | Precisión de los posicionamientos | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 108 | Identidad cromática de los equipos | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 109 | Comunicación de probabilidades y riesgos | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 110 | Aprendizaje aplicable al fútbol real | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 111 | Claridad de la ejecución | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 112 | Lectura del resultado | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 113 | Expectativa dramática | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 114 | Presentación inicial | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 115 | Tamaño de los elementos | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 116 | Apertura del mercado de pases | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 117 | Indicador del cuaderno táctico | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 118 | Función del ayudante | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 119 | Concepto general del evento | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 120 | Imagen principal del evento | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 121 | Contexto narrativo e inmersión | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 122 | Tamaño de las opciones | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 123 | Feedback y animación de la respuesta | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 124 | Presentación de la rivalidad | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 125 | Narrativa previa al clásico | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 126 | Comprensión del análisis por zonas | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 127 | Representación dinámica del fútbol | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 128 | Comprensión de la mecánica del truco | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 129 | Envido y escalada del riesgo | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 130 | Consecuencias y recompensas | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 131 | Contextualización de las instrucciones | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 132 | Relación entre beneficios y riesgos | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 133 | Ubicación del marcador | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 134 | Comprensión de la pizarra táctica | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 135 | Utilidad de la imagen del complejo deportivo | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 136 | Variedad de situaciones animadas | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 137 | Colores e identidad de los equipos | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 138 | Utilidad de las herramientas de análisis | Pendiente de auditoría funcional específica | No se marca resuelto por el cambio visual. |
| 139 | Rendimiento de las temporadas anteriores | Parcial · cierre | Apertura cinematográfica con datos de campaña y acceso a crónica. Causalidad y variedad completa pendientes. |
| 140 | Densidad de información del resultado | Parcial · cierre | Apertura cinematográfica con datos de campaña y acceso a crónica. Causalidad y variedad completa pendientes. |
| 141 | Credibilidad de la evaluación táctica | Parcial · cierre | Apertura cinematográfica con datos de campaña y acceso a crónica. Causalidad y variedad completa pendientes. |
| 142 | El formato de periódico no termina de funcionar | Parcial · cierre | Apertura cinematográfica con datos de campaña y acceso a crónica. Causalidad y variedad completa pendientes. |
| 143 | Imagen principal incongruente con el club | Parcial · cierre | Apertura cinematográfica con datos de campaña y acceso a crónica. Causalidad y variedad completa pendientes. |
| 144 | Identidad visual del ecosistema mediático | Parcial · cierre | Apertura cinematográfica con datos de campaña y acceso a crónica. Causalidad y variedad completa pendientes. |
| 145 | Expectativa, puntajes y sensación de realidad | Parcial · cierre | Apertura cinematográfica con datos de campaña y acceso a crónica. Causalidad y variedad completa pendientes. |
