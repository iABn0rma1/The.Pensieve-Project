// Cursor magic: a light particle system drawn on one full-screen canvas.
// createMagic(canvas, { type, colors, cycle }) returns { emit(x, y, n, speed), burst(x, y) }.
// Particles follow the pointer; each type has its own look and physics.

const TAU = Math.PI * 2;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZαβγδλπσΩ✦';

// Per-type behaviour: size, life (s), gravity (px/s²), drag, blend, spread speed.
const TYPES = {
  sparks: { size: [1.2, 3], life: [0.5, 1.1], gravity: 30, drag: 0.92, blend: 'lighter', speed: 120 },
  embers: { size: [1.2, 3.2], life: [0.8, 1.6], gravity: -90, drag: 0.94, blend: 'lighter', speed: 80 },
  smoke: { size: [14, 34], life: [1.2, 2.4], gravity: -25, drag: 0.96, blend: 'source-over', speed: 40 },
  bubbles: { size: [4, 12], life: [1.4, 2.6], gravity: -60, drag: 0.97, blend: 'lighter', speed: 50 },
  leaves: { size: [5, 9], life: [1.6, 2.8], gravity: 70, drag: 0.95, blend: 'source-over', speed: 90 },
  stars: { size: [3, 7], life: [0.7, 1.4], gravity: 10, drag: 0.93, blend: 'lighter', speed: 100 },
  coins: { size: [5, 8], life: [1.2, 2], gravity: 380, drag: 0.98, blend: 'source-over', speed: 160 },
  letters: { size: [12, 22], life: [1.2, 2.2], gravity: -40, drag: 0.95, blend: 'lighter', speed: 60 },
  hearts: { size: [6, 11], life: [1.2, 2], gravity: -50, drag: 0.95, blend: 'lighter', speed: 70 },
};

export function createMagic(canvas, config) {
  const ctx = canvas.getContext('2d');
  const type = TYPES[config.type] ? config.type : 'sparks';
  const spec = TYPES[type];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MAX = reduce ? 60 : 420;
  const parts = [];
  let dpr = 1, w = 0, h = 0, raf = 0, last = 0, hue = 0;

  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    w = innerWidth; h = innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
  };
  // Sized on first use, not at start-up: reading the window size before the
  // page has been laid out forces an early layout.
  addEventListener('resize', () => { if (w) resize(); }, { passive: true });

  function spawn(x, y, vx = 0, vy = 0, speed = spec.speed) {
    if (!w) resize();
    if (parts.length >= MAX) parts.shift();
    const a = rand(0, TAU);
    const s = rand(0.2, 1) * speed;
    const life = rand(...spec.life);
    parts.push({
      x, y, vx: vx * 0.25 + Math.cos(a) * s, vy: vy * 0.25 + Math.sin(a) * s,
      r: rand(...spec.size), life, age: 0,
      color: pick(config.colors), rot: rand(0, TAU), spin: rand(-4, 4),
      wob: rand(0, TAU), ch: pick(LETTERS),
    });
    if (!raf) raf = requestAnimationFrame(tick);
  }

  // Glows and blurred shapes are drawn once per colour (and letter) into a
  // small sprite, then stamped with drawImage: far cheaper than building a
  // gradient or a shadow blur for every particle on every frame.
  const sprites = new Map();
  function sprite(kind, color, ch = '') {
    const key = kind + color + ch;
    let s = sprites.get(key);
    if (s) return s;
    const size = kind === 'glow' || kind === 'puff' ? 64 : 96;
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    const m = size / 2;
    g.translate(m, m);
    g.fillStyle = color;
    if (kind === 'glow' || kind === 'puff') {
      const grad = g.createRadialGradient(0, 0, 0, 0, 0, m);
      if (kind === 'glow') { grad.addColorStop(0, '#fff'); grad.addColorStop(0.25, color); } else grad.addColorStop(0, color);
      grad.addColorStop(1, 'transparent');
      g.fillStyle = grad;
      g.fillRect(-m, -m, size, size);
    } else {
      g.shadowColor = color; g.shadowBlur = 18;
      if (kind === 'star') {
        g.beginPath();
        for (let i = 0; i < 8; i++) {
          const rr = i % 2 ? 16 * 0.28 : 16;
          g.lineTo(Math.cos((i * TAU) / 8) * rr, Math.sin((i * TAU) / 8) * rr);
        }
        g.closePath(); g.fill();
      } else if (kind === 'heart') {
        g.scale(1.6, 1.6);
        g.beginPath();
        g.moveTo(0, 3);
        g.bezierCurveTo(-10, -4, -5, -12, 0, -6);
        g.bezierCurveTo(5, -12, 10, -4, 0, 3);
        g.fill();
      } else {
        g.font = `40px Georgia, 'Times New Roman', serif`;
        g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(ch, 0, 0);
      }
    }
    sprites.set(key, c);
    return c;
  }
  // Stamp a sprite centred on the origin; unit = its size at scale 1.
  const stamp = (c, scale) => { const s = c.width * scale; ctx.drawImage(c, -s / 2, -s / 2, s, s); };

  function draw(p, k) {
    // k: remaining life 1 → 0
    const r = p.r * (type === 'smoke' ? 1 + (1 - k) * 1.6 : type === 'sparks' || type === 'embers' ? k : 1);
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.globalAlpha = type === 'smoke' ? k * 0.28 : Math.min(1, k * 1.6);
    let color = p.color;
    // Rainbow mode: hue in 15° steps, so the sprite cache stays small.
    if (config.cycle) color = `hsl(${Math.round(((hue + p.wob * 57) % 360) / 15) * 15} 95% 68%)`;
    ctx.fillStyle = color;
    ctx.strokeStyle = color;

    switch (type) {
      case 'sparks':
      case 'embers':
        stamp(sprite('glow', color), (r * 8) / 64);
        break;
      case 'smoke':
        stamp(sprite('puff', color), (r * 2) / 64);
        break;
      case 'bubbles': {
        ctx.lineWidth = 1.2;
        ctx.globalAlpha *= 0.85;
        ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
        ctx.globalAlpha *= 0.35;
        ctx.fill();
        ctx.globalAlpha = Math.min(1, k * 1.6);
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(-r * 0.35, -r * 0.35, r * 0.22, 0, TAU); ctx.fill();
        break;
      }
      case 'leaves': {
        ctx.rotate(p.rot);
        ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.45, 0, 0, TAU); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.stroke();
        break;
      }
      case 'stars':
        ctx.rotate(p.rot);
        stamp(sprite('star', color), (r * (0.6 + 0.4 * Math.sin(p.age * 14 + p.wob))) / 16);
        break;
      case 'coins': {
        ctx.rotate(p.rot * 0.2);
        ctx.scale(Math.max(0.12, Math.abs(Math.cos(p.age * 9 + p.wob))), 1);
        ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
        ctx.strokeStyle = 'rgba(120,80,0,.6)'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(0, 0, r * 0.68, 0, TAU); ctx.stroke();
        break;
      }
      case 'letters':
        ctx.rotate(Math.sin(p.wob + p.age * 2) * 0.4);
        stamp(sprite('letter', color, p.ch), r / 40);
        break;
      case 'hearts':
        ctx.rotate(Math.sin(p.wob + p.age * 3) * 0.3);
        stamp(sprite('heart', color), r / 16);
        break;
    }
    ctx.restore();
  }

  function tick(now) {
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    hue = (hue + dt * 90) % 360;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = spec.blend;
    const drag = Math.pow(spec.drag, dt * 60);
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.age += dt;
      if (p.age >= p.life) { parts.splice(i, 1); continue; }
      p.vx *= drag; p.vy = p.vy * drag + spec.gravity * dt;
      if (type === 'leaves' || type === 'bubbles') p.vx += Math.sin(p.age * 3 + p.wob) * 30 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      p.rot += p.spin * dt;
      draw(p, 1 - p.age / p.life);
    }
    raf = parts.length ? requestAnimationFrame(tick) : 0;
    if (!raf) { last = 0; ctx.clearRect(0, 0, w, h); }
  }

  return {
    emit(x, y, n = 2, vx = 0, vy = 0) { for (let i = 0; i < n; i++) spawn(x, y, vx, vy); },
    burst(x, y) { for (let i = 0; i < (reduce ? 12 : 60); i++) spawn(x, y, 0, 0, spec.speed * 3.2); },
  };
}
