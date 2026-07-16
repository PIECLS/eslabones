export const TIPOS = ['evaluar', 'sumar_letras']

function entero(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function generarEvaluar() {
  const a = entero(2, 5)
  const b = entero(1, 9)
  const v = entero(2, 9)
  return {
    id: crypto.randomUUID(),
    tipo: 'evaluar',
    enunciado: `Si x = ${v}, ¿cuánto vale ${a}x + ${b}?`,
    input: 'num',
    params: { tipo: 'evaluar', a, b, v },
    solucion: a * v + b,
  }
}

function generarSumarLetras() {
  const cantidad = entero(2, 8)
  const expresion = Array(cantidad).fill('x').join(' + ')
  return {
    id: crypto.randomUUID(),
    tipo: 'sumar_letras',
    enunciado: `Reduce: ${expresion} = __x. ¿Cuál es el coeficiente?`,
    input: 'num',
    params: { tipo: 'sumar_letras', cantidad },
    solucion: cantidad,
  }
}

const GENERADORES = {
  evaluar: generarEvaluar,
  sumar_letras: generarSumarLetras,
}

export function generar(tipoForzado) {
  const tipo = TIPOS.includes(tipoForzado) ? tipoForzado : TIPOS[entero(0, TIPOS.length - 1)]
  return GENERADORES[tipo]()
}

export function pasos(item) {
  if (item.tipo === 'evaluar') {
    const { a, b, v } = item.params
    return [
      { texto: `La x es una caja que guarda ${v}. Reemplázala:`, valor: `${a}·${v} + ${b}` },
      { texto: `Multiplica ${a} por ${v}:`, valor: `${a * v} + ${b}` },
      { texto: 'Suma:', valor: item.solucion },
    ]
  }

  const { cantidad } = item.params
  return [
    { texto: 'Cuenta cuántas x hay sumadas:', valor: cantidad },
    { texto: 'Ese número es el coeficiente:', valor: item.solucion },
  ]
}

export function validar(item, respuesta) {
  if (respuesta === item.solucion) {
    return { correcto: true }
  }

  if (item.tipo === 'evaluar') {
    const { a, v } = item.params
    const concatenado = Number(`${a}${v}`)
    if (respuesta === concatenado) {
      return { correcto: false, tipoError: 'concatenacion' }
    }
  }
  return { correcto: false }
}
