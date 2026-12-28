// Instala el modo demo una sola vez, antes de pintar la app (main.jsx):
//  - window.fetch: lo que va a /api/* lo responden los handlers simulados; el resto (tiles del mapa) sigue igual.
//  - WhatsApp: los enlaces wa.me no abren ningun chat; se muestra el mensaje que la app habria enviado.
import { handlers } from './handlers'
import './demo.css'

let instalado = false
let timerAviso = null

function avisoDemo(texto) {
  let el = document.getElementById('demo-aviso')
  if (!el) {
    el = document.createElement('div')
    el.id = 'demo-aviso'; el.className = 'demo-aviso'; el.setAttribute('role', 'status')
    document.body.appendChild(el)
  }
  el.textContent = texto
  clearTimeout(timerAviso)
  timerAviso = setTimeout(() => el.remove(), 6000)
}

function alHacerClic(e) {
  const a = e.target.closest?.('a[href^="https://wa.me/"]')
  if (!a) return
  e.preventDefault(); e.stopPropagation()
  let msj = ''
  try { msj = new URL(a.href).searchParams.get('text') || '' } catch { /* enlace raro */ }
  avisoDemo(`WhatsApp simulado en la demo. En la app real se abre el chat con este mensaje: “${msj}”`)
}

export function instalarDemo() {
  if (instalado) return
  instalado = true
  document.documentElement.classList.add('modo-demo')

  const fetchReal = window.fetch.bind(window)
  window.fetch = async (input, init) => {
    const destino = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
    const url = new URL(destino, window.location.href)
    if (url.origin !== window.location.origin || !url.pathname.startsWith('/api/')) return fetchReal(input, init)
    const metodo = (init?.method || (typeof input === 'object' && 'method' in input ? input.method : '') || 'GET').toUpperCase()
    const handler = handlers[`${metodo} ${url.pathname}`]
    if (!handler) return new Response(JSON.stringify({ error: 'Ruta no simulada en la demo' }), { status: 404, headers: { 'Content-Type': 'application/json' } })
    let cuerpo = null
    try { cuerpo = typeof init?.body === 'string' ? JSON.parse(init.body) : null } catch { /* cuerpo no JSON */ }
    return handler(cuerpo, url)
  }

  // Fase de captura: Leaflet corta la propagacion de los clics dentro de sus popups
  document.addEventListener('click', alHacerClic, true)
}
