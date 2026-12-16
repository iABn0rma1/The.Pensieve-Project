// Downloads the character portraits and common-room backdrops from the
// Harry Potter fandom wiki (each page's lead image) into raw-assets/web/,
// and records where each came from in raw-assets/web/sources.json.
//   node scripts/fetch-web-images.mjs        (skips files already present)
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(root, 'raw-assets', 'web');
mkdirSync(OUT, { recursive: true });

// [local name, wiki page title]
const pages = [
  ['harry', 'Harry Potter'], ['hermione', 'Hermione Granger'], ['ron', 'Ronald Weasley'], ['neville', 'Neville Longbottom'],
  ['draco', 'Draco Malfoy'], ['snape', 'Severus Snape'], ['bellatrix', 'Bellatrix Lestrange'], ['slughorn', 'Horace Slughorn'],
  ['luna', 'Luna Lovegood'], ['cho', 'Cho Chang'], ['flitwick', 'Filius Flitwick'], ['lockhart', 'Gilderoy Lockhart'],
  ['cedric', 'Cedric Diggory'], ['newt', 'Newton Scamander'], ['tonks', 'Nymphadora Tonks'], ['sprout', 'Pomona Sprout'],
  ['room-gryffindor', 'Gryffindor common room'], ['room-slytherin', 'Slytherin common room'],
  ['room-ravenclaw', 'Ravenclaw common room'], ['room-hufflepuff', 'Hufflepuff Basement'],
];

// Where a page's lead image is too small, use a specific file from that page instead.
const overrides = {
  harry: 'Harry_Potter_HBPF_promo_2.jpg',
  ron: 'DH1_Ron_Weasley_promo_01.jpg', // head and shoulders; the lead image is a tight close-up
};

const UA = { 'User-Agent': 'The-Pensieve-Project/2.0 (fan site asset script)' };
const api = 'https://harrypotter.fandom.com/api.php?action=query&prop=pageimages&piprop=original&redirects=1&format=json&titles=';
const res = await fetch(api + encodeURIComponent(pages.map((p) => p[1]).join('|')), { headers: UA });
const data = await res.json();

// Map each requested title through normalisation and redirects to its page.
const alias = new Map();
for (const r of [...(data.query.normalized || []), ...(data.query.redirects || [])]) alias.set(r.from, r.to);
const resolve = (t) => { let seen = 0; while (alias.has(t) && seen++ < 5) t = alias.get(t); return t; };
const byTitle = new Map(Object.values(data.query.pages).map((p) => [p.title, p]));

async function fileUrl(file) {
  const r = await fetch(`https://harrypotter.fandom.com/api.php?action=query&prop=imageinfo&iiprop=url|size&format=json&titles=File:${encodeURIComponent(file)}`, { headers: UA });
  const info = Object.values((await r.json()).query.pages)[0].imageinfo?.[0];
  return info && { source: info.url, width: info.width, height: info.height };
}

const sources = {};
for (const [name, title] of pages) {
  const page = byTitle.get(resolve(title));
  if (page && overrides[name]) page.original = await fileUrl(overrides[name]);
  const src = page?.original?.source;
  if (!src) { console.warn('no image for', title); continue; }
  const pageUrl = `https://harrypotter.fandom.com/wiki/${encodeURIComponent(page.title.replaceAll(' ', '_'))}`;
  // The wiki can serve a .jpg URL as WebP, so name files by what they contain.
  const have = ['jpg', 'jpeg', 'png', 'webp'].map((e) => `${name}.${e}`).find((f) => existsSync(join(OUT, f)));
  if (have) { sources[name] = { page: pageUrl, image: src, file: have }; continue; }
  const img = await fetch(src, { headers: UA });
  if (!img.ok) { console.warn('download failed', title, img.status); continue; }
  const buf = Buffer.from(await img.arrayBuffer());
  const ext = buf.subarray(8, 12).toString() === 'WEBP' ? 'webp' : buf[0] === 0x89 ? 'png' : 'jpg';
  writeFileSync(join(OUT, `${name}.${ext}`), buf);
  sources[name] = { page: pageUrl, image: src, file: `${name}.${ext}` };
  console.log('saved', `${name}.${ext}`, `${page.original.width}x${page.original.height}`);
}
writeFileSync(join(OUT, 'sources.json'), JSON.stringify(sources, null, 2));
