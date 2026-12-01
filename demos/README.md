# Catálogo de demos

Cada carpeta es un proyecto independiente. Las convenciones comunes (URL, modo demo, capa de datos simulada, publicación) están en [`../AGENTS.md`](../AGENTS.md).

| id | Proyecto | Stack original | Estado demo | Publicada en | Spec |
|---|---|---|---|---|---|
| `ripnel-demo` | ERP textil Ripnel | Next 16 · solo frontend | ✅ Publicada | `/demo/` *(excepción histórica)* | `ripnel-demo/README.md` |
| `ollas-demo` | SIGO-OLLAS (ollas comunes) | Next 14 · solo frontend | ✅ Publicada | `/projects/demos/ollas-demo/` | — |
| `sharol-tienda` | Sharol, tienda de joyas | Next 16 + Prisma + Postgres/SQLite | 🟡 Importada, falta modo demo | — | [`sharol-tienda/DEMO.md`](sharol-tienda/DEMO.md) |
| `cosmetologia-yvette` | Centro de Estética Yvette | Next 14 + Express + Drizzle/Neon + Telegram/Gemini | 🟡 Importada, falta modo demo | `/projects/demos/cosmetologia-yvette/` *(hoy: maqueta HTML antigua)* | [`cosmetologia-yvette/DEMO.md`](cosmetologia-yvette/DEMO.md) |
| `app-estudio-juridico` | Portal de estudio jurídico | React (CRA) + Express + Firebase | 🔴 Importada, código incompleto | — | [`app-estudio-juridico/DEMO.md`](app-estudio-juridico/DEMO.md) |
| `proyecto-saas` | SaaS Orchestrator (sistemas para MYPES) | React 19 + Vite + Express + Prisma + Docker | 🟡 Importada, falta modo demo | — | [`proyecto-saas/DEMO.md`](proyecto-saas/DEMO.md) |
| `../hackhaton/hackathon-ayni` | Ayni, Hackathon UTP × El Comercio 2026 | React 19 + Vite PWA + Firebase + Gemini | 🟡 Importada, falta modo demo | — *(sección Hackathones, solo código)* | [`DEMO.md`](../hackhaton/hackathon-ayni/DEMO.md) |
| `../hackhaton/hackathon-licitabien` | LicitaBien, ETH Lima Hackathon 2026 | Solidity/Foundry + NestJS + Next 16 + Wagmi | ✅ Demo externa en Vercel | Enlace externo *(sección Hackathones)* | [`DEMO.md`](../hackhaton/hackathon-licitabien/DEMO.md) |

Estados: ✅ publicada · 🟡 funciona con backend, falta convertirla a demo estática · 🔴 requiere reparar código antes de convertirla.

**Dónde se enlaza cada demo en el portafolio:**
- Trabajo para un cliente o empresa → **Experiencia** (`experience[].demo`).
- Proyecto personal → **Proyectos** (`projects`).
- Hackathon → **Hackathones** (`hackathons`, componente `src/components/sections/Hackathons.tsx`). El código de los hackathones vive en `../hackhaton/`, no en esta carpeta.

## Orden recomendado de trabajo

1. **`sharol-tienda`**: la más directa (una sola app Next y un `fetch('/api/...')` claro).
2. **`cosmetologia-yvette`**: la más completa (3 roles, ~40 pantallas). Reemplaza la maqueta HTML que hoy está publicada.
3. **`app-estudio-juridico`**: requiere reparar y migrar a Vite antes de convertirla.
4. **`proyecto-saas`**: Vite + un solo cliente HTTP. El trabajo fuerte es simular el orquestador de Docker.
5. **`hackathon-ayni`**: opcional. La tarjeta ya funciona solo con el enlace al código.

## Origen

`sharol-tienda`, `cosmetologia-yvette`, `app-estudio-juridico`, `proyecto-saas` (repo `proyecto_SAAS`), `hackathon-ayni` (repo `hackhaton-utp-comercio`) y `hackathon-licitabien` (repo `eth-hackathon-licitabien`) se importaron el 1 de diciembre de 2026 con `git subtree add` (conservan su historial). `app-estudio-juridico` se importó con el historial reescrito, sin `back-end/.env` ni `front-end/build/`. Desde esa fecha, **estas carpetas son la fuente de verdad**: no se sincronizan con los repos originales.
