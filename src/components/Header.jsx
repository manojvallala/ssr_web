import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { LANGS } from '../data/langs.js';
import { Icon } from './Icons.jsx';
import Social from './Social.jsx';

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

export default function Header() {
  const { tr, ta } = useLang();
  const [menu, setMenu] = useState(false);
  return (
    <>
      <header>
        <div className="hd">
          <a className="logo" href="#top" aria-label={ta('Sri Sai Ramana Parboiled Modern Rice Mill (SSR) - home')}><img src="assets/logo/ssr-mark.png" width="410" height="215" alt="" /></a>
          <nav className="nv">{NAV.map(([h, l]) => <a key={h} href={h}>{tr(l)}</a>)}</nav>
          <div className="tools">
            <LangMenu />
            <a className="cartb" href="#visit">{tr('Contact us')}</a>
            <button className="bg" id="bgb" aria-label={ta('Menu')} onClick={() => setMenu(true)}><Icon name="menu" className="ic ic-lg" /></button>
          </div>
        </div>
      </header>
      <div className={menu ? 'mnav on' : 'mnav'} id="mnav">
        <button id="mx" aria-label={ta('Close menu')} onClick={() => setMenu(false)}>×</button>
        {NAV.map(([h, l]) => <a key={h} href={h} onClick={() => setMenu(false)}>{tr(l)}</a>)}
        <LangRow />
        <Social className="soc-menu" />
      </div>
    </>
  );
}
