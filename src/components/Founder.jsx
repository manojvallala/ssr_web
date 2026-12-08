import { useRef, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { Icon } from './Icons.jsx';

/* The founder: portrait on a warm arch (photo cut out of its white studio background), name, role and his story.
   On phones the second and third paragraphs fold away behind "Read more" (on larger screens all of it shows). */
export default function Founder() {
  const { tr, ta } = useLang();
  const [open, setOpen] = useState(false);
  const more = useRef(null);
  const toggle = () => {
    const o = !open;
    setOpen(o);
    const m = more.current;
    if (m) m.style.maxHeight = o ? m.scrollHeight + 'px' : '';
  };
  return (
    <section id="founder" className="fdr" aria-labelledby="fdr-n">
      <div className="wrap fdr-g">
        <figure className="fdr-p rvl">
          <div className="fdr-arch">
            <img src="assets/pics/web/founder-anil-1000.webp" srcSet="assets/pics/web/founder-anil-600.webp 600w, assets/pics/web/founder-anil-1000.webp 1000w"
              sizes="(max-width: 860px) min(86vw, 400px), 38vw" width="1000" height="1088" loading="lazy" decoding="async"
              alt={ta('Mr. Kukkadapu Anil, Founder & Managing Director of SSR Rice Mill')} />
          </div>
          <figcaption className="fdr-b"><b>28</b><span>{tr('years in rice milling')}</span></figcaption>
        </figure>
        <div className={open ? 'fdr-t rvl open' : 'fdr-t rvl'}>
          <span className="pbk">{tr('Our founder')}</span>
          <h2 id="fdr-n">{tr('Mr. Kukkadapu Anil')}</h2>
          <p className="fdr-r">{tr('Founder & Managing Director')}</p>
          <p className="fdr-lead">{tr('Kukkadapu Anil has worked in rice milling for 28 years. He founded Sri Sai Ramana Modern Rice Mill and runs it as Managing Director.')}</p>
          <div className="fdr-more" id="fdr-more" ref={more}>
            <p>{tr('He built the business on steady quality and on long relationships with the farmers who sell paddy to the mill and the customers who buy its rice.')}</p>
            <p>{tr('His aim is simple: the same good rice in every bag, and a mill that farmers and customers can trust.')}</p>
          </div>
          <button type="button" className="fdr-tog" aria-expanded={open} aria-controls="fdr-more" onClick={toggle}>
            {tr(open ? 'Show less' : 'Read more')}<Icon name="chevron-down" />
          </button>
        </div>
      </div>
    </section>
  );
}
