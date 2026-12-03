import { MAPS_URL, PHONE_TEL } from '../data/config.js';
import { useLang } from '../i18n.jsx';
import { Icon } from './Icons.jsx';
import { WA_VISIT } from './Visit.jsx';

/* Always-at-hand contact, shown once the hero has scrolled away (see useScrollUI, html.fab-on):
   - phones: a bar at the bottom of the screen with Call / WhatsApp / Directions, one thumb away
   - laptops: a round WhatsApp button in the corner (phone numbers there open the call panel instead) */
export default function ActionBar() {
  const { tr, ta, wa } = useLang();
  const waHref = wa(WA_VISIT);
  return (
    <>
      <nav className="abar" aria-label={ta('Quick contact')}>
        <a href={'tel:' + PHONE_TEL}><Icon name="phone" /><span>{tr('Call')}</span></a>
        <a className="abar-wa" href={waHref} target="_blank" rel="noopener" aria-label={ta('Chat with us on WhatsApp (opens in a new tab)')}>
          <Icon name="whatsapp" /><span>{tr('WhatsApp')}</span>
        </a>
        <a href={MAPS_URL} target="_blank" rel="noopener"><Icon name="navigation" /><span>{tr('Directions')}</span></a>
      </nav>
      <a className="fab" href={waHref} target="_blank" rel="noopener" aria-label={ta('Chat with us on WhatsApp (opens in a new tab)')}>
        <span className="fab-t">{tr('Chat on WhatsApp')}</span>
        <Icon name="whatsapp" />
      </a>
    </>
  );
}
