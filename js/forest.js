// The Patronus ceremony: a night walk into the Forbidden Forest.
// The camera walks forward along a winding path between the trees; with
// every answer it goes deeper, the wisps fade and it grows colder, until
// dementors come out of the dark. Then the visitor casts: hold the pointer
// (or Space) and move to gather the memory, and the Patronus bursts out of
// the wand and drives them away.
import { createExperience, wait, reduceMotion } from './experience.js';

const TAU = Math.PI * 2;
const rand = (a, b) => a + Math.random() * (b - a);
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// Seeded random numbers, so a tree looks the same every time it is drawn.
function seeded(seed) {
  let s = seed >>> 0;
  return (a = 0, b = 1) => { s = (s * 1664525 + 1013904223) >>> 0; return a + (s / 4294967296) * (b - a); };
}

// A soft round glow, drawn once per colour and stamped with drawImage.
function glowSprite(color, size = 64) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.22, color);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

function branch(g, r, x, y, len, ang, width, depth) {
  const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
  g.lineWidth = width;
  g.beginPath();
  g.moveTo(x, y);
  g.quadraticCurveTo((x + x2) / 2 + r(-len, len) * 0.25, (y + y2) / 2 + r(-len, len) * 0.1, x2, y2);
  g.stroke();
  if (depth <= 0 || width < 0.6) return;
  const n = depth > 3 ? 2 : (r() < 0.5 ? 2 : 3);
  for (let i = 0; i < n; i++) branch(g, r, x2, y2, len * r(0.62, 0.8), ang + r(-0.75, 0.75), width * 0.62, depth - 1);
}

/* ----------------------------------------------------------------- trees */
// One tree, drawn once: an old, twisted trunk with roots and bare branches.
// The sprite is TREE_W × TREE_H world units, at PPU pixels per unit, with
// the foot of the trunk at the bottom centre.
const TREE_W = 7, TREE_H = 16, PPU = 36;
const TRUNK_W = 4, TRUNK_H = 6; // the trunk part, in world units
function makeTree(seed) {
  const r = seeded(seed * 7919 + 17);
  const c = document.createElement('canvas');
  c.width = TREE_W * PPU; c.height = TREE_H * PPU;
  const g = c.getContext('2d');
  const cx = c.width / 2, base = c.height;
  const bw = r(0.5, 0.95) * PPU; // trunk width at the foot
  const lean = r(-0.6, 0.6) * PPU;
  const top = r(0.05, 0.2) * c.height;
  // The trunk: two curved edges that taper toward the top.
  const sway = r(-0.8, 0.8) * PPU;
  const edge = (side) => {
    const pts = [];
    for (let k = 0; k <= 12; k++) {
      const u = k / 12;
      const y = base - u * (base - top);
      const x = cx + lean * u * u + Math.sin(u * 3 + seed) * sway * 0.3 * u + side * (bw / 2) * (1 - u * 0.72) * (1 + (u < 0.08 ? (0.08 - u) * 9 : 0));
      pts.push([x, y]);
    }
    return pts;
  };
  const left = edge(-1), right = edge(1);
  g.fillStyle = '#03050b';
  g.beginPath();
  left.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y)));
  right.reverse().forEach(([x, y]) => g.lineTo(x, y));
  g.closePath();
  g.fill();
  // Roots spreading over the ground.
  g.strokeStyle = '#03050b'; g.lineCap = 'round';
  for (let k = 0; k < 4; k++) {
    const side = k % 2 ? 1 : -1;
    g.lineWidth = bw * r(0.12, 0.22);
    g.beginPath();
    g.moveTo(cx + side * bw * 0.2, base - bw * 0.5);
    g.quadraticCurveTo(cx + side * bw * r(0.6, 0.9), base - bw * 0.12, cx + side * bw * r(1.1, 1.8), base);
    g.stroke();
  }
  // Bare branches from the upper trunk.
  const n = 5 + ((r() * 4) | 0);
  for (let k = 0; k < n; k++) {
    const u = r(0.35, 0.95);
    const p = left[Math.round(u * 12)] || left[0];
    const q = right[12 - Math.round(u * 12)] || right[0];
    const x = (p[0] + q[0]) / 2, y = (p[1] + q[1]) / 2;
    const side = r() < 0.5 ? -1 : 1;
    branch(g, r, x, y, PPU * r(1.2, 2.6) * (1.1 - u * 0.4), -Math.PI / 2 + side * r(0.5, 1.2), bw * 0.28 * (1 - u * 0.6), 4);
  }
  // A faint edge of moonlight down one side.
  g.strokeStyle = 'rgba(140,170,225,.22)';
  g.lineWidth = 1.5;
  g.beginPath();
  right.forEach(([x, y], k) => (k ? g.lineTo(x - 1, y) : g.moveTo(x - 1, y)));
  g.stroke();
  // Cut into a narrow trunk and the wide crown, so a tree close by paints
  // only what shows: its crown is mostly above the view, and most of the
  // sprite is empty air that would otherwise still be painted.
  const split = Math.round(c.height * (1 - TRUNK_H / TREE_H));
  const tw = TRUNK_W * PPU;
  const trunk = document.createElement('canvas');
  trunk.width = tw; trunk.height = c.height - split;
  trunk.getContext('2d').drawImage(c, (c.width - tw) / 2, split, tw, trunk.height, 0, 0, tw, trunk.height);
  const crown = document.createElement('canvas');
  crown.width = c.width; crown.height = split;
  crown.getContext('2d').drawImage(c, 0, 0, c.width, split, 0, 0, c.width, split);
  return { trunk, crown };
}

/* ------------------------------------------------------------- the scene */
function createForest(canvas) {
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, dpr = 1, f = 600;
  let sky, pano, moon, frost, haze;
  const EYE = 1.6, NEAR = 0.5, FAR = 60;
  const MOON_AZ = 0.32;
  const silver = glowSprite('#cfe6ff');
  const wispSprite = glowSprite('#9fe3ff', 48);
  const fogSprite = makeFog();
  const trees = Array.from({ length: 9 }, (_, i) => makeTree(i + 1));

  const state = {
    s: 0, sTarget: 0, creep: false, // distance walked along the path
    camX: 0, camZ: 0, camA: 0, roll: 0, bob: 0, stride: 0,
    px: 0, py: 0, tx: 0, ty: 0, // pointer: look around a little
    cold: 0, coldTarget: 0,
    flash: 0,
    light: 0, // the Patronus lighting up the forest
    dementors: [],
    stream: [], // silver sparks from the wand while casting
    patronus: null,
    cast: null, // { x, y, holding, charge }
  };

  // ---- the path: one point per unit of distance, turning now and then
  const path = [];
  const objects = []; // trees and wisps planted along the path
  let heading = 0, headingTarget = 0, turnIn = 18;
  function extendPath(to) {
    while (path.length < to) {
      const last = path[path.length - 1];
      if (last && --turnIn <= 0) {
        // A new bend: never so far round that the moon is lost for long.
        headingTarget = clamp(headingTarget + rand(0.35, 0.85) * (Math.random() < 0.5 ? -1 : 1), -0.8, 0.8);
        turnIn = (rand(9, 20)) | 0;
      }
      heading += clamp(headingTarget - heading, -0.055, 0.055);
      path.push(last ? { x: last.x + Math.sin(heading), z: last.z + Math.cos(heading), a: heading } : { x: 0, z: 0, a: 0 });
      plant(path.length - 15);
    }
  }
  function at(s) {
    const i = clamp(Math.floor(s), 0, path.length - 2), u = clamp(s - i, 0, 1);
    const p = path[i], q = path[i + 1];
    return { x: lerp(p.x, q.x, u), z: lerp(p.z, q.z, u), a: lerp(p.a, q.a, u) };
  }
  // Trees beside the path (never on it), thicker close in; wisps among them.
  function plant(i) {
    if (i < 0) return;
    const p = path[i];
    const rx = Math.cos(p.a), rz = -Math.sin(p.a);
    const fx = Math.sin(p.a), fz = Math.cos(p.a);
    for (let k = 0; k < 3; k++) {
      if (Math.random() > 0.78) continue;
      const side = Math.random() < 0.5 ? -1 : 1;
      const lat = side * (2.1 + Math.pow(Math.random(), 1.7) * 26);
      const along = rand(-0.5, 0.5);
      const x = p.x + rx * lat + fx * along, z = p.z + rz * lat + fz * along;
      let clear = true;
      for (let j = Math.max(0, i - 14); j < Math.min(path.length, i + 15); j++) {
        if (Math.hypot(path[j].x - x, path[j].z - z) < 1.9) { clear = false; break; }
      }
      if (clear) objects.push({ kind: 'tree', x, z, i, sprite: trees[(Math.random() * trees.length) | 0], s: rand(0.8, 1.3), flip: Math.random() < 0.5 });
    }
    if (Math.random() < 0.5) {
      const lat = (Math.random() < 0.5 ? -1 : 1) * rand(0.5, 8);
      objects.push({ kind: 'wisp', x: p.x + rx * lat, z: p.z + rz * lat, y: rand(0.4, 2.8), i, p: rand(0, TAU), size: rand(0.6, 1.3) });
    }
  }
  extendPath(FAR + 20);

  // ---- pre-rendered pictures
  function makeFog() {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, 'rgba(150,175,215,.55)');
    grad.addColorStop(1, 'rgba(150,175,215,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
    return c;
  }
  function makeSky() {
    const c = document.createElement('canvas');
    c.width = Math.ceil(w * dpr); c.height = Math.ceil(h * dpr);
    const g = c.getContext('2d');
    g.scale(dpr, dpr);
    const grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#01030a');
    grad.addColorStop(0.45, '#0a1430');
    grad.addColorStop(0.52, '#16264f');
    grad.addColorStop(0.62, '#0a1226');
    grad.addColorStop(1, '#020409');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    return c;
  }
  // All the way round: stars above, a line of distant trees on the horizon.
  // Its width is one full turn at the camera's focal length.
  function makePano() {
    const pw = Math.ceil(TAU * f), ph = Math.ceil(h * 0.5) + 12;
    const c = document.createElement('canvas');
    c.width = pw; c.height = ph;
    const g = c.getContext('2d');
    const r = seeded(7);
    for (let i = 0; i < pw / 6; i++) {
      g.fillStyle = `rgba(255,255,255,${r(0.12, 0.75)})`;
      const s = r(0.5, 1.6);
      g.fillRect(r(0, pw), r(0, ph * 0.8), s, s);
    }
    // Distant treeline, wrapped so the seam does not show.
    g.strokeStyle = g.fillStyle = '#121d38'; g.lineCap = 'round';
    const baseY = ph - 12;
    for (let i = 0; i < pw / 26; i++) {
      const x = r(0, pw), th = r(0.06, 0.2) * h;
      for (const dx of [0, -pw, pw]) {
        if (x + dx < -200 || x + dx > pw + 200) continue;
        branch(g, seeded(i * 31 + 5), x + dx, baseY, th * 0.45, -Math.PI / 2 + r(-0.1, 0.1), r(2, 5), 5);
      }
    }
    g.fillRect(0, baseY - 2, pw, 14);
    const mist = g.createLinearGradient(0, baseY - h * 0.12, 0, baseY + 12);
    mist.addColorStop(0, 'rgba(70,95,145,0)');
    mist.addColorStop(1, 'rgba(70,95,145,.45)');
    g.fillStyle = mist;
    g.fillRect(0, baseY - h * 0.12, pw, h * 0.12 + 12);
    return c;
  }
  function makeMoon() {
    const mr = Math.min(w, h) * 0.05;
    const size = Math.ceil(mr * 14);
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    const m = size / 2;
    const halo = g.createRadialGradient(m, m, mr * 0.8, m, m, m);
    halo.addColorStop(0, 'rgba(200,220,255,.35)');
    halo.addColorStop(1, 'rgba(200,220,255,0)');
    g.fillStyle = halo;
    g.fillRect(0, 0, size, size);
    g.fillStyle = '#eef3ff';
    g.beginPath(); g.arc(m, m, mr, 0, TAU); g.fill();
    g.fillStyle = 'rgba(160,175,205,.35)';
    for (const [dx, dy, s] of [[-0.3, -0.2, 0.22], [0.25, 0.1, 0.16], [-0.05, 0.35, 0.12]]) { g.beginPath(); g.arc(m + dx * mr, m + dy * mr, s * mr, 0, TAU); g.fill(); }
    return c;
  }
  // Mist that thickens with distance: laid over the scene between depths.
  function makeHaze() {
    const c = document.createElement('canvas');
    c.width = 4; c.height = Math.ceil(h * 1.4);
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 0, c.height);
    grad.addColorStop(0.22, 'rgba(40,60,105,0)');
    grad.addColorStop(0.3, 'rgba(45,68,118,.5)');
    grad.addColorStop(0.36, 'rgba(60,85,140,1)');
    grad.addColorStop(0.42, 'rgba(40,60,105,.3)');
    grad.addColorStop(0.55, 'rgba(20,30,60,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, c.width, c.height);
    return c;
  }
  // Ice creeping in from the edges as it gets colder.
  function makeFrost() {
    const c = document.createElement('canvas');
    c.width = Math.ceil(w * dpr); c.height = Math.ceil(h * dpr);
    const g = c.getContext('2d');
    g.scale(dpr, dpr);
    const grad = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.max(w, h) * 0.75);
    grad.addColorStop(0, 'rgba(170,210,255,0)');
    grad.addColorStop(1, 'rgba(190,225,255,.5)');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    const r = seeded(11);
    g.strokeStyle = 'rgba(230,245,255,.55)';
    g.lineCap = 'round';
    for (let i = 0; i < 90; i++) {
      const edge = (r() * 4) | 0;
      let x = edge === 0 ? 0 : edge === 1 ? w : r(0, w);
      let y = edge === 2 ? 0 : edge === 3 ? h : r(0, h);
      let a = Math.atan2(h / 2 - y, w / 2 - x) + r(-0.6, 0.6);
      let len = r(20, 70);
      g.lineWidth = r(0.6, 1.6);
      for (let k = 0; k < 5; k++) {
        const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke();
        const side = a + (r() < 0.5 ? 0.9 : -0.9);
        g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 + Math.cos(side) * len * 0.4, y2 + Math.sin(side) * len * 0.4); g.stroke();
        x = x2; y = y2; a += r(-0.4, 0.4); len *= 0.75;
      }
    }
    return c;
  }

  const fog = Array.from({ length: 6 }, () => ({ x: Math.random(), y: rand(0.5, 0.7), s: rand(0.6, 1.1), v: rand(0.004, 0.012) * (Math.random() < 0.5 ? 1 : -1), a: rand(0.1, 0.2) }));

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.25 : 1.5);
    w = innerWidth; h = innerHeight;
    canvas.width = Math.ceil(w * dpr); canvas.height = Math.ceil(h * dpr);
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    f = Math.min(h * 0.9, w * 0.95);
    sky = makeSky();
    pano = makePano();
    moon = makeMoon();
    haze = makeHaze();
    frost = makeFrost();
  }
  resize();
  let resizeTimer = 0;
  const onResize = () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 150); };
  addEventListener('resize', onResize);

  function drawHaze(y) {
    const a = haze.height * 0.22, b = haze.height * 0.56; // the coloured rows
    ctx.globalAlpha = 0.17 * (1 - state.cold * 0.4);
    ctx.drawImage(haze, 0, a, haze.width, b - a, -40, y + a, w + 80, b - a);
  }

  // ---- projection: world (x, z, height) → screen
  let cosA = 1, sinA = 0, horizon = 0;
  function project(x, z, y = 0) {
    const dx = x - state.camX, dz = z - state.camZ;
    const rz = dx * sinA + dz * cosA;
    if (rz < NEAR) return null;
    const rx = dx * cosA - dz * sinA;
    const k = f / rz;
    return { sx: w / 2 + rx * k, sy: horizon + (EYE - y) * k, k, rz };
  }

  // ---- dementors: hooded, ragged shapes that drift and reach
  function drawDementor(x, y, s, alpha, t, p) {
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = alpha * 0.22;
    ctx.drawImage(fogSprite, x - s * 1.8, y - s * 1.6, s * 3.6, s * 3.2);
    ctx.globalCompositeOperation = 'source-over';
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.globalAlpha = alpha;
    const sway = Math.sin(t * 0.9 + p) * 0.08;
    ctx.rotate(sway * 0.3);
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.bezierCurveTo(0.35, -1, 0.5, -0.7, 0.48, -0.45);
    ctx.bezierCurveTo(0.7, -0.2, 0.75 + sway, 0.4, 0.72 + sway, 0.9);
    for (let i = 0; i <= 10; i++) {
      const u = 0.72 - (i / 10) * 1.44;
      ctx.lineTo(u + sway, 0.9 + (i % 2 ? 0.25 : 0) + Math.sin(t * 3 + i + p) * 0.08);
    }
    ctx.bezierCurveTo(-0.75 + sway, 0.4, -0.7, -0.2, -0.48, -0.45);
    ctx.bezierCurveTo(-0.5, -0.7, -0.35, -1, 0, -1);
    const grad = ctx.createLinearGradient(0, -1, 0, 1.2);
    grad.addColorStop(0, '#05070d');
    grad.addColorStop(1, 'rgba(5,7,13,0)');
    ctx.fillStyle = grad;
    ctx.fill();
    const rim = ctx.createLinearGradient(0, -1, 0, 1);
    rim.addColorStop(0, 'rgba(185,210,245,.7)');
    rim.addColorStop(1, 'rgba(185,210,245,0)');
    ctx.strokeStyle = rim;
    ctx.lineWidth = 0.035;
    ctx.stroke();
    ctx.fillStyle = '#000';
    ctx.beginPath(); ctx.ellipse(0, -0.62, 0.2, 0.26, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(120,130,150,.55)';
    ctx.lineWidth = 0.03; ctx.lineCap = 'round';
    const hx = 0.55 + sway, hy = -0.05;
    ctx.beginPath(); ctx.moveTo(0.4, -0.25); ctx.quadraticCurveTo(0.5, -0.1, hx, hy); ctx.stroke();
    for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + 0.1, hy + k * 0.06 + 0.04); ctx.stroke(); }
    ctx.restore();
  }
  // A dementor's place in the world: a distance along the path and a step to the side.
  function dementorPos(d) {
    const p = at(d.s);
    return { x: p.x + Math.cos(p.a) * d.lat, z: p.z - Math.sin(p.a) * d.lat };
  }

  // ---- the Patronus: points sampled from the animal's emoji
  function shapeOf(emoji, size) {
    const probe = document.createElement('canvas');
    probe.width = probe.height = 200;
    const g = probe.getContext('2d', { willReadFrequently: true });
    g.font = '170px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(emoji, 100, 108);
    const data = g.getImageData(0, 0, 200, 200).data;
    let pts = [];
    for (let y = 0; y < 200; y += 3) for (let x = 0; x < 200; x += 3) if (data[(y * 200 + x) * 4 + 3] > 110) pts.push([(x - 100) / 200 * size, (y - 100) / 200 * size]);
    const cap = w < 700 ? 600 : 1000;
    if (pts.length > cap) pts = pts.sort(() => Math.random() - 0.5).slice(0, cap);
    return pts;
  }

  let last = 0, raf = 0, time = 0;
  const drawList = [];
  function frame(now) {
    const dt = Math.min(0.1, (now - (last || now)) / 1000);
    last = now; time += dt;
    const S = state;

    // Walk: ease toward the target distance; creep on slowly between answers.
    if (S.creep && !reduceMotion) S.sTarget += dt * 0.32;
    const prevS = S.s;
    S.s = reduceMotion ? S.sTarget : lerp(S.s, S.sTarget, 1 - Math.pow(0.42, dt));
    const speed = (S.s - prevS) / Math.max(dt, 0.001);
    extendPath(Math.ceil(S.s) + FAR + 20);
    // Forget what is behind.
    if (objects.length && objects[0].i < S.s - 3) {
      let n = 0;
      while (n < objects.length && objects[n].i < S.s - 3) n++;
      objects.splice(0, n);
    }

    // Camera: on the path, looking a few steps ahead, plus a little look-around.
    const cam = at(S.s);
    const ahead = at(S.s + 5);
    const lookA = Math.atan2(ahead.x - cam.x, ahead.z - cam.z);
    S.px = lerp(S.px, S.tx, 0.05); S.py = lerp(S.py, S.ty, 0.05);
    const prevA = S.camA;
    S.camA = lerp(S.camA, lookA + S.px * 0.1, reduceMotion ? 1 : 1 - Math.pow(0.2, dt));
    S.roll = lerp(S.roll, reduceMotion ? 0 : clamp(-(S.camA - prevA) / Math.max(dt, 0.001) * 0.12, -0.045, 0.045), 0.08);
    S.camX = cam.x; S.camZ = cam.z;
    cosA = Math.cos(S.camA); sinA = Math.sin(S.camA);
    S.stride += speed * dt * 1.7;
    const bob = reduceMotion ? 0 : Math.sin(S.stride * Math.PI) * Math.min(1, speed / 3) * h * 0.007;
    horizon = h * 0.5 + bob - S.py * h * 0.03;
    S.cold = lerp(S.cold, S.coldTarget, 1 - Math.pow(0.4, dt));
    S.light = Math.max(0, S.light - dt * 0.05);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.drawImage(sky, 0, 0, w, h);
    // Lean into the bends.
    ctx.translate(w / 2, h / 2); ctx.rotate(S.roll); ctx.translate(-w / 2, -h / 2);

    // Moon and the far treeline turn with the camera.
    const mAz = ((MOON_AZ - S.camA + Math.PI) % TAU + TAU) % TAU - Math.PI;
    if (Math.abs(mAz) < 1.2) {
      const mx = w / 2 + Math.tan(mAz) * f, my = horizon - h * 0.3;
      ctx.drawImage(moon, mx - moon.width / 2, my - moon.height / 2);
    }
    const pw = pano.width;
    const off = (((w / 2 - S.camA * f) % pw) + pw) % pw;
    const py = horizon - pano.height + 12;
    ctx.drawImage(pano, off - pw, py);
    ctx.drawImage(pano, off, py);
    if (off + pw < w + 20) ctx.drawImage(pano, off + pw, py);

    // The ground, and the pale path winding away between the trees.
    const ground = ctx.createLinearGradient(0, horizon, 0, h + 40);
    ground.addColorStop(0, '#142145');
    ground.addColorStop(0.05, '#0a1229');
    ground.addColorStop(0.4, '#05091a');
    ground.addColorStop(1, '#010205');
    ctx.fillStyle = ground;
    ctx.fillRect(-40, horizon, w + 80, h - horizon + 60);
    const L = [], R = [];
    for (let k = 0.6; k < 40; k += 1) {
      const p = at(S.s + k);
      const rx = Math.cos(p.a), rz = -Math.sin(p.a);
      const a = project(p.x - rx * 0.95, p.z - rz * 0.95), b = project(p.x + rx * 0.95, p.z + rz * 0.95);
      if (a && b) { L.push(a); R.push(b); }
    }
    if (L.length > 1) {
      const trail = ctx.createLinearGradient(0, horizon, 0, h);
      trail.addColorStop(0, 'rgba(140,165,220,.1)');
      trail.addColorStop(1, 'rgba(140,165,220,.24)');
      ctx.fillStyle = trail;
      ctx.beginPath();
      L.forEach((p, k) => (k ? ctx.lineTo(p.sx, p.sy) : ctx.moveTo(p.sx, p.sy)));
      for (let k = R.length - 1; k >= 0; k--) ctx.lineTo(R[k].sx, R[k].sy);
      ctx.closePath();
      ctx.fill();
    }

    // Everything standing in the forest, far to near, with mist between depths.
    drawList.length = 0;
    for (const o of objects) {
      if (o.kind === 'tree') {
        const p = project(o.x, o.z);
        if (!p || p.rz > FAR) continue;
        const sw = TREE_W * p.k * o.s;
        if (p.sx + sw / 2 < -20 || p.sx - sw / 2 > w + 20) continue;
        drawList.push({ o, p, z: p.rz });
      } else {
        const p = project(o.x + Math.sin(time * 0.4 + o.p) * 0.3, o.z, o.y + Math.sin(time * 0.7 + o.p) * 0.25);
        if (!p || p.rz > 40) continue;
        drawList.push({ o, p, z: p.rz });
      }
    }
    for (const d of S.dementors) {
      const pos = dementorPos(d);
      const p = project(pos.x, pos.z, d.y);
      if (p) drawList.push({ o: d, p, z: p.rz });
    }
    drawList.sort((a, b) => b.z - a.z);
    const bands = [42, 26, 15, 8];
    let band = 0;
    const hazeY = horizon - haze.height * 0.36;
    const wispAlpha = 1 - S.cold * 0.85;
    for (const { o, p, z } of drawList) {
      while (band < bands.length && z < bands[band]) {
        drawHaze(hazeY);
        band++;
      }
      if (o.kind === 'tree') {
        const u = p.k * o.s;
        const th = TRUNK_H * u, tw = TRUNK_W * u, cw = TREE_W * u, ch = (TREE_H - TRUNK_H) * u;
        ctx.globalAlpha = clamp((z - NEAR) / 1.2, 0, 1);
        if (o.flip) { ctx.save(); ctx.translate(p.sx, 0); ctx.scale(-1, 1); }
        const x = o.flip ? 0 : p.sx;
        ctx.drawImage(o.sprite.trunk, x - tw / 2, p.sy - th, tw, th);
        // The crown, only where it is on screen.
        const top = p.sy - th - ch;
        if (p.sy - th > 0) {
          const vis = Math.max(0, -top) / ch; // share of the crown above the view
          const sy0 = vis * o.sprite.crown.height;
          ctx.drawImage(o.sprite.crown, 0, sy0, o.sprite.crown.width, o.sprite.crown.height - sy0, x - cw / 2, top + vis * ch, cw, ch * (1 - vis));
        }
        if (o.flip) ctx.restore();
      } else if (o.kind === 'wisp') {
        const s = 0.5 * o.size * p.k;
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = wispAlpha * (0.5 + 0.5 * Math.sin(time * 3 + o.p * 10)) * clamp((40 - z) / 10, 0, 1);
        ctx.drawImage(wispSprite, p.sx - s / 2, p.sy - s / 2, s, s);
        ctx.globalCompositeOperation = 'source-over';
      } else {
        drawDementor(p.sx, p.sy, o.size * p.k, o.a * clamp((60 - z) / 15, 0, 1), time, o.p);
      }
    }
    while (band < bands.length) { drawHaze(hazeY); band++; }

    // Ground mist drifting across the path.
    ctx.globalCompositeOperation = 'lighter';
    for (const m of fog) {
      if (!reduceMotion) m.x += m.v * dt;
      if (m.x > 1.3) m.x = -0.3; if (m.x < -0.3) m.x = 1.3;
      const s = m.s * Math.max(w, h) * 0.7;
      ctx.globalAlpha = m.a * (1 - S.cold * 0.3);
      ctx.drawImage(fogSprite, m.x * w - s / 2 - S.px * 30, horizon + (m.y - 0.5) * h * 0.6, s, s * 0.4);
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Cold: the world darkens and ices over.
    if (S.cold > 0.01) {
      ctx.globalAlpha = S.cold * 0.55;
      ctx.fillStyle = '#02060f';
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = Math.min(1, S.cold * 1.3);
      ctx.drawImage(frost, 0, 0, w, h);
      ctx.globalAlpha = 1;
    }

    updateDementors(dt);
    drawCast(dt);
    drawPatronus(dt);

    if (S.flash > 0) {
      S.flash = Math.max(0, S.flash - dt * 0.7);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = S.flash * 0.8;
      ctx.fillStyle = '#cfe6ff';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
    }
    raf = requestAnimationFrame(frame);
  }

  function updateDementors(dt) {
    const S = state;
    for (const d of S.dementors) {
      if (d.mode === 'flee') {
        d.s += dt * 9; d.y += dt * 1.4; d.lat += d.fx * dt * 3; d.a = Math.max(0, d.a - dt * 0.55);
      } else if (d.mode === 'approach') {
        d.s = lerp(d.s, S.s + d.stop, 1 - Math.pow(0.35, dt));
        d.lat = lerp(d.lat, d.tl, 1 - Math.pow(0.4, dt)) + Math.sin(time * 0.6 + d.p) * 0.002;
        d.y = lerp(d.y, 2.1, 1 - Math.pow(0.5, dt));
        d.a = Math.min(1, d.a + dt * 0.7);
      } else {
        // Lurking: always some way ahead, drifting between the trees.
        d.s = Math.max(d.s, S.s + 15);
        d.lat += Math.sin(time * 0.3 + d.p) * dt * 0.4;
        d.a = Math.min(d.maxA, d.a + dt * 0.2);
      }
    }
    S.dementors = S.dementors.filter((d) => d.a > 0.01 || d.mode !== 'flee');
  }

  // ---- casting
  function drawCast(dt) {
    const c = state.cast;
    const stream = state.stream;
    if (c) {
      if (c.holding) c.charge = Math.min(1, c.charge + dt * 0.07);
      else c.charge = Math.max(0, c.charge - dt * 0.22);
    }
    ctx.globalCompositeOperation = 'lighter';
    for (let i = stream.length - 1; i >= 0; i--) {
      const p = stream[i];
      p.age += dt;
      if (p.age > p.life) { stream.splice(i, 1); continue; }
      p.vx *= 1 - dt * 1.8; p.vy = p.vy * (1 - dt * 1.8) - 20 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      const k = 1 - p.age / p.life;
      ctx.globalAlpha = k;
      const s = p.s * (0.6 + k);
      ctx.drawImage(silver, p.x - s / 2, p.y - s / 2, s, s);
    }
    if (c && (c.holding || c.charge > 0.01)) {
      const r = 10 + c.charge * 40;
      ctx.globalAlpha = 0.6 + c.charge * 0.4;
      ctx.drawImage(silver, c.x - r * 1.5, c.y - r * 1.5, r * 3, r * 3);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 0.8;
      ctx.strokeStyle = '#dff0ff';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(c.x, c.y, 34, -Math.PI / 2, -Math.PI / 2 + c.charge * TAU); ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
  }

  function emit(x, y, vx, vy, n) {
    if (state.stream.length > 900) return;
    for (let i = 0; i < n; i++) state.stream.push({ x, y, vx: vx * 0.4 + rand(-60, 60), vy: vy * 0.4 + rand(-60, 60), age: 0, life: rand(0.6, 1.4), s: rand(8, 22) });
  }

  // Gather (0–2s); charge away down the path into the trees and wheel back
  // (2.4–6.4s); then settle above the result.
  function drawPatronus(dt) {
    const P = state.patronus;
    if (!P) return;
    // Timed by the clock, so a slow device still finishes on time.
    P.t = (performance.now() - P.t0) / 1000;
    const t = P.t;
    let ox = w / 2, oy = h * 0.45, scale = 1, bob = 0, glow = 1;
    if (t > 2.4 && t < 6.4 && !reduceMotion) {
      const u = (t - 2.4) / 4;
      const depth = Math.sin(u * Math.PI); // 0 → far away → back
      ox = w / 2 + Math.sin(u * TAU) * w * 0.22;
      oy = lerp(h * 0.45, horizon - h * 0.02, depth * 0.85);
      scale = lerp(1, 0.22, depth);
      bob = -Math.abs(Math.sin(t * 7)) * 14 * scale;
      glow = 1 - depth * 0.4;
    } else if (t >= 6.4 || reduceMotion) {
      const k = reduceMotion ? 1 : Math.min(1, (t - 6.4) / 1.2);
      oy = lerp(h * 0.45, h * 0.34, k);
      scale = lerp(1, 0.78, k);
    }
    // Its light on the forest.
    ctx.globalCompositeOperation = 'lighter';
    const L = Math.max(w, h) * 0.9 * scale + 200;
    ctx.globalAlpha = (t < 2 ? t / 2 : 1) * 0.22 * glow;
    ctx.drawImage(silver, ox - L / 2, oy - L / 2, L, L);
    const follow = 1 - Math.pow(t < 2 ? 0.25 : 0.0005, dt);
    for (const p of P.parts) {
      const tx = ox + p.tx * scale, ty = oy + p.ty * scale + bob;
      const k = reduceMotion ? 1 : t < 2 ? follow * p.d : follow;
      p.x = lerp(p.x, tx, Math.min(1, k));
      p.y = lerp(p.y, ty, Math.min(1, k));
      ctx.globalAlpha = (0.45 + 0.4 * Math.sin(t * 4 + p.ph) ** 2) * glow;
      const s = p.s * (0.5 + scale * 0.5);
      ctx.drawImage(silver, p.x - s / 2 + Math.sin(t * 2 + p.ph), p.y - s / 2 + Math.cos(t * 1.6 + p.ph), s, s);
    }
    if (t > 2 && t < 6.8 && Math.random() < 0.9) {
      const p = P.parts[(Math.random() * P.parts.length) | 0];
      state.stream.push({ x: p.x, y: p.y, vx: rand(-30, 30), vy: rand(-10, 40), age: 0, life: rand(0.8, 1.6), s: rand(6, 14) * scale });
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
  }

  raf = requestAnimationFrame(frame);

  return {
    walk(steps = 1) { state.sTarget += steps * 11; state.creep = true; },
    setCold(v) { state.coldTarget = v; },
    pointer(x, y) { state.tx = x / w * 2 - 1; state.ty = y / h * 2 - 1; },
    // Shapes far ahead among the trees.
    lurk(n) {
      while (state.dementors.filter((d) => d.mode === 'lurk').length < n) {
        state.dementors.push({ mode: 'lurk', s: state.s + rand(18, 28), lat: (Math.random() < 0.5 ? -1 : 1) * rand(2.5, 7), y: rand(2.2, 2.8), size: 1.8, a: 0, maxA: 0.9, p: rand(0, TAU) });
      }
    },
    // The walk stops; they come out of the trees toward the visitor.
    approach() {
      state.creep = false;
      state.sTarget = state.s + 1.5;
      const n = w < 700 ? 3 : 4;
      state.dementors.forEach((d) => { d.mode = 'flee'; d.fx = d.lat < 0 ? -1 : 1; d.a *= 0.5; });
      for (let i = 0; i < n; i++) {
        const side = n === 1 ? 0 : i / (n - 1) - 0.5;
        state.dementors.push({ mode: 'approach', s: state.s + rand(16, 22), lat: side * 9, y: 2.8, size: 1.9, a: 0, tl: side * (w < 700 ? 3 : 6.4), stop: rand(3.6, 4.6), p: rand(0, TAU) });
      }
    },
    startCast() { state.cast = { x: w / 2, y: h * 0.7, holding: false, charge: 0 }; },
    castState() { return state.cast; },
    hold(x, y) { const c = state.cast; if (!c) return; c.holding = true; c.x = x; c.y = y; },
    move(x, y) {
      const c = state.cast; if (!c) return;
      const dx = x - c.x, dy = y - c.y;
      c.x = x; c.y = y;
      if (!c.holding) return;
      const dist = Math.hypot(dx, dy);
      c.charge = Math.min(1, c.charge + dist / 1600);
      emit(x, y, dx * 30, dy * 30, Math.min(8, 1 + (dist / 6) | 0));
    },
    release() { if (state.cast) state.cast.holding = false; },
    // The spell succeeds: a flash, the Patronus forms, the dementors flee.
    cast(emoji) {
      const c = state.cast || { x: w / 2, y: h * 0.7 };
      state.cast = null;
      state.flash = reduceMotion ? 0 : 1;
      state.coldTarget = 0;
      if (reduceMotion) state.cold = 0;
      state.dementors.forEach((d) => { d.mode = 'flee'; d.fx = d.lat < 0 ? -1 : 1; });
      const size = Math.min(w * 0.62, h * 0.55, 560);
      state.patronus = {
        t: 0, t0: performance.now(),
        parts: shapeOf(emoji, size).map(([tx, ty]) => ({ tx, ty, x: c.x + rand(-20, 20), y: c.y + rand(-20, 20), d: rand(0.35, 1), ph: rand(0, TAU), s: rand(7, 15) })),
      };
      if (!reduceMotion) for (let i = 0; i < 120; i++) state.stream.push({ x: c.x, y: c.y, vx: rand(-500, 500), vy: rand(-500, 300), age: 0, life: rand(0.6, 1.4), s: rand(10, 26) });
    },
    get settled() { return !!state.patronus && (reduceMotion || state.patronus.t > 7.2); },
    destroy() { cancelAnimationFrame(raf); removeEventListener('resize', onResize); },
  };
}

/* ------------------------------------------------------------- the story */
const WHISPERS = {
  2: ['The path narrows. The trees lean closer.'],
  4: ['The lights are fading.', 'It is getting colder.'],
  6: ['Something moves between the trees.'],
};

export async function runForest({ quiz, score, music, musicOn, onMusicToggle, onResult, resultHTML, onAction, onClose }) {
  let scene;
  const exp = createExperience({
    title: quiz.title, kind: 'forest', music, musicOn, onMusicToggle,
    onClose: () => { scene?.destroy(); music.drone(false); onClose?.(); },
  });
  scene = createForest(exp.canvas);

  // Parallax and casting follow the pointer anywhere on the screen.
  const pos = (e) => [e.clientX, e.clientY];
  exp.el.addEventListener('pointermove', (e) => { const [x, y] = pos(e); scene.pointer(x, y); scene.move(x, y); });

  try {
    await exp.say(['Close your eyes.', 'Think of the happiest memory you have.', 'Hold on to it. Now walk.'], { button: 'Enter the forest', hold: 1800 });
    music.setTheme('forest');
    if (exp.sound) music.start();
    scene.walk();

    const answers = [];
    const total = quiz.questions.length;
    for (let i = 0; i < total; i++) {
      exp.setProgress(`${i + 1} / ${total}`);
      if (WHISPERS[i]) await exp.say(WHISPERS[i], { hold: 1500, cls: 'exp__line--whisper' });
      scene.setCold(Math.max(0, (i - 1) / total) * 0.85);
      if (i >= 5) scene.lurk(i - 4);
      const q = quiz.questions[i];
      const order = q.options.map((_, n) => n).sort(() => Math.random() - 0.5);
      const pick = await exp.ask(q.q, order.map((n) => q.options[n].text));
      answers.push(order[pick]);
      scene.walk();
    }
    exp.setProgress('');
    const result = score(answers);
    onResult(result);

    // The dementors come.
    music.fadeOut(2.5);
    if (exp.sound) music.drone(true);
    scene.setCold(1);
    scene.approach();
    await exp.say(['It is so cold.', 'They are here.'], { hold: 1500, cls: 'exp__line--whisper' });

    // The cast: hold and move until the memory is strong enough.
    scene.startCast();
    exp.el.classList.add('is-casting');
    await exp.hint(matchMedia('(pointer: coarse)').matches
      ? 'Touch and hold. Move your wand, and think of your memory.'
      : 'Hold down the mouse button. Move your wand, and think of your memory.');
    await new Promise((resolve) => {
      let said = 0;
      const down = (e) => { if (e.target.closest('.exp__bar')) return; e.preventDefault(); const [x, y] = pos(e); scene.hold(x, y); };
      const up = () => scene.release();
      // Keyboard: hold Space or Enter; the wand circles by itself.
      let spin = 0, spinning = 0;
      const keyDown = (e) => {
        if ((e.key === ' ' || e.key === 'Enter') && !e.repeat && !spinning) {
          e.preventDefault();
          const c = scene.castState();
          scene.hold(c.x, c.y);
          spinning = setInterval(() => { spin += 0.35; scene.move(innerWidth / 2 + Math.cos(spin) * 120, innerHeight * 0.62 + Math.sin(spin) * 70); }, 30);
        }
      };
      const keyUp = (e) => { if (e.key === ' ' || e.key === 'Enter') { clearInterval(spinning); spinning = 0; scene.release(); } };
      exp.el.addEventListener('pointerdown', down);
      addEventListener('pointerup', up);
      addEventListener('pointercancel', up);
      exp.el.addEventListener('keydown', keyDown);
      exp.el.addEventListener('keyup', keyUp);
      exp.el.tabIndex = -1;
      exp.el.focus({ preventScroll: true });
      const cleanup = () => {
        clearInterval(check); clearInterval(spinning);
        exp.el.removeEventListener('pointerdown', down);
        removeEventListener('pointerup', up);
        removeEventListener('pointercancel', up);
        exp.el.removeEventListener('keydown', keyDown);
        exp.el.removeEventListener('keyup', keyUp);
      };
      const check = setInterval(() => {
        if (exp.closed) { cleanup(); resolve(); return; }
        const c = scene.castState();
        if (!c) return;
        const words = c.charge > 0.75 ? 3 : c.charge > 0.45 ? 2 : c.charge > 0.15 ? 1 : 0;
        if (words !== said) {
          said = words;
          exp.hint(['Hold on to the memory…', 'Expecto…', 'Expecto Patronum…', 'EXPECTO PATRONUM!'][words]).catch(() => {});
        }
        if (c.charge >= 1 || (reduceMotion && c.holding)) {
          cleanup();
          resolve();
        }
      }, 60);
    });
    if (exp.closed) return;
    exp.el.classList.remove('is-casting');
    music.drone(false);
    music.swell();
    setTimeout(() => music.chime(), 700);
    scene.cast(result.emoji);
    await exp.hint('');
    await wait(2000);
    for (let n = 0; n < 100 && !scene.settled; n++) await wait(100);
    await exp.showResult(resultHTML(result));
    exp.el.classList.add('is-result');
    exp.stage.addEventListener('click', (e) => {
      const b = e.target.closest('[data-action]');
      if (b) onAction(b.dataset.action, exp);
    });
  } catch (err) {
    if (!exp.closed) throw err; // closing mid-way is not an error
  }
  return exp;
}
