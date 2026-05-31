import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/produits": "http://backend:5000",
      "/categories": "http://backend:5000",
      "/mouvements": "http://backend:5000",
    },
  },
});
