// Tiny local server for previewing the site: no dependencies.
// Supports byte ranges (video seeking) and answers form POSTs with the
// form's action page, the way Netlify does, and runs the functions in api/
// the way Vercel does.   npm run dev  [-- --port 5173]
import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { extname, join, normalize, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const portArg = process.argv.indexOf('--port');
const port = Number(portArg > -1 ? process.argv[portArg + 1] : process.env.PORT || 5173);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.webp': 'image/webp', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.woff2': 'font/woff2',
  '.ttf': 'font/ttf', '.otf': 'font/otf',
};

// /api/<name> runs api/<name>.js: its exported GET/POST gets a web Request
// and returns a Response, as on Vercel. The client address goes in
// x-forwarded-for, as Vercel sets it.
async function runFunction(req, res, name) {
  const fn = join(root, 'api', `${name}.js`);
  try { statSync(fn); } catch { res.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found'); return; }
  const mod = await import(pathToFileURL(fn).href);
  const handler = mod[req.method];
  if (!handler) { res.writeHead(405).end(); return; }
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const headers = new Headers(Object.entries(req.headers).filter(([, v]) => typeof v === 'string'));
  headers.set('x-forwarded-for', req.socket.remoteAddress || '');
  const request = new Request(`http://localhost:${port}${req.url}`, {
    method: req.method, headers, body: ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks),
  });
  const response = await handler(request);
  res.writeHead(response.status, Object.fromEntries(response.headers));
  res.end(Buffer.from(await response.arrayBuffer()));
}

createServer((req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const fnMatch = /^\/api\/([\w-]+)$/.exec(path);
  if (fnMatch) {
    runFunction(req, res, fnMatch[1]).catch((err) => { console.error(err); if (!res.headersSent) res.writeHead(500); res.end(); });
    return;
  }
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
