// Aquí muestro una galería con algunos de los trabajos realizados.
// Utilizo useState para controlar cuántas fotografías se muestran.
// Al presionar "VER MÁS" aparecen las demás fotos y con "VER MENOS"
// la galería regresa a su estado inicial.S

import { useState } from 'react'
import foto1 from '../assets/foto1.png'
import foto2 from '../assets/foto2.png'
import foto3 from '../assets/foto3.png'
import foto4 from '../assets/foto4.png'
import foto5 from '../assets/foto5.png'
import foto6 from '../assets/foto6.png'
import foto7 from '../assets/foto7.png'
import foto8 from '../assets/foto8.png'
import foto9 from '../assets/foto9.png'
import foto10 from '../assets/foto10.png'
import foto11 from '../assets/foto11.png'
import foto12 from '../assets/foto12.png'
import foto13 from '../assets/foto13.png'

function Gallery() {

const [mostrarTodas, setMostrarTodas] = useState(false)

  const fotos = [
    foto1,
    foto2,
    foto3,
    foto4,
    foto5,
    foto6,
    foto7,
    foto8,
    foto9,
    foto10,
    foto11,
    foto12,
    foto13
  ]

  return (
    <section id="galeria" className="gallery-section">

      <div className="gallery-title">
        <h2>Galería</h2>
        <p>Trabajos realizados</p>
      </div>

      <div className="gallery-container">
        {(mostrarTodas ? fotos : fotos.slice(0, 8)).map((foto, index) => (
          <img
            key={index}
            src={foto}
            alt={`Trabajo realizado ${index + 1}`}
          />
        ))}
      </div>

<button
  className="gallery-button"
  onClick={() => setMostrarTodas(!mostrarTodas)}
>
      {mostrarTodas ? 'VER MENOS' : 'VER MÁS'}
</button>



    </section>
  )
}

export default Gallery