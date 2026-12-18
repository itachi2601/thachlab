// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL10 Bài 1 · Làm quen với Vật lí (lesson 46).
// Nội dung theo content/lesson-samples/l10-lam-quen-voi-vat-li/theory.src.html (bản khớp SGK KNTT 17/12) + scripts/data/bai-tap-mau/46.json (3 dạng).
// Bài mở đầu, không có PhET → QR trỏ hai video thí nghiệm của bài (giọt mực nóng/lạnh trên YouTube, sách và giấy rơi dựng lại).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai1.mjs → out/ruot-tap-vl10-bai1-tomtat.pdf
import { hinhL10b1 as H } from './hinh-l10-bai1.mjs';

export const traTT = 'đối tượng 1·1 · giọt mực 1·2 · vai trò 2·1 · phương pháp 2·2 · năm bước 2·3 · sách–giấy 3·1 · bẫy 3·2 · bài mẫu 3·3 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const pm = (x) => nw(m(`\\pm ${x}`));
  const tbl3 = (hang, dau = 'Cốc') => `<table class="gon" style="text-align:center"><tr><th style="text-align:left;width:26mm">${dau}</th><th>Lần 1</th><th>Lần 2</th><th>Lần 3</th></tr>${hang.map(([n, a, b, c]) => `<tr><td style="text-align:left">${n}</td><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>`;
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (Câu 1–7), không in đáp án
  const ktn = ktnTu({
    1: { de: 'Cặp nào phân loại đúng?', ops: ['Phân tử nước: vi mô; chiếc ấm nước: vĩ mô', 'Hạt cát: vi mô, vì rất nhỏ', 'Vũ trụ: ngoài phạm vi vật lí, vì quá lớn', 'Nguyên tử: vĩ mô, vì cũng là vật chất'], doc: true },
    2: { de: 'Câu nào nói đúng vai trò của vật lí?', ops: ['Vật lí chỉ phục vụ kĩ thuật, không liên quan tới hoá học, sinh học', 'Ứng dụng của vật lí luôn có lợi, không thể gây hại', 'Công nghệ phát triển độc lập, không cần thành tựu vật lí', 'Vật lí là cơ sở của khoa học tự nhiên và của công nghệ'], doc: true },
    3: { de: 'Lan thấy quyển sách rơi nhanh hơn tờ giấy và nói: “Chắc do không khí cản tờ giấy nhiều hơn.” Câu nói này thuộc bước nào?', ops: ['Quan sát, suy luận', 'Hình thành giả thuyết', 'Kiểm tra giả thuyết', 'Rút ra kết luận'] },
    4: { de: `Mô hình dự đoán robot chạy hết ${nw('30 s')}, robot thật chạy ${nw('33 s')}. Kết luận hợp lí nhất?`, ops: ['Robot hỏng nên phải bỏ kết quả đo', 'Mô hình sai hoàn toàn nên bỏ phép tính', 'Phép đo sai vì mô hình đã tính chắc chắn', 'Mô hình thiếu yếu tố; sửa rồi đo lại'], doc: true },
    5: { de: 'Nhóm giả thuyết: gắn thêm quả nặng thì xe đồ chơi chạy nhanh hơn. Đo xong, xe nặng hơn lại chậm hơn. Điều nào đúng?', ops: ['Giả thuyết bị bác bỏ; nhóm nên đặt giả thuyết mới', 'Thí nghiệm hỏng, làm lại tới khi xe nặng chạy nhanh hơn', 'Giả thuyết vẫn đúng, chỉ cần ghi số liệu theo dự đoán', 'Không rút ra được gì, vì giả thuyết sai'], doc: true },
    6: { de: `Theo bảng thí nghiệm rơi: sách ${nw('38 · 38 · 39')} khung hình, giấy vo ${nw('41 · 41 · 41')} khung hình, sai số mỗi lần đếm ${pm('1')} khung hình. Câu nào đúng?`, ops: [`Lần đo 39 là đo hỏng, vì khác hai lần còn lại`, 'Giấy vo rơi chậm hơn thật, vì chênh vượt sai số', 'Hai vật rơi như nhau, vì cùng chỉ chênh vài khung hình', 'Không so sánh được, vì chỉ đo 3 lần'], doc: true },
    7: { de: 'Cùng ly nước đá ấy, đặt trong phòng điều hoà rất khô thì hầu như không đọng giọt. Kết quả này ủng hộ giả thuyết nào?', ops: ['“Nước thấm qua thành ly”, vì phòng khô thì thấm kém hơn', 'Cả hai giả thuyết như nhau', '“Hơi nước ngưng tụ”: phòng khô ít hơi nước nên ít giọt', 'Không giả thuyết nào, vì độ khô của phòng không liên quan'], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, đối tượng nghiên cứu, thí nghiệm giọt mực -->
<section class="page">
${head('BÀI 1 · LÀM QUEN VỚI VẬT LÍ', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu <b>đối tượng</b> nghiên cứu của vật lí; phân biệt cấp độ <b>vi mô</b> và <b>vĩ mô</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Kể được <b>mục tiêu</b> môn Vật lí và <b>vai trò</b> của vật lí với khoa học, công nghệ, đời sống</div>
<div style="margin:.3mm 0"><span class="ck"></span>Phân biệt phương pháp <b>thực nghiệm</b> và phương pháp <b>mô hình</b>; nhớ quy trình <b>5 bước</b></div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 38mm"><div>
<p style="margin:0 0 1mm">Ấm nước sắp sôi: nắp ấm rung, hơi phun ra từ vòi; bên trong, phân tử nước chuyển động ngày càng nhanh. Phần nào thuộc phạm vi nghiên cứu của vật lí?</p>
<div class="opt"><span class="b">A</span><span>Chỉ nắp ấm rung, vì ta nhìn thấy nó</span></div>
<div class="opt"><span class="b">B</span><span>Chỉ chuyển động của phân tử, vì đó mới là gốc</span></div>
<div class="opt"><span class="b">C</span><span>Cả hai, và mối liên hệ giữa chúng</span></div>
<div class="opt"><span class="b">D</span><span>Không phần nào, đây là việc của hoá học</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.amNuoc('Ấm nước trên bếp sắp sôi.')}</div>
<h3><i>3</i>Vật lí nghiên cứu gì</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Vật lí nghiên cứu <b>vận động của vật chất và năng lượng</b> ở mọi cấp độ: cơ, nhiệt, điện từ, quang, âm, nguyên tử và hạt nhân…</li>
</ul><ul>
<li><b>Vi mô:</b> mắt thường không thấy (nguyên tử, phân tử). <b>Vĩ mô:</b> mắt thường thấy được (Trái Đất, vũ trụ).</li>
</ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div>${tag('1·2')}<ul style="margin-top:0">
<li><b>Thí nghiệm:</b> nhỏ một giọt mực vào cốc nước lạnh và cốc nước nóng khoảng ${nw(m('60\\,^\\circ\\mathrm C'))}, không khuấy. Mực loang nhanh hơn hẳn ở cốc nóng.</li>
<li><b>Rút ra:</b> mực loang là hiện tượng vĩ mô; nguyên nhân là phân tử nước (vi mô): nước càng nóng, phân tử chuyển động càng nhanh.</li>
</ul></div>${H.giotMuc('Hai cốc, nhìn cùng một lúc sau khi nhỏ mực.')}</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: mục tiêu môn học, vai trò, hai phương pháp, quy trình 5 bước -->
<section class="page">
${head('MỤC TIÊU · VAI TRÒ · PHƯƠNG PHÁP NGHIÊN CỨU')}
<h3><i>1</i>Mục tiêu môn Vật lí và vai trò của vật lí</h3>${tag('2·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Mục tiêu:</b> nắm kiến thức, kĩ năng cơ bản; vận dụng vào học tập, đời sống; hiểu sở trường để định hướng nghề nghiệp.</li>
</ul><ul>
<li>Vật lí là <b>cơ sở của khoa học tự nhiên</b> và <b>của công nghệ</b> (máy hơi nước, máy phát điện, vi mạch).</li>
</ul><ul>
<li><b>Năm lĩnh vực:</b> thông tin liên lạc (internet, cáp quang) · y tế (X-quang, MRI, siêu âm) · công nghiệp (tự động hoá, robot) · nông nghiệp (đèn LED trồng cây) · nghiên cứu (kính hiển vi điện tử).</li>
</ul><ul>
<li>Dùng sai mục đích, ứng dụng vật lí cũng <b>gây hại</b>: khí thải ô nhiễm, bom nguyên tử.</li>
</ul></div>
<h3><i>2</i>Hai phương pháp nghiên cứu</h3>${tag('2·2')}
<table class="gon"><tr><th style="width:24mm"></th><th>Phương pháp thực nghiệm</th><th>Phương pháp mô hình</th></tr>
<tr><td><b>Làm gì</b></td><td>Làm thí nghiệm để phát hiện, kiểm tra dự đoán</td><td>Dùng mô hình thay vật thật để giải thích, dự đoán</td></tr>
<tr><td><b>Kết quả</b></td><td>Ủng hộ, bổ sung hoặc bác bỏ giả thuyết</td><td>Phải được thí nghiệm kiểm tra; không khớp thì điều chỉnh</td></tr></table>
<div class="tt-ly"><ul>
<li><b>Ba loại mô hình:</b> vật chất (quả địa cầu) · lí thuyết (chất điểm, tia sáng) · toán học (công thức, đồ thị, như ${m('d=v\\,t')}).</li>
</ul><ul>
<li><b>Ví dụ:</b> đo thời gian rơi của sách bằng video: thực nghiệm; tính trước ${m('t=\\sqrt{2h/g}')}: mô hình. Hai phương pháp bổ sung nhau.</li>
</ul></div>
<h3><i>3</i>Quy trình nghiên cứu: 5 bước</h3>${tag('2·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 36mm"><div><ul style="margin-top:0">
<li><b>Thấy</b> (quan sát, suy luận) → <b>Hỏi</b> (đề xuất vấn đề) → <b>Đoán</b> (hình thành giả thuyết) → <b>Thử</b> (kiểm tra giả thuyết) → <b>Chốt</b> (rút ra kết luận).</li>
<li><b>Giả thuyết</b> là lời đoán nguyên nhân, chưa kiểm tra; suy luận ở bước Thấy chỉ dẫn tới câu hỏi.</li>
<li>Kiểm tra không khớp: điều chỉnh hoặc bác bỏ giả thuyết, rồi thử lại.</li>
</ul></div>${H.nam('Năm bước nghiên cứu; có đường quay lại.')}</div>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: thí nghiệm sách và giấy rơi, ba cái bẫy, bài toán mẫu -->
<section class="page">
${head('SÁCH VÀ GIẤY RƠI · BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Thí nghiệm: sách và giấy rơi</h3>${tag('3·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 38mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> thả cùng lúc từ ${nw('2 m')}: sách với giấy phẳng; giấy đặt trên sách; giấy vo tròn cùng sách. Quay video ${nw('60 hình/giây')}, đếm khung hình tới lúc chạm sàn (sách ${nw('38 · 38 · 39')}, giấy vo ${nw('41 · 41 · 41')}).</li>
<li><b>Quan sát:</b> giấy phẳng rơi chậm hẳn; giấy trên sách rơi cùng sách; giấy vo chậm hơn sách một chút.</li>
<li><b>Rút ra:</b> giấy phẳng chậm vì <b>không khí cản</b>, không vì nhẹ. Giả thuyết của Lan được ủng hộ; giả thuyết “vật nặng rơi nhanh hơn” bị bác bỏ.</li>
</ul></div>${H.roi('Thả cùng lúc từ cùng độ cao (minh hoạ).')}</div>
<h3><i>2</i>Ba cái bẫy hay sập</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Đã có mô hình tính trước thì khỏi cần đo.”</b> Mô hình dự đoán robot chạy ${nw('30 s')}, đo được ${nw('33 s')}: tìm yếu tố bị bỏ sót, không bỏ bên nào.</span></div>
<div class="trap"><span><b>“Giả thuyết bị bác bỏ là thí nghiệm thất bại.”</b> Bác bỏ cũng là kết quả: loại một hướng sai, dẫn tới giả thuyết tốt hơn.</span></div>
<div class="trap"><span><b>“Hai số khác nhau là khác thật.”</b> Chênh lệch không vượt sai số thì chưa kết luận được; vượt sai số mới là khác thật.</span></div></div>
${ktn([6])}
<h3><i>3</i>Bài toán mẫu: ly nước đá</h3>${tag('3·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 30mm"><div>
<p style="margin-top:0">Ly nước đá để ngoài trời nóng; vài phút sau, mặt ngoài ly đọng đầy giọt nước. Minh nói: “Nước từ trong ly thấm qua thành ra ngoài.” Vận dụng quy trình nghiên cứu.</p>
<ul style="margin-top:0">
<li><b>Vấn đề:</b> giọt nước ở mặt ngoài ly từ đâu ra?</li>
</ul><ul>
<li><b>Giả thuyết:</b> G1 nước trong ly thấm qua thành (của Minh); G2 hơi nước trong không khí gặp thành lạnh thì ngưng tụ.</li>
</ul><ul>
<li><b>Kiểm tra:</b> nhuộm nước trong ly bằng mực; nếu G1 đúng, giọt ngoài ly phải có màu. Ướp lạnh một ly rỗng rồi mang ra; nếu G2 đúng, ly vẫn đọng giọt.</li>
</ul><ul>
<li><b>Kết quả:</b> giọt ngoài ly không màu; ly rỗng vẫn đọng giọt. <b>Kết luận:</b> G1 bị bác bỏ, G2 được ủng hộ.</li>
</ul></div>${H.lyNuoc('')}</div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Vật lí nghiên cứu gì? Vi mô và vĩ mô khác nhau thế nào?', 4)}
${cot('<b>2.</b> Mục tiêu của môn Vật lí là gì? Vật lí có vai trò gì với khoa học, công nghệ và đời sống?', 5)}
${cot('<b>3.</b> Hai phương pháp nghiên cứu là gì, quan hệ với nhau thế nào?', 3)}
${cot('<b>4.</b> Năm bước của quy trình nghiên cứu (chữ Đoán là bước nào)? Kiểm tra không khớp thì làm gì?', 4)}
${cot('<b>5.</b> Vì sao giả thuyết bị bác bỏ vẫn có giá trị?', 3)}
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
<div class="fig-side" style="grid-template-columns:1fr 38mm"><div>${thuThach([
    ['★', 'Xếp vào vi mô hay vĩ mô: nguyên tử, ngôi sao, quả bóng, phân tử oxi.', 2],
    ['★★', `Robot hút bụi chạy một vòng dọc bốn cạnh phòng (hình bên), đường dài ${nw('9 m')}. Mô hình coi robot chạy đều ${nw('0,25 m/s')}; đo thật hết ${nw('39 s')}. Mô hình bỏ sót thời gian rẽ ở bốn góc. Mỗi góc robot mất thêm bao nhiêu giây?`, 3],
    ['★★★', 'Nêu cách kiểm tra giả thuyết “xe đạp bơm lốp căng thì thả trôi đi xa hơn lốp non”: điều cần giữ nguyên, điều thay đổi, dự đoán, và cách so kết quả với sai số.', 5],
  ])}</div>${H.robotPhong('Robot xuất phát ở R, chạy một vòng dọc bốn cạnh phòng.')}</div>
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['https://youtu.be/50YUhXAaSqA', 'Giọt mực trong nước nóng và lạnh', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-lam-quen-02-20261127.mp4', 'Sách và giấy rơi', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Phân loại vi mô – vĩ mô và lĩnh vực ứng dụng ★</h3>${tag('7·1')}
${vd('Phần II', `Bốn đối tượng: (1) nguyên tử đồng trong dây điện; (2) máy tính bảng; (3) Mặt Trăng; (4) phân tử nước trong cốc. Hai ứng dụng: (I) máy siêu âm khám thai; (II) đèn LED chiếu sáng cho rau trong nhà kính.`
  + p2(['Đối tượng (1) và (4) thuộc cấp độ vi mô.',
        'Mặt Trăng quá lớn nên nằm ngoài phạm vi nghiên cứu của vật lí.',
        'Ứng dụng (I) thuộc lĩnh vực y tế.',
        'Ứng dụng (II) thuộc lĩnh vực công nghiệp.']), 2)}
${tl('Phần I', 'Ứng dụng nào sau đây của vật lí thuộc lĩnh vực nông nghiệp?'
  + p1(['máy chụp cộng hưởng từ.', 'cáp quang truyền internet.', 'đèn LED trồng rau nhà kính.', 'robot hàn trong nhà máy.'], true), chon())}
<h3><i>2</i>Dạng 2 · So kết quả tính theo mô hình với số đo ★★</h3>${tag('7·2')}
${vd('Phần II', `Nam và Hà muốn biết xe đồ chơi chạy hết đường dài ${nw('2,4 m')} mất bao lâu. Nam coi xe chạy đều với tốc độ ${nw('0,30 m/s')} và tính ${m('t=s/v')}. Hà bấm đồng hồ ba lần: ${nw('8,6 s')}; ${nw('8,7 s')}; ${nw('8,5 s')}; sai số mỗi lần đo ${pm('0{,}2\\ \\mathrm s')}.`
  + p2(['Cách làm của Nam là phương pháp thực nghiệm.',
        `Thời gian trung bình Hà đo được là ${nw('8,6 s')}.`,
        'Độ lệch giữa hai kết quả nhỏ hơn sai số.',
        'Nhóm nên đoán yếu tố bị bỏ sót rồi đo kiểm tra.']), 2)}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
${tl('Phần III', `Xe đồ chơi chạy hết đường dài ${nw('3,6 m')}. Mô hình coi xe chạy đều với tốc độ ${nw('0,40 m/s')}. Đo bằng đồng hồ ba lần được ${nw('9,8 s')}; ${nw('10,1 s')}; ${nw('10,2 s')}. Thời gian trung bình đo được lớn hơn thời gian mô hình dự đoán bao nhiêu giây? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(3) + p3())}
<h3><i>3</i>Dạng 3 · Quy trình 5 bước: giả thuyết, số liệu, kết luận ★★★</h3>${tag('8·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Hoa thấy đá lạnh trong cốc kim loại tan nhanh hơn trong cốc xốp. Hoa hỏi: “Vì sao đá trong cốc kim loại tan nhanh hơn?” rồi nói: “Chắc do kim loại truyền nhiệt từ không khí vào đá nhanh hơn.” Hai cốc cùng dung tích, cùng lượng đá, đặt cùng chỗ; thời gian đá tan hết (phút), sai số mỗi lần đo ${pm('0{,}5')} phút:</div>${H.haiCoc('', 'kim loại', 'xốp')}</div>`
  + tbl3([['Kim loại', '14,2', '13,8', '14,0'], ['Xốp', '22,5', '23,1', '22,8']])
  + p2(['Câu hỏi “Vì sao…?” của Hoa là giả thuyết.',
        `Thời gian tan trung bình chênh nhau ${nw('8,8 phút')}.`,
        'Chênh lệch nhỏ hơn sai số, chưa kết luận được.',
        'Giả thuyết được ủng hộ trong điều kiện đã thử.']), 3)}
${tl('Phần I', `Nam thấy ống thép cầm mát tay hơn ống nhựa và đoán: “Chắc do thép dẫn nhiệt nhanh hơn.” Nhiệt độ mặt ống sau khi cầm ${nw('30 s')} (°C), sai số mỗi lần đo ${pm('0{,}5')} °C:`
  + tbl3([['Ống thép', '25,1', '24,9', '25,0'], ['Ống nhựa', '25,3', '25,2', '25,4']], 'Ống')
  + 'Kết luận phù hợp với số liệu là'
  + p1(['thép lạnh hơn thật; giả thuyết được ủng hộ.', 'nhựa lạnh hơn thật; giả thuyết bị bác bỏ.', 'chênh lệch trong sai số, chưa kết luận được.', 'các lần đo lệch nhau nên bỏ hết số liệu.'], true), chon())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>4</i>Bài tổng hợp: bột ca cao trong sữa</h3>${tag('9·1')}
${tl('Phần II · gộp dạng 1–3', `Minh thấy bột ca cao tan trong sữa nóng nhanh hơn trong sữa lạnh. Minh hỏi: “Vì sao bột tan nhanh hơn trong sữa nóng?” rồi nói: “Chắc do phân tử sữa nóng chuyển động nhanh hơn.” Minh đo thời gian bột tan hết (giây) bằng đồng hồ, sai số mỗi lần đo ${pm('5')} s:`
  + tbl3([['Sữa nóng', '40', '38', '42'], ['Sữa lạnh', '95', '90', '100']])
  + p2(['Phân tử sữa thuộc vi mô, cốc sữa thuộc vĩ mô.',
        'Đo bằng đồng hồ là phương pháp mô hình.',
        'Câu “Chắc do phân tử sữa nóng…” là giả thuyết.',
        `Chênh ${nw('55 s')}, vượt sai số: giả thuyết được ủng hộ.`]), lines(3))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: C &nbsp;|&nbsp; D2: 1,0 &nbsp;|&nbsp; D3: C &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Đúng</div>
${foot(9)}</section>`;
};
