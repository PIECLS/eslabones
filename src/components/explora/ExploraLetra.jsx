import { useState } from 'react'
import CajaLetra from '../anclas/CajaLetra.jsx'

function valorAleatorio() {
  return Math.floor(Math.random() * 8) + 2
}

export default function ExploraLetra() {
  const [v, setV] = useState(valorAleatorio)

  function otroValor() {
    setV(valorAleatorio())
  }

  return (
    <div className="pantalla">
      <p className="pantalla-subtitulo">
        La caja guarda un número escondido. Ábrela para verlo y observa cómo cambia 2x + 3.
      </p>
      <CajaLetra modo="explora" params={{ tipo: 'evaluar', a: 2, b: 3, v }} />
      <button className="boton boton-ghost" onClick={otroValor}>
        Cambiar el número escondido
      </button>
    </div>
  )
}
