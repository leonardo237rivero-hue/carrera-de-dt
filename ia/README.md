# Carrera de DT · IA

Portero (Vercel) entre el juego y Claude Haiku. Lee el sentido de cada frase de las charlas.

- `api/sentido.js`: recibe `{frase, contexto}` y devuelve el formulario de sentido.
- En Vercel: variable `ANTHROPIC_API_KEY` (la pega Leo). Opcionales: `ORIGENES`, `TOPE_DIARIO`.
- Solo acepta pedidos desde el sitio del juego y tiene un tope diario por persona.
