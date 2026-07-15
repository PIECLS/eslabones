import { useState } from 'react'

const PX_POR_UNIDAD = 14
const MINIMO_PX = 20

function aPx(valor) {
  return Math.max(MINIMO_PX, valor * PX_POR_UNIDAD)
}

export default function ExploraDistributiva() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(2)
  const [c, setC] = useState(4)

  function control(setValor, delta) {
    setValor((actual) => Math.max(1, Math.min(9, actual + delta)))
  }

  const altoA = aPx(a)
  const anchoB = aPx(b)
  const anchoC = aPx(c)
  const anchoTotal = anchoB + anchoC

  return (
    <div className="pantalla">
      <p className="pantalla-subtitulo">
        Cambia a, b y c. El rectángulo grande siempre mide a · (b + c).
      </p>
      <div className="controles-explora">
        <div className="control-mas-menos">
          <button className="boton" onClick={() => control(setA, -1)} aria-label="menos a">
            −
          </button>
          <span className="valor-control">a = {a}</span>
          <button className="boton" onClick={() => control(setA, 1)} aria-label="más a">
            +
          </button>
        </div>
        <div className="control-mas-menos">
          <button className="boton" onClick={() => control(setB, -1)} aria-label="menos b">
            −
          </button>
          <span className="valor-control">b = {b}</span>
          <button className="boton" onClick={() => control(setB, 1)} aria-label="más b">
            +
          </button>
        </div>
        <div className="control-mas-menos">
          <button className="boton" onClick={() => control(setC, -1)} aria-label="menos c">
            −
          </button>
          <span className="valor-control">c = {c}</span>
          <button className="boton" onClick={() => control(setC, 1)} aria-label="más c">
            +
          </button>
        </div>
      </div>
      <svg viewBox={`0 0 ${anchoTotal + 20} ${altoA + 20}`} className="ancla-svg">
        <g transform="translate(10,10)">
          <rect width={anchoB} height={altoA} className="region-cuadrado zona-positiva" />
          <text x={anchoB / 2} y={altoA / 2} className="etiqueta-region etiqueta-chica">
            a·b
          </text>
          <rect x={anchoB} width={anchoC} height={altoA} className="region-cuadrado zona-positiva" />
          <text x={anchoB + anchoC / 2} y={altoA / 2} className="etiqueta-region etiqueta-chica">
            a·c
          </text>
        </g>
      </svg>
      <p className="total-reducido">
        {a} · ({b} + {c}) = {a * b} + {a * c} = {a * (b + c)}
      </p>
    </div>
  )
}
