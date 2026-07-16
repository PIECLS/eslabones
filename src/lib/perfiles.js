import { get, set } from 'idb-keyval'

const CLAVE_PERFILES = 'eslabones:perfiles'
const CLAVE_ACTIVO = 'eslabones:perfilActivo'

export async function listarPerfiles() {
  return (await get(CLAVE_PERFILES)) ?? []
}

export async function crearPerfil(nombre) {
  const perfiles = await listarPerfiles()
  const nuevo = { id: crypto.randomUUID(), nombre, creado: Date.now() }
  await set(CLAVE_PERFILES, [...perfiles, nuevo])
  return nuevo
}

export async function obtenerPerfilActivo() {
  return (await get(CLAVE_ACTIVO)) ?? null
}

export async function establecerPerfilActivo(id) {
  await set(CLAVE_ACTIVO, id)
}
