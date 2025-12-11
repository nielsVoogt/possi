import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // esbuild: {
  //   drop: ["console", "debugger"],
  // },
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "dist", // <-- make sure this is 'dist'
  },
});
