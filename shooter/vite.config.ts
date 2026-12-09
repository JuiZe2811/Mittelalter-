import { defineConfig } from 'vite';

// base './' damit das Spiel aus jedem Unterordner (z. B. GitHub Pages) läuft.
export default defineConfig({
  base: './',
  build: {
    target: 'es2020',
    outDir: 'dist',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 1500,
    sourcemap: false,
  },
  server: { host: true, port: 5173 },
});
