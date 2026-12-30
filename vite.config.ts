import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vitest/config";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    // Simuliert einen Browser, damit Komponenten angezeigt werden koennen
    environment: "jsdom",
    // test, expect und vi sind damit ohne Import verfuegbar
    globals: true,
    setupFiles: "./src/test-setup.ts",
  },
});
