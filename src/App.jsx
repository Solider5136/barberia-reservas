import { useState } from "react";
import Servicio from "./Servicio";

const servicios = [
  { nombre: "Corte de cabello", precio: 20 },
  { nombre: "Afeitado", precio: 15 },
];

function App() {
  const [elegido, setElegido] = useState(null);

  return (
    <div className="min-h-screen bg-zinc-950 px-4 text-zinc-100">
      <header className="py-16 text-center">
        <h1 className="text-5xl font-bold text-amber-400">Barbería</h1>
        <p className="mt-3 text-zinc-400">Reserva tu cita</p>
      </header>

      <main className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2">
        {servicios.map((s) => (
          <Servicio
            key={s.nombre}
            nombre={s.nombre}
            precio={s.precio}
            activo={elegido === s.nombre}
            onElegir={() => setElegido(s.nombre)}
          />
        ))}
      </main>

      {elegido && (
        <p className="mt-8 text-center">
          Elegiste: <strong>{elegido}</strong>
        </p>
      )}
    </div>
  );
}

export default App;
