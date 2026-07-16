import { describe, it, expect } from 'vitest'
import { calcularEstado, contarAciertosRecientes, ultimosIntentos } from './mastery'

function intentos(cantidad, correcto, conApoyo = false) {
  return Array.from({ length: cantidad }, () => ({ ts: 1, tipo: 'reducir', correcto, conApoyo }))
}

describe('mastery: estados', () => {
  it('sin intentos el módulo está nuevo', () => {
    expect(calcularEstado([])).toBe('nuevo')
  })

  it('con 8 de los últimos 10 correctos el módulo queda dominado', () => {
    expect(calcularEstado([...intentos(2, false), ...intentos(8, true)])).toBe('dominado')
  })

  it('con menos de 10 intentos todavía está en práctica', () => {
    expect(calcularEstado(intentos(9, true))).toBe('practica')
  })

  it('con 7 de los últimos 10 correctos sigue en práctica', () => {
    expect(calcularEstado([...intentos(3, false), ...intentos(7, true)])).toBe('practica')
  })

  it('solo mira los últimos 10 intentos', () => {
    expect(calcularEstado([...intentos(20, false), ...intentos(10, true)])).toBe('dominado')
  })
})

describe('mastery: los intentos con apoyo no cuentan para el dominio', () => {
  it('quedan fuera de la ventana', () => {
    const lista = [...intentos(3, true, true), ...intentos(2, true)]
    expect(ultimosIntentos(lista)).toHaveLength(2)
  })

  it('diez aciertos con apoyo no alcanzan el dominio', () => {
    expect(calcularEstado(intentos(10, true, true))).toBe('practica')
  })

  it('no rellenan la ventana ni desplazan a los intentos sin apoyo', () => {
    const lista = [...intentos(10, true), ...intentos(5, true, true)]
    expect(calcularEstado(lista)).toBe('dominado')
    expect(contarAciertosRecientes(lista)).toEqual({ aciertos: 10, total: 10 })
  })

  it('un acierto con apoyo no tapa los errores previos', () => {
    const lista = [...intentos(10, false), ...intentos(1, true, true)]
    expect(calcularEstado(lista)).toBe('practica')
    expect(contarAciertosRecientes(lista)).toEqual({ aciertos: 0, total: 10 })
  })
})
