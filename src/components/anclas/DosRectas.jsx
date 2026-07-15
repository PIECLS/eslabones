import { interseccion } from '../../lib/geometriaPlano'

function crearEscalaSimetrica(limite, celda) {
  const pad = 16
  const ancho = 2 * limite * celda + pad * 2

  function xADibujo(x) {
    return pad + (x + limite) * celda
  }
  function yADibujo(y) {
    return pad + (limite - y) * celda
  }
  function segmentoVisible(m, n) {
    const candidatos = []
    for (const x of [-limite, limite]) {
      const y = m * x + n
      if (y >= -limite && y <= limite) candidatos.push({ x, y })
    }
    if (m !== 0) {
      for (const y of [-limite, limite]) {
        const x = (y - n) / m
        if (x >= -limite && x <= limite) candidatos.push({ x, y })
      }
    }
    const unicos = []
    for (const p of candidatos) {
      if (!unicos.some((u) => Math.abs(u.x - p.x) < 1e-6 && Math.abs(u.y - p.y) < 1e-6)) {
        unicos.push(p)
      }
    }
    if (unicos.length < 2) return null
    return [unicos[0], unicos[unicos.length - 1]]
  }

  return { ancho, xADibujo, yADibujo, segmentoVisible }
}

function calcularLimite(n1, n2, punto) {
  const candidatos = [6, Math.abs(n1), Math.abs(n2)]
  if (punto && Number.isFinite(punto.x) && Number.isFinite(punto.y)) {
    candidatos.push(Math.abs(punto.x), Math.abs(punto.y))
  }
  return Math.min(Math.ceil(Math.max(...candidatos)) + 1, 40)
}

function formatearNumero(valor) {
  return Number.isInteger(valor) ? valor : valor.toFixed(1)
}

function TextoResultado({ resultado }) {
  if (resultado.tipo === 'una_solucion') {
    return (
      <p className="total-reducido">
        Se cruzan en ({formatearNumero(resultado.x)}, {formatearNumero(resultado.y)})
      </p>
    )
  }
  if (resultado.tipo === 'paralelas') {
    return <p className="total-reducido">Son paralelas: nunca se cruzan.</p>
  }
  return <p className="total-reducido">Son la misma recta: comparten todos sus puntos.</p>
}

export default function DosRectas({ params }) {
  const { m1, n1, m2, n2, tipo } = params

  if (m1 === undefined) {
    return <p className="pantalla-subtitulo">Revisa el planteamiento en el paso a paso.</p>
  }

  const resultado = interseccion(m1, n1, m2, n2)
  const limite = calcularLimite(n1, n2, resultado.tipo === 'una_solucion' ? resultado : null)
  const celda = Math.max(8, Math.min(30, Math.floor(260 / (limite * 2))))
  const { ancho, xADibujo, yADibujo, segmentoVisible } = crearEscalaSimetrica(limite, celda)

  const seg1 = segmentoVisible(m1, n1)
  const seg2 = segmentoVisible(m2, n2)
  const marcarInterseccion =
    resultado.tipo === 'una_solucion' &&
    Math.abs(resultado.x) <= limite &&
    Math.abs(resultado.y) <= limite

  return (
    <div>
      <svg viewBox={`0 0 ${ancho} ${ancho}`} className="ancla-svg">
        <line x1={xADibujo(-limite)} y1={yADibujo(0)} x2={xADibujo(limite)} y2={yADibujo(0)} className="linea-eje" />
        <line x1={xADibujo(0)} y1={yADibujo(-limite)} x2={xADibujo(0)} y2={yADibujo(limite)} className="linea-eje" />
        {seg1 && (
          <line
            x1={xADibujo(seg1[0].x)}
            y1={yADibujo(seg1[0].y)}
            x2={xADibujo(seg1[1].x)}
            y2={yADibujo(seg1[1].y)}
            className="linea-recta-1"
          />
        )}
        {seg2 && (
          <line
            x1={xADibujo(seg2[0].x)}
            y1={yADibujo(seg2[0].y)}
            x2={xADibujo(seg2[1].x)}
            y2={yADibujo(seg2[1].y)}
            className="linea-recta-2"
          />
        )}
        {marcarInterseccion && (
          <circle cx={xADibujo(resultado.x)} cy={yADibujo(resultado.y)} r="6" className="punto-marcador" />
        )}
      </svg>
      <TextoResultado resultado={resultado} />
      {tipo === 'clasificar' && (
        <p className="pantalla-subtitulo">
          m₁ = {m1}, m₂ = {m2}
          {m1 === m2 ? ' — misma pendiente: nunca se encuentran.' : ' — pendientes distintas.'}
        </p>
      )}
    </div>
  )
}
