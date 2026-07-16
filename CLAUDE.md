# ESLABONES — Laboratorio de álgebra manipulable

## Qué es este proyecto

**Eslabones** es una aplicación web educativa de práctica matemática para una estudiante de I° Medio (Chile), complemento digital del cuaderno impreso *"Del número a la ecuación"*. Su tesis pedagógica: cada concepto algebraico tiene un **modelo concreto** (un ancla visual: la balanza, el rectángulo del área, el cuadrado dividido, el mapa cartesiano), y la retroalimentación ante el error nunca es "incorrecto" sino **el modelo concreto renderizado con los números del ejercicio**, mostrando visualmente qué se rompió.

La app organiza el contenido como una **cadena de 10 eslabones** (módulos), donde cada uno depende de los anteriores. Los módulos 5, 7, 9 y 10 llevan estrella (★): son contenido directo de una prueba real.

**Usuaria objetivo:** una estudiante con perfil TEA. Esto define reglas de diseño estrictas (ver sección Diseño). No es negociable ninguna de ellas.

**Este archivo es la especificación completa.** Ejecuta las fases en orden. No inventes features fuera de esta especificación. Ante ambigüedad, elige la opción más simple y la que implique menos estímulos.

---

## FASE 0 — Bootstrap del proyecto

Ejecuta estos pasos exactamente. Si este archivo no está ya dentro de un directorio `eslabones/`, créalo y trabaja ahí.

```bash
# 1. Scaffold (desde el directorio padre; si ya estás en eslabones/, adapta)
npm create vite@latest eslabones -- --template react
cd eslabones
# (mueve este CLAUDE.md dentro de eslabones/ si no lo está)

# 2. Dependencias (mínimas, no agregues otras sin justificación)
npm install
npm install idb-keyval
npm install -D gh-pages vitest

# 3. Git y GitHub (asume gh CLI autenticado; si no está disponible,
#    haz git init + commit y deja instrucciones manuales en el README)
git init
git add -A
git commit -m "Bootstrap Eslabones"
gh repo create eslabones --public --source=. --push
```

Configura `vite.config.js` con `base: '/eslabones/'` (requerido por GitHub Pages).

En `package.json` agrega scripts:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist",
"test": "vitest run"
```

Al final de cada fase: `npm run test` (verde), `npm run build` (sin errores), commit descriptivo, `npm run deploy`, y reporta la URL (`https://<usuario>.github.io/eslabones/`).

**Criterio de cierre de Fase 0:** la app Vite por defecto desplegada y accesible en la URL de GitHub Pages.

---

## Restricciones técnicas

- **React 18 + Vite. Sin backend, sin cuentas, sin analytics, sin llamadas de red.** Todo corre en el dispositivo.
- **Persistencia:** IndexedDB vía `idb-keyval`. Nada de localStorage.
- **Sin librerías adicionales:** sin router (navegación por estado + hash manual), sin Tailwind, sin librería de gráficos. Los modelos visuales son **SVG hecho a mano** en componentes React. CSS plano en un solo `styles.css` con custom properties.
- **Mobile-first:** se usará principalmente en celular y computadores de colegio. Targets táctiles ≥ 44px. Todo funciona con tap, nada requiere hover ni teclado físico (los inputs numéricos abren teclado numérico: `inputMode="numeric"` o `"decimal"`; aceptar coma decimal chilena).
- **Tests obligatorios:** cada generador de ejercicios y cada validador tiene tests unitarios en vitest (corrección matemática, restricciones de rango, sin divisiones por cero, soluciones enteras donde se exige). La matemática incorrecta es el peor bug posible en este proyecto.

### Estructura de archivos

```
src/
  main.jsx
  App.jsx                 # navegación por estado: 'cadena' | módulo activo
  styles.css              # tokens + estilos globales
  lib/
    storage.js            # wrappers de idb-keyval (ver esquema)
    mastery.js             # lógica de dominio (ver criterio)
    cadena.js              # definición declarativa de los 10 módulos
    generators/
      m01_signos.js  m02_fracciones.js  m03_distributiva.js
      m04_letra.js   m05_semejantes.js  m06_binomios.js
      m07_notables.js m08_despeje.js    m09_plano.js  m10_sistemas.js
      generators.test.js
  components/
    Cadena.jsx            # home: los 10 eslabones con estado
    Modulo.jsx            # shell de módulo: tabs Explora | Practica
    Practica.jsx          # loop genérico de práctica
    inputs/
      NumInput.jsx        # campo numérico (acepta coma decimal)
      PolyInput.jsx       # [__]x² + [__]x + [__]  (coeficientes)
      FracInput.jsx       # [__]/[__]
      OpcionInput.jsx     # botones de opción (para clasificar casos)
    anclas/               # feedback visual: cada ancla recibe los números del ítem
      RectaNumerica.jsx   BarraFraccion.jsx  RectanguloArea.jsx
      CajaLetra.jsx       Frutas.jsx         CuadradoBinomio.jsx
      Balanza.jsx         PlanoCartesiano.jsx DosRectas.jsx
    explora/              # un componente de exploración por módulo
```

### Tokens de diseño (styles.css)

```css
:root {
  --bg: #F7F5EF;      /* papel */
  --card: #FFFFFF;
  --ink: #26251F;
  --soft: #6B6A63;
  --line: #E2DFD5;
  --azul: #1E5F9E;   --azul-bg: #E3EEF8;
  --teal: #0F6E56;   --teal-bg: #E0F3EC;
  --ambar: #B4720F;  --ambar-bg: #F9EED8;
  --coral: #9A3C1C;  --coral-bg: #F6E6DE;
}
```

Tipografía: system-ui. Jerarquía sobria, mucho aire, una idea por pantalla.

---

## Reglas de diseño (perfil TEA — obligatorias)

1. **Predictibilidad total:** los 10 módulos tienen exactamente el mismo layout (título → tabs Explora/Practica → contenido). Ningún módulo sorprende con estructura distinta.
2. **Una cosa por pantalla:** en Practica se muestra UN ejercicio a la vez. Sin listas de ejercicios, sin distractores laterales.
3. **Sin presión temporal:** cero cronómetros, cero cuentas regresivas.
4. **Sin sonido.** Sin autoplay de nada.
5. **Lenguaje literal y breve.** Nada de "¡Ups!" ni exclamaciones excesivas. Correcto: "Correcto." / Incorrecto: "Aún no. Mira el modelo:".
6. **Sin gamificación decorativa:** prohibidos puntos, rachas, avatares, confeti, niveles. El único progreso visible es el estado de los eslabones en la cadena.
7. **Animaciones funcionales y lentas** (300–600ms), solo cuando explican algo (el peón caminando la recta, la balanza inclinándose). Respetar `prefers-reduced-motion`.
8. **El error nunca se castiga visualmente:** sin rojo estridente, sin X gigante. El feedback de error es el ancla visual + una frase que dirige la mirada ("¿ves los dos rectángulos que faltaron?").

---

## Arquitectura de la experiencia

### Pantalla Cadena (home)

Lista vertical de los 10 eslabones. Cada uno muestra: número, nombre, ★ si aplica (5, 7, 9, 10), y su estado:
- **Nuevo** (círculo vacío)
- **En práctica** (círculo medio lleno)
- **Dominado** (círculo lleno + ✓)

Bajo la lista, la leyenda: "★ = contenido directo de la prueba. Los demás son la base que los sostiene." Tap en un eslabón → abre su módulo. Todos los módulos están siempre desbloqueados (la cadena sugiere orden, no lo impone).

### Pantalla Módulo

Header con nombre y ★ si aplica. Dos tabs:

- **Explora:** el modelo concreto manipulable (deslizadores/botones ±). Sin evaluación, sin registro. Es el patio de juego del ancla.
- **Practica:** el loop de ejercicios generados (ver abajo).

### Loop de Practica (componente genérico `Practica.jsx`)

1. Pide un ítem al generador del módulo.
2. Renderiza enunciado + el input que el ítem declare (`num`, `poly`, `frac`, `opcion`, `punto` — este último solo M9: tap sobre el plano).
3. La estudiante responde → botón "Comprobar".
4. **Si es correcto:** "Correcto." + micro-confirmación sobria (el ancla en estado resuelto, 500ms) → botón "Siguiente". Registra intento `{correcto: true}`.
5. **Si es incorrecto:** "Aún no. Mira el modelo:" + **el componente ancla del módulo renderizado con los parámetros del ítem y, cuando el generador lo detecte, el error específico resaltado**. Botón "Ver paso a paso" (despliega la resolución en 2–4 pasos, estilo cuaderno). Luego "Intentar uno parecido" → nuevo ítem del mismo tipo. Registra `{correcto: false, tipoError}`.
6. Barra superior discreta: "Aciertos en este módulo: X de los últimos 10" (esto NO es gamificación: es el dato del criterio de dominio, visible y literal).

### Contrato de un generador

Cada `mXX_*.js` exporta:

```js
export function generar(): Item
// Item = {
//   id: string,               // uuid simple
//   tipo: string,             // subtipo dentro del módulo
//   enunciado: string,        // texto del ejercicio
//   input: 'num'|'poly'|'frac'|'opcion'|'punto',
//   opciones?: string[],      // si input === 'opcion'
//   params: object,           // números del ítem (para el ancla)
//   solucion: any             // formato según input
// }
export function validar(item, respuesta): { correcto: boolean, tipoError?: string }
```

`tipoError` alimenta el resaltado del ancla. Valores previstos: `'olvido_2ab'`, `'multiplico_en_vez_de_dividir'`, `'orden_invertido'`, `'sumo_denominadores'`, `'letra_al_cuadrado'`, `'olvido_distribuir_segundo'`, `'solo_extremos'`, `'concatenacion'`, `'perdio_termino_sustitucion'`.

---

## Especificación de los 10 módulos

Para cada módulo: ancla (componente de feedback), Explora, y tipos de ítem de Practica con rangos y detección de error.

### M1 · Números con signo — ancla: `RectaNumerica`
- **Explora:** un peón en la recta (−10..10). Botones "+n" / "−n" / "− (−n)"; el peón camina animado.
- **Practica:** tipos `suma` (a+b), `resta` (a−b, incluye b negativo), `mult` (a·b), `div` (a÷b con resultado entero). a,b ∈ [−9..9] sin cero. Input `num`.
- **Feedback:** la recta con el camino correcto animado desde a. Si el error es de signo en "−(−b)", resaltar el giro: "restar un negativo es avanzar".

### M2 · Fracciones y decimales — ancla: `BarraFraccion`
- **Explora:** barra divisible (2–10 partes) con partes sombreables; muestra fracción, equivalente simplificado y decimal en vivo.
- **Practica:** `simplificar` (n/d con mcd>1, d≤12), `sumar_igual_den`, `sumar_medio_cuarto` (familia 1/2, 1/4, 3/4), `a_decimal` y `a_fraccion` (solo set: 1/2, 1/4, 3/4, 1/10, 1/5), `mult_decimal` (0,5·k y 1,5·k, k≤8). Inputs `frac` o `num`.
- **Feedback:** dos barras: la del intento vs. la correcta. Si `tipoError='sumo_denominadores'` (detectable comparando con (n1+n2)/(d1+d2)): mostrar partes de distinto tamaño intentando juntarse, "primero hay que igualarlas".

### M3 · Propiedades / distributiva — ancla: `RectanguloArea`
- **Explora:** el rectángulo a·(b+c) con controles ± (existe versión 1.0 en el archivo `laboratorio_algebra.jsx` del proyecto anterior; portar la lógica).
- **Practica:** `distributiva` k·(x+c) → PolyInput de dos campos ([ ]x + [ ]); `orden_ops` numérico a + b·c. k∈2..9, c∈1..9.
- **Feedback:** rectángulo con la parte no multiplicada resaltada si la respuesta fue kx + c (`olvido_distribuir_segundo`).

### M4 · La letra como número — ancla: `CajaLetra`
- **Explora:** la caja x con un valor oculto; botón "abrir la caja" revela el número y evalúa 2x+3 en vivo.
- **Practica:** `evaluar` (ax+b con x=v; a∈2..5, b∈1..9, v∈2..9), `sumar_letras` (x+x+... → coeficiente). Input `num`.
- **Feedback:** la caja abriéndose y el reemplazo paso a paso. Si la respuesta concatenó dígitos (ej. a=4, v=3, respuesta 43): `tipoError='concatenacion'`, mostrar "4x significa 4 · x".

### M5 ★ Términos semejantes — ancla: `Frutas`
- **Explora:** fichas arrastrables (x e y con tramas distintas) que se agrupan en dos bandejas; el total se reduce en vivo. Drag con pointer events; en móvil, alternativa de tap-para-seleccionar + tap-en-bandeja.
- **Practica:** `reducir` ax + b + cx + d (a,c∈1..8, b,d∈1..9, signos mixtos, resultado con coeficientes ≠ 0). Input `poly` de dos campos.
- **Feedback:** las fichas agrupándose. Si la respuesta incluye x² (`letra_al_cuadrado`): "peras + peras son peras, no peras al cuadrado".

### M6 · Multiplicar expresiones — ancla: `RectanguloArea` (modo 4 zonas)
- **Explora:** rectángulo (x+a)(x+b) con las 4 zonas etiquetadas, controles a, b.
- **Practica:** `binomios` (x+a)(x+b), a,b∈[−5..5] sin cero → PolyInput [1, a+b, a·b] (el campo x² precargado en 1, editable).
- **Feedback:** si respuesta = x² + ab (`solo_extremos`): las dos zonas cruzadas parpadean.

### M7 ★ Productos notables — ancla: `CuadradoBinomio`
- **Explora:** el cuadrado dividido con controles a, b (portar de 1.0).
- **Practica:** `desarrollar_suma` (x+a)², `desarrollar_resta` (x−a)², `suma_por_dif` (x+a)(x−a), a∈2..7 → PolyInput; `factorizar_cuadrado` (dado x²+2ax+a², pedir el a de (x+a)² → num); `factorizar_diferencia` (x²−a² → num); `problema` (plantillas: terreno de lado x ampliado en a metros; plaza de lado L reducida en b → PolyInput).
- **Feedback:** si respuesta = x² + a² (`olvido_2ab`): los dos rectángulos ab del cuadrado parpadean. Es LA interacción emblema del proyecto: cuidar que quede impecable.

### M8 · Ecuaciones y despeje — ancla: `Balanza`
- **Explora:** la balanza paso a paso (portar de 1.0, con parámetros variables).
- **Practica:** `despeje_entero` ax+b=c (solución entera 1..12), `despeje_decimal` (b o c con ,5; a=2), `despeje_frac` (x/2 = k). Input `num`.
- **Feedback:** la balanza reproduciendo los pasos correctos. Si respuesta ≈ c·a (`multiplico_en_vez_de_dividir`): la balanza se inclina en el paso donde se rompió la igualdad.

### M9 ★ Plano cartesiano y función lineal — ancla: `PlanoCartesiano`
- **Explora:** plano 0..6 táctil: al tocar, muestra el camino "camina x, sube y" animado; controles m y n dibujan y=mx+n con su tabla de valores en vivo.
- **Practica:** `ubicar_punto` (input `punto`: tap en la celda correcta; a,b∈0..5), `tabla` (y=mx+n, dar y para un x dado; m∈1..3, n∈0..4), `leer_recta` (dada y=mx+n, pedir m o n → num), `despejar_y` (x+y=c o ax+y=c → PolyInput de la forma y = [ ]x + [ ]).
- **Feedback:** el camino correcto animado. Si el punto tocado fue (b,a) (`orden_invertido`): mostrar ambos caminos, "primero se camina, después se sube".

### M10 ★ Sistemas de ecuaciones — ancla: `DosRectas`
- **Explora:** dos rectas con controles m₁, n₁, m₂, n₂; el punto de cruce (o el rótulo "paralelas" / "misma recta") se actualiza en vivo. Que ella misma pueda provocar los tres casos.
- **Practica:**
  - `sustitucion`: sistema {x+y=s; y=x+d} con s y d de la misma paridad → soluciones enteras. Dos inputs num (x, y).
  - `reduccion`: {x+y=s; x−y=d}, misma paridad. Dos num.
  - `igualacion`: {y=x+a; y=bx} con solución entera. Dos num.
  - `clasificar`: dadas y=m₁x+n₁ e y=m₂x+n₂, input `opcion`: ["Una solución", "Sin solución (paralelas)", "Infinitas (misma recta)"]. Generar los tres casos con probabilidad pareja.
  - `problema`: plantillas con precios chilenos redondos (completos/bebida, empanadas/jugo, cuadernos/lápiz), soluciones en cientos de pesos. Dos num.
- **Feedback:** las dos rectas del sistema del ítem graficadas; en `clasificar`, resaltar las pendientes ("misma pendiente: nunca se encuentran"). En `sustitucion` con `perdio_termino_sustitucion` (respuesta consistente con haber ignorado el +d): mostrar la sustitución con el término desvanecido.

---

## Persistencia y dominio

`lib/storage.js` sobre idb-keyval:

```js
// clave por módulo: 'eslabones:m05'
// valor: { intentos: [{ts, tipo, correcto}], estado: 'nuevo'|'practica'|'dominado' }
```

`lib/mastery.js`: **dominado** = al menos 10 intentos y ≥8 correctos entre los últimos 10. Si estaba dominado y los últimos 10 bajan de 8, vuelve a "practica" silenciosamente (sin mensaje de pérdida). "practica" = ≥1 intento.

Botón discreto en la Cadena, al fondo: "Borrar mi avance", con confirmación de dos pasos.

---

## Fases de desarrollo

**FASE 0 — Bootstrap** (arriba). Deploy del scaffold.

**FASE 1 — Núcleo + módulos con estrella.**
1. Tokens, layout, Cadena, shell de Módulo, Practica genérico, storage, mastery, `lib/cadena.js`.
2. Módulos 5, 7, 9 y 10 completos (Explora + Practica + anclas + tests de generadores).
3. Criterio de cierre: los 4 módulos ★ usables de punta a punta en un celular; tests verdes; desplegado.

**FASE 2 — El resto de la cadena.** Módulos 1, 2, 3, 4, 6 y 8 (portando de la versión 1.0 los Explora de balanza, rectángulo y cuadrado donde aplique). Criterio: cadena completa funcional, desplegada.

**FASE 3 — Pulido.** Revisión de textos (literales, breves, chileno neutro), `prefers-reduced-motion`, contraste AA, tamaños táctiles, README con captura, descripción y URL.

Al cerrar cada fase: commit, deploy, y un resumen breve de qué se puede probar y dónde.

---

## No-metas (no implementar)

- Cuentas, login, sincronización, backend, analytics, llamadas de red de cualquier tipo.
- Gamificación: puntos, rachas decorativas, avatares, sonidos, confeti.
- Generación por IA en runtime. Los generadores son deterministas con aleatoriedad local.
- Editor de contenido, panel docente, multi-idioma. (Podrán venir después; hoy no.)
- Cronómetros o cualquier presión temporal.

---

## Nota final de intención

Este prototipo puede evolucionar (diagnóstico de entrada, otras cadenas de contenido, formas paralelas de ejercicios). Por eso el nombre es **Eslabones** y no "álgebra-app": escribe el código como si otros contenidos fueran a colgarse de la misma cadena — generadores desacoplados de la UI, anclas como componentes reutilizables, y la Cadena como estructura de datos declarativa (`lib/cadena.js`: un array de definiciones de módulo), no como JSX hardcodeado.

> La especificación 2.0 vive en ROADMAP-2.5.md y tiene precedencia en conflictos.
