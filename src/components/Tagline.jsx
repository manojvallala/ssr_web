import { useLang } from '../i18n.jsx';

/* The company tagline, printed on every SSR bag: Tasty • Traditional • Classic.
   Three large words stepped like a staircase, each with one line on what it means. */
const WORDS = [
  ['Tasty', 'Cooks soft, with separate grains.'],
  ['Traditional', 'The rice Telangana kitchens have always cooked.'],
  ['Classic', 'Kolam, HMT and Sona Masuri, the varieties families buy year after year.'],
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
