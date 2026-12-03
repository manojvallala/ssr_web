import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState } from 'react';
import { loadPack, PACKS } from './data/langs.js';

/* English / తెలుగు / हिंदी / ಕನ್ನಡ. The saved choice is applied to <html lang> by a tiny script in index.html before
   anything paints (main.jsx waits for a Hindi or Kannada pack before the first render); React picks it up from there.
   Every text written in the page goes through tr(), which swaps it for the chosen language's version from that
   pack's T table (keeping the text's surrounding spaces). Lists (FAQ, story, finder ...) come from the pack, P. */

const TITLE_EN = document.title;
const norm = (s) => s.replace(/\s+/g, ' ').trim();
const own = (o, k) => o && Object.prototype.hasOwnProperty.call(o, k);

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => (PACKS[document.documentElement.lang] ? document.documentElement.lang : 'en'));

  // apply before paint so translated text never shows with English typography (html[lang=..] rules)
  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    document.title = PACKS[lang].title || TITLE_EN;
  }, [lang]);

  const choose = useCallback((code) => {
    try { localStorage.setItem('ssr-lang', code); } catch (e) { /* storage blocked: still switch */ }
    return loadPack(code).then(() => setLang(code), () => { /* offline: stay on the current language */ });
  }, []);

  const value = useMemo(() => {
    const P = PACKS[lang], T = P.T;
    /** text swap: same text in English; otherwise from the pack, keeping leading/trailing spaces */
    const tr = (s) => {
      if (!T) return s;
      const k = norm(s);
      if (!k || !own(T, k)) return s;
      return s.match(/^\s*/)[0] + T[k] + s.match(/\s*$/)[0];
    };
    /** attribute swap (alt / aria-label): whole value */
    const ta = (s) => (T && own(T, norm(s)) ? T[norm(s)] : s);
    /** WhatsApp link: message in the chosen language when available */
    const wa = (href) => {
      if (!P.WA) return href;
      const u = new URL(href);
      const msg = u.searchParams.get('text');
      if (msg && own(P.WA, msg)) u.searchParams.set('text', P.WA[msg]);
      return u.toString();
    };
    return { lang, P, choose, tr, ta, wa };
  }, [lang, choose]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
