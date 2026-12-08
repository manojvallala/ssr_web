import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { VIDEO_OK, vsrc, want } from '../media.js';
import { Icon } from './Icons.jsx';
import Video from './Video.jsx';

/* Steam rice or raw rice? What each one is, how it is made, how it cooks, and which of our varieties is which.
   (Jeera Rice is sold under its own name, so it is not listed under either.)
   Each card opens with a short clip: /assets/rice/<clip>.mp4 (phones: <clip>-m.mp4), poster <clip>.jpg. */
const TYPES = [
  {
    k: 'steam', clip: 'steam', name: 'Steam rice', tag: 'Separate · non-sticky · holds its shape',
    steps: ['Paddy', 'Soak', 'Steam', 'Dry', 'Mill'], only: ['Soak', 'Steam'],
    text: 'The paddy is soaked and steamed before milling. This sets each grain firm, so it comes through whole and cooks up separate and non-sticky — and it stays good for hours after cooking.',
    best: 'Daily meals, hotels, catering & functions',
    ours: 'Our steam rice', list: ['JSR Kolam Steam Rice', 'HMT Steam', 'BPT Sona Masuri Steam Rice'],
  },
  {
    k: 'raw', clip: 'raw', name: 'Raw rice', tag: 'Soft · light · quick to cook',
    steps: ['Paddy', 'Dry', 'Mill'], only: [],
    text: 'Milled straight from dried paddy, with no steaming. It cooks softer and quicker, with a light, natural taste. Aged (old) raw rice cooks up fluffier and more separate.',
    best: 'Home meals, tiffin, pongal & sweets',
    ours: 'Our raw rice', list: ['JSR Kolam Old Raw Rice'],
  },
];

/* the card's clip: loads when near the screen, plays only while visible; the poster shows until it really plays */
function Clip({ name }) {
  const box = useRef(null), vid = useRef(null);
  const [hasVideo, setHasVideo] = useState(VIDEO_OK);
  useEffect(() => {
    const v = vid.current;
    if (!v || !v.dataset.src) return;
    const drop = () => setHasVideo(false);
    v.addEventListener('error', drop);
    let vis = false;
    const sync = () => want(v, vis && !document.hidden);
    const io = new IntersectionObserver((e) => {
      if (!v.isConnected) return;
      vis = e[0].isIntersecting;
      if (vis && !v.getAttribute('src')) { v.src = v.dataset.src; v.load(); }
      sync();
    }, { rootMargin: '200px 0px' });
    io.observe(box.current);
    document.addEventListener('visibilitychange', sync);
    return () => { v.removeEventListener('error', drop); io.disconnect(); document.removeEventListener('visibilitychange', sync); want(v, false); };
  }, [hasVideo]);
  return (
    <div className="rty-m" ref={box} aria-hidden="true">
      <img src={`assets/rice/${name}.jpg`} alt="" loading="lazy" decoding="async" />
      {hasVideo && <Video ref={vid} loop preload="none" data-src={vsrc(`assets/rice/${name}`)} />}
    </div>
  );
}

export default function RiceTypes() {
  const { tr, ta } = useLang();
  return (
    <div className="rty" id="steam-raw">
      <div className="rty-h rvl">
        <h3>{tr('Steam rice or raw rice?')}</h3>
        <p>{tr('We make both. Here is how they differ, so you can pick the right rice for your kitchen.')}</p>
      </div>
      <div className="rty-g">
        {TYPES.map((t) => (
          <article key={t.k} className={`rty-c ${t.k} rvl`}>
            <Clip name={t.clip} />
            <div><span className="rty-tag">{tr(t.tag)}</span><h4>{tr(t.name)}</h4></div>
            <ol className="rty-p" aria-label={ta('How it is made')}>
              {t.steps.map((s) => <li key={s} className={t.only.includes(s) ? 'on' : undefined}><span>{tr(s)}</span></li>)}
            </ol>
            <p className="rty-t">{tr(t.text)}</p>
            <p className="rty-b"><Icon name="check" /><span><b>{tr('Best for')}</b>{tr(t.best)}</span></p>
            <div className="rty-v">
              <span>{tr(t.ours)}</span>
              <ul>{t.list.map((v) => <li key={v}>{tr(v)}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
