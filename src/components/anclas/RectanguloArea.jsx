const ESCALA_PX = 11
const MIN_PX = 24
const MAX_PX = 100
const LADO_X = 100

function pxDeValor(v) {
  return Math.max(MIN_PX, Math.min(MAX_PX, Math.abs(v) * ESCALA_PX))
}

function zonaClase(valor) {
  return valor < 0 ? 'zona-negativa' : 'zona-positiva'
}

function etiquetaTermino(valor) {
  return valor < 0 ? `− ${Math.abs(valor)}x` : `${valor}x`
}

function RectanguloDistributiva({ k, c, tipoError }) {
  const alto = pxDeValor(k)
  const anchoC = pxDeValor(c)
  const resaltar = tipoError === 'olvido_distribuir_segundo'

  return (
    <svg viewBox={`0 0 ${LADO_X + anchoC + 20} ${alto + 20}`} className="ancla-svg">
      <g transform="translate(10,10)">
        <rect x="0" y="0" width={LADO_X} height={alto} className="region-cuadrado zona-positiva" />
        <text x={LADO_X / 2} y={alto / 2} className="etiqueta-region">
          {k}x
        </text>
        <rect
          x={LADO_X}
          y="0"
          width={anchoC}
          height={alto}
          className={`region-cuadrado zona-positiva ${resaltar ? 'parpadea' : ''}`}
        />
        <text x={LADO_X + anchoC / 2} y={alto / 2} className="etiqueta-region etiqueta-chica">
          {k * c}
        </text>
      </g>
    </svg>
  )
}

function RectanguloBinomios({ a, b, tipoError }) {
  const anchoA = pxDeValor(a)
  const altoB = pxDeValor(b)
  const resaltarCruzadas = tipoError === 'solo_extremos'

  return (
    <svg viewBox={`0 0 ${LADO_X + anchoA + 20} ${LADO_X + altoB + 20}`} className="ancla-svg">
      <g transform="translate(10,10)">
        <rect x="0" y="0" width={LADO_X} height={LADO_X} className="region-cuadrado zona-positiva" />
        <text x={LADO_X / 2} y={LADO_X / 2} className="etiqueta-region">
          x²
        </text>

        <rect
          x={LADO_X}
          y="0"
          width={anchoA}
          height={LADO_X}
          className={`region-cuadrado ${zonaClase(a)} ${resaltarCruzadas ? 'parpadea' : ''}`}
        />
        <text x={LADO_X + anchoA / 2} y={LADO_X / 2} className="etiqueta-region etiqueta-chica">
          {etiquetaTermino(a)}
        </text>

        <rect
          x="0"
          y={LADO_X}
          width={LADO_X}
          height={altoB}
          className={`region-cuadrado ${zonaClase(b)} ${resaltarCruzadas ? 'parpadea' : ''}`}
        />
        <text x={LADO_X / 2} y={LADO_X + altoB / 2} className="etiqueta-region etiqueta-chica">
          {etiquetaTermino(b)}
        </text>

        <rect x={LADO_X} y={LADO_X} width={anchoA} height={altoB} className={`region-cuadrado ${zonaClase(a * b)}`} />
        <text x={LADO_X + anchoA / 2} y={LADO_X + altoB / 2} className="etiqueta-region etiqueta-chica">
          {a * b}
        </text>
      </g>
    </svg>
  )
}

export default function RectanguloArea({ params, tipoError }) {
  if (params.tipo === 'binomios') {
    return <RectanguloBinomios a={params.a} b={params.b} tipoError={tipoError} />
  }
  return <RectanguloDistributiva k={params.k} c={params.c} tipoError={tipoError} />
}
