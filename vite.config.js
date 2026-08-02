import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site now has real client-side routes (/attendee, /posters), so asset
// URLs must be absolute from the deployed root rather than relative to the
// current route -- a relative base broke once pages could live one path
// segment deep. Update GH_PAGES_BASE if the repo is ever renamed or moved
// to a custom domain (custom domain / user page => '/').
const GH_PAGES_BASE = '/recal-hyd-website/';

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? GH_PAGES_BASE : '/',
  server: {
    port: 5173,
    open: false
  }
}));
