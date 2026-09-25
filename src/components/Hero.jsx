// Esta es la sección principal que aparece al entrar a la página.
// Aquí muestro la imagen de presentación, el mensaje principal del negocio
// y una opción para que la clienta pueda ir a agendar una cita.


import hero from '../assets/modelo-img.png'

function Hero({ abrirAsistente }) {
  return (
    <section id="inicio" className="hero-section">

      <div className="hero-image">
        <img src={hero} alt="Studio Lashes Janeth" />
      </div>

      <div className="hero-content">
        <h1>
          <span>Tu mejor versión</span>
          <span>empieza aquí</span>
        </h1>

        <p>
          <strong>Extensiones de pestañas,</strong> maquillaje
          <br />
          profesional, laminado y depilación de
          <br />
          cejas.
        </p>

        <p className="hero-agenda">
          <strong>Agenda tu cita hoy ✨</strong>
        </p>


      </div>

<button
  type="button"
  className="hero-floating"
  onClick={abrirAsistente}
>
  <i className="bx bxl-whatsapp"></i>
  <span>Agenda tu cita</span>
</button>

    </section>
  )
}

export default Hero