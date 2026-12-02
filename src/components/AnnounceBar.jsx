import { Fragment } from 'react';
import { ANNOUNCE, ANNOUNCE_TE } from '../data/content.js';
import { useLang } from '../i18n.jsx';
import { dec } from '../util.js';

/* one item: plain text, or text with <a href="...">...</a> links inside (e.g. tap-to-call, one per phone number) */
function Item({ html }) {
  const parts = html.split(/<a href="([^"]+)">(.*?)<\/a>/);   // text, href, label, text, href, label, ..., text
  return parts.map((p, k) => (k % 3 === 1 ? <a key={k} href={p}>{dec(parts[k + 1])}</a> : k % 3 === 0 && p ? <Fragment key={k}>{dec(p)}</Fragment> : null));
}

export default function AnnounceBar() {
  const { te } = useLang();
  const items = te ? ANNOUNCE_TE : ANNOUNCE;
  return (
    <div className="ann" id="ann">
      {items.map((it, i) => (
        <Fragment key={i}>{i > 0 && <span>|</span>}<Item html={it} /></Fragment>
      ))}
    </div>
  );
}
