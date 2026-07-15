const TIPOS = [
  'simplificar',
  'sumar_igual_den',
  'sumar_medio_cuarto',
  'a_decimal',
  'a_fraccion',
  'mult_decimal',
]

const FAMILIA_MEDIO_CUARTO = [
  { n: 1, d: 2 },
  { n: 1, d: 4 },
  { n: 3, d: 4 },
]

const SET_DECIMAL = [
  { n: 1, d: 2, decimal: 0.5 },
  { n: 1, d: 4, decimal: 0.25 },
  { n: 3, d: 4, decimal: 0.75 },
  { n: 1, d: 10, decimal: 0.1 },
  { n: 1, d: 5, decimal: 0.2 },
]

function entero(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function mcd(a, b) {
  return b === 0 ? a : mcd(b, a % b)
}

function formatearDecimalCL(numero) {
  return numero.toString().replace('.', ',')
}

function generarSimplificar() {
  const d0 = entero(2, 6)
  const n0 = entero(1, d0 - 1)
  const divisorComun = mcd(n0, d0)
  const factor = entero(2, Math.floor(12 / d0))
  const n = n0 * factor
  const d = d0 * factor
  const simplificado = divisorComun === 1 ? { n: n0, d: d0 } : { n: n0 / divisorComun, d: d0 / divisorComun }
  return {
    id: crypto.randomUUID(),
    tipo: 'simplificar',
    enunciado: `Simplifica: ${n}/${d}`,
    input: 'frac',
    params: { tipo: 'simplificar', n, d },
    solucion: simplificado,
    pasos: [
      `Busca el máximo común divisor de ${n} y ${d}: es ${mcd(n, d)}.`,
      `Divide ambos por ${mcd(n, d)}: ${n}/${mcd(n, d)} = ${simplificado.n}, ${d}/${mcd(n, d)} = ${simplificado.d}.`,
      `Resultado: ${simplificado.n}/${simplificado.d}.`,
    ],
  }
}

function generarSumarIgualDen() {
  const d = entero(2, 10)
  const n1 = entero(1, d - 1)
  const n2 = entero(1, d - 1)
  return {
    id: crypto.randomUUID(),
    tipo: 'sumar_igual_den',
    enunciado: `${n1}/${d} + ${n2}/${d} =`,
    input: 'frac',
    params: { tipo: 'sumar_igual_den', n1, d1: d, n2, d2: d },
    solucion: { n: n1 + n2, d },
    pasos: [
      `El denominador ya es el mismo (${d}): suma los numeradores.`,
      `${n1} + ${n2} = ${n1 + n2}.`,
      `Resultado: ${n1 + n2}/${d}.`,
    ],
  }
}

function generarSumarMedioCuarto() {
  const f1 = FAMILIA_MEDIO_CUARTO[entero(0, FAMILIA_MEDIO_CUARTO.length - 1)]
  const f2 = FAMILIA_MEDIO_CUARTO[entero(0, FAMILIA_MEDIO_CUARTO.length - 1)]
  const denComun = Math.max(f1.d, f2.d)
  const n1Equiv = f1.n * (denComun / f1.d)
  const n2Equiv = f2.n * (denComun / f2.d)
  const suma = n1Equiv + n2Equiv
  const divisorComun = mcd(suma, denComun)
  const nFinal = suma / divisorComun
  const dFinal = denComun / divisorComun
  return {
    id: crypto.randomUUID(),
    tipo: 'sumar_medio_cuarto',
    enunciado: `${f1.n}/${f1.d} + ${f2.n}/${f2.d} =`,
    input: 'frac',
    params: { tipo: 'sumar_medio_cuarto', n1: f1.n, d1: f1.d, n2: f2.n, d2: f2.d },
    solucion: { n: nFinal, d: dFinal },
    pasos: [
      `Iguala los denominadores a ${denComun}: ${f1.n}/${f1.d} = ${n1Equiv}/${denComun}, ${f2.n}/${f2.d} = ${n2Equiv}/${denComun}.`,
      `Suma los numeradores: ${n1Equiv} + ${n2Equiv} = ${suma}.`,
      `Resultado: ${suma}/${denComun}${divisorComun > 1 ? ` = ${nFinal}/${dFinal}` : ''}.`,
    ],
  }
}

function generarADecimal() {
  const f = SET_DECIMAL[entero(0, SET_DECIMAL.length - 1)]
  return {
    id: crypto.randomUUID(),
    tipo: 'a_decimal',
    enunciado: `Escribe como decimal: ${f.n}/${f.d}`,
    input: 'num',
    params: { tipo: 'a_decimal', n: f.n, d: f.d },
    solucion: f.decimal,
    pasos: [`${f.n}/${f.d} equivale a ${formatearDecimalCL(f.decimal)}.`],
  }
}

function generarAFraccion() {
  const f = SET_DECIMAL[entero(0, SET_DECIMAL.length - 1)]
  return {
    id: crypto.randomUUID(),
    tipo: 'a_fraccion',
    enunciado: `Escribe como fracción: ${formatearDecimalCL(f.decimal)}`,
    input: 'frac',
    params: { tipo: 'a_fraccion', n: f.n, d: f.d, decimal: f.decimal },
    solucion: { n: f.n, d: f.d },
    pasos: [`${formatearDecimalCL(f.decimal)} equivale a ${f.n}/${f.d}.`],
  }
}

function generarMultDecimal() {
  const factor = Math.random() < 0.5 ? 0.5 : 1.5
  const k = entero(1, 8)
  const resultado = factor * k
  return {
    id: crypto.randomUUID(),
    tipo: 'mult_decimal',
    enunciado: `${formatearDecimalCL(factor)} · ${k} =`,
    input: 'num',
    params: { tipo: 'mult_decimal', factor, k },
    solucion: resultado,
    pasos: [`${formatearDecimalCL(factor)} · ${k} = ${formatearDecimalCL(resultado)}.`],
  }
}

const GENERADORES = {
  simplificar: generarSimplificar,
  sumar_igual_den: generarSumarIgualDen,
  sumar_medio_cuarto: generarSumarMedioCuarto,
  a_decimal: generarADecimal,
  a_fraccion: generarAFraccion,
  mult_decimal: generarMultDecimal,
}

export function generar(tipoForzado) {
  const tipo = TIPOS.includes(tipoForzado) ? tipoForzado : TIPOS[entero(0, TIPOS.length - 1)]
  return GENERADORES[tipo]()
}

function equivalente(a, b) {
  return a.d !== 0 && b.d !== 0 && a.n * b.d === b.n * a.d
}

export function validar(item, respuesta) {
  if (item.input === 'num') {
    return { correcto: respuesta === item.solucion }
  }

  if (item.tipo === 'sumar_igual_den' || item.tipo === 'sumar_medio_cuarto') {
    if (equivalente(respuesta, item.solucion)) return { correcto: true }
    const { n1, d1, n2, d2 } = item.params
    if (respuesta.d !== 0 && respuesta.n === n1 + n2 && respuesta.d === d1 + d2) {
      return { correcto: false, tipoError: 'sumo_denominadores' }
    }
    return { correcto: false }
  }

  const { n, d } = item.solucion
  return { correcto: respuesta.n === n && respuesta.d === d }
}
