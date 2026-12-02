import { useLang } from '../i18n.jsx';

/* The company tagline, printed on every SSR bag: Tasty • Traditional • Classic.
   Three giant words filled with real parboiled grain (the drying-yard photo shows through the letters, drifting slowly),
   stepped like a staircase, each with one line on what it means. */
const WORDS = [
  ['Tasty', 'Soft, separate grains that carry the full flavour of good paddy.'],
  ['Traditional', 'Parboiled the time-honoured way, just as Telangana kitchens have always known it.'],
  ['Classic', 'Kolam, HMT and Sona Masuri — the grains families come back to, year after year.'],
];

export default function Tagline() {
  const { tr } = useLang();
  return (
    <section className="sig" id="tagline" aria-labelledby="sig-t">
      <div className="wrap">
        <h2 className="sigt rvl" id="sig-t">{tr('Printed on every SSR bag')}</h2>
        {WORDS.map(([w, d], k) => (
          <div className="sigr rvl" key={w} style={{ '--i': k }}>
            <h3 className="sigw">{tr(w)}<i>.</i></h3>
            <p>{tr(d)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* the rotating seal in the hero: the tagline running round the SSR mark, like the stamp on a rice sack */
export function Seal() {
  return (
    <span className="seal" aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <defs><path id="seal-c" d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1-160 0" /></defs>
        <text><textPath href="#seal-c" textLength="500" lengthAdjust="spacing">TASTY • TRADITIONAL • CLASSIC • </textPath></text>
      </svg>
      <img src="assets/logo/ssr-mark-light.png" width="410" height="215" alt="" />
    </span>
  );
}
