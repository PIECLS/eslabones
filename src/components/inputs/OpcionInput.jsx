export default function OpcionInput({ opciones, valor, onChange }) {
  return (
    <div className="opciones-lista">
      {opciones.map((opcion) => (
        <button
          key={opcion}
          type="button"
          className={`opcion-boton ${valor === opcion ? 'seleccionada' : ''}`}
          onClick={() => onChange(opcion)}
        >
          {opcion}
        </button>
      ))}
    </div>
  )
}
