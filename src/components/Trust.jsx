import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { Icon } from './Icons.jsx';

const ITEMS = [['award', '28 years', 'of experience in the rice field'], ['map', '7+ States', 'Market presence'], ['wheat', '4+ Varieties', 'Premium rice range'], ['leaf', '100% natural', 'No additives, ever'], ['star', 'Satake technology', 'From Japan'], ['package', 'Freshly packed', 'Sealed at the mill']];
const DUR = 1500, STAGGER = 180;
const ease = (t) => 1 - Math.pow(1 - t, 3);

/* The figures (28 years, 7+ States, 4+ Varieties) count up from 0 once, when the strip first comes into view.
   Works on the translated text too: the first number in it is the one that counts.
   Screen readers get the final text only. */
function Count({ text, go, delay }) {
  const m = text.match(/^(\D*)(\d+)(.*)$/s);
  const target = m ? Number(m[2]) : 0;
  const [n, setN] = useState(() => (m ? 0 : target));
  const done = useRef(false);

  useEffect(() => {
    if (!m) return undefined;
    if (done.current) { setN(target); return undefined; }   // e.g. language switched later
    if (!go) return undefined;
    let raf = 0, t0 = 0;
    const tick = (t) => {
      if (!t0) t0 = t + delay;
      const p = Math.min(1, Math.max(0, (t - t0) / DUR));
      setN(Math.round(ease(p) * target));
      if (p < 1) raf = requestAnimationFrame(tick); else done.current = true;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [go, target]);   // eslint-disable-line react-hooks/exhaustive-deps

  if (!m) return text;
  return (
    <>
      <span aria-hidden="true">{m[1]}<span className="cnt" style={{ width: m[2].length + 'ch' }}>{n}</span>{m[3]}</span>
      <span className="vh">{text}</span>
    </>
  );
}

export default function Trust() {
  const { tr } = useLang();
  const box = useRef(null);
  const [go, setGo] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { setGo(true); io.disconnect(); } }, { threshold: 0.6 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  let k = 0;
  return (
    <div className="trust rvl" ref={box}>
      {ITEMS.map(([icon, b, s]) => {
        const counts = /\d/.test(b) && b !== '100% natural';
        return (
          <div className="tr" key={icon}><i><Icon name={icon} /></i>
            <div><b>{counts ? <Count text={tr(b)} go={go} delay={STAGGER * k++} /> : tr(b)}</b><small>{tr(s)}</small></div>
          </div>
        );
      })}
    </div>
  );
}
