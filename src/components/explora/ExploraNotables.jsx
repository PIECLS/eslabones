import { useState } from 'react'

const PX_POR_UNIDAD = 14
const MINIMO_PX = 20

function aPx(valor) {
  return Math.max(MINIMO_PX, valor * PX_POR_UNIDAD)
}

export default function ExploraNotables() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(4)

  function cambiar(setter, delta) {
    setter((actual) => Math.max(1, Math.min(9, actual + delta)))
  }

  const ladoA = aPx(a)
  const ladoB = aPx(b)
  const lado = ladoA + ladoB

  return (
    <div className="pantalla">
      <p className="pantalla-subtitulo">
        Cambia a y b. El cuadrado grande siempre mide (a + b)², dividido en 4 partes.
      </p>
      <div className="controles-explora">
        <div className="control-mas-menos">
          <button className="boton" onClick={() => cambiar(setA, -1)} aria-label="menos a">
            −
          </button>
          <span className="valor-control">a = {a}</span>
          <button className="boton" onClick={() => cambiar(setA, 1)} aria-label="más a">
            +
          </button>
        </div>
        <div className="control-mas-menos">
          <button className="boton" onClick={() => cambiar(setB, -1)} aria-label="menos b">
            −
          </button>
          <span className="valor-control">b = {b}</span>
          <button className="boton" onClick={() => cambiar(setB, 1)} aria-label="más b">
            +
          </button>
        </div>
      </div>

      <svg viewBox={`0 0 ${lado + 20} ${lado + 20}`} className="ancla-svg">
        <g transform="translate(10,10)">
          <rect width={ladoA} height={ladoA} className="region-cuadrado zona-positiva" />
          <text x={ladoA / 2} y={ladoA / 2} className="etiqueta-region">
            a²
          </text>

          <rect x={ladoA} y="0" width={ladoB} height={ladoA} className="region-cuadrado zona-positiva" />
          <text x={ladoA + ladoB / 2} y={ladoA / 2} className="etiqueta-region etiqueta-chica">
            ab
          </text>

          <rect x="0" y={ladoA} width={ladoA} height={ladoB} className="region-cuadrado zona-positiva" />
          <text x={ladoA / 2} y={ladoA + ladoB / 2} className="etiqueta-region etiqueta-chica">
            ab
          </text>

          <rect x={ladoA} y={ladoA} width={ladoB} height={ladoB} className="region-cuadrado zona-positiva" />
          <text x={ladoA + ladoB / 2} y={ladoA + ladoB / 2} className="etiqueta-region etiqueta-chica">
            b²
          </text>
        </g>
      </svg>

      <p className="total-reducido">
        ({a} + {b})² = {a * a} + {2 * a * b} + {b * b} = {(a + b) * (a + b)}
      </p>
    </div>
  )
}
