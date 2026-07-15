import { useState } from 'react'
import DosRectas from '../anclas/DosRectas.jsx'

export default function ExploraSistemas() {
  const [m1, setM1] = useState(1)
  const [n1, setN1] = useState(1)
  const [m2, setM2] = useState(-1)
  const [n2, setN2] = useState(3)

  function control(etiqueta, valor, setValor, minimo, maximo) {
    return (
      <div className="control-mas-menos">
        <button
          className="boton"
          onClick={() => setValor((actual) => Math.max(minimo, actual - 1))}
          aria-label={`menos ${etiqueta}`}
        >
          −
        </button>
        <span className="valor-control">
          {etiqueta} = {valor}
        </span>
        <button
          className="boton"
          onClick={() => setValor((actual) => Math.min(maximo, actual + 1))}
          aria-label={`más ${etiqueta}`}
        >
          +
        </button>
      </div>
    )
  }

  return (
    <div className="pantalla">
      <p className="pantalla-subtitulo">
        Cambia las pendientes (m) y los coeficientes de posición (n) de las dos rectas. Intenta
        lograr que se crucen, que queden paralelas y que sean la misma recta.
      </p>
      <div className="controles-explora">
        {control('m₁', m1, setM1, -5, 5)}
        {control('n₁', n1, setN1, -6, 6)}
      </div>
      <div className="controles-explora">
        {control('m₂', m2, setM2, -5, 5)}
        {control('n₂', n2, setN2, -6, 6)}
      </div>
      <DosRectas params={{ tipo: 'clasificar', m1, n1, m2, n2 }} />
    </div>
  )
}
