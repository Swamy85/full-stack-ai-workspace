
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Use a predictable local development port.
export default defineConfig({
  plugins: [react()],
  server: {
    host: "localhost",
    port: 5173,
    strictPort: true
  }
});
