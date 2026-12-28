# Para Astra: el motor de sentido y cómo hacerlo visible

27/12/2026 · lo escribió Claude, a pedido de Leo. Leelo entero antes de tocar escenas de charla.

## 1. Dónde está el juego hoy

- **Publicado:** 73.19.0 (commit `07520ff`), más el portero de la IA en `ia/` (`4e36e36`).
- **Lo último tuyo:** de 73.10 a 73.17: portada en el centro de la cancha, selección de edad con los cuatro DT bajo la lluvia, entrada con vuelo de cámara, charla del entretiempo y los seis pasos de inicio con el mismo estilo.
- **73.18.0** (otra sesión de Claude): el tráiler aparece al entrar al juego y se funde con la portada con un toque.
- **73.19.0** (Claude): el **motor de sentido**, `js/sentido.js`. Es lo que este documento te pide hacer visible.
- **Kling y el tráiler:** todo el método, las reglas de estilo de Leo y lo que no funcionó está en `assets/escenario/_taller/trailer-2026-12-27/TRASPASO-A-CHATGPT.md`. Leelo. Resumen: estilo Arcane (pintura, textura, modelado; ni caricatura ni foto), la cara es siempre la del DT del festejo, actuación contenida, no tan oscuro, sin filtros ni elementos pegados, escenas estándar para todos los clubes.
- **Mientras Kling no esté listo para las reacciones, el arte de las reacciones lo hacés vos** con lo que ya tenés en 2.5D (poses, gestos, encuadres).

## 2. Qué hace el motor (lo que Leo pidió)

Leo quiere que, cuando habla (dictado o escrito), el juego entienda **el sentido** de cada frase, no las palabras, y que **quien escucha reaccione en vivo**. Es el diferencial del juego.

- Cada frase se traduce a un formulario: acto (orden táctica, motivar, calmar, exigir, culpar, elogiar, autocrítica, prometer, amenazar, preguntar, broma, identidad), destinatario (el grupo o un jugador por nombre o puesto), postura (nosotros, ustedes, yo), energía, calidez, exigencia, concreción, encaje con el marcador, credibilidad y riesgos (insulto, ironía, promesa imposible, frase hecha).
- **La IA entiende, el juego decide.** El motor calcula cómo le cae la frase a cada oyente según su carácter (`frio`, `lider`, `nervioso`, `agrandado`, `calenton`, `tranquilo`, más `presidente`, `periodista` y `hinchada`), su confianza en el DT y lo que ya escuchó.
- Funciona al instante y sin internet. Cuando Leo encienda la IA en línea (Claude Haiku, por el portero de `ia/`), la lectura mejora sola. Vos no tenés que hacer nada distinto.
- Plan completo: el documento «Motor de sentido — charlas que se entienden en tiempo real» (Leo lo tiene).

## 3. El contrato: lo que recibís

```js
// 1) Abrir una escucha al empezar cada escena de habla
const ses = MotorSentido.nuevaSesion({escena:'vestuario', contexto:{fase:'entretiempo'}});
//    escena: 'vestuario' | 'arenga' | 'entretiempo' | 'presidente' | 'directiva' | 'prensa' | 'presentacion'
//    El contexto del partido (marcador, minuto) lo toma solo si hay partido en vivo.

// 2) Pasarle el texto completo cada vez que cambia (dictado parcial o tipeo)
ses.escuchar(textarea.value);            // mientras habla
ses.escuchar(textarea.value,{final:true}); // al tocar Listo

// 3) Al cerrar
const {informe} = ses.terminar();       // por oyente: total, frase que más pesó, estado final
```

Si tu editor es `#discurso-libre`, ya se escucha solo: no hace falta el paso 2.

**Eventos en `window`:**

| Evento | Cuándo | `detail` |
| --- | --- | --- |
| `sentido:micro` | cada ~0,3 s mientras habla | `{texto, nombrados:[nom], energia 0..2}` |
| `sentido:frase` | al cerrar cada frase (punto o pausa de 0,7 s) | `{frase, sentido, reacciones, clima}` |
| `sentido:final` | al terminar | `{frases, informe}` |

**Cada reacción:** `{id, nombre, rol ('capitan'|'jugador'|'presidente'|'periodista'|'hinchada'), perfil, estado, intensidad (1 leve | 2 fuerte), demora (ms), valor, primerPlano}`.

**Estados:** `atento` · `acuerdo` · `encendido` · `duda` · `incomodo` · `cerrado` · `desafiante`.

**Puente con lo que ya tenés:** `MotorSentido.tipoEscena(estado, sentido)` devuelve tus tipos actuales (`escucha`, `grupo`, `tarea`, `tension`, `pregunta`). Podés reemplazar `intencion(texto)` de `escenario-25d.js` por esto hoy mismo, sin arte nuevo.

**`clima`:** el ánimo del grupo, de −4 a +4 aprox. (el capitán pesa doble). Sirve para la luz, el sonido y los de atrás.

## 4. Cómo hacerlo visible, escena por escena

Regla general: **reacciona quien corresponde, cuando corresponde, y no todos a la vez.** Respetá la `demora` de cada uno (el líder reacciona primero, el nervioso tarde). Una reacción fuerte no se pisa hasta que termina. Sin números en pantalla: las reacciones son la devolución.

| Escena | Oyentes | Qué se ve |
| --- | --- | --- |
| **Charla y arenga (los 22)** | 5 en primer plano (`primerPlano:true`: capitán + los de más rating) y el resto como grupo | Los 5 con gesto propio según su estado. Los de atrás, en 2 o 3 capas, se mueven juntos según el `clima` (escuchan, se encienden, se apagan), con desfase. Si Leo nombra a alguien (`sentido:micro.nombrados`), ese levanta la vista al instante y pasa adelante en foco (tu zoom y foco de 73.6). |
| **Entretiempo (pizarra)** | los mismos | Con `acto:'orden_tactica'` y `concrecion:2`, miran la pizarra; si la orden es a un jugador, él se acerca a la pizarra. Con `duda`, se miran entre ellos. |
| **Presidente / director deportivo** | 1 (`presidente`) | Sus poses ya existen: escucha → `atento`; asiente → `acuerdo`; se inclina adelante → `encendido`; frunce el ceño → `duda`; se cruza de brazos → `cerrado` o `incomodo`. La credibilidad baja con promesas imposibles: ahí se cruza de brazos aunque la frase sea «linda». |
| **Prensa (F90 / conferencia)** | `periodista` | Con frase hecha, mira el reloj o el celular (`duda`). Con ironía, promesa imposible o culpa, se le prende la mirada (`encendido`): hay titular. El `resumen` del sentido sirve de base para el zócalo del titular. |
| **Presentación ante la hinchada** | `hinchada` + 5 jugadores | La tribuna sube o baja de volumen e intensidad con su estado. La identidad y la energía la encienden; las frases hechas la enfrían. |

**Gestos que hacen falta por personaje** (para la versión 2.5D ahora y para pedirle a Kling después; cada uno empieza y termina en la pose de espera, así se encadenan):

| Estado | Gesto |
| --- | --- |
| atento | levanta la vista |
| acuerdo | asiente |
| encendido | se endereza, aprieta el puño o golpea el banco |
| duda | mira a un compañero |
| incomodo | mira el piso |
| cerrado | se cruza de brazos |
| desafiante | levanta el mentón y sostiene la mirada |

## 5. Qué NO hacer

- No toques `js/sentido.js` ni `ia/`: son de Claude. Si te falta un dato en el evento, pedilo.
- No muestres puntajes ni barras mientras habla. La devolución es cómo reaccionan.
- No inventes una reacción si el evento no llegó: el estado por defecto es `atento`.
- No uses texto en pantalla para explicar la reacción mientras habla. Si hace falta algo, una línea chica con el `resumen` («Le pide calma al grupo»), y solo si Leo lo aprueba.

## 6. Orden sugerido

1. **Charla del entretiempo:** reemplazar `intencion()` por los eventos, con los 5 en primer plano y el grupo por `clima`. Es la escena que más se usa. Commit.
2. **Presidente:** mapear sus poses a los estados. Commit.
3. **Arenga y presentación.** Commit.
4. **Prensa.** Commit.

Misma regla de siempre: subí la versión en cada paso, pasá los verificadores (ahora son 10, con `verificar-sentido.js`), hacé un commit local y nunca dejes más de 20 minutos algo a medias. Claude revisa y hace el push.
