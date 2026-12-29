import { Check } from "lucide-react";
import fondo from "./assets/portada.jpg";
import Aparece from "./Apararece";

const paquetes = [
  {
    nombre: "Corte + cejas",
    precio: 25,
    antes: 28,
    incluye: ["Lavado", "Corte", "Peinado", "Perfilado de cejas"],
  },
  {
    nombre: "Corte + barba + cejas",
    precio: 32,
    antes: 38,
    destacado: true,
    incluye: [
      "Lavado",
      "Corte",
      "Arreglo de barba",
      "Toalla caliente",
      "Perfilado de cejas",
    ],
  },
  {
    nombre: "Afeitado + cejas",
    precio: 20,
    antes: 23,
    incluye: ["Toalla caliente", "Afeitado a navaja", "Perfilado de cejas"],
  },
];

const Paquetes = ({ onElegir }) => {
  return (
    <section
      aria-labelledby="titulo-paquetes"
      className="-mx-4 bg-cover bg-center"
      style={{ backgroundImage: `url(${fondo})` }}
    >
      <div className="bg-zinc-950/80 px-4 py-16">
        <h2
          id="titulo-paquetes"
          className="text-center font-titulo text-4xl uppercase"
        >
          Nuestros paquetes
        </h2>
        <p className="mt-2 mb-12 text-center text-zinc-300">
          Combina servicios y ahorra.
        </p>
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {paquetes.map((p, i) => (
            <Aparece key={p.nombre} orden={i}>
              <article
                className={`flex flex-col rounded-2xl border bg-zinc-900/95 p-8 text-center transition hover:-translate-y-2 motion-reduce:transform-none ${p.destacado ? "border-amber-400 shadow-lg shadow-amber-400/20" : "border-zinc-800"}`}
              >
                {p.destacado && (
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-amber-400">
                    Recomendado
                  </p>
                )}
                <h3 className="font-titulo text-xl uppercase">{p.nombre}</h3>
                <p className="mt-3 font-titulo text-5xl text-amber-400">
                  S/ {p.precio}
                </p>
                <p className="text-sm text-zinc-400">
                  Antes <del>S/ {p.antes}</del>
                </p>
                <ul className="my-6 space-y-3 border-t border-zinc-800 pt-6 text-zinc-300">
                  {p.incluye.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-center gap-2"
                    >
                      <Check
                        aria-hidden="true"
                        size={16}
                        className="text-amber-400"
                      />{" "}
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => onElegir(p.nombre)}
                  aria-label={`Reservar ${p.nombre}`}
                  className="mt-auto cursor-pointer rounded-full border border-amber-400 py-3 font-semibold transition hover:bg-amber-400 hover:text-zinc-950"
                >
                  Reservar ahora
                </button>
              </article>
            </Aparece>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Paquetes;
