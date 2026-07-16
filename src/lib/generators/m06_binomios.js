export const TIPOS = ['binomios']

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

function factorTexto(v) {
  return v >= 0 ? `x + ${v}` : `x − ${Math.abs(v)}`
}

function terminoConSigno(valor, sufijo) {
  const abs = Math.abs(valor)
  return valor < 0 ? `− ${abs}${sufijo}` : `+ ${abs}${sufijo}`
}

export function generar() {
  const a = noCero(-5, 5)
  const b = noCero(-5, 5)
  return {
    id: crypto.randomUUID(),
    tipo: 'binomios',
    enunciado: `Desarrolla: (${factorTexto(a)})(${factorTexto(b)})`,
    input: 'poly',
    campos: [
      { sufijo: 'x² +', valorInicial: 1 },
      { sufijo: 'x +' },
      { sufijo: '' },
    ],
    params: { tipo: 'binomios', a, b },
    solucion: [1, a + b, a * b],
    solucionTexto: `x² ${terminoConSigno(a + b, 'x')} ${terminoConSigno(a * b, '')}`,
  }
}

export function pasos(item) {
  const { a, b } = item.params
  return [
    {
      texto: 'Multiplica cada término del primer paréntesis por cada uno del segundo:',
      valor: `x·x + x·(${b}) + (${a})·x + (${a})·(${b})`,
    },
    {
      texto: 'Ordena los cuatro productos:',
      valor: `x² ${terminoConSigno(a, 'x')} ${terminoConSigno(b, 'x')} ${terminoConSigno(a * b, '')}`,
    },
    { texto: 'Junta los dos términos con x:', valor: item.solucion },
  ]
}

export function validar(item, respuesta) {
  const [c2, c1, c0] = item.solucion
  if (respuesta[0] === c2 && respuesta[1] === c1 && respuesta[2] === c0) {
    return { correcto: true }
  }

  const { a, b } = item.params
  if (respuesta[0] === 1 && respuesta[1] === 0 && respuesta[2] === a * b) {
    return { correcto: false, tipoError: 'solo_extremos' }
  }
  return { correcto: false }
}
