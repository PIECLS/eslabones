import { useState } from 'react'
import Balanza from '../anclas/Balanza.jsx'

export default function ExploraDespeje() {
  const [a, setA] = useState(2)
  const [b, setB] = useState(3)
  const [x, setX] = useState(4)
  const c = a * x + b

  function control(setValor, delta, minimo, maximo) {
    setValor((actual) => Math.max(minimo, Math.min(maximo, actual + delta)))
  }

  return (
    <div className="pantalla">
      <p className="pantalla-subtitulo">
        Cambia a, b y x. La balanza parte equilibrada en ax + b = c. Usa los botones de paso para
        despejar x.
      </p>
      <div className="controles-explora">
        <div className="control-mas-menos">
          <button className="boton" onClick={() => control(setA, -1, 1, 9)} aria-label="menos a">
            −
          </button>
          <span className="valor-control">a = {a}</span>
          <button className="boton" onClick={() => control(setA, 1, 1, 9)} aria-label="más a">
            +
          </button>
        </div>
        <div className="control-mas-menos">
          <button className="boton" onClick={() => control(setB, -1, 0, 9)} aria-label="menos b">
            −
          </button>
          <span className="valor-control">b = {b}</span>
          <button className="boton" onClick={() => control(setB, 1, 0, 9)} aria-label="más b">
            +
          </button>
        </div>
        <div className="control-mas-menos">
          <button className="boton" onClick={() => control(setX, -1, 1, 9)} aria-label="menos x">
            −
          </button>
          <span className="valor-control">x = {x}</span>
          <button className="boton" onClick={() => control(setX, 1, 1, 9)} aria-label="más x">
            +
          </button>
        </div>
      </div>
      <Balanza modo="explora" params={{ tipo: 'despeje_entero', a, b, c }} />
    </div>
  )
}
