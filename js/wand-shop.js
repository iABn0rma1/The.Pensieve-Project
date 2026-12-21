// The Wand ceremony: a wandmaker's shop. The visitor drifts along shelves
// stacked to the ceiling with narrow boxes, lit by a hanging lamp, with dust
// turning in the light. With every answer a box slides off a shelf and
// lands on the counter. Then the visitor tries wands: open the box, wave the
// wand. The first two misfire; the third is the one.
import { createExperience, askAll, showResult, tapAnywhere, wait, reduceMotion } from './experience.js';
import { WOODS } from './sorting-data.js';

const TAU = Math.PI * 2;
const rand = (a, b) => a + Math.random() * (b - a);
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pickOne = (arr) => arr[(Math.random() * arr.length) | 0];
const BOX_COLOURS = ['#5a3e2b', '#3b2a22', '#6b5640', '#2f3b3a', '#4a2f35', '#584a3a', '#33302a', '#6a4a32', '#3e3448', '#4d3b28'];

function seeded(seed) {
  let s = seed >>> 0;
  return (a = 0, b = 1) => { s = (s * 1664525 + 1013904223) >>> 0; return a + (s / 4294967296) * (b - a); };
}
function glowSprite(inner, outer, size = 64) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.25, outer);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

function createShop(canvas) {
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, dpr = 1;
  let shelves, slots = [], shelfW = 0, shelfH = 0, rowH = 0;
  const lampGlow = glowSprite('rgba(255,225,160,1)', 'rgba(255,170,70,.45)', 256);
  const mote = glowSprite('rgba(255,240,210,.9)', 'rgba(255,210,150,.35)', 16);
  const spark = glowSprite('#ffffff', 'rgba(255,200,90,.9)', 32);
  const smoke = glowSprite('rgba(150,110,170,.5)', 'rgba(110,80,130,.3)', 128);

  const state = {
    pan: 0, panTarget: 0, px: 0, py: 0, tx: 0, ty: 0, pointerX: 0, pointerY: 0,
    light: 1, lightTarget: 1, shake: 0,
    counter: [], // boxes stacked on the counter
    flying: [], // boxes on their way down
    debris: [], // boxes and papers thrown about by a misfire
    sparks: [], smoke: [],
    presented: null, // { wood, colour, k (arrival), open (0–1) }
    wand: null, // { wood, color, a (angle), tip }
    glow: 0, // the right wand's light
  };
  const motes = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), vx: 0, vy: 0, p: rand(0, TAU), s: rand(0.5, 1.3) }));

  // Shelves to the ceiling, box ends in rows, a ladder on its rail.
  function makeShelves() {
    shelfW = Math.ceil(w * 1.7); shelfH = Math.ceil(h * 1.1);
    const c = document.createElement('canvas');
    c.width = shelfW; c.height = shelfH;
    const g = c.getContext('2d');
    const r = seeded(42);
    g.fillStyle = '#120b07';
    g.fillRect(0, 0, shelfW, shelfH);
    rowH = Math.max(46, h * 0.085);
    const bays = Math.round(shelfW / Math.max(220, w * 0.22));
    const bayW = shelfW / bays;
    slots = [];
    for (let b = 0; b < bays; b++) {
      const x0 = b * bayW + 14, x1 = (b + 1) * bayW - 14;
      for (let y = shelfH - rowH * 0.35; y > rowH * 0.6; y -= rowH) {
        // The shelf's back, in shadow, and the plank.
        g.fillStyle = '#0c0705';
        g.fillRect(x0, y - rowH + 8, x1 - x0, rowH - 8);
        let x = x0 + r(0, 6);
        while (x < x1 - 18) {
          const bw = r(18, 30) * (rowH / 60), bh = rowH * r(0.55, 0.82);
          if (x + bw > x1) break;
          if (r() < 0.06) { x += bw * 0.8; continue; }
          const col = BOX_COLOURS[(r() * BOX_COLOURS.length) | 0];
          g.fillStyle = col;
          g.fillRect(x, y - bh, bw - 2, bh);
          g.fillStyle = 'rgba(0,0,0,.35)';
          g.fillRect(x + bw - 5, y - bh, 3, bh);
          g.fillStyle = 'rgba(255,240,215,.08)';
          g.fillRect(x, y - bh, 2, bh);
          g.fillStyle = 'rgba(235,220,190,.55)';
          g.fillRect(x + 3, y - bh * 0.62, bw - 8, bh * 0.16);
          slots.push({ x, y: y - bh, w: bw - 2, h: bh, col });
          x += bw;
        }
        g.fillStyle = '#3a2416';
        g.fillRect(x0 - 6, y, x1 - x0 + 12, 7);
        g.fillStyle = 'rgba(255,200,140,.12)';
        g.fillRect(x0 - 6, y, x1 - x0 + 12, 1.5);
      }
      // Uprights between bays.
      g.fillStyle = '#2a190f';
      g.fillRect(b * bayW - 8, 0, 22, shelfH);
      g.fillStyle = 'rgba(255,200,140,.08)';
      g.fillRect(b * bayW - 8, 0, 3, shelfH);
    }
    // A ladder leaning on its rail.
    const lx = shelfW * 0.62;
    g.strokeStyle = '#4a2e1a'; g.lineWidth = 9; g.lineCap = 'round';
    g.beginPath(); g.moveTo(lx, 30); g.lineTo(lx - 70, shelfH); g.moveTo(lx + 70, 30); g.lineTo(lx, shelfH); g.stroke();
    g.lineWidth = 6;
    for (let y = 70; y < shelfH; y += 46) {
      const u = y / shelfH;
      g.beginPath(); g.moveTo(lx - 70 * u, y); g.lineTo(lx + 70 - 70 * u, y); g.stroke();
    }
    g.fillStyle = '#5a3a20'; g.fillRect(0, 18, shelfW, 6);
    return c;
  }

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.25 : 1.5);
    w = innerWidth; h = innerHeight;
    canvas.width = Math.ceil(w * dpr); canvas.height = Math.ceil(h * dpr);
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    shelves = makeShelves();
    state.pointerX = w / 2; state.pointerY = h * 0.4;
  }
  resize();
  let resizeTimer = 0;
  const onResize = () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 150); };
  addEventListener('resize', onResize);

  // Where things sit on screen.
  const counterTop = () => h * 0.78;
  const lampPos = (t) => ({ x: w * 0.5 + Math.sin(t * 0.7) * w * 0.012, y: h * 0.12 });
  const pivot = () => ({ x: lerp(w * (w < 700 ? 0.78 : 0.68), w * 0.94, state.wand?.lowered || 0), y: h + 40 + (state.wand?.lowered || 0) * h * 0.12 });
  const wandLen = () => Math.min(h * 0.58, w * 0.62);
  const stackSpot = (i) => {
    const side = i % 2 ? 1 : -1, level = Math.floor(i / 2);
    return { x: w / 2 + side * Math.min(w * 0.28, 300), y: counterTop() + h * 0.035 - level * Math.max(10, h * 0.024), r: rand(-0.06, 0.06) };
  };
  const boxSize = () => ({ bw: Math.min(w * 0.26, 260), bh: Math.max(16, Math.min(h * 0.04, 34)) });

  function drawLongBox(x, y, r, col, lid = 0, scale = 1, wood = null) {
    const { bw, bh } = boxSize();
    ctx.save();
    ctx.translate(x, y); ctx.rotate(r); ctx.scale(scale, scale);
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.fillRect(-bw / 2 + 4, -bh / 2 + 6, bw, bh);
    ctx.fillStyle = col;
    ctx.fillRect(-bw / 2, -bh / 2, bw, bh);
    if (lid > 0) {
      // Open: velvet inside, the wand lying in it.
      ctx.fillStyle = '#3a0d16';
      ctx.fillRect(-bw / 2 + 4, -bh / 2 + 3, bw - 8, bh - 6);
      if (wood) drawWand(-bw * 0.42, 0, 0, bw * 0.84, wood, 0.55);
    }
    ctx.fillStyle = 'rgba(255,240,215,.12)';
    ctx.fillRect(-bw / 2, -bh / 2, bw, 2);
    // The lid slides up and away.
    ctx.save();
    ctx.translate(0, -lid * bh * 3.2);
    ctx.rotate(-lid * 0.25);
    ctx.globalAlpha = 1 - lid * 0.9;
    ctx.fillStyle = col;
    ctx.fillRect(-bw / 2 - 2, -bh / 2 - 2, bw + 4, bh * 0.55);
    ctx.fillStyle = 'rgba(235,220,190,.6)';
    ctx.fillRect(-bw * 0.12, -bh / 2 + 1, bw * 0.24, bh * 0.3);
    ctx.restore();
    ctx.restore();
  }

  // A wand from its handle end at (x, y) toward angle a, `len` long.
  function drawWand(x, y, a, len, wood, thick = 1) {
    const base = Math.max(5, len * 0.028) * thick;
    ctx.save();
    ctx.translate(x, y); ctx.rotate(a);
    const grad = ctx.createLinearGradient(0, -base, 0, base);
    grad.addColorStop(0, '#fff6e0');
    grad.addColorStop(0.3, wood.color);
    grad.addColorStop(1, '#140b06');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, -base); ctx.lineTo(len * 0.3, -base * 0.85);
    ctx.lineTo(len, -base * 0.18); ctx.lineTo(len, base * 0.18);
    ctx.lineTo(len * 0.3, base * 0.85); ctx.lineTo(0, base);
    ctx.closePath(); ctx.fill();
    // The handle: rings and a carved pommel.
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    for (const u of [0.05, 0.14, 0.27]) ctx.fillRect(len * u, -base, Math.max(2, len * 0.012), base * 2);
    ctx.beginPath(); ctx.ellipse(0, 0, base * 0.7, base * 1.1, 0, 0, TAU); ctx.fillStyle = wood.color; ctx.fill();
    ctx.restore();
  }

  let last = 0, raf = 0, time = 0;
  function frame(now) {
    const dt = Math.min(0.1, (now - (last || now)) / 1000);
    last = now; time += dt;
    const S = state;
    S.pan = reduceMotion ? S.panTarget : lerp(S.pan, S.panTarget, 1 - Math.pow(0.35, dt));
    S.px = lerp(S.px, S.tx, 0.05); S.py = lerp(S.py, S.ty, 0.05);
    S.light = lerp(S.light, S.lightTarget, 1 - Math.pow(0.02, dt));
    S.shake = Math.max(0, S.shake - dt * 1.5);
    S.glow = Math.max(0, S.glow - dt * 0.12);
    const flicker = 0.94 + 0.06 * Math.sin(time * 7.3) * Math.sin(time * 3.1);
    const L = S.light * flicker;
    const lamp = lampPos(time);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (S.shake > 0 && !reduceMotion) ctx.translate(rand(-1, 1) * S.shake * 14, rand(-1, 1) * S.shake * 10);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;

    // The shelves, panning as the visitor drifts along them.
    const maxPan = shelfW - w;
    const ox = -clamp(S.pan * maxPan + S.px * 24, 0, maxPan);
    const oy = -(shelfH - h) * (0.5 + S.py * 0.4);
    ctx.drawImage(shelves, ox, oy);

    // The lamp's pool of light, and darkness beyond it.
    const dark = ctx.createRadialGradient(lamp.x, h * 0.45, Math.min(w, h) * 0.1, lamp.x, h * 0.45, Math.max(w, h) * 0.8);
    dark.addColorStop(0, `rgba(10,5,2,${0.42 + (1 - L) * 0.45})`);
    dark.addColorStop(1, `rgba(5,2,0,${0.78 + (1 - L) * 0.2})`);
    ctx.fillStyle = dark;
    ctx.fillRect(-20, -20, w + 40, h + 40);

    // A shaft of moonlight from a high window, dust turning in it.
    ctx.globalCompositeOperation = 'lighter';
    const beam = ctx.createLinearGradient(0, 0, w * 0.5, h);
    beam.addColorStop(0, 'rgba(150,170,220,.13)');
    beam.addColorStop(1, 'rgba(150,170,220,0)');
    ctx.fillStyle = beam;
    ctx.beginPath(); ctx.moveTo(w * 0.02, 0); ctx.lineTo(w * 0.2, 0); ctx.lineTo(w * 0.62, h); ctx.lineTo(w * 0.28, h); ctx.closePath(); ctx.fill();
    for (const m of motes) {
      if (!reduceMotion) {
        m.p += dt;
        const swirl = S.glow * 2;
        m.vx += (Math.sin(m.p * 0.5 + m.s * 7) * 0.01 + (m.y - 0.5) * swirl * 0.05 - m.vx) * dt;
        m.vy += (Math.cos(m.p * 0.4 + m.s * 3) * 0.008 - (m.x - 0.5) * swirl * 0.05 - m.vy) * dt;
        m.x += m.vx * dt; m.y += m.vy * dt;
        if (m.x < 0) m.x = 1; if (m.x > 1) m.x = 0; if (m.y < 0) m.y = 1; if (m.y > 1) m.y = 0;
      }
      ctx.globalAlpha = (0.25 + 0.3 * Math.sin(m.p * 2 + m.s * 9) ** 2) * (0.4 + L * 0.6 + S.glow);
      const s = 5 * m.s;
      ctx.drawImage(mote, m.x * w - s / 2, m.y * h - s / 2, s, s);
    }

    // The hanging lamp.
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#1a120c'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(w * 0.5, 0); ctx.lineTo(lamp.x, lamp.y - 18); ctx.stroke();
    ctx.fillStyle = '#2b1d12';
    ctx.beginPath(); ctx.moveTo(lamp.x - 20, lamp.y - 6); ctx.lineTo(lamp.x + 20, lamp.y - 6); ctx.lineTo(lamp.x + 10, lamp.y - 22); ctx.lineTo(lamp.x - 10, lamp.y - 22); ctx.fill();
    ctx.globalCompositeOperation = 'lighter';
    const lg = Math.min(w, h) * 0.6 * (0.5 + L * 0.5);
    ctx.globalAlpha = 0.6 * L;
    ctx.drawImage(lampGlow, lamp.x - lg / 2, lamp.y - lg / 2, lg, lg);
    ctx.globalAlpha = L;
    ctx.drawImage(lampGlow, lamp.x - 22, lamp.y - 22, 44, 44);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;

    // Boxes thrown about by a misfire.
    for (let i = S.debris.length - 1; i >= 0; i--) {
      const d = S.debris[i];
      d.t += dt;
      d.vy += 900 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.r += d.vr * dt;
      if (d.y > h + 60 || d.t > 3) { S.debris.splice(i, 1); continue; }
      ctx.save(); ctx.translate(d.x, d.y); ctx.rotate(d.r);
      ctx.fillStyle = d.col; ctx.fillRect(-d.w / 2, -d.h / 2, d.w, d.h);
      if (d.paper) { ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(-d.w / 2 + 2, -1, d.w - 4, 1); }
      ctx.restore();
    }

    // The counter: dark polished wood across the bottom of the view.
    const ct = counterTop();
    const top = ctx.createLinearGradient(0, ct - h * 0.04, 0, ct + h * 0.03);
    top.addColorStop(0, '#2a170c'); top.addColorStop(1, '#4a2a16');
    ctx.fillStyle = top;
    ctx.beginPath(); ctx.moveTo(w * 0.04, ct - h * 0.04); ctx.lineTo(w * 0.96, ct - h * 0.04); ctx.lineTo(w + 20, ct + h * 0.03); ctx.lineTo(-20, ct + h * 0.03); ctx.fill();
    const front = ctx.createLinearGradient(0, ct + h * 0.03, 0, h);
    front.addColorStop(0, '#24130a'); front.addColorStop(1, '#0c0604');
    ctx.fillStyle = front;
    ctx.fillRect(-20, ct + h * 0.03, w + 40, h);
    ctx.fillStyle = `rgba(255,200,130,${0.18 * L})`;
    ctx.fillRect(-20, ct + h * 0.03, w + 40, 2);

    // Boxes waiting on the counter, and those still falling toward it.
    S.counter.forEach((b) => drawLongBox(b.x, b.y, b.r, b.col));
    for (let i = S.flying.length - 1; i >= 0; i--) {
      const b = S.flying[i];
      b.t += dt / (reduceMotion ? 0.01 : 1.1);
      const k = Math.min(1, b.t);
      // Out of the shelf toward the visitor, then down onto the pile.
      const e = k < 0.35 ? 0 : (k - 0.35) / 0.65;
      const ease = e * e * (3 - 2 * e);
      const x = lerp(b.sx, b.to.x, ease), y = lerp(b.sy, b.to.y, ease) - Math.sin(ease * Math.PI) * h * 0.12;
      if (k < 0.35) {
        // Sliding out: its end grows as it comes off the shelf.
        const g = 1 + (k / 0.35) * 0.6;
        ctx.fillStyle = b.col;
        ctx.fillRect(b.sx - (b.sw * g) / 2, b.sy - (b.sh * g) / 2, b.sw * g, b.sh * g);
        ctx.fillStyle = 'rgba(235,220,190,.55)';
        ctx.fillRect(b.sx - (b.sw * g) / 2 + 3, b.sy - b.sh * g * 0.1, b.sw * g - 6, b.sh * g * 0.16);
      } else drawLongBox(x, y, lerp(-1.2, b.to.r, ease), b.col, 0, lerp(0.4, 1, ease));
      if (k >= 1) { S.counter.push({ x: b.to.x, y: b.to.y, r: b.to.r, col: b.col }); S.flying.splice(i, 1); }
    }

    // The box being tried, in the middle of the counter.
    const P = S.presented;
    if (P) {
      P.k = Math.min(1, P.k + dt * (reduceMotion ? 10 : 1.4));
      if (P.opening) P.open = Math.min(1, P.open + dt * (reduceMotion ? 10 : 1.6));
      const e = 1 - (1 - P.k) ** 3;
      const scale = lerp(1, w < 700 ? 1.15 : 1.5, e);
      drawLongBox(lerp(P.from.x, w / 2, e), lerp(P.from.y, ct - h * 0.05, e), lerp(P.from.r, 0, e), P.col, P.open, scale, P.taken ? null : P.wood);
    }

    // Sparks, smoke and the right wand's warm light.
    if (S.glow > 0) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = S.glow * 0.35;
      ctx.fillStyle = '#ffb860';
      ctx.fillRect(0, 0, w, h);
    }
    ctx.globalCompositeOperation = 'lighter';
    for (let i = S.smoke.length - 1; i >= 0; i--) {
      const s = S.smoke[i];
      s.t += dt;
      if (s.t > s.life) { S.smoke.splice(i, 1); continue; }
      s.x += s.vx * dt; s.y += s.vy * dt;
      const k = s.t / s.life, size = s.s * (0.4 + k * 1.6);
      ctx.globalAlpha = (1 - k) * 0.5;
      ctx.drawImage(smoke, s.x - size / 2, s.y - size / 2, size, size);
    }
    for (let i = S.sparks.length - 1; i >= 0; i--) {
      const p = S.sparks[i];
      p.t += dt;
      if (p.t > p.life) { S.sparks.splice(i, 1); continue; }
      p.vy += p.g * dt; p.vx *= 1 - dt * 0.8;
      p.x += p.vx * dt; p.y += p.vy * dt;
      const k = 1 - p.t / p.life;
      ctx.globalAlpha = k;
      const s = p.s * (0.5 + k);
      if (p.tint) { ctx.globalAlpha = k * 0.9; ctx.drawImage(p.tint, p.x - s, p.y - s, s * 2, s * 2); }
      ctx.drawImage(spark, p.x - s / 2, p.y - s / 2, s, s);
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;

    // The wand in the visitor's hand, pointing where they point.
    if (S.wand) {
      const pv = pivot();
      if (S.wand.lower) S.wand.lowered = Math.min(1, (S.wand.lowered || 0) + dt * 1.2);
      const want = S.wand.lower ? -Math.PI * 0.62 : Math.atan2(S.pointerY - pv.y, S.pointerX - pv.x);
      const target = clamp(want, -Math.PI * 0.92, -Math.PI * 0.12);
      const prev = S.wand.a;
      S.wand.a = reduceMotion ? target : lerp(S.wand.a, target, 1 - Math.pow(0.0005, dt));
      S.wand.spin = (S.wand.a - prev) / Math.max(dt, 0.001);
      const len = wandLen();
      S.wand.tip = { x: pv.x + Math.cos(S.wand.a) * len, y: pv.y + Math.sin(S.wand.a) * len };
      // A short trail when it moves fast.
      S.wand.trail.push({ ...S.wand.tip, t: time });
      while (S.wand.trail.length && time - S.wand.trail[0].t > 0.12) S.wand.trail.shift();
      if (S.wand.trail.length > 1) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = 'rgba(255,220,160,.35)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
        ctx.beginPath(); S.wand.trail.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.stroke();
        ctx.globalCompositeOperation = 'source-over';
      }
      drawWand(pv.x, pv.y, S.wand.a, len, S.wand.wood);
      // Fingers round the handle.
      ctx.fillStyle = '#1b120d';
      ctx.beginPath(); ctx.ellipse(pv.x + Math.cos(S.wand.a) * len * 0.1, pv.y + Math.sin(S.wand.a) * len * 0.1, len * 0.07, len * 0.1, S.wand.a, 0, TAU); ctx.fill();
      if (S.glow > 0.05) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = S.glow;
        const g = 90;
        ctx.drawImage(lampGlow, S.wand.tip.x - g / 2, S.wand.tip.y - g / 2, g, g);
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
      }
    }
    raf = requestAnimationFrame(frame);
  }

  function burst(x, y, n, opts) {
    for (let i = 0; i < n; i++) {
      const a = (opts.dir ?? -Math.PI / 2) + rand(-1, 1) * (opts.spread ?? Math.PI);
      const v = rand(opts.v?.[0] ?? 100, opts.v?.[1] ?? 500);
      state.sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: opts.g ?? 300, t: 0, life: rand(0.6, 1.6) * (opts.life ?? 1), s: rand(6, 16), tint: opts.tint });
    }
  }

  raf = requestAnimationFrame(frame);

  return {
    // Along the shelves: k from 0 to 1.
    drift(k) { state.panTarget = clamp(k, 0, 1); },
    pointer(x, y) { state.tx = x / w * 2 - 1; state.ty = y / h * 2 - 1; state.pointerX = x; state.pointerY = y; },
    get wandTip() { return state.wand?.tip; },
    get wandSpin() { return state.wand?.spin || 0; },
    // A box slides off a visible shelf and onto the pile on the counter.
    fetchBox() {
      const maxPan = shelfW - w;
      const ox = clamp(state.pan * maxPan, 0, maxPan), oy = (shelfH - h) * 0.5;
      const seen = slots.filter((s) => !s.taken && s.x - ox > w * 0.1 && s.x - ox < w * 0.9 && s.y - oy > h * 0.12 && s.y - oy < h * 0.62);
      const slot = seen.length ? pickOne(seen) : null;
      const to = stackSpot(state.counter.length + state.flying.length);
      if (!slot) { state.counter.push({ ...to, col: pickOne(BOX_COLOURS) }); return; }
      slot.taken = true;
      // Leave a gap on the shelf where it was.
      const g = shelves.getContext('2d');
      g.fillStyle = '#0c0705';
      g.fillRect(slot.x - 1, slot.y - 1, slot.w + 2, slot.h + 1);
      state.flying.push({ sx: slot.x - ox + slot.w / 2, sy: slot.y - oy + slot.h / 2, sw: slot.w, sh: slot.h, col: slot.col, to, t: 0 });
    },
    // Bring a box from the pile to the middle of the counter.
    present(woodId) {
      const b = state.counter.pop() || { ...stackSpot(0), col: pickOne(BOX_COLOURS) };
      state.presented = { from: b, col: b.col, wood: WOODS.find((x) => x.id === woodId), k: 0, open: 0, opening: false, taken: false };
    },
    open() { if (state.presented) state.presented.opening = true; },
    // Take the wand out: it is in the visitor's hand now.
    take() {
      const P = state.presented;
      if (!P) return;
      P.taken = true;
      state.wand = { wood: P.wood, a: -Math.PI / 2, spin: 0, tip: null, trail: [] };
    },
    // Chosen: the box is cleared away and the hand lowers, out of the way.
    rest() { state.presented = null; if (state.wand) state.wand.lower = true; },
    // Put it back and clear the counter for the next one.
    putBack() { state.wand = null; state.presented = null; },
    // Wrong wand, first kind: boxes burst off the shelves.
    misfireShelves() {
      state.shake = 1;
      const tip = state.wand?.tip || { x: w / 2, y: h / 2 };
      burst(tip.x, tip.y, 60, { v: [150, 650], g: 500, tint: null });
      for (let i = 0; i < (reduceMotion ? 0 : w < 700 ? 18 : 34); i++) {
        const paper = Math.random() < 0.35;
        state.debris.push({ x: rand(0, w), y: rand(h * 0.05, h * 0.55), vx: rand(-260, 260), vy: rand(-420, -80), r: rand(0, TAU), vr: rand(-8, 8), w: paper ? 26 : rand(16, 26), h: paper ? 18 : rand(40, 60), col: paper ? '#e8dcc2' : pickOne(BOX_COLOURS), paper, t: 0 });
      }
    },
    // Wrong wand, second kind: the lamp blows out in a puff of smoke.
    misfireLamp() {
      state.shake = 0.4;
      state.lightTarget = 0.08;
      const tip = state.wand?.tip || { x: w / 2, y: h / 2 };
      for (let i = 0; i < 16; i++) state.smoke.push({ x: tip.x + rand(-20, 20), y: tip.y + rand(-20, 20), vx: rand(-60, 60), vy: rand(-80, -10), s: rand(120, 260), t: 0, life: rand(1.6, 2.8) });
      setTimeout(() => { state.lightTarget = 1; }, reduceMotion ? 0 : 1400);
    },
    // The right wand: warm light and a fountain of sparks in its wood's colour.
    success(color) {
      state.glow = 1;
      const tint = glowSprite('rgba(255,255,255,.0)', color + 'aa', 32);
      const tip = state.wand?.tip || { x: w / 2, y: h / 2 };
      burst(tip.x, tip.y, reduceMotion ? 40 : 220, { v: [200, 900], g: 380, tint, life: 1.4 });
      if (!reduceMotion) {
        let n = 0;
        const more = setInterval(() => {
          const t = state.wand?.tip || tip;
          burst(t.x, t.y, 24, { v: [120, 520], g: 320, tint, dir: -Math.PI / 2, spread: 1.2 });
          if (++n > 14) clearInterval(more);
        }, 110);
      }
    },
    destroy() { cancelAnimationFrame(raf); removeEventListener('resize', onResize); },
  };
}

// Resolves when the visitor gives the wand a quick wave: a fast flick of the
// pointer, a swipe, or Space/Enter (which waves it for them).
function waitForWave(exp, scene) {
  return new Promise((resolve) => {
    let samples = [];
    const move = (e) => {
      const t = performance.now();
      samples.push({ x: e.clientX, y: e.clientY, t });
      samples = samples.filter((s) => t - s.t < 140);
      if (samples.length < 3) return;
      const a = samples[0], b = samples[samples.length - 1];
      const dist = Math.hypot(b.x - a.x, b.y - a.y), dt = (b.t - a.t) / 1000;
      if (dist > Math.min(innerWidth, innerHeight) * 0.16 && dist / Math.max(dt, 0.01) > 1100) done();
    };
    // Wave it for them: sweep the wand across.
    let sweeping = false;
    const sweep = () => {
      if (sweeping) return;
      sweeping = true;
      const t0 = performance.now();
      const step = (now) => {
        const k = Math.min(1, (now - t0) / 220);
        scene.pointer(innerWidth * (0.2 + 0.6 * k), innerHeight * (0.25 + Math.sin(k * Math.PI) * -0.1));
        if (k < 1) requestAnimationFrame(step); else done();
      };
      requestAnimationFrame(step);
    };
    const key = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); sweep(); } };
    // A flick is not easy for everyone: after a while a tap will do.
    let tapOk = false;
    const offer = setTimeout(() => { tapOk = true; exp.hint('Or simply tap to give it a wave.').catch(() => {}); }, reduceMotion ? 3000 : 7000);
    const tap = (e) => { if (tapOk && !e.target.closest('.exp__bar')) sweep(); };
    const watch = setInterval(() => { if (exp.closed) { cleanup(); resolve(false); } }, 100);
    const cleanup = () => {
      clearInterval(watch); clearTimeout(offer);
      exp.el.removeEventListener('pointermove', move); exp.el.removeEventListener('keydown', key); exp.el.removeEventListener('pointerdown', tap);
    };
    let finished = false;
    function done() { if (finished) return; finished = true; cleanup(); resolve(true); }
    exp.el.addEventListener('pointermove', move);
    exp.el.addEventListener('keydown', key);
    exp.el.addEventListener('pointerdown', tap);
    exp.el.tabIndex = -1;
    exp.el.focus({ preventScroll: true });
  });
}

/* ------------------------------------------------------------- the story */
export async function runShop({ quiz, score, music, musicOn, onMusicToggle, onResult, resultHTML, onAction, onClose }) {
  let scene;
  const exp = createExperience({
    title: quiz.title, kind: 'wandshop', music, musicOn, onMusicToggle,
    onClose: () => { scene?.destroy(); onClose?.(); },
  });
  scene = createShop(exp.canvas);
  exp.el.addEventListener('pointermove', (e) => scene.pointer(e.clientX, e.clientY));
  exp.el.addEventListener('pointerdown', (e) => scene.pointer(e.clientX, e.clientY));
  const voice = (lines, hold = 1500) => exp.say(lines, { hold, cls: 'exp__line--voice' });
  const coarse = matchMedia('(pointer: coarse)').matches;

  try {
    await exp.say(['A bell tinkles somewhere in the back of a narrow, dusty shop.', 'Thousands of narrow boxes are piled to the ceiling.', 'Every one of them holds a wand, waiting for the right witch or wizard.'], { button: 'Step inside', hold: 1700 });
    music.setTheme('wandshop');
    if (exp.sound) music.start();
    await voice(['Ah. I had a feeling you would come in today.', 'Tell me about yourself, and we shall see.']);

    const total = quiz.questions.length;
    const answers = await askAll(exp, quiz, {
      after: (i) => { scene.fetchBox(); scene.drift((i + 1) / total); },
    });
    const result = score(answers);
    onResult(result);

    await voice(['Hmm. Yes. I think I know where to begin.'], 1300);
    const others = WOODS.filter((x) => x.id !== result.wood).sort(() => Math.random() - 0.5);
    const tries = [others[0].id, others[1].id, result.wood];
    for (let n = 0; n < tries.length; n++) {
      scene.present(tries[n]);
      if (n === 0) {
        await exp.hint(coarse ? 'Tap to open the box.' : 'Click to open the box.');
        if (!(await tapAnywhere(exp))) return exp;
      } else {
        await voice([n === 1 ? 'No matter. Try this one.' : 'Perhaps… this one.'], 900);
      }
      scene.open();
      await wait(900);
      scene.take();
      await exp.hint(coarse ? 'Swipe quickly to give it a wave.' : 'Flick the mouse to give it a wave.');
      exp.el.classList.add('is-waving');
      if (!(await waitForWave(exp, scene))) return exp;
      exp.el.classList.remove('is-waving');
      await exp.hint('');
      if (n === 0) {
        scene.misfireShelves(); music.misfire();
        await voice(['No, no. Certainly not.'], 1100);
      } else if (n === 1) {
        scene.misfireLamp(); music.misfire();
        await voice(['Not that one either. Tricky…'], 1300);
      } else {
        music.fadeOut(1.5);
        scene.success(WOODS.find((x) => x.id === result.wood).color);
        music.sparks(); music.swell();
        setTimeout(() => music.chime(), 600);
        await wait(1600);
        await voice(['Curious… very curious.', 'Wands choose their owners, you know. This one has chosen you.'], 1300);
        scene.rest();
      }
      if (n < 2) { await wait(500); scene.putBack(); }
    }
    await showResult(exp, resultHTML(result), onAction);
  } catch (err) {
    if (!exp.closed) throw err; // closing mid-way is not an error
  }
  return exp;
}
