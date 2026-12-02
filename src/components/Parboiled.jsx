import { useLang } from '../i18n.jsx';
import { Icon } from './Icons.jsx';

/* Parboiling: the mill's speciality, told near the end of the page (the hero talks about rice in general). */
const STEPS = [
  ['01', 'Soak', 'Paddy rests in warm water until every grain is soaked through.'],
  ['02', 'Steam', 'Steam sets the grain and seals the goodness inside.'],
  ['03', 'Dry', 'The grain is dried evenly, so it mills clean and stores well.'],
  ['04', 'Mill', 'The husk comes off; the rice is polished, sorted on our Satake sortex and packed.'],
];
/* the colour sorter (what people in the trade call a "sortex") */
const SORTS = ['Discoloured grains out', 'Chalky & broken grains out', 'Stones & stray seeds out'];
const WHY = [
  ['More nutrition', 'Vitamins and minerals from the husk stay in the grain.'],
  ['Fewer broken grains', 'Firm, set grains come through milling whole.'],
  ['Cooks separate & fluffy', "Grains stay apart and don't turn sticky."],
  ['Keeps well', 'Parboiled rice stores longer and resists pests.'],
];

export default function Parboiled() {
  const { tr, ta } = useLang();
  return (
    <section id="parboiled" className="pbs" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="pbg rvl">
          <div className="pbt">
            <span className="pbk">{tr('Sri Sai Ramana Parboiled Modern Rice Mill')}</span>
            <h2>{tr('The parboiled way')}</h2>
            <p>{tr('Parboiling is at the heart of our mill. Before it is milled, the paddy — still in its husk — is soaked, steamed and dried. Goodness from the husk moves into the grain and the grain sets firm, so it reaches your kitchen whole.')}</p>
          </div>
          <figure className="pbi">
            <img src="assets/pics/web/mill-drying-yard.jpg" width="1200" height="800" alt={ta('Parboiled paddy spread out to dry in the mill yard')} loading="lazy" decoding="async" />
          </figure>
        </div>
        <ol className="pbsteps rvl">
          {STEPS.map(([n, h, p]) => <li key={n}><b>{n}</b><h3>{tr(h)}</h3><p>{tr(p)}</p></li>)}
        </ol>
        <div className="sat rvl">
          <div>
            <span className="pbk">{tr('Japanese technology')}</span>
            <h3>{tr('Sorted on Satake sortex')}</h3>
            <p>{tr("Every grain passes through our Satake sortex, a colour sorter built on Japanese technology. High-speed cameras look at each grain and tiny jets of air push out the ones that don't belong, so only clean, even rice goes into your bag.")}</p>
          </div>
          <ul>
            {SORTS.map((x) => <li key={x}><Icon name="check" />{tr(x)}</li>)}
          </ul>
        </div>
        <h3 className="pbwh rvl">{tr('Why parboiled rice?')}</h3>
        <ul className="pbben rvl">
          {WHY.map(([h, p]) => <li key={h}><Icon name="check" /><b>{tr(h)}</b><span>{tr(p)}</span></li>)}
        </ul>
      </div>
    </section>
  );
}
