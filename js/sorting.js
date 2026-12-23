// The Sorting Hat: four short ceremonies (house, wand, Patronus, familiar).
// Every answer adds points (js/sorting-data.js); each ceremony turns its points
// into a result, which is kept in this browser (localStorage) and shown in the
// visitor's profile. Music plays while a ceremony is open.
import { HOUSES, WOODS, CORES, FLEX, PATRONUSES, FAMILIARS, QUIZZES } from './sorting-data.js';
import { createMusic } from './sorting-music.js';

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const STORE = 'pensieve-sorting';
const ORDER = ['house', 'wand', 'patronus', 'familiar'];

const load = () => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; } };
const save = (data) => { try { localStorage.setItem(STORE, JSON.stringify(data)); } catch { /* private mode */ } };
// A saved result whose house, wood or animal no longer exists is dropped,
// so an old or edited save can't break the page.
const VALID = {
  house: (r) => HOUSES[r.id],
  wand: (r) => WOODS.some((w) => w.id === r.wood) && CORES[r.core] && typeof r.length === 'number',
  patronus: (r) => PATRONUSES.some((p) => p.id === r.id),
  familiar: (r) => FAMILIARS[r.id],
};
let results = Object.fromEntries(Object.entries(load()).filter(([t, r]) => VALID[t] && r && VALID[t](r)));

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ------------------------------------------------------------------ icons */
const crest = (id, cls = '') => `<img class="crest ${cls}" src="assets/img/${HOUSES[id].crest}-180.webp" width="180" height="180" alt="" loading="lazy" decoding="async">`;
const spirit = (emoji, cls = '') => `<span class="spirit ${cls}" aria-hidden="true">${emoji}</span>`;

// A wand drawn in its wood's colour, with a handle that varies by wood.
// Each icon gets its own gradient id: a gradient defined inside a hidden
// copy would not paint in some browsers.
let wandCount = 0;
function wandIcon(wood, cls = '') {
  const w = WOODS.find((x) => x.id === wood) || WOODS[0];
  const gid = `g-${w.id}-${(wandCount += 1)}`;
  const style = WOODS.indexOf(w) % 3; // three handle shapes
  const handle = [
    '<path d="M8 52c4-3 10-3 14 0l2 8c-5 3-13 3-18 0z" fill="url(#g-WOOD)"/><path d="M9 56c4 2 10 2 14 0" stroke="#0006"/>',
    '<rect x="7" y="48" width="18" height="16" rx="5" fill="url(#g-WOOD)"/><path d="M8 53h16M8 59h16" stroke="#0005"/>',
    '<path d="M10 46c3-2 9-2 12 0 3 6 3 12 0 18-3 2-9 2-12 0-3-6-3-12 0-18z" fill="url(#g-WOOD)"/><circle cx="16" cy="55" r="2.4" fill="#0005"/>',
  ][style].replaceAll('g-WOOD', gid);
  return `<svg class="wand-icon ${cls}" viewBox="0 0 32 240" aria-hidden="true">
    <defs><linearGradient id="${gid}" x1="0" x2="1"><stop offset="0" stop-color="${w.color}" stop-opacity=".75"/><stop offset=".45" stop-color="${w.color}"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient></defs>
    <path d="M13 60 15.2 232h1.6L19 60z" fill="url(#${gid})"/>
    <path d="M14 70c1 30 1 90 1.6 150" stroke="#fff3" stroke-width=".8" fill="none"/>
    ${handle}
    <circle cx="16" cy="233" r="1.6" class="wand-icon__tip"/>
  </svg>`;
}

const CORE_ICONS = {
  phoenix: '<path d="M12 2c-4 5-5 10-4 15l4 5 4-5c1-5 0-10-4-15z" fill="#f2994a"/><path d="M12 4v18M12 9l-3-2M12 13l-3-2M12 9l3-2M12 13l3-2" stroke="#7a2a0a" stroke-width="1" fill="none"/>',
  dragon: '<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z" fill="#b3263a"/><path d="M8 10c1-2 3-2 4 0" stroke="#fff6" fill="none"/>',
  unicorn: '<path d="M6 21c2-6 0-12 4-18M10 21c1-6 1-11 4-17M14 21c0-5 2-10 5-15" stroke="#e9f1ff" stroke-width="1.4" fill="none" stroke-linecap="round"/>',
};
const coreIcon = (id, cls = '') => `<svg class="core-icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${CORE_ICONS[id]}</svg>`;

const inches = (n) => { const whole = Math.floor(n), frac = n - whole; return `${whole}${['', '¼', '½', '¾'][Math.round(frac * 4)] || ''} inches`; };

/* ---------------------------------------------------------------- scoring */
function tally(answers, quiz) {
  const sum = {};
  answers.forEach((choice, i) => {
    const opt = quiz.questions[i].options[choice];
    for (const [k, v] of Object.entries(opt.score)) sum[k] = (sum[k] || 0) + v;
  });
  return sum;
}

// Cosine similarity between the visitor's points and a profile of traits.
function similarity(points, traits) {
  let dot = 0, a = 0, b = 0;
  for (const k of new Set([...Object.keys(points), ...Object.keys(traits)])) {
    const x = points[k] || 0, y = traits[k] || 0;
    dot += x * y; a += x * x; b += y * y;
  }
  return a && b ? dot / Math.sqrt(a * b) : 0;
}

// Highest score wins; a tie goes to whichever the latest answers favoured.
function winner(keys, sum, answers, quiz) {
  const best = Math.max(...keys.map((k) => sum[k] || 0));
  const tied = keys.filter((k) => (sum[k] || 0) === best);
  for (let i = answers.length - 1; i >= 0 && tied.length > 1; i--) {
    const s = quiz.questions[i].options[answers[i]].score;
    const top = Math.max(...tied.map((k) => s[k] || 0));
    if (top > 0) return tied.find((k) => (s[k] || 0) === top);
  }
  return tied[0];
}

const SCORERS = {
  house(answers, quiz) {
    const keys = Object.keys(HOUSES);
    const sum = tally(answers, quiz);
    const total = keys.reduce((n, k) => n + (sum[k] || 0), 0) || 1;
    const pct = Object.fromEntries(keys.map((k) => [k, Math.round(((sum[k] || 0) / total) * 100)]));
    return { id: winner(keys, sum, answers, quiz), pct };
  },
  wand(answers, quiz) {
    const sum = tally(answers, quiz);
    const traits = Object.fromEntries(Object.entries(sum).filter(([k]) => !k.includes(':') && k !== 'len' && k !== 'flex'));
    const wood = WOODS.map((w) => [w.id, similarity(traits, w.traits)]).sort((a, b) => b[1] - a[1])[0][0];
    const cores = Object.keys(CORES);
    const best = Math.max(...cores.map((c) => sum[`core:${c}`] || 0));
    const tied = cores.filter((c) => (sum[`core:${c}`] || 0) === best);
    // Ties lean on temperament: fierce → dragon, curious → phoenix, otherwise unicorn.
    const core = tied.length === 1 ? tied[0]
      : tied.includes('dragon') && (traits.fierce || 0) >= (traits.curious || 0) && traits.fierce ? 'dragon'
        : tied.includes('phoenix') && traits.curious ? 'phoenix' : tied.includes('unicorn') ? 'unicorn' : tied[0];
    const raw = 11 + (sum.len || 0) * 0.75 + ((traits.fierce || 0) + (traits.ambitious || 0) - (traits.gentle || 0)) * 0.125;
    const length = Math.min(14.5, Math.max(9, Math.round(raw * 4) / 4));
    const flex = FLEX[Math.min(6, Math.max(0, Math.round((sum.flex || 0) / 1.4) + 3))];
    return { wood, core, length, flex };
  },
  patronus(answers, quiz) {
    const sum = tally(answers, quiz);
    const ranked = PATRONUSES.map((p) => [p.id, similarity(sum, p.traits)]).sort((a, b) => b[1] - a[1]);
    return { id: ranked[0][0] };
  },
  familiar(answers, quiz) {
    const keys = Object.keys(FAMILIARS);
    return { id: winner(keys, tally(answers, quiz), answers, quiz) };
  },
};

/* -------------------------------------------------------- result markup */
const house = (id) => HOUSES[id];
const wood = (id) => WOODS.find((w) => w.id === id);
const patronus = (id) => PATRONUSES.find((p) => p.id === id);

const SUMMARY = {
  house: (r) => ({ icon: crest(r.id), label: house(r.id).name }),
  wand: (r) => ({ icon: wandIcon(r.wood), label: `${wood(r.wood).name}, ${CORES[r.core].name.toLowerCase()}` }),
  patronus: (r) => ({ icon: spirit(patronus(r.id).emoji), label: patronus(r.id).name }),
  familiar: (r) => ({ icon: spirit(FAMILIARS[r.id].emoji, 'spirit--warm'), label: FAMILIARS[r.id].name }),
};
const PLACEHOLDER = {
  house: `<span class="ceremony__crests">${Object.keys(HOUSES).map((id) => crest(id)).join('')}</span>`,
  wand: wandIcon('holly'),
  patronus: spirit('✨'),
  familiar: spirit('🦉', 'spirit--warm'),
};

function resultHTML(type, r) {
  if (type === 'house') {
    const h = house(r.id);
    const bars = Object.keys(HOUSES).sort((a, b) => r.pct[b] - r.pct[a]).map((id) => `
      <li style="--c:${HOUSES[id].accent};--w:${r.pct[id]}%"><span>${HOUSES[id].name}</span><span class="bar"><span></span></span><span>${r.pct[id]}%</span></li>`).join('');
    return `
      <div class="reveal reveal--house" style="--c:${h.color};--c2:${h.color2}">
        <div class="reveal__badge">${crest(r.id, 'crest--big')}</div>
        <p class="reveal__kicker">The Hat has decided</p>
        <h2 class="reveal__name">${h.name}!</h2>
        <p class="reveal__text">${esc(h.blurb)}</p>
        <ul class="reveal__traits">${h.traits.map((t) => `<li>${t}</li>`).join('')}</ul>
        <ul class="reveal__bars" aria-label="How the Hat weighed you">${bars}</ul>
      </div>`;
  }
  if (type === 'wand') {
    const w = wood(r.wood), c = CORES[r.core];
    return `
      <div class="reveal reveal--wand">
        <div class="reveal__badge reveal__badge--wand">${wandIcon(r.wood, 'wand-icon--big')}</div>
        <p class="reveal__kicker">The wand has chosen</p>
        <h2 class="reveal__name">${w.name}</h2>
        <p class="reveal__spec">${c.name} core · ${inches(r.length)} · ${r.flex}</p>
        <div class="reveal__cols">
          <div><h3>${w.name} wood</h3><p>${esc(w.note)}</p></div>
          <div><h3>${coreIcon(r.core)} ${c.name}</h3><p>${esc(c.note)}</p></div>
        </div>
      </div>`;
  }
  if (type === 'patronus') {
    const p = patronus(r.id);
    return `
      <div class="reveal reveal--patronus">
        <canvas class="reveal__patronus" width="320" height="320" aria-hidden="true" data-emoji="${p.emoji}"></canvas>
        <p class="reveal__kicker">Expecto Patronum</p>
        <h2 class="reveal__name">${p.name}</h2>
        <p class="reveal__text">${esc(p.note)}</p>
      </div>`;
  }
  const f = FAMILIARS[r.id];
  return `
    <div class="reveal reveal--familiar">
      <div class="reveal__badge">${spirit(f.emoji, 'spirit--warm spirit--big')}</div>
      <p class="reveal__kicker">Your companion at Hogwarts</p>
      <h2 class="reveal__name">${f.name}</h2>
      <p class="reveal__text">${esc(f.note)}</p>
    </div>`;
}

/* ----------------------------------------------------- Patronus reveal */
// Silver light gathers into the animal's shape: particles fly to points
// sampled from the emoji, then shimmer there.
function castPatronus(canvas) {
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  const probe = document.createElement('canvas');
  probe.width = probe.height = 120;
  const g = probe.getContext('2d', { willReadFrequently: true });
  g.font = '96px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(canvas.dataset.emoji, 60, 64);
  const data = g.getImageData(0, 0, 120, 120).data;
  const points = [];
  for (let y = 0; y < 120; y += 2) for (let x = 0; x < 120; x += 2) if (data[(y * 120 + x) * 4 + 3] > 120) points.push([x, y]);
  const scale = size / 120;
  const parts = points.map(([x, y]) => ({
    tx: x * scale, ty: y * scale,
    x: size / 2 + (Math.random() - 0.5) * size * 1.4, y: size + Math.random() * size * 0.4,
    d: 0.6 + Math.random() * 1.4, p: Math.random() * Math.PI * 2,
  }));
  // A soft glow sprite, drawn once.
  const dot = document.createElement('canvas');
  dot.width = dot.height = 16;
  const dg = dot.getContext('2d');
  const grad = dg.createRadialGradient(8, 8, 0, 8, 8, 8);
  grad.addColorStop(0, '#ffffff'); grad.addColorStop(0.35, '#cfe8ff'); grad.addColorStop(1, 'rgba(160,200,255,0)');
  dg.fillStyle = grad; dg.fillRect(0, 0, 16, 16);

  let start = 0, raf = 0;
  const frame = (now) => {
    if (!canvas.isConnected) return;
    if (!start) start = now;
    const t = (now - start) / 1000;
    const k = reduceMotion ? 1 : Math.min(1, t / 2.2);
    const ease = 1 - (1 - k) ** 3;
    ctx.clearRect(0, 0, size, size);
    ctx.globalCompositeOperation = 'lighter';
    for (const p of parts) {
      const x = p.x + (p.tx - p.x) * ease + Math.sin(t * 2 + p.p) * 1.2;
      const y = p.y + (p.ty - p.y) * ease + Math.cos(t * 1.7 + p.p) * 1.2;
      ctx.globalAlpha = 0.35 + 0.35 * Math.sin(t * 3 + p.p) ** 2;
      ctx.drawImage(dot, x - 4 * p.d, y - 4 * p.d, 8 * p.d, 8 * p.d);
    }
    if (!reduceMotion) raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}

/* ------------------------------------------------------------- ceremonies */
const cards = document.querySelector('[data-ceremonies]');

function renderCards() {
  cards.innerHTML = ORDER.map((type, i) => {
    const quiz = QUIZZES[type];
    const r = results[type];
    const s = r && SUMMARY[type](r);
    return `
      <article class="ceremony${r ? ' is-done' : ''}" data-reveal style="--i:${i}">
        <div class="ceremony__icon">${s ? s.icon : PLACEHOLDER[type]}</div>
        <h3>${quiz.title}</h3>
        <p class="ceremony__lead">${s ? `<strong>${esc(s.label)}</strong>` : esc(quiz.lead)}</p>
        <p class="ceremony__count">${quiz.pick} questions</p>
        <button class="btn ceremony__btn" type="button" data-start="${type}">${r ? 'Try again' : 'Begin'}</button>
      </article>`;
  }).join('');
  // Cards rendered after main.js set up its reveal observer: show them directly.
  cards.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
}

const profile = document.querySelector('#profile');
const shortInches = (n) => { const whole = Math.floor(n); return `${whole}${['', '¼', '½', '¾'][Math.round((n - whole) * 4)] || ''}″`; };

// Everything the card and its shareable image show, in plain values.
function profileData() {
  const h = results.house && house(results.house.id);
  const w = results.wand && wood(results.wand.wood);
  const p = results.patronus && patronus(results.patronus.id);
  const f = results.familiar && FAMILIARS[results.familiar.id];
  return {
    house: h && { id: results.house.id, name: h.name, traits: h.traits, color: h.color, color2: h.color2, accent: h.accent, crest: `assets/img/${h.crest}-180.webp` },
    wand: w && { id: w.id, name: w.name, color: w.color, core: CORES[results.wand.core].name, spec: `${shortInches(results.wand.length)}, ${results.wand.flex}`, svg: wandIcon(w.id) },
    patronus: p && { name: p.name, emoji: p.emoji },
    familiar: f && { name: f.name, emoji: f.emoji },
    host: location.host,
    url: `${location.origin}/sorting-hat`,
  };
}

function shareText(d) {
  // Lower-case for the sentence, except proper names (English Oak).
  const lower = (w) => w.split(' ').map((x) => (x === 'English' ? x : x.toLowerCase())).join(' ');
  const an = (word) => `a${/^[aeiou]/i.test(word) ? 'n' : ''} ${lower(word)}`;
  const bits = [
    d.house && `I was sorted into ${d.house.name}`,
    d.wand && `my wand is ${lower(d.wand.name)} with ${an(d.wand.core)} core`,
    d.patronus && `my Patronus is ${an(d.patronus.name)}`,
    d.familiar && `I'd bring ${an(d.familiar.name)} to Hogwarts`,
  ].filter(Boolean);
  const line = bits.length > 1 ? `${bits.slice(0, -1).join(', ')} and ${bits.at(-1)}` : bits[0];
  return `${line[0].toUpperCase()}${line.slice(1)}. Find out yours at The Pensieve:`;
}

function renderProfile() {
  const done = ORDER.filter((t) => results[t]);
  profile.hidden = !done.length;
  if (!done.length) return;
  const d = profileData();
  const findOut = (t) => `<button class="link-btn" type="button" data-start="${t}">Find out</button>`;
  const tile = (t, icon, name, sub) => `
    <div class="pcard__tile${name ? '' : ' is-empty'}">
      <span class="pcard__icon">${icon}</span>
      <span class="pcard__label">${QUIZZES[t].title.replace('Your ', '')}</span>
      ${name ? `<strong>${esc(name)}</strong>${sub || ''}` : findOut(t)}
    </div>`;
  const h = d.house;
  profile.querySelector('[data-profile]').innerHTML = `
    <div class="pcard-frame"><article class="pcard" ${h ? `style="--c:${h.color};--c2:${h.color2};--a:${h.accent}"` : ''}>
      <header class="pcard__top">
        <span class="pcard__brand">The Pensieve</span>
        <h2 class="pcard__title" id="profile-title">Wizarding Profile</h2>
      </header>
      <div class="pcard__house${h ? '' : ' is-empty'}">
        ${h ? crest(h.id, 'pcard__crest') : '<span class="pcard__crest pcard__crest--empty">?</span>'}
        <h3>${h ? h.name : 'House unknown'}</h3>
        ${h ? `<p class="pcard__traits">${h.traits.join(' · ')}</p>` : findOut('house')}
      </div>
      <div class="pcard__tiles">
        ${tile('wand', d.wand ? d.wand.svg : '?', d.wand?.name, d.wand && `<span class="pcard__sub">${d.wand.core}</span><span class="pcard__sub">${d.wand.spec}</span>`)}
        ${tile('patronus', d.patronus ? spirit(d.patronus.emoji) : '?', d.patronus?.name)}
        ${tile('familiar', d.familiar ? spirit(d.familiar.emoji, 'spirit--warm') : '?', d.familiar?.name)}
      </div>
      <footer class="pcard__foot">Get sorted at ${esc(d.host)}/sorting-hat</footer>
    </article></div>
    <div class="profile__actions">
      <button class="btn" type="button" data-share>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        Share
      </button>
      <button class="btn btn--ghost" type="button" data-save>Save image</button>
    </div>
    <p class="profile__status" role="status" aria-live="polite"></p>
    <button class="link-btn profile__reset" type="button" data-reset>Forget my results</button>`;
}

// The shareable picture is drawn only when asked for (js/profile-share.js).
const status = (msg) => { const el = profile.querySelector('.profile__status'); if (el) el.textContent = msg; };
async function profileImage() {
  const { drawProfile } = await import('./profile-share.js');
  return drawProfile(profileData());
}
async function shareProfile(btn) {
  const d = profileData();
  const text = shareText(d);
  // No share sheet (most desktop browsers): copy straight away, while the
  // click still counts as permission to write to the clipboard.
  if (!navigator.share) {
    try {
      await navigator.clipboard.writeText(`${text} ${d.url}`);
      status('Copied to your clipboard: paste it anywhere to share.');
    } catch {
      status(`Share this link: ${d.url}`);
    }
    return;
  }
  btn.disabled = true;
  try {
    let file = null;
    try { file = new File([await profileImage()], 'wizarding-profile.jpg', { type: 'image/jpeg' }); } catch { /* share without the picture */ }
    if (file && navigator.canShare?.({ files: [file] })) {
      // Some apps drop the url when a file is attached, so the link goes in the text too.
      await navigator.share({ files: [file], title: 'My Wizarding Profile', text: `${text} ${d.url}` });
    } else {
      await navigator.share({ title: 'My Wizarding Profile', text, url: d.url });
    }
  } catch (err) {
    if (err?.name !== 'AbortError') status('Sharing did not work here. Try Save image instead.');
  } finally {
    btn.disabled = false;
  }
}
async function saveProfile(btn) {
  btn.disabled = true;
  try {
    const url = URL.createObjectURL(await profileImage());
    const a = Object.assign(document.createElement('a'), { href: url, download: 'wizarding-profile.jpg' });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    status('Saved as wizarding-profile.jpg.');
  } catch {
    status('The picture could not be made in this browser.');
  } finally {
    btn.disabled = false;
  }
}

/* -------------------------------------------------------------- the quiz */
const dialog = document.querySelector('.quiz');
const stage = dialog.querySelector('[data-stage]');
const bar = dialog.querySelector('.quiz__progress span');
const titleEl = dialog.querySelector('.quiz__title');
const soundBtn = dialog.querySelector('.quiz__sound');
const music = createMusic();
let musicOn = localStorage.getItem('pensieve-music') !== 'off';
let current = null; // { type, quiz, order, answers, step }
let stopPatronus = null;

function showSound() {
  soundBtn.setAttribute('aria-pressed', String(musicOn));
  soundBtn.setAttribute('aria-label', musicOn ? 'Turn music off' : 'Turn music on');
}
soundBtn.addEventListener('click', () => {
  musicOn = !musicOn;
  try { localStorage.setItem('pensieve-music', musicOn ? 'on' : 'off'); } catch { /* ignore */ }
  music.setMuted(!musicOn);
  if (musicOn && current && current.step < current.quiz.questions.length) music.start();
  showSound();
});
showSound();

function swap(html, after) {
  const apply = () => { stage.innerHTML = html; stage.classList.remove('is-leaving'); after?.(); };
  if (reduceMotion || !stage.innerHTML) return apply();
  stage.classList.add('is-leaving');
  setTimeout(apply, 220);
}

// Every ceremony has its own full-screen scene, loaded when it is first opened.
const SCENES = {
  house: () => import('./great-hall.js').then((m) => m.runHall),
  wand: () => import('./wand-shop.js').then((m) => m.runShop),
  patronus: () => import('./forest.js').then((m) => m.runForest),
  familiar: () => import('./owlery.js').then((m) => m.runOwlery),
};
const AGAIN = { house: 'Sit under the Hat again', wand: 'Visit the shop again', patronus: 'Walk again', familiar: 'Climb again' };

// The result as it appears over the scene.
function sceneResult(type, r) {
  let body;
  if (type === 'house') {
    const h = house(r.id);
    const bars = Object.keys(HOUSES).sort((a, b) => r.pct[b] - r.pct[a]).map((id) => `
      <li style="--c:${HOUSES[id].accent};--w:${r.pct[id]}%"><span>${HOUSES[id].name}</span><span class="bar"><span></span></span><span>${r.pct[id]}%</span></li>`).join('');
    body = `
      <img class="exp__result-crest" src="assets/img/${h.crest}-180.webp" width="180" height="180" alt="">
      <p class="reveal__kicker">The Hat has decided</p>
      <h2 class="exp__result-name">${h.name}</h2>
      <p class="exp__result-text">${esc(h.blurb)}</p>
      <ul class="exp__bars" aria-label="How the Hat weighed you">${bars}</ul>`;
  } else if (type === 'wand') {
    const w = wood(r.wood), c = CORES[r.core];
    body = `
      <p class="reveal__kicker">The wand has chosen</p>
      <h2 class="exp__result-name">${w.name}</h2>
      <p class="exp__result-spec">${c.name} core · ${inches(r.length)} · ${r.flex}</p>
      <p class="exp__result-text">${esc(w.note)}</p>`;
  } else if (type === 'patronus') {
    const p = patronus(r.id);
    body = `
      <p class="reveal__kicker">Your Patronus</p>
      <h2 class="exp__result-name">${p.name}</h2>
      <p class="exp__result-text">${esc(p.note)}</p>`;
  } else {
    const f = FAMILIARS[r.id];
    body = `
      <p class="reveal__kicker">Your companion at Hogwarts</p>
      <h2 class="exp__result-name">${f.name}</h2>
      <p class="exp__result-text">${esc(f.note)}</p>`;
  }
  const next = ORDER.find((t) => !results[t]);
  return `${body}
    <div class="exp__actions">
      ${next ? `<button type="button" class="btn" data-action="next">Next: ${QUIZZES[next].title} →</button>` : ''}
      <button type="button" class="link-btn" data-action="again">${AGAIN[type]}</button>
      <button type="button" class="link-btn" data-action="profile">See my profile</button>
    </div>`;
}

let opening = false;

/* ------------------------------------------- question draws and the limit */
// Each ceremony has a bank three times the size of one run. A run draws its
// questions at random from those this tab has not seen yet (sessionStorage),
// so three tries in a session never repeat a question. The wand bank is
// drawn in groups, so every run still sets the core, length and flexibility.
const SEEN = 'pensieve-seen';
const readSession = (key) => { try { return JSON.parse(sessionStorage.getItem(key)) || {}; } catch { return {}; } };
const writeSession = (key, value) => { try { sessionStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ } };

function drawQuiz(type) {
  const bank = QUIZZES[type];
  const seenAll = readSession(SEEN);
  const seen = new Set(seenAll[type] || []);
  const byGroup = {};
  bank.questions.forEach((q, i) => (byGroup[q.g || 'any'] ||= []).push(i));
  const take = (ids, n) => {
    const picked = shuffle(ids.filter((i) => !seen.has(i))).slice(0, n);
    if (picked.length < n) {
      // This group is used up for the session: start it again, still
      // without repeating a question inside this run.
      ids.forEach((i) => seen.delete(i));
      picked.push(...shuffle(ids.filter((i) => !picked.includes(i))).slice(0, n - picked.length));
    }
    picked.forEach((i) => seen.add(i));
    return picked;
  };
  const chosen = [];
  for (const [g, n] of Object.entries(bank.groups || {})) chosen.push(...take(byGroup[g], n));
  chosen.push(...take(byGroup.any, bank.pick - chosen.length));
  writeSession(SEEN, { ...seenAll, [type]: [...seen] });
  return { ...bank, questions: shuffle(chosen).map((i) => bank.questions[i]) };
}

// Three tries per ceremony per day. The count is kept per IP address by
// api/attempt.js and also in this browser, so it still holds while the
// function's memory resets or when the page runs without the function.
const TRIES = 'pensieve-tries';
const TRY_LIMIT = 3;
const DAY = 24 * 60 * 60 * 1000;

async function claimTry(type) {
  const now = Date.now();
  let log = {};
  try { log = JSON.parse(localStorage.getItem(TRIES)) || {}; } catch { /* ignore */ }
  const mine = (log[type] || []).filter((t) => now - t < DAY);
  if (mine.length >= TRY_LIMIT) return { ok: false, retryAt: mine[0] + DAY };
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3000);
    const res = await fetch('/api/attempt', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type }),
      cache: 'no-store', signal: ctrl.signal,
    });
    clearTimeout(timer);
    if (res.status === 429) {
      const body = await res.json().catch(() => ({}));
      return { ok: false, retryAt: body.retryAt || now + DAY };
    }
  } catch { /* offline, or no function here: the browser count still applies */ }
  mine.push(now);
  try { localStorage.setItem(TRIES, JSON.stringify({ ...log, [type]: mine })); } catch { /* ignore */ }
  return { ok: true };
}

function whenAgain(retryAt) {
  const hours = (retryAt - Date.now()) / 3600000;
  if (hours < 1) return 'in less than an hour';
  if (hours < 1.5) return 'in about an hour';
  return `in about ${Math.round(hours)} hours`;
}

let slowDialog = null;
function slowDown(type, retryAt) {
  if (!slowDialog) {
    slowDialog = document.createElement('dialog');
    slowDialog.className = 'slowdown';
    slowDialog.setAttribute('aria-labelledby', 'slowdown-title');
    slowDialog.addEventListener('click', (e) => {
      if (e.target === slowDialog || e.target.closest('[data-slow-close]')) slowDialog.close();
      if (e.target.closest('[data-slow-profile]')) { slowDialog.close(); profile.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); }
    });
    document.body.append(slowDialog);
  }
  const title = QUIZZES[type].title;
  slowDialog.innerHTML = `
    <h2 id="slowdown-title">Slow down!</h2>
    <p class="slowdown__voice">“Hmm… I have looked into your head three times today already. Even a Hat needs to rest.”</p>
    <p>Each ceremony can be tried ${TRY_LIMIT} times a day. Come back ${whenAgain(retryAt)} for another go at ${esc(title)}.</p>
    <div class="slowdown__actions">
      <button type="button" class="btn" data-slow-close>Back to the Hall</button>
      ${profile.hidden ? '' : '<button type="button" class="btn btn--ghost" data-slow-profile>See my profile</button>'}
    </div>`;
  slowDialog.showModal();
}
async function openScene(type) {
  if (opening) return;
  opening = true;
  let run;
  try {
    const [allowed, loaded] = await Promise.all([claimTry(type), SCENES[type]()]);
    if (!allowed.ok) { slowDown(type, allowed.retryAt); return; }
    run = loaded;
  } finally { opening = false; }
  const quiz = drawQuiz(type);
  if (dialog.open) dialog.close();
  music.setMuted(!musicOn);
  run({
    quiz, music, musicOn,
    onMusicToggle: (on) => {
      musicOn = on;
      try { localStorage.setItem('pensieve-music', on ? 'on' : 'off'); } catch { /* ignore */ }
      music.setMuted(!on);
      showSound();
    },
    score: (answers) => {
      const r = SCORERS[type](answers, quiz);
      return type === 'patronus' ? { ...r, emoji: patronus(r.id).emoji } : r;
    },
    onResult: (r) => {
      const { emoji, ...keep } = r;
      results = { ...results, [type]: { ...keep, at: Date.now() } };
      save(results);
      renderCards();
      renderProfile();
    },
    resultHTML: (r) => sceneResult(type, r),
    onAction: (action, exp) => {
      exp.close();
      if (action === 'next') { const next = ORDER.find((t) => !results[t]); if (next) open(next); }
      else if (action === 'again') openScene(type);
      else profile.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    },
  });
}

function open(type) {
  if (SCENES[type]) { openScene(type); return; }
  const quiz = drawQuiz(type);
  stopPatronus?.();
  // Shuffle the options of every question, remembering their original index.
  current = { type, quiz, answers: [], step: 0, order: quiz.questions.map((q) => shuffle(q.options.map((_, i) => i))) };
  titleEl.textContent = quiz.title;
  stage.innerHTML = '';
  dialog.dataset.type = type;
  dialog.classList.remove('is-result');
  if (!dialog.open) dialog.showModal();
  music.setMuted(!musicOn);
  if (musicOn) music.start();
  showQuestion();
}

function showQuestion() {
  const { quiz, step, order } = current;
  const total = quiz.questions.length;
  const q = quiz.questions[step];
  bar.style.width = `${(step / total) * 100}%`;
  swap(`
    <p class="quiz__count">Question ${step + 1} of ${total}</p>
    <h2 class="quiz__q" tabindex="-1">${esc(q.q)}</h2>
    <ol class="quiz__options">
      ${order[step].map((i, n) => `<li><button type="button" class="quiz__option" data-choice="${i}"><span class="quiz__key">${n + 1}</span>${esc(q.options[i].text)}</button></li>`).join('')}
    </ol>
    <div class="quiz__nav">${step ? '<button type="button" class="link-btn" data-back>← Back</button>' : ''}</div>`,
  () => stage.querySelector('.quiz__q').focus({ preventScroll: true }));
}

function choose(choice) {
  current.answers[current.step] = choice;
  current.step += 1;
  if (current.step < current.quiz.questions.length) showQuestion();
  else finish();
}

function finish() {
  const { type, quiz, answers } = current;
  const result = SCORERS[type](answers, quiz);
  results = { ...results, [type]: { ...result, at: Date.now() } };
  save(results);
  bar.style.width = '100%';
  music.fadeOut(1.2);
  dialog.classList.add('is-result');
  // A moment of suspense, then the reveal.
  swap('<p class="quiz__thinking">Hmm… difficult. Very difficult…</p>', () => {
    setTimeout(() => {
      const next = ORDER.find((t) => !results[t]);
      swap(`${resultHTML(type, result)}
        <div class="quiz__after">
          ${next ? `<button type="button" class="btn" data-start="${next}">Next: ${QUIZZES[next].title} →</button>` : ''}
          <button type="button" class="link-btn" data-close>See my profile</button>
        </div>`, () => {
        if (musicOn) music.chime();
        const c = stage.querySelector('.reveal__patronus');
        if (c) stopPatronus = castPatronus(c);
        stage.querySelector('.reveal__name')?.setAttribute('tabindex', '-1');
        stage.querySelector('.reveal__name')?.focus({ preventScroll: true });
      });
      renderCards();
      renderProfile();
    }, reduceMotion ? 0 : 1300);
  });
}

function close() {
  music.fadeOut(0.8);
  stopPatronus?.();
  current = null;
  if (dialog.open) dialog.close();
}

stage.addEventListener('click', (e) => {
  // A ceremony opened from a link starts before any click, when browsers
  // block sound: the first answer wakes the music up.
  if (musicOn && current && !dialog.classList.contains('is-result')) music.start();
  const opt = e.target.closest('[data-choice]');
  if (opt) { opt.classList.add('is-chosen'); stage.querySelectorAll('[data-choice]').forEach((b) => (b.disabled = true)); setTimeout(() => choose(+opt.dataset.choice), reduceMotion ? 0 : 260); return; }
  if (e.target.closest('[data-back]')) { current.step -= 1; showQuestion(); return; }
  if (e.target.closest('[data-close]')) { close(); profile.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); }
});
dialog.addEventListener('keydown', (e) => {
  if (!current || dialog.classList.contains('is-result')) return;
  const n = Number(e.key);
  if (n >= 1 && n <= 4) stage.querySelectorAll('[data-choice]')[n - 1]?.click();
});
dialog.querySelector('.quiz__close').addEventListener('click', close);
dialog.addEventListener('close', () => { music.fadeOut(0.8); stopPatronus?.(); current = null; });
dialog.addEventListener('click', (e) => { if (e.target === dialog) close(); }); // click on the backdrop
document.addEventListener('visibilitychange', () => (document.hidden ? music.pause() : music.resume()));

// Start buttons live in the cards, the profile and the result screen.
document.addEventListener('click', (e) => {
  const start = e.target.closest('[data-start]');
  if (start) { open(start.dataset.start); return; }
  const share = e.target.closest('[data-share]');
  if (share) { shareProfile(share); return; }
  const saveBtn = e.target.closest('[data-save]');
  if (saveBtn) { saveProfile(saveBtn); return; }
  if (e.target.closest('[data-reset]')) {
    results = {};
    save(results);
    renderCards();
    renderProfile();
  }
});

/* ---------------------------------------------------------------- the lore */
const LORE = {
  Houses: () => Object.entries(HOUSES).map(([id, h]) => `
    <article class="lore-card lore-card--house" style="--c:${h.color};--c2:${h.color2}">
      ${crest(id)}
      <h3>${h.name}</h3>
      <p class="lore-card__traits">${h.traits.join(' · ')}</p>
      <p>${esc(h.blurb)}</p>
      <dl>
        <dt>Founder</dt><dd>${h.founder}</dd>
        <dt>Element</dt><dd>${h.element}</dd>
        <dt>Colours</dt><dd>${h.colours}</dd>
        <dt>Animal</dt><dd>${h.animal}</dd>
        <dt>Head of house</dt><dd>${h.head}</dd>
        <dt>Ghost</dt><dd>${h.ghost}</dd>
        <dt>Common room</dt><dd>${h.room}</dd>
      </dl>
    </article>`).join(''),
  'Wand woods': () => WOODS.map((w) => `
    <article class="lore-card lore-card--wood">
      ${wandIcon(w.id)}
      <div><h3>${w.name}</h3><p class="lore-card__traits">${Object.keys(w.traits).join(' · ')}</p><p>${esc(w.note)}</p></div>
    </article>`).join(''),
  'Wand cores': () => Object.entries(CORES).map(([id, c]) => `
    <article class="lore-card lore-card--core">
      ${coreIcon(id, 'core-icon--big')}
      <h3>${c.name}</h3>
      <p>${esc(c.note)}</p>
    </article>`).join(''),
  Patronuses: () => PATRONUSES.map((p) => `
    <article class="lore-card lore-card--spirit">
      ${spirit(p.emoji)}
      <h3>${p.name}</h3>
      <p class="lore-card__traits">${Object.keys(p.traits).join(' · ')}</p>
      <p>${esc(p.note)}</p>
    </article>`).join(''),
  Familiars: () => Object.values(FAMILIARS).map((f) => `
    <article class="lore-card lore-card--spirit">
      ${spirit(f.emoji, 'spirit--warm')}
      <h3>${f.name}</h3>
      <p>${esc(f.note)}</p>
    </article>`).join(''),
};

const lore = document.querySelector('[data-lore]');
const tabs = Object.keys(LORE);
lore.innerHTML = `
  <div class="lore__tabs" role="tablist" aria-label="Lore">
    ${tabs.map((t, i) => `<button type="button" role="tab" id="lore-tab-${i}" aria-controls="lore-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${t}</button>`).join('')}
  </div>
  <div class="lore__panel" id="lore-panel" role="tabpanel" aria-labelledby="lore-tab-0"></div>`;
const panel = lore.querySelector('.lore__panel');
const tabButtons = [...lore.querySelectorAll('[role=tab]')];
function selectTab(i, focus) {
  tabButtons.forEach((b, n) => { b.setAttribute('aria-selected', String(n === i)); b.tabIndex = n === i ? 0 : -1; });
  panel.setAttribute('aria-labelledby', tabButtons[i].id);
  panel.dataset.kind = tabs[i];
  panel.innerHTML = LORE[tabs[i]]();
  if (focus) tabButtons[i].focus();
}
tabButtons.forEach((b, i) => b.addEventListener('click', () => selectTab(i)));
lore.querySelector('.lore__tabs').addEventListener('keydown', (e) => {
  const i = tabButtons.indexOf(document.activeElement);
  if (e.key === 'ArrowRight') selectTab((i + 1) % tabs.length, true);
  if (e.key === 'ArrowLeft') selectTab((i - 1 + tabs.length) % tabs.length, true);
});
selectTab(0);

/* --------------------------------------------------------- floating candles */
const candles = document.querySelector('.candles');
if (candles) {
  const narrow = innerWidth < 700;
  const n = narrow ? 10 : 26;
  candles.innerHTML = Array.from({ length: n }, () => {
    // Keep clear of the nav and of the title in the middle. Phones have no
    // room at the sides, so there the candles float in the upper corners.
    const side = Math.random() < 0.5;
    const x = narrow ? (side ? 3 + Math.random() * 24 : 73 + Math.random() * 24) : (side ? 2 + Math.random() * 28 : 70 + Math.random() * 28);
    const y = narrow ? 12 + Math.random() * 22 : 14 + Math.random() * 58;
    const s = (narrow ? 0.45 : 0.55) + Math.random() * 0.6;
    return `<span class="candle" style="--x:${x.toFixed(1)}%;--y:${y.toFixed(1)}%;--s:${s.toFixed(2)};--d:${(5 + Math.random() * 5).toFixed(1)}s;--f:${(Math.random() * -6).toFixed(1)}s"></span>`;
  }).join('');
}

renderCards();
renderProfile();
// Open a ceremony straight from a link such as /sorting-hat#house.
if (ORDER.includes(location.hash.slice(1))) open(location.hash.slice(1));
