# DEMO.md — SaaS Orchestrator (proyecto-saas)

> Spec para convertir esta app en una demo estática del portafolio.
> Convenciones comunes: [`../../AGENTS.md`](../../AGENTS.md) §3. Convenciones del stack: [`AGENTS.md`](AGENTS.md) y [`README.md`](README.md).

## 1. Objetivo

Publicar en `/projects/demos/proyecto-saas/` el panel que **genera y administra instancias de sistemas de gestión para MYPES** (restaurantes, bodegas, textiles). El reclutador debe poder:

1. Entrar como admin.
2. Crear una empresa en el **Generator** (rubro, subdominio y módulos).
3. Ver cómo se "despliega" su contenedor.
4. Abrir el sistema generado (home y punto de venta).
5. Gestionar tickets de soporte con un colaborador.

**Mensaje para el reclutador:** plataforma multi-tenant con orquestación de contenedores, seguridad (JWT, MFA, lockout, auditoría) y un generador de sistemas por módulos.

## 2. Estado actual (verificado el 1 de diciembre de 2026)

| Aspecto | Situación |
|---|---|
| Estructura | `frontend/` (React 19 + Vite 8 + Tailwind 4 + React Router 7), `backend/` (Express 5 + Prisma + Postgres), `modules/` (landing-page, login, navbar, contact, shared), `templates/base`, `docker-compose.yml` |
| Cliente HTTP | `frontend/src/lib/api.ts` + `lib/config.ts` (`baseURL = VITE_API_URL ?? "http://localhost:8080"`) |
| Endpoints usados por el front | `POST /api/auth/login`, `/verify-mfa`, `/logout`; `GET /api/auth/session`; `GET/POST /api/tickets`; `PATCH /api/tickets/:id/status` y `/:id/assign`; orquestador: `POST /deploy`, `GET /status`, `GET /logs/:id`, `POST /start/:id`, `/stop/:id`, `/restart/:id` |
| Tiempo real | `frontend/src/services/websocket.ts` (estado de contenedores) |
| Modelos Prisma | Admin, Colaborador, MypeEmpresa, ConfiguracionModulos, ContenedorLog, Ticket, AuditLog, LockoutAttempt |
| Páginas | Landing, Login, Dashboard, Generator, EmpresasControl, SistemaHome, SistemaVenta, SolicitarProyecto, Tickets, ColaboradorTickets, NotFound |
| Tests | Playwright (`frontend/e2e`), Storybook |

## 3. Arquitectura objetivo

```text
frontend/src/demo/
├── seed.ts       2 admins ficticios, 2 colaboradores, 5 empresas (restaurante, bodega, textil…) con módulos y logs, 8 tickets
├── store.ts      localStorage "demo:proyecto-saas:v1" + reset()
├── handlers.ts   Una entrada por endpoint de la tabla del §2 (misma forma JSON que el backend)
├── install.ts    Parche de window.fetch (y de Axios si se usa) para URLs que contengan "/api/"
├── dockerSim.ts  Simula deploy/start/stop/restart: cambia estados con setTimeout y agrega líneas a ContenedorLog
└── DemoBanner.tsx
```

- **Build:** `vite.config.ts` usa `base: "/projects/demos/proyecto-saas/"` cuando `VITE_DEMO_MODE=true`. `<BrowserRouter basename={import.meta.env.BASE_URL}>`. Script `build:demo` en `frontend/package.json` que deja la salida en `../out` (`demos/proyecto-saas/out`).
- **baseURL:** en modo demo `config.baseURL = ""`, para que las llamadas sean relativas (`/api/...`) y las capture `install.ts`.
- **WebSocket:** en modo demo `websocket.ts` no abre conexión. Se suscribe a eventos del store, que emite `dockerSim.ts`.
- **Auth:** login con botones "Entrar como Admin" y "Entrar como Colaborador". MFA desactivado.
- **PWA:** si `vite-plugin-pwa` está activo, desactivarlo en modo demo (mismo riesgo de scope que en Yvette).

## 4. Checklist (en orden)

- [ ] `vite.config.ts` condicional + `build:demo` + `basename` del router.
- [ ] `seed.ts` + `store.ts` + `install.ts`; `baseURL` vacío en demo.
- [ ] Handlers de auth y tickets.
- [ ] Handlers del orquestador + `dockerSim.ts` (estados `creando → corriendo → detenido / error`, logs).
- [ ] WebSocket desactivado en demo, con actualizaciones vía store.
- [ ] Generator → SistemaHome/SistemaVenta funcionan con la empresa recién creada (los módulos activos definen el menú).
- [ ] Banner demo + reset.
- [ ] `npm run build:demo` → `node scripts/publish-demo.mjs proyecto-saas` (raíz).
- [ ] Enlazar en el portafolio como **proyecto personal**: entrada `proyecto-saas` en `projects` de `src/lib/data.ts` (claves `PROJ_SAAS_*` en `src/i18n/{es,en,pt}.json`), categoría `businessManagement` en `Projects.tsx` e imagen en `public/projects/`.

## 5. Criterios de aceptación

1. `docker compose up` y `npm run dev` siguen funcionando con el backend real.
2. Flujo sin red: admin crea empresa → la ve pasar a "corriendo" con logs → abre su sistema y registra una venta → un colaborador atiende un ticket y el admin lo ve cerrado.
3. Ningún dato real de clientes, ni credenciales, ni URLs de Supabase en el build.
4. `lint`, `typecheck` y `build:demo` en verde.
