import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Configure Vite for the React development server.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  }
});