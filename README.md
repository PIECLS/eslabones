# Eslabones

**App publicada:** https://piecls.github.io/eslabones/

Laboratorio de álgebra manipulable — práctica de matemática para I° Medio, complemento digital del cuaderno *"Del número a la ecuación"*.

Cada concepto algebraico tiene un modelo concreto (balanza, rectángulo de área, cuadrado del binomio, plano cartesiano) y la retroalimentación ante un error nunca dice solo "incorrecto": muestra ese modelo renderizado con los números del ejercicio, para que se vea qué se rompió.

Sin backend, sin cuentas, sin analytics, sin llamadas de red. Todo corre en el dispositivo; el progreso se guarda en IndexedDB, con espacio separado por perfil. Instalable como PWA: funciona sin conexión una vez cargada la primera vez.

## Desarrollo local

```bash
npm install
npm run dev       # servidor local con recarga en caliente
npm run test      # tests de los generadores/validadores (vitest)
npm run build     # build de producción a dist/
npm run icons     # regenera public/icon-192.png e icon-512.png desde public/icon.svg
npm run preview   # sirve el build de producción (para probar el modo offline del service worker)
```

## Publicar en GitHub Pages

El repo remoto es https://github.com/PIECLS/eslabones (rama `main`). Para publicar una actualización:

```bash
git push                # sube los commits a main
npm run deploy          # build + publica dist/ en la rama gh-pages
```

GitHub Pages sirve desde la rama `gh-pages`. La app queda accesible en `https://piecls.github.io/eslabones/`.

## Estado

- **Fase 0** — scaffold Vite + React 18, persistencia IndexedDB, tests con vitest. Listo.
- **Fase 1** — núcleo (cadena, dominio, práctica genérica) + módulos ★ (5, 7, 9, 10). Listo.
- **Fase 2** — módulos 1, 2, 3, 4, 6, 8. Cadena completa (10/10) y funcional. Listo.
- **Fase 3** — pulido final: revisión de textos, contraste AA (se ajustó el tono ámbar), `prefers-reduced-motion` también para las animaciones controladas por JS (balanza y recta numérica), tamaños táctiles. Listo. (Falta agregar una captura de pantalla propia: no se pudo generar una desde este entorno — la app ya está publicada arriba si quieres tomar una.)
- **Fase 4** (especificación 2.0, ver `ROADMAP-2.5.md`) — infraestructura: perfiles locales (varios estudiantes en el mismo dispositivo, sin mezclar datos), migración automática de avance viejo sin perfil, `lib/transfer.js` para exportar/importar avance (aún sin botón en la interfaz, eso llega en la Fase 8), y PWA instalable que funciona sin conexión. Listo.
- **Fase 5** — andamiaje en escalera: el apoyo sube con los errores repetidos del mismo tipo de ejercicio (ancla → termínalo tú → paso a paso + ítem parecido) y se desvanece con dos aciertos seguidos sin apoyo. La escalera es apoyo del día: vive en memoria y parte de cero en cada sesión. Los aciertos logrados con los pasos servidos se guardan como `conApoyo` y no cuentan para el dominio del módulo. Todas las pantallas de práctica usan ya el sistema de cajas del cuaderno (`.caja-*`: símbolo y borde fijos por tipo de momento). Listo.
