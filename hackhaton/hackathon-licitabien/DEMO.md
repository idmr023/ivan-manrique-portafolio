# DEMO.md — LicitaBien (ETH Lima Hackathon 2026)

> Convenciones comunes: [`../../AGENTS.md`](../../AGENTS.md) §3. Arquitectura: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md). Historial: [`docs/CHANGELOG.md`](docs/CHANGELOG.md).

## 1. Dónde se muestra

En la sección **Hackathones** del portafolio (entrada `licitabien` en `hackathons` de `src/lib/data.ts`, textos `HACK_LICITABIEN_*`). Ya **no** está en Proyectos.

La tarjeta enlaza a la demo desplegada en Vercel (`PROJ_LICITABIEN_DEMO`) y al código en `hackhaton/hackathon-licitabien`.

## 2. Estado actual

- Monorepo: `contracts/` (Solidity + Foundry, `BlindBidVault`), `backend/` (NestJS + Prisma + Postgres), `frontend/` (Next 16 + Wagmi/viem + RainbowKit).
- Red: Arbitrum Sepolia. IA: OpenRouter (Llama 3.1 Nemotron). Credenciales: EAS.
- Despliegue: frontend en Vercel; backend con `render.yaml`.

## 3. Decisión sobre la demo

La demo **en vivo** depende de testnet, de una wallet y del backend en Render. Si alguno se cae, la tarjeta muestra un enlace roto. Opciones, en orden de preferencia:

1. **Mantener el enlace externo** y comprobar cada mes que responde. Es lo más barato.
2. **Demo estática "modo recorrido"** en `/projects/demos/hackathon-licitabien/`:
   - Build de `frontend/` con `output: "export"` y `basePath`.
   - Wallet simulada: dirección fija, sin firma.
   - Contrato simulado: commit/reveal en el store, con hashes calculados en el cliente.
   - Respuestas de la API y del `aiScore` desde `src/demo/`.
   - Guion: publicar licitación → 3 ofertas selladas → revelación → adjudicación por puntaje compuesto → credencial EAS emitida.

## 4. Seguridad

- Nunca versionar `PRIVATE_KEY`, `.env` ni `.env.local` (los `.env.example` están vacíos).
- Las direcciones de contratos en testnet son públicas: pueden quedarse.
