import { useLang } from '../i18n.jsx';

/* The founder: portrait on a warm arch (photo cut out of its white studio background), name, role and his story. */
export default function Founder() {
  const { tr, ta } = useLang();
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
        <div className="fdr-t rvl">
          <span className="pbk">{tr('Our founder')}</span>
          <h2 id="fdr-n">{tr('Mr. Kukkadapu Anil')}</h2>
          <p className="fdr-r">{tr('Founder & Managing Director')}</p>
          <p className="fdr-lead">{tr('With 28 years of extensive experience in the rice milling industry, Mr. Kukkadapu Anil is the driving force behind Sri Sai Ramana Parboiled Modern Rice Mill (SSR). His journey reflects dedication, entrepreneurial vision and a deep understanding of the rice industry.')}</p>
          <p>{tr('As an experienced businessman and visionary entrepreneur, he has built his professional journey around quality, integrity and continuous growth. His commitment to maintaining high standards in rice processing, strengthening relationships with farmers and earning the trust of customers has shaped the foundation of the business.')}</p>
          <p>{tr('With humble leadership and a forward-thinking approach, Mr. Anil continues to guide the organisation towards excellence and progress. His vision is to uphold the values of trust, deliver consistent quality and build a lasting legacy in the rice milling industry.')}</p>
        </div>
      </div>
    </section>
  );
}
