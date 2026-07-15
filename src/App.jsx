import { useEffect, useState } from 'react'
import { CADENA } from './lib/cadena'
import Cadena from './components/Cadena.jsx'
import Modulo from './components/Modulo.jsx'

function leerHash() {
  const hash = window.location.hash.replace('#', '')
  const existe = CADENA.some((modulo) => modulo.id === hash)
  return existe ? hash : null
}

export default function App() {
  const [moduloActivo, setModuloActivo] = useState(leerHash)

  useEffect(() => {
    function alCambiarHash() {
      setModuloActivo(leerHash())
    }
    window.addEventListener('hashchange', alCambiarHash)
    return () => window.removeEventListener('hashchange', alCambiarHash)
  }, [])

  function abrirModulo(id) {
    window.location.hash = id
    setModuloActivo(id)
  }

  function volverACadena() {
    window.location.hash = ''
    setModuloActivo(null)
  }

  return (
    <div className="app">
      {moduloActivo ? (
        <Modulo key={moduloActivo} moduloId={moduloActivo} onVolver={volverACadena} />
      ) : (
        <Cadena onAbrirModulo={abrirModulo} />
      )}
    </div>
  )
}
