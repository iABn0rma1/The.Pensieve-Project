// POST /api/attempt  { "type": "house" | "wand" | "patronus" | "familiar" }
// Counts ceremony attempts per IP address: 3 per ceremony per day. The 4th
// gets 429 with the time the window resets.
//
// The counts live in this function's memory. Vercel runs several short-lived
// copies of a function and recycles them, so a count can reset early; the
// page also keeps its own count in the browser (js/sorting.js). No IP is
// stored anywhere else or logged.
const LIMIT = 3;
const WINDOW = 24 * 60 * 60 * 1000;
const TYPES = new Set(['house', 'wand', 'patronus', 'familiar']);
const counts = (globalThis.__pensieveAttempts ??= new Map()); // "ip|type" -> { start, count }

const json = (body, status = 200, extra = {}) => Response.json(body, {
  status,
  headers: { 'Cache-Control': 'no-store', ...extra },
});

function clientIp(request) {
  // On Vercel x-forwarded-for is set by the platform, so it can't be spoofed.
  const forwarded = request.headers.get('x-forwarded-for') || '';
  return forwarded.split(',')[0].trim() || request.headers.get('x-real-ip') || 'unknown';
}

function prune(now) {
  if (counts.size < 5000) return;
  for (const [key, entry] of counts) if (now - entry.start >= WINDOW) counts.delete(key);
}

export async function POST(request) {
  let type;
  try { ({ type } = await request.json()); } catch { /* bad body */ }
  if (!TYPES.has(type)) return json({ error: 'Unknown ceremony.' }, 400);

  const now = Date.now();
  prune(now);
  const key = `${clientIp(request)}|${type}`;
  let entry = counts.get(key);
  if (!entry || now - entry.start >= WINDOW) entry = { start: now, count: 0 };

  if (entry.count >= LIMIT) {
    const retryAt = entry.start + WINDOW;
    return json({ ok: false, retryAt }, 429, { 'Retry-After': String(Math.ceil((retryAt - now) / 1000)) });
  }
  entry.count += 1;
  counts.set(key, entry);
  return json({ ok: true, left: LIMIT - entry.count });
}

export function GET() {
  return json({ error: 'Use POST.' }, 405, { Allow: 'POST' });
}
