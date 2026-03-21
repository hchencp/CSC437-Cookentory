import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // This tells Vite: "If a request starts with /api, send it to the backend"
      "/api": {
        target: "http://localhost:3000", // Matches the PORT in your main.js
        changeOrigin: true,
        secure: false,
      },
      // You will need this later for Lab 24 image uploads
      "/uploads": {
        target: "http://localhost:3000",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
