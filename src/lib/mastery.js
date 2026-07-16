const VENTANA = 10
const UMBRAL_DOMINIO = 8

// Un acierto logrado con los pasos servidos (escalera nivel 1) no demuestra dominio:
// queda fuera de la ventana, aunque sí cuenta para la agenda de repaso.
export function sinApoyo(intentos) {
  return intentos.filter((intento) => !intento.conApoyo)
}

export function ultimosIntentos(intentos) {
  return sinApoyo(intentos).slice(-VENTANA)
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
