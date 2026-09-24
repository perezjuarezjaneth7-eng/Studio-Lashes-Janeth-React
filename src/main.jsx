// Este archivo es el punto de inicio de la aplicación.
// Se encarga de iniciar React y mostrar el componente App
// cuando se carga la página en el navegador.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
