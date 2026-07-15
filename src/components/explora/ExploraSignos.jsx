import { useState } from 'react'
import RectaNumerica from '../anclas/RectaNumerica.jsx'

export default function ExploraSignos() {
  const [posicion, setPosicion] = useState(0)
  const [n, setN] = useState(3)

  function mover(delta) {
    setPosicion((actual) => Math.max(-10, Math.min(10, actual + delta)))
  }

  return (
    <div className="pantalla">
      <p className="pantalla-subtitulo">
        Elige cuánto mover y hacia dónde. Mira cómo camina el peón en la recta.
      </p>
      <div className="control-mas-menos">
        <button className="boton" onClick={() => setN((v) => Math.max(1, v - 1))} aria-label="menos n">
          −
        </button>
        <span className="valor-control">n = {n}</span>
        <button className="boton" onClick={() => setN((v) => Math.min(9, v + 1))} aria-label="más n">
          +
        </button>
      </div>
      <div className="fila-botones">
        <button className="boton" onClick={() => mover(n)}>
          +{n}
        </button>
        <button className="boton" onClick={() => mover(-n)}>
          −{n}
        </button>
        <button className="boton" onClick={() => mover(n)}>
          − (−{n})
        </button>
      </div>
      <RectaNumerica modo="explora" posicion={posicion} />
      <p className="total-reducido">Posición: {posicion}</p>
    </div>
  )
}
