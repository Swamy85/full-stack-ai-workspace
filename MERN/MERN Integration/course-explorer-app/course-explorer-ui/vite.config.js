
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Configure Vite to build and serve the React application.
export default defineConfig({
  plugins: [react()],
  server: {
    host: "localhost",
    port: 5173,
    strictPort: true
  }
});
