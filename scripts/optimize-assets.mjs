// Builds the web-ready media in assets/ from the originals in raw-assets/.
// Needs only Node and ffmpeg (with libwebp + libx264) on PATH. Re-run after
// adding or replacing an original:  npm run optimize   (add --force to redo all)
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync, statSync, unlinkSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const RAW = join(root, 'raw-assets');
const OUT = join(root, 'assets');
const force = process.argv.includes('--force');

// [source file in raw-assets/img, output name, widths, webp quality]
const images = [
  // Backgrounds: these paint first, so they also get an inline placeholder (lqip).
  ['px-Backdrop.png', 'hero-backdrop', [960, 1440, 2000], 72, true],
  ['px-bushes-r.png', 'hero-bushes-r', [960, 1440, 2000], 75],
  ['px-bushes-l.png', 'hero-bushes-l', [960, 1440, 2000], 75],
  ['px-wizF.png', 'hero-wizard', [960, 1440, 2000], 80],
  ['bgL3.png', 'bg-library', [960, 1440, 2000], 72, true],
  ['bg-alumni.png', 'bg-alumni', [960, 1536], 76, true], // 1536 is the original's full width
  ['bgO.jpg', 'bg-owls', [540], 80, true],
  // Content
  ['logo.png', 'logo', [600, 1000], 85],
  ['Houses.png', 'houses', [800, 1280], 80],
  ['owLetter-ld.png', 'owl-letter', [200], 85],
  ['HP-p1.png', 'page-1', [400], 78],
  ['HP-p2.png', 'page-2', [400], 78],
  ['HP-p3.png', 'page-3', [400], 78],
  ...[1, 2, 3, 4, 5, 6, 7].map((n) => [`HP-b${n}.png`, `book-hp${n}`, [320, 440, 600], 78]),
  ['HP-CursedChild.png', 'book-hp8', [320, 440, 600], 78, true],
  ...[1, 2, 3].map((n) => [`FB-b${n}.png`, `book-fb${n}`, [320, 440, 600], 78]),
  ...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => [`HP-m${n}.png`, `movie-hp${n}`, [400, 480, 720], 76, true]),
  ...[1, 2, 3].map((n) => [`FB-m${n}.png`, `movie-fb${n}`, [400, 480, 720], 76, true]),
  ...[1, 2, 3, 4].map((n) => [`HP-g${n}.png`, `game-${n}`, [480, 800], 78]),
  ['Harry-Potter-character.png', 'char-harry', [320, 500], 80],
  ['Hermione-Granger-character.png', 'char-hermione', [320, 500], 80],
  ['Ron-character.png', 'char-ron', [320, 500], 80],
  ['Neville-Character.png', 'char-neville', [320, 500], 80],
  // From the fandom wiki (scripts/fetch-web-images.mjs): character portraits and common rooms.
  ...webImages(),
  // Order of Merlin card covers for every house, made by scripts/make-covers.mjs.
  ...coverImages(),
];

function coverImages() {
  const dir = join(RAW, 'covers');
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((f) => f.endsWith('.png'))
    .map((file) => [`../covers/${file}`, `cover-${file.replace(/\.png$/, '')}`, [320, 500], 78]);
}

function webImages() {
  const dir = join(RAW, 'web');
  if (!existsSync(dir)) return [];
  const out = [];
  for (const file of readdirSync(dir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f))) {
    const name = file.replace(/\.[^.]+$/, '');
    if (name.startsWith('room-')) out.push([`../web/${file}`, name, [960, 1600], 70, true]);
    else out.push([`../web/${file}`, `portrait-${name}`, [240, 480, 640, 900], 80]);
  }
  return out;
}

// Hover previews: small and short, with quiet stereo sound for the unmute button. [source in raw-assets/vids, output name]
const previews = [
  ['HP/1/Harry&Snape.mp4', 'hp1'],
  ['HP/2/main/clip-001.mp4', 'hp2'],
  ['HP/3/main/clip-004.mp4', 'hp3'],
  ['HP/4/main/clip-018.mp4', 'hp4'],
  ['HP/5/main/clip-002.mp4', 'hp5'],
  ['HP/6/main/clip-005.mp4', 'hp6'],
  ['HP/7/main/clip-003.mp4', 'hp7'],
  ['HP/8/main/clip-001.mp4', 'hp8'],
  ['FB/1/main/clip-001.mp4', 'fb1'],
  ['FB/2/main/clip-001.mp4', 'fb2'],
  ['FB/3/main/clip-005.mp4', 'fb3'],
];

// Decorative fonts actually used by the CSS: [source, output]. They ship as
// WOFF2 (about half the size), converted with Python's fontTools:
//   pip install fonttools brotli   (or set PYTHON to a Python that has them)
// Without it the existing WOFF2 files are kept as they are.
const fonts = [
  ['Crimes of Grindelwald.otf', 'grindelwald.woff2'],
  ['Animales Fantastic.otf', 'beasts.woff2'],
  ['HarryPotter.ttf', 'harry-potter.woff2'],
  ['jlrsnitch.ttf', 'snitch.woff2'],
  ['WizardWorldSimplified-Kxr7.ttf', 'wizarding-world.woff2'],
];
const PYTHON = process.env.PYTHON || 'python';

function ff(args) {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
  if (r.status !== 0) throw new Error('ffmpeg failed: ' + args.join(' '));
}
const fresh = (src, out) => !force && existsSync(out) && statSync(out).mtimeMs >= statSync(src).mtimeMs;
const kb = (f) => (statSync(f).size / 1024).toFixed(0) + ' KB';

mkdirSync(join(OUT, 'img'), { recursive: true });
mkdirSync(join(OUT, 'video'), { recursive: true });
mkdirSync(join(OUT, 'fonts'), { recursive: true });

const lqipFile = join(OUT, 'img', 'lqip.json');
const lqip = existsSync(lqipFile) ? JSON.parse(readFileSync(lqipFile, 'utf8')) : {};

for (const [src, name, widths, q, placeholder] of images) {
  const input = join(RAW, 'img', src);
  for (const w of widths) {
    const out = join(OUT, 'img', `${name}-${w}.webp`);
    if (fresh(input, out)) continue;
    // yuva420p keeps transparency for the layered hero PNGs.
    ff(['-i', input, '-vf', `scale='min(${w},iw)':-2:flags=lanczos,format=yuva420p`, '-c:v', 'libwebp', '-quality', String(q), '-compression_level', '6', out]);
    console.log('img  ', `${name}-${w}.webp`, kb(out));
  }
  if (placeholder && (force || !lqip[name])) {
    const tmp = join(OUT, 'img', `.${name}-lqip.webp`);
    ff(['-i', input, '-vf', 'scale=32:-2:flags=area', '-c:v', 'libwebp', '-quality', '40', tmp]);
    lqip[name] = 'data:image/webp;base64,' + readFileSync(tmp).toString('base64');
    unlinkSync(tmp);
  }
}
writeFileSync(lqipFile, JSON.stringify(lqip, null, 2));

// The share preview used by og:image / twitter:image.
{
  const input = join(RAW, 'img', 'preview.png');
  const out = join(OUT, 'img', 'preview.jpg');
  if (!fresh(input, out)) {
    ff(['-i', input, '-vf', 'scale=1200:-2:flags=lanczos', '-q:v', '4', out]);
    console.log('img  ', 'preview.jpg', kb(out));
  }
}

// Many clips have letterbox bars baked in; find them so the preview fills its card.
function detectCrop(input) {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-ss', '2', '-i', input, '-t', '12', '-vf', 'cropdetect=limit=24:round=2', '-an', '-f', 'null', '-'], { encoding: 'utf8' });
  const crops = [...(r.stderr || '').matchAll(/crop=(\d+):(\d+):(\d+):(\d+)/g)].map((m) => m.slice(1).map(Number));
  if (!crops.length) return '';
  // Use the largest area seen, so bright frames don't get over-cropped.
  const [w, h, x, y] = crops.reduce((a, b) => (b[0] * b[1] > a[0] * a[1] ? b : a));
  return w * h < 1920 * 1080 * 0.97 ? `crop=${w}:${h}:${x}:${y},` : '';
}

for (const [src, name] of previews) {
  const input = join(RAW, 'vids', src);
  const out = join(OUT, 'video', `${name}.mp4`);
  if (fresh(input, out)) continue;
  ff(['-i', input, '-t', '20', '-c:a', 'aac', '-b:a', '96k', '-ac', '2', '-af', 'afade=t=out:st=19:d=1', '-vf', `${detectCrop(input)}scale=640:-2:flags=lanczos,fps=24`, '-c:v', 'libx264', '-preset', 'slow', '-crf', '30',
    '-profile:v', 'main', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out]);
  console.log('video', `${name}.mp4`, kb(out));
}

// The landing-page feature video keeps its sound and gets a poster frame.
{
  const input = join(RAW, 'vids', 'WandsReady.mp4');
  const out = join(OUT, 'video', 'wands-ready.mp4');
  if (!fresh(input, out)) {
    ff(['-i', input, '-vf', 'scale=1280:-2:flags=lanczos', '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-profile:v', 'high',
      '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', out]);
    console.log('video', 'wands-ready.mp4', kb(out));
  }
  const poster = join(OUT, 'img', 'wands-ready-poster.webp');
  if (!fresh(input, poster)) {
    ff(['-ss', '1', '-i', input, '-frames:v', '1', '-vf', 'scale=1280:-2', '-c:v', 'libwebp', '-quality', '70', poster]);
    console.log('img  ', 'wands-ready-poster.webp', kb(poster));
  }
  // A smaller poster for phones (see data-poster-small in index.html).
  const small = join(OUT, 'img', 'wands-ready-poster-640.webp');
  if (!fresh(input, small)) {
    ff(['-ss', '1', '-i', input, '-frames:v', '1', '-vf', 'scale=640:-2:flags=lanczos', '-c:v', 'libwebp', '-quality', '72', small]);
    console.log('img  ', 'wands-ready-poster-640.webp', kb(small));
  }
}

// House crests for the Sorting Hat page, cut from the houses banner:
// [house, x, y] of a 180px square around each crest in Houses.png (1280×370).
const crests = [['slytherin', 58, 93], ['ravenclaw', 388, 92], ['gryffindor', 708, 93], ['hufflepuff', 1035, 93]];
{
  const input = join(RAW, 'img', 'Houses.png');
  for (const [house, x, y] of crests) {
    const out = join(OUT, 'img', `crest-${house}-180.webp`);
    if (fresh(input, out)) continue;
    ff(['-i', input, '-vf', `crop=180:180:${x}:${y}`, '-c:v', 'libwebp', '-quality', '82', out]);
    console.log('img  ', `crest-${house}-180.webp`, kb(out));
  }
}

for (const [src, name] of fonts) {
  const out = join(OUT, 'fonts', name);
  const input = join(RAW, 'fonts', src);
  if (fresh(input, out)) continue;
  const py = 'import sys\nfrom fontTools.ttLib import TTFont\nf = TTFont(sys.argv[1])\nf.flavor = "woff2"\nf.save(sys.argv[2])';
  const res = spawnSync(PYTHON, ['-c', py, input, out], { stdio: 'inherit' });
  if (res.status === 0) console.log('font ', name, kb(out));
  else console.warn(`font  ${name}: skipped (needs fontTools and brotli for ${PYTHON})`);
}
// Inline each background's tiny placeholder into the pages that use it:
//   <div ... data-lqip="name" style="background-image:url(...)">
const pagesToFill = [
  ...readdirSync(root).filter((f) => f.endsWith('.html')),
  ...['characters', 'books'].flatMap((d) => (existsSync(join(root, d)) ? readdirSync(join(root, d)).filter((f) => f.endsWith('.html')).map((f) => `${d}/${f}`) : [])),
];
for (const page of pagesToFill) {
  const file = join(root, page);
  const html = readFileSync(file, 'utf8');
  const next = html.replace(/data-lqip="([\w-]+)" style="background-image:url\([^)]*\)"/g,
    (m, name) => (lqip[name] ? `data-lqip="${name}" style="background-image:url(${lqip[name]})"` : m));
  if (next !== html) { writeFileSync(file, next); console.log('lqip ', page); }
}
console.log('done');
