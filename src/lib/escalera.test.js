import { describe, it, expect, beforeEach } from 'vitest'
import {
  ESTADO_INICIAL,
  trasError,
  trasAcierto,
  obtenerEstado,
  registrarError,
  registrarAcierto,
  reiniciarEscalera,
  volverANivelBase,
} from './escalera'

describe('escalera: transiciones puras', () => {
  it('un error sube un nivel', () => {
    expect(trasError({ nivel: 0, aciertosSeguidos: 0 })).toEqual({ nivel: 1, aciertosSeguidos: 0 })
    expect(trasError({ nivel: 1, aciertosSeguidos: 0 })).toEqual({ nivel: 2, aciertosSeguidos: 0 })
  })

  it('no sube más allá del nivel 2', () => {
    expect(trasError({ nivel: 2, aciertosSeguidos: 0 })).toEqual({ nivel: 2, aciertosSeguidos: 0 })
  })

  it('un error borra la racha de aciertos', () => {
    expect(trasError({ nivel: 1, aciertosSeguidos: 1 })).toEqual({ nivel: 2, aciertosSeguidos: 0 })
  })

  it('un acierto sin apoyo suma a la racha pero no baja el nivel todavía', () => {
    expect(trasAcierto({ nivel: 2, aciertosSeguidos: 0 }, false)).toEqual({
      nivel: 2,
      aciertosSeguidos: 1,
    })
  })

  it('dos aciertos seguidos sin apoyo bajan un nivel y reinician la racha', () => {
    expect(trasAcierto({ nivel: 2, aciertosSeguidos: 1 }, false)).toEqual({
      nivel: 1,
      aciertosSeguidos: 0,
    })
  })

  it('no baja más allá del nivel 0', () => {
    expect(trasAcierto({ nivel: 0, aciertosSeguidos: 1 }, false)).toEqual({
      nivel: 0,
      aciertosSeguidos: 0,
    })
  })

  it('un acierto con apoyo no baja el nivel ni acumula racha', () => {
    expect(trasAcierto({ nivel: 2, aciertosSeguidos: 1 }, true)).toEqual({
      nivel: 2,
      aciertosSeguidos: 0,
    })
  })

  it('la desescalada exige dos aciertos seguidos: uno con apoyo en medio corta la racha', () => {
    let estado = { nivel: 2, aciertosSeguidos: 0 }
    estado = trasAcierto(estado, false)
    estado = trasAcierto(estado, true)
    estado = trasAcierto(estado, false)
    expect(estado).toEqual({ nivel: 2, aciertosSeguidos: 1 })
  })
})

describe('escalera: estado por (módulo, tipo)', () => {
  beforeEach(() => {
    reiniciarEscalera('p1')
    reiniciarEscalera('p2')
  })

  it('parte en el nivel base', () => {
    expect(obtenerEstado('p1', 'm05', 'reducir')).toEqual(ESTADO_INICIAL)
  })

  it('no mezcla tipos del mismo módulo', () => {
    registrarError('p1', 'm07', 'desarrollar_suma')
    expect(obtenerEstado('p1', 'm07', 'desarrollar_suma').nivel).toBe(1)
    expect(obtenerEstado('p1', 'm07', 'factorizar_cuadrado').nivel).toBe(0)
  })

  it('no mezcla perfiles', () => {
    registrarError('p1', 'm05', 'reducir')
    expect(obtenerEstado('p2', 'm05', 'reducir').nivel).toBe(0)
  })

  it('acumula errores hasta el nivel 2 y desescala con dos aciertos sin apoyo', () => {
    registrarError('p1', 'm05', 'reducir')
    registrarError('p1', 'm05', 'reducir')
    expect(obtenerEstado('p1', 'm05', 'reducir').nivel).toBe(2)
    registrarAcierto('p1', 'm05', 'reducir', false)
    registrarAcierto('p1', 'm05', 'reducir', false)
    expect(obtenerEstado('p1', 'm05', 'reducir').nivel).toBe(1)
  })

  it('el ítem gemelo vuelve al nivel base', () => {
    registrarError('p1', 'm05', 'reducir')
    registrarError('p1', 'm05', 'reducir')
    volverANivelBase('p1', 'm05', 'reducir')
    expect(obtenerEstado('p1', 'm05', 'reducir')).toEqual(ESTADO_INICIAL)
  })

  it('se reinicia al comenzar cada sesión', () => {
    registrarError('p1', 'm05', 'reducir')
    registrarError('p1', 'm05', 'reducir')
    reiniciarEscalera('p1')
    expect(obtenerEstado('p1', 'm05', 'reducir')).toEqual(ESTADO_INICIAL)
  })
})
