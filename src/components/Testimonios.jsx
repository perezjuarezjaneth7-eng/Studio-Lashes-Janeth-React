// Esta sección muestra las opiniones de las clientas.
// Utilizo useEffect para cargar los datos y fetch para hacer una petición
// a una API pública. Después guardo la información con useState
// y la muestro en las tarjetas de testimonios.
import { useEffect, useState } from 'react'
import anaImg from '../assets/cliente-ana.png'
import monicaImg from '../assets/cliente-monica.png'
import mariaImg from '../assets/cliente-maria.png'
import sofiaImg from '../assets/cliente-sofia.png'
import danielaImg from '../assets/cliente-daniela.png'

function Testimonials() {
  const [comentarios, setComentarios] = useState([])

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/comments?_limit=5')
      .then((respuesta) => respuesta.json())
      .then((datos) => {
        const clientes = [
          {
            nombre: 'Ana',
            foto: anaImg,
            comentario:
              'Me encantó el resultado, mis pestañas quedaron súper bonitas y naturales. La atención fue excelente.'
          },
          {
            nombre: 'Mónica',
            foto: monicaImg,
            comentario:
              'Quedé muy contenta con mi cita. El trabajo fue muy cuidadoso y el resultado quedó precioso.'
          },
          {
            nombre: 'María',
            foto: mariaImg,
            comentario:
              'Me encantó el maquillaje, quedó justo como lo quería y duró perfecto durante todo mi evento.'
          },
          {
            nombre: 'Sofía',
            foto: sofiaImg,
            comentario:
              'Excelente atención, me encantó el resultado. Sin duda volvería a agendar.'
          },
          {
            nombre: 'Daniela',
            foto: danielaImg,
            comentario:
              'Muy bonito trabajo y un trato súper agradable. Quedé feliz con el resultado.'
          }
        ]

        const comentariosPersonalizados = clientes.map((cliente, index) => ({
          id: datos[index]?.id || index + 1,
          ...cliente
        }))

        setComentarios(comentariosPersonalizados)
      })
      .catch((error) =>
        console.error('Error al cargar comentarios:', error)
      )
  }, [])

  return (
    <section className="testimonials-section">
      <h2>Opiniones de nuestras clientas</h2>

      <div className="testimonials-container">
        {comentarios.map((comentario) => (
          <div className="testimonial-card" key={comentario.id}>
            <img
              src={comentario.foto}
              alt={comentario.nombre}
              className="testimonial-photo"
            />

            <div className="testimonial-content">
              <h3>{comentario.nombre}</h3>
              <div className="testimonial-stars">★★★★★</div>
              <p>{comentario.comentario}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials