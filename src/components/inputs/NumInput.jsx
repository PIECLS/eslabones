import { useState } from 'react'

export default function NumInput({ onChange, placeholder }) {
  const [texto, setTexto] = useState('')

  function manejarCambio(evento) {
    const limpio = evento.target.value.replace(/[^0-9,.\-]/g, '')
    setTexto(limpio)
    const normalizado = limpio.replace(',', '.')
    onChange(normalizado === '' || normalizado === '-' ? NaN : parseFloat(normalizado))
  }

  return (
    <input
      className="input-num"
      type="text"
      inputMode="decimal"
      value={texto}
      onChange={manejarCambio}
      placeholder={placeholder}
      aria-label="respuesta numérica"
    />
  )
}
