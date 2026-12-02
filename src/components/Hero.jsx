import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { SMALL, VIDEO_OK, vsrc, want } from '../media.js';
import Video from './Video.jsx';
import { Seal } from './Tagline.jsx';

const STEPS = [['1', 'Buy paddy', 'from local farmers'], ['2', 'Clean', 'dust, stones & chaff removed'], ['3', 'Mill & polish', 'on modern machines'], ['4', 'Sort & pack', 'ready for kitchens & trade']];
const POINTS = ['Quality rice', 'Wholesale supply', 'Custom milling', '28 years in the rice field'];

export default function Hero() {
  const { tr } = useLang();
  const hero = useRef(null), vid = useRef(null), src = useRef(null);
  const [hasVideo, setHasVideo] = useState(VIDEO_OK);

  /* hero footage: the poster shows at once (also the section background); the video fades in once it is really
     playing, plays only while the hero is on screen and the tab is visible. Phones get a light portrait cut. */
  useEffect(() => {
    const v = vid.current, h = hero.current;
    if (!v) return;
    const drop = () => setHasVideo(false);
    const s = src.current;
    if (s) s.addEventListener('error', drop);
    v.addEventListener('error', drop);
    let vis = true;
    const sync = () => want(v, vis && !document.hidden);
    const io = new IntersectionObserver((e) => { vis = e[0].isIntersecting; sync(); });
    io.observe(h);
    document.addEventListener('visibilitychange', sync);
    v.addEventListener('canplay', sync);
    sync();
    return () => {
      if (s) s.removeEventListener('error', drop);
      v.removeEventListener('error', drop); v.removeEventListener('canplay', sync);
      document.removeEventListener('visibilitychange', sync); io.disconnect(); want(v, false);
    };
  }, [hasVideo]);

  return (
    <section className="hero vid" id="hero" ref={hero}>
      {hasVideo && (
        <Video ref={vid} className="hvid" id="hvid" loop preload={SMALL ? 'metadata' : 'auto'} poster={SMALL ? 'assets/hero-poster-m.jpg' : 'assets/hero-poster.jpg'} aria-hidden="true">
          <source ref={src} src={vsrc('assets/hero')} type="video/mp4" />
        </Video>
      )}
      <div className="hshade"></div>
      <div className="hg">
        <div className="hl">
          <span className="pill"><i></i>{tr('SSR Rice Mill · Huzur Nagar, Telangana')}</span>
          <h1>{tr('Quality rice, ')}<em>{tr('milled fresh')}</em>{tr(' in Huzur Nagar.')}</h1>
          <p>{tr('We buy paddy from local farmers and turn it into clean, golden, nutritious rice — milled, sorted and packed at our own modern mill.')}</p>
          <div className="hb"><a className="btn" href="#story-intro">{tr('See how we make it')}</a><a className="btn o" href="#visit">{tr('Visit the mill')}</a><Seal /></div>
          <ul className="hw">{POINTS.map((p) => <li key={p}>{tr(p)}</li>)}</ul>
        </div>
      </div>
      <div className="hs4">
        {STEPS.map(([n, a, b]) => <div key={n}><b>{n}</b><span>{tr(a)}</span><small>{tr(b)}</small></div>)}
      </div>
    </section>
  );
}
