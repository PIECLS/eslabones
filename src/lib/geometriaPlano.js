export function crearEscala(max, celda = 36) {
  const margenIzq = 26
  const margenAbajo = 26
  const pad = 10
  const anchoContenido = max * celda
  const altoContenido = max * celda
  const anchoTotal = margenIzq + anchoContenido + pad
  const altoTotal = pad + altoContenido + margenAbajo

  function xADibujo(x) {
    return margenIzq + x * celda
  }

  function yADibujo(y) {
    return pad + (altoContenido - y * celda)
  }

  function coordenadaDesdeClick(evento, svgElement) {
    const ctm = svgElement.getScreenCTM()
    if (!ctm) return null
    const punto = svgElement.createSVGPoint()
    punto.x = evento.clientX
    punto.y = evento.clientY
    const local = punto.matrixTransform(ctm.inverse())
    const x = Math.round((local.x - margenIzq) / celda)
    const y = Math.round((altoContenido + pad - local.y) / celda)
    if (x < 0 || x > max || y < 0 || y > max) return null
    return { x, y }
  }

  function segmentoVisible(m, n) {
    const candidatos = []
    for (const x of [0, max]) {
      const y = m * x + n
      if (y >= 0 && y <= max) candidatos.push({ x, y })
    }
    if (m !== 0) {
      for (const y of [0, max]) {
        const x = (y - n) / m
        if (x >= 0 && x <= max) candidatos.push({ x, y })
      }
    }
    const unicos = []
    for (const p of candidatos) {
      if (!unicos.some((u) => Math.abs(u.x - p.x) < 1e-6 && Math.abs(u.y - p.y) < 1e-6)) {
        unicos.push(p)
      }
    }
    if (unicos.length < 2) return null
    return [unicos[0], unicos[unicos.length - 1]]
  }

  return { max, celda, anchoTotal, altoTotal, xADibujo, yADibujo, coordenadaDesdeClick, segmentoVisible }
}

export function interseccion(m1, n1, m2, n2) {
  if (m1 === m2) {
    return n1 === n2 ? { tipo: 'misma_recta' } : { tipo: 'paralelas' }
  }
  const x = (n2 - n1) / (m1 - m2)
  const y = m1 * x + n1
  return { tipo: 'una_solucion', x, y }
}
