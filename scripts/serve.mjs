// Tiny local server for previewing the site: no dependencies.
// Supports byte ranges (video seeking) and answers form POSTs with the
// form's action page, the way Netlify does.   npm run dev  [-- --port 5173]
import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { extname, join, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const portArg = process.argv.indexOf('--port');
const port = Number(portArg > -1 ? process.argv[portArg + 1] : process.env.PORT || 5173);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.webp': 'image/webp', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.woff2': 'font/woff2',
  '.ttf': 'font/ttf', '.otf': 'font/otf',
};

createServer((req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (path.endsWith('/')) path += 'index.html';
  let file = normalize(join(root, path));
  // Clean URLs, as on Vercel: /restricted-section serves restricted-section.html.
  if (!extname(file)) { try { if (statSync(file + '.html').isFile()) file += '.html'; } catch {} }
  if (!file.startsWith(root) || file.includes('node_modules') || file.includes(`${normalize('/raw-assets/')}`)) {
    res.writeHead(403).end('Forbidden');
    return;
  }
  let stat;
  try { stat = statSync(file); if (!stat.isFile()) throw 0; } catch { res.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found'); return; }

  const headers = { 'Content-Type': types[extname(file).toLowerCase()] || 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache' };
  if (req.method === 'POST') req.resume(); // form submission: just show the action page

  const range = /bytes=(\d*)-(\d*)/.exec(req.headers.range || '');
  if (range && req.method !== 'POST') {
    const start = range[1] ? Number(range[1]) : Math.max(0, stat.size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), stat.size - 1) : stat.size - 1;
    if (start >= stat.size) { res.writeHead(416, { 'Content-Range': `bytes */${stat.size}` }).end(); return; }
    res.writeHead(206, { ...headers, 'Content-Range': `bytes ${start}-${end}/${stat.size}`, 'Content-Length': end - start + 1 });
    createReadStream(file, { start, end }).pipe(res);
    return;
  }
  res.writeHead(200, { ...headers, 'Content-Length': stat.size });
  if (req.method === 'HEAD') res.end(); else createReadStream(file).pipe(res);
}).listen(port, () => console.log(`The Pensieve is running at http://localhost:${port}/`));
