import { useLang } from '../i18n.jsx';

/* The mill in six facts, set like a spec sheet under the hero: the fact, then one line on it. */
const ITEMS = [['28 years', 'of experience in the rice field'], ['7+ States', 'Market presence'], ['4+ Varieties', 'Premium rice range'], ['100% natural', 'No additives, ever'], ['Satake technology', 'From Japan'], ['Freshly packed', 'Sealed at the mill']];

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
