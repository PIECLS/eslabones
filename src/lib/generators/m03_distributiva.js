const TIPOS = ['distributiva', 'orden_ops']

function entero(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function generarDistributiva() {
  const k = entero(2, 9)
  const c = entero(1, 9)
  return {
    id: crypto.randomUUID(),
    tipo: 'distributiva',
    enunciado: `Aplica la propiedad distributiva: ${k}(x + ${c})`,
    input: 'poly',
    campos: [{ sufijo: 'x +' }, { sufijo: '' }],
    params: { tipo: 'distributiva', k, c },
    solucion: [k, k * c],
    pasos: [`${k}(x + ${c}) = ${k}·x + ${k}·${c}`, `Resultado: ${k}x + ${k * c}.`],
  }
}

function generarOrdenOps() {
  const a = entero(1, 20)
  const b = entero(2, 9)
  const c = entero(2, 9)
  return {
    id: crypto.randomUUID(),
    tipo: 'orden_ops',
    enunciado: `${a} + ${b} · ${c} =`,
    input: 'num',
    params: { tipo: 'orden_ops', a, b, c },
    solucion: a + b * c,
    pasos: [`Primero multiplica: ${b} · ${c} = ${b * c}.`, `Luego suma: ${a} + ${b * c} = ${a + b * c}.`],
  }
}

const GENERADORES = {
  distributiva: generarDistributiva,
  orden_ops: generarOrdenOps,
}

export function generar(tipoForzado) {
  const tipo = TIPOS.includes(tipoForzado) ? tipoForzado : TIPOS[entero(0, TIPOS.length - 1)]
  return GENERADORES[tipo]()
}

export function validar(item, respuesta) {
  if (item.tipo === 'orden_ops') {
    return { correcto: respuesta === item.solucion }
  }

  const [coefX, constante] = item.solucion
  if (respuesta[0] === coefX && respuesta[1] === constante) {
    return { correcto: true }
  }

  const { k, c } = item.params
  if (respuesta[0] === k && respuesta[1] === c) {
    return { correcto: false, tipoError: 'olvido_distribuir_segundo' }
  }
  return { correcto: false }
}
