import { useLang } from '../i18n.jsx';

export default function StoryIntro() {
  const { tr } = useLang();
  return (
    <section className="sintro" id="story-intro">
      <div className="wrap">
        <div className="sh">
          <span className="tag">{tr('Our story')}</span>
          <h2>{tr('From paddy field to your plate')}</h2>
          <p>{tr('Follow every grain through ten stages — the way SSR grows, gathers, mills and delivers rice.')}</p>
        </div>
      </div>
    </section>
  );
}
