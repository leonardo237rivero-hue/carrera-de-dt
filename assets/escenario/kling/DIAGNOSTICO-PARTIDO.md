# Partido en vivo — diagnóstico (Claude, 23/12)
Capturas: vivo-ipad.jpg (1180x820) y vivo-cel.jpg (844x390), River vs Racing, minuto 30-33.

1. **En la cancha no pasa nada.** Pasto vacío: sin jugadores ni pelota. El gol es una línea de texto («¡Entró!»), sin imagen. Es el problema principal.
2. **La composición está partida en dos.** La foto de la tribuna (de frente) y el pasto (en ángulo) no comparten perspectiva, y hay una línea oscura en el horizonte. Las partículas blancas parecen polvo o ruido.
3. **El DT es un recorte pegado.** No toca el piso, cambia de tamaño entre poses y el abrigo tiene facetas tipo low-poly. No se siente parte de la escena.
4. **El HUD parece una web.** Marcador en caja oscura, «MONUMENTAL» flotando. El panel de eventos tapa un cuarto de la pantalla (medio cuerpo en el celular) y tiene botones de reproductor (pausa, ×1, play).
5. **Ritmo:** minutos sin nada visual, y después los goles amontonados en texto.

## Hacia dónde
- **Momentos con video (Kling):** gol, atajada, palo, festejo. 2-4 s. Planos de detalle genéricos para los 89 clubes (LEEME, sección 5) y planos con camiseta para los clubes prioritarios.
- **Entre momentos:** usar los datos reales del motor (window.mapaPartido / tmp.vivo.ev con la zona de cada llegada). Mostrar dónde ocurre cada llegada: siluetas y pelota en la zona, o una cámara que se mueve hacia ese sector.
- **HUD de transmisión:** marcador chico arriba a la izquierda, sin caja, estilo TV. Eventos en una línea que aparece y se va. Controles que se ocultan solos.
- **DT integrado:** con la misma luz que el estadio y apoyado en el área técnica, en una capa de profundidad propia (ya hay zoom y foco de 73.6).
