import { useState, useEffect } from "react";
import Servicio from "./Servicio";
import Reserva from "./Reserva";
import { Scissors, Sparkles, Crown, Eye } from "lucide-react";
import portada from "./assets/portada.jpg";
import Extras from "./Extras";
import Paquetes from "./Paquetes";
import Comentarios from "./Comentarios";
import Nosotros from "./Nosotros";
import Aparece from "./Apararece";

const servicios = [
  {
    nombre: "Corte de cabello",
    precio: 20,
    minutos: 30,
    icono: Scissors,
    descripcion: "Clásico o moderno, a tu estilo.",
  },
  {
    nombre: "Afeitado",
    precio: 15,
    minutos: 20,
    icono: Sparkles,
    descripcion: "Con toalla caliente y navaja.",
  },
  {
    nombre: "Corte + barba",
    precio: 30,
    minutos: 50,
    icono: Crown,
    descripcion: "El servicio completo.",
  },
  {
    nombre: "Perfilado de cejas",
    precio: 8,
    minutos: 10,
    icono: Eye,
    descripcion: "Un acabado limpio y natural.",
  },
];

const App = () => {
  const [elegido, setElegido] = useState(null);
  const [reservas, setReservas] = useState(
    () => JSON.parse(localStorage.getItem("reservas")) || [],
  );

  useEffect(() => {
    localStorage.setItem("reservas", JSON.stringify(reservas));
  }, [reservas]);

  const elegir = (nombre) => {
    setElegido(nombre);
    const reducir = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    document.getElementById("reserva").scrollIntoView({
      behavior: reducir ? "auto" : "smooth",
    });
  };

  const guardar = (nueva) =>
    setReservas([...reservas, { id: Date.now(), ...nueva }]);

  return (
    <div className="min-h-screen bg-zinc-950 px-4 text-zinc-100">
      <nav
        aria-label="Principal"
        className="sticky top-0 z-10 -mx-4 flex items-center justify-between border-b border-zinc-800 bg-zinc-950/90 px-6 py-4 backdrop-blur"
      >
        <span className="font-titulo text-xl uppercase text-amber-400">
          Barbería
        </span>
        <a
          href="#servicios"
          className="rounded-full bg-amber-400 px-5 py-2 text-sm font-semibold text-zinc-950 hover:bg-amber-300"
        >
          Reservar
        </a>
      </nav>

      <header
        className="relative -mx-4 mb-12 flex min-h-[70vh] items-center justify-center bg-cover bg-center px-4 text-center"
        style={{ backgroundImage: `url(${portada})` }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-black/60 to-zinc-950"
        />
        <div className="relative motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-400">
            Barbería
          </p>
          <h1 className="mt-4 font-titulo text-5xl uppercase md:text-7xl">
            Tu estilo, a tu hora
          </h1>
          <p className="mt-4 text-zinc-300">
            Elige tu servicio y reserva en un minuto.
          </p>
          <a
            href="#servicios"
            className="mt-8 inline-block rounded-full bg-amber-400 px-8 py-3 font-semibold text-zinc-950 transition hover:bg-amber-300"
          >
            Reservar cita
          </a>
        </div>
      </header>
      <Nosotros />
      <main>
        <section id="servicios" className="scroll-mt-24">
          <div className="mb-8 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-400">
              Lo que hacemos
            </p>
            <h2 className="mt-2 font-titulo text-4xl uppercase">
              Nuestros servicios
            </h2>
          </div>
          <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
            {servicios.map((s, i) => (
              <Aparece key={s.nombre} orden={i}>
                <Servicio
                  {...s}
                  activo={elegido === s.nombre}
                  onElegir={() => elegir(s.nombre)}
                />
              </Aparece>
            ))}
          </div>
        </section>

        <Paquetes onElegir={elegir} />

        <div id="reserva" className="scroll-mt-24">
          {elegido && (
            <Reserva
              key={elegido}
              servicio={elegido}
              reservas={reservas}
              onGuardar={guardar}
            />
          )}
        </div>

        <Extras />
        <Comentarios />
      </main>

      <footer className="mt-12 border-t border-zinc-800 py-8 text-center text-sm text-zinc-500">
        <p>Lunes a sábado, de 9:00 a 20:00</p>
        <p>Av. Unión, Lima</p>
        <p className="mt-2">Hecho por Jean Pierre con React y Tailwind CSS</p>
      </footer>
    </div>
  );
};

export default App;
