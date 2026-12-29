import galeria1 from "./assets/galeria1.jpg";
import galeria2 from "./assets/galeria2.jpg";
import galeria3 from "./assets/galeria3.jpg";

const galeria = [
  { src: galeria1, alt: "Barbero cortando el cabello" },
  { src: galeria2, alt: "Arreglo de barba" },
  { src: galeria3, alt: "Interior de la barbería" },
];

const Extras = () => {
  return (
    <div className="mx-auto max-w-4xl py-16">
      <h2 className="mt-16 mb-6 text-center font-titulo text-4xl uppercase">
        Galería
      </h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {galeria.map((g) => (
          <img
            key={g.src}
            src={g.src}
            alt={g.alt}
            loading="lazy"
            className="aspect-square w-full rounded-2xl object-cover"
          />
        ))}
      </div>
    </div>
  );
};

export default Extras;
