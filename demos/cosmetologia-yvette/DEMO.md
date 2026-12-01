# DEMO.md — Centro de Estética Yvette

> Spec para convertir esta app en una demo estática del portafolio.
> Convenciones comunes: [`../../AGENTS.md`](../../AGENTS.md) §3. Convenciones del stack: [`AGENTS.md`](AGENTS.md) y `docs/`.

## 1. Objetivo

Publicar en `/projects/demos/cosmetologia-yvette/` la app completa con sus **tres roles** (admin, colaboradora y cliente), reemplazando la maqueta HTML que hoy está en `public/projects/demos/cosmetologia-yvette/`.

**Mensaje para el reclutador:** sistema de gestión real para un negocio de servicios, con agendamiento, caja, comisiones, inventario, fidelización, reseñas, analítica y un asistente IA. Es la demo más completa del portafolio.

## 2. Estado actual (verificado el 1 de diciembre de 2026)

| Aspecto | Situación |
|---|---|
| Estructura | Monorepo: raíz (scripts) + `frontend/` (Next 14) + `backend/` (Express + Drizzle + Neon) |
| Frontend | 38 páginas en `frontend/src/app` con grupos `(public)`, `(auth)` y `(app)/{admin,colaborador,cliente}` |
| Cliente HTTP | Centralizado en `frontend/src/lib/api.ts`, con React Query encima |
| Auth | NextAuth (`app/api/auth/[...nextauth]`) + JWT del backend + MFA/TOTP + Turnstile |
| Middleware | `frontend/src/middleware.ts` → **no es compatible con export estático** |
| `next.config.mjs` | `rewrites()` hacia Express y `headers()` para `sw.js` → **no aplican en export estático** |
| PWA | Service Worker (`sw.js`) con `Service-Worker-Allowed: /` → **peligroso dentro del portafolio** (ver 3.4) |
| Backend | 21 routers Express, bot de Telegram con Gemini (`backend/src/telegram/`) |
| Tablas | appointments, clients, colaboradores, services, inventory, cash_registers, cash_movements, commissions, orders, order_items, loyalty_*, referral_*, reviews, notifications, settings, audit_log(s), users, user_mfa, … |
| Tests | Vitest (frontend), Jest (backend), Playwright (19 specs) |

## 3. Arquitectura objetivo

```text
frontend/src/demo/
├── seed.ts        Servicios, colaboradoras ficticias, clientes, citas de 4 semanas, inventario, ventas, puntos, reseñas
├── store.ts       localStorage "demo:cosmetologia-yvette:v1" + reset()
├── handlers.ts    Una entrada por endpoint de backend/src/routes/*.ts (misma forma JSON)
├── install.ts     Parche de window.fetch para /api/*
├── session.ts     Sesión demo: { role: 'admin' | 'colaborador' | 'cliente', userId }
├── telegramSim.ts Respuestas guionizadas del asistente ("citas de hoy", "stock bajo", "servicios")
└── DemoBanner.tsx
frontend/scripts/build-demo.mjs
```

### 3.1 Build en modo demo

`next.config.mjs`: si `NEXT_PUBLIC_DEMO_MODE === "true"`, usar `output: "export"`, `basePath: "/projects/demos/cosmetologia-yvette"`, `trailingSlash: true` e `images: { unoptimized: true }`, **y no definir `rewrites` ni `headers`**.

`frontend/scripts/build-demo.mjs` (script `build:demo` en `frontend/package.json` y en la raíz):
1. Renombra `src/app/api` a `src/app/_api` y `src/middleware.ts` a `src/middleware.demo-off.ts`.
2. Ejecuta `next build` con `NEXT_PUBLIC_DEMO_MODE=true`.
3. Restaura ambos en un `finally`.
4. Mueve `frontend/out` a `../out`, para que `publish-demo.mjs cosmetologia-yvette` lo encuentre en `demos/cosmetologia-yvette/out`.

### 3.2 Auth en modo demo

- Reemplazar el uso de NextAuth (`useSession`, `getSession` y `signIn` en `src/lib/auth.ts` y donde se use) por una función `useDemoSession()` cuando el modo demo está activo. La forma del objeto sesión no cambia.
- La pantalla `/login` muestra tres botones: **Admin**, **Colaboradora** y **Cliente**.
- Desactivar MFA y Turnstile en modo demo (`src/lib/security/turnstile.ts` devuelve `true`).
- Las guardas de ruta que hoy hace `middleware.ts` pasan a un componente cliente `RoleGuard` en `(app)/layout.tsx`, que redirige a `/login` o a `/403`.

### 3.3 Instalar el mock

Igual que en Sharol: `install()` a nivel de módulo en un archivo `'use client'` importado por el layout raíz, **antes** de crear el `QueryClient`.

### 3.4 Service Worker

**No registrar `sw.js` en modo demo.** Con `basePath` y scope `/`, podría interceptar todo el portafolio. Envolver el registro en `if (process.env.NEXT_PUBLIC_DEMO_MODE !== "true")`. La caché offline con `idb-keyval` puede quedar, pero con la clave prefijada `demo:`.

### 3.5 Funciones que dependen de hardware o servicios externos

| Función | En modo demo |
|---|---|
| Escaneo QR (`colaborador/escanear`, html5-qrcode) | Botón "Simular escaneo" que elige una cita del día |
| Bot de Telegram + Gemini | Widget de chat en el admin con `telegramSim.ts` (intenciones fijas, respuestas desde el store) |
| Correo y recordatorios | Página `admin/notificaciones` con bandeja simulada |
| wa.me | El enlace se genera, pero con número ficticio |
| PDF y exportaciones (jsPDF) | Funcionan igual: son del lado del cliente |

## 4. Datos ficticios

- **Prohibido** usar en la demo los nombres o teléfonos reales de las colaboradoras ni el RUC que aparecen en `AGENTS.md` y `README.md`. Usar nombres inventados y teléfonos `999 000 00X`.
- Los servicios sí pueden salir de `src/lib/seed/services.ts` (son públicos del negocio), con precios redondeados.
- Generar 4 semanas de citas (2 pasadas y 2 futuras) con distribución realista por hora, para que el heatmap y la analítica se vean llenos.
- Clientes con puntos en los tres niveles (Bronce, Plata y Oro), reseñas de 3 a 5 estrellas y 2 alertas de stock bajo.

## 5. Checklist (en orden)

- [ ] `next.config.mjs` condicional + `scripts/build-demo.mjs` + scripts `build:demo`.
- [ ] `seed.ts` (generador determinista con semilla fija) + `store.ts`.
- [ ] `session.ts` + login de 3 botones + `RoleGuard` + MFA y Turnstile desactivados en demo.
- [ ] Handlers, grupo público: `services`, `products`, disponibilidad y creación de `appointments`, `orders`, `reviews`.
- [ ] Handlers, grupo cliente: citas, historial, órdenes, `loyalty` (canje), reseñas.
- [ ] Handlers, grupo colaborador: mis citas, `cash-registers` (abrir y cerrar caja), marcar cita atendida.
- [ ] Handlers, grupo admin: `clients`, `colaboradores`, `inventory`, `commissions`, `reports`, `settings`, `audit`, `notifications`.
- [ ] Desactivar Service Worker en demo.
- [ ] Simulaciones: QR, chat del asistente, bandeja de notificaciones.
- [ ] `npm run build:demo` → `node scripts/publish-demo.mjs cosmetologia-yvette` (raíz). Esto reemplaza la maqueta HTML antigua.
- [ ] Yvette ya **no** está en Proyectos: se enlaza desde **Experiencia** (`experience[].demo` en `src/lib/data.ts`, con la URL `/projects/demos/cosmetologia-yvette/index.html`). Al publicar, solo hay que verificar que esa URL abre la demo nueva y que las viñetas `EXP_YVETTE_*` de `src/i18n/{es,en,pt}.json` reflejan el stack real.
- [ ] Adaptar 3 a 5 specs de Playwright para que corran contra el build demo (flujo público de reserva, cierre de caja y canje de puntos).

## 6. Criterios de aceptación

1. `npm run dev:all` sigue funcionando con backend real (modo normal intacto).
2. `npm run build:demo` sin errores. Ninguna página depende de `rewrites`, `middleware` o `api/`.
3. Flujo completo sin red: una clienta reserva una cita → la colaboradora la ve en "Mis citas", la marca atendida y cobra en caja → el admin ve el ingreso en analítica y la comisión generada → la clienta ve sus puntos y deja una reseña → el admin la modera.
4. Al cerrar la pestaña del portafolio no queda ningún Service Worker registrado con scope `/`.
5. Ningún nombre, teléfono o RUC real visible en la demo.
6. `typecheck`, `lint` y `test` en verde.
