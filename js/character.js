// Character pages: cursor magic in the character's colours, a portrait that
// tilts toward the pointer, a coloured spotlight and a drifting backdrop.
import { createMagic } from './magic.js';

const body = document.body;
const config = JSON.parse(body.dataset.magic || '{}');
const canvas = document.querySelector('.magic-canvas');
const portrait = document.querySelector('[data-tilt]');
const bg = document.querySelector('.stage-bg .hero-media');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

const magic = canvas && createMagic(canvas, config);

// Pointer state, eased toward the target every frame.
let tx = innerWidth / 2, ty = innerHeight / 3, x = tx, y = ty, lastX = tx, lastY = ty, frame = 0;

function render() {
  frame = 0;
  x += (tx - x) * 0.14;
  y += (ty - y) * 0.14;
  const nx = x / innerWidth - 0.5;
  const ny = y / innerHeight - 0.5;

  body.style.setProperty('--mx', `${x}px`);
  body.style.setProperty('--my', `${y}px`);

  if (!reduce) {
    if (portrait) {
      const r = portrait.getBoundingClientRect();
      const px = (x - (r.left + r.width / 2)) / innerWidth;
      const py = (y - (r.top + r.height / 2)) / innerHeight;
      portrait.style.setProperty('--ry', `${(px * 22).toFixed(2)}deg`);
      portrait.style.setProperty('--rx', `${(-py * 18).toFixed(2)}deg`);
      portrait.style.setProperty('--gx', `${((x - r.left) / r.width) * 100}%`);
      portrait.style.setProperty('--gy', `${((y - r.top) / r.height) * 100}%`);
    }
    if (bg) bg.style.transform = `translate3d(${(-nx * 24).toFixed(1)}px, ${(-ny * 18).toFixed(1)}px, 0) scale(1.04)`;
  }
  if (Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5) frame = requestAnimationFrame(render);
}
const request = () => { if (!frame) frame = requestAnimationFrame(render); };

addEventListener('pointermove', (e) => {
  tx = e.clientX; ty = e.clientY;
  const dx = e.clientX - lastX, dy = e.clientY - lastY;
  const dist = Math.hypot(dx, dy);
  if (magic && dist > 2) magic.emit(e.clientX, e.clientY, Math.min(6, 1 + (dist / 10) | 0), dx * 8, dy * 8);
  lastX = e.clientX; lastY = e.clientY;
  request();
}, { passive: true });

addEventListener('pointerdown', (e) => {
  if (e.target.closest('a, button, .site-nav')) return;
  magic?.burst(e.clientX, e.clientY);
  portrait?.classList.remove('is-pulsing');
  void portrait?.offsetWidth;
  portrait?.classList.add('is-pulsing');
});

// A little ambient magic around the portrait until the visitor moves.
if (magic && portrait && !reduce) {
  let idle = 0;
  const ambient = setInterval(() => {
    if (document.hidden) return;
    const r = portrait.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const a = Math.random() * Math.PI * 2;
    magic.emit(r.left + r.width / 2 + Math.cos(a) * r.width * 0.55, r.top + r.height / 2 + Math.sin(a) * r.height * 0.5, 1);
    if (fine && ++idle > 400) clearInterval(ambient);
  }, 140);
}

request();
