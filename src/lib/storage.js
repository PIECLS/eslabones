import { get, set, keys, del } from 'idb-keyval'
import { calcularEstado } from './mastery'

const PREFIJO = 'eslabones:'

function claveModulo(perfilId, moduloId) {
  return `${PREFIJO}${perfilId}:${moduloId}`
}

export async function obtenerProgreso(perfilId, moduloId) {
  const guardado = await get(claveModulo(perfilId, moduloId))
  return guardado ?? { intentos: [], estado: 'nuevo' }
}

export async function registrarIntento(perfilId, moduloId, intentoParcial) {
  const progreso = await obtenerProgreso(perfilId, moduloId)
  const intentos = [...progreso.intentos, { ts: Date.now(), ...intentoParcial }]
  const actualizado = { intentos, estado: calcularEstado(intentos) }
  await set(claveModulo(perfilId, moduloId), actualizado)
  return actualizado
}

export async function borrarTodoElAvance(perfilId) {
  const todasLasClaves = await keys()
  const prefijoPerfil = `${PREFIJO}${perfilId}:`
  const clavesDelPerfil = todasLasClaves.filter(
    (clave) => typeof clave === 'string' && clave.startsWith(prefijoPerfil),
  )
  await Promise.all(clavesDelPerfil.map((clave) => del(clave)))
}
