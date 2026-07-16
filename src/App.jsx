import { useEffect, useRef, useState } from 'react'
import { CADENA } from './lib/cadena'
import { migrarSiEsNecesario } from './lib/migracion'
import { listarPerfiles, crearPerfil, obtenerPerfilActivo, establecerPerfilActivo } from './lib/perfiles'
import { PerfilContext } from './lib/PerfilContext'
import { reiniciarEscalera } from './lib/escalera'
import Cadena from './components/Cadena.jsx'
import Modulo from './components/Modulo.jsx'
import SelectorPerfil from './components/SelectorPerfil.jsx'

function leerHash() {
  const hash = window.location.hash.replace('#', '')
  const existe = CADENA.some((modulo) => modulo.id === hash)
  return existe ? hash : null
}

export default function App() {
  const [cargando, setCargando] = useState(true)
  const [perfiles, setPerfiles] = useState([])
  const [perfilActivoId, setPerfilActivoId] = useState(null)
  const [moduloActivo, setModuloActivo] = useState(leerHash)
  const yaIniciado = useRef(false)

  useEffect(() => {
    if (yaIniciado.current) return
    yaIniciado.current = true

    async function iniciar() {
      await migrarSiEsNecesario()
      const lista = await listarPerfiles()
      let activo = await obtenerPerfilActivo()
      if (!activo && lista.length === 1) {
        activo = lista[0].id
        await establecerPerfilActivo(activo)
      }
      const activoValido = activo && lista.some((p) => p.id === activo) ? activo : null
      setPerfiles(lista)
      setPerfilActivoId(activoValido)
      setCargando(false)
    }
    iniciar()
  }, [])

  // La escalera es apoyo del día: cada vez que una estudiante entra parte desde cero.
  useEffect(() => {
    if (perfilActivoId) reiniciarEscalera(perfilActivoId)
  }, [perfilActivoId])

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

  async function seleccionarPerfil(id) {
    await establecerPerfilActivo(id)
    setPerfilActivoId(id)
  }

  async function crearYSeleccionarPerfil(nombre) {
    const nuevo = await crearPerfil(nombre)
    await establecerPerfilActivo(nuevo.id)
    setPerfiles((actuales) => [...actuales, nuevo])
    setPerfilActivoId(nuevo.id)
  }

  function cambiarDeEstudiante() {
    setPerfilActivoId(null)
    volverACadena()
  }

  if (cargando) {
    return <div className="app" />
  }

  if (!perfilActivoId) {
    return (
      <div className="app">
        <SelectorPerfil
          perfiles={perfiles}
          onSeleccionar={seleccionarPerfil}
          onCrear={crearYSeleccionarPerfil}
        />
      </div>
    )
  }

  const perfilActivo = perfiles.find((p) => p.id === perfilActivoId)

  return (
    <PerfilContext.Provider value={perfilActivo}>
      <div className="app">
        {moduloActivo ? (
          <Modulo key={moduloActivo} moduloId={moduloActivo} onVolver={volverACadena} />
        ) : (
          <Cadena onAbrirModulo={abrirModulo} onCambiarPerfil={cambiarDeEstudiante} />
        )}
      </div>
    </PerfilContext.Provider>
  )
}
