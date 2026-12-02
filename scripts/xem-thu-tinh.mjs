// Server tĩnh để mở trang XEM THỬ bài lý thuyết (content/lesson-samples/<bài>/xem-thu/*.html) trong pane trình duyệt của Claude.
// Pane mở file cục bộ thành bản chụp data: → KaTeX (file:///…/node_modules) và ảnh /assets/… không tải được.
// Server này phục vụ gốc repo qua http, đổi "file://<gốc repo>/" trong HTML thành "/", và /assets/… lấy từ public/assets.
// Dùng: preview_start {name: "xem-thu"} (.claude/launch.json) rồi mở http://localhost:8787/content/lesson-samples/<bài>/xem-thu/xem-thu.html
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, dirname, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ROOT_URI = pathToFileURL(ROOT).href + '/';
const PORT = Number(process.env.PORT) || 8787;
const TYPE = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf',
};

createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p === '/') p = '/content/lesson-samples/';
    const base = p.startsWith('/assets/') || p.startsWith('/dev/') ? resolve(ROOT, 'public') : ROOT;
    let file = resolve(base, '.' + p);
    if (file !== ROOT && !file.startsWith(ROOT + sep)) throw Object.assign(new Error('ngoài repo'), { code: 403 });
    if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html');
    let body = await readFile(file);
    const ext = extname(file).toLowerCase();
    if (ext === '.html' || ext === '.css') body = Buffer.from(body.toString('utf8').replaceAll(ROOT_URI, '/'));
    res.writeHead(200, { 'content-type': TYPE[ext] || 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(body);
  } catch (e) {
    res.writeHead(e.code === 403 ? 403 : 404, { 'content-type': 'text/plain; charset=utf-8' });
    res.end(String(e.message));
  }
}).listen(PORT, () => console.log(`xem-thu: http://localhost:${PORT}/content/lesson-samples/<bài>/xem-thu/xem-thu.html`));
