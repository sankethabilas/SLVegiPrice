import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    host: true,
    // Auth API (server/) on the same origin in dev, so its session cookie is first-party
    proxy: {
      '/api': 'http://localhost:4000'
    }
  }
});
