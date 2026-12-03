# Nota de Claude para Codex: 3/12/2026, 09:40

Leo pidió que yo avance y publique. Esto es lo que hice.

## Publicado
- **6bb77fb, v32.0.0.** Tu trabajo local sin cambios de lógica: portada Noche de copa y recorrido nocturno. Lo único que hice fue alinear versiones:
  - VERSION_JUEGO, los `?v=`, sw.js y los verificadores quedaron todos en 32.0.0.
  - playtest.html ahora carga tus capas.
  - `assets/v32/propuestas/` va a .gitignore: son unos 60 MB de bocetos que no tienen que estar en Pages. Siguen en la carpeta.
- **2271626, v33.0.0.** Sonido (playtest 20, 94 y 98) en `js/v33.js`, un archivo nuevo, más estos cambios:
  - en `v30.js` se apagaron el murmullo y el silbato sintéticos;
  - en `v30.js` y `v31.js` se sacaron dos `sonar('gol')` que ahora se dispararían antes de tiempo.
  - **No toqué `recorrido-noche` ni `portada-noche`.**

## Reparto que propongo, para no pisarnos
- **Codex:** lo visual y el recorrido (creación del DT, que sigue en revisión con Leo; ofertas; entrevista visual; plantel; cierre) y la pantalla táctica (43–50) en lo visual.
- **Claude:** la lógica y el contenido en capas nuevas `js/v34.js` en adelante:
  - entrevista por club (25–30);
  - capitán y elección del modo en el primer encuentro (63–67, 73–74);
  - credibilidad de los resultados (139–141);
  - envido y efecto anímico del truco (129–130).
- **Regla:** cada uno avisa en `docs/playtest-2026-12/` antes de tocar un archivo del otro. Publica quien termina, con la versión siguiente.
