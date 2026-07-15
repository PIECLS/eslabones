import { useEffect, useState } from 'react'

function ubicacionInicial(termino, modo) {
  return modo === 'explora' ? null : termino.esX ? 'x' : 'numeros'
}

function totalPorGrupo(fichas, esX) {
  return fichas.filter((f) => f.esX === esX).reduce((acc, f) => acc + f.valor, 0)
}

function Ficha({ ficha, seleccionada, alTocar }) {
  function manejarClick(evento) {
    evento.stopPropagation()
    alTocar()
  }

  return (
    <button
      type="button"
      className={`ficha-fruta ${ficha.esX ? 'es-x' : 'es-constante'} ${
        ficha.valor < 0 ? 'negativo' : ''
      } ${seleccionada ? 'seleccionada' : ''}`}
      onClick={manejarClick}
    >
      <svg viewBox="0 0 40 40" className="ancla-svg" aria-hidden="true">
        {ficha.esX ? (
          <path
            d="M20 7c7 0 11 7 9 14-2 7-7 11-11 10-7-2-9-10-6-16 2-4 5-8 8-8z"
            fill="currentColor"
          />
        ) : (
          <circle cx="20" cy="22" r="12" fill="currentColor" />
        )}
      </svg>
      <span className="ficha-valor">{ficha.esX ? `${ficha.valor}x` : `${ficha.valor}`}</span>
    </button>
  )
}

export default function Frutas({ modo, params, tipoError }) {
  const { terminos } = params
  const interactivo = modo === 'explora'

  const [fichas, setFichas] = useState(() =>
    terminos.map((termino, indice) => ({
      ...termino,
      id: `ficha-${indice}`,
      bandeja: ubicacionInicial(termino, modo),
    })),
  )
  const [seleccionada, setSeleccionada] = useState(null)

  useEffect(() => {
    setFichas(
      terminos.map((termino, indice) => ({
        ...termino,
        id: `ficha-${indice}`,
        bandeja: ubicacionInicial(termino, modo),
      })),
    )
    setSeleccionada(null)
  }, [terminos, modo])

  function tocarFicha(ficha) {
    if (!interactivo) return
    if (ficha.bandeja !== null) {
      setFichas((actuales) =>
        actuales.map((f) => (f.id === ficha.id ? { ...f, bandeja: null } : f)),
      )
      setSeleccionada(null)
      return
    }
    setSeleccionada((actual) => (actual === ficha.id ? null : ficha.id))
  }

  function tocarBandeja(bandeja) {
    if (!interactivo || !seleccionada) return
    setFichas((actuales) =>
      actuales.map((f) => (f.id === seleccionada ? { ...f, bandeja } : f)),
    )
    setSeleccionada(null)
  }

  const sueltas = fichas.filter((f) => f.bandeja === null)
  const enX = fichas.filter((f) => f.bandeja === 'x')
  const enNumeros = fichas.filter((f) => f.bandeja === 'numeros')
  const totalX = totalPorGrupo(fichas, true)
  const totalNumeros = totalPorGrupo(fichas, false)
  const mostrarTotal = !interactivo || sueltas.length === 0

  return (
    <div>
      {sueltas.length > 0 && (
        <div className="zona-sueltas">
          {sueltas.map((f) => (
            <Ficha key={f.id} ficha={f} seleccionada={seleccionada === f.id} alTocar={() => tocarFicha(f)} />
          ))}
        </div>
      )}

      <div className="bandejas">
        <div className="bandeja" onClick={() => tocarBandeja('x')}>
          <span className="bandeja-titulo">Términos con x</span>
          {enX.map((f) => (
            <Ficha key={f.id} ficha={f} seleccionada={false} alTocar={() => tocarFicha(f)} />
          ))}
        </div>
        <div className="bandeja" onClick={() => tocarBandeja('numeros')}>
          <span className="bandeja-titulo">Números</span>
          {enNumeros.map((f) => (
            <Ficha key={f.id} ficha={f} seleccionada={false} alTocar={() => tocarFicha(f)} />
          ))}
        </div>
      </div>

      {mostrarTotal && (
        <p className="total-reducido">
          {totalX}x {totalNumeros >= 0 ? '+' : '−'} {Math.abs(totalNumeros)}
        </p>
      )}

      {tipoError === 'letra_al_cuadrado' && (
        <p className="nota-error">Peras + peras son peras, no peras al cuadrado.</p>
      )}
    </div>
  )
}
