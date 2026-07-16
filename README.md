# Eslabones

**App publicada:** https://piecls.github.io/eslabones/

Laboratorio de álgebra manipulable — práctica de matemática para I° Medio, complemento digital del cuaderno *"Del número a la ecuación"*.

Cada concepto algebraico tiene un modelo concreto (balanza, rectángulo de área, cuadrado del binomio, plano cartesiano) y la retroalimentación ante un error nunca dice solo "incorrecto": muestra ese modelo renderizado con los números del ejercicio, para que se vea qué se rompió.

Sin backend, sin cuentas, sin analytics, sin llamadas de red. Todo corre en el dispositivo; el progreso se guarda en IndexedDB.

## Desarrollo local

```bash
npm install
npm run dev       # servidor local con recarga en caliente
npm run test      # tests de los generadores/validadores (vitest)
npm run build     # build de producción a dist/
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
