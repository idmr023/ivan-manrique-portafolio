#!/usr/bin/env node
// Publica el build estático de una demo dentro del portafolio.
// Uso: node scripts/publish-demo.mjs <id>
// Copia demos/<id>/out  →  public/projects/demos/<id>  (reemplaza el contenido anterior).

import { existsSync, rmSync, cpSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const id = process.argv[2];
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

if (!id || !/^[a-z0-9-]+$/.test(id)) {
  console.error("Uso: node scripts/publish-demo.mjs <id>   (id = carpeta en demos/, kebab-case)");
  process.exit(1);
}

const src = join(root, "demos", id, "out");
const dest = join(root, "public", "projects", "demos", id);

if (!existsSync(join(root, "demos", id))) {
  console.error(`No existe demos/${id}`);
  process.exit(1);
}
if (!existsSync(join(src, "index.html"))) {
  console.error(`No hay build en demos/${id}/out (falta index.html). Ejecuta antes: cd demos/${id} && npm run build:demo`);
  process.exit(1);
}

rmSync(dest, { recursive: true, force: true });
cpSync(src, dest, { recursive: true });

const count = readdirSync(dest, { recursive: true }).length;
console.log(`Publicado demos/${id}/out → public/projects/demos/${id} (${count} entradas)`);
console.log(`URL: /projects/demos/${id}/`);
