# Prensa real por país — 10 de diciembre de 2026

Pedido de Leo: nombres y logos reales. Implementación local en `recorrido-noche.js/css`, sin modificar los sucesos ni sus resultados.

| País | Debate / pregunta en sala | Críticas y cierre de temporada |
|---|---|---|
| España | El Chiringuito | MARCA y AS, alternando por temporada |
| Argentina | ESPN F90 | F90 en la tensión; el cierre conserva su diario anterior |
| Uruguay | El Espectador Deportes | El País y El Observador, alternando por temporada |

Los otros países conservan la presentación existente. La cabecera muestra club y temporada. Los personajes, declaraciones y situaciones pertenecen a la partida: se indica «Ficción de la partida». No se usan periodistas reales ni se incorporan noticias de los sitios.

La televisión usa un retrato ficticio del atlas existente, sin deformarlo; la radio muestra una onda decorativa que se detiene después de unas oscilaciones; el diario prescinde de la escena. La tensión deja sus tres decisiones visibles inmediatamente. El relato y los efectos de las opciones siguen siendo los originales.

## Origen de los logos

Archivos de identidad originales; no generados con IA. Los raster se redujeron a un máximo de 400 px de ancho y se guardaron como WebP con transparencia. Los SVG conservan los trazados originales.

- `chiringuito.webp`: [programa en Mediaset Infinity](https://www.mediasetinfinity.es/deportes/el-chiringuito/). [Archivo original](https://img-prod-api2.mediasetplay.mediaset.it/api/images/mst/v5/esp/MT000001220434/logo_horizontal/0/0?r=I1V5JO14tKXhe4vvrZBP82hFtQ0=).
- `f90.webp`: [ESPN F90 en Disney+](https://www.disneyplus.com/es-ar/browse/entity-a1a792ec-bd80-4808-969d-88375bbcc1c0). [Archivo original](https://disney.images.edge.bamgrid.com/ripcut-delivery/v2/variant/disney/a95537cb-95d6-4de1-bd39-cb201c6290d7/trim?format=webp&width=400).
- `espectador.webp`: [El Espectador Deportes, Uruguay](https://espectador.com/). [Archivo original](https://espectador.com/public/img/logo-white.png).
- `marca.svg`: SVG de la cabecera original de [MARCA](https://www.marca.com/), elemento `.ue-c-ns__logo`.
- `as.svg`: [ficha y créditos del archivo Diario AS en Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Diario_AS.svg). [SVG original](https://upload.wikimedia.org/wikipedia/commons/d/d8/Diario_AS.svg).
- `el-pais.svg`: símbolo `ep-site-logo` de [El País / Ovación, Uruguay](https://www.elpais.com.uy/ovacion), exportado como SVG autónomo en blanco.
- `observador.webp`: [media kit oficial de El Observador](https://mediakit.elobservador.com.uy/). [Archivo original](https://mediakit.elobservador.com.uy/img/logo-eo-2.png). Isotipo EO con el nombre completo junto a él; fondo claro propio para conservar su color y legibilidad.

Consulta de fuentes: 10/12/2026. Las marcas pertenecen a sus respectivos titulares; esta incorporación no representa afiliación con los medios.

## Pruebas y alcance

- 1024×768 y 768×1024: tres países × periodista/críticas; logos cargados, tres acciones visibles, sin desborde horizontal, una decisión ejecutada en cada caso.
- Entre 57 y 67 palabras visibles en estas tensiones (no es una medida de todo el recorrido).
- Segunda temporada: AS y El Observador correctamente seleccionados.
- Sala de prensa: una sola cabecera, sin duplicación; observación visual no cambia `S`.
- Movimiento reducido: animación desactivada. Sin errores JavaScript en las pruebas.
- Capturas locales en `assets/v32/propuestas/prensa-paises/` (carpeta de propuestas ignorada por Git).

Pendiente para Claude: incorporar los siete archivos al caché al publicar. No se tocó `sw.js`. Si se quiere personalización narrativa según medio, tamaño de club o trayectoria, se necesita contenido en sus capas: esta tanda personaliza la presentación, sin inventar consecuencias ni modificar textos de vNN.js. Para el cierre argentino hace falta definir un diario; F90 sólo se usa como programa, no como periódico.
