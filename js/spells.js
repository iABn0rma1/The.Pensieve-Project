// Book pages: each book's famous spell, cast with the pointer on one canvas.
// The effect comes from <body data-spell='{"effect": "...", "colors": [...]}'>.

const body = document.body;
const { effect = 'patronus', colors = ['#fff'] } = JSON.parse(body.dataset.spell || '{}');
const canvas = document.querySelector('.spell-canvas');
const ctx = canvas.getContext('2d');
const book = document.querySelector('[data-book]');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const TAU = Math.PI * 2;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];
const lerp = (a, b, t) => a + (b - a) * t;
const MAX = reduce ? 150 : 900;

let w = 0, h = 0, dpr = 1;
function resize() {
  dpr = Math.min(devicePixelRatio || 1, 1.5);
  w = innerWidth; h = innerHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
}
// The canvas is sized, and the animation started, once the page has loaded
// (or on the first touch, if that comes sooner), so it never delays the first paint.
let ready = false;
addEventListener('resize', () => { if (ready) resize(); }, { passive: true });

// Pre-rendered glow sprites, one per colour: far cheaper than gradients per particle.
const sprites = new Map();
function glow(color) {
  if (sprites.has(color)) return sprites.get(color);
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.18, color);
  grad.addColorStop(0.5, color + '55');
  grad.addColorStop(1, color + '00');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  sprites.set(color, c);
  return c;
}
const hex = (c) => (/^#[0-9a-f]{6}$/i.test(c) ? c : '#ffffff');
colors.forEach((c) => glow(hex(c)));

// ---------------------------------------------------------------- particles
const parts = [];
function add(p) {
  if (parts.length >= MAX) parts.shift();
  parts.push({ vx: 0, vy: 0, age: 0, life: 1, r: 3, g: 0, drag: 0.97, color: hex(pick(colors)), ...p });
}
function stepParticles(dt) {
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.age += dt;
    if (p.age >= p.life) { parts.splice(i, 1); continue; }
    if (p.update) p.update(p, dt);
    const d = Math.pow(p.drag, dt * 60);
    p.vx *= d; p.vy = p.vy * d + p.g * dt;
    p.x += p.vx * dt; p.y += p.vy * dt;
    const k = 1 - p.age / p.life;
    if (p.draw) { p.draw(p, k); continue; }
    const s = p.r * (p.grow ? 1 + (1 - k) * p.grow : p.shrink ? k : 1) * 6;
    ctx.globalAlpha = Math.min(1, k * (p.alpha || 1.6));
    ctx.drawImage(glow(p.color), p.x - s / 2, p.y - s / 2, s, s);
  }
  ctx.globalAlpha = 1;
}

// ---------------------------------------------------------------- pointer
const ptr = { x: w * 0.62, y: h * 0.45, sx: w * 0.62, sy: h * 0.45, down: false, moved: false, lx: 0, ly: 0 };
let flash = 0, shake = 0;

function bookCenter() {
  const r = book?.getBoundingClientRect();
  return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : { x: w / 2, y: h / 2 };
}

// ---------------------------------------------------------------- effects
// Each effect: move(x, y, dx, dy), down(x, y), up(x, y), cast(x, y), frame(dt) (draws under/over particles)
const fx = {};

// Wingardium Leviosa: drifting motes and feathers; casting lifts the book.
fx.levitate = {
  move(x, y) { add({ x, y, vx: rand(-20, 20), vy: rand(-40, -10), life: rand(1, 2), r: rand(1, 2.4), g: -30, shrink: true }); },
  cast(x, y) {
    book?.classList.remove('is-levitating'); void book?.offsetWidth; book?.classList.add('is-levitating');
    const c = bookCenter();
    for (let i = 0; i < 70; i++) add({ x: c.x + rand(-140, 140), y: c.y + rand(80, 220), vy: rand(-160, -40), vx: rand(-20, 20), life: rand(1.5, 3), r: rand(1.2, 3), g: -20 });
    for (let i = 0; i < 6; i++) add({ x: x + rand(-80, 80), y: y + rand(-20, 40), vx: rand(-15, 15), vy: rand(-70, -30), life: rand(3, 4.5), r: rand(16, 26), g: -8, drag: 0.995, rot: rand(0, TAU), draw: drawFeather });
  },
  down(x, y) { this.cast(x, y); },
};
function drawFeather(p, k) {
  p.rot += Math.sin(p.age * 2 + p.r) * 0.02;
  p.x += Math.sin(p.age * 1.6 + p.r) * 0.6;
  ctx.save();
  ctx.translate(p.x, p.y); ctx.rotate(p.rot);
  ctx.globalAlpha = Math.min(1, k * 1.5);
  ctx.shadowColor = '#fff'; ctx.shadowBlur = 14;
  ctx.fillStyle = 'rgba(255,250,235,.9)';
  ctx.beginPath();
  ctx.moveTo(0, -p.r); ctx.quadraticCurveTo(p.r * 0.45, 0, 0, p.r); ctx.quadraticCurveTo(-p.r * 0.45, 0, 0, -p.r);
  ctx.fill();
  ctx.strokeStyle = 'rgba(200,180,140,.9)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, -p.r * 0.9); ctx.lineTo(0, p.r * 1.25); ctx.stroke();
  ctx.restore();
}

// Lumos: the page is dark except where the wand shines. Click for Lumos Maxima.
fx.lumos = {
  radius: 240, target: 240, maxima: 0,
  move(x, y) { if (Math.random() < 0.5) add({ x, y, vx: rand(-30, 30), vy: rand(-30, 30), life: rand(0.4, 0.9), r: rand(0.8, 1.8), color: '#fffbe6', shrink: true }); },
  cast() { this.maxima = 2.6; for (let i = 0; i < 40; i++) add({ x: ptr.sx, y: ptr.sy, vx: rand(-260, 260), vy: rand(-260, 260), life: rand(0.6, 1.2), r: rand(1, 3), color: '#fffbe6' }); },
  down() { this.cast(); },
  under(dt) {
    this.maxima = Math.max(0, this.maxima - dt);
    const goal = this.maxima > 0 ? Math.max(w, h) * 0.7 : 240 + Math.sin(performance.now() / 300) * 8;
    this.radius = lerp(this.radius, goal, this.maxima > 0 ? 0.08 : 0.05);
  },
  over() {
    // Darkness with a hole cut out around the wand.
    ctx.save();
    ctx.fillStyle = 'rgba(2, 3, 9, 0.92)';
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'destination-out';
    const g = ctx.createRadialGradient(ptr.sx, ptr.sy, 0, ptr.sx, ptr.sy, this.radius);
    g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.45, 'rgba(0,0,0,.95)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(ptr.sx, ptr.sy, this.radius, 0, TAU); ctx.fill();
    ctx.globalCompositeOperation = 'lighter';
    const s = 70;
    ctx.globalAlpha = 0.9;
    ctx.drawImage(glow('#fffbe6'), ptr.sx - s / 2, ptr.sy - s / 2, s, s);
    ctx.restore();
  },
  always: true,
};

// Expecto Patronum: silver mist; hold to gather light, release to send a stag.
const stagPoints = sampleGlyph('🦌', 320);
fx.patronus = {
  charge: 0,
  move(x, y, dx, dy) { add({ x, y, vx: dx * 2 + rand(-20, 20), vy: dy * 2 + rand(-20, 20), life: rand(0.8, 1.6), r: rand(1, 2.6), g: -10, shrink: true }); },
  down() { this.charge = 0.01; },
  up(x, y) { if (this.charge > 0) this.cast(x, y, Math.min(1, 0.4 + this.charge)); this.charge = 0; },
  under(dt) {
    if (this.charge > 0 && ptr.down) {
      this.charge = Math.min(1.5, this.charge + dt);
      // A stream of light from the wand to the pointer.
      const ox = w * 0.5, oy = h + 10;
      for (let i = 0; i < 4; i++) {
        const t = Math.random();
        add({ x: lerp(ox, ptr.sx, t) + rand(-8, 8), y: lerp(oy, ptr.sy, t) + rand(-8, 8), vx: rand(-15, 15), vy: rand(-15, 15), life: rand(0.3, 0.7), r: rand(1, 2.4), shrink: true });
      }
      const s = 60 + this.charge * 90;
      ctx.globalAlpha = 0.8;
      ctx.drawImage(glow('#e8f4ff'), ptr.sx - s / 2, ptr.sy - s / 2, s, s);
      ctx.globalAlpha = 1;
    }
  },
  cast(x, y, power = 1) {
    flash = 0.5 * power;
    // Form the stag from light, then let it gallop across and fade.
    const size = Math.min(w, h) * 0.55;
    const cx = Math.min(Math.max(x, size / 2), w - size / 2), cy = Math.min(Math.max(y, size / 2), h - size / 2);
    const pts = stagPoints.length ? stagPoints : ring(220);
    const n = Math.min(pts.length, reduce ? 120 : 520);
    for (let i = 0; i < n; i++) {
      const p = pts[(Math.random() * pts.length) | 0];
      const tx = cx + (p.x - 0.5) * size, ty = cy + (p.y - 0.5) * size;
      add({
        x: x + rand(-20, 20), y: y + rand(-20, 20), life: rand(2.2, 3.2), r: rand(1.2, 2.8), drag: 1, tx, ty, alpha: 2,
        update(q, dt) {
          const t = q.age / q.life;
          if (t < 0.35) { q.x = lerp(q.x, q.tx, 0.12); q.y = lerp(q.y, q.ty, 0.12); q.vx = 0; q.vy = 0; }
          else { q.vx = 260 * (t - 0.3) * 3; q.vy = Math.sin(q.age * 6 + q.ty) * 20 - 20; }
        },
      });
    }
    for (let i = 0; i < 80; i++) { const a = rand(0, TAU); add({ x, y, vx: Math.cos(a) * rand(200, 520), vy: Math.sin(a) * rand(200, 520), life: rand(0.6, 1.2), r: rand(1, 2.4), shrink: true }); }
  },
};

// Accio: everything rushes to the wand.
fx.accio = {
  move(x, y) { if (Math.random() < 0.3) this.pull(x, y, 1); },
  pull(x, y, n) {
    for (let i = 0; i < n; i++) {
      const edge = (Math.random() * 4) | 0;
      const sx = edge === 0 ? -10 : edge === 1 ? w + 10 : rand(0, w);
      const sy = edge === 2 ? -10 : edge === 3 ? h + 10 : rand(0, h);
      add({
        x: sx, y: sy, life: 3, r: rand(1.2, 3), drag: 0.985, tail: [],
        update(q, dt) {
          const dx = ptr.sx - q.x, dy = ptr.sy - q.y, d = Math.hypot(dx, dy) || 1;
          q.vx += (dx / d) * 1400 * dt; q.vy += (dy / d) * 1400 * dt;
          if (d < 16) q.age = q.life;
        },
        draw(q, k) {
          const s = q.r * 6;
          ctx.globalAlpha = 0.35;
          ctx.strokeStyle = q.color; ctx.lineWidth = q.r * 0.8;
          ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(q.x - q.vx * 0.04, q.y - q.vy * 0.04); ctx.stroke();
          ctx.globalAlpha = Math.min(1, k * 2);
          ctx.drawImage(glow(q.color), q.x - s / 2, q.y - s / 2, s, s);
        },
      });
    }
  },
  cast(x, y) {
    this.pull(x, y, reduce ? 20 : 120);
    if (book && !reduce) {
      const r = book.getBoundingClientRect();
      const dx = (x - (r.left + r.width / 2)) * 0.45, dy = (y - (r.top + r.height / 2)) * 0.45;
      book.animate([{ translate: '0 0', rotate: '0deg' }, { translate: `${dx}px ${dy}px`, rotate: '-8deg', offset: 0.4 }, { translate: '0 0', rotate: '0deg' }], { duration: 1300, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
  },
  down(x, y) { this.cast(x, y); },
};

// Stupefy: a red bolt from the wand, an impact flash and a shockwave.
const bolts = [];
fx.stupefy = {
  move(x, y) { if (Math.random() < 0.4) add({ x, y, vx: rand(-40, 40), vy: rand(-40, 40), life: rand(0.3, 0.6), r: rand(0.8, 1.8), shrink: true }); },
  cast(x, y) { bolts.push({ ox: w * 0.08, oy: h + 20, x, y, t: 0, hit: false }); },
  down(x, y) { this.cast(x, y); },
  under(dt) { drawBolts(dt, '#ff2d2d', '#ffd0d0'); },
};
function drawBolts(dt, core, edge, onHit) {
  for (let i = bolts.length - 1; i >= 0; i--) {
    const b = bolts[i];
    b.t += dt * 3.2;
    const t = Math.min(1, b.t);
    const hx = lerp(b.ox, b.x, t), hy = lerp(b.oy, b.y, t);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    for (const [width, color, alpha] of [[14, core, 0.25], [6, core, 0.7], [2, edge, 1]]) {
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.globalAlpha = alpha * (b.hit ? Math.max(0, 1 - (b.t - 1) * 3) : 1);
      ctx.beginPath(); ctx.moveTo(lerp(b.ox, b.x, Math.max(0, t - 0.35)), lerp(b.oy, b.y, Math.max(0, t - 0.35)));
      for (let s = 1; s <= 6; s++) {
        const u = Math.max(0, t - 0.35) + (Math.min(t, 1) - Math.max(0, t - 0.35)) * (s / 6);
        ctx.lineTo(lerp(b.ox, b.x, u) + rand(-4, 4), lerp(b.oy, b.y, u) + rand(-4, 4));
      }
      ctx.stroke();
    }
    ctx.restore();
    if (t >= 1 && !b.hit) {
      b.hit = true; shake = 0.35; flash = 0.25;
      for (let k = 0; k < 70; k++) { const a = rand(0, TAU); add({ x: hx, y: hy, vx: Math.cos(a) * rand(100, 600), vy: Math.sin(a) * rand(100, 600), life: rand(0.4, 0.9), r: rand(1, 2.6), g: 300, shrink: true }); }
      add({ x: hx, y: hy, life: 0.6, r: 0, draw: drawShockwave, color: hex(core) });
      onHit?.(hx, hy);
    }
    if (b.t > 1.4) bolts.splice(i, 1);
  }
}
function drawShockwave(p, k) {
  ctx.globalAlpha = k;
  ctx.strokeStyle = p.color; ctx.lineWidth = 3 * k + 1;
  ctx.beginPath(); ctx.arc(p.x, p.y, (1 - k) * 220, 0, TAU); ctx.stroke();
}

// Sectumsempra: slashes follow the drag and bleed away.
const slashes = [];
fx.slash = {
  current: null,
  move(x, y) {
    if (this.current) {
      this.current.pts.push({ x, y });
      if (Math.random() < 0.6) add({ x, y, vx: rand(-30, 30), vy: rand(0, 60), life: rand(0.8, 1.4), r: rand(1, 2.2), g: 420, shrink: true });
    } else if (Math.random() < 0.25) add({ x, y, vx: rand(-20, 20), vy: rand(-20, 20), life: 0.5, r: 1.2, shrink: true });
  },
  down(x, y) { this.current = { pts: [{ x, y }], age: 0 }; slashes.push(this.current); },
  up() {
    if (this.current && this.current.pts.length < 4) this.cast(this.current.pts[0].x, this.current.pts[0].y);
    this.current = null;
  },
  cast(x, y) {
    // Two crossing cuts.
    for (const [a, b] of [[[-90, -70], [90, 70]], [[90, -70], [-90, 70]]]) {
      const s = { pts: [], age: 0 };
      for (let i = 0; i <= 10; i++) s.pts.push({ x: x + lerp(a[0], b[0], i / 10), y: y + lerp(a[1], b[1], i / 10) });
      slashes.push(s);
    }
    shake = 0.2;
  },
  under(dt) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (let i = slashes.length - 1; i >= 0; i--) {
      const s = slashes[i];
      if (s !== this.current) s.age += dt;
      const k = Math.max(0, 1 - s.age / 1.4);
      if (!k) { slashes.splice(i, 1); continue; }
      for (const [width, color, alpha] of [[16, colors[1] || '#b3001b', 0.25], [5, colors[0], 0.8], [1.5, '#ffd6dc', 1]]) {
        ctx.strokeStyle = hex(color); ctx.lineWidth = width * (0.5 + k * 0.5); ctx.globalAlpha = alpha * k;
        ctx.beginPath();
        s.pts.forEach((p, j) => (j ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
        ctx.stroke();
      }
    }
    ctx.restore();
  },
};

// Duel: two beams lock at the pointer. Click and the first one wins.
fx.duel = {
  clash: { x: w * 0.55, y: h * 0.5 }, win: 0,
  move() {},
  cast() { if (this.win <= 0) { this.win = 1.6; flash = 0.35; } },
  down() { this.cast(); },
  under(dt) {
    const A = { x: -20, y: h * 0.92 }, B = { x: w + 20, y: h * 0.12 };
    let goal = { x: ptr.sx, y: ptr.sy };
    if (this.win > 0) {
      this.win -= dt;
      const t = 1 - Math.max(0, this.win) / 1.6;
      goal = { x: lerp(this.clash.x, B.x, Math.min(1, t * 1.6)), y: lerp(this.clash.y, B.y, Math.min(1, t * 1.6)) };
      if (this.win <= 0) { for (let i = 0; i < 120; i++) { const a = rand(0, TAU); add({ x: B.x - 60, y: B.y + 40, vx: Math.cos(a) * rand(100, 700), vy: Math.sin(a) * rand(100, 700), life: rand(0.5, 1.2), r: rand(1, 3), color: hex(colors[0]), shrink: true }); } shake = 0.4; }
    }
    this.clash.x = lerp(this.clash.x, goal.x, this.win > 0 ? 0.25 : 0.08);
    this.clash.y = lerp(this.clash.y, goal.y, this.win > 0 ? 0.25 : 0.08);
    const showB = this.win <= 0 || this.win > 0.25;
    beam(A, this.clash, colors[0], colors[1] || '#fff');
    if (showB && this.win <= 0) beam(B, this.clash, colors[2] || '#2dff6a', colors[3] || '#fff');
    // The lock point spits sparks in both colours.
    const s = 90 + Math.sin(performance.now() / 60) * 14;
    ctx.globalCompositeOperation = 'lighter';
    ctx.drawImage(glow('#ffffff'), this.clash.x - s / 2, this.clash.y - s / 2, s, s);
    ctx.drawImage(glow(hex(colors[0])), this.clash.x - s, this.clash.y - s, s * 2, s * 2);
    if (this.win <= 0) ctx.drawImage(glow(hex(colors[2] || '#2dff6a')), this.clash.x - s * 0.8, this.clash.y - s * 0.8, s * 1.6, s * 1.6);
    for (let i = 0; i < 3; i++) { const a = rand(0, TAU); add({ x: this.clash.x, y: this.clash.y, vx: Math.cos(a) * rand(80, 420), vy: Math.sin(a) * rand(80, 420), life: rand(0.3, 0.8), r: rand(0.8, 2), g: 200, color: hex(pick([colors[0], colors[2] || colors[0], '#ffffff'])), shrink: true }); }
  },
  always: true,
};
function beam(from, to, core, edge) {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  const t = performance.now() / 1000;
  for (const [width, color, alpha, jitter] of [[22, core, 0.18, 10], [9, core, 0.55, 5], [3, edge, 1, 2]]) {
    ctx.strokeStyle = hex(color); ctx.lineWidth = width; ctx.globalAlpha = alpha;
    ctx.beginPath(); ctx.moveTo(from.x, from.y);
    for (let s = 1; s <= 14; s++) {
      const u = s / 14;
      const wobble = Math.sin(u * 18 - t * 30) * jitter * Math.sin(u * Math.PI);
      ctx.lineTo(lerp(from.x, to.x, u) + wobble, lerp(from.y, to.y, u) + wobble * 0.6 + rand(-jitter, jitter) * 0.3);
    }
    ctx.stroke();
  }
  ctx.restore();
}

// Time-Turner: golden rings orbit the wand and sand spirals inward.
fx.time = {
  spin: 1, angle: 0,
  move(x, y) { if (Math.random() < 0.35) this.sand(x, y, 1); },
  sand(x, y, n) {
    for (let i = 0; i < n; i++) {
      const a = rand(0, TAU), r = rand(80, 200);
      add({ x: x + Math.cos(a) * r, y: y + Math.sin(a) * r, life: rand(1.2, 2), r: rand(0.8, 1.8), drag: 1, a, rad: r,
        update(q, dt) { q.a += dt * 3 * fx.time.spin; q.rad *= Math.pow(0.4, dt); q.x = ptr.sx + Math.cos(q.a) * q.rad; q.y = ptr.sy + Math.sin(q.a) * q.rad; } });
    }
  },
  cast(x, y) { this.spin = 9; flash = 0.3; this.sand(x, y, reduce ? 20 : 140); body.classList.remove('is-rewinding'); void body.offsetWidth; body.classList.add('is-rewinding'); },
  down(x, y) { this.cast(x, y); },
  under(dt) {
    this.spin = lerp(this.spin, 1, 0.02);
    this.angle += dt * this.spin;
    ctx.save();
    ctx.translate(ptr.sx, ptr.sy);
    ctx.globalCompositeOperation = 'lighter';
    ctx.shadowColor = hex(colors[0]); ctx.shadowBlur = 16;
    const rings = [[120, 0.3, 1], [95, 0.55, -1.4], [70, 0.85, 2]];
    rings.forEach(([r, tilt, speed], i) => {
      ctx.save();
      ctx.rotate(this.angle * speed);
      ctx.scale(1, Math.abs(Math.cos(this.angle * speed * 0.7 + i)) * 0.8 + 0.2);
      ctx.strokeStyle = hex(colors[i % colors.length]); ctx.globalAlpha = 0.75; ctx.lineWidth = 2.2;
      ctx.setLineDash([r * 0.5, 8, 3, 8]);
      ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
      ctx.restore();
    });
    // The hourglass at the centre.
    ctx.setLineDash([]);
    ctx.rotate(this.angle * 0.5);
    ctx.globalAlpha = 0.9; ctx.strokeStyle = hex(colors[0]); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-14, -22); ctx.lineTo(14, -22); ctx.lineTo(-14, 22); ctx.lineTo(14, 22); ctx.closePath(); ctx.stroke();
    ctx.restore();
  },
  always: true,
};

// Obliviate: glowing rain that splashes off the wand. Click to make it pour.
const drops = [];
fx.rain = {
  pour: 0,
  move() {},
  cast() { this.pour = 3; flash = 0.45; },
  down() { this.cast(); },
  under(dt) {
    this.pour = Math.max(0, this.pour - dt);
    const rate = (reduce ? 1 : 4) + (this.pour > 0 ? 14 : 0);
    for (let i = 0; i < rate; i++) drops.push({ x: rand(-50, w + 50), y: rand(-60, -10), v: rand(700, 1100), len: rand(10, 24), color: hex(pick(colors)) });
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i];
      d.y += d.v * dt; d.x += d.v * dt * 0.08;
      const dx = d.x - ptr.sx, dy = d.y - ptr.sy;
      if (dx * dx + dy * dy < 90 * 90 && dy < 0 && dy > -95) {
        // splash off the wand's shield of light
        for (let k = 0; k < 3; k++) add({ x: d.x, y: d.y, vx: rand(-160, 160), vy: rand(-220, -60), life: rand(0.3, 0.6), r: rand(0.8, 1.6), g: 900, color: d.color, shrink: true });
        drops.splice(i, 1); continue;
      }
      if (d.y > h + 30) { drops.splice(i, 1); continue; }
      ctx.strokeStyle = d.color; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - d.len * 0.08, d.y - d.len); ctx.stroke();
    }
    ctx.globalAlpha = 0.25;
    ctx.drawImage(glow(hex(colors[0])), ptr.sx - 100, ptr.sy - 100, 200, 200);
    ctx.restore();
    if (drops.length > 1600) drops.splice(0, drops.length - 1600);
  },
  always: true,
};

// Protego Diabolica: blue fire follows the wand; click to raise a ring of it.
const rings = [];
fx.fire = {
  move(x, y) { for (let i = 0; i < 3; i++) flame(x + rand(-8, 8), y + rand(-4, 4), 1); },
  cast(x, y) { rings.push({ x, y, t: 0 }); flash = 0.2; },
  down(x, y) { this.cast(x, y); },
  under(dt) {
    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i];
      r.t += dt;
      const rad = Math.min(1, r.t / 0.8) * Math.min(w, h) * 0.32;
      for (let k = 0; k < (reduce ? 4 : 18); k++) { const a = rand(0, TAU); flame(r.x + Math.cos(a) * rad, r.y + Math.sin(a) * rad * 0.45, 1.4); }
      if (r.t > 3) rings.splice(i, 1);
    }
  },
};
function flame(x, y, scale) {
  add({ x, y, vx: rand(-15, 15), vy: rand(-140, -60) * scale, life: rand(0.5, 1), r: rand(2, 4.5) * scale, g: -80, shrink: true, color: hex(pick(colors)) });
}

// ---------------------------------------------------------------- helpers
function ring(n) { return Array.from({ length: n }, (_, i) => ({ x: 0.5 + Math.cos((i / n) * TAU) * 0.35, y: 0.5 + Math.sin((i / n) * TAU) * 0.35 })); }

// Draw an emoji and keep the positions of its pixels, so light can take its shape.
function sampleGlyph(glyph, size) {
  try {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.font = `${size * 0.8}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(glyph, size / 2, size / 2);
    const data = g.getImageData(0, 0, size, size).data;
    const pts = [];
    for (let y = 0; y < size; y += 3) for (let x = 0; x < size; x += 3) if (data[(y * size + x) * 4 + 3] > 140) pts.push({ x: x / size, y: y / size });
    return pts.length > 80 ? pts : [];
  } catch { return []; }
}

// ---------------------------------------------------------------- loop
const spell = fx[effect] || fx.patronus;
let last = 0, raf = 0, running = true;

function tick(now) {
  const dt = Math.min(0.05, (now - (last || now)) / 1000);
  last = now;
  ptr.sx = lerp(ptr.sx, ptr.x, 0.25);
  ptr.sy = lerp(ptr.sy, ptr.y, 0.25);

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (shake > 0) { shake = Math.max(0, shake - dt); ctx.translate(rand(-6, 6) * shake * 2, rand(-6, 6) * shake * 2); }
  ctx.clearRect(-20, -20, w + 40, h + 40);
  ctx.globalCompositeOperation = 'lighter';
  spell.under?.(dt);
  ctx.globalCompositeOperation = 'lighter';
  stepParticles(dt);
  ctx.globalCompositeOperation = 'source-over';
  spell.over?.(dt);
  if (flash > 0) {
    flash = Math.max(0, flash - dt);
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = hex(colors[0]);
    ctx.globalAlpha = flash * 0.6;
    ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = 1;
  }
  const busy = spell.always || parts.length || bolts.length || slashes.length || rings.length || flash > 0 || ptr.down;
  raf = busy && running ? requestAnimationFrame(tick) : 0;
  if (!raf) last = 0;
}
function wake() {
  if (!ready) {
    ready = true;
    resize();
    // Default resting point for the effects, unless the pointer already moved.
    if (!ptr.x && !ptr.y) { ptr.x = w * 0.62; ptr.y = h * 0.45; }
    ptr.sx = ptr.x; ptr.sy = ptr.y;
  }
  if (!raf && running) raf = requestAnimationFrame(tick);
}

addEventListener('pointermove', (e) => {
  if (!ready) wake();
  const dx = e.clientX - ptr.x, dy = e.clientY - ptr.y;
  ptr.x = e.clientX; ptr.y = e.clientY;
  spell.move?.(e.clientX, e.clientY, dx, dy);
  wake();
}, { passive: true });

addEventListener('pointerdown', (e) => {
  if (e.target.closest('a, button, .site-nav, input')) return;
  if (!ready) wake();
  ptr.x = e.clientX; ptr.y = e.clientY; ptr.down = true;
  spell.down?.(e.clientX, e.clientY);
  wake();
});
addEventListener('pointerup', (e) => { if (!ptr.down) return; ptr.down = false; spell.up?.(e.clientX, e.clientY); wake(); });
addEventListener('pointercancel', () => { ptr.down = false; });

// Keyboard and screen-reader friendly casting.
document.querySelector('.cast-btn')?.addEventListener('click', () => {
  const r = book?.getBoundingClientRect();
  const x = r ? r.left + r.width / 2 : w / 2, y = r ? r.top + r.height / 3 : h / 2;
  ptr.x = ptr.sx = x; ptr.y = ptr.sy = y;
  (spell.cast || spell.down).call(spell, x, y, 1);
  wake();
});

document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running && ready) wake(); });
const startIdle = () => (window.requestIdleCallback ? requestIdleCallback(wake, { timeout: 1500 }) : setTimeout(wake, 300));
if (document.readyState === 'complete') startIdle();
else addEventListener('load', startIdle, { once: true });
