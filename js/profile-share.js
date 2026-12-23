// Draws the Wizarding Profile as a 1080×1350 picture (4:5, the shape most
// apps show in full) for sharing or saving. Loaded only when asked for.
const W = 1080, H = 1350;
const EMOJI = "'Segoe UI Emoji', 'Apple Color Emoji', 'Noto Color Emoji', sans-serif";

const loadImage = (src) => new Promise((resolve, reject) => {
  const img = new Image();
  img.onload = () => resolve(img);
  img.onerror = reject;
  img.src = src;
});

// The wand icon is the page's own SVG, made standalone so an <img> can draw it.
function wandImage(svg) {
  const standalone = svg
    .replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="480" ')
    .replace('class="wand-icon__tip"', 'fill="#fff"')
    .replace('</defs>', '</defs><style>path[stroke]{fill:none}</style>');
  return loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(standalone)}`);
}

// An emoji drawn on its own canvas so it can be silvered like a Patronus.
// (Canvas filters are missing in some browsers; compositing works everywhere.)
function emojiSprite(emoji, size, silver) {
  const make = () => {
    const c = document.createElement('canvas');
    c.width = c.height = Math.ceil(size * 1.3);
    const x = c.getContext('2d');
    x.font = `${size}px ${EMOJI}`;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(emoji, c.width / 2, c.height / 2 + size * 0.05);
    return [c, x];
  };
  const [c, x] = make();
  if (silver) {
    // Grey it out, cut it back to the emoji's shape, then brighten it.
    x.globalCompositeOperation = 'saturation';
    x.fillStyle = '#000';
    x.fillRect(0, 0, c.width, c.height);
    x.globalCompositeOperation = 'destination-in';
    x.drawImage(make()[0], 0, 0);
    x.globalCompositeOperation = 'source-atop';
    x.fillStyle = 'rgba(225, 240, 255, .55)';
    x.fillRect(0, 0, c.width, c.height);
  }
  return c;
}

function rounded(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// Shrinks the font until the text fits the width.
function fitText(ctx, text, x, y, maxW, size, family) {
  let s = size;
  do { ctx.font = `${s}px ${family}`; s -= 2; } while (ctx.measureText(text).width > maxW && s > 12);
  ctx.fillText(text, x, y);
}

export async function drawProfile(d) {
  await Promise.all([
    document.fonts.load('80px WizardingWorld'),
    document.fonts.load('500 30px Poppins'),
    document.fonts.load('400 30px Poppins'),
  ]).catch(() => {});

  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const h = d.house;
  const base = h ? h.color : '#2a2f4a';
  const trim = h ? h.color2 : '#d9b36c';
  const glow = h ? h.accent : '#7fb8ff';

  // Night sky in the house colour, with stars.
  const bg = ctx.createRadialGradient(W / 2, H * 0.28, 40, W / 2, H * 0.4, H * 0.95);
  bg.addColorStop(0, base);
  bg.addColorStop(0.55, '#0a0c1a');
  bg.addColorStop(1, '#05060d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 160; i++) {
    ctx.globalAlpha = 0.25 + rand() * 0.6;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(rand() * W, rand() * H, rand() * 1.8 + 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Gold frame.
  ctx.strokeStyle = trim;
  ctx.globalAlpha = 0.7;
  ctx.lineWidth = 3;
  rounded(ctx, 36, 36, W - 72, H - 72, 34);
  ctx.stroke();
  ctx.globalAlpha = 0.3;
  ctx.lineWidth = 1.5;
  rounded(ctx, 52, 52, W - 104, H - 104, 24);
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = 'rgba(244, 239, 228, .7)';
  ctx.font = '500 26px Poppins, sans-serif';
  ctx.letterSpacing = '8px';
  ctx.fillText('THE PENSIEVE', W / 2, 128);
  ctx.letterSpacing = '0px';
  ctx.fillStyle = '#f4efe4';
  ctx.font = '58px WizardingWorld, serif';
  ctx.fillText('Wizarding Profile', W / 2, 200);

  // The house: crest in a halo, name and traits.
  const cy = 400, r = 150;
  const halo = ctx.createRadialGradient(W / 2, cy, r * 0.6, W / 2, cy, r * 1.9);
  halo.addColorStop(0, `${glow}88`);
  halo.addColorStop(1, `${glow}00`);
  ctx.fillStyle = halo;
  ctx.fillRect(W / 2 - r * 2, cy - r * 2, r * 4, r * 4);
  if (h) {
    try {
      const img = await loadImage(h.crest);
      ctx.save();
      ctx.beginPath(); ctx.arc(W / 2, cy, r, 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(img, W / 2 - r, cy - r, r * 2, r * 2);
      ctx.restore();
    } catch { /* the ring below still marks the spot */ }
  } else {
    ctx.fillStyle = 'rgba(255,255,255,.06)';
    ctx.beginPath(); ctx.arc(W / 2, cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(244,239,228,.5)';
    ctx.font = '150px WizardingWorld, serif';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', W / 2, cy + 8);
    ctx.textBaseline = 'alphabetic';
  }
  ctx.strokeStyle = '#d9b36c';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(W / 2, cy, r + 3, 0, Math.PI * 2); ctx.stroke();

  ctx.fillStyle = '#f4efe4';
  ctx.shadowColor = glow; ctx.shadowBlur = 30;
  fitText(ctx, h ? h.name.toUpperCase() : 'HOUSE UNKNOWN', W / 2, 660, W - 200, 104, 'WizardingWorld, serif');
  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(244, 239, 228, .75)';
  fitText(ctx, h ? h.traits.join('  ·  ') : 'Put on the Sorting Hat to find out', W / 2, 722, W - 220, 32, 'Poppins, sans-serif');

  // Three tiles: wand, Patronus, familiar.
  const tw = 296, th = 380, gap = 24, ty = 800;
  const tx0 = (W - (tw * 3 + gap * 2)) / 2;
  const tiles = [
    { label: 'WAND', name: d.wand?.name, subs: d.wand ? [d.wand.core, d.wand.spec] : [] },
    { label: 'PATRONUS', name: d.patronus?.name, subs: [] },
    { label: 'FAMILIAR', name: d.familiar?.name, subs: [] },
  ];
  const wand = d.wand ? await wandImage(d.wand.svg).catch(() => null) : null;
  tiles.forEach((t, i) => {
    const x = tx0 + i * (tw + gap);
    ctx.fillStyle = 'rgba(8, 10, 22, .82)';
    rounded(ctx, x, ty, tw, th, 22);
    ctx.fill();
    const g = ctx.createLinearGradient(0, ty, 0, ty + th);
    g.addColorStop(0, 'rgba(255,255,255,.08)');
    g.addColorStop(1, 'rgba(255,255,255,.02)');
    ctx.fillStyle = g;
    rounded(ctx, x, ty, tw, th, 22);
    ctx.fill();
    ctx.strokeStyle = `${trim}66`;
    ctx.lineWidth = 2;
    ctx.stroke();

    const mx = x + tw / 2, iy = ty + 120;
    if (!t.name) {
      ctx.fillStyle = 'rgba(244,239,228,.35)';
      ctx.font = '96px WizardingWorld, serif';
      ctx.fillText('?', mx, iy + 34);
    } else if (i === 0 && wand) {
      ctx.save();
      ctx.translate(mx, iy);
      ctx.rotate(0.56);
      ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 8;
      ctx.drawImage(wand, -14, -105, 28, 210);
      ctx.restore();
    } else if (i > 0) {
      const sprite = emojiSprite(i === 1 ? d.patronus.emoji : d.familiar.emoji, 130, i === 1);
      ctx.save();
      if (i === 1) { ctx.shadowColor = 'rgba(160, 210, 255, .95)'; ctx.shadowBlur = 40; }
      else { ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8; }
      ctx.drawImage(sprite, mx - sprite.width / 2, iy - sprite.height / 2);
      ctx.restore();
    }

    ctx.fillStyle = 'rgba(244, 239, 228, .6)';
    ctx.font = '500 22px Poppins, sans-serif';
    ctx.letterSpacing = '5px';
    ctx.fillText(t.label, mx, ty + 250);
    ctx.letterSpacing = '0px';
    ctx.fillStyle = '#f4efe4';
    fitText(ctx, t.name ? t.name.toUpperCase() : 'NOT YET', mx, ty + 300, tw - 36, 40, 'WizardingWorld, serif');
    ctx.fillStyle = 'rgba(244, 239, 228, .7)';
    t.subs.forEach((s, k) => fitText(ctx, s, mx, ty + 338 + k * 30, tw - 36, 22, 'Poppins, sans-serif'));
  });

  ctx.fillStyle = '#d9b36c';
  ctx.font = '500 28px Poppins, sans-serif';
  ctx.fillText(`Get sorted at ${d.host}/sorting-hat`, W / 2, H - 82);

  return new Promise((resolve, reject) => c.toBlob((b) => (b ? resolve(b) : reject(new Error('toBlob'))), 'image/jpeg', 0.92));
}
