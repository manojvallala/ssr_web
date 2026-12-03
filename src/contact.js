import { PACKS } from './data/langs.js';
import { EMAIL } from './data/config.js';
import { IS_MOBILE } from './util.js';

/* Email links. Phones: the phone's mail app (Gmail on Android). Laptops: Gmail compose in a new tab,
   with To, Subject and message filled in. Texts per place and language are in each language pack (data/langs.js, MAIL). */
const enc = (s) => encodeURIComponent(s.replace(/\n/g, '\r\n'));

/* any ready-written email to the mill */
export function mailCompose(s, b) {
  if (IS_MOBILE) return { href: 'mailto:' + EMAIL + '?subject=' + enc(s) + '&body=' + enc(b), target: undefined, rel: undefined };
  return {
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(EMAIL) + '&su=' + encodeURIComponent(s) + '&body=' + encodeURIComponent(b),
    target: '_blank', rel: 'noopener',
  };
}

export function mailHref(place, lang) {
  const [s, b] = (PACKS[lang] || PACKS.en).MAIL[place];
  return mailCompose(s, b);
}
