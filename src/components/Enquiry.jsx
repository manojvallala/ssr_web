import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { WA_NUMBER } from '../data/config.js';
import { mailCompose } from '../contact.js';
import { useLang } from '../i18n.jsx';
import { Icon } from './Icons.jsx';

const MAX_BAGS = 9999;

/* The enquiry message, in the chosen language; the rice keeps the name printed on the bag.
   WhatsApp shows *text* in bold; the email has the rice as a line and blank Name / Phone / Location lines to fill in. */
function message(E, rice, size, bags, mail) {
  const order = [mail ? E.lrice + ': ' + rice : '*' + rice + '*', E.size + ': ' + (size || '—'), E.qty + ': ' + bags];
  return [E.head, '', ...order, '', E.ask, ...(mail ? ['', E.form, ''] : []), E.thanks].join('\n');
}

/* Rice bag enquiry: pick the pack size and how many bags, see the message, send it on WhatsApp or by email
   (Gmail on laptops, the mail app on phones). Phones: a sheet from the bottom that can be dragged down to close;
   laptops: a window in the middle. Varieties owns open/close (and the Back button); req = { p, size, from, k }. */
export default function Enquiry({ req, open, onClose, sizes }) {
  const { P, tr } = useLang();
  const E = P.ENQ;
  const [shown, setShown] = useState(false);   // in the page (stays during the closing animation)
  const [on, setOn] = useState(false);         // the state the CSS animates to
  const [size, setSize] = useState(req.size);
  const [bags, setBags] = useState('1');
  const [warn, setWarn] = useState(0);
  const box = useRef(null), sheet = useRef(null), hideT = useRef(0);

  // a new bag: start from the size that was tapped (if any), one bag
  useLayoutEffect(() => { setSize(req.size); setBags('1'); setWarn(0); }, [req.k]);

  useLayoutEffect(() => {
    const root = document.documentElement;
    if (open) {
      clearTimeout(hideT.current); setShown(true); root.classList.add('enq-on');
      const r = requestAnimationFrame(() => requestAnimationFrame(() => {
        setOn(true);
        const b = box.current && (box.current.querySelector('.enq-sz [aria-pressed="true"]') || box.current.querySelector('.enq-sz button'));
        if (b) b.focus({ preventScroll: true });
      }));
      return () => cancelAnimationFrame(r);
    }
    setOn(false); root.classList.remove('enq-on');
    hideT.current = setTimeout(() => setShown(false), 400);
    if (req.from && req.from.isConnected) req.from.focus({ preventScroll: true });
    return undefined;
  }, [open, req]);
  useEffect(() => () => { clearTimeout(hideT.current); document.documentElement.classList.remove('enq-on'); }, []);

  /* phones: drag the top of the sheet down to close it */
  const drag = useRef(null);
  const onDown = (e) => {
    if (!window.matchMedia('(max-width: 760px)').matches || e.target.closest('button')) return;
    drag.current = { y: e.clientY, dy: 0 }; e.currentTarget.setPointerCapture(e.pointerId);
    sheet.current.style.transition = 'none';
  };
  const onMove = (e) => {
    const d = drag.current; if (!d) return;
    d.dy = Math.max(0, e.clientY - d.y); sheet.current.style.transform = 'translateY(' + d.dy + 'px)';
  };
  const onUp = () => {
    const d = drag.current; if (!d) return;
    drag.current = null; sheet.current.style.transition = ''; sheet.current.style.transform = '';
    if (d.dy > 90) onClose();
  };

  if (!shown) return null;
  const p = req.p, rice = p[4];
  const n = Math.min(MAX_BAGS, Math.max(1, parseInt(bags, 10) || 1));
  const sz = size ? tr(size) : '';
  const waHref = `https://wa.me/${WA_NUMBER}?text=` + encodeURIComponent(message(E, rice, sz, n, false));
  const mail = mailCompose(E.sub.replace('{RICE}', rice), message(E, rice, sz, n, true));
  const preview = message(E, rice, sz, n, false).split('\n');

  const send = (e) => {
    if (!size) {
      e.preventDefault(); setWarn((w) => w + 1);
      const g = box.current.querySelector('.enq-sz');   // shake the size buttons (restart the animation)
      g.classList.remove('bad'); void g.offsetWidth; g.classList.add('bad');
      g.querySelector('button').focus();
      return;
    }
    setTimeout(onClose, 350);
  };
  const step = (d) => setBags(String(Math.min(MAX_BAGS, Math.max(1, n + d))));
  const onKey = (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); onClose(); }
    if (e.key === 'Tab') {
      const f = [...box.current.querySelectorAll('button:not(:disabled),a[href],input')], i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  };

  return createPortal(
    <div className={on ? 'enq on' : 'enq'} role="dialog" aria-modal="true" aria-labelledby="enq-t" ref={box} onKeyDown={onKey}>
      <div className="enq-bg" onClick={onClose}></div>
      <div className="enq-box" ref={sheet}>
        <div className="enq-top" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
          <span className="enq-hdl" aria-hidden="true"></span>
          <button type="button" className="enq-x" aria-label={E.close} onClick={onClose}><Icon name="x" /></button>
          <div className="enq-hd">
            <div className="enq-im"><img src={`assets/pics/web/${p[0]}`} alt="" /></div>
            <div><span className="enq-k">{E.kicker}</span><h3 id="enq-t">{tr(p[2])}</h3><p>{tr(p[3])}</p></div>
          </div>
        </div>

        <div className="enq-l"><span id="enq-sl">{E.size}</span>{warn > 0 && !size && <em key={warn} className="enq-warn" role="alert">{E.pick}</em>}</div>
        <div className="enq-sz" role="group" aria-labelledby="enq-sl">
          {sizes.map((s) => (
            <button key={s} type="button" aria-pressed={size === s} onClick={() => { setSize(s); setWarn(0); }}>
              <Icon name="package" /><b>{tr(s)}</b><i aria-hidden="true"><Icon name="check" /></i>
            </button>
          ))}
        </div>

        <div className="enq-l"><label htmlFor="enq-n">{E.qty}</label></div>
        <div className="enq-q">
          <button type="button" aria-label={E.less} disabled={n <= 1} onClick={() => step(-1)}>−</button>
          <input id="enq-n" type="number" inputMode="numeric" min="1" max={MAX_BAGS} value={bags}
            onChange={(e) => setBags(e.target.value.replace(/\D/g, '').slice(0, 4))} onBlur={() => setBags(String(n))} />
          <button type="button" aria-label={E.more} disabled={n >= MAX_BAGS} onClick={() => step(1)}>+</button>
        </div>

        <div className="enq-l"><span>{E.prev}</span></div>
        <div className="enq-msg">
          {preview.map((l, i) => (/^\*.+\*$/.test(l) ? <b key={i}>{l.slice(1, -1)}</b> : <span key={i}>{l || ' '}</span>))}
        </div>

        <p className="enq-note">{E.note}</p>

        {/* stays at the bottom of the sheet while the rest scrolls */}
        <div className="enq-go">
          <a className="enq-wa" href={waHref} target="_blank" rel="noopener" onClick={send}><Icon name="whatsapp" /><span>{E.wa}</span></a>
          <a className="enq-ml" href={mail.href} target={mail.target} rel={mail.rel} onClick={send}><Icon name="mail" /><span>{E.mail}</span></a>
        </div>
      </div>
    </div>,
    document.body,
  );
}
