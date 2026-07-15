const TIPOS = ['despeje_entero', 'despeje_decimal', 'despeje_frac']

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
    pasos: [
      `${a}x + ${b} = ${c}`,
      `Resta ${b} en ambos lados: ${a}x = ${c - b}`,
      `Divide por ${a}: x = ${x}`,
    ],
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
    pasos: [
      `${a}x + ${b} = ${formatearCL(c)}`,
      `Resta ${b} en ambos lados: ${a}x = ${formatearCL(c - b)}`,
      `Divide por ${a}: x = ${formatearCL(x)}`,
    ],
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
    pasos: [`x/2 = ${k}`, `Multiplica ambos lados por 2: x = ${k}·2 = ${x}`],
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
