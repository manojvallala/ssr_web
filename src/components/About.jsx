import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { VIDEO_OK, vsrc, want } from '../media.js';
import Video from './Video.jsx';

export default function About() {
  const { tr } = useLang();
  const sq = useRef(null), vid = useRef(null);
  const [hasVideo, setHasVideo] = useState(VIDEO_OK);

  /* "Soaked. Steamed. Milled." clip: load when near the screen, play only while visible */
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
    io.observe(sq.current);
    document.addEventListener('visibilitychange', sync);
    return () => { v.removeEventListener('error', drop); io.disconnect(); document.removeEventListener('visibilitychange', sync); want(v, false); };
  }, [hasVideo]);

  return (
    <section id="about">
      <div className="wrap story">
        <div className="rvl">
          <h2>{tr('Everything happens at our own mill')}</h2>
          <p>{tr('We buy paddy, clean it, mill it, sort it and pack it under one roof at Sri Sai Ramana Modern Rice Mill, on the Miryalaguda–Kodad Road in Huzur Nagar.')}</p>
          <p>{tr('We sell our rice under two brands, SSR and A+, to traders, shops, caterers and families.')}</p>
          <a className="btn o" href="#visit">{tr('Visit the mill')}</a>
        </div>
        <div className="sq rvl" ref={sq}>
          {hasVideo && <Video ref={vid} loop preload="none" aria-hidden="true" data-src={vsrc('assets/story/07')} />}
          <div>{tr('Cleaned.')}<br />{tr('Milled.')}<br />{tr('Sorted.')}</div>
        </div>
      </div>
    </section>
  );
}
