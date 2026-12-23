import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Relative base: the build works from any folder (Live Server, AWS Amplify, GitHub Pages).
export default defineConfig({
  base: "./",
  plugins: [
    react(),
    {
      // index.html sends people who open it with Live Server to the built site. Vite itself must not do that.
      name: "source-only",
      transformIndexHtml: { order: "pre", handler: (html) => html.replace(/<!-- source-only[\s\S]*?<!-- \/source-only -->\s*/, "") },
    },
  ],
  // The backend and the code runner come from Docker: docker compose up.
  server: { proxy: { "/api": process.env.API ?? "http://localhost:8080" } },
  worker: { format: "es" },
  // Only the SQL worker uses it, so Vite would find it late and reload the page in the middle of a lesson.
  optimizeDeps: { include: ["sql.js"] },
  build: { outDir: "../site", emptyOutDir: true, target: "es2022", chunkSizeWarningLimit: 700 },
});
