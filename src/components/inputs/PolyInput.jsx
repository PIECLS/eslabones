import { useEffect, useState } from 'react'

function aNumero(texto) {
  const normalizado = texto.replace(',', '.')
  return normalizado === '' || normalizado === '-' ? NaN : parseFloat(normalizado)
}

export default function PolyInput({ campos, prefijoGlobal, onChange }) {
  const [valores, setValores] = useState(() =>
    campos.map((campo) => (campo.valorInicial ?? '').toString()),
  )

  useEffect(() => {
    onChange(valores.map(aNumero))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function actualizar(indice, texto) {
    const limpio = texto.replace(/[^0-9,.\-]/g, '')
    const nuevos = valores.map((valor, i) => (i === indice ? limpio : valor))
    setValores(nuevos)
    onChange(nuevos.map(aNumero))
  }

  return (
    <div className="poly-input">
      {prefijoGlobal && <span>{prefijoGlobal}</span>}
      {campos.map((campo, indice) => (
        <span key={indice} className="poly-campo">
          {campo.prefijo && <span>{campo.prefijo}</span>}
          <input
            className="input-num"
            type="text"
            inputMode="decimal"
            value={valores[indice]}
            onChange={(evento) => actualizar(indice, evento.target.value)}
            aria-label={campo.prefijo ? campo.prefijo : `coeficiente ${indice + 1}`}
          />
          {campo.sufijo && <span>{campo.sufijo}</span>}
        </span>
      ))}
    </div>
  )
}
