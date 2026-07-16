export const TIPOS = ['sustitucion', 'reduccion', 'igualacion', 'clasificar', 'problema']

function entero(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function formatearOrdenada(n) {
  return n >= 0 ? `+ ${n}` : `− ${Math.abs(n)}`
}

function generarSustitucion() {
  const x = entero(1, 9)
  const y = entero(1, 9)
  const s = x + y
  const d = y - x
  const dTexto = d >= 0 ? `x + ${d}` : `x − ${Math.abs(d)}`
  return {
    id: crypto.randomUUID(),
    tipo: 'sustitucion',
    enunciado: `Resuelve el sistema: x + y = ${s}; y = ${dTexto}`,
    input: 'poly',
    campos: [{ prefijo: 'x = ' }, { prefijo: 'y = ' }],
    params: { tipo: 'sustitucion', s, d, dTexto, m1: -1, n1: s, m2: 1, n2: d },
    solucion: [x, y],
    solucionTexto: `x = ${x}, y = ${y}`,
  }
}

function generarReduccion() {
  const x = entero(1, 9)
  const y = entero(1, 9)
  const s = x + y
  const d = x - y
  return {
    id: crypto.randomUUID(),
    tipo: 'reduccion',
    enunciado: `Resuelve el sistema: x + y = ${s}; x − y = ${d}`,
    input: 'poly',
    campos: [{ prefijo: 'x = ' }, { prefijo: 'y = ' }],
    params: { tipo: 'reduccion', s, d, m1: -1, n1: s, m2: 1, n2: -d },
    solucion: [x, y],
    solucionTexto: `x = ${x}, y = ${y}`,
  }
}

function generarIgualacion() {
  const x = entero(1, 8)
  const b = entero(2, 5)
  const a = x * (b - 1)
  const y = b * x
  return {
    id: crypto.randomUUID(),
    tipo: 'igualacion',
    enunciado: `Resuelve el sistema: y = x + ${a}; y = ${b}x`,
    input: 'poly',
    campos: [{ prefijo: 'x = ' }, { prefijo: 'y = ' }],
    params: { tipo: 'igualacion', a, b, m1: 1, n1: a, m2: b, n2: 0 },
    solucion: [x, y],
    solucionTexto: `x = ${x}, y = ${y}`,
  }
}

function generarClasificar() {
  const opciones = ['Una solución', 'Sin solución (paralelas)', 'Infinitas (misma recta)']
  const caso = entero(0, 2)
  const m1 = entero(-3, 3)
  const n1 = entero(-4, 4)
  let m2, n2
  if (caso === 0) {
    do {
      m2 = entero(-3, 3)
    } while (m2 === m1)
    n2 = entero(-4, 4)
  } else if (caso === 1) {
    m2 = m1
    do {
      n2 = entero(-4, 4)
    } while (n2 === n1)
  } else {
    m2 = m1
    n2 = n1
  }

  return {
    id: crypto.randomUUID(),
    tipo: 'clasificar',
    enunciado: `Clasifica el sistema: y = ${m1}x ${formatearOrdenada(n1)}; y = ${m2}x ${formatearOrdenada(n2)}`,
    input: 'opcion',
    opciones,
    params: { tipo: 'clasificar', m1, n1, m2, n2 },
    solucion: opciones[caso],
  }
}

const ESCENARIOS = [
  {
    itemA: 'completo',
    itemAPlural: 'completos',
    itemB: 'bebida',
    itemBPlural: 'bebidas',
    coefA1: 2,
    coefB1: 1,
    coefA2: 1,
    coefB2: 2,
  },
  {
    itemA: 'empanada',
    itemAPlural: 'empanadas',
    itemB: 'jugo',
    itemBPlural: 'jugos',
    coefA1: 3,
    coefB1: 1,
    coefA2: 1,
    coefB2: 2,
  },
  {
    itemA: 'cuaderno',
    itemAPlural: 'cuadernos',
    itemB: 'lápiz',
    itemBPlural: 'lápices',
    coefA1: 2,
    coefB1: 3,
    coefA2: 1,
    coefB2: 1,
  },
]

function nombrar(cantidad, singular, plural) {
  return cantidad === 1 ? `1 ${singular}` : `${cantidad} ${plural}`
}

function capitalizar(texto) {
  return texto.charAt(0).toUpperCase() + texto.slice(1)
}

function generarProblema() {
  const escenario = ESCENARIOS[entero(0, ESCENARIOS.length - 1)]
  const precioA = entero(2, 15)
  const precioB = entero(2, 15)
  const total1 = (escenario.coefA1 * precioA + escenario.coefB1 * precioB) * 100
  const total2 = (escenario.coefA2 * precioA + escenario.coefB2 * precioB) * 100

  const enunciado =
    `${nombrar(escenario.coefA1, escenario.itemA, escenario.itemAPlural)} y ` +
    `${nombrar(escenario.coefB1, escenario.itemB, escenario.itemBPlural)} cuestan $${total1}. ` +
    `${nombrar(escenario.coefA2, escenario.itemA, escenario.itemAPlural)} y ` +
    `${nombrar(escenario.coefB2, escenario.itemB, escenario.itemBPlural)} cuestan $${total2}. ` +
    `¿Cuánto cuesta cada ${escenario.itemA} y cada ${escenario.itemB}?`

  return {
    id: crypto.randomUUID(),
    tipo: 'problema',
    enunciado,
    input: 'poly',
    campos: [
      { prefijo: `${capitalizar(escenario.itemA)} = $` },
      { prefijo: `${capitalizar(escenario.itemB)} = $` },
    ],
    params: { tipo: 'problema', escenario, total1, total2 },
    solucion: [precioA * 100, precioB * 100],
    solucionTexto: `${capitalizar(escenario.itemA)} = $${precioA * 100}, ${escenario.itemB} = $${precioB * 100}`,
  }
}

const GENERADORES = {
  sustitucion: generarSustitucion,
  reduccion: generarReduccion,
  igualacion: generarIgualacion,
  clasificar: generarClasificar,
  problema: generarProblema,
}

export function generar(tipoForzado) {
  const tipo = TIPOS.includes(tipoForzado) ? tipoForzado : TIPOS[entero(0, TIPOS.length - 1)]
  return GENERADORES[tipo]()
}

function pasosSustitucion(item) {
  const { s, dTexto } = item.params
  const [x] = item.solucion
  return [
    { texto: `La segunda ecuación ya dice cuánto vale y. Ponla dentro de la primera:`, valor: `x + (${dTexto}) = ${s}` },
    { texto: 'Queda una sola letra. Despeja la x:', valor: x },
    { texto: `Reemplaza la x en x + y = ${s} y escribe las dos respuestas:`, valor: item.solucion },
  ]
}

function pasosReduccion(item) {
  const { s, d } = item.params
  const [x] = item.solucion
  return [
    { texto: 'Suma las dos ecuaciones: la y se cancela sola.', valor: `(x + y) + (x − y) = ${s} + ${d}` },
    { texto: 'Queda 2x. Despeja la x:', valor: x },
    { texto: `Reemplaza la x en x + y = ${s} y escribe las dos respuestas:`, valor: item.solucion },
  ]
}

function pasosIgualacion(item) {
  const { a, b } = item.params
  const [x] = item.solucion
  return [
    { texto: 'Las dos ecuaciones dicen cuánto vale y: iguálalas entre sí.', valor: `x + ${a} = ${b}x` },
    { texto: 'Junta las x de un lado y despeja:', valor: x },
    { texto: `Reemplaza la x en y = ${b}x y escribe las dos respuestas:`, valor: item.solucion },
  ]
}

function pasosClasificar(item) {
  const { m1, n1, m2, n2 } = item.params
  if (m1 !== m2) {
    return [
      { texto: 'Compara las pendientes:', valor: `${m1} ≠ ${m2}` },
      { texto: 'Las rectas se cruzan en un solo punto, así que el sistema tiene:', valor: item.solucion },
    ]
  }
  if (n1 !== n2) {
    return [
      { texto: 'La pendiente es la misma, pero el coeficiente de posición cambia:', valor: `${n1} ≠ ${n2}` },
      { texto: 'Son rectas paralelas: nunca se tocan, así que el sistema queda:', valor: item.solucion },
    ]
  }
  return [
    { texto: 'Pendiente y coeficiente de posición son iguales:', valor: `y = ${m1}x ${formatearOrdenada(n1)}` },
    { texto: 'Es la misma recta dibujada dos veces, así que el sistema tiene:', valor: item.solucion },
  ]
}

function pasosProblema(item) {
  const { escenario, total1, total2 } = item.params
  const [precioA] = item.solucion
  return [
    {
      texto: `Llama a al precio de cada ${escenario.itemA} y b al precio de cada ${escenario.itemB}. La primera compra dice:`,
      valor: `${escenario.coefA1}a + ${escenario.coefB1}b = ${total1}`,
    },
    { texto: 'La segunda compra dice:', valor: `${escenario.coefA2}a + ${escenario.coefB2}b = ${total2}` },
    { texto: `Resuelve el sistema. ¿Cuánto cuesta cada ${escenario.itemA}?`, valor: precioA },
    { texto: 'Escribe los dos precios:', valor: item.solucion },
  ]
}

const PASOS = {
  sustitucion: pasosSustitucion,
  reduccion: pasosReduccion,
  igualacion: pasosIgualacion,
  clasificar: pasosClasificar,
  problema: pasosProblema,
}

export function pasos(item) {
  return PASOS[item.tipo](item)
}

export function validar(item, respuesta) {
  if (item.tipo === 'clasificar') {
    return { correcto: respuesta === item.solucion }
  }

  const [x, y] = item.solucion
  if (respuesta[0] === x && respuesta[1] === y) {
    return { correcto: true }
  }

  if (item.tipo === 'sustitucion') {
    const { s } = item.params
    if (s % 2 === 0) {
      const mitad = s / 2
      if (respuesta[0] === mitad && respuesta[1] === mitad) {
        return { correcto: false, tipoError: 'perdio_termino_sustitucion' }
      }
    }
  }
  return { correcto: false }
}
