const TIPOS = ['ubicar_punto', 'tabla', 'leer_recta', 'despejar_y']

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
    pasos: [
      `Desde el origen (0,0), camina ${a} pasos hacia la derecha (eje x).`,
      `Desde ahí, sube ${b} pasos (eje y).`,
      `Llegas al punto (${a}, ${b}).`,
    ],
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
    pasos: [`Reemplaza x = ${x} en y = ${m}x + ${n}.`, `y = ${m}·${x} + ${n} = ${m * x} + ${n}`, `y = ${y}`],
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
    pasos:
      incognita === 'm'
        ? [`En y = ${m}x + ${n}, el número junto a la x es la pendiente.`, `m = ${m}`]
        : [`En y = ${m}x + ${n}, el número solo (sin x) es el coeficiente de posición.`, `n = ${n}`],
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
    pasos: [
      `${a === 1 ? 'x' : `${a}x`} + y = ${c}`,
      `Resta ${a === 1 ? 'x' : `${a}x`} en ambos lados: y = ${c} − ${a === 1 ? 'x' : `${a}x`}`,
      `Ordena: y = ${-a}x + ${c}`,
    ],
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
