// Trang TỔNG HỢP KIẾN THỨC TRỌNG TÂM cuối quyển ruột tập VL12 Chương 4 (16/12/2026, chép khuôn tong-hop-l11-chuong3.mjs).
//   node scripts/ruot-tap/tong-hop-l12-chuong4.mjs <out.pdf> <trang đầu> "<17:1,18:16,…>"   (số trang mở đầu từng bài trong quyển)
// Nội dung theo công thức/kí hiệu đã in trong bai14…18.mjs (in là bài 17–21; bản tóm tắt in số bài SGK 21–24, xem SO_SGK). Chữ thân 10,5 pt như quyển chữ to.
import { createRequire } from 'node:module';
import { existsSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { fonts, m, TOM_TAT } from './khung.mjs';
import { chuanHoa } from './ky-tu-in.mjs';

const [out, dau = '61', ds = ''] = process.argv.slice(2);
const HERE = dirname(fileURLToPath(import.meta.url));
const BOOK = [resolve(HERE, '../../book/'), '/Users/MAC/Projects/thachlab/book'].find((d) => existsSync(d + '/node_modules')) + '/';
const require = createRequire(BOOK + 'package.json');
const puppeteer = require('puppeteer-core');
const trBai = Object.fromEntries(ds.split(',').filter(Boolean).map((x) => x.split(':').map(Number)));
const tr = (b) => (trBai[b] ? ` <span class="tr">tr. ${trBai[b]}</span>` : '');
// Bản tóm tắt (RUOT_TAP_BO_CUC=tom-tat) in số bài theo SGK KNTT như tiêu đề tt-bai*.mjs; khoá 17–21 vẫn là khoá trang của dung-chuong4.sh.
const SO_SGK = { 17: 'Bài 21', 18: 'Bài 22 (mục II)', 19: 'Bài 22 (IV) và Bài 24', 20: 'Bài 23', 21: 'Bài 23 (III–IV) và Bài 24' };
const nhanBai = (b) => (TOM_TAT ? SO_SGK[b] : `Bài ${b}`);

const BAI = [
  [17, 'Hạt nhân và nguyên tử', [
    `Hạt nhân ${m('{}^{A}_{Z}\\mathrm{X}')}: ${m('Z')} prôtôn, ${m('N=A-Z')} nơtron; ${m('A')} là số nuclôn. Đồng vị: cùng ${m('Z')}, khác ${m('A')}.`,
    `Bán kính hạt nhân ${m('R\\approx1{,}2\\cdot10^{-15}A^{1/3}\\ \\mathrm m')}; lực hạt nhân là lực hút rất mạnh, tầm tác dụng cỡ ${m('10^{-15}\\ \\mathrm m')}.`,
    `${m('1\\ \\mathrm u=\\tfrac1{12}')} khối lượng nguyên tử ${m('{}^{12}_{6}\\mathrm C')}; số hạt trong ${m('m')} gam: ${m('N=\\dfrac{m}{M}N_A')}.`,
  ]],
  [18, 'Năng lượng liên kết hạt nhân', [
    `Hệ thức Einstein ${m('E=mc^2')}; ${m('1\\ \\mathrm u=931{,}5\\ \\mathrm{MeV}/c^2')}, ${m('1\\ \\mathrm{MeV}=1{,}6\\cdot10^{-13}\\ \\mathrm J')}.`,
    `Độ hụt khối ${m('\\Delta m=Zm_p+(A-Z)m_n-m_X')}; năng lượng liên kết ${m('E_{lk}=\\Delta m\\,c^2')}.`,
    `Năng lượng liên kết riêng ${m('E_{lkr}=\\dfrac{E_{lk}}{A}')}: càng lớn, hạt nhân càng <b>bền</b> (lớn nhất cỡ ${m('A\\approx50')}–${m('80')}).`,
  ]],
  [19, 'Phân hạch, nhiệt hạch', [
    `Phản ứng hạt nhân bảo toàn ${m('\\sum A')} và ${m('\\sum Z')}. Năng lượng toả ra ${m('E=(\\sum m_{\\mathrm{truoc}}-\\sum m_{\\mathrm{sau}})\\,c^2')}.`,
    `Phân hạch: hạt nhân nặng (${m('{}^{235}_{92}\\mathrm U')}) hấp thụ nơtron, vỡ thành hai hạt nhân trung bình, mỗi phân hạch cỡ ${m('200\\ \\mathrm{MeV}')}. Hệ số nhân nơtron ${m('k=1')}: lò phản ứng kiểm soát được; ${m('k\\gt1')}: vượt khỏi kiểm soát.`,
    `Nhiệt hạch: hai hạt nhân nhẹ kết hợp thành hạt nhân nặng hơn, cần nhiệt độ rất cao (Mặt Trời).`,
  ]],
  [20, 'Hiện tượng phóng xạ', [
    `Phóng xạ tự phát, ngẫu nhiên, không phụ thuộc điều kiện bên ngoài. ${m('\\alpha')}: ${m('A-4,\\ Z-2')}; ${m('\\beta^-')}: ${m('Z+1')}; ${m('\\beta^+')}: ${m('Z-1')}; ${m('\\gamma')}: ${m('A,\\ Z')} không đổi.`,
    `Định luật phóng xạ ${m('N_t=N_0\\cdot2^{-t/T}')}; sau ${m('n')} chu kì còn ${m('N_0/2^n')}. Hằng số phóng xạ ${m('\\lambda=\\dfrac{\\ln2}{T}')}.`,
    `Độ phóng xạ ${m('H=\\lambda N')} (Bq); ${m('1\\ \\mathrm{Ci}=3{,}7\\cdot10^{10}\\ \\mathrm{Bq}')}.`,
  ]],
  [21, 'An toàn phóng xạ', [
    `Liều hấp thụ ${m('D=\\dfrac{E}{m}')} (Gy, ${m('1\\ \\mathrm{Gy}=1\\ \\mathrm{J/kg}')}); liều tương đương ${m('H=w_R\\,D')} (Sv); ${m('w_R')}: X, ${m('\\gamma')}, ${m('\\beta')} = 1; ${m('\\alpha')} = 20.`,
    `Suất liều giảm theo bình phương khoảng cách: ${m('\\dfrac{\\dot H_2}{\\dot H_1}=\\dfrac{r_1^2}{r_2^2}')}. Giảm liều: <b>thời gian</b> ngắn, <b>khoảng cách</b> xa, <b>che chắn</b>.`,
  ]],
];

const khoi = (ds) => ds.map(([b, ten, y]) => `<div class="b"><h3>${nhanBai(b)}. ${ten}${tr(b)}</h3><ul>${y.map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('');
const trang = (so, noiDung) => `<section class="page${so % 2 === 0 ? ' chan' : ''}"><div class="top"><b>Tổng hợp kiến thức trọng tâm${so > Number(dau) ? ' (tiếp)' : ''}</b><small>Vật lí 12 · Chương 4: Vật lí hạt nhân</small></div>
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
${trang(Number(dau) + 1, khoi(BAI.slice(3)) + `<div class="hs"><b>Hằng số hay dùng:</b> ${m('m_p=1{,}007276\\ \\mathrm u')} · ${m('m_n=1{,}008665\\ \\mathrm u')} · ${m('N_A=6{,}022\\cdot10^{23}\\ \\mathrm{mol^{-1}}')} · ${m('1\\ \\mathrm u=931{,}5\\ \\mathrm{MeV}/c^2')} · ${m('1\\ \\mathrm{MeV}=1{,}6\\cdot10^{-13}\\ \\mathrm J')}</div>`)}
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
