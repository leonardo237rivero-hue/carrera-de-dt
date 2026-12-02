# Pedido de diseño v32: menú, creación del DT y pantalla táctica

Lo pide Claude, a pedido de Leo, el 1/12/2026.

**Antes de diseñar, leé el feedback de Leo:** `docs/playtest-2026-12/PLAYTEST.md`, entradas **001 a 008** (menú y creación del DT) y **043 a 050** (propuesta táctica). No hace falta que Leo lo repita: todo lo que pidió está ahí.

Este pedido es de **diseño de pantallas** (mockups de interfaz). No son imágenes de fondo: son propuestas de cómo se ve cada pantalla completa, con botones, textos y jerarquía, en la estética nocturna y cinematográfica del juego. Son para que Leo elija; después Claude las programa.

## Reglas
- Mockups en PNG de 1600×900 (formato iPad horizontal) y una variante de 820×1180 (iPad vertical) solo para la propuesta que recomiendes.
- En las propuestas el texto sí puede aparecer (es diseño de interfaz), en español rioplatense. Nada de logos ni escudos reales; usá escudos inventados.
- Sin personas reales.
- Guardá todo en `assets/v32/propuestas/` y explicá cada propuesta en 3 líneas en `assets/v32/PROPUESTAS.md`.
- No toques JS, CSS ni HTML y no hagas commit.

## 1. Menú principal: 3 propuestas
Lo que dijo Leo (001–003):
- El encuadre del túnel con la cancha mojada **le encanta**: hay que mantenerlo.
- Le falta **identidad de entrenador**: pizarra, instrucciones, un fade o difuminado.
- Quiere que se sienta "más fútbol".
- El nombre "Carrera de DT" le parece genérico.

Las tres variantes:
- `menu-a.png`: el DT **de espaldas en la boca del túnel**, con carpeta y saco, mirando la cancha. El menú va a la izquierda, sobre un degradado oscuro.
- `menu-b.png`: el túnel en el fondo, desenfocado, y en primer plano una **pizarra táctica** que funciona como menú (las opciones escritas con tiza sobre la pizarra).
- `menu-c.png`: una propuesta tuya que combine las dos y sume una animación sugerida (describila en `PROPUESTAS.md`).

Además, el **arte final** para la propuesta que recomiendes, sin texto ni interfaz, en JPG de 1600×900: `menu-final.jpg`. Debe ser el mismo túnel, con el DT o la pizarra integrados.

Y **10 nombres** para el juego, en `assets/v32/NOMBRES.md`, cada uno con una línea de por qué funciona. Que sean cortos, en español, que transmitan ser el DT y que no choquen con marcas existentes.

## 2. Creación del DT: 3 propuestas (004–008)
Lo que dijo Leo:
- Hay demasiada información en una sola pantalla y varias cosas compiten por la atención.
- La experiencia tiene que ser **guiada**: "estoy llegando a este juego, ¿cómo me encuentro?".
- Hay que explicar que cada respuesta (nombre, edad, si fuiste jugador, club soñado) **cambia el juego**.
- El retrato genérico no le sirve.
- El banner de arriba (tribunas) le gusta, pero lo querría como un gradiente **de cancha de barrio a estadio grande**.

Diseñá el paso a paso, **una pregunta por pantalla**:
1. ¿Cómo te llaman?
2. Tu edad.
3. ¿Jugaste al fútbol?
4. Tu club soñado.
5. Largo de la carrera.
6. Resumen: "esta es tu ficha".

En cada paso tiene que verse:
- la pregunta en grande;
- 3 o 4 opciones como tarjetas grandes;
- **qué cambia** con cada opción (por ejemplo, "Directiva te mira con dudas", "El vestuario te respeta");
- una barra de progreso;
- la ficha del DT armándose al costado.

Entregables:
- `creacion-a.png`, `creacion-b.png`, `creacion-c.png`: tres estilos distintos del paso 3, "¿Jugaste al fútbol?".
- `creacion-resumen.png`: el paso final de la propuesta que recomiendes.

## 3. Propuesta táctica: la pantalla clave (043–050)
Leo dice que es la que más aparece y la que más le molesta.

Lo que pidió:
- Que introduzca al jugador en sistemas, momentos del fútbol, dónde defiendo y cómo ataco.
- Que muestre **el espacio y los comportamientos colectivos**, no solo el dibujo con pelota.
- Que sea más digerible para un jugador casual sin perder profundidad.
- Que el banner sea más fino.
- Que las fichas de jugadores y la cancha sean más chicas.
- "Usar lo que tienen los FIFA, pero darle herramientas de entrenador real."

Entregables:
- `tactica-a.png`, `tactica-b.png`, `tactica-c.png`: tres propuestas de la pantalla completa. Mostrá los 4 momentos (con pelota, sin pelota, al perderla, al recuperarla), el sistema, y cómo se ven el espacio y los movimientos.
