import { Check, Clock } from 'lucide-react'

const Servicio = ({ nombre, precio, descripcion, minutos, icono: Icono, activo, onElegir }) => {
  return (
    <article className={`relative flex flex-col rounded-2xl border p-6 transition duration-300 hover:-translate-y-1 hover:border-amber-400/60 motion-reduce:transform-none has-focus-visible:outline-2 has-focus-visible:outline-white ${activo ? 'border-amber-400 bg-amber-400/10' : 'border-zinc-800 bg-zinc-900'}`}>
      <div className="flex items-center justify-between">
        <Icono aria-hidden="true" className="text-amber-400" />
        <span className="flex items-center gap-1 text-sm text-zinc-400">
          <Clock aria-hidden="true" size={14} /> {minutos} min
        </span>
      </div>
      <h2 className="mt-4 text-xl font-semibold">{nombre}</h2>
      <p className="mt-1 mb-4 text-sm text-zinc-400">{descripcion}</p>
      <div className="mt-auto flex items-center justify-between">
        <p className="text-2xl font-bold text-amber-400">S/ {precio}</p>
        <button type="button" onClick={onElegir} aria-pressed={activo} aria-label={`Elegir ${nombre}`}
          className="flex cursor-pointer items-center gap-1 rounded-full border border-amber-400 px-4 py-2 text-sm font-semibold outline-none after:absolute after:inset-0">
          {activo && <Check aria-hidden="true" size={16} />}
          {activo ? 'Seleccionado' : 'Elegir'}
        </button>
      </div>
    </article>
  )
}

export default Servicio