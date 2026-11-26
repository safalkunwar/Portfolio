import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  root: 'client',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './client/src'),
    },
  },
  server: {
    port: 5173,
    host: true,
  },
  build: {
    outDir: '../dist/public',
    emptyOutDir: true,
  },
  // The custom domain serves the site from the domain root.
  base: '/',
});
