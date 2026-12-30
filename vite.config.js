import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { pageFiles } from './page-files.js';

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), pageFiles()],
});
