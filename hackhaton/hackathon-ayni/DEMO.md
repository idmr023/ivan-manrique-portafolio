# DEMO.md — Ayni (Hackathon UTP × El Comercio 2026)

> Convenciones comunes: [`../../AGENTS.md`](../../AGENTS.md) §3. Contexto del hackathon: [`docs/AYNI_CONTEXTO_COMPLETO.md`](docs/AYNI_CONTEXTO_COMPLETO.md).

## 1. Dónde se muestra

En la sección **Hackathones** del portafolio (`src/components/sections/Hackathons.tsx`, datos en `hackathons` de `src/lib/data.ts`, textos `HACK_AYNI_*` en `src/i18n/{es,en,pt}.json`). **No** va en Proyectos.

Hoy la tarjeta solo enlaza al código. Cuando la demo esté publicada, agregar `demo: '/projects/demos/hackathon-ayni/index.html'` a su entrada.

## 2. Estado actual

- PWA con React 19 + Vite 8 + `vite-plugin-pwa`, Firebase/Firestore, Leaflet + OpenStreetMap y Gemini.
- Hay un mini servidor Express (`server/`, `api/`) para validar DNI con Didit. La API key no va en el front.
- `datos/` y `scripts/` tienen los datos semilla del barrio de la demo.
- Hecha en 48 h por un equipo de 4: priorizar que corra, no refactorizar.

## 3. Modo demo

- `vite.config.ts`: `base: "/projects/demos/hackathon-ayni/"` cuando `VITE_DEMO_MODE=true`. **PWA y Service Worker desactivados en demo**: el scope podría capturar todo el portafolio.
- Reemplazar Firestore por `src/demo/store.ts` (localStorage `demo:hackathon-ayni:v1`), cargado con `datos/`, usando un adaptador con la misma interfaz que las funciones que hoy leen y escriben en Firestore.
- Gemini → respuestas guionizadas por categoría. Validación DNI → botón "Simular validación".
- Los tiles de OpenStreetMap pueden quedarse: son públicos y no requieren key.
- Nada de DNIs, teléfonos ni nombres reales en `datos/`.

## 4. Checklist

- [ ] `build:demo` (Vite) con salida en `hackhaton/hackathon-ayni/out`.
- [ ] Adaptador de datos (Firestore | demo) + seed desde `datos/`.
- [ ] Modo Barrio y Modo Minka funcionando sin red.
- [ ] IA y DNI simulados. PWA apagada en demo.
- [ ] `node scripts/publish-demo.mjs hackathon-ayni` y agregar `demo` en `hackathons` de `src/lib/data.ts`.
