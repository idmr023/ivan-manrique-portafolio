// Login demo de Registro: entrar con una cuenta ficticia sin contrasena (convencion del portafolio, AGENTS.md §3.4).
import { User, Store } from 'lucide-react'
import { CUENTAS_DEMO, PIN_DEMO } from './seed'

const ICONO = { vec_demo: User, vec_lucho: Store }

export default function AccesoDemo({ onEntrar, cargando }) {
  return (
    <div className="tarjeta acceso-demo">
      <h3>Entra sin contraseña</h3>
      <p className="muted">Elige una cuenta ficticia para recorrer Ayni. Todo se guarda solo en este navegador.</p>
      {CUENTAS_DEMO.map((c, i) => {
        const Icono = ICONO[c.id] || User
        return (
          <button key={c.id} type="button" className={'btn' + (i ? ' secundario' : '')} disabled={cargando} onClick={() => onEntrar(c)}>
            <Icono aria-hidden="true" />
            <span>Entrar como {c.rol} ({c.nombre.split(' ')[0]})<small>{c.detalle}</small></span>
          </button>
        )
      })}
      <p className="muted">
        También puedes crear tu propia cuenta abajo con datos inventados: la validación del DNI con RENIEC está simulada.
        Las cuentas de ejemplo entran con su celular ({CUENTAS_DEMO.map((c) => c.telefono).join(' o ')}) y el PIN {PIN_DEMO}.
      </p>
    </div>
  )
}
