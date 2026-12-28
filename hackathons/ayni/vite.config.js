import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { rmSync } from 'node:fs'
import { resolve } from 'node:path'

// Celular por tunel HTTPS: npx cloudflared tunnel --url http://localhost:5173 (o :4173 con npm run preview)
const allowedHosts = ['.trycloudflare.com']
// /api/* -> mini servidor Node (Didit). Asi el celular solo habla con Vite.
const proxy = { '/api': 'http://localhost:3001' }

// ---- Demo del portafolio (npm run build:demo / dev:demo = vite --mode demo). Ver DEMO.md.
// Build 100 % estatico servido por el portafolio en /projects/demos/ayni/: sin PWA ni Service Worker
// (su alcance podria capturar otras rutas del portafolio), sin Firebase y sin Gemini.
const BASE_DEMO = '/projects/demos/ayni/'
const SALIDA_DEMO = 'out'
// Ninguna clave del .env local puede terminar en el build publico de la demo
const SIN_CLAVES = Object.fromEntries(
  ['VITE_FIREBASE_API_KEY', 'VITE_FIREBASE_AUTH_DOMAIN', 'VITE_FIREBASE_PROJECT_ID', 'VITE_FIREBASE_APP_ID', 'VITE_GEMINI_API_KEY']
    .map((k) => [`import.meta.env.${k}`, '""']),
)
// La demo trae sus datos empaquetados (src/demo/seed.js) y no es instalable: estos archivos de public/ sobran
const SOBRAN_EN_DEMO = ['semilla.json', 'icon.svg', 'icon-512.png', 'icon-maskable-512.png']
const limpiarDemo = {
  name: 'ayni-limpiar-demo',
  closeBundle() { for (const f of SOBRAN_EN_DEMO) rmSync(resolve(SALIDA_DEMO, f), { force: true }) },
}
// El SDK de Firebase no se empaqueta en la demo: sus tres modulos apuntan a un reemplazo vacio
const SIN_FIREBASE = Object.fromEntries(
  ['firebase/app', 'firebase/auth', 'firebase/firestore'].map((m) => [m, resolve('src/demo/sin-firebase.js')]),
)

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const demo = mode === 'demo'
  return {
  base: demo ? BASE_DEMO : '/',
  define: { 'import.meta.env.VITE_DEMO_MODE': JSON.stringify(demo ? 'true' : ''), ...(demo ? SIN_CLAVES : {}) },
  build: demo ? { outDir: SALIDA_DEMO } : {},
  resolve: demo ? { alias: SIN_FIREBASE } : {},
  plugins: demo ? [react(), limpiarDemo] : [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['logo-ayni.png', 'apple-touch-icon.png'],
      manifest: {
        name: 'Ayni - tu barrio se ayuda',
        short_name: 'Ayni',
        description: 'Productos, servicios y ayuda entre vecinos. Modo Minka para emergencias.',
        lang: 'es-PE',
        theme_color: '#2F6B4F',
        background_color: '#F7F5EF',
        display: 'standalone',
        start_url: '/',
        // PNG generados con: node scripts/iconos.mjs (a partir de public/icon.svg)
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // La app completa queda en cache para abrir sin internet
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        // icon.svg es solo la fuente del logo (~1,2 MB): la app usa los PNG, no hace falta descargarlo al instalar
        globIgnores: ['icon.svg'],
        navigateFallback: '/index.html',
        runtimeCaching: [
          {
            // Tiles de OpenStreetMap: se guardan los que ya se vieron
            urlPattern: /^https:\/\/[abc]\.tile\.openstreetmap\.org\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'osm-tiles',
              expiration: { maxEntries: 1500, maxAgeSeconds: 60 * 60 * 24 * 14 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
      devOptions: { enabled: true }, // service worker tambien en npm run dev
    }),
  ],
  server: {
    host: true, // permite abrir desde el celular por IP de la red Wi-Fi
    port: 5173,
    allowedHosts,
    proxy,
  },
  // npm run preview (version build para la demo): mismo tunel y mismo proxy de Didit
  preview: {
    host: true,
    port: 4173,
    allowedHosts,
    proxy,
  },
}
})
