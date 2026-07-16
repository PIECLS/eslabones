import { useEffect, useState } from 'react'
import { prefiereMovimientoReducido } from '../../lib/movimiento'

const ANCHO = 240
const ALTO = 150
const CENTRO_X = ANCHO / 2
const PIVOTE_Y = 90
const DESNIVEL = 18

function formatearCL(numero) {
  return numero.toString().replace('.', ',')
}

function pasosCorrectos(params) {
  const { tipo, a, b, c, k } = params
  if (tipo === 'despeje_frac') {
    return [
      { izquierda: 'x/2', derecha: `${k}` },
      { izquierda: 'x', derecha: `${k}·2 = ${k * 2}` },
    ]
  }
  return [
    { izquierda: `${a}x + ${b}`, derecha: formatearCL(c) },
    { izquierda: `${a}x`, derecha: `${formatearCL(c)} − ${b} = ${formatearCL(c - b)}` },
    { izquierda: 'x', derecha: `${formatearCL(c - b)}/${a} = ${formatearCL((c - b) / a)}` },
  ]
}

function Viga({ inclinacion, izquierda, derecha }) {
  const yIzq = PIVOTE_Y - inclinacion * DESNIVEL
  const yDer = PIVOTE_Y + inclinacion * DESNIVEL

  return (
    <svg viewBox={`0 0 ${ANCHO} ${ALTO}`} className="ancla-svg">
      <polygon
        points={`${CENTRO_X - 14},${PIVOTE_Y + 6} ${CENTRO_X + 14},${PIVOTE_Y + 6} ${CENTRO_X},${PIVOTE_Y - 12}`}
        className="balanza-fulcro"
      />
      <line x1="40" y1={yIzq} x2={ANCHO - 40} y2={yDer} className="balanza-viga" />
      <line x1="40" y1={yIzq} x2="40" y2={yIzq + 28} className="balanza-cuerda" />
      <line x1={ANCHO - 40} y1={yDer} x2={ANCHO - 40} y2={yDer + 28} className="balanza-cuerda" />
      <rect x={40 - 38} y={yIzq + 28} width="76" height="34" rx="6" className="balanza-plato" />
      <text x="40" y={yIzq + 50} className="balanza-texto">
        {izquierda}
      </text>
      <rect x={ANCHO - 40 - 38} y={yDer + 28} width="76" height="34" rx="6" className="balanza-plato" />
      <text x={ANCHO - 40} y={yDer + 50} className="balanza-texto">
        {derecha}
      </text>
    </svg>
  )
}

export default function Balanza({ modo, params, tipoError }) {
  const esExplora = modo === 'explora'
  const pasos = pasosCorrectos(params)
  const [indice, setIndice] = useState(0)

  useEffect(() => {
    setIndice(0)
  }, [params, modo])

  useEffect(() => {
    if (esExplora) return undefined
    if (prefiereMovimientoReducido()) {
      setIndice(pasos.length - 1)
      return undefined
    }
    if (indice >= pasos.length - 1) return undefined
    const temporizador = setTimeout(() => setIndice((i) => i + 1), 700)
    return () => clearTimeout(temporizador)
  }, [esExplora, indice, pasos.length])

  const pasoActual = pasos[indice]
  const esUltimoPaso = indice === pasos.length - 1
  const seRompio = !esExplora && tipoError === 'multiplico_en_vez_de_dividir' && esUltimoPaso

  return (
    <div>
      <Viga izquierda={pasoActual.izquierda} derecha={pasoActual.derecha} inclinacion={seRompio ? 1 : 0} />
      {esExplora && (
        <div className="fila-botones">
          <button
            className="boton"
            disabled={indice === 0}
            onClick={() => setIndice((i) => Math.max(0, i - 1))}
          >
            Paso anterior
          </button>
          <button
            className="boton"
            disabled={esUltimoPaso}
            onClick={() => setIndice((i) => Math.min(pasos.length - 1, i + 1))}
          >
            Paso siguiente
          </button>
        </div>
      )}
      {seRompio && (
        <p className="nota-error">Multiplicaste en vez de dividir: la balanza se desequilibra.</p>
      )}
    </div>
  )
}
