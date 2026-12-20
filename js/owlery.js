// The Familiar ceremony: the Owlery. The visitor climbs the tower's spiral
// stair at night, past arched windows full of moonlight and perches where
// owls blink in the dark, feathers drifting down. At the top, under the open
// sky, they call, and their companion comes to them.
import { createExperience, askAll, showResult, tapAnywhere, wait, reduceMotion } from './experience.js';
import { FAMILIARS } from './sorting-data.js';

const TAU = Math.PI * 2;
const rand = (a, b) => a + Math.random() * (b - a);
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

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
// The companion, drawn once lit and once as a silhouette.
function animalSprites(emoji) {
  const size = 256;
  const lit = document.createElement('canvas');
  lit.width = lit.height = size;
  const g = lit.getContext('2d');
  g.font = `${size * 0.8}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(emoji, size / 2, size * 0.54);
  const dark = document.createElement('canvas');
  dark.width = dark.height = size;
  const d = dark.getContext('2d');
  d.drawImage(lit, 0, 0);
  d.globalCompositeOperation = 'source-in';
  d.fillStyle = '#05060c';
  d.fillRect(0, 0, size, size);
  return { lit, dark };
}

function createOwlery(canvas) {
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, dpr = 1;
  let tower, towerW = 0, towerH = 0, eyes = [], windows = [];
  const moonGlow = glowSprite('rgba(235,240,255,1)', 'rgba(170,190,240,.4)', 256);
  const eyeGlow = glowSprite('rgba(255,230,150,1)', 'rgba(255,170,40,.7)', 24);
  const ring = glowSprite('rgba(255,255,255,.0)', 'rgba(210,225,255,.5)', 128);
  const warm = glowSprite('rgba(255,220,160,.8)', 'rgba(255,170,80,.3)', 256);

  const state = {
    climb: 0, climbTarget: 0, px: 0, py: 0, tx: 0, ty: 0,
    feathers: [], ripples: [],
    animal: null, // { kind, sprites, t, lit }
    top: 0, // 0–1: how far the view has come out under the open sky
  };

  // The tower's inside wall, unrolled: stone, arched windows, perches with owls.
  function makeTower() {
    towerW = Math.ceil(Math.max(w * 1.6, 900)); towerH = Math.ceil(h * 3.2);
    const c = document.createElement('canvas');
    c.width = towerW; c.height = towerH;
    const g = c.getContext('2d');
    const r = seeded(9);
    g.fillStyle = '#1c1c26';
    g.fillRect(0, 0, towerW, towerH);
    // Stone courses.
    const bh = Math.max(26, h * 0.045);
    for (let y = 0, row = 0; y < towerH; y += bh, row++) {
      for (let x = (row % 2) * -bh; x < towerW; x += bh * r(1.6, 2.4)) {
        const l = r(26, 40);
        g.fillStyle = `rgb(${l},${l},${l + 10})`;
        g.fillRect(x + 2, y + 2, bh * 2.2 - 4, bh - 4);
      }
    }
    windows = [];
    eyes = [];
    const ww = Math.max(70, w * 0.09), wh = ww * 2.1;
    for (let i = 0; i < 9; i++) {
      const x = ((i * 0.37 + 0.1) % 1) * (towerW - ww * 2) + ww;
      const y = towerH * (0.88 - i * 0.095);
      windows.push({ x, y, w: ww, h: wh });
      // Arched opening onto the night.
      g.fillStyle = '#0b1636';
      g.beginPath();
      g.moveTo(x - ww / 2, y + wh / 2); g.lineTo(x - ww / 2, y - wh / 2 + ww / 2);
      g.arc(x, y - wh / 2 + ww / 2, ww / 2, Math.PI, 0);
      g.lineTo(x + ww / 2, y + wh / 2); g.closePath(); g.fill();
      for (let s = 0; s < 14; s++) { g.fillStyle = `rgba(255,255,255,${r(0.3, 0.9)})`; g.fillRect(x + r(-ww * 0.4, ww * 0.4), y + r(-wh * 0.4, wh * 0.4), 1.4, 1.4); }
      g.strokeStyle = '#2b2b38'; g.lineWidth = 6; g.stroke();
      g.fillStyle = '#2f2f3c'; g.fillRect(x - ww / 2 - 8, y + wh / 2, ww + 16, 8);
    }
    // Perches: beams across the wall, with owls sitting on them.
    for (let i = 0; i < 16; i++) {
      const y = towerH * r(0.12, 0.97);
      const x0 = r(-100, towerW * 0.8), len = r(180, 420);
      g.fillStyle = '#2a1c12';
      g.fillRect(x0, y, len, 10);
      g.fillStyle = 'rgba(200,170,90,.25)';
      for (let k = 0; k < len; k += 6) g.fillRect(x0 + k, y - r(0, 4), 4, 2); // straw
      for (let x = x0 + r(20, 60); x < x0 + len - 30; x += r(50, 120)) {
        if (r() < 0.25) continue;
        const s = r(0.8, 1.2) * Math.max(22, h * 0.03);
        g.fillStyle = '#0b0b12';
        g.beginPath(); g.ellipse(x, y - s * 1.1, s * 0.75, s * 1.1, 0, 0, TAU); g.fill();
        g.beginPath(); g.ellipse(x, y - s * 2.2, s * 0.6, s * 0.55, 0, 0, TAU); g.fill();
        g.beginPath(); g.moveTo(x - s * 0.55, y - s * 2.5); g.lineTo(x - s * 0.4, y - s * 3); g.lineTo(x - s * 0.2, y - s * 2.6); g.fill();
        g.beginPath(); g.moveTo(x + s * 0.55, y - s * 2.5); g.lineTo(x + s * 0.4, y - s * 3); g.lineTo(x + s * 0.2, y - s * 2.6); g.fill();
        eyes.push({ x, y: y - s * 2.25, s, blink: r(0, 6), look: 0 });
      }
    }
    // The top of the tower opens onto the sky: a great window with the moon.
    const topH = h * 1.05;
    const sky = g.createLinearGradient(0, 0, 0, topH);
    sky.addColorStop(0, '#050a1e'); sky.addColorStop(1, '#14204a');
    g.fillStyle = sky;
    const gw = Math.min(w * 0.7, 700), gx = towerW / 2;
    g.beginPath();
    g.moveTo(gx - gw / 2, topH); g.lineTo(gx - gw / 2, gw / 2 + 40);
    g.arc(gx, gw / 2 + 40, gw / 2, Math.PI, 0);
    g.lineTo(gx + gw / 2, topH); g.closePath(); g.fill();
    for (let s = 0; s < 120; s++) { g.fillStyle = `rgba(255,255,255,${r(0.2, 0.9)})`; g.fillRect(gx + r(-gw / 2, gw / 2), r(40, topH), r(0.8, 1.8), r(0.8, 1.8)); }
    g.strokeStyle = '#2b2b38'; g.lineWidth = 14; g.stroke();
    return c;
  }

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.25 : 1.5);
    w = innerWidth; h = innerHeight;
    canvas.width = Math.ceil(w * dpr); canvas.height = Math.ceil(h * dpr);
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    tower = makeTower();
  }
  resize();
  let resizeTimer = 0;
  const onResize = () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 150); };
  addEventListener('resize', onResize);

  function feather(x, y) {
    return { x, y, vx: rand(-10, 10), vy: rand(18, 40), r: rand(0, TAU), vr: rand(-1, 1), s: rand(10, 20), p: rand(0, TAU) };
  }
  for (let i = 0; i < 18; i++) state.feathers.push(feather(rand(0, 1), rand(0, 1)));

  let last = 0, raf = 0, time = 0;
  function frame(now) {
    const dt = Math.min(0.1, (now - (last || now)) / 1000);
    last = now; time += dt;
    const S = state;
    S.climb = reduceMotion ? S.climbTarget : lerp(S.climb, S.climbTarget, 1 - Math.pow(0.4, dt));
    S.px = lerp(S.px, S.tx, 0.05); S.py = lerp(S.py, S.ty, 0.05);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#05060c';
    ctx.fillRect(0, 0, w, h);

    // Up the tower, turning with the spiral stair.
    const viewY = (towerH - h) * (1 - S.climb) - S.py * 20;
    // Round the spiral, ending face to face with the great window at the top.
    const viewX = ((lerp(0, towerW / 2 - w / 2, S.climb) + Math.sin(S.climb * Math.PI) * towerW * 0.6 + S.px * 30) % towerW + towerW) % towerW;
    const x0 = -viewX;
    ctx.drawImage(tower, x0, -viewY);
    if (x0 + towerW < w) ctx.drawImage(tower, x0 + towerW, -viewY);

    // Moonlight through the windows: shafts slanting down across the wall.
    ctx.globalCompositeOperation = 'lighter';
    for (const win of windows) {
      for (const dx of [0, towerW]) {
        const x = win.x + x0 + dx, y = win.y - viewY;
        if (x < -win.w * 4 || x > w + win.w || y < -win.h * 2 || y > h + win.h) continue;
        const shaft = ctx.createLinearGradient(x, y, x + win.w * 2.5, y + win.h * 2.2);
        shaft.addColorStop(0, 'rgba(170,190,240,.16)');
        shaft.addColorStop(1, 'rgba(170,190,240,0)');
        ctx.fillStyle = shaft;
        ctx.beginPath();
        ctx.moveTo(x - win.w / 2, y - win.h / 3); ctx.lineTo(x + win.w / 2, y - win.h / 2);
        ctx.lineTo(x + win.w * 3, y + win.h * 2.2); ctx.lineTo(x + win.w * 1.2, y + win.h * 2.4);
        ctx.closePath(); ctx.fill();
      }
    }
    // The moon, in the great window at the top.
    const moonX = towerW / 2 + x0, moonY = Math.min(w * 0.7, 700) * 0.42 - viewY;
    if (moonY > -200) {
      const mg = Math.min(w, h) * 0.55;
      ctx.globalAlpha = 0.8;
      ctx.drawImage(moonGlow, moonX - mg / 2, moonY - mg / 2, mg, mg);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#eef2ff';
      ctx.beginPath(); ctx.arc(moonX, moonY, Math.min(w, h) * 0.05, 0, TAU); ctx.fill();
      ctx.globalCompositeOperation = 'lighter';
    }
    // Owls' eyes, glinting and blinking.
    for (const e of eyes) {
      for (const dx of [0, towerW]) {
        const x = e.x + x0 + dx, y = e.y - viewY;
        if (x < -20 || x > w + 20 || y < -20 || y > h + 20) continue;
        e.blink -= dt;
        if (e.blink < -0.15) e.blink = rand(2, 7);
        if (e.blink < 0) continue;
        const look = Math.sin(time * 0.3 + e.x) * e.s * 0.08;
        const g = e.s * 0.55;
        ctx.globalAlpha = 0.85;
        ctx.drawImage(eyeGlow, x - e.s * 0.28 - g / 2 + look, y - g / 2, g, g);
        ctx.drawImage(eyeGlow, x + e.s * 0.28 - g / 2 + look, y - g / 2, g, g);
      }
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;

    // The spiral stair in front, steps climbing past as the visitor goes up.
    const stepH = h * 0.11;
    const scroll = (S.climb * towerH * 0.9) % stepH;
    for (let i = -1; i < 4; i++) {
      const y = h - (i * stepH) + scroll - stepH * 0.2;
      const x = -w * 0.05 + i * w * 0.07;
      ctx.fillStyle = i % 2 ? '#0d0d14' : '#111119';
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w * 0.32 - i * w * 0.03, y); ctx.lineTo(x + w * 0.3 - i * w * 0.03, y + stepH); ctx.lineTo(-20, y + stepH); ctx.lineTo(-20, y); ctx.fill();
      ctx.fillStyle = 'rgba(170,190,240,.08)';
      ctx.fillRect(x, y, w * 0.32 - i * w * 0.03, 2);
    }
    // The curve of the tower: darker toward the edges.
    const v = ctx.createLinearGradient(0, 0, w, 0);
    v.addColorStop(0, 'rgba(2,2,6,.75)'); v.addColorStop(0.25, 'rgba(2,2,6,0)'); v.addColorStop(0.75, 'rgba(2,2,6,0)'); v.addColorStop(1, 'rgba(2,2,6,.75)');
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, w, h);

    // Feathers drifting down.
    for (const f of S.feathers) {
      if (!reduceMotion) {
        f.p += dt;
        f.x += (f.vx + Math.sin(f.p * 1.3) * 30) * dt / w;
        f.y += f.vy * dt / h;
        f.r += (f.vr + Math.cos(f.p * 1.3) * 0.8) * dt;
        if (f.y > 1.05) Object.assign(f, feather(rand(0, 1), -0.05));
      }
      ctx.save();
      ctx.translate(f.x * w, f.y * h); ctx.rotate(f.r);
      ctx.fillStyle = 'rgba(225,225,235,.55)';
      ctx.beginPath(); ctx.ellipse(0, 0, f.s * 0.2, f.s * 0.55, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(0, -f.s * 0.6); ctx.lineTo(0, f.s * 0.7); ctx.stroke();
      ctx.restore();
    }

    // The call: rings spreading out from where the visitor called.
    ctx.globalCompositeOperation = 'lighter';
    for (let i = S.ripples.length - 1; i >= 0; i--) {
      const r = S.ripples[i];
      r.t += dt;
      if (r.t > 2) { S.ripples.splice(i, 1); continue; }
      const s = r.t * Math.max(w, h) * 0.6;
      ctx.globalAlpha = (1 - r.t / 2) * 0.6;
      ctx.drawImage(ring, r.x - s / 2, r.y - s / 2, s, s);
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;

    drawAnimal(dt);
    raf = requestAnimationFrame(frame);
  }

  // The companion's arrival, different for each kind.
  function drawAnimal(dt) {
    const A = state.animal;
    if (!A) return;
    A.t += dt;
    const t = reduceMotion ? 9 : A.t;
    const size = Math.min(w, h) * 0.34;
    const rest = { x: w / 2, y: h * 0.42 };
    let x = rest.x, y = rest.y, s = 1, rot = 0, squash = 1, alpha = 1, lit = clamp((t - 2) / 1, 0, 1);
    if (A.kind === 'owl') {
      // Out of the moon, wings beating, growing as it comes.
      const k = clamp(t / 2.6, 0, 1), e = 1 - (1 - k) ** 2;
      const moonY = Math.min(w * 0.7, 700) * 0.42 - ((towerH - h) * (1 - state.climb));
      x = lerp(w / 2 + w * 0.05, rest.x, e) + Math.sin(k * Math.PI * 2) * w * 0.08 * (1 - k);
      y = lerp(moonY, rest.y, e);
      s = lerp(0.08, 1, e);
      squash = k < 1 ? 1 + Math.sin(t * 16) * 0.18 : 1;
      rot = Math.sin(t * 3) * 0.15 * (1 - k);
    } else if (A.kind === 'cat') {
      // Two eyes in the dark first, then it pads out into the light.
      alpha = clamp((t - 1) / 1.2, 0, 1);
      x = lerp(w * 0.2, rest.x, clamp((t - 1) / 1.8, 0, 1));
      y = rest.y + Math.abs(Math.sin(t * 5)) * -4 * (t < 2.8 ? 1 : 0);
      if (t < 1.6) {
        const g = size * 0.09;
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = clamp(t / 0.6, 0, 1);
        ctx.drawImage(eyeGlow, w * 0.2 - g * 1.2, rest.y - size * 0.12, g, g);
        ctx.drawImage(eyeGlow, w * 0.2 + g * 0.2, rest.y - size * 0.12, g, g);
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
      }
    } else if (A.kind === 'toad') {
      // Three hops in from the side.
      const k = clamp(t / 2.4, 0, 1);
      const hop = Math.abs(Math.sin(k * Math.PI * 3));
      x = lerp(w * 1.05, rest.x, k);
      y = rest.y - hop * h * 0.12 * (1 - k * 0.5);
      squash = 1 - (1 - hop) * 0.15 * (k < 1 ? 1 : 0);
    } else {
      // A quick scurry along the beam, a pause, a sniff.
      const k = clamp(t / 1.6, 0, 1), e = 1 - (1 - k) ** 3;
      x = lerp(-w * 0.1, rest.x, e) + (k < 1 ? Math.sin(t * 40) * 2 : 0);
      y = rest.y + (k < 1 ? Math.abs(Math.sin(t * 22)) * -6 : Math.sin(t * 6) * 1.5);
      rot = k < 1 ? 0.06 : 0;
    }
    // A beam to land on, and warm light once it is here.
    ctx.fillStyle = '#24170e';
    ctx.fillRect(w * 0.15, rest.y + size * 0.36, w * 0.7, Math.max(10, h * 0.018));
    if (lit > 0) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = lit * 0.5;
      const g = size * 2.6;
      ctx.drawImage(warm, rest.x - g / 2, rest.y - g / 2, g, g);
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx.save();
    ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s * squash);
    ctx.globalAlpha = alpha;
    ctx.drawImage(A.sprites.dark, -size / 2, -size / 2, size, size);
    ctx.globalAlpha = alpha * lit;
    ctx.drawImage(A.sprites.lit, -size / 2, -size / 2, size, size);
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  raf = requestAnimationFrame(frame);

  return {
    // Up the stair: k from 0 (the foot) to 1 (the top, under the sky).
    climbTo(k) { state.climbTarget = clamp(k, 0, 1); },
    get arrived() { return Math.abs(state.climb - state.climbTarget) < 0.01; },
    pointer(x, y) { state.tx = x / w * 2 - 1; state.ty = y / h * 2 - 1; },
    dropFeathers(n = 6) { for (let i = 0; i < n; i++) state.feathers.push(feather(rand(0.2, 0.8), rand(-0.2, 0))); },
    call(x, y) { state.ripples.push({ x, y, t: 0 }, { x, y, t: -0.35 }); },
    arrive(kind) { state.animal = { kind, sprites: animalSprites(FAMILIARS[kind].emoji), t: 0 }; },
    destroy() { cancelAnimationFrame(raf); removeEventListener('resize', onResize); },
  };
}

/* ------------------------------------------------------------- the story */
const ON_THE_STAIR = {
  1: ['Somewhere above, an owl ruffles its feathers.'],
  3: ['A feather drifts down past you.', 'Nearly at the top.'],
};

export async function runOwlery({ quiz, score, music, musicOn, onMusicToggle, onResult, resultHTML, onAction, onClose }) {
  let scene;
  const exp = createExperience({
    title: quiz.title, kind: 'owlery', music, musicOn, onMusicToggle,
    onClose: () => { scene?.destroy(); onClose?.(); },
  });
  scene = createOwlery(exp.canvas);
  exp.el.addEventListener('pointermove', (e) => scene.pointer(e.clientX, e.clientY));

  try {
    await exp.say(['The Owlery sits at the top of the West Tower.', 'Hundreds of owls sleep and stir up there, among straw and moonlight.', 'Climb the stair. Your companion is waiting.'], { button: 'Start climbing', hold: 1700 });
    music.setTheme('owlery');
    if (exp.sound) music.start();
    scene.climbTo(0.08);

    const total = quiz.questions.length;
    const answers = await askAll(exp, quiz, {
      before: async (i) => {
        if (ON_THE_STAIR[i]) { scene.dropFeathers(); await exp.say(ON_THE_STAIR[i], { hold: 1300, cls: 'exp__line--whisper' }); }
      },
      after: (i) => scene.climbTo(0.08 + ((i + 1) / total) * 0.92),
    });
    const result = score(answers);
    onResult(result);

    for (let n = 0; n < 60 && !scene.arrived; n++) await wait(100); // reach the top first
    await exp.say(['At the top, the night air comes in through a great open window.', 'Somewhere out there, your companion is listening.'], { hold: 1500, cls: 'exp__line--whisper' });
    await exp.hint(matchMedia('(pointer: coarse)').matches ? 'Tap anywhere to call.' : 'Click anywhere to call.');
    const at = await tapAnywhere(exp);
    if (!at || exp.closed) return exp;
    await exp.hint('');
    scene.call(at.x, at.y);
    music.fadeOut(2);
    if (result.id === 'owl') { music.hoot(); setTimeout(() => music.flutter(8), 900); }
    else music.flutter(3);
    await wait(700);
    scene.arrive(result.id);
    setTimeout(() => music.chime(), 2600);
    await wait(4000);
    await showResult(exp, resultHTML(result), onAction);
  } catch (err) {
    if (!exp.closed) throw err; // closing mid-way is not an error
  }
  return exp;
}
