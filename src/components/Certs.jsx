import { useLang } from '../i18n.jsx';

/* Certifications printed on every SSR / A+ bag: the FSSAI food licence and the green vegetarian mark.
   Drawn as type (like the oval on the bag), not copied artwork. */
export const FSSAI_LIC = '13621031000095';

export function FssaiMark() {
  return (
    <svg className="fssai" viewBox="0 0 120 64" aria-hidden="true">
      <ellipse cx="60" cy="32" rx="57" ry="29" />
      <text x="60" y="34" textAnchor="middle">fssai</text>
      <line x1="34" y1="40" x2="86" y2="40" />
    </svg>
  );
}

export function VegMark() {
  return <span className="vegm" aria-hidden="true"><i></i></span>;
}

/* the strip under the rice packs */
export default function Certs() {
  const { tr, ta } = useLang();
  return (
    <ul className="certs rvl" aria-label={ta('Certifications')}>
      <li>
        <FssaiMark />
        <div><b>{tr('FSSAI licensed')}</b><span>{tr('Lic. No.')} {FSSAI_LIC}</span></div>
      </li>
      <li>
        <VegMark />
        <div><b>{tr('100% vegetarian')}</b><span>{tr('Pure rice, nothing added')}</span></div>
      </li>
    </ul>
  );
}
