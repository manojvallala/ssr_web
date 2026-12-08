import { useCallback, useEffect, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { Icon } from './Icons.jsx';
import Certs from './Certs.jsx';
import Enquiry from './Enquiry.jsx';
import RiceTypes from './RiceTypes.jsx';

const VARIETIES = ['JSR Kolam Steam Rice', 'JSR Kolam Old Raw Rice', 'HMT Steam', 'Jeera Rice', 'BPT Sona Masuri Steam Rice'];
/* [picture, picture text, name, line under it, the rice as named on the bag (used in enquiry messages)] */
const SSR_PACKS = [
  ['pack-hmt-red.webp', 'SSR HMT Rice pack', 'HMT Rice', 'Premium Quality · Tasty, Traditional, Classic', 'SSR HMT Rice'],
  ['pack-black.webp', 'SSR JSR Lachkari Wada Kolam Rice black pack', 'JSR Lachkari Wada Kolam Rice', 'Premium “SIZER” Quality', 'SSR JSR Lachkari Wada Kolam Rice (black pack)'],
  ['pack-pink.webp', 'SSR JSR Lachkari Wada Kolam Rice pink pack', 'JSR Lachkari Wada Kolam Rice', 'Premium Quality · Pink pack', 'SSR JSR Lachkari Wada Kolam Rice (pink pack)'],
  ['pack-wada-kolam.webp', 'SSR Wada Kolam Rice pack', 'Wada Kolam Rice', 'Tasty · Traditional · Classic', 'SSR Wada Kolam Rice'],
];
const SIZES = ['26 kg', '30 kg'];   // every pack comes in both sizes
const APLUS_PACKS = [['pack-a-plus.webp', 'A+ JSR Sizer Lachkari Kolam Rice pack', 'A+ Lachkari Kolam Rice', 'JSR Sizer Lachkari Kolam Rice · Premium Quality', 'A+ Lachkari Kolam Rice']];

/* a bag: tap anywhere on it to enquire, or tap a size to enquire with that size already chosen */
function Pack({ p, onAsk }) {
  const { tr, ta, P } = useLang();
  const E = P.ENQ, name = tr(p[2]), label = E.aria.replace('{RICE}', name) + ', ' + tr(p[3]);
  return (
    <article className="pk rvl">
      <div className="im"><img src={`assets/pics/web/${p[0]}`} alt={ta(p[1])} loading="lazy" /><span className="pk-cta" aria-hidden="true">{E.cta}<Icon name="arrow-right" /></span></div>
      <h3>{name}</h3><p>{tr(p[3])}</p>
      <button type="button" className="pk-hit" aria-label={label} onClick={(e) => onAsk(p, null, e.currentTarget)}></button>
      <ul className="pkw" aria-label={ta('Available in 26 kg and 30 kg packs')}>
        {SIZES.map((s) => <li key={s}><button type="button" aria-label={label + ' – ' + tr(s)} onClick={(e) => onAsk(p, s, e.currentTarget)}>{tr(s)}</button></li>)}
      </ul>
    </article>
  );
}

const inHistory = () => !!(window.history.state && window.history.state.enq);

export default function Varieties() {
  const { tr, ta } = useLang();
  const [req, setReq] = useState(null);   // the bag being asked about: { p, size, from, k }
  const [open, setOpen] = useState(false);

  /* the open sheet is a step in the browser history, so the phone's Back button closes it instead of leaving the site */
  const ask = useCallback((p, size, from) => {
    setReq({ p, size, from, k: Date.now() }); setOpen(true);
    if (!inHistory()) window.history.pushState({ enq: 1 }, '');
  }, []);
  const close = useCallback(() => { if (inHistory()) window.history.back(); else setOpen(false); }, []);
  useEffect(() => {
    const onPop = () => { if (!inHistory()) setOpen(false); };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  return (
    <section id="shop" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sh rvl"><span className="abrand">{tr('Our two brands · SSR & A+')}</span><h2>{tr('Our rice varieties')}</h2><p>{tr('Cleaned, milled and packed at our own mill in Huzur Nagar — under two brands.')}</p></div>
        <ol className="vars rvl" aria-label={ta('Varieties we make')}>
          {VARIETIES.map((v) => <li key={v}>{tr(v)}</li>)}
        </ol>
        <div className="brands">
          <div className="bgrp ssr">
            <div className="bhead rvl"><h3>SSR</h3><span>{tr('Tasty · Traditional · Classic')}</span></div>
            <div className="packs">{SSR_PACKS.map((p) => <Pack key={p[0]} p={p} onAsk={ask} />)}</div>
          </div>
          <div className="bgrp aplus">
            <div className="bhead rvl"><h3>A+</h3><span>{tr('Premium Quality')}</span></div>
            <div className="packs">{APLUS_PACKS.map((p) => <Pack key={p[0]} p={p} onAsk={ask} />)}</div>
          </div>
        </div>
        <p className="packnote rvl">{tr('Every variety comes in 26 kg and 30 kg packs. Ask at the mill for the full range. ')}<a href="#visit">{tr('Contact us ')}<Icon name="arrow-right" /></a></p>
        <RiceTypes />
        <Certs />
      </div>
      {req && <Enquiry req={req} open={open} onClose={close} sizes={SIZES} />}
    </section>
  );
}
