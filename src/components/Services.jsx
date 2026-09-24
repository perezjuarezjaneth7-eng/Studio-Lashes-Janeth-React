// En esta parte muestro los principales servicios que ofrece el negocio.
// Cada servicio tiene una imagen y su nombre, como extensiones de pestañas,
// maquillaje profesional, laminado y depilación de cejas.

import extensionImg from '../assets/extension.png'
import maquillajeImg from '../assets/maquillaje.png'
import laminadoImg from '../assets/Laminado.png'
import depilacionImg from '../assets/depilacion.png'
import fondoPag1 from '../assets/fondo-pag1.svg'

function Services() {
  return (
    <section id="servicios" className="services-section">

      <img
        src={fondoPag1}
        alt=""
        className="services-flowers"
      />

      <div className="services-title">
        <h2>Servicios</h2>
        <p>Lo que realizamos</p>
      </div>

      <div className="services-container">

        <div className="service-item">
          <img
            src={extensionImg}
            alt="Extensiones de pestañas"
          />
          <h3>
            Extensiones De
            <br />
            Pestañas
          </h3>
        </div>

        <div className="service-item">
          <img
            src={maquillajeImg}
            alt="Maquillaje profesional"
          />
          <h3>
            Maquillaje
            <br />
            Profesional
            <br />
            (Incluye Peinado)
          </h3>
        </div>

        <div className="service-item">
          <img
            src={laminadoImg}
            alt="Laminado de cejas"
          />
          <h3>Laminado De Cejas</h3>
        </div>

        <div className="service-item">
          <img
            src={depilacionImg}
            alt="Depilación de cejas"
          />
          <h3>Depilación De Cejas</h3>
        </div>

      </div>



  

    </section>
  )
}

export default Services