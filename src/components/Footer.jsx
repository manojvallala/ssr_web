import { MAPS_URL, PHONE_TEL, PHONE_TEXT, PHONE2_TEL, PHONE2_TEXT } from '../data/config.js';
import { useLang } from '../i18n.jsx';
import { Icon } from './Icons.jsx';
import { MailLink } from './Visit.jsx';
import { FSSAI_LIC, FssaiMark, VegMark } from './Certs.jsx';
import Social from './Social.jsx';

const WA_FOOT = 'https://wa.me/919963083339?text=Hello%20SSR%20Rice%20Mill%2C%20I%20found%20your%20website%20and%20have%20an%20enquiry.%20Please%20get%20in%20touch%20with%20me.';

/* "Crafted with ♥ by Brisk Collective": one sentence per language with the heart and the link as placeholders,
   so each language keeps its own word order (the verb comes last in Telugu, Hindi and Kannada) */
const MAKER_URL = 'https://www.briskcollective.space/';
function Credit() {
  const { tr, ta } = useLang();
  return tr('Crafted with {heart} by {brisk}').split(/(\{heart\}|\{brisk\})/).map((part, i) => {
    if (part === '{heart}') return <Icon key={i} name="heart" className="ic fb-h" />;
    if (part === '{brisk}') return <a key={i} href={MAKER_URL} target="_blank" rel="noopener" aria-label={ta('Brisk Collective (opens in a new tab)')}>Brisk Collective</a>;
    return part;
  });
}

export default function Footer() {
  const { tr, ta, wa, lang } = useLang();
  return (
    <footer>
      <div className="fg">
        <div>
          <div className="flock"><img src="assets/logo/ssr-mark-light.png" width="410" height="215" alt={ta('Sri Sai Ramana Parboiled Modern Rice Mill (SSR)')} loading="lazy" /></div>
          <p className="ftag">{tr('Tasty · Traditional · Classic')}</p>
          <h4 style={{ display: 'none' }}>{tr('SSR Rice Mill')}</h4>
          <p style={{ maxWidth: '380px' }}>{tr('Premium parboiled rice milled with care for everyday meals and special moments. Grain you can trust, straight from the mill.')}</p>
          <p className="fct">
            <a href={'tel:' + PHONE_TEL}><Icon name="phone" />{' ' + PHONE_TEXT}</a><br />
            <a href={'tel:' + PHONE2_TEL}><Icon name="phone" />{' ' + PHONE2_TEXT}</a><br />
            <MailLink place="foot" lang={lang} /><br />
            <a className="wa" href={wa(WA_FOOT)} target="_blank" rel="noopener" aria-label={ta('Chat with us on WhatsApp (opens in a new tab)')}><Icon name="whatsapp" />{tr(' Chat on WhatsApp')}</a>
          </p>
          <p className="fcert"><span><FssaiMark />{tr('Lic. No.')} {FSSAI_LIC}</span><span><VegMark />{tr('100% vegetarian')}</span></p>
          <Social className="soc-foot" />
        </div>
        <div>
          <h4>{tr('Quick links')}</h4>
          <a href="#shop">{tr('Our rice')}</a><a href="#about">{tr('About us')}</a><a href="#faq">{tr('FAQ')}</a>
          <a href={wa(WA_FOOT)} target="_blank" rel="noopener" aria-label={ta('Contact us on WhatsApp (opens in a new tab)')}>{tr('Contact')}</a>
        </div>
        <div>
          <h4>{tr('Explore')}</h4>
          <a href="#story-intro">{tr('Our story')}</a><a href="#founder">{tr('Our founder')}</a><a href="#faq">{tr('FAQ')}</a><a target="_blank" rel="noopener" href={MAPS_URL}>{tr('Directions')}</a>
        </div>
      </div>
      <div className="fb">{tr('© 2026 Sri Sai Ramana Parboiled Modern Rice Mill. All rights reserved.')} <Credit /></div>
    </footer>
  );
}
