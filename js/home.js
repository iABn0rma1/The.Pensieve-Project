// Landing page parallax: each layer moves at its own speed as the page scrolls,
// and drifts slightly with the pointer on desktop. Transform-only, one rAF per frame.

const hero = document.querySelector('.hero');
const layers = [...document.querySelectorAll('.hero__layer')].map((el) => ({ el, depth: parseFloat(el.dataset.depth) || 0 }));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (hero && layers.length && !reduceMotion) {
  let scrollY = 0, px = 0, py = 0, tx = 0, ty = 0;
  let visible = true, frame = 0;

  const render = () => {
    frame = 0;
    // Ease the pointer offset so it glides instead of jumping.
    tx += (px - tx) * 0.08;
    ty += (py - ty) * 0.08;
    for (const { el, depth } of layers) {
      const drift = (1 - depth) * 14; // nearer layers drift more
      el.style.transform = `translate3d(${(tx * drift).toFixed(2)}px, ${(scrollY * depth + ty * drift * 0.5).toFixed(2)}px, 0)`;
    }
    if (visible && (Math.abs(px - tx) > 0.001 || Math.abs(py - ty) > 0.001)) request();
  };
  const request = () => { if (!frame) frame = requestAnimationFrame(render); };

  addEventListener('scroll', () => {
    scrollY = Math.min(window.scrollY, innerHeight * 1.2);
    if (visible) request();
  }, { passive: true });

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    hero.addEventListener('pointermove', (e) => {
      px = (e.clientX / innerWidth - 0.5) * 2;
      py = (e.clientY / innerHeight - 0.5) * 2;
      request();
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { px = py = 0; request(); });
  }

  // Stop working once the hero is out of view.
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) request(); }).observe(hero);
  request();
}

// Welcome film: a muted, looping, full-width clip. It starts only once the
// visitor has scrolled and at least 24% of it is on screen, and pauses again
// when it drops below that or the tab is hidden.
const film = document.querySelector('.welcome__video video');

if (film) {
  if (reduceMotion) {
    film.controls = true; // no autoplay: let the visitor start it
  } else {
    const SHOWN = 0.24;
    let scrolled = window.scrollY > 0;
    let inView = false;

    const sync = () => {
      const want = scrolled && inView && !document.hidden;
      if (want && film.paused) film.play().catch(() => {});
      else if (!want && !film.paused) film.pause();
    };

    // Start fetching a little before it is needed, so it plays straight away.
    new IntersectionObserver(([e], io) => {
      if (e.isIntersecting) { film.preload = 'auto'; io.disconnect(); }
    }, { rootMargin: '0px 0px 50% 0px' }).observe(film);

    new IntersectionObserver(([e]) => {
      inView = e.intersectionRatio >= SHOWN;
      sync();
    }, { threshold: [0, SHOWN, 0.5, 1] }).observe(film);

    if (!scrolled) addEventListener('scroll', () => { scrolled = true; sync(); }, { passive: true, once: true });
    document.addEventListener('visibilitychange', sync);
  }
}
