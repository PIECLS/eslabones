import { get, set, del, keys } from 'idb-keyval'

const PREFIJO = 'eslabones:'
const VERSION = 2

export async function exportarAvance(perfil) {
  const todasLasClaves = await keys()
  const prefijoPerfil = `${PREFIJO}${perfil.id}:`
  const clavesDelPerfil = todasLasClaves.filter(
    (clave) => typeof clave === 'string' && clave.startsWith(prefijoPerfil),
  )

  const datos = {}
  for (const clave of clavesDelPerfil) {
    datos[clave] = await get(clave)
  }

  return {
    version: VERSION,
    perfil: { id: perfil.id, nombre: perfil.nombre },
    datos,
  }
}

export async function importarAvance(perfilDestinoId, paquete) {
  if (!paquete || paquete.version !== VERSION) {
    throw new Error('Versión de archivo no compatible')
  }

  const todasLasClaves = await keys()
  const prefijoDestino = `${PREFIJO}${perfilDestinoId}:`
  const clavesActuales = todasLasClaves.filter(
    (clave) => typeof clave === 'string' && clave.startsWith(prefijoDestino),
  )
  await Promise.all(clavesActuales.map((clave) => del(clave)))

  const prefijoOrigen = `${PREFIJO}${paquete.perfil.id}:`
  for (const [claveOriginal, valor] of Object.entries(paquete.datos)) {
    if (!claveOriginal.startsWith(prefijoOrigen)) continue
    const sufijo = claveOriginal.slice(prefijoOrigen.length)
    await set(`${prefijoDestino}${sufijo}`, valor)
  }
}

const INICIO_MARCAS_DIACRITICAS = 0x0300
const FIN_MARCAS_DIACRITICAS = 0x036f
const MARCAS_DIACRITICAS = new RegExp(
  `[${String.fromCodePoint(INICIO_MARCAS_DIACRITICAS)}-${String.fromCodePoint(FIN_MARCAS_DIACRITICAS)}]`,
  'g',
)

export function nombreArchivo(perfil) {
  const fecha = new Date().toISOString().slice(0, 10)
  const nombreLimpio = perfil.nombre
    .normalize('NFD')
    .replace(MARCAS_DIACRITICAS, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .toLowerCase()
  return `eslabones-${nombreLimpio}-${fecha}.json`
}
