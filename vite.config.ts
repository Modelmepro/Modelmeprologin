import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { stripeCheckout } from "./server/stripeCheckout.ts";

export default defineConfig({
  plugins: [react(), stripeCheckout()],
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
    strictPort: true,
  },
});
