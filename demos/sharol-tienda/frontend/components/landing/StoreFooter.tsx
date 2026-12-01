import Link from 'next/link'
import { WHATSAPP } from '@frontend/lib/constants'

export function StoreFooter() {
  return (
    <footer className="bg-[#121212] text-white border-t border-black/10 px-6 sm:px-12 py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-12">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 overflow-hidden border border-white/20">
              <img src="/logo.jpeg" alt="Sharol Logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="font-serif text-xl font-normal tracking-[0.2em] text-white block">
                SHAROL
              </span>
              <span className="text-[8px] tracking-[0.25em] text-white/60 uppercase block -mt-1 font-semibold">
                Quiet Luxury
              </span>
            </div>
          </div>
          <p className="text-sm text-white/70 mt-5 leading-relaxed max-w-xs font-light">
            Joyas, carteras y alta moda para mujeres que buscan distinción. Envíos garantizados a todo el Perú.
          </p>
        </div>

        <div>
          <h3 className="text-[10px] uppercase tracking-[0.3em] text-white/80 font-semibold mb-6">
            Navegación
          </h3>
          <ul className="space-y-3 text-sm text-white/70 font-light">
            <li>
              <Link href="/" className="hover:text-white transition">
                Inicio
              </Link>
            </li>
            <li>
              <Link href="/carrito" className="hover:text-white transition">
                Tu Carrito
              </Link>
            </li>
            <li>
              <Link href="/checkout" className="hover:text-white transition">
                Checkout
              </Link>
            </li>
            <li>
              <Link href="/admin" className="hover:text-white transition">
                Administración
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-[10px] uppercase tracking-[0.3em] text-white/80 font-semibold mb-6">
            Contacto Directo
          </h3>
          <p className="text-sm text-white/70 font-light">WhatsApp: {WHATSAPP.display}</p>
          <a
            href={WHATSAPP.waLink('¡Hola Sharol! Quiero hacer un pedido 💕')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-5 text-xs uppercase tracking-[0.2em] bg-white text-black font-semibold px-6 py-3 transition hover:bg-white/90"
          >
            Escribir por WhatsApp
          </a>
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/50 mt-6">🇵🇪 Envíos a todo el Perú</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-white/50 font-light">
        <p>&copy; {new Date().getFullYear()} Sharol Tienda. Todos los derechos reservados.</p>
        <p className="flex items-center gap-1">
          ✨ Creado por{' '}
          <a
            href="https://portafolio-red-seven.vercel.app/es"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-white hover:underline underline-offset-2 transition"
          >
            IDMR
          </a>
        </p>
      </div>
    </footer>
  )
}
