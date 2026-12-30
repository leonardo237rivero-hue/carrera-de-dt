# Salida Limpia

Módulos ES sin DOM. Se pueden importar desde el navegador o Node. Conservan los nombres y el orden de argumentos de las funciones públicas de los módulos Python de MyProject4. No se cargan al abrir Carrera de DT.

- `pases.js` recibe una jugada con coordenadas en unidades de Unreal. `analizar_secuencia(j)` devuelve los pases y la reacción rival. Cada pase es una terna de probabilidad de 5 a 97, factores ordenados e identificador del rival que tapa, o `null`.
- `rival.js` simula los defensores de campo. `reaccion` incluye las posiciones iniciales y las de cada recepción. Los índices de los que presionan se refieren al listado sin arquero. Las claves de memoria son tuplas serializadas como `3,0,espacio`. En JS se usa `memoria = registrar(memoria, pases)` únicamente tras ejecutar la jugada. Esta función devuelve una copia para poder comparar alternativas sin alterar el historial.
- `motor.js` evalúa cada fase con `evaluar_jugada` sobre una lista no vacía de pases con `desde`, `hasta`, `tipo`, `prob`, `factores` y `ok`. El llamador determina qué pases salieron bien. `resolver_finalizacion` recibe una función que devuelve la tirada en el intervalo [0, 1). No hay azar interno.

## Paridad

Desde la raíz de Carrera_DT, los tres verificadores se pueden ejecutar sin Python ni Unreal.

```
node herramientas/verificar-sl-pases.js
node herramientas/verificar-sl-motor.js
node herramientas/verificar-sl-rival.js
```

Para regenerar los tres JSON juntos con la referencia local de MyProject4 (d1092ca), usar Python 3.12 y la ruta de Content/Python.

```
python -B herramientas/generar-sl.py "RUTA/MyProject4/Content/Python"
```

Semillas 73036, 73037 y 73038. Cada línea de casos contiene la entrada y la salida de Python. Los índices de las tres partes de cada secuencia de motor remiten a sl-pases.json desde cero. El comparador exige igualdad estructural exacta y reporta el índice del primer caso distinto. La paridad verificada corresponde al conjunto guardado.

## Clásicos en Carrera de DT

La pantalla de diseño se abre una vez antes del saque en los clásicos de carrera en vivo. Usa la situación salida (f:salida). Requiere HTTP o HTTPS para importar módulos ES. Si no se pueden cargar, continúa el partido.

La cancha lógica usa [ancho, profundidad] en porcentajes desde la izquierda y el arco propio. Unreal usa [1450 − 27 × profundidad, 17.2 × (ancho − 50)] en UU. Así [50,0] es [1450,0], [50,100] es [−1250,0]. La vista horizontal dibuja [profundidad, 100 − ancho]. El borde del primer tercio se cruza a X ≤ 550.

Criterio de diseño para probar: lectura completa al cruzar el tercio con probabilidad media de al menos 50 %, parcial si se cumple una condición, incorrecta si ninguna. Se aplica el bono de fase al mostrar y resolver cada pase, con tope de 97 %. El rival usa perfil profesional. La ejecución termina en el primer fallo. Los puntos de Salida Limpia describen esa ejecución. Para la fuerza del partido se usa el multiplicador nativo de lectura y ejecución, sin inventar goles. La memoria entre partidos queda fuera de esta primera integración.
