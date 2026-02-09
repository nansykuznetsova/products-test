import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  base: '/products-test/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src'
    }
  }
});
