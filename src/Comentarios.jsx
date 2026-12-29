import fondo from "./assets/galeria1.jpg";
import useEmblaCarousel from "embla-carousel-react";
import { Star, UserRound, ChevronLeft, ChevronRight } from "lucide-react";

const comentarios = [
  { autor: "Carlos Ramos", texto: "Muy buen corte y atención puntual." },
  {
    autor: "Diego Torres",
    texto: "Reservar fue rápido y no tuve que esperar.",
  },
  {
    autor: "Luis Mendoza",
    texto: "El afeitado con toalla caliente, excelente.",
  },
  { autor: "Jorge Salas", texto: "Buen ambiente y trabajo muy detallado." },
  { autor: "Marco Díaz", texto: "Me asesoraron bien con el estilo de barba." },
];

const flecha =
  "cursor-pointer rounded-full border border-zinc-700 p-2 hover:border-amber-400 hover:text-amber-400";

const Comentarios = () => {
  const [carrusel, api] = useEmblaCarousel({ loop: true, align: "start" });

  return (
    <section
      aria-labelledby="titulo-comentarios"
      className="-mx-4 bg-cover bg-center"
      style={{ backgroundImage: `url(${fondo})` }}
    >
      <div className="bg-zinc-950/80 px-4 py-16">
        <h2
          id="titulo-comentarios"
          className="mb-8 text-center font-titulo text-4xl uppercase"
        >
          Lo que dicen
        </h2>
        <div
          ref={carrusel}
          className="cursor-grab overflow-hidden select-none active:cursor-grabbing"
        >
          <ul
            aria-label="Comentarios de clientes"
            className="-ml-4 flex touch-pan-y"
          >
            {comentarios.map((c) => (
              <li
                key={c.autor}
                className="min-w-0 shrink-0 basis-full pl-4 sm:basis-1/2 lg:basis-1/3"
              >
                <figure className="h-full rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
                  <figcaption className="flex items-center gap-3 font-semibold">
                    <span
                      aria-hidden="true"
                      className="rounded-full bg-zinc-800 p-3"
                    >
                      <UserRound />
                    </span>
                    {c.autor}
                  </figcaption>
                  <div
                    role="img"
                    aria-label="5 de 5 estrellas"
                    className="my-3 flex gap-1 text-amber-400"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <blockquote className="text-zinc-300">{c.texto}</blockquote>
                </figure>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => api?.scrollPrev()}
            aria-label="Comentarios anteriores"
            className={flecha}
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => api?.scrollNext()}
            aria-label="Comentarios siguientes"
            className={flecha}
          >
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
        <p className="mt-3 text-center text-xs text-zinc-500">
          Comentarios de ejemplo
        </p>
      </div>
    </section>
  );
};

export default Comentarios;
