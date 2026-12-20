// A full-screen ceremony: a canvas scene with lines of text and questions on
// top of it. Each ceremony's scene (js/forest.js, …) draws on the canvas and
// uses this shell to talk to the visitor.
//   const exp = createExperience({ title, music, onClose });
//   await exp.say(['Line one', 'Line two'], { button: 'Continue' });
//   const choice = await exp.ask(question, options);   // index of the option
//   exp.showResult(html); exp.close();

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const wait = (ms) => new Promise((r) => setTimeout(r, reduceMotion ? Math.min(ms, 200) : ms));

const SOUND_ON = '<svg class="icon-on" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>';
const SOUND_OFF = '<svg class="icon-off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m23 9-6 6"/><path d="m17 9 6 6"/></svg>';

export function createExperience({ title, kind, music, musicOn, onMusicToggle, onClose }) {
  const el = document.createElement('div');
  el.className = `exp exp--${kind}`;
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', title);
  el.innerHTML = `
    <canvas class="exp__canvas" aria-hidden="true"></canvas>
    <div class="exp__shade" aria-hidden="true"></div>
    <div class="exp__bar">
      <p class="exp__title">${esc(title)}</p>
      <p class="exp__progress" aria-hidden="true"></p>
      <button class="exp__btn exp__sound" type="button">${SOUND_ON}${SOUND_OFF}</button>
      <button class="exp__btn exp__close" type="button" aria-label="Leave the ceremony">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
      </button>
    </div>
    <div class="exp__stage" aria-live="polite"></div>`;
  document.body.append(el);
  document.documentElement.classList.add('exp-open');

  const canvas = el.querySelector('.exp__canvas');
  const stage = el.querySelector('.exp__stage');
  const progress = el.querySelector('.exp__progress');
  const soundBtn = el.querySelector('.exp__sound');
  const before = document.activeElement;
  let closed = false;
  let sound = musicOn;
  let pending = null; // reject() of whatever say()/ask() is waiting

  const showSound = () => {
    soundBtn.setAttribute('aria-pressed', String(sound));
    soundBtn.setAttribute('aria-label', sound ? 'Turn music off' : 'Turn music on');
  };
  showSound();
  soundBtn.addEventListener('click', () => { sound = !sound; onMusicToggle?.(sound); showSound(); });

  // Keep keyboard focus inside the ceremony; Escape leaves it.
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    const items = [...el.querySelectorAll('button:not([disabled]), [tabindex="0"]')];
    if (!items.length) return;
    const first = items[0], last = items.at(-1);
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  el.querySelector('.exp__close').addEventListener('click', () => close());

  // Swap what is on the stage with a short fade.
  async function show(html) {
    if (stage.innerHTML && !reduceMotion) {
      stage.classList.add('is-leaving');
      await wait(380);
    }
    if (closed) throw new Error('closed');
    stage.innerHTML = html;
    stage.classList.remove('is-leaving');
  }

  function guard(promise) {
    return new Promise((resolve, reject) => {
      pending = reject;
      promise.then(resolve, reject).finally(() => { if (pending === reject) pending = null; });
    });
  }

  const api = {
    el, canvas, stage,
    get closed() { return closed; },
    get sound() { return sound; },
    setProgress(text) { progress.textContent = text; },

    // Lines of narration, one after another. With `button`, waits for a click;
    // otherwise each line stays `hold` ms.
    say(lines, { button, hold = 2600, cls = '' } = {}) {
      return guard((async () => {
        for (let i = 0; i < lines.length; i++) {
          const last = i === lines.length - 1;
          await show(`<p class="exp__line ${cls}">${esc(lines[i])}</p>${last && button ? `<button type="button" class="exp__cta">${esc(button)}</button>` : ''}`);
          if (last && button) {
            const btn = stage.querySelector('.exp__cta');
            btn.focus({ preventScroll: true });
            await new Promise((r) => btn.addEventListener('click', r, { once: true }));
          } else {
            await wait(hold + lines[i].length * 25);
          }
          if (closed) throw new Error('closed');
        }
      })());
    },

    // A question with its options as glowing words. Resolves with the index
    // (in `options`) the visitor chose. Number keys 1–4 also choose.
    ask(question, options) {
      return guard((async () => {
        await show(`
          <h2 class="exp__q" tabindex="-1">${esc(question)}</h2>
          <ol class="exp__options">
            ${options.map((o, n) => `<li style="--i:${n}"><button type="button" class="exp__option" data-n="${n}">${esc(o)}</button></li>`).join('')}
          </ol>`);
        stage.querySelector('.exp__q').focus({ preventScroll: true });
        return new Promise((resolve) => {
          const pick = (n) => {
            const btn = stage.querySelector(`[data-n="${n}"]`);
            if (!btn) return;
            stage.querySelectorAll('.exp__option').forEach((b) => { b.disabled = true; b.classList.toggle('is-chosen', b === btn); });
            el.removeEventListener('keydown', keys);
            setTimeout(() => resolve(n), reduceMotion ? 0 : 450);
          };
          const keys = (e) => { const n = Number(e.key); if (n >= 1 && n <= options.length) pick(n - 1); };
          el.addEventListener('keydown', keys);
          stage.addEventListener('click', (e) => { const b = e.target.closest('.exp__option'); if (b) pick(+b.dataset.n); });
        });
      })());
    },

    hint(text) { return show(text ? `<p class="exp__hint">${esc(text)}</p>` : ''); },

    // The result, with buttons whose clicks the caller handles (data-action).
    async showResult(html) {
      await show(`<div class="exp__result">${html}</div>`);
      stage.querySelector('h2')?.setAttribute('tabindex', '-1');
      stage.querySelector('h2')?.focus({ preventScroll: true });
    },

    close,
  };

  function close() {
    if (closed) return;
    closed = true;
    pending?.(new Error('closed'));
    music?.fadeOut(0.8);
    el.classList.add('is-closing');
    document.documentElement.classList.remove('exp-open');
    setTimeout(() => el.remove(), reduceMotion ? 0 : 500);
    before?.focus?.({ preventScroll: true });
    onClose?.();
  }

  return api;
}

// Ask every question of a quiz in turn, options shuffled. before(i) runs
// before question i (narration, scene changes); after(i, answers) once it
// is answered. Resolves with each answer's index in the quiz's own order.
export async function askAll(exp, quiz, { before, after } = {}) {
  const answers = [];
  const total = quiz.questions.length;
  for (let i = 0; i < total; i++) {
    exp.setProgress(`${i + 1} / ${total}`);
    await before?.(i, answers);
    const q = quiz.questions[i];
    const order = q.options.map((_, n) => n).sort(() => Math.random() - 0.5);
    const pick = await exp.ask(q.q, order.map((n) => q.options[n].text));
    answers.push(order[pick]);
    await after?.(i, answers);
  }
  exp.setProgress('');
  return answers;
}

// Show the result and hand its buttons (data-action) to the caller.
export async function showResult(exp, html, onAction) {
  await exp.showResult(html);
  exp.el.classList.add('is-result');
  exp.stage.addEventListener('click', (e) => {
    const b = e.target.closest('[data-action]');
    if (b) onAction(b.dataset.action, exp);
  });
}

// Wait until the visitor holds the pointer (or Space/Enter) for `seconds`.
// progress(k) reports 0–1 while holding; it drains when they let go.
export function holdToFinish(exp, seconds, progress) {
  return new Promise((resolve) => {
    let held = false, k = 0, lastT = performance.now();
    const down = (e) => { if (e.target.closest('.exp__bar')) return; e.preventDefault(); held = true; exp.el.classList.add('is-holding'); };
    const up = () => { held = false; exp.el.classList.remove('is-holding'); };
    const keyDown = (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); held = true; } };
    const keyUp = (e) => { if (e.key === ' ' || e.key === 'Enter') held = false; };
    exp.el.addEventListener('pointerdown', down);
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);
    exp.el.addEventListener('keydown', keyDown);
    exp.el.addEventListener('keyup', keyUp);
    exp.el.tabIndex = -1;
    exp.el.focus({ preventScroll: true });
    const cleanup = () => {
      clearInterval(timer);
      exp.el.classList.remove('is-holding');
      exp.el.removeEventListener('pointerdown', down);
      removeEventListener('pointerup', up);
      removeEventListener('pointercancel', up);
      exp.el.removeEventListener('keydown', keyDown);
      exp.el.removeEventListener('keyup', keyUp);
    };
    const timer = setInterval(() => {
      const now = performance.now(), dt = (now - lastT) / 1000;
      lastT = now;
      if (exp.closed) { cleanup(); resolve(false); return; }
      k = held ? Math.min(1, k + dt / (reduceMotion ? 0.3 : seconds)) : Math.max(0, k - dt * 0.8);
      progress?.(k, held);
      if (k >= 1) { cleanup(); resolve(true); }
    }, 30);
  });
}

// Wait for one click or tap anywhere (or Space/Enter); resolves with its position.
export function tapAnywhere(exp) {
  return new Promise((resolve) => {
    const done = (x, y) => { cleanup(); resolve({ x, y }); };
    const down = (e) => { if (e.target.closest('.exp__bar')) return; e.preventDefault(); done(e.clientX, e.clientY); };
    const key = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); done(innerWidth / 2, innerHeight / 2); } };
    const watch = setInterval(() => { if (exp.closed) { cleanup(); resolve(null); } }, 100);
    const cleanup = () => { clearInterval(watch); exp.el.removeEventListener('pointerdown', down); exp.el.removeEventListener('keydown', key); };
    exp.el.addEventListener('pointerdown', down);
    exp.el.addEventListener('keydown', key);
    exp.el.tabIndex = -1;
    exp.el.focus({ preventScroll: true });
  });
}

export { wait, esc, reduceMotion };
