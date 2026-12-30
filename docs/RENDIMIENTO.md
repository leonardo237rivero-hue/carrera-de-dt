# Arranque en celular · 73.40

Chrome en PC, ventana táctil de 390 × 844, HTTP/1.1 local con gzip, perfil 4G de 10 Mbps de bajada, 3 de subida y 80 ms de latencia. Contexto nuevo, sin service worker ni limitación de CPU. Ejecutar `node herramientas/medir-carga.cjs --escenas` desde la raíz con Chrome y Playwright. Para repetir la base, usar el mismo instrumento con el árbol 24aca38.

| Indicador | Antes | Después |
|---|---:|---:|
| Primera pintura de contenido | 2,57 s | 1,20 s |
| Tráiler reproduciéndose o menú directo | 4,08 s | 2,98 s |
| Menú habilitado | 9,59 s | 2,99 s |
| Datos recibidos hasta el menú (CDP) | 8,49 MB | 1,31 MB |
| Tamaño de recursos únicos solicitados hasta 1,8 s después | 16,27 MB | 4,05 MB |

Se omite el tráiler apenas empieza en la base. En celular ahora se abre desde Ajustes. La portada deja usar los botones durante la intro. El primer fotograma ya está en el HTML. Los dos fondos originales pasan de 132 a 35 kB en WebP y se usan los videos chicos existentes. El objetivo se logró en esta corrida. En pruebas intermedias el menú varió entre 2,58 y 3,56 s. Falta controlar percentiles en equipo físico y servidor público.

## Coste por recorrido

MB decimales de arte adicional solicitado, sin contar URLs ya vistas en portada. Desde revisión de clubes con Peñarol hasta 1,1 s después de DOMContentLoaded. Incluye pasos intermedios del simulador, no representa el costo aislado de cada pantalla ni una descarga completa de video.

| Destino | MB |
|---|---:|
| Creación | 2,95 |
| Ofertas | 3,98 |
| Entrevista | 4,91 |
| Idea | 4,57 |
| Firma | 4,88 |
| Charla | 7,61 |
| Previa | 5,17 |
| Prensa | 5,28 |
| Plantel | 6,67 |
| Plan | 6,01 |
| Mercado | 5,56 |

La precarga de pinturas apunta solo al vestuario inicial. Las tensiones se piden al abrirse. El catálogo del service worker ya no se descarga entero en segundo plano. Conserva el código y hasta 96 entradas de arte por orden de ingreso, incluidos audio y escudos. El límite es por cantidad, no por bytes. Sin conexión pueden faltar escenas no visitadas o expulsadas. Los videos siguen fuera de caché.

Próximo ahorro a medir en el dispositivo de Leo, separar la descarga de gestos de charla y retratos del plantel por visibilidad.
