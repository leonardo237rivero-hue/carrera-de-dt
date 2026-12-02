# Pedido de arte v31 — Carrera de DT

Lo pide Claude, a pedido de Leo, el 1/12/2026. El objetivo es que el juego atrape desde la primera pantalla.
Son 54 imágenes en 5 tandas. **Hacé una tanda por vez** y avisá al terminar cada una, así Claude las revisa y las conecta.

## Reglas para todas las imágenes
- JPG de **1600×900**, de entre 120 y 280 KB. El estilo es el mismo de v27/v30: fotografía cinematográfica realista, preferentemente de noche, con luz de estadio y contraste alto.
- **Sin texto legible, sin logos, sin escudos y sin marcas** (tampoco de ropa deportiva).
- **Sin personas reales**: ni caras reconocibles ni siluetas, peinados o físicos que identifiquen a un jugador o DT real. Los "ídolos" son siempre inventados: de espaldas, con dorsales y cuerpos genéricos.
- Las camisetas llevan **solo los colores** que se indican, lisas o con franjas simples, sin escudo ni sponsor.
- Composición: dejá el **tercio inferior con poca información**, porque el juego pone texto encima. Además, la imagen se recorta a banner de 16:5, así que lo importante va en la franja central.
- Guardá todo en `assets/v31/` con el nombre exacto y agregá cada prompt a `assets/v31/PROMPTS.md`.
- **No toques JS, CSS ni HTML y no hagas commit.** Claude revisa, conecta y publica.

---

## Tanda 1 — Pantallas clave del recorrido (10)
1. `menu-pizarra.jpg`: el escritorio de un DT de noche, con una pizarra táctica de tiza (flechas y círculos sin letras), silbato, libreta y cronómetro. Detrás, desenfocada, una cancha iluminada.
2. `creacion-dt.jpg`: un vestuario vacío, con un saco de DT colgado, un banco, una pizarra limpia y luz cálida. Es el "empieza tu historia".
3. `llamada-oferta.jpg`: un celular vibrando sobre una libreta táctica en una mesa de cocina humilde, de noche. La pantalla tiene un brillo genérico, sin texto.
4. `sueno-club.jpg`: un hincha de espaldas mira desde afuera, a lo lejos, un gran estadio iluminado. La cerca está en primer plano y hay un trapo amarillo y negro genérico.
5. `firma-contrato.jpg`: primer plano de una mano firmando un contrato con lapicera sobre un escritorio de madera, con el estadio iluminado detrás, desenfocado.
6. `llegada-plantel.jpg`: un grupo de juveniles llega al primer entrenamiento en fila, con bolsos, visto desde detrás del DT (de espaldas, desenfocado), al atardecer.
7. `charla-plantel.jpg`: una ronda de jugadores juveniles en el césped escuchando al DT, que está de espaldas, con conos y pelotas.
8. `mitad-temporada.jpg`: el DT solo, sentado en una tribuna vacía, mirando la cancha con una carpeta en la mano. Melancólico y pensativo.
9. `entretiempo.jpg`: un vestuario en el entretiempo, con jugadores sentados, toallas, una pizarra con flechas de tiza y tensión.
10. `sala-prensa-grande.jpg`: la sala de conferencias de un club grande, con una mesa, micrófonos sin marcas, un panel de fondo liso oscuro y los flashes de los fotógrafos.

## Tanda 2 — Momentos de tensión y emoción (10)
1. `expulsion-dt.jpg`: un DT de espaldas camina hacia el túnel mientras la tribuna se le viene encima. Lluvia.
2. `palco-suspendido.jpg`: un DT mira el partido desde un palco vidriado, de espaldas, con un auricular. Impotencia.
3. `radio-cabina.jpg`: una cabina de radio deportiva con el micrófono encendido (luz roja), auriculares y la cancha detrás del vidrio.
4. `criticas-tribuna.jpg`: hinchas enojados, con los brazos en alto, la tribuna con humo y una bandera genérica sin texto.
5. `vestuario-puertas-cerradas.jpg`: una puerta de vestuario cerrada en un pasillo de estadio, con la luz que se filtra por debajo y voces.
6. `revancha-saludo.jpg`: dos entrenadores se dan la mano con tensión en el centro del campo, de perfil y sin caras reconocibles.
7. `festejo-banco.jpg`: el banco de suplentes salta a festejar un gol, con el DT abrazando a un ayudante, de espaldas.
8. `derrota-silencio.jpg`: los jugadores se agarran la cabeza en el césped después de un gol en contra en el último minuto. Estadio en silencio.
9. `escandalo.jpg`: un estacionamiento de estadio de noche con flashes de prensa alrededor de un auto. Sin patentes legibles.
10. `capitan-brazalete.jpg`: primer plano de un brazalete de capitán sobre una camiseta lisa, con manos ajustándolo.

## Tanda 3 — Los clásicos (8)
Siempre son dos tribunas enfrentadas, cada una con sus colores (bengalas, humo y papelitos), sin escudos ni texto, con la cancha en medio.
1. `clasico-espana.jpg`: azul y grana contra blanco.
2. `clasico-uruguay.jpg`: amarillo y negro contra blanco, azul y rojo.
3. `clasico-argentina.jpg`: azul y amarillo contra blanco y rojo.
4. `clasico-brasil.jpg`: rojo y negro contra blanco y negro.
5. `clasico-inglaterra.jpg`: rojo contra celeste.
6. `clasico-italia.jpg`: rojo y negro contra azul y negro.
7. `clasico-alemania.jpg`: rojo y blanco contra amarillo y negro.
8. `clasico-francia.jpg`: azul y rojo contra celeste y blanco.

## Tanda 4 — La historia de cada club grande (20)
Cada imagen es la **vitrina o el museo del club**: trofeos genéricos (copas de liga y copas internacionales con formas inventadas), camisetas históricas lisas en sus colores colgadas en marcos, y al fondo **tres o cuatro siluetas de ídolos inventados de espaldas**, con dorsales clásicos (10, 9, 5, 14), en los colores del club e iluminadas como en un museo. Nada reconocible de una persona real.
Nombre: `historia-<club>.jpg`. Colores:
- `historia-penarol.jpg`: amarillo y negro, a franjas verticales
- `historia-nacional.jpg`: blanco con detalles azules y rojos
- `historia-boca-juniors.jpg`: azul con franja horizontal amarilla
- `historia-river-plate.jpg`: blanco con banda roja diagonal
- `historia-flamengo.jpg`: rojo y negro, a franjas horizontales
- `historia-corinthians.jpg`: blanco y negro
- `historia-barcelona.jpg`: azul y grana, a franjas verticales
- `historia-real-madrid.jpg`: blanco con detalles dorados
- `historia-liverpool-fc.jpg`: rojo
- `historia-manchester-united.jpg`: rojo con detalles blancos
- `historia-milan.jpg`: rojo y negro, a franjas verticales
- `historia-juventus.jpg`: blanco y negro, a franjas verticales
- `historia-bayern-munchen.jpg`: rojo y blanco
- `historia-borussia-dortmund.jpg`: amarillo y negro
- `historia-paris-saint-germain.jpg`: azul marino con franja vertical roja
- `historia-marsella.jpg`: blanco y celeste
- `historia-inter-miami.jpg`: rosa y negro
- `historia-la-galaxy.jpg`: blanco y azul marino
- `historia-al-hilal.jpg`: azul con detalles blancos
- `historia-al-nassr.jpg`: amarillo y azul

## Tanda 5 — Clubes chicos y medianos (6)
1. `estadio-chico.jpg`: un estadio de 8.000 personas, de noche, con tribunas de cemento, pocas luces y tribuna lateral techada. Humilde pero con alma.
2. `estadio-medio.jpg`: un estadio de 25.000 personas, moderno y sencillo, lleno de noche.
3. `oficina-chica.jpg`: la sede de un club de barrio, con una mesa de fórmica, fotos enmarcadas viejas (sin caras reconocibles), un ventilador y trofeos chicos.
4. `oficina-media.jpg`: la oficina de un club mediano, ordenada, con vitrina de pocos trofeos y ventana a la cancha.
5. `cantera-chica.jpg`: una cancha de entrenamiento de tierra y pasto con pibes entrenando al atardecer y alambrado.
6. `ciudad-deportiva-media.jpg`: un predio con dos canchas de pasto, un vestuario de ladrillo y juveniles calentando.
