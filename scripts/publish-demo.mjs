#!/usr/bin/env node
// Publica el build estático de una demo dentro del portafolio.
// Uso: node scripts/publish-demo.mjs <id>
// Busca la carpeta <id> en demos/ o en hackathons/ y copia
// <carpeta>/<id>/out  →  public/projects/demos/<id>  (reemplaza el contenido anterior).

import { existsSync, rmSync, cpSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SOURCE_DIRS = ["demos", "hackathons"];

const id = process.argv[2];
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

if (!id || !/^[a-z0-9-]+$/.test(id)) {
  console.error(`Uso: node scripts/publish-demo.mjs <id>   (id = carpeta en ${SOURCE_DIRS.join("/ o ")}/, kebab-case)`);
  process.exit(1);
}

const parent = SOURCE_DIRS.find((d) => existsSync(join(root, d, id)));
if (!parent) {
  console.error(`No existe ${SOURCE_DIRS.map((d) => `${d}/${id}`).join(" ni ")}`);
  process.exit(1);
}

const src = join(root, parent, id, "out");
const dest = join(root, "public", "projects", "demos", id);

if (!existsSync(join(src, "index.html"))) {
  console.error(`No hay build en ${parent}/${id}/out (falta index.html). Ejecuta antes: cd ${parent}/${id} && npm run build:demo`);
  process.exit(1);
}

rmSync(dest, { recursive: true, force: true });
cpSync(src, dest, { recursive: true });

const count = readdirSync(dest, { recursive: true }).length;
console.log(`Publicado ${parent}/${id}/out → public/projects/demos/${id} (${count} entradas)`);
console.log(`URL: /projects/demos/${id}/`);
