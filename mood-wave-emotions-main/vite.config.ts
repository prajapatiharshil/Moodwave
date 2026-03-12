import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import basicSsl from "@vitejs/plugin-basic-ssl";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 5173, // Default Vite port (usually available)
    https: false, // Use HTTP for local development (Spotify requires http://localhost)
    strictPort: false, // Allow Vite to find next available port if this one is taken
    allowedHosts: [
      'localhost',
      '.ngrok-free.app',
      '.ngrok.io',
      '.ngrok.app',
    ], // Allow ngrok hosts
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(), 
    basicSsl(), // Proper SSL certificate handling
    mode === "development" && componentTagger()
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
