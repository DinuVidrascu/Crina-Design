import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Pluginul oficial pentru React
  plugins: [react()],
  // Rulăm pe 3000 ca să păstrăm portul cu care te-ai obișnuit pe local
  server: {
    port: 3000,
    open: true,
  },
  // Vercel se obișnuise cu folderul "build" în loc de "dist" de la vechiul CRA
  build: {
    outDir: 'build'
  }
});
