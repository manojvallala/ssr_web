/* Background videos, tuned for phones (most visitors).
   - Phones get light cuts: NN-m.mp4 (480p) and hero-m.mp4 (portrait), desktops the 720p files.
   - Data Saver / 2G: no video at all, the poster pictures stay.
   - Autoplay can be refused (iPhone Low Power Mode, in-app browsers such as WhatsApp/Instagram on Android).
     The video then stays invisible over its poster, and starts on the visitor's first tap. */

const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
export const SAVE_DATA = !!(conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '')));
export const SMALL = window.matchMedia ? matchMedia('(max-width: 760px)').matches : true;
export const VIDEO_OK = !SAVE_DATA;

/* 'assets/story/03' -> 'assets/story/03-m.mp4' on phones, 'assets/story/03.mp4' elsewhere */
export const vsrc = (base) => base + (SMALL ? '-m' : '') + '.mp4';

const waiting = new Set();
let armed = false;
function retryOnTap() {
  if (armed) return;
  armed = true;
  const go = () => {
    waiting.forEach((v) => { if (!v.isConnected || v.dataset.want !== '1') waiting.delete(v); else start(v); });
    if (!waiting.size) { ['touchend', 'click', 'keydown'].forEach((e) => removeEventListener(e, go, true)); armed = false; }
  };
  ['touchend', 'click', 'keydown'].forEach((e) => addEventListener(e, go, { capture: true, passive: true }));
}

function start(v) {
  const p = v.play();
  if (p && p.then) p.then(() => waiting.delete(v), () => { if (v.dataset.want === '1') { waiting.add(v); retryOnTap(); } });
}

/* ask a video to play (true) or pause (false); safe to call repeatedly */
export function want(v, on) {
  if (!v) return;
  if (on && VIDEO_OK) {   // plays with Reduce Motion on too: calm, muted footage is the heart of the site
    v.dataset.want = '1';
    if (v.paused || v.ended) start(v);
  } else {
    v.dataset.want = '';
    waiting.delete(v);
    if (!v.paused) v.pause();
  }
}

/* free a video's buffers and decoder (phones only manage a few at once) */
export function unload(v) {
  if (!v || !v.getAttribute('src')) return;
  want(v, false);
  v.removeAttribute('src');
  v.load();
  v.classList.remove('ok');
}
