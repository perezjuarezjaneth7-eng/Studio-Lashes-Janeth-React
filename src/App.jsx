// Este archivo reúne los diferentes componentes de mi proyecto.
// Aquí organizo el orden en que aparecen las secciones para formar
// la página completa y también se encuentra el botón flotante para agendar.


import Footer from './components/Footer'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonios'
function App() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Testimonials />
      <Footer />
      <a href="#contacto" className="global-floating">
  <i className="bx bxl-whatsapp"></i>
  <span>Agenda tu cita</span>
</a>

    </>
  )
}

export default App