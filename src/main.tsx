import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
// Actualizamos la ruta para que busque dentro de la nueva carpeta styles
import './styles/index.css'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
