// Config vacía a propósito. Tailwind 4 se procesa con @tailwindcss/vite (vite.config.ts).
// Sin este archivo, Vite busca hacia arriba y toma el postcss.config.mjs del portafolio
// (Tailwind 3), y el build falla con "@layer base is used but no matching @tailwind base".
export default { plugins: {} };
