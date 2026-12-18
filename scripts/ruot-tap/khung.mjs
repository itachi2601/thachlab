// Khung dùng chung cho ruột tập VL12 từ Bài 15 trở đi (bai15.mjs … bai18.mjs): cùng bố cục 12 trang, cùng quy ước thầy chốt 25/10/2026
// (xem skill sach-in-tu-web, mục "Ruột tập theo bài"). bai14.mjs giữ nguyên bản riêng (đã in thử), khung này chép CSS/trang cố định từ đó.
// Dùng: const K = khoiTao({ bai: 15, lid: 16, ten: 'NĂNG LƯỢNG LIÊN KẾT' }); rồi ghép trang 1–5 bằng các helper K.*, gọi
// `await K.dung({ p15: '<section>…', btm: { dang, tach: [3, 3], kq: [[1,2,3],[4,5,6]], khoNhat: true }, tra: 'chuỗi tra nhanh' })`.
// Trang 8–12 (sửa bài, làm lại, ghi chú) sinh tự động; trang 6–7 từ btm.dang (module bai14-btm.mjs chỉ lấy btmCss).
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chuanHoa, fontsBu } from './ky-tu-in.mjs';
import { btmCss } from './bai14-btm.mjs';
import { ttCss } from './bai14-tuongtu.mjs';
import { tomTatCss, tomTatBo } from './tom-tat.mjs';
import { hinh as hinh14 } from './hinh.mjs';
import { hinhCh4 } from './hinh-ch4.mjs';
const HERE = dirname(fileURLToPath(import.meta.url));
const BOOK = [resolve(HERE, '../../book/'), '/Users/MAC/Projects/thachlab/book'].find((d) => existsSync(d + '/node_modules')) + '/';
const require = createRequire(BOOK + 'package.json');
const katex = require('katex');
const qrcode = require('qrcode-generator');
const puppeteer = require('puppeteer-core');

export const hinh = { ...hinh14, ...hinhCh4 };
export const m = (s) => katex.renderToString(s, { throwOnError: true, output: 'html' });
export const qrSvgOf = (url) => { const q = qrcode(0, 'M'); q.addData(url); q.make(); return q.createSvgTag({ cellSize: 3, margin: 0, scalable: true }); };

const F = resolve(HERE, 'fonts') + '/source-sans-3-';
const UR = {
  latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
  'latin-ext': 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF',
  vietnamese: 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB',
};
export const fonts = [400, 700].flatMap((w) => Object.keys(UR).map((sub) =>
  `@font-face{font-family:BV;font-weight:${w};src:url("${pathToFileURL(F + sub + '-' + w + '-normal.woff2').href}");unicode-range:${UR[sub]}}`)).join('') + fontsBu;

export const lines = (n) => Array.from({ length: n }, () => '<div class="ln"></div>').join('');
export const wl = (label, n) => `<div class="ln"><b>${label}</b></div>` + lines(n - 1);
export const fill = (w = 18) => `<span class="fill" style="min-width:${w}mm"></span>`;
// Ô đáp số cho Bài tương tự giải vào vở (thầy chốt 10/11): o = ['a', 'b', 'c'] → "Đáp số (giải vào vở): a) ▭ b) ▭ c) ▭", ô 25 mm, tự xuống hàng.
export const dapSo = (o, w = 25) => `<div class="dso"><b>Đáp số:</b>${o.map((l) => `<span class="nw"><b>${l})</b>${fill(w)}</span>`).join('')}</div>`;
export const nw = (s) => `<span class="nw">${s}</span>`;
export const exp = '<span class="exp"></span>';
export const ck = '<span class="ck"></span>';
export const yn = `<td style="white-space:nowrap;padding:.2mm 1.8mm"><span class="ck"></span>Có &nbsp;<span class="ck"></span>Không</td>`;
export const box = (inner, extra = '') => `<div style="background:#fff;border:.3mm solid var(--grid);border-radius:1.5mm;padding:1mm 3mm;${extra}">${inner}</div>`;
export const rkRow = (i) => `<tr><td><b>${i}</b></td><td></td><td><span class="ck"></span></td><td><span class="ck"></span></td></tr>`;
export const rkTable = (rows) => `<table class="rk"><tr><th style="width:9mm">Câu</th><th>Em chọn</th><th style="width:15mm">Chắc?</th><th style="width:15mm">Đúng?</th></tr>${rows}</table>`;
export const rkHai = (a, b) => `<div class="two">${rkTable(a.map(rkRow).join(''))}${rkTable(b.map(rkRow).join(''))}</div>`;
export const opt = (c, s) => `<div class="opt"><span class="b">${c}</span><span>${s}</span></div>`;
export const abcd = (a) => a.map((s, i) => `<div><b>${'ABCD'[i]}.</b> ${s}</div>`).join('');
// Một dòng chọn đáp án + chắc + (tuỳ) lí do
export const chon = (n = 10) => `Em chọn: ${fill(n)} <span class="ck"></span>chắc &nbsp;<span class="ck"></span>không chắc`;

// Đánh số trang liền mạch cả quyển (một quyển = một chương, năm bài × 12 trang): bài 14 = tr.1–12, bài 15 = tr.13–24 … bài 18 = tr.49–60.
// BOOK_PAGE_START (mặc định 1) = số trang của trang đầu bài 14, để quyển nối tiếp chương liền kề (vd 61 nếu chương trước dài 60 trang);
// số bắt đầu chẵn thì lề gáy đổi bên (class .flip). Nhãn "Tập t·ô" trên giấy dùng số trang tuyệt đối này.
// RUOT_TAP_KIEU=moc: "kiểu mộc" (27/11/2026, HS phản hồi tập "trông AI quá") — gỡ dấu vết hệ thống: mã ô thành chữ xám nhỏ, bỏ ô số đầu mục,
// bỏ phần lớn ô tick (chỉ giữ ở Dự đoán), nhãn viết như câu nói thường, hộp bỏ viền kín. Không đặt biến → bản cũ y nguyên.
export const MOC = process.env.RUOT_TAP_KIEU === 'moc';
// Đổi chữ IN HOA thành chữ thường cho tiêu đề: bỏ qua thẻ HTML và mọi thứ trong KaTeX (kí hiệu L, U, °C phải giữ), chỉ đổi từ ≥ 2 chữ viết hoa hết,
// giữ từ viết tắt (GIU) và viết hoa lại tên riêng (TEN). Thiếu tên nào thì thêm vào TEN.
const GIU = new Set(['BTVN', 'QR', 'SI', 'THPT', 'LED', 'AC', 'DC', 'GPS', 'MRI', 'PET', 'CT', 'UV']);
// số La Mã chỉ giữ hoa khi đứng sau Chương/Phần hoặc cuối cụm ("LÒ VI SÓNG" → "lò vi sóng", "CHƯƠNG VI" giữ)
const LAMA = new Set(['II', 'III', 'IV', 'VI', 'VII', 'VIII', 'IX']);
const giuLaMa = (w, off, s) => LAMA.has(w) && (/(chương|phần|chuong|phan)\s+$/iu.test(s.slice(0, off)) || /^\s*([.,:;)–-]|$)/u.test(s.slice(off + w.length)));
const TEN = ['Celsius', 'Kelvin', 'Fahrenheit', 'Joule', 'Coulomb', 'Newton', 'Ampère', 'Ampe', 'Ohm', 'Faraday', 'Lenz', 'Lorentz', 'Boyle', 'Charles', 'Gay-Lussac', 'Avogadro', 'Boltzmann', 'Brown', 'Clapeyron', 'Rutherford', 'Bohr', 'Einstein', 'Planck', 'Becquerel', 'Curie', 'Geiger', 'Galilei', 'Archimedes', 'Pascal', 'Hooke', 'Kepler', 'Doppler', 'Young', 'Huygens', 'Maxwell', 'Hertz', 'Volta', 'Watt', 'Oersted', 'Tesla', 'Weber', 'Henry', 'Mariotte', 'Việt Nam', 'Trái Đất', 'Mặt Trời', 'Mặt Trăng', 'PhET'];
const hoaDau = (x, hoa = true) => {
  let sau = 0, dau = hoa;   // sau > 0: đang ở trong khối KaTeX (đếm span lồng nhau)
  return x.split(/(<[^>]+>)/).map((seg) => {
    if (seg.startsWith('<')) {
      if (sau) { if (/^<span\b/.test(seg)) sau++; else if (seg === '</span>') sau--; } else if (/^<span class="katex/.test(seg)) sau = 1;
      return seg;
    }
    if (sau || !seg) return seg;
    let t = seg.replace(/\p{Lu}[\p{Lu}\p{M}]+/gu, (w, off, s) => (GIU.has(w) || giuLaMa(w, off, s) ? w : w.toLowerCase()));
    for (const ten of TEN) t = t.replace(new RegExp(`(?<![\\p{L}])${ten}(?![\\p{L}])`, 'giu'), ten);
    if (dau && /\p{L}/u.test(t)) { t = t.replace(/\p{L}/u, (c) => c.toUpperCase()); dau = false; }
    t = t.replace(/(\p{L}[.!?]\s+)(\p{Ll})/gu, (m, a, c) => a + c.toUpperCase());   // giữ hoa sau dấu chấm câu: "Điện trở. Định luật Ohm"
    return t;
  }).join('');
};
// 'BÀI 1 · SỰ CHUYỂN THỂ' → 'Bài 1. Sự chuyển thể'; 'BÀI 23 · NĂNG LƯỢNG · CÔNG CƠ HỌC' → 'Bài 23. Năng lượng. Công cơ học' (như SGK); 'BÀI 30 · THỰC HÀNH · ĐỘNG LƯỢNG…' → 'Bài 30. Thực hành: động lượng…'; 'BA CÁI BẪY · TRẢ BÀI' → 'Ba cái bẫy, trả bài'
export const tieuDeThuong = (t) => { const [a, ...r] = t.split(' · '); if (!r.length) return hoaDau(a); return /^BÀI \d+(?:[–-]\d+)?$/i.test(a) ? `${hoaDau(a)}. ${r.map((x, i) => (i && /^THỰC HÀNH$/i.test(r[i - 1]) ? hoaDau(x, false) : hoaDau(x))).join('. ').replace(/^(Thực hành)\. /, '$1: ')}` : `${hoaDau(a)}, ${hoaDau(r.join(', '), false)}`; };
const SAO = { 'Dễ': '★', 'Trung bình': '★★', 'Khó': '★★★', 'Nâng cao': '★★★' };
export const BAI_DAU = 14, TRANG_MOI_BAI = 12;
export const TRANG_DAU = Number(process.env.BOOK_PAGE_START ?? 1);
// RUOT_TAP_CHU=to (1/12/2026, HS lớp 11 góp ý Tập 3 #183–189: chữ nhỏ, ít chỗ ghi): thân chữ 10,5 pt (3,7 mm), trang tràn tự tách sang trang
// "(tiếp)", thêm trang GHI CHÉP sau phần học bài mới, rồi đánh số lại chân trang, nhãn ô (n·k) và mọi "tr. N"/"trang N" trong bài.
// Mỗi bài không còn cố định 12 trang → RUOT_TAP_TRANG_BAI = số trang (trong quyển) của trang đầu bài này (script dựng quyển cộng dồn).
export const CHU_TO = process.env.RUOT_TAP_CHU === 'to';
// RUOT_TAP_BO_CUC=tom-tat (thầy chốt 17–18/12/2026, mẫu bài 17 VL12): bài nào truyền dung({ tomTat }) thì trang 1–9 thay bằng bố cục tóm tắt (tom-tat.mjs)
export const TOM_TAT = process.env.RUOT_TAP_BO_CUC === 'tom-tat';
const TRANG_BAI = process.env.RUOT_TAP_TRANG_BAI ? Number(process.env.RUOT_TAP_TRANG_BAI) : null;
// lop/baiDau cho chương khác (vd L10 Ch.4: lop 10, baiDau 23 → bài 23 = tr.1–12). fig trong btm.dang: khoá của `hinh` hoặc chuỗi SVG/HTML sẵn.
export function khoiTao({ bai, lid, ten, sub = 'Vật lí 12 · Chương 4: Vật lí hạt nhân', lop = 12, baiDau = BAI_DAU, gon = false }) {
  const off = TRANG_BAI ? TRANG_BAI - 1 : (bai - baiDau) * TRANG_MOI_BAI + TRANG_DAU - 1;
  let TT = false;   // true khi dung() có tuongTu → bố cục bài 14: 8–9 Bài tương tự, 10–11 sửa bài, 12 làm lại + QR   // + off = số trang trong quyển
  const abs = (t) => String(t).replace(/^(\d+)/, (_, a) => Number(a) + off);
  const absAll = (s) => s.replace(/(\d+)(·\d+)/g, (_, a, k) => Number(a) + off + k);
  const LINK = `https://thachlab.id.vn/lop-hoc/bai/?id=${lid}#muc=kiem-tra`;
  const qrSvg = qrSvgOf(LINK);
  const tag = (t) => `<span class="tag">${MOC ? '' : 'Tập '}${abs(t)}</span>`;
  const foot = (n) => `<div class="foot"><span></span><span>Bài ${bai} · tr. ${n + off}</span></div>`;
  const head = (t, s = '') => `<div class="top"><div><b>${MOC ? tieuDeThuong(t) : t}</b>${s ? `<small>${s}</small>` : ''}</div></div>`;
  const h3 = (i, t, tg = '') => MOC ? `<h3>${t.replace(/^[IVX]+(\.\d+)? · /, '')}</h3>${tg ? tag(tg) : ''}` : `<h3><i>${i}</i>${t}</h3>${tg ? tag(tg) : ''}`;
  const card = (inner, extra = '', cls = '') => `<div class="card ${cls}" style="${extra}">${inner}</div>`;
  const gioiThieu = `<div class="gt"><div class="gtq"><div class="qr">${qrSvg}</div></div><div>
<b>Xem lại bài ${bai} trên thachlab.id.vn:</b> quét mã bên để mở đúng bài này (lý thuyết, thí nghiệm, tự kiểm tra, bài tập mẫu).</div></div>`;

  // bản tóm tắt: ô chữa giống bài 17 (4 tick lí do + làm lại + dòng Mẹo nhớ)
  const chuaTT = (k) => `<div class="chb"><div class="chh"><b>Câu ……</b> <span>sai vì: <span class="ck"></span>đọc đề <span class="ck"></span>công thức <span class="ck"></span>tính <span class="ck"></span>đơn vị</span><span><span class="ck"></span>làm lại (tr.${12 + off})</span></div>${lines(k - 1)}<div class="ln"><b>Mẹo nhớ:</b></div></div>`;
  const chua = (k) => MOC ? `<div class="chb"><div class="chh"><b>Câu ……</b> <span>sai vì (khoanh): đọc đề &nbsp;/&nbsp; công thức &nbsp;/&nbsp; tính &nbsp;/&nbsp; đơn vị</span><span>làm lại ở tr.${(TT ? 12 : 10) + off}</span></div>${lines(k)}</div>`
    : `<div class="chb"><div class="chh"><b>Câu ……</b> <span>sai vì: <span class="ck"></span>đọc đề <span class="ck"></span>công thức <span class="ck"></span>tính <span class="ck"></span>đơn vị</span><span><span class="ck"></span>làm lại (tr.${(TT ? 12 : 10) + off})</span></div>${lines(k)}</div>`;
  const fixPage = (n, tra, { title, lap = false, ks = [5, 5, 5, 4, 4], tuLam = [7, 9] }) => `<section class="page">
${head(title)}
<div class="card soft" style="padding:1mm 3mm"><div style="display:flex;gap:4mm;flex-wrap:wrap"><span>Đề: ……………………………</span><span>Điểm: ……/……</span>${lap ? '<span>Lần trước: ……/……</span>' : MOC ? '' : '<span>Làm trên: <span class="ck"></span>thachlab <span class="ck"></span>Azota</span>'}</div>
<div style="margin-top:.6mm"><b>Câu sai:</b> P.I <span class="fill" style="min-width:24mm"></span> · P.II <span class="fill" style="min-width:20mm"></span> · P.III <span class="fill" style="min-width:12mm"></span></div></div>
<h3><i>1</i>${TT === 'tt' ? 'Chữa bài' : MOC ? 'Ghi lại lúc thầy chữa' : 'Thầy chữa'}</h3>
${ks.map(TT === 'tt' ? chuaTT : chua).join('')}
<h3><i>2</i>Ghi nhớ sau buổi sửa</h3>
${box(lines(2))}
${lap && TT === 'tt' ? `<div class="card soft" style="padding:1mm 3mm;margin-top:1.5mm"><b>Kế hoạch ôn chương:</b> dạng còn yếu D…… · ôn bằng <span class="ck"></span>phần tự làm tr.${tuLam[0] + off}${tuLam[1] > tuLam[0] ? '–' + (tuLam[1] + off) : ''} &nbsp;<span class="ck"></span>web &nbsp;<span class="ck"></span>hỏi giáo viên</div>` : ''}
<div class="tra"><b>Xem lại ở Tập:</b> ${absAll(tra)}</div>
${foot(n)}</section>`;

  const btvn = () => `<h3><i>1</i>Đề BTVN</h3>
<div class="card" style="padding:1.2mm 3mm">
<div>
<div><b>Đề:</b> <span class="fill" style="min-width:52mm"></span> &nbsp;<b>Số câu:</b> <span class="fill" style="min-width:10mm"></span></div>
<div style="margin-top:.8mm">${MOC ? '<b>Làm ở:</b> <span class="fill" style="min-width:30mm"></span>' : '<b>Làm ở:</b> <span class="ck"></span>thachlab &nbsp;<span class="ck"></span>Azota &nbsp;<span class="ck"></span>giấy'} &nbsp;· <b>Hạn:</b> ……/……</div>
${wl(TT === 'tt' ? 'Ghi chú về đề:' : 'Ghi chú của thầy về đề:', MOC ? 1 : 2)}
<div style="margin-top:.8mm">${MOC ? '' : '<span class="ck"></span><b>Đã nộp</b> &nbsp;· '}<b>Điểm:</b> ……/…… &nbsp;· <b>Câu sai:</b> <span class="fill" style="min-width:34mm"></span></div>
</div>
</div>`;

  // ---- Bài tập mẫu (trang 6–7) ----
  const f = (w) => fill(w);
  // cot: số cột ô đáp số (mặc định 3–4 trên một hàng); cot: 2 khi đáp số dài/kép (vd "N = 160 N; Fms = 40 N") — HS ảo 10/11 báo ô 28 mm không vừa
  const ansRow = (labels, cot) => `<div class="ans${labels.length === 3 ? ' c3' : ''}"${cot ? ` style="grid-template-columns:repeat(${cot},1fr)"` : ''}>${labels.map((l) => `<div><b>${l})</b>${f(10)}</div>`).join('')}</div>`;
  const tu = '<span><span class="ck"></span>tự làm &nbsp;<span class="ck"></span>cần gợi ý</span>';
  const figOf = (fig) => typeof fig === 'function' ? fig() : hinh[fig] ? hinh[fig]() : fig;
  const gi = (k, fig) => !k ? '' : fig ? `<div class="fig-side" style="grid-template-columns:1fr 46mm;margin-bottom:.8mm"><div class="gi" style="margin:0">${wl('Phân tích và giải:', k)}</div>${figOf(fig)}</div>` : `<div class="gi">${wl('Phân tích và giải:', k)}</div>`;
  const tenDang = (t) => { const x = t.match(/^(Dạng \d+) · (Dễ|Trung bình|Khó|Nâng cao) · (.*)$/); return x ? [`${x[1]}. ${x[3]}`, `<span class="sao">${SAO[x[2]]}</span>`] : [t, '<span></span>']; };
  const block = (d) => `<div class="bt"><div class="hd">${MOC ? `<span>${tenDang(d.t)[0]}</span>${tenDang(d.t)[1]}` : `<span>${d.t}</span>${tu}`}</div><div class="de">${d.de}</div>${d.bang ?? ''}<div class="nd"><b>Mấu chốt:</b> ${d.nd}</div>${gi(d.gi, d.fig)}${ansRow(d.a, d.cot)}</div>`;
  const kq = (ds) => MOC && TT ? `<div class="card soft" style="padding:1.2mm 3mm">Làm xong bài tương tự (tr. ${8 + off}–${9 + off}), ghi số bài em làm đúng: ${ds.map((i) => `dạng ${i}: ……/2`).join(', ')}</div>`
    : TT ? `<div class="card soft" style="padding:1.2mm 3mm"><b>Bài tương tự (tr. ${8 + off}–${9 + off}):</b> đúng ${ds.map((i) => `D${i} ……/2`).join(' · ')}</div>`
    : `<div class="card soft" style="padding:1.2mm 3mm"><b>Ba bài tương tự:</b> đúng ${ds.map((i) => `D${i} ……/3`).join(' · ')}</div>`;
  const btmTrang = (n, btm) => {
    const [a, b] = btm.tach, cuoi = btm.dang.length;
    return `<section class="page">
${head(`BÀI TẬP MẪU · DẠNG 1–${a}`)}
${MOC ? tag(`${n}·1`) + '<div style="height:1mm"></div>' : h3(1, 'Nhận dạng và đáp số', `${n}·1`)}
${btm.dang.slice(0, a).map(block).join('\n')}
${kq(btm.kq[0])}
${foot(n)}</section>
<section class="page">
${head(`BÀI TẬP MẪU · DẠNG ${a + 1 === cuoi ? cuoi : `${a + 1}–${cuoi}`}`)}
${MOC ? tag(`${n + 1}·1`) + '<div style="height:1mm"></div>' : h3(1, 'Giải', `${n + 1}·1`)}
${btm.dang.slice(a).map(block).join('\n')}
${kq(btm.kq[1])}
${btm.khoNhat === false ? '' : `<div class="card soft" style="padding:1.2mm 3mm">Dạng em thấy khó nhất: D……, vì:${lines(1)}</div>`}
${foot(n + 1)}</section>`;
  };

  const css = `${fonts}
@page{size:165mm 240mm;margin:0}
*{box-sizing:border-box}
:root{--ink:#1c2540;--navy:#1d3a78;--grid:#d3dbec;--soft:#eef2fa;--hint:#5f6a88;--fs-h1:4.4mm;--fs-h3:3.7mm;--fs-body:3.3mm;--fs-sm:2.95mm;--pl:20mm;--pr:10mm}
body{margin:0;font:400 var(--fs-body)/1.45 BV,KaTeX_Main,KaTeX_AMS,sans-serif;text-rendering:optimizeLegibility;font-kerning:normal;color:var(--ink)}
.page{width:165mm;height:240mm;padding:11mm var(--pr) 14mm var(--pl);position:relative;overflow:hidden;page-break-after:always;
 background-image:linear-gradient(var(--grid) .15mm,transparent .15mm),linear-gradient(90deg,var(--grid) .15mm,transparent .15mm);background-size:5mm 5mm;background-position:var(--pl) 11mm}
.page:nth-of-type(even){--pl:10mm;--pr:20mm}
.page>*{position:relative}
body.flip .page:nth-of-type(odd){--pl:10mm;--pr:20mm}body.flip .page:nth-of-type(even){--pl:20mm;--pr:10mm}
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
.mo td{height:27mm;vertical-align:top;font-size:var(--fs-sm);color:var(--hint)}.mo td div{border-bottom:.2mm dotted var(--grid);margin-top:5mm}.mo td div:first-child{margin-top:0;padding-bottom:8.5mm}
.rk td,.rk th{padding:0 1mm;height:5mm;line-height:3.6mm;font-size:var(--fs-sm);text-align:center;vertical-align:middle}.rk .ck{margin:0;vertical-align:middle}
.foot{position:absolute;left:var(--pl);right:var(--pr);bottom:5mm;display:flex;justify-content:space-between;font-size:var(--fs-sm);color:var(--hint);background:#fff;padding:0 1mm}
.big{font-size:7mm;text-align:center;padding:0}
.qr{width:29mm;height:29mm;padding:2mm;background:#fff;border:.3mm solid var(--grid);flex:none}.qr svg{width:25mm;height:25mm;display:block}
.tag{position:absolute;right:var(--pr);margin:1.6mm 0 0;border-radius:1mm;padding:.2mm 2mm;background:var(--navy);color:#fff;font-size:var(--fs-sm);font-weight:700;line-height:4.6mm}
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
.tbl-ct td{height:6.5mm}
${btmCss}
${ttCss}
${TOM_TAT ? tomTatCss : ''}
.dso{display:flex;flex-wrap:wrap;align-items:flex-end;gap:1mm 3.5mm;font-size:var(--fs-sm);line-height:6mm;margin:.4mm 0 1mm}.dso .fill{height:5.5mm}${MOC ? `
h3 i{display:none}h3{font-size:3.9mm;margin:1.5mm 0 1mm}
.tag{background:none;color:#9aa3ba;font-weight:400;padding:0;font-size:2.5mm}
.card,.chb,.bt,.tt{border:0;border-left:.7mm solid var(--navy);border-radius:0}
.card.soft{border-left-color:var(--grid)}
.bt,.tt{border-left-color:var(--grid);margin-bottom:2.2mm}
.bt .hd,.tt .hd{font-size:3.5mm}.sao{color:var(--navy);letter-spacing:.3mm;font-weight:400}
.bt .gi{border:0;padding:0}
.rk .ck{display:none}
.tudo{background:#fff;border:.3mm dashed var(--hint);border-radius:1.5mm;padding:1mm 3mm}` : ''}${CHU_TO ? `
:root{--fs-h1:4.9mm;--fs-h3:4.1mm;--fs-body:3.7mm;--fs-sm:3.3mm}
.ghi-nhan{margin-top:3mm;padding-top:1mm;border-top:.3mm dashed var(--hint);color:var(--hint);font-size:var(--fs-sm);background:#fff;display:inline-block;padding-right:2mm}
${MOC ? 'h3{font-size:4.3mm}.tag{font-size:2.8mm}.bt .hd,.tt .hd{font-size:3.9mm}' : ''}` : ''}`;

  // tuongTu (bố cục bài 14, thầy chốt 10/11): { trang: [[bài…], [bài…]], dap: ['đáp số tr.8', 'đáp số tr.9'], tieuDe: ['DẠNG 1–3', 'DẠNG 4–5'] },
  // mỗi bài { t: 'Dạng 1 · Bài 1', de: 'đề (đủ hằng số)', k: số dòng kẻ ≈ số ý }
  // Giải vào vở (thầy chốt 10/11, chuẩn mới): tuongTu.vo = true và mỗi bài o: ['a','b','c'] thay k → in ô đáp số 25 mm thay dòng kẻ; MỖI DẠNG 2 bài, đáp số tính bằng Python, in lật ngược.
  const ok = '<span><span class="ck"></span>đúng &nbsp;<span class="ck"></span>sai, đã sửa</span>';
  const ttTrang = (n, tt) => tt.trang.map((ds, i) => `<section class="page">
${head(`BÀI TƯƠNG TỰ · ${tt.tieuDe[i]}`, tt.vo ? (i === 0 ? 'Bài về nhà: giải vào vở, ghi đáp số vào ô rồi lật trang dò đáp số' : 'Giải vào vở; chỗ trống còn lại dùng làm nháp') : (i === 0 ? 'Làm tại chỗ, không nhìn trang Bài tập mẫu; xong mới tick và đối chiếu đáp số' : 'Chỗ trống còn lại dùng làm nháp'))}
${ds.map((b) => `<div class="tt"><div class="hd"><span>${MOC ? b.t.replace(/^(Dạng \d+) · Bài (\d+)$/, '$1, bài $2') : b.t}</span>${MOC ? '<span></span>' : ok}</div><div class="de">${b.de}</div>${b.o ? dapSo(b.o) : lines(b.k)}</div>`).join('\n')}
<div class="dap"><b>${MOC ? 'Đáp số, làm xong mới xem:' : 'Đáp số (lật ngược trang để đọc, làm xong mới xem):'}</b> ${tt.dap[i]}</div>
${foot(n + i)}</section>`).join('\n');
  const lamLai = (n, k) => `<section class="page">
${head('LÀM LẠI CÂU SAI · SAU 1 TUẦN')}
<div class="card soft" style="padding:1mm 3mm"><b>Câu lấy từ:</b> trang ${n - 2 + off} (câu ……………) · trang ${n - 1 + off} (câu ……………)</div>
${Array.from({ length: k[0] }, (_, i) => `<h3><i>${i + 1}</i>Câu …… <span class="hint">(từ trang ……)</span>${MOC ? '' : ' &nbsp;<span class="ck"></span>lần này đúng'}</h3>${box(lines(k[1]))}`).join('')}
<div class="card soft" style="margin-top:1.5mm;padding:1mm 3mm"><b>Kết quả:</b> đúng ……/……${MOC ? ' · câu còn sai, mang hỏi giáo viên: ……………' : ' &nbsp;<span class="ck"></span>đã hỏi giáo viên câu còn sai'}</div>
${TT ? gioiThieu : ''}
${foot(n)}</section>`;
  const T = tomTatBo({ m, lines, wl, qrOf: qrSvgOf });

  async function dung({ trang1to5, btm, tra, tuongTu, tomTat, out, fix2 = {}, tuLam }) {
    // tomTat: (K, T) => HTML 9 trang gốc của bố cục tóm tắt; chỉ dùng khi RUOT_TAP_BO_CUC=tom-tat (không bật thì dựng bản cũ y nguyên)
    const TTAT = TOM_TAT && !!tomTat;
    out ??= resolve(HERE, `out/ruot-tap-vl${lop}-bai${bai}${TTAT ? '-tomtat' : ''}.pdf`);
    TT = TTAT ? 'tt' : !!tuongTu;
    const sau = TTAT ? `${fixPage(10, tra, { title: 'SỬA BÀI TRÊN LỚP', ks: [5, 3, 3, 3] })}
${fixPage(11, tra, { title: 'SỬA BÀI KIỂM TRA CHƯƠNG', lap: true, ks: [5, 3, 3, 2], ...(tuLam ? { tuLam } : {}) })}
${lamLai(12, [4, 4])}` : TT ? `${ttTrang(8, tuongTu)}
${fixPage(10, tra, { title: 'SỬA BÀI TRÊN LỚP' })}
${fixPage(11, tra, { title: 'SỬA BÀI KIỂM TRA CHƯƠNG', lap: true, ks: [5, 5, 4, 4, 4], ...fix2 })}
${lamLai(12, [5, 3])}` : null;
    const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Ruột tập Vật lí ${lop} – Bài ${bai}</title>
<link rel="stylesheet" href="${pathToFileURL(BOOK + 'node_modules/katex/dist/katex.min.css').href}">
<style>${css}</style></head><body${(off + 1) % 2 === 0 ? ' class="flip"' : ''}>
${TTAT ? tomTat(K, T) : `${trang1to5}
${btmTrang(6, btm)}`}
${sau ?? `${fixPage(8, tra, { title: 'SỬA BÀI TRÊN LỚP' })}
${fixPage(9, tra, { title: 'SỬA BÀI KIỂM TRA CHƯƠNG', lap: true, ks: [5, 5, 4, 4, 4], ...fix2 })}
<section class="page">
${head('LÀM LẠI CÂU SAI · SAU 1 TUẦN')}
<div class="card soft" style="padding:1mm 3mm"><b>Câu lấy từ:</b> trang ${8 + off} (câu ……………) · trang ${9 + off} (câu ……………)</div>
${[1, 2, 3, 4].map((i) => `<h3><i>${i}</i>Câu …… <span class="hint">(từ trang ……)</span> &nbsp;<span class="ck"></span>lần này đúng</h3>${box(lines(6))}`).join('')}
<div class="card soft" style="margin-top:1.5mm;padding:1mm 3mm"><b>Kết quả:</b> đúng ……/…… &nbsp;<span class="ck"></span>đã hỏi giáo viên câu còn sai</div>
${foot(10)}</section>
${[11, 12].map((n) => `<section class="page dots">
${head('GHI CHÚ')}
${n === 12 ? gioiThieu : ''}
${foot(n)}</section>`).join('')}`}
</body></html>`;
    mkdirSync(dirname(out), { recursive: true });
    // kiểu mộc: hộp viền kín viết inline trong file bài → vạch trái, cho đồng bộ với .card
    let h = MOC ? html.replaceAll('border:.3mm solid var(--navy);border-radius:1.5mm', 'border:0;border-left:.7mm solid var(--navy)') : html;
    if (CHU_TO) h = h.replaceAll('font-size:2.95mm', 'font-size:var(--fs-sm)');
    writeFileSync(out + '.html', h);
    const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--no-sandbox', '--allow-file-access-from-files'] });
    const p = await b.newPage();
    await p.goto(pathToFileURL(out + '.html').href, { waitUntil: 'networkidle0' });
    await p.evaluate(chuanHoa);
    await p.evaluate('document.fonts.ready');
    // bản tóm tắt: khối lý thuyết có hình bên phải → hình nổi phải, chữ chảy quanh, tách được từng ý khi sang trang (như bài 17)
    if (CHU_TO && TTAT) await p.evaluate(() => document.querySelectorAll('.tt-ly.fig-side').forEach((b) => {
      const w = getComputedStyle(b).gridTemplateColumns.split(' ').at(-1); const fig = b.lastElementChild, txt = b.firstElementChild;
      b.classList.replace('fig-side', 'fl'); b.removeAttribute('style'); fig.style.cssText += `;float:right;width:${w};margin:0 0 1mm 3mm`;
      b.prepend(fig); if (txt.tagName === 'DIV') txt.replaceWith(...txt.childNodes);
    }));
    if (CHU_TO && TTAT) console.log(await p.evaluate(tachTrang, { start: off + 1, bai, gon: true, ghiSau: 5, nhom: [0, 4, 5, 6, 9, 10, 11, 12], catDong: [5, 10, 11, 12], noi: [1, 4], nhanGhi: false }));
    else if (CHU_TO) console.log(await p.evaluate(tachTrang, { start: off + 1, bai, gon, ghiSau: 5, nhom: TT ? [5, 7, 9, 10, 11, 12] : [5, 7, 8, 9, 10, 12], catDong: TT ? [10, 11, 12] : [8, 9, 10, 11, 12] }));
    const diag = await p.evaluate(() => [...document.querySelectorAll('.page')].map((pg, i) => {
      // ô QR (.gt) đặt tuyệt đối ở đáy 13 mm → không tính vào dòng chảy; nội dung phải dừng trên mép ô đó ≥ 1 mm
      const gt = pg.querySelector('.page>.gt');
      const lim = gt ? gt.getBoundingClientRect().top - 3.7795 : pg.getBoundingClientRect().bottom - 14 * 3.7795;
      let max = 0; pg.querySelectorAll('.page>*:not(.foot):not(.gt)').forEach((e) => { max = Math.max(max, e.getBoundingClientRect().bottom); });
      return `trang ${i + 1}: dư ${Math.round((lim - max) / 3.7795)} mm; katexErr=${pg.querySelectorAll('.katex-error').length}${pg.querySelector('.chb') ? '; dòng sửa bài ' + [...pg.querySelectorAll('.chb')].map((c) => c.querySelectorAll('.ln').length).join(',') : ''}`;
    }));
    if (process.env.RUOT_TAP_DO) console.log(await p.evaluate(() => [...document.querySelectorAll('body>section.page')].map((pg, i) => `-- trang ${i + 1} goc=${pg.dataset.goc}\n` + [...pg.children].filter((e) => !e.matches('.foot')).map((e) => `  ${Math.round(e.getBoundingClientRect().height / 3.7795)} mm ${e.tagName.toLowerCase()}.${[...e.classList].join('.')} ${e.textContent.trim().slice(0, 40)}`).join('\n')).join('\n')));
    console.log(diag.join('\n'));
    await p.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
    await b.close();
    console.log('→', out);
  }
  const K = { bai, lid, tag, foot, head, h3, card, btvn, gi, dung, gioiThieu, ten, sub, hinh, m, off, T };
  return K;
}

// Chạy trong trang (puppeteer) khi RUOT_TAP_CHU=to. `nhom`: số trang gốc CUỐI mỗi nhóm (trang trong cùng nhóm chảy nối nhau: phần tràn
// dồn lên đầu trang sau, trước tiêu đề trang đó; hết nhóm mới thêm trang "(tiếp)"). `catDong`: trang gốc chỉ có dòng kẻ để viết
// (sửa bài, làm lại) — tràn thì bớt dòng kẻ ở khối nhiều dòng nhất trước. Trang GHI CHÉP chèn sau trang gốc `ghiSau`. Rồi đánh số lại.
// gon (VL12 Ch.4, 16/12/2026): tràn ≤ 40 mm thì bớt dòng kẻ (giữ ≥ 3 mỗi khối) trước khi đẩy sang trang sau — tránh trang "(tiếp)" chỉ có
// một mục; và không để tiêu đề + một dòng mồ côi ở đáy trang.
// noi (bản tóm tắt bài 17, 18/12/2026): các nhóm (chỉ số trong `nhom`) cho chảy liền — trang gốc sau dồn lên nối tiếp trang trước, tiêu đề trang
// thành tiêu đề mục giữa trang; hết chỗ mới sang trang "(tiếp)". Tránh nửa trang trống khi mỗi mục bắt đầu trang mới.
// ghiDong (bản tóm tắt, 18/12): chỗ trống đáy trang ≥ 20 mm thành khối "Ghi chép" có dòng chấm 8 mm kín tới đáy, thay cho nhãn trên nền ô ly.
export function tachTrang({ start, bai, ghiSau, nhom, catDong, gon = false, noi = [], ghiDong = false, nhanGhi = true }) {
  const MM = 3.7795;
  const pages = () => [...document.querySelectorAll('body>section.page')];
  const limitOf = (pg) => { const gt = pg.querySelector(':scope>.gt'); return gt ? gt.getBoundingClientRect().top - MM : pg.getBoundingClientRect().bottom - 14 * MM; };
  const flow = (pg) => [...pg.children].filter((e) => !e.matches('.foot,.gt'));
  // .dap (đáp số in ngược ở đáy trang Bài tương tự) đứng yên ở trang gốc, không chuyển
  const movable = (pg) => { const f = flow(pg).filter((e) => !e.matches('.dap')); return f[0]?.matches('.top') ? f.slice(1) : f; };
  const bottomOf = (pg) => Math.max(0, ...flow(pg).map((e) => e.getBoundingClientRect().bottom));
  const tran = (pg) => bottomOf(pg) > limitOf(pg) + 0.5;
  const coChu = (e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
  const tachDuoc = (e) => (getComputedStyle(e).display === 'block' || e.matches('.fl')) && e.children.length > 1 && !coChu(e) && !e.matches('.katex,svg,figure,.fig,.top,.tt,.bt,.chb,.gi,.kc');   // một bài/một Dạng (đề + ô giải) đi nguyên khối
  const old = pages();
  old.forEach((pg, i) => { pg.dataset.goc = start + i; pg.dataset.nhom = nhom.findIndex((c) => i + 1 <= c); pg.dataset.cat = catDong.includes(i + 1) ? '1' : ''; });
  const bao = [];
  old.forEach((pg) => flow(pg).forEach((e) => { e.dataset.g = pg.dataset.goc; }));
  const daps = [];
  old.forEach((pg) => {
    if (!noi.includes(Number(pg.dataset.nhom))) return;
    const dau = old.find((q) => q.dataset.nhom === pg.dataset.nhom);
    pg.querySelectorAll(':scope>.dap').forEach((d) => daps.push([d, pg.dataset.nhom]));
    if (dau === pg) return;
    const truoc = dau.querySelector(':scope>.gt') || dau.querySelector(':scope>.foot');
    const lap = (e) => { const h = e.nextElementSibling; const t = e.querySelector('b')?.textContent.trim().toLowerCase(); return h?.matches('h3') && t && h.textContent.replace(/^\d+/, '').trim().toLowerCase().startsWith(t); };   // tiêu đề trang trùng tiêu đề mục ngay dưới → bỏ tiêu đề mục, giữ tiêu đề trang
    flow(pg).forEach((e) => { if (e.matches('.top') && lap(e)) e.nextElementSibling.remove(); if (e.matches('.top') && /\(tiếp\)/i.test(e.textContent)) e.remove(); else if (e.isConnected) dau.insertBefore(e, truoc); });
    pg.remove();
  });
  // chuyển con cuối của `cha` sang `dich` (đặt trước `truoc`) tới khi `pg` hết tràn; khối lớn thì tách nửa sau
  const chuyen = (pg, cha, dich, truoc) => {
    for (let n = 0; n < 400 && tran(pg); n++) {
      const kids = cha === pg ? movable(pg) : [...cha.children];
      if (!kids.length) break;
      const last = kids.at(-1); const r = last.getBoundingClientRect();
      if (tachDuoc(last) && r.top < limitOf(pg) - 20 * MM && r.height > 40 * MM) {
        const v = last.cloneNode(false); v.removeAttribute('id'); dich.insertBefore(v, truoc);
        chuyen(pg, last, v, null);
        if (!v.children.length) v.remove(); else truoc = v;
        if (!last.children.length) last.remove();
        continue;
      }
      if (cha === pg && kids.length === 1) break;   // khối đầu trang không tách được
      dich.insertBefore(last, truoc); truoc = last;
    }
    return truoc;
  };
  for (let i = 0, guard = 0; i < pages().length && guard < 300; i++, guard++) {
    const pg = pages()[i];
    if (!tran(pg)) continue;
    const lnBlocks = (min) => [...pg.querySelectorAll('.ln')].map((l) => l.parentElement).filter((v, j, a) => a.indexOf(v) === j)
      .map((b) => [b, [...b.children].filter((c) => c.matches('.ln') && !c.querySelector('b'))]).filter(([, l]) => l.length > min).sort((a, b) => b[1].length - a[1].length);
    if (gon && !pg.dataset.cat && (bottomOf(pg) - limitOf(pg)) / MM <= 40) {
      const giu = pg.innerHTML;
      for (let n = 0; n < 60 && tran(pg); n++) { const ks = lnBlocks(3); if (!ks.length) break; ks[0][1].at(-1).remove(); }
      if (tran(pg)) pg.innerHTML = giu; else continue;   // bớt hết mà vẫn tràn thì trả lại dòng kẻ, đẩy sang trang sau như cũ
    }
    if (pg.dataset.cat) {   // bớt dòng kẻ ở khối nhiều dòng nhất (giữ ≥ 2 dòng mỗi khối)
      for (let n = 0; n < 60 && tran(pg); n++) {
        const ks = [...pg.querySelectorAll('.ln')].map((l) => l.parentElement).filter((v, j, a) => a.indexOf(v) === j)
          .map((b) => [b, [...b.children].filter((c) => c.matches('.ln') && !c.querySelector('b'))]).filter(([, l]) => l.length > 2).sort((a, b) => b[1].length - a[1].length);
        if (!ks.length) break;
        ks[0][1].at(-1).remove();
      }
      if (!tran(pg)) continue;
    }
    const sau = pages()[i + 1];
    let dich, truoc;
    if (sau && sau.dataset.nhom === pg.dataset.nhom) { dich = sau; truoc = sau.firstElementChild; }
    else {
      dich = document.createElement('section'); dich.className = pg.className; dich.dataset.goc = pg.dataset.goc; dich.dataset.nhom = pg.dataset.nhom;
      const gt = pg.querySelector(':scope>.gt'); if (gt) dich.append(gt);
      dich.append(pg.querySelector(':scope>.foot').cloneNode(true));
      pg.after(dich); truoc = dich.querySelector(':scope>.gt') || dich.querySelector(':scope>.foot');
    }
    const moi = dich !== sau;
    truoc = chuyen(pg, pg, dich, truoc);
    // không để tiêu đề / nhãn ô mồ côi ở đáy trang
    for (let k = movable(pg).at(-1); k && movable(pg).length > 1 && k.matches('h3,h4,.tag,.top'); k = movable(pg).at(-1)) { dich.insertBefore(k, truoc); truoc = k; }
    // gon: tiêu đề mục + một khối thấp (< 15 mm) ở đáy trang → chuyển cả hai
    for (let g = 0; gon && g < 4; g++) {
      const mv = movable(pg); if (mv.length < 3) break;
      const [a, b] = mv.slice(-2), ha = mv.at(-3);
      const tieu = (e) => e.matches('h3,h4');
      const cap = tieu(a) ? [a, b] : (a.matches('.tag') && tieu(ha)) ? [ha, a, b] : null;
      if (!cap || b.getBoundingClientRect().height > 15 * MM) break;
      for (const e of cap.reverse()) { dich.insertBefore(e, truoc); truoc = e; }
    }
    // trang mới: nếu phần chuyển sang không mở bằng tiêu đề trang thì thêm tiêu đề "(tiếp)" của mục đang dở (tiêu đề trang cuối còn lại ở trang cũ)
    if (moi && !dich.firstElementChild.matches('.top')) {
      const top = [...pg.querySelectorAll(':scope>.top')].at(-1);
      if (top) {
        const t = top.cloneNode(true); t.querySelector('small')?.remove(); const b = t.querySelector('b'); dich.prepend(t);
        if (b) {   // tên dài: cắt bớt bằng … để "(tiếp)" giữ một dòng
          const ten = b.textContent.replace(/ \(tiếp\)$/, ''); b.textContent = 'X'; const h1 = b.getBoundingClientRect().height;
          b.textContent = ten + ' (tiếp)';
          for (let n = ten.length; b.getBoundingClientRect().height > h1 * 1.5 && n > 12; n -= 2) b.textContent = ten.slice(0, n).replace(/[\s,.;:–-]+$/, '') + '… (tiếp)';
        }
      }
    }
    if (tran(pg)) bao.push(`! trang gốc ${pg.dataset.goc} vẫn tràn ${Math.round((bottomOf(pg) - limitOf(pg)) / MM)} mm (khối không tách được)`);
  }
  // đáp án in ngược về trang cuối nhóm đã nối
  daps.forEach(([d, g]) => { const cuoi = pages().filter((q) => q.dataset.nhom === g).at(-1); cuoi.insertBefore(d, cuoi.querySelector(':scope>.gt') || cuoi.querySelector(':scope>.foot')); });
  // .gian (bản tóm tắt, 18/12): khối có dòng viết được nối thêm dòng để lấp chỗ trống ở đáy trang — xoay vòng các khối trên trang,
  // mỗi khối thêm tối đa data-gian dòng (mặc định 4); không còn chỗ thì thôi. Chỗ trống thành chỗ viết thay vì giấy bỏ không.
  pages().forEach((pg) => {
    const gs = [...pg.querySelectorAll('.gian')].map((g) => ({ g, con: Number(g.dataset.gian || 4) }));
    if (gs.length && !gs.at(-1).g.dataset.gian) gs.at(-1).con = 20;   // khối cuối trang nhận phần chỗ còn lại
    for (let n = 0, het = 0; gs.length && n < 200 && het < gs.length; n++) {
      const o = gs[n % gs.length]; if (o.con <= 0) { het++; continue; }
      const l = [...o.g.children].filter((c) => c.matches('.ln,.lg') && !c.querySelector('b')).at(-1); if (!l) { o.con = 0; het++; continue; }
      const moi = l.cloneNode(true); l.after(moi);
      if (tran(pg)) { moi.remove(); o.con = 0; het++; } else { o.con--; het = 0; }
    }
  });
  // chỗ ghi chép: trang cuối nhóm học bài mới thêm nhãn "Ghi chép" nếu còn ≥ 90 mm, không thì thêm nguyên trang GHI CHÉP;
  // trang khác còn trống ≥ 45 mm ở đáy cũng gắn nhãn "Ghi chép" (nền ô ly sẵn) để HS biết chỗ đó dành để ghi
  const nhan = (pg) => { const d = document.createElement('div'); d.className = 'ghi-nhan'; d.textContent = 'Ghi chép'; pg.insertBefore(d, pg.querySelector(':scope>.gt') || pg.querySelector(':scope>.foot')); };
  const cuoiHoc = pages().filter((pg) => pg.dataset.nhom === '0').at(-1);
  const du = (pg) => (limitOf(pg) - bottomOf(pg)) / MM;
  let themTrang = false;
  if (cuoiHoc && du(cuoiHoc) < 90) {
    const s = document.createElement('section'); s.className = 'page'; s.dataset.nhom = 'ghi';
    const t = cuoiHoc.querySelector(':scope>.top').cloneNode(true); t.querySelector('small')?.remove();
    const b = t.querySelector('b'); b.textContent = /^Bài|^[A-ZĐ][a-zà-ỹ]/.test(b.textContent) && /[a-zà-ỹ]/.test(b.textContent) ? 'Ghi chép' : 'GHI CHÉP';
    s.append(t, cuoiHoc.querySelector(':scope>.foot').cloneNode(true)); cuoiHoc.after(s); themTrang = true;
  }
  if (nhanGhi) pages().forEach((pg) => { if (pg.dataset.nhom !== 'ghi' && !pg.matches('.trong') && du(pg) >= 45) nhan(pg); });
  if (ghiDong) pages().forEach((pg) => {
    if (pg.matches('.trong') || du(pg) < 20) return;
    pg.querySelector(':scope>.ghi-nhan')?.remove();
    const g = document.createElement('div'); g.className = 'ghi-day'; g.innerHTML = '<div class="ln"><b>Ghi chép:</b></div>';
    pg.insertBefore(g, pg.querySelector(':scope>.gt') || pg.querySelector(':scope>.foot'));
    for (let n = 0; n < 30; n++) { const l = document.createElement('div'); l.className = 'ln'; g.append(l); if (tran(pg)) { l.remove(); break; } }
    if (tran(pg)) g.remove();
  });   // .trong: trang ghi chép tự do đã có tiêu đề
  const ps = pages(), dauCua = {}, cuoiCua = {}, tagMap = {};
  ps.forEach((pg, i) => {
    const so = start + i;
    if (pg.dataset.goc) { dauCua[pg.dataset.goc] ??= so; cuoiCua[pg.dataset.goc] = so; }
    pg.querySelectorAll(':scope>[data-g]').forEach((e) => { const g = e.dataset.g; if (g === pg.dataset.goc) return; dauCua[g] = Math.min(dauCua[g] ?? so, so); cuoiCua[g] = Math.max(cuoiCua[g] ?? so, so); });
    const ft = pg.querySelector(':scope>.foot span:last-child'); if (ft) ft.textContent = `Bài ${bai} · tr. ${so}`;
    let k = 0;
    pg.querySelectorAll('.tag').forEach((t) => {
      const mm = t.textContent.match(/(\d+)·(\d+)/); if (!mm) return;
      const moi = `${so}·${++k}`; tagMap[mm[0]] = moi; t.textContent = t.textContent.replace(mm[0], moi);
    });
  });
  const lo = start, hi = start + old.length - 1;
  const doi = (x, cuoi) => { const n = Number(x); return n >= lo && n <= hi ? String((cuoi ? cuoiCua : dauCua)[n] ?? n) : x; };
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let t = w.nextNode(); t; t = w.nextNode()) {
    if (t.parentElement.closest('.katex,svg,.tag,.foot')) continue;
    let v = t.textContent;
    for (const m of v.matchAll(/\b(?:tr\.\s?|trang\s)(\d+)/g)) { const n = Number(m[1]); if (n > hi && n <= start + 11) bao.push(`! "${m[0]}" trỏ trang gốc ${n} nhưng bài chỉ có ${old.length} trang gốc (khung giả định 12) — kiểm lại`); }
    v = v.replace(/(?<![\p{L}\d,.])\d+·\d+(?!\d|,\d)/gu, (a) => tagMap[a] ?? a);   // không đụng D5·2 (đáp số bài tương tự), 1,6·10
    v = v.replace(/\b(tr\.\s?|trang\s)(\d+)(\s?[–-]\s?)?(\d+)?/g, (a, p, x, d, y) => p + doi(x, false) + (y ? d + doi(y, true) : d ?? ''));
    if (v !== t.textContent) t.textContent = v;
  }
  return [`  chữ to: ${old.length} trang gốc → ${ps.length} trang (tr. ${start}–${start + ps.length - 1})${themTrang ? ', có trang Ghi chép riêng' : ''}`, ...bao].join('\n');
}
