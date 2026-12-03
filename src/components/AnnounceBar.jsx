import { Fragment } from 'react';
import { useLang } from '../i18n.jsx';
import { dec } from '../util.js';
import Social from './Social.jsx';

/* one item: plain text, or text with <a href="...">...</a> links inside (e.g. tap-to-call, one per phone number) */
function Item({ html }) {
  const parts = html.split(/<a href="([^"]+)">(.*?)<\/a>/);   // text, href, label, text, href, label, ..., text
  return parts.map((p, k) => (k % 3 === 1 ? <a key={k} href={p}>{dec(parts[k + 1])}</a> : k % 3 === 0 && p ? <Fragment key={k}>{dec(p)}</Fragment> : null));
}

export default function AnnounceBar() {
  const { P } = useLang();
  const items = P.ANNOUNCE;
  return (
    <div className="ann" id="ann">
      {items.map((it, i) => (
        <Fragment key={i}>{i > 0 && <span>|</span>}<Item html={it} /></Fragment>
      ))}
      <Social className="soc-ann" />
    </div>
  );
}
