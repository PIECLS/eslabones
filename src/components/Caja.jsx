// Los rótulos y los bordes son el mismo código visual del cuaderno impreso: no se
// inventan variantes ni se mezclan estilos fuera de esta tabla.
const CAJAS = {
  practica: { clase: 'caja-practica', titulo: '✎ Ahora tú' },
  ancla: { clase: 'caja-ancla', titulo: '◉ Mira el modelo' },
  terminalo: { clase: 'caja-terminalo', titulo: '◐ Termínalo tú' },
  ejemplo: { clase: 'caja-ejemplo', titulo: 'Paso a paso' },
  error: { clase: 'caja-error', titulo: '⚠ Encuentra el error' },
  cierre: { clase: 'caja-cierre', titulo: '⚑' },
  conexion: { clase: 'caja-conexion', titulo: '↩' },
}

export default function Caja({ tipo, children }) {
  const caja = CAJAS[tipo]
  if (!caja) return null

  return (
    <section className={`caja ${caja.clase}`}>
      <h2 className="caja-titulo">{caja.titulo}</h2>
      <div className="caja-cuerpo">{children}</div>
    </section>
  )
}
