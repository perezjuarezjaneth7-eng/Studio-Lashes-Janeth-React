// Esta es la parte final de la página en HTML.
// Aquí muestro información importante del negocio como la ubicación,
// horarios de atención, teléfono de contacto y accesos a redes sociales.


import logo from '../assets/logo.png'

function Footer() {
  return (
    <footer id="contacto" className="footer-section">

      <div className="footer-content">

        <div className="footer-brand">
          <img src={logo} alt="Studio Lashes Janeth" />

          <div className="footer-social">
  <a href="#" aria-label="Facebook">
    <i className="bx bxl-facebook"></i>
  </a>

  <a href="#" aria-label="Instagram">
    <i className="bx bxl-instagram"></i>
  </a>

  <a href="#" aria-label="WhatsApp">
    <i className="bx bxl-whatsapp"></i>
  </a>
</div>
        </div>

        <div className="footer-info">
          <h3>Ubicación</h3>
          <p>Octava Calle Sur Pte., Colonial, 30064</p>
          <p>Comitán de Domínguez, Chis.</p>
        </div>

        <div className="footer-info">
          <h3>Horarios</h3>
          <p>Lunes a viernes</p>
          <p>9:00 AM – 12:00 PM</p>
          <p>4:00 PM – 9:00 PM</p>
        </div>

        <div className="footer-info">
          <h3>Contacto</h3>
          <p>951 496 3239</p>
        </div>

      </div>

      <div className="footer-bottom">
        © Studio Lashes Janeth — Todos los derechos reservados
      </div>

    </footer>
  )
}

export default Footer