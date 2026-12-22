import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Relative base: the build works from any folder (Live Server, AWS Amplify, GitHub Pages).
export default defineConfig({
  base: "./",
  plugins: [react()],
  worker: { format: "es" },
  build: { outDir: "../site", emptyOutDir: true, target: "es2022", chunkSizeWarningLimit: 700 },
});
