export const TIPOS = ['suma', 'resta', 'mult', 'div']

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
  }
}

function generarResta() {
  const a = noCero(-9, 9)
  const b = noCero(-9, 9)
  return {
    id: crypto.randomUUID(),
    tipo: 'resta',
    enunciado: `${operando(a)} − ${operando(b)} =`,
    input: 'num',
    params: { tipo: 'resta', a, b },
    solucion: a - b,
  }
}

function generarMult() {
  const a = noCero(-9, 9)
  const b = noCero(-9, 9)
  return {
    id: crypto.randomUUID(),
    tipo: 'mult',
    enunciado: `${operando(a)} · ${operando(b)} =`,
    input: 'num',
    params: { tipo: 'mult', a, b },
    solucion: a * b,
  }
}

function generarDiv() {
  let a, b, k
  do {
    b = noCero(-9, 9)
    k = noCero(-9, 9)
    a = b * k
  } while (Math.abs(a) > 9)
  return {
    id: crypto.randomUUID(),
    tipo: 'div',
    enunciado: `${operando(a)} ÷ ${operando(b)} =`,
    input: 'num',
    params: { tipo: 'div', a, b },
    solucion: a / b,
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

function pasosSuma(a, b) {
  return [
    { texto: `Parte desde ${a} en la recta.`, valor: a },
    {
      texto: `Suma ${b}: ${b >= 0 ? 'avanza' : 'retrocede'} ${Math.abs(b)}.`,
      valor: `${a} ${b >= 0 ? '+' : '−'} ${Math.abs(b)}`,
    },
    { texto: 'Llegas a:', valor: a + b },
  ]
}

function pasosResta(a, b) {
  if (b < 0) {
    return [
      {
        texto: 'Restar un negativo es avanzar: la resta se convierte en suma.',
        valor: `${a} + ${Math.abs(b)}`,
      },
      { texto: `Parte desde ${a} y avanza ${Math.abs(b)}. Llegas a:`, valor: a - b },
    ]
  }
  return [
    { texto: `Parte desde ${a} en la recta.`, valor: a },
    { texto: `Resta ${b}: retrocede ${b}.`, valor: `${a} − ${b}` },
    { texto: 'Llegas a:', valor: a - b },
  ]
}

function pasosProducto(a, b, esDivision) {
  const simbolo = esDivision ? '÷' : '·'
  const resultado = esDivision ? a / b : a * b
  const mismoSigno = a < 0 === b < 0
  return [
    {
      texto: `${esDivision ? 'Divide' : 'Multiplica'} los valores sin mirar el signo:`,
      valor: `${Math.abs(a)} ${simbolo} ${Math.abs(b)} = ${Math.abs(resultado)}`,
    },
    {
      texto: mismoSigno
        ? 'Los signos son iguales: el resultado es positivo.'
        : 'Los signos son distintos: el resultado es negativo.',
      valor: mismoSigno ? '+' : '−',
    },
    { texto: 'Resultado:', valor: resultado },
  ]
}

export function pasos(item) {
  const { tipo, a, b } = item.params
  if (tipo === 'suma') return pasosSuma(a, b)
  if (tipo === 'resta') return pasosResta(a, b)
  return pasosProducto(a, b, tipo === 'div')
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
