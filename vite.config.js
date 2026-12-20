import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' ensures assets and routes resolve correctly on GitHub Pages
// regardless of whether the site is hosted at a user root or a project subpath.
export default defineConfig({
  plugins: [react()],
  base: './',
});
