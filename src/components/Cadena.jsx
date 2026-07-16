import { useEffect, useState } from 'react'
import { CADENA } from '../lib/cadena'
import { obtenerProgreso, borrarTodoElAvance } from '../lib/storage'
import { usePerfil } from '../lib/PerfilContext'

export default function Cadena({ onAbrirModulo, onCambiarPerfil }) {
  const perfil = usePerfil()
  const [estados, setEstados] = useState({})
  const [confirmandoBorrado, setConfirmandoBorrado] = useState(false)

  useEffect(() => {
    let cancelado = false
    async function cargar() {
      const entradas = await Promise.all(
        CADENA.map(async (modulo) => {
          const progreso = await obtenerProgreso(perfil.id, modulo.id)
          return [modulo.id, progreso.estado]
        }),
      )
      if (!cancelado) setEstados(Object.fromEntries(entradas))
    }
    cargar()
    return () => {
      cancelado = true
    }
  }, [perfil.id])

  async function confirmarBorrado() {
    await borrarTodoElAvance(perfil.id)
    setEstados(Object.fromEntries(CADENA.map((modulo) => [modulo.id, 'nuevo'])))
    setConfirmandoBorrado(false)
  }

  return (
    <div className="pantalla">
      <h1 className="pantalla-titulo">Eslabones</h1>
      <p className="pantalla-subtitulo">Practicando: {perfil.nombre}</p>
      <ul className="lista-eslabones">
        {CADENA.map((modulo) => (
          <li key={modulo.id}>
            <button className="eslabon" onClick={() => onAbrirModulo(modulo.id)}>
              <span className="eslabon-numero">{modulo.numero}</span>
              <span className="eslabon-nombre">
                {modulo.nombre}
                {modulo.estrella && <span className="eslabon-estrella"> ★</span>}
              </span>
              <span className={`estado-circulo ${estados[modulo.id] ?? 'nuevo'}`} />
            </button>
          </li>
        ))}
      </ul>
      <p className="leyenda">
        ★ = contenido directo de la prueba. Los demás son la base que los sostiene.
      </p>
      <div className="footer-cadena">
        {confirmandoBorrado ? (
          <div className="fila-botones">
            <button className="boton boton-peligro" onClick={confirmarBorrado}>
              Confirmar: borrar todo mi avance
            </button>
            <button className="boton boton-ghost" onClick={() => setConfirmandoBorrado(false)}>
              Cancelar
            </button>
          </div>
        ) : (
          <div className="fila-botones">
            <button className="boton boton-ghost" onClick={() => setConfirmandoBorrado(true)}>
              Borrar mi avance
            </button>
            <button className="boton boton-ghost" onClick={onCambiarPerfil}>
              Cambiar de estudiante
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
