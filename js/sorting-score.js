// Turns a ceremony's answers into a result. Kept apart from the page code so
// the scoring can be tested and simulated on its own.
import { HOUSES, WOODS, CORES, FLEX, PATRONUSES, FAMILIARS, QUIZZES } from './sorting-data.js';

// An answer gives points to every house, trait or animal it genuinely fits
// (3 defining, 2 clear, 1 minor), so some keys collect more points across a
// bank than others. Each key's points are weighted by how many it gets on
// average per question in the whole bank, so no result wins just because the
// questions mention it more often.
const RESULT_KEYS = {
  house: Object.keys(HOUSES),
  wand: ['brave', 'loyal', 'clever', 'ambitious', 'gentle', 'protective', 'curious', 'fierce', ...Object.keys(CORES).map((c) => `core:${c}`)],
  patronus: ['protective', 'playful', 'clever', 'loyal', 'free', 'fierce', 'calm', 'gentle'],
  familiar: Object.keys(FAMILIARS),
};
function bankWeights(type) {
  const keys = RESULT_KEYS[type];
  const totals = Object.fromEntries(keys.map((k) => [k, 0]));
  for (const q of QUIZZES[type].questions) for (const o of q.options) for (const [k, v] of Object.entries(o.score)) if (k in totals) totals[k] += v;
  // Cores are only weighed against each other, traits against traits.
  const groups = type === 'wand' ? [keys.filter((k) => !k.startsWith('core:')), keys.filter((k) => k.startsWith('core:'))] : [keys];
  const w = {};
  for (const g of groups) {
    const avg = g.reduce((n, k) => n + totals[k], 0) / g.length;
    for (const k of g) w[k] = totals[k] ? avg / totals[k] : 1;
  }
  return w;
}
export const WEIGHTS = Object.fromEntries(Object.keys(RESULT_KEYS).map((t) => [t, bankWeights(t)]));

function tally(answers, quiz, weights = {}) {
  const sum = {};
  answers.forEach((choice, i) => {
    const opt = quiz.questions[i].options[choice];
    for (const [k, v] of Object.entries(opt.score)) sum[k] = (sum[k] || 0) + v * (weights[k] ?? 1);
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

// Weighted totals closer than half a point count as a tie: points come in
// whole numbers, so a closer gap only reflects the weights, and the weights
// must not settle ties on their own.
const TIE = 0.5;

// Highest score wins; a tie goes to whichever the latest answers favoured.
function winner(keys, sum, answers, quiz) {
  const best = Math.max(...keys.map((k) => sum[k] || 0));
  const tied = keys.filter((k) => best - (sum[k] || 0) < TIE);
  for (let i = answers.length - 1; i >= 0 && tied.length > 1; i--) {
    const s = quiz.questions[i].options[answers[i]].score;
    const top = Math.max(...tied.map((k) => s[k] || 0));
    if (top > 0) return tied.find((k) => (s[k] || 0) === top);
  }
  return tied[0];
}

const TRAIT_ONLY = (sum) => Object.fromEntries(Object.entries(sum).filter(([k]) => !k.includes(':') && k !== 'len' && k !== 'flex'));

export const SCORERS = {
  house(answers, quiz) {
    const keys = Object.keys(HOUSES);
    const sum = tally(answers, quiz, WEIGHTS.house);
    const total = keys.reduce((n, k) => n + (sum[k] || 0), 0) || 1;
    const pct = Object.fromEntries(keys.map((k) => [k, Math.round(((sum[k] || 0) / total) * 100)]));
    return { id: winner(keys, sum, answers, quiz), pct };
  },
  wand(answers, quiz) {
    const raw = tally(answers, quiz);
    const sum = tally(answers, quiz, WEIGHTS.wand);
    const traits = TRAIT_ONLY(sum);
    const wood = WOODS.map((w) => [w.id, similarity(traits, w.traits)]).sort((a, b) => b[1] - a[1])[0][0];
    const cores = Object.keys(CORES);
    const best = Math.max(...cores.map((c) => sum[`core:${c}`] || 0));
    const tied = cores.filter((c) => best - (sum[`core:${c}`] || 0) < TIE);
    // Ties lean on temperament: fierce → dragon, curious → phoenix, otherwise unicorn.
    const core = tied.length === 1 ? tied[0]
      : tied.includes('dragon') && (traits.fierce || 0) >= (traits.curious || 0) && traits.fierce ? 'dragon'
        : tied.includes('phoenix') && traits.curious ? 'phoenix' : tied.includes('unicorn') ? 'unicorn' : tied[0];
    const t = TRAIT_ONLY(raw);
    const inches = 11 + (raw.len || 0) * 0.75 + ((t.fierce || 0) + (t.ambitious || 0) - (t.gentle || 0)) * 0.125;
    const length = Math.min(14.5, Math.max(9, Math.round(inches * 4) / 4));
    // Flexibility: the flexibility answer (-2 to 2) sets the direction, and the
    // temperament fine-tunes it: curious and gentle people bend, loyal and
    // fierce ones hold firm. All seven steps of FLEX can come up.
    const bend = (t.curious || 0) + (t.gentle || 0), hold = (t.loyal || 0) + (t.fierce || 0);
    const tilt = bend + hold ? (bend - hold) / (bend + hold) : 0;
    const flex = FLEX[Math.min(6, Math.max(0, Math.round(3 + (raw.flex || 0) * 1.2 + tilt)))];
    return { wood, core, length, flex };
  },
  patronus(answers, quiz) {
    const sum = tally(answers, quiz, WEIGHTS.patronus);
    const ranked = PATRONUSES.map((p) => [p.id, similarity(sum, p.traits)]).sort((a, b) => b[1] - a[1]);
    return { id: ranked[0][0] };
  },
  familiar(answers, quiz) {
    const keys = Object.keys(FAMILIARS);
    return { id: winner(keys, tally(answers, quiz, WEIGHTS.familiar), answers, quiz) };
  },
};
