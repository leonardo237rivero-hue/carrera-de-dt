## Actualización — Thmanyah sustituye a SSC (10/12/2026)

Confirmado por Claude: la narrativa de v59 ya utiliza thmanyah. El mapa visual ahora usa el mismo identificador, nombre Thmanyah y tipo tv. Arriyadiyah y el resto de países mantienen su selección.

- Archivo nuevo: assets/v32/medios/thmanyah.webp — 480×180, WebP calidad 92, transparencia, 5.968 bytes.
- Fuente primaria: [web corporativa de Thmanyah](https://company.thmanyah.com/), imagen de cabecera.
- [SVG original](https://company.thmanyah.com/wp-content/themes/thmanyah/assets/images/thmanyah-logo.svg). Se rasterizó y redujo conservando trazos y proporción; no se generó ni reconstruyó el logo.
- Letras negras sobre apoyo claro en la interfaz nocturna. Identificación accesible: Thmanyah.
- SSC queda como archivo histórico sin uso en el mapa visual; Claude puede retirarlo del caché al integrar. No se modificó sw.js.
- Verificados periodista, críticas, sala y cierre en 1024×768 y 768×1024: texto y cabecera coinciden; Arriyadiyah sigue en críticas/cierre. Controles operativos, logos cargados, sin errores JS ni desborde horizontal; S estable ante la actualización visual.

---

# Prensa internacional — fuentes y alcance

10/12/2026. Ampliación de la presentación de prensa de v59/v60. Sólo archivos de Codex; se conservan la narrativa, decisiones y resultados de Claude.

| País | Programa | Publicaciones, en orden de alternancia |
|---|---|---|
| Brasil | Os Donos da Bola | Lance! |
| Inglaterra | talkSPORT | The Sun, The Times |
| Italia | Sky Sport 24 | La Gazzetta dello Sport, Corriere dello Sport |
| Alemania | Doppelpass | Kicker, Bild |
| Francia | L'Équipe du Soir | L'Équipe |
| Estados Unidos | ESPN FC | The Athletic (digital) |
| Arabia Saudita | SSC | Arriyadiyah |

Se selecciona con S.club.p; la primera temporada usa la primera publicación y la segunda la siguiente. Misma fórmula e identificadores que js/v59.js. La cabecera se aplica a las tensiones, a la sala de prensa y al cierre. The Athletic usa una composición digital sin la imagen televisiva. No se modifican los textos de v59; allí todavía se dice «Tapa de The Athletic», que Claude puede adaptar a «En The Athletic» si prefiere.

## Casos para revisión editorial

- **Doppelpass:** no se consiguió un archivo independiente del programa con procedencia y versión inequívocas. Se utiliza el logo original de **SPORT1**, con «Doppelpass» escrito al lado. El texto alternativo identifica SPORT1, sin presentarlo como un logo propio de Doppelpass. Archivo: doppelpass.webp. No se incorporó una marca de patrocinador antigua.
- **L'Équipe du Soir:** se utiliza la marca original **L'Équipe** junto al nombre completo del programa. No se inventó ni reconstruyó un logo del programa. Comparte equipe.webp con el diario.
- **Os Donos da Bola:** identidad original archivada en Wikipedia en portugués. Es una pieza ilustrada, no un retrato real ni una generación nueva. Band bloqueó la descarga de su página; esta versión no queda certificada como la gráfica más reciente de 2026. [Página oficial del programa](https://www.band.com.br/programas/os-donos-da-bola).
- **SSC:** se mantiene el identificador pedido, pero conviene revisar la elección para una ambientación actual. La [ficha de Saudi Sports Company](https://en.wikipedia.org/wiki/Saudi_Sports_Company) registra cierre el 5/10/2025; la [fuente citada sobre el cierre](https://adennews.net/169545) también informa el cese de emisiones; conviene decidir si el juego conserva esa referencia histórica. El logo sí tiene procedencia verificable desde ssc.tv, archivado en Commons, y se contrastó con la [identidad publicada por el estudio WORKS](https://works.design/project/saudi-sports-company/). No se cambió SSC por otro medio ni se tocó su narrativa.

## Archivos y procedencia

Se rasterizaron los trazados originales o redujeron sus imágenes a WebP, calidad 92, máximo 480×240, conservando proporción. No hay logos generados con IA. Fondos de apoyo claros para marcas oscuras; colores originales conservados. 16 archivos, 109.832 bytes en total. Los archivos y marcas pertenecen a sus respectivos titulares; no se presupone afiliación.

| Archivo | Fuente original | Ficha de créditos cuando corresponde |
|---|---|---|
| `athletic.webp` | [Origen](https://upload.wikimedia.org/wikipedia/commons/9/93/The_Athletic_wordmark_white.svg) | [Ficha y créditos](https://commons.wikimedia.org/wiki/File:The_Athletic_wordmark_white.svg) |
| `bild.webp` | [Origen](https://www.bild.de/) · SVG extraído de cabecera | Sitio de la marca/editora |
| `corriere.webp` | [Origen](https://www.corrieredellosport.it/) · SVG extraído de cabecera | Sitio de la marca/editora |
| `donos.webp` | [Origen](https://upload.wikimedia.org/wikipedia/pt/d/d4/Os_Donos_da_Bola.jpg) | [Ficha y créditos](https://pt.wikipedia.org/wiki/Ficheiro:Os_Donos_da_Bola.jpg) |
| `doppelpass.webp` | [Origen](https://www.sport1.de/wp-content/images/sport1-logo.svg?ver=1795694780) | Sitio de la marca/editora |
| `equipe.webp` | [Origen](https://upload.wikimedia.org/wikipedia/commons/3/3e/Logo-lequipe.svg) | [Ficha y créditos](https://commons.wikimedia.org/wiki/File:Logo-lequipe.svg) |
| `espnfc.webp` | [Origen](https://upload.wikimedia.org/wikipedia/commons/5/56/ESPN_FC_logo.jpg) | [Ficha y créditos](https://commons.wikimedia.org/wiki/File:ESPN_FC_logo.jpg) |
| `gazzetta.webp` | [Origen](https://components2.gazzettaobjects.it/rcs_gaz_gazzetta-layout/v2/gazzetta-common/assets/img/ext/logos/logo-gazzetta-tutto-il-rosa-130anni_dsk.svg?v=c716cd670e29bf4b75b3af7e2f5eb4d5) | Sitio de la marca/editora |
| `kicker.webp` | [Origen](https://www.olympia-verlag.de/site/assets/files/11312/kicker_logo_2024.png) | Sitio de la marca/editora |
| `lance.webp` | [Origen](https://lncimg.lance.com.br/assets/lance-global/v1/logo_lance_amarelo.svg) | Sitio de la marca/editora |
| `riyadiyah.webp` | [Origen](https://arriyadiyah.com/v5/images/arriyadiyah-logo-w-r.svg) | Sitio de la marca/editora |
| `skysport24.webp` | [Origen](https://upload.wikimedia.org/wikipedia/commons/d/df/Sky_Sport_24_-_Logo_2026.svg) | [Ficha y créditos](https://commons.wikimedia.org/wiki/File:Sky_Sport_24_-_Logo_2026.svg) |
| `ssc.webp` | [Origen](https://upload.wikimedia.org/wikipedia/commons/2/2f/Saudi_Sports_Company_Logo.svg) | [Ficha y créditos](https://commons.wikimedia.org/wiki/File:Saudi_Sports_Company_Logo.svg) |
| `sun.webp` | [Origen](https://www.thesun.co.uk/sport/) · SVG extraído de cabecera | Sitio de la marca/editora |
| `talksport.webp` | [Origen](https://talksport.com/wp-content/themes/talksport/images/sunmasthead.svg) | Sitio de la marca/editora |
| `times.webp` | [Origen](https://www.news.co.uk/app/uploads/2021/11/TheTimes.png) | Sitio de la marca/editora |

## Verificación

1024×768 y 768×1024: 42 tensiones (periodista y críticas en temporadas 1/2), 14 salas y 14 cabeceras de cierre. Se comprobaron logos, alternancia, tres opciones y ejecución de una decisión por tensión; sin desborde horizontal, sin errores JS y sin alteraciones de S por la capa visual. Movimiento reducido: sin animación de escena ni onda. Capturas y reporte en assets/v32/propuestas/prensa-internacional/ (local, ignorado por Git).

El verificador del caché existente pasa (91 scripts/estilos); los 16 logos nuevos todavía deben añadirse a sw.js por Claude.
