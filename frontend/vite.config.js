import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Збірка потрапляє у ../static — звідти її віддає FastAPI (Python-запуск без Node).
// Під час розробки (npm run dev) запити /api проксуються на бекенд.
export default defineConfig({
  plugins: [react()],
  build: { outDir: "../static", emptyOutDir: true },
  server: { port: 5173, proxy: { "/api": "http://127.0.0.1:8000" } },
});
