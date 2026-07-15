import { useState } from 'react'
import { CADENA } from '../lib/cadena'
import Practica from './Practica.jsx'

import * as m01 from '../lib/generators/m01_signos'
import RectaNumerica from './anclas/RectaNumerica.jsx'
import ExploraSignos from './explora/ExploraSignos.jsx'

import * as m02 from '../lib/generators/m02_fracciones'
import BarraFraccion from './anclas/BarraFraccion.jsx'
import ExploraFracciones from './explora/ExploraFracciones.jsx'

import * as m03 from '../lib/generators/m03_distributiva'
import RectanguloArea from './anclas/RectanguloArea.jsx'
import ExploraDistributiva from './explora/ExploraDistributiva.jsx'

import * as m04 from '../lib/generators/m04_letra'
import CajaLetra from './anclas/CajaLetra.jsx'
import ExploraLetra from './explora/ExploraLetra.jsx'

import * as m05 from '../lib/generators/m05_semejantes'
import Frutas from './anclas/Frutas.jsx'
import ExploraSemejantes from './explora/ExploraSemejantes.jsx'

import * as m06 from '../lib/generators/m06_binomios'
import ExploraBinomios from './explora/ExploraBinomios.jsx'

import * as m07 from '../lib/generators/m07_notables'
import CuadradoBinomio from './anclas/CuadradoBinomio.jsx'
import ExploraNotables from './explora/ExploraNotables.jsx'

import * as m08 from '../lib/generators/m08_despeje'
import Balanza from './anclas/Balanza.jsx'
import ExploraDespeje from './explora/ExploraDespeje.jsx'

import * as m09 from '../lib/generators/m09_plano'
import PlanoCartesiano from './anclas/PlanoCartesiano.jsx'
import ExploraPlano from './explora/ExploraPlano.jsx'

import * as m10 from '../lib/generators/m10_sistemas'
import DosRectas from './anclas/DosRectas.jsx'
import ExploraSistemas from './explora/ExploraSistemas.jsx'

const REGISTRO = {
  m01: { generador: m01, Ancla: RectaNumerica, Explora: ExploraSignos },
  m02: { generador: m02, Ancla: BarraFraccion, Explora: ExploraFracciones },
  m03: { generador: m03, Ancla: RectanguloArea, Explora: ExploraDistributiva },
  m04: { generador: m04, Ancla: CajaLetra, Explora: ExploraLetra },
  m05: { generador: m05, Ancla: Frutas, Explora: ExploraSemejantes },
  m06: { generador: m06, Ancla: RectanguloArea, Explora: ExploraBinomios },
  m07: { generador: m07, Ancla: CuadradoBinomio, Explora: ExploraNotables },
  m08: { generador: m08, Ancla: Balanza, Explora: ExploraDespeje },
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
