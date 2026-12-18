// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL11 Bài 7 · Bài tập về sự chuyển hoá năng lượng
// trong dao động điều hoà (lesson 26). Bài BÀI TẬP: trang 1–3 tóm tắt bốn họ bài tập (công thức, đồ thị, phương pháp) + Kiểm tra nhanh.
// Nội dung theo content/lesson-samples/l11-bai-tap-nang-luong-dao-dong/theory.src.html + scripts/data/bai-tap-mau/26.json (5 dạng).
// Kí hiệu W_t, W_d (\mathrm{d}, không để "đ" trong KaTeX — rơi phông) như bài 5; hình của bài dùng chữ "đ" nên đổi nhãn sang "d" khi nhúng.
// Bài không có PhET: QR trỏ hai video thí nghiệm của bài (đo W theo A; xích đu).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai7.mjs → out/ruot-tap-vl11-bai7-tomtat.pdf
import { hinhL11b7 as H0 } from './hinh-l11-bai7.mjs';

// đổi nhãn W_đ trong hình thành W_d cho khớp lời văn
const doiD = (s) => s.replaceAll('dy="5">đ<', 'dy="5">d<').replaceAll('<sub>đ</sub>', '<sub>d</sub>');
const H = Object.fromEntries(Object.entries(H0).map(([k, f]) => [k, (...a) => doiD(f(...a))]));

export const traTT = 'bốn họ 1·1 · họ 1 1·2 · đo W theo A 2·1 · họ 2 2·2 · họ 3 3·1 · họ 4 3·2 · bẫy 3·3 · bài mẫu 3·4 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const Wt = m('W_\\mathrm{t}'), Wd = m('W_\\mathrm{d}'), W = m('W');
  const u = (s) => nw(m(s));
  const a0 = m('\\alpha_0');
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (7 câu, bỏ ô "chắc/không chắc"), không in đáp án
  const ktn = ktnTu({
    1: { de: `Lò xo ${u('k=100\\ \\mathrm{N/m}')}, biên độ ${nw('5 cm')}. Động năng của vật tại li độ ${u('x=3\\ \\mathrm{cm}')} là`, ops: [m('0{,}045\\ \\mathrm J'), m('0{,}125\\ \\mathrm J'), m('0{,}080\\ \\mathrm J'), m('800\\ \\mathrm J')] },
    2: { de: `Vật dao động với biên độ ${nw('9 cm')}. Động năng bằng 8 lần thế năng tại li độ`, ops: [m('\\pm3\\ \\mathrm{cm}'), m('\\pm1\\ \\mathrm{cm}'), m('\\pm3{,}18\\ \\mathrm{cm}'), m('\\pm1{,}125\\ \\mathrm{cm}')] },
    3: { de: 'Nhìn hình năng lượng theo thời gian ở mục Họ 3: hai lần liên tiếp động năng bằng thế năng cách nhau bao lâu?', ops: [m('T/2'), m('T/8'), m('T'), m('T/4')] },
    4: { de: `Con lắc đơn dài ${nw('0,8 m')}, thả từ góc ${m('45^\\circ')}, ${u('g=10\\ \\mathrm{m/s^2}')}. Tốc độ khi qua VTCB là`, ops: [m('2{,}16\\ \\mathrm{m/s}'), m('3{,}36\\ \\mathrm{m/s}'), m('4{,}69\\ \\mathrm{m/s}'), m('2{,}22\\ \\mathrm{m/s}')] },
    5: { de: `Đồ thị thế năng theo thời gian lặp lại sau mỗi ${nw('0,25 s')}. Chu kì dao động của vật là`, ops: [m('0{,}25\\ \\mathrm s'), m('0{,}125\\ \\mathrm s'), m('1{,}0\\ \\mathrm s'), m('0{,}5\\ \\mathrm s')] },
    6: { de: `Con lắc đơn ${u('m=200\\ \\mathrm g')}, ${u('l=1{,}0\\ \\mathrm m')}, biên độ góc ${m('6^\\circ')}, ${u('g=9{,}8\\ \\mathrm{m/s^2}')}. Dùng công thức góc nhỏ, cơ năng xấp xỉ`, ops: [m('35{,}3\\ \\mathrm J'), m('103\\ \\mathrm{mJ}'), m('10{,}7\\ \\mathrm{mJ}'), m('21{,}5\\ \\mathrm{mJ}')] },
    7: { de: 'Cùng con lắc ở bài toán mẫu. Tại vị trí thế năng bằng 3 lần động năng, tốc độ của vật là', ops: [m('1{,}10\\ \\mathrm{m/s}'), m('0{,}63\\ \\mathrm{m/s}'), m('0{,}32\\ \\mathrm{m/s}'), m('63\\ \\mathrm{m/s}')] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, gọi họ, họ 1 -->
<section class="page">
${head('BÀI 7 · BÀI TẬP VỀ SỰ CHUYỂN HOÁ NĂNG LƯỢNG TRONG DAO ĐỘNG ĐIỀU HOÀ', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nhìn đề là gọi đúng một trong bốn họ bài tập năng lượng dao động</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính ${W}, ${Wd}, ${Wt} tại li độ bất kì; tìm chỗ ${m('W_\\mathrm{d}=nW_\\mathrm{t}')}</div>
<div style="margin:.3mm 0"><span class="ck"></span>Đọc đồ thị năng lượng theo ${m('x')} và theo ${m('t')}; giải con lắc đơn bằng bảo toàn cơ năng</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 40mm"><div>
<p style="margin:0 0 1mm">Đẩy xích đu cho góc lệch lớn nhất tăng từ ${m('5^\\circ')} lên ${m('10^\\circ')} (vẫn là góc nhỏ). Cơ năng của xích đu thay đổi thế nào?</p>
<div class="opt"><span class="b">A</span><span>Tăng gấp đôi, đúng như góc</span></div>
<div class="opt"><span class="b">B</span><span>Tăng khoảng 4 lần</span></div>
<div class="opt"><span class="b">C</span><span>Không đổi, vẫn là xích đu đó</span></div>
<div class="opt"><span class="b">D</span><span>Tăng khoảng 1,4 lần</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.xichDu()}</div>
<h3><i>3</i>Bốn họ bài tập năng lượng</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Mốc thế năng luôn ở vị trí cân bằng (VTCB). Sách khác có thể ghi ${m('E_\\mathrm{d}')}, ${m('E_\\mathrm{t}')}: cùng nghĩa với ${Wd}, ${Wt}.</li>
</ul></div>
<table class="gon"><tr><th>Đề có cụm…</th><th style="width:40mm">Gọi họ</th></tr>
<tr><td>“tại li độ ${m('x')}”, “khi vật cách VTCB…”</td><td>Họ 1 · tại li độ</td></tr>
<tr><td>“động năng gấp ${m('n')} lần thế năng”</td><td>Họ 2 · ${m('W_\\mathrm{d}=nW_\\mathrm{t}')}</td></tr>
<tr><td>“đồ thị”, “tần số của động năng”</td><td>Họ 3 · đồ thị</td></tr>
<tr><td>“dây treo”, “góc lệch ${m('\\alpha')}”</td><td>Họ 4 · con lắc đơn</td></tr></table>
<h3><i>4</i>Họ 1: ${W}, ${Wd}, ${Wt} tại li độ ${m('x')}</h3>${tag('1·2')}
<div class="fx"><div class="ten">Cơ năng, thế năng, động năng (bỏ qua ma sát)</div>
<div class="fxl">${m('\\begin{aligned}W&=\\dfrac12kA^2=\\dfrac12m\\omega^2A^2\\qquad W_\\mathrm{t}=\\dfrac12kx^2\\\\W_\\mathrm{d}&=W-W_\\mathrm{t}=\\dfrac12k(A^2-x^2)\\qquad |v|=\\omega\\sqrt{A^2-x^2}\\end{aligned}')}</div>
<ul class="dn"><li><span class="ky">${m('k')}</span><span>độ cứng lò xo (N/m)</span></li><li><span class="ky">${m('A,\\,x')}</span><span>biên độ, li độ (đổi ra m)</span></li><li><span class="ky">${m('\\omega')}</span><span>tần số góc (rad/s)</span></li></ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Ba bước: <b>đổi mét · bình phương · ${W} trừ ${Wt}</b>. ${Wt} dùng li độ ${m('x')}, không dùng ${m('A')}.</li>
<li>${m('v_{\\max}=\\omega A')} ở VTCB; ${W} không đổi khi bỏ ma sát.</li>
</ul></div>
<div class="vd"><b>Ví dụ:</b> ${u('k=40\\ \\mathrm{N/m}')}, ${u('A=10\\ \\mathrm{cm}')}, ${u('x=6\\ \\mathrm{cm}')}: ${m('W=\\tfrac12\\cdot40\\cdot0{,}10^2=0{,}20\\ \\mathrm J')}; ${m('W_\\mathrm{t}=\\tfrac12\\cdot40\\cdot0{,}06^2=0{,}072\\ \\mathrm J')}; ${m('W_\\mathrm{d}=0{,}128\\ \\mathrm J')}.</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: đo W theo A, họ 2 -->
<section class="page">
${head('ĐO CƠ NĂNG THEO BIÊN ĐỘ · HỌ 2')}
<h3><i>1</i>Đo để kiểm: cơ năng theo biên độ</h3>${tag('2·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Làm:</b> treo quả ${u('m=250\\ \\mathrm g')}, lò xo dãn thêm ${nw('5,0 cm')}, nên ${m('k=\\dfrac{mg}{\\Delta\\ell}=49\\ \\mathrm{N/m}')} (${u('g=9{,}8\\ \\mathrm{m/s^2}')}).</li>
<li>Kéo xuống ${m('A=1;\\,1{,}5;\\,2;\\,3;\\,4\\ \\mathrm{cm}')} (thước ${m('\\pm1\\ \\mathrm{mm}')}) rồi thả; điện thoại quay 240 hình/giây đo tốc độ khi vật qua VTCB.</li>
</ul></div>
<table class="gon"><tr><th>${m('A')} (cm)</th><td>1</td><td>1,5</td><td>2</td><td>3</td><td>4</td></tr>
<tr><th>${m('v_{\\max}')} đo (cm/s)</th><td>13,5</td><td>20,5</td><td>27,5</td><td>41,5</td><td>55,0</td></tr>
<tr><th>${m('\\tfrac12mv_{\\max}^2')} (mJ)</th><td>2,3</td><td>5,3</td><td>9,5</td><td>21,5</td><td>37,8</td></tr></table>
<div class="tt-ly"><ul style="margin-top:0">
<li>Số minh hoạ, tính từ mô hình kèm sai số dụng cụ, chưa phải số đo thật.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Rút ra:</b> tỉ số ${m('W/A^2')} gần như không đổi, khoảng ${m('2{,}3\\text{–}2{,}4\\ \\mathrm{mJ/cm^2}')}, nên ${m('W\\propto A^2')}: biên gấp ba thì năng lượng gấp khoảng chín.</li>
<li>Mô hình: ${m('\\tfrac12k=24{,}5\\ \\mathrm{J/m^2}=2{,}45\\ \\mathrm{mJ/cm^2}')}; số đo thấp hơn chừng 2–7%.</li>
<li>Lò xo thẳng đứng vẫn có ${m('W=\\tfrac12kA^2')} khi mốc ở VTCB và ${m('A')} tính từ VTCB.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Sai số:</b> hàng ${m('A=1\\ \\mathrm{cm}')} kém tin cậy nhất: thước sai ${nw('1 mm')} là 10% của ${m('A')}, nên ${m('A^2')} sai tới 20%. Số đo thấp hơn mô hình vì video lấy tốc độ trung bình quanh VTCB, cộng lực cản không khí.</li>
</ul></div>
<h3><i>2</i>Họ 2: vị trí ${m('W_\\mathrm{d}=nW_\\mathrm{t}')}</h3>${tag('2·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Mẹo:</b> ${m('n')} phần động, 1 phần thế, tổng ${m('n+1')} phần. Ví dụ ${u('A=8\\ \\mathrm{cm}')}, ${m('W_\\mathrm{d}=15W_\\mathrm{t}')}: ${m('n+1=16')}, chia cho ${m('\\sqrt{16}=4')}, ${m('x=\\pm2\\ \\mathrm{cm}')}.</li></ul>
<ul><li>Đảo lại, ${m('W_\\mathrm{t}=nW_\\mathrm{d}')}: ${m('x=\\pm A\\sqrt{\\dfrac{n}{n+1}}')}, ${m('|v|=\\dfrac{v_{\\max}}{\\sqrt{n+1}}')}.</li>
</ul></div>
<div class="fx"><div class="ten">Động năng gấp n lần thế năng</div>
<div class="fxl">${m('W_\\mathrm{d}=nW_\\mathrm{t}\\Rightarrow W=(n+1)W_\\mathrm{t}\\Rightarrow x=\\pm\\dfrac{A}{\\sqrt{n+1}},\\quad |v|=v_{\\max}\\sqrt{\\dfrac{n}{n+1}}')}</div>
<ul class="dn"><li><span class="ky">${m('n')}</span><span>tỉ số động năng : thế năng</span></li><li><span class="ky">${m('v_{\\max}')}</span><span>tốc độ cực đại, ${m('v_{\\max}=\\omega A')}</span></li></ul></div>
${ktn([2])}
${foot(2)}</section>

<!-- TRANG 3: họ 3 đồ thị, họ 4 con lắc đơn, bẫy, bài toán mẫu -->
<section class="page">
${head('ĐỒ THỊ NĂNG LƯỢNG · CON LẮC ĐƠN · BẪY')}
<h3><i>1</i>Họ 3: đồ thị năng lượng theo ${m('x')} và theo ${m('t')}</h3>${tag('3·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Theo ${m('x')}:</b> ${Wt} là parabol đáy ở VTCB, ${Wd} là parabol úp, ${W} là đường ngang.</li></ul>
<ul><li><b>Đọc đồ thị:</b> đỉnh cao nhất là ${W}; chỗ chạm trục là biên ${m('\\pm A')}.</li>
</ul></div>${H.doThiXLT('Năng lượng theo li độ x.')}</div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Theo ${m('t')}:</b> ${Wt}, ${Wd} lên xuống quanh ${m('\\tfrac12W')}, ngược pha: cái này cực đại thì cái kia cực tiểu.</li></ul>
<ul><li>Li độ có chu kì ${m('T')}; năng lượng lặp lại nhanh hơn: đếm số đỉnh ${Wt} trong một chu kì của ${m('x')}.</li>
</ul></div>${H.doThiTLT('Trên: li độ x(t). Dưới: W<sub>t</sub> (liền) và W<sub>d</sub> (đứt).')}</div>
<div class="fx"><div class="ten">Chu kì, tần số của động năng và thế năng</div>
<div class="fxl">${m('T\'=\\dfrac T2\\qquad f\'=2f\\qquad W_\\mathrm{d}=W_\\mathrm{t}\\ \\text{khi}\\ x=\\pm\\dfrac{A}{\\sqrt2}')}</div></div>
<div class="vd"><b>Ví dụ:</b> đồ thị ${Wd} theo ${m('x')} có đỉnh ${nw('40 mJ')} tại ${m('x=0')}, chạm trục tại ${nw('±5 cm')}. Vậy ${m('W=0{,}04\\ \\mathrm J')}, ${m('A=0{,}05\\ \\mathrm m')}, ${m('k=\\dfrac{2W}{A^2}=32\\ \\mathrm{N/m}')}.</div>
${ktn([3])}
<h3><i>2</i>Họ 4: con lắc đơn</h3>${tag('3·2')}
<div class="fx"><div class="ten">Con lắc đơn (mốc thế năng ở đáy = VTCB)</div>
<div class="fxl">${m('\\begin{aligned}&h=l(1-\\cos\\alpha)\\qquad W=mgl(1-\\cos\\alpha_0)\\\\&v=\\sqrt{2gl(\\cos\\alpha-\\cos\\alpha_0)}\\end{aligned}')}</div>
<div class="fxl">Góc nhỏ, ${a0} tính bằng rad: ${m('W\\approx\\dfrac12mgl\\alpha_0^2')}, ${m('v_{\\max}\\approx\\alpha_0\\sqrt{gl}')}</div>
<ul class="dn"><li><span class="ky">${m('h')}</span><span>độ cao so với VTCB (m)</span></li><li><span class="ky">${m('l')}</span><span>chiều dài dây (m)</span></li><li><span class="ky">${a0}</span><span>biên độ góc</span></li></ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Ví dụ xích đu:</b> dây ${nw('2,0 m')}, người ${nw('40 kg')}, ${m('\\alpha_0=30^\\circ')}, ${u('g=9{,}8\\ \\mathrm{m/s^2}')}: ${m('h=2{,}0(1-\\cos30^\\circ)\\approx0{,}268\\ \\mathrm m')}; ${m('W=mgh\\approx105\\ \\mathrm J')}; qua đáy ${m('v=\\sqrt{2gh}\\approx2{,}3\\ \\mathrm{m/s}')}.</li>
<li>Góc nhỏ: ${m('W_\\mathrm{d}=W_\\mathrm{t}')} khi ${m('\\alpha=\\pm\\alpha_0/\\sqrt2')}, giống ${m('x=\\pm A/\\sqrt2')} của lò xo.</li>
</ul></div>
${ktn([4])}
<h3><i>3</i>Ba cái bẫy mất điểm</h3>${tag('3·3')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Để nguyên cm.”</b> ${m('1\\ \\mathrm{cm^2}=10^{-4}\\ \\mathrm{m^2}')}: để cm thì kết quả lớn gấp ${m('10^4')} lần. Lò xo ra hàng trăm jun là dấu hiệu sai đơn vị. Đổi mét trước, bình phương sau; J sang mJ nhân 1000.</span></div>
<div class="trap"><span><b>“Chu kì năng lượng là chu kì dao động.”</b> ${Wt} cực đại ở cả ${m('x=+A')} lẫn ${m('x=-A')}: năng lượng có tần số góc ${m('2\\omega')}, chu kì ${m('T/2')}. Hỏi chu kì dao động thì nhân đôi.</span></div>
<div class="trap"><span><b>“Thế độ vào công thức góc nhỏ.”</b> ${m('\\cos\\alpha')} nhập độ; ${m('\\tfrac12mgl\\alpha_0^2')}, ${m('\\alpha_0\\sqrt{gl}')} nhập rad, chỉ khi góc khoảng ${m('10^\\circ')} trở xuống: ${m('\\alpha(\\mathrm{rad})=\\alpha(^\\circ)\\cdot\\dfrac{\\pi}{180}')}.</span></div></div>
${ktn([5, 6])}
<h3><i>4</i>Bài toán mẫu</h3>${tag('3·4')}
<div class="tt-ly"><div>
<p style="margin-top:0">Con lắc lò xo nằm ngang, vật ${nw('100 g')}, lò xo ${nw('100 N/m')}. Kéo vật khỏi VTCB ${nw('4 cm')} rồi thả nhẹ, bỏ qua ma sát, lấy ${u('\\pi^2=10')}. a) Tính cơ năng. b) Tìm li độ khi động năng bằng 3 lần thế năng, và tốc độ khi đó. c) Động năng biến thiên với tần số bao nhiêu?</p>
<ul>
<li>“Thả nhẹ” nên ${m('A=0{,}04\\ \\mathrm m')}; ${m('m=0{,}1\\ \\mathrm{kg}')}, ${m('\\omega=\\sqrt{k/m}=10\\pi\\ \\mathrm{rad/s}')}.</li>
<li>a) Họ 1: ${m('W=\\tfrac12\\cdot100\\cdot0{,}04^2=0{,}08\\ \\mathrm J')}.</li>
<li>b) Họ 2, ${m('n=3')}: ${m('x=\\pm A/2=\\pm2\\ \\mathrm{cm}')}; ${m('|v|=\\omega A\\sqrt{3/4}\\approx1{,}10\\ \\mathrm{m/s}')}.</li>
<li>c) Họ 3: ${m('f=5\\ \\mathrm{Hz}')}, động năng biến thiên với tần số ${m('2f=10\\ \\mathrm{Hz}')}.</li>
</ul></div></div>
${ktn([7])}
<div class="tt-ly"><ul style="margin-top:0"><li><b>Đời sống:</b> bạt nhún lò xo nhún sâu gấp đôi thì trữ năng lượng gấp 4; đồng hồ quả lắc lệch vài độ nên dùng được công thức góc nhỏ.</li></ul>
<ul><li><b>Nhớ cả bài:</b> năng lượng đi theo bình phương biên độ; nhịp năng lượng gấp đôi nhịp dao động.</li></ul></div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot(`<b>1.</b> Viết ${W}, ${Wt}, ${Wd} và ${m('|v|')} tại li độ ${m('x')}. Ba bước tính là gì?`, 4)}
${cot(`<b>2.</b> Cơ năng phụ thuộc biên độ thế nào? Thí nghiệm đo được ${m('k')} bằng bao nhiêu?`, 3)}
${cot(`<b>3.</b> ${m('W_\\mathrm{d}=nW_\\mathrm{t}')} thì li độ và tốc độ bằng bao nhiêu? Đảo lại thì sao?`, 4)}
${cot(`<b>4.</b> Đồ thị năng lượng theo ${m('x')}, theo ${m('t')} có dạng gì? Chu kì của năng lượng?`, 4)}
${cot(`<b>5.</b> Con lắc đơn: cơ năng và tốc độ ở góc ${m('\\alpha')}?`, 3)}
${cot(`<b>6.</b> Khi nào dùng ${m('W\\approx\\tfrac12mgl\\alpha_0^2')}? Góc tính bằng gì?`, 2)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, video thí nghiệm -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
${thuThach([
    ['★', `Lò xo ${u('k=20\\ \\mathrm{N/m}')}, biên độ ${nw('10 cm')}. Cơ năng bằng bao nhiêu?`, 2],
    ['★★', `Con lắc đơn ${u('l=1{,}0\\ \\mathrm m')}, thả từ ${m('60^\\circ')}, ${u('g=9{,}8\\ \\mathrm{m/s^2}')}. Tốc độ khi dây lệch ${m('30^\\circ')} bằng bao nhiêu?`, 3],
    ['★★★', `Thế năng của con lắc lò xo ${u('m=100\\ \\mathrm g')} biến thiên với tần số ${nw('6 Hz')}. Tìm ${m('k')} (lấy ${u('\\pi^2=10')}).`, 4],
  ])}
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l11-baitapnangluong-01-20261127.mp4', 'Video: cơ năng theo biên độ', '<div class="nd2">Biên độ tăng từ 1 cm lên 4 cm: cơ năng gấp mấy lần?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l11-baitapnangluong-02-20261127.mp4', 'Video: xích đu 10°, 20°, 30°', '<div class="nd2">Góc lệch từ 10° lên 30°: tốc độ qua đáy gấp mấy lần?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 2)]])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Cơ năng, thế năng, động năng, tốc độ tại li độ x ★</h3>${tag('7·1')}
${vd('Phần II', `Một con lắc lò xo nằm ngang gồm vật nhỏ khối lượng ${u('400\\ \\mathrm g')} gắn vào lò xo nhẹ có độ cứng ${u('40\\ \\mathrm{N/m}')}. Kéo vật khỏi vị trí cân bằng ${nw('15 cm')} rồi thả nhẹ. Bỏ qua ma sát, mốc thế năng tại vị trí cân bằng. Xét lúc vật ở li độ ${u('x=-9\\ \\mathrm{cm}')}.`
  + p2([`Cơ năng của con lắc bằng ${nw('0,45 J')}.`,
        `Thế năng của con lắc tại li độ đó bằng ${nw('−0,162 J')} vì li độ âm.`,
        `Động năng của vật tại li độ đó bằng ${nw('0,288 J')}.`,
        `Tốc độ của vật tại li độ đó bằng ${nw('0,85 m/s')}.`]), 4)}
${tl('Phần III', `Con lắc lò xo nằm ngang, ${u('k=100\\ \\mathrm{N/m}')}, vật ${u('m=250\\ \\mathrm g')}, dao động với biên độ ${nw('6,0 cm')}, bỏ qua ma sát. Tốc độ của vật khi qua li độ ${u('x=3{,}0\\ \\mathrm{cm}')} bằng bao nhiêu m/s? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(3) + p3())}
<h3><i>2</i>Dạng 2 · Động năng bằng n lần thế năng ★★</h3>${tag('7·2')}
${vd('Phần I', `Một con lắc lò xo nằm ngang gồm vật nhỏ khối lượng ${u('500\\ \\mathrm g')} gắn vào lò xo nhẹ có độ cứng ${u('100\\ \\mathrm{N/m}')}, dao động điều hoà với biên độ ${nw('10 cm')}, bỏ qua ma sát. Khi động năng của vật bằng 24 lần thế năng, vật cách vị trí cân bằng một đoạn`
  + p1([nw('2,0 cm.'), nw('0,42 cm.'), nw('2,04 cm.'), nw('0,40 cm.')]), 1)}
${tl('Phần I', `Con lắc lò xo nằm ngang, vật ${u('m=100\\ \\mathrm g')}, lò xo ${u('k=40\\ \\mathrm{N/m}')}, biên độ ${nw('8,0 cm')}, bỏ qua ma sát. Khi thế năng bằng 3 lần động năng, tốc độ của vật là`
  + p1([nw('40 cm/s.'), nw('80 cm/s.'), nw('139 cm/s.'), nw('160 cm/s.')]), chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Đọc đồ thị năng lượng theo li độ ★★</h3>${tag('8·1')}
<div class="fig-side" style="grid-template-columns:1fr 44mm">${vd('Phần II', `Một con lắc lò xo nằm ngang gồm vật nhỏ khối lượng ${u('150\\ \\mathrm g')} dao động điều hoà, bỏ qua ma sát. Hình bên là đồ thị thế năng ${Wt} và động năng ${Wd} theo li độ ${m('x')}; đường chấm gạch nằm ngang là cơ năng.`
  + p2([`Độ cứng của lò xo bằng ${nw('20 N/m')}.`,
        `Khi ${u('x=3\\ \\mathrm{cm}')}, thế năng bằng ${nw('18 mJ')}.`,
        `Khi ${u('x=3\\ \\mathrm{cm}')}, động năng bằng ${nw('27 mJ')}.`,
        `Động năng bằng thế năng khi ${u('x=\\pm3\\ \\mathrm{cm}')}.`]), 4)}${H.d3()}</div>
${tl('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 42mm"><div>Vật ${u('m=100\\ \\mathrm g')} trên lò xo nằm ngang, bỏ qua ma sát. Hình bên là đồ thị động năng ${Wd} theo li độ ${m('x')}. Tốc độ cực đại của vật bằng bao nhiêu m/s? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i></div>${H.tt3b()}</div>`, lines(2) + p3())}
<h3><i>4</i>Dạng 4 · Con lắc đơn góc lớn ★★★</h3>${tag('8·2')}
${vd('Phần II', `Một con lắc đơn gồm vật nhỏ khối lượng ${u('200\\ \\mathrm g')} treo vào sợi dây nhẹ, không dãn, dài ${u('l=0{,}9\\ \\mathrm m')}. Kéo con lắc lệch khỏi phương thẳng đứng góc ${m('\\alpha_0=60^\\circ')} rồi thả nhẹ. Bỏ qua mọi lực cản, lấy ${u('g=10\\ \\mathrm{m/s^2}')}, mốc thế năng ở vị trí thấp nhất.`
  + p2([`Ở biên, vật cao hơn vị trí thấp nhất ${nw('0,45 m')}.`,
        `Cơ năng của con lắc bằng ${nw('0,90 J')}.`,
        `Tính cơ năng bằng ${m('\\tfrac12mgl\\alpha_0^2')} (${a0} bằng rad) cho kết quả sai lệch dưới 1%.`,
        `Tốc độ của vật khi dây lệch ${m('30^\\circ')} so với phương thẳng đứng xấp xỉ ${nw('2,57 m/s')}.`]), 4)}
${tl('Phần III', `Con lắc đơn dây dài ${u('l=0{,}50\\ \\mathrm m')}, thả nhẹ từ góc lệch ${m('60^\\circ')}, bỏ qua lực cản, ${u('g=9{,}8\\ \\mathrm{m/s^2}')}. Tốc độ của vật khi dây lệch ${m('30^\\circ')} bằng bao nhiêu m/s? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(2) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Đồ thị năng lượng theo thời gian ★★★</h3>${tag('9·1')}
<div class="fig-side" style="grid-template-columns:1fr 44mm">${vd('Phần II', `Một vật nhỏ khối lượng ${u('200\\ \\mathrm g')} dao động điều hoà trên lò xo nằm ngang, bỏ qua ma sát. Hình bên là đồ thị ${Wt} và ${Wd} theo thời gian ${m('t')} (gốc thời gian lúc vật ở biên). Lấy ${u('\\pi^2=10')}.`
  + p2([`Cơ năng của vật bằng ${nw('45 mJ')}.`,
        `Chu kì dao động của vật bằng ${nw('0,4 s')}.`,
        `Thế năng biến thiên tuần hoàn với tần số ${nw('2,5 Hz')}.`,
        `Biên độ dao động bằng ${nw('6,0 cm')}.`]), 4)}${H.d5()}</div>
${tl('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 42mm"><div>Vật ${u('m=100\\ \\mathrm g')} trên lò xo nằm ngang, bỏ qua ma sát. Hình bên là đồ thị ${Wt}, ${Wd} theo ${m('t')}, gốc thời gian lúc vật ở biên. Lấy ${u('\\pi^2=10')}. Độ cứng của lò xo bằng bao nhiêu N/m?</div>${H.tt5a()}</div>`, lines(3) + p3())}
<h3><i>6</i>Bài tổng hợp: con lắc lò xo thả từ biên</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1, 2, 5', `Một con lắc lò xo nằm ngang gồm vật nhỏ ${u('m=200\\ \\mathrm g')} và lò xo nhẹ ${u('k=80\\ \\mathrm{N/m}')}. Kéo vật lệch khỏi vị trí cân bằng ${nw('5,0 cm')} rồi thả nhẹ; bỏ qua ma sát, mốc thế năng tại vị trí cân bằng.`
  + p2([`Cơ năng của con lắc bằng ${nw('0,10 J')}.`,
        `Khi động năng bằng 3 lần thế năng, vật cách vị trí cân bằng ${nw('2,5 cm')}.`,
        `Khi động năng bằng 3 lần thế năng, tốc độ của vật bằng ${nw('0,75 m/s')}.`,
        `Thế năng của con lắc biến thiên tuần hoàn với tần số xấp xỉ ${nw('3,2 Hz')}.`]), lines(3))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 1,04 &nbsp;|&nbsp; D2: B &nbsp;|&nbsp; D3: 1,26 &nbsp;|&nbsp; D4: 1,89 &nbsp;|&nbsp; D5: 100 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Sai</div>
${foot(9)}</section>`;
};
