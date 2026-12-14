import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  build: {
    outDir: "dist/client",
    rollupOptions: {input: {corporate:"index.html", school:"school/index.html"}},
  },
  optimizeDeps: {
    include: ["react", "react-dom/client"],
  },
  server: {
    // Local only. Exposing the dev server to the network (CVE-2026-140097) lets
    // anyone who can reach it read files and run code on this machine.
    host: "127.0.0.1",
    warmup: {
      clientFiles: ["./src/main.jsx"],
    },
  },
  plugins: [react(), tailwindcss()],
});
