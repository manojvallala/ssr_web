import { useLang } from '../i18n.jsx';
import { Icon } from './Icons.jsx';

/* what Japanese Satake technology does for the grain */
const SORTS = ['Discoloured grains out', 'Chalky & broken grains out', 'Stones & stray seeds out'];

export default function Satake() {
  const { tr } = useLang();
  return (
    <section id="satake" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sat rvl">
          <div>
            <span className="pbk">{tr('Japanese technology')}</span>
            <h2>{tr('Milled with Satake')}</h2>
            <p>{tr('Our rice is cleaned, polished and sorted with Japanese Satake technology, so only clean, even, whole grains go into your bag.')}</p>
          </div>
          <ul>
            {SORTS.map((x) => <li key={x}><Icon name="check" />{tr(x)}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
