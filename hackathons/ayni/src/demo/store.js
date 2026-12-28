// Almacen de la demo: todas las colecciones en localStorage bajo "demo:ayni:v1". lib/db.js lee y escribe aqui
// cuando DEMO esta activo (misma API que con Firestore: crear, actualizar, listar, listarCerca, obtener).
import { crearSemilla, CUENTAS_DEMO, PIN_DEMO, dniHashDemo } from './seed'
import { sha256 } from '../lib/hash'

export const CLAVE = 'demo:ayni:v1'

export function leer() {
  try { return JSON.parse(localStorage.getItem(CLAVE)) || {} } catch { return {} }
}
export function escribir(data) { localStorage.setItem(CLAVE, JSON.stringify(data)) }

/** Carga los datos ficticios la primera vez (o despues de reset). Lo que el visitante cree despues se conserva. */
export async function sembrar() {
  try { if (localStorage.getItem(CLAVE)) return } catch { return }
  const ahora = Date.now()
  const data = crearSemilla(ahora)
  // Las cuentas demo tambien entran por el formulario: su celular + PIN 1234 (misma huella que lib/cuenta.js)
  data.accesos = await Promise.all(CUENTAS_DEMO.map(async (c) => ({
    id: c.id, autorId: c.id, usuarioId: c.id, telefono: c.telefono, pinHash: await sha256(`${PIN_DEMO}|${dniHashDemo(c.id)}`), deSemilla: true, fecha: ahora,
  })))
  escribir(data)
}

/** Borra todo lo de la demo (datos, sesion, preferencias y cola offline) y recarga con los datos ficticios de fabrica. */
export function reset() {
  try {
    Object.keys(localStorage).filter((k) => k === CLAVE || k.startsWith('ayni_')).forEach((k) => localStorage.removeItem(k))
    indexedDB.deleteDatabase('ayni_offline')
  } catch { /* sin storage */ }
  window.location.hash = '#/'
  window.location.reload()
}
