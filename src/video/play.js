// Shared behaviour for the demo videos on the home page and the project page.
// The video never plays on its own: preload="none" means no video bytes are fetched until
// the visitor presses play, and the large button starts it with sound from that click.
export function wireVideo(frame, { lazyPoster = false } = {}) {
  const video = frame.querySelector('video');
  const play = frame.querySelector('.vid-play');
  if (!video) return () => {};
  const offs = [];
  const on = (el, ev, fn) => { el.addEventListener(ev, fn); offs.push(() => el.removeEventListener(ev, fn)); };

  // The large button is only for the first start; after that the native controls take over.
  const hide = () => { if (play) play.hidden = true; };
  if (play) {
    on(play, 'click', () => {
      hide();
      const p = video.play();
      if (p && p.catch) p.catch(() => { play.hidden = false; });
      video.focus({ preventScroll: true });
    });
  }
  on(video, 'play', hide);

  // Home page: the poster image loads only when the video comes near the screen.
  let io = null;
  if (lazyPoster && video.dataset.poster && !video.getAttribute('poster')) {
    const set = () => video.setAttribute('poster', video.dataset.poster);
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { set(); io.disconnect(); } }, { rootMargin: '600px 0px' });
      io.observe(frame);
    } else set();
  }
  return () => { offs.forEach((f) => f()); io?.disconnect(); };
}

