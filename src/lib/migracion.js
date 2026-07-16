import { get, set, del, keys } from 'idb-keyval'

const PREFIJO = 'eslabones:'
const IDS_MODULOS = ['m01', 'm02', 'm03', 'm04', 'm05', 'm06', 'm07', 'm08', 'm09', 'm10']

let migracionEnCurso = null

export function migrarSiEsNecesario() {
  if (!migracionEnCurso) {
    migracionEnCurso = ejecutarMigracion().finally(() => {
      migracionEnCurso = null
    })
  }
  return migracionEnCurso
}

async function ejecutarMigracion() {
  const todasLasClaves = await keys()
  const clavesAntiguas = IDS_MODULOS.map((id) => `${PREFIJO}${id}`).filter((clave) =>
    todasLasClaves.includes(clave),
  )

  if (clavesAntiguas.length === 0) return null

  const nuevoPerfil = { id: crypto.randomUUID(), nombre: 'Estudiante', creado: Date.now() }

  for (const claveVieja of clavesAntiguas) {
    const valor = await get(claveVieja)
    const moduloId = claveVieja.slice(PREFIJO.length)
    await set(`${PREFIJO}${nuevoPerfil.id}:${moduloId}`, valor)
    await del(claveVieja)
  }

  const perfilesActuales = (await get(`${PREFIJO}perfiles`)) ?? []
  await set(`${PREFIJO}perfiles`, [...perfilesActuales, nuevoPerfil])
  await set(`${PREFIJO}perfilActivo`, nuevoPerfil.id)

  return nuevoPerfil
}
