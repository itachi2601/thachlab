// Bố cục TÓM TẮT ruột tập VL12 Bài 23 mục III–IV và Bài 24 (SGK KNTT; bản cũ in Bài 21) · An toàn phóng xạ (lesson 19) — theo mẫu bài 17 (bai14-tomtat.mjs), quy tắc skill sach-in-tu-web
// mục "Bố cục tóm tắt + chữ to" (thầy chốt 17–18/12/2026). Nội dung: content/lesson-samples/l12-an-toan-phong-xa/theory.src.html
// (câu Kiểm tra nhanh 1–7 chép từ tl-quiz, câu 7 là "Thử sức"); bài tập mẫu: scripts/data/bai-tap-mau/19.json (6 dạng).
// Đáp số phần tự làm, tổng hợp tính bằng Python 18/12/2026. Bài không có PhET → mã QR trỏ hai video thí nghiệm của bài.
// Dựng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/bai18.mjs → out/ruot-tap-vl12-bai23-tomtat.pdf
import { hinhTT } from './hinh-tt-bai18.mjs';

export const traTT = 'tác hại 1·1 · Gy, Sv, suất liều 1·2 · mốc liều 1·3 · ba nguyên tắc 2·1 · biển, liều kế 2·2 · y tế 2·3 · chất thải 2·4 · bẫy 3·1 · bài toán mẫu 3·2 · dạng 1–2 → 7·1 · dạng 3–4 → 8·1 · dạng 5–6, tổng hợp → 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag, hinh } = K;
  const { tl, p1, p2, p3, chon, vd, cot, phet, thuThach, wl, lines } = T;
  const P = (n) => n + K.off;
  const hd = m('\\dot H');
  const uSv = (s) => `<span class="nw">${s}&nbsp;µSv/h</span>`;
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (giữ thứ tự câu), không in đáp án; doc: phương án dài → một cột
  const ktn = T.ktnTu({
    1: { de: 'Hai kỹ thuật viên cùng đứng cách nguồn 2 m: An vào 5 phút, Bình vào 20 phút. Vì sao Bình nhận liều nhiều hơn?', ops: ['Vì thời gian chiếu xạ dài hơn.', 'Vì đứng lâu thì khả năng đâm xuyên mạnh dần.', 'Vì nguồn phóng xạ mạnh dần trong lúc chiếu.', 'Không ai nhận nhiều hơn, vì cùng khoảng cách.'], doc: true },
    2: { de: `Mẫu mô phơi nhiễm tia alpha, nhận liều hấp thụ ${m('D=0{,}05\\ \\mathrm{Gy}')}. Liều hấp thụ hiệu dụng ${m('D_{hd}')} là`, ops: [m('0{,}05\\ \\mathrm{Sv}.'), m('1\\ \\mathrm{Sv}.'), `${m('0{,}05\\ \\mathrm{Gy}')}, vì Sv và Gy là một.`, m('0{,}0025\\ \\mathrm{Sv}.')] },
    3: { de: 'Về thí nghiệm đo nhịp đếm theo khoảng cách, phát biểu nào <b>sai</b>?', ops: ['Từ 1 m ra 2 m, nhịp đếm thực còn khoảng một phần tư.', `${m('Nd^2')} gần không đổi nên suất liều tỉ lệ nghịch với bình phương khoảng cách.`, 'Nhịp đếm giảm chủ yếu do không khí hấp thụ tia.', 'Sát nguồn lớn, không phải nguồn điểm, quy luật không dùng được.'], doc: true },
    4: { de: 'Khác nhau cơ bản giữa chẩn đoán hình ảnh phóng xạ và xạ trị ung thư là', ops: ['chẩn đoán dùng đồng vị phóng xạ, xạ trị thì không.', 'chẩn đoán đưa nguồn vào trong, xạ trị chiếu từ ngoài.', 'chẩn đoán liều thấp để ghi hình, xạ trị liều cao để diệt tế bào.', 'chẩn đoán không gây liều, chỉ xạ trị gây liều.'], doc: true },
    5: { de: 'Cách làm nào <b>không</b> phù hợp với chất thải mức cao?', ops: ['Thuỷ tinh hoá, bọc thép rồi chôn sâu trong tầng địa chất.', 'Lưu trong bể nước để chắn tia nhiều năm.', 'Pha loãng với nước rồi xả ra sông.', 'Phân loại theo chu kì bán rã trước khi lưu giữ.'], doc: true },
    6: { de: 'Phòng thí nghiệm nhận nguồn alpha hở (dạng bột). Cách phòng tránh đúng nhất là', ops: ['đặt nguồn sau tấm chì dày.', 'làm trong tủ hút, đeo khẩu trang và găng tay.', 'đứng xa trên 5 m là an toàn tuyệt đối.', 'mở cửa cho tia alpha bay ra ngoài.'], doc: true },
    7: { de: `Máy đo cho ${uSv('180')} tại 2,5 m. Muốn liều không quá 30 µSv thì ở 7,5 m được đứng tối đa`, ops: ['90 phút.', '10 phút.', '30 phút.', '4 giờ 30 phút.'] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, tác hại, liều -->
<section class="page">
${head('Bài 23 (III–IV) và Bài 24. An toàn phóng xạ', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu được <b>tác hại</b> của tia phóng xạ và các yếu tố quyết định mức hại</div>
<div style="margin:.3mm 0"><span class="ck"></span>Phân biệt <b>liều hấp thụ</b> (Gy) với <b>liều hấp thụ hiệu dụng</b> (Sv); tính liều từ suất liều</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính liều theo ba nguyên tắc <b>thời gian – khoảng cách – che chắn</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Nêu ứng dụng y tế, biển cảnh báo và cách xử lí chất thải phóng xạ</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 40mm"><div>
<p style="margin:0 0 1mm">Xạ trị áp sát bằng nguồn ${m('{}^{192}_{77}\\mathrm{Ir}')}: kỹ thuật viên lùi từ 1 m ra 3 m. Suất liều ở chỗ mới sẽ</p>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:0 3mm"><div class="opt"><span class="b">A</span><span>giảm 3 lần</span></div>
<div class="opt"><span class="b">B</span><span>giảm 9 lần</span></div>
<div class="opt"><span class="b">C</span><span>không đổi, chỉ cần đứng lâu hơn</span></div>
<div class="opt"><span class="b">D</span><span>tăng lên vì nguồn phát mọi hướng</span></div></div>
<div class="ln"><b>Dự đoán:</b></div><div class="ln"><b>Vì sao:</b></div><div class="ln"></div></div>
${hinh.nguoiSauChi('Lùi từ 1 m ra 3 m: suất liều đổi thế nào?')}</div>
<h3><i>3</i>Tia phóng xạ gây hại cho cơ thể thế nào</h3>${tag('1·1')}
<div class="tt-ly">
<ul>
<li>Tia phóng xạ không nhìn thấy nhưng <b>ion hoá</b> chất nó đi qua, làm đen phim ảnh, xuyên qua lớp vật chất mỏng.</li>
<li>Trong cơ thể, tia phá huỷ phân tử sinh học, làm hỏng tế bào; nặng nhất ở <b>tế bào phân chia nhanh</b> (tuỷ xương, niêm mạc ruột, nang tóc): tế bào phải mở xoắn ADN để sao chép nên ADN dễ đứt, ít thời gian sửa chữa. Trẻ em, thai nhi chịu ảnh hưởng nặng hơn.</li>
<li>Mức hại tuỳ: <b>cường độ</b> chùm tia, mức <b>ion hoá</b>, mức <b>đâm xuyên</b>, <b>thời gian</b> bị chiếu.</li>
<li>Liều thấp gây đỏ da, rụng tóc; liều cao gây bỏng xạ, suy tuỷ xương.</li>
</ul></div>
${ktn([1])}
<h3><i>4</i>Liều hấp thụ (Gy) và liều hấp thụ hiệu dụng (Sv)</h3>${tag('1·2')}
<div class="fx"><div class="ten">Liều hấp thụ</div>${m('D=\\dfrac{E}{m}')} &nbsp;<span class="hint">${m('1\\ \\mathrm{Gy}=1\\ \\mathrm{J/kg}')}</span>
<div class="fxg">${m('E')}: năng lượng bức xạ mô hấp thụ (J); ${m('m')}: khối lượng mô (kg)</div></div>
<div class="tt-ly fl"><ul>
<li><b>Trọng số bức xạ</b> ${m('W')} (còn gọi hệ số chất lượng ${m('w_R')}, không đơn vị): tia X, ${m('\\gamma')}, ${m('\\beta')} có ${m('w_R=1')}; nơtron 5–20; ${m('\\alpha')} có ${m('w_R=20')}.</li>
<li><b>Liều hấp thụ hiệu dụng</b> ${m('D_{hd}=W\\cdot D')} (${m('W')}: trọng số bức xạ), còn gọi liều tương đương ${m('H')}: mức nguy hiểm sinh học quy về tia X; đơn vị sievert (Sv), thường dùng mSv.</li>
</ul></div>
<div class="fx"><div class="ten">Liều hấp thụ hiệu dụng · liều từ suất liều</div><div class="fxl">${m('\\begin{aligned}D_{hd}&=W\\,D\\quad(H=w_R\\,D)\\\\H&=\\dot H\\,t\\end{aligned}')}</div><div class="fxg">${m('D_{hd}')} viết gọn ${m('H')}; ${hd}: suất liều (µSv/h), liều trong một giờ; ${m('t')}: thời gian (h), đổi phút ra giờ trước khi nhân</div></div>
<div class="vd"><b>Ví dụ:</b> chụp X-quang ngực, ${m('w_R=1')}, ${m('D\\approx0{,}1\\ \\mathrm{mGy}')} nên ${m('H=1\\cdot0{,}1=0{,}1\\ \\mathrm{mSv}')}.</div>
<h3><i>5</i>Mốc liều nên nhớ</h3>${tag('1·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>Phông bức xạ tự nhiên (radon, tia vũ trụ, đất đá, kali-40 trong thức ăn): khoảng <b>2,4 mSv/năm</b>.</li>
<li>Một lần chụp X-quang ngực khoảng 0,1 mSv; một lần chụp CT khoảng 7 mSv.</li>
<li>Giới hạn thêm mỗi năm ngoài phông (Thông tư 19/2012/TT-BKHCN): người dân <b>1 mSv</b>; học sinh, sinh viên 16–18 tuổi học nghề có thực hành với nguồn <b>6 mSv</b>; người làm việc bức xạ <b>20 mSv</b>.</li>
<li>Chiếu toàn thân khoảng 4 000 mSv làm chết một nửa số người nếu không cấp cứu.</li>
</ul></div>${hinh.bacLieu('Thang logarit, đơn vị mSv.')}</div>
${ktn([2])}
${foot(1)}</section>

<!-- TRANG 2: ba nguyên tắc, biển và liều kế, y tế, chất thải -->
<section class="page">
${head('BA NGUYÊN TẮC: THỜI GIAN – KHOẢNG CÁCH – CHE CHẮN')}${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 52mm"><div><ul style="margin-top:0">
<li><b>Thời gian:</b> liều tỉ lệ thuận với thời gian: <span class="nw">${m('H=\\dot H\\,t')}</span></li>
<li><b>Khoảng cách:</b> nguồn điểm phát mọi hướng, cùng lượng bức xạ trải trên mặt cầu ${m('4\\pi r^2')} nên suất liều tỉ lệ nghịch với ${m('r^2')}.</li>
</ul></div>${hinhTT.binhPhuong()}</div>
<div class="fx"><div class="ten">Suất liều theo khoảng cách (nguồn điểm)</div>${m('\\dfrac{\\dot H_2}{\\dot H_1}=\\left(\\dfrac{r_1}{r_2}\\right)^2')} &nbsp;<span class="hint">lùi từ 1 m ra 3 m: suất liều giảm ${m('3^2=9')} lần</span></div>
<div class="tt-ly fl"><ul>
<li><b>Che chắn:</b> giấy chặn ${m('\\alpha')}; nhôm chặn ${m('\\beta')}; chì, bê tông dày chặn ${m('\\gamma')} và tia X. Phải đúng vật liệu, đủ dày: chùm ${m('\\gamma')} 360 xung/phút qua giấy còn 355, qua nhôm 3 mm còn 335, qua chì 5 mm còn 154.</li>
<li><b>Thí nghiệm</b> (số liệu minh hoạ): nhịp thực ${m('N')} (đã trừ phông 30 xung/phút) ở khoảng cách ${m('d')} tới nguồn.</li>
</ul></div>
<table class="gon"><tr><th>${m('d')} (m)</th><th>0,5</th><th>1,0</th><th>1,5</th><th>2,0</th><th>3,0</th></tr>
<tr><td>${m('N')} (xung/phút)</td><td>1 454</td><td>360</td><td>166</td><td>89</td><td>41</td></tr>
<tr><td>${m('Nd^2')}</td><td>364</td><td>360</td><td>374</td><td>356</td><td>369</td></tr></table>
<div class="tt-ly fl"><p>${m('Nd^2')} gần không đổi (lệch do đếm ngẫu nhiên) nên ${m('N\\sim1/d^2')}. Quên trừ phông thì ở xa tích tăng dần, dễ tưởng quy luật sai.</p></div>
${ktn([3])}
<h3><i>2</i>Biển cảnh báo và liều kế cá nhân</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 24mm"><div><ul style="margin-top:0">
<li><b>Biển ba cánh quạt</b> gắn ở vùng đặt nguồn hay máy phát tia, trên máy và trên hộp đựng nguồn: giữ người ngoài tránh xa, không đụng chạm, phá hỏng nguồn.</li>
<li><b>Liều kế cá nhân</b> (phim, TLD) đeo trên ngực, đọc định kì, ghi sổ để so với giới hạn. Ví dụ: 4 tuần đọc 0,12; 0,09; 0,15; 0,10 mSv, tổng 0,46 mSv ⇒ ${m('0{,}115')} mSv/tuần × 50 tuần ≈ 5,8 mSv/năm, dưới 20 mSv/năm.</li>
</ul></div>${hinh.bienCanhBao('')}</div>
<h3><i>3</i>Ứng dụng y tế: chẩn đoán và điều trị</h3>${tag('2·3')}
<div class="tt-ly"><ul>
<li><b>Chẩn đoán:</b> đưa ít dược chất phóng xạ vào cơ thể, máy ghi tia phát ra để lần theo chất ấy (PET tìm khối u).</li>
<li><b>Điều trị ung thư:</b> dược chất phóng xạ tới khối u diệt tế bào tại chỗ (${m('{}^{131}_{53}\\mathrm{I}')} trị ung thư tuyến giáp), hoặc máy xạ trị chiếu tia từ ngoài.</li>
<li>Nguyên tắc: liều đủ ích, thấp nhất cho mô lành.</li>
</ul></div>
${ktn([4])}
<h3><i>4</i>Chất thải phóng xạ: phân loại, cố định, cách li</h3>${tag('2·4')}
<div class="tt-ly"><ul>
<li>Phân loại theo mức phóng xạ (thấp, trung bình, cao) và chu kì bán rã.</li>
<li>Ba bước: <b>giảm thể tích</b> (nén, cô đặc) → <b>cố định</b> (xi măng hoá, thuỷ tinh hoá) → <b>cách li</b> (bể nước, kho khô, chôn sâu).</li>
<li>Chu kì ngắn (${m('{}^{131}\\mathrm{I}')}, ${m('T=8')} ngày): lưu chờ phân rã, sau 10 chu kì còn dưới 0,1 %. Chu kì dài (${m('{}^{137}\\mathrm{Cs}')} 30 năm, ${m('{}^{239}\\mathrm{Pu}')} hàng chục nghìn năm): cách li lâu dài, <b>không pha loãng rồi xả</b> ra sông, biển.</li>
</ul></div>
${ktn([5])}
${foot(2)}</section>

<!-- TRANG 3: bẫy, bài toán mẫu (web mục V, thêm 19/12: 10 µSv/h · 5 µSv · 45 µSv · 20 mSv/năm) -->
<section class="page">
${head('BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Gy và Sv là một”.</b> Gy đo năng lượng mô nhận, Sv đo nguy cơ: ${m('H=w_R D')}. Cùng 1 Gy: tia X cho 1 Sv, alpha cho 20 Sv. Liều xạ trị kê theo Gy; giới hạn an toàn, máy đo môi trường dùng Sv.</span></div>
<div class="trap"><span><b>“Xa gấp đôi thì liều giảm một nửa”.</b> Sai: suất liều tỉ lệ nghịch ${m('r^2')}, xa gấp 2 thì còn ${m('1/4')}. Chia theo <b>tỉ số</b> khoảng cách, không theo số mét: từ 3 m lùi tới 6 m là xa gấp 2, chia 4 chứ không chia 36.</span></div>
<div class="trap"><span><b>“Alpha bị tờ giấy chắn nên vô hại”.</b> Chỉ đúng khi nguồn ở ngoài cơ thể. Hít, nuốt vào thì alpha dồn hết năng lượng vào mô sống; tấm chắn hết tác dụng.</span></div></div>
${ktn([6])}
<h3><i>2</i>Bài toán mẫu: suất liều 90 µSv/h tại 1 m</h3>${tag('3·2')}
<div class="tt-ly">
<p style="margin:0 0 1mm">Máy xạ trị áp sát dùng nguồn ${m('{}^{192}_{77}\\mathrm{Ir}')}; máy đo cho ${uSv('90')} tại 1 m. Kỹ thuật viên đứng ở 3 m, mỗi ca 30 phút, cả năm tổng cộng 2 000 giờ; giới hạn nghề nghiệp 20 mSv/năm. Tính suất liều ở 3 m, liều mỗi ca ở 3 m và ở 1 m; cả năm có vượt giới hạn không?</p>
<p style="margin:0"><b>Lời giải:</b> coi nguồn là nguồn điểm, suất liều tỉ lệ nghịch ${m('r^2')}.</p>
<ul style="margin-top:0"><li>Xa gấp 3 nên giảm ${m('3^2=9')} lần: ${m('\\dot H_3=90/9=10')} µSv/h. Mỗi ca ${m('t=0{,}5')} h: ${m('H=10\\cdot0{,}5=5')} µSv; đứng ở 1 m: ${m('90\\cdot0{,}5=45')} µSv, gấp 9 lần.</li>
<li>Cả năm ở 3 m: ${m('10\\cdot2\\,000=20\\,000')} µSv = 20 mSv: bằng đúng giới hạn, chưa vượt nhưng không còn dư an toàn.</li></ul>
</div>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Tia phóng xạ gây hại cho cơ thể thế nào? Mức hại tuỳ vào gì?', 5)}
${cot('<b>2.</b> Liều hấp thụ và liều hấp thụ hiệu dụng khác nhau thế nào? Viết công thức, đơn vị.', 5)}
${cot('<b>3.</b> Phát biểu ba nguyên tắc an toàn phóng xạ.', 4)}
${cot('<b>4.</b> Vì sao lùi xa gấp đôi thì liều còn một phần tư?', 4)}
${cot('<b>5.</b> Biển cảnh báo phóng xạ đặt ở đâu, để làm gì? Liều kế đeo ở đâu?', 4)}
${cot('<b>6.</b> Xử lí chất thải phóng xạ theo những bước nào? Vì sao phải tách theo chu kì bán rã?', 5)}
${foot(4)}</section>
<section class="page trong"><!-- trang ghi chép tự do: dòng chấm 8 mm phủ kín trang (thầy chốt 17/12) -->
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, video thí nghiệm (bài không có PhET) -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
${thuThach([
  ['★', 'Đổi 0,1 mSv ra µSv. Liều chụp X-quang ngực gấp mấy lần liều 5 µSv một ca của kỹ thuật viên?', 2],
  ['★★', 'Vì sao cùng 1 Gy, tia alpha gây hại gấp 20 lần tia X?', 3],
  ['★★★', `Vì sao chất thải chứa ${m('{}^{131}\\mathrm{I}')} (${m('T=8')} ngày) chỉ cần lưu vài tháng, còn thanh nhiên liệu chứa ${m('{}^{239}\\mathrm{Pu}')} (${m('T\\approx24\\,000')} năm) phải cách li hàng nghìn năm?`, 5],
])}
<h3><i>3</i>Video thí nghiệm</h3>
${phet([
  ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l12-antoanpx-01-20261121.mp4', 'Lùi xa nguồn: máy Geiger đếm thế nào?', wl('Dự đoán (1 m ra 2 m):', 1) + wl('Thấy:', 2)],
  ['https://www.youtube.com/watch?v=bPF2dKzEHac&t=10s', 'Ba tia, ba tấm chắn: giấy, nhôm, chì', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (B3–B11, E1); ví dụ để trống cho giáo viên giải mẫu trên lớp -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Liều hấp thụ và liều hấp thụ hiệu dụng ★</h3>${tag('7·1')}
${vd('Phần I', `Khi chụp X-quang ngực, khối mô vùng ngực có khối lượng 12 kg hấp thụ năng lượng 1,2 mJ từ chùm tia X (${m('W=1')}), coi năng lượng chia đều trong khối mô. Liều hấp thụ hiệu dụng của khối mô là`
  + p1(['0,1 mSv.', '0,1 Sv.', '10 mSv.', '14,4 mSv.']), 0)}
${tl('Phần I', `Khi chụp CT bụng, khối mô có khối lượng 20 kg hấp thụ năng lượng 0,16 J từ chùm tia X <span class="nw">(${m('W=1')}),</span> coi năng lượng chia đều. Liều hấp thụ hiệu dụng của khối mô là`
  + p1(['8,0 mSv.', '3,2 Sv.', '0,8 mSv.', '8,0 Sv.']), chon())}
<h3><i>2</i>Dạng 2 · Cùng năng lượng hấp thụ, khác loại tia ★★</h3>${tag('7·2')}
${vd('Phần II', `Hai mẫu mô giống nhau, mỗi mẫu 0,50 kg. Mẫu A bị chiếu tia ${m('\\gamma')} (${m('W=1')}), mẫu B bị chiếu tia ${m('\\alpha')} (${m('W=20')}). Mỗi mẫu hấp thụ cùng năng lượng 2,0 mJ, chia đều trong mẫu.`
  + p2(['Liều hấp thụ của hai mẫu bằng nhau, đều bằng 4,0 mGy.',
        'Liều hấp thụ hiệu dụng của mẫu A là 4,0 mSv.',
        'Liều hấp thụ hiệu dụng của mẫu B là 0,20 mSv.',
        'Mẫu B chịu tác hại sinh học gấp 20 lần mẫu A.']), 4)}
${tl('Phần II', `Hai mẫu mô giống nhau, mỗi mẫu 0,40 kg, mỗi mẫu hấp thụ năng lượng 1,2 mJ. Mẫu A bị chiếu tia ${m('\\beta')} (${m('W=1')}), mẫu B bị chiếu tia ${m('\\alpha')} (${m('W=20')}).`
  + p2(['Liều hấp thụ của mỗi mẫu là 0,48 mGy.',
        'Liều hấp thụ hiệu dụng của mẫu A là 3,0 mSv.',
        'Liều hấp thụ của mẫu B gấp 20 lần của mẫu A.',
        'Liều hấp thụ hiệu dụng của mẫu B là 60 mSv.']), lines(2))}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Suất liều theo khoảng cách ★★</h3>${tag('8·1')}
<div class="fig-side" style="grid-template-columns:1fr 46mm">${vd('Phần III', `Máy đo đặt cách một nguồn gamma nhỏ 0,50 m cho suất liều ${uSv('72')}. Coi nguồn là nguồn điểm, bỏ qua vật chắn. Phải đặt máy đo cách nguồn bao nhiêu mét để suất liều chỉ còn ${uSv('2,0')}?`, 5)}${hinh.nghichBinhPhuong('Xa r, 2r, 3r: chùm tia trải trên mấy ô?')}</div>
${tl('Phần III', `Một nguồn điểm cho suất liều ${uSv('48')} tại điểm cách nguồn 2,0 m. Suất liều tại điểm cách nguồn 5,0 m là bao nhiêu µSv/h? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Liều theo thời gian, thời gian đứng tối đa ★★★</h3>${tag('8·2')}
${vd('Phần III', `Một nguồn gamma nhỏ cho suất liều ${uSv('250')} tại điểm cách nguồn 1,0 m. Kỹ thuật viên đứng cách nguồn 2,5 m. Coi nguồn là nguồn điểm. Để liều mỗi ca không vượt quá 20 µSv thì kỹ thuật viên được đứng tối đa bao nhiêu phút?`, 6)}
${tl('Phần III', `Một nguồn gamma nhỏ cho suất liều ${uSv('350')} tại điểm cách nguồn 1,0 m. Kỹ thuật viên đứng cách nguồn 2,0 m. Coi nguồn là nguồn điểm. Để liều mỗi ca không vượt quá 20 µSv thì kỹ thuật viên được đứng tối đa bao nhiêu phút? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, lines(4) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · So sánh các biện pháp giảm liều ★★★</h3>${tag('9·1')}
<div class="fig-side" style="grid-template-columns:1fr 46mm">${vd('Phần I', `Kỹ thuật viên đứng cách nguồn gamma 1,0 m, 40 phút mỗi ca; không có tấm chắn, máy đo ở 1,0 m ghi 360 xung/phút, suất liều tỉ lệ với số xung. Áp dụng riêng từng biện pháp, giữ nguyên các điều kiện còn lại. Biện pháp nào giảm liều mỗi ca nhiều nhất?`
  + `<div class="pa pa1" style="margin-top:.8mm"><div><b>A.</b> Lùi ra cách nguồn 3,0 m.</div><div><b>B.</b> Chỉ ở lại 10 phút.</div><div><b>C.</b> Đặt tấm chì 5 mm (máy còn 154 xung/phút).</div><div><b>D.</b> Đặt tấm nhôm 3 mm (máy còn 335 xung/phút).</div></div>`, 4)}${hinh.baBienPhap('Tô phần liều còn lại của mỗi biện pháp.')}</div>
${tl('Phần II', `Kỹ thuật viên đứng cách nguồn gamma 1,0 m, 30 phút mỗi ca; không có tấm chắn, máy đo ở 1,0 m ghi 400 xung/phút, suất liều tỉ lệ với số xung. Xét riêng từng biện pháp, giữ nguyên các điều kiện còn lại.`
  + p2(['Lùi ra cách nguồn 2,0 m thì liều mỗi ca còn 25 %.',
        'Chỉ đứng 6 phút thì liều mỗi ca giảm 5 lần.',
        'Đặt tấm chì làm máy đo còn 120 xung/phút thì liều mỗi ca còn 70 %.',
        'Trong ba biện pháp trên, lùi ra 2,0 m giảm liều nhiều nhất.']), lines(3))}
<h3><i>6</i>Dạng 6 · Liều cả năm và khoảng cách tối thiểu ★★★</h3>${tag('9·2')}
${vd('Phần III', `Một nguồn gamma nhỏ cho suất liều ${uSv('160')} tại điểm cách nguồn 1,0 m. Một nhân viên làm việc 2 000 giờ mỗi năm gần nguồn. Coi nguồn là nguồn điểm; giới hạn liều nghề nghiệp là 20 mSv/năm. Nhân viên phải đứng cách nguồn tối thiểu bao nhiêu mét để không vượt giới hạn?`, 6)}
${tl('Phần III', `Một nguồn gamma nhỏ cho suất liều ${uSv('90')} tại điểm cách nguồn 1,0 m. Một nhân viên làm việc 1 500 giờ mỗi năm gần nguồn. Coi nguồn là nguồn điểm; giới hạn liều nghề nghiệp là 20 mSv/năm. Nhân viên phải đứng cách nguồn tối thiểu bao nhiêu mét? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(4) + p3())}
<h3><i>7</i>Bài tổng hợp: kỹ thuật viên chụp ảnh công nghiệp</h3>${tag('9·3')}
${tl('Phần II · gộp dạng 1–6', `Một nguồn gamma (${m('w_R=1')}) dùng chụp ảnh mối hàn cho suất liều ${uSv('120')} tại điểm cách nguồn 1,0 m. Coi nguồn là nguồn điểm; giới hạn liều nghề nghiệp 20 mSv/năm.`
  + p2(['Tại điểm cách nguồn 2,0 m, suất liều là 30 µSv/h.',
        'Đứng ở 2,0 m trong 20 phút, kỹ thuật viên nhận liều 600 µSv.',
        'Đứng ở 2,0 m trong 20 phút, nếu khối mô 60 kg nhận đều liều đó thì năng lượng mô hấp thụ là 0,60 mJ.',
        'Làm 2 000 giờ/năm ở 2,0 m sau tấm chì làm suất liều còn 43 % thì liều cả năm không vượt giới hạn.']), lines(8))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: A &nbsp;|&nbsp; D2: a) Sai · b) Đúng · c) Sai · d) Đúng &nbsp;|&nbsp; D3: 7,7 &nbsp;|&nbsp; D4: 14 &nbsp;|&nbsp; D5: a) Đúng · b) Đúng · c) Sai · d) Sai &nbsp;|&nbsp; D6: 2,6 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
