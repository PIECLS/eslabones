export const TIPOS = [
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
    solucionTexto: `x² + ${2 * a}x + ${a * a}`,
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
    solucionTexto: `x² − ${2 * a}x + ${a * a}`,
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
    solucionTexto: `x² − ${a * a}`,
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
  }
}

function generarProblema() {
  const a = entero(2, 7)
  const esAmpliacion = Math.random() < 0.5
  const enunciado = esAmpliacion
    ? `Un terreno cuadrado de lado x se amplía en ${a} metros por cada lado. ¿Cuál es el área del terreno ampliado?`
    : `Una plaza cuadrada de lado x se reduce en ${a} metros por cada lado. ¿Cuál es el área de la plaza reducida?`
  const solucion = esAmpliacion ? [1, 2 * a, a * a] : [1, -2 * a, a * a]

  return {
    id: crypto.randomUUID(),
    tipo: 'problema',
    enunciado,
    input: 'poly',
    campos: CAMPOS_POLY,
    params: { a, tipoVisual: esAmpliacion ? 'suma' : 'resta' },
    solucion,
    solucionTexto: `x² ${esAmpliacion ? '+' : '−'} ${2 * a}x + ${a * a}`,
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

function pasosDesarrolloCuadrado(item, signoTexto) {
  const { a } = item.params
  return [
    {
      texto: 'Un cuadrado de binomio es el binomio multiplicado por sí mismo:',
      valor: `(x ${signoTexto} ${a})(x ${signoTexto} ${a})`,
    },
    {
      texto: 'El cuadrado se parte en cuatro regiones:',
      valor: `x² ${signoTexto} ${a}x ${signoTexto} ${a}x + ${a * a}`,
    },
    { texto: `Los dos rectángulos iguales son el doble producto (${2 * a}x):`, valor: item.solucion },
  ]
}

function pasosSumaPorDif(item) {
  const { a } = item.params
  return [
    {
      texto: 'Multiplica cada término por cada uno del otro paréntesis:',
      valor: `x·x − x·${a} + ${a}·x − ${a}·${a}`,
    },
    { texto: 'Los términos del medio se cancelan:', valor: `− ${a}x + ${a}x = 0` },
    { texto: 'Queda solo la diferencia de cuadrados:', valor: item.solucion },
  ]
}

function pasosFactorizarCuadrado(item) {
  const { a } = item.params
  return [
    { texto: `El término libre es ${a * a}. Saca su raíz cuadrada:`, valor: `√${a * a} = ${a}` },
    { texto: `Comprueba con el doble producto: 2 · ${a} = ${2 * a}, el coeficiente de x.`, valor: 2 * a },
    { texto: 'El número que falta es:', valor: item.solucion },
  ]
}

function pasosFactorizarDiferencia(item) {
  const { a } = item.params
  return [
    { texto: `${a * a} es un cuadrado perfecto:`, valor: `${a}² = ${a * a}` },
    { texto: 'El número que falta es:', valor: item.solucion },
  ]
}

function pasosProblema(item) {
  const { a, tipoVisual } = item.params
  const signoTexto = tipoVisual === 'suma' ? '+' : '−'
  return [
    { texto: 'Escribe el lado nuevo del cuadrado:', valor: `x ${signoTexto} ${a}` },
    { texto: 'El área de un cuadrado es su lado al cuadrado:', valor: `(x ${signoTexto} ${a})²` },
    { texto: 'Desarrolla el cuadrado de binomio:', valor: item.solucion },
  ]
}

const PASOS = {
  desarrollar_suma: (item) => pasosDesarrolloCuadrado(item, '+'),
  desarrollar_resta: (item) => pasosDesarrolloCuadrado(item, '−'),
  suma_por_dif: pasosSumaPorDif,
  factorizar_cuadrado: pasosFactorizarCuadrado,
  factorizar_diferencia: pasosFactorizarDiferencia,
  problema: pasosProblema,
}

export function pasos(item) {
  return PASOS[item.tipo](item)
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
