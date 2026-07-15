import { useState } from 'react'
import Frutas from '../anclas/Frutas.jsx'

const INICIAL = [
  { valor: 3, esX: true },
  { valor: 2, esX: false },
  { valor: -1, esX: true },
  { valor: 4, esX: false },
]

export default function ExploraSemejantes() {
  const [terminos, setTerminos] = useState(INICIAL)

  function cambiar(indice, delta) {
    setTerminos((actuales) =>
      actuales.map((termino, i) => {
        if (i !== indice) return termino
        return { ...termino, valor: Math.max(-9, Math.min(9, termino.valor + delta)) }
      }),
    )
  }

  return (
    <div className="pantalla">
      <p className="pantalla-subtitulo">
        Toca una ficha para elegirla y después toca una bandeja para agruparla. Junta las peras
        (los términos con x) por un lado y los números por otro.
      </p>
      <div className="controles-explora">
        {terminos.map((termino, indice) => (
          <div className="control-mas-menos" key={indice}>
            <button className="boton" onClick={() => cambiar(indice, -1)} aria-label="menos">
              −
            </button>
            <span className="valor-control">
              {termino.esX ? `${termino.valor}x` : termino.valor}
            </span>
            <button className="boton" onClick={() => cambiar(indice, 1)} aria-label="más">
              +
            </button>
          </div>
        ))}
      </div>
      <Frutas modo="explora" params={{ terminos }} />
    </div>
  )
}
