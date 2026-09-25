// Este archivo reúne los diferentes componentes de mi proyecto.
// Aquí organizo el orden en que aparecen las secciones para formar
// la página completa y también se encuentra el botón flotante para agendar.

import { useState } from 'react'
import AsistenteCitas from './components/AsistenteCitas'
import Footer from './components/Footer'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonios'
function App() {
  const [asistenteAbierto, setAsistenteAbierto] = useState(false)
  return (
    <>
      <Header />
      <Hero abrirAsistente={() => setAsistenteAbierto(true)} />
      <About />
      <Services />
      <Gallery />
      <Testimonials />
      <Footer />
<button
  type="button"
  className="global-floating"
  onClick={() => setAsistenteAbierto(true)}
>
  <i className="bx bxl-whatsapp"></i>
  <span>Agenda tu cita</span>
</button>
<AsistenteCitas
  abierto={asistenteAbierto}
  cerrar={() => setAsistenteAbierto(false)}
/>

    </>
  )
}

export default App