import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' permet d'héberger le build dans n'importe quel sous-dossier
export default defineConfig({
  plugins: [react()],
  base: './',
});
