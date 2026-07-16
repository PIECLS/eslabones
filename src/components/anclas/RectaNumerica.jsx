import { useEffect, useState } from 'react'
import { prefiereMovimientoReducido } from '../../lib/movimiento'

const CELDA = 26
const RANGO = 10
const PAD = 20
const ANCHO = 2 * RANGO * CELDA + 2 * PAD
const ALTO = 70

function xADibujo(v) {
  return PAD + (v + RANGO) * CELDA
}

function calcularSolucion({ tipo, a, b }) {
  if (tipo === 'suma') return a + b
  if (tipo === 'resta') return a - b
  if (tipo === 'mult') return a * b
  return a / b
}

function Marcas() {
  const marcas = []
  for (let v = -RANGO; v <= RANGO; v++) {
    marcas.push(
      <g key={v}>
        <line x1={xADibujo(v)} y1={ALTO - 32} x2={xADibujo(v)} y2={ALTO - 26} className="linea-grilla" />
        {v % 2 === 0 && (
          <text x={xADibujo(v)} y={ALTO - 10} className="etiqueta-eje">
            {v}
          </text>
        )}
      </g>,
    )
  }
  return marcas
}

export default function RectaNumerica({ modo, params, tipoError, posicion }) {
  const esExplora = modo === 'explora'
  const [posicionMostrada, setPosicionMostrada] = useState(() => (esExplora ? posicion : params.a))

  useEffect(() => {
    if (esExplora) {
      setPosicionMostrada(posicion)
      return undefined
    }
    if (prefiereMovimientoReducido()) {
      setPosicionMostrada(calcularSolucion(params))
      return undefined
    }
    setPosicionMostrada(params.a)
    const temporizador = setTimeout(() => setPosicionMostrada(calcularSolucion(params)), 60)
    return () => clearTimeout(temporizador)
  }, [esExplora, posicion, params])

  return (
    <div>
      <svg viewBox={`0 0 ${ANCHO} ${ALTO}`} className="ancla-svg">
        <line x1={xADibujo(-RANGO)} y1={ALTO - 29} x2={xADibujo(RANGO)} y2={ALTO - 29} className="linea-eje" />
        <Marcas />
        <circle cx={xADibujo(Math.max(-RANGO, Math.min(RANGO, posicionMostrada)))} cy={ALTO - 44} r="9" className="peon-recta" />
      </svg>
      {tipoError === 'no_invirtio_doble_negativo' && (
        <p className="nota-error">Restar un negativo es avanzar.</p>
      )}
    </div>
  )
}
