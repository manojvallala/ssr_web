import { useLang } from '../i18n.jsx';
import { Icon } from './Icons.jsx';

/* what Japanese Satake technology does for the grain */
const SORTS = ['Discoloured grains', 'Chalky and broken grains', 'Stones and stray seeds'];

export default function Satake() {
  const { tr } = useLang();
  return (
    <section id="satake" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sat rvl">
          <div>
            <span className="pbk">{tr('Machinery')}</span>
            <h2>{tr('Milled with Satake')}</h2>
            <p>{tr('We clean, polish and sort our rice with Satake technology from Japan. Before the rice is packed, it takes out:')}</p>
          </div>
          <ul>
            {SORTS.map((x) => <li key={x}><Icon name="check" />{tr(x)}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
