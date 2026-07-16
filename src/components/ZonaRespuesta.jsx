import NumInput from './inputs/NumInput.jsx'
import PolyInput from './inputs/PolyInput.jsx'
import OpcionInput from './inputs/OpcionInput.jsx'
import FracInput from './inputs/FracInput.jsx'

export default function ZonaRespuesta({ item, Ancla, respuesta, onChange }) {
  return (
    <div className="zona-respuesta">
      {item.input === 'num' && <NumInput onChange={onChange} placeholder="tu respuesta" />}
      {item.input === 'poly' && (
        <PolyInput campos={item.campos} prefijoGlobal={item.prefijoGlobal} onChange={onChange} />
      )}
      {item.input === 'opcion' && (
        <OpcionInput opciones={item.opciones} valor={respuesta} onChange={onChange} />
      )}
      {item.input === 'punto' && (
        <Ancla modo="responder" params={item.params} respuesta={respuesta} onChange={onChange} />
      )}
      {item.input === 'frac' && <FracInput onChange={onChange} />}
    </div>
  )
}
