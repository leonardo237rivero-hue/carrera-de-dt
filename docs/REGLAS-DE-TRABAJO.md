# Reglas de trabajo — Carrera de DT

27/12/2026 · Claude coordina. Vale para todos: Claude (en cualquier chat), Astra (ChatGPT/Codex) y el trabajo con Kling.

## Una sola carpeta

**La única carpeta de trabajo es:**
`C:\Users\Leona\OneDrive\Documents\ChatGPT\Videojuegos\Carrera_DT`

- Es el repositorio que publica GitHub Desktop en github.com/leonardo237rivero-hue/carrera-de-dt.
- Astra trabaja acá. Claude trabaja acá.
- La copia de Obsidian (`D:\Obsidian\Segundo cerebro\raw\Proyectos videojuegos\Carrera DT`) es vieja (versión 9, 133 versiones atrás). **No se trabaja ni se guarda nada ahí.**

## Dónde va cada cosa

| Qué | Dónde |
| --- | --- |
| Código y arte que usa el juego | en su lugar dentro de la carpeta (`js/`, `css/`, `assets/escenario/...`) |
| Taller de Kling: videos, referencias, pruebas, tráiler | `assets/escenario/_taller/` (git lo ignora: no se publica) |
| Taller de Kling traído de Obsidian el 27/12 | `assets/escenario/_taller/kling/` |
| Notas para otra IA | `docs/` (por ejemplo `docs/BRIEF-ASTRA-MOTOR-SENTIDO.md`) |

Un video de Kling que entra al juego se copia, comprimido, a su lugar publicado (por ejemplo `assets/escenario/kling/videos/`) y se agrega al juego con su versión.

## Quién toca qué

- **Claude:** lógica del juego (`js/vNN.js`, `js/sentido.js`, motor, partidos, dificultad), el portero de la IA (`ia/`), verificadores, revisión y **todos los push**.
- **Astra:** arte y presentación 2.5D (`js/escenario-25d.js`, `css/escenario-25d.css`, `assets/escenario/`).
- **Kling:** lo maneja Leo, con la preproducción de Claude. Lo que sale va a `_taller` hasta que Leo lo aprueba.

## Cómo se publica

1. Cada paso cerrado sube la versión (`js/ciclo.js`, `sw.js`, `index.html`, `herramientas/playtest.html`, `verificar-cache.js`, `verificar-game-design.js`).
2. Se corren todos los verificadores: `node herramientas/verificar-*.js`.
3. Se hace un commit local con un mensaje corto en castellano.
4. Claude revisa, prueba y hace el push con GitHub Desktop.
5. Nunca más de 20 minutos algo a medias sin commit.
