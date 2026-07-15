import { useState } from 'react'
import { CADENA } from '../lib/cadena'
import Practica from './Practica.jsx'

import * as m05 from '../lib/generators/m05_semejantes'
import Frutas from './anclas/Frutas.jsx'
import ExploraSemejantes from './explora/ExploraSemejantes.jsx'

import * as m07 from '../lib/generators/m07_notables'
import CuadradoBinomio from './anclas/CuadradoBinomio.jsx'
import ExploraNotables from './explora/ExploraNotables.jsx'

import * as m09 from '../lib/generators/m09_plano'
import PlanoCartesiano from './anclas/PlanoCartesiano.jsx'
import ExploraPlano from './explora/ExploraPlano.jsx'

import * as m10 from '../lib/generators/m10_sistemas'
import DosRectas from './anclas/DosRectas.jsx'
import ExploraSistemas from './explora/ExploraSistemas.jsx'

const REGISTRO = {
  m05: { generador: m05, Ancla: Frutas, Explora: ExploraSemejantes },
  m07: { generador: m07, Ancla: CuadradoBinomio, Explora: ExploraNotables },
  m09: { generador: m09, Ancla: PlanoCartesiano, Explora: ExploraPlano },
  m10: { generador: m10, Ancla: DosRectas, Explora: ExploraSistemas },
}

export default function Modulo({ moduloId, onVolver }) {
  const [tab, setTab] = useState('explora')
  const modulo = CADENA.find((m) => m.id === moduloId)
  const implementacion = REGISTRO[moduloId]

  if (!modulo) return null

  const ExploraModulo = implementacion?.Explora

  return (
    <div className="pantalla">
      <div className="header-modulo">
        <button className="volver" onClick={onVolver} aria-label="Volver a la cadena">
          ←
        </button>
        <h1>
          {modulo.numero}. {modulo.nombre}
          {modulo.estrella && <span className="eslabon-estrella"> ★</span>}
        </h1>
      </div>

      {implementacion ? (
        <>
          <div className="tabs">
            <button
              className={`tab ${tab === 'explora' ? 'activo' : ''}`}
              onClick={() => setTab('explora')}
            >
              Explora
            </button>
            <button
              className={`tab ${tab === 'practica' ? 'activo' : ''}`}
              onClick={() => setTab('practica')}
            >
              Practica
            </button>
          </div>

          {tab === 'explora' ? (
            <ExploraModulo />
          ) : (
            <Practica
              moduloId={moduloId}
              generador={implementacion.generador}
              Ancla={implementacion.Ancla}
            />
          )}
        </>
      ) : (
        <p className="pantalla-subtitulo">Este eslabón se activa en la próxima fase.</p>
      )}
    </div>
  )
}
