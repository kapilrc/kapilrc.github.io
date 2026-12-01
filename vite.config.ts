import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { ROUTES } from './scripts/routes.mjs';
import { buildStatsPlugin } from './scripts/vite-build-stats.mjs';

export default defineConfig({
  plugins: [react(), tailwindcss(), buildStatsPlugin({ routes: ROUTES })],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'client', 'src'),
      '@assets': path.resolve(import.meta.dirname, 'client', 'public'),
    },
  },
  root: path.resolve(import.meta.dirname, 'client'),
  build: {
    outDir: path.resolve(import.meta.dirname, 'client', 'dist'),
    emptyOutDir: true,
  },
  server: {
    fs: {
      strict: true,
      deny: ['**/.*'],
    },
  },
});
