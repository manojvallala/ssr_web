import { Fragment, useLayoutEffect, useRef, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { dec } from '../util.js';
import Social from './Social.jsx';

/* one item: plain text, or text with <a href="...">...</a> links inside (e.g. tap-to-call, one per phone number) */
function Item({ html, copy }) {
  const parts = html.split(/<a href="([^"]+)">(.*?)<\/a>/);   // text, href, label, text, href, label, ..., text
  return parts.map((p, k) => (k % 3 === 1 ? <a key={k} href={p} tabIndex={copy ? -1 : undefined}>{dec(parts[k + 1])}</a> : k % 3 === 0 && p ? <Fragment key={k}>{dec(p)}</Fragment> : null));
}

function Row({ items, copy }) {
  return (
    <div className="ann-row" aria-hidden={copy || undefined}>
      {items.map((it, i) => <Fragment key={i}>{i > 0 && <span>|</span>}<Item html={it} copy={copy} /></Fragment>)}
      {copy !== undefined && <span>|</span>}
    </div>
  );
}

/* When the items fit (laptops) they sit still in the middle. When they don't (phones) the line runs as a slow
   ticker, two copies end to end so it loops without a seam; touching or hovering it holds it still. */
export default function AnnounceBar() {
  const { P } = useLang();
  const items = P.ANNOUNCE;
  const box = useRef(null), probe = useRef(null);
  const [run, setRun] = useState(false);

  useLayoutEffect(() => {
    const a = box.current, p = probe.current;
    if (!a || !p) return undefined;
    const check = () => {
      const soc = a.querySelector('.soc-ann');
      const room = a.clientWidth - 24 - (soc && soc.offsetParent ? 2 * (soc.offsetWidth + 16) : 0);
      const w = p.scrollWidth;
      setRun(w > room);
      a.style.setProperty('--mqd', Math.max(14, Math.round(w / 38)) + 's');   // about 38 px a second
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(a); ro.observe(p);
    return () => ro.disconnect();
  }, [items]);

  return (
    <div className={run ? 'ann mq' : 'ann'} id="ann" ref={box}>
      <div className="ann-probe" ref={probe} aria-hidden="true"><Row items={items} copy /></div>
      {run
        ? <div className="ann-track"><Row items={items} copy={false} /><Row items={items} copy /></div>
        : <Row items={items} />}
      <Social className="soc-ann" />
    </div>
  );
}
