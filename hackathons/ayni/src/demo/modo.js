// Modo demo del portafolio: build estatico servido en /projects/demos/ayni/ (ver DEMO.md y ../../AGENTS.md §3).
// Se activa con `npm run build:demo` o `npm run dev:demo` (vite --mode demo). En el build normal DEMO es false
// y nada de esta carpeta cambia el comportamiento de la app.
export const DEMO = import.meta.env.VITE_DEMO_MODE === 'true'

/** Ruta de un archivo de public/ respetando la base de Vite ("/" normal, "/projects/demos/ayni/" en demo). */
export const asset = (ruta) => import.meta.env.BASE_URL + ruta.replace(/^\//, '')

/** Recarga la app en su pantalla inicial. En demo se usa HashRouter: el portafolio (Next) solo sirve index.html. */
export function irInicio() {
  if (!DEMO) { window.location.href = '/'; return }
  window.location.hash = '#/'
  window.location.reload()
}
