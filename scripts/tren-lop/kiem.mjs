// Kiểm máy bản chiếu "trên lớp" (skill ban-chieu-tren-lop bước 5) — chạy trên bản web public/dev/tren-lop/<slug>.html
// (phục vụ public/ qua http để nạp font tự host). Dùng: node scripts/tren-lop/kiem.mjs <slug> [--anh <thư mục>]
// In: số chữ/màn chính (trần 30); màn tràn (mở hết .an, từng .buoc của clip) ở 1280×720 và 1920×1080; hình: cao (% màn) + chữ nhỏ nhất trong hình / chữ thường
// khi đáp án mở; .katex-error; còn "$" chưa dựng; 375px cuộn ngang; trình tự 11 bước (data-buoc trên .man); lỗi JS + phím G.
// --anh: chụp từng màn 1280×720 (đáp án mở) vào thư mục. --gon: in một dòng tóm tắt. --tat-ca: một dòng cho MỌI bài đã build.
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, readFileSync, mkdirSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '../..');
const BOOK = [resolve(ROOT, 'book'), '/Users/MAC/Projects/thachlab/book'].find((d) => existsSync(d + '/node_modules/puppeteer-core'));
const puppeteer = createRequire(BOOK + '/package.json')('puppeteer-core');
const PUB0 = resolve(ROOT, 'public');
if (process.argv.includes('--tat-ca')) {
  const ds = readdirSync(`${PUB0}/dev/tren-lop`).filter((f) => f.endsWith('.html') && !f.endsWith('-ghi-chu.html')).map((f) => f.slice(0, -5)).sort();
  console.log('bài | màn chính | TB chữ | >30 chữ | tràn | hình<0,7 | bước 11 | lỗi JS');
  for (const s of ds) {
    try { process.stdout.write(execFileSync(process.execPath, [fileURLToPath(import.meta.url), s, '--gon'], { encoding: 'utf8' })); }
    catch (e) { console.log(`${s} | LỖI ${String(e.message).split('\n')[0]}`); }
  }
  process.exit(0);
}
const GON = process.argv.includes('--gon');
const tom = { slug: process.argv[2] };
const log = (...a) => { if (!GON) console.log(...a); };
const slug = process.argv[2];
const anhDir = process.argv.includes('--anh') ? process.argv[process.argv.indexOf('--anh') + 1] : null;
const PUB = resolve(ROOT, 'public');
if (!existsSync(`${PUB}/dev/tren-lop/${slug}.html`)) { console.error('chưa build', slug); process.exit(1); }
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
const srv = createServer((q, r) => {
  const p = resolve(PUB, '.' + decodeURIComponent(q.url.split('?')[0]));
  if (!p.startsWith(PUB) || !existsSync(p)) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': MIME[extname(p)] ?? 'application/octet-stream' }); r.end(readFileSync(p));
}).listen(0);
const url = `http://127.0.0.1:${srv.address().port}/dev/tren-lop/${slug}.html`;
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const pg = await b.newPage();
const loiJs = [];
pg.on('pageerror', (e) => loiJs.push(e.message));
const mo = () => pg.evaluate(() => {
  document.body.classList.add('gv');
  document.querySelectorAll('.an').forEach((e) => { e.hidden = false; });
  document.querySelectorAll('.an-o').forEach((e) => { e.style.visibility = 'visible'; });
});
const do_ = () => pg.evaluate(() => {
  const out = [];
  const body = parseFloat(getComputedStyle(document.body).fontSize);
  const tran = (s) => s.scrollHeight - s.clientHeight;
  document.querySelectorAll('.man').forEach((s) => {
    const vg = s.querySelector('.vg');
    let t = 0;
    if (vg) { const bs = [...vg.querySelectorAll('.buoc')]; bs.forEach((x) => { bs.forEach((y) => y.classList.toggle('hien', y === x)); t = Math.max(t, tran(s)); }); bs.forEach((y, i) => y.classList.toggle('hien', i === 0)); }
    else t = tran(s);
    const figs = [...s.querySelectorAll('.fig svg')].map((g) => {
      const vb = g.viewBox.baseVal, r = g.getBoundingClientRect();
      // preserveAspectRatio meet: tỉ lệ thật = min(cao, rộng) — chỉ lấy theo chiều cao sẽ thổi phồng hình nằm ngang trong cột hẹp
      const k = vb && vb.height ? Math.min(r.height / vb.height, r.width / vb.width) : 1;
      const fs = [...g.querySelectorAll('text')].map((x) => parseFloat(getComputedStyle(x).fontSize) * k).filter((x) => x > 0);
      return { cao: Math.round(g.getBoundingClientRect().height / innerHeight * 100), chu: fs.length ? +(Math.min(...fs) / body).toFixed(2) : null };
    });
    out.push({ id: s.id, tran: t, figs });
  });
  const txt = document.body.innerText;
  return { out, katexErr: document.querySelectorAll('.katex-error').length, dola: (txt.match(/\$/g) || []).length, so: out.length };
});
// Số chữ học sinh đọc trên mỗi màn chính (đáp án đóng, không tính dòng .top, phương án A–D, khung đề .de, công thức, chữ nhỏ .nho):
// trần 30 chữ (skill ban-chieu-tren-lop, N1). Màn .du-phong, .ve-nha (danh sách mã ô để chụp) bỏ qua.
{
  await pg.setViewport({ width: 1280, height: 720 });
  await pg.goto(url, { waitUntil: 'networkidle0' });
  await pg.evaluate('document.fonts.ready');
  const chu = await pg.evaluate(() => [...document.querySelectorAll('.man:not(.du-phong):not(.ve-nha)')].map((s) => {
    const c = s.cloneNode(true);
    c.querySelectorAll('.top,ol.opt,.de,.katex,.nho,.an,.buoc:not(:first-child),svg,button,a.mo,.vnut,.dk,table').forEach((x) => x.remove());
    return { id: s.id, n: (c.textContent.match(/[\p{L}\p{N}]+/gu) || []).length };
  }));
  const vuot = chu.filter((x) => x.n > 30);
  Object.assign(tom, { man: chu.length, tb: Math.round(chu.reduce((a, x) => a + x.n, 0) / chu.length), vuot: vuot.length });
  log(`chữ/màn (trần 30): ${chu.length} màn chính · TB ${Math.round(chu.reduce((a, x) => a + x.n, 0) / chu.length)} · lớn nhất ${Math.max(...chu.map((x) => x.n))}` + (vuot.length ? ` · ⚠ vượt: ${vuot.map((x) => `${x.id}(${x.n})`).join(' ')}` : ''));
}
// Trình tự 11 bước (skill ban-chieu-tren-lop bước 3): mỗi .man chính có data-buoc="0..11" (0 = màn tên bài).
// Bước 1 (nhắc bài cũ) tuỳ bài; 2–11 phải có. Thứ tự: nhóm mở (0–3) → nhóm giảng (4–8, được lặp vòng theo từng mục) → nhóm khép (9–11);
// trong nhóm mở và nhóm khép số bước không giảm.
{
  const bs = await pg.evaluate(() => [...document.querySelectorAll('.man:not(.du-phong)')].map((s) => ({ id: s.id, b: s.dataset.buoc === undefined ? null : +s.dataset.buoc })));
  const co = bs.filter((x) => x.b !== null);
  let kq;
  if (!co.length) kq = 'chưa gắn data-buoc';
  else {
    const nhom = (b) => (b <= 3 ? 0 : b <= 8 ? 1 : 2);
    const thieu = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter((k) => !co.some((x) => x.b === k));
    const sai = [];
    for (let i = 1; i < co.length; i++) {
      const a = co[i - 1].b, c = co[i].b;
      if (nhom(c) < nhom(a) || (nhom(c) === nhom(a) && nhom(c) !== 1 && c < a)) sai.push(`${co[i].id}(${c} sau ${a})`);
    }
    const khong = bs.filter((x) => x.b === null).map((x) => x.id);
    kq = [thieu.length ? 'thiếu ' + thieu.join(',') : 'đủ', sai.length ? 'sai thứ tự ' + sai.join(' ') : '', khong.length ? 'chưa gắn ' + khong.join(' ') : ''].filter(Boolean).join(' · ');
  }
  tom.buoc = kq;
  log('trình tự 11 bước: ' + kq);
}
// Phím G: bật/tắt chế độ giáo viên (body.gv) không lỗi
{
  await pg.evaluate(() => { try { localStorage.removeItem('tren-lop-gv'); } catch (e) {} document.body.classList.remove('gv'); });
  await pg.keyboard.press('g');
  const g1 = await pg.evaluate(() => document.body.classList.contains('gv'));
  await pg.keyboard.press('g');
  const g2 = await pg.evaluate(() => document.body.classList.contains('gv'));
  if (!(g1 && !g2)) loiJs.push('phím G không bật/tắt body.gv');
}
tom.tran = 0; tom.hinh = 0;
for (const [w, h] of [[1280, 720], [1920, 1080]]) {
  await pg.setViewport({ width: w, height: h });
  await pg.goto(url, { waitUntil: 'networkidle0' });
  await pg.evaluate('document.fonts.ready');
  await mo();
  const r = await do_();
  const tran = r.out.filter((x) => x.tran > 1).map((x) => `${x.id}(+${x.tran}px)`);
  tom.tran += tran.length + r.katexErr;
  log(`${w}×${h}: ${r.so} màn · tràn: ${tran.join(' ') || 'không'} · katex-error ${r.katexErr} · "$" còn ${r.dola}`);
  if (w === 1280) {
    const f = r.out.filter((x) => x.figs.length).map((x) => `${x.id}: ` + x.figs.map((g) => `cao ${g.cao}% chữ ${g.chu ?? '—'}`).join(' | '));
    log('  hình (đáp án mở): ' + (f.join(' · ') || 'không có'));
    const nho = r.out.flatMap((x) => x.figs.filter((g) => g.chu !== null && g.chu < 0.7).map(() => x.id));
    tom.hinh = new Set(nho).size;
    if (nho.length) log('  ⚠ chữ hình < 0,7 chữ thường: ' + [...new Set(nho)].join(' '));
    if (anhDir) {
      mkdirSync(anhDir, { recursive: true });
      const ids = r.out.map((x) => x.id);
      for (const id of ids) { await pg.evaluate((i) => { document.documentElement.style.scrollBehavior = 'auto'; document.getElementById(i).scrollIntoView({ behavior: 'instant' }); }, id); await new Promise((z) => setTimeout(z, 150)); await pg.screenshot({ path: `${anhDir}/${id}.png` }); }
      log('  ảnh:', anhDir);
    }
  }
}
await pg.setViewport({ width: 375, height: 812 });
await pg.goto(url, { waitUntil: 'networkidle0' });
await mo();
const sw = await pg.evaluate(() => document.documentElement.scrollWidth);
log(`375px: scrollWidth ${sw}${sw > 375 ? ' ⚠ cuộn ngang' : ' (không cuộn ngang)'}`);
if (sw > 375) tom.tran += 1;
log(`lỗi JS: ${loiJs.length ? loiJs.join(' | ') : 'không'}`);
if (GON) console.log(`${slug} | ${tom.man} | ${tom.tb} | ${tom.vuot} | ${tom.tran} | ${tom.hinh} | ${tom.buoc} | ${loiJs.length}`);
await b.close(); srv.close();
