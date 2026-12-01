# Portal Estudio Jurídico — Convenciones para agentes

Vive dentro del portafolio en `demos/app-estudio-juridico`. Las reglas comunes de demos están en `../../AGENTS.md`, y **qué hay que construir** está en [`DEMO.md`](DEMO.md). Léelos antes de cambiar código.

## Dominio

Estudio de abogados familiar en Perú. Roles: `cliente` (consulta sus casos) y `abogado` (gestiona casos y agenda).
Modelo (Firestore, ver `docs/2_Base_de_Datos.md`):
- `usuarios` (nombre, dni, email, rol)
- `servicios` (catálogo de servicios legales)
- `casos` (cliente, abogado, materia, estado, fechas) con subcolecciones `eventos` (timeline) y `documentos`

Los requerimientos funcionales RF-01 a RF-xx están en `docs/4_Requerimientos.md`. No inventar funcionalidades que contradigan ese documento sin anotarlo.

## Stack

- Hoy: React 18 con CRA (`front-end/`) y Firebase (Auth + Firestore). Express en `back-end/` (incompleto).
- Objetivo: Vite + React Router 6 + Tailwind, con una capa `src/data/` que abstrae Firebase o el modo demo (ver `DEMO.md` §3).

## Reglas

- Los componentes **no** importan `firebase/*` directamente: siempre pasan por `src/data`.
- Nunca versionar `.env` ni `serviceAccountKey.json`. Usar `.env.example`.
- No agregar llamadas a OpenAI desde el frontend. Cualquier LLM real va en el backend.
- Textos de la UI en español (Perú). Fechas en formato `dd/mm/aaaa` y zona horaria `America/Lima`.
- Datos de demo ficticios: nombres, DNI (8 dígitos inventados), expedientes y juzgados verosímiles pero no reales.

## Comandos (después de la migración a Vite)

```bash
cd front-end
npm install
npm run dev          # desarrollo con Firebase real (requiere .env)
npm run build:demo   # build estático en modo demo → ../out
npm test             # Vitest
```
