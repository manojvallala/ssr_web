import * as C from './content.js';

/* The four site languages: [code, name in its own script, short label for small screens, English name].
   English and Telugu ship with the page; Hindi and Kannada are fetched only when someone picks them
   (data/lang-hi.js, data/lang-kn.js), together with their Noto fonts. */
export const LANGS = [
  ['en', 'English', 'EN', 'English'],
  ['te', 'తెలుగు', 'తెలుగు', 'Telugu'],
  ['hi', 'हिंदी', 'हिंदी', 'Hindi'],
  ['kn', 'ಕನ್ನಡ', 'ಕನ್ನಡ', 'Kannada'],
];
export const CODES = LANGS.map((l) => l[0]);

/* One "pack" per language, all with the same shape:
   title (tab title; null = the one in index.html), T (English text -> translation; null = English),
   ANNOUNCE, FAQS, CH (story chapters), UI (rice finder; msg(name) builds the WhatsApp text),
   DISH / TEX (finder options by id), RICE (finder descriptions by id), MAIL (email subject + body per place),
   CALL_T (laptop call panel), ENQ (rice bag enquiry sheet), WA (WhatsApp message English -> translation), CHAPTER (story labels). */
const col = (rows, i) => Object.fromEntries(rows.map((r) => [r[0], r[i]]));
const rice = (k) => Object.fromEntries(Object.entries(C.RICE).map(([id, r]) => [id, r[k]]));

const EN = {
  title: null, T: null, WA: null,
  ANNOUNCE: C.ANNOUNCE, FAQS: C.FAQS, CH: C.CH, UI: C.UI.en,
  DISH: col(C.DISH, 1), TEX: col(C.TEX, 1), RICE: rice('en'),
  MAIL: { visit: C.MAIL.visit.en, foot: C.MAIL.foot.en }, CALL_T: C.CALL_T.en, ENQ: C.ENQ.en,
  CHAPTER: { label: 'Chapter {n} of {N}', aria: 'Chapter {k}' },
};

const TE = {
  title: C.TITLE_TE, T: C.TE, WA: C.WA_TE,
  ANNOUNCE: C.ANNOUNCE_TE, FAQS: C.FAQS_TE, CH: C.CH_TE, UI: C.UI.te,
  DISH: col(C.DISH, 2), TEX: col(C.TEX, 2), RICE: rice('te'),
  MAIL: { visit: C.MAIL.visit.te, foot: C.MAIL.foot.te }, CALL_T: C.CALL_T.te, ENQ: C.ENQ.te,
  CHAPTER: { label: 'అధ్యాయం {n} / {N}', aria: 'అధ్యాయం {k}' },
};

export const PACKS = { en: EN, te: TE };

const LOAD = { hi: () => import('./lang-hi.js'), kn: () => import('./lang-kn.js') };
const FONTS = {
  hi: 'family=Noto+Sans+Devanagari:wght@400;500;600&family=Noto+Serif+Devanagari:wght@500;600',
  kn: 'family=Noto+Sans+Kannada:wght@400;500;600&family=Noto+Serif+Kannada:wght@500;600',
};

/* resolves once the language's texts (and font stylesheet) are ready */
export function loadPack(code) {
  if (PACKS[code]) return Promise.resolve(PACKS[code]);
  if (!LOAD[code]) return Promise.reject(new Error('unknown language ' + code));
  if (FONTS[code] && !document.getElementById('font-' + code)) {
    const l = document.createElement('link');
    l.id = 'font-' + code; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?' + FONTS[code] + '&display=swap';
    document.head.appendChild(l);
  }
  return LOAD[code]().then((m) => (PACKS[code] = m.default));
}
