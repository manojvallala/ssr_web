import { useCallback, useEffect, useRef, useState } from 'react';
import { CH } from '../data/content.js';
import { useLang } from '../i18n.jsx';
import { dec } from '../util.js';
import { SMALL, VIDEO_OK, unload, want } from '../media.js';
import { Icon } from './Icons.jsx';
import Video from './Video.jsx';

/* The SSR story: ten footage chapters that play by themselves, like the gallery.
   Each chapter shows for STEP ms (its clip loops meanwhile), then the next one fades in; after the last chapter it starts again.
   Previous/next arrows, the dots, swipe (phones) and the arrow keys move by hand; after that the chapter stays HOLD ms.
   Plays only while the section is on screen (and the hover pauses it on desktop). Nothing depends on scrolling.
   Each chapter's clip is /assets/story/NN.mp4 (phones: NN-m.mp4) with poster picture NN.jpg, NN from CLIPS (texts in data/content.js). */
const CLIPS = ['01', '02', '03', '04', '05', '07', '08', '09', '12', '11'];   // one per chapter, in order (12: our own packing line)
const N = CH.length;
const STEP = 8000, HOLD = 15000;
const pad = (i) => String(i + 1).padStart(2, '0');
const label = (s) => s.replace(/&[a-z]+;/g, ' ');
const ring = (d) => ((d % N) + N) % N;   // 0 = this chapter, 1 = next, N-1 = previous

export default function Story() {
  const { P, tr, ta } = useLang();
  const root = useRef(null), media = useRef(null), bar = useRef(null), vids = useRef([]);
  const [i, setI] = useState(0);
  const cur = useRef(0), near = useRef(false), vis = useRef(false), hover = useRef(false);
  const clock = useRef({ t: 0, dur: STEP });
  const [posters, setPosters] = useState(false);

  /* keep phones light: only this chapter's clip and the next one are loaded (plus the previous one on desktop);
     clips further away are unloaded so the phone's video decoders are free. Only the chapter on screen plays. */
  const sync = useCallback(() => {
    const c = cur.current;
    vids.current.forEach((v, j) => {
      if (!v) return;
      const d = ring(j - c);
      if (VIDEO_OK && near.current && (d === 0 || d === 1 || (!SMALL && d === N - 1))) {
        if (!v.getAttribute('src')) { v.src = v.dataset.src; v.load(); }
      } else if (d > 2 && d < N - 2) unload(v);
      want(v, d === 0 && vis.current && !document.hidden && !!v.getAttribute('src'));
    });
  }, []);

  const go = useCallback((n, byHand) => {
    n = ring(n);
    clock.current = { t: 0, dur: byHand ? HOLD : STEP };
    if (bar.current) bar.current.style.width = '0%';
    if (n === cur.current) return;
    const v = vids.current[n];
    if (v && v.getAttribute('src')) { try { v.currentTime = 0; } catch (e) { /* not seekable yet */ } }
    cur.current = n;
    setI(n);
    sync();
  }, [sync]);

  /* the clock: runs only while the story is on screen and the page is visible; the gold line fills up to the next chapter */
  useEffect(() => {
    let raf = 0, last = 0;
    const tick = (now) => {
      const dt = last ? Math.min(now - last, 100) : 0; last = now;
      const c = clock.current;
      if (vis.current && !document.hidden && !hover.current) {
        c.t += dt;
        if (c.t >= c.dur) go(cur.current + 1, false);
        else if (bar.current) bar.current.style.width = (c.t / c.dur) * 100 + '%';
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [go]);

  /* start loading a little before the story scrolls into view; play only while it is on screen */
  useEffect(() => {
    const el = root.current;
    const io1 = new IntersectionObserver((e) => { near.current = e[0].isIntersecting; if (near.current) setPosters(true); sync(); }, { rootMargin: '600px 0px' });
    const io2 = new IntersectionObserver((e) => { vis.current = e[0].isIntersecting; sync(); }, { threshold: 0.35 });
    io1.observe(el); io2.observe(media.current);
    document.addEventListener('visibilitychange', sync);
    return () => { io1.disconnect(); io2.disconnect(); document.removeEventListener('visibilitychange', sync); vids.current.forEach((v) => want(v, false)); };
  }, [sync]);

  /* swipe on the clip (phones), arrow keys when the story has focus, hover pauses (desktop) */
  useEffect(() => {
    const m = media.current;
    let sx = null, sy = 0;
    const down = (e) => { if (e.target.closest('button')) return; sx = e.clientX; sy = e.clientY; };
    const up = (e) => { if (sx === null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(cur.current + (dx < 0 ? 1 : -1), true); };
    const cancel = () => { sx = null; };
    const key = (e) => { if (e.key === 'ArrowLeft') go(cur.current - 1, true); else if (e.key === 'ArrowRight') go(cur.current + 1, true); };
    const enter = (e) => { if (e.pointerType === 'mouse') hover.current = true; };
    const leave = () => { hover.current = false; };
    m.addEventListener('pointerdown', down); m.addEventListener('pointerup', up); m.addEventListener('pointercancel', cancel);
    m.addEventListener('pointerenter', enter); m.addEventListener('pointerleave', leave);
    const r = root.current; r.addEventListener('keydown', key);
    return () => {
      m.removeEventListener('pointerdown', down); m.removeEventListener('pointerup', up); m.removeEventListener('pointercancel', cancel);
      m.removeEventListener('pointerenter', enter); m.removeEventListener('pointerleave', leave); r.removeEventListener('keydown', key);
    };
  }, [go]);

  const list = P.CH;
  return (
    <section className="sstory" id="story" ref={root} style={{ padding: 0 }} role="region" aria-roledescription="carousel" aria-label={ta('From paddy field to your plate')}>
      <div className="stage">
        <div className="sl">
          {list.map((c, k) => (
            <div className={k === i ? 'st on' : 'st'} key={k} aria-hidden={k !== i}>
              <div className="snum">{pad(k)}</div>
              <span className="sk">{P.CHAPTER.label.replace('{n}', pad(k)).replace('{N}', N)}</span>
              <h3 className="sh3">{dec(c[0])}</h3>
              <p>{dec(c[1])}</p>
              <div className="chips">{c[2].map((x, j) => <span key={j}>{dec(x)}</span>)}</div>
              {k === N - 1 ? <a className="glass" href="#shop" tabIndex={k === i ? 0 : -1}>{tr('Shop the rice ')}<Icon name="arrow-right" /></a> : null}
            </div>
          ))}
        </div>
        <div className="sr" ref={media}>
          <div id="scenes">
            {CH.map((ch, k) => (
              <div className={k === i ? 'sc2 on' : 'sc2'} key={k}
                style={posters && (ring(k - i) <= 2 || ring(k - i) >= N - 1) ? { backgroundImage: `url(assets/story/${CLIPS[k]}.jpg)` } : undefined}>
                <Video ref={(el) => { vids.current[k] = el; }} loop preload="none" aria-label={label(list[k][0])} data-src={`assets/story/${CLIPS[k]}${SMALL ? '-m' : ''}.mp4`} />
              </div>
            ))}
          </div>
          <button className="gnv pv" type="button" aria-label={ta('Previous chapter')} onClick={() => go(i - 1, true)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg></button>
          <button className="gnv nx" type="button" aria-label={ta('Next chapter')} onClick={() => go(i + 1, true)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></button>
          <div className="pr">
            {CH.map((ch, k) => (
              <button key={k} type="button" className={k === i ? 'on' : undefined} aria-label={P.CHAPTER.aria.replace('{k}', k + 1)} aria-current={k === i ? 'step' : undefined} onClick={() => go(k, true)}></button>
            ))}
          </div>
          <div className="sbar"><i ref={bar}></i></div>
        </div>
      </div>
    </section>
  );
}
