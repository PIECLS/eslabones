# ESLABONES 2.0 — Especificación de integración

> **Instrucciones para Claude Code:** este archivo extiende la especificación base (`CLAUDE.md`, fases 0–3).
> Asume que la app 1.0 existe y funciona. Ejecuta las fases 4–8 en orden; cada una termina con
> tests verdes, build limpio, commit y deploy. **En caso de conflicto entre este archivo y CLAUDE.md,
> este archivo tiene precedencia.** Agrega al final de CLAUDE.md la línea:
> `> La especificación 2.0 vive en ROADMAP-2.0.md y tiene precedencia en conflictos.`
>
> Siguen vigentes TODAS las reglas de diseño TEA y los no-metas de CLAUDE.md
> (sin gamificación, sin cronómetros, sin sonido, sin backend, sin IA en runtime, lenguaje literal).

---

## Resumen de lo que agrega la 2.0

1. **Fase 4 — Infraestructura:** perfiles locales, migración de datos, exportar/importar avance, PWA instalable offline.
2. **Fase 5 — Andamiaje en escalera:** el apoyo sube con los errores repetidos (ancla → termínalo tú → paso a paso + ítem gemelo) y se desvanece con los aciertos.
3. **Fase 6 — Sesión orquestada:** botón "Practicar hoy" que arma una sesión de ~12 ítems mezclando módulo foco, repaso espaciado e ítems de dos etapas (clasificar herramienta → resolver).
4. **Fase 7 — Puerta diagnóstica:** ubicación adaptativa de cualquier estudiante en la cadena mediante descenso por prerrequisitos.
5. **Fase 8 — Espejo del facilitador + Modo simulacro** + pulido final.

**Fuera de alcance de la 2.0** (no implementar): la Forja (autoría de nuevas cadenas), tutor con IA en runtime, cuentas/nube, gamificación.

---

## Datos: modelo unificado 2.0

Todo en IndexedDB vía `idb-keyval`. Claves con espacio de nombres por perfil:

```
eslabones:perfiles            → [{id, nombre, creado}]
eslabones:perfilActivo        → id
eslabones:{pid}:mNN           → { intentos: [{ts, tipo, correcto, tipoError?}], estado }
eslabones:{pid}:agenda        → { "mNN:tipo": {caja: 1|2|3|4, proxima: ts} }
eslabones:{pid}:escalera      → { "mNN:tipo": {nivel: 0|1|2, aciertosSeguidos: n} }   (por sesión, ver Fase 5)
eslabones:{pid}:diagnostico   → { fecha, resultados: {mNN: 'ok'|'a_reforzar'|'no_evaluado'}, focoInicial }
eslabones:{pid}:simulacros    → [{ts, correctas, total, detalle: [{modulo, tipo, correcto}]}]
eslabones:{pid}:sesiones      → [{ts, items, correctas, modulosVisitados}]   (máx. últimas 30)
```

`lib/cadena.js` debe declarar las **dependencias** como datos (requerido por la Fase 7):

```js
export const CADENA = [
  { id:'m01', n:1,  nombre:'Números con signo',                 estrella:false, deps:[] },
  { id:'m02', n:2,  nombre:'Fracciones y decimales',            estrella:false, deps:['m01'] },
  { id:'m03', n:3,  nombre:'Propiedades de las operaciones',    estrella:false, deps:['m01','m02'] },
  { id:'m04', n:4,  nombre:'La letra como número',              estrella:false, deps:['m01','m03'] },
  { id:'m05', n:5,  nombre:'Términos semejantes',               estrella:true,  deps:['m04'] },
  { id:'m06', n:6,  nombre:'Multiplicar expresiones',           estrella:false, deps:['m03','m05'] },
  { id:'m07', n:7,  nombre:'Productos notables y factorización',estrella:true,  deps:['m06'] },
  { id:'m08', n:8,  nombre:'Ecuaciones y despeje',              estrella:false, deps:['m02','m05'] },
  { id:'m09', n:9,  nombre:'El plano cartesiano y la función lineal', estrella:true, deps:['m02','m08'] },
  { id:'m10', n:10, nombre:'Sistemas de ecuaciones',            estrella:true,  deps:['m05','m08','m09'] },
];
```

---

## FASE 4 — Infraestructura (perfiles, migración, export/import, PWA)

Se hace primero porque todo lo demás toca el almacenamiento.

### 4.1 Perfiles locales
- Pantalla de selección al abrir: lista de perfiles + botón "Agregar" (solo pide un nombre; sin foto, sin avatar). Si existe exactamente un perfil, entra directo.
- El perfil activo se guarda en `eslabones:perfilActivo`. Cambiar de perfil: botón discreto "Cambiar de estudiante" al fondo de la Cadena.
- **Migración:** al iniciar, si existen claves antiguas sin perfil (`eslabones:mNN`), crear el perfil `{nombre: "Estudiante"}` y mover esos datos a su espacio de nombres. Test obligatorio de esta migración.

### 4.2 Exportar / importar
- "Exportar avance" (en la vista del facilitador, Fase 8; por ahora deja la función en `lib/transfer.js`): descarga un JSON `{version: 2, perfil, datos: {todas las claves del perfil}}` con nombre `eslabones-{nombre}-{fecha}.json`.
- "Importar avance": input de archivo; valida `version`; pregunta literal: "¿Reemplazar el avance de {nombre} con el del archivo?" (dos pasos). Sin merge inteligente: reemplazo completo, es más predecible.

### 4.3 PWA
- Dependencia nueva permitida: `vite-plugin-pwa` (y `sharp` solo como devDependency para generar íconos).
- Manifest: nombre "Eslabones", tema `#F7F5EF`, display standalone. Ícono: crea `public/icon.svg` — dos eslabones de cadena entrelazados, trazo grueso, tinta `#26251F` sobre fondo `#F7F5EF` — y genera 192/512 px con un script `scripts/icons.mjs` (sharp).
- `registerType: 'autoUpdate'`, precache de todos los assets. La app completa debe funcionar sin red después de la primera carga.

**Criterio de cierre F4:** dos perfiles conviven sin mezclar datos; la migración pasa su test; la app instala como PWA y funciona en modo avión; export/import round-trip probado.

---

## FASE 5 — Andamiaje en escalera

### 5.1 Extensión del contrato de generadores
Cada `mXX_*.js` agrega:

```js
export function pasos(item): Paso[]
// Paso = { texto: string, valor: string|number }
// 2 a 4 pasos ordenados que resuelven el ítem, estilo cuaderno.
// 'valor' es el resultado numérico/expresión de ese paso (para mostrarlo o dejarlo en blanco).
```

Tests obligatorios: `pasos()` existe para **todos** los tipos de ítem de los 10 módulos, y el `valor` del último paso coincide con `item.solucion`.

### 5.2 La escalera
Estado por `(módulo, tipo)` en `escalera`, **reiniciado al comenzar cada sesión** (la escalera es apoyo del día, no etiqueta permanente):

- **Nivel 0 (base):** error → ancla con `tipoError` resaltado + botón "Intentar de nuevo" (comportamiento 1.0). Sube a nivel 1.
- **Nivel 1 (termínalo tú):** siguiente error en el mismo tipo → se muestran los `pasos()` del ítem con los primeros resueltos y **el último (o los dos últimos si hay 4 pasos) como campos en blanco** que la estudiante completa. Completar bien los blancos cuenta como acierto del ítem (registrar `{correcto: true, conApoyo: true}` — agregar el campo `conApoyo` al intento; los intentos con apoyo NO cuentan para el criterio de dominio, sí para la agenda). Sube a nivel 2 si volvió a fallar los blancos.
- **Nivel 2 (paso a paso + gemelo):** se muestra la resolución completa, paso por paso, con avance por tap ("Siguiente paso"). Al final, botón "Intentar uno parecido" → ítem gemelo (mismo tipo, parámetros nuevos) en nivel 0.
- **Desescalada:** 2 aciertos seguidos sin apoyo en ese tipo → baja un nivel.

Textos exactos (no inventar variantes): nivel 0 → "Aún no. Mira el modelo:" · nivel 1 → "Vamos a terminarlo juntas. Los primeros pasos ya están:" · nivel 2 → "Míralo completo, paso por paso:".

### 5.3 Sistema de cajas compartido con el cuaderno (obligatorio)

Las pantallas de práctica y andamiaje replican el lenguaje visual del cuaderno impreso *"Del número a la ecuación"*: cada tipo de momento pedagógico tiene un **símbolo fijo + un estilo de borde fijo**, idénticos a los del papel, para que la estudiante transfiera el código entre ambos medios sin aprenderlo dos veces.

Define en `styles.css` las clases `.caja-*` (contenedor con borde, radio 8px, padding 16px, título con símbolo en peso 500) y úsalas así:

| Clase | Símbolo + título | Borde | Se usa en |
|-------|------------------|-------|-----------|
| `.caja-practica` | ✎ Ahora tú | sólido grueso (2.5px) | contenedor del ítem en Practica y en sesión |
| `.caja-ancla` | ◉ Mira el modelo | doble (double, 3px) | feedback nivel 0 de la escalera (el ancla con el error) |
| `.caja-terminalo` | ◐ Termínalo tú | punto y guion (dashed 2px con dasharray 6 3 1 3 aprox.) | nivel 1 de la escalera |
| `.caja-ejemplo` | Paso a paso | barra lateral izquierda sólida gruesa (6px) + borde fino | nivel 2 de la escalera |
| `.caja-error` | ⚠ Encuentra el error | guiones cortos gruesos (dashed 2.5px, dasharray 4 4) | ítems tipo "encuentra el error" si se agregan; reservada |
| `.caja-cierre` | ⚑ | doble grueso + fondo `--line` al 40% | pantalla de fin de sesión y resultado del simulacro |
| `.caja-conexion` | ↩ | punteado fino (dotted 1.5px) | avisos de "vuelve al Módulo N" (sorpresas falladas, sugerencia de repaso) |

Reglas: los títulos de caja usan exactamente los rótulos de la tabla (mismos textos que el cuaderno donde existan); el símbolo siempre antecede al título; una pantalla nunca muestra más de dos cajas a la vez; colores del contenido según los tokens existentes, el borde siempre en `--ink`.

**Retroaplicación:** las pantallas ya construidas en 1.0 (Practica, feedback de error) se migran a estas clases en esta misma fase, para que la app nunca conviva con dos lenguajes visuales.

**Criterio de cierre F5:** escalera operativa en los 4 módulos ★ y en el resto; tests del scheduler de niveles (transiciones, desescalada, reset por sesión); `conApoyo` excluido del cálculo de dominio (test); sistema de cajas aplicado en todas las pantallas de práctica, incluidas las de 1.0.

---

## FASE 6 — Sesión orquestada ("Practicar hoy")

### 6.1 Agenda de repaso espaciado
`lib/agenda.js`. Unidad de agenda: el par `mNN:tipo`. Cajas tipo Leitner:

| Caja | Próximo repaso |
|------|----------------|
| 1 | hoy |
| 2 | +2 días |
| 3 | +5 días |
| 4 | +12 días |

Reglas: un tipo entra a la agenda (caja 1) la primera vez que se practica. Acierto **en ítem de repaso** → sube una caja (máx. 4). Error en repaso → vuelve a caja 1. Los aciertos `conApoyo` mantienen la caja (no suben). "Vencido" = `proxima <= hoy`.

### 6.2 Constructor de sesión
`lib/sesion.js` → `construirSesion(pid)` devuelve una lista de **12 ítems** (si no hay material suficiente, menos; nunca más):

- **~60% módulo foco** (7 ítems): el foco es el módulo 'a_reforzar' de número más bajo según el diagnóstico, o el primer módulo no dominado de la cadena, o el que la estudiante elija manualmente (selector discreto "Cambiar foco" en la pantalla previa a la sesión). Tipos variados del generador del foco.
- **~25% repaso vencido** (3 ítems): pares vencidos de la agenda, los más antiguos primero, de módulos ≠ foco.
- **~15% dos etapas** (2 ítems): ver 6.3. Solo de módulos ya practicados.
- Restricción: nunca dos ítems del mismo `tipo` consecutivos. Si no hay repasos vencidos, rellenar con foco.

Pantalla previa (sobria): "Practicar hoy · 12 ejercicios · foco: Módulo N — {nombre}". Durante la sesión: "Ejercicio 4 de 12" arriba, nada más. Pantalla final: "Sesión terminada. {X} de {Y} correctos. Módulos visitados: {lista}." + botón "Volver a la cadena". Registrar en `sesiones`.

"Practicar hoy" pasa a ser el **botón principal** de la Cadena; entrar a un módulo suelto sigue disponible tocando su eslabón (no se quita autonomía, se reduce la decisión por defecto).

### 6.3 Ítems de dos etapas
Nuevo envoltorio de ítem (no nuevo generador): toma un ítem normal y antepone la etapa de clasificación.

- **Etapa 1:** "Antes de resolver: ¿qué herramienta usarías?" — input `opcion` con estas seis, siempre en el mismo orden: `["Reducir términos", "Distributiva", "Producto notable", "Factorizar", "Despejar", "Sistema"]`.
- Mapeo tipo→herramienta (tabla en `lib/herramientas.js`): reducir→Reducir términos · distributiva→Distributiva · binomios→Distributiva · desarrollar_*→Producto notable · suma_por_dif→Producto notable · factorizar_*→Factorizar · despeje_*→Despejar · sustitucion/reduccion/igualacion/problema(M10)→Sistema. **Excluidos de dos etapas:** todos los tipos de M1, M2, M4 y M9 (la clasificación no es informativa ahí).
- Etapa 1 incorrecta → registrar `tipoError:'herramienta_equivocada'`, mostrar la herramienta correcta ("Este se resuelve con: {herramienta}. Ahora inténtalo:") y pasar a la etapa 2 igualmente.
- **Etapa 2:** el ítem normal. El ítem cuenta como correcto solo si ambas etapas lo fueron.

**Criterio de cierre F6:** tests de agenda (transiciones de caja, selección de vencidos) y del constructor (composición 7/3/2, sin tipos consecutivos, degradación elegante con poco material); sesión completa jugable en móvil de punta a punta.

---

## FASE 7 — Puerta diagnóstica

Ubicación adaptativa por **descenso de prerrequisitos**. Corre al crear un perfil nuevo (ofrecida, no forzada: botón alternativo "Empezar desde el Módulo 1").

Texto de entrada, literal: "Vamos a ubicar tu punto de partida. Responde lo que sepas. Si algo no lo has visto, elige 'No lo sé'. No hay nota."

### Algoritmo (`lib/diagnostico.js`)
```
porEvaluar = {m10, m07}          // semillas: cubren toda la cadena por ancestros
resultados = {}
while porEvaluar no vacío y ítemsAdministrados < 16:
    m = el de número MÁS ALTO en porEvaluar
    administrar 2 ítems de m (tipos distintos, sin feedback, con opción "No lo sé" = incorrecto)
    si 2/2 correctos:
        resultados[m] = 'ok'          // supuesto deliberado: si domina m, su ruta de prerrequisitos opera
    si no:
        resultados[m] = 'a_reforzar'
        agregar a porEvaluar las deps de m aún sin resultado
módulos sin resultado → 'no_evaluado'
focoInicial = módulo 'a_reforzar' de número más bajo (el eslabón roto más profundo)
```

Al terminar: "Tu punto de partida es el **Módulo {n} — {nombre}**." + la cadena con los estados del diagnóstico (ok = ✓ tenue; a_reforzar = medio lleno; no_evaluado = vacío). Guardar en `diagnostico`. El constructor de sesión (F6) usa `focoInicial`.

Tests obligatorios: simular patrones de respuesta (todo correcto → 4 ítems y foco = primer no dominado; falla m10 y m07 pero domina m05/m08/m09/m06 → foco correcto; falla en cascada hasta m01; tope de 16 ítems respetado).

**Criterio de cierre F7:** puerta jugable en móvil; un perfil nuevo queda con foco asignado en ≤10 minutos; los tres tests de patrones pasan.

---

## FASE 8 — Espejo del facilitador, Modo simulacro y pulido

### 8.1 Espejo del facilitador
- **Acceso:** pulsación larga (800 ms) sobre el título "Eslabones" en la Cadena → diálogo "Vista del facilitador" → entrar. Sin PIN (dispositivo local). La estudiante no la descubre por accidente; si la descubre, no hay nada dañino que ver.
- **Contenido, en este orden:** (a) mapa de la cadena con estado + "X de los últimos 10" por módulo; (b) **errores dominantes**: por módulo, distribución de `tipoError` de los últimos 30 intentos, con etiquetas humanas (tabla abajo); (c) actividad de los últimos 14 días (conteo de intentos por día, barras simples); (d) historial de simulacros; (e) botones: "Copiar informe de sesión", "Exportar avance", "Importar avance".
- **Etiquetas de tipoError** (`lib/etiquetas.js`): `olvido_2ab` → "Olvida el doble producto (2ab)" · `multiplico_en_vez_de_dividir` → "Invierte la operación al despejar" · `orden_invertido` → "Invierte el orden (x, y) en el plano" · `sumo_denominadores` → "Suma los denominadores" · `letra_al_cuadrado` → "Eleva la letra al reducir" · `olvido_distribuir_segundo` → "Distribuye solo al primer término" · `solo_extremos` → "Multiplica solo los extremos del binomio" · `concatenacion` → "Lee 4x como cifras juntas" · `perdio_termino_sustitucion` → "Pierde un término al sustituir" · `herramienta_equivocada` → "Elige otra herramienta".
- **"Copiar informe de sesión"** → `navigator.clipboard` con esta plantilla exacta:

```
Eslabones — informe de práctica
Estudiante: {nombre} · Fecha: {dd-mm-aaaa}
Última sesión: {X} de {Y} correctos. Módulos: {lista}.
Estado de la cadena: {n dominados} dominados, {n} en práctica, foco actual M{n}.
Errores dominantes: {top 3 etiquetas con módulo y frecuencia}.
Sugerencia de foco próximo: Módulo {n} — {nombre}.
```

### 8.2 Modo simulacro
- Botón en la Cadena, bajo "Practicar hoy": "Simulacro de prueba · 8 ejercicios, revisión al final". Siempre visible; si hay menos de 2 módulos ★ dominados, nota bajo el botón: "Recomendado después de dominar los módulos con estrella." (no bloquea).
- **Composición fija (espeja el temario):** 1× M5 reducir · 1× M7 desarrollar · 1× M7 factorizar · 1× M7 problema · 1× M9 (leer_recta o despejar_y) · 1× M10 resolver (método libre: pide x e y) · 1× M10 clasificar · 1× M10 problema.
- **Sin feedback durante.** Sin cronómetro. Al final: "Terminaste. {X} de 8." y revisión ítem por ítem: los incorrectos muestran el ancla con el error (vista nivel 0 de la escalera). 
- Los resultados **no** alimentan dominio ni agenda (el simulacro es autocalibración, no entrenamiento); se guardan en `simulacros` y aparecen en el espejo.

### 8.3 Pulido final
Revisión de todos los textos nuevos (literales, breves, chileno neutro, sin exclamaciones), `prefers-reduced-motion` en todo lo nuevo, contraste AA, targets ≥44 px, README actualizado con las capacidades 2.0 y capturas. Auditoría final del sistema de cajas (5.3): toda pantalla con contenido pedagógico usa una clase `.caja-*`; ninguna pantalla mezcla estilos fuera de la tabla.

**Criterio de cierre F8:** espejo accesible por pulsación larga con informe copiable; simulacro completo jugable; simulacro excluido de dominio/agenda (test); deploy final.

---

## Orden de integración y regla de oro

Fases estrictamente en orden 4 → 5 → 6 → 7 → 8 (la 6 depende de la 5; la 7 y el espejo dependen del namespacing de la 4). Cada fase deja la app **completa y usable** aunque el proyecto se detenga ahí — igual que la cadena que esta app le enseña a recorrer a su estudiante.
