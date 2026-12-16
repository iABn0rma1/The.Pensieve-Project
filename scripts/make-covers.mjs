// Builds the Order of Merlin card covers for every house, in one style: the portrait in
// warm sepia with the house colour washed through it, the house common room
// ghosted behind with drifting smoke, film grain, a vignette, and a
// handwritten tagline under the card's name label.
//
// Reads raw-assets/web/ (portraits and common rooms from fetch-web-images) and
// writes 500x700 masters to raw-assets/covers/. Then run `npm run optimize`,
// which turns them into assets/img/cover-<id>-320.webp and -500.webp.
//
// Needs ffmpeg on PATH and the Segoe Script font (installed with Windows), or
// another script font: set COVER_FONT to its .ttf path.
//   npm run covers            all characters
//   npm run covers -- luna    just the ones named
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const WEB = join(root, 'raw-assets', 'web');
const OUT = join(root, 'raw-assets', 'covers');
const FONT = process.env.COVER_FONT || 'C:/Windows/Fonts/segoesc.ttf';
const W = 500, H = 700;

// The colour each house washes through its covers.
const tint = { gryffindor: '0x8b1a1a', slytherin: '0x2a623d', ravenclaw: '0x3a5cbf', hufflepuff: '0xb8860b' };

// photo and room: files in raw-assets/web. px: where to crop across a wide
// photo (0 left, 1 right). crop: [x, y, w, h] as fractions, to zoom in first.
// key: make a plain studio background see-through so the room shows instead.
// keep: [x, y, rx, ry] the oval (fractions of the card) kept solid when keying.
// fit: shrink a close-up to this share of the card's width, standing at the
//      bottom with the room around it.
const covers = [
  { id: 'harry', house: 'gryffindor', photo: 'harry.jpg', tag: 'The boy who lived', px: 0.3 },
  { id: 'hermione', house: 'gryffindor', photo: 'hermione.jpg', tag: 'Brightest witch of her age', px: 0.5, key: '0xffffff', keep: [0.5, 0.5, 0.42, 0.55] },
  { id: 'ron', house: 'gryffindor', photo: 'ron.webp', tag: 'Weasley is our king!', px: 0.5, crop: [0.3, 0, 0.66, 0.7] },
  { id: 'neville', house: 'gryffindor', photo: 'neville.jpg', tag: 'The true Gryffindor', px: 0.5 },
  { id: 'draco', house: 'slytherin', photo: 'draco.png', tag: 'My father will hear about this', px: 0.5 },
  { id: 'snape', house: 'slytherin', photo: 'snape.jpg', tag: 'Always.', px: 0.5 },
  { id: 'bellatrix', house: 'slytherin', photo: 'bellatrix.png', tag: 'I killed Sirius Black!', px: 0.5 },
  { id: 'slughorn', house: 'slytherin', photo: 'slughorn.jpg', tag: 'Collector of talent', px: 0.5 },
  { id: 'luna', house: 'ravenclaw', photo: 'luna.jpg', tag: 'Just as sane as I am', px: 0.42 },
  { id: 'cho', house: 'ravenclaw', photo: 'cho.jpg', tag: 'Ravenclaw Seeker', px: 0.5 },
  { id: 'flitwick', house: 'ravenclaw', photo: 'flitwick.png', tag: 'Swish and flick!', px: 0.5, crop: [0.1, 0, 0.82, 0.78] },
  { id: 'lockhart', house: 'ravenclaw', photo: 'lockhart.jpg', tag: 'Celebrity is as celebrity does', px: 0.45 },
  { id: 'cedric', house: 'hufflepuff', photo: 'cedric.png', tag: 'Hogwarts champion', px: 0.55 },
  { id: 'newt', house: 'hufflepuff', photo: 'newt.png', tag: 'Worrying means you suffer twice', px: 0.5 },
  { id: 'tonks', house: 'hufflepuff', photo: 'tonks.jpg', tag: 'Wotcher, Harry!', px: 0.5, key: '0xffffff' },
  { id: 'sprout', house: 'hufflepuff', photo: 'sprout.jpg', tag: 'Earmuffs on!', px: 0.5 },
];
const rooms = { gryffindor: 'room-gryffindor.jpeg', slytherin: 'room-slytherin.jpeg', ravenclaw: 'room-ravenclaw.png', hufflepuff: 'room-hufflepuff.jpg' };

if (!existsSync(FONT)) {
  console.error(`Tagline font not found: ${FONT}\nSet COVER_FONT to the path of a script .ttf font.`);
  process.exit(1);
}
const only = process.argv.slice(2);
const work = mkdtempSync(join(tmpdir(), 'pensieve-covers-'));
copyFileSync(FONT, join(work, 'tag.ttf')); // ffmpeg's text filter wants a plain relative path
mkdirSync(OUT, { recursive: true });

try {
  for (const c of covers.filter((c) => !only.length || only.includes(c.id))) {
    writeFileSync(join(work, `${c.id}.txt`), c.tag);
    const zoom = c.crop ? `crop=iw*${c.crop[2]}:ih*${c.crop[3]}:iw*${c.crop[0]}:ih*${c.crop[1]},` : '';
    const key = c.key ? `colorkey=${c.key}:0.16:0.12,` : '';
    const k = c.keep || [0.5, 0.56, 0.36, 0.5]; // oval kept solid when keying
    const size = Math.min(34, Math.floor(760 / c.tag.length)); // long taglines get smaller
    const graph = [
      // the common room behind: blurred and washed out, with drifting smoke screened over it
      `[1]scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},gblur=sigma=6,eq=brightness=-0.04:saturation=0.6,format=gbrp[bg]`,
      `color=c=gray:s=${W}x${H},noise=alls=100:allf=u,gblur=sigma=38,eq=contrast=3.2:brightness=-0.22,format=gbrp[smoke]`,
      `[bg][smoke]blend=all_mode=screen:all_opacity=0.55,format=rgba[bg2]`,
      // the portrait, faded out at the foot and soft at the sides so it melts into the room
      c.fit
        ? `[0]format=rgba,${zoom}${key}scale=${Math.round(W * c.fit)}:-2,pad=${W}:${H}:(ow-iw)/2:oh-ih:color=black@0,crop=${W}:${H},split[p][pa]`
        : `[0]format=rgba,${zoom}${key}scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H}:(iw-${W})*${c.px}:0,split[p][pa]`,
      // with a keyed background, an oval around the figure stays solid so bright
      // skin and hair are not keyed out with the backdrop
      c.key
        ? `[pa]alphaextract,format=gray[ak];color=c=black:s=${W}x${H},format=gray,geq=lum='255*clip((1-hypot((X-${k[0]}*W)/(${k[2]}*W),(Y-${k[1]}*H)/(${k[3]}*H)))/0.18,0,1)'[keep];[ak][keep]blend=all_mode=lighten[a0]`
        : `[pa]alphaextract,format=gray[a0]`,
      `color=c=white:s=${W}x${H},format=gray,geq=lum='255*clip((0.97*H-Y)/(0.4*H),0,1)*clip(min(X,W-X)/(0.16*W),0,1)'[mask]`,
      `[a0][mask]blend=all_mode=multiply[a1]`,
      `[p][a1]alphamerge[pm]`,
      `[bg2][pm]overlay=0:0,format=gbrp[comp]`,
      // warm sepia, then the house colour washed through it
      `[comp]eq=saturation=0.3:contrast=1.05:gamma=1.12,colorbalance=rs=0.05:gs=0.02:bs=-0.05:rm=0.04:bm=-0.03,format=gbrp[sep]`,
      `color=c=${tint[c.house]}:s=${W}x${H},format=gbrp[tint]`,
      `[sep][tint]blend=all_mode=softlight:all_opacity=0.6,format=rgba[toned]`,
      // a darker foot for the lettering, a vignette and film grain
      `color=c=black:s=${W}x${H},format=rgba,geq=r=0:g=0:b=0:a='255*clip((Y-0.66*H)/(0.34*H),0,1)*0.75'[foot]`,
      `[toned][foot]overlay,vignette=angle=PI/5,noise=alls=9:allf=u[look]`,
      // the card shows the name, so the cover carries only the tagline, low down
      `[look]drawtext=fontfile=tag.ttf:textfile=${c.id}.txt:fontsize=${size}:fontcolor=white:x=(w-tw)/2:y=h-70:shadowcolor=black@0.8:shadowx=0:shadowy=2[out]`,
    ].join(';');
    execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y',
      '-i', join(WEB, c.photo), '-i', join(WEB, rooms[c.house]),
      '-filter_complex', graph, '-map', '[out]', '-frames:v', '1', join(OUT, `${c.id}.png`)],
      { cwd: work, stdio: ['ignore', 'inherit', 'inherit'] });
    console.log('cover', c.id);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
