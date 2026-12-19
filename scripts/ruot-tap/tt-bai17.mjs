// Ruột tập VL12 Bài 23 (SGK KNTT; bản cũ in Bài 20) · Hiện tượng phóng xạ — bố cục TÓM TẮT (mẫu bài 17: bai14-tomtat.mjs; quy tắc: skill sach-in-tu-web mục "Bố cục tóm tắt + chữ to").
// Bật: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/bai17.mjs → out/ruot-tap-vl12-bai23-tomtat.pdf
// Nguồn: content/lesson-samples/l12-phong-xa/theory.src.html (mục, số liệu, câu tl-quiz, bẫy, thử thách, PhET) + scripts/data/bai-tap-mau/18.json (5 dạng).
// Đáp số tự làm tính bằng Python 18/12/2026 (N_A = 6,022·10²³, ln2 = 0,693, 1 ngày = 86 400 s, 1 năm = 365 ngày, 1 Ci = 3,7·10¹⁰ Bq):
//   D1 C · D2 S Đ S Đ · D3 0,628 → 0,63 µg · D4 31,1 → 31 Ci · D5 4362 năm → 4,4 · tổng hợp Đ Đ S Đ (λ = 1,28·10⁻⁵ s⁻¹, H₀ = 0,416 Ci).
//   Ví dụ (không in đáp án): D1 B · D2 Đ Đ S Đ · D3 2 µg · D4 4524 Ci → 4,5 · D5 9456 năm → 9,5.
import { hinhTT } from './hinh-tt-bai17.mjs';

export const traTT = 'phóng xạ 1·1 · bốn loại tia 1·2 · chu kì bán rã 2·1 · định luật phóng xạ 2·2 · độ phóng xạ 2·3 · bẫy 3·1 · ứng dụng 3·2 · dạng 1–2 → 7·1 · dạng 3–4 → 8·1 · dạng 5 → 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag, hinh, off } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, lines, wl } = T;
  const P = (n) => n + off;
  const he = (s) => m(`{}^{${s[0]}}_{${s[1]}}\\mathrm{${s[2]}}`);   // kí hiệu hạt nhân: he([238, 92, 'U'])
  // Kiểm tra nhanh: chép tl-quiz câu 2–8 của theory.src.html (câu 1 là Dự đoán), đánh số lại 1–7; không in đáp án.
  const ktn = ktnTu({
    1: { de: 'Điều gì quyết định hạt nhân nào trong mẫu phân rã ở giây tiếp theo?', ops: ['Nhiệt độ: chỗ nóng hơn phân rã trước.', 'Vị trí: hạt nhân gần bề mặt phân rã trước.', 'Không gì cả, đó là chuyện ngẫu nhiên.', 'Khối lượng mẫu: mẫu nặng thì phân rã đều hơn.'], doc: true },
    2: { de: `Vì sao tia ${m('\\alpha')} lệch về bản âm còn tia ${m('\\beta^-')} lệch về bản dương?`, ops: [`Vì tia ${m('\\alpha')} nặng hơn nên rơi xuống.`, `Vì hạt ${m('\\alpha')} mang điện dương còn êlectron mang điện âm.`, `Vì tia ${m('\\alpha')} phát ra từ bản âm.`, `Vì tia ${m('\\alpha')} bị hấp thụ rồi đổi chiều.`], doc: true },
    3: { de: 'Về thí nghiệm đếm xung theo thời gian ở trên, phát biểu nào sau đây <b>sai</b>?', ops: ['Đã trừ phông, cứ 5 phút nhịp đếm còn gần một nửa.', 'Kết quả phù hợp với quy luật hàm mũ.', 'Nhịp đếm giảm vì mỗi hạt nhân phân rã chậm dần.', 'Không biết được hạt nhân nào phân rã ở phút tới.'], doc: true },
    4: { de: `Iốt ${m('{}^{131}\\mathrm{I}')} dùng trị bệnh tuyến giáp có ${m('T=8')} ngày. Sau 16 ngày, độ phóng xạ của mẫu còn lại bao nhiêu phần trăm?`, ops: ['75 %.', '50 %.', '12,5 %.', '25 %.'] },
    5: { de: `Một nguồn có độ phóng xạ ${m('0{,}2\\ \\mathrm{Ci}')}. Biết ${m('1\\ \\mathrm{Ci}=3{,}7\\cdot10^{10}\\ \\mathrm{Bq}')}. Độ phóng xạ của nguồn tính ra becơren là`, ops: [`${m('5{,}4\\cdot10^{-12}\\ \\mathrm{Bq}')}.`, `${m('7{,}4\\cdot10^{10}\\ \\mathrm{Bq}')}.`, `${m('2\\cdot10^{10}\\ \\mathrm{Bq}')}.`, `${m('7{,}4\\cdot10^{9}\\ \\mathrm{Bq}')}.`] },
    6: { de: `Hạt nhân ${he([238, 92, 'U'])} phóng xạ ${m('\\alpha')}. Hạt nhân con có`, ops: [`${m('A=234,\\ Z=94')}.`, `${m('A=238,\\ Z=93')}.`, `${m('A=234,\\ Z=90')}.`, `${m('A=238,\\ Z=90')}.`] },
    7: { de: `Vì sao ${m('{}^{14}\\mathrm{C}')} chỉ dùng định tuổi được tới vài chục nghìn năm?`, ops: [`Vì sau khoảng 10 chu kì, lượng ${m('{}^{14}\\mathrm{C}')} còn lại quá ít để đo được.`, `Vì chu kì bán rã của ${m('{}^{14}\\mathrm{C}')} quá dài so với tuổi mẫu.`, `Vì tia ${m('\\beta^-')} của nó bị mẫu gỗ giữ lại hoàn toàn.`, 'Vì cacbon trong mẫu gỗ bay hơi dần theo năm tháng.'], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, phóng xạ là gì, bốn loại tia -->
<section class="page">
${head('BÀI 23 · HIỆN TƯỢNG PHÓNG XẠ', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu được phóng xạ là gì và các tính chất của nó</div>
<div style="margin:.3mm 0"><span class="ck"></span>Nêu bản chất các tia ${m('\\alpha,\\ \\beta^-,\\ \\beta^+,\\ \\gamma')}; viết phương trình phân rã</div>
<div style="margin:.3mm 0"><span class="ck"></span>Dùng định luật phóng xạ, ${m('T')}, ${m('\\lambda')}; tính độ phóng xạ (Bq, Ci)</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card">
<div class="fig-side" style="grid-template-columns:1fr 36mm"><div>
<p style="margin:0 0 1mm">Mẫu quặng đặt cạnh ống đếm, máy kêu khoảng 500 tiếng mỗi phút. Nhúng mẫu vào nitơ lỏng ở ${m('-196\\ ^\\circ\\mathrm{C}')} thì nhịp đếm thay đổi thế nào?</p>
<div class="opt"><span class="b">A</span><span>Chậm hẳn lại, gần như dừng</span></div>
<div class="opt"><span class="b">B</span><span>Nhanh hơn, vì hạt nhân co lại</span></div>
<div class="opt"><span class="b">C</span><span>Gần như không đổi</span></div>
<div class="opt"><span class="b">D</span><span>Tăng vọt, vì vỏ êlectron đóng băng</span></div>
</div>${hinh.maDem('Nguồn trong cốc nitơ lỏng, ống đếm đặt cạnh.')}</div>
<div class="ln"><b>Dự đoán:</b></div>
</div>
<h3><i>3</i>Phóng xạ là gì</h3>${tag('1·1')}
<div class="tt-ly">
<div class="chot"><div class="nhan">Phóng xạ</div>Hạt nhân không bền <b>tự phát</b> phân rã, phát ra tia phóng xạ và biến thành hạt nhân khác.</div>
<ul>
<li><b>Tự phát:</b> không cần kích thích. <b>Ngẫu nhiên:</b> không đoán được hạt nhân nào phân rã lúc nào.</li>
<li>Không chịu tác động của bên ngoài: nhiệt độ, áp suất, trạng thái hoá học gần như không làm đổi nhịp phân rã.</li>
<li><b>Đồng vị phóng xạ</b> là đồng vị không bền: tự nhiên có ${he([14, 6, 'C'])}, ${he([235, 92, 'U'])}; nhân tạo có ${he([60, 27, 'Co'])}, ${he([131, 53, 'I'])}.</li>
<li><b>Đếm xung từng phút</b>: 512, 486, 531, 497, 505; phông nền 23. Trừ phông còn ${m('483\\pm10')} xung/phút. Từng phút dao động ngẫu nhiên (thăng giáng thống kê, cỡ ${m('\\sqrt{N}')}), nhịp trung bình ổn định.</li>
</ul>
</div>
${ktn([1])}
<h3><i>4</i>Bốn loại tia phóng xạ</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div><ul style="margin-top:0">
<li><b>Tia ${m('\\alpha')}</b>: dòng hạt nhân heli ${he([4, 2, 'He'])}, tốc độ cỡ ${m('2\\cdot10^{7}')} m/s; ion hoá mạnh nhất, đâm xuyên kém nhất (một tờ giấy đã chặn); lệch về bản âm.</li>
<li><b>Tia ${m('\\beta^-')}</b>: dòng êlectron ${m('{}^{0}_{-1}e')}, tốc độ cỡ ${m('c')}; xuyên mạnh hơn ${m('\\alpha')} (nhôm dày 1 mm chặn được); lệch về bản dương.</li>
<li><b>Tia ${m('\\beta^+')}</b>: dòng pôzitron ${m('{}^{0}_{1}e')} (như êlectron nhưng mang điện dương); lệch về bản âm.</li>
<li><b>Tia ${m('\\gamma')}</b>: sóng điện từ bước sóng rất ngắn; xuyên mạnh nhất (cần chì, bê tông dày); không mang điện nên không lệch.</li>
</ul></div>${hinh.batTia('Ba chùm tia đi qua điện trường giữa hai bản.')}</div>
<div class="fx"><div class="ten">Phương trình phân rã</div><div class="fxl">${m('\\begin{aligned}&\\alpha: &{}^{A}_{Z}\\mathrm{X}&\\to{}^{A-4}_{Z-2}\\mathrm{Y}+{}^{4}_{2}\\mathrm{He}\\\\&\\beta^-: &{}^{A}_{Z}\\mathrm{X}&\\to{}^{A}_{Z+1}\\mathrm{Y}+{}^{0}_{-1}e+\\bar{\\nu}\\\\&\\beta^+: &{}^{A}_{Z}\\mathrm{X}&\\to{}^{A}_{Z-1}\\mathrm{Y}+{}^{0}_{1}e+\\nu\\\\&\\gamma: &{}^{A}_{Z}\\mathrm{X}^*&\\to{}^{A}_{Z}\\mathrm{X}+\\gamma\\end{aligned}')}</div>
<ul class="dn"><li><span class="ky">${m('A,\\ Z')}</span><span>số khối; số prôtôn (cũng là số thứ tự ô)</span></li><li><span class="ky">${m('\\mathrm{X},\\ \\mathrm{Y}')}</span><span>hạt nhân mẹ, hạt nhân con</span></li><li><span class="ky">${m('\\bar{\\nu},\\ \\nu')}</span><span>phản nơtrinô, nơtrinô (không mang điện)</span></li><li><span class="ky">${m('\\mathrm{X}^*')}</span><span>hạt nhân ở trạng thái kích thích</span></li></ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div><ul style="margin-top:0">
<li>Hai vế phương trình bảo toàn số khối ${m('A')} (dòng trên) và điện tích ${m('Z')} (dòng dưới).</li>
<li>${m('\\alpha')}: hạt nhân con <b>lùi 2 ô</b>, ${m('A')} giảm 4. ${m('\\beta^-')}: <b>tiến 1 ô</b>, ${m('A')} giữ nguyên. ${m('\\beta^+')}: <b>lùi 1 ô</b>, ${m('A')} giữ nguyên. ${m('\\gamma')}: không đổi ô.</li>
</ul></div>${hinh.dichChuyenO('Hạt nhân con dịch ô so với hạt nhân mẹ ở ô Z.')}</div>
${ktn([2])}
${foot(1)}</section>

<!-- TRANG 2: chu kì bán rã, định luật phóng xạ, độ phóng xạ -->
<section class="page">
${head('CHU KÌ BÁN RÃ · ĐỘ PHÓNG XẠ · ỨNG DỤNG')}
<h3><i>1</i>Chu kì bán rã</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Chu kì bán rã ${m('T')}</b> là thời gian để một nửa số hạt nhân của mẫu phân rã. Mỗi chất có ${m('T')} riêng, không đổi theo thời gian và theo lượng chất.</li>
<li>Sau ${m('T,\\ 2T,\\ 3T')}: còn ${m('\\tfrac12,\\ \\tfrac14,\\ \\tfrac18')}; đã phân rã ${m('\\tfrac12,\\ \\tfrac34,\\ \\tfrac78')} (50 %, 75 %, 87,5 %).</li>
<li><b>Đếm xung theo thời gian</b> (số liệu minh hoạ, đã trừ phông 23):</li>
</ul></div>${hinhTT.phanRaDu()}</div>
<table class="gon"><tr><th>${m('t')} (phút)</th><td>0</td><td>5</td><td>10</td><td>15</td><td>20</td></tr>
<tr><th>Nhịp đếm (xung/phút)</th><td>812</td><td>398</td><td>204</td><td>97</td><td>52</td></tr></table>
<div class="vd">Cứ 5 phút nhịp đếm còn gần một nửa: ${m('T\\approx5')} phút. Tỉ số không đúng bằng 2 do thăng giáng thống kê.</div>
${ktn([3])}
<h3><i>2</i>Định luật phóng xạ</h3>${tag('2·2')}
<div class="tt-ly">
<div class="fx"><div class="ten">Định luật phóng xạ</div><div class="fxl">${m('\\begin{aligned}N_t&=N_0\\,2^{-t/T}=N_0\\,e^{-\\lambda t}\\\\\\Delta N&=N_0\\left(1-2^{-t/T}\\right)\\end{aligned}')}</div>
<ul class="dn"><li><span class="ky">${m('N_0,\\ N_t')}</span><span>số hạt nhân lúc đầu, sau thời gian ${m('t')}; ${m('\\Delta N')}: số đã phân rã</span></li><li><span class="ky">${m('T,\\ t')}</span><span>chu kì bán rã, thời gian (cùng đơn vị)</span></li></ul></div>
<div class="fx"><div class="ten">Hằng số phóng xạ · số hạt nhân từ khối lượng</div><div class="fxl">${m('\\lambda=\\dfrac{\\ln2}{T}\\approx\\dfrac{0{,}693}{T}\\qquad N_0=\\dfrac{m_0}{A}\\,N_A')}</div>
<ul class="dn"><li><span class="ky">${m('\\lambda')}</span><span>hằng số phóng xạ (${m('\\mathrm{s}^{-1}')})</span></li><li><span class="ky">${m('m_0,\\ A')}</span><span>khối lượng (g); số khối, gần bằng khối lượng mol (g/mol)</span></li><li><span class="ky">${m('N_A')}</span><span>${m('6{,}022\\cdot10^{23}\\ \\mathrm{mol}^{-1}')} (số Avôgađrô)</span></li></ul></div>
<ul>
<li>Khối lượng chất mẹ và độ phóng xạ giảm cùng quy luật: ${m('m_t=m_0\\,2^{-t/T}')}, ${m('H_t=H_0\\,2^{-t/T}')}. Định luật chỉ đúng với mẫu có rất nhiều hạt nhân (quy luật thống kê).</li>
</ul>
<div class="vd"><b>Ví dụ:</b> ${m('T=5')} phút, ${m('N_0=800')}. Sau 15 phút: ${m('N_t=800\\cdot2^{-3}=100')}, đã phân rã ${m('\\Delta N=700')}. Với ${m('T=300')} s thì ${m('\\lambda=0{,}693/300\\approx2{,}3\\cdot10^{-3}\\ \\mathrm{s}^{-1}')}.</div>
</div>
${ktn([4])}
<h3><i>3</i>Độ phóng xạ</h3>${tag('2·3')}
<div class="tt-ly">
<div class="fx"><div class="ten">Độ phóng xạ</div><div class="fxl">${m('H=\\lambda N\\qquad H_0=\\lambda N_0')}</div>
<ul class="dn"><li><span class="ky">${m('H,\\ H_0')}</span><span>độ phóng xạ lúc đang xét, lúc đầu (Bq)</span></li><li><span class="ky">${m('1\\ \\mathrm{Bq}')}</span><span>1 phân rã/s (becơren)</span></li><li><span class="ky">${m('1\\ \\mathrm{Ci}')}</span><span>${m('3{,}7\\cdot10^{10}\\ \\mathrm{Bq}')} (curi)</span></li></ul></div>
<ul>
<li><b>Độ phóng xạ</b> là số hạt nhân phân rã trong một giây; đo mức phóng xạ mạnh hay yếu, không đo mức nguy hiểm.</li>
<li>Muốn ${m('H')} ra Bq thì ${m('\\lambda')} phải tính bằng ${m('\\mathrm{s}^{-1}')}: đổi ${m('T')} ra giây trước.</li>
</ul>
<div class="vd"><b>Ví dụ:</b> ${m('N=4\\cdot10^{12}')} hạt, ${m('T=8')} ngày ${m('\\approx6{,}9\\cdot10^{5}')} s, nên ${m('\\lambda\\approx1{,}0\\cdot10^{-6}\\ \\mathrm{s}^{-1}')} và ${m('H=\\lambda N\\approx4\\cdot10^{6}')} Bq.</div>
</div>
${ktn([5])}
${foot(2)}</section>

<!-- TRANG 3: bẫy, ứng dụng (không tiêu đề trang: chảy liền sau mục Độ phóng xạ, tránh tiêu đề trang mồ côi ở đáy trang) -->
<section class="page">
<h3><i>4</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Sau một chu kì bán rã là phân rã hết”.</b> Sai: “bán rã” là một nửa. Sau ${m('nT')} còn ${m('N_0/2^n')}; theo công thức mẫu không bao giờ hết hẳn, thực tế coi là hết khi độ phóng xạ xuống ngang phông nền.</span></div>
<div class="trap"><span><b>“Độ phóng xạ và chu kì bán rã là một”.</b> Sai: chia đôi mẫu thì ${m('N')} và ${m('H=\\lambda N')} giảm một nửa, còn ${m('T')} giữ nguyên vì chỉ phụ thuộc loại hạt nhân.</span></div>
<div class="trap"><span><b>Nhầm chiều dịch ô của ${m('\\alpha')} và ${m('\\beta^-')}.</b> ${m('\\alpha')}: ${m('A-4')}, ${m('Z-2')} (lùi 2 ô); ${m('\\beta^-')}: ${m('A')} giữ nguyên, ${m('Z+1')} (tiến 1 ô). Luôn kiểm hai dòng: trên ${m('A')}, dưới ${m('Z')}.</span></div></div>
${ktn([6])}
<h3><i>5</i>Ứng dụng và an toàn</h3>${tag('3·2')}
<div class="tt-ly">
<ul>
<li><b>Y học:</b> ${m('{}^{99m}\\mathrm{Tc}')} chụp xương, ${m('{}^{131}\\mathrm{I}')} trị tuyến giáp, ${m('{}^{60}\\mathrm{Co}')} xạ trị ung thư.</li>
<li><b>Khảo cổ, địa chất:</b> ${m('{}^{14}\\mathrm{C}')} (${m('T=5730')} năm) định tuổi gỗ, than, xương tới khoảng 50 000 năm.</li>
<li><b>Công nghiệp:</b> đo mức chất lỏng trong bể kín, kiểm tra mối hàn (${m('{}^{192}\\mathrm{Ir}')}). <b>An toàn:</b> ít thời gian, xa nguồn, có tấm chắn.</li>
</ul>
<div class="vd"><b>Định tuổi bằng cacbon 14:</b> gỗ cổ còn 25 % ${m('=1/2^2')} độ phóng xạ trên 1 g cacbon so với gỗ tươi, nên ${m('t=2T=11\\,460')} năm (giả thiết lượng ${m('{}^{14}\\mathrm{C}')} trong khí quyển không đổi).</div>
</div>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Phóng xạ là gì? Vì sao nói phóng xạ tự phát và ngẫu nhiên?', 3)}
${cot('<b>2.</b> Bản chất bốn loại tia; hạt nhân con dịch ô thế nào?', 6)}
${cot('<b>3.</b> Chu kì bán rã là gì? Hệ thức với hằng số phóng xạ?', 4)}
${cot(`<b>4.</b> Viết định luật phóng xạ cho ${m('N')}, ${m('m')}, ${m('H')} và số hạt đã phân rã.`, 5)}
${cot('<b>5.</b> Độ phóng xạ là gì, đơn vị nào, liên hệ với số hạt nhân ra sao?', 4)}
${cot('<b>6.</b> Tính ngẫu nhiên của phóng xạ lộ ra thế nào khi đếm xung?', 4)}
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
    ['★', `Mẫu có ${m('N_0=6\\cdot10^{20}')} hạt nhân, ${m('T=5')} năm. Sau 10 năm còn bao nhiêu hạt nhân chưa phân rã?`, 2],
    ['★★', 'Vì sao không thể dùng nhiệt độ hay axit để xử lí chất thải phóng xạ?', 2],
    ['★★★', `Mẫu xương cổ còn ${m('1/8')} lượng ${m('{}^{14}\\mathrm{C}')} so với xương tươi (${m('T=5730')} năm). Tính tuổi mẫu và nêu một giả thiết của phép tính có thể không đúng.`, 4]])}
<h3><i>3</i>Mô phỏng PhET <span class="hint">(đọc thêm)</span></h3>
${phet([['alpha-decay', 'Phân rã alpha: chọn Nhiều nguyên tử, Polonium-211', wl('Dự đoán: sau một chu kì còn bao nhiêu hạt?', 1) + wl('Thấy (10, 100, 1000 hạt):', 2)],
    ['beta-decay', 'Phân rã beta: chọn Một nguyên tử, Carbon-14', wl('Dự đoán hạt nhân con:', 1) + wl('Thấy, một nơtron đã biến thành gì:', 2)]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (B3–B11, E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Chuỗi phân rã: tìm hạt nhân con ★</h3>${tag('7·1')}
${vd('Phần I', `Hạt nhân ${he([238, 92, 'U'])} phóng xạ ${m('\\alpha')} biến thành hạt nhân X; X phóng xạ ${m('\\beta^-')} biến thành Y; Y phóng xạ ${m('\\beta^-')} biến thành W. Hạt nhân W có`
  + p1([`${m('A=234,\\ Z=90')}.`, `${m('A=234,\\ Z=92')}.`, `${m('A=238,\\ Z=92')}.`, `${m('A=230,\\ Z=90')}.`]), 0)}
${tl('Phần I', `Hạt nhân ${he([232, 90, 'Th'])} phóng xạ ${m('\\alpha')} biến thành hạt nhân X; X phóng xạ ${m('\\beta^-')} biến thành hạt nhân Y. Hạt nhân Y có`
  + p1(['88 prôtôn và 140 nơtron.', '91 prôtôn và 137 nơtron.', '89 prôtôn và 139 nơtron.', '89 prôtôn và 143 nơtron.']), chon())}
<h3><i>2</i>Dạng 2 · Số hạt nhân còn lại và đã phân rã ★★</h3>${tag('7·2')}
${vd('Phần II', `Một mẫu chứa ${m('N_0=6{,}4\\cdot10^{18}')} hạt nhân poloni ${he([210, 84, 'Po'])} phóng xạ ${m('\\alpha')}, chu kì bán rã ${m('T=138')} ngày.`
  + p2([`Hạt nhân con là ${he([206, 82, 'Pb'])}.`,
        `Sau 552 ngày, trong mẫu còn ${m('4{,}0\\cdot10^{17}')} hạt nhân poloni.`,
        'Sau 552 ngày, 75 % số hạt nhân poloni ban đầu đã phân rã.',
        'Sau 759 ngày, số hạt nhân poloni còn lại bằng khoảng 2,2 % số ban đầu.']), 5)}
${tl('Phần II', `Một mẫu chứa ${m('N_0=8{,}0\\cdot10^{16}')} hạt nhân radon ${he([222, 86, 'Rn'])}, chu kì bán rã ${m('T=3{,}8')} ngày. Lấy 1 ngày = 86 400 s, ${m('\\ln2=0{,}693')}.`
  + p2(['Sau 7,6 ngày, một nửa số hạt nhân radon ban đầu đã phân rã.',
        `Sau 15,2 ngày, trong mẫu còn ${m('5{,}0\\cdot10^{15}')} hạt nhân radon.`,
        `Sau 15,2 ngày, số hạt nhân radon đã phân rã là ${m('7{,}0\\cdot10^{16}')}.`,
        `Hằng số phóng xạ của radon 222 xấp xỉ ${m('2{,}1\\cdot10^{-6}\\ \\mathrm{s}^{-1}')}.`]), lines(4))}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Khối lượng đã phân rã: tìm chu kì, khối lượng còn lại ★★</h3>${tag('8·1')}
${vd('Phần III', `Một mẫu iốt ${he([131, 53, 'I'])} dùng trong y học có khối lượng ban đầu ${m('64\\ \\mu\\mathrm{g}')}. Sau 24 ngày, khối lượng iốt 131 đã phân rã là ${m('56\\ \\mu\\mathrm{g}')}. Khối lượng iốt 131 còn lại sau 40 ngày kể từ lúc đầu là bao nhiêu ${m('\\mu\\mathrm{g}')}?`, 6)}
${tl('Phần III', `Một mẫu phôtpho ${he([32, 15, 'P'])} có khối lượng ban đầu ${m('80\\ \\mu\\mathrm{g}')}. Sau 42,9 ngày, khối lượng phôtpho 32 đã phân rã là ${m('70\\ \\mu\\mathrm{g}')}. Khối lượng phôtpho 32 còn lại sau 100 ngày kể từ lúc đầu là bao nhiêu ${m('\\mu\\mathrm{g}')}? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(4) + p3())}
<h3><i>4</i>Dạng 4 · Độ phóng xạ của nguồn: Bq, Ci ★★★</h3>${tag('8·2')}
${vd('Phần III', `Nguồn xạ trị chứa 4,0 g côban ${he([60, 27, 'Co'])} nguyên chất, chu kì bán rã ${m('T=5{,}27')} năm. Lấy 1 năm = 365 ngày, ${m('N_A=6{,}022\\cdot10^{23}\\ \\mathrm{mol}^{-1}')}, khối lượng mol 60 g/mol, ${m('\\ln2=0{,}693')}, ${m('1\\ \\mathrm{Ci}=3{,}7\\cdot10^{10}\\ \\mathrm{Bq}')}. Độ phóng xạ ban đầu của nguồn là ${m('x\\cdot10^{3}')} Ci. Tìm ${m('x')} <i>(làm tròn kết quả đến chữ số hàng phần mười)</i>.`, 7)}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
${tl('Phần III', `Một lượng 2,0 mg iốt ${he([131, 53, 'I'])} dùng chẩn đoán tuyến giáp, chu kì bán rã ${m('T=8{,}0')} ngày. Lấy 1 ngày = 86 400 s, ${m('N_A=6{,}022\\cdot10^{23}\\ \\mathrm{mol}^{-1}')}, khối lượng mol 131 g/mol, ${m('\\ln2=0{,}693')}, ${m('1\\ \\mathrm{Ci}=3{,}7\\cdot10^{10}\\ \\mathrm{Bq}')}. Độ phóng xạ của lượng iốt này sau 24 ngày là bao nhiêu Ci? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, lines(5) + p3())}
<h3><i>5</i>Dạng 5 · Định tuổi mẫu cổ bằng cacbon 14 ★★★</h3>${tag('9·1')}
${vd('Phần III', `Cây còn sống có độ phóng xạ của ${m('{}^{14}\\mathrm{C}')} là 0,226 Bq trên mỗi gam cacbon; ${m('{}^{14}\\mathrm{C}')} có chu kì bán rã 5730 năm. Một mẩu than gỗ cổ chứa 5,0 g cacbon, đo được độ phóng xạ của ${m('{}^{14}\\mathrm{C}')} là 0,360 Bq. Coi tỉ lệ ${m('{}^{14}\\mathrm{C}')} trong khí quyển không đổi và mẫu không nhiễm cacbon mới. Tuổi mẩu than là ${m('x\\cdot10^{3}')} năm. Tìm ${m('x')} <i>(làm tròn kết quả đến chữ số hàng phần mười)</i>.`, 7)}
${tl('Phần III', `Cây còn sống có độ phóng xạ của ${m('{}^{14}\\mathrm{C}')} là 0,226 Bq trên mỗi gam cacbon, chu kì bán rã 5730 năm. Một mẩu xương cổ chứa 12 g cacbon, đo được độ phóng xạ của ${m('{}^{14}\\mathrm{C}')} là 1,6 Bq. Tuổi mẩu xương là ${m('x\\cdot10^{3}')} năm. Tìm ${m('x')} <i>(làm tròn kết quả đến chữ số hàng phần mười)</i>.`, lines(5) + p3())}
<h3><i>6</i>Bài tổng hợp: mẫu natri 24 trong y học</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1, 2, 4', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Mẫu natri ${he([24, 11, 'Na'])} dùng đánh dấu trong y học phóng xạ ${m('\\beta^-')}, chu kì bán rã 15 giờ, ban đầu có ${m('N_0=1{,}2\\cdot10^{15}')} hạt nhân. Lấy ${m('\\ln2=0{,}693')}, ${m('1\\ \\mathrm{Ci}=3{,}7\\cdot10^{10}\\ \\mathrm{Bq}')}.</div>${hinh.na24('Sau 45 giờ là mấy chu kì?')}</div>`
  + p2([`Hạt nhân con là ${he([24, 12, 'Mg'])}.`,
        `Hằng số phóng xạ của natri 24 xấp xỉ ${m('1{,}28\\cdot10^{-5}\\ \\mathrm{s}^{-1}')}.`,
        'Sau 45 giờ, 12,5 % số hạt nhân ban đầu đã phân rã.',
        'Độ phóng xạ ban đầu của mẫu xấp xỉ 0,42 Ci.']), lines(6))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: C &nbsp;|&nbsp; D2: a) Sai · b) Đúng · c) Sai · d) Đúng &nbsp;|&nbsp; D3: 0,63 &nbsp;|&nbsp; D4: 31 &nbsp;|&nbsp; D5: 4,4 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};
