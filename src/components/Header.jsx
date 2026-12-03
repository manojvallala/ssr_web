import { useCallback, useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { LANGS } from '../data/langs.js';
import { PHONE_TEL, PHONE_TEXT } from '../data/config.js';
import { Icon } from './Icons.jsx';
import Social from './Social.jsx';
import { WA_VISIT } from './Visit.jsx';

const NAV = [['#shop', 'Our rice'], ['#gallery', 'Gallery'], ['#story-intro', 'Our story'], ['#about', 'About'], ['#faq', 'FAQ'], ['#visit', 'Visit']];

/* header language picker: globe + current language; opens a list of all four, each written in its own script */
function LangMenu() {
  const { lang, choose, ta } = useLang();
  const [open, setOpen] = useState(false);
  const wrap = useRef(null), btn = useRef(null);
  const cur = LANGS.find((l) => l[0] === lang);

  useEffect(() => {
    if (!open) return undefined;
    const out = (e) => { if (!wrap.current.contains(e.target)) setOpen(false); };
    const key = (e) => { if (e.key === 'Escape') { setOpen(false); btn.current.focus(); } };
    document.addEventListener('pointerdown', out);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', out); document.removeEventListener('keydown', key); };
  }, [open]);

  const pick = (code) => { setOpen(false); btn.current.focus(); if (code !== lang) choose(code); };

  return (
    <div className={open ? 'lngm on' : 'lngm'} ref={wrap}>
      <button ref={btn} className="lngb" id="lng" type="button" aria-haspopup="true" aria-expanded={open} aria-controls="lngl"
        aria-label={ta('Choose language') + ': ' + cur[1]} onClick={() => setOpen((o) => !o)}>
        <Icon name="globe" /><span lang={lang}>{cur[2]}</span><Icon name="chevron-down" className="ic lngc" />
      </button>
      <ul className="lngl" id="lngl" hidden={!open}>
        {LANGS.map(([code, name, , en]) => (
          <li key={code}>
            <button type="button" lang={code} aria-current={code === lang ? 'true' : undefined} onClick={() => pick(code)}>
              <b>{name}</b>{code !== 'en' && <small lang="en">{en}</small>}{code === lang && <Icon name="check" />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* phone menu: the four languages as buttons */
function LangRow() {
  const { lang, choose, ta } = useLang();
  return (
    <div className="lngr" role="group" aria-label={ta('Choose language')}>
      {LANGS.map(([code, name]) => (
        <button key={code} type="button" lang={code} aria-pressed={code === lang} onClick={() => { if (code !== lang) choose(code); }}>{name}</button>
      ))}
    </div>
  );
}

/* Phone menu: a full-screen green panel that opens as a circle growing from the menu button, links rising in one
   after another. While open the page behind can't scroll, Escape closes it and focus moves in (and back out). */
function MobileMenu({ open, onClose }) {
  const { tr, ta, wa } = useLang();
  const box = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('mnav-open', open);
    if (!open) return undefined;
    const key = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {   // keep Tab inside the open menu
        const f = [...box.current.querySelectorAll('a[href],button')], i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener('keydown', key);
    const t = setTimeout(() => { const x = box.current && box.current.querySelector('#mx'); if (x) x.focus({ preventScroll: true }); }, 60);
    return () => { clearTimeout(t); document.removeEventListener('keydown', key); root.classList.remove('mnav-open'); };
  }, [open, onClose]);

  return (
    <div className={open ? 'mnav on' : 'mnav'} id="mnav" ref={box} role="dialog" aria-modal="true" aria-label={ta('Menu')} aria-hidden={!open}>
      <button id="mx" type="button" aria-label={ta('Close menu')} onClick={onClose}><Icon name="x" className="ic" /></button>
      <nav className="mnav-l">
        {NAV.map(([h, l], k) => (
          <a key={h} href={h} onClick={onClose} style={{ '--i': k }}><small>{String(k + 1).padStart(2, '0')}</small>{tr(l)}</a>
        ))}
      </nav>
      <div className="mnav-f" style={{ '--i': NAV.length }}>
        <div className="mnav-ct">
          <a href={'tel:' + PHONE_TEL}><Icon name="phone" />{PHONE_TEXT}</a>
          <a className="wa" href={wa(WA_VISIT)} target="_blank" rel="noopener" aria-label={ta('Chat with us on WhatsApp (opens in a new tab)')}><Icon name="whatsapp" />{tr('WhatsApp')}</a>
        </div>
        <LangRow />
        <Social className="soc-menu" />
      </div>
    </div>
  );
}

export default function Header() {
  const { tr, ta } = useLang();
  const [menu, setMenu] = useState(false);
  const burger = useRef(null);
  const close = useCallback(() => {
    setMenu(false);
    if (burger.current) burger.current.focus({ preventScroll: true });
  }, []);
  return (
    <>
      <header>
        <div className="hd">
          <a className="logo" href="#top" aria-label={ta('Sri Sai Ramana Parboiled Modern Rice Mill (SSR) - home')}><img src="assets/logo/ssr-mark.png" width="410" height="215" alt="" /></a>
          <nav className="nv">{NAV.map(([h, l]) => <a key={h} href={h}>{tr(l)}</a>)}</nav>
          <div className="tools">
            <LangMenu />
            <a className="cartb" href="#visit">{tr('Contact us')}</a>
            <button ref={burger} className="bg" id="bgb" type="button" aria-label={ta('Menu')} aria-expanded={menu} aria-controls="mnav" onClick={() => setMenu(true)}><Icon name="menu" className="ic ic-lg" /></button>
          </div>
        </div>
      </header>
      <MobileMenu open={menu} onClose={close} />
    </>
  );
}
