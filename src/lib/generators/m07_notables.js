const TIPOS = [
  'desarrollar_suma',
  'desarrollar_resta',
  'suma_por_dif',
  'factorizar_cuadrado',
  'factorizar_diferencia',
  'problema',
]

function entero(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

const CAMPOS_POLY = [
  { sufijo: 'x² +', valorInicial: 1 },
  { sufijo: 'x +' },
  { sufijo: '' },
]

function generarDesarrolloSuma() {
  const a = entero(2, 7)
  return {
    id: crypto.randomUUID(),
    tipo: 'desarrollar_suma',
    enunciado: `Desarrolla: (x + ${a})²`,
    input: 'poly',
    campos: CAMPOS_POLY,
    params: { a, tipoVisual: 'suma' },
    solucion: [1, 2 * a, a * a],
    pasos: [
      `(x + ${a})² = (x + ${a})(x + ${a})`,
      `x·x + x·${a} + ${a}·x + ${a}·${a}`,
      `x² + ${2 * a}x + ${a * a}`,
    ],
  }
}

function generarDesarrolloResta() {
  const a = entero(2, 7)
  return {
    id: crypto.randomUUID(),
    tipo: 'desarrollar_resta',
    enunciado: `Desarrolla: (x − ${a})²`,
    input: 'poly',
    campos: CAMPOS_POLY,
    params: { a, tipoVisual: 'resta' },
    solucion: [1, -2 * a, a * a],
    pasos: [
      `(x − ${a})² = (x − ${a})(x − ${a})`,
      `x·x − x·${a} − ${a}·x + ${a}·${a}`,
      `x² − ${2 * a}x + ${a * a}`,
    ],
  }
}

function generarSumaPorDif() {
  const a = entero(2, 7)
  return {
    id: crypto.randomUUID(),
    tipo: 'suma_por_dif',
    enunciado: `Desarrolla: (x + ${a})(x − ${a})`,
    input: 'poly',
    campos: CAMPOS_POLY,
    params: { a, tipoVisual: 'diferencia' },
    solucion: [1, 0, -(a * a)],
    pasos: [
      `(x + ${a})(x − ${a}) = x·x − x·${a} + ${a}·x − ${a}·${a}`,
      `Los términos del medio se cancelan: −${a}x + ${a}x = 0`,
      `x² − ${a * a}`,
    ],
  }
}

function generarFactorizarCuadrado() {
  const a = entero(2, 7)
  return {
    id: crypto.randomUUID(),
    tipo: 'factorizar_cuadrado',
    enunciado: `¿Qué número falta? x² + ${2 * a}x + ${a * a} = (x + __)²`,
    input: 'num',
    params: { a, tipoVisual: 'suma' },
    solucion: a,
    pasos: [
      `El término libre es ${a * a}, y su raíz cuadrada es ${a}.`,
      `Comprueba: 2 · ${a} = ${2 * a}, que es el coeficiente de x.`,
      `Entonces x² + ${2 * a}x + ${a * a} = (x + ${a})².`,
    ],
  }
}

function generarFactorizarDiferencia() {
  const a = entero(2, 7)
  return {
    id: crypto.randomUUID(),
    tipo: 'factorizar_diferencia',
    enunciado: `¿Qué número falta? x² − ${a * a} = (x + __)(x − ${a})`,
    input: 'num',
    params: { a, tipoVisual: 'diferencia' },
    solucion: a,
    pasos: [`${a * a} es un cuadrado perfecto: ${a}² = ${a * a}.`, `x² − ${a * a} = (x + ${a})(x − ${a}).`],
  }
}

function generarProblema() {
  const a = entero(2, 7)
  const esAmpliacion = Math.random() < 0.5
  const enunciado = esAmpliacion
    ? `Un terreno cuadrado de lado x se amplía en ${a} metros por cada lado. ¿Cuál es el área del terreno ampliado?`
    : `Una plaza cuadrada de lado x se reduce en ${a} metros por cada lado. ¿Cuál es el área de la plaza reducida?`
  const solucion = esAmpliacion ? [1, 2 * a, a * a] : [1, -2 * a, a * a]
  const pasos = esAmpliacion
    ? [`El lado nuevo es (x + ${a}).`, `El área es (x + ${a})² = x² + ${2 * a}x + ${a * a}.`]
    : [`El lado nuevo es (x − ${a}).`, `El área es (x − ${a})² = x² − ${2 * a}x + ${a * a}.`]

  return {
    id: crypto.randomUUID(),
    tipo: 'problema',
    enunciado,
    input: 'poly',
    campos: CAMPOS_POLY,
    params: { a, tipoVisual: esAmpliacion ? 'suma' : 'resta' },
    solucion,
    pasos,
  }
}

const GENERADORES = {
  desarrollar_suma: generarDesarrolloSuma,
  desarrollar_resta: generarDesarrolloResta,
  suma_por_dif: generarSumaPorDif,
  factorizar_cuadrado: generarFactorizarCuadrado,
  factorizar_diferencia: generarFactorizarDiferencia,
  problema: generarProblema,
}

export function generar(tipoForzado) {
  const tipo = TIPOS.includes(tipoForzado) ? tipoForzado : TIPOS[entero(0, TIPOS.length - 1)]
  return GENERADORES[tipo]()
}

export function validar(item, respuesta) {
  if (item.input === 'num') {
    return { correcto: respuesta === item.solucion }
  }

  const [c2, c1, c0] = item.solucion
  const correcto = respuesta[0] === c2 && respuesta[1] === c1 && respuesta[2] === c0
  if (correcto) return { correcto: true }

  if (item.params.tipoVisual !== 'diferencia') {
    const { a } = item.params
    if (respuesta[0] === 1 && respuesta[1] === 0 && respuesta[2] === a * a) {
      return { correcto: false, tipoError: 'olvido_2ab' }
    }
  }
  return { correcto: false }
}
