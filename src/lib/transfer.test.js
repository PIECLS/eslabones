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
const { exportarAvance, importarAvance, nombreArchivo } = await import('./transfer')

beforeEach(() => {
  idbKeyval.__almacen.clear()
})

describe('exportarAvance', () => {
  it('exporta solo las claves del perfil indicado', async () => {
    await idbKeyval.set('eslabones:p1:m05', {
      intentos: [{ ts: 1, tipo: 'reducir', correcto: true }],
      estado: 'practica',
    })
    await idbKeyval.set('eslabones:p2:m05', { intentos: [], estado: 'nuevo' })

    const paquete = await exportarAvance({ id: 'p1', nombre: 'Ana' })

    expect(paquete.version).toBe(2)
    expect(paquete.perfil).toEqual({ id: 'p1', nombre: 'Ana' })
    expect(Object.keys(paquete.datos)).toEqual(['eslabones:p1:m05'])
  })
})

describe('importarAvance', () => {
  it('round-trip: exportar y volver a importar en el mismo perfil deja los datos iguales', async () => {
    const progreso = { intentos: [{ ts: 1, tipo: 'reducir', correcto: true }], estado: 'practica' }
    await idbKeyval.set('eslabones:p1:m05', progreso)

    const paquete = await exportarAvance({ id: 'p1', nombre: 'Ana' })
    await idbKeyval.del('eslabones:p1:m05')
    await importarAvance('p1', paquete)

    expect(await idbKeyval.get('eslabones:p1:m05')).toEqual(progreso)
  })

  it('re-namespacea al perfil destino aunque el id original sea distinto', async () => {
    const paquete = {
      version: 2,
      perfil: { id: 'origen', nombre: 'Ana' },
      datos: { 'eslabones:origen:m07': { intentos: [], estado: 'nuevo' } },
    }

    await importarAvance('destino', paquete)

    expect(await idbKeyval.get('eslabones:destino:m07')).toEqual({ intentos: [], estado: 'nuevo' })
    expect(await idbKeyval.get('eslabones:origen:m07')).toBeUndefined()
  })

  it('reemplaza por completo: borra lo que ya existía en el destino', async () => {
    await idbKeyval.set('eslabones:destino:m01', {
      intentos: [{ ts: 9, tipo: 'suma', correcto: false }],
      estado: 'practica',
    })
    const paquete = {
      version: 2,
      perfil: { id: 'origen', nombre: 'Ana' },
      datos: { 'eslabones:origen:m07': { intentos: [], estado: 'nuevo' } },
    }

    await importarAvance('destino', paquete)

    expect(await idbKeyval.get('eslabones:destino:m01')).toBeUndefined()
  })

  it('rechaza un paquete con version incompatible', async () => {
    await expect(
      importarAvance('p1', { version: 1, perfil: { id: 'x', nombre: 'y' }, datos: {} }),
    ).rejects.toThrow()
  })
})

describe('nombreArchivo', () => {
  it('genera un nombre limpio, en minusculas, con la fecha de hoy', () => {
    const nombre = nombreArchivo({ nombre: 'Maria Jose' })
    expect(nombre).toMatch(/^eslabones-maria-jose-\d{4}-\d{2}-\d{2}\.json$/)
  })

  it('quita tildes del nombre', () => {
    const nombre = nombreArchivo({ nombre: 'María José' })
    expect(nombre).toMatch(/^eslabones-maria-jose-\d{4}-\d{2}-\d{2}\.json$/)
  })
})
