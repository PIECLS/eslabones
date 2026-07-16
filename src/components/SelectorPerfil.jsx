import { useState } from 'react'

export default function SelectorPerfil({ perfiles, onSeleccionar, onCrear }) {
  const [creando, setCreando] = useState(perfiles.length === 0)
  const [nombre, setNombre] = useState('')

  function confirmarCreacion() {
    const limpio = nombre.trim()
    if (!limpio) return
    onCrear(limpio)
    setNombre('')
  }

  return (
    <div className="pantalla">
      <h1 className="pantalla-titulo">Eslabones</h1>

      {!creando && (
        <>
          <p className="pantalla-subtitulo">¿Quién va a practicar hoy?</p>
          <ul className="lista-eslabones">
            {perfiles.map((perfil) => (
              <li key={perfil.id}>
                <button className="eslabon" onClick={() => onSeleccionar(perfil.id)}>
                  <span className="eslabon-nombre">{perfil.nombre}</span>
                </button>
              </li>
            ))}
          </ul>
          <button className="boton boton-ghost" onClick={() => setCreando(true)}>
            Agregar
          </button>
        </>
      )}

      {creando && (
        <>
          <p className="pantalla-subtitulo">¿Cómo se llama?</p>
          <input
            className="input-texto"
            type="text"
            value={nombre}
            onChange={(evento) => setNombre(evento.target.value)}
            placeholder="Nombre"
          />
          <div className="fila-botones">
            <button
              className="boton boton-primario"
              onClick={confirmarCreacion}
              disabled={!nombre.trim()}
            >
              Crear
            </button>
            {perfiles.length > 0 && (
              <button className="boton boton-ghost" onClick={() => setCreando(false)}>
                Cancelar
              </button>
            )}
          </div>
        </>
      )}
    </div>
  )
}
