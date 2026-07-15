import { useState } from 'react'
import PlanoCartesiano from '../anclas/PlanoCartesiano.jsx'

export default function ExploraPlano() {
  const [puntoElegido, setPuntoElegido] = useState(null)
  const [m, setM] = useState(1)
  const [n, setN] = useState(1)

  function cambiarM(delta) {
    setM((actual) => Math.max(-3, Math.min(3, actual + delta)))
  }
  function cambiarN(delta) {
    setN((actual) => Math.max(-4, Math.min(4, actual + delta)))
  }

  const tabla = Array.from({ length: 7 }, (_, x) => ({ x, y: m * x + n }))

  return (
    <div className="pantalla">
      <p className="pantalla-subtitulo">Toca el plano: primero se camina, después se sube.</p>
      <PlanoCartesiano
        modo="responder"
        params={{}}
        respuesta={puntoElegido}
        onChange={setPuntoElegido}
      />
      {puntoElegido && (
        <p className="total-reducido">
          Punto ({puntoElegido.x}, {puntoElegido.y})
        </p>
      )}

      <p className="pantalla-subtitulo">Ahora dibuja la recta y = mx + n.</p>
      <div className="controles-explora">
        <div className="control-mas-menos">
          <button className="boton" onClick={() => cambiarM(-1)} aria-label="menos m">
            −
          </button>
          <span className="valor-control">m = {m}</span>
          <button className="boton" onClick={() => cambiarM(1)} aria-label="más m">
            +
          </button>
        </div>
        <div className="control-mas-menos">
          <button className="boton" onClick={() => cambiarN(-1)} aria-label="menos n">
            −
          </button>
          <span className="valor-control">n = {n}</span>
          <button className="boton" onClick={() => cambiarN(1)} aria-label="más n">
            +
          </button>
        </div>
      </div>
      <PlanoCartesiano modo="feedback" params={{ tipo: 'linea', m, n }} />
      <div className="zona-respuesta">
        {tabla.map(({ x, y }) => (
          <span key={x} className="card">
            x={x} → y={y}
          </span>
        ))}
      </div>
    </div>
  )
}
