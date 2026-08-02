import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative base so the built assets resolve correctly whether the site is
  // served from a GitHub Pages project path (e.g. /recal-hyd-website/) or a
  // custom domain at the root.
  base: './',
  server: {
    port: 5173,
    open: false
  }
});
