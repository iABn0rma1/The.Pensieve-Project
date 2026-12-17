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

// Welcome film: a looping, full-width clip. It starts only once the visitor
// has scrolled and at least 24% of it is on screen, and pauses again when it
// drops below that or the tab is hidden. It starts muted (browsers block sound
// until the visitor interacts); the first click anywhere turns the sound on.
const film = document.querySelector('.welcome__video video');

if (film) {
  if (reduceMotion) {
    film.controls = true; // no autoplay: let the visitor start it
  } else {
    const SHOWN = 0.24;
    // Checked after the first frame: reading the scroll position during
    // start-up forces an early layout.
    let scrolled = false;
    requestAnimationFrame(() => { if (!scrolled && window.scrollY > 0) { scrolled = true; warm(); sync(); } });
    let inView = false;

    const sync = () => {
      const want = scrolled && inView && !document.hidden;
      if (want && film.paused) film.play().catch(() => {});
      else if (!want && !film.paused) film.pause();
    };

    // Start fetching a little before it is needed, so it plays straight away,
    // but only once the visitor scrolls: the film overlaps the hero, so without
    // that check every visit would download it while the hero is still loading.
    let near = false;
    const warm = () => { if (near && scrolled && film.preload !== 'auto') film.preload = 'auto'; };
    new IntersectionObserver(([e]) => { near = e.isIntersecting; warm(); }, { rootMargin: '0px 0px 50% 0px' }).observe(film);

    new IntersectionObserver(([e]) => {
      inView = e.intersectionRatio >= SHOWN;
      sync();
    }, { threshold: [0, SHOWN, 0.5, 1] }).observe(film);

    addEventListener('scroll', () => { scrolled = true; warm(); sync(); }, { passive: true, once: true });

    // Sound toggle, bottom left. A click is a user gesture, so the browser
    // lets the film play with sound from then on.
    const OFF = '<svg class="icon-off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m23 9-6 6"/><path d="m17 9 6 6"/></svg>';
    const ON = '<svg class="icon-on" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>';
    const sound = document.createElement('button');
    sound.type = 'button';
    sound.className = 'film-sound';
    sound.innerHTML = OFF + ON;
    const showSound = () => {
      sound.setAttribute('aria-pressed', String(!film.muted));
      sound.setAttribute('aria-label', film.muted ? 'Turn sound on' : 'Turn sound off');
    };
    let chosen = false; // set once the visitor has picked sound on or off
    sound.addEventListener('click', () => {
      chosen = true;
      film.muted = !film.muted;
      showSound();
      scrolled = true; // they can see it, so let it play
      near = true; warm();
      sync();
    });
    showSound();
    film.closest('.welcome__film').append(sound);

    // The first click or tap anywhere on the page turns the sound on; the film
    // then plays with sound whenever it is on screen. The button turns it off.
    const firstClick = (e) => {
      document.removeEventListener('click', firstClick);
      if (chosen || sound.contains(e.target)) return;
      chosen = true;
      film.muted = false;
      showSound();
      sync();
    };
    document.addEventListener('click', firstClick);
    document.addEventListener('visibilitychange', sync);
  }
}
