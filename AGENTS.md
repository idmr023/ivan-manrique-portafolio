# Portafolio Ivan Manrique — Guía para agentes

Este repositorio es el **padre** de todos los proyectos que se muestran en el portafolio.
Contiene el sitio del portafolio (raíz) y el código fuente de cada demo (`demos/`).

> **Antes de tocar una demo**, lee en este orden:
> 1. Este archivo (convenciones comunes).
> 2. [`demos/README.md`](demos/README.md) (catálogo y estado de cada demo).
> 3. El `DEMO.md` de la demo (qué hay que construir y cómo se valida).
> 4. El `AGENTS.md` propio de la demo (convenciones de su stack).

---

## 1. Mapa del repositorio

```text
/                         Portafolio (Next.js 15 + React 19 + Tailwind 3 + three.js)
├── src/
│   ├── app/              App Router: page.tsx, [locale]/, projects/, dashboard/
│   ├── components/       sections/, experience/ (3D, cursor, HUD), Skills/, dashboard/, layout/, ui/
│   ├── i18n/             es.json · en.json · pt.json + context.tsx/ui.ts
│   └── lib/
│       ├── data.ts             ← REGISTRO DE PROYECTOS (cards, modal, enlaces a demos)
│       └── projects-tracker.ts ← tablero de avance (/dashboard)
├── public/
│   ├── demo/                   Build estático de ripnel-demo (excepción histórica, basePath /demo)
│   └── projects/demos/<id>/    BUILDS ESTÁTICOS publicados de cada demo (se versionan)
├── demos/                      CÓDIGO FUENTE de cada demo (proyecto independiente, su propio package.json)
│   ├── ripnel-demo/            Next 16 · solo frontend
│   ├── ollas-demo/             Next 14 · solo frontend
│   ├── sharol-tienda/          Next 16 + Prisma         → ver DEMO.md
│   ├── cosmetologia-yvette/    Next 14 + Express + Drizzle → ver DEMO.md
│   ├── app-estudio-juridico/   React (CRA) + Express + Firebase → ver DEMO.md
│   └── proyecto-saas/          React 19 + Vite + Express + Prisma + Docker → ver DEMO.md
├── hackathons/                 CÓDIGO FUENTE de los proyectos de hackathon (sección Hackathons)
│   ├── ayni/                   Vite PWA + Firebase + Gemini (Hackathon UTP × El Comercio 2026) → ver DEMO.md
│   └── licitabien/             Solidity/Foundry + NestJS + Next 16 (ETH Lima 2026) → ver DEMO.md
├── scripts/publish-demo.mjs    Copia {demos,hackathons}/<id>/out → public/projects/demos/<id>
└── docs/                       CV (pdf/docx)
```

`tsconfig.json` excluye `demos/` y `hackathons/`, y `tailwind.config.mjs` solo escanea `src/`. **El portafolio nunca importa código de `demos/` ni de `hackathons/`.** Cada demo es un proyecto aislado.

> El `README.md` raíz todavía describe la versión antigua en Astro 4. El stack real es Next 15 (ver `package.json`). Actualizarlo es una tarea pendiente.

## 2. Comandos

| Dónde | Comando | Uso |
|---|---|---|
| raíz | `npm run dev` / `npm run build` / `npm run lint` | Portafolio |
| `demos/<id>` | `npm install && npm run dev` | Desarrollo normal de la demo (con su backend real si lo tiene) |
| `demos/<id>` | `npm run build:demo` | Build estático en modo demo → `demos/<id>/out/` *(script a crear en cada demo, ver §3)* |
| raíz | `node scripts/publish-demo.mjs <id>` | Publica `demos/<id>/out` en `public/projects/demos/<id>/` |

## 3. Convención de demos (obligatoria)

Todas las demos publicadas siguen el mismo contrato que `ollas-demo` y `ripnel-demo`:

1. **100 % navegador.** No hay backend, base de datos, autenticación real ni llamadas a APIs externas (Gemini, Telegram, Firebase, SMTP, Resend, Neon). La demo se sirve como archivos estáticos desde Vercel, dentro del portafolio.
2. **URL fija:** `/projects/demos/<id>/`, donde `<id>` es el nombre de la carpeta en `demos/`.
   - Next.js: `output: "export"`, `basePath: "/projects/demos/<id>"`, `trailingSlash: true`, `images: { unoptimized: true }`. **Solo cuando `NEXT_PUBLIC_DEMO_MODE=true`**, para que `npm run dev` y `npm run build` sigan funcionando con el backend real.
   - Vite: `base: "/projects/demos/<id>/"` y `HashRouter` (rutas en el hash: `index.html#/ruta`). El portafolio solo sirve el archivo `index.html` de la demo: con `BrowserRouter`, recargar en una ruta interna daría 404. Referencia: `hackathons/ayni` (`vite --mode demo`).
3. **Capa de datos simulada, misma forma en todas las demos.** Va en la carpeta `demo/` dentro del código cliente:
   ```text
   demo/
   ├── seed.ts      Datos ficticios (derivados del seed real, sin datos personales)
   ├── store.ts     Estado en memoria persistido en localStorage (clave "demo:<id>:v1"), con reset()
   ├── handlers.ts  Tabla { "GET /api/products": fn, "POST /api/orders": fn, ... }
   └── install.ts   Envuelve window.fetch: si la URL empieza con /api/ → handlers; si no → fetch real
   ```
   - `install.ts` se ejecuta una sola vez al arrancar (layout raíz o `main.tsx`), **solo si el modo demo está activo**.
   - Los handlers devuelven `new Response(JSON.stringify(body), { status, headers })` con **la misma forma JSON que la API real**. Así la UI no cambia.
   - Las rutas `/api/*` reales (route handlers de Next) **no entran al build estático**: el script `build:demo` las excluye (ver el `DEMO.md` de cada demo).
4. **Login demo:** botones "Entrar como Admin / Cliente / ..." sin contraseña. Nada de NextAuth, JWT ni Firebase Auth en modo demo.
5. **Banner fijo** visible en todas las páginas: `Modo demo · datos ficticios · [Reiniciar datos]` (llama a `store.reset()`).
6. **Datos ficticios siempre.** Prohibido publicar en la demo teléfonos, RUC, DNI, correos, nombres de colaboradores o fotos reales de clientes.
7. **Integraciones externas simuladas:** el bot de Telegram/IA es un widget de chat con respuestas guionizadas, el correo se muestra en una "bandeja simulada" y los pagos son un modal falso.

### Publicar una demo

```bash
cd demos/<id>
npm install
npm run build:demo                       # genera demos/<id>/out
cd ../..
node scripts/publish-demo.mjs <id>       # reemplaza public/projects/demos/<id>
npm run build                            # el portafolio debe seguir compilando
```

Después, enlazar la demo en `src/lib/data.ts` según su origen:
- **Trabajo para una empresa o cliente que figura en Experiencia** (Ripnel, Yvette, GreenLine…): campo `demo` del `ExperienceItem` correspondiente. Se muestra como "Demo:" en la terminal de Experiencia. **No** se duplica en Proyectos.
- **Hackathon:** entrada en `hackathons` de `src/lib/data.ts` (evento, fecha, rol, equipo, logros y stack), con textos `HACK_<ID>_*` en los tres idiomas. Se muestra en la sección **Hackathons** (`src/components/sections/Hackathons.tsx`, CP.06). El código va en `hackathons/<id>/` (no en `demos/`); `publish-demo.mjs` lo encuentra igual. **No** se duplica en Proyectos.
- **Proyecto personal o académico:** entrada en `projects` (`demo: '/projects/demos/<id>/index.html'`), su categoría en `src/components/sections/Projects.tsx` y, si aplica, `GRID_IDS` en `ProjectsGrid.tsx`.

En ambos casos, actualizar los textos en `src/i18n/{es,en,pt}.json` si usan claves i18n, y `src/lib/projects-tracker.ts`.

## 4. Reglas de seguridad

- **Nunca** versionar `.env`, `.env.local` ni `serviceAccount*.json` (ya están en `.gitignore`). Usar `.env.example` con valores vacíos.
- `demos/proyecto-saas`, `hackathons/ayni` y `hackathons/licitabien` se importaron con historial completo. Se revisó que no hubiera secretos: solo existen `.env.example`. En `hackathon-licitabien` nunca se versiona `PRIVATE_KEY`.
- **Nada de submódulos de git** dentro de `demos/` ni `hackathons/`: Netlify falla al clonar si hay un submódulo sin `.gitmodules` en la raíz. Las dependencias externas se descargan con un script (ej. `hackathons/licitabien/contracts/install-libs.sh`).
- `demos/app-estudio-juridico` se importó con su historial **reescrito** para quitar un `.env` con claves. **No hacer `git subtree pull` desde el repo original de esa demo**: volvería a traer el secreto. Desde ahora, `demos/` es la fuente de verdad de las tres demos importadas.
- La API key web de Firebase en `app-estudio-juridico` es pública por diseño. Igual debe estar restringida por dominio en Google Cloud y protegida con reglas de Firestore. En modo demo no se usa Firebase.

## 5. Flujo de trabajo para el agente

1. Trabajar **una demo a la vez**, siguiendo el checklist de su `DEMO.md` en orden.
2. Cada tarea termina con `npm run typecheck` (si existe), `npm run lint` y `npm run build:demo` en verde.
3. No modificar `public/projects/demos/<id>/` a mano: solo se cambia con `publish-demo.mjs`.
4. Al terminar una demo, actualizar su fila en `demos/README.md` (estado y fecha).
5. Commits en español con Conventional Commits y alcance de la demo: `feat(demo-sharol): capa de datos simulada`.
