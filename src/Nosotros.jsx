import { Scissors, Clock, ShieldCheck } from 'lucide-react'

const valores = [
  { icono: Scissors, titulo: 'Barberos dedicados', texto: 'Cuidamos cada detalle del corte.' },
  { icono: Clock, titulo: 'Puntualidad', texto: 'Reservas tu hora y evitas la espera.' },
  { icono: ShieldCheck, titulo: 'Higiene', texto: 'Herramientas desinfectadas en cada atención.' },
]

const Nosotros = () => {
  return (
    <section id="nosotros" aria-labelledby="titulo-nosotros" className="mx-auto max-w-4xl scroll-mt-24 py-16 text-center">
      <p className="text-sm uppercase tracking-[0.3em] text-amber-400">Conócenos</p>
      <h2 id="titulo-nosotros" className="mt-2 font-titulo text-4xl uppercase">Quiénes somos</h2>
      <p className="mx-auto mt-4 max-w-xl text-zinc-300">
        Somos una barbería de Lima que combina el oficio clásico con estilos actuales,
        en un ambiente relajado y con reserva en línea.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {valores.map(({ icono: Icono, titulo, texto }) => (
          <div key={titulo} className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
            <Icono aria-hidden="true" className="mx-auto text-amber-400" />
            <h3 className="mt-3 font-semibold">{titulo}</h3>
            <p className="mt-1 text-sm text-zinc-400">{texto}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Nosotros