import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  // GitHub Pages serve o projeto em https://<usuário>.github.io/<repo>/,
  // então os assets precisam ser referenciados sob esse subcaminho.
  base: '/portfolio-dev/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'es2020',
    cssMinify: true,
  },
});
