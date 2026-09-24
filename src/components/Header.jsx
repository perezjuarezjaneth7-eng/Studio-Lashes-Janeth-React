// Esta parte corresponde al encabezado de la página de la pagina HTML.
// Aquí se encuentra el logo y el menú de navegación que permite ir
// a las diferentes secciones como Inicio, Nosotros, Servicios, Galería y Contacto.

import logo from '../assets/logo.png'

function Header() {
  return (
    <header className="main-header">
      <div className="header-container">

        <a href="#inicio" className="header-brand">
          <img
            src={logo}
            alt="Studio Lashes Janeth"
            className="header-logo"
          />

          <div className="brand-text">
            <span className="brand-studio">STUDIO</span>
            <span className="brand-lashes">Lashes</span>
            <span className="brand-janeth">JANETH</span>
          </div>
        </a>

        <nav className="header-nav">
          <a href="#inicio" className="active">
            Inicio
          </a>

          <a href="#nosotros">
            Quiénes somos
          </a>

          <a href="#servicios">
            Servicios
          </a>

          <a href="#galeria">
            Galería
          </a>

          <a href="#contacto">
            Contacto
          </a>
        </nav>

      </div>
    </header>
  )
}

export default Header