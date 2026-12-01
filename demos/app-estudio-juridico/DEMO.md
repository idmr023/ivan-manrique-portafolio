# DEMO.md — Portal de Estudio Jurídico

> Spec para reparar esta app y convertirla en una demo estática del portafolio.
> Convenciones comunes: [`../../AGENTS.md`](../../AGENTS.md) §3. Convenciones del stack: [`AGENTS.md`](AGENTS.md). Diseño original: `docs/1_Arquitectura.md` a `docs/4_Requerimientos.md`.

## 1. Objetivo

Publicar en `/projects/demos/app-estudio-juridico/` un portal jurídico con dos caras:
- **Cliente:** ve sus casos, la línea de tiempo de cada caso, los documentos y las próximas audiencias, y consulta a un asistente.
- **Abogado:** gestiona casos, clientes, servicios y la agenda, y tiene un **"Asistente invisible"** que extrae fechas de correos (ver §5).

**Mensaje para el reclutador:** digitalización de un estudio jurídico real con automatización práctica. Muestra criterio de producto (adopción gradual de tecnología), no solo CRUD.

## 2. Estado actual (verificado el 1 de diciembre de 2026). Requiere reparación

| Problema | Detalle |
|---|---|
| Dependencias faltantes | `front-end/src/App.js` usa `react-router-dom` y un `GlobalStyle` (probablemente `styled-components`), pero `front-end/package.json` solo declara `firebase`, `react`, `react-dom`, `react-scripts` y `web-vitals` |
| Backend roto | `back-end/server.js` importa `./routes/authRoutes`, `./routes/casoRoutes` y `./routes/servicioRoutes`, que **no existen**. `config/db.js` importa `./firebase`, que **tampoco existe**. Solo existe `contactRoutes` |
| Restos de un curso | En `App.js`, rutas `/carrito/novela`, `/carrito/fantasía`, `/carrito/aventuras` y `/carrito/others`, y la página `pages/productos` con OrderCard y CheckoutSideMenu (era una tienda de libros) |
| CRA | `react-scripts` está deprecado. Imports absolutos vía `jsconfig.json` (`pages/...`) |
| Duplicados `-Ivan` que difieren | `package-Ivan.json` (raíz y front-end), `package-lock-Ivan.json`, `public/index-Ivan.html`, `src/firebaseConfig-Ivan.js`, `tailwind.config-Ivan.js`. Los idénticos ya se borraron |
| Firebase | `src/firebaseConfig.js` contiene la config web (es pública por diseño). Firestore se usa directamente desde `ListaDeCasos`, `CasosDetalles`, `SignIn`, `ChatbotWidget`, `ContactForm`, `EmailSender` y `CarritoContext` |
| Seguridad | El `.env` original (OpenAI y SMTP) se quitó del historial al importar. **Las claves deben rotarse en el origen** |

## 3. Arquitectura objetivo

```text
demos/app-estudio-juridico/
├── front-end/                  Vite + React 18 + React Router 6 + Tailwind (JS; TS opcional)
│   ├── vite.config.js          base condicional + alias (pages, componentes, contexts, ui, utils, landing)
│   └── src/
│       ├── data/               ← CAPA DE ACCESO A DATOS (nueva): casosApi, serviciosApi, authApi, contactoApi, agendaApi
│       │   ├── firebase/       Implementación real (Firestore/Auth), extraída de los componentes
│       │   └── demo/           seed.js · store.js · implementación en memoria con la misma interfaz
│       └── ...
├── back-end/                   Se conserva como referencia. NO forma parte de la demo (ver §4.4)
├── scripts/build-demo.mjs
└── docs/
```

En esta demo no hay `fetch('/api/...')` que interceptar: los componentes llaman a Firestore directamente. Por eso la capa simulada es **un adaptador** (`src/data/index.js` exporta la implementación `firebase` o la `demo` según `import.meta.env.VITE_DEMO_MODE`), no un parche de `fetch`.

## 4. Checklist (en orden)

### 4.1 Reparar y migrar
- [ ] Migrar de CRA a Vite: `index.html` en la raíz de `front-end/`, `src/main.jsx`, alias equivalentes a `jsconfig.json`, variables `REACT_APP_*` → `VITE_*`.
- [ ] Declarar en `package.json` todas las dependencias realmente importadas (`react-router-dom`, `styled-components` si aplica, etc.). Verificar con `npx depcheck`.
- [ ] Revisar los archivos `-Ivan` que difieren, conservar lo útil y **borrarlos**.
- [ ] Eliminar el resto de la tienda de libros (rutas `/carrito/*`, `pages/productos`, `CarritoContext`) o convertirlo en "Catálogo de servicios legales" con solicitud de consulta.
- [ ] Renombrar `TodoContext` según lo que realmente guarda.

### 4.2 Capa de datos
- [ ] Crear `src/data/` con interfaces: `authApi` (login, logout, me, registro), `casosApi` (listar por cliente o abogado, detalle, eventos, documentos, crear y actualizar), `serviciosApi`, `contactoApi`, `agendaApi`.
- [ ] Mover las llamadas a Firestore de los componentes a `src/data/firebase/`. Los componentes solo usan `src/data`.
- [ ] Implementar `src/data/demo/` con `store.js` (localStorage `demo:app-estudio-juridico:v1`) + `reset()`.

### 4.3 Funcionalidad de la demo
- [ ] Login con dos botones: **Cliente** y **Abogado**.
- [ ] Cliente: `/cuenta`, `/cuenta/casos`, `/cuenta/casos/:caso_id` (timeline, documentos descargables de ejemplo y próxima audiencia).
- [ ] Abogado: panel con casos por estado, agenda semanal y alta y edición de casos y eventos.
- [ ] `ChatbotWidget`: respuestas guionizadas sobre el caso abierto (estado, próxima fecha, documentos pendientes). Sin OpenAI.
- [ ] Contacto (`ContactForm` y `EmailSender`): el envío se guarda en una bandeja simulada visible para el abogado.
- [ ] Asistente invisible (§5).
- [ ] `DemoBanner` + router con `basename="/projects/demos/app-estudio-juridico"` en modo demo.
- [ ] `scripts/build-demo.mjs` → `vite build` con `VITE_DEMO_MODE=true` y salida en `demos/app-estudio-juridico/out`.
- [ ] Publicar con `node scripts/publish-demo.mjs app-estudio-juridico` y registrar en `src/lib/data.ts` y `projects-tracker.ts`.

### 4.4 Backend (fuera de la demo)
- [ ] Decidir: (a) completar las rutas faltantes según `docs/3_API.md`, o (b) marcar `back-end/` como obsoleto y dejar Firebase como único backend. Recomendado: **(b)**, porque la app real ya usa Firestore desde el cliente y el backend solo aportaba el correo de contacto y el chat.
- [ ] Crear `back-end/.env.example` con las claves vacías (`PORT`, `FRONTEND_URL`, `OPENAI_API_KEY`, `SMTP_*`, `CONTACT_EMAIL`).

## 5. Asistente invisible (rescatado de `proyecto-automatizacion-estudio-abogado`)

Ese repo se va a eliminar. Esta es la parte de su plan que vive aquí como funcionalidad demostrable:

| Fase del plan original | En la demo |
|---|---|
| **1. Anotador de fechas:** n8n lee el correo, busca "audiencia", "vencimiento", "notificación judicial", "reunión" o "cita" con fecha y hora, y avisa | Vista **"Bandeja"** con 8 a 10 correos ficticios. El botón **"Procesar"** ejecuta un extractor en JS (regex de palabras clave + fechas en español: "15 de enero", "15/01/2027", "a las 10:00 horas") y muestra la fecha propuesta, el tipo de evento y el caso sugerido |
| **2. Archivador de adjuntos:** sube cada adjunto con el nombre `[AAAA-MM-DD] - [Cliente] - [Asunto].pdf` | Los adjuntos de la bandeja se "archivan" en el caso detectado, con ese formato de nombre |
| **3. Calendario digital:** el evento se crea directo en el calendario | El abogado confirma la propuesta y el evento aparece en su agenda y en la timeline del caso |
| **4. Asistente de redacción:** borrador de respuesta a partir de una nota corta | Botón "Borrador de respuesta" con plantillas por tipo de correo (sin LLM en la demo) |

Principio de producto que hay que mostrar en la UI: **el abogado no aprende una herramienta nueva, solo confirma**. Toda propuesta automática requiere un clic de confirmación.

El extractor debe tener tests unitarios con al menos 10 frases reales de correos judiciales (ficticias pero realistas).

## 6. Criterios de aceptación

1. `npm run dev` (modo normal) arranca sin errores de módulos faltantes.
2. `npm run build:demo` genera `out/index.html` y la navegación directa a `/projects/demos/app-estudio-juridico/cuenta/casos` funciona tras publicar (fallback de rutas: `404.html` que redirige al `index.html`, o `HashRouter` si no hay alternativa).
3. Sin red: el cliente ve 3 casos con timeline; el abogado procesa la bandeja, confirma 2 fechas y estas aparecen en la agenda y en la timeline del cliente.
4. No hay llamadas a Firebase, OpenAI ni SMTP en modo demo (verificar en la pestaña Network).
5. No queda ningún archivo `-Ivan` ni rutas de la tienda de libros.
