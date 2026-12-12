import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { loadPack, PACKS } from './data/langs.js';
import './styles.css';

/* In a production build #root already holds the page as plain HTML, for search engines (tools/prerender.mjs).
   It is removed here, behind the loading screen, and the page is drawn exactly as before. */
const el = document.getElementById('root');
const render = () => {
  el.replaceChildren();
  el.removeAttribute('data-pre');
  createRoot(el).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
};

/* a returning Hindi / Kannada visitor: fetch that language first (behind the loading screen), so the page
   never flashes English. If it can't be fetched, fall back to English. */
const saved = document.documentElement.lang;
if (saved && !PACKS[saved]) loadPack(saved).catch(() => { document.documentElement.lang = 'en'; }).then(render);
else render();
