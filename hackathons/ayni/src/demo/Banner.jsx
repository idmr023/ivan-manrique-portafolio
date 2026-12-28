// Banner fijo del modo demo, visible en todas las pantallas (convencion del portafolio, AGENTS.md §3.5).
import { RotateCcw } from 'lucide-react'
import { reset } from './store'

export default function BannerDemo() {
  const reiniciar = () => {
    if (window.confirm('¿Reiniciar la demo? Se borra lo que hiciste en este navegador y vuelven los datos ficticios del inicio.')) reset()
  }
  return (
    <div className="demo-banner" role="note">
      <span className="demo-detalle"><b>Modo demo</b> · datos ficticios</span>
      <button type="button" onClick={reiniciar}><RotateCcw size={14} aria-hidden="true" />Reiniciar datos</button>
    </div>
  )
}
