# DEMO.md — Ayni (Hackathon UTP × El Comercio 2026)

> Convenciones comunes: [`../../AGENTS.md`](../../AGENTS.md) §3. Contexto del hackathon: [`docs/AYNI_CONTEXTO_COMPLETO.md`](docs/AYNI_CONTEXTO_COMPLETO.md).

## 1. Dónde se muestra

En la sección **Hackathons** del portafolio (`src/components/sections/Hackathons.tsx`, datos en `hackathons` de `src/lib/data.ts`, textos `HACK_AYNI_*` en `src/i18n/{es,en,pt}.json`). **No** va en Proyectos.

La tarjeta tiene el enlace "Ver demo" (`demo: '/projects/demos/ayni/index.html'`) y el enlace al código.

## 2. Estado actual

- **Demo publicada** en `/projects/demos/ayni/` (28 dic 2026).
- PWA con React 19 + Vite 8 + `vite-plugin-pwa`, Firebase/Firestore, Leaflet + OpenStreetMap y Gemini.
- Hay un mini servidor Express (`server/`, `api/`) para validar DNI con Didit. La API key no va en el front.
- `datos/` y `scripts/` tienen los datos semilla del barrio de la demo.
- Hecha en 48 h por un equipo de 4: priorizar que corra, no refactorizar.

## 3. Modo demo

Se activa con el modo `demo` de Vite (`npm run dev:demo` y `npm run build:demo`). El build normal (`npm run build`) no cambia: sigue siendo la PWA con Firebase.

| Qué | Cómo queda en la demo | Dónde |
|---|---|---|
| Base y rutas | `base: "/projects/demos/ayni/"` y `HashRouter` (`index.html#/vecinos`) | `vite.config.js`, `src/App.jsx` |
| PWA | Sin `vite-plugin-pwa`: no hay Service Worker ni manifest | `vite.config.js` |
| Datos | `localStorage` con la clave `demo:ayni:v1`, misma API que Firestore (`lib/db.js`) | `src/demo/store.js` |
| Semilla | `datos/semilla.json` + cuentas, opiniones, comentarios y puntos ficticios, empaquetados (sin red) | `src/demo/seed.js` |
| Firebase | El SDK no se empaqueta (alias a un reemplazo vacío) | `src/demo/sin-firebase.js` |
| Gemini | Apagado: responden los respaldos locales (palabras clave, parte de zona, asistente) | `lib/ia.js`, `lib/guia.js` |
| Validación de DNI | `fetch("/api/verificar-dni")` lo responde un handler: cualquier DNI de 8 dígitos coincide | `src/demo/handlers.js`, `src/demo/install.js` |
| Login | Botones "Entrar como vecina / dueño de negocio", sin contraseña | `src/demo/AccesoDemo.jsx` |
| WhatsApp | No abre ningún chat: muestra el mensaje que se habría enviado | `src/demo/install.js` |
| Ubicación | Fija en Surquillo (no pide GPS) | `lib/geo.js` |
| Minka | El código de 4 dígitos del otro vecino se muestra como pista | `pages/Minka.jsx` |
| Banner | `Modo demo · datos ficticios · [Reiniciar datos]` en todas las pantallas | `src/demo/Banner.jsx` |
| Claves | Las variables `VITE_FIREBASE_*` y `VITE_GEMINI_API_KEY` se fuerzan a vacío en el build | `vite.config.js` |

- Los tiles de OpenStreetMap se quedan: son públicos y no requieren key. Sin red, el mapa muestra los pines sobre fondo gris.
- Nada de DNIs, teléfonos ni nombres reales en `datos/`. Los celulares de la semilla son ficticios (`900 000 0xx`).
- Cuentas de ejemplo: Rosa (`900000120`) y Lucho (`900000121`), PIN `1234`.

### Volver a publicar

```bash
cd hackathons/ayni
npm install
npm run build:demo                    # genera hackathons/ayni/out
cd ../..
node scripts/publish-demo.mjs ayni    # reemplaza public/projects/demos/ayni
npm run build                         # el portafolio debe seguir compilando
```

## 4. Checklist

- [x] `build:demo` (Vite) con salida en `hackathons/ayni/out`.
- [x] Adaptador de datos (Firestore | demo) + seed desde `datos/`.
- [x] Modo Barrio y Modo Minka funcionando sin red.
- [x] IA y DNI simulados. PWA apagada en demo.
- [x] `node scripts/publish-demo.mjs ayni` y agregar `demo` en `hackathons` de `src/lib/data.ts`.
