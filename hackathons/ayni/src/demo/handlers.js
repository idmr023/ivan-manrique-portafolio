// API simulada de la demo: mismas rutas y misma forma JSON que el servidor real (server/index.js y api/*.js).
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })
const espera = (ms) => new Promise((r) => setTimeout(r, ms))

export const handlers = {
  'GET /api/salud': () => json({ ok: true, didit: true, diditModo: 'demo' }),

  // Validacion de DNI (Didit / RENIEC) simulada: cualquier DNI de 8 digitos coincide. No sale ningun dato del navegador.
  'POST /api/verificar-dni': async (cuerpo) => {
    if (!/^\d{8}$/.test(cuerpo?.dni || '')) return json({ coincide: null, error: 'DNI invalido' }, 400)
    await espera(700) // se nota el paso "Verificando…"
    return json({ coincide: true, fuente: 'demo', match_type: 'full_match' })
  },
}
