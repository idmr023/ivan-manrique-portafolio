# DEMO.md — Sharol Tienda

> Spec para convertir esta app en una demo estática del portafolio.
> Convenciones comunes: [`../../AGENTS.md`](../../AGENTS.md) §3. Convenciones del stack: [`AGENTS.md`](AGENTS.md).

## 1. Objetivo

Publicar en `/projects/demos/sharol-tienda/` una tienda de joyas navegable de punta a punta: landing, catálogo con filtros, favoritos, carrito, checkout, "Mis compras" y panel de administración de pedidos. Todo corre en el navegador con datos ficticios.

**Mensaje para el reclutador:** e-commerce completo con Next 16, RBAC, ciclo de vida de pedidos con auditoría y una estética "Quiet Luxury" cuidada.

## 2. Estado actual (verificado el 1 de diciembre de 2026)

| Aspecto | Situación |
|---|---|
| Framework | Next 16 App Router + React 19 + Tailwind 4 + Framer Motion + GSAP |
| Datos | Prisma (`db/schema.prisma`), seed en `db/seed.ts` |
| API | 20 route handlers en `app/api/**` (auth, products, categories, orders, reviews, wishlist, user, admin) |
| Páginas | `app/page.tsx`, `app/tienda`, `app/carrito`, `app/checkout`, `app/admin` |
| Server Components con DB | `app/page.tsx` y `app/tienda/page.tsx` leen la DB directamente (`@backend` o `@db`) → **no funcionan en export estático** |
| Cliente | ~22 llamadas `fetch('/api/...')` repartidas en componentes y contextos (`frontend/context/{Auth,Cart,Wishlist}Context.tsx`) |
| Tests | Vitest (25 tests), `npm run typecheck`, `npm run lint` |
| Assets | `public/` contiene fotos con nombre `WhatsApp Image ...jpeg` y un video `.mp4` |

## 3. Arquitectura objetivo

```text
frontend/demo/
├── seed.ts       Categorías, productos, reseñas, usuarios demo, pedidos de ejemplo (derivados de db/seed.ts)
├── store.ts      localStorage "demo:sharol-tienda:v1" + reset()
├── handlers.ts   Una entrada por endpoint de app/api/** (misma forma JSON)
├── install.ts    Parche de window.fetch, solo para /api/*
└── DemoBanner.tsx
scripts/build-demo.mjs
```

### 3.1 Build en modo demo

`next.config.ts`: cuando `process.env.NEXT_PUBLIC_DEMO_MODE === "true"`, agregar `output: "export"`, `basePath: "/projects/demos/sharol-tienda"`, `trailingSlash: true` e `images: { unoptimized: true }`.

`scripts/build-demo.mjs` (en `package.json`: `"build:demo": "node scripts/build-demo.mjs"`):
1. Renombra `app/api` a `app/_api`. Las carpetas con `_` son privadas en el App Router y no generan rutas.
2. Ejecuta `next build` con `NEXT_PUBLIC_DEMO_MODE=true`.
3. **En un `finally`**, restaura `app/_api` a `app/api`, aunque el build falle.

### 3.2 Server Components que leen la DB

`app/page.tsx` y `app/tienda/page.tsx`: separar la lectura de datos en una función `getCatalogo()`.
- Modo normal: lee la DB como hoy.
- Modo demo: devuelve `seed.ts` en tiempo de build (`if (process.env.NEXT_PUBLIC_DEMO_MODE === "true")`).

Las páginas siguen siendo Server Components; solo cambia la fuente de datos.

### 3.3 Instalar el mock antes del primer fetch

Los `useEffect` de los hijos corren **antes** que los del layout. Por eso `install()` debe ejecutarse **a nivel de módulo** en un archivo `'use client'` importado por `app/layout.tsx`:

```ts
// frontend/demo/DemoBootstrap.tsx
'use client';
import { install } from './install';
if (typeof window !== 'undefined' && process.env.NEXT_PUBLIC_DEMO_MODE === 'true') install();
export function DemoBootstrap() { return null; }
```

### 3.4 Auth en modo demo

- `POST /api/auth/login` acepta cualquier correo. La pantalla de login muestra dos botones: **"Entrar como clienta"** y **"Entrar como admin"**.
- `GET /api/auth/me` devuelve el usuario guardado en el store. `logout` lo borra.
- Registro y recuperación de contraseña funcionan contra el store. El código de recuperación se muestra en pantalla ("código demo: 123456").

## 4. Datos ficticios

- Reutilizar categorías y productos de `db/seed.ts`.
- Renombrar las fotos `public/WhatsApp Image ...jpeg` a nombres descriptivos (`anillo-plata-01.jpg`) y comprimirlas a menos de 200 KB (WebP). El video `.mp4` no se publica si pesa más de 3 MB.
- Reemplazar el WhatsApp real (`916 663 318`) por un número ficticio **solo en modo demo** (constante en `frontend/lib/constants.ts`).
- Crear 6 pedidos de ejemplo en distintos estados (`SOLICITADO` … `ENTREGADO`, y uno `CANCELADO`) con su `OrderStatusHistory`.
- Las credenciales del admin del seed real no aparecen en la UI de la demo.

## 5. Checklist (en orden)

- [ ] `next.config.ts` condicional + `scripts/build-demo.mjs` + script `build:demo`.
- [ ] `frontend/demo/seed.ts` + `store.ts` con `reset()`.
- [ ] `handlers.ts`: catálogo (`GET products`, `GET products/[id]`, `GET categories`, `GET reviews`).
- [ ] `handlers.ts`: sesión (`auth/login`, `auth/me`, `auth/logout`, `auth/register`, `forgot-password`, `reset-password`).
- [ ] `handlers.ts`: compra (`POST orders` con validación de stock, `user/orders`, `user/profile`, `wishlist`).
- [ ] `handlers.ts`: admin (`admin/dashboard`, `admin/orders`, `PATCH admin/orders/[id]` con historial, `POST/PATCH/DELETE products` y `categories`).
- [ ] `getCatalogo()` para `app/page.tsx` y `app/tienda/page.tsx`.
- [ ] `DemoBootstrap` + `DemoBanner` en `app/layout.tsx`.
- [ ] Login demo con dos botones de rol.
- [ ] Optimizar y renombrar assets.
- [ ] Tests Vitest de `handlers.ts` (stock, transiciones de estado y cancelación que restaura stock).
- [ ] `npm run build:demo` → `node ../../scripts/publish-demo.mjs sharol-tienda` (desde la raíz).
- [ ] Registrar en `src/lib/data.ts` (id `sharol-tienda`) y en `projects-tracker.ts`.

## 6. Criterios de aceptación

1. `npm run dev` y `npm run build` (modo normal) siguen funcionando con la DB real.
2. `npm run build:demo` termina sin errores y `out/index.html` existe.
3. Con DevTools en "Offline" después de cargar, se puede comprar y la compra aparece en "Mis compras" y en el panel admin.
4. Cambiar el estado de un pedido en el admin se refleja en "Mis compras" y agrega una entrada al historial.
5. Cancelar un pedido devuelve el stock.
6. "Reiniciar datos" vuelve al estado inicial.
7. No hay peticiones de red a dominios externos (salvo fuentes de Google, si se usan).
8. `npm run typecheck`, `npm run lint` y `npm test` en verde.
