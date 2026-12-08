import { useLang } from '../i18n.jsx';

/* The mill in six facts, set like a spec sheet under the hero: the fact, then one line on it. */
const ITEMS = [['28 years', 'in rice milling'], ['7 states', 'where our rice is sold'], ['5 varieties', 'steam and raw rice'], ['Nothing added', 'just clean, milled rice'], ['Satake technology', 'From Japan'], ['Packed at the mill', 'in 26 kg and 30 kg bags']];

export default function Trust() {
  const { tr } = useLang();
  return (
    <dl className="trust rvl">
      {ITEMS.map(([b, s]) => (
        <div className="tr" key={b}><dt>{tr(b)}</dt><dd>{tr(s)}</dd></div>
      ))}
    </dl>
  );
}
