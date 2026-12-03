import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/* The site's public address, for link previews (WhatsApp, Facebook ...) and Google, which need full URLs.
   Set SITE_URL (e.g. https://www.ssrricemill.in) once there is a custom domain; until then Vercel's and Render's
   own production address is used automatically. Written into index.html wherever it says __SITE_URL__. */
const SITE_URL = (
  process.env.SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : '')
  || process.env.RENDER_EXTERNAL_URL
  || ''
).replace(/\/+$/, '');

// Media lives in public/assets (served at /assets/... exactly as before);
// Vite's own JS/CSS bundles go to /static so the two never mix.
export default defineConfig({
  plugins: [
    react(),
    { name: 'site-url', transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', SITE_URL) },
  ],
  build: {
    outDir: 'dist',
    assetsDir: 'static',
  },
  server: { port: 5173 },
  preview: { port: 5173 },
});
