// Ký tự ngoài bộ Source Sans 3 (latin/latin-ext/vietnamese) mà Chrome sẽ lấy phông hệ thống (Helvetica, Lucida, Apple Symbols)
// khi in PDF — sửa 17/11/2026 cho L12 Ch.4 (pdffonts báo Helvetica ở bài 14–18).
// 1) fontsBu: chữ Hy Lạp và ≈ lấy từ phông KaTeX (đã nhúng sẵn cho công thức): thường → Math-Italic (như $\alpha$), hoa/≈ → Main.
// 2) chuanHoa: chạy trong trang trước khi đo/in — đổi chỉ số trên/dưới Unicode (10⁻¹⁵, N₀) thành <sup>/<sub>,
//    trong SVG thành <tspan baseline-shift>. Chỉ đổi cụm có ký tự U+2070–209F; bỏ qua công thức KaTeX.
// Ký tự khác không có trong cả hai bộ (☐ ∛ ⅓ ̊) thì sửa ở nguồn bài. Kiểm: pdffonts <pdf> | grep -iE 'helvetica|lucida|symbols'.
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const K = resolve(dirname(require.resolve('katex/package.json')), 'dist/fonts') + '/KaTeX_';
const ff = (file, w, ur) =>
  `@font-face{font-family:BV;font-weight:${w};src:url("${pathToFileURL(K + file + '.woff2').href}");unicode-range:${ur}}`;
const THUONG = 'U+03B1-03C9,U+03D1,U+03D5,U+03F5';
const HOA = 'U+0391-03A9,U+2248';
// Số trong công thức = số trong lời văn (thầy phàn nàn 17/12/2026 "số và chữ lúc to lúc nhỏ"): KaTeX mặc định phóng công thức 1,21em
// và vẽ số bằng phông có chân (Computer Modern) → chữ số trong công thức cao hơn số trong câu ~27%, khác cả nét. Đo (canvas, 100px):
// Source Sans 3 x-height 49, số 65; KaTeX_Main x 43, số 68; KaTeX_Math (biến nghiêng) x 44.
// Sửa: .katex 1.1em (x-height chữ biến ≈ x-height lời văn: 1.1·44 ≈ 49) + khai báo thêm mặt KaTeX_Main cho riêng chữ số, dấu phẩy, chấm và chữ Latin đứng
// trỏ về Source Sans 3 với size-adjust 1/1.1 → số trong công thức y hệt số trong câu (cùng phông, cùng chiều cao). Khai báo sau
// katex.min.css nên thắng mặt KaTeX_Main gốc cho các ký tự đó. Chỉ số trên/dưới vẫn nhỏ theo tỉ lệ KaTeX.
const SS = resolve(dirname(fileURLToPath(import.meta.url)), 'fonts') + '/source-sans-3-latin-';
const SO = 'U+002C,U+002E,U+0030-0039,U+0041-005A,U+0061-007A';   // + chữ đứng (đơn vị kg, MeV, u; kí hiệu nguyên tố C, H) — biến nghiêng vẫn là KaTeX_Math
const soDongCo = [400, 700].map((w) => `@font-face{font-family:KaTeX_Main;font-weight:${w};font-style:normal;size-adjust:90.9%;src:url("${pathToFileURL(SS + w + '-normal.woff2').href}");unicode-range:${SO}}`).join('')
  + '.katex{font-size:1.1em}';
export const fontsBu = ff('Math-Italic', 400, THUONG) + ff('Math-BoldItalic', 700, THUONG) + ff('Main-Regular', 400, HOA) + ff('Main-Bold', 700, HOA)
  // ℰ (U+2130, suất điện động) không có trong phông KaTeX nào → chuanHoa đổi thành chữ E phông BVCal (= \mathcal{E} của KaTeX)
  + `@font-face{font-family:BVCal;src:url("${pathToFileURL(K + 'Caligraphic-Regular.woff2').href}")}`
  + soDongCo;

export const chuanHoa = () => {
  const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '−' };
  const SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
  const RUN = /[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+|[₀-₉]+/g;
  const CAN = /[⁰-₟]/;
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (w.nextNode()) { const n = w.currentNode; if (CAN.test(n.data) && !n.parentElement.closest('.katex,style,script')) nodes.push(n); }
  for (const n of nodes) {
    const svg = n.parentElement.closest('svg');
    const s = n.data; const frag = document.createDocumentFragment(); let last = 0;
    for (const mm of s.matchAll(RUN)) {
      const run = mm[0]; if (!CAN.test(run)) continue;
      const up = run[0] in SUP;
      frag.append(s.slice(last, mm.index));
      let el;
      if (svg) { el = document.createElementNS('http://www.w3.org/2000/svg', 'tspan'); el.setAttribute('baseline-shift', up ? '0.32em' : '-0.18em'); el.setAttribute('font-size', '78%'); } // 'super' của Chrome nâng quá cao → chạm nét phía trên (β⁻ bài 17)
      else el = document.createElement(up ? 'sup' : 'sub');
      el.textContent = [...run].map((c) => (up ? SUP : SUB)[c]).join('');
      frag.append(el); last = mm.index + run.length;
    }
    frag.append(s.slice(last)); n.replaceWith(frag);
  }
  // ℰ → <span>/<tspan> chữ E phông BVCal (sửa 17/11/2026: L11 bài 24 rơi về AppleSymbols)
  const w2 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const ns = [];
  while (w2.nextNode()) { const n = w2.currentNode; if (n.data.includes('ℰ') && !n.parentElement.closest('.katex,style,script')) ns.push(n); }
  for (const n of ns) {
    const svg = n.parentElement.closest('svg'); const frag = document.createDocumentFragment();
    n.data.split('ℰ').forEach((part, i) => {
      if (i) { const el = svg ? document.createElementNS('http://www.w3.org/2000/svg', 'tspan') : document.createElement('span');
        if (svg) el.setAttribute('font-family', 'BVCal'); else el.style.fontFamily = 'BVCal';
        el.textContent = 'E'; frag.append(el); }
      frag.append(part);
    });
    n.replaceWith(frag);
  }
  return nodes.length + ns.length;
};
