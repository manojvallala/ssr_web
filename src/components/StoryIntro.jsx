import { useLang } from '../i18n.jsx';

export default function StoryIntro() {
  const { tr } = useLang();
  return (
    <section className="sintro" id="story-intro">
      <div className="wrap">
        <div className="sh">
          <span className="tag">{tr('Our story')}</span>
          <h2>{tr('How a bag of SSR rice is made')}</h2>
          <p>{tr('Ten steps, from the monsoon planting to your kitchen.')}</p>
        </div>
      </div>
    </section>
  );
}
