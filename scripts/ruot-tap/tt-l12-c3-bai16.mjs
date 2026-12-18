// Bố cục TÓM TẮT cho ruột tập VL12 Bài 16 web · Điện từ trường. Mô hình sóng điện từ (lesson 127) — theo mẫu bai14-tomtat.mjs (bài 17 VL12)
// và tt-l12-c3-bai12/13/15.mjs, brief BRIEF-tom-tat.md. Số bài in ở tiêu đề theo SGK KNTT (Bài 19, docs/ra-soat-sgk-2026-12-17/L12-B.md);
// khoiTao bai: TOM_TAT ? 19 : 16. Mục "Thang sóng điện từ" và khoảng bước sóng từng vùng ghi "(mở rộng)" (SGK Bài 19 không có).
// Nguồn: content/lesson-samples/l12-dien-tu-truong-song-dien-tu/theory.src.html + scripts/data/bai-tap-mau/127.json (6 dạng). Hình: hinh-l12-c3-bai16.mjs (dùng lại).
// Kiểm tra nhanh: câu 1–6 chép tl-quiz của bài; không in đáp án. Bài không có PhET → QR mở hai clip thí nghiệm dựng lại của bài (lesson-clips).
// Đáp số tự làm / tổng hợp tính bằng Python 18/12/2026:
//   D1 C (điện trường xoáy: đường sức kín bao quanh đường cảm ứng từ) · D2 3,53 (3·10⁸ / 850·10⁻⁹ = 3,53·10¹⁴ Hz) · D3 10,5 (15 · 35/50)
//   · D4 1,05 (2,1·10⁸ / 2,0·10⁸) · D5 24 (3·10⁸ · 160·10⁻⁶ / 2 = 24 km) · D6 87,5 (cực đại dương, B cùng pha E; nếu hỏi độ lớn cực đại thì 37,5; pha π/4 → 2π: Δ = 7π/4; t = (7/8)·10⁻⁷ s)
//   · tổng hợp Đ Đ S S (λ = 3 m; B = 30 · 4,5/9 = 15 nT; E cực đại thì B cực đại; 2 · 36 000 km / c = 0,24 s).
//   Ví dụ (không in đáp án): D1 Đ S Đ S · D2 A (3,30 m) · D3 20 · D4 Đ S Đ S (f = 5,56·10¹⁴ Hz; v = 2,25·10⁸ m/s; λ' = 405 nm)
//   · D5 3,75 (3·10⁸ · 2,50 / 2 = 3,75·10⁸ m) · D6 0,83 (pha π/3 → π/2: t = (1/12)·10⁻⁸ s ≈ 0,83 ns).
//   Bài toán mẫu (theo web): λ = 3 m; t = 2h/c ≈ 0,24 s; vô tuyến. Thử thách (theo web): 12,5 cm · f không đổi, v = 2·10⁸ m/s, λ' = 0,5 µm · trễ vòng 0,48 s.
import { hinhL12c3b16 as H } from './hinh-l12-c3-bai16.mjs';

export const traTT = 'điện trường xoáy 1·1 · nam châm rơi 1·2 · dòng điện dịch 2·1 · mạch có tụ 2·2 · điện từ trường 2·3 · sóng điện từ 3·1 · thang sóng 3·2 · bẫy 3·3 · bài mẫu 3·4 · dạng 1–3 → 7·1 · dạng 4–6 → 8·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag, off } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const P = (n) => n + off;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s, d) => nw(m(`${s}\\ \\mathrm{${d}}`));
  const cC = nw(m('c=3\\cdot10^8\\ \\mathrm{m/s}'));
  const vE = m('\\vec E'), vB = m('\\vec B');
  const fsd = (w, txt, fig) => `<div class="fig-side" style="grid-template-columns:1fr ${w}mm"><div>${txt}</div>${fig}</div>`;
  const gi = (n, html) => html.replace('class="mau gian"', `class="mau gian" data-gian="${n}"`);
  const gT = (html) => html.replace('class="tl gian"', 'class="tl gian" data-gian="16"');
  const tron = (s) => ` <i>(Kết quả làm tròn đến ${s}.)</i>`;
  const CLIP = 'https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/';
  const KTN = {
    1: { de: 'Về thí nghiệm nam châm rơi qua ống dây ở trên, phát biểu nào <b>sai</b>?', ops: ['Kim lệch khi nam châm chuyển động, về 0 khi nó đứng yên.', 'Chỉ cần nằm trong từ trường mạnh là dây có điện trường.', 'Từ trường biến thiên sinh điện trường xoáy có đường sức kín.', 'Kim không cho biết hình dạng đường sức điện trường xoáy.'], doc: true },
    2: { de: 'Về thí nghiệm dòng xoay chiều qua mạch có tụ ở trên, phát biểu nào <b>sai</b>?', ops: ['Mạch có dòng vì điện tích chạy xuyên qua lớp cách điện.', 'Mạch vẫn có dòng dù giữa hai bản tụ là chất cách điện.', `Tần số càng lớn, dòng càng mạnh; ${m('I/f')} gần như không đổi.`, 'Đồng hồ không đo được từ trường của dòng điện dịch.'], doc: true },
    3: { de: 'Phát biểu nào đúng về điện từ trường?', ops: ['Tên gọi khác của điện trường tĩnh quanh điện tích đứng yên.', 'Hai trường riêng biệt, tồn tại độc lập, không liên quan nhau.', 'Từ trường không đổi quanh một nam châm vĩnh cửu đứng yên.', 'Một trường thống nhất gồm điện trường biến thiên và từ trường biến thiên, không tách rời nhau.'], doc: true },
    4: { de: 'Tại một điểm có sóng điện từ truyền qua, nhận xét nào đúng?', ops: [`${vE} và ${vB} cùng song song với phương truyền.`, `${vE} vuông góc ${vB}, cả hai vuông góc phương truyền và cùng pha.`, 'Sóng chỉ truyền trong môi trường vật chất, không qua chân không.', `${vE} vuông góc ${vB} nhưng lệch pha nhau ${m('\\pi/2')}.`], doc: true },
    5: { de: 'Cách sắp xếp nào đúng theo bước sóng giảm dần?', ops: ['Gamma → tia&nbsp;X → tử ngoại → nhìn thấy → hồng ngoại → vô tuyến', 'Vô tuyến → tử ngoại → nhìn thấy → hồng ngoại → tia&nbsp;X', 'Vô tuyến → hồng ngoại → nhìn thấy → tử ngoại → gamma → tia&nbsp;X', 'Vô tuyến → hồng ngoại → nhìn thấy → tử ngoại → tia&nbsp;X → gamma'], doc: true },
    6: { de: `Khi điện trường ${vE} của sóng triệt tiêu thì từ trường ${vB} thế nào?`, ops: ['Cũng triệt tiêu, vì hai vectơ cùng pha.', `Cực đại, vì hai vectơ lệch pha ${m('\\pi/2')}.`, 'Cực đại, vì năng lượng điện bằng 0.', 'Luôn khác 0, vì từ trường không bao giờ triệt tiêu.'], doc: true },
  };
  const ktn = ktnTu(KTN);

  return `
<!-- TRANG 1: mục tiêu, dự đoán, điện trường xoáy, thí nghiệm nam châm rơi -->
<section class="page">
${head('BÀI 19 · ĐIỆN TỪ TRƯỜNG · MÔ HÌNH SÓNG ĐIỆN TỪ', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu cái gì sinh ra <b>điện trường xoáy</b>; thế nào là <b>dòng điện dịch</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Nêu <b>điện từ trường</b> là gì; quan hệ giữa ${vE}, ${vB} tại một điểm có sóng truyền qua</div>
<div style="margin:.3mm 0"><span class="ck"></span>Mô tả sự tạo thành, tính chất <b>sóng điện từ</b>; tính bước sóng, chu kì, tần số</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Bếp từ bật lên là chiếc radio chạy pin cách đó hai mét kêu rè, dù không có dây nào nối chúng. Vì sao?</p>
<div class="opt"><span class="b">A</span><span>Nhiệt từ mặt bếp truyền trong không khí làm radio rè</span></div>
<div class="opt"><span class="b">B</span><span>Dòng nhiễu theo dây điện chung sang radio</span></div>
<div class="opt"><span class="b">C</span><span>Dòng biến thiên trong bếp sinh ra thứ gì đó lan tới ăng ten</span></div>
<div class="opt"><span class="b">D</span><span>Sóng âm của bếp biến thành sóng điện từ ở ăng ten</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.bepTu()}</div>
<h3><i>3</i>Từ trường biến thiên sinh ra điện trường xoáy</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Vùng có <b>từ trường biến thiên</b> theo thời gian thì xuất hiện <b>điện trường xoáy</b>.</li>
</ul><ul>
<li>Đường sức điện trường xoáy là những <b>đường cong kín</b>, bao quanh các đường cảm ứng từ.</li>
</ul><ul>
<li>Điện trường tĩnh do điện tích đứng yên sinh ra, đường sức đi từ điện tích dương sang điện tích âm, không khép kín.</li>
</ul></div>
<h3><i>4</i>Thí nghiệm: nam châm rơi qua ống dây</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> thả nam châm rơi qua ống dây nối kín với điện kế, lần chậm rồi lần nhanh; sau đó giữ yên nam châm trong lòng ống.</li>
<li><b>Thấy:</b> kim lệch khi nam châm chuyển động, lệch mạnh hơn khi thả nhanh; giữ yên trong lòng ống, kim chỉ 0.</li>
</ul></div>${H.namCham()}</div>
<div class="tt-ly"><ul>
<li><b>Rút ra:</b> thứ gây ra điện trường trong dây là từ trường <b>biến thiên</b>, không phải từ trường mạnh.</li>
</ul><ul>
<li><b>Chưa nói được:</b> kim không cho biết độ lớn điện trường hay hình dạng đường sức điện trường xoáy.</li>
</ul></div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: dòng điện dịch, thí nghiệm mạch có tụ, điện từ trường -->
<section class="page">
${head('DÒNG ĐIỆN DỊCH · ĐIỆN TỪ TRƯỜNG')}
<h3><i>1</i>Điện trường biến thiên sinh ra từ trường: dòng điện dịch</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li>Tụ tích hoặc phóng điện: điện tích hai bản thay đổi nên giữa hai bản có <b>điện trường biến thiên</b>.</li>
<li>Điện trường biến thiên đó tương đương một dòng điện chạy qua tụ, gọi là <b>dòng điện dịch</b>.</li>
<li>Dòng điện dịch gây ra từ trường có đường sức khép kín, bao quanh các đường sức điện.</li>
</ul></div>${H.tuXoayChieu()}</div>
<h3><i>2</i>Thí nghiệm: dòng xoay chiều qua mạch có tụ</h3>${tag('2·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Làm:</b> tụ ${u('C=1{,}0', '\\mu F')} nối tiếp ampe kế, nguồn xoay chiều giữ ${u('U=12', 'V')}, đổi tần số ${m('f')}.</li>
</ul>
<table class="gon"><tr><th>${m('f')} (Hz)</th><th>50</th><th>100</th><th>200</th><th>400</th><th>800</th></tr>
<tr><td>${m('I')} (mA)</td><td>3,6</td><td>7,4</td><td>14,8</td><td>29,5</td><td>58,0</td></tr>
<tr><td>${m('I/f')} (mA/Hz)</td><td>0,072</td><td>0,074</td><td>0,074</td><td>0,074</td><td>0,073</td></tr></table>
<div class="hint">Số liệu minh hoạ: tính từ mô hình rồi hạ 2–5&nbsp;%.</div>
<ul>
<li><b>Rút ra:</b> ${m('I/f')} gần như không đổi: dòng qua tụ tỉ lệ thuận với tần số. Giữa hai bản là chất cách điện mà mạch vẫn có dòng: điện trường biến thiên giữa hai bản tương đương dòng điện (dòng điện dịch). Nguồn một chiều: ampe kế chỉ 0.</li>
</ul><ul>
<li><b>Đối chiếu</b> (công thức chỉ để so, không cần nhớ): ${nw(m('I=U\\cdot2\\pi fC'))} cho ${nw(m('I/f\\approx0{,}075\\ \\mathrm{mA/Hz}'))}. Số đo thấp hơn vì dây nối và điện trở trong của máy phát làm điện áp trên tụ nhỏ hơn ${u('12', 'V')}.</li>
</ul><ul>
<li><b>Chưa nói được:</b> ampe kế chỉ đo dòng trong dây, không cho thấy điện trường biến thiên giữa hai bản, cũng không thấy từ trường nó sinh ra.</li>
</ul></div>
${ktn([2])}
<h3><i>3</i>Điện từ trường: hai mặt của một trường</h3>${tag('2·3')}
<div class="tt-ly">
<div class="chot"><b>Kết luận của Maxwell:</b> từ trường biến thiên sinh ra điện trường biến thiên và ngược lại; hai trường là hai mặt của một trường thống nhất gọi là <b>điện từ trường</b>.</div>
<ul>
<li>Hai trường cùng tồn tại, chuyển hoá qua lại, không tách riêng được.</li>
</ul><ul>
<li>Điện trường tĩnh, từ trường của nam châm đứng yên <b>không</b> phải điện từ trường (không biến thiên).</li>
</ul></div>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: sóng điện từ, thang sóng (mở rộng), bẫy, bài toán mẫu -->
<section class="page">
${head('SÓNG ĐIỆN TỪ · THANG SÓNG ĐIỆN TỪ')}
<h3><i>1</i>Sự tạo thành và lan truyền sóng điện từ</h3>${tag('3·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Tại O có điện trường biến thiên ${m('E_1')}: ${m('E_1')} sinh ra từ trường ${m('B_1')}; ${m('B_1')} biến thiên lại sinh ra ${m('E_2')}; cứ thế lan ra xa thành <b>sóng điện từ</b>.</li>
<li><b>Sóng ngang:</b> ${nw(m('\\vec E\\perp\\vec B'))}, cả hai vuông góc với phương truyền; ${vE}, ${vB} biến thiên điều hoà, luôn <b>cùng pha</b>.</li>
</ul></div>${H.songEB()}</div>
<div class="tt-ly">
<div class="fx"><div class="ten">Bước sóng điện từ</div>
<div class="fxl">${m('\\lambda=cT=\\dfrac{c}{f}')} &nbsp; (chân không) &nbsp;·&nbsp; ${m('\\lambda=\\dfrac{v}{f}')} &nbsp; (môi trường khác)</div>
<ul class="dn"><li><span class="ky">${m('\\lambda')}</span><span>bước sóng (m)</span></li><li><span class="ky">${m('c')}</span><span>tốc độ ánh sáng trong chân không, ${cC}</span></li><li><span class="ky">${m('v')}</span><span>tốc độ sóng trong môi trường (m/s), ${nw(m('v<c'))}</span></li><li><span class="ky">${m('T,\\ f')}</span><span>chu kì (s), tần số (Hz)</span></li></ul></div>
<ul>
<li>Sóng điện từ truyền được trong chân không; mang năng lượng; tần số càng cao thì truyền càng xa; phản xạ, khúc xạ, giao thoa, nhiễu xạ được.</li>
</ul><ul>
<li><b>Mô hình tại một điểm M:</b> lúc ${nw(m('t=0'))}, ${m('E')} và ${m('B')} cùng cực đại; sau ${m('T/4')} cùng bằng 0; sau ${m('T/2')} cùng cực đại nhưng ngược chiều.</li>
</ul></div>
${ktn([4])}
<h3><i>2</i>Thang sóng điện từ (mở rộng)</h3>${tag('3·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Theo bước sóng giảm dần: vô tuyến → hồng ngoại → nhìn thấy → tử ngoại → tia&nbsp;X → tia gamma. Mọi vùng cùng bản chất, trong chân không cùng tốc độ ${m('c')}; bước sóng càng nhỏ, năng lượng càng lớn.</li>
</ul><ul>
<li><b>Mẹo nhớ:</b> “Vô – Hồng – Nhìn – Tử – X – Gam”, đọc xuôi là bước sóng giảm dần, tần số tăng dần.</li>
</ul>
<table class="gon"><tr><th>Vùng sóng</th><th>Bước sóng (mở rộng)</th><th>Gặp ở đâu</th></tr>
<tr><td>Vô tuyến</td><td>1&nbsp;mm – hàng km</td><td>phát thanh, wifi, radar</td></tr>
<tr><td>Hồng ngoại</td><td>${nw('0,76&nbsp;µm – 1&nbsp;mm')}</td><td>điều khiển từ xa</td></tr>
<tr><td>Nhìn thấy</td><td>${nw('0,38 – 0,76&nbsp;µm')}</td><td>chiếu sáng, máy ảnh</td></tr>
<tr><td>Tử ngoại</td><td>${nw('10&nbsp;nm – 0,38&nbsp;µm')}</td><td>diệt khuẩn</td></tr>
<tr><td>Tia X</td><td>${nw('0,01 – 10&nbsp;nm')}</td><td>chụp X-quang</td></tr>
<tr><td>Tia gamma</td><td>dưới ${nw('0,01&nbsp;nm')}</td><td>xạ trị ung thư</td></tr></table>
<div class="hint">Đổi: ${nw(m('1\\ \\mathrm{mm}=10^{-3}\\ \\mathrm m'))} · ${nw(m('1\\ \\mu\\mathrm m=10^{-6}\\ \\mathrm m'))} · ${nw(m('1\\ \\mathrm{nm}=10^{-9}\\ \\mathrm m'))}</div></div>
${ktn([5])}
<h3><i>3</i>Ba cái bẫy hay sập</h3>${tag('3·3')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Điện trường xoáy cũng như điện trường tĩnh.”</b> Điện trường tĩnh do điện tích đứng yên, đường sức không khép kín; điện trường xoáy do từ trường biến thiên, đường sức khép kín, có cả ở nơi không có điện tích.</span></div>
<div class="trap"><span><b>“Sóng điện từ cần môi trường để truyền.”</b> Đó là sóng cơ. Ánh sáng Mặt Trời đi ${nw(m('1{,}5\\cdot10^{11}\\ \\mathrm m'))} gần như chân không, mất ${nw(m('t=s/c=500\\ \\mathrm s'))}.</span></div>
<div class="trap"><span><b>“${vE}, ${vB} lệch pha như ${m('u')}, ${m('i')} của tụ.”</b> Trong sóng điện từ ${vE}, ${vB} cùng pha: ${nw(m('E=0'))} thì ${nw(m('B=0'))}; ${m('E')} cực đại thì ${m('B')} cực đại.</span></div></div>
${ktn([6])}
<h3><i>4</i>Bài toán mẫu: đài FM 100 MHz và vệ tinh địa tĩnh</h3>${tag('3·4')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><p style="margin:0 0 1mm">Đài FM phát ở ${u('100', 'MHz')}, máy thu cách đài ${u('30', 'km')}. Tín hiệu lên vệ tinh địa tĩnh ở độ cao ${u('35\\,786', 'km')} rồi phát thẳng xuống máy thu. Coi như chân không, ${cC}, bỏ qua thời gian xử lí ở vệ tinh. <b>a)</b> Tính bước sóng. <b>b)</b> Tín hiệu đi qua vệ tinh mất bao lâu? <b>c)</b> Bước sóng thuộc vùng nào? Tia X dài hơn hay ngắn hơn?</p></div>${H.veTinh()}</div>
<div class="tt-ly"><ul>
<li><b>Lời giải:</b> a) ${nw(m('\\lambda=\\dfrac{c}{f}=\\dfrac{3\\cdot10^8}{10^8}=3\\ \\mathrm m'))}.</li>
<li>b) ${nw(m('30\\ \\mathrm{km}'))} nhỏ hơn ${m('2h')} hơn 2000 lần nên ${nw(m('s\\approx2h'))}: ${nw(m('t=\\dfrac{2h}{c}=\\dfrac{2\\cdot3{,}5786\\cdot10^7}{3\\cdot10^8}\\approx0{,}24\\ \\mathrm s'))}.</li>
<li>c) Vùng vô tuyến; tia X ngắn hơn rất nhiều (cỡ ${nw('0,01 – 10&nbsp;nm')}).</li>
</ul></div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Từ trường biến thiên sinh ra gì? Đường sức của nó dạng nào? Khác điện trường tĩnh ở đâu?', 4)}
${cot('<b>2.</b> Tụ tích, phóng điện thì giữa hai bản có gì? Dòng điện dịch là gì, gây ra gì?', 4)}
${cot('<b>3.</b> Điện từ trường là gì? Điện trường tĩnh có phải điện từ trường không?', 3)}
${cot('<b>4.</b> Sóng điện từ tạo thành thế nào? Nêu tính chất và công thức bước sóng.', 4)}
${cot(`<b>5.</b> Sóng điện từ có cần môi trường không? Khi ${m('E=0')} thì ${m('B')} bằng bao nhiêu? Vì sao?`, 4)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, video thí nghiệm (bài không có PhET) -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
${thuThach([
    ['★', `Sóng wifi ${u('2{,}4', 'GHz')} truyền trong không khí (coi như chân không, ${cC}) có bước sóng bao nhiêu xentimét?`, 2],
    ['★★', `Ánh sáng đỏ bước sóng ${u('0{,}75', '\\mu m')} trong chân không đi vào thuỷ tinh có chiết suất ${nw(m('n=1{,}5'))} (tốc độ trong thuỷ tinh ${nw(m('v=c/n'))}). Tần số, tốc độ, bước sóng thay đổi thế nào?`, 4],
    ['★★★', 'Hai người gọi điện cho nhau qua vệ tinh địa tĩnh. Vì sao cuộc gọi hay bị ngắt quãng, hai người hay nói chồng lên nhau?', 4],
  ])}
<h3><i>3</i>Video thí nghiệm của bài</h3>
${phet([
    [CLIP + 'tn-l12-dttruong-03-20261203.mp4', 'Radio cạnh bếp từ: chắn tấm tôn thì sao? (49 giây)',
      '<div class="nd2">Radio chạy pin đặt cạnh bếp từ đang nấu. Chắn một tấm tôn (sắt) giữa bếp và radio thì tiếng rè thay đổi thế nào?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    [CLIP + 'tn-l12-dttruong-05-20261126.mp4', 'Mô hình sóng điện từ tại điểm M (48 giây)',
      `<div class="nd2">Tại M, điện trường ${m('E')} đang cực đại. Lúc đó cảm ứng từ ${m('B')} tại M ra sao?</div>` + wl('Dự đoán:', 1) + wl('Thấy:', 1)],
  ])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT (B3–B11, E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Điện trường xoáy: nguồn gây ra và dạng đường sức ★</h3>${tag('7·1')}
${vd('Phần II', fsd(40, 'Thả một nam châm thẳng rơi vào lòng một ống dây nối kín với điện kế nhạy. Khi nam châm đang chuyển động trong lòng ống, kim điện kế lệch. Khi giữ yên nam châm trong lòng ống, kim chỉ vạch 0.', H.namCham('Ống dây nối kín với điện kế G.'))
  + p2(['Khi nam châm chuyển động, trong dây có điện trường do từ trường biến thiên sinh ra.',
        'Khi giữ yên nam châm trong lòng ống, nơi từ trường mạnh nhất, kim lệch nhiều nhất.',
        'Đường sức của điện trường sinh ra trong dây là những đường cong kín bao quanh các đường cảm ứng từ.',
        'Điện trường trong dây do các điện tích đứng yên trên nam châm sinh ra.']), 3)}
${tl('Phần I', 'Điện trường xoáy là điện trường'
  + p1(['do các điện tích đứng yên sinh ra.', 'có đường sức đi ra từ điện tích dương, kết thúc ở điện tích âm.', 'có đường sức là những đường cong kín bao quanh các đường cảm ứng từ.', 'giữa hai bản tụ điện đã tích đầy, nối với nguồn một chiều.'], true), chon())}
<h3><i>2</i>Dạng 2 · Bước sóng, chu kì, tần số của sóng điện từ ★</h3>${tag('7·2')}
${gi(6, vd('Phần I', `Một kênh phát thanh FM phát sóng điện từ có tần số ${u('91', 'MHz')}. Coi sóng truyền trong không khí như trong chân không, lấy ${cC}. Bước sóng của sóng này xấp xỉ bằng`
  + p1([u('3{,}30', 'm'), u('0{,}33', 'm'), u('33{,}0', 'm'), u('2{,}73', 'm')]), 3))}
${tl('Phần III', `Bộ điều khiển từ xa dùng đèn LED hồng ngoại phát sóng điện từ có bước sóng ${u('850', 'nm')} ${nw('(' + m('1\\ \\mathrm{nm}=10^{-9}\\ \\mathrm m') + ')')}. Coi không khí như chân không, lấy ${cC}. Tần số của sóng này là ${nw(m('x\\cdot10^{14}\\ \\mathrm{Hz}'))}. Tìm ${m('x')}.${tron('chữ số hàng phần trăm')}`, lines(3) + p3())}
<h3><i>3</i>Dạng 3 · ${vE} và ${vB} cùng pha: giá trị tức thời ★★</h3>${tag('7·3')}
${vd('Phần III', fsd(40, `Tại điểm M có sóng điện từ truyền qua. Cường độ điện trường và cảm ứng từ tại M biến thiên điều hoà với giá trị cực đại lần lượt là ${u('E_0=18', 'V/m')} và ${u('B_0=60', 'nT')}. Tại thời điểm cường độ điện trường tại M có độ lớn ${u('6{,}0', 'V/m')}, cảm ứng từ tại M có độ lớn bằng bao nhiêu nanotesla?`, H.dongPha()), 4)}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
${tl('Phần III', `Tại điểm N có sóng điện từ truyền qua, ${u('E_0=15', 'V/m')}, ${u('B_0=50', 'nT')}. Tại thời điểm cảm ứng từ tại N có độ lớn ${u('35', 'nT')}, cường độ điện trường tại N có độ lớn bằng bao nhiêu vôn trên mét?${tron('chữ số hàng phần mười')}`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Đổi môi trường: tần số, tốc độ, bước sóng ★★</h3>${tag('8·1')}
${vd('Phần II', `Ánh sáng lục có bước sóng ${u('540', 'nm')} trong chân không đi vào nước có chiết suất ${nw(m('n=\\tfrac43'))}; tốc độ ánh sáng trong nước ${nw(m('v=c/n'))}. Lấy ${cC}.`
  + p2([`Tần số của ánh sáng lục xấp xỉ ${nw(m('5{,}56\\cdot10^{14}\\ \\mathrm{Hz}'))}.`,
        `Khi đi vào nước, tần số của ánh sáng giảm còn khoảng ${nw(m('4{,}17\\cdot10^{14}\\ \\mathrm{Hz}'))}.`,
        `Tốc độ truyền của ánh sáng trong nước là ${nw(m('2{,}25\\cdot10^8\\ \\mathrm{m/s}'))}.`,
        `Bước sóng của ánh sáng trong nước là ${u('720', 'nm')}.`]), 4)}
${tl('Phần III', `Sóng vô tuyến tần số ${u('200', 'MHz')} truyền trong một sợi cáp với tốc độ ${nw(m('2{,}1\\cdot10^8\\ \\mathrm{m/s}'))}. Bước sóng của sóng trong cáp là bao nhiêu mét?${tron('chữ số hàng phần trăm')}`, lines(2) + p3())}
<h3><i>5</i>Dạng 5 · Thời gian truyền xung vô tuyến: ra-đa ★★★</h3>${tag('8·2')}
${vd('Phần III', fsd(40, `Một ra-đa trên Trái Đất phát xung sóng vô tuyến tới Mặt Trăng; xung phản xạ trên bề mặt Mặt Trăng rồi quay về ra-đa. Ra-đa thu được xung phản xạ sau ${u('2{,}50', 's')} kể từ lúc phát. Coi sóng truyền trong chân không, ${cC}. Khoảng cách Trái Đất – Mặt Trăng lúc đó là ${nw(m('x\\cdot10^8\\ \\mathrm m'))}. Tìm ${m('x')}.${tron('chữ số hàng phần trăm')}`, H.raDa()), 4)}
${tl('Phần III', `Một ra-đa phát xung sóng vô tuyến tới một máy bay và thu được xung phản xạ sau ${u('160', '\\mu s')} kể từ lúc phát ${nw('(' + m('1\\ \\mu\\mathrm s=10^{-6}\\ \\mathrm s') + ')')}. Coi sóng truyền như trong chân không, ${cC}. Máy bay cách ra-đa bao nhiêu kilômét?`, lines(3) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>6</i>Dạng 6 · Thời điểm đầu tiên ${m('E')} bằng 0 hoặc cực đại ★★★</h3>${tag('9·1')}
${vd('Phần III', fsd(40, `Tại một điểm có sóng điện từ truyền qua, cảm ứng từ biến thiên theo phương trình ${nw(m('B=B_0\\cos\\left(2\\pi\\cdot10^8t+\\tfrac{\\pi}{3}\\right)'))}, với ${nw(m('B_0>0'))}, ${m('t')} tính bằng giây. Kể từ ${nw(m('t=0'))}, thời điểm đầu tiên cường độ điện trường tại điểm đó bằng 0 là bao nhiêu nano giây?${tron('chữ số hàng phần trăm')}`, H.vongPha()), 5)}
${tl('Phần III', `Tại một điểm có sóng điện từ truyền qua, cường độ điện trường biến thiên theo phương trình ${nw(m('E=E_0\\cos\\left(2\\pi\\cdot10^7t+\\tfrac{\\pi}{4}\\right)'))}, với ${nw(m('E_0>0'))}, ${m('t')} tính bằng giây. Kể từ ${nw(m('t=0'))}, thời điểm đầu tiên cảm ứng từ tại điểm đó đạt giá trị cực đại dương là bao nhiêu nano giây?${tron('chữ số hàng phần mười')}`, lines(4) + p3())}
<h3><i>7</i>Bài tổng hợp: sóng FM và vệ tinh</h3>${tag('9·2')}
${gT(tl('Phần II · gộp dạng 2, 3, 5', `Một đài phát sóng điện từ tần số ${u('100', 'MHz')}. Tại điểm M có sóng truyền qua, cường độ điện trường và cảm ứng từ có giá trị cực đại ${u('E_0=9{,}0', 'V/m')}, ${u('B_0=30', 'nT')}. Coi sóng truyền trong chân không, ${cC}.`
  + p2([`Bước sóng của sóng này là ${u('3', 'm')}.`,
        `Tại thời điểm cường độ điện trường tại M có độ lớn ${u('4{,}5', 'V/m')}, cảm ứng từ tại M có độ lớn ${u('15', 'nT')}.`,
        'Khi cường độ điện trường tại M đạt cực đại thì cảm ứng từ tại M bằng 0.',
        `Tín hiệu đi từ mặt đất lên vệ tinh địa tĩnh ở độ cao ${u('36\\,000', 'km')} rồi quay về mặt đất mất ${u('0{,}12', 's')}.`]), lines(5)))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: C &nbsp;|&nbsp; D2: 3,53 &nbsp;|&nbsp; D3: 10,5 &nbsp;|&nbsp; D4: 1,05 &nbsp;|&nbsp; D5: 24 &nbsp;|&nbsp; D6: 87,5 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Sai</div>
${foot(9)}</section>`;
};
