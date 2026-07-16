export const NIVEL_MAX = 2
export const ACIERTOS_PARA_BAJAR = 2

export const ESTADO_INICIAL = { nivel: 0, aciertosSeguidos: 0 }

export function clave(moduloId, tipo) {
  return `${moduloId}:${tipo}`
}

export function trasError(estado) {
  return { nivel: Math.min(estado.nivel + 1, NIVEL_MAX), aciertosSeguidos: 0 }
}

export function trasAcierto(estado, conApoyo) {
  if (conApoyo) return { nivel: estado.nivel, aciertosSeguidos: 0 }
  const aciertosSeguidos = estado.aciertosSeguidos + 1
  if (aciertosSeguidos >= ACIERTOS_PARA_BAJAR) {
    return { nivel: Math.max(estado.nivel - 1, 0), aciertosSeguidos: 0 }
  }
  return { nivel: estado.nivel, aciertosSeguidos }
}

// La escalera es apoyo del día: vive en memoria y parte de cero en cada sesión.
const porPerfil = new Map()

function mapaDe(perfilId) {
  let mapa = porPerfil.get(perfilId)
  if (!mapa) {
    mapa = new Map()
    porPerfil.set(perfilId, mapa)
  }
  return mapa
}

export function reiniciarEscalera(perfilId) {
  porPerfil.set(perfilId, new Map())
}

export function obtenerEstado(perfilId, moduloId, tipo) {
  return mapaDe(perfilId).get(clave(moduloId, tipo)) ?? ESTADO_INICIAL
}

function guardar(perfilId, moduloId, tipo, estado) {
  mapaDe(perfilId).set(clave(moduloId, tipo), estado)
  return estado
}

export function registrarError(perfilId, moduloId, tipo) {
  return guardar(perfilId, moduloId, tipo, trasError(obtenerEstado(perfilId, moduloId, tipo)))
}

export function registrarAcierto(perfilId, moduloId, tipo, conApoyo) {
  return guardar(
    perfilId,
    moduloId,
    tipo,
    trasAcierto(obtenerEstado(perfilId, moduloId, tipo), conApoyo),
  )
}

export function volverANivelBase(perfilId, moduloId, tipo) {
  return guardar(perfilId, moduloId, tipo, ESTADO_INICIAL)
}
