// The House ceremony: the Great Hall. The visitor walks up the aisle between
// the four long tables, under floating candles and the enchanted ceiling,
// toward the Sorting Hat on its stool. The Hat mutters as it forms a view.
// At the end the visitor holds to put the Hat on: the hall goes dark, the
// houses whisper, and the Hat calls out a house. The banners take its colours.
import { createExperience, askAll, showResult, holdToFinish, wait, reduceMotion } from './experience.js';
import { HOUSES } from './sorting-data.js';

const TAU = Math.PI * 2;
const rand = (a, b) => a + Math.random() * (b - a);
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pickOne = (arr) => arr[(Math.random() * arr.length) | 0];
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(lerp(v, y[i], t))).join(',')})`; };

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

// A seated student from behind or the side: head and shoulders, some in a pointed hat.
function makeStudent(kind) {
  const c = document.createElement('canvas');
  c.width = 60; c.height = 72;
  const g = c.getContext('2d');
  g.fillStyle = '#0a070c';
  g.beginPath();
  g.moveTo(4, 72); g.quadraticCurveTo(6, 40, 30, 38); g.quadraticCurveTo(54, 40, 56, 72); g.fill();
  g.beginPath(); g.ellipse(30, 28, 11, 13, 0, 0, TAU); g.fill();
  if (kind === 1) { g.beginPath(); g.moveTo(16, 22); g.lineTo(31, -2); g.lineTo(44, 22); g.fill(); }
  if (kind === 2) { g.beginPath(); g.ellipse(39, 34, 5, 12, -0.3, 0, TAU); g.fill(); }
  // Candlelight on the crown and shoulders.
  g.globalCompositeOperation = 'source-atop';
  const lit = g.createLinearGradient(0, 0, 0, 72);
  lit.addColorStop(0, 'rgba(255,190,110,.35)');
  lit.addColorStop(0.35, 'rgba(255,190,110,0)');
  g.fillStyle = lit;
  g.fillRect(0, 0, 60, 72);
  return c;
}

const HALF = 10, WALL = 15, END = 56;
const TABLES = [-6.4, 6.4, -2.3, 2.3]; // outer tables first, so the inner ones draw over them
const STOOL_Z = 46.5;
const BANNER_HOUSES = ['gryffindor', 'hufflepuff', 'ravenclaw', 'slytherin'];

function createHall(canvas) {
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, dpr = 1, f = 600, horizon = 0;
  let sky;
  const EYE = 1.7;
  const flame = glowSprite('#fff4d0', 'rgba(255,170,60,.9)', 48);
  const warm = glowSprite('rgba(255,200,120,.5)', 'rgba(255,150,60,.18)', 128);
  const plate = glowSprite('rgba(255,230,160,.9)', 'rgba(230,180,90,.4)', 24);
  const cloud = glowSprite('rgba(120,135,175,.28)', 'rgba(90,105,150,.14)', 256);
  const students = [0, 1, 2, 0].map(makeStudent);

  const state = {
    z: 0, zTarget: 0, px: 0, py: 0, tx: 0, ty: 0,
    talkUntil: 0, don: 0, under: 0, underTarget: 0,
    whispers: [], reveal: null, revealK: 0, flare: 0, confetti: [],
  };

  // Students along both sides of each table.
  const seats = [];
  for (const tx of TABLES) {
    for (const side of [-1, 1]) {
      for (let z = 5.6; z < 43.5; z += rand(1.05, 1.4)) {
        if (Math.random() < 0.12) continue;
        seats.push({ x: tx + side * 1.05 + rand(-0.06, 0.06), z, tx, outer: Math.sign(tx) === side, sprite: pickOne(students), s: rand(0.9, 1.1) });
      }
    }
  }
  const candles = Array.from({ length: innerWidth < 700 ? 90 : 160 }, () => ({ x: rand(-9.2, 9.2), y: rand(4.2, 11.5), z: rand(1, END - 4), p: rand(0, TAU), s: rand(0.85, 1.15) }))
    .sort((a, b) => b.z - a.z);
  const clouds = Array.from({ length: 9 }, () => ({ x: Math.random(), y: rand(0.02, 0.32), s: rand(0.5, 1), v: rand(0.003, 0.008) }));

  function makeSky() {
    const c = document.createElement('canvas');
    c.width = Math.ceil(w * dpr); c.height = Math.ceil(h * dpr);
    const g = c.getContext('2d');
    g.scale(dpr, dpr);
    const grad = g.createLinearGradient(0, 0, 0, h * 0.6);
    grad.addColorStop(0, '#04061a');
    grad.addColorStop(1, '#1a1838');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {
      g.fillStyle = `rgba(255,255,255,${rand(0.15, 0.85)})`;
      const s = rand(0.5, 1.7);
      g.fillRect(rand(0, w), rand(0, h * 0.6), s, s);
    }
    return c;
  }

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.25 : 1.5);
    w = innerWidth; h = innerHeight;
    canvas.width = Math.ceil(w * dpr); canvas.height = Math.ceil(h * dpr);
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    f = Math.min(h * 0.85, w * 0.9);
    sky = makeSky();
  }
  resize();
  let resizeTimer = 0;
  const onResize = () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 150); };
  addEventListener('resize', onResize);

  // ---- projection: the camera looks straight down the hall
  let camX = 0;
  const NEAR = 0.35;
  function P(x, y, z) {
    const rz = Math.max(NEAR, z - state.z);
    const k = f / rz;
    return [w / 2 + (x - camX) * k, horizon - (y - EYE) * k, k];
  }
  function poly(points, fill) {
    ctx.beginPath();
    points.forEach(([x, y, z], i) => { const [sx, sy] = P(x, y, z); i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy); });
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }
  function line(a, b) {
    const [x1, y1] = P(...a), [x2, y2] = P(...b);
    ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  }

  // ---- the Hat: patched, folded, with a mouth that is a rip near the brim
  function drawHat(x, y, s, mouth, t, alpha = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.globalAlpha = alpha;
    const sway = Math.sin(t * 1.3) * 0.03;
    // Brim.
    ctx.fillStyle = '#3b2715';
    ctx.beginPath(); ctx.ellipse(0, 0, 0.85, 0.2, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#5a3d22';
    ctx.beginPath(); ctx.ellipse(0, -0.04, 0.82, 0.16, 0, Math.PI, TAU); ctx.fill();
    // Cone, with the tip flopping over.
    const cone = ctx.createLinearGradient(-0.5, 0, 0.6, -1);
    cone.addColorStop(0, '#2e1d0f');
    cone.addColorStop(0.5, '#6b4a2b');
    cone.addColorStop(1, '#3c2816');
    ctx.fillStyle = cone;
    ctx.beginPath();
    ctx.moveTo(-0.52, -0.08);
    ctx.bezierCurveTo(-0.45, -0.5, -0.3, -0.95, -0.05 + sway, -1.25);
    ctx.bezierCurveTo(0.15 + sway, -1.45, 0.45 + sway, -1.4, 0.62 + sway, -1.12);
    ctx.bezierCurveTo(0.5 + sway, -1.18, 0.32 + sway, -1.1, 0.22, -0.85);
    ctx.bezierCurveTo(0.35, -0.5, 0.5, -0.25, 0.54, -0.08);
    ctx.closePath();
    ctx.fill();
    // Patches and seams.
    ctx.fillStyle = 'rgba(30,18,8,.55)';
    ctx.beginPath(); ctx.moveTo(-0.32, -0.42); ctx.lineTo(-0.1, -0.46); ctx.lineTo(-0.12, -0.26); ctx.lineTo(-0.34, -0.24); ctx.fill();
    ctx.strokeStyle = 'rgba(200,160,110,.35)'; ctx.lineWidth = 0.012; ctx.setLineDash([0.03, 0.03]);
    ctx.beginPath(); ctx.moveTo(0.1, -0.95); ctx.quadraticCurveTo(0.25, -0.6, 0.3, -0.15); ctx.stroke();
    ctx.setLineDash([]);
    // The face: folds for brows and eyes, a rip for a mouth.
    ctx.strokeStyle = 'rgba(15,8,3,.85)'; ctx.lineWidth = 0.03; ctx.lineCap = 'round';
    for (const sx of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(sx * 0.08, -0.62); ctx.quadraticCurveTo(sx * 0.2, -0.68 - mouth * 0.04, sx * 0.3, -0.6); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(sx * 0.1, -0.53); ctx.quadraticCurveTo(sx * 0.2, -0.49, sx * 0.28, -0.53); ctx.stroke();
    }
    ctx.fillStyle = '#120a04';
    ctx.beginPath(); ctx.ellipse(0.02, -0.3, 0.2, 0.025 + mouth * 0.09, 0.05, 0, TAU); ctx.fill();
    ctx.restore();
  }

  let last = 0, raf = 0, time = 0;
  function frame(now) {
    const dt = Math.min(0.1, (now - (last || now)) / 1000);
    last = now; time += dt;
    const S = state;
    S.z = reduceMotion ? S.zTarget : lerp(S.z, S.zTarget, 1 - Math.pow(0.45, dt));
    S.px = lerp(S.px, S.tx, 0.05); S.py = lerp(S.py, S.ty, 0.05);
    S.under = reduceMotion ? S.underTarget : lerp(S.under, S.underTarget, 1 - Math.pow(0.05, dt));
    if (S.reveal) S.revealK = Math.min(1, S.revealK + dt * (reduceMotion ? 10 : 0.8));
    S.flare = Math.max(0, S.flare - dt * 0.35);
    camX = S.px * 0.7;
    horizon = h * 0.56 - S.py * h * 0.04;
    const talking = performance.now() < S.talkUntil;
    const mouth = talking ? Math.abs(Math.sin(time * 11)) * 0.8 : 0;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    // The enchanted ceiling: the night sky, clouds drifting over it.
    ctx.drawImage(sky, 0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    for (const c of clouds) {
      if (!reduceMotion) c.x += c.v * dt;
      if (c.x > 1.4) c.x = -0.4;
      const s = c.s * w * 0.8;
      ctx.drawImage(cloud, c.x * w - s / 2, c.y * h - s * 0.15, s, s * 0.3);
    }
    ctx.globalCompositeOperation = 'source-over';

    const zn = S.z + NEAR;
    const houseK = S.revealK;
    const rh = S.reveal ? HOUSES[S.reveal] : null;

    // The far wall and its great window.
    poly([[-HALF, 0, END], [-HALF, WALL, END], [HALF, WALL, END], [HALF, 0, END]], '#1b1520');
    {
      const pts = [[-3, 5, END], [-3, 11, END]];
      for (let a = 0; a <= 12; a++) pts.push([-3 + 3 - Math.cos((a / 12) * Math.PI) * 3, 11 + Math.sin((a / 12) * Math.PI) * 3, END]);
      pts.push([3, 5, END]);
      const [cx, cy, k] = P(0, 9, END);
      const glass = ctx.createRadialGradient(cx, cy, 0, cx, cy, 6 * k);
      glass.addColorStop(0, rh ? mix('#8a9ad0', rh.accent, houseK * 0.6) : '#8a9ad0');
      glass.addColorStop(1, '#2a2f55');
      poly(pts, glass);
      ctx.strokeStyle = 'rgba(10,8,14,.8)'; ctx.lineWidth = Math.max(1, 0.12 * k);
      ctx.beginPath();
      for (const x of [-1.5, 0, 1.5]) line([x, 5, END], [x, 11 + Math.sqrt(9 - x * x), END]);
      for (const y of [7, 9, 11]) line([-3, y, END], [3, y, END]);
      ctx.stroke();
    }

    // Side walls: stone, tall windows, house banners.
    for (const side of [-1, 1]) {
      const x = side * HALF;
      const wallGrad = ctx.createLinearGradient(...P(x, 0, zn).slice(0, 2), ...P(x, 0, END).slice(0, 2));
      wallGrad.addColorStop(0, '#2a2028');
      wallGrad.addColorStop(1, '#17121b');
      poly([[x, 0, zn], [x, WALL, zn], [x, WALL, END], [x, 0, END]], wallGrad);
      ctx.strokeStyle = 'rgba(0,0,0,.28)'; ctx.lineWidth = 1;
      ctx.beginPath();
      for (let y = 1.4; y < WALL; y += 1.4) line([x, y, zn], [x, y, END]);
      for (let z = Math.ceil(zn / 2.5) * 2.5; z < END; z += 2.5) line([x, 0, z], [x, WALL, z]);
      ctx.stroke();
      for (let z = 8; z < END - 4; z += 8) {
        if (z + 1.1 < zn) continue;
        const pts = [[x, 4, z - 1.1], [x, 11, z - 1.1]];
        for (let a = 0; a <= 8; a++) pts.push([x, 11 + Math.sin((a / 8) * Math.PI) * 1.1, z - 1.1 + (a / 8) * 2.2]);
        pts.push([x, 4, z + 1.1]);
        poly(pts, 'rgba(70,90,150,.55)');
        ctx.strokeStyle = 'rgba(10,8,14,.7)'; ctx.lineWidth = Math.max(1, 0.1 * P(x, 7, z)[2]);
        ctx.beginPath(); line([x, 4, z], [x, 12.1, z]); line([x, 7.5, z - 1.1], [x, 7.5, z + 1.1]); ctx.stroke();
      }
      // Banners between the windows.
      let n = side < 0 ? 0 : 2;
      for (let z = 12; z < END - 4; z += 8, n++) {
        if (z + 0.8 < zn) continue;
        const hid = BANNER_HOUSES[n % 4];
        const col = rh ? mix(HOUSES[hid].color, rh.color, houseK) : HOUSES[hid].color;
        const col2 = rh ? mix(HOUSES[hid].color2, rh.color2, houseK) : HOUSES[hid].color2;
        const bx = x - side * 0.05;
        const wave = Math.sin(time * 0.8 + z) * 0.05;
        poly([[bx, 12.8, z - 0.8], [bx, 6.8 + wave, z - 0.8], [bx, 6.1 + wave, z], [bx, 6.8 + wave, z + 0.8], [bx, 12.8, z + 0.8]], col);
        const [ex, ey, k] = P(bx, 10.2, z);
        ctx.fillStyle = col2;
        ctx.beginPath(); ctx.ellipse(ex, ey, Math.max(1, 0.32 * k * 0.25), 0.45 * k, 0, 0, TAU); ctx.fill();
      }
    }

    // The floor: big flagstones running away to the dais.
    const floor = ctx.createLinearGradient(0, horizon, 0, h);
    floor.addColorStop(0, '#1d1512');
    floor.addColorStop(1, '#0b0807');
    poly([[-HALF, 0, zn], [-HALF, 0, END], [HALF, 0, END], [HALF, 0, zn]], floor);
    ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = -9; x <= 9; x += 1.8) line([x, 0, zn], [x, 0, END]);
    for (let z = Math.ceil(zn / 1.8) * 1.8; z < END; z += 1.8) line([-HALF, 0, z], [HALF, 0, z]);
    ctx.stroke();

    // The dais, the staff table and its chairs.
    poly([[-HALF, 0, 48.5], [-HALF, 0.6, 48.5], [HALF, 0.6, 48.5], [HALF, 0, 48.5]], '#2a2026');
    for (let i = -3; i <= 3; i++) {
      const cx = i * 1.9, top = i === 0 ? 3.6 : 2.7;
      poly([[cx - 0.55, 0.6, 52], [cx - 0.55, top, 52], [cx, top + 0.4, 52], [cx + 0.55, top, 52], [cx + 0.55, 0.6, 52]], i === 0 ? '#5a4420' : '#20161c');
    }
    poly([[-7, 1.4, 50.6], [7, 1.4, 50.6], [7, 1.4, 51.4], [-7, 1.4, 51.4]], '#4a3020');
    poly([[-7, 0.6, 50.6], [-7, 1.4, 50.6], [7, 1.4, 50.6], [7, 0.6, 50.6]], '#3a1a3a');
    ctx.fillStyle = 'rgba(230,190,90,.7)';
    {
      const [x1, y1] = P(-7, 1.38, 50.6), [x2, y2] = P(7, 1.32, 50.6);
      ctx.fillRect(x1, y1, x2 - x1, Math.max(1, y2 - y1));
    }

    // The four tables, with plates catching the candlelight, and the students.
    for (const tx of TABLES) {
      const inner = tx - Math.sign(tx) * 0.6;
      const drawSeats = (outer) => {
        for (let i = seats.length - 1; i >= 0; i--) {
          const s = seats[i];
          if (s.tx !== tx || s.outer !== outer || s.z < zn) continue;
          const [sx, sy, k] = P(s.x, 0.45, s.z);
          const sw = 0.95 * k * s.s, sh = 1.15 * k * s.s;
          ctx.globalAlpha = clamp((s.z - S.z - 0.4) / 1.2, 0, 1);
          ctx.drawImage(s.sprite, sx - sw / 2, sy - sh, sw, sh);
        }
        ctx.globalAlpha = 1;
      };
      drawSeats(true);
      const z0 = Math.max(5, zn);
      if (z0 < 44) {
        poly([[tx - 0.6, 0.78, z0], [tx - 0.6, 0.78, 44], [tx + 0.6, 0.78, 44], [tx + 0.6, 0.78, z0]], '#3d2717');
        poly([[inner, 0, z0], [inner, 0.78, z0], [inner, 0.78, 44], [inner, 0, 44]], '#20140c');
        ctx.globalCompositeOperation = 'lighter';
        for (let z = 44; z > z0; z -= 1.3) {
          for (const px of [tx - 0.36, tx + 0.36]) {
            const [sx, sy, k] = P(px, 0.8, z);
            const s = 0.32 * k;
            ctx.globalAlpha = 0.55 + 0.25 * Math.sin(time * 2 + z + px);
            ctx.drawImage(plate, sx - s / 2, sy - s * 0.2, s, s * 0.4);
          }
        }
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
      }
      drawSeats(false);
    }

    // The stool and the Hat (until the visitor puts it on).
    {
      const [lx, ly] = P(-0.35, 0, STOOL_Z), [rx, ry] = P(0.35, 0, STOOL_Z);
      const [sx, sy, k] = P(0, 0.9, STOOL_Z);
      ctx.strokeStyle = '#2b1c10'; ctx.lineWidth = Math.max(1.5, 0.07 * k);
      ctx.beginPath(); ctx.moveTo(sx - 0.3 * k, sy); ctx.lineTo(lx, ly); ctx.moveTo(sx + 0.3 * k, sy); ctx.lineTo(rx, ry); ctx.moveTo(sx, sy); ctx.lineTo(sx, ly + 0.05 * k); ctx.stroke();
      ctx.fillStyle = '#3a2615';
      ctx.beginPath(); ctx.ellipse(sx, sy, 0.42 * k, 0.1 * k, 0, 0, TAU); ctx.fill();
      if (S.don < 1) {
        // Putting it on: the Hat rises from the stool toward the visitor.
        const d = S.don * S.don;
        // …and settles over the visitor's head: the brim comes down from the top.
        const hx = lerp(sx, w / 2, d), hy = lerp(sy - 0.02 * k, h * 0.16, d);
        const hs = lerp(1.2 * k, Math.max(w, h) * 1.3, d);
        if (S.don > 0.02) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = S.don * 0.6; const g = 4 * k; ctx.drawImage(warm, sx - g, sy - g * 1.2, g * 2, g * 2); ctx.globalCompositeOperation = 'source-over'; }
        drawHat(hx, hy, hs, mouth, time, 1);
      }
    }

    // Floating candles, far to near.
    ctx.globalCompositeOperation = 'lighter';
    const flareK = 1 + S.flare * 1.8;
    for (const c of candles) {
      if (c.z < zn + 0.3) continue;
      const bob = Math.sin(time * 0.8 + c.p) * 0.12;
      const [sx, sy, k] = P(c.x, c.y + bob, c.z);
      if (sx < -40 || sx > w + 40) continue;
      const flick = 0.8 + 0.2 * Math.sin(time * 9 + c.p * 7) * Math.sin(time * 5.3 + c.p);
      const g = 0.9 * k * c.s * flareK;
      ctx.globalAlpha = Math.min(1, 0.22 * flick * flareK);
      ctx.drawImage(warm, sx - g, sy - g, g * 2, g * 2);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#e9dcc0';
      const cw = Math.max(1, 0.07 * k * c.s), ch = 0.4 * k * c.s;
      ctx.fillRect(sx - cw / 2, sy, cw, ch);
      ctx.globalCompositeOperation = 'lighter';
      const fs = 0.22 * k * c.s * flick * (1 + S.flare);
      ctx.drawImage(flame, sx - fs / 2, sy - fs * 0.8, fs, fs);
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;

    // The house's light washing through the hall.
    if (rh && houseK > 0) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.18 * houseK * (0.6 + S.flare);
      ctx.fillStyle = rh.accent;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
    }
    drawConfetti(dt);

    // Under the Hat: dark, close, and full of whispers.
    if (S.under > 0.01) {
      ctx.globalAlpha = S.under;
      const g = ctx.createRadialGradient(w / 2, h * 0.55, 0, w / 2, h * 0.55, Math.max(w, h) * 0.75);
      g.addColorStop(0, '#1a100a');
      g.addColorStop(1, '#030100');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      // The brim's edge at the top of the view.
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h * 0.1);
      for (let x = w; x >= 0; x -= w / 24) ctx.lineTo(x, h * (0.12 + Math.sin(x * 0.02 + time * 0.5) * 0.015));
      ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;
      drawWhispers(dt);
    }
    raf = requestAnimationFrame(frame);
  }

  function drawWhispers(dt) {
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (const wd of state.whispers) {
      wd.t += dt;
      const life = clamp(Math.min(wd.t / 0.6, (wd.life - wd.t) / 0.6), 0, 1);
      if (wd.t > wd.life) { Object.assign(wd, newWhisper(wd.house, wd.weight)); continue; }
      wd.x += wd.vx * dt; wd.y += wd.vy * dt;
      ctx.globalAlpha = life * state.under * (0.35 + wd.weight * 0.65);
      ctx.font = `italic ${Math.round(wd.size)}px Poppins, sans-serif`;
      ctx.fillStyle = wd.color;
      ctx.shadowColor = wd.color; ctx.shadowBlur = 12;
      ctx.fillText(wd.text, wd.x * w, wd.y * h);
    }
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
  }
  function newWhisper(house, weight) {
    const H = HOUSES[house];
    return {
      house, weight, t: rand(-1.5, 0), life: rand(1.6, 2.6),
      text: pickOne([H.name + '…', ...H.traits.map((t) => t.toLowerCase() + '…')]),
      x: rand(0.12, 0.88), y: rand(0.22, 0.85), vx: rand(-0.01, 0.01), vy: rand(-0.012, 0.004),
      size: Math.min(w, h) * (0.026 + weight * 0.03), color: H.accent,
    };
  }

  function drawConfetti(dt) {
    const list = state.confetti;
    for (let i = list.length - 1; i >= 0; i--) {
      const p = list[i];
      p.t += dt;
      if (p.t > p.life || p.y > h + 20) { list.splice(i, 1); continue; }
      p.vy += 260 * dt; p.vx *= 1 - dt * 1.2; p.vy *= 1 - dt * 1.4;
      p.x += (p.vx + Math.sin(p.t * 4 + p.p) * 40) * dt; p.y += p.vy * dt; p.r += p.vr * dt;
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(1, Math.cos(p.t * 8 + p.p));
      ctx.globalAlpha = Math.min(1, (p.life - p.t) * 2);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      ctx.restore();
    }
  }

  raf = requestAnimationFrame(frame);

  return {
    // Up the aisle: `to` is a share (0–1) of the way to the Hat.
    walkTo(k) { state.zTarget = lerp(0, STOOL_Z - 7, k); },
    get arrived() { return Math.abs(state.z - state.zTarget) < 0.4; },
    pointer(x, y) { state.tx = x / w * 2 - 1; state.ty = y / h * 2 - 1; },
    talk(seconds) { state.talkUntil = performance.now() + seconds * 1000; },
    don(k) { state.don = k; },
    putOn(pct) {
      state.don = 1;
      state.underTarget = 1;
      const houses = Object.keys(HOUSES);
      const max = Math.max(...houses.map((id) => pct[id] || 0)) || 1;
      state.whispers = [];
      for (const id of houses) {
        const weight = (pct[id] || 0) / max;
        const n = Math.round(2 + weight * (w < 700 ? 4 : 7));
        for (let i = 0; i < n; i++) state.whispers.push(newWhisper(id, weight));
      }
    },
    // The Hat comes off; the hall takes the house's colours and cheers.
    reveal(id) {
      state.reveal = id;
      state.revealK = 0;
      state.underTarget = 0;
      state.flare = 1;
      state.don = 1;
      if (reduceMotion) return;
      const H = HOUSES[id];
      for (let i = 0; i < (w < 700 ? 140 : 260); i++) {
        state.confetti.push({ x: rand(0, w), y: rand(-h * 0.6, -10), vx: rand(-60, 60), vy: rand(0, 120), r: rand(0, TAU), vr: rand(-6, 6), s: rand(6, 12), t: 0, life: rand(4, 7), p: rand(0, TAU), c: pickOne([H.color, H.color2, H.accent, '#f6e7b0']) });
      }
    },
    destroy() { cancelAnimationFrame(raf); removeEventListener('resize', onResize); },
  };
}

/* ------------------------------------------------------------- the story */
// What the Hat mutters, by the house it leans toward so far.
const MUTTERS = {
  gryffindor: ['Plenty of nerve, I see…', 'Not afraid of a fight, are you?', 'You would rush in. Interesting…'],
  hufflepuff: ['A good heart. A loyal one…', 'Hard work does not frighten you.', 'Fair, and patient… yes…'],
  ravenclaw: ['Ah, a sharp mind. Very sharp…', 'Curious, so curious…', 'You think before you leap. Good…'],
  slytherin: ['Ambition… yes, there is ambition here.', 'You want to prove yourself…', 'Clever, and determined…'],
};

export async function runHall({ quiz, score, music, musicOn, onMusicToggle, onResult, resultHTML, onAction, onClose }) {
  let scene;
  const exp = createExperience({
    title: quiz.title, kind: 'hall', music, musicOn, onMusicToggle,
    onClose: () => { scene?.destroy(); onClose?.(); },
  });
  scene = createHall(exp.canvas);
  exp.el.addEventListener('pointermove', (e) => scene.pointer(e.clientX, e.clientY));
  const voice = (lines, hold = 1500) => { scene.talk(lines.join(' ').length * 0.055 + 0.6); return exp.say(lines, { hold, cls: 'exp__line--voice' }); };

  try {
    await exp.say(['The doors of the Great Hall swing open.', 'Hundreds of candles float above four long tables.', 'At the far end, on a three-legged stool, an old patched hat is waiting.'], { button: 'Walk up to the Hat', hold: 1700 });
    music.setTheme('hall');
    if (exp.sound) music.start();
    scene.walkTo(0.1);
    await voice(['Hmm. Let me take a look at you…']);

    const total = quiz.questions.length;
    const answers = await askAll(exp, quiz, {
      before: async (i, so) => {
        if (i === 3 || i === 5 || i === 7) await voice([pickOne(MUTTERS[score(so).id])]);
      },
      after: (i) => scene.walkTo(0.1 + ((i + 1) / total) * 0.9),
    });
    const result = score(answers);
    onResult(result);

    for (let n = 0; n < 50 && !scene.arrived; n++) await wait(100); // reach the Hat first
    await voice(['Well then.', 'Let us see where to put you.'], 1200);
    await exp.hint(matchMedia('(pointer: coarse)').matches ? 'Touch and hold to put on the Hat.' : 'Hold down the mouse button (or Space) to put on the Hat.');
    const done = await holdToFinish(exp, 1.6, (k) => scene.don(k));
    if (!done || exp.closed) return exp;
    await exp.hint('');
    music.fadeOut(1.2);
    scene.putOn(result.pct);
    music.roll(2.8);
    await wait(3000);
    scene.reveal(result.id);
    music.cheer();
    setTimeout(() => music.chime(), 500);
    exp.el.style.setProperty('--house', HOUSES[result.id].accent);
    await exp.say([`${HOUSES[result.id].name}!`], { hold: 1400, cls: 'exp__line--shout' });
    await showResult(exp, resultHTML(result), onAction);
  } catch (err) {
    if (!exp.closed) throw err; // closing mid-way is not an error
  }
  return exp;
}
