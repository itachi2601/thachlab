// Trang TỔNG HỢP KIẾN THỨC TRỌNG TÂM cuối quyển ruột tập VL11 Chương 3 (thầy duyệt 1/12/2026 theo góp ý HS #186, #188).
//   node scripts/ruot-tap/tong-hop-l11-chuong3.mjs <out.pdf> <trang đầu> "<16:1,17:18,…>"   (số trang mở đầu từng bài trong quyển)
// Nội dung lấy đúng công thức/kí hiệu đã in trong l11-bai16…21.mjs (ε, k = 9·10⁹, U = Ed, C = Q/U…). Chữ thân 10,5 pt như quyển chữ to.
import { createRequire } from 'node:module';
import { existsSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { fonts, m } from './khung.mjs';
import { chuanHoa } from './ky-tu-in.mjs';

const [out, dau = '73', ds = ''] = process.argv.slice(2);
const HERE = dirname(fileURLToPath(import.meta.url));
const BOOK = [resolve(HERE, '../../book/'), '/Users/MAC/Projects/thachlab/book'].find((d) => existsSync(d + '/node_modules')) + '/';
const require = createRequire(BOOK + 'package.json');
const puppeteer = require('puppeteer-core');
const trBai = Object.fromEntries(ds.split(',').filter(Boolean).map((x) => x.split(':').map(Number)));
const tr = (b) => (trBai[b] ? ` <span class="tr">tr. ${trBai[b]}</span>` : '');

const BAI = [
  [16, 'Lực tương tác giữa hai điện tích', [
    `Điện tích của một hệ cô lập về điện được <b>bảo toàn</b>. Hai vật giống nhau chạm nhau rồi tách ra: mỗi vật có ${m('q=\\dfrac{q_1+q_2}{2}')}.`,
    `Định luật Coulomb: ${m('F=k\\dfrac{|q_1q_2|}{\\varepsilon r^2}')}, ${m('k=9\\cdot10^9\\ \\mathrm{N{\\cdot}m^2/C^2}')}; chân không, không khí ${m('\\varepsilon=1')}. Cùng dấu đẩy, trái dấu hút.`,
    `Nhiều điện tích: cộng các lực bằng <b>vectơ</b>, không cộng độ lớn. Cân bằng: ${m('\\vec F_1+\\vec F_2+\\dots=\\vec 0')}.`,
  ]],
  [17, 'Khái niệm điện trường', [
    `Cường độ điện trường: ${m('\\vec E=\\dfrac{\\vec F}{q}')} (V/m); lực lên điện tích: ${m('\\vec F=q\\vec E')}, ${m('q<0')} thì ${m('\\vec F')} ngược chiều ${m('\\vec E')}.`,
    `Điện tích điểm ${m('Q')}: ${m('E=k\\dfrac{|Q|}{\\varepsilon r^2}')}; ${m('\\vec E')} hướng ra xa ${m('Q>0')}, hướng về ${m('Q<0')}.`,
    `Nhiều điện tích: ${m('\\vec E=\\vec E_1+\\vec E_2+\\dots')} (chồng chất). Đường sức đi ra từ điện tích dương, kết thúc ở điện tích âm, không cắt nhau.`,
  ]],
  [18, 'Điện trường đều', [
    `Giữa hai bản phẳng song song tích điện trái dấu: đường sức song song, cách đều; ${m('E=\\dfrac{U}{d}')}.`,
    `Điện tích bay vào vuông góc đường sức: chuyển động như ném ngang, gia tốc ${m('a=\\dfrac{|q|E}{m}')} dọc đường sức.`,
  ]],
  [19, 'Thế năng điện', [
    `Công lực điện trong điện trường đều: ${m('A=qEd')}, ${m('d')} là hình chiếu đường đi lên chiều đường sức (có dấu); không phụ thuộc hình dạng đường đi.`,
    `${m('A_{MN}=W_M-W_N')}: lực điện sinh công dương thì thế năng điện giảm.`,
  ]],
  [20, 'Điện thế', [
    `${m('V_M=\\dfrac{W_M}{q}')}; hiệu điện thế ${m('U_{MN}=V_M-V_N=\\dfrac{A_{MN}}{q}')} (V).`,
    `Trong điện trường đều ${m('U=Ed')}. ${m('1\\ \\mathrm{eV}=1{,}6\\cdot10^{-19}\\ \\mathrm J')}.`,
  ]],
  [21, 'Tụ điện', [
    `Điện dung ${m('C=\\dfrac{Q}{U}')} (F); tụ phẳng ${m('C=\\dfrac{\\varepsilon S}{9\\cdot10^{9}\\cdot4\\pi d}')}.`,
    `Song song: ${m('U')} như nhau, ${m('C=C_1+C_2')}. Nối tiếp: ${m('Q')} như nhau, ${m('\\dfrac1C=\\dfrac1{C_1}+\\dfrac1{C_2}')}.`,
    `Năng lượng: ${m('W=\\tfrac12QU=\\tfrac12CU^2=\\dfrac{Q^2}{2C}')}.`,
  ]],
];

const khoi = (ds) => ds.map(([b, ten, y]) => `<div class="b"><h3>Bài ${b}. ${ten}${tr(b)}</h3><ul>${y.map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('');
const trang = (so, noiDung) => `<section class="page${so % 2 === 0 ? ' chan' : ''}"><div class="top"><b>Tổng hợp kiến thức trọng tâm${so > Number(dau) ? ' (tiếp)' : ''}</b><small>Vật lí 11 · Chương 3: Điện trường</small></div>
${noiDung}<div class="ghi">Ghi chép</div><div class="foot">Tổng hợp · tr. ${so}</div></section>`;
const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8">
<link rel="stylesheet" href="${pathToFileURL(BOOK + 'node_modules/katex/dist/katex.min.css').href}"><style>${fonts}
@page{size:165mm 240mm;margin:0}*{box-sizing:border-box}
body{margin:0;font:400 3.7mm/1.5 BV,KaTeX_Main,sans-serif;color:#1c2540}
.page{width:165mm;height:240mm;padding:11mm 10mm 14mm 20mm;position:relative;overflow:hidden;page-break-after:always;
 background-image:linear-gradient(#d3dbec .15mm,transparent .15mm),linear-gradient(90deg,#d3dbec .15mm,transparent .15mm);background-size:5mm 5mm;background-position:20mm 11mm}
.page>*{position:relative;background:#fff}.ghi{display:inline-block;margin-top:3mm;padding:1mm 2mm 0 0;border-top:.3mm dashed #5f6a88;color:#5f6a88;font-size:3.3mm}
.page.chan{padding-left:10mm;padding-right:20mm}
.top{border-bottom:.5mm solid #1d3a78;padding-bottom:1mm;margin-bottom:3mm}.top b{font-size:4.9mm;color:#1d3a78}.top small{display:block;color:#5f6a88;font-size:3.3mm}
h3{font-size:4.1mm;color:#1d3a78;margin:2.6mm 0 .8mm}.tr{font-weight:400;font-size:3.3mm;color:#5f6a88}
ul{margin:0;padding-left:5mm}li{margin:.6mm 0}.katex{font-size:1.05em;white-space:nowrap}
.hs{border-left:.7mm solid #1d3a78;padding:1mm 3mm;margin-top:3mm;background:#fff}
.foot{position:absolute;left:20mm;right:10mm;bottom:5mm;text-align:right;font-size:3.3mm;color:#5f6a88}.chan .foot{left:10mm;right:20mm}
</style></head><body>
${trang(Number(dau), khoi(BAI.slice(0, 3)))}
${trang(Number(dau) + 1, khoi(BAI.slice(3)) + `<div class="hs"><b>Hằng số hay dùng:</b> ${m('k=9\\cdot10^9\\ \\mathrm{N{\\cdot}m^2/C^2}')} · ${m('|e|=1{,}6\\cdot10^{-19}\\ \\mathrm C')} · ${m('m_e=9{,}1\\cdot10^{-31}\\ \\mathrm{kg}')} · ${m('1\\ \\mu\\mathrm C=10^{-6}\\ \\mathrm C')}, ${m('1\\ \\mathrm{nC}=10^{-9}\\ \\mathrm C')}</div>`)}
</body></html>`;
writeFileSync(out + '.html', html);
const br = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--no-sandbox', '--allow-file-access-from-files'] });
const p = await br.newPage();
await p.goto(pathToFileURL(out + '.html').href, { waitUntil: 'networkidle0' });
await p.evaluate(chuanHoa);
await p.evaluate('document.fonts.ready');
const du = await p.evaluate(() => [...document.querySelectorAll('.page')].map((pg) => { const kids = [...pg.children].filter((e) => !e.matches('.foot')); return Math.round((pg.getBoundingClientRect().bottom - 14 * 3.7795 - Math.max(...kids.map((e) => e.getBoundingClientRect().bottom))) / 3.7795); }));
await p.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
await br.close();
console.log(`  tổng hợp: tr. ${dau}–${Number(dau) + 1}, dư ${du.join(' / ')} mm${Math.min(...du) < 0 ? ' ! TRÀN' : ''}`);
