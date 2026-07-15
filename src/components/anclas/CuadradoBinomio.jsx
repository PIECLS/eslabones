const LADO_X = 120
const LADO_A = 46

function configurarCuadrantes(tipoVisual, a) {
  if (tipoVisual === 'resta') {
    return {
      ax1: { texto: `−${a}x`, clase: 'zona-negativa' },
      ax2: { texto: `−${a}x`, clase: 'zona-negativa' },
      a2: { texto: `${a * a}`, clase: 'zona-positiva' },
    }
  }
  if (tipoVisual === 'diferencia') {
    return {
      ax1: { texto: 'se cancela', clase: 'zona-cancelada' },
      ax2: { texto: 'se cancela', clase: 'zona-cancelada' },
      a2: { texto: `−${a * a}`, clase: 'zona-negativa' },
    }
  }
  return {
    ax1: { texto: `${a}x`, clase: 'zona-positiva' },
    ax2: { texto: `${a}x`, clase: 'zona-positiva' },
    a2: { texto: `${a * a}`, clase: 'zona-positiva' },
  }
}

export default function CuadradoBinomio({ params, tipoError }) {
  const { a, tipoVisual } = params
  const cuadrantes = configurarCuadrantes(tipoVisual ?? 'suma', a)
  const lado = LADO_X + LADO_A
  const parpadeaAB = tipoError === 'olvido_2ab'

  return (
    <div>
      <svg viewBox={`0 0 ${lado + 20} ${lado + 20}`} className="ancla-svg">
        <g transform="translate(10,10)">
          <rect x="0" y="0" width={LADO_X} height={LADO_X} className="region-cuadrado zona-positiva" />
          <text x={LADO_X / 2} y={LADO_X / 2} className="etiqueta-region">
            x²
          </text>

          <rect
            x={LADO_X}
            y="0"
            width={LADO_A}
            height={LADO_X}
            className={`region-cuadrado ${cuadrantes.ax1.clase} ${parpadeaAB ? 'parpadea' : ''}`}
          />
          <text
            x={LADO_X + LADO_A / 2}
            y={LADO_X / 2}
            className="etiqueta-region etiqueta-chica"
          >
            {cuadrantes.ax1.texto}
          </text>

          <rect
            x="0"
            y={LADO_X}
            width={LADO_X}
            height={LADO_A}
            className={`region-cuadrado ${cuadrantes.ax2.clase} ${parpadeaAB ? 'parpadea' : ''}`}
          />
          <text
            x={LADO_X / 2}
            y={LADO_X + LADO_A / 2}
            className="etiqueta-region etiqueta-chica"
          >
            {cuadrantes.ax2.texto}
          </text>

          <rect
            x={LADO_X}
            y={LADO_X}
            width={LADO_A}
            height={LADO_A}
            className={`region-cuadrado ${cuadrantes.a2.clase}`}
          />
          <text
            x={LADO_X + LADO_A / 2}
            y={LADO_X + LADO_A / 2}
            className="etiqueta-region etiqueta-chica"
          >
            {cuadrantes.a2.texto}
          </text>
        </g>
      </svg>
      {parpadeaAB && (
        <p className="nota-error">¿Ves los dos rectángulos que faltaron? Ahí vive el "2ab".</p>
      )}
    </div>
  )
}
