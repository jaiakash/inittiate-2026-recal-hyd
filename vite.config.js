import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// This site is deployed to two hosts that serve it from different paths:
//
//   Vercel        https://inittiate-2026-recal-hyd.vercel.app/   -> served at "/"
//   GitHub Pages  https://jaiakash.github.io/inittiate-2026-recal-hyd/  -> served at "/inittiate-2026-recal-hyd/"
//
// The site has real client-side routes (/attendee, /posters), so asset URLs
// must be absolute from the deployed root -- which means the base can't be a
// single hardcoded value. It defaults to "/" (correct for Vercel and for local
// dev) and is overridden via the VITE_BASE env var by the GitHub Pages
// workflow only. If you add another host or rename the repo, set VITE_BASE in
// that host's build settings rather than editing this file.
export default defineConfig(() => ({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
  server: {
    port: 5173,
    open: false
  }
}));
