# Plan B · Lista para revisión

En Plan de juego, elegí una columna y tocá un rival. Los signos se calculan con ventaja y los umbrales de lecturaFoco. Los tres duelos se mantienen. Se agregaron en español nueve propuestas de práctica con consigna, cobertura y criterio de éxito. Los otros idiomas conservan las descripciones del juego. No se registran mediciones de la práctica. Referencia para la cobertura al presionar [FIFA Training Centre](https://www.fifatrainingcentre.com/en/practice/training-perspectives/on-the-training-ground-with/roger-schmidt/on-the-training-ground-with-roger-schmidt-part-4.php).

Para Claude. Revisar la promesa de reducir la desventaja a la mitad de v14b y v37. El aporte de fase en momentos.js pesa 0,035 y beneficioFoco aplica 0,07 a la mitad del déficit. Hay otro cálculo de construcción en oficio.js. En la presentación B se indica a cuántos rivales apunta el trabajo sin prometer porcentajes. Para sumar transiciones y pelota parada como focos anuales harían falta nuevos cálculos por rival y efectos en el motor.

Verificados los tres focos, la consulta por rival, la apertura del modelo y la salida a temporada en PSG Sub-19, Peñarol y Rampla. Nueve verificadores OK. Dispositivos simulados.

# Uso del plantel y plan · Lista para revisión

En la prueba local elegí Plan de juego. En el plantel, al seleccionar un jugador se ocultan el sistema y el avance hasta cancelar o confirmar. En el plan se pueden comparar los tres focos según cuántos rivales tienen ventaja. El duelo puntual se consulta en Comparar rivales. La elección y sus efectos son los originales. Pendiente el tratamiento de arte.

Probado en Chrome a 390 × 844, 768 × 1024 y 1024 × 768. PSG Sub-19, Peñarol y Rampla pasaron a temporada. Se probaron cambios y cancelación en Peñarol, Real Madrid y Rampla. Nueve verificadores OK.

# Plantel A · Lista para revisión

Reemplaza la mesa anterior. En la [prueba local](revision/clubes.html) elegí Paris Saint-Germain, Sub-19, Pretemporada · Plantel. Probá Loïc Girard por Bastien Lefèvre en cualquier orden. La pantalla principal usa el predio y el relevo filtra por encaje y disponibilidad. Confirmar llama al cambio original. Cancelar descarta la selección local. Fichas y detalles abre los controles originales. La presentación del vestuario queda en el desplegable de la sede.

Los uniformes son interpretaciones con los colores y el escudo del juego. Se usan predios por nivel cuando falta la imagen propia. El campo gira en celular. Sin cambios en simulación, guardado ni archivos de caché.

Se verificaron 178 aperturas (89 clubes, Primera y Sub-19), cinco formaciones en cuatro anchos con Peñarol, Real Madrid y Rampla, 44 vistas del recorrido con PSG y Peñarol, y los nueve verificadores. Chrome simulado, pendiente prueba en hardware táctil.

# Plantel sobre la mesa · Lista para revisión

En la prueba local, elegir Paris Saint-Germain, Sub-19 y Pretemporada · Plantel. La lista de suplentes usa el papel del cuaderno táctico y el once conserva los controles originales. El puntero mueve el predio, el papel y la pizarra a distinta profundidad. Pasar por un suplente anticipa sus puestos según encaje y disponibilidad. Tocar o hacer clic fija la selección con el sistema del juego. Con movimiento reducido se conserva la indicación de puestos.

Sin recursos nuevos. Se verificó la carga en 89 clubes en Primera y Sub-19 y el cambio efectivo en Peñarol, Real Madrid y Rampla. Nueve verificadores OK. Tamaños simulados en Chrome. Pendiente iPad físico.

# De la charla al once · Lista para revisión

En [la prueba local](revision/clubes.html) elegí Después de la charla, Conferencia o Pretemporada · Plantel. La partida real queda intacta. Si el juego saltea prensa, se abre el plantel.

La sala cambia por nivel. Reutiliza tres fondos existentes con luz, movimiento por puntero y monitor en primer plano en la conferencia grande. Los personajes del fondo siguen fijos. El predio aparece detrás de la cancha y el banco se abre al entrar. La reseña del club queda en el nombre de la sede. Se conservan los controles originales y la opción de apagar el escenario.

En Chrome se comprobaron 89 clubes en Primera y Sub-19, con 178 planteles, 67 conferencias y 34 decisiones de acceso de prensa. Se probaron cambios efectivos y salida al plan con Peñarol, Real Madrid y Rampla en tres tamaños simulados. Pasaron los nueve verificadores. El recorrido automático incluye el plantel. Sin recursos nuevos de caché. Sigue pendiente la pantalla de plan y la prueba en dispositivos físicos.

# Decisiones en la pizarra y firma · Lista para revisión

Abrir el [selector local](revision/clubes.html) generado por `node herramientas/probar-clubes.js`. Elegir Idea táctica, Firma u Oferta. Tanda local sobre 71.0.1.

La carpeta lleva el club y la categoría grabados. La pelota parada acerca el área y mantiene las mismas carreras contra las tres formas de defender. Las zonas quedan rayadas y las marcas individuales se unen con trazos. Se probaron también 60 vistas de Peñarol, Rampla y Defensor en Primera y Sub-19.

- La oferta y el contrato se dibujan en grafito y se pintan por pasadas sobre su soporte. El efecto de la firma espera el cierre de la deliberación. Con movimiento reducido aparece el documento terminado.
- Se mantienen los directivos ficticios. La primera pregunta de los clubes sin guion individual usa la sede y el perfil del club. Los cuatro perfiles son protagonista, intenso, pragmático y cantera. Se reutilizan las sedes ya disponibles y las salas por nivel. No se generaron retratos de personas reales ni nuevas sedes.
- En la carrera rápida, tocar un momento reemplaza la fila de estilos por sus consignas. Se usan los controles originales de v14 y el encaje real de la directiva. Tocar Estilos devuelve la vista general. La guía avanzada sigue disponible. El resumen de riesgos de una combinación propia muestra la primera tensión de coordinación detectada por el motor.
- Pelota parada permite ensayar primer palo, segundo palo, corto y libre lateral, o defender en zona, al hombre o en mixta. Las explicaciones salen de SOLUCIONES_PARADA. Tras la aceptación se recuerda el último ensayo de cada lado en memoria para esa carrera, club y categoría. Si coincide con una opción del banco, se identifica como ensayada al explorarla. No modifica el azar ni fuerza el resultado. No se incorpora al guardado. Para persistirlo entre sesiones haría falta integrarlo en el modelo del juego.
- Referencias revisadas en el proyecto: notas tácticas de Sistema_Tactico_Carrera_DT.xlsx, PLAYTEST 045, 046 y 110, TACTICA-COMO-JUEGO, zonas.js, v14, v23b, v43 y v65. No se tuvo acceso al historial completo de Claude.
- Pruebas: los nueve verificadores y 979 vistas de Primera en los 89 clubes. `node herramientas/probar-tactica.js` prueba las cuatro decisiones y las siete jugadas hasta la firma en tres tamaños. En un problema compatible de prueba se comprobó la etiqueta de ensayo al explorar la orden del banco.


---

# v71.0.1 · Entrada normal en 2.5D

El enlace principal abre el escenario por defecto. Se respeta el modo clásico elegido en Ajustes. El recorrido automatizado parte sin parámetros y comprueba el túnel. Las opciones ?escenario=0 y ?escenario=1 siguen disponibles para comparar.

# v71.0.0 · Entrada y creación del DT

El vestuario acompaña el retrato y los recuerdos. El estadio elegido se ve detrás de la libreta y el resumen. Se conserva el interruptor en Ajustes y el acceso con ?escenario=1. Se actualizó la caché y la compatibilidad de guardados para v71. Se probaron los seis pasos hasta ofertas en seis tamaños, con vuelta atrás y controles originales. Las indicaciones de renovación de la v70 de las notas anteriores ya están resueltas.

---

# Directivas y estadios · Lista para revisión

Cuatro dirigentes ficticios exclusivos para Boca, River, Barcelona y Peñarol. Se suman a la mesa propia del Real Madrid y al directivo de traje y anteojos de Nacional, también empleado en otros clubes. Los seis tienen rostros distintos entre sí. Se mantienen los nombres de ficción del juego y se comparten los asesores. En español los seis tienen preguntas propias según la categoría. Las decisiones y consecuencias siguen en los botones originales.

La ventana de Peñarol ahora usa el Campeón del Siglo del catálogo. La prueba revisa la imagen del estadio de Primera en los despachos con ventanal y sede propia. Madrid mantiene la sala del Bernabéu pintada. Los despachos de menor nivel y los clubes sin vista individual siguen usando escenarios por tamaño.

Para publicar, actualizar la versión del caché en la integración. Las cuatro hojas directiva-*.webp se incluyen en chica y grande, con precarga de las chicas. Para probar localmente abrir [el selector](revision/clubes.html) y elegir Entrevista.

---

# Todos los clubes · Lista para revisión

El selector de prueba permite elegir cualquiera de los 89 clubes, la división y la pantalla inicial. Generar con `node herramientas/probar-clubes.js` y abrir [Probar clubes](revision/clubes.html). Usar «Cambiar club» para repetir. Trabaja sobre una copia local de index con los recursos reales, datos efímeros y sin registrar el servicio de caché. No forma parte del menú publicado. Regenerar al actualizar el juego.

Portada común, selección de club, oferta, entrevista, idea táctica, firma y primera charla. En el juego se mantiene el interruptor Escenario 2.5D. Para comprobar el vivo y el banco está la [galería filtrable](revision/muestra-88/recorrido.html), generada con `node herramientas/recorrido-escenario.js --trabajos=3`. Incluye Primera de todos los clubes y una muestra de formativas. El control automático abre las cuatro categorías.

Además de los seis predios anteriores, se usan las vistas de campo disponibles de Al Hilal, Al Nassr, Flamengo, Inter Miami, Juventus y LA Galaxy. Se mantienen los fondos por nivel para las demás charlas, incluso donde la ilustración de la academia era aérea o mostraba el acceso. No se generaron imágenes nuevas. El grupo y el DT se comparten, los datos y colores proceden del club. El control verifica el encuadre lateral, los escudos de oferta y firma y las rutas de los predios propios.

Al integrar, renovar la versión de caché de la v70. Sin cambios en la lógica de decisiones o simulación.

---

# Primera charla a la altura de los jugadores · Lista para revisión

18 de diciembre de 2026 · Activar Escenario 2.5D en Ajustes o con `?escenario=1`.

La cámara se mete a un costado de la ronda. Se ve una parte del plantel en distintos planos. El DT gesticula según el tono y escucha la réplica del capitán. Hay seis poses del técnico y dos dibujos del grupo. Los jugadores ficticios representan al plantel. La ropa toma los colores del club y el fondo depende del predio. El encuadre es compartido por los 89 clubes.

La oferta y la entrevista usan el despacho. La firma se hace sobre el contrato. En formativas se ajustaron la cancha, el alambrado y el marcador y se quitaron las bengalas. Cambios de presentación sin modificar el plantel, la simulación ni el guardado.

Pasaron los nueve verificadores, cinco pruebas sin red y seis comparaciones de resultados con y sin el interruptor en tablet y celular. El recorrido automático completó 3382 vistas de 89 clubes en Primera, Sub-19, Quinta y Séptima sin incidencias. Ver 245 capturas en la [galería local](revision/muestra-88/recorrido.html). Al publicar, renovar la versión del caché para que llegue el arte nuevo a quienes ya tienen la v70.

---

# Escenario 2.5D · Todos los clubes · Lista para revisión

Entrega sobre la v70 publicada. La versión queda en manos de Claude al integrar. Activar en Ajustes → Escenario 2.5D o con `?escenario=1`. Para comparar se puede usar `?escenario=0`. El trabajo está limitado a presentación, recursos, caché y pruebas. No se modificaron los archivos vNN, el guardado, los criterios de respuesta ni la simulación.

## Alcance

El catálogo inicial tiene 88 clubes. El juego suma el Real Betis al arrancar, por lo que se cubren **89 clubes** en diez países. Primera, Sub-19, Quinta y Séptima comparten los mismos recursos visuales con rotulación y ocupación adaptadas. Se conserva el nivel histórico del club cuando existe. Los niveles 1 y 2 usan los espacios chicos, el 3 los medianos y el 4 y el 5 los grandes.

- **Portada y creación** conservan el túnel y el vestuario. La selección de club muestra el estadio del catálogo también al previsualizar clubes sin una ilustración exclusiva.
- **Oferta, entrevista y firma** toman la identidad del club que ofrece el contrato, aunque el DT siga en otro. Tres tipos de despacho, insignia sobre la mesa, escudo en la carpeta y el contrato, directivos ficticios y los objetos de respuesta. Madrid conserva su sala propia.
- **Idea táctica** mantiene la mirada, el cuaderno y la cancha. Las fichas propias llevan los colores del club y la tiza dorada identifica la acción. El ajuste manual se sigue abriendo con los controles del juego.
- **Primer entrenamiento** conserva la herradura, los chalecos y la atención por sectores. Cada prenda se tiñe al entrar. Se usan las sedes conocidas del juego. Donde no hay un nombre de predio cargado se lee «Predio de» y el club. Los futbolistas de la ronda son figuras ficticias y reutilizables.
- **Vivo y problemas tácticos** usan la sede del local aunque el usuario sea visitante. El volumen de público, las banderas y los trapos se ajustan al club y la categoría. El ayudante acompaña al DT en los viajes. Hay tres ayudantes con cuatro dibujos cada uno. Se respetan las opciones de jugar sin banco y sin ayudante.
- **Boca, River, Real Madrid, Barcelona, Peñarol y Nacional** tienen predio, cancha y elementos de tribuna propios. Se reaprovechan las vistas de estadio ya disponibles para otros equipos. Las restantes son composiciones por tamaño, sin pretensión de reproducir la arquitectura real de todas las sedes. Las selecciones nacionales quedan fuera de esta entrega.

## Revisión

Desde la raíz, con Playwright y Chrome disponibles, ejecutar `node herramientas/recorrido-escenario.js --trabajos=3`. Para un caso puntual, `node herramientas/recorrido-escenario.js --club="Rampla Juniors" --div=3,2`. El informe y la galería filtrable se generan en `assets/escenario/revision/muestra-88/recorrido.json` y `recorrido.html`. La carpeta de revisión se mantiene local para no distribuir las capturas con el juego.

El recorrido usa perfiles aislados y estados de prueba con semilla. Abre la portada y la selección del club una vez por equipo, recorre las demás escenas por categoría y abre el vivo y el banco de local y visitante. Verifica identidad, presencia de los lienzos y controles, sede, escudos, instancia de la escena y errores del navegador. No simula 356 carreras completas.

Pasaron las 3.382 comprobaciones en 356 recorridos, sin incidencias de consola. Se generaron 245 capturas de las 25 combinaciones de país y tamaño de club que existen en el catálogo, junto con muestras de formativas y visitas. Pasaron los nueve verificadores del proyecto.

Se probaron aparte la entrevista, el primer encuentro con cambio de capitán y la decisión en el banco, comparando resultados con el interruptor encendido y apagado. Se comprobó también el ingreso sin conexión luego de instalar el caché para Betis, Peñarol, Rampla, Madrid y PSG. Pruebas en Chromium, con tablet y celular emulados. Queda pendiente validar rendimiento en un iPad físico.

## Integración

Los nuevos archivos son la máscara de ropa, los dos ayudantes, las dos figuras de oficina en dos tamaños, el escudo del Betis y el recorrido reproducible. Los recursos de menor resolución se guardan para uso sin conexión. Cuando no se haya descargado la versión de escritorio se sirve la lámina chica del mismo dibujo. El origen del escudo y el único pedido nuevo de ilustración quedan anotados en PROMPTS.md. No hacen falta ganchos nuevos de lógica.

---

# v70 · Peñarol en la Ciudad Deportiva · Publicada

17 de diciembre de 2026 · Primer encuentro del plantel principal con Escenario 2.5D activo.

Se reemplaza el plano de Los Aromos por una interpretación de la [Ciudad Deportiva Néstor «Tito» Gonçalves](https://www.montevideo.com.uy/Deportes/El-plantel-de-Penarol-entreno-por-primera-vez-en-la-flamante-ciudad-deportiva-uc855436). El talud y las gradas del Campeón del Siglo quedan detrás del técnico. La cámara mira entre los hombros de los futbolistas. La ronda se abre en herradura para que nadie quede a espaldas del DT. La cantidad sigue al plantel, con un mínimo visual de 12 y un máximo de 28. En la prueba de 20 futbolistas hay 8 con chalecos amarillos y 12 con la ropa negra de práctica. Los dibujos son ficticios y algunos se reutilizan.

El técnico dispone de 16 dibujos completos. Barre los tres sectores con la mirada. La reacción llega con un breve retraso distinto en cada jugador. Se puede ensayar sin confirmar. Para comparar, entrar en «Con mis palabras» y probar «Cuando perdamos la pelota, uno presiona y otro cubre la espalda» y luego «El que no corra hoy se queda afuera». Con la primera se mantienen atentos y algunos asienten. Con la segunda algunos cruzan los brazos, bajan la cabeza o se miran. Los gestos interpretan el tono del texto. No anticipan el resultado ni modifican la confianza o la evaluación.

Se conserva la ruta interna `assets/escenario/aromos/`. El caché de la escena usa `ciudad.webp`, `chalecos.webp`, `giro.webp`, `dt.webp`, `lado.webp` y `espalda.webp` (2,57 MB en total). Se retiran del precargado el fondo de Los Aromos y las vistas de frente. No hace falta un gancho adicional. Los otros clubes, las formativas y el modo clásico conservan la presentación anterior.

### Pruebas

Se compararon modo libre y Express, elección de capitán y vuelta al juego con la escena encendida y apagada. Se verificaron el movimiento reducido, la carga sin conexión y el aislamiento de las formativas de Peñarol, Nacional y Real Madrid. Pruebas en Chromium con ratón y toque emulado en 1024 × 768, 768 × 1024 y 390 × 844, más vista de escritorio en 1440 × 810. Pasaron los nueve verificadores del repositorio. Falta probar el rendimiento en un iPad físico.

---

# v70 · Los Aromos · Versión anterior

17 de diciembre de 2026 · Primer entrenamiento de Peñarol, con Escenario 2.5D activo.

El plano A abre en la cancha del complejo Washington Cataldi de Barros Blancos. La arquitectura y la indumentaria son interpretaciones artísticas. El DT ocupa el centro de la ronda. Los jugadores visten ropa negra con detalles amarillos, sin chalecos. La cantidad sigue al plantel de la partida dentro de un rango visual de 12 a 28. La prueba inicial reúne a 20. Se reutilizan algunos de los 18 modelos ficticios. Los retratos personales quedan para la elección de capitán y las fichas.

«Ensayar la charla» permite ver la secuencia sin gastar la decisión. En Express se puede elegir otra consigna. Al escribir, los jugadores reaccionan a las palabras con miradas, cambios de postura y gestos en momentos distintos. «Hablarles» confirma la elección mediante el control del juego. La cita en pantalla es un fragmento del discurso y el juego evalúa el texto completo. Los gestos no dan puntos ni anticipan una puntuación. Movimiento reducido conserva un plano quieto.

La cámara, el predio, las sombras, el técnico y los tres sectores del plantel se dibujan con profundidad independiente. Los cinco WebP de `assets/escenario/aromos/` suman 2,36 MB y están en el caché. No se necesita un gancho de lógica. Si falta una capa, se conserva la presentación anterior. La ronda es exclusiva del primer equipo de Peñarol. Formativas y otros clubes conservan sus escenas previas.

### Comprobaciones

Se probaron la charla libre y Express, la elección de otro capitán y el regreso al juego en Chromium con ratón y toque emulado. En 1024 × 768, 768 × 1024 y 390 × 844 se contrastaron los mismos recorridos con Escenario 2.5D apagado. Se comprobó la separación de Nacional, Real Madrid y formativas de Peñarol. Queda pendiente una prueba física de rendimiento en iPad.

---

# v70 · Primer encuentro y caras del plantel · Entrega previa

16 de diciembre de 2026 · Sobre v69, 9428721

[Abrir el juego con Escenario 2.5D](../../index.html?escenario=1). También se activa en Ajustes. El punto de entrada es la primera charla después de firmar. Si la partida ya pasó esa charla, los retratos se pueden ver en Plantel.

## Qué cambia

- La llegada muestra hasta tres referentes presentes en el plantel, con el capitán en primer plano si hay retrato. La vista se construye al ingresar. El predio y el ambiente conservan profundidad y sonido. Las caras pintadas son ilustraciones fijas.
- Los seis primeros jugadores son Sebastián Britos, Washington Aguerre, Germán Pezzella, Maximiliano Olivera, Abel Hernández y Javier Cabrera. «Cambiar capitán» muestra sus miniaturas si son candidatos. Al elegir, cambian la identificación y el retrato. Los jugadores que no tienen ilustración conservan el nombre y la representación normal del juego. No se les asigna una cara ajena.
- El retrato sigue al jugador por su identificador del registro de la carrera. Aparece en la ficha, el banco, la lista de titulares, la formación y la llamada de un jugador que pide irse en el cierre de mercado. La disponibilidad depende del plantel de la partida.
- La cantera tiene seis identidades ficticias reutilizables. Los futbolistas que el juego identifica como canteranos o ascendidos pasan por tres edades de la misma familia de ilustraciones. Puede repetirse una familia. Queda pendiente ampliar el catálogo individual a más jugadores y clubes.
- Se conserva el motor del discurso, la elección de capitán, el dictado, los cambios de jugadores y los pases. La versión 70 mantiene la lectura de guardados previos. La vista original sigue disponible con el interruptor apagado.

## Archivos y comprobación

Se actualizaron la presentación, las referencias de versión, el caché y su verificador. Las 24 pinturas WebP de `assets/escenario/rostros/` ocupan 1,16 MB. El caché incluye las dos escalas del predio y de la ronda, más la tanda del banco. Se retiró la dependencia del antiguo dibujo de capitán. [Referencias y consignas de pintura](PROMPTS.md).

Se revisaron ambos modos de charla y el cambio de cinta en Chromium. Los tamaños emulados fueron 1440 × 810, 1024 × 768, 768 × 1024, 390 × 844, 844 × 390 y 320 × 568. Con el interruptor encendido y apagado coincidieron los resultados de siete recorridos por Peñarol, Nacional, Rampla Juniors, Real Madrid y formativas, en tres idiomas. El dictado se probó con reconocimiento simulado. Queda pendiente probar el micrófono y el teclado en iPad físico.

En una partida aislada se comprobó el pase de Cabrera a Nacional, la salida del retrato de Peñarol, el cambio de cinta de Britos a Cabrera y las tres edades del mismo canterano. Se probaron el cambio de arquero, la llamada de mercado y la vista sin retrato. Pasaron los nueve verificadores del proyecto.

## Para Claude

El contenido de v34 queda a cargo de la capa original. La tercera frase Express anticipa una pérdida de confianza que la lectura en español puede no detectar. En portugués algunas frases usan el español de reserva. La escena muestra los efectos que devuelve el juego.

---

## Archivo de entregas anteriores

Las referencias a demos y capturas de desarrollo que siguen son locales.

# Desde el banco · Peñarol · Lista para revisión

15 de diciembre de 2026 · v68, 49ef0a5 · Entrega local para Claude, sin commit ni publicación

[Probar en el juego](../propuestas/tactica-cuatro-miradas/penarol-banco.html) · [Señal del ayudante](revision/banco-senal.jpg) · [Elegir](revision/banco-elegir.jpg) · [Ensayar](revision/banco-pc.jpg) · [Gritar](revision/banco-grito.jpg) · [Resultado](revision/banco-resultado.jpg) · [Por qué](revision/banco-por-que.jpg) · [Tablet horizontal](revision/banco-tablet.jpg) · [Tablet vertical](revision/banco-vertical.jpg) · [Celular](revision/banco-movil.jpg)

## Qué probar

La prueba abre Peñarol contra Plaza Colonia en una jornada de local con Escenario 2.5D activado. El acceso directo es local, necesita las carpetas del repositorio y guarda únicamente en memoria. Recargar reinicia la jugada. Las variantes [línea alta](../propuestas/tactica-cuatro-miradas/penarol-banco.html#2) y [progresión](../propuestas/tactica-cuatro-miradas/penarol-banco.html#18) se abren en pestañas nuevas o recargando después de cambiar de enlace.

El ayudante ficticio lleva rulos castaños cobrizos, lentes finos y campera azul petróleo. Tiene la cara afeitada. [Cuatro gestos completos](grande/ayudante-banco.webp) reemplazan la primera hoja en los dos tamaños. El lápiz amarillo guía la mirada hacia la pizarra. Se conservan el DT aprobado y el Campeón del Siglo.

1. Esperá la señal o tocá «Ver órdenes». La pizarra muestra el juego horizontal, con ataque hacia la derecha.
2. Pasá el puntero o tocá una marca para anticipar la orden. Cada alternativa se ubica cerca de su destino. Una guía une las que coinciden o taparían una ficha. En el teclado usá A, B, C y, cuando corresponda, D. Escape cancela el ensayo.
3. Repetí la marca o tocá «Gritar». El DT reacciona, las fichas se mueven y la pelota sigue el trayecto que resolvió el juego. La tribuna responde al resultado. «Seguir» retoma la fecha.
4. «Pista» abre el contexto y el texto de la orden marcada. La ayuda del principio se incluye en su primera aparición. «¿Por qué?» amplía el resultado. El icono de lista devuelve los controles originales.

## Integración

Los únicos cambios ejecutables están en `js/escenario-25d.js` y `css/escenario-25d.css`. Para la próxima publicación, agregar al caché las dos imágenes y actualizar los recursos de presentación de la forma habitual. La prueba HTML y las capturas son locales.

- `assets/escenario/chica/ayudante-banco.webp`, 840 × 840, 213 236 bytes.
- `assets/escenario/grande/ayudante-banco.webp`, 1254 × 1254, 424 944 bytes.

Se limita a problemas de liga de Peñarol como local en Primera. Para otras localías, otros clubes, el laboratorio, el interruptor apagado o un recurso que falla se conservan los controles originales. Con movimiento reducido se muestran poses fijas. La escena se pausa al ocultar la pestaña. El sonido acompaña la mezcla de v33. No se modifican la simulación, los archivos de versión, la partida ni el orden de las opciones.

## Qué necesita Claude

- En la apertura conviene exponer una clave única, el autor de la jugada, la escuela rival y las opciones ordenadas con `grito` traducible de 2 a 4 palabras. Se admite `sit.aviso` para el aviso del ayudante. Por ahora la presentación usa un vocabulario local en español y el texto del juego en los otros idiomas.
- En la resolución hacen falta la trayectoria final, el tipo de desenlace (llegada, pérdida o neutro) y una señal de cierre. Hoy se observan las posiciones de la pelota que anima el juego y la reacción distingue si la orden salió. Para señalar el problema se iluminan los dos rivales más próximos a la pelota. Un dato de zona o rivales relevantes permitiría ajustar ese foco por caso.
- Falta una acción del motor para agotar los 12 segundos y elegir la orden media. El ayudante insiste y sube la tribuna. La escena espera una decisión manual y nunca juega por el usuario. Las escuelas rivales y los automatismos del cuaderno quedan para su etapa.
- En `herramientas/laboratorio.js`, `generarForzado` reemplaza `caso` pero conserva el valor aleatorio de `favor`. Al forzar `parada|7`, `parada|8` y `parada|9` en contra, `fichasParada` devuelve `pel` indefinida y v19 no puede abrir la jugada. Para pelota parada hay que alinear `favor` con `CASOS_PARADA[it.caso][5] === 'favor'`. Lo corregí sólo en la prueba aislada. Para explorar las formaciones también usé bits altos del generador de contextos de prueba.

## Verificación local

Chromium de escritorio con ventanas de 1440 × 810, 1024 × 768, 768 × 1024, 390 × 844, 844 × 390 y 320 × 568. Falta una prueba en iPad físico. En un perfil efímero se revisaron 118 escenarios generados de ocho familias y 12 casos base, 462 órdenes en total, incluidas 72 situaciones con cuatro marcas. Se verificaron el área de toque, la separación de las marcas, el texto breve en español y que ningún ensayo ejecute la orden. En cinco jugadas completas con y sin la escena coincidieron lectura, ejecución, índice de orden, multiplicador, semilla y cuaderno. Se verificaron además visitante, Rampla, teclado, ayuda en portugués e inglés, movimiento reducido, regreso a la fecha y la idea táctica de v68. Pasaron los nueve verificadores de herramientas.

---

# Idea táctica · La mirada y el cuaderno · Publicada en v68

14 de diciembre de 2026 · Sobre v67 · Cambios locales, sin commit ni publicación

[Abrir Peñarol en el juego](../propuestas/tactica-cuatro-miradas/penarol-en-el-juego.html) · [Vista del DT](revision/idea-mirada-pc.jpg) · [Cuaderno](revision/idea-apunte-pc.jpg) · [Tablet horizontal](revision/idea-mirada-tablet.jpg) · [Tablet vertical](revision/idea-apunte-vertical.jpg) · [Celular](revision/idea-mirada-movil.jpg)

El acceso directo local abre la pantalla de idea táctica con una candidatura de Peñarol y almacenamiento en memoria. La partida de prueba se reinicia al recargar. El archivo necesita que se conserve la estructura de carpetas del repositorio. En el juego normal se accede desde la entrevista, con carrera rápida y Escenario 2.5D.

Leo eligió el retrato de la propuesta 02 y el trazo de la 03. La voz del técnico usa Newsreader, de 19 a 35 px en escritorio, con un margen más chico en el papel. Las acciones usan Barlow local, espaciada, en marfil y oro. Se conserva la tipografía del resto del juego. El rostro permanece pintado y fijo. Las fichas, ayudas, pases y movimientos del rival se animan en el campo horizontal.

## Probar las decisiones

- Pasar el puntero sobre los cuatro estilos anticipa la jugada sin elegir. Tocar un estilo o pulsar Enter lo elige. La línea dorada se conserva bajo el elegido al comparar. El primer dibujo es un ejemplo. Sólo se puede confirmar tras elegir.
- Posesión usa 4-3-3 y el tercer hombre. Presión alta y Bloque medio usan 4-2-3-1. Contra usa 4-4-2 y la carrera al espacio. Todos los clubes usan las mismas dos pinturas, con el escudo de la oferta y el encaje real en Riesgos. La temperatura de luz sugiere la recepción del club.
- Se puede fijar cualquiera de los cuatro momentos y comparar entre estilos. Tocar la cancha pausa o reanuda. La flecha circular repite. Abrir el cuaderno cambia de soporte y mantiene la jugada. Con movimiento reducido se ven fotogramas fijos y se puede avanzar por pasos.
- El triángulo abre los riesgos, los deslizadores llevan al ajuste manual y Confirmar presenta la elección original de v65. Las secuencias son ilustraciones. El detalle de las fases se apoya en las posiciones del modelo de juego. Nada se guarda al explorar el dibujo.

## Para integrar

Cambian `js/escenario-25d.js` y `css/escenario-25d.css`, además de este directorio. No se modificaron el motor, v65, HTML del juego ni el service worker. Cuando se publique, sumar al caché las cuatro imágenes y tres fuentes de abajo. Conservar las dos licencias junto a las fuentes.

```
assets/escenario/chica/idea-mirada.webp
assets/escenario/chica/idea-cuaderno.webp
assets/escenario/grande/idea-mirada.webp
assets/escenario/grande/idea-cuaderno.webp
assets/escenario/letras/Barlow-Regular.ttf
assets/escenario/letras/Barlow-Medium.ttf
assets/escenario/letras/newsreader.ttf
```

Las licencias son `assets/escenario/letras/OFL.txt` y `OFL-newsreader.txt`. La tanda anterior de sala de análisis, DT suelto, plantel, pizarra y sala está descartada y queda fuera de la carga y de la publicación. Las pruebas en `_taller`, el directorio de propuestas y las capturas son locales.

Verificaciones realizadas en Chromium con perfiles efímeros. Se compararon los resultados y la semilla de la carrera con el interruptor apagado y encendido, entrevistas, ajuste manual, los 16 cruces entre estilos y fases, teclado, toque, sonido desactivado, movimiento reducido y el cambio entre ambas vistas. Se revisaron ocho tamaños, incluidas las dos orientaciones de tablet. No se probó en un iPad físico. Pasaron los nueve verificadores de herramientas.

El cuaderno aquí es la vista de la jugada. La colección de aprendizajes de carrera sigue pendiente.

## Pedido de datos original · antecedente de la prueba del banco

Para esta pantalla no se requiere ningún gancho nuevo. Para los problemas del partido en el Campeón del Siglo propongo que el motor exponga los siguientes datos de solo lectura. Evitemos resolver dos veces, volver a ordenar las opciones o repetir el sorteo.

- Al abrir, una clave estable de instancia, club, rival, localía, escuela rival, quién planteó el problema, principio y si es la primera vez. Incluir la situación ya elegida con `rel`, `pista`, `mi`, `el` y `pel`, y las tres órdenes **en el orden de los botones** de `opsDe(sit,c)`. Cada una necesita `k`, `grito` traducible de 2 a 4 palabras, `mv`, `b` y `pq`. Si dos órdenes comparten destino, ayuda un punto alternativo por orden.
- Al resolver, publicar la misma clave, `k`, `lectura`, `sale`, ejecutor, recorrido final efectivo de la pelota, resultado visual de la jugada, devolución breve y `recien` si nace un automatismo. En v16 la trayectoria desviada al rival vive dentro de `elegirSituacion`. Sería útil recibirla ya resuelta. Al cerrar, una señal de fin con la misma clave para desmontar la escena.
- Confirmar qué acción nativa delegar para agotar los 12 segundos y para el automatismo. El motor debe decidir la orden, el conteo del cuaderno, el tiempo en pausa y la consecuencia. La presentación solo dibuja. Las funciones actuales y los botones originales alcanzan para las decisiones manuales.

La idea táctica se publicó en v68. La entrega actual del banco figura al principio de esta nota.

---

# Pantalla 2 · Creación del DT · Lista para revisión

14 de diciembre de 2026 · [Probar con Escenario 2.5D](http://127.0.0.1:8777/?escenario=1) · [Comparar con el modo clásico](http://127.0.0.1:8777/?escenario=0)

Entrá en **Nueva carrera**. Escribí tu apellido y mirá la placa del casillero. Mové el puntero sobre las edades o usá las flechas para ver el retrato y cómo te reciben antes de elegir. El toque o clic confirma la opción. Si elegís un club y explorás otros, al salir con el puntero vuelve tu elección. El cuaderno registra la duración. En la ficha final, **Por qué te reciben así** despliega las explicaciones completas.

## Capturas del juego

| Vista | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Escritorio | [Nombre](revision/inicio-pc-0.jpg) | [Edad](revision/inicio-pc-1.jpg) | [Pasado](revision/inicio-pc-2.jpg) | [Club soñado](revision/inicio-pc-3.jpg) | [Duración](revision/inicio-pc-4.jpg) | [Ficha](revision/inicio-pc-5.jpg) |
| iPad 1024 × 768 | [Nombre](revision/inicio-ipad-0.jpg) | [Edad](revision/inicio-ipad-1.jpg) | [Pasado](revision/inicio-ipad-2.jpg) | [Club soñado](revision/inicio-ipad-3.jpg) | [Duración](revision/inicio-ipad-4.jpg) | [Ficha](revision/inicio-ipad-5.jpg) |
| iPad 768 × 1024 | [Nombre](revision/inicio-vertical-0.jpg) | [Edad](revision/inicio-vertical-1.jpg) | [Pasado](revision/inicio-vertical-2.jpg) | [Club soñado](revision/inicio-vertical-3.jpg) | [Duración](revision/inicio-vertical-4.jpg) | [Ficha](revision/inicio-vertical-5.jpg) |
| Celular 390 × 844 | [Nombre](revision/inicio-celular-0.jpg) | [Edad](revision/inicio-celular-1.jpg) | [Pasado](revision/inicio-celular-2.jpg) | [Club soñado](revision/inicio-celular-3.jpg) | [Duración](revision/inicio-celular-4.jpg) | [Ficha](revision/inicio-celular-5.jpg) |
| Celular apaisado | [Nombre](revision/inicio-apaisado-0.jpg) | [Edad](revision/inicio-apaisado-1.jpg) | [Pasado](revision/inicio-apaisado-2.jpg) | [Club soñado](revision/inicio-apaisado-3.jpg) | [Duración](revision/inicio-apaisado-4.jpg) | [Ficha](revision/inicio-apaisado-5.jpg) |
| 320 × 568, sin movimiento | [Nombre](revision/inicio-mini-0.jpg) | [Edad](revision/inicio-mini-1.jpg) | [Pasado](revision/inicio-mini-2.jpg) | [Club soñado](revision/inicio-mini-3.jpg) | [Duración](revision/inicio-mini-4.jpg) | [Ficha](revision/inicio-mini-5.jpg) |

[38 años](revision/dt-medio.jpg) · [48 años](revision/dt-maduro.jpg) · [58 años](revision/dt-veterano.jpg) · [Profesional](revision/dt-profesional.jpg) · [Barrio](revision/dt-barrio.jpg) · [Peñarol](revision/dt-penarol.jpg) · [Diez temporadas](revision/dt-larga.jpg) · [Ficha de ejemplo](revision/dt-ficha.jpg).

## Alcance

- Una sola escena a través de las cinco preguntas y la ficha incluidas en v32. Se mantienen las cuatro edades iniciales de v66, con 29, 38, 48 y 58 años. La hoja de referencia también tiene 23 años, todavía sin un rango de juego asociado. El nuevo arte se usa solo en la creación.
- El vestuario tiene profundidad, ventana con lluvia, vapor del mate, destellos en el metal y una placa cuyo texto sigue al input. Se cargan las cuatro edades juntas a resolución constante. Las ilustraciones completas de recuerdos y retratos se funden al cambiar de opción. Las marcas, el dibujo en el cuaderno y los números se componen en tiempo real.
- Se reutilizan los estadios que ya tiene el juego. Para los clubes sin arte propio se elige una cancha compartida según su nivel y se muestra el país. Los escudos salen del catálogo del juego. Se mantiene el comportamiento de respaldo de v66 ante escudos ausentes.
- La mezcla combina la grabación existente de v33 y sonidos originales de puerta, lluvia, hojas, lapicera y broche. Los controles de ambiente y efectos siguen siendo los del juego. Hay un control de audio en la esquina superior derecha. Se pausan animación y ambiente al ocultar la pestaña. Con movimiento reducido se muestra la lámina fija.
- Las decisiones, sus efectos numéricos, la validación y el acceso a ofertas siguen siendo los originales. **Edad + pasado** identifica la suma que ya calcula v32.

## Integración y pruebas

- [Pinturas, referencias y prompts](PROMPTS.md). Agregar al caché de publicación `inicio-vestuario.webp`, `inicio-edades.webp` e `inicio-memorias.webp` de las carpetas `chica/` y `grande/` de `assets/escenario/`. Juntas pesan aproximadamente 509 kB en la escala chica y 832 kB en la grande. Se carga una de las dos escalas. Conservar los estadios existentes.
- `node assets/escenario/_taller/compilar.cjs` concatena `vestuario-audio.js`, `vestuario.js`, `inicio.js` e `inicio.css` con las otras escenas opcionales en `js/escenario-25d.js` y `css/escenario-25d.css`. No se modificaron los archivos de versiones, guardado, simulación ni caché. Sin commit ni push.
- `node assets/escenario/_taller/inicio-qa.cjs` recorre los seis pasos desde la portada con y sin 2.5D y llega a ofertas en un perfil aislado. También se probaron inglés y portugués en tamaños seleccionados. `node assets/escenario/_taller/inicio-interaccion.cjs` verifica puntero, teclado, toque, pausa, movimiento reducido, señal de audio, navegación entre Peñarol y Nacional y desconexión al salir. Pasaron los nueve verificadores del proyecto. Los tamaños de tablet y celular se emularon en Chrome. Falta probar en hardware real con el teclado virtual, la inclinación y los altavoces.
- Esta entrega se publicó en v67. Ofertas queda postergada por decisión de Leo.

---

# Pantalla 1 · Portada aprobada

14 de diciembre de 2026 · [Abrir la portada local](http://127.0.0.1:8777/?escenario=1) · [Ver la portada anterior](http://127.0.0.1:8777/?escenario=0)

En la primera pantalla Leo puede quedarse en el túnel. Mové el mouse entre la pared y la luz del estadio, o incliná el dispositivo tras habilitar el sensor si lo pide. Tocá **Activar sonido** y quedate unos segundos para escuchar cómo se juntan la tribuna y las gotas en el túnel. Las flechas del teclado recorren las opciones disponibles. Con una partida guardada queda seleccionado **Continuar** y se leen el equipo y la temporada.

[Escritorio](revision/tunel-escritorio.jpg) · [iPad horizontal](revision/tunel-ipad.jpg) · [iPad vertical](revision/tunel-vertical.jpg) · [Celular](revision/tunel-celular.jpg) · [Celular apaisado](revision/tunel-apaisado.jpg) · [Ejemplo con partida de prueba](revision/tunel-continuar.jpg)

[Ajustes](revision/tunel-ajustes.jpg) · [Sonido de cancha](revision/tunel-volumen.jpg). Cada deslizador muestra su porcentaje. Al abrir el mezclador, las opciones del menú se desvanecen para dejar libre el plano. Un toque en la cancha cierra el panel. El cambio de idioma conserva una sola instancia de la escena.

## Qué cambió

- Dos encuadres pintados para Noche de copa. La cancha, las barandas y el banco con la libreta y el silbato se desplazan a distinta profundidad. La cámara se acerca lentamente. La lluvia, la bruma, los reflejos y las ondas en los charcos se dibujan en tiempo real. La luz dorada acompaña al puntero y al teclado.
- La hinchada conserva la grabación de v33. El túnel suma viento, lluvia estéreo, gotas con eco, un retumbo lejano y respuesta sonora al elegir. El nivel de **Tribuna** controla el ambiente, el de **Goles y silbato** controla los gestos de menú. Se respeta el silencio guardado. La animación y el ambiente propio se detienen al ocultar la pestaña. Con movimiento reducido queda la pintura fija.
- El juego conserva sus botones y acciones. Cambiar de pantalla desmonta la portada. Al apagar **Escenario 2.5D** se vuelve a la presentación anterior. Si el arte no carga, sigue disponible el menú original.

## Integración para Claude

- Compilar con `node assets/escenario/_taller/compilar.cjs`. Esta pantalla agrega `tunel.js`, `tunel-audio.js` y `tunel.css` a los archivos opcionales `js/escenario-25d.js` y `css/escenario-25d.css`. Mantener el cargador en `js/recorrido-noche.js`. No se editaron el motor de juego, las versiones, las partidas ni el caché.
- Para el caché sumar `inicio-tunel.webp` e `inicio-tunel-vertical.webp` en `assets/escenario/grande/` y `assets/escenario/chica/`. El juego descarga una pintura según el tamaño y la orientación. Pesa entre 85 y 228 kB. [Originales y prompts](PROMPTS.md). Excluir `_taller/` y `revision/` del paquete de producción.
- Pruebas locales con `node assets/escenario/_taller/tunel-qa.cjs` en Chrome con tamaños emulados de 320 × 568 a 1440 × 810, incluidos 1024 × 768 y 768 × 1024. Revisados toque, mouse, flechas, volumen real del mezclador, silencio, cambio de pestaña, movimiento reducido, regreso al menú clásico, partida ficticia y salida a creación. Pasaron los nueve verificadores de `herramientas/`. Falta la valoración en iPad físico, especialmente la inclinación y la mezcla en sus altavoces.

Leo aprobó la portada local. La creación se documenta arriba.

---

# La reunión en el Bernabéu · Lista para revisión

Leo aprobó el [cuadro de la reunión](revision/madrid-entrevista-realismo-v2.png). Esta revisión lo lleva a las cuatro preguntas del Real Madrid, en Primera y cantera. La animación queda a revisión. El resto de los clubes conserva el tratamiento anterior.

- [Probar Primera con el mouse](http://127.0.0.1:8775/?escenario=1) · [Probar cantera desde la oferta](http://127.0.0.1:8775/?escenario=1&caso=cantera&inicio=oferta). La partida local de prueba se reinicia al recargar.
- [Escritorio](revision/realismo-pc.jpg) · [Tablet horizontal](revision/realismo-ipad.jpg) · [Tablet vertical](revision/realismo-vertical.jpg) · [Celular](revision/realismo-celular.jpg) · [Apaisado](revision/realismo-apaisado.jpg).
- El DT explica [su idea](revision/realismo-pc-formador-dt.jpg), [exige competir](revision/realismo-pc-ganador-dt.jpg) o [pide calma](revision/realismo-pc-bombero-dt.jpg). El director puede [asentir](revision/realismo-pc-formador.jpg), [quedar en duda](revision/realismo-pc-ganador.jpg) o [devolver la carpeta](revision/realismo-ipad-corte.jpg). [Respuesta libre](revision/realismo-celular-libre.jpg).

## Alcance de esta versión

La pintura tiene dos encuadres. El movimiento del puntero o la inclinación desplaza la tribuna, el vidrio con lluvia y el hombro del DT a velocidades diferentes. Al pasar por la carpeta, el dibujo del campo o el café se anticipa la respuesta completa. El clic o toque llama al botón original una vez. **Ver riesgos** permite comparar las tres respuestas antes de elegir. Los dibujos son planos completos con pausas a 10 pasos por segundo, nueve del DT y cuatro de la directiva. Con movimiento reducido se muestra directamente la devolución. Los personajes son ficticios y el nombre y el puesto proceden del juego. El técnico tiene la edad y el traje de la pintura aprobada.

## Integración de la versión actual para Claude

- Mantener el interruptor opcional de `js/recorrido-noche.js`, el script compilado `js/escenario-25d.js` y `css/escenario-25d.css`. Los archivos de versiones, simulación, guardado y caché siguen intactos. Compilar con `node assets/escenario/_taller/compilar.cjs`. [Prompts y originales](PROMPTS.md).
- Al integrar, agregar al caché los cuatro WebP `mesa-bernabeu`, `mesa-vertical`, `mesa-dt` y `mesa-respuesta` de las dos carpetas de tamaños. Juntos pesan 397 kB en chica y 837 kB en grande. Excluir `presidencia.webp` junto a los antiguos `candidato.webp` y `dirigente.webp`. Quedan 30 WebP activos por tamaño. La oferta y la firma conservan su despacho y sus controles actuales. Los demás clubes aún usan el contraplano anterior.
- No publicar los directorios `_taller`, `revision` ni las hojas de trabajo. No se hizo commit ni push.
- Ejecutar `node assets/escenario/_taller/qa-realismo.cjs` para verificar mouse, teclado, movimiento reducido, ayuda, elección única, respuesta libre y paso a táctica. `fotos-realismo.cjs` reproduce las capturas en siete tamaños emulados. Sigue pendiente Safari en iPad físico.

---

## Archivo previo a la aprobación del cuadro

El arte de la entrevista antigua del Madrid quedó descartado por Leo. Las capturas antiguas y el inventario de abajo se mantienen como historial. Para publicar, usar las indicaciones de arriba. Los enlaces locales abren la compilación más reciente.

13 de diciembre de 2026 · Prueba local sobre v66 · Sin commit ni publicación

## Entrar a probar

La prueba prepara una partida de ejemplo en el juego del repositorio, en un puerto separado. Se reinicia al recargar. En la raíz del proyecto, `node assets/escenario/_taller/probar-palco.cjs` habilita estos accesos en la misma computadora.

- [Real Madrid · Primera en el Bernabéu](http://127.0.0.1:8775/?escenario=1) y [oferta de formativas en Valdebebas](http://127.0.0.1:8775/?escenario=1&caso=cantera&inicio=oferta).
- [Peñarol · Campeón del Siglo](http://127.0.0.1:8775/?escenario=1&caso=carbonero) y [Rampla Juniors](http://127.0.0.1:8775/?escenario=1&caso=barrio).
- [Presentación original de la entrevista](http://127.0.0.1:8775/?escenario=0).

Para recorrer la carrera con el sorteo de ofertas habitual se usa el [juego local](http://127.0.0.1:8774/?escenario=1) con `node herramientas/servir.js 8774`. También se puede activar desde **Ajustes → Escenario 2.5D**. La opción queda desactivada de fábrica y su preferencia se guarda aparte de la partida.

## Una reunión formal

En español, la directiva del Madrid distingue el primer equipo de los juveniles de Valdebebas y trata al DT de usted. Peñarol pregunta por la presión y el debut. En Rampla pesan los horarios del plantel y la palabra dada en el barrio. **Ver riesgos** conserva el planteo completo y la filosofía que evalúa el juego. Los botones, el texto libre y las consecuencias siguen a cargo de la entrevista original.

| Recorrido | Tablet | Celular |
| --- | --- | --- |
| Oferta de cantera | [Oferta](revision/madrid-oferta-ipad.jpg) | [Oferta](revision/madrid-oferta-celular.jpg) |
| Entrevista | [Horizontal](revision/madrid-mesa-ipad.jpg) · [Vertical](revision/madrid-mesa-vertical.jpg) | [Vertical](revision/madrid-mesa-celular.jpg) · [Horizontal](revision/madrid-mesa-apaisado.jpg) |
| Firma de cantera | [Contrato](revision/madrid-firma-ipad.jpg) | [Contrato](revision/madrid-firma-celular.jpg) |
| Primera | [Oferta](revision/madrid-primera-oferta-ipad.jpg) · [Firma](revision/madrid-primera-firma-ipad.jpg) | [Oferta](revision/madrid-primera-oferta-celular.jpg) · [Firma](revision/madrid-primera-firma-celular.jpg) |

En la [entrevista del Real Madrid](revision/madrid-mesa-pc.jpg) se mira al interlocutor por encima del hombro del DT. Se separan ventanal, mesa, interlocutor, banderín y técnico. El Bernabéu se reconoce por sus tribunas azules y el anillo de vídeo. La sala es una interpretación artística. El directivo es ficticio y conserva el nombre y cargo de la oferta del juego. En las divisiones formativas se distingue la sede de la reunión del lugar donde entrena la cantera.

La carpeta se abre en la firma y lleva el escudo del club. La oferta activa queda delante del recordatorio del equipo soñado. El botón de firmar y el de rechazar son los originales. Se puede consultar el encaje, las razones de la directiva y las consecuencias. En la entrevista se puede pasar el mouse antes de decidir o leer **Ver riesgos**. Un toque llama al control nativo una sola vez. El entrenador gesticula y el directivo reacciona de acuerdo al resultado real. **Seguir** permite leer la devolución sin apuro. [Explicar](revision/madrid-mesa-pc-formador.jpg) · [Exigir](revision/madrid-mesa-pc-ganador.jpg) · [Calmar](revision/madrid-mesa-pc-bombero.jpg) · [Respuesta libre](revision/madrid-mesa-pc-final.jpg).

Los [nueve dibujos de traje](grande/contraplano.webp) siguen la [identidad aprobada](tecnico-rioplatense.png). La entrevista usa la versión de 48 años. La [hoja de edades y prendas](tecnico-rioplatense-edades.png) queda como referencia. El despacho y [directivo madrileños](grande/presidencia.webp) son específicos de este club. [Peñarol](revision/palco-peñarol-mesa-carbonero.jpg) usa la pintura existente del Campeón del Siglo detrás del cristal. En [Rampla](revision/palco-rampla-mesa-barrio.jpg) cambia el material de la mesa. Los demás usan una oficina compartida, nombre de sede cuando existe, escudo, colores y banderín de su institución. Los clubes de nivel 4 y 5 reciben útiles de mayor calidad. No hay todavía un despacho y una cara únicos para cada uno de los 88 clubes.

## El vivo en el Campeón del Siglo

[Tablet horizontal](revision/ipad-horizontal.jpg) · [Tablet vertical](revision/ipad-vertical.jpg) · [Celular](revision/celular.jpg) · [Celular horizontal](revision/celular-horizontal.jpg) · [Gol del simulador](revision/gol-simulador.jpg)

Se activa en Primera con Peñarol de local, incluso al dirigir al visitante. Quedan afuera las selecciones, las sedes neutrales y otros estadios. El foco es el banco y la popular. Se retiraron el arquero, los jugadores en movimiento y la pelota animada sobre el césped. El DT sigue a su propio equipo. La tribuna responde al local. La radio abre [el relato](revision/historial.jpg) y [la lectura del partido](revision/lectura.jpg). Las interrupciones y las decisiones tácticas conservan su presentación habitual.

La popular pasa por [llegando](revision/llegando.jpg), [cantando](revision/cantando.jpg), [alentando](revision/ipad-horizontal.jpg), [silencio](revision/silencio.jpg), [protesta](revision/puteando.jpg) y [gol](revision/gol.jpg). Se mantienen los límites de partículas, la pausa, la inclinación opcional y el modo de movimiento reducido.

## Integración para Claude

- Incluir [escenario-25d.js](../../js/escenario-25d.js), [escenario-25d.css](../../css/escenario-25d.css) y las siete líneas que cargan la presentación en [recorrido-noche.js](../../js/recorrido-noche.js). No requieren ganchos nuevos en vNN. Las versiones, el simulador, el guardado, el HTML y el caché del juego están intactos.
- Para el primer arranque sin conexión, sumar el script, la hoja de estilo y los **27 WebP activos por tamaño** de [chica](chica/) y [grande](grande/). Total aproximado de los activos por tamaño, 1,91 y 3,65 MB. Cada escena carga el conjunto que necesita. `candidato.webp` y `dirigente.webp` pertenecen a la escena anterior y se excluyen. Se siguen utilizando los escudos PNG existentes.
- Nuevos en esta revisión, `bernabeu, presidencia, contraplano, folio, magnetica, cafe, contrato`. Compartidos, `sala, ventana, mesa, presidente, carpeta, pizarrita, taza`. Estadio, `pasto, tecnico, grito, fuego, banco, lluvia, humo, flash, papeles, vidrio, cielo, radio, tablero`.
- Las fuentes, la prueba local y las capturas no se publican. Excluir `_taller`, `revision`, pruebas de identidad y hojas de trabajo del paquete del juego. Compilación local con `node assets/escenario/_taller/compilar.cjs`. [Prompts y referencias](PROMPTS.md).

## Verificación

Se comparó la misma negociación del Real Madrid con la capa activada y desactivada, en cantera y en Primera, con la firma ya aceptada. Coincidieron la candidatura, las decisiones, el compromiso y la contratación. El botón de entrevista y el de firma quedan visibles sin desplazarse en 1024 × 768 y 390 × 844. Pruebas reproducibles en [oferta-firma-qa.cjs](_taller/oferta-firma-qa.cjs) con `--final --estricto --comparar` y con esos mismos argumentos más `--primera`.

Pasaron los nueve verificadores `herramientas/verificar-*.js`. En perfiles de prueba aislados de Chrome se compararon cinco recorridos con el interruptor apagado y encendido. Coincidieron las respuestas, reacciones, perfil, compromisos, texto libre, recomendaciones, semilla y siguiente pantalla. Se probó también la interrupción tras dos desacuerdos, volver atrás, aplicar un ejemplo y el manejo con teclado, mouse y toque.

La prueba del vivo produjo el mismo gol al minuto 13 y el mismo estado del generador con ambos modos. Se verificaron los seis estados, local y visitante, permisos del sensor, cambios de orientación, pausa, movimiento reducido y pestaña oculta. Capturas con tamaños emulados de 1440 × 810, 1024 × 768, 768 × 1024, 390 × 844 y 844 × 390. Falta la comprobación física en Safari de iPad, en particular inclinación, teclado y dictado.

## Informe de rivales · Lista para revisión

En el plan 2.5D, la fila y la columna elegidas se cruzan en el duelo que explica la derecha. El indicador del encabezado permite recorrer la liga. Las nueve consignas tienen esquemas didácticos de entrenamiento. En celular se despliegan con «Ver ejercicio». Se mantienen la simulación y las decisiones disponibles.

Probado en Chrome con Peñarol, Rampla Juniors y PSG Sub-19 a 1024 × 768, 768 × 1024 y 390 × 844 respectivamente. Se probaron los tres focos y el avance a temporada, además de la vista clásica con Peñarol. Pasaron los nueve verificadores. Falta probar en iPad físico.

## Repaso desde el banco · Lista para revisión

Tras la resolución, «Repasar» permite comparar las órdenes sobre una segunda pizarra con los movimientos y explicaciones de la situación original. El resultado se identifica con la letra de la orden confirmada. Las alternativas son ilustrativas y no se simulan.

Se comprobó la selección A y la revisión de C, B y A conservando el índice confirmado en Peñarol, Rampla Juniors y PSG Sub-19 en Chrome con movimiento reducido, y el interruptor apagado en Peñarol. Pasaron los nueve verificadores. Pendiente Safari en dispositivo físico.

## Jornadas e inclinación · Lista para revisión

En las fechas con partido propio se compone el estadio local con tribuna, banderas, banco y lluvia según la sede. El marcador visible dispara la reacción. La inclinación lateral llega a jornadas y decisiones del banco, con permiso desde Ajustes o la propia jornada en dispositivos táctiles que lo soliciten. El puntero también mueve las capas. Sin cambios de simulación.

Chrome con entrada táctil, permiso y orientación emulados. PSG Sub-19, Peñarol y Rampla en 390 × 844, 1024 × 768 y 768 × 1024. Desplazamiento de 49 a 50 px del banco al cambiar de lado, sin desplazamiento en movimiento reducido. Pausa, ancho y nueve verificadores OK. Falta validar el sensor y el rendimiento en equipos físicos.

## Tensiones y tabla en vivo · Lista para revisión

Árbitro y grito de gol pasan a tres tomas con encuadre animado, navegación manual e inclinación. El desenlace oculta las opciones y el avatar del capitán. En jornadas se ralentizan la hinchada y su reacción, sin cambiar el reloj. Cada puesto se calcula en una copia con los resultados visibles, por fase de liga y sin mostrar posiciones en copa.

Chrome en tres tamaños simulados con Peñarol, Rampla y PSG Sub-19 para la decisión del árbitro y la jornada. Comprobaciones aisladas de tabla, Apertura, Clausura y exclusión de copa. Nueve verificadores OK. Falta prueba física.

## Mitad de temporada y mercado · Lista para revisión

Base en GitHub 01293e3 (71.0.2), comprobada desde un archivo de Git con nueve verificadores, prueba táctica y 66 vistas. Esta tanda local posterior necesita nueva revisión de caché al integrarse. No agrega recursos externos.

La pausa ofrece mercado con presupuesto, once desplegable y continuación. El despacho del mercado muestra precio, saldo e impacto de cada pase. Se mantienen las acciones originales, el reloj y la disponibilidad del rival. Prueba de primera rueda simulada, acceso al once, negociación en Primera, compra, saldo, cierre y segunda rueda con Peñarol, Rampla y PSG Sub-19 en Chrome. Nueve verificadores OK. Pendiente prueba física.

## Llamada del representante · Lista para revisión

En el selector local de probar-clubes.js, elegir «Mitad de temporada · Mercado», activar el sonido y abrir el mercado. En Primera se presenta la negociación existente del primer candidato con despacho, mesa, retrato de dirigente reutilizado, encuadre en capas, ondas, timbre, tonos y ambiente sintetizado. Diálogo escrito, sin voz ni animación facial. Los demás pases y la captación conservan su compra directa. Los importes, turnos, reloj y resolución vienen del motor original. Sin nuevos recursos para precargar.

Pruebas locales en Chrome con Peñarol, Rampla y PSG Sub-19. Oferta y compra, espera y contraoferta, presupuesto, salida y continuación. Señal de audio medida en navegador. Pendiente comprobar la mezcla y el movimiento en celular físico. Actualizar la versión de caché al publicar junto con el balance.

## Mercado · Tipografía y variedad · Lista para revisión

Barlow local en nombres y cifras. En Primera se barajan por separado tres planos iniciales, tres timbres y diálogos en español según la situación real de la negociación. Alternan el agente, el teléfono y el despacho del DT. Se mantiene el mismo retrato del representante. Reutiliza imágenes existentes. Las demás lenguas conservan el texto previo.

Prueba aislada de nueve aperturas de mercado con las mismas cartas, sin cambiar el estado del generador deportivo. No se repite un plano inicial ni una apertura de diálogo hasta usar los tres de su grupo. Un repintado de la misma ronda conserva ambas elecciones. Nueve verificadores OK.


## Mercado · Fichas y llamada · Lista para revisión

Esta entrega reemplaza los planos de retrato y la tipografía del mercado anterior. Las tres fichas muestran valoración, nombre, puesto, edad y costo. La cancha marca las posiciones del juego y usa una franja para puestos estimados. En celular se ve al abrir «Impacto en el once». Ahí se compara el cambio colectivo. «Fichar» ejecuta la compra directa. «Negociar» corresponde al primer candidato en Primera. Quedan el fondo del teléfono con movimiento, la variedad de timbres y el diálogo breve, sin retratos de dirigentes.

Al publicar, actualizar la caché e incluir assets/escenario/letras/archivo.ttf y assets/escenario/letras/archivo600.ttf. Licencia en assets/escenario/letras/OFL-archivo.txt. Nueve verificadores OK. Pruebas en Chrome con tamaños simulados, pendiente dispositivo físico.


## Mitad de temporada · Lista para revisión

«Ajustar el once» reutiliza la cancha, las camisetas y el comparador de la pantalla Plantel, antes y después del mercado. Barra persistente con avance dorado y control separado para ocultar el once. Sin recursos nuevos. Probados cambios completos y continuación en Peñarol, Rampla y PSG juvenil, con y sin movimiento reducido en Chrome. Nueve verificadores OK.


## Gesto, cuaderno y formación · Lista para revisión

En la pausa de mitad de temporada se usa cambiarSistemaCine y se repinta con pintarParada. No se vuelve a ejecutar el descanso. Selector probado con cinco dibujos, tres clubes y sustituciones. En las jornadas y el descanso del vivo el control de inclinación opcional usa los botones existentes. Señales sintéticas probadas en Chrome táctil. Falta validar sensibilidad y permiso en hardware. En el banco se revela el contador real y el multiplicador de fuerza del partido. Probado en cuatro tamaños. Pasaron nueve verificadores.

Para integración, actualizar versión de caché. Sin recursos nuevos. Revisar con Claude la sincronización de autoPar, usadas y adaptación si se quiere aplicar el coste del cambio entre fechas también durante la pausa. Para control en los minutos en curso se necesita un punto de decisión antes de resolver el próximo tramo. Ver docs/playtest-2026-12/PRUEBA-TV-2026-12-20.md.


## Conferencia, árbitro y fichas · Lista para revisión

La conferencia abre con la marca del medio del país y presenta el titular según la intención confirmada. F90 usa panelista ficticio y preguntas de presentación variables. El dictado depende del reconocimiento del navegador. Prueba en Chrome con Boca por escrito y con frases rápidas, sin prueba de micrófono. En la ficha final de creación se permite elegir o quitar una foto local para la ficha y la conferencia durante la sesión, sin identificación ni envío de la foto y sin guardarla en la carrera.

La tensión del árbitro conserva el guion del motor. Se reutilizan los fondos de árbitro y prensa y se reconstruye la posición adelantada. En el partido en vivo, «Ver fichas» reconstruye la última llegada o gol con la zona y la formación de cada equipo. No hay seguimiento continuo. Probado Peñarol y Nacional con 22 fichas. Usar el selector de pruebas con Boca Juniors, Primera, Conferencia. Nueve verificadores OK. Actualizar versión al integrar. Sin recursos nuevos para precargar.

## Estudio y partido · Lista para revisión

F90 con apertura, cruce de panelistas ficticios, pregunta, respuesta y titular. El movimiento de televisión se hace por montaje y encuadres sobre cuatro ilustraciones, sin labios animados. Probado con Boca en modo escrito y rápido. Falta probar micrófono en equipo físico.

El banco usa las camisetas del plantel y actualiza los bloques y las llegadas según el once y la zona del evento. Es una recreación. Se retiró la radio visual. Probado Peñarol contra Nacional con 22 camisetas. En Sonido se pueden cargar hasta cuatro archivos por club local durante la sesión (90 segundos y 8 MB por archivo), o abrir la búsqueda de su tribuna en YouTube. Esa búsqueda es externa. No se incorporaron grabaciones nuevas. Prueba de carga con el ambiente genérico existente. Controles comprobados en 1024×768, 768×1024, 390×844 y 844×390 simulados. Nueve verificadores OK.

Claude, sumar assets/escenario/panel-debate.webp al precaché y actualizar la versión al integrar. Sin cambios de simulación ni de guardado.

## Recibimiento y pizarra · Lista para revisión

Nueva interpretación del Campeón del Siglo para Peñarol local en Primera. Tribuna pintada en el fondo, sin público procedural encima. Humo, luces y papeles por capas, sin animación individual de hinchas. Referencia ambiental https://www.elpais.com.uy/ovacion/futbol/penarol-fue-multado-con-casi-80-000-por-los-fuegos-artificiales-en-el-partido-ante-mc-torque

El vivo 2.5D usa el botón existente de pausa para la entrada al comienzo, con opción de saltar y omisión por movimiento reducido. Marcador compacto, pizarra a pedido y trayectoria ilustrativa hasta la zona del evento. Sin modificar la simulación. Resto de las sedes con su arte anterior. F90 sin cambios.

Probados pausa, gol simulado, salto, movimiento reducido, cierre por Escape y cinco tamaños simulados. Nueve verificadores OK. Integración pendiente de versión y precaché de assets/escenario/grande/cataldi.webp y assets/escenario/chica/cataldi.webp. Prueba local en revision/clasico.html.

## Aprendizaje, liga y pantalla completa · Lista para revisión

Cada acierto muestra el avance del principio, la ejecución y el multiplicador de fuerza por separado. El tercero tiene refuerzo de tiza y golpe. El cuaderno separa práctica y automatismos, con explicaciones desplegables. Al recibir jor.sit.auto se muestra el principio y su efecto real. Sin cambios de decisiones, probabilidades ni guardado.

Jornada de liga con cinco puestos provisionales alrededor del club, diferencia de gol y puntos. Apertura/Clausura según la rueda. Se abre a la derecha desde 920 px y se pliega en pantallas angostas. El banco y la jornada comparten la Cataldi de Primera. Ajustes añade pantalla completa cuando el navegador lo permite. La duplicación de TV depende del dispositivo.

Chrome en tamaños simulados 1024×768, 768×1024, 390×844 y 844×390. Probados 2/3 y 3/3, panel de cuaderno, cambios de marcador, aviso automático simulado y entrar y salir de pantalla completa en escritorio. Nueve verificadores OK. Pruebas locales con progreso precargado en revision/tercer-acierto.html y revision/liga-cuaderno.html. Sin recursos nuevos para el caché en esta tanda.

Siguiente ronda de feedback pendiente. Evaluación en vivo de entrevista, presentación y arenga, charla de plantel completo, acceso fuera de puesto con alerta (requiere ajuste de edicion.js), ritmo de jornadas y balance inicial, portada con pelota, despachos y estadios restantes, cantos auténticos y validación en tablet conectada a TV. Para ritmo, coordinar MS_MIN y correrVivo con Claude. El modo representante queda como idea posterior.

## Calendario y cuaderno gráfico · Lista para revisión

El estadio vuelve al ancho completo. La tabla empieza cerrada y al pedirla ocupa una franja bajo el calendario. La tira sigue la jornada con hasta siete cruces y solo revela resultados previos. En celular se desplaza. El cuaderno muestra un ejemplo táctico por principio utilizando la pizarra del banco. Repetición manual y diagrama fijo con movimiento reducido. Son ejemplos didácticos, no un historial de jugadas personales.

Chrome simulado 1024×768 y 390×844. Probados los 26 esquemas, paso automático de fecha 1 a 2, salto de prueba a fecha 6 y despliegue de tabla. Nueve verificadores OK. Demo local revision/liga-cuaderno.html con progreso de ejemplo y hasta cuatro fechas. Sin recursos nuevos. Actualizar versión al integrar.

## Ritmo de liga y tribunas · Lista para revisión

En jornadas 2.5D el reloj de presentación cambia temporalmente a 190/63/19 ms por minuto para ×1/×3/×10. Tras goles del partido propio, ×1 se demora algo más salvo cerca del descanso o del cierre. Se restituyen los tiempos anteriores al desmontar. No modifica resultados ni el reloj separado del clásico. Calendario de cinco cruces con más separación.

Papelitos, flashes y luz en el sector que festeja. Si el DT visitante gana por tres o más desde el minuto 60, empieza la salida gradual por las escaleras de tribunas generadas. La Cataldi pintada atenúa la iluminación sin quitar personas individuales. No se aplica el abandono en sede neutral.

Probado 1–1 en la demo local (22,88 segundos hasta fecha 2), gol local y visitante, 0–3 controlado, tamaños 1024×768 y 390×844. Nueve verificadores OK. Integrar con actualización de caché. Sin arte nuevo.

## Minuto de partido · Lista para revisión

Liga 2.5D con el minuto sobre el resultado, sincronizado con tkMin y fuera del texto del marcador. En celular apaisado se conserva también en la barra. Minuto ampliado en el clásico. Probado en Chrome con 1024×768, 390×844, 844×390 y 768×1024 simulados y con la demo del clásico. Sin cambios de ritmo ni recursos nuevos.

## Uruguay · Lista para revisión

La liga 2.5D conserva el ritmo. Reloj centrado por dígitos, barras de estimación por minuto (local arriba, visitante abajo), acumulado y equipo con dominio estimado del tramo. La liga no registra pases. Es una visualización con nivel, estilo, oscilación determinista, rojas y goles visibles. No usa el resultado futuro ni cambia la simulación. La pizarra del clásico toma la posesión de vvStats orientada local/visitante.

Los cantos y el gol son los audios compartidos del juego. Bombo por local, reacción a favor y en contra, silbatos y control de audio. Durante la jornada se filtra temporalmente el gol anticipado de v33 en sonar y se llama al audio original cuando cambia el marcador. El filtro se retira al salir. Sin canciones identificables de cada club.

Agregar al caché al publicar los 13 WebP de assets/escenario/uruguay/ (parque-central, franzini, jardines, belvedere, viera, troccoli, roberto, campeones, suppici, ubilla, paladino, olimpico, saroldi). Primera con local definido en jornada, banco y vivo. Peñarol mantiene Cataldi. Sedes neutrales y formativas conservan su tratamiento. Las gradas pintadas se atenúan en la goleada, no se retiran hinchas individuales. Arquitectura interpretada, sin exactitud fotográfica garantizada.

Probadas 14 localías en Chrome, cuatro tamaños simulados, demo del clásico y activación de sonido. Nueve verificadores OK. Falta TV y tablet física. Prueba aislada local en revision/uruguay.html.

## Cierres y sonido · Lista para revisión

En el escenario 2.5D, desde el 80 y con empate o un gol de diferencia, la reproducción normal se alarga por etapas. En liga usa MS_MIN y en vivo llama al reloj original de v14b por intervalos inclusivos. Se filtran los pitidos de sus límites internos. Se conservan las jugadas y el final del motor. Velocidad rápida y movimiento reducido quedan fuera del efecto.

Doble pulso grave con el volumen de efectos, por separado de los cantos. El audio de tribuna alterna pasajes de ambiente de los dos MP3 existentes, sin añadir grabaciones externas ni cánticos específicos. Prueba local aislada en revision/latido.html con gol preparado al 89. En Chrome se probaron el cierre ajustado, la goleada y la velocidad rápida, las señales de gol, la segunda fecha y el clásico. Nueve verificadores OK. Pendiente escuchar mezcla en parlantes de TV y celular.

Propuestas independientes en propuestas/descanso.html para comparar vestuario y pizarra. Caso ilustrativo fijo. El partido real conserva por ahora su entretiempo y resultado. No incluir la maqueta en la caché.

## Voz del DT · Punto 1 · Lista para revisión

Entrevista, presentación y arenga en Escenario 2.5D. Tras 650 ms en pausa se muestra la última intención con un fragmento literal y una reacción provisional. Al cerrar se destaca una sola devolución con el contexto del club o del grupo. La arenga conserva la nota original y permite desplegar el detalle. Sin cambios de puntaje, dificultad ni puestos.

Para Claude — integrar junto con la v73.0.0 en preparación, con sus referencias y caché actualizadas. Si ya salió, incrementar la versión antes de publicar. No hay recursos nuevos para precargar. El evaluador lecturaPorQue compara palabras incluso en «no quiero presión». La interfaz marca la coincidencia como ambigua ante una negación cercana y evita el asentimiento. Si se desea cambiar el resultado hace falta ajustar ese evaluador en la lógica.

Pruebas locales con escritura en 1024×768 y 390×844, corrección del dictado simulado en 768×1024, borrado, micrófono denegado y nueve verificadores OK. Pendiente dictado en dispositivo físico. Acceso local de prueba en assets/escenario/revision/voz.html (fuera de Git). Esperar prueba de Leo antes del punto 2.

## v73 · Lista para revisión · Escenas y partido

- Peñarol con Escenario 2.5D. Dos planos para cada una de las tres conversaciones. Cámara con puntero o inclinación, separación del primer término, transición por sombra, luz sobre el grupo y partículas. La voz usa la lectura existente. El movimiento se concentra en cámara, foco e iluminación. Las caras y los cuerpos son dibujos fijos por plano, sin animación individual. Es una composición de plantel, no reproduce la nómina exacta. Los demás clubes mantienen su arte.
- Prueba local aislada en assets/escenario/revision/voz.html. Recargar para volver al selector. Las cinco entradas son entrevista, presentación, arenga, descanso y final. Fuera de Git.
- Campo 2.5D. Al elegir titular se ven todos los suplentes disponibles. Los afectados por AJUSTE_ENC muestran la pérdida y el botón pide la confirmación nativa de v73. Se conservan las pistas de encaje al pasar el puntero. No se editó la ayuda al debut.
- Descanso. La pizarra parte de las coordenadas del once y esquematiza la orden. Es ilustrativa, no predice la jugada. Mapa y charla desplegables. Al final se amplía la imagen contextual con el resultado y el análisis del motor. Acciones principales en dorado.
- Sonido. La pista de tribuna existente se mezcla por local con variación de tempo, filtrado, eco y ritmo de bombos. No son grabaciones nuevas por club. La activación requiere minutos de partido. Prueba en Chrome con portada, minuto 0, minuto 1 y entretiempo. Sin audio de terceros nuevo.
- Pruebas de apertura del plantel en 89 clubes de Primera y formativas. Cambio fuera de puesto, volver y probar igual en PSG Sub-19, Peñarol y Rampla. Nueve verificadores OK. Pendiente iPad y dictado físicos.
- Integrar en la v73.0.0 compartida. Incluir los seis WebP de chica y grande en el commit. Ya están en sw.js. Mantener el script v73 en el índice y el |73 del lector de partidas. Sin commit ni push de esta tanda.
- Portada en assets/escenario/propuestas/portada-debut.png. Arriba pelota en primer plano, abajo sombra del DT con carpeta. Pendiente elección de Leo. Material de propuestas fuera del precache.

## 73.2.0 · Lista para revisión

- Peñarol, punto 1. Entrevista con encuadre abierto, presentación y arenga con reacciones por cuadros según la lectura provisional. El grupo responde por sectores con un pequeño desfase. Probar «Vamos todos juntos», «Vamos a ganar seguro» y corregir a «No quiero presión».
- Incluir los tres archivos nuevos assets/escenario/grande/gestos-{entrevista,presentacion,arenga}.webp. Todas las pantallas usan grande. Ya están en el precaché.
- Nivel del DT al lado del banco de suplentes, aviso breve de ascenso en la fecha y corazonada durante la comparación si la API la devuelve. Sin cambios en la lógica de v73.
- Nueve verificadores OK. Reacciones probadas a 1024×768 y 768×1024 y corrección de dictado simulada. Nivel y corazonada probados con Peñarol, Rampla y PSG Sub-19. El aviso no se repite al redibujar la fecha. Pendiente probar voz real y dispositivo físico con Escenario 2.5D activo.
- Se mantiene 73.2.0. Sin commit ni push. Quedan para después de la prueba el descubrimiento, la ampliación a otros clubes y el resto del brief.

## 73.5.0 · Lista para revisión

- 73.3.0 · Descubrimiento. En la jornada, una camiseta en el puesto sobre una miniatura de la cancha, tribuna con banderas y una línea del resumen. Si coincide con el ascenso del DT, salen en secuencia. El selector muestra ¿? antes de la prueba, el ajuste real después y los positivos en oro. Para los puestos naturales se mantiene la valoración. Se conserva la confirmación nativa de v73.
- 73.4.0 · Entrevista, presentación y arenga. Boca, River, Madrid, Barcelona, Nacional y Rampla aprovechan las vistas y el arte de cada sede del catálogo. Peñarol conserva sus láminas. El resto se compone por club con el material disponible. Los actores y las poses son compartidos. Los clubes sin pintura propia usan la vista por nivel. La presentación usa el predio, el vestuario muestra el estadio y el escudo.
- 73.5.0 · Encuadre completo de la ronda y vestuario. Durante la respuesta, Ver plantel y Ver reacciones alternan las tomas. Los grupos pintados representan al plantel, no se generan caras según la nómina. Acciones principales doradas y ajustes en celular.
- Incluir los cuatro WebP nuevos de assets/escenario/grande/tela-*.webp. Son máscaras compartidas a ambas resoluciones y están en sw.js. Mantener la versión final 73.5.0. El mayor sigue en 73.
- Pruebas locales en Chrome. Se verificó la carga de 150 recursos para 89 clubes y dos categorías. Se probaron las tres escenas en los seis clubes pedidos y PSG, con una pregunta abierta preparada para probar los gestos. Plano general y cambio de toma en 1024×768, 768×1024 y 390×844. Selector y confirmación de cambios en Peñarol, Rampla y PSG Sub-19. Prueba de descubrimiento y ascenso simultáneos sin duplicación. Pendientes iPad físico, micrófono real y revisión visual individual del resto del catálogo.
- Solo presentación y versión. Sin tocar js/v73.js ni js/edicion.js. Sin commit ni push.

## 73.9.0 · Lista para revisión
- 73.6.0 cámara y foco con movimiento reducido. Incluido v73.js de Claude. 73.6.1 dominio del motor desde ambos lados.
- 73.7.0 seis despachos y vestuarios propios. Primeros planos del grupo compartidos. 73.8.0 entretiempo y resumen de llegadas.
- 73.9.0 se conservan las localías uruguayas y se integran las nuevas tribunas de Boca, River, Madrid y Barcelona sobre el campo. El resto reutiliza planos de público y arquitectura disponible con trapos del local. No se incorporó la prueba celeste y fucsia.
- 178 composiciones cargadas en navegador. Revisión visual de Boca, Rampla y PSG. Falta revisión individual del resto y prueba en iPad físico. Commits locales, publicación a cargo de Claude.

## 73.9.1 · Lista para revisión
Se retiraron los carteles generados en la baranda para todos. Boca en Primera usa una vista nocturna continua desde el banco con cancha, alambrado y tres bandejas. Recreación artística, pendiente de aprobación visual. Se conservan los gestos y la cámara. Probadas 178 cargas y revisado el encuadre de Boca a 1024 × 768.
