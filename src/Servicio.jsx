import React from 'react'

const Servicio = ({ nombre , precio}) => {
  return (
    <p>
      {nombre} - ${precio}
    </p>
  )
}

export default Servicio