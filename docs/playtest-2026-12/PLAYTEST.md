# PLAYTEST — CARRERA DE DT

Fecha: 1 de diciembre de 2026
Playtester: Leonardo Rivero
Dispositivo: iPad
Versión visible en el menú inicial: v27.0.0
Club elegido: Barcelona
Categoría: Quinta / Sub-18
Total de observaciones: 145
Total de capturas: 35

Repositorio: carrera-de-dt
Destino: docs/playtest-2026-12/PLAYTEST.md

---

# RESUMEN EJECUTIVO

## 1. Rediseñar la experiencia táctica

El principal elemento diferenciador del videojuego es su
profundidad futbolística: modelos de juego, superioridades,
ocupación de espacios, momentos del fútbol, análisis del rival
y los 110 problemas tácticos.

Sin embargo, actualmente la información resulta difícil de
interpretar, especialmente para un jugador casual.

Es necesario mejorar la comprensión de las pizarras, los
movimientos, los beneficios, los riesgos y las consecuencias
de cada decisión.

La intención no es reducir la profundidad futbolística, sino
hacerla más accesible y comprensible.

## 2. Mejorar integralmente UI/UX y el flujo de información

Existe un problema recurrente de jerarquía visual, elementos
que compiten por la atención, exceso de información simultánea,
imágenes repetidas y componentes demasiado grandes.

La experiencia inicial debe ser guiada, introduciendo
progresivamente las mecánicas y explicando su utilidad.

El jugador debe comprender qué está viendo, por qué es
importante y qué decisión tiene que tomar.

Mantener la naturaleza express del videojuego, evitando
convertirlo en un simulador excesivamente denso de gestión.

## 3. Reforzar la inmersión y la recompensa emocional

Firmar con un club importante, ganar un clásico, resolver
correctamente una situación táctica o convencer al plantel
deben sentirse como acontecimientos importantes.

Actualmente muchos de estos momentos se presentan mediante
bloques estáticos de texto.

Se solicita mayor identidad visual, animaciones, expectativa,
sorpresa, tensión, sonidos ambientales, sonidos de árbitro,
goles, hinchadas y celebraciones.

La historia reciente, filosofía, rivalidades y características
de cada club deben influir en la experiencia de dirigirlo.

## 4. Mejorar la comunicación abierta y corregir el dictado

La posibilidad de hablar con palabras propias constituye uno
de los puntos fuertes del videojuego.

Debe mantenerse y potenciarse en entrevistas, presentaciones,
arengas, entretiempos y declaraciones.

Se detectaron fallos de funcionamiento del botón Dictar en
iPad: interrupciones prematuras, imposibilidad de reactivarlo
y ausencia de transcripción pese al uso del micrófono.

El dictado del teclado nativo del iPad funcionó como alternativa.

También falta feedback visual del estado de grabación y mayor
claridad sobre cómo se evalúan los discursos.

## 5. Reforzar la credibilidad del sistema futbolístico

El jugador debe confiar en que las decisiones tienen
consecuencias coherentes dentro del partido.

Actualmente existen dudas sobre cómo se calculan los
enfrentamientos, las superioridades, los resultados y las
evaluaciones posteriores.

También se detectaron posiciones incorrectas de futbolistas
reales, como Abel Hernández utilizado de extremo izquierdo.

Se solicita información fiable en la base de datos, coherencia
entre narrativa y plantilla, mayor claridad de las consecuencias
tácticas y profundidad en las mecánicas psicológicas entre DT.

---

# CRITERIOS GENERALES DEL PLAYTEST

- Preservar la fantasía de ser entrenador de fútbol.
- Mantener profundidad futbolística sin saturar al jugador.
- Priorizar la comprensión y la utilidad de la información.
- Generar decisiones significativas, expectativa y sorpresa.
- Evitar una gestión humana excesivamente detallada.
- Mantener la posibilidad de una experiencia express.
- Diferenciar los clubes por su identidad y contexto.
- No confundir una buena decisión con un resultado garantizado.
- Registrar los bugs por separado de las propuestas de diseño.

Las prioridades individuales permanecen sin asignar porque
el playtester no indicó explícitamente alta, media o baja.

La priorización del resumen ejecutivo es una síntesis analítica
y no sustituye las prioridades oficiales de cada entrada.

Las referencias a derechos de autor son hipótesis del
playtester y requieren una evaluación legal independiente.

---

# REGISTRO COMPLETO

## MENÚ PRINCIPAL

### N.° 001 — Nombre del videojuego

- **N.° y pantalla:** 001 — Menú principal. Primera pantalla
  al iniciar el juego.
- **Qué se ve:** Vista de una cancha desde el túnel de acceso,
  iluminación nocturna, suelo mojado y césped iluminado.
  Título CARRERA DT y opciones Nueva carrera, Continuar
  y Jugar un duelo.
- **Lo que dijo Leo:** «Carrera de DT es bastante genérico,
  hay que buscar un nombre. Puede ser que ese nombre funcione
  ahora, pero a futuro hay que cambiarlo».
- **Tipo:** diseño
- **Prioridad:**

### N.° 002 — Composición visual del menú

- **N.° y pantalla:** 002 — Menú principal.
- **Qué se ve:** Composición del túnel, cancha, césped
  e iluminación del estadio.
- **Lo que dijo Leo:** «Me gusta el encuadre. Está todo bien.
  El encuadre está bueno, la composición de la imagen muy
  buena, los colores también. La cancha está buena, se siente
  viva, se siente el pasto, el olor del pasto».
- **Tipo:** me gusta
- **Prioridad:**

### N.° 003 — Identidad visual del entrenador

- **N.° y pantalla:** 003 — Menú principal.
- **Qué se ve:** Ambientación futbolística centrada en la
  cancha y el túnel, sin elementos específicos del entrenador.
- **Lo que dijo Leo:** «Se debería sentir más fútbol en eso,
  más personalización entrenador. Falta como un fade,
  un fade out, algo difuminado, una pizarra, instrucciones.
  Pero a su vez está muy bien. Necesito propuestas ahí».
- **Tipo:** idea
- **Prioridad:**

---

## CREACIÓN DEL ENTRENADOR

### N.° 004 — Jerarquía visual y experiencia de usuario

- **N.° y pantalla:** 004 — Creación del entrenador.
  Primera pantalla después de seleccionar Nueva carrera.
- **Qué se ve:** Encabezado Tu historia empieza acá,
  título Tu carrera empieza con vos, formulario de
  personalización y ficha resumen a la derecha.
- **Lo que dijo Leo:** «La de arriba dice “Tu historia empieza
  acá”, está bien, pero compite en atención por varias cosas.
  Hay que realmente tener un estudio mejor de UI/UX para
  hacer una experiencia del usuario mejor. Sobre todo en
  estos primeros pasos la experiencia tiene que ser guiada.
  Hay mucha información en una pantalla sola, entonces eso
  hace que sea muy denso».
- **Tipo:** diseño
- **Prioridad:**

### N.° 005 — Banner superior

- **N.° y pantalla:** 005 — Creación del entrenador.
- **Qué se ve:** Banner horizontal superior con una cancha
  y tribunas oscurecidas de fondo.
- **Lo que dijo Leo:** «La imagen de arriba está bien, ese
  banner de las tribunas. Estaría bueno un gradiente de cómo
  empieza así, tipo cancha de barrio a un estadio grande.
  Pero como de natural».
- **Tipo:** idea
- **Prioridad:**

### N.° 006 — Personalización y consecuencias

- **N.° y pantalla:** 006 — Creación del entrenador.
- **Qué se ve:** Campo de apellido, cuatro rangos de edad,
  tres opciones de pasado futbolístico, selector del club
  soñado y ficha resumen.
- **Lo que dijo Leo:** «Hay que buscar una forma para mostrar
  mejor lo de tu equipo ideal, tu nombre, esas preguntas si
  sos exjugador, si no. Explicar que eso cambia la experiencia
  de juego, la edad, la cara».
- **Tipo:** diseño
- **Prioridad:**

### N.° 007 — Retrato del entrenador

- **N.° y pantalla:** 007 — Creación del entrenador.
- **Qué se ve:** Casilla opcional Mostrar retrato del DT.
  El retrato no está activado en la captura.
- **Lo que dijo Leo:** «Esto no sé si está muy bien mostrarlo
  porque es una cara súper genérica, blanca, pelito largo,
  no tiene mucho para elegir y además no repercute a futuro.
  Habría que buscar la forma que eso funcione y pensarlo».
- **Tipo:** diseño
- **Prioridad:**

### N.° 008 — Experiencia inicial guiada

- **N.° y pantalla:** 008 — Creación del entrenador.
- **Qué se ve:** Pantalla que concentra las decisiones de
  identidad, trayectoria y aspiraciones del entrenador.
- **Lo que dijo Leo:** «Sobre todo esto, la pantalla inicial
  tiene que ser algo guiado. Vamos a guiar al jugador a
  entender esto. Hay varias cosas que compiten por la atención
  y eso no está funcionando del todo. Se tiene que sentir ahí:
  bueno, estoy llegando a este juego, ¿cómo me encuentro?
  Buscar un diseño mejor. Necesito propuestas y ver cómo
  podemos mejorar esto».
- **Tipo:** diseño
- **Prioridad:**

---

## BOLSA DE TRABAJO

### N.° 009 — Continuidad visual

- **N.° y pantalla:** 009 — Bolsa de trabajo. Después de
  configurar la identidad del entrenador.
- **Qué se ve:** Se mantiene el banner de la pantalla
  anterior, con las tribunas y Tu historia empieza acá.
- **Lo que dijo Leo:** «Acá volvemos al banner de arriba.
  Está bueno porque anexa la pantalla anterior con esta.
  Pero tiene que tener personalidad».
- **Tipo:** diseño
- **Prioridad:**

### N.° 010 — Presentación de las propuestas

- **N.° y pantalla:** 010 — Bolsa de trabajo.
- **Qué se ve:** Título Tres clubes leyeron tu currículum
  y tres ofertas simultáneas: Palmeiras, Barcelona y Niza.
- **Lo que dijo Leo:** «Estaría bueno que se vayan anunciando
  las propuestas. Y ahí como cierta historia».
- **Tipo:** idea
- **Prioridad:**

### N.° 011 — Narrativa del Barcelona

- **N.° y pantalla:** 011 — Oferta laboral del Barcelona.
- **Qué se ve:** Oferta para dirigir Quinta, Sub-18,
  cuatro estrellas y búsqueda de un entrenador protagonista.
- **Lo que dijo Leo:** «Barcelona, fuiste a estudiar a la
  academia de España. Te estuvieron estudiando, vieron que
  estabas muy bien en equipos del barrio, no sé, formativas.
  Hacer como una historia y entienden llamativo tu forma
  de interpretar el fútbol».
- **Tipo:** idea
- **Prioridad:**

### N.° 012 — Imagen del Niza

- **N.° y pantalla:** 012 — Oferta laboral del Niza.
- **Qué se ve:** Tarjeta con imagen genérica, escudo,
  categoría profesional y dos estrellas. Encabezado más
  pequeño que el de los otros clubes.
- **Lo que dijo Leo:** «El Niza es un club de primera, pero
  no puede ser que un club de primera francés tenga esa
  fotito genérica».
- **Tipo:** diseño
- **Prioridad:**

### N.° 013 — Narrativa del Niza

- **N.° y pantalla:** 013 — Oferta laboral del Niza.
- **Qué se ve:** Propuesta para dirigir profesionales en
  un club con pocos recursos, sin exigencia de salir campeón
  y orientado a la cantera.
- **Lo que dijo Leo:** «Acá podés ser ídolo, podés realmente
  fundar. Tenés la oportunidad de no buscar resultados y
  de cierta forma imponer tu forma de juego. Hacer esa
  manera narrativa que puede llamar muchísimo la atención».
- **Tipo:** idea
- **Prioridad:**

### N.° 014 — Narrativa del Palmeiras

- **N.° y pantalla:** 014 — Oferta laboral del Palmeiras.
- **Qué se ve:** Club de cinco estrellas que ofrece dirigir
  Séptima, Sub-16, y busca un entrenador pragmático.
- **Lo que dijo Leo:** «El Palmeiras es un equipo grande con
  muchísimos hinchas, que viene de ganar varias cosas.
  Hace muchos años que estaba el Ferreira y, si bien ha
  ganado la Libertadores actualmente y ha ganado muchos
  años anteriores, es muy difícil subir a primera división.
  Igual que el Barcelona».
- **Tipo:** idea
- **Prioridad:**

### N.° 015 — Dificultad asociada al club

- **N.° y pantalla:** 015 — Selección de ofertas laborales.
- **Qué se ve:** Tres clubes con diferentes categorías,
  estrellas, exigencias y perfiles de entrenador.
- **Lo que dijo Leo:** «Podés ganar, pero es muy difícil
  sostenerte. La presión te puede comer. Viste que Copero,
  por ejemplo, es muy fácil ganar. Acá no. Hay que poner
  cierta dificultad y el club es una dificultad».
- **Tipo:** diseño
- **Prioridad:**

### N.° 016 — Origen narrativo de las ofertas

- **N.° y pantalla:** 016 — Presentación de oportunidades
  laborales.
- **Qué se ve:** Los clubes presentan sus características
  y el perfil buscado, sin desarrollar una historia sobre
  cómo conocieron al protagonista.
- **Lo que dijo Leo:** «Hay que hacer historias narrativas
  así, tipo: che, te vienen a buscar de este lado por tu
  forma de pensar. No sé, uno de tus compañeros que estudió
  contigo para ser entrenador ha llegado lejos y te ha
  recomendado este puesto. Podrías enviar currículum.
  Algo así».
- **Tipo:** idea
- **Prioridad:**

### N.° 017 — Valoración general de la bolsa de trabajo

- **N.° y pantalla:** 017 — Bolsa de trabajo.
- **Qué se ve:** Tres oportunidades laborales mediante
  tarjetas diferenciadas por club.
- **Lo que dijo Leo:** «Me gusta, está bueno».
- **Tipo:** me gusta
- **Prioridad:**

### N.° 018 — Animaciones de las ofertas

- **N.° y pantalla:** 018 — Bolsa de trabajo.
- **Qué se ve:** Presentación estática de las tres propuestas.
  La captura no permite evaluar las animaciones.
- **Lo que dijo Leo:** «Tiene que haber cierta animación
  que puede darle mucho al juego».
- **Tipo:** idea
- **Prioridad:**

### N.° 019 — Presentación del club soñado

- **N.° y pantalla:** 019 — Bolsa de trabajo, parte inferior.
- **Qué se ve:** Tarjeta de Peñarol debajo de las ofertas,
  con escudo, estadio y mensaje:
  Hoy no te atienden el teléfono. Ganá en otro lado y un
  día van a llamar ellos.
- **Lo que dijo Leo:** «Estaría bueno que muestren primero
  tu sueño arriba, con, no sé, un canto de hinchada de
  Peñarol».
- **Tipo:** idea
- **Prioridad:**

### N.° 020 — Ambientación sonora del club soñado

- **N.° y pantalla:** 020 — Presentación del club soñado.
- **Qué se ve:** Tarjeta personalizada con la identidad
  visual del club. No es posible evaluar el sonido mediante
  la captura.
- **Lo que dijo Leo:** «Estaría bueno tener de todos un poco,
  de los más reconocidos, digamos, para que no ocupe tanto
  espacio en este juego».
- **Tipo:** idea
- **Prioridad:**

### N.° 021 — Secuencia narrativa del club soñado

- **N.° y pantalla:** 021 — Transición entre el club soñado
  y las oportunidades laborales.
- **Qué se ve:** Las tres ofertas aparecen primero y el club
  soñado debajo. Existe un botón para consultar otras
  vacantes una vez.
- **Lo que dijo Leo:** «Que vaya mostrando de a poquito,
  pero a su vez que lo baje para abajo porque diga:
  che, es tu sueño, pero todavía no estás capacitado,
  de cierta forma. Y después mostrar las propuestas donde
  se puede enviar currículum».
- **Tipo:** idea
- **Prioridad:**

---

## ENTREVISTA LABORAL

### N.° 022 — Continuidad visual y personalización

- **N.° y pantalla:** 022 — Entrevista laboral con Barcelona.
- **Qué se ve:** Banner inicial y sala de reuniones con
  mesa, dos sillas y cancha de fondo. Escudo del Barcelona.
- **Lo que dijo Leo:** «El banner de arriba vuelve a conectar
  las pantallas iniciales. Pero ya hay que empezar a
  personalizar la experiencia. Por ejemplo, Barcelona,
  que elegí, que es uno de los clubes más grandes de la
  historia. Ya acá tiene que aparecer algo de las inferiores
  del Barcelona. Tiene que aparecer como en las oficinas
  del Barcelona».
- **Tipo:** diseño
- **Prioridad:**

### N.° 023 — Identidad del entrevistador

- **N.° y pantalla:** 023 — Entrevista laboral.
- **Qué se ve:** Sala vacía y texto Entrevista · Habla
  el presidente, sin identificar al entrevistador.
- **Lo que dijo Leo:** «Como arrancando una entrevista:
  mi nombre es X, gerente deportivo. Un nombre bien de
  Barcelona. Si puede ser algún gerente deportivo o algo
  de la parte de gestión del Barcelona, un nombre real.
  Y eso para todos los clubes reconocidos, para hacer
  una experiencia personalizada mejor».
- **Tipo:** idea
- **Prioridad:**

### N.° 024 — Introducción personalizada

- **N.° y pantalla:** 024 — Inicio de la entrevista.
- **Qué se ve:** La entrevista comienza directamente
  con una pregunta de selección múltiple.
- **Lo que dijo Leo:** «Decirle: te voy a hacer la entrevista,
  quiero que me cuentes un poco de vos, X nombre,
  el que el jugador ponga».
- **Tipo:** idea
- **Prioridad:**

### N.° 025 — Profundidad y progresión de las preguntas

- **N.° y pantalla:** 025 — Cuestionario de entrevista.
- **Qué se ve:** Primera pregunta: ¿Qué es lo primero
  que hacés cuando llegás?
  A: Bajo a ver a los pibes de las inferiores.
  B: Ordeno al equipo de atrás para adelante.
  C: Pido dos refuerzos: quiero competir ya.
- **Lo que dijo Leo:** «¿Cómo concebís el fútbol? ¿Qué es
  el fútbol como deporte? Preguntas bien genéricas y
  después empezar a elaborar. Y después, ¿qué hacés cuando
  llegás? Dado este modelo, esta forma de jugar, ¿cómo
  encararías la pretemporada, la temporada? ¿Cuáles son
  los objetivos, principios técnicos, tácticos?».
- **Tipo:** diseño
- **Prioridad:**

### N.° 026 — Filosofía de cada club

- **N.° y pantalla:** 026 — Entrevistas de los clubes.
- **Qué se ve:** Entrevista identificada con el nombre
  y escudo del Barcelona, pero con pregunta general.
- **Lo que dijo Leo:** «Hacer una experiencia realmente
  personalizada en Barcelona, con su filosofía.
  Y así para todos».
- **Tipo:** diseño
- **Prioridad:**

### N.° 027 — Contextualización de las preguntas

- **N.° y pantalla:** 027 — Entrevista laboral.
  Segunda pregunta de cuatro.
- **Qué se ve:** Pregunta: Perdés tres partidos seguidos.
  ¿Qué hacés? Tres opciones sobre sostener la idea,
  hacer cambios o priorizar la defensa.
- **Lo que dijo Leo:** «Esto es una pregunta que se puede
  hacer, pero habría que generarla mejor. Tipo: decime,
  en este caso Leonardo, entendemos que el funcionamiento
  es importante en formativas, pero si perdés tres partidos,
  ¿qué harías con la presión?».
- **Tipo:** texto
- **Prioridad:**

### N.° 028 — Profundidad de las respuestas

- **N.° y pantalla:** 028 — Segunda pregunta.
- **Qué se ve:** Tres respuestas breves sobre cómo
  afrontar una racha negativa.
- **Lo que dijo Leo:** «Para mí la presión es parte del
  juego. Opción dos: los resultados son más importantes
  que la presión. Haría cambios, sobre todo para tratar
  de apaciguar o mitigar el riesgo de volver a perder,
  y después tranquilizar las aguas para poder aplicar
  nuevamente mi funcionamiento, que también es una forma.
  Ahí es gestión. Pero te está llevando a particularidades».
- **Tipo:** diseño
- **Prioridad:**

### N.° 029 — Personalización del cuestionario

- **N.° y pantalla:** 029 — Desarrollo de la entrevista.
- **Qué se ve:** Indicador de cuatro preguntas, primera
  completada y segunda activa.
- **Lo que dijo Leo:** «Imagino que la pregunta tres y
  cuatro, que son las pantallas siguientes, van a ser
  de la misma índole. Hay que personalizar esas preguntas».
- **Tipo:** diseño
- **Prioridad:**

### N.° 030 — Rechazo anticipado del entrenador

- **N.° y pantalla:** 030 — Desarrollo y resolución
  de la entrevista.
- **Qué se ve:** Cuestionario de cuatro preguntas
  consecutivas. No se observa una resolución anticipada.
- **Lo que dijo Leo:** «Quizás ya decirle a la tercera,
  cuarta pregunta: che, no coincide con mi forma de pensar,
  te agradezco por tu tiempo. Cualquier cosa te llamamos.
  Y ahí ir a otros clubes. Y ahí te aparecen de nuevo
  las propuestas».
- **Tipo:** idea
- **Prioridad:**

### N.° 031 — Respuesta abierta y expresión personal

- **N.° y pantalla:** 031 — Propuesta para la última
  pregunta de la entrevista.
- **Qué se ve:** Hasta ese momento las preguntas observadas
  utilizan respuestas predeterminadas.
- **Lo que dijo Leo:** «Que la última pregunta sea para
  incentivar al jugador a hablar con sus palabras.
  Decirle: bueno, entiendo que estás muy capacitado.
  Me gustaría que me expliques con tus palabras, que
  te describas cómo sos como entrenador, más allá de
  responderme esto de manera genérica y guiada.
  Ahí sí incentivar al jugador a dictar, a hablar él
  con sus palabras».
- **Tipo:** idea
- **Prioridad:**

### N.° 032 — Tono entre simulación y videojuego

- **N.° y pantalla:** 032 — Última pregunta de la entrevista.
- **Qué se ve:** Hay otros candidatos. ¿Por qué vos?
  Campo de texto libre, botón Dictar, pista y arquetipo
  resultante El formador.
- **Lo que dijo Leo:** «Ahí estaría bueno que no se sienta
  como una entrevista laboral de verdad. Y a su vez que sí
  se sienta que es la magia de un videojuego».
- **Tipo:** diseño
- **Prioridad:**

### N.° 033 — Pregunta clave y cambio visual

- **N.° y pantalla:** 033 — Pregunta cuatro de cuatro.
- **Qué se ve:** Instancia final orientada a una respuesta
  abierta del jugador.
- **Lo que dijo Leo:** «Y ahí cambiar la imagen de arriba.
  Es importante que sea como la pregunta clave,
  ¿se entiende? Que se sienta el jugador».
- **Tipo:** idea
- **Prioridad:**

### N.° 034 — Feedback de evaluación

- **N.° y pantalla:** 034 — Última pregunta.
- **Qué se ve:** Campo abierto, pista sobre la filosofía
  del club y resumen del perfil del entrenador.
- **Lo que dijo Leo:** «Y que se evalúe en base a eso,
  que diga abajo: che, bueno, esto coincide 100% con
  el club, lo van a evaluar».
- **Tipo:** idea
- **Prioridad:**

### N.° 035 — Transparencia de la evaluación

- **N.° y pantalla:** 035 — Última pregunta.
- **Qué se ve:** Espacio para explicar por qué deberían
  elegir al entrenador, sin explicar claramente cómo
  se evaluará su respuesta.
- **Lo que dijo Leo:** «Después ahí sí, que el jugador
  diga por qué yo. Si querés, contá un poco cómo se va
  a evaluar eso o lo podemos mostrar después para que
  el jugador sienta el feedback de por qué, cómo se
  toma bien lo que él dice».
- **Tipo:** diseño
- **Prioridad:**

### N.° 036 — Resolución con animación

- **N.° y pantalla:** 036 — Transición posterior a
  la última respuesta.
- **Qué se ve:** Instancia previa a la resolución final.
- **Lo que dijo Leo:** «Y ahí en la siguiente imagen,
  si se aprueba o no, ahora lo vamos a ver, pero tiene
  que haber una animación. Y bueno, arranca, ¿se entiende?
  Arranca con todo. O no: te agradezco por tu tiempo».
- **Tipo:** idea
- **Prioridad:**

### N.° 037 — Derivación a otro club

- **N.° y pantalla:** 037 — Posible resolución negativa.
- **Qué se ve:** La resolución todavía no aparece.
- **Lo que dijo Leo:** «Y quizás te sugieren a otro equipo
  más bajo que el Barcelona».
- **Tipo:** idea
- **Prioridad:**

### N.° 038 — Guía para la respuesta abierta

- **N.° y pantalla:** 038 — Última pregunta.
- **Qué se ve:** Campo libre, botón Dictar y pista sobre
  la filosofía del club. No aparece un ejemplo concreto
  de cómo elaborar la respuesta.
- **Lo que dijo Leo:** «Acá hay que facilitarle al jugador.
  Más allá de las preguntas, primero decir cómo
  responderías. Darle una guía, tipo darle una opción:
  mirá, podrías decir esto, que quedaría muy bien».
- **Tipo:** diseño
- **Prioridad:**

### N.° 039 — Dictado: interrupción prematura

- **N.° y pantalla:** 039 — Respuesta abierta mediante
  dictado en iPad.
- **Qué se ve:** Texto transcrito parcialmente:
  Bueno yo vengo desde un país extremadamente futbolero.
- **Lo que dijo Leo:** «Encontramos el primer bug.
  Si yo le doy a dictar y permito mi micrófono acá en
  el iPad, sí me dicta, sí transcribe, pero dejo de
  hablar dos segunditos y me para de transcribir».
- **Tipo:** bug
- **Prioridad:**

### N.° 040 — Dictado: imposibilidad de reactivar el micrófono

- **N.° y pantalla:** 040 — Intento de reanudar el
  dictado en iPad.
- **Qué se ve:** Texto previamente transcrito y botón
  Dictar visible.
- **Lo que dijo Leo:** «Una vez que le doy a dictar
  de nuevo, no me funciona».
- **Tipo:** bug
- **Prioridad:**

### N.° 041 — Evaluación como decisión del club

- **N.° y pantalla:** 041 — Parte inferior de la última
  pregunta.
- **Qué se ve:** Evaluación El formador, efectos,
  compromiso y botones Explicar cómo juega mi equipo
  y Cambiar respuestas.
- **Lo que dijo Leo:** «En esa misma pantalla, en la parte
  de abajo, creo que es fundamental, pero tiene que
  mostrar en la decisión del club si tenerte o no.
  Bueno, mirá, esta es tu evaluación».
- **Tipo:** diseño
- **Prioridad:**

### N.° 042 — Expectativa y sorpresa en la evaluación

- **N.° y pantalla:** 042 — Devolución de las respuestas.
- **Qué se ve:** Evaluación textual del perfil.
  No se pueden evaluar las animaciones mediante la captura.
- **Lo que dijo Leo:** «Nosotros te decimos eso con
  expectativa, con sorpresa, con mostrar con alguna
  animación, que incentive al jugador a decir:
  bueno, está, superé ya un desafío».
- **Tipo:** idea
- **Prioridad:**

---

## PROPUESTA TÁCTICA

### N.° 043 — Importancia del sistema táctico

- **N.° y pantalla:** 043 — Propuesta táctica durante
  la entrevista.
- **Qué se ve:** Mostrales cómo juega tu equipo.
  Opciones tácticas a la izquierda y cancha con
  jugadores distribuidos por posiciones a la derecha.
- **Lo que dijo Leo:** «Pantalla clave. Te diría que es
  la que más aparece en el juego y es algo de lo que
  más me molesta y habría que mejorar».
- **Tipo:** diseño
- **Prioridad:**

### N.° 044 — Banner superior

- **N.° y pantalla:** 044 — Propuesta táctica.
- **Qué se ve:** Banner superior utilizado en las
  pantallas iniciales.
- **Lo que dijo Leo:** «Ya creo que el banner de arriba,
  no sé si sobra, pero a su vez no aporta. Habría que
  buscar la forma de que aporte y que no compita,
  que a su vez muestre. Debería estar más fino,
  más delgado».
- **Tipo:** diseño
- **Prioridad:**

### N.° 045 — Introducción guiada al fútbol

- **N.° y pantalla:** 045 — Primer contacto con los
  conceptos tácticos.
- **Qué se ve:** Cinco sistemas tácticos y opciones
  correspondientes a los cuatro momentos del fútbol:
  organización ofensiva, organización defensiva,
  transición defensiva y transición ofensiva.
- **Lo que dijo Leo:** «Como es el primer contacto con
  el sistema, tácticas, comportamientos de fútbol en sí,
  estaría bueno introducirle al jugador. Hay que pasar
  de la hoja a la práctica. Mostrar al jugador que
  existen ciertos sistemas, los momentos, los tipos
  de ataque, dónde voy a defender, dónde voy a tenerla».
- **Tipo:** diseño
- **Prioridad:**

### N.° 046 — Innovación y herramientas de entrenador real

- **N.° y pantalla:** 046 — Configuración del modelo
  de juego.
- **Qué se ve:** Selección mediante botones acompañada
  de representación visual de los futbolistas.
- **Lo que dijo Leo:** «Esto tiene que ser muy bueno,
  tiene que ser por afuera de la caja. Usar las cosas
  que tienen los juegos de fútbol como el FIFA y demás,
  que sí ayuda, pero a su vez darle herramientas a
  un entrenador real. ¿Cómo hacemos eso? Acá hay que
  mejorar muchísimo esa experiencia».
- **Tipo:** diseño
- **Prioridad:**

### N.° 047 — Espacios y comportamientos colectivos

- **N.° y pantalla:** 047 — Visualización táctica.
- **Qué se ve:** Cancha vertical con fichas por posición
  y pestañas para los cuatro momentos del juego.
- **Lo que dijo Leo:** «Muchos juegos como el FIFA te
  muestran cuál es el sistema con pelota. Pero hay
  que ver cómo se encuentra el espacio, cómo es el
  comportamiento. ¿Cómo se ubican cuando un equipo
  tiene esto, cuando un equipo tiene lo otro?
  Esto tiene que ser mucho más clave, más digerible,
  más introducible».
- **Tipo:** idea
- **Prioridad:**

### N.° 048 — Experiencia inicial y sistemas recurrentes

- **N.° y pantalla:** 048 — Configuración táctica inicial.
- **Qué se ve:** Sistemas, ataque posicional, juego directo,
  bloque alto, medio y bajo, presión tras pérdida,
  repliegue intensivo, contraataque y asegurar la pelota.
  No aparecen puntuaciones de jugadores.
- **Lo que dijo Leo:** «Sé que no es la pantalla que más
  se repite en el juego porque es una pantalla inicial,
  no están los puntajes de los jugadores, pero sí aparece
  lo de defender bloque bajo, bloque medio, toda esa
  información sistema por sistema que le tiene que dar
  la opción al jugador».
- **Tipo:** diseño
- **Prioridad:**

### N.° 049 — Identidad y profundidad del videojuego

- **N.° y pantalla:** 049 — Primer contacto con el
  núcleo táctico.
- **Qué se ve:** Pantalla donde el entrenador define
  el modelo que lo acompañará durante su carrera.
- **Lo que dijo Leo:** «Acá es donde le estamos mostrando
  al jugador: che, esto es un juego difícil y real.
  No sé si es difícil, pero es un juego de fútbol».
- **Tipo:** diseño
- **Prioridad:**

### N.° 050 — Revisión integral del diseño táctico

- **N.° y pantalla:** 050 — Sistema táctico general.
- **Qué se ve:** Interfaz de configuración que introduce
  mecánicas recurrentes durante la carrera.
- **Lo que dijo Leo:** «Para eso voy a poner mi pienso.
  Y de ti también y de Claude, que me va a ayudar sobre
  todo al diseño. ¿Qué consejo, cómo seguirías?
  ¿Cómo lo armarías? Porque esta pantalla es clave».
- **Tipo:** idea
- **Prioridad:**

---

## FIRMA DEL CONTRATO

### N.° 051 — Identidad y sentido de pertenencia

- **N.° y pantalla:** 051 — Firma del contrato con
  Barcelona, después de presentar la propuesta táctica.
- **Qué se ve:** Banner personalizado del Barcelona
  con escudo, estadio, categoría y cuatro estrellas.
  Título El proyecto queda por escrito.
- **Lo que dijo Leo:** «Recién ahora se siente que estás
  por firmar con un equipo como el Barcelona.
  Se tendría que sentir antes, más. Se tiene que sentir
  que estás firmando con el Barcelona, loco».
- **Tipo:** diseño
- **Prioridad:**

### N.° 052 — Historia e identidad visual del club

- **N.° y pantalla:** 052 — Presentación visual del club.
- **Qué se ve:** Imagen panorámica del estadio con escudo
  y colores institucionales.
- **Lo que dijo Leo:** «Camp Nou, mostrar los ídolos de
  espalda en sombra, que se vea la silueta ahí, apoyarme
  en ChatGPT Astra que lo pueda hacer, que no choque con
  derechos de autor. Si se ve a Cruyff de espalda, uno
  sabe el pelito de Cruyff, sabe el pelito de Messi,
  sabe el pelito o la forma del cuerpo de Xavi, Iniesta,
  en fin, todos esos. Y la cantidad de copas. Si se pone
  la silueta, entiendo que no tiene copyright de la
  Champions League».
- **Tipo:** idea
- **Prioridad:**
- **Nota de registro:** Las afirmaciones sobre derechos
  de autor son hipótesis del playtester, no una conclusión
  legal verificada.

### N.° 053 — Narrativa de aceptación

- **N.° y pantalla:** 053 — Resolución de la entrevista
  y contratación.
- **Qué se ve:** Resumen del proyecto deportivo, sistema
  táctico, compromiso y botones Aceptar y firmar
  y Revisar condiciones.
- **Lo que dijo Leo:** «Hacer una narrativa después,
  ahí sí se aprueba y decís: che, bueno, poné tu firma».
- **Tipo:** idea
- **Prioridad:**

### N.° 054 — Explicación de ventajas y desventajas

- **N.° y pantalla:** 054 — Evaluación final del entrenador.
- **Qué se ve:** Apartado Cómo te reciben.
  Directiva +3, Hinchada +2. Valoraciones positivas
  sobre edad, posesión, propuesta defensiva y formación
  de jóvenes. Valoración negativa sobre la presentación.
- **Lo que dijo Leo:** «¿Qué cosas favorece tu forma
  de pensar? ¿Qué cosas no favorece? ¿Dónde arrancás
  con ventajas? ¿Dónde no arrancás con ventajas?
  Decir por qué se encuentran esas ventajas».
- **Tipo:** diseño
- **Prioridad:**

### N.° 055 — Impacto emocional y audiovisual

- **N.° y pantalla:** 055 — Momento de contratación.
- **Qué se ve:** Pantalla predominantemente textual
  con fondo oscuro, información contractual y botones.
- **Lo que dijo Leo:** «Animaciones, brillo, color,
  acá pum. Vamos a darle fuerza al diseño y que se
  vea lindo».
- **Tipo:** diseño
- **Prioridad:**

### N.° 056 — Comportamiento de Revisar condiciones

- **N.° y pantalla:** 056 — Firma del contrato.
- **Qué se ve:** Botones Aceptar y firmar y Revisar
  condiciones. Según el playtest, el segundo devuelve
  al jugador a la última pregunta de la entrevista.
- **Lo que dijo Leo:** «Si voy abajo en esa pantalla
  donde dice revisar condiciones, me lleva a la última
  respuesta. Ahí debería decir analizar otras propuestas,
  no revisar lo que me respondiste.
  Rechazar y ver otras propuestas».
- **Tipo:** diseño
- **Prioridad:**

### N.° 057 — Texto del botón secundario

- **N.° y pantalla:** 057 — Firma del contrato.
- **Qué se ve:** Botón Revisar condiciones.
- **Lo que dijo Leo:** «Ahí dice: rechazar propuesta
  y ver otros clubes».
- **Tipo:** texto
- **Prioridad:**

### N.° 058 — Conservar las ofertas anteriores

- **N.° y pantalla:** 058 — Regreso a la bolsa de trabajo
  después de rechazar una propuesta.
- **Qué se ve:** En la bolsa original estaban Palmeiras
  en formativas, Barcelona en formativas y Niza
  en primera división.
- **Lo que dijo Leo:** «Ahí vas a ver los mismos clubes
  que viste en la pantalla anterior, esos otros dos.
  Seguro era el Palmeiras en formativas y el Niza
  en primera».
- **Tipo:** diseño
- **Prioridad:**

### N.° 059 — Recomendación de un nuevo club

- **N.° y pantalla:** 059 — Renovación de ofertas
  laborales después de rechazar una propuesta.
- **Qué se ve:** Mecánica propuesta para reemplazar
  la oferta descartada por una nueva oportunidad.
- **Lo que dijo Leo:** «El Barcelona te haya sugerido
  el Girona, ponele. Y a su vez un nuevo club
  recomendado por el Barcelona o recomendado por
  el actual que hayas rechazado».
- **Tipo:** idea
- **Prioridad:**

### N.° 060 — Nuevas oportunidades tras un rechazo

- **N.° y pantalla:** 060 — Resolución negativa anticipada
  de la entrevista.
- **Qué se ve:** Comportamiento propuesto cuando un club
  no contrata al entrenador antes de finalizar la entrevista.
- **Lo que dijo Leo:** «Lo mismo podría aparecer si el
  Barcelona te rechaza antes de llegar a esas respuestas».
- **Tipo:** idea
- **Prioridad:**

---

## PRIMER ENCUENTRO CON EL PLANTEL

### N.° 061 — Banner y jerarquía visual

- **N.° y pantalla:** 061 — Primer encuentro con el
  plantel, después de firmar con Barcelona.
- **Qué se ve:** Banner personalizado, indicadores de
  Directiva, Hinchada, Vestuario y Plata. Debajo aparece
  la Ciudad Deportiva Joan Gamper, repitiendo la
  ambientación del banner.
- **Lo que dijo Leo:** «Tenemos la cancha arriba y la
  misma cancha abajo. El banner se tiene que reducir
  y no competir».
- **Tipo:** diseño
- **Prioridad:**

### N.° 062 — Presentación y animaciones

- **N.° y pantalla:** 062 — Llegada al primer entrenamiento.
- **Qué se ve:** Imagen panorámica de las instalaciones
  deportivas del Barcelona con jugadores entrenando.
  Título Ahora te escucha el plantel.
- **Lo que dijo Leo:** «Se tiene que presentar la cancha
  donde vas a entrenar, la experiencia que vas a tener,
  que vayan llegando los jugadores. No estoy hablando
  de animaciones locas, pero con un fade in, fade out
  se puede ver».
- **Tipo:** idea
- **Prioridad:**

### N.° 063 — Selección del modo de experiencia

- **N.° y pantalla:** 063 — Primer contacto con los jugadores.
- **Qué se ve:** Presentación del entrenamiento y texto
  introductorio sobre las consecuencias de lo que el
  entrenador comunica.
- **Lo que dijo Leo:** «Ahí poder elegir el modo de juego
  donde vos hablás con tus palabras o no. Dictar y explicar
  cómo se evalúa el tipo de experiencia que querés,
  express o más largo, lo que sea. Explicar que después
  podés continuar si querés».
- **Tipo:** diseño
- **Prioridad:**

### N.° 064 — Momento de elección del modo de juego

- **N.° y pantalla:** 064 — Transición entre contratación
  y primer entrenamiento.
- **Qué se ve:** El jugador ya completó la creación,
  entrevista, propuesta táctica y firma del contrato.
- **Lo que dijo Leo:** «Sacarlo de la pantalla inicial.
  Así saco más información y lo coloco ahí. Porque ahí
  ya entiendo que al jugador lo retuve para llegar a
  elegir qué tipo de experiencia quiere».
- **Tipo:** diseño
- **Prioridad:**

### N.° 065 — Libertad para probar la comunicación abierta

- **N.° y pantalla:** 065 — Selección del modo de
  interacción con el plantel.
- **Qué se ve:** Primera instancia de comunicación
  después de asumir el cargo.
- **Lo que dijo Leo:** «Si él elige: che, quiero hablar
  con mis palabras para probar ese modo, hacerlo.
  Y si no, que pueda hacerlo sin cambiar.
  Pero explicarle esto».
- **Tipo:** idea
- **Prioridad:**

### N.° 066 — Comunicación como mecánica de juego

- **N.° y pantalla:** 066 — Introducción a la comunicación
  mediante palabras propias.
- **Qué se ve:** Pantalla que introduce la comunicación
  directa entre el entrenador y el plantel.
- **Lo que dijo Leo:** «Si elegís hablar con tus palabras
  podés interactuar, dar arengas, hablar en el entretiempo,
  comunicarte con periodistas, en fin, todo eso,
  la experiencia».
- **Tipo:** diseño
- **Prioridad:**

### N.° 067 — Simulación frente a experiencia express

- **N.° y pantalla:** 067 — Presentación de modalidades.
- **Qué se ve:** Primer encuentro con el plantel,
  identificado como momento para introducir las
  diferentes modalidades de experiencia.
- **Lo que dijo Leo:** «Acá hay que también hacer énfasis
  en esta pantalla, que es donde le decimos al jugador:
  bueno, tenés una experiencia simuladora y tenés otra
  que te puede reducir bastante el punto fuerte del
  juego, en otras palabras».
- **Tipo:** diseño
- **Prioridad:**

### N.° 068 — Fallo de dictado

- **N.° y pantalla:** 068 — Presentación al plantel
  mediante dictado en iPad.
- **Qué se ve:** Campo vacío, botón Dictar e indicador
  naranja de uso del micrófono en iPad, sin texto
  transcrito.
- **Lo que dijo Leo:** «No funciona bien la herramienta
  dictar. Cuando clicás parece que está funcionando y
  a su vez no sé si está funcionando. Estoy hablando,
  no me está captando. Fijarse ese bug porque ese bug
  no puede repetirse».
- **Tipo:** bug
- **Prioridad:**

### N.° 069 — Claridad del estado de grabación

- **N.° y pantalla:** 069 — Interfaz de grabación.
- **Qué se ve:** Botón Dictar con icono de micrófono,
  sin indicación clara dentro del juego de si está
  grabando o no.
- **Lo que dijo Leo:** «Tendría que estar claro:
  reproducir, no reproducir, el botón de recording
  o algo de eso».
- **Tipo:** diseño
- **Prioridad:**

### N.° 070 — Feedback visual en tiempo real

- **N.° y pantalla:** 070 — Comunicación mediante dictado.
- **Qué se ve:** Campo de texto vacío durante el intento,
  sin respuesta visual que confirme la captura de voz.
- **Lo que dijo Leo:** «Tiene que estar escribiendo,
  transcribiendo. Darle un feedback visual al jugador.
  Por empezar que funcione, ¿no? Y después que el jugador
  sepa que está funcionando».
- **Tipo:** diseño
- **Prioridad:**

### N.° 071 — Alternativa mediante el teclado del iPad

- **N.° y pantalla:** 071 — Presentación mediante palabras
  propias.
- **Qué se ve:** Discurso transcrito completamente
  en el apartado Lo que escucharon.
- **Lo que dijo Leo:** «Lo que hice es tocar el cuadrito
  como para escribir. Ahí abría el teclado del iPad,
  le di al microfonito y ahí pude hablar».
- **Tipo:** bug
- **Prioridad:**
- **Nota de registro:** Alternativa funcional para el
  problema de dictado. No confirma que el botón Dictar
  del videojuego funcione correctamente.

### N.° 072 — Reconocimiento de palabras del discurso

- **N.° y pantalla:** 072 — Devolución del discurso inicial.
- **Qué se ve:** Presentación completa con las palabras
  sueño y ciudad subrayadas en naranja. Barra de
  evaluación de Hinchada al 100%.
- **Lo que dijo Leo:** «Hay pila de cosas que hay que
  sacar de ese texto. Está bueno citar la ciudad deportiva,
  sueño, todo eso, como ya lo hiciste».
- **Tipo:** me gusta
- **Prioridad:**

### N.° 073 — Coherencia narrativa del capitán

- **N.° y pantalla:** 073 — Interacción con el capitán
  después del discurso.
- **Qué se ve:** Marcos Aranda, capitán de 18 años,
  pregunta por los criterios de selección de titulares.
- **Lo que dijo Leo:** «El capitán tiene que tener un
  nombre que es el que va a estar después en tu plantilla».
- **Tipo:** diseño
- **Prioridad:**

### N.° 074 — Elección del capitán

- **N.° y pantalla:** 074 — Gestión del liderazgo del plantel.
- **Qué se ve:** Marcos Aranda identificado como capitán
  durante la conversación inicial.
- **Lo que dijo Leo:** «Vos podés asignar otro capitán
  cuando quieras».
- **Tipo:** idea
- **Prioridad:**

### N.° 075 — Animaciones y feedback del discurso

- **N.° y pantalla:** 075 — Devolución de la presentación.
- **Qué se ve:** Discurso transcrito, palabras destacadas,
  barra porcentual y pregunta del capitán con tres respuestas.
- **Lo que dijo Leo:** «Se siente bien. Ahí estaría bueno
  como una animación. Es fundamental mostrar cómo se está
  evaluando. Hay que mejorar la forma de cómo se está
  mostrando».
- **Tipo:** diseño
- **Prioridad:**

### N.° 076 — Comunicación abierta como fortaleza

- **N.° y pantalla:** 076 — Comunicación directa con el plantel.
- **Qué se ve:** El jugador puede expresarse con sus propias
  palabras y recibir una devolución antes de continuar
  interactuando con los futbolistas.
- **Lo que dijo Leo:** «Es un punto muy fuerte del juego
  el dictar, el hablar, ¿no?».
- **Tipo:** me gusta
- **Prioridad:**

---

## PRETEMPORADA Y GESTIÓN DEL PLANTEL

### N.° 077 — Presentación animada de los indicadores

- **N.° y pantalla:** 077 — Inicio de pretemporada,
  después de presentarse al plantel.
- **Qué se ve:** Directiva 53, Hinchada 52, Vestuario 66
  y Plata 38. Efectos de la presentación sobre referentes
  y jóvenes.
- **Lo que dijo Leo:** «Creo que sería un punto fuerte
  de la animación del juego para hacer que vos digieras
  más información, pero que no sea denso. Mostrar arriba
  qué significa cada cosa sin tutorial. Ir fade in,
  fade out, uno que venga de derecha a izquierda,
  otro de...».
- **Tipo:** diseño
- **Prioridad:**

### N.° 078 — Repetición de imágenes y espacio visual

- **N.° y pantalla:** 078 — Bienvenida e inicio de temporada.
- **Qué se ve:** Panorámica de la Ciudad Deportiva Joan
  Gamper con el escudo del Barcelona y La historia sigue
  acá. Ocupa gran parte de la pantalla y ya fue utilizada
  durante la presentación al plantel.
- **Lo que dijo Leo:** «Está buena una imagen de la ciudad
  deportiva. Es un poco recurrente ya la imagen de la
  ciudad deportiva, pero creo que ocupa mucho espacio».
- **Tipo:** diseño
- **Prioridad:**

### N.° 079 — Alcance de la gestión humana

- **N.° y pantalla:** 079 — Primera interacción con la plantilla.
- **Qué se ve:** Comienzo de Pretemporada · Plantel,
  con selector táctico. La plantilla completa no
  aparece en la captura.
- **Lo que dijo Leo:** «No quiero mucha información
  particular de los jugadores porque se hace un juego
  de gestión humana muy, muy fuerte que no es mi punto
  fuerte. No es lo que quiero reforzar, sino el juego
  me parece que se hace muy denso y no tan express».
- **Tipo:** diseño
- **Prioridad:**

### N.° 080 — Diseño y flujo de presentación del plantel

- **N.° y pantalla:** 080 — Introducción a la gestión
  de la plantilla.
- **Qué se ve:** Transición entre bienvenida al club
  y presentación de jugadores y sistemas tácticos.
- **Lo que dijo Leo:** «Que puedas fácilmente ver los
  jugadores con mejor diseño. Acá tiene que haber un
  mejor diseño de flujo de pantalla, de algo fuerte.
  Sobre todo lo de abajo de esa pantalla, que no tiene
  la fuerza que me gustaría».
- **Tipo:** diseño
- **Prioridad:**

### N.° 081 — Análisis del plantel y adaptación táctica

- **N.° y pantalla:** 081 — Primer análisis deportivo
  de la plantilla.
- **Qué se ve:** Inicio del apartado dedicado al
  plantel y su configuración táctica.
- **Lo que dijo Leo:** «Conociste al plantel, ya te
  presentaste, ahora cuál es el nivel de cada uno,
  qué es lo que tenemos, cómo vamos a sostener la idea,
  no vamos a sostener la idea, vamos a adaptarnos a lo
  que tiene el plantel. Son las preguntas que se tiene
  que hacer el jugador».
- **Tipo:** diseño
- **Prioridad:**

### N.° 082 — Posiciones incorrectas de futbolistas reales

- **N.° y pantalla:** 082 — Gestión de planteles profesionales.
- **Qué se ve:** La captura corresponde al Barcelona.
  El fallo pertenece a una partida anterior con Peñarol.
- **Lo que dijo Leo:** «Algo fundamental del juego todavía:
  no están bien las posiciones. Yo jugué con Peñarol
  el otro día y Abel Hernández de extremo izquierdo.
  Abel Hernández es delantero centro. No puede jugar
  en otras posiciones porque le rompe la experiencia
  al jugador. Si el jugador agarra un club profesional
  y está Rüdiger de lateral derecho, sabemos que no,
  le rompe la inmersión al jugador».
- **Tipo:** bug
- **Prioridad:**
- **Nota de registro:** El caso de Abel Hernández fue
  reportado en una partida anterior. El de Rüdiger
  es un ejemplo hipotético.

### N.° 083 — Fiabilidad de la base de datos

- **N.° y pantalla:** 083 — Sistema general de plantillas.
- **Qué se ve:** Observación transversal sobre los datos
  de los futbolistas reales del videojuego.
- **Lo que dijo Leo:** «Eso hay que sacar bien la
  información de alguna página de fútbol para armar
  nuestra base de datos».
- **Tipo:** idea
- **Prioridad:**

### N.° 084 — Sustitución de jugadores

- **N.° y pantalla:** 084 — Configuración del once titular.
- **Qué se ve:** Información individual a la izquierda,
  botón Elegir para el once y cancha a la derecha.
  El sistema solicita elegir al titular que sale.
- **Lo que dijo Leo:** «Al reemplazar a un jugador por
  otro, me parece poco intuitivo. Te sale un cartel,
  pero estaría bueno que si tocás un jugador te resalten
  los colores de dónde puede ir, a quién puede reemplazar
  y a quién no».
- **Tipo:** diseño
- **Prioridad:**

### N.° 085 — Interacción directa

- **N.° y pantalla:** 085 — Sustitución de jugadores
  en la formación.
- **Qué se ve:** Interfaz que requiere pasos adicionales
  para realizar el reemplazo.
- **Lo que dijo Leo:** «Y no tocar, que abra una pantalla
  y después ahí tocar a quién reemplaza. Estaría bueno
  que no abra una pantalla».
- **Tipo:** diseño
- **Prioridad:**

### N.° 086 — Resumen del modelo de juego

- **N.° y pantalla:** 086 — Parte inferior de la pantalla
  del plantel.
- **Qué se ve:** La idea que entrenamos.
  Ataque posicional, bloque medio, presión tras pérdida
  y asegurar la pelota.
- **Lo que dijo Leo:** «Lo de abajo me gusta porque ya
  definiste el modelo de juego, cómo va a ser.
  Podés ajustar el sistema arriba».
- **Tipo:** me gusta
- **Prioridad:**

### N.° 087 — Tamaño y distribución de los elementos

- **N.° y pantalla:** 087 — Gestión de jugadores y
  pizarra táctica.
- **Qué se ve:** Información individual a la izquierda
  y cancha de grandes dimensiones a la derecha.
- **Lo que dijo Leo:** «Lo que me parece muy grande es
  la cancha y los jugadores a la izquierda.
  Tendría que haber una forma de mostrar eso menos grande».
- **Tipo:** diseño
- **Prioridad:**

### N.° 088 — Tamaño de las fichas

- **N.° y pantalla:** 088 — Representación de futbolistas
  en la pizarra.
- **Qué se ve:** Fichas circulares con valoración numérica
  y apellido debajo.
- **Lo que dijo Leo:** «Y los iconitos de los jugadores
  más pequeños».
- **Tipo:** diseño
- **Prioridad:**

---

## PLAN DE JUEGO Y ENTRENAMIENTO

### N.° 089 — Introducción a los conceptos tácticos

- **N.° y pantalla:** 089 — Pretemporada. Elección del
  foco de entrenamiento.
- **Qué se ve:** Once titular a la izquierda y tres
  tarjetas sobre salida de pelota, presión y llegada
  al último tercio a la derecha.
- **Lo que dijo Leo:** «Acá entramos en la parte más
  técnica, que es algo que no tratan otros juegos de
  fútbol, que es los tipos de superioridades.
  Pero habría que introducir eso al jugador casual,
  de manera que no sienta que son conceptos muy lejanos
  a lo que él conoce, pero a su vez que no sea tan vago.
  Acá damos por hecho que él entiende. Habría que
  introducirlo: los momentos del fútbol, los tipos
  de superioridades».
- **Tipo:** diseño
- **Prioridad:**

### N.° 090 — Fortalezas y debilidades del equipo

- **N.° y pantalla:** 090 — Elección del foco de
  entrenamiento de pretemporada.
- **Qué se ve:** Tres tarjetas con rendimiento estimado
  de comportamientos tácticos frente a ocho rivales.
- **Lo que dijo Leo:** «Mostrar, no sé, tres debilidades
  o tres fortalezas que el equipo tenga. Y qué entrenar.
  Pero explicarle al jugador».
- **Tipo:** idea
- **Prioridad:**

### N.° 091 — Densidad de la información táctica

- **N.° y pantalla:** 091 — Análisis de enfrentamientos.
- **Qué se ve:** Tarjetas Salida de 3: baja el 5,
  Bloque medio, cerrando el centro y Por dentro,
  pase filtrado. Barras verdes y rojas, estadísticas
  de enfrentamientos y referencias al clásico.
- **Lo que dijo Leo:** «Donde dice salida 3 versus 5
  o algo así, porque acá está chiquito, y toda la barra
  verde está bueno, pero es mucha información para
  un jugador casual que no sé si va a leer todo eso.
  Y no hay animaciones».
- **Tipo:** diseño
- **Prioridad:**

### N.° 092 — Jerarquía visual del modo de competición

- **N.° y pantalla:** 092 — Selector Tu tiempo en el banco.
- **Qué se ve:** Menú desplegable Esencial · una noche
  y las finales, con breve explicación del ritmo de
  intervención durante la temporada.
- **Lo que dijo Leo:** «Lo otro que está abajo, como
  algo chiquito, pero a su vez es re importante porque
  es el modo de juego que va a tener el jugador.
  Si él quiere simular todo de corrido, quiere jugar
  las noches importantes. No puede estar tan chiquito
  y sin ninguna introducción, nada. Si bien aclara,
  pero no es suficiente».
- **Tipo:** diseño
- **Prioridad:**

### N.° 093 — Intensidad de los partidos importantes

- **N.° y pantalla:** 093 — Elección del ritmo de simulación.
- **Qué se ve:** Selector que determina cuánto interviene
  el entrenador durante los partidos de la temporada.
- **Lo que dijo Leo:** «La parte de que el partido se
  simule, los partidos grandes, que se viva con intensidad».
- **Tipo:** diseño
- **Prioridad:**

### N.° 094 — Ambientación sonora general

- **N.° y pantalla:** 094 — Observación transversal de
  diseño sonoro.
- **Qué se ve:** Planificación deportiva antes de competir.
  Las capturas no permiten evaluar el audio.
- **Lo que dijo Leo:** «Hay algo que no te dije todavía,
  que te dije al principio cuando era la canción del
  hincha de tu equipo favorito. Después no hay un sonido
  de fondo. Tiene que haber un sonido ambiente de fondo
  que te ponga en inmersión de fútbol. Falta.
  Imagino que sí es posible, ahí hay un tema técnico».
- **Tipo:** idea
- **Prioridad:**

---

## JORNADA EN VIVO

### N.° 095 — Inicio real del juego

- **N.° y pantalla:** 095 — Jornada de temporada.
  Simulación en vivo.
- **Qué se ve:** LaLiga Sub-18, controles de velocidad,
  postura, resultados simultáneos y tabla de posiciones.
- **Lo que dijo Leo:** «Acá arranca el juego, lo lindo,
  donde nos vamos a medir y competir. No es solo
  evaluación e instancias de reconocimiento, instancias
  de generación de confianza, de convencimiento,
  de preparación. Acá es donde se ve si el plan de
  partido sale, si todo se capitaliza».
- **Tipo:** me gusta
- **Prioridad:**

### N.° 096 — Núcleo divertido de la simulación

- **N.° y pantalla:** 096 — Simulación de jornada.
- **Qué se ve:** Partido contra Valencia, 0-0 al minuto 5.
  Postura Equilibrada, controles de velocidad y pausa.
- **Lo que dijo Leo:** «Y es lo divertido, a ver cómo
  sube y baja todo».
- **Tipo:** me gusta
- **Prioridad:**

### N.° 097 — Explicación de las posturas

- **N.° y pantalla:** 097 — Gestión durante la simulación.
- **Qué se ve:** Cuatro posturas: Segura, Equilibrada,
  Ambiciosa y Todo o nada.
- **Lo que dijo Leo:** «Es explicar cómo, tipo, si vas
  para arriba en ambicioso, si vas para abajo en lo seguro».
- **Tipo:** diseño
- **Prioridad:**

### N.° 098 — Diseño sonoro del partido

- **N.° y pantalla:** 098 — Simulación del encuentro.
- **Qué se ve:** Instancia de partido en vivo.
  El audio no puede evaluarse mediante la captura.
- **Lo que dijo Leo:** «Falta sonido, de árbitro, goles,
  en contra. Falta sonido acá».
- **Tipo:** idea
- **Prioridad:**

### N.° 099 — Evolución de los indicadores superiores

- **N.° y pantalla:** 099 — Pantalla principal de temporada.
- **Qué se ve:** Indicadores de Directiva, Hinchada,
  Vestuario y Plata.
- **Lo que dijo Leo:** «Y lo de arriba, explicar que lo
  de arriba también vaya subiendo y bajando. La confianza,
  no sé, la plata si clasificás. Si hay copas internacionales,
  en este caso la Youth League, Champions League imagino.
  Ir avanzando».
- **Tipo:** diseño
- **Prioridad:**

### N.° 100 — Emoción, sorpresa e imprevistos

- **N.° y pantalla:** 100 — Experiencia general de
  simulación de partidos.
- **Qué se ve:** Partido en vivo, resultados simultáneos
  y clasificación.
- **Lo que dijo Leo:** «Esto se tiene que sentir re bien,
  como una experiencia hermosa, de sorpresa, de ir imprevisto».
- **Tipo:** diseño
- **Prioridad:**

### N.° 101 — Calidad de diseño e introducción a la información

- **N.° y pantalla:** 101 — Simulación de jornada.
- **Qué se ve:** Información simultánea del partido,
  postura, resultados y tabla de posiciones.
- **Lo que dijo Leo:** «El diseño tiene que mejorar
  muchísimo. La introducción a esta información, todo
  debe estar bien explicado, sencillo y a su vez divertido,
  sonido, todo, entrar por todos los canales si se puede.
  Auditivo, visual, sensitivo, no sé. En fin».
- **Tipo:** diseño
- **Prioridad:**

### N.° 102 — Simpleza con profundidad

- **N.° y pantalla:** 102 — Temporada en juego.
- **Qué se ve:** Sistema de simulación y decisiones
  en tiempo real durante el partido.
- **Lo que dijo Leo:** «Porque es simple, pero a su vez
  lo simple puede ser muy bueno y profundo».
- **Tipo:** me gusta
- **Prioridad:**

---

## SITUACIONES TÁCTICAS

### N.° 103 — Evolución de la mecánica

- **N.° y pantalla:** 103 — Resolución de problemas
  tácticos durante la temporada. Fecha 3, Villarreal.
- **Qué se ve:** Ventana emergente con tiro libre frontal
  en contra, pizarra, información del DT rival,
  recomendación del ayudante y tres decisiones posibles.
- **Lo que dijo Leo:** «Acá entramos a otro punto fuerte
  que hoy está mejor que ayer, pero debería estar peor
  que mañana. Hemos mejorado, pero a su vez no es el
  punto donde quiero que esté el juego. Siento que puede
  estar mejor. Esos 110 problemas a resolver que fue
  lo que estuvimos viendo se tienen que ver mejor».
- **Tipo:** diseño
- **Prioridad:**

### N.° 104 — Contextualización del problema

- **N.° y pantalla:** 104 — Introducción a problemas
  tácticos durante la temporada.
- **Qué se ve:** Ventana que presenta directamente una
  situación futbolística que exige una decisión.
- **Lo que dijo Leo:** «Acá se tiene que informar al
  jugador: mirá, ¿esto qué es? Antes hay una jugada
  que el equipo debería trabajar mejor para el
  siguiente partido. Y ahí plantear el problema».
- **Tipo:** diseño
- **Prioridad:**

### N.° 105 — Distribución de la información

- **N.° y pantalla:** 105 — Interfaz de resolución táctica.
- **Qué se ve:** Pizarra a la izquierda. Información
  del entrenador rival, descripción, pista, consejo
  del ayudante, respuestas y porcentajes a la derecha.
- **Lo que dijo Leo:** «Mucho texto ahí. Siento que no
  es mucho texto, pero a su vez está mal distribuido
  y mal animado, mal puesto».
- **Tipo:** diseño
- **Prioridad:**

### N.° 106 — Animaciones y movimientos

- **N.° y pantalla:** 106 — Visualización de las
  posibles soluciones tácticas.
- **Qué se ve:** Pizarra vertical con futbolistas
  representados mediante círculos. El jugador puede
  elegir una orden y visualizar el movimiento del equipo.
- **Lo que dijo Leo:** «Después lo otro, sobre los
  porcentajes y cómo se mueve la animación. Que se
  entienda cuál es tu equipo, cómo se mueve.
  Pasito a pasito».
- **Tipo:** diseño
- **Prioridad:**

### N.° 107 — Precisión de los posicionamientos

- **N.° y pantalla:** 107 — Representación de futbolistas
  en problemas tácticos.
- **Qué se ve:** Jugadores distribuidos en la cancha,
  concentrados cerca del área defensiva.
- **Lo que dijo Leo:** «Las posiciones están bien en
  esa jugada, pero hay otras que no están del todo bien».
- **Tipo:** diseño
- **Prioridad:**
- **Nota de registro:** Pendiente identificar individualmente
  las situaciones con posicionamientos incorrectos.

### N.° 108 — Identidad cromática de los equipos

- **N.° y pantalla:** 108 — Pizarra de resolución táctica.
- **Qué se ve:** Barcelona representado con fichas
  azules y Villarreal con fichas blanco crema.
- **Lo que dijo Leo:** «Deberían estar los colores del
  equipo rival, eso está claro. Y los colores de tu
  equipo, en este caso el blaugrana, para que se entienda
  cuál es tu equipo».
- **Tipo:** diseño
- **Prioridad:**

### N.° 109 — Comunicación de probabilidades y riesgos

- **N.° y pantalla:** 109 — Evaluación de decisiones
  tácticas posibles.
- **Qué se ve:** Tres respuestas con probabilidades
  de éxito del 53%, 53% y 85%, penalizaciones por
  fallo y descripción del riesgo.
- **Lo que dijo Leo:** «El tema de los porcentajes,
  de decir: che, esta jugada es productiva, pero decir
  el riesgo, mejor dicho».
- **Tipo:** diseño
- **Prioridad:**

### N.° 110 — Aprendizaje aplicable al fútbol real

- **N.° y pantalla:** 110 — Valor formativo de los
  problemas tácticos.
- **Qué se ve:** Situación que permite elegir distintos
  comportamientos defensivos ante pelota quieta.
- **Lo que dijo Leo:** «Está bien encaminado esto porque
  es darle al jugador herramientas como para después,
  en un partido de fútbol, que lo lleve ahí, porque es
  la fantasía. En un partido de fútbol o si él es
  entrenador de otro equipo, poder implementar.
  Ah, mirá, esto es una marca mixta, esto es una marca
  al hombre, esto es una marca en zona».
- **Tipo:** me gusta
- **Prioridad:**

### N.° 111 — Claridad de la ejecución

- **N.° y pantalla:** 111 — Resolución de una situación
  táctica. Fecha 7 contra Sevilla, después de elegir
  la orden.
- **Qué se ve:** Pizarra a la izquierda. Contexto,
  Lectura equivocada, resultado Salió y principio
  táctico desbloqueado o reforzado a la derecha.
- **Lo que dijo Leo:** «Acá tenemos la ejecución.
  En principio no se entiende la animación, está mal.
  No solo la animación de la jugada, que no se llega
  a concretar, o sea, no sabemos qué es lo que pasa».
- **Tipo:** diseño
- **Prioridad:**

### N.° 112 — Lectura del resultado

- **N.° y pantalla:** 112 — Resultado de la jugada.
- **Qué se ve:** Resultado de la ejecución ubicado hacia
  la derecha, junto a la evaluación de la idea y la
  consecuencia sobre el rendimiento del equipo.
- **Lo que dijo Leo:** «Y a su vez no te muestra con
  claridad si salió bien, si salió mal, porque está
  muy a la derecha, esquinado, abajo».
- **Tipo:** diseño
- **Prioridad:**

### N.° 113 — Expectativa dramática

- **N.° y pantalla:** 113 — Resolución visual de la jugada.
- **Qué se ve:** Desenlace de la decisión comunicado
  mediante bloques informativos.
- **Lo que dijo Leo:** «Si salió, debería generar
  expectativa esto».
- **Tipo:** diseño
- **Prioridad:**

---

## MITAD DE TEMPORADA

### N.° 114 — Presentación inicial

- **N.° y pantalla:** 114 — Primera pantalla después
  de finalizar la primera mitad de la competición.
- **Qué se ve:** Mitad de temporada, posición en tabla,
  balance de resultados y tres tarjetas:
  Lesionados, Cansados y Encendidos.
- **Lo que dijo Leo:** «No puede ser que la información
  inicial de cuando cierra la mitad de temporada sea
  esta. Tipo la pantalla arriba, lesionados, cosas,
  no sé qué. No, no. No puede ser lo primero que ves».
- **Tipo:** diseño
- **Prioridad:**

### N.° 115 — Tamaño de los elementos

- **N.° y pantalla:** 115 — Gestión del plantel durante
  el receso de mitad de temporada.
- **Qué se ve:** Tres tarjetas grandes de estado del
  plantel. Debajo, interfaz de suplentes y pizarra
  táctica de grandes dimensiones.
- **Lo que dijo Leo:** «Está como muy grande todo abajo».
- **Tipo:** diseño
- **Prioridad:**

### N.° 116 — Apertura del mercado de pases

- **N.° y pantalla:** 116 — Transición hacia el mercado.
- **Qué se ve:** Texto que anuncia la apertura del
  mercado, seguido de información física y deportiva
  de los jugadores. El acceso al mercado no aparece
  en la parte visible de la captura.
- **Lo que dijo Leo:** «Para abrir el mercado de pases
  debería ser más claro».
- **Tipo:** diseño
- **Prioridad:**

---

## JORNADA EN VIVO: CONTROLES ADICIONALES

### N.° 117 — Indicador del cuaderno táctico

- **N.° y pantalla:** 117 — Temporada, fecha 13.
- **Qué se ve:** Botón con icono de cuaderno e indicador
  4/26, sin una explicación visible de su significado.
- **Lo que dijo Leo:** «Ahí, tipo, ese cuatro veintiocho
  no se entiende qué es. Hay que explicarle al jugador
  qué es eso».
- **Tipo:** diseño
- **Prioridad:**
- **Nota de registro:** La captura muestra 4/26,
  aunque verbalmente se menciona 4/28.

### N.° 118 — Función del ayudante

- **N.° y pantalla:** 118 — Controles de asistencia táctica.
- **Qué se ve:** Botón Con ayudante junto al indicador
  del cuaderno y los controles de simulación.
- **Lo que dijo Leo:** «Y con ayudante, sin ayudante,
  eso se tiene que entender».
- **Tipo:** diseño
- **Prioridad:**

---

## EVENTOS NARRATIVOS Y MOMENTOS DE TENSIÓN

### N.° 119 — Concepto general del evento

- **N.° y pantalla:** 119 — Momento de tensión durante
  el partido. Gol del Real Betis.
- **Qué se ve:** Ventana emergente con un futbolista
  rival gritando hacia cámara, narración de la
  provocación y tres respuestas.
- **Lo que dijo Leo:** «Acá está bueno el concepto
  inicial, pero hay que elaborar más».
- **Tipo:** me gusta
- **Prioridad:**

### N.° 120 — Imagen principal del evento

- **N.° y pantalla:** 120 — Momento de tensión.
- **Qué se ve:** Futbolista celebrando y gritando
  bajo la lluvia, con compañeros detrás.
- **Lo que dijo Leo:** «Está muy genérica la imagen
  de arriba».
- **Tipo:** diseño
- **Prioridad:**

### N.° 121 — Contexto narrativo e inmersión

- **N.° y pantalla:** 121 — Evento tras el gol rival.
- **Qué se ve:** Texto que informa que el jugador
  que marcó el gol del Real Betis corrió hacia el
  área técnica para gritárselo al entrenador y
  que todo el banco se levantó.
- **Lo que dijo Leo:** «¿Por qué el Real Betis me grita
  en la cara? Hacer como una historieta narrativa
  que te ponga inmerso».
- **Tipo:** idea
- **Prioridad:**

### N.° 122 — Tamaño de las opciones

- **N.° y pantalla:** 122 — Decisión ante la provocación.
- **Qué se ve:** Tres botones grandes:
  Tragártela y seguir, Ir a encararlo y Guardártela
  para la revancha.
- **Lo que dijo Leo:** «Está muy grande las tres opciones».
- **Tipo:** diseño
- **Prioridad:**

### N.° 123 — Feedback y animación de la respuesta

- **N.° y pantalla:** 123 — Resolución posterior
  a la elección.
- **Qué se ve:** La captura muestra las elecciones
  posibles, no sus consecuencias posteriores.
- **Lo que dijo Leo:** «Y animación para la respuesta.
  O sea, si yo ahí elegí tragártela, que diga:
  che, el capitán del club asiente. Como que la
  respuesta es positiva a que yo evite».
- **Tipo:** idea
- **Prioridad:**

---

## PARTIDOS IMPORTANTES: PREVIA

### N.° 124 — Presentación de la rivalidad

- **N.° y pantalla:** 124 — Previa del clásico Barcelona
  vs. Real Madrid. Fecha 18 de LaLiga Sub-18.
- **Qué se ve:** Imagen panorámica de las instalaciones
  deportivas del Real Madrid, escudos de ambos clubes
  e información del enfrentamiento.
- **Lo que dijo Leo:** «Otro punto más que fuerte en el
  juego es este. Estaría bueno que no me muestre la
  cancha del complejo, sí los escudos, pero algo de
  rivalidad ahí entre los dos. Las imágenes tienen que
  ser opuestas, lo de fondo de los escudos».
- **Tipo:** diseño
- **Prioridad:**

### N.° 125 — Narrativa previa al clásico

- **N.° y pantalla:** 125 — Presentación del clásico.
- **Qué se ve:** Encabezado del enfrentamiento con
  escudos, nombres e información táctica básica.
- **Lo que dijo Leo:** «Y después historia abajo».
- **Tipo:** idea
- **Prioridad:**

### N.° 126 — Comprensión del análisis por zonas

- **N.° y pantalla:** 126 — Informe del rival y lectura
  de zonas.
- **Qué se ve:** Cancha dividida en 18 zonas, valoraciones
  individuales, superioridades numéricas y colores
  de dominio. Oportunidades y amenazas a la derecha.
- **Lo que dijo Leo:** «Punto más que flojo en el juego
  es esto de mostrarme el análisis por zonas.
  No, no, no me explica nada, es difícil de entender.
  Me tiene que explicar cómo entender esto antes de
  mostrarme. Debería mostrármelo mejor porque así
  no me dice nada».
- **Tipo:** diseño
- **Prioridad:**

### N.° 127 — Representación dinámica del fútbol

- **N.° y pantalla:** 127 — Sistema de superioridades
  y enfrentamientos por zonas.
- **Qué se ve:** Distribución fija de jugadores,
  valoraciones y cantidades por sector.
- **Lo que dijo Leo:** «El fútbol es dinámico, entonces
  más allá de los duelos que hay, ¿cómo se mide eso?».
- **Tipo:** diseño
- **Prioridad:**

---

## TRUCO Y GUERRA PSICOLÓGICA

### N.° 128 — Comprensión de la mecánica del truco

- **N.° y pantalla:** 128 — El otro banco:
  declaraciones y truco.
- **Qué se ve:** Declaración del DT rival, selector
  de respuesta, selector de prioridad y apartado
  TRUCO · subí la apuesta, con explicación textual
  de las consecuencias del resultado.
- **Lo que dijo Leo:** «Está bien, pero no se entiende
  nada. El jugador no tiene cómo saber de antemano
  que es un juego dentro de un juego y que hay que
  tomar riesgos para tener mayor ganancia».
- **Tipo:** diseño
- **Prioridad:**

### N.° 129 — Envido y escalada del riesgo

- **N.° y pantalla:** 129 — Mecánica psicológica entre
  entrenadores rivales.
- **Qué se ve:** Sistema que permite cantar truco
  y que el rival se achique, acepte o redoble.
- **Lo que dijo Leo:** «El truco lo tenés que tener,
  el concepto de envido. Falta envido, multiplicar
  y arriesgar más».
- **Tipo:** idea
- **Prioridad:**

### N.° 130 — Consecuencias y recompensas

- **N.° y pantalla:** 130 — Apuestas psicológicas
  previas al partido.
- **Qué se ve:** Explicación de consecuencias vinculadas
  a hinchada y directiva según el resultado del encuentro.
- **Lo que dijo Leo:** «¿Qué ganancia tiene más?
  ¿Gana más confianza? Genera que el rival, si le
  ganamos, pierda de lo anímico y tenga más chances
  de perder contra los otros rivales».
- **Tipo:** idea
- **Prioridad:**

---

## PARTIDOS IMPORTANTES: PLAN DE PARTIDO

### N.° 131 — Contextualización de las instrucciones

- **N.° y pantalla:** 131 — ¿Qué le pedís al equipo?
- **Qué se ve:** Tres instrucciones: cargar mediante
  cambio de orientación, cargar mediante pared en
  la frontal y cerrar el tercer hombre.
  Cada opción tiene descripción y costo.
- **Lo que dijo Leo:** «Muy flojo esto de la cuarta imagen.
  ¿Qué le pido al equipo? Está, se entiende, pero no hay
  contexto, no hay nada que me sostenga, más allá
  de lo genérico».
- **Tipo:** diseño
- **Prioridad:**

### N.° 132 — Relación entre beneficios y riesgos

- **N.° y pantalla:** 132 — Elección de instrucciones
  específicas para el partido.
- **Qué se ve:** Costos asociados a abandonar posiciones,
  acumular jugadores por dentro o reducir la cantidad
  de futbolistas disponibles para atacar.
- **Lo que dijo Leo:** «Obvio que quiero tener superioridad
  numérica atrás. Pero ¿qué pierdo? ¿Por qué perdería?
  Es la pregunta. ¿Por qué ganaría?
  Hay que elaborar mejor esto. Muy flojo».
- **Tipo:** diseño
- **Prioridad:**

---

## PARTIDOS IMPORTANTES: SIMULACIÓN

### N.° 133 — Ubicación del marcador

- **N.° y pantalla:** 133 — Simulación del clásico
  Barcelona vs. Real Madrid.
- **Qué se ve:** Marcador, escudos, nombres y minuto
  ubicados en el extremo superior de la pantalla.
- **Lo que dijo Leo:** «Arranca el partido, el marcador
  está muy arriba».
- **Tipo:** diseño
- **Prioridad:**

### N.° 134 — Comprensión de la pizarra táctica

- **N.° y pantalla:** 134 — Partido en vivo.
  Apartado Leé el partido.
- **Qué se ve:** Pizarra a la derecha con posiciones
  y valoraciones de ambos equipos. Debajo se indica
  que representa el modelo con pelota.
- **Lo que dijo Leo:** «No sé qué estoy viendo en el
  sistema a la derecha. Si tengo la pelota, si no
  tengo la pelota, si eso es dinámico, si es estático,
  por qué es estático».
- **Tipo:** diseño
- **Prioridad:**

### N.° 135 — Utilidad de la imagen del complejo deportivo

- **N.° y pantalla:** 135 — Simulación entre jugadas
  destacadas.
- **Qué se ve:** Imagen de las instalaciones deportivas
  del Real Madrid que ocupa aproximadamente la mitad
  izquierda, junto al escudo del Barcelona y ficha del DT.
- **Lo que dijo Leo:** «A la izquierda está la cancha.
  ¿De qué me sirve tener la cancha ahí a la izquierda?
  Hay un tema de diseño fuerte».
- **Tipo:** diseño
- **Prioridad:**

### N.° 136 — Variedad de situaciones animadas

- **N.° y pantalla:** 136 — Jugadas destacadas del partido.
- **Qué se ve:** Animación de pelota parada del Real
  Madrid mediante fichas y mensaje central de ¡GOL!
- **Lo que dijo Leo:** «Las animaciones son todas
  situaciones de ataque».
- **Tipo:** diseño
- **Prioridad:**

### N.° 137 — Colores e identidad de los equipos

- **N.° y pantalla:** 137 — Animaciones de las jugadas.
- **Qué se ve:** Animación con fichas verdes y blancas.
  La pizarra de la derecha utiliza fichas blaugranas
  para Barcelona y blancas para Real Madrid.
- **Lo que dijo Leo:** «No tiene los colores del equipo.
  Falta solidez».
- **Tipo:** diseño
- **Prioridad:**

### N.° 138 — Utilidad de las herramientas de análisis

- **N.° y pantalla:** 138 — Controles tácticos durante
  el partido.
- **Qué se ve:** Botones Pizarra, Dominio y Ver nombres
  sobre la representación táctica.
- **Lo que dijo Leo:** «Después dominio, pizarra,
  ¿de qué me sirve tener esa información?».
- **Tipo:** diseño
- **Prioridad:**

---

## CONTEXTO HISTÓRICO DE LOS CLUBES

### N.° 139 — Rendimiento de las temporadas anteriores

- **N.° y pantalla:** 139 — Bolsa de trabajo,
  contratación y comienzo de temporada.
  Mecánica transversal.
- **Qué se ve:** Observación adicional sin captura
  asociada. Contexto deportivo del club durante
  la temporada actual y las anteriores.
- **Lo que dijo Leo:** «Cómo vienen los equipos esta
  y las temporadas anteriores. Eso sirve para sacar
  al United del pozo, ponele».
- **Tipo:** idea
- **Prioridad:**

---

## PARTIDOS IMPORTANTES: RESULTADO FINAL

### N.° 140 — Densidad de información del resultado

- **N.° y pantalla:** 140 — Final del clásico
  Barcelona vs. Real Madrid.
- **Qué se ve:** Ventana emergente con empate 2-2,
  evaluación táctica, acciones registradas,
  costos de instrucción, estadísticas de llegadas
  y resolución del truco.
- **Lo que dijo Leo:** «Acá tenemos el empate consolidado,
  pero a su vez hay mucha información».
- **Tipo:** diseño
- **Prioridad:**

### N.° 141 — Credibilidad de la evaluación táctica

- **N.° y pantalla:** 141 — Análisis posterior al partido.
- **Qué se ve:** Evaluación de la decisión de cerrar
  el tercer hombre, con tres acciones registradas
  y ningún gol rival asociado a ellas.
  Siete llegadas por el centro del Barcelona frente
  a once del Real Madrid. Se aclara que ejecución,
  rival y azar también influyen en el resultado.
- **Lo que dijo Leo:** «No sé si efectivamente es por eso,
  si no es por eso. Desconfío de lo que me presenta
  el juego como el factor clave de por qué no se me
  dio el resultado».
- **Tipo:** diseño
- **Prioridad:**
- **Nota de registro:** No queda demostrado que el
  cálculo del resultado sea incorrecto. El problema
  observado es la falta de credibilidad de su explicación.

---

## CIERRE DE TEMPORADA

### N.° 142 — El formato de periódico no termina de funcionar

- **N.° y pantalla:** 142 — Cierre de temporada.
  Resumen final del año.
- **Qué se ve:** Portada tipo periódico o revista,
  denominada Desde el banco, con titular grande,
  balance de campaña, métricas y bloques de análisis.
- **Lo que dijo Leo:** «Está bueno el tema del periódico
  y demás, pero no se siente como un periódico».
- **Tipo:** diseño
- **Prioridad:**

### N.° 143 — Imagen principal incongruente con el club

- **N.° y pantalla:** 143 — Imagen principal del
  resumen anual.
- **Qué se ve:** Grupo numeroso de futbolistas vestidos
  de negro, parados en una cancha pequeña con
  ambientación de barrio. Ilustra el cierre de
  temporada del Barcelona.
- **Lo que dijo Leo:** «Acordate que estamos en Barcelona.
  Mirá lo que son esos 22 hombres parados de negro
  en una canchita de barrio. ¿Qué es eso?
  O sea, ¿te parece congruente? Yo creo que no».
- **Tipo:** diseño
- **Prioridad:**

### N.° 144 — Identidad visual del ecosistema mediático

- **N.° y pantalla:** 144 — Presentación del balance anual.
- **Qué se ve:** Resumen con estética editorial genérica,
  sin una identidad clara asociada al entorno
  mediático o institucional del Barcelona.
- **Lo que dijo Leo:** «Habría que buscar la forma de
  tener todas las modificaciones, perdón, todos los
  premios, darle a entender el, no sé, por ejemplo
  Barcelona marca es muy común. O Le Cop.
  No, marca es del Real Madrid. No me acuerdo cuál
  es la del Barcelona, el periódico. No sé, tal
  chiringuito de jugones también. Buscar una forma
  que parezca eso, pero a su vez no eso, por un tema
  de copyright».
- **Tipo:** idea
- **Prioridad:**
- **Nota de registro:** Las referencias a medios son
  ejemplos aportados durante el playtest, no referencias
  verificadas. No se ha realizado una evaluación legal.

### N.° 145 — Expectativa, puntajes y sensación de realidad

- **N.° y pantalla:** 145 — Resumen y balance del año.
- **Qué se ve:** Cierre con estadísticas de campaña,
  posición final, oportunidades otorgadas a jóvenes,
  resultados del clásico, arcos en cero, cumplimiento
  del compromiso, principios aprendidos y botón
  Cerrar la temporada.
- **Lo que dijo Leo:** «¿Qué más? No sé, dame expectativa,
  dame puntajes, algo real. No sé, mientras sea
  informativa, capaz que no tiene que ser un periódico.
  Tiene que ser algo oficial, capaz que alguna
  comunicación del club. Bueno, en fin».
- **Tipo:** idea
- **Prioridad:**

---

# BUGS Y FALLOS FUNCIONALES REGISTRADOS

Este apartado agrupa entradas existentes para facilitar
su localización. No constituye una nueva numeración.

## BUG-01 — Interrupción prematura del dictado

Entradas relacionadas: 039 y 040.

Dispositivo: iPad.

Pasos reportados:

1. Llegar a la última pregunta de la entrevista.
2. Pulsar Dictar.
3. Autorizar el micrófono.
4. Comenzar a hablar.
5. Dejar de hablar aproximadamente dos segundos.
6. Intentar continuar o volver a pulsar Dictar.

Resultado observado:

- La transcripción se detiene prematuramente.
- Volver a pulsar Dictar no permite reactivarlo.

Comportamiento esperado según el feedback:

- El jugador debe poder completar su discurso.
- Debe poder reanudar el dictado.

Estado: reportado durante el playtest.
Causa técnica: no investigada.
Prioridad:

## BUG-02 — Micrófono activo sin transcripción

Entradas relacionadas: 068, 069, 070 y 071.

Dispositivo: iPad.

Pasos reportados:

1. Llegar a la presentación inicial del plantel.
2. Pulsar Dictar.
3. Hablar al micrófono.

Resultado observado:

- El iPad indica uso del micrófono.
- El texto no aparece en el campo de presentación.
- El jugador no sabe si está grabando correctamente.

Alternativa funcional comprobada:

- Pulsar el campo de texto.
- Abrir el teclado nativo del iPad.
- Utilizar el micrófono del teclado.
- El discurso se transcribe correctamente.

Estado: reportado durante el playtest.
Causa técnica: no investigada.
Relación con BUG-01: posible, no confirmada.
Prioridad:

## BUG-03 — Posiciones incorrectas de futbolistas reales

Entradas relacionadas: 082 y 083.

Caso reportado:

- Club: Peñarol.
- Futbolista: Abel Hernández.
- Posición observada: extremo izquierdo.
- Posición esperada según el playtester: delantero centro.

Consecuencia:

- Ruptura de la inmersión.
- Pérdida de credibilidad de la base de datos.

Estado: reportado en una partida anterior.
Captura específica del fallo: no disponible en este registro.
Causa técnica: no investigada.
Prioridad:

---

# FORTALEZAS IDENTIFICADAS DURANTE EL PLAYTEST

## 1. Composición visual del menú principal

La imagen inicial transmite ambiente futbolístico,
césped, cancha e identidad deportiva.

Entradas relacionadas: 002 y 003.

## 2. Fantasía de construir una carrera

La bolsa de trabajo, las ofertas y el club soñado
constituyen una base interesante para desarrollar
una trayectoria como entrenador.

Entradas relacionadas: 017, 019 y 021.

## 3. Comunicación mediante palabras propias

La posibilidad de expresarse, dictar y recibir una
evaluación aporta personalidad a la experiencia.

Entradas relacionadas: 072 y 076.

## 4. Simulación dinámica de la competición

La evolución de los resultados y la clasificación
permite comprobar cómo se capitaliza la preparación.

Entradas relacionadas: 095, 096 y 102.

## 5. Los problemas tácticos

Los 110 problemas permiten enseñar conceptos del
fútbol real y reforzar la fantasía de ser entrenador.

Entradas relacionadas: 103 y 110.

## 6. Eventos narrativos

Las provocaciones, momentos de tensión y decisiones
humanas durante los partidos son interesantes como
concepto inicial.

Entrada relacionada: 119.

## 7. Partidos importantes

El clásico y otros encuentros destacados representan
una oportunidad para profundizar en la preparación,
la rivalidad y la intervención táctica.

Entrada relacionada: 124.

## 8. Resumen del modelo de juego

El apartado La idea que entrenamos funciona como
recordatorio del modelo previamente definido.

Entrada relacionada: 086.

---

# PRINCIPIOS DE DISEÑO EXTRAÍDOS DEL FEEDBACK

Este apartado sintetiza las observaciones del playtester.
No representa nuevas mecánicas aprobadas ni especificaciones
técnicas definitivas.

## Fantasía del jugador

El jugador debe sentirse entrenador de fútbol,
no una persona que rellena formularios sobre fútbol.

## Profundidad accesible

Mantener conceptos futbolísticos reales sin exigir
conocimientos profesionales para empezar a jugar.

La profundidad no debe confundirse con complejidad
innecesaria en la interfaz.

## Experiencia guiada

Introducir información en el momento en que resulta
útil y necesaria para el jugador.

Evitar mostrar simultáneamente todas las posibilidades
del videojuego.

## Decisiones significativas

El jugador debe comprender qué puede ganar,
qué puede perder y qué riesgo está aceptando.

## Credibilidad futbolística

La información, los posicionamientos, los movimientos
y las consecuencias deben resultar coherentes.

Una buena decisión no tiene por qué garantizar
una victoria, pero el jugador necesita comprender
qué ocurrió.

## Identidad de los clubes

Dirigir al Barcelona no debe sentirse igual que dirigir
al Palmeiras, Niza, Peñarol o Manchester United.

Cada institución tiene una historia, filosofía,
presión, expectativas y contexto deportivo.

## Recompensa emocional

Los logros deben generar satisfacción, tensión,
expectativa y sorpresa, además de consecuencias
numéricas.

## Mantener la naturaleza express

No convertir el videojuego en un sistema exhaustivo
de gestión humana.

La profundidad debe concentrarse principalmente
en las decisiones deportivas y futbolísticas.

## Comunicación abierta

Hablar con palabras propias es un punto fuerte
del producto.

La experiencia debe permitir que el jugador pruebe
esta modalidad y comprenda cómo se evalúa.

## Aprendizaje futbolístico

Los conceptos aprendidos en el videojuego deberían
poder reconocerse y comprenderse posteriormente
en situaciones de fútbol real.

---

# ALCANCE Y LIMITACIONES DEL REGISTRO

- Se registran 145 observaciones consecutivas.
- Se analizaron 35 capturas aportadas durante la sesión.
- Algunos comentarios corresponden a experiencias
  directas de juego no verificables mediante imágenes.
- El audio y las animaciones se evalúan según
  las observaciones del playtester.
- No se inspeccionó el código fuente.
- No se verificaron los cálculos del motor de simulación.
- No se establecieron causas técnicas de los bugs.
- No se realizaron cambios en el repositorio.
- No se verificaron externamente las referencias
  históricas, deportivas o legales mencionadas.
- Las prioridades individuales permanecen en blanco.
- No se evaluó la experiencia mediante usuarios externos.
- Las entradas incluyen transcripciones con ajustes
  menores de puntuación y eliminación de algunas
  repeticiones propias del lenguaje oral.

---

# ESTADO DEL PLAYTEST

Fecha: 1 de diciembre de 2026.

Recorrido completado:

- Menú principal.
- Creación del entrenador.
- Bolsa de trabajo.
- Club soñado.
- Entrevista laboral.
- Propuesta táctica.
- Firma del contrato.
- Presentación al plantel.
- Pretemporada.
- Gestión del once titular.
- Plan de juego.
- Simulación de temporada.
- Problemas tácticos.
- Mitad de temporada.
- Eventos narrativos.
- Previa del clásico.
- Análisis del rival.
- Mecánica del truco.
- Plan del partido importante.
- Simulación del clásico.
- Resultado final.
- Cierre de la primera temporada.

Total de entradas registradas: 145.

FIN DEL REGISTRO DE PLAYTEST.
