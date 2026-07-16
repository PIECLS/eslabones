import { useState } from 'react'
import { formatearValor, pasoEsBlanco } from '../lib/pasos'
import Caja from './Caja.jsx'
import NumInput from './inputs/NumInput.jsx'
import ZonaRespuesta from './ZonaRespuesta.jsx'
import { respuestaIncompleta } from '../lib/respuesta'

export default function Terminalo({ item, pasos, Ancla, onComprobar }) {
  const [respuesta, setRespuesta] = useState(null)
  const [intermedio, setIntermedio] = useState(NaN)

  const indiceIntermedio = pasos.length === 4 ? 2 : -1
  const faltaIntermedio = indiceIntermedio >= 0 && Number.isNaN(intermedio)

  function comprobar() {
    const intermedioCorrecto = indiceIntermedio < 0 || intermedio === pasos[indiceIntermedio].valor
    onComprobar(respuesta, intermedioCorrecto)
  }

  return (
    <>
      <p className="mensaje-resultado incorrecto">
        Vamos a terminarlo juntas. Los primeros pasos ya están:
      </p>
      <Caja tipo="terminalo">
        <ol className="paso-a-paso">
          {pasos.map((paso, indice) => (
            <li key={indice} className="paso">
              <span className="paso-texto">{paso.texto}</span>
              {!pasoEsBlanco(pasos, indice) && (
                <span className="paso-valor">{formatearValor(item, paso.valor)}</span>
              )}
              {indice === indiceIntermedio && (
                <span className="paso-blanco">
                  <NumInput onChange={setIntermedio} placeholder="tu respuesta" />
                </span>
              )}
              {indice === pasos.length - 1 && (
                <ZonaRespuesta item={item} Ancla={Ancla} respuesta={respuesta} onChange={setRespuesta} />
              )}
            </li>
          ))}
        </ol>
        <button
          className="boton boton-primario"
          onClick={comprobar}
          disabled={faltaIntermedio || respuestaIncompleta(item, respuesta)}
        >
          Comprobar
        </button>
      </Caja>
    </>
  )
}
