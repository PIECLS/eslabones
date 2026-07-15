const TIPOS = ['suma', 'resta', 'mult', 'div']

function entero(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function noCero(min, max) {
  let n
  do {
    n = entero(min, max)
  } while (n === 0)
  return n
}

function operando(n) {
  return n < 0 ? `(${n})` : `${n}`
}

function generarSuma() {
  const a = noCero(-9, 9)
  const b = noCero(-9, 9)
  return {
    id: crypto.randomUUID(),
    tipo: 'suma',
    enunciado: `${operando(a)} + ${operando(b)} =`,
    input: 'num',
    params: { tipo: 'suma', a, b },
    solucion: a + b,
    pasos: [
      `Parte desde ${a} en la recta.`,
      `Suma ${b}: ${b >= 0 ? 'avanza' : 'retrocede'} ${Math.abs(b)}.`,
      `Llegas a ${a + b}.`,
    ],
  }
}

function generarResta() {
  const a = noCero(-9, 9)
  const b = noCero(-9, 9)
  const esDobleNegativo = b < 0
  return {
    id: crypto.randomUUID(),
    tipo: 'resta',
    enunciado: `${operando(a)} − ${operando(b)} =`,
    input: 'num',
    params: { tipo: 'resta', a, b },
    solucion: a - b,
    pasos: esDobleNegativo
      ? [
          `Restar un negativo es avanzar: ${operando(a)} − (${b}) equivale a ${a} + ${Math.abs(b)}.`,
          `Parte desde ${a} y avanza ${Math.abs(b)}.`,
          `Llegas a ${a - b}.`,
        ]
      : [
          `Parte desde ${a} en la recta.`,
          `Resta ${b}: retrocede ${Math.abs(b)}.`,
          `Llegas a ${a - b}.`,
        ],
  }
}

function generarMult() {
  const a = noCero(-9, 9)
  const b = noCero(-9, 9)
  const mismoSigno = a < 0 === (b < 0)
  return {
    id: crypto.randomUUID(),
    tipo: 'mult',
    enunciado: `${operando(a)} · ${operando(b)} =`,
    input: 'num',
    params: { tipo: 'mult', a, b },
    solucion: a * b,
    pasos: [
      `Multiplica los valores: ${Math.abs(a)} · ${Math.abs(b)} = ${Math.abs(a * b)}.`,
      `Signos ${mismoSigno ? 'iguales: el resultado es positivo' : 'distintos: el resultado es negativo'}.`,
      `Resultado: ${a * b}.`,
    ],
  }
}

function generarDiv() {
  let a, b, k
  do {
    b = noCero(-9, 9)
    k = noCero(-9, 9)
    a = b * k
  } while (Math.abs(a) > 9)
  const mismoSigno = a < 0 === (b < 0)
  return {
    id: crypto.randomUUID(),
    tipo: 'div',
    enunciado: `${operando(a)} ÷ ${operando(b)} =`,
    input: 'num',
    params: { tipo: 'div', a, b },
    solucion: a / b,
    pasos: [
      `Divide los valores: ${Math.abs(a)} ÷ ${Math.abs(b)} = ${Math.abs(a / b)}.`,
      `Signos ${mismoSigno ? 'iguales: el resultado es positivo' : 'distintos: el resultado es negativo'}.`,
      `Resultado: ${a / b}.`,
    ],
  }
}

const GENERADORES = {
  suma: generarSuma,
  resta: generarResta,
  mult: generarMult,
  div: generarDiv,
}

export function generar(tipoForzado) {
  const tipo = TIPOS.includes(tipoForzado) ? tipoForzado : TIPOS[entero(0, TIPOS.length - 1)]
  return GENERADORES[tipo]()
}

export function validar(item, respuesta) {
  if (respuesta === item.solucion) {
    return { correcto: true }
  }

  if (item.tipo === 'resta' && item.params.b < 0) {
    const sinGiro = item.params.a + item.params.b
    if (respuesta === sinGiro) {
      return { correcto: false, tipoError: 'no_invirtio_doble_negativo' }
    }
  }
  return { correcto: false }
}
