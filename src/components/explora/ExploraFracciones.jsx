import { useState } from 'react'

function mcd(a, b) {
  return b === 0 ? a : mcd(b, a % b)
}

const ANCHO = 260

export default function ExploraFracciones() {
  const [sombreadas, setSombreadas] = useState([true, true, false, false])
  const d = sombreadas.length

  function cambiarD(delta) {
    setSombreadas((actual) => {
      const nuevoD = Math.max(2, Math.min(10, actual.length + delta))
      const nuevo = actual.slice(0, nuevoD)
      while (nuevo.length < nuevoD) nuevo.push(false)
      return nuevo
    })
  }

  function alternar(indice) {
    setSombreadas((actual) => actual.map((valor, i) => (i === indice ? !valor : valor)))
  }

  const n = sombreadas.filter(Boolean).length
  const divisorComun = n === 0 ? 1 : mcd(n, d)
  const anchoParte = ANCHO / d

  return (
    <div className="pantalla">
      <p className="pantalla-subtitulo">
        Toca las partes para sombrearlas. Cambia en cuántas partes se divide la barra.
      </p>
      <div className="control-mas-menos">
        <button className="boton" onClick={() => cambiarD(-1)} aria-label="menos partes">
          −
        </button>
        <span className="valor-control">{d} partes</span>
        <button className="boton" onClick={() => cambiarD(1)} aria-label="más partes">
          +
        </button>
      </div>
      <svg viewBox={`0 0 ${ANCHO} 60`} className="ancla-svg">
        {sombreadas.map((activa, indice) => (
          <rect
            key={indice}
            x={indice * anchoParte}
            y="5"
            width={anchoParte}
            height="50"
            className={`barra-parte tocable ${activa ? 'sombreada' : ''}`}
            onClick={() => alternar(indice)}
          />
        ))}
      </svg>
      <p className="total-reducido">
        {n}/{d} = {n / divisorComun}/{d / divisorComun} = {n / d}
      </p>
    </div>
  )
}
