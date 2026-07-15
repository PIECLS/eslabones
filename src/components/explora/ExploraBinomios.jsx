import { useState } from 'react'
import RectanguloArea from '../anclas/RectanguloArea.jsx'

function factorTexto(v) {
  return v >= 0 ? `x + ${v}` : `x − ${Math.abs(v)}`
}

function terminoConSigno(valor, sufijo) {
  const abs = Math.abs(valor)
  return valor < 0 ? `− ${abs}${sufijo}` : `+ ${abs}${sufijo}`
}

export default function ExploraBinomios() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(2)

  function cambiar(setValor, delta) {
    setValor((actual) => {
      let nuevo = actual + delta
      if (nuevo === 0) nuevo += delta
      return Math.max(-5, Math.min(5, nuevo))
    })
  }

  return (
    <div className="pantalla">
      <p className="pantalla-subtitulo">
        Cambia a y b. El rectángulo (x + a)(x + b) se divide en 4 zonas: x², ax, bx y ab.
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
      <RectanguloArea params={{ tipo: 'binomios', a, b }} />
      <p className="total-reducido">
        ({factorTexto(a)})({factorTexto(b)}) = x² {terminoConSigno(a + b, 'x')} {terminoConSigno(a * b, '')}
      </p>
    </div>
  )
}
