const VENTANA = 10
const UMBRAL_DOMINIO = 8

export function ultimosIntentos(intentos) {
  return intentos.slice(-VENTANA)
}

export function contarAciertosRecientes(intentos) {
  const ventana = ultimosIntentos(intentos)
  const aciertos = ventana.filter((intento) => intento.correcto).length
  return { aciertos, total: ventana.length }
}

export function calcularEstado(intentos) {
  if (intentos.length === 0) return 'nuevo'
  const { aciertos, total } = contarAciertosRecientes(intentos)
  if (total >= VENTANA && aciertos >= UMBRAL_DOMINIO) return 'dominado'
  return 'practica'
}
