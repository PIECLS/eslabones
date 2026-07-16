import { useRef } from 'react'
import { crearEscala } from '../../lib/geometriaPlano'

const ESCALA = crearEscala(6, 44)
const { max: MAX, anchoTotal: ANCHO_TOTAL, altoTotal: ALTO_TOTAL, xADibujo, yADibujo, coordenadaDesdeClick, segmentoVisible } =
  ESCALA

function Grilla() {
  const lineas = []
  for (let i = 0; i <= MAX; i++) {
    lineas.push(
      <line key={`v${i}`} x1={xADibujo(i)} y1={yADibujo(0)} x2={xADibujo(i)} y2={yADibujo(MAX)} className="linea-grilla" />,
    )
    lineas.push(
      <line key={`h${i}`} x1={xADibujo(0)} y1={yADibujo(i)} x2={xADibujo(MAX)} y2={yADibujo(i)} className="linea-grilla" />,
    )
  }
  return (
    <>
      {lineas}
      <line x1={xADibujo(0)} y1={yADibujo(0)} x2={xADibujo(MAX)} y2={yADibujo(0)} className="linea-eje" />
      <line x1={xADibujo(0)} y1={yADibujo(0)} x2={xADibujo(0)} y2={yADibujo(MAX)} className="linea-eje" />
      {Array.from({ length: MAX + 1 }, (_, i) => (
        <text key={`ex${i}`} x={xADibujo(i)} y={yADibujo(0) + 16} className="etiqueta-eje">
          {i}
        </text>
      ))}
      {Array.from({ length: MAX + 1 }, (_, i) => (
        <text key={`ey${i}`} x={xADibujo(0) - 12} y={yADibujo(i) + 4} className="etiqueta-eje">
          {i}
        </text>
      ))}
    </>
  )
}

function Camino({ x, y, clase }) {
  const d = `M ${xADibujo(0)} ${yADibujo(0)} L ${xADibujo(x)} ${yADibujo(0)} L ${xADibujo(x)} ${yADibujo(y)}`
  return <path d={d} className={clase} />
}

function ContenidoFeedback({ params, tipoError }) {
  if (params.tipo === 'ubicar_punto') {
    const { a, b } = params
    return (
      <>
        {tipoError === 'orden_invertido' && <Camino x={b} y={a} clase="camino-incorrecto" />}
        <Camino x={a} y={b} clase="camino-correcto" />
        <circle cx={xADibujo(a)} cy={yADibujo(b)} r="5" className="punto-marcador" />
      </>
    )
  }

  let m, n
  if (params.tipo === 'tabla' || params.tipo === 'leer_recta' || params.tipo === 'linea') {
    ;({ m, n } = params)
  } else if (params.tipo === 'despejar_y') {
    m = -params.a
    n = params.c
  }
  const segmento = segmentoVisible(m, n)

  return (
    <>
      {segmento && (
        <line
          x1={xADibujo(segmento[0].x)}
          y1={yADibujo(segmento[0].y)}
          x2={xADibujo(segmento[1].x)}
          y2={yADibujo(segmento[1].y)}
          className="linea-funcion"
        />
      )}
      {params.tipo === 'tabla' && (
        <circle cx={xADibujo(params.x)} cy={yADibujo(m * params.x + n)} r="5" className="punto-marcador" />
      )}
    </>
  )
}

export default function PlanoCartesiano({ modo, params, tipoError, respuesta, onChange }) {
  const svgRef = useRef(null)

  function manejarClick(evento) {
    if (modo !== 'responder' || !onChange) return
    const coordenada = coordenadaDesdeClick(evento, svgRef.current)
    if (coordenada) onChange(coordenada)
  }

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${ANCHO_TOTAL} ${ALTO_TOTAL}`}
      className={`ancla-svg ${modo === 'responder' ? 'plano-tocable' : ''}`}
      onClick={manejarClick}
    >
      <Grilla />
      {modo === 'responder' && respuesta && (
        <>
          <Camino x={respuesta.x} y={respuesta.y} clase="camino-correcto" />
          <circle cx={xADibujo(respuesta.x)} cy={yADibujo(respuesta.y)} r="6" className="punto-marcador" />
        </>
      )}
      {modo !== 'responder' && <ContenidoFeedback params={params} tipoError={tipoError} />}
    </svg>
  )
}
