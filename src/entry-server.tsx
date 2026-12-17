import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

// Se usa solo en el build: genera el HTML estático de la página para buscadores y
// para que el contenido se vea antes de que cargue el JavaScript.
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
