export const TIPOS = ['ubicar_punto', 'tabla', 'leer_recta', 'despejar_y']

function entero(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function generarUbicarPunto() {
  const a = entero(0, 5)
  const b = entero(0, 5)
  return {
    id: crypto.randomUUID(),
    tipo: 'ubicar_punto',
    enunciado: `Ubica el punto (${a}, ${b}).`,
    input: 'punto',
    params: { tipo: 'ubicar_punto', a, b },
    solucion: { x: a, y: b },
    solucionTexto: `(${a}, ${b})`,
  }
}

function generarTabla() {
  const m = entero(1, 3)
  const n = entero(0, 4)
  const x = entero(0, 5)
  const y = m * x + n
  return {
    id: crypto.randomUUID(),
    tipo: 'tabla',
    enunciado: `Si y = ${m}x + ${n}, ¿cuánto vale y cuando x = ${x}?`,
    input: 'num',
    params: { tipo: 'tabla', m, n, x },
    solucion: y,
  }
}

function generarLeerRecta() {
  const m = entero(1, 3)
  const n = entero(0, 4)
  const incognita = Math.random() < 0.5 ? 'm' : 'n'
  const pregunta =
    incognita === 'm' ? '¿cuál es el valor de la pendiente (m)?' : '¿cuál es el coeficiente de posición (n)?'
  return {
    id: crypto.randomUUID(),
    tipo: 'leer_recta',
    enunciado: `La recta y = ${m}x + ${n}. En esa recta, ${pregunta}`,
    input: 'num',
    params: { tipo: 'leer_recta', m, n, incognita },
    solucion: incognita === 'm' ? m : n,
  }
}

function generarDespejarY() {
  const a = entero(1, 5)
  const c = entero(1, 12)
  const enunciado = a === 1 ? `Despeja y: x + y = ${c}` : `Despeja y: ${a}x + y = ${c}`
  return {
    id: crypto.randomUUID(),
    tipo: 'despejar_y',
    enunciado,
    input: 'poly',
    campos: [{ sufijo: 'x +' }, { sufijo: '' }],
    prefijoGlobal: 'y = ',
    params: { tipo: 'despejar_y', a, c },
    solucion: [-a, c],
    solucionTexto: `y = ${-a}x + ${c}`,
  }
}

const GENERADORES = {
  ubicar_punto: generarUbicarPunto,
  tabla: generarTabla,
  leer_recta: generarLeerRecta,
  despejar_y: generarDespejarY,
}

export function generar(tipoForzado) {
  const tipo = TIPOS.includes(tipoForzado) ? tipoForzado : TIPOS[entero(0, TIPOS.length - 1)]
  return GENERADORES[tipo]()
}

function pasosUbicarPunto(item) {
  const { a, b } = item.params
  return [
    { texto: 'El primer número es el paso hacia la derecha (eje x):', valor: `${a} a la derecha` },
    { texto: 'El segundo número es el paso hacia arriba (eje y):', valor: `${b} hacia arriba` },
    { texto: 'Llegas al punto:', valor: item.solucion },
  ]
}

function pasosTabla(item) {
  const { m, n, x } = item.params
  return [
    { texto: `Reemplaza x por ${x} en la fórmula:`, valor: `y = ${m}·${x} + ${n}` },
    { texto: 'Multiplica primero:', valor: `y = ${m * x} + ${n}` },
    { texto: 'Suma:', valor: item.solucion },
  ]
}

function pasosLeerRecta(item) {
  const { m, n, incognita } = item.params
  if (incognita === 'm') {
    return [
      { texto: `En y = ${m}x + ${n}, la pendiente es el número que acompaña a la x.`, valor: `${m}x` },
      { texto: 'La pendiente es:', valor: item.solucion },
    ]
  }
  return [
    {
      texto: `En y = ${m}x + ${n}, el coeficiente de posición es el número que va solo, sin x.`,
      valor: `${n}`,
    },
    { texto: 'El coeficiente de posición es:', valor: item.solucion },
  ]
}

function pasosDespejarY(item) {
  const { a, c } = item.params
  const termino = a === 1 ? 'x' : `${a}x`
  return [
    { texto: 'La ecuación de partida es:', valor: `${termino} + y = ${c}` },
    { texto: `Resta ${termino} en los dos lados para dejar la y sola:`, valor: `y = ${c} − ${termino}` },
    { texto: 'Ordena: primero el término con x, después el número:', valor: item.solucion },
  ]
}

const PASOS = {
  ubicar_punto: pasosUbicarPunto,
  tabla: pasosTabla,
  leer_recta: pasosLeerRecta,
  despejar_y: pasosDespejarY,
}

export function pasos(item) {
  return PASOS[item.tipo](item)
}

export function validar(item, respuesta) {
  if (item.tipo === 'ubicar_punto') {
    const { a, b } = item.params
    if (respuesta.x === a && respuesta.y === b) return { correcto: true }
    if (respuesta.x === b && respuesta.y === a) {
      return { correcto: false, tipoError: 'orden_invertido' }
    }
    return { correcto: false }
  }

  if (item.input === 'poly') {
    const [coefX, constante] = item.solucion
    return { correcto: respuesta[0] === coefX && respuesta[1] === constante }
  }

  return { correcto: respuesta === item.solucion }
}
