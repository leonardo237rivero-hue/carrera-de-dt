# Portada Noche de copa — implementación local
2 de diciembre de 2026.

Leo autorizó pasar de bocetos a implementación. Primera entrega: portada aprobada. Las pantallas de continuidad-06 están rechazadas y no se implementaron.

Se conserva la inicialización anterior y sus rutas de nueva carrera, continuar y duelo. La presentación usa portada-noche.js y portada-noche.css, aislados del resto. Fondo JPG de 203660 bytes; texto, foco y ajustes son HTML funcional. Fondo incorporado a precaché y revisión del service worker actualizada. Sin publicación ni commit.

Verificado en Edge sin ventana con perfil aislado: escritorio 1440×900 y móvil 390×844; nueva carrera abre creación guiada; duelo abre su pantalla; continuar está deshabilitado sin partida; hover y teclado mueven selección; ajustes abre/cierra con Escape; idioma inglés; movimiento reducido; cero errores JS en esos recorridos. Verificación de caché: 69 recursos JS/CSS. No se probó reanudar una campaña completa ni audio audible ni un dispositivo físico.

La portada no confirma la implementación de oferta, entrevista, plantel, firma o vestuario: siguen pendientes. La táctica animada requiere una nueva adaptación fiel al arte aprobado, sin el prototipo descartado.

## Fondo
Herramienta image_gen integrada; referencia: propuestas/libro-arte-oro/02-noche-de-copa.png. Conversión PNG→JPG a calidad 85, sin retocar la escena por código.

Prompt: Edit this approved videogame menu reference into its clean background asset. Remove ALL text, ALL lettering, UI, gold selection marker, decorative text rules and selection glow. Reconstruct dark concrete wall behind menu text and wet floor behind footer seamlessly. Preserve exact tunnel geometry, left dark wall, rails, camera, football pitch, lights, night sky, black and restrained gold photographic grade. No new objects or people. Landscape 1672x941. ONLY photographic scene with zero text or UI.
