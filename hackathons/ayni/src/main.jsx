import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Fuentes empaquetadas (funcionan sin internet): Atkinson Hyperlegible para leer, Big Shoulders para titulares
import '@fontsource/atkinson-hyperlegible/400.css'
import '@fontsource/atkinson-hyperlegible/400-italic.css'
import '@fontsource/atkinson-hyperlegible/700.css'
import '@fontsource/big-shoulders-display/800'
import './index.css'
import App from './App.jsx'
import { DEMO } from './demo/modo'
import { instalarDemo } from './demo/install'

// Demo del portafolio: API, DNI y WhatsApp simulados (solo con vite --mode demo)
if (DEMO) instalarDemo()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
