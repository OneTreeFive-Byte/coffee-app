import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  devtools: {
    // Aplica los devtools solo en modo servir (no en build)
    apply: 'serve',
  },
  plugins: [
    react({
      // Activa el React Compiler directamente aquí
      babel: {
        plugins: ['react-compiler']
      }
    })
  ],
});
