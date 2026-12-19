// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL11 Bài 12 · Giao thoa sóng (lesson 31).
// Nội dung theo content/lesson-samples/l11-giao-thoa-song/theory.src.html (bản khớp SGK KNTT 17/12) + scripts/data/bai-tap-mau/31.json (5 dạng).
// Hình dùng lại hinh-l11-bai12.mjs (hai loa, khay sóng, vân quanh AB, khe Young); hình chỉ nổi trong phần lý thuyết, không cạnh câu Kiểm tra nhanh.
// PhET wave-interference (hai màn hình: sóng nước, khe) + QR video khe Young với laser. Đáp số tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai12.mjs → out/ruot-tap-vl11-bai12-tomtat.pdf
import { hinhL11b12 as H } from './hinh-l11-bai12.mjs';

export const traTT = 'giao thoa, nguồn kết hợp 1·1 · cực đại, cực tiểu 1·2 · trên đoạn AB 2·1 · khe Young 2·2 · bẫy 3·1 · bài toán mẫu 3·2 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const L = m('\\lambda'), d21 = m('d_2-d_1');
  const um = (s) => nw(`${m(s)} ${m('\\mu\\mathrm m')}`);
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (Câu 2, 3, 4, rồi Câu 1 ở mục bẫy), đánh số theo thứ tự xuất hiện; không in đáp án
  const ktn = ktnTu({
    1: { de: `Hai nguồn cùng pha, bước sóng ${nw(m('\\lambda=2\\ \\mathrm{cm}'))}. Điểm M có ${nw(m('MA=d_1=12\\ \\mathrm{cm}'))}, ${nw(m('MB=d_2=15\\ \\mathrm{cm}'))}. M là`, ops: ['cực đại.', 'cực tiểu.', 'không phải cực đại cũng không phải cực tiểu.', 'không xác định được.'], doc: true },
    2: { de: `Hai nguồn cùng pha, ${nw(m('\\lambda=2\\ \\mathrm{cm}'))}, ${nw(m('AB=9\\ \\mathrm{cm}'))}. Số điểm cực đại trên đoạn AB là`, ops: ['8.', '9.', '10.', '4.'] },
    3: { de: `Khe Young có ${nw(m('a=1\\ \\mathrm{mm}'))}, ${nw(m('D=2\\ \\mathrm m'))}, ${um('\\lambda=0{,}5')} (khoảng vân ${nw(m('i=1\\ \\mathrm{mm}'))}). Điểm trên màn cách vân trung tâm ${nw('2,5 mm')} là`, ops: ['vân sáng bậc 2.', 'vân sáng bậc 3.', 'vân tối.', 'vân trung tâm.'] },
    4: { de: 'Một điểm M đang là cực tiểu giao thoa (đứng yên). Tắt một trong hai nguồn thì M sẽ', ops: ['vẫn đứng yên.', 'dao động với biên độ của một sóng.', 'dao động với biên độ gấp đôi.', 'dao động yếu, biên độ nhỏ hơn của một sóng.'], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, giao thoa và nguồn kết hợp, cực đại – cực tiểu -->
<section class="page">
${head('BÀI 12 · GIAO THOA SÓNG', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Giải thích vì sao đi dọc hội trường, tiếng nhạc lúc to lúc nhỏ</div>
<div style="margin:.3mm 0"><span class="ck"></span>Xét một điểm là cực đại hay cực tiểu từ hiệu đường đi</div>
<div style="margin:.3mm 0"><span class="ck"></span>Đếm cực đại, cực tiểu trên đoạn nối hai nguồn; tính khoảng vân khe Young</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Hai loa hai bên sân khấu cùng phát một âm. Tại một điểm nào đó, hai sóng âm gặp nhau. Điều gì có thể xảy ra?</p>
<div class="opt"><span class="b">A</span><span>Mọi điểm đều to hơn một loa, vì có hai loa</span></div>
<div class="opt"><span class="b">B</span><span>Có chỗ to hơn, có chỗ gần như im, cố định xen kẽ</span></div>
<div class="opt"><span class="b">C</span><span>Mọi điểm nghe y hệt một loa</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.haiLoa('Hai loa cùng phát một âm; người nghe đi dọc hàng ghế đầu.').replace('>em đi<', '>đi dọc<')}</div>
<h3><i>3</i>Giao thoa và hai nguồn kết hợp</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Giao thoa:</b> hai sóng gặp nhau, tạo ra các điểm dao động mạnh và yếu <b>cố định</b>. <b>Vân giao thoa:</b> đường các điểm mạnh, đường các điểm yếu, xen kẽ.</li>
</ul><ul>
<li><b>Hai nguồn kết hợp</b> (Phương – Tần – Pha): cùng phương dao động, cùng tần số, lệch pha không đổi. Thiếu một trong ba, vân nhoè đi hoặc không thấy. Ví dụ: hai loa nối cùng một máy phát âm.</li>
</ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Thí nghiệm khay sóng:</b> gắn hai mũi nhọn vào cùng một cần rung, cho chạm mặt nước, bật rung. Sau đó nhấc một mũi lên.</li>
</ul><ul>
<li><b>Quan sát:</b> hiện ra các đường cong sáng tối xen kẽ, đứng yên. Nhấc một mũi thì các đường biến mất, chỉ còn sóng tròn.</li>
</ul><ul>
<li><b>Rút ra:</b> chỉ có vân giao thoa khi hai nguồn kết hợp cùng hoạt động.</li>
</ul></div>${H.khay('Gợn tròn từ hai mũi nhọn A, B: nét liền là đỉnh sóng, nét đứt là hõm.')}</div>
<h3><i>4</i>Cực đại và cực tiểu (hai nguồn cùng pha)</h3>${tag('1·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Điểm M cách hai nguồn A, B lần lượt ${m('d_1')} và ${m('d_2')}. Hiệu ${d21} gọi là <b>hiệu đường đi</b>.</li>
</ul><ul>
<li>Sóng đi xa hơn ${m('k\\lambda')} thì tới M trễ đúng ${m('k')} chu kì, nên vẫn <b>cùng pha</b> với sóng kia: biên độ lớn nhất ${m('2A')}.</li>
</ul><ul>
<li>Xa hơn ${m('(k+\\tfrac12)\\lambda')} thì trễ thêm nửa chu kì, nên <b>ngược pha</b>: biên độ ${m('0')}, điểm đứng yên.</li>
</ul><ul>
<li>${m('A')}: biên độ mỗi sóng tới M (coi hai biên độ bằng nhau).</li>
</ul></div>
<div class="fx"><div class="ten">Điều kiện cực đại, cực tiểu (hai nguồn cùng pha)</div>
<div class="fxl">Cực đại: ${m('d_2-d_1=k\\lambda')} &nbsp;&nbsp;·&nbsp;&nbsp; Cực tiểu: ${m('d_2-d_1=\\left(k+\\tfrac12\\right)\\lambda')}</div>
<ul class="dn"><li><span class="ky">${m('d_1,\\,d_2')}</span><span>khoảng cách từ M tới hai nguồn (m)</span></li><li><span class="ky">${L}</span><span>bước sóng (m)</span></li><li><span class="ky">${m('k')}</span><span>số nguyên, ${m('k=0,\\pm1,\\pm2,\\dots')}</span></li></ul></div>
<div class="vd"><b>Mẹo</b> (chỉ khi hai nguồn cùng pha): tính ${m('\\tfrac{d_2-d_1}{\\lambda}')}; số nguyên → cực đại, nguyên cộng ½ → cực tiểu.</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: trên đoạn AB, khe Young -->
<section class="page">
${head('ĐẾM CỰC ĐẠI, CỰC TIỂU · KHE YOUNG')}
<h3><i>1</i>Trên đoạn nối hai nguồn AB</h3>${tag('2·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Hai cực đại (hoặc hai cực tiểu) liên tiếp cách nhau ${m('\\tfrac{\\lambda}{2}')}; một cực đại và một cực tiểu liền kề cách nhau ${m('\\tfrac{\\lambda}{4}')}.</li>
</ul><ul>
<li>Hai nguồn cùng pha: <b>trung điểm AB là cực đại</b> (${m('k=0')}).</li>
</ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Vì sao ${m('\\tfrac{\\lambda}{2}')}:</b> dịch M dọc AB một đoạn ${m('x')} thì ${m('d_1')} giảm ${m('x')}, ${m('d_2')} tăng ${m('x')}, hiệu đường đi đổi ${m('2x')}; đổi đủ ${L} khi ${m('x=\\tfrac{\\lambda}{2}')}.</li>
</ul><ul>
<li><b>Vì sao có bất đẳng thức:</b> M nằm giữa A và B nên ${m('|d_2-d_1|\\lt AB')}; thay ${m('d_2-d_1=k\\lambda')} rồi chia cho ${L}.</li>
</ul></div>${H.vanAB()}</div>
<div class="fx"><div class="ten">Số cực đại, cực tiểu trên đoạn AB (mở rộng; cùng pha, không lấy hai đầu A, B)</div>
<div class="fxl">Cực đại: ${m('-\\dfrac{AB}{\\lambda}\\lt k\\lt \\dfrac{AB}{\\lambda}')} &nbsp;&nbsp;·&nbsp;&nbsp; Cực tiểu: ${m('-\\dfrac{AB}{\\lambda}-\\dfrac12\\lt k\\lt \\dfrac{AB}{\\lambda}-\\dfrac12')}</div>
<div class="fxg">${m('k')} nguyên; số giá trị ${m('k')} thoả bất đẳng thức là số điểm cực đại (cực tiểu) trên AB.</div></div>
<div class="vd"><b>Ví dụ:</b> ${nw(m('AB=5\\ \\mathrm{cm}'))}, ${nw(m('\\lambda=2\\ \\mathrm{cm}'))} nên ${m('\\tfrac{AB}{\\lambda}=2{,}5')}. Cực đại: ${m('k=-2,\\dots,2')}, có 5 điểm. Cực tiểu: ${m('-3\\lt k\\lt 2')}, có 4 điểm.</div>
${ktn([2])}
<h3><i>2</i>Giao thoa ánh sáng: khe Young</h3>${tag('2·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Hai khe chiếu từ cùng một nguồn sáng nên là hai nguồn kết hợp cùng pha. <b>Vân sáng</b> là cực đại, <b>vân tối</b> là cực tiểu.</li>
</ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Khoảng vân ${m('i')}:</b> khoảng cách hai vân sáng liền kề; vân sáng, vân tối liền kề cách ${m('\\tfrac{i}{2}')}.</li>
</ul><ul>
<li>${m('x')} đo từ vân sáng trung tâm (${m('k=0')}); vân sáng thứ ${m('|k|')} là vân sáng bậc ${m('|k|')}.</li>
</ul><ul>
<li><b>Thí nghiệm:</b> chiếu laser đỏ qua hai khe hẹp cách nhau ${nw(m('a=0{,}2\\ \\mathrm{mm}'))} lên màn cách ${nw('2 m')}; không rọi laser vào mắt. Trên màn có các vạch sáng, tối xen kẽ, cách đều, cỡ vài mm: ánh sáng có tính chất sóng.</li>
</ul></div>${H.young()}</div>
<div class="fx"><div class="ten">Khe Young: khoảng vân và vị trí vân</div>
<div class="fxl">${m('i=\\dfrac{\\lambda D}{a}')} &nbsp;&nbsp;·&nbsp;&nbsp; vân sáng: ${m('x_s=k\\,i')} &nbsp;&nbsp;·&nbsp;&nbsp; vân tối: ${m('x_t=\\left(k+\\tfrac12\\right)i')}</div>
<ul class="dn"><li><span class="ky">${m('i')}</span><span>khoảng vân (m)</span></li><li><span class="ky">${m('D')}</span><span>khoảng cách từ hai khe đến màn (m)</span></li><li><span class="ky">${m('a')}</span><span>khoảng cách hai khe (m)</span></li></ul></div>
<div class="tt-ly"><ul>
<li><b>Mở rộng (ngoài SGK) · vân trùng hai bức xạ:</b> hai vân sáng trùng nhau khi ${m('k_1\\lambda_1=k_2\\lambda_2')}, tức ${m('\\tfrac{k_1}{k_2}=\\tfrac{\\lambda_2}{\\lambda_1}=\\tfrac{p}{q}')} (tối giản). Vân trùng gần vân trung tâm nhất cách nó ${m('i_{\\mathrm{tr}}=p\\,i_1=q\\,i_2')}.</li>
</ul></div>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: bẫy, bài toán mẫu, đời sống -->
<section class="page">
${head('BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy hay gặp</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Cực tiểu là chỗ không có sóng tới.”</b> Cả hai sóng đều tới, nhưng ngược pha nên triệt tiêu nhau.</span></div>
<div class="trap"><span><b>Nhìn hiệu đường đi rồi kết luận ngay.</b> Phải chia ${d21} cho ${L} trước, rồi mới xét nguyên hay nguyên cộng ½.</span></div>
<div class="trap"><span><b>Đếm trên AB quên ${m('k=0')} hoặc lấy cả hai đầu A, B.</b> Bất đẳng thức là dấu “<”, trung điểm (${m('k=0')}) là một cực đại.</span></div></div>
<div class="tt-ly"><ul>
<li><b>Thí nghiệm bịt một loa:</b> nối hai loa vào cùng một máy phát âm, đứng ở điểm nghe “nhỏ xíu”, rồi bịt kín một loa. Tiếng to lên ngay dù chỉ còn một loa: lúc trước hai sóng triệt tiêu, bớt một sóng thì hết triệt tiêu.</li>
</ul></div>
${ktn([4])}
<h3><i>2</i>Bài toán mẫu: hai nguồn trên mặt nước</h3>${tag('3·2')}
<div class="tt-ly"><p style="margin-top:0">Trên mặt nước có hai nguồn A, B dao động cùng pha, cùng tần số ${nw(m('f=20\\ \\mathrm{Hz}'))}, ${nw(m('AB=10\\ \\mathrm{cm}'))}. Tốc độ truyền sóng là ${nw('30 cm/s')}. a) Điểm M cách A ${nw('12 cm')}, cách B ${nw('15 cm')}. M là cực đại hay cực tiểu? b) Trên đoạn AB có bao nhiêu điểm cực đại, bao nhiêu điểm cực tiểu?</p>
<ul><li>${m('\\lambda=\\tfrac{v}{f}=\\tfrac{30}{20}=1{,}5\\ \\mathrm{cm}')}.</li></ul>
<ul><li>a) ${m('\\tfrac{d_2-d_1}{\\lambda}=\\tfrac{15-12}{1{,}5}=2')}, số nguyên: M là cực đại (${m('k=2')}).</li></ul>
<ul><li>b) ${m('\\tfrac{AB}{\\lambda}\\approx6{,}67')}. Cực đại: ${m('-6{,}67\\lt k\\lt6{,}67')}, ${m('k=-6,\\dots,6')}: <b>13 điểm</b>. Cực tiểu: ${m('-7{,}17\\lt k\\lt6{,}17')}, ${m('k=-7,\\dots,6')}: <b>14 điểm</b>.</li></ul>
</div>
<h3><i>3</i>Giao thoa trong đời sống</h3>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Tai nghe chống ồn:</b> phát sóng ngược pha với tiếng ồn để triệt tiêu. <b>Điểm “chết” âm thanh</b> trong hội trường, phòng karaoke: chỗ hai loa triệt tiêu nhau.</li>
</ul><ul>
<li><b>Màng xà phòng, vết dầu loang</b> có màu sặc sỡ nhờ giao thoa ánh sáng. <b>Đo bước sóng ánh sáng:</b> đo ${m('i')}, ${m('a')}, ${m('D')} rồi tính ${m('\\lambda=\\tfrac{ia}{D}')}.</li>
</ul></div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Giao thoa là gì? Hai nguồn kết hợp cần những điều kiện nào?', 4)}
${cot('<b>2.</b> Viết điều kiện cực đại, cực tiểu (hai nguồn cùng pha). Biên độ tại mỗi loại điểm?', 4)}
${cot('<b>3.</b> Trên AB, hai cực đại liên tiếp cách nhau bao nhiêu? Trung điểm AB là gì? Viết công thức đếm cực đại, cực tiểu.', 5)}
${cot('<b>4.</b> Khe Young: công thức khoảng vân, vị trí vân sáng, vân tối, kèm đơn vị.', 4)}
${cot('<b>5.</b> Vì sao điểm cực tiểu đứng yên? Tắt một nguồn thì điểm đó dao động thế nào?', 3)}
${cot('<b>6.</b> Bài hai nguồn cùng pha: xét một điểm và đếm trên AB, tính gì trước?', 3)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, PhET + video khe Young -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
${thuThach([
    ['★', `Thí nghiệm giao thoa sóng nước: tốc độ truyền sóng ${nw('1,5 m/s')}, cần rung có tần số ${nw('40 Hz')}. Hai điểm cực đại cạnh nhau trên đoạn ${m('S_1S_2')} cách nhau bao nhiêu xentimét?`, 2],
    ['★★', `Chiếu laser qua hai khe cách nhau ${nw('0,2 mm')}, màn cách hai khe ${nw('2 m')}. Đo được ${nw('11 vân sáng')} liên tiếp trải trên ${nw('6,5 cm')}. Tính bước sóng của laser theo ${m('\\mu\\mathrm m')}.`, 3],
    ['★★★', 'Hai nguồn trên mặt nước dao động <b>ngược pha</b>. Trung điểm của AB là cực đại hay cực tiểu? Viết lại điều kiện cực đại theo hiệu đường đi cho trường hợp này.', 4],
  ])}
<h3><i>3</i>Mô phỏng PhET · video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['wave-interference', 'Giao thoa sóng', '<div class="nd2">Tăng tần số: số cực đại giữa hai nguồn tăng hay giảm?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    ['https://www.youtube.com/watch?v=nuaHY5lj2AA', 'Khe Young với laser', '<div class="nd2">Các vân sáng, tối có cách đều nhau không?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 1)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Xét điểm là cực đại hay cực tiểu ★</h3>${tag('7·1')}
${vd('Phần I', `Trên mặt nước có hai nguồn A, B dao động cùng pha, cùng tần số ${nw('25 Hz')}, ${nw('AB = 20 cm')}. Tốc độ truyền sóng là ${nw('50 cm/s')}. Điểm M cách A ${nw('16 cm')}, cách B ${nw('21 cm')}; điểm N cách A ${nw('18 cm')}, cách B ${nw('24 cm')}. Kết luận nào sau đây <b>đúng</b>?`
  + p1(['M và N đều là cực đại.', 'M là cực tiểu, N là cực đại.', 'M là cực đại, N là cực tiểu.', 'M và N đều là cực tiểu.'], true), 3)}
${tl('Phần III', `Hai nguồn A, B trên mặt nước dao động cùng pha, tần số ${nw('20 Hz')}; tốc độ truyền sóng ${nw('60 cm/s')}. Điểm M cách A ${nw('11 cm')}, cách B ${nw('20 cm')} dao động với biên độ cực đại. M thuộc dãy cực đại bậc mấy?`, lines(2) + p3())}
<h3><i>2</i>Dạng 2 · Đếm số cực đại, cực tiểu trên đoạn AB ★★</h3>${tag('7·2')}
${vd('Phần III', `Trên mặt nước có hai nguồn kết hợp A, B dao động cùng pha, tần số ${nw('20 Hz')}, cách nhau ${nw('12 cm')}. Tốc độ truyền sóng là ${nw('40 cm/s')}. Trên đoạn thẳng AB có bao nhiêu điểm đứng yên (cực tiểu)?`, 4)}
${tl('Phần I', `Hai nguồn A, B cùng pha, tần số ${nw('40 Hz')}, ${nw('AB = 16 cm')}; tốc độ truyền sóng ${nw('1,2 m/s')}. Số điểm cực tiểu trên đoạn AB là`
  + p1(['10.', '11.', '12.', '5.']), chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Biết số dãy cực đại, tìm bước sóng và tốc độ ★★</h3>${tag('8·1')}
${vd('Phần III', `Trên mặt nước có hai nguồn A, B dao động cùng pha, cùng tần số ${nw('10 Hz')}, ${nw('AB = 24 cm')}. Điểm M cách A ${nw('14 cm')}, cách B ${nw('26 cm')} dao động với biên độ cực đại. Giữa M và đường trung trực của AB còn có 3 dãy cực đại khác (không kể đường trung trực). Tốc độ truyền sóng bằng bao nhiêu cm/s?`, 5)}
${tl('Phần III', `Hai nguồn A, B cùng pha, tần số ${nw('20 Hz')}. Điểm M cách A ${nw('10 cm')}, cách B ${nw('19 cm')} là cực đại; giữa M và đường trung trực của AB còn 2 dãy cực đại khác (không kể đường trung trực). Tốc độ truyền sóng bằng bao nhiêu cm/s?`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Khe Young: khoảng vân, bước sóng, loại vân ★★</h3>${tag('8·2')}
${vd('Phần II', `Trong thí nghiệm Young về giao thoa ánh sáng đơn sắc, hai khe cách nhau ${nw('0,8 mm')}, màn cách hai khe ${nw('1,6 m')}. Khoảng cách giữa 7 vân sáng liên tiếp đo được là ${nw('6,0 mm')}. Điểm M và N ở cùng một phía vân trung tâm, cách vân trung tâm lần lượt ${nw('4,5 mm')} và ${nw('7,0 mm')}.`
  + p2([`Khoảng vân bằng ${nw('1,0 mm')}.`,
        `Bước sóng của ánh sáng bằng ${um('0{,}60')}.`,
        'M là vân sáng bậc 4.',
        'Trên đoạn MN có 3 vân sáng.']), 5)}
${tl('Phần III', `Thí nghiệm Young: hai khe cách nhau ${nw('1 mm')}, màn cách hai khe ${nw('2 m')}. Khoảng cách giữa 9 vân sáng liên tiếp là ${nw('9,6 mm')}. Bước sóng của ánh sáng bằng bao nhiêu ${m('\\mu\\mathrm m')}? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(3) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Khe Young hai bức xạ: vân trùng (mở rộng) ★★★</h3>${tag('9·1')}
${vd('Phần III', `Trong thí nghiệm Young, hai khe cách nhau ${nw('1,2 mm')}, màn cách hai khe ${nw('2 m')}. Chiếu đồng thời hai bức xạ đơn sắc ${um('\\lambda_1=0{,}60')} và ${um('\\lambda_2=0{,}45')}. Khoảng cách từ vân trung tâm đến vân sáng gần nhất cùng màu với vân trung tâm bằng bao nhiêu milimét?`, 5)}
${tl('Phần I', `Thí nghiệm Young: ${nw(m('a=0{,}8\\ \\mathrm{mm}'))}, ${nw(m('D=1{,}2\\ \\mathrm m'))}; chiếu đồng thời ${um('\\lambda_1=0{,}64')} và ${um('\\lambda_2=0{,}48')}. Khoảng cách từ vân trung tâm đến vân sáng gần nhất cùng màu với nó là`
  + p1(['0,96 mm.', '1,44 mm.', '2,88 mm.', '5,76 mm.']), chon())}
<h3><i>6</i>Bài tổng hợp: hai nguồn trên mặt nước</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–3', `Trên mặt nước có hai nguồn A, B dao động cùng pha, tần số ${nw('25 Hz')}, ${nw('AB = 14 cm')}. Tốc độ truyền sóng là ${nw('75 cm/s')}. Điểm M cách A ${nw('10 cm')}, cách B ${nw('16 cm')}.`
  + p2([`Bước sóng bằng ${nw('3 cm')}.`,
        'M là điểm cực đại bậc 2.',
        'Trên đoạn AB có 10 điểm cực đại.',
        'Giữa M và đường trung trực của AB có đúng một dãy cực đại khác.']), lines(5))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 3 &nbsp;|&nbsp; D2: A &nbsp;|&nbsp; D3: 60 &nbsp;|&nbsp; D4: 0,60 &nbsp;|&nbsp; D5: C &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};
