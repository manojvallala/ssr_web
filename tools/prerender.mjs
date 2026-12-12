/* Search engines (SEO). Runs after `vite build` (npm run build) and changes only what visitors never see:

   1. Writes the whole page, as HTML text, into dist/index.html (<div id="root" data-pre>). Google, Bing, ChatGPT/Perplexity
      search and link previews then read the page's text without running JavaScript. It is the same React page in English,
      rendered once here. In the browser, main.jsx removes it behind the loading screen and draws the page exactly as before.
      In that copy nothing downloads early: videos and the map get no address, and pictures load lazily.
   2. Adds the FAQ as structured data (schema.org FAQPage), taken from the same texts the page shows (data/content.js).
   3. Writes dist/sitemap.xml (the page and its pictures) and adds its address to dist/robots.txt.
      These need the site's full address (SITE_URL, see tools/site-url.mjs). Without it they are skipped, with a warning. */

import { build } from 'vite';
import { readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SITE_URL } from './site-url.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = path.join(ROOT, 'dist');
const TMP = path.join(ROOT, 'node_modules', '.prerender');
const INDEX = path.join(DIST, 'index.html');
const MARK = '<div id="root"></div>';

process.env.NODE_ENV = 'production';

/* 1. the app, built to run in Node */
await build({
  root: ROOT,
  logLevel: 'warn',
  build: {
    ssr: 'src/entry-server.jsx',
    outDir: TMP,
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: 'entry-server.mjs' } },
  },
});

/* the few browser things the app reads while loading: a desktop screen, English, no saved choices */
let html = await readFile(INDEX, 'utf8');
globalThis.window = globalThis;
globalThis.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
globalThis.document = { title: (/<title>([^<]*)<\/title>/.exec(html) || [])[1] || '', documentElement: { lang: 'en' } };
if (!globalThis.navigator) globalThis.navigator = { userAgent: '' };

const app = await import(pathToFileURL(path.join(TMP, 'entry-server.mjs')).href);

/* the copy for search engines: nothing in it may download or play before the real page is drawn */
const prepare = (s) => s
  /* videos: no address, no poster (the real page picks the phone or desktop file) */
  .replace(/<video\b[^>]*>/g, (t) => t.replace(/\s(?:src|poster|autoplay|preload)(?:="[^"]*")?(?=[\s/>])/g, '').replace(/^<video/, '<video preload="none"'))
  .replace(/<source\b[^>]*>/g, (t) => t.replace(/\ssrc="[^"]*"/g, ''))
  /* the map */
  .replace(/<iframe\b[^>]*>/g, (t) => t.replace(/\ssrc="[^"]*"/g, ''))
  /* pictures: their real address (gallery ones are only in data-src), loaded only if on screen */
  .replace(/<img\b[^>]*>/g, (t) => {
    if (!/\ssrc="/.test(t)) t = t.replace(/\sdata-src="/, ' src="');
    if (!/\sloading="/.test(t)) t = t.replace(/^<img/, '<img loading="lazy"');
    return t;
  });

const page = prepare(app.render());
if (!/<h1[\s>]/.test(page) || !page.includes('id="faq"') || !page.includes('id="visit"')) {
  throw new Error('prerender: the page did not render as expected');
}
if (html.split(MARK).length !== 2) throw new Error('prerender: ' + MARK + ' not found exactly once in dist/index.html');
html = html.replace(MARK, () => '<div id="root" data-pre="">' + page + '</div>');

/* 2. FAQ as structured data, from the same English texts as the page */
const ld = (o) => '<script type="application/ld+json">' + JSON.stringify(o).replace(/</g, '\\u003c') + '</script>';
const faq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  ...(SITE_URL && { '@id': SITE_URL + '/#faq', url: SITE_URL + '/' }),
  mainEntity: app.FAQS.map(([q, a]) => ({ '@type': 'Question', name: app.dec(q), acceptedAnswer: { '@type': 'Answer', text: app.dec(a) } })),
};
html = html.replace('</head>', () => ld(faq) + '\n</head>');
await writeFile(INDEX, html);

/* 3. sitemap (with the page's pictures) and robots.txt */
if (SITE_URL) {
  const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const pics = [...new Set([...page.matchAll(/<img\b[^>]*?\ssrc="([^"]+)"/g)].map((m) => m[1]))]
    .filter((src) => /\.(jpe?g|png|webp)$/i.test(src))
    .map((src) => new URL(src, SITE_URL + '/').href);
  const today = new Date().toISOString().slice(0, 10);
  await writeFile(path.join(DIST, 'sitemap.xml'), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    '  <url>',
    `    <loc>${xml(SITE_URL + '/')}</loc>`,
    `    <lastmod>${today}</lastmod>`,
    ...pics.map((p) => `    <image:image><image:loc>${xml(p)}</image:loc></image:image>`),
    '  </url>',
    '</urlset>',
    '',
  ].join('\n'));
  const robotsFile = path.join(DIST, 'robots.txt');
  const robots = await readFile(robotsFile, 'utf8');
  if (!/^sitemap:/im.test(robots)) await writeFile(robotsFile, robots.replace(/\s*$/, '\n') + 'Sitemap: ' + SITE_URL + '/sitemap.xml\n');
} else {
  console.warn('prerender: SITE_URL is not set, so sitemap.xml was not written (fine for a local build). See tools/site-url.mjs.');
}

await rm(TMP, { recursive: true, force: true });
console.log(`prerender: page written into dist/index.html (${Math.round(page.length / 1024)} KB of HTML)` + (SITE_URL ? ', sitemap.xml for ' + SITE_URL : ''));
