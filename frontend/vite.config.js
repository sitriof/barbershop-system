//frontend/vite.config.js

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import electron from 'vite-plugin-electron';

export default defineConfig(({ command }) => ({
  plugins: [
    react(),

    /* Activa Electron:
       – siempre en build
       – o en dev si defines VITE_ELECTRON=1             */
    (process.env.VITE_ELECTRON === '1' || command === 'build')
      ? electron({
          main:    { entry: 'electron/main.js' },
          preload: { input: 'electron/preload.js' },
        })
      : null,
  ].filter(Boolean),

  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:3000' },   // ¡backend intacto!
  },
}));

