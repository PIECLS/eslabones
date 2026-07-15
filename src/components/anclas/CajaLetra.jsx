import { useEffect, useState } from 'react'

function Caja({ abierta, contenido }) {
  return (
    <svg viewBox="0 0 70 70" className="caja-svg" aria-hidden="true">
      <rect x="5" y="5" width="60" height="60" rx="8" className={`caja-rect ${abierta ? 'abierta' : ''}`} />
      <text x="35" y="38" className="caja-texto">
        {abierta ? contenido : 'x'}
      </text>
    </svg>
  )
}

export default function CajaLetra({ modo, params, tipoError }) {
  const esExplora = modo === 'explora'
  const [abierta, setAbierta] = useState(!esExplora)

  useEffect(() => {
    if (!esExplora) setAbierta(true)
  }, [esExplora, params])

  if (params.tipo === 'sumar_letras') {
    const { cantidad } = params
    return (
      <div>
        <div className="fila-cajas">
          {Array.from({ length: cantidad }, (_, indice) => (
            <Caja key={indice} abierta={false} contenido="x" />
          ))}
        </div>
        <p className="total-reducido">{cantidad}x</p>
      </div>
    )
  }

  const { a, b, v } = params

  return (
    <div>
      <div className="fila-cajas">
        <Caja abierta={abierta} contenido={v} />
      </div>
      {esExplora && (
        <button className="boton" onClick={() => setAbierta((actual) => !actual)}>
          {abierta ? 'Cerrar la caja' : 'Abrir la caja'}
        </button>
      )}
      {abierta && (
        <p className="total-reducido">
          {a}x + {b} = {a}·{v} + {b} = {a * v + b}
        </p>
      )}
      {tipoError === 'concatenacion' && (
        <p className="nota-error">{`${a}x significa ${a} · x, no "${a}${v}".`}</p>
      )}
    </div>
  )
}
