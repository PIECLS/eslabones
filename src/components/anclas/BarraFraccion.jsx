function formatearDecimalCL(numero) {
  return numero.toString().replace('.', ',')
}

function UnaBarra({ d, n, ancho = 220, alto = 44 }) {
  const anchoParte = ancho / d
  return (
    <svg viewBox={`0 0 ${ancho} ${alto}`} className="ancla-svg">
      {Array.from({ length: d }, (_, indice) => (
        <rect
          key={indice}
          x={indice * anchoParte}
          y="3"
          width={anchoParte}
          height={alto - 6}
          className={`barra-parte ${indice < n ? 'sombreada' : ''}`}
        />
      ))}
    </svg>
  )
}

function Barra({ n, d }) {
  if (!d) return null
  const barrasCompletas = Math.floor(n / d)
  const resto = n % d
  const total = Math.max(1, barrasCompletas + (resto > 0 ? 1 : 0))
  return (
    <div className="fila-barras">
      {Array.from({ length: total }, (_, indice) => (
        <UnaBarra key={indice} d={d} n={indice < barrasCompletas ? d : resto} />
      ))}
    </div>
  )
}

export default function BarraFraccion({ modo, params, tipoError, respuesta, solucion }) {
  if (params.tipo === 'mult_decimal') {
    return (
      <p className="total-reducido">
        {formatearDecimalCL(params.factor)} · {params.k} = {formatearDecimalCL(solucion)}
      </p>
    )
  }

  if (params.tipo === 'a_decimal') {
    return (
      <div>
        <Barra n={params.n} d={params.d} />
        <p className="total-reducido">
          {params.n}/{params.d} = {formatearDecimalCL(solucion)}
        </p>
      </div>
    )
  }

  if (modo === 'feedback') {
    return (
      <div>
        <p className="pantalla-subtitulo">Tu intento:</p>
        <Barra n={respuesta?.n ?? 0} d={respuesta?.d || 1} />
        <p className="pantalla-subtitulo">La barra correcta:</p>
        <Barra n={solucion.n} d={solucion.d} />
        {tipoError === 'sumo_denominadores' && (
          <p className="nota-error">Primero hay que igualar las partes.</p>
        )}
      </div>
    )
  }

  return <Barra n={solucion.n} d={solucion.d} />
}
