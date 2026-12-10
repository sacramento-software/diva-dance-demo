import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// La base se define por entorno (VITE_BASE) para servir el mismo build en:
//  - GitHub Pages: https://<user>.github.io/<repo>/  -> VITE_BASE=/<repo>/ (lo fija el workflow)
//  - Vercel / dominio propio / local: raíz        -> sin definir (por defecto '/')
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_');
  return {
    base: env.VITE_BASE || '/',
    plugins: [react()],
    test: { environment: 'node' },
  };
});
