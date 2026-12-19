// Ruột tập VL12 Bài 1 · Sự chuyển thể (lesson 2) — bố cục TÓM TẮT (mẫu bài 17: bai14-tomtat.mjs; quy tắc: skill sach-in-tu-web mục "Bố cục tóm tắt + chữ to").
// Bật: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l12-bai1.mjs → out/ruot-tap-vl12-bai1-tomtat.pdf
// Nguồn: content/lesson-samples/l12-su-chuyen-the/theory.src.html (mục II.1–II.5, thí nghiệm rượu + nước, đun nước đá mỗi phút, λ và L,
// 6 câu tl-quiz, ba bẫy, thử thách, PhET states-of-matter) + scripts/data/bai-tap-mau/2.json (5 dạng). Hình: hinh-l12-bai1.mjs (dùng lại).
// Kiểm tra nhanh: 6 câu tl-quiz của web, xếp lại theo thứ tự mục trong tập (web 1, 2, 3, 4, 5, 6 → tập 1, 2, 5, 6, 3, 4); không in đáp án.
// Đáp số tính bằng Python 18/12/2026:
//   Tự làm: D1 A · D2 Đ S Đ Đ · D3 (327 °C từ phút 4 đến 8) 4 · D4 (230 − 80)/(12 − 7) = 30 · D5 (720 − 660)/15 + 6 = 10
//   Tổng hợp: Q = 0,60·10⁵ · 0,20 = 12 000 J trong 10 − 4 = 6 phút → 2 000 J/phút; a Đ · b S (6 phút, không phải 4) · c Đ · d Đ.
//   Bài toán mẫu (web mục V, thêm 19/12): 80 °C băng phiến · 8 − 4 = 4 phút · (140 − 80)/(12 − 8) = 15 °C/phút.
//   Ví dụ (không in đáp án): D1 A · D2 Đ Đ S Đ · D3 (232 °C từ phút 6 đến 11) 5 · D4 (200 − 60)/(12 − 7) = 28 · D5 (397 − 327)/14 + 4 = 9.
import { hinhL12b1 as H } from './hinh-l12-bai1.mjs';

export const traTT = 'động học phân tử 1·1 · ba thể 1·2 · sáu quá trình 2·1 · đun nước đá 2·2 · bay hơi, sôi 2·3 · nhiệt nóng chảy riêng 2·4 · đọc đồ thị 3·1 · bẫy 3·2 · kết tinh 3·3 · bài toán mẫu 3·4 · dạng 1–2 → 7·1 · dạng 3–4 → 8·1 · dạng 5 → 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag, off } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, lines, wl } = T;
  const P = (n) => n + off;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const dC = (s) => nw(`${String(s).replace('-', '−')} °C`);
  // bảng t – T nằm ngang; ds = [[t...], [T...]] mỗi cặp một khối hai hàng
  const bang = (...ds) => `<table class="gon" style="text-align:center">${ds.map(([ts, Ts]) => `<tr><th style="width:21mm;white-space:nowrap">${m('t')} (phút)</th>${ts.map((v) => `<td>${v}</td>`).join('')}</tr>
<tr><th style="white-space:nowrap">${m('T')} (°C)</th>${Ts.map((v) => `<td>${String(v).replace('-', '−')}</td>`).join('')}</tr>`).join('')}</table>`;
  const tra = (ds) => `Bảng tra nhiệt độ nóng chảy: ${ds.map(([c, v]) => nw(`${c} ${v} °C`)).join(' · ')}.`;
  const ktn = ktnTu({
    1: { de: 'Đổ 50 ml rượu vào 50 ml nước, hỗn hợp có thể tích', ops: ['bằng đúng 100 ml.', 'lớn hơn 100 ml.', 'nhỏ hơn 100 ml.', 'không xác định được.'] },
    2: { de: 'Về thí nghiệm đun nước đá, phát biểu nào <b>sai</b>?', ops: ['Lúc đá tan, nhiệt kế đứng quanh 0 °C dù vẫn được đun.', 'Mỗi đoạn nằm ngang ứng với một lần chất chuyển thể.', 'Nhiệt cung cấp cho nước đang sôi làm tăng tốc độ phân tử nước.', 'Thí nghiệm không đo được nhiệt mất ra môi trường.'], doc: true },
    3: { de: 'Khối nước đá đang tan ở 0 °C, vẫn tiếp tục đun. Lúc này', ops: ['nhiệt độ tăng, nhiệt lượng truyền vào bằng 0.', 'nhiệt độ không đổi, nhiệt lượng truyền vào vẫn khác 0.', 'nhiệt độ không đổi, khối đá không nhận thêm nhiệt lượng nào.', 'cả nhiệt độ và nhiệt lượng đều tăng.'], doc: true },
    4: { de: 'Sự bay hơi khác sự sôi ở điểm nào?', ops: ['Bay hơi chỉ ở mặt thoáng; sôi xảy ra cả trong lòng lẫn mặt thoáng.', 'Bay hơi ở mọi nhiệt độ, còn sôi chỉ xảy ra đúng ở 100 °C.', 'Bay hơi là quá trình ngược lại của sôi.', 'Hai hiện tượng này giống hệt nhau.'], doc: true },
    5: { de: 'Đun nóng đều một chất rắn kết tinh, đồ thị nhiệt độ – thời gian có hai đoạn nằm ngang ở 80 °C và 250 °C. Kết luận nào đúng?', ops: ['80 °C là nhiệt độ nóng chảy, 250 °C là nhiệt độ sôi.', '80 °C là nhiệt độ sôi, 250 °C là nhiệt độ nóng chảy.', 'Hai đoạn nằm ngang chứng tỏ chất vô định hình.', 'Đoạn ở 250 °C dài hơn nên là nhiệt độ nóng chảy.'], doc: true },
    6: { de: 'Làm nguội hơi của chất ở câu 5 từ 300 °C xuống nhiệt độ phòng. Trên đồ thị nhiệt độ – thời gian', ops: ['không có đoạn nằm ngang nào, vì làm nguội là toả nhiệt.', 'có đoạn nằm ngang ở 250 °C rồi một đoạn ở 80 °C.', 'có đoạn nằm ngang ở 80 °C trước, rồi tới 250 °C.', 'có một đoạn nằm ngang duy nhất ở 0 °C.'], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, mô hình động học phân tử, cấu trúc ba thể -->
<section class="page">
${head('BÀI 1 · SỰ CHUYỂN THỂ', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Giải thích cấu trúc chất rắn, lỏng, khí bằng <b>mô hình động học phân tử</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Gọi tên sáu <b>quá trình chuyển thể</b> và chiều của chúng</div>
<div style="margin:.3mm 0"><span class="ck"></span>Đọc <b>bảng, đồ thị nhiệt độ – thời gian</b>; tính nhiệt lượng chuyển thể</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card">
<div class="fig-side" style="grid-template-columns:1fr 38mm"><div>
<p style="margin:0 0 1mm">Li nước đá để trên bàn giữa trưa nắng, nhận nhiệt đều từ không khí nóng. Trong lúc đá <b>đang tan</b>, nhiệt độ của li</p>
<div class="opt"><span class="b">A</span><span>tăng đều theo thời gian</span></div>
<div class="opt"><span class="b">B</span><span>giữ nguyên ở 0 °C cho tới khi đá tan hết</span></div>
<div class="opt"><span class="b">C</span><span>giảm rồi mới tăng trở lại</span></div>
<div class="opt"><span class="b">D</span><span>tăng nhanh lúc đầu rồi chậm dần</span></div>
</div>${H.liDa('Li nước đá giữa trưa nắng.')}</div>
<div class="ln"><b>Dự đoán:</b></div>
</div>
<h3><i>3</i>Mô hình động học phân tử</h3>${tag('1·1')}
<div class="tt-ly">
<ul>
<li><b>Rời:</b> các chất cấu tạo từ những hạt (phân tử, nguyên tử, ion) riêng biệt; giữa chúng có khoảng cách.</li></ul>
<ul><li><b>Loạn:</b> các hạt chuyển động hỗn loạn, không ngừng; nhiệt độ càng cao, tốc độ trung bình càng lớn (bằng chứng: chuyển động Brown).</li></ul>
<ul><li><b>Hút – Đẩy:</b> giữa các hạt có lực liên kết; gần nhau thì lực đẩy chiếm ưu thế, xa nhau thì lực hút chiếm ưu thế.</li></ul>
<ul><li><b>Thí nghiệm:</b> rót 50 ml rượu vào ống đong có 50 ml nước, đọc mực chất lỏng (câu 1).</li>
</ul>
</div>
${ktn([1])}
<h3><i>4</i>Cấu trúc chất rắn, chất lỏng, chất khí</h3>${tag('1·2')}
<div class="tt-ly"><ul>
<li><b>Rắn:</b> các hạt rất gần, trật tự, chỉ dao động quanh vị trí cân bằng cố định → có hình dạng và thể tích riêng.</li>
<li><b>Lỏng:</b> các hạt gần nhau, kém trật tự, vị trí cân bằng luôn đổi → thể tích xác định, hình dạng theo bình.</li>
<li><b>Khí:</b> các hạt rất xa nhau, hỗn loạn → thể tích và hình dạng đều theo bình.</li>
</ul></div>
<div class="fig-side" style="grid-template-columns:1fr 50mm"><div class="chot"><div class="nhan">Ghi nhớ</div>Khoảng cách giữa các hạt càng nhỏ thì lực liên kết càng mạnh, các hạt càng bị giữ chặt và sắp xếp càng trật tự.</div>${H.baThe('Một chất ở ba thể, mức phân tử.')}</div>
${foot(1)}</section>

<!-- TRANG 2 (không tiêu đề trang: chảy liền sau mục 4): sáu quá trình, thí nghiệm đun nước đá, giải thích, nhiệt nóng chảy riêng và nhiệt hoá hơi riêng -->
<section class="page">
<h3><i>5</i>Sáu quá trình chuyển thể</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div><ul style="margin-top:0">
<li>Khi nhiệt độ hoặc áp suất thay đổi, chất chuyển thể theo ba cặp quá trình ngược chiều:<span class="vrk"><span>(1) nóng chảy: rắn → lỏng; (2) đông đặc: lỏng → rắn</span><span>(3) hoá hơi: lỏng → khí; (4) ngưng tụ: khí → lỏng</span><span>(5) thăng hoa: rắn → khí; (6) ngưng kết: khí → rắn</span></span></li>
<li>Hoá hơi gồm <b>bay hơi</b> và <b>sôi</b>. Thăng hoa: iốt, băng phiến, đá khô; ngưng kết: sương giá.</li>
<li>Cùng một chất: nhiệt độ nóng chảy bằng nhiệt độ đông đặc (thuỷ ngân nóng chảy và đông đặc đều ở ${dC(-39)}).</li>
</ul></div>${H.vong('Sáu quá trình (1)–(6); nét đứt: hai quá trình ít gặp.')}</div>
<h3><i>6</i>Thí nghiệm: đun nước đá, mỗi phút ghi nhiệt độ</h3>${tag('2·2')}
<div class="tt-ly">
${bang([[0, 1, 2, 3, 4, 5, 6, 7, 8], ['-6,0', '0,2', '0,2', '0,2', '0,3', '17,8', '38,0', '58,1', '78,0']], [[9, 10, 11, 15, 20, 25, 30, 35, 36], ['98,1', '100,2', '100,3', '100,3', '100,3', '100,3', '100,3', '100,2', 'cạn']])}
</div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Thấy:</b> nhiệt kế đứng ở 0,2–0,3 °C từ phút 1 đến 4 (đá tan), tăng đều, rồi đứng ở 100,3 °C từ phút 10 đến 35 (nước sôi), dù bếp vẫn đun.</li>
<li>Nhiệt kế chỉ 0,2 °C mà không đúng 0 °C vì có sai số ±0,5 °C (số liệu minh hoạ: 0,20 kg đá ở ${dC(-6)}).</li>
</ul></div>${H.nuocDa('Đồ thị vẽ từ bảng số đo.')}</div>
${ktn([2])}
<h3><i>7</i>Vì sao nhiệt độ đứng yên · bay hơi và sôi</h3>${tag('2·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div><ul style="margin-top:0">
<li><b>Đang chuyển thể</b>, nhiệt độ đứng yên vì nhiệt nhận vào dùng để phá vỡ liên kết giữa các phân tử: thế năng phân tử tăng, động năng giữ nguyên, nên nội năng tăng.</li>
<li><b>Bay hơi</b> (a): xảy ra ở mặt thoáng, ở mọi nhiệt độ; phân tử có động năng đủ lớn thắng lực hút, thoát ra thành hơi, nên chất lỏng nguội đi. Có gió thì bay hơi nhanh hơn.</li>
<li><b>Sôi</b> (b): bọt hơi hình thành ngay trong lòng chất lỏng, nổi lên rồi vỡ ở mặt thoáng, ở một nhiệt độ xác định. Nhiệt độ sôi phụ thuộc áp suất: áp suất giảm thì nhiệt độ sôi giảm.</li>
</ul></div>${H.bayHoiSoi()}</div>
${ktn([3, 4])}
<h3><i>8</i>Nhiệt nóng chảy riêng, nhiệt hoá hơi riêng</h3>${tag('2·4')}
<div class="tt-ly">
<div class="fx"><div class="ten">Nhiệt lượng để chuyển thể hoàn toàn</div><div class="fxl">${m('Q=\\lambda m\\qquad Q=Lm')}</div>
<ul class="dn"><li><span class="ky">${m('\\lambda')}</span><span>nhiệt nóng chảy riêng (J/kg): nhiệt lượng làm 1 kg chất nóng chảy hết ở nhiệt độ nóng chảy</span></li><li><span class="ky">${m('L')}</span><span>nhiệt hoá hơi riêng (J/kg): nhiệt lượng làm 1 kg chất lỏng hoá hơi hết ở một nhiệt độ xác định</span></li><li><span class="ky">${m('Q,\\ m')}</span><span>nhiệt lượng (J); khối lượng chất chuyển thể (kg)</span></li></ul></div>
<ul>
<li>Đông đặc, ngưng tụ toả ra nhiệt lượng bằng thế. Nước đá: ${m('\\lambda=3{,}34\\cdot10^{5}')} J/kg; đồng: ${m('\\lambda=1{,}80\\cdot10^{5}')} J/kg. Nước: ${m('L=2{,}26\\cdot10^{6}')} J/kg ở 100 °C, ${m('L=2{,}39\\cdot10^{6}')} J/kg ở 50 °C.</li>
</ul>
<div class="vd"><b>Ví dụ:</b> làm tan hết 0,2 kg nước đá ở 0 °C cần ${m('Q=3{,}34\\cdot10^{5}\\cdot0{,}2=66\\,800')} J.</div>
</div>
${foot(2)}</section>

<!-- TRANG 3 (không tiêu đề trang: chảy liền): đọc đồ thị, chất rắn kết tinh – vô định hình, bẫy -->
<section class="page">
<h3><i>9</i>Đọc bảng, đồ thị nhiệt độ – thời gian</h3>${tag('3·1')}
<div class="tt-ly">
<ul>
<li>Mỗi đoạn nằm ngang là một lần chuyển thể: <b>độ cao</b> là nhiệt độ chuyển thể, <b>độ dài</b> là thời gian chuyển thể. Đoạn dốc: chất nóng lên (nguội đi) ở một thể.</li></ul>
<ul><li>Thời gian chuyển thể là hiệu hai mốc, không phải số dòng cùng nhiệt độ. Tốc độ tăng nhiệt ở đoạn dốc: ${m('\\Delta T/\\Delta t')} (°C mỗi phút).</li>
</ul>
</div>
${ktn([5, 6])}
<h3><i>10</i>Ba cái bẫy hay sập</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Đang nóng chảy thì nhiệt độ vẫn tăng”.</b> Lẫn nhiệt độ (mức nóng, °C, nhiệt kế đo) với nhiệt lượng (năng lượng truyền vào, J). Đang chuyển thể thì nhiệt độ không đổi, nhiệt lượng vẫn truyền vào.</span></div>
<div class="trap"><span><b>“Nước chỉ bay hơi khi đã sôi”.</b> Sai: quần áo phơi vẫn khô dù chưa tới 100 °C; hai đĩa nước để ở nhiệt độ phòng đều vơi, đĩa trước quạt vơi nhanh hơn.</span></div>
<div class="trap"><span><b>“Khí không có thể tích”.</b> Bình 20 lít đầy oxygen, bơm thêm lượng khí mà ngoài trời chiếm 2 lít: khí trong bình vẫn chiếm 20 lít; số phân tử (và áp suất) tăng. Nói đúng: khí không có thể tích <b>riêng</b>.</span></div></div>
<h3><i>11</i>Chất rắn kết tinh và chất rắn vô định hình</h3>${tag('3·3')}
<table class="gon"><tr><th style="width:26mm">Tiêu chí</th><th>Kết tinh</th><th>Vô định hình</th></tr>
<tr><td>Cấu trúc</td><td>Có cấu trúc tinh thể</td><td>Không có cấu trúc tinh thể</td></tr>
<tr><td>Nóng chảy</td><td>Ở nhiệt độ xác định</td><td>Không xác định: mềm dần rồi chảy</td></tr>
<tr><td>Ví dụ</td><td>Muối ăn, kim cương, kim loại</td><td>Thuỷ tinh, nhựa, cao su</td></tr></table>
<div class="tt-ly"><ul><li><span class="hint">Đọc thêm:</span> đơn tinh thể (một tinh thể lớn, dị hướng: hạt muối, thạch anh); đa tinh thể (nhiều tinh thể nhỏ, đẳng hướng: hầu hết kim loại).</li></ul></div>
<h3><i>12</i>Bài toán mẫu: đọc bảng đun một chất rắn kết tinh</h3>${tag('3·4')}
<div class="tt-ly">
<p style="margin:0 0 1mm">Đun nóng đều một chất rắn kết tinh, ghi nhiệt độ sau mỗi phút:</p>
${bang([[0, 1, 2, 3, 4, 5, 6], [20, 35, 50, 65, 80, 80, 80]], [[7, 8, 9, 10, 11, 12], [80, 80, 95, 110, 125, 140]])}
<p style="margin:1mm 0">${tra([['nước đá', 0], ['băng phiến', 80], ['nhôm', 660]])} a) Nhiệt độ nóng chảy là bao nhiêu, chất này là gì? b) Thời gian nóng chảy kéo dài bao lâu? c) Từ phút 8 đến phút 12, nhiệt độ tăng bao nhiêu độ mỗi phút?</p>
<p style="margin:0"><b>Lời giải:</b></p>
<ul style="margin-top:0"><li>a) Nhiệt độ đứng yên ở ${dC(80)} dù vẫn đun: chất là <b>băng phiến</b>.</li>
<li>b) Từ phút 4 đến phút 8: ${m('8-4=4')} phút (hiệu hai mốc, không đếm 5 dòng cùng ${dC(80)}).</li>
<li>c) ${m('\\dfrac{140-80}{12-8}=15')} °C mỗi phút.</li></ul>
</div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Ba nội dung của mô hình động học phân tử?', 4)}
${cot('<b>2.</b> Cấu trúc chất rắn, lỏng, khí khác nhau thế nào?', 5)}
${cot('<b>3.</b> Sáu quá trình chuyển thể và chiều của chúng?', 4)}
${cot(`<b>4.</b> Vì sao nhiệt độ không đổi khi chất đang chuyển thể? ${m('Q=\\lambda m')} cho biết gì?`, 5)}
${cot('<b>5.</b> Bay hơi khác sôi ở đâu? Nhiệt độ sôi phụ thuộc gì?', 4)}
${cot('<b>6.</b> Chất rắn kết tinh khác vô định hình ở đâu? Mỗi loại một ví dụ.', 4)}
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
    ['★', 'Kể tên sáu quá trình chuyển thể và chiều của mỗi quá trình.', 3],
    ['★★', 'Vì sao trời nồm, nền nhà và gương lại “đổ mồ hôi”?', 3],
    ['★★★', 'Trên núi cao 3000 m, nước sôi ở khoảng 90 °C. Vì sao nấu cơm ở đó lâu chín hơn? Nồi áp suất giúp nấu nhanh hơn nhờ đâu?', 5]])}
<h3><i>3</i>Mô phỏng PhET <span class="hint">(đọc thêm)</span></h3>
${phet([['states-of-matter', 'Các trạng thái của chất: màn hình Trạng thái, chọn Nước', wl('Dự đoán: ở thể rắn, lỏng, hơi, phân tử khác nhau thế nào?', 1) + wl('Thấy (bấm Rắn, Lỏng, Hơi):', 2) + wl('Kéo thanh Nóng – Mát, rút ra:', 1)]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (B3–B11, E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Gọi tên quá trình chuyển thể ★</h3>${tag('7·1')}
${vd('Phần I', `Một cốc nước ngọt có đá đặt trên bàn trong phòng nóng ẩm, cạnh đó có một đĩa nông đựng ít nước. Sau 30 phút: (1) các viên đá nhỏ đi, nước trong cốc nhiều lên; (2) mặt ngoài thành cốc phủ một lớp giọt nước nhỏ; (3) nước trong đĩa cạn bớt, không hề sủi bọt. Các quá trình (1), (2), (3) lần lượt là`
  + p1(['nóng chảy, ngưng tụ, bay hơi.', 'nóng chảy, bay hơi, sôi.', 'thăng hoa, ngưng tụ, bay hơi.', 'nóng chảy, ngưng tụ, sôi.'], true), 0)}
${tl('Phần I', 'Sáng sớm, sương đọng thành giọt trên lá cây; đến trưa nắng, các giọt sương biến mất. Hai hiện tượng này lần lượt là'
  + p1(['ngưng tụ và bay hơi.', 'ngưng kết và thăng hoa.', 'bay hơi và ngưng tụ.', 'ngưng tụ và sôi.']), chon())}
<h3><i>2</i>Dạng 2 · Thể tích và hình dạng của rắn, lỏng, khí ★</h3>${tag('7·2')}
${vd('Phần II', 'Ba bình kín rỗng, mỗi bình 1,5 lít. Đặt khối sáp nến 0,30 lít vào bình (1), rót 0,30 lít dầu ăn vào bình (2); bình (3) đã hút hết không khí, bơm vào lượng helium mà ngoài trời chiếm 0,30 lít. Nhiệt độ không đổi.'
  + p2(['Khối sáp chiếm 0,30 lít và giữ nguyên hình dạng.',
        'Dầu ăn chiếm 0,30 lít, có hình dạng phần đáy bình.',
        'Khí helium chiếm 0,30 lít trong bình.',
        'Helium chiếm hết bình vì phân tử khí ở rất xa nhau, chuyển động hỗn loạn.']), 3)}
${tl('Phần II', 'Ba bình kín giống nhau, mỗi bình dung tích 2,0 lít. Bình (1) chứa 0,10 lít đá cuội; bình (2) chứa 0,40 lít nước; bình (3) đã hút hết không khí rồi bơm vào một lượng khí nitrogen mà ở ngoài trời chiếm 0,40 lít. Nhiệt độ không đổi.'
  + p2(['Đá cuội chiếm 0,10 lít và giữ nguyên hình dạng.',
        'Nước chiếm 2,0 lít vì chất lỏng có hình dạng theo bình chứa.',
        'Khí nitrogen chiếm 2,0 lít.',
        'Bơm thêm nitrogen vào bình (3) thì số phân tử khí tăng, còn thể tích khí trong bình không đổi.']), lines(2))}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Đọc bảng nhiệt độ – thời gian ★★</h3>${tag('8·1')}
${vd('Phần III', `Đun nóng đều một mẫu chất rắn kết tinh X, ghi nhiệt độ sau mỗi phút:${bang([[0, 1, 2, 3, 4, 5, 6, 7], [52, 82, 112, 142, 172, 202, 232, 232]], [[8, 9, 10, 11, 12, 13, 14, ''], [232, 232, 232, 232, 257, 282, 307, '']])}${tra([['thiếc', 232], ['chì', 327], ['nhôm', 660]])} Thời gian nóng chảy của X là bao nhiêu phút?`, 4)}
${tl('Phần III', `Đun nóng đều một mẫu chất rắn kết tinh Y, ghi nhiệt độ sau mỗi phút:${bang([[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [87, 147, 207, 267, 327, 327, 327, 327, 327, 347, 367]])}${tra([['thiếc', 232], ['chì', 327], ['nhôm', 660]])} Thời gian nóng chảy của Y là bao nhiêu phút?`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Đọc đồ thị nhiệt độ – thời gian nhiều giai đoạn ★★</h3>${tag('8·2')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 52mm"><div>Chất X lúc đầu ở thể rắn, 20 °C, được đun nóng đều. Đồ thị nhiệt độ theo thời gian như hình; ${m('BC')} và ${m('DE')} là hai đoạn nằm ngang. Ở đoạn ${m('CD')}, nhiệt độ của X tăng bao nhiêu °C mỗi phút?</div>${H.doThiD4('')}</div>`, 4)}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
${tl('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 52mm"><div>Chất X lúc đầu ở thể rắn, được đun nóng đều. Đồ thị nhiệt độ theo thời gian như hình; ${m('BC')} và ${m('DE')} là hai đoạn nằm ngang. Ở đoạn ${m('CD')}, nhiệt độ của X tăng bao nhiêu °C mỗi phút?</div>${H.doThiT1('')}</div>`, lines(3) + p3())}
<h3><i>5</i>Dạng 5 · Làm nguội kim loại đúc: dữ kiện ẩn ★★★</h3>${tag('9·1')}
${vd('Phần III', `Thợ đúc rót chì lỏng ở 397 °C vào khuôn. Khi còn lỏng, chì nguội đều 14 °C mỗi phút. Cũng thanh chì ấy, lúc đun thì nóng chảy hoàn toàn mất 4 phút; coi tốc độ toả nhiệt khi nguội bằng tốc độ nhận nhiệt lúc đun. ${tra([['thiếc', 232], ['chì', 327], ['nhôm', 660]])} Kể từ lúc rót, chì đông đặc hoàn toàn vào cuối phút thứ mấy?`, 5)}
${tl('Phần III', `Rót nhôm lỏng ở 720 °C vào khuôn. Khi còn lỏng, nhôm nguội đều 15 °C mỗi phút. Lúc đun, khối nhôm ấy nóng chảy hoàn toàn mất 6 phút; coi tốc độ toả nhiệt khi nguội bằng tốc độ nhận nhiệt lúc đun. ${tra([['thiếc', 232], ['chì', 327], ['nhôm', 660]])} Kể từ lúc rót, nhôm đông đặc hoàn toàn vào cuối phút thứ mấy?`, lines(4) + p3())}
<h3><i>6</i>Bài tổng hợp: nấu chảy một thỏi kim loại</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 3, 4, 5', `Một bếp cấp nhiệt đều cho 0,20 kg một kim loại rắn; coi toàn bộ nhiệt của bếp truyền cho kim loại. Nhiệt độ ghi lại như bảng:${bang([[0, 2, 4, 6, 8, 10, 12], [72, 152, 232, 232, 232, 232, 312]])}${tra([['thiếc', 232], ['chì', 327], ['nhôm', 660]])} Nhiệt nóng chảy riêng của kim loại này là ${m('0{,}60\\cdot10^{5}')} J/kg.`
  + p2(['Kim loại này là thiếc.',
        'Kim loại nóng chảy trong 4 phút.',
        'Ở phút thứ 7, trong khối có cả kim loại rắn và kim loại lỏng.',
        'Mỗi phút bếp cấp cho kim loại 2 000 J.']), lines(6))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: A &nbsp;|&nbsp; D2: a) Đúng · b) Sai · c) Đúng · d) Đúng &nbsp;|&nbsp; D3: 4 &nbsp;|&nbsp; D4: 30 &nbsp;|&nbsp; D5: 10 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Đúng</div>
${foot(9)}</section>`;
};
