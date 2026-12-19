// Dựng ruột tập Vật lí 12 – Bài 14 (12 trang 165×240 mm, ô ly 5 mm; đóng lò xo: lề gáy 20 mm đổi bên theo trang chẵn/lẻ). Theo nhịp buổi L12 (2 h): buổi N dạy hết bài web trên lớp 60′ (trang 1–5) + cuối giờ giao ĐỀ BTVN (ô trang 5);
// buổi N+1: 10′ ôn (trang 3) → 20′ kiểm tra → 30′ sửa bài trên lớp (trang 10); trang 11 sửa bài kiểm tra chương, trang 12 làm lại câu sai sau 1 tuần + mã QR; trang 6–7 Bài tập mẫu 5 dạng bán cấu trúc (module bai14-btm.mjs); trang 8–9 Bài tương tự (2 bài/dạng, làm tại chỗ, module bai14-tuongtu.mjs; thầy chốt 10/11/2026, thay 2 trang ghi chú tự do để giữ 12 trang). Hình minh hoạ: module hinh.mjs. Chạy: node scripts/ruot-tap/bai14.mjs [file.pdf]
// Mặc định ghi scripts/ruot-tap/out/ruot-tap-vl12-bai14.pdf. Cần book/node_modules (katex, qrcode-generator, puppeteer-core):
// worktree không có thì dùng book/ của bản chính ~/Projects/thachlab.
// Mã ô "Tập: trang · ô" (nhãn Web … trên giấy = tên mục trên web) trùng data-tap trong content/lesson-samples/l12-hat-nhan-mo-hinh-nguyen-tu/theory.src.html.
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chuanHoa, fontsBu } from './ky-tu-in.mjs';
import { btmCss, btmPages } from './bai14-btm.mjs';
import { ttCss, ttPages } from './bai14-tuongtu.mjs';
import { tomTatCss, tomTatPages } from './bai14-tomtat.mjs';
// RUOT_TAP_BO_CUC=tom-tat (bản thử 17/12/2026): trang 1–9 thay bằng lý thuyết viết đủ + ghi chú Cornell + bài tập mẫu cặp mẫu/tự làm (bai14-tomtat.mjs)
const TOM_TAT = process.env.RUOT_TAP_BO_CUC === 'tom-tat';
// Số bài in: bản tóm tắt theo SGK KNTT (Bài 21 · Cấu trúc hạt nhân, docs/ra-soat-sgk-2026-12-17/L12-C.md); bản cũ giữ Bài 17 (đánh liền sau Ch.3).
const SO = TOM_TAT ? 21 : 17;
import { hinh } from './hinh.mjs';
import { TRANG_DAU, CHU_TO, MOC, tachTrang, tieuDeThuong } from './khung.mjs';
const TRANG_BAI = process.env.RUOT_TAP_TRANG_BAI ? Number(process.env.RUOT_TAP_TRANG_BAI) : null;
const OFF = (TRANG_BAI ?? TRANG_DAU) - 1;   // đánh số liền mạch cả quyển: BOOK_PAGE_START (mặc định 1) = số trang của trang đầu bài 14
const ABS = (s) => String(s).replace(/(\d+)(·\d+)/g, (_, a, k) => Number(a) + OFF + k);
const HERE = dirname(fileURLToPath(import.meta.url));
const BOOK = [resolve(HERE, '../../book/'), '/Users/MAC/Projects/thachlab/book'].find((d) => existsSync(d + '/node_modules')) + '/';
const LINK = 'https://thachlab.id.vn/lop-hoc/bai/?id=15#muc=kiem-tra';
const require = createRequire(BOOK + 'package.json');
const katex = require('katex');
const qrcode = require('qrcode-generator');
const puppeteer = require('puppeteer-core');
const m = (s) => katex.renderToString(s, { throwOnError: true, output: 'html' });
const qr = qrcode(0, 'M'); qr.addData(LINK); qr.make();
const qrSvg = qr.createSvgTag({ cellSize: 3, margin: 0, scalable: true });
const qrOf = (url) => { const q = qrcode(0, 'M'); q.addData(url); q.make(); return q.createSvgTag({ cellSize: 3, margin: 0, scalable: true }); };
// Ô cuối tập (thầy chốt 25/10 tối; 10/11: chỉ MỘT mã QR của bài học liên quan — hai mã cạnh nhau, máy quét dễ trúng nhầm): chỉ hướng dẫn xem lại bài trên web, không giới thiệu/quảng cáo.
const gioiThieu = `<div class="gt"><div class="gtq"><div class="qr">${qrSvg}</div></div><div>
<b>Xem lại bài ${SO} trên thachlab.id.vn:</b> quét mã bên để mở đúng bài này (lý thuyết, thí nghiệm, tự kiểm tra, bài tập mẫu).</div></div>`;
// Source Sans 3 (OFL, thầy chốt 25/10 để tiết kiệm trang): hẹp hơn Noto Sans ~10%, x-height cao nên hạ cỡ chữ xuống 3,3 mm vẫn dễ đọc;
// có dấu tiếng Việt. Mỗi tệp con PHẢI có unicode-range, nếu không tệp sau đè tệp trước và chữ in đậm rơi về Helvetica.
const F = resolve(HERE, 'fonts') + '/source-sans-3-';
const UR = {
  latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
  'latin-ext': 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF',
  vietnamese: 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB',
};
const fonts = [400, 700].flatMap((w) => Object.keys(UR).map((sub) =>
  `@font-face{font-family:BV;font-weight:${w};src:url("${pathToFileURL(F + sub + '-' + w + '-normal.woff2').href}");unicode-range:${UR[sub]}}`)).join('') + fontsBu;
const lines = (n) => Array.from({ length: n }, () => '<div class="ln"></div>').join('');
// n dòng kẻ chấm, nhãn (a), b)…) nằm ngay đầu dòng đầu để không tốn thêm một dòng
const wl = (label, n) => `<div class="ln"><b>${label}</b></div>` + lines(n - 1);

// Nhãn góc phải: mã "trang·ô" trùng nhãn "✍ Tập: trang · ô" khi trình chiếu (data-tap trong theory.src.html).
const tag = (t) => `<span class="tag">${MOC ? '' : 'Tập '}${String(t).replace(/^(\d+)/, (_, a) => Number(a) + OFF)}</span>`;
const foot = (n) => `<div class="foot"><span></span><span>Bài ${SO} · tr. ${n + OFF}</span></div>`;
// Không Ngày/Tên (các tờ đóng thành sách — thầy chốt 25/10); phụ đề chỉ khi thật cần, thầy tự điều phối nhịp buổi.
const head = (t, s = '') => `<div class="top"><div><b>${MOC ? tieuDeThuong(t) : t}</b>${s ? `<small>${s}</small>` : ''}</div></div>`;
const yn = `<td style="white-space:nowrap;padding:.2mm 1.8mm"><span class="ck"></span>Có &nbsp;<span class="ck"></span>Không</td>`;
const box = (inner, extra = '') => `<div style="background:#fff;border:.3mm solid var(--grid);border-radius:1.5mm;padding:1mm 3mm;${extra}">${inner}</div>`;
const rkRow = (i) => `<tr><td><b>${i}</b></td><td></td><td><span class="ck"></span></td><td><span class="ck"></span></td></tr>`;
const rkTable = (rows) => `<table class="rk"><tr><th style="width:9mm">Câu</th><th>Em chọn</th><th style="width:15mm">Chắc?</th><th style="width:15mm">Đúng?</th></tr>${rows}</table>`;

// Trang "Sửa bài" (thầy chốt 25/10, góc nhìn HS trung bình theo kịp 30′ chữa bài): đề làm trên web nên KHÔNG chép lại lưới đáp án
// (web đã hiện em–đúng từng câu; thầy chốt 25/10 bỏ lưới) — chỉ ghi số câu sai ở dòng đầu, rồi 5 ô "Thầy chữa" rộng, mỗi ô một câu,
// 4 tick lí do + ☐ làm lại; hai dòng ghi nhớ; dưới cùng dòng tra ô Tập để xem lại.
const traNhanh = `<div class="tra"><b>Xem lại ở Tập:</b> ${TOM_TAT ? ABS('kí hiệu, đồng vị 1·1 · Rutherford, R, u 2·1 · bẫy 3·1 · dạng 1–2 → 7·1 · dạng 3–4 → 8·1 · dạng 5 → 9·1') : ABS('kí hiệu, lực hạt nhân 1·4 · đồng vị 2·1 · mô hình 2·2 · R, u, khối lượng 2·3 · bẫy 3·1 · dạng 1–3 → 6·1 · dạng 4–5 → 7·1')}</div>`;
const chua = (k) => `<div class="chb"><div class="chh"><b>Câu ……</b> <span>sai vì: <span class="ck"></span>đọc đề <span class="ck"></span>công thức <span class="ck"></span>tính <span class="ck"></span>đơn vị</span><span><span class="ck"></span>làm lại (tr.${12 + OFF})</span></div>${lines(k - 1)}<div class="ln"><b>Mẹo nhớ:</b></div></div>`;
const fixPage = (n, { title, sub = '', lap = false, ks = [5, 5, 5, 4, 4] }) => `<section class="page">
${head(title, sub)}
<div class="card soft" style="padding:1mm 3mm"><div style="display:flex;gap:4mm;flex-wrap:wrap"><span>Đề: ……………………………</span><span>Điểm: ……/……</span>${lap ? '<span>Lần trước: ……/……</span>' : '<span>Làm trên: <span class="ck"></span>thachlab <span class="ck"></span>Azota</span>'}</div>
<div style="margin-top:.6mm"><b>Câu sai:</b> P.I <span class="fill" style="min-width:24mm"></span> · P.II <span class="fill" style="min-width:20mm"></span> · P.III <span class="fill" style="min-width:12mm"></span></div></div>
<h3><i>1</i>Thầy chữa</h3>
${ks.map(chua).join('')}
<h3><i>2</i>Ghi nhớ sau buổi sửa</h3>
${box(lines(2))}
${lap ? '<div class="card soft" style="padding:1mm 3mm;margin-top:1.5mm"><b>Kế hoạch ôn chương:</b> dạng em còn yếu D…… · ôn bằng <span class="ck"></span>' + (TOM_TAT ? `phần tự làm tr.${7 + OFF}–${9 + OFF}` : 'bài tương tự tr.8–9') + ' &nbsp;<span class="ck"></span>web &nbsp;<span class="ck"></span>hỏi thầy</div>' : ''}
${traNhanh}
${foot(n)}</section>`;

const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Ruột tập Vật lí 12 – Bài ${SO}</title>
<link rel="stylesheet" href="${pathToFileURL(BOOK + 'node_modules/katex/dist/katex.min.css').href}">
<style>
${fonts}
@page{size:165mm 240mm;margin:0}
*{box-sizing:border-box}
/* Thang cỡ chữ 4 mức (C3): --fs-h1 tiêu đề trang · --fs-h3 tiêu đề mục · --fs-body thân (3,3 mm ≈ 9,4 pt với Source Sans 3) · --fs-sm chữ phụ
   (2,95 mm ≈ 8,4 pt, không nhỏ hơn — C1). Dòng kẻ 5 mm = 1,43 thân chữ; đoạn chữ liền line-height 1.45 (= 5,1 mm, khớp ô ly) để dấu tiếng Việt không chạm dòng trên. */
:root{--ink:#1c2540;--navy:#1d3a78;--grid:#d3dbec;--soft:#eef2fa;--hint:#5f6a88;--fs-h1:4.4mm;--fs-h3:3.7mm;--fs-body:3.3mm;--fs-sm:2.95mm;
 --pl:20mm;--pr:10mm}
body{margin:0;font:400 var(--fs-body)/1.45 BV,KaTeX_Main,KaTeX_AMS,sans-serif;text-rendering:optimizeLegibility;font-kerning:normal;color:var(--ink)}
/* Lề đóng lò xo: mép gáy 20 mm (lỗ xoắn ăn ~8 mm + ngón tay giữ), mép ngoài 10 mm. Trang lẻ gáy bên trái, trang chẵn gáy bên phải (in hai mặt). */
.page{width:165mm;height:240mm;padding:11mm var(--pr) 14mm var(--pl);position:relative;overflow:hidden;page-break-after:always;
 background-image:linear-gradient(var(--grid) .15mm,transparent .15mm),linear-gradient(90deg,var(--grid) .15mm,transparent .15mm);background-size:5mm 5mm;background-position:var(--pl) 11mm}
.page:nth-of-type(even){--pl:10mm;--pr:20mm}
.page>*{position:relative}
.top{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:.5mm solid var(--navy);padding-bottom:1mm;margin-bottom:2mm;background:#fff}
.top b{display:block;font-weight:700;font-size:var(--fs-h1);color:var(--navy)}.top small{color:var(--hint);font-size:var(--fs-sm)}

h3{margin:1.8mm 0 1mm;line-height:1.25;font-weight:700;font-size:var(--fs-h3);color:var(--navy);background:#fff;display:inline-block;padding-right:2mm}
h3 i{font-style:normal;background:var(--navy);color:#fff;border-radius:1mm;padding:.2mm 1.6mm;margin-right:1.5mm;font-size:var(--fs-sm)}
.card{background:#fff;border:.3mm solid var(--navy);border-radius:1.5mm;padding:1.6mm 3mm;margin-bottom:1.5mm}
.card.soft{background:var(--soft);border-color:var(--grid)}
.hint{color:var(--hint);font-size:var(--fs-sm)}
.opt{display:flex;gap:2mm;margin:.8mm 0}.opt .b{width:4.6mm;height:4.6mm;border:.3mm solid var(--navy);border-radius:50%;flex:none;text-align:center;font-size:var(--fs-sm);line-height:4.2mm;font-weight:700;color:var(--navy)}
.ln{height:5mm;border-bottom:.2mm dotted var(--hint);background:#fff}
.two{display:grid;grid-template-columns:1fr 1fr;gap:3mm}
.box{border:.3mm solid var(--navy);background:#fff;border-radius:1.5mm}
.fill{display:inline-block;min-width:18mm;border-bottom:.3mm solid var(--navy);height:4mm;vertical-align:baseline}
table{border-collapse:collapse;width:100%;background:#fff;font-size:var(--fs-body)}
th,td{border:.3mm solid var(--navy);padding:.7mm 1.8mm;vertical-align:top}
th{background:var(--soft);font-weight:700;text-align:left}
.ck{display:inline-block;width:4.8mm;height:4.8mm;border:.3mm solid var(--navy);border-radius:.7mm;vertical-align:-1.1mm;margin-right:1mm}
.mo td{height:25mm;vertical-align:top;font-size:var(--fs-sm);color:var(--hint)}.mo td div{border-bottom:.2mm dotted var(--grid);margin-top:5mm}.mo td div:first-child{margin-top:0;padding-bottom:7mm}
.rk td,.rk th{padding:0 1mm;height:5mm;line-height:3.6mm;font-size:var(--fs-sm);text-align:center;vertical-align:middle}.rk .ck{margin:0;vertical-align:middle}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:2mm;margin:2mm 0}
.steps div{background:#fff;border:.3mm solid var(--navy);border-radius:1.5mm;padding:1.5mm 2mm;font-size:var(--fs-sm)}
.steps b{color:var(--navy)}
.foot{position:absolute;left:var(--pl);right:var(--pr);bottom:5mm;display:flex;justify-content:space-between;font-size:var(--fs-sm);color:var(--hint);background:#fff;padding:0 1mm}
.big{font-size:7mm;text-align:center;padding:0}
.qr{width:29mm;height:29mm;padding:2mm;background:#fff;border:.3mm solid var(--grid);flex:none}.qr svg{width:25mm;height:25mm;display:block}
.tag{position:absolute;right:var(--pr);margin:1.6mm 0 0;border-radius:1mm;padding:.2mm 2mm;background:var(--navy);color:#fff;font-size:var(--fs-sm);font-weight:700;line-height:4.6mm}
/* Hình minh hoạ: SVG nét, chữ trong hình = chữ trang (H3, H4); đặt ngay cạnh câu nó minh hoạ (N8). .fig-side = hình đứng bên phải một khối chữ. */
.fig{margin:0;background:#fff;border:.3mm solid var(--grid);border-radius:1.5mm;padding:1mm 1.5mm .6mm;min-width:0}.fig svg{display:block;width:100%;height:auto;font-family:BV,sans-serif}
.fig figcaption,.fig .cap{font-size:var(--fs-sm);color:var(--hint);line-height:1.3;margin-top:.4mm}
.fig-side{display:grid;gap:2.5mm;align-items:start}
.page.dots{background-image:radial-gradient(circle,#aab4cc .3mm,transparent .35mm);background-size:5mm 5mm;background-position:0 0;background-origin:content-box;background-clip:content-box}
.nw{white-space:nowrap}
.gt{position:absolute;left:var(--pl);right:var(--pr);bottom:14mm;display:flex;gap:3mm;align-items:center;background:#fff;border:.25mm solid var(--grid);border-radius:1.5mm;padding:1.6mm 2.5mm;font-size:var(--fs-sm);line-height:1.4;color:var(--hint)}.gt b{color:var(--navy)}
.gtq{text-align:center;flex:none}.gtq .qr{width:34mm;height:34mm;padding:2mm;border:0}.gtq .qr svg{width:30mm;height:30mm}.gtq small{display:block;font-size:var(--fs-sm)}
.tra{background:#fff;border:.3mm dashed var(--navy);border-radius:1.2mm;padding:.6mm 2mm;font-size:var(--fs-sm);line-height:1.4;margin-bottom:.5mm}
.chb{background:#fff;border:.3mm solid var(--navy);border-radius:1.5mm;padding:0 3mm .4mm;margin-bottom:1.4mm}
.chh{display:flex;justify-content:space-between;gap:2mm;align-items:center;font-size:var(--fs-sm);line-height:5mm;white-space:nowrap}.chh .ck{width:3.6mm;height:3.6mm;border-radius:.5mm;vertical-align:-.7mm;margin:0 .4mm 0 1mm}
.exp{display:inline-block;width:9mm;height:3.8mm;border:.3mm solid var(--navy);border-radius:.6mm;background:#fff;vertical-align:1.3mm;margin:0 .5mm}
.trap{display:flex;gap:2mm;align-items:flex-start;margin:1mm 0}
.nhip{background:var(--soft);border:.3mm solid var(--grid);border-radius:1.2mm;padding:.8mm 2.5mm;font-size:var(--fs-sm);line-height:1.4;margin-bottom:1.5mm}
.nhip b{color:var(--navy)}
/* Giống trang bài trên web (globals.css .tl-fx / .tl-keep.tl-chot / .tl-trap / dòng 🔑) — bản in đen trắng, huy hiệu vẽ bằng SVG (không dùng emoji để PDF không nhúng font màu).
   <div class="fx"><div class="ten">Tên công thức</div>công thức/ô trống…<ul class="dn"><li><span class="ky">$V_M$</span><span>điện thế tại M</span></li></ul></div>
   <div class="chot"><div class="nhan">Chốt mục</div>…</div> · <div class="bay"><div class="nhan">Bẫy: …</div>…</div> · <div class="kw">Từ khoá · ô trống…</div> */
.fx,.chot,.bay{position:relative;background:var(--soft);border:.45mm solid var(--ink);border-radius:2mm;padding:1.3mm 7mm 1.1mm 3mm;margin:2.2mm 0 1.5mm}
.fx::after,.chot::after,.bay::after{content:"";position:absolute;top:-2.4mm;right:2mm;width:4.6mm;height:4.6mm;border:.45mm solid var(--ink);border-radius:50%;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M7 2h6l-1 5 3 3H5l3-3z' fill='%231c2540'/%3E%3Cpath d='M10 10v8' stroke='%231c2540' stroke-width='1.6'/%3E%3C/svg%3E") center/3.2mm no-repeat;transform:rotate(8deg)}
.chot::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cg fill='none' stroke='%231c2540' stroke-width='1.8'%3E%3Ccircle cx='10' cy='10' r='8'/%3E%3Ccircle cx='10' cy='10' r='4.3'/%3E%3C/g%3E%3Ccircle cx='10' cy='10' r='1.6' fill='%231c2540'/%3E%3C/svg%3E");transform:none}
.bay{background:#fff;border-style:dashed}.bay::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M10 2l9 16H1z' fill='none' stroke='%231c2540' stroke-width='1.8' stroke-linejoin='round'/%3E%3Cpath d='M10 7.5v5' stroke='%231c2540' stroke-width='2'/%3E%3Ccircle cx='10' cy='15.2' r='1.1' fill='%231c2540'/%3E%3C/svg%3E");transform:none}
.fx .ten,.chot .nhan,.bay .nhan{font-weight:700;font-size:var(--fs-sm);color:var(--navy)}
.fx ul.dn{list-style:none;margin:.8mm 0 0;padding:.8mm 0 0;border-top:.3mm dashed var(--hint);display:grid;grid-template-columns:max-content 1fr;gap:.2mm 2mm;font-size:var(--fs-sm)}
.fx ul.dn>li{display:contents}.fx ul.dn .ky{text-align:right;white-space:nowrap}.fx ul.dn .ky::after{content:" :"}
.kw{font-weight:700;padding-left:5.2mm;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cg fill='none' stroke='%231c2540' stroke-width='2'%3E%3Ccircle cx='6' cy='10' r='4'/%3E%3Cpath d='M10 10h9M16 10v4M19 10v3'/%3E%3C/g%3E%3C/svg%3E") left .45em/4mm no-repeat;margin:.6mm 0}
${btmCss}${ttCss}${TOM_TAT ? tomTatCss : ''}
body.flip .page:nth-of-type(odd){--pl:10mm;--pr:20mm}body.flip .page:nth-of-type(even){--pl:20mm;--pr:10mm}
${MOC ? `
h3 i{display:none}h3{font-size:3.9mm;margin:1.5mm 0 1mm}
.tag{background:none;color:#9aa3ba;font-weight:400;padding:0;font-size:2.5mm}
.card,.chb{border:0;border-left:.7mm solid var(--navy);border-radius:0}
.card.soft{border-left-color:var(--grid)}` : ''}${CHU_TO ? `
:root{--fs-h1:4.9mm;--fs-h3:4.1mm;--fs-body:3.7mm;--fs-sm:3.3mm}
.ghi-nhan{margin-top:3mm;padding-top:1mm;border-top:.3mm dashed var(--hint);color:var(--hint);font-size:var(--fs-sm);background:#fff;display:inline-block;padding-right:2mm}
${MOC ? 'h3{font-size:4.3mm}.tag{font-size:2.8mm}' : ''}` : ''}
</style></head><body${(OFF + 1) % 2 === 0 ? ' class="flip"' : ''}>

${TOM_TAT ? tomTatPages({ m, head, foot, tag, lines, wl, hinh, box, rkTable, rkRow, OFF, qrOf }) : `<!-- TRANG 1: mục tiêu, dự đoán, II.1 -->
<section class="page">
${head('BÀI 17 · HẠT NHÂN VÀ NGUYÊN TỬ', 'Vật lí 12 · Chương 4: Vật lí hạt nhân')}
<h3><i>1</i>Mục tiêu</h3>${tag('1·1')}
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu được hạt nhân gồm <b>prôtôn, nơtron</b> và lực giữ chúng lại</div>
<div style="margin:.3mm 0"><span class="ck"></span>Đọc và viết đúng kí hiệu ${m('{}^{A}_{Z}\\mathrm{X}')}, tính số nơtron</div>
<div style="margin:.3mm 0"><span class="ck"></span>Nói được <b>đồng vị</b> là gì; phân biệt mô hình <b>Thomson</b> và <b>Rutherford</b></div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>${tag('1·2')}
<div class="card">
<p style="margin:0 0 1mm">Thomson cho rằng nguyên tử là khối cầu điện dương đặc, êlectron nằm rải rác. Năm 1909, Rutherford bắn hàng vạn hạt alpha (điện ${m('+2e')}) vào lá vàng mỏng, máy dò (hình bên) đếm hạt ở từng góc. Theo em, sẽ thấy:</p>
<div class="fig-side" style="grid-template-columns:1fr 27mm"><div>
<div class="opt"><span class="b">A</span><span>Mọi hạt đi gần thẳng, không hạt nào lệch rõ</span></div>
<div class="opt"><span class="b">B</span><span>Phần lớn đi thẳng, số ít lệch nhiều góc, rất ít hạt bật ngược</span></div>
<div class="opt"><span class="b">C</span><span>Phần lớn hạt lệch mạnh hoặc bật lại, vì vàng rất đặc</span></div>
<div style="margin-top:1.5mm">Em chọn: <span class="fill" style="min-width:10mm"></span> &nbsp;<span class="ck"></span>chắc &nbsp;<span class="ck"></span>không chắc</div><div class="ln"><span class="hint">Vì sao em chọn vậy?</span></div></div>
${hinh.anh('rutherford-bo-thi-nghiem.png', 'Máy dò quay quanh lá vàng, đếm hạt ở góc φ.')}</div>
</div>
<h3><i>3</i>Học xong, em sửa lại</h3>${tag('1·3')}
<div class="card soft"><div>Đáp án đúng là: <span class="fill"></span> &nbsp; Em đoán <span class="ck"></span>đúng &nbsp;<span class="ck"></span>sai &nbsp;· <span class="hint">Điều em hiểu sai hoặc mới biết:</span></div>${lines(1)}</div>
<h3><i>4</i>II.1 · Hạt nhân, lực hạt nhân, kí hiệu</h3>${tag('1·4')}
<div class="kw"><span class="fill" style="min-width:16mm"></span> · <span class="fill" style="min-width:16mm"></span> · <span class="fill" style="min-width:16mm"></span> · Lực hạt nhân rất <span class="fill" style="min-width:12mm"></span></div>
<div class="card" style="padding:1.2mm 3mm">
<div>Lực hạt nhân thắng lực <span class="fill" style="min-width:16mm"></span>, tầm tác dụng cỡ <span class="nw">10<span class="exp"></span>&nbsp;m</span>.</div>
<div style="display:grid;grid-template-columns:26mm 1fr;gap:3mm;align-items:center;margin-top:1mm">
<div class="big">${m('{}^{A}_{Z}\\mathrm{X}')}</div>
<div>
<div>${m('A')} (trên) = số <span class="fill" style="min-width:14mm"></span> &nbsp; ${m('Z')} (dưới) = số <span class="fill" style="min-width:20mm"></span></div>
<div class="fx" style="margin:1.2mm 0 .4mm">${m('A=')} <span class="fill" style="min-width:8mm"></span> + <span class="fill" style="min-width:8mm"></span> &nbsp;${m('\\Leftrightarrow')}&nbsp; ${m('N=')} <span class="fill" style="min-width:8mm"></span> − <span class="fill" style="min-width:8mm"></span></div>
</div></div></div>
<div class="card" style="padding:1mm 3mm"><b>Tự kiểm tra 1.</b> ${m('{}^{65}_{29}\\mathrm{Cu}')} có:<div class="two" style="gap:0 3mm"><div><b>A.</b> 65 prôtôn, 29 nơtron</div><div><b>B.</b> 29 nuclôn, 36 nơtron</div><div><b>C.</b> 29 prôtôn, 36 nơtron</div><div><b>D.</b> 29 prôtôn, 65 nơtron</div></div>
Em chọn: <span class="fill"></span> <span class="ck"></span>chắc &nbsp; Vì ${m('N=A-Z=')} <span class="fill" style="min-width:25mm"></span></div>
${foot(1)}</section>

<!-- TRANG 2: II.2–II.4, kết quả tự kiểm tra -->
<section class="page">
${head('ĐỒNG VỊ · MÔ HÌNH · KÍCH THƯỚC')}
<h3><i>1</i>II.2 · Đồng vị</h3>${tag('2·1')}
<div class="card fig-side" style="grid-template-columns:1fr 40mm;margin-bottom:1.5mm;padding:1.2mm 3mm"><div><div class="kw" style="margin-top:0">Cùng <span class="fill" style="min-width:8mm"></span> · Khác <span class="fill" style="min-width:8mm"></span> · Cùng tính chất <span class="fill" style="min-width:15mm"></span></div>
<div style="margin-top:1mm">Ba đồng vị của hiđrô: ${m('{}^{1}_{1}\\mathrm{H}')}, ${m('{}^{2}_{1}\\mathrm{H}')} (<span class="fill" style="min-width:12mm"></span>), ${m('{}^{3}_{1}\\mathrm{H}')} (<span class="fill" style="min-width:12mm"></span>): cùng <span class="fill" style="min-width:6mm"></span> prôtôn, nơtron <span class="fill" style="min-width:6mm"></span> / <span class="fill" style="min-width:6mm"></span> / <span class="fill" style="min-width:6mm"></span></div></div>
${hinh.dongViH('Cùng 1 prôtôn (đặc, +), khác số nơtron (rỗng).')}</div>
<table><tr><th>Cặp hạt nhân</th><th style="width:18mm">${m('Z')} <small class="hint">(1 · 2)</small></th><th style="width:18mm">${m('N')} <small class="hint">(1 · 2)</small></th><th style="width:34mm">Đồng vị?</th></tr>
<tr style="height:6.5mm"><td>${m('{}^{12}_{6}\\mathrm{C}')} và ${m('{}^{14}_{6}\\mathrm{C}')}</td><td></td><td></td>${yn}</tr>
<tr style="height:6.5mm"><td>${m('{}^{40}_{18}\\mathrm{Ar}')} và ${m('{}^{40}_{20}\\mathrm{Ca}')}</td><td></td><td></td>${yn}</tr>
<tr style="height:6.5mm"><td>${m('{}^{35}_{17}\\mathrm{Cl}')} và ${m('{}^{37}_{17}\\mathrm{Cl}')}</td><td></td><td></td>${yn}</tr></table>

<h3><i>2</i>II.3 · Ba mô hình nguyên tử</h3>${tag('2·2')}
<div class="kw">Vỏ electron · Hạt nhân nhỏ nặng · Nguyên tử gần như trống</div>
<div class="card" style="padding:1.2mm 3mm;margin-bottom:1mm">Rutherford: hạt nhân mang điện <span class="fill" style="min-width:12mm"></span>. Bohr thêm: quỹ đạo có <span class="fill" style="min-width:30mm"></span>.</div>
<table class="mo"><tr><th>Thomson 1904</th><th>Rutherford 1911</th><th>Bohr 1913</th></tr>
<tr><td><div>Hình:</div><div>Điểm mới:</div><div>Bị bác bỏ / còn thiếu:</div></td><td><div>Hình:</div><div>Điểm mới:</div><div>Bị bác bỏ / còn thiếu:</div></td><td><div>Hình:</div><div>Điểm mới:</div><div>Bị bác bỏ / còn thiếu:</div></td></tr></table>

<h3><i>3</i>II.4 · Kích thước hạt nhân và đơn vị u</h3>${tag('2·3')}
<div class="kw">Đo bằng u · ${m('R')} theo căn bậc ba ${m('A')}</div>
<div class="card" style="padding:.4mm 3mm 1.2mm"><div class="fx" style="margin:1.6mm 0 .6mm"><div>${m('R=')} <span class="fill" style="min-width:9mm"></span> · 10<span class="exp"></span> · ${m('A^{1/3}')} (m) &nbsp;<span class="hint">${m('A')}: số khối</span></div>
<div>${m('1\\ \\mathrm{u}\\approx')} <span class="nw"><span class="fill" style="min-width:18mm"></span>&nbsp;kg</span> ${m('\\approx')} <span class="fill" style="min-width:12mm"></span> ${m('\\mathrm{MeV}/c^2')} &nbsp;·&nbsp; ${m('1\\ \\mathrm{MeV}=')} <span class="nw"><span class="fill" style="min-width:20mm"></span>&nbsp;J</span></div></div>
<div>Nguyên tử cỡ <span class="nw">10<span class="exp"></span>&nbsp;m</span> · hạt nhân cỡ <span class="nw">10<span class="exp"></span>&nbsp;m</span> → nhỏ hơn <span class="nw"><span class="fill" style="min-width:12mm"></span>&nbsp;lần</span></div>
<div>${m('1\\ \\mathrm{u}')} = <span class="fill" style="min-width:7mm"></span> khối lượng nguyên tử <span class="fill" style="min-width:9mm"></span></div>
<div>Một nguyên tử: ${m('m\\approx')} <span class="fill" style="min-width:8mm"></span> · u &nbsp;·&nbsp; một mol: ${m('M\\approx')} <span class="nw"><span class="fill" style="min-width:8mm"></span>&nbsp;g/mol</span></div></div>
<h3><i>4</i>Kết quả tự kiểm tra (đề chiếu trên lớp)</h3>${tag('2·4')}
<div class="two">${rkTable(rkRow(2) + rkRow(3) + rkRow(4))}${rkTable(rkRow(5) + rkRow(6) + rkRow(7))}</div>
${foot(2)}</section>

<!-- TRANG 3: bẫy, trả bài -->
<section class="page">
${head('BẪY · TRẢ BÀI')}
<h3><i>1</i>III · Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Bẫy: đánh dấu bẫy em từng sập</div>
<div class="trap"><span class="ck"></span><span><b>Lấy số khối làm khối lượng.</b> ${m('A')} là số đếm nuclôn, còn khối lượng nguyên tử tính bằng u là số thực (nhôm: ${m('26{,}98\\ \\mathrm{u}')}).</span></div>
<div class="trap"><span class="ck"></span><span><b>“Đồng vị khác số prôtôn”.</b> Sai: đồng vị phải <b>cùng</b> ${m('Z')}.</span></div>
<div class="trap"><span class="ck"></span><span><b>Êlectron quay ở khoảng cách nào cũng được.</b> Bohr: chỉ ở quỹ đạo có năng lượng xác định.</span></div></div>
<h3><i>2</i>IV · Trả bài 5 câu</h3>${tag('3·2')}
<div class="hint" style="margin:-.5mm 0 1mm">Nói cho bạn cùng bàn nghe, ghi ý chính ra dòng kẻ; <span class="ck"></span>khi nói được.</div>
${box(`<div><b>1.</b> Hạt nhân gồm những hạt nào? Vì sao không vỡ ra?<span class="ck" style="float:right;margin:0"></span></div>${lines(2)}
<div><b>2.</b> Viết kí hiệu ${m('{}^{A}_{Z}\\mathrm{X}')}, nói rõ từng chữ.<span class="ck" style="float:right;margin:0"></span></div>${lines(2)}
<div><b>3.</b> Đồng vị là gì? Kể tên ba đồng vị của hiđrô, chúng giống và khác nhau ở đâu?<span class="ck" style="float:right;margin:0"></span></div>${lines(3)}
<div><b>4.</b> Thomson, Rutherford, Bohr khác nhau ở đâu?<span class="ck" style="float:right;margin:0"></span></div>${lines(3)}
<div><b>5.</b> Đơn vị u là gì? Viết công thức bán kính hạt nhân.<span class="ck" style="float:right;margin:0"></span></div>${lines(2)}`)}
<div class="card soft" style="margin-top:1.5mm;padding:1mm 3mm"><b>Bạn cùng bàn kiểm:</b> nói được ……/5 câu · câu chưa thuộc: <span class="fill" style="min-width:14mm"></span> → ô Tập <span class="fill" style="min-width:12mm"></span></div>
<div class="card" style="padding:1mm 3mm"><b>Ghi chú</b> · <span class="hint">Đề cuối tiết: mã</span> <span class="fill" style="min-width:12mm"></span> <span class="hint">Điểm</span> ……/…… <span class="hint">Câu sai:</span> <span class="fill" style="min-width:22mm"></span>${lines(7)}</div>
${foot(3)}</section>

<!-- TRANG 4: bài toán mẫu -->
<section class="page">
${head('BÀI TOÁN MẪU · ĐỌC NHÃN KIM LOẠI')}
<h3><i>1</i>V · Đề bài</h3>${tag('4')}
<div class="card soft fig-side" style="grid-template-columns:1fr 34mm;padding:1.2mm 3mm"><div>Mẫu kim loại ghi ${m('{}^{27}_{13}\\mathrm{Al}')}. Khối lượng mol nguyên tử nhôm là ${m('26{,}98\\ \\mathrm{g/mol}')}; ${m('N_A=6{,}022\\cdot10^{23}\\ \\mathrm{mol}^{-1}')}.<br>
<div><b>a)</b> Xác định số prôtôn, số nơtron của hạt nhân nhôm.</div><div><b>b)</b> Tính bán kính hạt nhân nhôm.</div><div><b>c)</b> Tính khối lượng một nguyên tử nhôm ra u và ra kg.</div><div><b>d)</b> Hai đồng vị của đồng (${m('{}^{63}_{29}\\mathrm{Cu}')}, ${m('{}^{65}_{29}\\mathrm{Cu}')}) khác nhau ở đại lượng nào?</div></div>${hinh.nhanKimLoai()}</div>
<h3><i>2</i>Phân tích đề (điền cùng thầy)</h3>
<table><tr><th style="width:42mm">Câu trong đề</th><th style="width:36mm">Dữ liệu</th><th>Kiến thức liên quan</th></tr>
<tr><td>“${m('{}^{27}_{13}\\mathrm{Al}')}”</td><td>${m('A=27;\\ Z=13')}</td><td>${m('N=A-Z')}</td></tr>
<tr><td style="height:6.5mm">“bán kính hạt nhân”</td><td></td><td></td></tr>
<tr><td style="height:6.5mm">“khối lượng mol”</td><td></td><td></td></tr>
<tr><td style="height:6.5mm">“ra đơn vị u”</td><td></td><td></td></tr>
<tr><td style="height:6.5mm">“hai đồng vị của đồng”</td><td></td><td></td></tr></table>
<h3><i>3</i>Giải</h3>
<div style="background:#fff;border:.3mm solid var(--navy);border-radius:1.5mm;padding:0 3mm;margin-top:1mm">
${wl('a)', 3)}${wl('b)', 3)}${wl('c)', 3)}${wl('d)', 3)}
</div>
<h3><i>4</i>Mở rộng: khối lượng trung bình của đồng</h3>
<div style="background:#fff;border:.3mm solid var(--navy);border-radius:1.5mm;padding:0 3mm">
<div class="ln" style="height:auto;padding-top:1mm"><b>Bước 1 (cho sẵn):</b> đồng tự nhiên = hai đồng vị ở câu d), ${m('M=63{,}54\\ \\mathrm{g/mol}')}.</div>
${wl(`Bước 2: m(Cu) = 63,54 / (${m('N_A=6{,}022\\cdot10^{23}')}) = …&nbsp;g = …&nbsp;kg`, 2)}${wl('Bước 3: đổi sang u = … ; so với 63 và 65:', 2)}</div>
<div class="card soft" style="margin-top:1.5mm;padding:1mm 3mm"><b>Em tự kiểm:</b> <span class="ck"></span>${m('N')} là số nguyên &nbsp;<span class="ck"></span>${m('R')} cỡ ${m('10^{-15}')} m &nbsp;<span class="ck"></span>có ghi đơn vị</div>
${foot(4)}</section>

<!-- TRANG 5: mang về, thử thách, mô phỏng -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · MANG VỀ · THỬ THÁCH')}
<h3><i>1</i>Đề BTVN</h3>
<div class="card" style="padding:1.2mm 3mm">
<div>
<div><b>Đề:</b> <span class="fill" style="min-width:52mm"></span> &nbsp;<b>Số câu:</b> <span class="fill" style="min-width:10mm"></span></div>
<div style="margin-top:.8mm"><b>Làm ở:</b> <span class="ck"></span>thachlab &nbsp;<span class="ck"></span>Azota &nbsp;<span class="ck"></span>giấy &nbsp;· <b>Hạn:</b> ……/……</div>
${wl('Ghi chú của thầy về đề:', 2)}
<div style="margin-top:.8mm"><span class="ck"></span><b>Đã nộp</b> &nbsp;· <b>Điểm:</b> ……/…… &nbsp;· <b>Câu sai:</b> <span class="fill" style="min-width:34mm"></span></div>
</div>
</div>
<h3><i>2</i>VI · Mang về: điều em dễ quên nhất</h3>${tag('5')}
${box(wl('1.', 2) + wl('2.', 2) + wl('3.', 2))}
<h3><i>3</i>Thử thách phân tầng</h3>
<div class="fig-side" style="grid-template-columns:1fr 42mm">${box(`<div class="ln"><b>★ ${m('{}^{4}_{2}\\mathrm{He}')}:</b> số prôtôn <span class="fill" style="min-width:10mm"></span> · số nơtron <span class="fill" style="min-width:10mm"></span> · số khối <span class="fill" style="min-width:14mm"></span></div>` + wl('★★ Vì sao nơtron làm hạt nhân bền hơn?', 2) + wl('★★★ Hạt nhân vàng (Au-197, R = 1,2·10⁻¹⁵·A<sup>1/3</sup> m) chiếm bao nhiêu phần thể tích nguyên tử? (nguyên tử cỡ 10⁻¹⁰ m)', 4))}${hinh.kichThuoc()}</div>
<h3><i>4</i>Câu 7 (urani) và mô phỏng PhET</h3>
<div class="fig-side" style="grid-template-columns:1fr 36mm">${box(wl(`Câu 7 (${m('{}^{238}_{92}\\mathrm{U}')}): A, Z, N = …`, 2)
 + wl('Bắn hạt alpha (Rutherford) · Dự đoán:', 1) + wl('Thấy:', 2)
 + wl('Đồng vị neon · Dự đoán:', 1) + wl('Thấy / vì sao 20,18:', 2))}${hinh.anh('rutherford-alpha-qua-la-vang.png', 'Hạt alpha bay qua các nguyên tử vàng; chấm đỏ là hạt nhân.')}</div>
${foot(5)}</section>

${btmPages(6, { m, head, foot, tag, lines, wl, hinh })}
${ttPages(8, { m, head, foot, lines })}`}
${fixPage(10, { title: 'SỬA BÀI TRÊN LỚP', ...(TOM_TAT ? { ks: [5, 3, 3, 3] } : {}) })}
${fixPage(11, { title: 'SỬA BÀI KIỂM TRA CHƯƠNG', lap: true, ks: TOM_TAT ? [5, 3, 3, 2] : [5, 5, 5, 5] })}
<!-- TRANG 10: làm lại câu sai sau 1 tuần (retrieval cách quãng) -->
<section class="page">
${head('LÀM LẠI CÂU SAI · SAU 1 TUẦN')}
<div class="card soft" style="padding:1mm 3mm"><b>Câu lấy từ:</b> trang ${10 + OFF} (câu ……………) · trang ${11 + OFF} (câu ……………)</div>
${(TOM_TAT ? [1, 2, 3, 4] : [1, 2, 3, 4, 5]).map((i) => `<h3><i>${i}</i>Câu …… <span class="hint">(từ trang ……)</span> &nbsp;<span class="ck"></span>lần này đúng</h3>${box(lines(TOM_TAT ? 4 : 3))}`).join('')}
<div class="card soft" style="margin-top:1.5mm;padding:1mm 3mm"><b>Kết quả:</b> đúng ……/…… &nbsp;<span class="ck"></span>đã hỏi thầy câu còn sai</div>
${gioiThieu}
${foot(12)}</section>

</body></html>`;

const out = process.argv[2] ?? resolve(HERE, TOM_TAT ? 'out/ruot-tap-vl12-bai14-tomtat.pdf' : 'out/ruot-tap-vl12-bai14.pdf');
mkdirSync(dirname(out), { recursive: true });
let h = MOC ? html.replaceAll('border:.3mm solid var(--navy);border-radius:1.5mm', 'border:0;border-left:.7mm solid var(--navy)') : html;
if (CHU_TO) h = h.replaceAll('font-size:2.95mm', 'font-size:var(--fs-sm)');
writeFileSync(out + '.html', h);
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--no-sandbox', '--allow-file-access-from-files'] });
const p = await b.newPage();
await p.goto(pathToFileURL(out + '.html').href, { waitUntil: 'networkidle0' });
await p.evaluate(chuanHoa);
await p.evaluate('document.fonts.ready');
// bản tóm tắt (18/12): khối lý thuyết có hình bên phải → hình nổi phải, danh sách chảy quanh hình, tách được từng ý khi sang trang (bớt chỗ trống đáy trang)
if (CHU_TO && TOM_TAT) await p.evaluate(() => document.querySelectorAll('.tt-ly.fig-side').forEach((b) => {
  const w = getComputedStyle(b).gridTemplateColumns.split(' ').at(-1); const fig = b.lastElementChild, txt = b.firstElementChild;
  b.classList.replace('fig-side', 'fl'); b.removeAttribute('style'); fig.style.cssText += `;float:right;width:${w};margin:0 0 1mm 3mm`;
  b.prepend(fig); if (txt.tagName === 'DIV') txt.replaceWith(...txt.childNodes);
}));
if (CHU_TO) console.log(await p.evaluate(tachTrang, { start: OFF + 1, bai: SO, gon: true, ghiSau: 5, ...(TOM_TAT ? { nhom: [0, 4, 5, 6, 9, 10, 11, 12], catDong: [5, 10, 11, 12], noi: [1, 4], nhanGhi: false } : { nhom: [5, 7, 9, 10, 11, 12], catDong: [10, 11, 12] }) }));
const diag = await p.evaluate(() => [...document.querySelectorAll('.page')].map((pg, i) => {
  const gt = pg.querySelector('.page>.gt');   // ô QR đặt tuyệt đối ở đáy → nội dung phải dừng trên mép ô ≥ 1 mm
  const lim = gt ? gt.getBoundingClientRect().top - 3.7795 : pg.getBoundingClientRect().bottom - 14 * 3.7795;
  let max = 0; pg.querySelectorAll('.page>*:not(.foot):not(.gt)').forEach(e => { max = Math.max(max, e.getBoundingClientRect().bottom); });
  return `trang ${i + 1}: dư ${Math.round((lim - max) / 3.7795)} mm; katexErr=${pg.querySelectorAll('.katex-error').length}${pg.querySelector('.chb') ? '; dòng sửa bài ' + [...pg.querySelectorAll('.chb')].map((c) => c.querySelectorAll('.ln').length).join(',') : ''}`;
}));
console.log(diag.join('\n'));
if (process.env.RUOT_TAP_DO) console.log(await p.evaluate(() => [...document.querySelectorAll('body>section.page')].slice(0, 6).map((pg, i) => `-- trang ${i + 1} goc=${pg.dataset.goc} nhom=${pg.dataset.nhom}\n` + [...pg.children].filter((e) => !e.matches('.foot')).map((e) => `  ${Math.round(e.getBoundingClientRect().height / 3.7795)} mm ${e.tagName.toLowerCase()}.${e.className} ${e.textContent.trim().slice(0, 40)}${e.matches(".fl,.ktn") ? " [" + [...e.children].map((c) => c.tagName + ":" + Math.round(c.getBoundingClientRect().height / 3.7795) + "x" + Math.round(c.getBoundingClientRect().width / 3.7795)).join(" ") + "]" : ""}`).join('\n')).join('\n')));
await p.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
await b.close();
