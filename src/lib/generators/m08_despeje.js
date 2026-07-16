export const TIPOS = ['despeje_entero', 'despeje_decimal', 'despeje_frac']

function entero(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function formatearCL(numero) {
  return numero.toString().replace('.', ',')
}

function generarDespejeEntero() {
  const a = entero(2, 9)
  const x = entero(1, 12)
  const b = entero(1, 9)
  const c = a * x + b
  return {
    id: crypto.randomUUID(),
    tipo: 'despeje_entero',
    enunciado: `Resuelve: ${a}x + ${b} = ${c}`,
    input: 'num',
    params: { tipo: 'despeje_entero', a, b, c },
    solucion: x,
  }
}

function generarDespejeDecimal() {
  const a = 2
  const n = entero(2, 24)
  const x = n / 2
  const b = entero(1, 9)
  const c = a * x + b
  return {
    id: crypto.randomUUID(),
    tipo: 'despeje_decimal',
    enunciado: `Resuelve: ${a}x + ${b} = ${formatearCL(c)}`,
    input: 'num',
    params: { tipo: 'despeje_decimal', a, b, c },
    solucion: x,
  }
}

function generarDespejeFrac() {
  const k = entero(1, 12)
  const x = k * 2
  return {
    id: crypto.randomUUID(),
    tipo: 'despeje_frac',
    enunciado: `Resuelve: x/2 = ${k}`,
    input: 'num',
    params: { tipo: 'despeje_frac', k },
    solucion: x,
  }
}

const GENERADORES = {
  despeje_entero: generarDespejeEntero,
  despeje_decimal: generarDespejeDecimal,
  despeje_frac: generarDespejeFrac,
}

export function generar(tipoForzado) {
  const tipo = TIPOS.includes(tipoForzado) ? tipoForzado : TIPOS[entero(0, TIPOS.length - 1)]
  return GENERADORES[tipo]()
}

export function pasos(item) {
  if (item.tipo === 'despeje_frac') {
    const { k } = item.params
    return [
      { texto: 'La x está partida en 2. Multiplica ambos lados por 2:', valor: `x = ${k} · 2` },
      { texto: 'La balanza queda equilibrada con:', valor: item.solucion },
    ]
  }

  const { a, b, c } = item.params
  return [
    { texto: 'Los dos lados de la balanza pesan lo mismo:', valor: `${a}x + ${b} = ${formatearCL(c)}` },
    { texto: `Saca ${b} de los dos lados a la vez:`, valor: `${a}x = ${formatearCL(c - b)}` },
    { texto: `Hay ${a} x iguales: divide los dos lados por ${a}:`, valor: item.solucion },
  ]
}

export function validar(item, respuesta) {
  if (respuesta === item.solucion) {
    return { correcto: true }
  }

  if (item.tipo === 'despeje_entero' || item.tipo === 'despeje_decimal') {
    const { a, c } = item.params
    if (respuesta === c * a) {
      return { correcto: false, tipoError: 'multiplico_en_vez_de_dividir' }
    }
  }
  return { correcto: false }
}
