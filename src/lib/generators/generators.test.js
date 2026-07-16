import { describe, it, expect } from 'vitest'
import { formatearValor } from '../pasos'
import * as m01 from './m01_signos'
import * as m02 from './m02_fracciones'
import * as m03 from './m03_distributiva'
import * as m04 from './m04_letra'
import * as m06 from './m06_binomios'
import * as m08 from './m08_despeje'
import * as m05 from './m05_semejantes'
import * as m07 from './m07_notables'
import * as m09 from './m09_plano'
import * as m10 from './m10_sistemas'

describe('m05_semejantes', () => {
  it('genera un item bien formado', () => {
    const item = m05.generar()
    expect(item.input).toBe('poly')
    expect(item.campos).toHaveLength(2)
    expect(item.solucion).toHaveLength(2)
  })

  it('nunca genera coeficientes en cero (resultado ax+b con a,b != 0)', () => {
    for (let i = 0; i < 100; i++) {
      const [coefX, constante] = m05.generar().solucion
      expect(coefX).not.toBe(0)
      expect(constante).not.toBe(0)
    }
  })

  it('mantiene los rangos de coeficientes: a,c en 1..8', () => {
    for (let i = 0; i < 100; i++) {
      const { terminos } = m05.generar().params
      const a = Math.abs(terminos[0].valor)
      const c = Math.abs(terminos[2].valor)
      expect(a).toBeGreaterThanOrEqual(1)
      expect(a).toBeLessThanOrEqual(8)
      expect(c).toBeGreaterThanOrEqual(1)
      expect(c).toBeLessThanOrEqual(8)
    }
  })

  it('mantiene los rangos de constantes: b,d en 1..9', () => {
    for (let i = 0; i < 100; i++) {
      const { terminos } = m05.generar().params
      const b = Math.abs(terminos[1].valor)
      const d = Math.abs(terminos[3].valor)
      expect(b).toBeGreaterThanOrEqual(1)
      expect(b).toBeLessThanOrEqual(9)
      expect(d).toBeGreaterThanOrEqual(1)
      expect(d).toBeLessThanOrEqual(9)
    }
  })

  it('valida una respuesta correcta', () => {
    const item = m05.generar()
    const [coefX, constante] = item.solucion
    expect(m05.validar(item, [coefX, constante])).toEqual({ correcto: true })
  })

  it('detecta el error de letra_al_cuadrado sin falsos positivos', () => {
    const item = {
      solucion: [2, 5],
      params: {
        terminos: [
          { valor: 3, esX: true },
          { valor: 8, esX: false },
          { valor: -1, esX: true },
          { valor: -3, esX: false },
        ],
      },
    }
    const resultado = m05.validar(item, [3, 5])
    expect(resultado.correcto).toBe(false)
    expect(resultado.tipoError).toBe('letra_al_cuadrado')
  })

  it('no confunde una respuesta correcta con el heurístico de letra_al_cuadrado', () => {
    const item = {
      solucion: [4, 5],
      params: {
        terminos: [
          { valor: 2, esX: true },
          { valor: 8, esX: false },
          { valor: 2, esX: true },
          { valor: -3, esX: false },
        ],
      },
    }
    // a*c (2*2=4) coincide con el coeficiente correcto: debe darse por correcta, no por error.
    expect(m05.validar(item, [4, 5])).toEqual({ correcto: true })
  })

  it('marca incorrecto sin tipoError para otros errores', () => {
    const item = m05.generar()
    const resultado = m05.validar(item, [9999, -9999])
    expect(resultado.correcto).toBe(false)
    expect(resultado.tipoError).toBeUndefined()
  })
})

describe('m07_notables', () => {
  const TODOS_LOS_TIPOS = [
    'desarrollar_suma',
    'desarrollar_resta',
    'suma_por_dif',
    'factorizar_cuadrado',
    'factorizar_diferencia',
    'problema',
  ]

  it('genera cada tipo forzado con el subtipo correcto', () => {
    for (const tipo of TODOS_LOS_TIPOS) {
      const item = m07.generar(tipo)
      expect(item.tipo).toBe(tipo)
    }
  })

  it('mantiene a en el rango 2..7 para los tipos que lo usan', () => {
    for (let i = 0; i < 50; i++) {
      for (const tipo of TODOS_LOS_TIPOS) {
        const { a } = m07.generar(tipo).params
        expect(a).toBeGreaterThanOrEqual(2)
        expect(a).toBeLessThanOrEqual(7)
      }
    }
  })

  it('desarrollar_suma produce x² + 2ax + a²', () => {
    const item = m07.generar('desarrollar_suma')
    const { a } = item.params
    expect(item.solucion).toEqual([1, 2 * a, a * a])
    expect(m07.validar(item, [1, 2 * a, a * a])).toEqual({ correcto: true })
  })

  it('desarrollar_resta produce x² - 2ax + a²', () => {
    const item = m07.generar('desarrollar_resta')
    const { a } = item.params
    expect(item.solucion).toEqual([1, -2 * a, a * a])
  })

  it('suma_por_dif produce x² - a² sin término medio', () => {
    const item = m07.generar('suma_por_dif')
    const { a } = item.params
    expect(item.solucion).toEqual([1, 0, -(a * a)])
  })

  it('detecta olvido_2ab en desarrollar_suma', () => {
    const item = m07.generar('desarrollar_suma')
    const { a } = item.params
    const resultado = m07.validar(item, [1, 0, a * a])
    expect(resultado.correcto).toBe(false)
    expect(resultado.tipoError).toBe('olvido_2ab')
  })

  it('detecta olvido_2ab en desarrollar_resta', () => {
    const item = m07.generar('desarrollar_resta')
    const { a } = item.params
    const resultado = m07.validar(item, [1, 0, a * a])
    expect(resultado.correcto).toBe(false)
    expect(resultado.tipoError).toBe('olvido_2ab')
  })

  it('no marca olvido_2ab en suma_por_dif (el 0 del medio ya es correcto)', () => {
    const item = m07.generar('suma_por_dif')
    const { a } = item.params
    // Respuesta con termino independiente incorrecto pero medio en 0 (que aquí SI es correcto)
    const resultado = m07.validar(item, [1, 0, a * a])
    expect(resultado.correcto).toBe(false)
    expect(resultado.tipoError).toBeUndefined()
  })

  it('factorizar_cuadrado y factorizar_diferencia validan con input num', () => {
    const c = m07.generar('factorizar_cuadrado')
    expect(m07.validar(c, c.solucion)).toEqual({ correcto: true })
    expect(m07.validar(c, c.solucion + 1)).toEqual({ correcto: false })

    const d = m07.generar('factorizar_diferencia')
    expect(m07.validar(d, d.solucion)).toEqual({ correcto: true })
  })

  it('problema alterna entre ampliación (suma) y reducción (resta)', () => {
    const vistos = new Set()
    for (let i = 0; i < 60; i++) {
      vistos.add(m07.generar('problema').params.tipoVisual)
    }
    expect(vistos.has('suma')).toBe(true)
    expect(vistos.has('resta')).toBe(true)
  })
})

describe('m09_plano', () => {
  it('ubicar_punto mantiene a,b en 0..5 y valida el punto correcto', () => {
    for (let i = 0; i < 50; i++) {
      const item = m09.generar('ubicar_punto')
      const { a, b } = item.params
      expect(a).toBeGreaterThanOrEqual(0)
      expect(a).toBeLessThanOrEqual(5)
      expect(b).toBeGreaterThanOrEqual(0)
      expect(b).toBeLessThanOrEqual(5)
      expect(m09.validar(item, { x: a, y: b })).toEqual({ correcto: true })
    }
  })

  it('ubicar_punto detecta orden_invertido cuando a y b son distintos', () => {
    const item = {
      tipo: 'ubicar_punto',
      params: { a: 2, b: 5 },
    }
    const resultado = m09.validar(item, { x: 5, y: 2 })
    expect(resultado.correcto).toBe(false)
    expect(resultado.tipoError).toBe('orden_invertido')
  })

  it('tabla calcula y = mx + n correctamente y respeta rangos', () => {
    for (let i = 0; i < 50; i++) {
      const item = m09.generar('tabla')
      const { m, n, x } = item.params
      expect(m).toBeGreaterThanOrEqual(1)
      expect(m).toBeLessThanOrEqual(3)
      expect(n).toBeGreaterThanOrEqual(0)
      expect(n).toBeLessThanOrEqual(4)
      expect(item.solucion).toBe(m * x + n)
      expect(m09.validar(item, item.solucion)).toEqual({ correcto: true })
    }
  })

  it('leer_recta pide m o n según el caso y valida con el número correcto', () => {
    for (let i = 0; i < 50; i++) {
      const item = m09.generar('leer_recta')
      expect(['m', 'n']).toContain(item.params.incognita)
      expect(m09.validar(item, item.solucion)).toEqual({ correcto: true })
    }
  })

  it('despejar_y despeja ax+y=c como y=-ax+c', () => {
    for (let i = 0; i < 50; i++) {
      const item = m09.generar('despejar_y')
      const { a, c } = item.params
      expect(item.solucion).toEqual([-a, c])
      expect(m09.validar(item, [-a, c])).toEqual({ correcto: true })
    }
  })

  it('generar(tipoForzado) respeta el tipo pedido', () => {
    for (const tipo of ['ubicar_punto', 'tabla', 'leer_recta', 'despejar_y']) {
      expect(m09.generar(tipo).tipo).toBe(tipo)
    }
  })
})

describe('m10_sistemas', () => {
  it('sustitucion tiene solución entera y valida correcto', () => {
    for (let i = 0; i < 50; i++) {
      const item = m10.generar('sustitucion')
      const [x, y] = item.solucion
      expect(Number.isInteger(x)).toBe(true)
      expect(Number.isInteger(y)).toBe(true)
      expect(m10.validar(item, [x, y])).toEqual({ correcto: true })
    }
  })

  it('sustitucion detecta perdio_termino_sustitucion cuando s es par', () => {
    const item = { tipo: 'sustitucion', solucion: [5, 3], params: { s: 8, d: -2 } }
    const resultado = m10.validar(item, [4, 4])
    expect(resultado.correcto).toBe(false)
    expect(resultado.tipoError).toBe('perdio_termino_sustitucion')
  })

  it('reduccion tiene solución entera y valida correcto', () => {
    for (let i = 0; i < 50; i++) {
      const item = m10.generar('reduccion')
      const [x, y] = item.solucion
      expect(Number.isInteger(x)).toBe(true)
      expect(Number.isInteger(y)).toBe(true)
      expect(m10.validar(item, [x, y])).toEqual({ correcto: true })
    }
  })

  it('igualacion tiene solución entera positiva y valida correcto', () => {
    for (let i = 0; i < 50; i++) {
      const item = m10.generar('igualacion')
      const [x, y] = item.solucion
      expect(Number.isInteger(x)).toBe(true)
      expect(Number.isInteger(y)).toBe(true)
      expect(item.params.a).toBeGreaterThan(0)
      expect(m10.validar(item, [x, y])).toEqual({ correcto: true })
    }
  })

  it('clasificar genera los tres casos y valida contra el texto de opción', () => {
    const vistos = new Set()
    for (let i = 0; i < 100; i++) {
      const item = m10.generar('clasificar')
      vistos.add(item.solucion)
      expect(item.opciones).toContain(item.solucion)
      expect(m10.validar(item, item.solucion)).toEqual({ correcto: true })
      expect(m10.validar(item, 'una respuesta cualquiera')).toEqual({ correcto: false })
    }
    expect(vistos.size).toBe(3)
  })

  it('problema da soluciones en cientos de pesos y valida correcto', () => {
    for (let i = 0; i < 50; i++) {
      const item = m10.generar('problema')
      const [precioA, precioB] = item.solucion
      expect(precioA % 100).toBe(0)
      expect(precioB % 100).toBe(0)
      expect(item.campos).toHaveLength(2)
      expect(m10.validar(item, [precioA, precioB])).toEqual({ correcto: true })
    }
  })

  it('generar(tipoForzado) respeta el tipo pedido', () => {
    for (const tipo of ['sustitucion', 'reduccion', 'igualacion', 'clasificar', 'problema']) {
      expect(m10.generar(tipo).tipo).toBe(tipo)
    }
  })
})

describe('m01_signos', () => {
  const TIPOS = ['suma', 'resta', 'mult', 'div']

  it('mantiene a,b en [-9..9] sin cero para los cuatro tipos', () => {
    for (let i = 0; i < 100; i++) {
      for (const tipo of TIPOS) {
        const { a, b } = m01.generar(tipo).params
        expect(a).not.toBe(0)
        expect(b).not.toBe(0)
        expect(a).toBeGreaterThanOrEqual(-9)
        expect(a).toBeLessThanOrEqual(9)
        expect(b).toBeGreaterThanOrEqual(-9)
        expect(b).toBeLessThanOrEqual(9)
      }
    }
  })

  it('div siempre da resultado entero', () => {
    for (let i = 0; i < 100; i++) {
      const item = m01.generar('div')
      expect(Number.isInteger(item.solucion)).toBe(true)
    }
  })

  it('valida respuestas correctas para los cuatro tipos', () => {
    for (let i = 0; i < 50; i++) {
      for (const tipo of TIPOS) {
        const item = m01.generar(tipo)
        expect(m01.validar(item, item.solucion)).toEqual({ correcto: true })
      }
    }
  })

  it('detecta no_invirtio_doble_negativo en resta con b negativo', () => {
    const item = { tipo: 'resta', params: { a: 3, b: -5 }, solucion: 8 }
    const resultado = m01.validar(item, -2) // 3 + (-5), sin invertir el signo
    expect(resultado.correcto).toBe(false)
    expect(resultado.tipoError).toBe('no_invirtio_doble_negativo')
  })

  it('no marca tipoError cuando b es positivo en la resta', () => {
    const item = { tipo: 'resta', params: { a: 3, b: 5 }, solucion: -2 }
    const resultado = m01.validar(item, 8)
    expect(resultado.correcto).toBe(false)
    expect(resultado.tipoError).toBeUndefined()
  })

  it('generar(tipoForzado) respeta el tipo pedido', () => {
    for (const tipo of TIPOS) {
      expect(m01.generar(tipo).tipo).toBe(tipo)
    }
  })
})

describe('m04_letra', () => {
  it('evaluar mantiene rangos (a 2..5, b 1..9, v 2..9) y valida a*v+b', () => {
    for (let i = 0; i < 100; i++) {
      const item = m04.generar('evaluar')
      const { a, b, v } = item.params
      expect(a).toBeGreaterThanOrEqual(2)
      expect(a).toBeLessThanOrEqual(5)
      expect(b).toBeGreaterThanOrEqual(1)
      expect(b).toBeLessThanOrEqual(9)
      expect(v).toBeGreaterThanOrEqual(2)
      expect(v).toBeLessThanOrEqual(9)
      expect(item.solucion).toBe(a * v + b)
      expect(m04.validar(item, item.solucion)).toEqual({ correcto: true })
    }
  })

  it('sumar_letras mantiene cantidad en 2..8 y valida el coeficiente', () => {
    for (let i = 0; i < 50; i++) {
      const item = m04.generar('sumar_letras')
      expect(item.params.cantidad).toBeGreaterThanOrEqual(2)
      expect(item.params.cantidad).toBeLessThanOrEqual(8)
      expect(item.solucion).toBe(item.params.cantidad)
      expect(m04.validar(item, item.solucion)).toEqual({ correcto: true })
    }
  })

  it('detecta concatenacion cuando la respuesta concatena a y v', () => {
    const item = { tipo: 'evaluar', params: { a: 4, b: 5, v: 3 }, solucion: 17 }
    const resultado = m04.validar(item, 43)
    expect(resultado.correcto).toBe(false)
    expect(resultado.tipoError).toBe('concatenacion')
  })

  it('generar(tipoForzado) respeta el tipo pedido', () => {
    for (const tipo of ['evaluar', 'sumar_letras']) {
      expect(m04.generar(tipo).tipo).toBe(tipo)
    }
  })
})

function mcdTest(a, b) {
  return b === 0 ? a : mcdTest(b, a % b)
}

describe('m02_fracciones', () => {
  it('simplificar: n/d con mcd>1, d<=12, y solucion totalmente reducida', () => {
    for (let i = 0; i < 100; i++) {
      const item = m02.generar('simplificar')
      const { n, d } = item.params
      expect(d).toBeLessThanOrEqual(12)
      expect(mcdTest(n, d)).toBeGreaterThan(1)
      expect(mcdTest(item.solucion.n, item.solucion.d)).toBe(1)
      expect(m02.validar(item, item.solucion)).toEqual({ correcto: true })
    }
  })

  it('sumar_igual_den: mismo denominador, suma correcta', () => {
    for (let i = 0; i < 50; i++) {
      const item = m02.generar('sumar_igual_den')
      const { n1, d1, n2, d2 } = item.params
      expect(d1).toBe(d2)
      expect(item.solucion).toEqual({ n: n1 + n2, d: d1 })
      expect(m02.validar(item, item.solucion)).toEqual({ correcto: true })
    }
  })

  it('sumar_medio_cuarto: familia 1/2,1/4,3/4, resultado simplificado', () => {
    for (let i = 0; i < 50; i++) {
      const item = m02.generar('sumar_medio_cuarto')
      expect(mcdTest(item.solucion.n, item.solucion.d)).toBe(1)
      expect(m02.validar(item, item.solucion)).toEqual({ correcto: true })
    }
  })

  it('detecta sumo_denominadores en sumar_igual_den', () => {
    const item = {
      tipo: 'sumar_igual_den',
      input: 'frac',
      params: { n1: 1, d1: 5, n2: 2, d2: 5 },
      solucion: { n: 3, d: 5 },
    }
    const resultado = m02.validar(item, { n: 3, d: 10 })
    expect(resultado.correcto).toBe(false)
    expect(resultado.tipoError).toBe('sumo_denominadores')
  })

  it('detecta sumo_denominadores en sumar_medio_cuarto', () => {
    const item = {
      tipo: 'sumar_medio_cuarto',
      input: 'frac',
      params: { n1: 1, d1: 2, n2: 1, d2: 4 },
      solucion: { n: 3, d: 4 },
    }
    const resultado = m02.validar(item, { n: 2, d: 6 })
    expect(resultado.correcto).toBe(false)
    expect(resultado.tipoError).toBe('sumo_denominadores')
  })

  it('acepta una fraccion equivalente sin simplificar en los tipos de suma', () => {
    const item = {
      tipo: 'sumar_igual_den',
      input: 'frac',
      params: { n1: 2, d1: 6, n2: 2, d2: 6 },
      solucion: { n: 4, d: 6 },
    }
    expect(m02.validar(item, { n: 2, d: 3 })).toEqual({ correcto: true })
  })

  it('a_decimal y a_fraccion cubren el mismo set fijo', () => {
    for (let i = 0; i < 50; i++) {
      const dec = m02.generar('a_decimal')
      expect([0.5, 0.25, 0.75, 0.1, 0.2]).toContain(dec.solucion)
      expect(m02.validar(dec, dec.solucion)).toEqual({ correcto: true })

      const frac = m02.generar('a_fraccion')
      expect(m02.validar(frac, frac.solucion)).toEqual({ correcto: true })
    }
  })

  it('a_fraccion exige la forma exacta del set (no acepta equivalentes sin simplificar)', () => {
    const item = { tipo: 'a_fraccion', input: 'frac', solucion: { n: 1, d: 2 } }
    expect(m02.validar(item, { n: 2, d: 4 })).toEqual({ correcto: false })
  })

  it('mult_decimal usa factor 0,5 o 1,5 y k<=8', () => {
    for (let i = 0; i < 50; i++) {
      const item = m02.generar('mult_decimal')
      expect([0.5, 1.5]).toContain(item.params.factor)
      expect(item.params.k).toBeGreaterThanOrEqual(1)
      expect(item.params.k).toBeLessThanOrEqual(8)
      expect(item.solucion).toBeCloseTo(item.params.factor * item.params.k)
      expect(m02.validar(item, item.solucion)).toEqual({ correcto: true })
    }
  })

  it('generar(tipoForzado) respeta el tipo pedido', () => {
    for (const tipo of [
      'simplificar',
      'sumar_igual_den',
      'sumar_medio_cuarto',
      'a_decimal',
      'a_fraccion',
      'mult_decimal',
    ]) {
      expect(m02.generar(tipo).tipo).toBe(tipo)
    }
  })
})

describe('m03_distributiva', () => {
  it('distributiva mantiene k en 2..9, c en 1..9 y expande k(x+c) correctamente', () => {
    for (let i = 0; i < 100; i++) {
      const item = m03.generar('distributiva')
      const { k, c } = item.params
      expect(k).toBeGreaterThanOrEqual(2)
      expect(k).toBeLessThanOrEqual(9)
      expect(c).toBeGreaterThanOrEqual(1)
      expect(c).toBeLessThanOrEqual(9)
      expect(item.solucion).toEqual([k, k * c])
      expect(m03.validar(item, [k, k * c])).toEqual({ correcto: true })
    }
  })

  it('detecta olvido_distribuir_segundo cuando la respuesta es kx + c', () => {
    for (let i = 0; i < 50; i++) {
      const item = m03.generar('distributiva')
      const { k, c } = item.params
      const resultado = m03.validar(item, [k, c])
      expect(resultado.correcto).toBe(false)
      expect(resultado.tipoError).toBe('olvido_distribuir_segundo')
    }
  })

  it('orden_ops respeta la prioridad de la multiplicación', () => {
    for (let i = 0; i < 50; i++) {
      const item = m03.generar('orden_ops')
      const { a, b, c } = item.params
      expect(item.solucion).toBe(a + b * c)
      expect(m03.validar(item, item.solucion)).toEqual({ correcto: true })
      expect(m03.validar(item, (a + b) * c)).toEqual({ correcto: false })
    }
  })

  it('generar(tipoForzado) respeta el tipo pedido', () => {
    for (const tipo of ['distributiva', 'orden_ops']) {
      expect(m03.generar(tipo).tipo).toBe(tipo)
    }
  })
})

describe('m06_binomios', () => {
  it('mantiene a,b en [-5..5] sin cero y expande (x+a)(x+b) correctamente', () => {
    for (let i = 0; i < 100; i++) {
      const item = m06.generar()
      const { a, b } = item.params
      expect(a).not.toBe(0)
      expect(b).not.toBe(0)
      expect(a).toBeGreaterThanOrEqual(-5)
      expect(a).toBeLessThanOrEqual(5)
      expect(b).toBeGreaterThanOrEqual(-5)
      expect(b).toBeLessThanOrEqual(5)
      expect(item.solucion).toEqual([1, a + b, a * b])
      expect(m06.validar(item, [1, a + b, a * b])).toEqual({ correcto: true })
    }
  })

  it('detecta solo_extremos cuando la respuesta es x² + ab', () => {
    for (let i = 0; i < 50; i++) {
      const item = m06.generar()
      const { a, b } = item.params
      const resultado = m06.validar(item, [1, 0, a * b])
      if (a + b === 0) {
        // si a+b=0, [1,0,ab] es en realidad la respuesta correcta
        expect(resultado.correcto).toBe(true)
      } else {
        expect(resultado.correcto).toBe(false)
        expect(resultado.tipoError).toBe('solo_extremos')
      }
    }
  })
})

describe('m08_despeje', () => {
  it('despeje_entero: solucion entera 1..12 y valida ax+b=c', () => {
    for (let i = 0; i < 100; i++) {
      const item = m08.generar('despeje_entero')
      const { a, b, c } = item.params
      expect(item.solucion).toBeGreaterThanOrEqual(1)
      expect(item.solucion).toBeLessThanOrEqual(12)
      expect(a * item.solucion + b).toBe(c)
      expect(m08.validar(item, item.solucion)).toEqual({ correcto: true })
    }
  })

  it('despeje_decimal: a=2 fijo y valida correctamente', () => {
    for (let i = 0; i < 100; i++) {
      const item = m08.generar('despeje_decimal')
      expect(item.params.a).toBe(2)
      expect(item.params.a * item.solucion + item.params.b).toBeCloseTo(item.params.c)
      expect(m08.validar(item, item.solucion)).toEqual({ correcto: true })
    }
  })

  it('despeje_frac: x/2=k con solucion 2k', () => {
    for (let i = 0; i < 50; i++) {
      const item = m08.generar('despeje_frac')
      expect(item.solucion).toBe(item.params.k * 2)
      expect(m08.validar(item, item.solucion)).toEqual({ correcto: true })
    }
  })

  it('detecta multiplico_en_vez_de_dividir en despeje_entero y despeje_decimal', () => {
    for (let i = 0; i < 50; i++) {
      const item = m08.generar('despeje_entero')
      const resultado = m08.validar(item, item.params.c * item.params.a)
      expect(resultado.correcto).toBe(false)
      expect(resultado.tipoError).toBe('multiplico_en_vez_de_dividir')
    }
  })

  it('no marca tipoError en despeje_frac', () => {
    const item = m08.generar('despeje_frac')
    const resultado = m08.validar(item, 9999)
    expect(resultado.correcto).toBe(false)
    expect(resultado.tipoError).toBeUndefined()
  })

  it('generar(tipoForzado) respeta el tipo pedido', () => {
    for (const tipo of ['despeje_entero', 'despeje_decimal', 'despeje_frac']) {
      expect(m08.generar(tipo).tipo).toBe(tipo)
    }
  })
})

describe('pasos(): contrato compartido por los 10 módulos', () => {
  const MODULOS = [
    ['m01', m01],
    ['m02', m02],
    ['m03', m03],
    ['m04', m04],
    ['m05', m05],
    ['m06', m06],
    ['m07', m07],
    ['m08', m08],
    ['m09', m09],
    ['m10', m10],
  ]

  const CASOS = MODULOS.flatMap(([id, modulo]) =>
    modulo.TIPOS.map((tipo) => [`${id}:${tipo}`, modulo, tipo]),
  )

  it.each(CASOS)('%s expone pasos() con 2 a 4 pasos con texto', (_nombre, modulo, tipo) => {
    for (let i = 0; i < 30; i++) {
      const item = modulo.generar(tipo)
      const lista = modulo.pasos(item)
      expect(lista.length).toBeGreaterThanOrEqual(2)
      expect(lista.length).toBeLessThanOrEqual(4)
      for (const paso of lista) {
        expect(typeof paso.texto).toBe('string')
        expect(paso.texto.length).toBeGreaterThan(0)
        expect(paso.valor).toBeDefined()
      }
    }
  })

  it.each(CASOS)('%s cierra con el valor igual a item.solucion', (_nombre, modulo, tipo) => {
    for (let i = 0; i < 30; i++) {
      const item = modulo.generar(tipo)
      const lista = modulo.pasos(item)
      expect(lista[lista.length - 1].valor).toEqual(item.solucion)
    }
  })

  it.each(CASOS)('%s deja un número en el penúltimo paso si hay 4 pasos', (_nombre, modulo, tipo) => {
    for (let i = 0; i < 30; i++) {
      const item = modulo.generar(tipo)
      const lista = modulo.pasos(item)
      if (lista.length === 4) {
        expect(typeof lista[2].valor).toBe('number')
      }
    }
  })

  it.each(CASOS)('%s muestra todos sus pasos como texto no vacío', (_nombre, modulo, tipo) => {
    for (let i = 0; i < 30; i++) {
      const item = modulo.generar(tipo)
      for (const paso of modulo.pasos(item)) {
        const mostrado = formatearValor(item, paso.valor)
        expect(typeof mostrado).toBe('string')
        expect(mostrado.length).toBeGreaterThan(0)
      }
    }
  })
})
