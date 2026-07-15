# Eslabones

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

Este entorno no tiene `gh` CLI instalado, así que la creación del repo remoto es manual:

1. Crear un repositorio vacío y público en GitHub: https://github.com/new → nombre `eslabones`.
2. Conectar el remoto y subir el historial local:
   ```bash
   git remote add origin https://github.com/redeus99/eslabones.git
   git branch -M main
   git push -u origin main
   ```
3. Publicar el build en la rama `gh-pages`:
   ```bash
   npm run deploy
   ```
4. En GitHub → Settings → Pages, confirmar que la fuente sea la rama `gh-pages`.
5. La app queda accesible en `https://redeus99.github.io/eslabones/`.

## Estado

- **Fase 0** — scaffold Vite + React 18, persistencia IndexedDB, tests con vitest. Listo.
- **Fase 1** — núcleo (cadena, dominio, práctica genérica) + módulos ★ (5, 7, 9, 10). Listo.
- **Fase 2** — módulos 1, 2, 3, 4, 6, 8. Cadena completa (10/10) y funcional. Listo.
- **Fase 3** — pulido final (textos, contraste, `prefers-reduced-motion`). Pendiente.
