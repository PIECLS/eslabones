export const TIPOS = ['reducir']

function entero(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function signo() {
  return Math.random() < 0.5 ? 1 : -1
}

function formatearTermino(valor, esX, esPrimero) {
  const abs = Math.abs(valor)
  const parte = esX ? `${abs}x` : `${abs}`
  if (esPrimero) return valor < 0 ? `-${parte}` : parte
  return valor < 0 ? ` - ${parte}` : ` + ${parte}`
}

function formatearExpresion(terminos) {
  return terminos.map((t, i) => formatearTermino(t.valor, t.esX, i === 0)).join('')
}

function generarReducir() {
  let a, b, c, d, sA, sB, sC, sD, coefX, constante
  do {
    a = entero(1, 8)
    c = entero(1, 8)
    b = entero(1, 9)
    d = entero(1, 9)
    sA = signo()
    sC = signo()
    sB = signo()
    sD = signo()
    coefX = sA * a + sC * c
    constante = sB * b + sD * d
  } while (coefX === 0 || constante === 0)

  const terminos = [
    { valor: sA * a, esX: true },
    { valor: sB * b, esX: false },
    { valor: sC * c, esX: true },
    { valor: sD * d, esX: false },
  ]

  return {
    id: crypto.randomUUID(),
    tipo: 'reducir',
    enunciado: `Reduce los términos semejantes: ${formatearExpresion(terminos)}`,
    input: 'poly',
    campos: [{ sufijo: 'x' }, { sufijo: '' }],
    params: { terminos },
    solucion: [coefX, constante],
    solucionTexto: formatearExpresion([
      { valor: coefX, esX: true },
      { valor: constante, esX: false },
    ]),
  }
}

export function generar(_tipoForzado) {
  return generarReducir()
}

export function pasos(item) {
  const { terminos } = item.params
  const [coefX] = item.solucion
  return [
    { texto: 'Junta los términos con x:', valor: formatearExpresion([terminos[0], terminos[2]]) },
    { texto: 'Junta los términos libres:', valor: formatearExpresion([terminos[1], terminos[3]]) },
    { texto: 'Reduce el grupo de la x. ¿Cuánto queda?', valor: coefX },
    { texto: 'Escribe la expresión completa:', valor: item.solucion },
  ]
}

export function validar(item, respuesta) {
  const [coefX, constante] = item.solucion
  const coefXCorrecto = respuesta[0] === coefX
  const constanteCorrecta = respuesta[1] === constante

  if (coefXCorrecto && constanteCorrecta) {
    return { correcto: true }
  }

  const a = Math.abs(item.params.terminos[0].valor)
  const c = Math.abs(item.params.terminos[2].valor)
  if (!coefXCorrecto && respuesta[0] === a * c) {
    return { correcto: false, tipoError: 'letra_al_cuadrado' }
  }
  return { correcto: false }
}
