import { useState } from 'react'
import Servicio from './Servicio';
import './App.css'

function App() {
  const nombre = "Barbería";

  return (
    <div>
      <h1>{nombre}</h1>
      <p className=''>Reserva tu cita</p>
      <Servicio nombre="Corte de Cabello" precio={20} />
      <Servicio nombre="Afeitado" precio={15} />
    </div>
  );
}

export default App
