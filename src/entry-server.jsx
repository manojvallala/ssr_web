/* Build time only (tools/prerender.mjs): the page as HTML text, in English, for search engines and link previews
   that do not run JavaScript. Visitors never see it: main.jsx removes it and draws the page as usual. */
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export { FAQS } from './data/content.js';
export { dec } from './util.js';

export const render = () => renderToString(<App />);
