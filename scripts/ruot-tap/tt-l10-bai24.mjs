// Ruột tập bố cục TÓM TẮT cho VL10 Bài 24 · Công suất (lesson 69) — theo mẫu bài 17 VL12 (bai14-tomtat.mjs), brief BRIEF-tom-tat.md (18/12/2026).
// Nguồn: content/lesson-samples/l10-cong-suat/theory.src.html (mục I–VI, 7 câu tl-quiz, 3 bẫy, bài toán mẫu thang máy 800 kg, thử thách ★–★★★)
// + scripts/data/bai-tap-mau/69.json (5 dạng). Bài không có PhET → QR trỏ video thí nghiệm leo cầu thang của bài. Đáp số tính bằng Python.
// Dùng: l10-bai24.mjs truyền { tomTat } vào K.dung; dựng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai24.mjs
import { hinhL10b24 as H } from './hinh-l10-bai24.mjs';

const VIDEO = 'https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-cong-suat-01-20261127.mp4';

export const traTT = 'công suất 1·1 · leo cầu thang 1·2 · đơn vị 2·1 · P = Fv 2·2 · dốc cầu 2·3 · bẫy 3·1 · bài mẫu 3·2 · dạng 1–2 → 7·1 · dạng 3–4 → 8·1 · dạng 5 → 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s) => nw(m(`\\mathrm{${s}}`));
  const g10 = nw(m('g=10\\ \\mathrm{m/s^2}'));
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (câu 1 sau Công suất trung bình, 2 sau Đơn vị, 3 sau P = Fv, 4–6 sau Bẫy, 7 sau Bài toán mẫu); không in đáp án
  const ktn = ktnTu({
    1: { de: `Thang máy nâng đều nhóm học sinh tổng khối lượng ${u('200\\ kg')} lên cao ${u('6\\ m')} trong ${u('4\\ s')} (${g10}). Công suất trung bình của lực nâng là`, ops: [u('12\\,000\\ W'), u('300\\ W'), u('3\\,000\\ W'), u('48\\,000\\ W')] },
    2: { de: `Động cơ ghi 2 mã lực Pháp (CV), ${u('1\\ CV=736\\ W')}. Công suất của động cơ khoảng`, ops: [u('1{,}47\\ kW'), u('368\\ W'), u('14{,}7\\ kW'), u('2\\ kW')] },
    3: { de: `Ô tô chạy đều ${u('72\\ km/h')}, lực kéo của động cơ ${u('1\\,500\\ N')}. Công suất tức thời của động cơ là`, ops: [u('108\\ kW'), u('75\\ W'), u('30\\ W'), u('30\\ kW')] },
    4: { de: `Máy A có công suất ${u('5\\ kW')}, chạy ${u('10\\ s')}. Máy B có công suất ${u('1\\ kW')}, chạy ${u('100\\ s')}. Nhận xét nào đúng?`, ops: ['Máy A có công suất lớn hơn nên cũng sinh công lớn hơn.', 'Công suất của A lớn hơn, nhưng công của B lớn hơn.', 'Máy B sinh nhiều công hơn nên công suất của B cũng lớn hơn.', 'Không so sánh được công suất vì hai máy chạy thời gian khác nhau.'], doc: true },
    5: { de: `Bóng đèn ghi ${u('100\\ W')} bật liên tục 10 giờ. Điện năng tiêu thụ là`, ops: [u('1\\ kWh'), u('10\\ kWh'), u('1\\,000\\ kWh'), u('100\\ W')] },
    6: { de: 'Xe máy chạy hết công suất trên đường bằng, rồi gặp dốc dài. Người lái vẫn giữ ga hết cỡ và giảm số, xe chạy chậm lại. Lí do đúng là', ops: [`Giảm số làm ${m('F')} tăng nên ${m('P=Fv')} vượt mức tối đa.`, `Lên dốc ${m('v')} giảm nên theo ${m('P=Fv')} công suất động cơ giảm.`, `Công suất có hạn, ${m('P=Fv')} nên ${m('F')} lớn thì ${m('v')} nhỏ.`, 'Chạy chậm thì dốc kéo xe xuống yếu đi nên xe lên dễ hơn.'], doc: true },
    7: { de: `Thang máy ở bài toán mẫu (${u('800\\ kg')} lên ${u('15\\ m')}). Động cơ có công suất tối đa ${u('6\\ kW')}, nâng đều, bỏ qua mất mát. Thời gian ngắn nhất để nâng lên là`, ops: [u('2{,}5\\ s'), u('0{,}05\\ s'), u('30\\ s'), u('20\\ s')] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, công suất trung bình, thí nghiệm leo cầu thang -->
<section class="page">
${head('BÀI 24 · CÔNG SUẤT', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu được công suất là gì; tính ${m('P=A/t')}</div>
<div style="margin:.3mm 0"><span class="ck"></span>Đổi W, kW, MW, mã lực; biết <b>kWh</b> đo đại lượng nào</div>
<div style="margin:.3mm 0"><span class="ck"></span>Dùng ${m('P=Fv')} cho công suất tức thời; giải thích vì sao xe lên dốc phải giảm số</div>
<div style="margin:.3mm 0"><span class="ck"></span>Phân biệt <b>công</b> với <b>công suất</b> khi so sánh hai máy</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 48mm"><div>
<p style="margin:0 0 1mm">Một chung cư có hai thang máy. Cả hai nâng cùng một thùng hàng ${u('500\\ kg')} từ mặt đất lên sàn cao ${u('20\\ m')}. Thang A mất ${u('10\\ s')}, thang B mất ${u('20\\ s')}. Điều gì khác nhau giữa hai thang?</p>
<div class="opt"><span class="b">A</span><span>Công của thang A lớn hơn, vì nó nâng nhanh hơn</span></div>
<div class="opt"><span class="b">B</span><span>Công bằng nhau, thang A sinh công nhanh hơn</span></div>
<div class="opt"><span class="b">C</span><span>Công của thang B lớn hơn, vì nó làm việc lâu hơn</span></div>
<div class="opt"><span class="b">D</span><span>Hai thang giống hệt nhau, vì cùng nâng một thùng</span></div>
<div class="ln"><b>Dự đoán:</b></div>
</div>${H.haiThangMay('Cùng thùng, cùng độ cao; A hết 10 s, B hết 20 s.')}</div>
<h3><i>3</i>Công suất trung bình</h3>${tag('1·1')}
<div class="tt-ly">
<ul>
<li><b>Công suất</b> đặc trưng cho <b>tốc độ sinh công</b>: bằng công sinh ra trong một đơn vị thời gian.</li>
</ul>
<div class="fx"><div class="ten">Công suất trung bình</div>
<div><span class="big" style="font-size:6mm">${m('P=\\dfrac{A}{t}')}</span></div>
<ul class="dn"><li><span class="ky">${m('P')}</span><span>công suất trung bình (W)</span></li><li><span class="ky">${m('A')}</span><span>công sinh ra (J)</span></li><li><span class="ky">${m('t')}</span><span>thời gian sinh công (s)</span></li></ul></div>
<div class="vd"><b>Ví dụ:</b> hai thang máy ở phần Dự đoán (${g10}): cả hai thang ${m('A=500\\cdot10\\cdot20=100\\,000\\ \\mathrm{J}')}. Thang A: ${m('P=100\\,000/10=10\\,000\\ \\mathrm{W}')}; thang B: ${m('P=5\\,000\\ \\mathrm{W}')}. Cùng công, xong nhanh hơn thì công suất lớn hơn.</div>
<ul><li>Với mọi nguồn năng lượng, ${m('P')} là năng lượng phát ra hoặc tiêu thụ mỗi giây: đèn ${u('10\\ W')} tiêu thụ 10 J điện mỗi giây.</li></ul>
</div>
${ktn([1])}
<h3><i>4</i>Thí nghiệm: leo cầu thang</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> bạn ${u('50\\ kg')} leo cầu thang cao ${u('3{,}0\\ m')} bốn lần, lần sau nhanh hơn lần trước; bạn khác bấm giờ.</li>
<li><b>Thấy:</b> ${m('t')} giảm từ ${u('12{,}0\\ s')} xuống ${u('4{,}0\\ s')}.</li>
<li><b>Rút ra:</b> công ${m('A=mgh=50\\cdot10\\cdot3{,}0=1\\,500\\ \\mathrm{J}')} như nhau ở cả bốn lần; chỉ ${m('t')} đổi nên ${m('P=A/t')} tăng khi ${m('t')} giảm.</li>
<li>Bấm tay sai ${u('0{,}3\\ s')}: 2,5 % của ${u('12{,}0\\ s')} nhưng 7,5 % của ${u('4{,}0\\ s')}; ${m('t')} càng ngắn, sai số tương đối càng lớn.</li>
</ul></div>${H.cauThang()}</div>
<table class="gon" style="text-align:center"><tr><th>Lần</th><th>1</th><th>2</th><th>3</th><th>4</th></tr>
<tr><td>${m('t')} (s)</td><td>12,0</td><td>8,5</td><td>6,0</td><td>4,0</td></tr>
<tr><td>${m('P')} (W)</td><td>125</td><td>176</td><td>250</td><td>375</td></tr></table>

${foot(1)}</section>

<!-- TRANG 2: đơn vị, P = Fv, thí nghiệm dốc cầu -->
<section class="page">
${head('ĐƠN VỊ · LỰC VÀ VẬN TỐC')}
<h3><i>1</i>Đơn vị công suất</h3>${tag('2·1')}
<div class="tt-ly">
<table class="gon"><tr><th>Đơn vị</th><th>Bằng</th><th>Đơn vị</th><th>Bằng</th></tr>
<tr><td>oát (W)</td><td>${m('1\\ \\mathrm{J/s}')}</td><td>mã lực Pháp (CV)</td><td>${m('736\\ \\mathrm{W}')}</td></tr>
<tr><td>kilôoát (kW)</td><td>${m('10^{3}\\ \\mathrm{W}')}</td><td>mã lực Anh (HP)</td><td>${m('746\\ \\mathrm{W}')}</td></tr>
<tr><td>mêgaoát (MW)</td><td>${m('10^{6}\\ \\mathrm{W}')}</td><td>kilôoát giờ (kWh)</td><td><b>đơn vị công</b>: ${m('3{,}6\\cdot10^{6}\\ \\mathrm{J}')}</td></tr></table>
<ul>
<li>Thang A ở phần Dự đoán: ${m('P=10\\ \\mathrm{kW}')}, tương đương ${m('10\\,000/736\\approx13{,}6')} mã lực Pháp.</li>
<li>Thiết bị ${u('1\\ kW')} chạy 1 giờ tiêu thụ ${m('1\\ \\mathrm{kWh}=3\\,600\\,000\\ \\mathrm{J}')}. Hoá đơn tiền điện tính theo đơn vị này.</li>
</ul>
</div>
${ktn([2])}
<h3><i>2</i>Công suất, lực và vận tốc</h3>${tag('2·2')}
<div class="tt-ly">
<ul><li>Lực ${m('F')} không đổi, cùng hướng độ dịch chuyển: ${m('A=Fd=F\\,v_{tb}\\,t')}. Chia cho ${m('t')}:</li></ul>
<div class="fx"><div class="ten">Công suất, lực và vận tốc</div>
<div><span class="big" style="font-size:6mm">${m('P=\\dfrac{A}{t}=F\\,v_{tb}')}</span> &nbsp;<span class="hint">lực không đổi, cùng hướng chuyển động</span></div>
<ul class="dn"><li><span class="ky">${m('F')}</span><span>lực (N)</span></li><li><span class="ky">${m('v_{tb}')}</span><span>vận tốc trung bình (m/s)</span></li></ul></div>
<ul>
<li>Khoảng thời gian rất nhỏ: ${m('v_{tb}')} thành vận tốc tức thời, ${m('P=Fv')} là <b>công suất tức thời</b>; đúng cả khi ${m('F')} thay đổi, miễn ${m('F')} cùng hướng ${m('v')}.</li>
<li>Xe đạp điện ${u('250\\ W')} chạy ${m('18\\ \\mathrm{km/h}=5\\ \\mathrm{m/s}')}: lực kéo tối đa ${m('F=P/v=250/5=50\\ \\mathrm{N}')}; nhanh gấp đôi thì chỉ còn ${u('25\\ N')}.</li>
<li>Lên dốc cần ${m('F')} lớn hơn (thắng thêm thành phần trọng lực dọc dốc). Công suất tối đa gần như cố định nên ${m('v=P/F')} nhỏ: xe đi chậm lại.</li>
<li><span class="hint">Đọc thêm:</span> lực hợp với vận tốc góc ${m('\\alpha')} thì ${m('P=Fv\\cos\\alpha')}; lực vuông góc vận tốc có ${m('P=0')}.</li>
</ul>
</div>
<h3><i>3</i>Thí nghiệm: đạp xe lên dốc cầu</h3>${tag('2·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> lên dốc cầu, lần đầu giữ nguyên số đang đi trên đường bằng, lần sau giảm số (số nhẹ).</li>
<li><b>Thấy:</b> giữ số cũ, chân ấn hết sức mà xe chậm dần, dễ phải dừng; số nhẹ thì chân ấn vừa sức, xe lên hết dốc dù chậm.</li>
<li><b>Rút ra:</b> người đạp có công suất giới hạn nên ${m('P=Fv')} gần như cố định. ${m('F')} là lực đẩy xe tiến lên: số nhẹ cho ${m('F')} lớn, đổi lại ${m('v')} nhỏ.</li>
</ul></div>${H.duongFv()}</div>
<table class="gon" style="text-align:center"><tr><th>Xe máy ${u('6\\ kW')}: ${m('v')} (m/s)</th><th>20</th><th>10</th><th>5</th><th>2</th></tr>
<tr><td>${m('F')} lớn nhất (N)</td><td>300</td><td>600</td><td>1 200</td><td>3 000</td></tr></table>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: bẫy, bài toán mẫu -->
<section class="page">
${head('BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Công suất lớn là công lớn.”</b> Sai: ${m('A=Pt')} còn phụ thuộc thời gian. Công suất đo sinh công nhanh hay chậm (W); công là tổng việc đã làm (J). So công của hai máy phải tính ${m('A=Pt')} cho từng máy.</span></div>
<div class="trap"><span><b>“kWh là đơn vị công suất.”</b> Sai: kW nhân giờ ra kWh, là đơn vị <b>công</b> (điện năng trên hoá đơn). Đèn ${u('40\\ W')} bật ${u('5\\ h')}: ${m('40\\cdot5=200\\ \\mathrm{Wh}=0{,}2\\ \\mathrm{kWh}')}.</span></div>
<div class="trap"><span><b>“Xe lên dốc chạy chậm vì động cơ yếu đi.”</b> Sai: ${m('P_{\\max}')} vẫn như trên đường bằng; lên dốc lực cản lớn hơn (thêm thành phần trọng lực dọc mặt dốc), cần ${m('F')} lớn nên ${m('v=P/F')} nhỏ. Giảm số là đổi vận tốc lấy lực kéo, không tạo thêm công suất.</span></div></div>
${ktn([4, 5, 6])}
<h3><i>2</i>Bài toán mẫu: thang máy ${u('800\\ kg')}</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div>
<p style="margin-top:0">Cabin cùng người và đồ nặng ${u('800\\ kg')}, nâng đều lên cao ${u('15\\ m')} trong ${u('30\\ s')}. Bỏ qua ma sát và đối trọng, ${g10}. Tìm công của lực kéo, công suất trung bình, rồi kiểm lại bằng ${m('P=Fv')}.</p>
<p><b>Lời giải:</b> nâng đều nên ${m('a=0')}, lực kéo ${m('F=mg=8\\,000\\ \\mathrm{N}')}.</p>
<p>${m('A=Fd=8\\,000\\cdot15=120\\,000\\ \\mathrm{J}=120\\ \\mathrm{kJ}')}</p>
<p>${m('P=A/t=120\\,000/30=4\\,000\\ \\mathrm{W}=4\\ \\mathrm{kW}')} (khoảng 5,4 mã lực Pháp)</p>
<p>Kiểm: ${m('v=15/30=0{,}5\\ \\mathrm{m/s}')}; ${m('Fv=8\\,000\\cdot0{,}5=4\\,000\\ \\mathrm{W}')}, khớp ${m('A/t')}.</p>
<p>Biết ${m('P')}, cần tìm ${m('t')}: đổi vế thành ${m('t=A/P')}.</p>
</div>${H.cabin()}</div>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Công suất là gì? Viết công thức, nêu đơn vị từng đại lượng.', 4)}
${cot('<b>2.</b> 1 W bằng gì? Nêu kW, MW, mã lực.', 4)}
${cot('<b>3.</b> kWh là đơn vị của đại lượng nào? Bằng bao nhiêu jun?', 3)}
${cot('<b>4.</b> Công suất liên hệ thế nào với lực và vận tốc? Điều kiện?', 4)}
${cot('<b>5.</b> Công suất tức thời khác công suất trung bình ở đâu?', 3)}
${cot('<b>6.</b> Vì sao xe lên dốc phải giảm số?', 4)}
${foot(4)}</section>
<section class="page trong"><!-- trang ghi chép tự do: dòng chấm 8 mm phủ kín trang -->
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, video thí nghiệm (bài không có PhET) -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
<div class="fig-side" style="grid-template-columns:1fr 42mm"><div>${thuThach([
    ['★', `Lực ${u('200\\ N')} kéo vật đều ${u('5\\ m')} theo hướng của lực trong ${u('10\\ s')}. Công suất của lực kéo?`, 2],
    ['★★', `Ô tô ${u('60\\ kW')} chạy đều ${u('15\\ m/s')} trên đường bằng. Lực cản bằng bao nhiêu? Cùng công suất, chạy ${u('30\\ m/s')} thì lực kéo lớn nhất bằng bao nhiêu?`, 4],
    ['★★★', `Ô tô ${u('60\\ kW')} chạy đều ${u('20\\ m/s')} trên đường bằng. Lên dốc, lực cản tổng cộng tăng gấp 3, công suất giữ nguyên. Vận tốc lên dốc bằng bao nhiêu?`, 5],
  ])}</div>${H.xeDoc('Lên dốc: lực kéo, lực cản, trọng lực.', 'dài', 'cao')}</div>
<h3><i>3</i>Video thí nghiệm</h3>
${phet([[VIDEO, 'Leo cầu thang bốn lần: bấm giờ và tính công suất', wl('Dự đoán (lần 4 gấp mấy lần lần 1):', 1) + wl('Thấy:', 2)]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để giáo viên giải mẫu trên lớp -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Công, công suất và đổi đơn vị ★</h3>${tag('7·1')}
${vd('Phần I', `Một máy bơm nước có công suất ${u('2{,}0\\ kW')}, hoạt động liên tục 3,0 giờ. Công máy bơm sinh ra là`
  + p1([u('6{,}0\\ kWh.'), u('1{,}5\\ kWh.'), u('6\\,000\\ kWh.'), u('0{,}67\\ kWh.')]), 0)}
${tl('Phần III', `Một động cơ ghi ${u('10\\ CV')} chạy liên tục 30 phút. Lấy ${u('1\\ CV=736\\ W')}, ${u('1\\ kWh=3{,}6\\cdot10^{6}\\ J')}. Công động cơ sinh ra là ${m('x\\cdot10^{7}\\ \\mathrm{J}')}. Tìm ${m('x')} <i>(làm tròn kết quả đến chữ số hàng phần trăm)</i>.`, lines(3) + p3())}
<h3><i>2</i>Dạng 2 · Công suất trung bình khi kéo và khi nâng ★</h3>${tag('7·2')}
${vd('Phần II', `Một người kéo đều thùng hàng trên sàn ngang bằng lực ${u('120\\ N')} cùng hướng chuyển động, thùng đi ${u('15\\ m')} trong ${u('20\\ s')}; rồi nâng đều thùng ${u('24\\ kg')} lên giá cao ${u('1{,}5\\ m')} trong ${u('3{,}0\\ s')}. Lấy ${g10}.`
  + p2([`Công của lực kéo là ${u('1\\,800\\ J')}.`,
        `Công suất trung bình khi kéo là ${u('90\\ W')}.`,
        `Khi nâng đều, lực nâng có độ lớn ${u('24\\ N')}.`,
        'Công suất trung bình khi nâng nhỏ hơn khi kéo.']),4)}
${tl('Phần III', `Một người nâng đều bao xi măng ${u('50\\ kg')} lên cao ${u('2{,}4\\ m')} trong ${u('4{,}0\\ s')}. Lấy ${g10}. Công suất trung bình của lực nâng là bao nhiêu oát?`, lines(3) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Công suất tức thời ${m('P=Fv')} ★★</h3>${tag('8·1')}
${vd('Phần I', `Một xe máy điện chạy đều trên đường ngang với tốc độ ${u('36\\ km/h')}, lực kéo của động cơ ${u('150\\ N')} cùng hướng chuyển động. Công suất tức thời của động cơ là`
  + p1([u('5\\,400\\ W.'), u('15\\ W.'), u('1\\,500\\ W.'), u('4{,}17\\ W.')]), 0)}
${tl('Phần II', `Một ô tô chạy đều ${u('54\\ km/h')} trên đường ngang, lực kéo của động cơ ${u('2\\,000\\ N')} cùng hướng chuyển động. Sau đó xe tăng tốc; lúc tốc độ đạt ${u('72\\ km/h')} thì lực kéo là ${u('1\\,800\\ N')}.`
  + p2([`Khi chạy đều, công suất tức thời của động cơ là ${u('30\\ kW')}.`,
        `Trong 10 phút chạy đều, động cơ sinh công ${m('1{,}8\\cdot10^{7}\\ \\mathrm{J}')}.`,
        `Lúc tốc độ ${u('72\\ km/h')}, công suất tức thời là ${u('129{,}6\\ kW')}.`,
        `Lúc tốc độ ${u('72\\ km/h')}, công suất tức thời nhỏ hơn lúc chạy đều ${u('54\\ km/h')}.`]), lines(4))}
<h3><i>4</i>Dạng 4 · Động cơ nâng vật: vận tốc lớn nhất, thời gian ngắn nhất ★★</h3>${tag('8·2')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần III', `Một cần cẩu tháp có động cơ công suất ${u('22{,}5\\ kW')} nâng đều một kiện vật liệu ${u('750\\ kg')} từ mặt đất lên cao ${u('30\\ m')}. Coi toàn bộ công suất của động cơ dùng để nâng kiện. Lấy ${g10}. Thời gian ngắn nhất để nâng kiện lên ${u('30\\ m')} là bao nhiêu giây?`, 5)}${H.canCau('Nâng đều: lực căng cáp bằng trọng lượng kiện.')}</div>
${tl('Phần III', `Động cơ thang máy có công suất tối đa ${u('20\\ kW')}, nâng đều cabin cùng người khối lượng ${u('1\\,500\\ kg')}. Bỏ qua mất mát, lấy ${g10}. Vận tốc nâng lớn nhất là bao nhiêu mét trên giây? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(3) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Xe lên dốc với công suất tối đa ★★★</h3>${tag('9·1')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần II', `Một ô tô tải ${m('4{,}5')} tấn có công suất tối đa ${u('36\\ kW')}. Tổng lực cản ${u('1\\,800\\ N')}, coi không đổi cả trên đường ngang lẫn khi lên dốc. Lấy ${g10}. Dốc có độ dốc 6 % (đi ${u('100\\ m')} theo mặt dốc thì lên cao ${u('6\\ m')}).`
  + p2([`Chạy đều trên đường ngang với công suất tối đa, vận tốc của xe là ${u('20\\ m/s')}.`,
        `Khi xe lên dốc đều, lực kéo của động cơ là ${u('2\\,700\\ N')}.`,
        `Lên dốc đều với công suất tối đa, vận tốc của xe là ${u('8\\ m/s')}.`,
        `Đoạn dốc dài ${u('500\\ m')} thì xe đi hết trong ${u('25\\ s')}.`]), 6)}${H.xeDoc()}</div>
${tl('Phần III', `Một ô tô ${m('2{,}0')} tấn có công suất tối đa ${u('30\\ kW')}, tổng lực cản ${u('1\\,600\\ N')} không đổi. Lấy ${g10}. Xe lên dốc đều với công suất tối đa; dốc có ${m('\\sin\\alpha=0{,}05')} (đi ${u('100\\ m')} theo mặt dốc thì lên cao ${u('5\\ m')}). Vận tốc lên dốc là bao nhiêu mét trên giây? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(3) + p3())}
<h3><i>6</i>Bài tổng hợp: thang máy chung cư</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–4', `Thang máy chung cư: cabin cùng người khối lượng ${u('800\\ kg')}, động cơ có công suất tối đa ${u('6{,}0\\ kW')}, nâng đều lên cao ${u('15\\ m')}. Bỏ qua mất mát; lấy ${g10}, ${u('1\\ CV=736\\ W')}.`
  + p2([`Lực kéo của cáp khi nâng đều là ${u('8\\,000\\ N')}.`,
        `Vận tốc nâng lớn nhất là ${u('1{,}33\\ m/s')}.`,
        `Thời gian ngắn nhất để nâng cabin lên ${u('15\\ m')} là ${u('30\\ s')}.`,
        'Công suất tối đa của động cơ xấp xỉ 8,2 mã lực Pháp.']), lines(5))}
${tl('Phần III · gộp dạng 3, 5', `Xe máy cùng người khối lượng ${u('150\\ kg')}, công suất tối đa ${u('6{,}0\\ kW')}, tổng lực cản ${u('200\\ N')} không đổi; lấy ${g10}. Xe lên đều một dốc có ${m('\\sin\\alpha=0{,}10')}, dài ${u('300\\ m')}, với công suất tối đa. Thời gian đi hết dốc là bao nhiêu giây? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(4) + p3())}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 1,32 &nbsp;|&nbsp; D2: 300 &nbsp;|&nbsp; D3: a) Đúng · b) Đúng · c) Sai · d) Sai &nbsp;|&nbsp; D4: 1,33 &nbsp;|&nbsp; D5: 11,5 &nbsp;|&nbsp; Tổng hợp Phần II: a) Đúng · b) Sai · c) Sai · d) Đúng &nbsp;|&nbsp; Tổng hợp Phần III: 17,5</div>
${foot(9)}</section>`;
};
