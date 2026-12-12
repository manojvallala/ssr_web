/* The site's public address. Link previews (WhatsApp, Facebook ...), the canonical link and the sitemap need full URLs.
   Set SITE_URL (e.g. https://www.ssrricemill.in) once there is a custom domain. Until then Vercel's and Render's
   own production address is used automatically.
   Used by vite.config.js (written into index.html wherever it says __SITE_URL__) and tools/prerender.mjs (sitemap). */
export const SITE_URL = (
  process.env.SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : '')
  || process.env.RENDER_EXTERNAL_URL
  || ''
).replace(/\/+$/, '');
