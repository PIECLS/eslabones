import { useState } from 'react'
import { formatearValor } from '../lib/pasos'
import Caja from './Caja.jsx'

export default function PasoAPaso({ item, pasos, onGemelo }) {
  const [visibles, setVisibles] = useState(1)
  const quedanPasos = visibles < pasos.length

  return (
    <>
      <p className="mensaje-resultado incorrecto">Míralo completo, paso por paso:</p>
      <Caja tipo="ejemplo">
        <ol className="paso-a-paso">
          {pasos.slice(0, visibles).map((paso, indice) => (
            <li key={indice} className="paso">
              <span className="paso-texto">{paso.texto}</span>
              <span className="paso-valor">{formatearValor(item, paso.valor)}</span>
            </li>
          ))}
        </ol>
        {quedanPasos ? (
          <button className="boton boton-primario" onClick={() => setVisibles((v) => v + 1)}>
            Siguiente paso
          </button>
        ) : (
          <button className="boton boton-primario" onClick={onGemelo}>
            Intentar uno parecido
          </button>
        )}
      </Caja>
    </>
  )
}
