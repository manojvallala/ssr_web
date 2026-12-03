import { FACEBOOK_URL, INSTAGRAM_URL } from '../data/config.js';
import { useLang } from '../i18n.jsx';
import { Icon } from './Icons.jsx';

/* "Follow us" + Instagram / Facebook icons. Used in the top bar (desktop), the phone menu and the footer. */
const LINKS = [
  ['instagram', INSTAGRAM_URL, 'SSR Rice Mill on Instagram (opens in a new tab)'],
  ['facebook', FACEBOOK_URL, 'SSR Rice Mill on Facebook (opens in a new tab)'],
];

export default function Social({ className = '' }) {
  const { tr, ta } = useLang();
  return (
    <div className={'soc ' + className}>
      <span>{tr('Follow us')}</span>
      {LINKS.map(([n, href, label]) => (
        <a key={n} href={href} target="_blank" rel="noopener" aria-label={ta(label)} title={n === 'instagram' ? 'Instagram' : 'Facebook'}>
          <Icon name={n} />
        </a>
      ))}
    </div>
  );
}
