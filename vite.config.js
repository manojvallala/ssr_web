import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
/* the site's public address (set SITE_URL for a custom domain): written into index.html wherever it says __SITE_URL__ */
import { SITE_URL } from './tools/site-url.mjs';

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
