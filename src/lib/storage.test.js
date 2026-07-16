import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('idb-keyval', () => {
  const almacen = new Map()
  return {
    get: vi.fn((clave) => Promise.resolve(almacen.get(clave))),
    set: vi.fn((clave, valor) => {
      almacen.set(clave, valor)
      return Promise.resolve()
    }),
    del: vi.fn((clave) => {
      almacen.delete(clave)
      return Promise.resolve()
    }),
    keys: vi.fn(() => Promise.resolve(Array.from(almacen.keys()))),
    __almacen: almacen,
  }
})

const idbKeyval = await import('idb-keyval')
const { obtenerProgreso, registrarIntento, borrarTodoElAvance } = await import('./storage')
const { migrarSiEsNecesario } = await import('./migracion')
const { listarPerfiles, crearPerfil, obtenerPerfilActivo, establecerPerfilActivo } = await import(
  './perfiles'
)

beforeEach(() => {
  idbKeyval.__almacen.clear()
})

describe('storage (namespaced por perfil)', () => {
  it('obtenerProgreso devuelve estado nuevo si no hay datos', async () => {
    expect(await obtenerProgreso('p1', 'm05')).toEqual({ intentos: [], estado: 'nuevo' })
  })

  it('registrarIntento guarda bajo la clave del perfil y calcula el estado', async () => {
    const actualizado = await registrarIntento('p1', 'm05', { tipo: 'reducir', correcto: true })
    expect(actualizado.intentos).toHaveLength(1)
    expect(actualizado.estado).toBe('practica')
    expect(idbKeyval.__almacen.has('eslabones:p1:m05')).toBe(true)
  })

  it('dos perfiles no mezclan datos del mismo módulo', async () => {
    await registrarIntento('p1', 'm05', { tipo: 'reducir', correcto: true })
    await registrarIntento('p2', 'm05', { tipo: 'reducir', correcto: false })
    const p1 = await obtenerProgreso('p1', 'm05')
    const p2 = await obtenerProgreso('p2', 'm05')
    expect(p1.intentos).toHaveLength(1)
    expect(p2.intentos).toHaveLength(1)
    expect(p1.intentos[0].correcto).toBe(true)
    expect(p2.intentos[0].correcto).toBe(false)
  })

  it('borrarTodoElAvance solo borra las claves del perfil indicado', async () => {
    await registrarIntento('p1', 'm05', { tipo: 'reducir', correcto: true })
    await registrarIntento('p2', 'm05', { tipo: 'reducir', correcto: true })
    await borrarTodoElAvance('p1')
    expect(await obtenerProgreso('p1', 'm05')).toEqual({ intentos: [], estado: 'nuevo' })
    expect((await obtenerProgreso('p2', 'm05')).intentos).toHaveLength(1)
  })
})

describe('perfiles', () => {
  it('empieza sin perfiles y sin activo', async () => {
    expect(await listarPerfiles()).toEqual([])
    expect(await obtenerPerfilActivo()).toBeNull()
  })

  it('crea perfiles y los lista', async () => {
    const p1 = await crearPerfil('Ana')
    const p2 = await crearPerfil('Beto')
    const perfiles = await listarPerfiles()
    expect(perfiles.map((p) => p.nombre)).toEqual(['Ana', 'Beto'])
    expect(p1.id).not.toBe(p2.id)
  })

  it('establece y lee el perfil activo', async () => {
    const p1 = await crearPerfil('Ana')
    await establecerPerfilActivo(p1.id)
    expect(await obtenerPerfilActivo()).toBe(p1.id)
  })
})

describe('migracion', () => {
  it('no hace nada si no hay claves antiguas', async () => {
    expect(await migrarSiEsNecesario()).toBeNull()
  })

  it('crea el perfil Estudiante y mueve las claves antiguas', async () => {
    const progresoViejo = { intentos: [{ ts: 1, tipo: 'reducir', correcto: true }], estado: 'practica' }
    await idbKeyval.set('eslabones:m05', progresoViejo)
    await idbKeyval.set('eslabones:m07', { intentos: [], estado: 'nuevo' })

    const perfil = await migrarSiEsNecesario()

    expect(perfil.nombre).toBe('Estudiante')
    expect(await idbKeyval.get('eslabones:m05')).toBeUndefined()
    expect(await idbKeyval.get('eslabones:m07')).toBeUndefined()
    expect(await obtenerProgreso(perfil.id, 'm05')).toEqual(progresoViejo)
    expect(await obtenerPerfilActivo()).toBe(perfil.id)
    expect((await listarPerfiles()).some((p) => p.id === perfil.id)).toBe(true)
  })

  it('no migra dos veces (si ya no quedan claves antiguas, no vuelve a crear perfil)', async () => {
    await idbKeyval.set('eslabones:m05', { intentos: [], estado: 'nuevo' })
    const primero = await migrarSiEsNecesario()
    const segundo = await migrarSiEsNecesario()
    expect(primero).not.toBeNull()
    expect(segundo).toBeNull()
  })

  it('dos llamadas concurrentes (p. ej. doble-invocacion de efectos en modo desarrollo) crean un solo perfil', async () => {
    const progresoViejo = { intentos: [{ ts: 1, tipo: 'reducir', correcto: true }], estado: 'practica' }
    await idbKeyval.set('eslabones:m05', progresoViejo)

    const [resultadoA, resultadoB] = await Promise.all([migrarSiEsNecesario(), migrarSiEsNecesario()])

    expect(resultadoA).toEqual(resultadoB)
    const perfiles = await listarPerfiles()
    expect(perfiles).toHaveLength(1)
    expect(await obtenerProgreso(perfiles[0].id, 'm05')).toEqual(progresoViejo)
  })
})
