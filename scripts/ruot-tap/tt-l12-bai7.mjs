// Bố cục TÓM TẮT cho ruột tập VL12 Bài 7 · Phương trình trạng thái của khí lí tưởng (lesson 8) — theo mẫu bai14-tomtat.mjs (bài 17 VL12),
// brief BRIEF-tom-tat.md. Số bài in ở tiêu đề theo SGK KNTT (Bài 11, docs/ra-soat-sgk-2026-12-17/L12-A.md); khoiTao vẫn bai: 7.
// Nguồn: content/lesson-samples/l12-phuong-trinh-trang-thai/theory.src.html (bản khớp SGK 17/12) + scripts/data/bai-tap-mau/8.json (5 dạng).
// Hình: hinh-l12-bai7.mjs (dùng lại hình bản cũ). Kiểm tra nhanh: câu 1–7 chép tl-quiz của bài; không in đáp án.
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026:
//   D1 C (2,9·10⁵·320/290 = 3,2·10⁵ Pa) · D2 11,1 (6,0·(1,0/0,45)·(250/300) = 11,11 m³) · D3 Đ Đ S S (p/T = 400 Pa/K; đường (2) ở 500 K: 0,8·10⁵ Pa)
//   · D4 193 (n = 6,017 mol; m = 192,5 g) · D5 0,64 (1123,1 g − 481,3 g = 641,8 g) · tổng hợp Đ Đ S Đ (n = 8,02 mol; 2,2·10⁶ Pa; 256,7 g → thoát 128,4 g).
//   Ví dụ (không in đáp án): D1 B 3,1·10⁵ Pa · D2 177 °C · D3 Đ Đ S S (p_N = 5,0·10⁵ Pa; V₂ = 8,0 lít) · D4 270 g · D5 303 g.
//   Thử thách ★ 4,0 lít · ★★ đường V₁ (bình nhỏ) nằm trên · ★★★ 127 °C. Bài toán mẫu: 6,0·10⁵ Pa; 5,0·10⁵ Pa; 8,0·10⁻³ mol.
import { hinhL12b7 as H } from './hinh-l12-bai7.mjs';

export const traTT = 'phương trình trạng thái 1·1 · trạng thái trung gian 1·2 · đẳng tích 2·2 · ba định luật 2·3 · Clapeyron 3·1 · bẫy 3·2 · bài mẫu 3·3 · dạng 1–2 → 7·1 · dạng 3 → 8·1 · dạng 4 → 8·2 · dạng 5 → 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag, off } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const P = (n) => n + off;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s, d) => nw(m(`${s}\\ \\mathrm{${d}}`));
  const dC = (s) => nw(m(`${s}\\ ^\\circ\\mathrm C`));
  const lit = (s) => nw(`${m(s)} lít`);
  const Pa = (s) => u(s, 'Pa');
  const RC = nw(m('R=8{,}31\\ \\mathrm{J/(mol{\\cdot}K)}'));
  const pt = m('\\dfrac{p_1V_1}{T_1}=\\dfrac{p_2V_2}{T_2}');
  const KTN = {
    1: { de: 'Một lượng khí xác định chuyển từ trạng thái 1 sang trạng thái 2. Hệ thức nào luôn đúng?', ops: [`${m('p_1V_1=p_2V_2')}, vì ${m('p')} và ${m('V')} luôn tỉ lệ nghịch.`, `${pt}.`, `${m('\\dfrac{p_1}{T_1}=\\dfrac{p_2}{T_2}')}, vì ${m('p')} luôn tỉ lệ thuận với ${m('T')}.`], doc: true },
    2: { de: 'Về thí nghiệm bình kín ngâm nước ở năm nhiệt độ, phát biểu nào <b>sai</b>?', ops: ['Nước càng nóng, áp kế chỉ áp suất càng lớn.', `${m('p/T')} gần như không đổi nên ${m('p')} tỉ lệ thuận với ${m('T')}.`, `${m('p')} tăng vì khí nóng làm số phân tử trong bình tăng thêm.`, 'Thí nghiệm không cho biết quy luật khi xả bớt khí khỏi bình.'], doc: true },
    3: { de: 'Một quá trình biến đổi trạng thái mà thể tích của lượng khí không đổi. Hệ thức nào đúng?', ops: [m('\\dfrac{p_1}{T_1}=\\dfrac{p_2}{T_2}'), m('\\dfrac{V_1}{T_1}=\\dfrac{V_2}{T_2}'), m('p_1V_1=p_2V_2')] },
    4: { de: `Khí trong bình kín ở ${dC('27')} có áp suất ${Pa('3{,}0\\cdot10^5')}. Hạ nhiệt độ xuống ${dC('0')} thì áp suất là`, ops: [`${Pa('3{,}0\\cdot10^5')}, không đổi vì bình vẫn kín.`, `${Pa('2{,}73\\cdot10^5')}.`, `${Pa('0')}, vì ${dC('0')} ứng với 0&nbsp;K.`], doc: true },
    5: { de: `Xả bớt khí cho vơi bình, rồi đem phơi cho nóng lên. Có dùng được ${pt} cho trạng thái trước khi xả khí và trạng thái sau khi phơi nắng không?`, ops: ['Có, vì bình vẫn kín và thể tích không đổi.', `Có, vì ${m('pV/T')} là một hằng số chung cho mọi bình khí.`, `Không, vì lượng khí đã thay đổi nên hằng số ${m('pV/T')} của hai trạng thái khác nhau.`], doc: true },
    6: { de: `Trên đồ thị ${m('p')}–${m('T')}, hai đường đẳng tích của cùng một lượng khí. Đường nằm trên ứng với`, ops: ['thể tích nhỏ hơn.', 'thể tích lớn hơn.', 'cùng thể tích, chỉ khác lượng khí.'], doc: true },
    7: { de: `Bình khí nén mini ${lit('4')} để ngoài nắng: buổi sáng ${dC('27')}, áp suất ${Pa('5{,}0\\cdot10^5')}; giữa trưa ${dC('47')}, thể tích bình không đổi. Áp suất giữa trưa là`, ops: [`${Pa('8{,}7\\cdot10^5')}.`, `${Pa('5{,}3\\cdot10^5')}.`, `${Pa('4{,}7\\cdot10^5')}.`, `${Pa('5{,}0\\cdot10^5')}, không đổi.`] },
  };
  const ktn = ktnTu(KTN);

  return `
<!-- TRANG 1: mục tiêu, dự đoán, phương trình trạng thái, suy ra qua trạng thái trung gian -->
<section class="page">
${head('BÀI 11 · PHƯƠNG TRÌNH TRẠNG THÁI CỦA KHÍ LÍ TƯỞNG', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu ba <b>thông số trạng thái</b>; viết <b>phương trình trạng thái</b> của một lượng khí xác định</div>
<div style="margin:.3mm 0"><span class="ck"></span>Phát biểu định luật của quá trình <b>đẳng tích</b>; đọc đường đẳng tích trên đồ thị ${m('p')}–${m('T')}</div>
<div style="margin:.3mm 0"><span class="ck"></span>Từ phương trình trạng thái suy ra định luật Boyle, Charles và đẳng tích</div>
<div style="margin:.3mm 0"><span class="ck"></span>Dùng <b>phương trình Clapeyron</b> tính số mol, khối lượng, thể tích khí</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 40mm"><div>
<p style="margin:0 0 1mm">Bình khí nén mini kín (lượng khí và thể tích không đổi) để ngoài sân. Sáng áp suất khí là ${nw('5,0 bar')} (áp suất tuyệt đối), khí ở ${dC('27')} (300&nbsp;K); trưa khí lên ${dC('47')} (320&nbsp;K). Áp suất thay đổi thế nào?</p>
<div class="opt"><span class="b">A</span><span>Tăng khoảng ${m('47/27\\approx1{,}74')} lần</span></div>
<div class="opt"><span class="b">B</span><span>Tăng khoảng ${m('320/300\\approx1{,}07')} lần</span></div>
<div class="opt"><span class="b">C</span><span>Không tăng, vì thể tích bình không đổi</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.binhNang()}</div>
<h3><i>3</i>Ba thông số trạng thái · Phương trình trạng thái</h3>${tag('1·1')}
<div class="tt-ly">
<ul>
<li>Một lượng khí xác định được mô tả bằng ba <b>thông số trạng thái</b>: áp suất ${m('p')}, thể tích ${m('V')}, nhiệt độ tuyệt đối ${m('T')}.</li>
<li>Khi cả ba thông số cùng đổi, tỉ số ${m('pV/T')} vẫn giữ nguyên; hằng số này chỉ phụ thuộc <b>lượng khí</b>, không phụ thuộc cách biến đổi.</li>
</ul>
<div class="fx"><div class="ten">Phương trình trạng thái của khí lí tưởng</div>Lượng khí không đổi:
<div class="fxl">${m('\\dfrac{p_1V_1}{T_1}=\\dfrac{p_2V_2}{T_2}=\\mathrm{const}')}</div>
<ul class="dn"><li><span class="ky">${m('p')}</span><span>áp suất khí; hai trạng thái cùng đơn vị</span></li><li><span class="ky">${m('V')}</span><span>thể tích khí; hai trạng thái cùng đơn vị</span></li><li><span class="ky">${m('T')}</span><span>nhiệt độ tuyệt đối, ${m('T=t+273')} (K), bắt buộc đổi ra K</span></li></ul></div>
<ul>
<li><b>Điều kiện áp dụng:</b> khí lí tưởng; khí thực dùng được khi áp suất không quá cao, nhiệt độ không quá thấp.</li>
<li><b>Ví dụ:</b> khí ${Pa('1{,}0\\cdot10^5')}, ${lit('2{,}0')}, ${u('300', 'K')} bị nén còn ${lit('1{,}0')} và nóng lên ${u('330', 'K')}:<br>${nw(m('p_2=1{,}0\\cdot10^5\\cdot\\dfrac{2{,}0}{1{,}0}\\cdot\\dfrac{330}{300}=2{,}2\\cdot10^5')+' Pa')}.</li>
</ul>
</div>
${ktn([1])}
<h3><i>4</i>Suy ra phương trình qua trạng thái trung gian</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>Đi từ (1) sang (2) qua trạng thái (1’) có áp suất ${m('p_2')}, nhiệt độ ${m('T_1')}, thể tích ${m("V'")}.</li>
<li>(1) → (1’) đẳng nhiệt (Boyle): ${m("p_1V_1=p_2V'")}.</li>
<li>(1’) → (2) đẳng áp (Charles): ${m("\\dfrac{V'}{T_1}=\\dfrac{V_2}{T_2}")}, suy ra ${m("V'=\\dfrac{V_2T_1}{T_2}")}.</li>
<li>Thay vào: ${m('p_1V_1=\\dfrac{p_2V_2T_1}{T_2}')}, tức ${pt}.</li>
</ul></div>${H.trungGian()}</div>
${foot(1)}</section>

<!-- TRANG 2: thí nghiệm bóng bàn, quá trình đẳng tích, ba định luật -->
<section class="page">
${head('QUÁ TRÌNH ĐẲNG TÍCH · BA ĐỊNH LUẬT')}
<h3><i>1</i>Thí nghiệm: quả bóng bàn bẹp phồng trở lại</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> thả quả bóng bàn bị bẹp (chưa nứt) vào cốc nước nóng khoảng ${dC('80')}.</li>
<li><b>Thấy:</b> vỏ bóng từ từ phồng trở lại.</li>
<li><b>Rút ra:</b> nước nóng truyền nhiệt cho khí trong bóng; ${m('T')} tăng làm áp suất khí tăng, đẩy vỏ bóng về dạng cũ. Cả ba thông số cùng đổi, nên cần một phương trình chung cho cả ba.</li>
</ul></div>${H.bongBan()}</div>
<h3><i>2</i>Quá trình đẳng tích</h3>${tag('2·2')}
<div class="tt-ly"><ul>
<li><b>Làm:</b> bình kín (thể tích không đổi) nối áp kế, ngâm lần lượt vào nước ở năm nhiệt độ; đợi kim áp kế đứng yên rồi đọc ${m('p')}.</li>
</ul>
<table class="gon"><tr><th>${m('t')} (°C)</th><th>0</th><th>25</th><th>50</th><th>75</th><th>100</th></tr>
<tr><td>${m('T')} (K)</td><td>273</td><td>298</td><td>323</td><td>348</td><td>373</td></tr>
<tr><td>${m('p')} (kPa)</td><td>100,0</td><td>108,9</td><td>118,4</td><td>126,9</td><td>136,3</td></tr>
<tr><td>${m('p/T')} (kPa/K)</td><td>0,366</td><td>0,365</td><td>0,367</td><td>0,365</td><td>……</td></tr></table>
<ul>
<li><b>Thấy:</b> (tự tính ô ${m('p/T')} còn trống) ${m('p/T')} gần không đổi. Lệch có chiều: đọc ${m('p')} khi khí chưa kịp cân bằng nhiệt với nước, bình nở ra khi nóng; giảm bằng cách khuấy nước, đợi kim đứng yên, dùng ống nối ngắn. Chia ${m('p')} cho nhiệt độ Celsius thì tỉ số đổi rất mạnh: đó là lỗi khái niệm, không phải sai số.</li>
</ul>
<div class="fx"><div class="ten">Quá trình đẳng tích</div>Lượng khí và thể tích không đổi: áp suất tỉ lệ thuận với nhiệt độ tuyệt đối.
<div class="fxl">${m('\\dfrac{p}{T}=\\mathrm{const}\\qquad \\dfrac{p_1}{T_1}=\\dfrac{p_2}{T_2}')}</div>
<ul class="dn"><li><span class="ky">${m('p')}</span><span>áp suất khí; hai trạng thái cùng đơn vị</span></li><li><span class="ky">${m('T')}</span><span>nhiệt độ tuyệt đối (K)</span></li></ul></div>
</div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Hằng số ${m('p/T')} phụ thuộc lượng khí và thể tích bình.</li>
<li><b>Đường đẳng tích</b> trên đồ thị ${m('p')}–${m('T')} là đường thẳng, kéo dài đi qua gốc toạ độ.</li>
<li><b>Ví dụ:</b> ${u('100{,}0', 'kPa')} ở ${u('273', 'K')} thì ở ${u('373', 'K')}: ${nw(m('p=100{,}0\\cdot\\tfrac{373}{273}=136{,}6')+' kPa')} (áp kế đọc 136,3&nbsp;kPa).</li>
</ul></div>${H.dangTich()}</div>
${ktn([2])}
<h3><i>3</i>Ba định luật nằm gọn trong một phương trình</h3>${tag('2·3')}
<div class="tt-ly"><ul>
<li>Giữ một thông số không đổi thì thông số đó triệt tiêu ở hai vế của phương trình trạng thái.</li>
</ul>
<table class="gon"><tr><th>Không đổi</th><th>Hệ thức còn lại</th><th>Tên định luật</th></tr>
<tr><td>Nhiệt độ ${m('T')}</td><td>${m('p_1V_1=p_2V_2')}</td><td>Boyle (đẳng nhiệt)</td></tr>
<tr><td>Áp suất ${m('p')}</td><td>${m('V_1/T_1=V_2/T_2')}</td><td>Charles (đẳng áp)</td></tr>
<tr><td>Thể tích ${m('V')}</td><td>${m('p_1/T_1=p_2/T_2')}</td><td>Đẳng tích (còn gọi Gay-Lussac)</td></tr></table>
</div>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: Clapeyron, bẫy, bài toán mẫu -->
<section class="page">
${head('PHƯƠNG TRÌNH CLAPEYRON · BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Phương trình Clapeyron (còn gọi Clapeyron – Mendeleev)</h3>${tag('3·1')}
<div class="tt-ly">
<ul><li>Hằng số ${m('pV/T')} của một lượng khí bằng ${m('nR')}, với ${m('n')} là số mol khí.</li></ul>
<div class="fx"><div class="ten">Phương trình Clapeyron</div>
<div class="fxl">${m('pV=nRT\\qquad n=\\dfrac{m}{M}')}</div>
<ul class="dn"><li><span class="ky">${m('p,\\ V,\\ T')}</span><span>áp suất (Pa), thể tích (m³), nhiệt độ tuyệt đối (K)</span></li><li><span class="ky">${m('R')}</span><span>hằng số khí, ${RC}</span></li><li><span class="ky">${m('m,\\ M')}</span><span>khối lượng khí, khối lượng mol (cùng hệ: g và g/mol, hoặc kg và kg/mol)</span></li></ul></div>
</div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 34mm"><div><ul style="margin-top:0">
<li><b>Điều kiện tiêu chuẩn</b> (${dC('0')}, 1&nbsp;atm ${nw(m('\\approx1{,}013\\cdot10^5')+' Pa')}): 1&nbsp;mol khí chiếm 22,4&nbsp;lít.</li>
<li>Hai bình cùng dung tích, một bình nạp nhiều khí hơn thì ${m('n')} lớn hơn, hằng số ${m('pV/T')} lớn hơn.</li>
<li><b>Ví dụ:</b> 32&nbsp;g oxygen (${nw(m('n=1')+' mol')}) ở ${dC('27')}, ${Pa('1{,}0\\cdot10^5')}:<br>${m('V=\\dfrac{1\\cdot8{,}31\\cdot300}{1{,}0\\cdot10^5}\\approx24{,}9\\cdot10^{-3}\\ \\mathrm{m^3}')}, tức 24,9&nbsp;lít, không phải 22,4&nbsp;lít.</li>
</ul></div>${H.molKhi()}</div>
<h3><i>2</i>Ba cái bẫy hay sập</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Lấy tỉ số hai nhiệt độ Celsius.”</b> ${dC('20')} lên ${dC('40')} nghe như nóng gấp đôi, nhưng 293&nbsp;K → 313&nbsp;K chỉ tăng khoảng 7&nbsp;%. Tỉ số nhiệt độ chỉ dùng thang Kelvin.</span></div>
<div class="trap"><span><b>“Bình vẫn kín thì dùng phương trình trạng thái được.”</b> Đã xả bớt hoặc bơm thêm khí thì lượng khí đổi, hằng số ${m('pV/T=nR')} đổi: viết ${m('pV=nRT')} riêng cho từng trạng thái.</span></div>
<div class="trap"><span><b>“Đường dốc hơn là thể tích lớn hơn.”</b> Giữ nguyên một giá trị ${m('T')}, đọc hai giá trị ${m('p')}, rồi dùng ${m('pV/T')} không đổi.</span></div></div>
${ktn([4, 5, 6])}
<h3><i>3</i>Bài toán mẫu: nén khí trong thân bơm xe đạp</h3>${tag('3·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 36mm"><div>
<p style="margin:0 0 1mm">Thân bơm xe đạp (bịt kín đầu vòi) chứa ${u('200', 'cm^3')} không khí ở ${dC('27')}, ${Pa('1{,}0\\cdot10^5')}. <b>a)</b> Nén nhanh còn ${u('40', 'cm^3')}, khí lên ${dC('87')}. Tính áp suất khí. <b>b)</b> Nén thật chậm, nhiệt độ giữ ${dC('27')}: áp suất bao nhiêu? <b>c)</b> Tính số mol khí sau khi nén nhanh; ${RC}.</p>
<ul style="margin-top:0">
<li><b>Lời giải:</b> ${nw(m('T_1=27+273=300')+' K')}, ${nw(m('T_2=87+273=360')+' K')}.</li>
<li>a) Cả ba thông số đổi: ${m('p_2=p_1\\cdot\\dfrac{V_1}{V_2}\\cdot\\dfrac{T_2}{T_1}')}<br>${nw(m('p_2=1{,}0\\cdot10^5\\cdot\\dfrac{200}{40}\\cdot\\dfrac{360}{300}=6{,}0\\cdot10^5')+' Pa')}.</li>
<li>b) Giữ ${m('T')}: Boyle, ${m("p'_2=\\dfrac{1{,}0\\cdot10^5\\cdot200}{40}=5{,}0\\cdot10^5")} Pa.</li>
<li>c) ${m('V_2=40\\cdot10^{-6}\\ \\mathrm{m^3}')}:<br>${nw(m('n=\\dfrac{p_2V_2}{RT_2}=\\dfrac{6{,}0\\cdot10^5\\cdot40\\cdot10^{-6}}{8{,}31\\cdot360}\\approx8{,}0\\cdot10^{-3}')+' mol')}.</li>
</ul></div>${H.bom()}</div>
<ul><li><b>Tự kiểm:</b> ${m('pV/T')} hai trạng thái bằng nhau (giữ ${m('V')} bằng cm³: cùng khoảng 66 667). Dùng ${m('R=8{,}31')} thì ${m('V')} phải đổi ra m³.</li></ul>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Ba thông số trạng thái? Viết phương trình trạng thái; điều kiện áp dụng.', 5)}
${cot(`<b>2.</b> Vì sao phải dùng ${m('T')} (K), không dùng ${m('t')} (°C)?`, 4)}
${cot(`<b>3.</b> Quá trình đẳng tích: định nghĩa, hệ thức, dạng đồ thị ${m('p')}–${m('T')}.`, 5)}
${cot(`<b>4.</b> Hằng số ${m('p/T')} và ${m('pV/T')} phụ thuộc những gì?`, 4)}
${cot('<b>5.</b> Từ phương trình trạng thái suy ra ba định luật thế nào?', 5)}
${cot(`<b>6.</b> Viết phương trình Clapeyron; ${m('R')} bằng bao nhiêu? 1&nbsp;mol khí ở điều kiện tiêu chuẩn chiếm bao nhiêu lít?`, 5)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, PhET -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
${thuThach([
    ['★', `Xilanh có pittông chuyển động tự do (áp suất khí không đổi) chứa ${lit('3{,}0')} khí ở ${dC('27')}. Nung khí lên ${dC('127')}. Tính thể tích khí.`, 2],
    ['★★', `Cùng một lượng khí, hai bình thể tích ${m('V_1\\lt V_2')}. Vẽ hai đường đẳng tích trên đồ thị ${m('p')}–${m('T')}. Đường nào nằm trên, vì sao?`, 3],
    ['★★★', `Bình khí nén mini ${lit('4')} có van an toàn mở ở ${Pa('8{,}0\\cdot10^5')}. Buổi sáng ${dC('27')}, áp suất ${Pa('6{,}0\\cdot10^5')}. Khí trong bình nóng tới bao nhiêu độ C thì van mở?`, 3],
  ])}
<h3><i>3</i>Mô phỏng PhET</h3>
${phet([['gas-properties', 'Tính chất chất khí (màn hình Khí lý tưởng)',
    `<div class="nd2">Bơm khoảng 50 hạt Nhẹ; ở mục Đại lượng không đổi chọn Thể tích (V). Kéo thanh Nóng – Mát về phía Nóng, đợi số chỉ ổn định, ghi nhiệt độ (K) và áp suất; lặp lại vài mức, tính ${m('p/T')}.</div>` + wl('Dự đoán:', 1) + wl('Thấy:', 2)]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT (B3–B11, E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Quá trình đẳng tích: nung nóng bình kín ★</h3>${tag('7·1')}
${vd('Phần I', `Một bình thép kín chứa khí nén ở ${dC('27')}, áp suất ${Pa('2{,}4\\cdot10^5')}. Bình đặt gần lò nung nên khí trong bình nóng lên tới ${dC('117')}; thể tích bình coi như không đổi. Áp suất khí trong bình lúc đó là`
  + p1([u('1{,}0\\cdot10^6', 'Pa.'), u('3{,}1\\cdot10^5', 'Pa.'), u('1{,}8\\cdot10^5', 'Pa.'), u('2{,}4\\cdot10^5', 'Pa.')]), 0)}
${tl('Phần I', `Khí trong một lốp xe ở ${dC('17')} có áp suất ${Pa('2{,}9\\cdot10^5')}. Xe chạy đường dài, khí trong lốp nóng lên tới ${dC('47')}; coi thể tích lốp không đổi. Áp suất khí trong lốp lúc đó là`
  + p1([u('2{,}6\\cdot10^5', 'Pa.'), u('8{,}0\\cdot10^5', 'Pa.'), u('3{,}2\\cdot10^5', 'Pa.'), u('2{,}9\\cdot10^5', 'Pa.')]), chon())}
<h3><i>2</i>Dạng 2 · Cả p, V, T cùng đổi ★★</h3>${tag('7·2')}
${vd('Phần III', `Trong xilanh của một động cơ đốt trong có ${u('2{,}4', 'dm^3')} hỗn hợp khí ở áp suất ${u('1{,}0', 'atm')} và nhiệt độ ${dC('27')}. Pittông nén hỗn hợp xuống còn ${u('0{,}20', 'dm^3')} thì áp suất tăng lên ${u('18', 'atm')}; coi lượng khí không đổi. Nhiệt độ của khí cuối quá trình nén là bao nhiêu độ C? Lấy ${m('T=t+273')}.`, 4)}
${tl('Phần III', `Một bóng thám không chứa ${u('6{,}0', 'm^3')} khí ở mặt đất, áp suất ${Pa('1{,}0\\cdot10^5')}, nhiệt độ ${dC('27')}. Lên cao, áp suất khí trong bóng còn ${Pa('0{,}45\\cdot10^5')}, nhiệt độ ${dC('-23')}; lượng khí không đổi. Thể tích bóng lúc đó là bao nhiêu ${m('\\mathrm{m^3}')}? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(4) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Đọc đồ thị p–T của hai đường đẳng tích ★★</h3>${tag('8·1')}
<div class="fig-side" style="grid-template-columns:1fr 46mm">${vd('Phần II', `Một lượng khí xác định được nung nóng trong bình kín ${lit('V_1=4{,}0')}: đoạn MN trên đường (1) kéo dài qua gốc O, tại M: ${u('300', 'K')}, ${Pa('3{,}0\\cdot10^5')}; tại N: ${u('500', 'K')}. Cũng lượng khí đó trong một bình kín khác ứng với đường (2) qua O và Q ${nw('(' + u('300', 'K') + ',')} ${nw(Pa('1{,}5\\cdot10^5') + ')')}.`
  + p2(['Đường (1) và đường (2) đều là đường đẳng tích.',
        `Áp suất khí tại N là ${Pa('5{,}0\\cdot10^5')}.`,
        `Thể tích bình ứng với đường (2) là ${lit('2{,}0')}.`,
        'Đường (1) ứng với thể tích lớn hơn đường (2).']), 4)}${H.doThiD3()}</div>
${tl('Phần II', `Cùng một lượng khí: đường đẳng tích (1) ứng với ${lit('V_1=2{,}0')}, đi qua điểm A (${u('250', 'K')}, ${Pa('1{,}0\\cdot10^5')}); đường đẳng tích (2) ứng với ${lit('V_2=5{,}0')}.`
  + p2(['Mỗi đường là đoạn thẳng kéo dài đi qua gốc toạ độ.',
        `Hằng số ${m('p/T')} của đường (1) là ${u('400', 'Pa/K')}.`,
        `Trên đường (2), tại ${u('500', 'K')} áp suất khí là ${Pa('2{,}0\\cdot10^5')}.`,
        'Đường (2) nằm trên đường (1).']), lines(2))}
<h3><i>4</i>Dạng 4 · Phương trình Clapeyron: số mol, khối lượng ★★</h3>${tag('8·2')}
${vd('Phần III', `Một bình thép dung tích ${lit('12')} chứa khí nitrogen ${nw('(' + u('M=28', 'g/mol') + ')')} ở ${dC('27')}, áp suất ${Pa('2{,}0\\cdot10^6')}. Lấy ${RC}. Khối lượng khí nitrogen trong bình là bao nhiêu gam? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, 4)}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
${tl('Phần III', `Một bình dung tích ${lit('10')} chứa khí oxygen ${nw('(' + u('M=32', 'g/mol') + ')')} ở ${dC('27')}, áp suất ${Pa('1{,}5\\cdot10^6')}. Lấy ${RC}. Khối lượng khí oxygen trong bình là bao nhiêu gam? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, lines(4) + p3())}
<h3><i>5</i>Dạng 5 · Lượng khí thay đổi: khối lượng khí đã dùng ★★★</h3>${tag('9·1')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần III', `Một bình thép dung tích ${lit('8{,}0')} chứa khí oxygen ${nw('(' + u('M=32', 'g/mol') + ')')}. Lúc mới nạp, khí ở ${dC('27')}, áp suất ${Pa('4{,}5\\cdot10^6')}. Sau một thời gian dùng để hàn, van được đóng lại; bình để trong kho ở ${dC('17')}, áp suất khí còn ${Pa('1{,}5\\cdot10^6')}. Lấy ${RC}. Khối lượng oxygen đã dùng là bao nhiêu gam? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, 6)}${H.haiLanD5()}</div>
${tl('Phần III', `Một bình dung tích ${lit('20')} chứa khí nitrogen ${nw('(' + u('M=28', 'g/mol') + ')')}. Lúc đầu khí ở ${dC('27')}, áp suất ${Pa('5{,}0\\cdot10^6')}; sau khi dùng bớt, khí ở ${dC('7')}, áp suất còn ${Pa('2{,}0\\cdot10^6')}. Lấy ${RC}. Khối lượng nitrogen đã dùng là bao nhiêu kilôgam? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(4) + p3())}
<h3><i>6</i>Bài tổng hợp: bình oxygen phơi nắng rồi xả bớt khí</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1, 4, 5', `Một bình thép kín dung tích ${lit('10')} chứa khí oxygen ${nw('(' + u('M=32', 'g/mol') + ')')} ở ${dC('27')}, áp suất ${Pa('2{,}0\\cdot10^6')}. Đem bình phơi nắng, khí nóng lên tới ${dC('57')}; thể tích bình không đổi. Sau đó mở van cho khí thoát ra đến khi áp suất còn ${Pa('1{,}1\\cdot10^6')}, nhiệt độ vẫn là ${dC('57')}. Lấy ${RC}.`
  + p2(['Số mol khí trong bình lúc đầu khoảng 8,0&nbsp;mol.',
        `Ở ${dC('57')}, trước khi mở van, áp suất khí là ${Pa('2{,}2\\cdot10^6')}.`,
        `Dùng được ${pt} cho trạng thái ban đầu và trạng thái sau khi mở van.`,
        'Khối lượng oxygen đã thoát ra khoảng 128&nbsp;g.']), lines(6))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: C &nbsp;|&nbsp; D2: 11,1 &nbsp;|&nbsp; D3: a) Đúng · b) Đúng · c) Sai · d) Sai &nbsp;|&nbsp; D4: 193 &nbsp;|&nbsp; D5: 0,64 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};
