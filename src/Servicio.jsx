function Servicio({ nombre, precio, activo, onElegir }) {
  return (
    <article
      className={`rounded-xl border p-6 ${activo ? "border-amber-400 bg-zinc-800" : "border-zinc-800 bg-zinc-900"}`}
    >
      <h2 className="text-xl font-semibold">{nombre}</h2>
      <p className="mt-2 text-2xl font-bold text-amber-400">S/ {precio}</p>
      <button
        onClick={onElegir}
        className="mt-4 w-full rounded-lg bg-amber-400 py-2 font-semibold text-zinc-950 hover:bg-amber-300"
      >
        {activo ? "Seleccionado" : "Elegir"}
      </button>
    </article>
  );
}

export default Servicio;
