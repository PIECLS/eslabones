import { useEffect, useState } from 'react'
import { registrarIntento, obtenerProgreso } from '../lib/storage'
import { usePerfil } from '../lib/PerfilContext'
import NumInput from './inputs/NumInput.jsx'
import PolyInput from './inputs/PolyInput.jsx'
import OpcionInput from './inputs/OpcionInput.jsx'
import FracInput from './inputs/FracInput.jsx'

function respuestaIncompleta(item, respuesta) {
  if (respuesta == null) return true
  if (item.input === 'poly') return respuesta.some((valor) => Number.isNaN(valor))
  if (item.input === 'num') return Number.isNaN(respuesta)
  if (item.input === 'punto') return respuesta.x == null || respuesta.y == null
  if (item.input === 'frac') return Number.isNaN(respuesta.n) || Number.isNaN(respuesta.d)
  return false
}

export default function Practica({ moduloId, generador, Ancla }) {
  const perfil = usePerfil()
  const [item, setItem] = useState(() => generador.generar())
  const [respuesta, setRespuesta] = useState(null)
  const [resultado, setResultado] = useState(null)
  const [pasoAPaso, setPasoAPaso] = useState(false)
  const [progreso, setProgreso] = useState({ aciertos: 0, total: 0 })

  useEffect(() => {
    let cancelado = false
    obtenerProgreso(perfil.id, moduloId).then((p) => {
      if (cancelado) return
      const ultimos = p.intentos.slice(-10)
      setProgreso({ aciertos: ultimos.filter((i) => i.correcto).length, total: ultimos.length })
    })
    return () => {
      cancelado = true
    }
  }, [perfil.id, moduloId])

  function nuevoItem(tipoForzado) {
    setItem(generador.generar(tipoForzado))
    setRespuesta(null)
    setResultado(null)
    setPasoAPaso(false)
  }

  async function comprobar() {
    const evaluacion = generador.validar(item, respuesta)
    const actualizado = await registrarIntento(perfil.id, moduloId, {
      tipo: item.tipo,
      correcto: evaluacion.correcto,
    })
    const ultimos = actualizado.intentos.slice(-10)
    setProgreso({ aciertos: ultimos.filter((i) => i.correcto).length, total: ultimos.length })
    setResultado(evaluacion)
  }

  return (
    <div className="pantalla">
      <p className="barra-progreso">
        Aciertos en este módulo: {progreso.aciertos} de los últimos {progreso.total}
      </p>

      <p className="enunciado">{item.enunciado}</p>

      {resultado === null && (
        <>
          <div className="zona-respuesta">
            {item.input === 'num' && (
              <NumInput key={item.id} onChange={setRespuesta} placeholder="tu respuesta" />
            )}
            {item.input === 'poly' && (
              <PolyInput
                key={item.id}
                campos={item.campos}
                prefijoGlobal={item.prefijoGlobal}
                onChange={setRespuesta}
              />
            )}
            {item.input === 'opcion' && (
              <OpcionInput
                key={item.id}
                opciones={item.opciones}
                valor={respuesta}
                onChange={setRespuesta}
              />
            )}
            {item.input === 'punto' && (
              <Ancla
                key={item.id}
                modo="responder"
                params={item.params}
                respuesta={respuesta}
                onChange={setRespuesta}
              />
            )}
            {item.input === 'frac' && <FracInput key={item.id} onChange={setRespuesta} />}
          </div>
          <button
            className="boton boton-primario"
            onClick={comprobar}
            disabled={respuestaIncompleta(item, respuesta)}
          >
            Comprobar
          </button>
        </>
      )}

      {resultado?.correcto && (
        <>
          <p className="mensaje-resultado correcto">Correcto.</p>
          <div className="ancla-feedback">
            <Ancla modo="resuelto" params={item.params} solucion={item.solucion} />
          </div>
          <button className="boton boton-primario" onClick={() => nuevoItem()}>
            Siguiente
          </button>
        </>
      )}

      {resultado && !resultado.correcto && (
        <>
          <p className="mensaje-resultado incorrecto">Aún no. Mira el modelo:</p>
          <div className="ancla-feedback">
            <Ancla
              modo="feedback"
              params={item.params}
              tipoError={resultado.tipoError}
              respuesta={respuesta}
              solucion={item.solucion}
            />
          </div>
          {item.pasos && (
            <>
              <button className="boton boton-ghost" onClick={() => setPasoAPaso((v) => !v)}>
                {pasoAPaso ? 'Ocultar paso a paso' : 'Ver paso a paso'}
              </button>
              {pasoAPaso && (
                <ol className="paso-a-paso">
                  {item.pasos.map((paso, indice) => (
                    <li key={indice}>{paso}</li>
                  ))}
                </ol>
              )}
            </>
          )}
          <button className="boton boton-primario" onClick={() => nuevoItem(item.tipo)}>
            Intentar uno parecido
          </button>
        </>
      )}
    </div>
  )
}
