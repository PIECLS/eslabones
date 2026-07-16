export function formatearCL(numero) {
  return numero.toString().replace('.', ',')
}

// El valor del último paso es item.solucion en su forma nativa (número, arreglo de
// coeficientes, {n,d} o {x,y}); las formas que no son número se muestran con el texto
// que el generador ya sabe armar.
export function formatearValor(item, valor) {
  if (typeof valor === 'string') return valor
  if (typeof valor === 'number') return formatearCL(valor)
  return item.solucionTexto ?? ''
}

export function pasoEsBlanco(pasos, indice) {
  const ultimo = pasos.length - 1
  if (indice === ultimo) return true
  return pasos.length === 4 && indice === ultimo - 1
}
