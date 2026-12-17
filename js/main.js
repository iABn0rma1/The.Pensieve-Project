// Shared behaviour for every page. Loaded as a module, so it runs after
// the HTML is parsed and never blocks the first paint.

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Navigation ---------- */
const nav = document.querySelector('.site-nav');
if (nav) {
  const toggle = nav.querySelector('.site-nav__toggle');
  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', (e) => {
    if (e.target.closest('.site-nav__links a')) nav.classList.remove('is-open');
  });

  // Mark the current page.
  // Compare paths with any .html or index dropped, so /send-an-owl,
  // /send-an-owl.html and / vs /index.html all match their nav link.
  const page = (path) => path.replace(/\.html$/, '').replace(/\/index$/, '/');
  const here = page(location.pathname);
  nav.querySelectorAll('.site-nav__links a').forEach((a) => {
    if (page(new URL(a.href).pathname) === here) a.setAttribute('aria-current', 'page');
  });

  // Solid nav once the page is scrolled. A sentinel avoids a scroll listener.
  const sentinel = document.createElement('div');
  sentinel.style.cssText = 'position:absolute;top:0;height:40px;width:1px;pointer-events:none';
  document.body.prepend(sentinel);
  new IntersectionObserver(([entry]) => nav.classList.toggle('is-scrolled', !entry.isIntersecting)).observe(sentinel);
}

/* ---------- Images fade in as they arrive ---------- */
function markLoaded(img) {
  if (img.complete && img.naturalWidth) img.classList.add('is-loaded');
  else {
    img.addEventListener('load', () => img.classList.add('is-loaded'), { once: true });
    img.addEventListener('error', () => img.classList.add('is-loaded'), { once: true });
  }
}
document.querySelectorAll('img.fade-img').forEach(markLoaded);

/* ---------- Video posters load only when the video is near the viewport ---------- */
const posterVideos = document.querySelectorAll('video[data-poster]');
if (posterVideos.length) {
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      // The small poster when the video is under ~900 device pixels wide (the
      // film replaces it within a moment, so a little softness is fine).
      const { poster, posterSmall } = entry.target.dataset;
      const small = posterSmall && entry.boundingClientRect.width * devicePixelRatio <= 900;
      entry.target.poster = small ? posterSmall : poster;
      io.unobserve(entry.target);
    }
  }, { rootMargin: '400px 0px' });
  posterVideos.forEach((v) => io.observe(v));
}

/* ---------- Reveal on scroll ---------- */
const revealables = document.querySelectorAll('[data-reveal]');
if (reduceMotion || !('IntersectionObserver' in window)) {
  revealables.forEach((el) => el.classList.add('is-visible'));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  revealables.forEach((el) => io.observe(el));
}

/* ---------- Prefetch the next page ----------
   Chromium uses the speculation rules in each page's <head>. Other browsers
   get a plain prefetch when the pointer rests on a link. */
if (!HTMLScriptElement.supports?.('speculationrules')) {
  const done = new Set();
  const prefetch = (href) => {
    if (done.has(href)) return;
    done.add(href);
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = href;
    document.head.append(link);
  };
  document.addEventListener('pointerover', (e) => {
    // Our own pages only: same origin, and a page path rather than a file.
    const a = e.target.closest?.('a[href]');
    if (a && a.origin === location.origin && !/\.(?!html$)\w+$/.test(a.pathname)) prefetch(a.href.split('#')[0]);
  }, { passive: true });
}
