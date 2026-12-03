import { useEffect } from 'react';
import { VIDEO_SPEED } from '../data/config.js';

/* fade-in on scroll: every .rvl element gets .in once 10% of it is on screen */
export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((x) => x.isIntersecting && x.target.classList.add('in')), { threshold: 0.1 });
    document.querySelectorAll('.rvl').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* Page chrome driven by scrolling, all from one passive listener (one frame at most per scroll):
   - the thin gold reading-progress line at the top (#sprog)
   - phones / tablets: the header slides away while scrolling down and comes back on any scroll up
   - the menu link for the section being read is marked (.act)
   - the contact buttons (phone bar / WhatsApp button) show once the hero is passed, and step aside while the
     "Visit the mill" section or the footer is on screen (the same contacts are right there). State goes on <html>. */
export function useScrollUI() {
  useEffect(() => {
    const root = document.documentElement;
    const bar = document.getElementById('sprog');
    const hero = document.getElementById('hero');
    const small = window.matchMedia('(max-width: 980px)');
    /* each menu link and the sections it stands for (sections without a link, like the parboiling one, mark none) */
    const NAV = { '#shop': ['#finder', '#shop'], '#gallery': ['#gallery'], '#story-intro': ['#story-intro', '#story', '#tagline'], '#about': ['#about', '#founder'], '#faq': ['#faq'], '#visit': ['#visit'] };
    const targets = Object.entries(NAV).flatMap(([h, ids]) => ids.map((id) => [h, document.querySelector(id)])).filter((x) => x[1]);
    const endsOn = new Set();
    let lastY = window.scrollY, raf = 0, act = '';

    const mark = (h) => {
      if (h === act) return;
      act = h;
      document.querySelectorAll('.nv a, .mnav-l a').forEach((a) => a.classList.toggle('act', a.getAttribute('href') === h));
    };

    const update = () => {
      raf = 0;
      const y = window.scrollY, max = root.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
      const dy = y - lastY;
      if (Math.abs(dy) > 6 || y < 80) {
        const hide = small.matches && dy > 0 && y > 360 && !document.querySelector('.lngm.on');
        root.classList.toggle('hd-up', hide);
        lastY = y;
      }
      root.classList.toggle('scrolled', y > 10);
      const past = hero ? y > hero.offsetTop + hero.offsetHeight * 0.55 : y > 500;
      root.classList.toggle('fab-on', past && !endsOn.size);
      // the section crossing a line 40% down the screen
      const line = window.innerHeight * 0.4;
      const hit = targets.find(([, el]) => { const r = el.getBoundingClientRect(); return r.top <= line && r.bottom > line; });
      mark(hit ? hit[0] : '');
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) endsOn.add(e.target); else endsOn.delete(e.target); });
      onScroll();
    }, { rootMargin: '0px 0px -12% 0px' });
    ['#visit', 'footer'].forEach((s) => { const el = document.querySelector(s); if (el) io.observe(el); });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll);
    };
  }, []);
}

/* one speed for all videos, including ones loaded later (loading a source resets the speed, so re-apply on load and play) */
export function useVideoSpeed() {
  useEffect(() => {
    const rate = (v) => {
      if (!v || v.tagName !== 'VIDEO') return;
      v.defaultPlaybackRate = VIDEO_SPEED;
      if (v.playbackRate !== VIDEO_SPEED) v.playbackRate = VIDEO_SPEED;
    };
    const on = (e) => rate(e.target);
    ['loadedmetadata', 'play'].forEach((ev) => document.addEventListener(ev, on, true));
    document.querySelectorAll('video').forEach(rate);
    return () => ['loadedmetadata', 'play'].forEach((ev) => document.removeEventListener(ev, on, true));
  }, []);
}
