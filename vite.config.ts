import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config

// @TODO: Check VitePWA setup once app is more mature

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "dist", // <-- make sure this is 'dist'
  },
});
