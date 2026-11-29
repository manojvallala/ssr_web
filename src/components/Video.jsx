import { forwardRef, useCallback } from 'react';

/* Background <video>: muted (as a real attribute, which React leaves out), inline on iPhone, never any controls,
   no picture-in-picture / casting / download, not focusable.
   It stays invisible (CSS) until frames are actually playing - class "ok" - so phones never show a blank box or a
   play button: the poster picture underneath shows instead. */
const ready = new WeakSet();
const on = (e) => e.target.classList.add('ok');
const off = (e) => e.target.classList.remove('ok');

const Video = forwardRef(function Video({ children, ...props }, ref) {
  const setRef = useCallback((el) => {
    if (el && !ready.has(el)) {
      ready.add(el);
      el.muted = true;
      el.defaultMuted = true;
      el.setAttribute('muted', '');
      el.setAttribute('playsinline', '');
      el.setAttribute('webkit-playsinline', '');
      el.setAttribute('disablepictureinpicture', '');
      el.setAttribute('disableremoteplayback', '');
      el.setAttribute('x-webkit-airplay', 'deny');
      el.setAttribute('controlslist', 'nodownload nofullscreen noremoteplayback');
      el.addEventListener('playing', on);
      el.addEventListener('emptied', off);
    }
    if (typeof ref === 'function') ref(el);
    else if (ref) ref.current = el;
  }, [ref]);
  return (
    <video ref={setRef} tabIndex={-1} muted playsInline {...props}>{children}</video>
  );
});

export default Video;
