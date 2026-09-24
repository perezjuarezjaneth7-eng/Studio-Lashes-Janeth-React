// En esta sección presento un poco sobre Janeth y la historia del negocio.
// Incluye una fotografía y una breve explicación sobre su trabajo,
// experiencia y los servicios de belleza que realiza.

import janethImg from '../assets/janeth-img.png'
import fondoPag1 from '../assets/fondo-pag1.svg'

function About() {
  return (
    <section id="nosotros" className="about-section">

      <img
        src={fondoPag1}
        alt=""
        className="about-flowers"
      />

      <div className="about-title">
        <h2>Nuestra historia</h2>
        <p>Studio Lashes Janeth</p>
      </div>

      <div className="about-card">

        <div className="about-image">
          <img
            src={janethImg}
            alt="Studio Lashes Janeth"
          />
        </div>

        <div className="about-text">

          <p>
            Hola Soy Janeth, especialista en belleza con pasión por hacer
            que cada clienta luzca increíble.
          </p>

          <p>
            Me especializo en extensiones de pestañas, maquillaje
            profesional, laminado y depilación de cejas.
          </p>

          <p>
            Mi meta es que salgas sintiéndote segura, bella y lista para
            brillar.
          </p>

        </div>

      </div>

      

    </section>
  )
}

export default About