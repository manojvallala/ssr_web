import { WA_NUMBER } from '../data/config.js';
import { useLang } from '../i18n.jsx';
import { Icon } from './Icons.jsx';

/* Rice by-products: what milling gives besides rice (husk, bran, broken rice) and what each is used for.
   The 100 kg split is a typical figure (it varies with the paddy and the season), shown with "about". */
const OUT = [['Rice', 60, 'r'], ['Husk', 22, 'h'], ['Bran', 10, 'b'], ['Broken rice', 8, 'k']];
const PARTS = [
  { k: 'h', name: 'Husk', text: 'The hard golden shell around each grain — the first thing milling removes.', uses: ['Boiler & kiln fuel', 'Biomass power', 'Ash for steel & cement'] },
  { k: 'b', name: 'Bran', text: 'The thin brown layer under the husk, polished off to give white rice. It is rich in oil and nutrients.', uses: ['Rice bran oil', 'Cattle & poultry feed', 'Fish feed'] },
  { k: 'k', name: 'Broken rice', text: 'Grains that break during milling. Our graders and sorters take them out, so your bag holds whole grains.', uses: ['Idli & dosa batter', 'Rice rava & flour', 'Poultry feed'] },
];
const WA_BYP = `https://wa.me/${WA_NUMBER}?text=` + encodeURIComponent('Hello SSR Rice Mill, I would like to know about buying rice bran, husk or broken rice. Please share availability and prices.');

/* a paddy grain, cut open on the right: husk outside, then the bran layer, then the white rice */
function Grain({ tr }) {
  const husk = 'M26 100C44 58 124 40 200 46C256 51 300 72 312 100C300 128 256 149 200 154C124 160 44 142 26 100Z';
  return (
    <svg viewBox="0 0 340 196" role="img" aria-label={`${tr('Husk')}, ${tr('Bran')}, ${tr('Rice')}`}>
      <defs>
        <clipPath id="byp-l"><rect x="0" y="0" width="160" height="196" /></clipPath>
        <clipPath id="byp-r"><rect x="160" y="0" width="180" height="196" /></clipPath>
      </defs>
      <path className="g-awn" d="M27 99 9 95" />
      <path className="g-h" d={husk} />
      <g clipPath="url(#byp-l)" className="g-rib">
        <path d="M40 88C80 62 130 54 170 53" /><path d="M32 100C80 96 130 96 170 97" /><path d="M40 112C80 138 130 146 170 147" />
      </g>
      <g clipPath="url(#byp-r)">
        <path className="g-b" d="M48 100C64 66 130 54 200 58C250 62 288 79 298 100C288 121 250 138 200 142C130 146 64 134 48 100Z" />
        <path className="g-k" d="M62 100C78 74 136 64 200 68C244 71 276 85 285 100C276 115 244 129 200 132C136 136 78 126 62 100Z" />
        <path className="g-shine" d="M200 82C230 82 258 89 270 98" />
      </g>
      <path className="g-cut" d="M160 46C156 70 164 90 160 100C156 112 164 132 160 154" />
      <g className="g-lbl">
        <path d="M58 30 90 60" /><circle cx="91" cy="61" r="3.5" /><text x="34" y="24">{tr('Husk')}</text>
        <path d="M270 30 244 68" /><circle cx="243" cy="69" r="3.5" /><text x="262" y="24">{tr('Bran')}</text>
        <path d="M254 168 228 110" /><circle cx="227" cy="108" r="3.5" /><text x="246" y="188">{tr('Rice')}</text>
      </g>
    </svg>
  );
}

/* small drawings for the three cards */
const ART = {
  h: <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path fill="#e3b04b" d="M9 33C9 20 19 10 33 8 29 20 22 29 9 33Z" /><path fill="#b9852a" d="M15 40C28 38 38 28 40 15 34 27 27 34 15 40Z" /></svg>,
  b: <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><ellipse cx="24" cy="24" rx="18" ry="9" transform="rotate(-35 24 24)" fill="#9c6b3c" /><ellipse cx="24" cy="24" rx="13" ry="5.5" transform="rotate(-35 24 24)" fill="#f8f3e8" /><circle cx="39" cy="34" r="2" fill="#9c6b3c" /><circle cx="9" cy="14" r="1.6" fill="#9c6b3c" /><circle cx="35" cy="41" r="1.3" fill="#9c6b3c" /></svg>,
  k: <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><g fill="#f8f3e8" stroke="#b9852a" strokeWidth="1.5"><rect x="6" y="12" width="17" height="8" rx="4" transform="rotate(-20 14 16)" /><rect x="25" y="9" width="13" height="8" rx="4" transform="rotate(25 31 13)" /><rect x="12" y="28" width="12" height="8" rx="4" transform="rotate(10 18 32)" /><rect x="27" y="27" width="15" height="8" rx="4" transform="rotate(-30 34 31)" /></g></svg>,
};

export default function ByProducts() {
  const { tr, ta, wa } = useLang();
  return (
    <section id="byproducts" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sh rvl"><span className="abrand">{tr('Nothing goes to waste')}</span><h2>{tr('Rice by-products')}</h2><p>{tr('Milling gives more than rice. The husk, bran and broken grains that come off the paddy each go on to a useful second life.')}</p></div>
        <div className="byp-top rvl">
          <figure className="byp-fig">
            <Grain tr={tr} />
            <figcaption>{tr('Inside a grain of paddy')}</figcaption>
          </figure>
          <div className="byp-out">
            <h3>{tr('From 100 kg of paddy')}</h3>
            <div className="byp-bar" aria-hidden="true">{OUT.map(([, w, c]) => <i key={c} className={c} style={{ flexBasis: w + '%' }} />)}</div>
            <ul className="byp-leg">
              {OUT.map(([n, w, c]) => <li key={c}><i className={c} aria-hidden="true" /><span>{tr(n)}</span><b>{tr('about {n} kg').replace('{n}', w)}</b></li>)}
            </ul>
            <p className="byp-note">{tr('Typical figures — they vary with the paddy and the season.')}</p>
          </div>
        </div>
        <div className="byp-g">
          {PARTS.map((x) => (
            <article key={x.k} className="byp-c rvl">
              <span className="byp-art">{ART[x.k]}</span>
              <h3>{tr(x.name)}</h3>
              <p>{tr(x.text)}</p>
              <div className="byp-use">
                <span>{tr('Used for')}</span>
                <ul>{x.uses.map((u) => <li key={u}>{tr(u)}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
        <div className="byp-cta rvl">
          <p>{tr('Need bran, husk or broken rice in bulk?')}</p>
          <a className="btn" href={wa(WA_BYP)} target="_blank" rel="noopener" aria-label={ta('Ask us on WhatsApp about by-products (opens in a new tab)')}><Icon name="whatsapp" />{tr('Ask us on WhatsApp')}</a>
        </div>
      </div>
    </section>
  );
}
