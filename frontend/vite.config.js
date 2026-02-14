import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 4016,
    proxy: { '/api': { target: 'http://localhost:4015', changeOrigin: true } },
  },
});
