// The Restricted Section: the page-turning book in the hero, film previews
// that play while hovered (with a sound toggle), and the film rails.

const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Flipbook ----------
   Pages form an endless stream S0, S1, S2, ... (the image list, repeating).
   At rest the spread shows S(2k-1) on the left and S(2k) on the right.
   The turning leaf has S(2k) on its front and S(2k+1) on its back, and S(2k+2)
   waits underneath on the right. When the leaf lands, the left page takes
   S(2k+1), the leaf jumps back unseen, and the next turn begins. */
const flipbook = document.querySelector('.flipbook');
if (flipbook) {
  const images = flipbook.dataset.pages.split(',').map((s) => s.trim());
  const N = images.length;
  const left = flipbook.querySelector('.flipbook__page--left');
  const right = flipbook.querySelector('.flipbook__page--right');
  const leaf = flipbook.querySelector('.flipbook__leaf');
  const front = flipbook.querySelector('.flipbook__face--front');
  const back = flipbook.querySelector('.flipbook__face--back');
  const S = (n) => `url("${images[((n % N) + N) % N]}")`;
  let k = 0, visible = true, timer = 0, turning = null;

  const layout = () => {
    left.style.backgroundImage = S(2 * k - 1);
    front.style.backgroundImage = S(2 * k);
    back.style.backgroundImage = S(2 * k + 1);
    right.style.backgroundImage = S(2 * k + 2);
  };

  const turn = () => {
    timer = 0;
    if (!visible || document.hidden) return;
    const duration = 1500;
    const easing = 'cubic-bezier(.45, .05, .25, 1)';
    turning = leaf.animate(
      [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-180deg)' }],
      { duration, easing, fill: 'forwards' },
    );
    // Shade the page as it lifts and lays down.
    front.animate([{ '--shade': 0 }, { '--shade': 1 }], { duration: duration / 2, easing, fill: 'forwards' });
    back.animate([{ '--shade': 1 }, { '--shade': 0 }], { duration: duration / 2, delay: duration / 2, easing, fill: 'both' });
    turning.onfinish = () => {
      k += 1;
      layout();
      leaf.getAnimations().forEach((a) => a.cancel());
      front.getAnimations().forEach((a) => a.cancel());
      back.getAnimations().forEach((a) => a.cancel());
      turning = null;
      timer = setTimeout(turn, 1100);
    };
  };

  // Load every page first so nothing pops in mid-turn.
  Promise.all(images.map((src) => { const i = new Image(); i.src = src; return i.decode().catch(() => {}); })).then(() => {
    layout();
    if (reduceMotion) return;
    timer = setTimeout(turn, 700);
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !timer && !turning) timer = setTimeout(turn, 400);
    }).observe(flipbook);
    document.addEventListener('visibilitychange', () => { if (!document.hidden && visible && !timer && !turning) timer = setTimeout(turn, 400); });
  });
}

/* ---------- Film previews ----------
   A clip downloads only when its card is hovered (or tapped), plays muted,
   and stops back to the cover when the pointer leaves. The sound button on a
   card unmutes it; unmuting one card mutes whichever card had sound before. */
const SOUND_OFF = '<svg class="icon-off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m23 9-6 6"/><path d="m17 9 6 6"/></svg>';
const SOUND_ON = '<svg class="icon-on" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>';

let current = null; // the card playing now
let audible = null; // the card allowed to play with sound

function videoFor(card) {
  let video = card.querySelector('video');
  if (!video) {
    video = document.createElement('video');
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.setAttribute('aria-hidden', 'true');
    video.src = card.dataset.video;
    video.addEventListener('playing', () => { if (current === card) card.classList.add('is-playing'); });
    card.insertBefore(video, card.querySelector('figcaption'));
  }
  return video;
}

function setSound(card, on) {
  const btn = card.querySelector('.movie-card__sound');
  btn.setAttribute('aria-pressed', String(on));
  btn.setAttribute('aria-label', `${on ? 'Mute' : 'Unmute'} preview: ${card.dataset.title}`);
  const video = card.querySelector('video');
  if (video) video.muted = !on || !mayPlaySound();
}

// Browsers only allow sound after the visitor has clicked or tapped the page.
const mayPlaySound = () => navigator.userActivation?.hasBeenActive ?? true;

function play(card) {
  if (current && current !== card) stop(current);
  current = card;
  const video = videoFor(card);
  video.muted = audible !== card || !mayPlaySound();
  video.play().catch(() => {
    // Some browsers refuse sound without a recent click: fall back to muted.
    video.muted = true;
    if (audible === card) { audible = null; setSound(card, false); }
    video.play().catch(() => {});
  });
}

function stop(card) {
  clearTimeout(card._intent);
  card.classList.remove('is-playing');
  const video = card.querySelector('video');
  if (video) {
    video.pause();
    // A clip that never got going is still downloading: drop it so it does
    // not compete with the one the visitor moves on to.
    if (video.readyState < 3) { video.removeAttribute('src'); video.load(); video.remove(); }
    else video.currentTime = 0;
  }
  if (current === card) current = null;
}

document.querySelectorAll('.movie-card').forEach((card) => {
  card.dataset.title = card.querySelector('figcaption')?.textContent.trim() ?? 'film';
  card.tabIndex = 0;
  card.setAttribute('aria-label', `${card.dataset.title}: preview`);

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'movie-card__sound';
  btn.innerHTML = SOUND_OFF + SOUND_ON;
  card.append(btn);
  setSound(card, false);

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (audible === card) {
      audible = null;
      setSound(card, false);
    } else {
      if (audible) setSound(audible, false);
      audible = card;
      setSound(card, true);
      if (current !== card) play(card);
    }
  });

  if (canHover) {
    // A short pause before playing, so sweeping across the rail does not
    // start downloading every clip the pointer passes over.
    card.addEventListener('pointerenter', () => { clearTimeout(card._intent); card._intent = setTimeout(() => play(card), 160); });
    card.addEventListener('pointerleave', () => stop(card));
  } else {
    card.addEventListener('click', () => (current === card ? stop(card) : play(card)));
  }
  // Keyboard: focusing a card plays it, leaving it stops it.
  card.addEventListener('focusin', (e) => { if (e.target === card && !card.matches(':hover')) play(card); });
  card.addEventListener('focusout', (e) => { if (!card.contains(e.relatedTarget) && !card.matches(':hover')) stop(card); });
});

// Stop a preview that scrolls out of view.
const offscreen = new IntersectionObserver((entries) => {
  for (const e of entries) if (!e.isIntersecting && e.target === current) stop(e.target);
}, { threshold: 0.25 });
document.querySelectorAll('.movie-card').forEach((c) => offscreen.observe(c));

/* ---------- Rail buttons ---------- */
document.querySelectorAll('.rail').forEach((rail) => {
  const track = rail.querySelector('.rail__track');
  const prev = rail.querySelector('.rail__btn--prev');
  const next = rail.querySelector('.rail__btn--next');
  const step = () => track.clientWidth * 0.85;
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));

  let frame = 0;
  const update = () => {
    frame = 0;
    prev.disabled = track.scrollLeft < 8;
    next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8;
  };
  track.addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
  new ResizeObserver(update).observe(track);
});
