import { useEffect, useState } from 'react'
import { registrarIntento, obtenerProgreso } from '../lib/storage'
import { contarAciertosRecientes } from '../lib/mastery'
import { usePerfil } from '../lib/PerfilContext'
import {
  obtenerEstado,
  registrarAcierto,
  registrarError,
  volverANivelBase,
} from '../lib/escalera'
import Caja from './Caja.jsx'
import Terminalo from './Terminalo.jsx'
import PasoAPaso from './PasoAPaso.jsx'
import ZonaRespuesta from './ZonaRespuesta.jsx'
import { respuestaIncompleta } from '../lib/respuesta'

const VISTA_POR_NIVEL = ['ancla', 'terminalo', 'pasoapaso']

export default function Practica({ moduloId, generador, Ancla }) {
  const perfil = usePerfil()
  const [item, setItem] = useState(() => generador.generar())
  const [respuesta, setRespuesta] = useState(null)
  const [vista, setVista] = useState('responder')
  const [tipoError, setTipoError] = useState(undefined)
  const [progreso, setProgreso] = useState({ aciertos: 0, total: 0 })

  useEffect(() => {
    let cancelado = false
    obtenerProgreso(perfil.id, moduloId).then((p) => {
      if (cancelado) return
      setProgreso(contarAciertosRecientes(p.intentos))
    })
    return () => {
      cancelado = true
    }
  }, [perfil.id, moduloId])

  async function guardarIntento(intento) {
    const actualizado = await registrarIntento(perfil.id, moduloId, intento)
    setProgreso(contarAciertosRecientes(actualizado.intentos))
  }

  function nuevoItem(tipoForzado) {
    setItem(generador.generar(tipoForzado))
    setRespuesta(null)
    setTipoError(undefined)
    setVista('responder')
  }

  async function comprobar() {
    const evaluacion = generador.validar(item, respuesta)
    await guardarIntento({
      tipo: item.tipo,
      correcto: evaluacion.correcto,
      tipoError: evaluacion.tipoError,
    })

    if (evaluacion.correcto) {
      registrarAcierto(perfil.id, moduloId, item.tipo, false)
      setVista('correcto')
      return
    }

    // El nivel vigente decide el apoyo que se muestra ante este error. En nivel 1
    // la subida depende de los blancos, así que ahí no se registra todavía.
    const { nivel } = obtenerEstado(perfil.id, moduloId, item.tipo)
    setTipoError(evaluacion.tipoError)
    setVista(VISTA_POR_NIVEL[nivel])
    if (nivel !== 1) registrarError(perfil.id, moduloId, item.tipo)
  }

  async function comprobarBlancos(respuestaBlanco, intermedioCorrecto) {
    const evaluacion = generador.validar(item, respuestaBlanco)
    const correcto = evaluacion.correcto && intermedioCorrecto

    await guardarIntento({
      tipo: item.tipo,
      correcto,
      conApoyo: true,
      tipoError: correcto ? undefined : evaluacion.tipoError,
    })

    if (correcto) {
      registrarAcierto(perfil.id, moduloId, item.tipo, true)
      setVista('correcto')
      return
    }

    registrarError(perfil.id, moduloId, item.tipo)
    setVista('pasoapaso')
  }

  function intentarGemelo() {
    volverANivelBase(perfil.id, moduloId, item.tipo)
    nuevoItem(item.tipo)
  }

  const pasosDelItem =
    vista === 'terminalo' || vista === 'pasoapaso' ? generador.pasos(item) : null

  return (
    <div className="pantalla">
      <p className="barra-progreso">
        Aciertos en este módulo: {progreso.aciertos} de los últimos {progreso.total}
      </p>

      <Caja tipo="practica">
        <p className="enunciado">{item.enunciado}</p>

        {vista === 'responder' && (
          <>
            <ZonaRespuesta
              key={item.id}
              item={item}
              Ancla={Ancla}
              respuesta={respuesta}
              onChange={setRespuesta}
            />
            <button
              className="boton boton-primario"
              onClick={comprobar}
              disabled={respuestaIncompleta(item, respuesta)}
            >
              Comprobar
            </button>
          </>
        )}
      </Caja>

      {vista === 'correcto' && (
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

      {vista === 'ancla' && (
        <>
          <p className="mensaje-resultado incorrecto">Aún no. Mira el modelo:</p>
          <Caja tipo="ancla">
            <Ancla
              modo="feedback"
              params={item.params}
              tipoError={tipoError}
              respuesta={respuesta}
              solucion={item.solucion}
            />
          </Caja>
          <button className="boton boton-primario" onClick={() => nuevoItem(item.tipo)}>
            Intentar de nuevo
          </button>
        </>
      )}

      {vista === 'terminalo' && (
        <Terminalo
          key={`${item.id}-terminalo`}
          item={item}
          pasos={pasosDelItem}
          Ancla={Ancla}
          onComprobar={comprobarBlancos}
        />
      )}

      {vista === 'pasoapaso' && (
        <PasoAPaso
          key={`${item.id}-pasoapaso`}
          item={item}
          pasos={pasosDelItem}
          onGemelo={intentarGemelo}
        />
      )}
    </div>
  )
}
