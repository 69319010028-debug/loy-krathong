import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig({
  base: './', // Use relative paths for flexible GitHub Pages deployment
  server: {
    port: 5173,
    host: true
  }
});
