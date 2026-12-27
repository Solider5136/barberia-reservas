const ListaServicios = () => {
  const servicios = [
    {
      id: 1,
      nombre: "Corte de Cabello",

      precio: 20,
    },
    {
      id: 2,
      nombre: "Afeitado",

      precio: 15,
    },
    {
      id: 3,
      nombre: "Corte + Barba",
      precio: 30,
    },
  ];

  return (
    <>
      <h2>Nuestros servicios</h2>
      <ul>
        {servicios.map((servicio) => (
          <li key={servicio.id}>
            <p className="text-center text-amber-200">
              {servicio.nombre} - S/ {servicio.precio}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
};

export default ListaServicios;
