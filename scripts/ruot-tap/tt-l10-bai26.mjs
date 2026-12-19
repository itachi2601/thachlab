// Bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bài 17 VL12 bai14-tomtat.mjs) cho VL10 Bài 26 · Cơ năng và định luật bảo toàn cơ năng (lesson 71).
// Nguồn: content/lesson-samples/l10-co-nang-bao-toan/theory.src.html (số liệu, tl-quiz Câu 1–7, bẫy, PhET) + scripts/data/bai-tap-mau/71.json (5 dạng).
// Đáp số Ví dụ / Tự làm / Tổng hợp / Thử thách tính lại bằng Python 18/12/2026 (g = 10 m/s²). Hình: hinh-l10-bai26.mjs (dùng lại, không vẽ mới).
// Bật: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai26.mjs → out/ruot-tap-vl10-bai26-tomtat.pdf
import { hinh26 as H } from './hinh-l10-bai26.mjs';

export const traTT = 'cơ năng 1·1 · bảo toàn 1·2 · con lắc 2·1 · ma sát 2·2 · bẫy 3·1 · bài toán mẫu 3·2 · dạng 1–2 → 7·1 · dạng 3–4 → 8·1 · dạng 5 → 9·1 · tổng hợp → 9·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const P = (n) => n + K.off;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const g10 = `<span class="nw">${m('g=10\\ \\mathrm{m/s^2}')}</span>`;
  const u = (x, d) => `<span class="nw">${x}&nbsp;${d}</span>`;
  // Kiểm tra nhanh: chép tl-quiz Câu 1–7 của theory.src.html (Câu 7 viết lại đủ dữ kiện, in sau bài toán mẫu như web); không in đáp án.
  const ktn = ktnTu({
    1: { de: `Quả bóng ${u('0,5', 'kg')} đang bay ở độ cao ${u('4', 'm')} so với mặt đất với tốc độ ${u('6', 'm/s')}. Mốc thế năng ở mặt đất, ${g10}. Cơ năng của bóng là`, ops: [m('38\\ \\mathrm{J}'), m('11\\ \\mathrm{J}'), m('29\\ \\mathrm{J}'), m('20\\ \\mathrm{J}')] },
    2: { de: `Thả hòn bi không vận tốc đầu ở đỉnh máng nhẵn cao ${u('0,45', 'm')} so với chân máng. Bỏ qua ma sát, ${g10}. Tốc độ của bi ở chân máng là`, ops: [m('3\\ \\mathrm{m/s}'), m('9\\ \\mathrm{m/s}'), m('2{,}1\\ \\mathrm{m/s}'), 'Không tính được vì đề thiếu khối lượng'], doc: true },
    3: { de: `Em bé ngồi trên xe trượt cỏ, tổng khối lượng ${u('20', 'kg')}, trượt không vận tốc đầu từ đỉnh dốc cao ${u('5', 'm')}, tới chân dốc với tốc độ ${u('8', 'm/s')}. Lấy ${g10}. Tổng công của ma sát và lực cản là`, ops: [m('360\\ \\mathrm{J}'), m('1640\\ \\mathrm{J}'), m('-640\\ \\mathrm{J}'), m('-360\\ \\mathrm{J}')] },
    4: { de: 'Trường hợp nào cơ năng của vật được bảo toàn?', ops: ['Người nhảy dù rơi với tốc độ không đổi.', 'Hòn đá ném xiên, bỏ qua sức cản không khí.', 'Thùng hàng được thang máy kéo lên đều.', 'Xe đạp bóp phanh, lết trên đường ngang.'], doc: true },
    5: { de: 'Con lắc đơn dao động, bỏ qua lực cản. Chọn mốc thế năng ở vị trí thấp nhất. Phát biểu nào đúng?', ops: ['Động năng không đổi, vì cơ năng được bảo toàn.', 'Ở vị trí cao nhất, cơ năng bằng 0 vì vật dừng lại.', 'Cơ năng lớn nhất ở vị trí thấp nhất, vì tốc độ lớn nhất.', 'Động năng lớn nhất ở vị trí thấp nhất, vì ở đó thế năng nhỏ nhất.'], doc: true },
    6: { de: `Từ ban công cao ${u('15', 'm')} so với mặt đất, ném quả bóng thẳng đứng lên với tốc độ ${u('10', 'm/s')}. Bỏ qua lực cản, ${g10}. Tốc độ bóng khi chạm đất là`, ops: [m('17{,}3\\ \\mathrm{m/s}'), m('10\\ \\mathrm{m/s}'), m('20\\ \\mathrm{m/s}'), 'Chưa tính được, vì còn tuỳ mốc thế năng'], doc: true },
    7: { de: `Lan cùng ván trượt nặng ${u('50', 'kg')} thả mình không vận tốc đầu từ mép lòng chảo cao ${u('3,2', 'm')} so với đáy. Bỏ qua ma sát, ${g10}, mốc thế năng ở đáy. Ở độ cao nào so với đáy thì động năng của Lan bằng thế năng?`, ops: [m('1{,}6\\ \\mathrm{m}'), m('0{,}8\\ \\mathrm{m}'), m('2{,}4\\ \\mathrm{m}'), m('2{,}26\\ \\mathrm{m}')] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, cơ năng, định luật bảo toàn -->
<section class="page">
${head('BÀI 26 · CƠ NĂNG VÀ ĐỊNH LUẬT BẢO TOÀN CƠ NĂNG', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Tính <b>cơ năng</b> của vật theo mốc thế năng đã chọn</div>
<div style="margin:.3mm 0"><span class="ck"></span>Dùng <b>định luật bảo toàn cơ năng</b> đúng điều kiện</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính độ giảm cơ năng khi có <b>ma sát, lực cản</b></div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 50mm"><div>
<p style="margin:0 0 1mm">Lan trượt ván trong lòng chảo: thả mình từ mép trái, không đạp, không nhún. Bỏ qua ma sát và lực cản. Lượt đầu, Lan lên thành bên kia tới đâu?</p>
<div class="opt"><span class="b">A</span><span>Thấp hơn mép xuất phát</span></div>
<div class="opt"><span class="b">B</span><span>Đúng ngang mép xuất phát</span></div>
<div class="opt"><span class="b">C</span><span>Cao hơn mép xuất phát</span></div>
<div class="opt"><span class="b">D</span><span>Còn tuỳ thành bên kia dốc hay thoải</span></div>
<div class="ln"><b>Dự đoán:</b></div>
</div>${H.longChao('Lan thả mình ở mép trái, không đạp, không nhún.')}</div>
<h3><i>3</i>Cơ năng</h3>${tag('1·1')}
<div class="tt-ly">
<div class="fx"><div class="ten">Cơ năng</div><div class="fxl">${m('W=W_\\mathrm{d}+W_\\mathrm{t}=\\tfrac12 mv^2+mgz')} &nbsp;(J)</div>
<ul class="dn"><li><span class="ky">${m('m')}</span><span>khối lượng vật (kg)</span></li><li><span class="ky">${m('v')}</span><span>tốc độ của vật (m/s)</span></li><li><span class="ky">${m('g')}</span><span>gia tốc rơi tự do (m/s²)</span></li><li><span class="ky">${m('z')}</span><span>độ cao so với mốc thế năng đã chọn, trục hướng lên (m); dưới mốc thì ${m('z<0')}</span></li></ul></div>
<ul>
<li>Thế năng phụ thuộc mốc nên cơ năng cũng phụ thuộc mốc: <b>đổi mốc thì ${m('W')} đổi</b>.</li>
</ul>
<div class="vd"><b>Ví dụ:</b> quả táo ${u('0,2', 'kg')} treo yên trên cành cao ${u('5', 'm')}, mốc ở mặt đất: ${m('W_\\mathrm{d}=0')}, ${m('W_\\mathrm{t}=0{,}2\\cdot10\\cdot5=10\\ \\mathrm{J}')}, nên ${m('W=10\\ \\mathrm{J}')}. Chọn mốc ở cành thì ${m('W=0')}.<br>Táo rơi tới độ cao ${u('1,8', 'm')} với ${m('v=8\\ \\mathrm{m/s}')}: ${m('W=6{,}4+3{,}6=10\\ \\mathrm{J}')}, đúng bằng lúc treo yên.</div>
</div>
${ktn([1])}
<h3><i>4</i>Định luật bảo toàn cơ năng</h3>${tag('1·2')}
<div class="tt-ly">
<ul>
<li>Vật chỉ chịu tác dụng của <b>trọng lực</b> thì cơ năng được bảo toàn: không đổi suốt chuyển động. (Mở rộng: có thêm lực đàn hồi của lò xo cũng vậy.)</li>
</ul>
<div class="fx"><div class="ten">Định luật bảo toàn cơ năng</div><div class="fxl">${m('\\begin{aligned}W_1&=W_2\\\\ \\tfrac12 mv_1^2+mgz_1&=\\tfrac12 mv_2^2+mgz_2\\end{aligned}')}</div>
<div class="fxg">${m('z_1, z_2')}: độ cao tại vị trí 1, 2 so với <b>cùng một mốc</b>. Điều kiện: ngoài trọng lực, các lực khác (ma sát, lực cản, lực kéo) không có hoặc không sinh công.</div></div>
<ul>
<li>Phản lực của máng nhẵn, lực căng dây con lắc luôn vuông góc với đường đi nên không sinh công.</li>
<li>Vì sao đúng: định lí động năng ${m('W_{\\mathrm{d}2}-W_{\\mathrm{d}1}=A_P')}, mà ${m('A_P=mgz_1-mgz_2')}; chuyển vế được ${m('W_{\\mathrm{d}1}+W_{\\mathrm{t}1}=W_{\\mathrm{d}2}+W_{\\mathrm{t}2}')}.</li>
</ul>
<div class="chot"><div class="nhan">Hệ quả</div>Động năng tăng bao nhiêu thì thế năng giảm bấy nhiêu. Chỗ thấp nhất: ${m('W_\\mathrm{t}')} cực tiểu, ${m('W_\\mathrm{d}')} cực đại; chỗ cao nhất thì ngược lại.<br>Rơi hoặc trượt máng nhẵn từ độ cao ${m('h')}, xuất phát nghỉ: ${m('v=\\sqrt{2gh}')}, không phụ thuộc ${m('m')}.</div>
<div class="vd"><b>Ví dụ:</b> quả táo trên rụng xuống (mốc mặt đất): ${m('0+10=\\tfrac12\\cdot0{,}2\\,v^2+0')} nên chạm đất với ${m('v=10\\ \\mathrm{m/s}')}.</div>
</div>
${ktn([2])}
${foot(1)}</section>

<!-- TRANG 2: kiểm chứng bằng con lắc, ma sát và lực cản -->
<section class="page">
${head('KIỂM CHỨNG BẰNG CON LẮC · KHI CÓ MA SÁT')}
<h3><i>1</i>Thí nghiệm con lắc qua cổng quang</h3>${tag('2·1')}
<div class="tt-ly"><!-- mỗi ý một ul: tachTrang tách được từng ý khi sang trang -->
<ul><li><b>Làm:</b> gắn tấm chắn sáng bề rộng ${m('d')} lên quả nặng, cổng quang ở vị trí thấp nhất. Kéo quả nặng lên độ cao ${m('h')} rồi thả; cổng quang đo thời gian chắn sáng ${m('t')}, tính ${m('v=d/t')}. Làm với ${m('h=5;\\,10;\\,15;\\,20')} cm.</li></ul>
<ul><li><b>Thấy:</b> tỉ số ${m('W_\\mathrm{d}')} ở đáy / ${m('W_\\mathrm{t}')} lúc thả (tính với ${g10}) đạt 96–97 % ở cả 4 lần.</li></ul>
<ul><li><b>Rút ra:</b> thế năng lúc thả gần như chuyển hết thành động năng ở chỗ thấp nhất; lực căng dây không sinh công. Lần nào cũng hơi dưới 100 % là sai số hệ thống: lực cản không khí, ma sát ở điểm treo lấy đi một ít cơ năng; tấm chắn đo tốc độ trung bình, hơi nhỏ hơn tốc độ lớn nhất.</li></ul>
<ul><li><b>Sai số:</b> lần ${m('h=5')} cm thấp hơn các lần khác thêm khoảng 0,3–1 %: sai số ngẫu nhiên khi đọc ${m('h')} (lệch 1 mm đã là 2 % của 5 cm, nhưng chỉ 0,5 % của 20 cm).</li></ul>
<div class="fig-side" style="grid-template-columns:1fr 36mm;align-items:center"><table class="gon"><tr><th>${m('h')} (cm)</th><th>5</th><th>10</th><th>15</th><th>20</th></tr>
<tr><td>${m('v')} (m/s)</td><td>0,98</td><td>1,39</td><td>1,70</td><td>1,97</td></tr>
<tr><td>${m('W_\\mathrm{d}')} đáy / ${m('W_\\mathrm{t}')} đầu (%)</td><td>96,0</td><td>96,6</td><td>96,3</td><td>97,0</td></tr></table>${H.conLacCong('')}</div></div>
<h3><i>2</i>Khi có ma sát, lực cản</h3>${tag('2·2')}
<div class="tt-ly">
<div class="fx"><div class="ten">Biến thiên cơ năng (mở rộng)</div>${m('\\Delta W=W_2-W_1=A_\\mathrm{c}')} &nbsp;<span class="hint">${m('A_\\mathrm{c}')}: công của ma sát, lực cản (J)</span></div>
</div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>${m('A_\\mathrm{c}<0')} nên cơ năng <b>giảm</b>; phần mất thành nhiệt, âm thanh. Viết đúng thứ tự: sau trừ đầu.</li>
<li>Mở rộng: lực kéo cùng chiều chuyển động sinh công dương thì cơ năng tăng.</li>
<li><b>Bóng bàn nảy:</b> thả bóng từ vạch ${u('1,00', 'm')} xuống mặt bàn đá, đọc độ cao đỉnh sau mỗi lần nảy. Ở đỉnh ${m('v=0')} nên cơ năng tỉ lệ với độ cao đỉnh: đỉnh thấp dần là cơ năng giảm dần.</li>
</ul>
<div class="vd"><b>Ví dụ:</b> Lan (${u('50', 'kg')}) lượt trước lên tới ${u('2,0', 'm')}, lượt sau ${u('1,9', 'm')} (mốc ở đáy, ở đỉnh ${m('v=0')}): ${m('A_\\mathrm{c}=950-1000=-50\\ \\mathrm{J}')}.</div>
</div>${H.dinhThapDan('Có ma sát và lực cản: mỗi lượt lên thấp hơn lượt trước.')}</div>
<div class="chot"><div class="nhan">Kết luận</div>Chỉ trọng lực sinh công: cơ năng bảo toàn, ${m('W_1=W_2')}.<br>Có ma sát, lực cản: cơ năng giảm, ${m('W_2-W_1=A_\\mathrm{c}<0')}.</div>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: ba cái bẫy, bài toán mẫu (mục V web) -->
<section class="page">
${head('BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Cơ năng lúc nào cũng bảo toàn”.</b> Sai: bảo toàn có điều kiện. Trước khi dùng ${m('W_1=W_2')}, kể hết các lực tác dụng lên vật và xem lực nào sinh công.</span></div>
<div class="trap"><span><b>“Cơ năng bảo toàn thì động năng cũng không đổi”.</b> Sai: bảo toàn là giữ <b>tổng</b> ${m('W_\\mathrm{d}+W_\\mathrm{t}')}; từng phần vẫn đổi qua lại. Ở vị trí cao nhất của con lắc, vật dừng nhưng ${m('W=W_\\mathrm{t}\\neq0')}.</span></div>
<div class="trap"><span><b>“Mỗi vị trí chọn một mốc thế năng cho tiện.”</b> Sai: chọn mốc một lần, giữ đến hết bài; mọi ${m('z')} đo từ mốc đó, dưới mốc thì ${m('z<0')}. Cơ năng tuỳ mốc, nhưng tốc độ tính ra thì không.</span></div></div>
${ktn([4, 5, 6])}
<h3><i>2</i>Bài toán mẫu: Lan trượt lòng chảo</h3>${tag('3·2')}
<div class="tt-ly">
<p style="margin-top:0">Lan cùng ván trượt nặng ${u('50', 'kg')}, xuất phát không vận tốc đầu từ mép ${m('A')} của lòng chảo, cao ${u('3,2', 'm')} so với đáy ${m('O')}; ${g10}, mốc thế năng ở đáy. a) Bỏ qua ma sát: tính cơ năng và tốc độ tại ${m('O')}. b) Tốc độ tại ${m('M')} cao ${u('1,4', 'm')}. c) Thực tế Lan chỉ lên tới ${m('B')} cao ${u('2,8', 'm')} ở thành bên kia rồi dừng: tính công của ma sát và lực cản từ ${m('A')} đến ${m('B')}.</p>
<p><b>Đáp số:</b> a) ${m('W=mgz_A=1600\\ \\mathrm J')}; ${m('v_O^2=2gz_A=64')} ⇒ ${m('v_O=8\\ \\mathrm{m/s}')}. b) ${m('v_M^2=2g(z_A-z_M)=36')} ⇒ ${m('v_M=6\\ \\mathrm{m/s}')}.</p>
<p>c) ${m('A_\\mathrm c=W_B-W_A=1400-1600=-200\\ \\mathrm J')}: công cản âm, cơ năng giảm.</p>
</div>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Cơ năng là gì? Công thức, đơn vị? Đổi mốc thế năng thì cơ năng ra sao?', 4)}
${cot('<b>2.</b> Phát biểu định luật bảo toàn cơ năng và điều kiện áp dụng.', 5)}
${cot('<b>3.</b> Lực căng dây con lắc có phá bảo toàn cơ năng không? Vì sao?', 3)}
${cot('<b>4.</b> Có ma sát, lực cản thì cơ năng thay đổi thế nào? Viết công thức.', 4)}
${cot('<b>5.</b> Cơ năng bảo toàn thì động năng, thế năng có giữ nguyên không?', 3)}
${cot('<b>6.</b> Khi cơ năng bảo toàn, động năng cực đại ở đâu? Trượt máng nhẵn từ độ cao h (xuất phát nghỉ) thì tốc độ cuối bằng bao nhiêu?', 4)}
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
<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>${thuThach([
    ['★', `Thả rơi tự do một vật từ độ cao ${u('20', 'm')}, ${g10}. Tốc độ khi chạm đất?`, 2],
    ['★★', `Con lắc đơn dây dài ${u('0,8', 'm')}, kéo lệch ${m('60^\\circ')} so với phương thẳng đứng rồi thả, bỏ qua lực cản. Tốc độ ở vị trí thấp nhất?`, 4],
    ['★★★', `Toa tàu lượn ${u('400', 'kg')} xuất phát gần như đứng yên ở đỉnh cao ${u('25', 'm')}, qua đỉnh thứ hai cao ${u('20', 'm')} với tốc độ ${u('8', 'm/s')}. Công của lực cản? Nếu đỉnh thứ hai cao ${u('25', 'm')} thì toa có lên tới không? Vì sao?`, 6],
  ])}</div>${H.conLac60('Dây dài 0,8&nbsp;m, kéo lệch 60° rồi thả.')}</div>
<h3><i>3</i>Mô phỏng PhET</h3>
${phet([['energy-skate-park-basics', 'Công viên trượt ván: năng lượng (màn hình Ma sát)', wl('Ma sát nhỏ nhất, tổng cơ năng:', 1) + wl('Tăng ma sát, tổng cơ năng và nhiệt:', 2)]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Tính cơ năng theo mốc đã chọn ★</h3>${tag('7·1')}
<div class="fig-side" style="grid-template-columns:1fr 46mm">${vd('Phần I', `Hòn đá khối lượng ${u('0,20', 'kg')} đang đi lên, qua điểm ${m('P')} cách mặt đất ${u('8,0', 'm')} với tốc độ ${u('3,0', 'm/s')}. Lấy ${g10}. Chọn mốc thế năng ở cửa sổ cao ${u('6,0', 'm')} so với mặt đất. Cơ năng của hòn đá tại ${m('P')} là`
  + p1([m('4{,}9\\ \\mathrm{J}'), m('16{,}9\\ \\mathrm{J}'), m('5{,}8\\ \\mathrm{J}'), m('3{,}1\\ \\mathrm{J}')]), 0)}${H.baMoc('Ba mốc có thể chọn: mặt đất, cửa sổ, mái.')}</div>
${tl('Phần I', `Quả bóng ${u('0,50', 'kg')} bay qua điểm cách mặt đất ${u('3,0', 'm')} với tốc độ ${u('4,0', 'm/s')}. Lấy ${g10}. Chọn mốc thế năng ở ban công cao ${u('5,0', 'm')} so với mặt đất. Cơ năng của quả bóng tại điểm đó là`
  + p1([m('19\\ \\mathrm{J}'), m('14\\ \\mathrm{J}'), m('-6{,}0\\ \\mathrm{J}'), m('-14\\ \\mathrm{J}')]), chon())}
<h3><i>2</i>Dạng 2 · Bảo toàn cơ năng: tìm tốc độ, độ cao ★</h3>
<div class="fig-side" style="grid-template-columns:1fr 46mm">${vd('Phần III', `Hòn bi nhỏ được thả không vận tốc đầu từ đỉnh ${m('A')} của một máng cong nhẵn; ${m('A')} cao ${u('2,45', 'm')} so với chân máng <span class="nw">${m('O')}.</span> Bỏ qua mọi lực cản, ${g10}. Tại điểm ${m('N')} trên máng, tốc độ của bi bằng ${u('3,0', 'm/s')}. Độ cao của ${m('N')} so với chân máng là bao nhiêu mét?`, 5)}${H.mangCong('Máng nhẵn, bi thả từ A.', { hM: '' })}</div>
${tl('Phần III', `Thả một vật không vận tốc đầu từ đỉnh máng nhẵn cao ${u('1,8', 'm')} so với chân máng. Bỏ qua lực cản, ${g10}. Tốc độ của vật khi tới điểm cao ${u('0,60', 'm')} so với chân máng là bao nhiêu m/s? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(3) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Điều kiện bảo toàn, vị trí động năng bằng thế năng ★★</h3>${tag('8·1')}
${vd('Phần II', `Hòn đá khối lượng ${u('0,40', 'kg')} được ném thẳng đứng lên từ mặt đất với tốc độ ${u('12', 'm/s')}. Bỏ qua sức cản của không khí, ${g10}, mốc thế năng ở mặt đất.`
  + p2(['Trong lúc đi lên, cơ năng của hòn đá giảm dần.',
        `Cơ năng của hòn đá là ${u('28,8', 'J')}.`,
        `Ở độ cao ${u('3,6', 'm')}, động năng của hòn đá bằng thế năng.`,
        `Khi hòn đá ở độ cao ${u('5,0', 'm')}, động năng của nó là ${u('20', 'J')}.`]), 5)}
${tl('Phần II', `Thả rơi một vật ${u('0,50', 'kg')} không vận tốc đầu từ độ cao ${u('20', 'm')} so với mặt đất. Bỏ qua sức cản, ${g10}, mốc thế năng ở mặt đất.`
  + p2(['Trong lúc rơi, thế năng giảm, động năng tăng, cơ năng không đổi.',
        `Cơ năng của vật là ${u('100', 'J')}.`,
        `Ở độ cao ${u('10', 'm')}, động năng của vật bằng thế năng.`,
        `Ở độ cao ${u('10', 'm')}, tốc độ của vật là ${u('10', 'm/s')}.`]), lines(3))}
<h3><i>4</i>Dạng 4 · Ném từ nơi cao: động năng gấp n lần thế năng ★★★</h3>
<div class="fig-side" style="grid-template-columns:1fr 44mm">${vd('Phần III', `Từ sân thượng cao ${u('3,0', 'm')} so với mặt đất, ném thẳng đứng lên một hòn sỏi ${u('0,20', 'kg')}; sỏi lên tới độ cao cực đại ${u('8,0', 'm')} so với mặt đất rồi rơi xuống. Bỏ qua sức cản, ${g10}, mốc thế năng ở mặt đất. Ở độ cao bao nhiêu mét so với mặt đất thì động năng của hòn sỏi bằng ba lần thế năng?`, 6)}${H.sanThuong('Ném lên từ sân thượng; sỏi lên tới 8,0&nbsp;m.')}</div>
${tl('Phần III', `Từ ban công cao ${u('4,0', 'm')} so với mặt đất, ném thẳng đứng lên một vật ${u('0,10', 'kg')} với tốc độ ${u('6,0', 'm/s')}. Bỏ qua sức cản, ${g10}, mốc thế năng ở mặt đất. Ở độ cao bao nhiêu mét so với mặt đất thì động năng của vật bằng hai lần thế năng? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(4) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Có lực cản: công của lực cản ★★★</h3>${tag('9·1')}
<div class="fig-side" style="grid-template-columns:1fr 44mm">${vd('Phần III', `Vận động viên trượt tuyết khối lượng ${u('50', 'kg')} (kể cả dụng cụ) xuất phát từ nghỉ ở đỉnh dốc ${m('A')} cao ${u('10', 'm')} so với chân dốc ${m('B')}, trượt tới ${m('B')} với tốc độ ${u('12', 'm/s')}. Lấy ${g10}, mốc thế năng ở ${m('B')}. Lực cản đã lấy đi bao nhiêu phần trăm cơ năng ban đầu?`, 6)}${H.docTruot('Từ nghỉ ở A, tới B được 12&nbsp;m/s.')}</div>
${tl('Phần I', `Xe trượt cỏ khối lượng ${u('40', 'kg')} (kể cả người) xuất phát từ nghỉ ở đỉnh dốc cao ${u('8,0', 'm')}, tới chân dốc với tốc độ ${u('10', 'm/s')}. Lấy ${g10}. Công của lực cản trên dốc là`
  + p1([m('1200\\ \\mathrm{J}'), m('-1200\\ \\mathrm{J}'), m('-2000\\ \\mathrm{J}'), m('5200\\ \\mathrm{J}')]), chon())}
<h3><i>6</i>Bài tổng hợp: con lắc đơn</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–5', `Quả nặng ${u('0,20', 'kg')} treo vào sợi dây dài ${u('0,80', 'm')}. Kéo quả nặng lên vị trí cao ${u('0,20', 'm')} so với vị trí thấp nhất rồi thả nhẹ. Lấy ${g10}, mốc thế năng ở vị trí thấp nhất.`
  + p2([`Bỏ qua lực cản, cơ năng của con lắc là ${u('0,40', 'J')}.`,
        'Lực căng dây sinh công nên cơ năng của con lắc không được bảo toàn.',
        `Bỏ qua lực cản, tốc độ quả nặng ở vị trí thấp nhất là ${u('2,0', 'm/s')}.`,
        `Thực tế, sau khi qua vị trí thấp nhất, quả nặng chỉ lên tới độ cao ${u('0,18', 'm')} ở phía bên kia; công của lực cản trong lượt đi này là ${u('−0,04', 'J')}.`]), lines(8))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: C &nbsp;|&nbsp; D2: 4,9 &nbsp;|&nbsp; D3: a) Đúng · b) Đúng · c) Đúng · d) Sai &nbsp;|&nbsp; D4: 1,9 &nbsp;|&nbsp; D5: B &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Đúng</div>
${foot(9)}</section>`;
};
