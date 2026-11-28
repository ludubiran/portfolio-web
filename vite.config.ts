import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages: o endereço do site é https://USUARIO.github.io/REPOSITORIO/.
// A variável VITE_BASE é definida pelo workflow de deploy (/NOME-DO-REPOSITORIO/).
// Localmente e com domínio próprio, o valor padrão "/" funciona.
export default defineConfig({
  base: process.env.VITE_BASE ?? "/",
  plugins: [react()],
  build: { sourcemap: false, chunkSizeWarningLimit: 700 },
});
