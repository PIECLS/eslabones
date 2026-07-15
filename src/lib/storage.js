import { get, set, keys, del } from 'idb-keyval'
import { calcularEstado } from './mastery'

const PREFIJO = 'eslabones:'

function claveModulo(moduloId) {
  return `${PREFIJO}${moduloId}`
}

export async function obtenerProgreso(moduloId) {
  const guardado = await get(claveModulo(moduloId))
  return guardado ?? { intentos: [], estado: 'nuevo' }
}

export async function registrarIntento(moduloId, { tipo, correcto }) {
  const progreso = await obtenerProgreso(moduloId)
  const intentos = [...progreso.intentos, { ts: Date.now(), tipo, correcto }]
  const actualizado = { intentos, estado: calcularEstado(intentos) }
  await set(claveModulo(moduloId), actualizado)
  return actualizado
}

export async function borrarTodoElAvance() {
  const todasLasClaves = await keys()
  const clavesEslabones = todasLasClaves.filter(
    (clave) => typeof clave === 'string' && clave.startsWith(PREFIJO),
  )
  await Promise.all(clavesEslabones.map((clave) => del(clave)))
}
