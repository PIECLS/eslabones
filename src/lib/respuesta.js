export function respuestaIncompleta(item, respuesta) {
  if (respuesta == null) return true
  if (item.input === 'poly') return respuesta.some((valor) => Number.isNaN(valor))
  if (item.input === 'num') return Number.isNaN(respuesta)
  if (item.input === 'punto') return respuesta.x == null || respuesta.y == null
  if (item.input === 'frac') return Number.isNaN(respuesta.n) || Number.isNaN(respuesta.d)
  return false
}
