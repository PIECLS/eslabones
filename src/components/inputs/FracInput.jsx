import { useEffect, useState } from 'react'

function aEntero(texto) {
  return texto === '' || texto === '-' ? NaN : parseInt(texto, 10)
}

export default function FracInput({ onChange }) {
  const [numerador, setNumerador] = useState('')
  const [denominador, setDenominador] = useState('')

  useEffect(() => {
    onChange({ n: aEntero(numerador), d: aEntero(denominador) })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [numerador, denominador])

  function limpiar(texto) {
    return texto.replace(/[^0-9-]/g, '')
  }

  return (
    <div className="frac-input">
      <input
        className="input-num"
        type="text"
        inputMode="numeric"
        value={numerador}
        onChange={(evento) => setNumerador(limpiar(evento.target.value))}
        aria-label="numerador"
      />
      <div className="frac-linea" />
      <input
        className="input-num"
        type="text"
        inputMode="numeric"
        value={denominador}
        onChange={(evento) => setDenominador(limpiar(evento.target.value))}
        aria-label="denominador"
      />
    </div>
  )
}
