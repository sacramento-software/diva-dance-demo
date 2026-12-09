import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages sirve el sitio en https://<user>.github.io/<repo>/
export default defineConfig({
  base: '/diva-dance-demo/',
  plugins: [react()],
  test: { environment: 'node' },
});
