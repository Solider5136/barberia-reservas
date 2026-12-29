import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";

const TELEFONO = "51999999999"; // cambia por el número de la barbería
const horas = Array.from(
  { length: 22 },
  (_, i) =>
    `${String(9 + Math.floor(i / 2)).padStart(2, "0")}:${i % 2 ? "30" : "00"}`,
);
const aparecer =
  "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-500";

const Opcion = ({ name, value, libre, elegido, onChange, children }) => (
  <label>
    <input
      type="radio"
      name={name}
      value={value}
      disabled={!libre}
      checked={elegido}
      onChange={() => onChange(value)}
      required
      className="peer sr-only"
    />
    <span
      className={`block rounded-lg border p-2 text-center text-sm transition duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-white ${libre ? "cursor-pointer border-green-500 text-green-400 hover:bg-green-500/10 active:scale-95 peer-checked:bg-green-500 peer-checked:text-zinc-950" : "cursor-not-allowed border-red-900 text-red-400 line-through"}`}
    >
      {children}
      {!libre && <span className="sr-only"> no disponible</span>}
    </span>
  </label>
);

const Reserva = ({ servicio, reservas, onGuardar }) => {
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [nombre, setNombre] = useState("");
  const [enlace, setEnlace] = useState("");

  const estaLibre = (f, h) =>
    new Date(`${f}T${h}`) > new Date() &&
    !reservas.some((r) => r.fecha === f && r.hora === h);

  const dias = Array.from({ length: 12 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const valor = d.toLocaleDateString("en-CA");
    return {
      valor,
      texto: d.toLocaleDateString("es-PE", {
        weekday: "short",
        day: "numeric",
        month: "short",
      }),
      libre: d.getDay() !== 0 && horas.some((h) => estaLibre(valor, h)),
    };
  });

  const enviar = (e) => {
    e.preventDefault();
    if (!estaLibre(fecha, hora)) return setHora("");
    onGuardar({ servicio, nombre, fecha, hora });
    const texto = `Hola, soy ${nombre}. Quiero reservar: ${servicio}, el ${fecha.split("-").reverse().join("/")} a las ${hora}.`;
    setEnlace(`https://wa.me/${TELEFONO}?text=${encodeURIComponent(texto)}`);
    setHora("");
  };

  return (
    <form
      onSubmit={enviar}
      className={`mx-auto mt-10 max-w-2xl space-y-5 rounded-2xl border border-zinc-800 border-t-4 border-t-amber-400 bg-zinc-900 p-6 ${aparecer}`}
    >
      <h2 className="font-titulo text-2xl uppercase">Reserva: {servicio}</h2>

      <fieldset>
        <legend className="mb-2">1. Elige el día</legend>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {dias.map((d) => (
            <Opcion
              key={d.valor}
              name="fecha"
              value={d.valor}
              libre={d.libre}
              elegido={fecha === d.valor}
              onChange={(v) => {
                setFecha(v);
                setHora("");
                setEnlace("");
              }}
            >
              {d.texto}
            </Opcion>
          ))}
        </div>
      </fieldset>

      {fecha && (
        <fieldset key={fecha} className={aparecer}>
          <legend className="mb-2">2. Elige la hora (verde: libre)</legend>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
            {horas.map((h) => (
              <Opcion
                key={h}
                name="hora"
                value={h}
                libre={estaLibre(fecha, h)}
                elegido={hora === h}
                onChange={(v) => {
                  setHora(v);
                  setEnlace("");
                }}
              >
                {h}
              </Opcion>
            ))}
          </div>
        </fieldset>
      )}

      <label className="block">
        3. Tu nombre
        <input
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          autoComplete="name"
          required
          className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3 transition focus:border-amber-400"
        />
      </label>

      <button className="w-full cursor-pointer rounded-lg bg-amber-400 py-3 font-semibold text-zinc-950 transition hover:bg-amber-300 active:scale-95">
        Confirmar reserva
      </button>

      <div role="status">
        {enlace && (
          <div className={`relative ${aparecer}`}>
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-green-500/50 motion-safe:animate-ping motion-safe:[animation-iteration-count:3]"
            />
            <a
              href={enlace}
              target="_blank"
              rel="noreferrer"
              className="group relative flex items-center justify-center gap-3 rounded-full bg-linear-to-r from-green-500 to-emerald-400 px-6 py-4 text-zinc-950 shadow-lg shadow-green-500/40 transition duration-300 hover:scale-105 hover:shadow-green-500/60 active:scale-95 motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <FaWhatsapp
                aria-hidden="true"
                size={32}
                className="transition group-hover:rotate-12"
              />
              <span className="text-left leading-tight">
                <span className="block text-lg font-bold">
                  Enviar por WhatsApp
                </span>
                <span className="block text-sm">
                  Falta un paso para confirmar tu cita
                </span>
              </span>
            </a>
          </div>
        )}
      </div>
    </form>
  );
};

export default Reserva;
