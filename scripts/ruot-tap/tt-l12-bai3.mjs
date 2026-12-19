// Bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bài 17 VL12 bai14-tomtat.mjs) cho VL12 Bài 3 · Nội năng. Định luật 1 của nhiệt động lực học (lesson 4).
// Nguồn: content/lesson-samples/l12-noi-nang-dl1/theory.src.html (mục 1–5, số liệu bơm xe/Joule/bếp điện, tl-quiz Câu 1–5, ba bẫy, thử thách, PhET)
// + scripts/data/bai-tap-mau/4.json (5 dạng). Hình: hinh-l12-bai3.mjs (dùng lại, không vẽ mới).
// Bật: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l12-bai3.mjs → out/ruot-tap-vl12-bai3-tomtat.pdf
// Đáp số tính bằng Python 18/12/2026 (c nước 4 200, c nhôm 880, c chì 130 J/(kg·K)):
//   Tự làm: D1 B (Δt = 520/(0,20·130) = 20 K) · D2 20 (160 − 140) · D3 30 (Q = ΔU − A = −20 + 50 = +30 J) · D4 2,2 (6000 − 0,3·4200·3 = 2220 J)
//   · D5 1,6 (toả 800 J, 1,2·10⁶/600 = 2000 chu trình, 1,6 MJ) · tổng hợp Đ S Đ Đ (ΔU nén 250, giãn 200, thải −450).
//   Ví dụ (không in đáp án): D1 Đ Đ S Đ · D2 90 · D3 Đ S Đ S · D4 2250 · D5 27.
//   Bài toán mẫu bơm xe đạp (web mục V, thêm 19/12): A = +60 J, Q = −15 J → ΔU = +45 J.
//   Bảng: Joule n = 20 → 7840/(0,4·4,5) = 4 356; bếp điện τ = 80 s → 40 000/(0,5·18,1) = 4 420. Thử thách: 378 000 J · 46 °C · 3,34·10⁵ J/kg.
import { hinhL12b3 as H } from './hinh-l12-bai3.mjs';

export const traTT = 'nội năng 1·1 · hai cách 1·2 · bơm xe 2·1 · Joule 2·2 · nhiệt lượng 2·3 · định luật 1 3·1 · bếp điện 3·2 · bẫy 3·3 · bài toán mẫu 3·4 · dạng 1–2 → 7·1 · dạng 3–4 → 8·1 · dạng 5 → 9·1 · tổng hợp → 9·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const P = (n) => n + K.off;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const u = (x, d) => `<span class="nw">${x}&nbsp;${d}</span>`;
  const J = (x) => u(x, 'J');
  const oC = (x) => u(x, '°C');
  const kg = (x) => u(x, 'kg');
  const cDv = m('\\mathrm{J/(kg{\\cdot}K)}');
  const dU = m('\\Delta U'), A = m('A'), Q = m('Q');
  const ktn = ktnTu({
    1: { de: `Hai miếng sắt cùng khối lượng: miếng ngoài nắng ${oC('45')}, miếng trong bóng râm ${oC('30')}. Kết luận nào đúng về nội năng?`, ops: ['Miếng trong bóng râm lớn hơn, vì giữ nhiệt tốt hơn.', 'Bằng nhau, vì cùng là sắt, cùng khối lượng.', 'Miếng ngoài nắng lớn hơn, vì phân tử chuyển động nhanh hơn.'], doc: true },
    2: { de: 'Về hai thí nghiệm trên, phát biểu nào <b>sai</b>?', ops: ['Bơm nhanh, đáy ống bơm nóng nhất.', 'Công và nhiệt lượng tương đương, cộng được với nhau.', 'Ống bơm nóng chủ yếu do pit-tông cọ xát thành ống.', 'Sờ thân bơm không biết được nhiệt độ khí bên trong.'], doc: true },
    3: { de: `Cần bao nhiêu nhiệt lượng để đun ${kg('2')} nước từ ${oC('25')} lên ${oC('100')}? Lấy <span class="nw">${m('c=4\\,200')} ${cDv}</span>.`, ops: [J('210 000'), J('630 000'), J('840 000'), J('8 400')] },
    4: { de: `Khí trong xilanh nhận nhiệt ${J('100')}; khí giãn nở sinh công ${J('60')}. Độ biến thiên nội năng của khí là`, ops: [J('+160'), J('−40'), J('+60'), J('+40')] },
    5: { de: `Khí bị nén, nhận công ${J('90')}, đồng thời toả ra môi trường ${J('30')}. Độ biến thiên nội năng của khí là`, ops: [J('+120'), J('+60'), J('−60'), J('−120')] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, nội năng, hai cách làm biến đổi nội năng -->
<section class="page">
${head('BÀI 2 · NỘI NĂNG · ĐỊNH LUẬT 1 NHIỆT ĐỘNG LỰC HỌC', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu được nội năng là gì và hai cách làm nội năng biến đổi</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính được nhiệt lượng ${m('Q=mc\\Delta t')}</div>
<div style="margin:.3mm 0"><span class="ck"></span>Vận dụng định luật 1 ${m('\\Delta U=A+Q')} với đúng quy ước dấu</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card">
<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>
<p style="margin:0 0 1mm">Hai ấm nước đều ở ${oC('60')}: ấm A chứa 200 g, ấm B chứa 2 kg. So với ấm A, ấm B có nội năng</p>
<div class="opt"><span class="b">A</span><span>Bằng nhau, vì nội năng chỉ do nhiệt độ quyết định</span></div>
<div class="opt"><span class="b">B</span><span>Lớn hơn, vì cùng nhiệt độ nhưng nhiều phân tử hơn</span></div>
<div class="opt"><span class="b">C</span><span>Nhỏ hơn, vì nhiều nước thì phân tử chậm hơn</span></div>
<div class="opt"><span class="b">D</span><span>Không so sánh được</span></div>
</div>${H.haiAm()}</div>
<div class="ln"><b>Dự đoán:</b></div>
</div>
<h3><i>3</i>Nội năng</h3>${tag('1·1')}
<div class="tt-ly">
<div class="chot"><div class="nhan">Nội năng</div>Nội năng ${m('U')} của một vật là tổng động năng và thế năng của các phân tử cấu tạo nên vật. Đơn vị: jun (J).</div>
<ul><li>Nội năng phụ thuộc <b>nhiệt độ</b> và <b>thể tích</b> của vật (thể tích đổi thì khoảng cách phân tử đổi, thế năng phân tử đổi).</li></ul>
<ul><li>Cùng chất, cùng nhiệt độ: khối lượng càng lớn thì nội năng càng lớn. Đang nóng chảy hay sôi, nhiệt độ đứng yên nhưng nội năng vẫn tăng.</li></ul>
<ul><li>Không đo trực tiếp được nội năng, chỉ đo được <b>độ biến thiên</b> ${dU} qua công và nhiệt lượng.</li></ul>
</div>
${ktn([1])}
<h3><i>4</i>Hai cách làm biến đổi nội năng</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li><b>Thực hiện công</b> (hình a): có lực làm vật dịch chuyển hoặc đổi thể tích. Vật nhận công thì nội năng tăng; vật sinh công thì nội năng giảm.</li>
<li><b>Truyền nhiệt</b> (hình b): xảy ra khi hai vật chênh nhiệt độ. Vật thu nhiệt thì nội năng tăng; vật toả nhiệt thì giảm. Phần nội năng truyền đi là <b>nhiệt lượng</b> ${Q}.</li>
</ul></div>${H.haiCach()}</div>
${foot(1)}</section>

<!-- TRANG 2: thí nghiệm bơm xe, thí nghiệm Joule, nhiệt lượng -->
<section class="page">
${head('THÍ NGHIỆM · NHIỆT LƯỢNG · ĐỊNH LUẬT 1')}
<h3><i>1</i>Thí nghiệm: bơm xe bằng tay, nóng ở đâu?</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 38mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> bơm nhanh khoảng 30 giây (40–50 lần ấn), sờ thân ống bơm ở phần trên, giữa, đáy; nghỉ cho nguội rồi bơm cùng số lần nhưng thật chậm. Coi mỗi lần ấn nhanh khí không kịp trao đổi nhiệt (${m('Q\\approx0')}).</li>
<li><b>Thấy:</b> bơm nhanh thì phần đáy, gần van, nóng nhất; bơm chậm thì chỉ hơi ấm.</li>
<li><b>Rút ra:</b> khí bị nén nhận công (${m('A>0')}) nên nội năng tăng, khí nóng lên rồi truyền nhiệt ra thân bơm. Ma sát pit-tông xảy ra dọc cả ống nên không giải thích được vì sao đáy nóng nhất.</li>
</ul></div>${H.bomXe()}</div>
<h3><i>2</i>Thí nghiệm Joule: quả nặng quay cánh khuấy</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Quả nặng ${m('M=20')} kg rơi ${m('h=2{,}00')} m, lặp ${m('n')} lần; dây quay cánh khuấy trong ${kg('0,400')} nước cách nhiệt. Không đun, công ${m('A=nMgh')} (${m('g=9{,}8\\ \\mathrm{m/s^2}')}) làm nước nóng thêm ${m('\\Delta t')}. Số liệu minh hoạ, không phải số đo của Joule.</li>
</ul></div>${H.joule()}</div>
<table class="gon"><tr><th>${m('n')}</th><td>5</td><td>10</td><td>15</td><td>20</td></tr>
<tr><th>${m('A')} (J)</th><td>1 960</td><td>3 920</td><td>5 880</td><td>7 840</td></tr>
<tr><th>${m('\\Delta t')} (K)</th><td>1,13</td><td>2,25</td><td>3,38</td><td>4,50</td></tr>
<tr><th>${m('A/(m\\Delta t)')} (${cDv})</th><td>4 336</td><td>4 356</td><td>4 349</td><td>4 356</td></tr></table>
<div class="tt-ly"><ul><li><b>Rút ra:</b> tỉ số ${m('A/(m\\Delta t)')} gần như không đổi và gần nhiệt dung riêng của nước: <b>công và nhiệt lượng tương đương, cộng được với nhau</b>.</li></ul></div>
${ktn([2])}
<h3><i>3</i>Nhiệt lượng, nhiệt dung riêng</h3>${tag('2·3')}
<div class="tt-ly">
<div class="fx"><div class="ten">Nhiệt lượng vật thu vào hoặc toả ra</div><div class="fxl">${m('Q=mc\\left(t_2-t_1\\right)=mc\\Delta t')}</div>
<ul class="dn"><li><span class="ky">${m('Q,\\ m')}</span><span>nhiệt lượng (J); khối lượng vật (kg)</span></li><li><span class="ky">${m('c')}</span><span>nhiệt dung riêng của chất (${cDv})</span></li><li><span class="ky">${m('\\Delta t')}</span><span>độ biến thiên nhiệt độ ${m('t_2-t_1')}, tính theo °C hay K đều như nhau</span></li></ul></div>
<ul><li><b>Nhiệt dung riêng</b> ${m('c')} của một chất là nhiệt lượng cần để 1 kg chất đó tăng thêm 1 K.</li></ul>
</div>
<table class="gon"><tr><th>Chất</th><td>nước</td><td>nước đá</td><td>không khí</td><td>đất</td><td>sắt</td><td>đồng</td><td>chì</td></tr>
<tr><th>${m('c')} (${cDv})</th><td>4 200</td><td>2 100</td><td>1 000</td><td>800</td><td>440</td><td>380</td><td>130</td></tr></table>
<div class="tt-ly"><ul><li>${m('c')} lớn thì khó nóng, khó nguội: nước dùng làm mát động cơ.</li></ul></div>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: định luật 1, đo c bằng bếp điện, bẫy (không tiêu đề trang: chảy liền sau mục Nhiệt lượng) -->
<section class="page">
<h3><i>1</i>Định luật 1 nhiệt động lực học</h3>${tag('3·1')}
<div class="tt-ly">
<div class="fx"><div class="ten">Định luật 1 nhiệt động lực học</div><div class="fxl">${m('\\Delta U=A+Q')}</div>
<ul class="dn"><li><span class="ky">${dU}</span><span>độ biến thiên nội năng của hệ (J)</span></li><li><span class="ky">${A}</span><span>công hệ nhận được (J)</span></li><li><span class="ky">${Q}</span><span>nhiệt lượng hệ nhận được (J)</span></li></ul></div>
</div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>Độ biến thiên nội năng của hệ bằng tổng công và nhiệt lượng mà hệ nhận được.</li>
<li><b>Quy ước dấu:</b> ${m('A>0')} hệ nhận công, ${m('A<0')} hệ sinh công; ${m('Q>0')} hệ thu nhiệt, ${m('Q<0')} hệ toả nhiệt. ${m('\\Delta U>0')}: nội năng tăng.</li>
</ul></div>${H.dauAQ()}</div>
<table class="gon"><tr><th>Quá trình của khí</th><th>${A} và ${Q}</th><th>Kết quả</th></tr>
<tr><td>Nén nhanh, không kịp trao đổi nhiệt</td><td>${m('A>0,\\ Q=0')}</td><td>${m('\\Delta U>0')}: khí nóng lên</td></tr>
<tr><td>Giãn nở, không trao đổi nhiệt</td><td>${m('A<0,\\ Q=0')}</td><td>${m('\\Delta U<0')}: khí lạnh đi</td></tr>
<tr><td>Đun trong bình kín, thể tích không đổi</td><td>${m('A=0,\\ Q>0')}</td><td>${m('\\Delta U>0')}: khí nóng lên</td></tr></table>
<div class="tt-ly"><ul><li><b>Động cơ nhiệt:</b> nguồn nóng cấp nhiệt ${m('Q_1')} → tác nhân giãn nở sinh công ${m('A')} → nguồn lạnh nhận nhiệt thừa ${m('Q_2')}.</li></ul></div>
<h3><i>2</i>Đo nhiệt dung riêng của nước bằng bếp điện</h3>${tag('3·2')}
<div class="tt-ly"><ul style="margin-top:0"><li>Đun ${kg('0,500')} nước trong nhiệt lượng kế, oát kế chỉ ${m('P=500\\ \\mathrm W')} nên sau ${m('\\tau')} giây bếp đưa vào ${m('Q=P\\tau')}; ${m('\\Delta t')} tính so với ${oC('25,0')}, ${m('c=\\dfrac{Q}{m\\Delta t}')}. Số liệu minh hoạ.</li></ul></div>
<table class="gon"><tr><th>${m('\\tau')} (s)</th><td>20</td><td>40</td><td>60</td><td>80</td></tr>
<tr><th>${m('t')} (°C)</th><td>29,6</td><td>34,1</td><td>38,6</td><td>43,1</td></tr>
<tr><th>${m('c')} (${cDv})</th><td>4 348</td><td>4 396</td><td>4 412</td><td>4 420</td></tr></table>
<div class="tt-ly"><ul><li><b>Rút ra:</b> ${m('c')} đo được lớn hơn 4 200 vì một phần nhiệt mất ra môi trường và làm nóng bình, nên ${m('\\Delta t')} đo nhỏ hơn lí tưởng; nước càng nóng thì mất càng nhiều nên ${m('c')} tăng dần.</li></ul></div>
${ktn([4])}
<h3><i>3</i>Ba cái bẫy hay sập</h3>${tag('3·3')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Vật nhiều nội năng hơn thì nóng hơn”.</b> Sai: nhiệt độ chỉ là mức chuyển động trung bình của mỗi phân tử, nội năng là tổng của cả khối. Miếng sắt nhỏ ${oC('1000')} có thể có nội năng nhỏ hơn bể nước ${oC('30')}.</span></div>
<div class="trap"><span><b>“Vật có nhiệt lượng 500 J”.</b> Sai: vật có <b>nội năng</b>; nhiệt lượng chỉ có trong lúc truyền nhiệt.</span></div>
<div class="trap"><span><b>Dấu của ${A}.</b> “Khí sinh công 80 J” là ${m('A=-80')} J, không phải ${m('+80')} J. Hệ nhận vào thì dương, mất đi thì âm.</span></div></div>
${ktn([5])}
<h3><i>4</i>Bài toán mẫu: bơm xe đạp</h3>${tag('3·4')}
<div class="tt-ly">
<p style="margin:0 0 1mm">Một lần ấn pit-tông bơm tay, người bơm thực hiện công 60 J lên khối khí trong bơm; cùng lúc khối khí truyền ra ngoài 15 J nhiệt lượng qua thành ống bơm. a) Tính độ biến thiên nội năng của khối khí. b) Khí nóng lên hay lạnh đi?</p>
<p style="margin:0"><b>Lời giải:</b> hệ là khối khí trong bơm.</p>
<ul style="margin-top:0"><li>Khí nhận công: ${m('A=+60')} J; khí toả nhiệt: ${m('Q=-15')} J.</li>
<li>a) ${m('\\Delta U=A+Q=60+(-15)=+45')} J. b) ${m('\\Delta U>0')}: nội năng tăng, khí nóng lên. Ra 75 J là đã quên dấu âm của ${Q}.</li></ul>
</div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Nội năng là gì, đơn vị, phụ thuộc những gì?', 4)}
${cot('<b>2.</b> Hai cách làm biến đổi nội năng; khi nào nội năng tăng?', 4)}
${cot('<b>3.</b> Công thức nhiệt lượng; nhiệt dung riêng cho biết gì?', 4)}
${cot(`<b>4.</b> Phát biểu định luật 1, viết hệ thức và quy ước dấu của ${A}, ${Q}.`, 5)}
${cot('<b>5.</b> Vì sao khí bị nén nhanh lại nóng lên?', 3)}
${cot(`<b>6.</b> Nhiệt kế đo °C thì ${m('\\Delta t')} có phải đổi sang K không? Vì sao?`, 3)}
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
    ['★', `Đun ${kg('1,5')} nước từ ${oC('20')} lên ${oC('80')}, nhiệt dung riêng của nước <span class="nw">${m('c=4\\,200')} ${cDv}</span>. Tính nhiệt lượng cần.`, 2],
    ['★★', `Khối nhôm 400 g ở ${oC('250')} thả vào ${kg('0,80')} nước ở ${oC('25')}. Nhiệt dung riêng của nhôm 880 ${cDv}, của nước 4 200 ${cDv}. Bỏ qua mất mát, tính nhiệt độ cân bằng.`, 4],
    ['★★★', `${kg('0,500')} nước đá ở ${oC('0')} đun bằng bếp 500 W: tan hết sau 334 s, suốt lúc đó nhiệt độ đứng yên ở ${oC('0')}. Vì sao nhiệt độ không tăng? Tính nhiệt lượng cần để làm tan hết 1 kg nước đá ở ${oC('0')}.`, 4]])}
<h3><i>3</i>Mô phỏng PhET <span class="hint">(đọc thêm)</span></h3>
${phet([['energy-forms-and-changes', 'Các dạng năng lượng: màn Phần giới thiệu, mở 2 bếp, đun Sắt và Gạch, rồi Nước và Dầu Olive', wl('Dự đoán: vật nào nóng nhanh hơn?', 1) + wl('Thấy, rút ra gì về nhiệt dung riêng:', 2)]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Nhận ra cách biến đổi nội năng ★</h3>${tag('7·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Một đĩa phanh bằng nhôm khối lượng ${kg('0,25')}, ở ${oC('25,0')}; nhiệt dung riêng của nhôm 880 ${cDv}. Khi phanh gấp, lực ma sát của má phanh thực hiện công ${J('4 400')} lên đĩa; thời gian phanh rất ngắn nên coi đĩa chưa kịp truyền nhiệt ra ngoài. Sau đó đĩa đang ở ${oC('45,0')} nguội dần về ${oC('25,0')}.</div>${H.phanhD1('Phanh rồi nguội.')}</div>`
  + p2(['Lúc phanh, nội năng của đĩa tăng bằng cách thực hiện công.',
        `Lúc phanh, độ biến thiên nội năng của đĩa là ${m('\\Delta U_1=+4\\,400')} J.`,
        `Lúc nguội, nhiệt lượng của đĩa là ${m('Q=+4\\,400')} J.`,
        'Từ trước lúc phanh đến khi nguội hẳn, nội năng của đĩa không đổi.']), 5)}
${tl('Phần I', `Búa đập nhiều lần lên một miếng chì khối lượng ${kg('0,20')}, tổng công ${J('520')}; chì chưa kịp truyền nhiệt ra ngoài. Nhiệt dung riêng của chì 130 ${cDv}. Nội năng của miếng chì tăng bằng cách nào và nhiệt độ chì tăng thêm bao nhiêu?`
  + p1(['Truyền nhiệt; tăng thêm 20 K.', 'Thực hiện công; tăng thêm 20 K.', 'Thực hiện công; tăng thêm 2 K.', 'Truyền nhiệt; tăng thêm 2 K.'], true), chon())}
<h3><i>2</i>Dạng 2 · Đặt dấu ${A}, ${Q} cho từng giai đoạn ★★</h3>${tag('7·2')}
${vd('Phần III', `Khí trong xilanh của một bơm tay được nén rồi giãn ra. Giai đoạn 1: nén nhanh, pit-tông thực hiện công ${J('180')} lên khí, đồng thời khí toả ra ngoài ${J('70')} qua thành xilanh. Giai đoạn 2: khí giãn nở, nhận ${J('130')} nhiệt lượng từ không khí xung quanh và sinh công ${J('150')} đẩy pit-tông. Sau hai giai đoạn, độ biến thiên nội năng của khí là bao nhiêu jun?`, 5)}
${tl('Phần III', `Một khối khí trải qua hai giai đoạn. Giai đoạn 1: khí bị nén, nhận công ${J('250')} và toả nhiệt ${J('90')}. Giai đoạn 2: khí giãn nở, sinh công ${J('200')} và thu nhiệt ${J('60')}. Sau hai giai đoạn, độ biến thiên nội năng của khí là bao nhiêu jun?`, lines(4) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Bài ngược: biết ${dU}, tìm ${A} hoặc ${Q} ★★</h3>${tag('8·1')}
${vd('Phần II', `Một khối khí trong xilanh trải qua hai quá trình liên tiếp. Quá trình 1: nén khí, khí nhận công ${J('25')} và nội năng của khí giảm ${J('35')}. Quá trình 2: hơ nóng khí, khí nhận nhiệt lượng ${J('100')} và nội năng của khí tăng ${J('20')}.`
  + p2([`Ở quá trình 1, độ biến thiên nội năng của khí là ${m('\\Delta U_1=-35')} J.`,
        'Ở quá trình 1, khí thu nhiệt 60 J.',
        `Ở quá trình 2, công của khí là ${m('A_2=-80')} J.`,
        'Ở quá trình 2, khí nhận công 80 J.']), 4)}
${tl('Phần III', `Khí trong xilanh giãn nở, sinh công ${J('50')}; nội năng của khí giảm ${J('20')}. Nhiệt lượng khí nhận được trong quá trình đó là bao nhiêu jun? <i>(Khí toả nhiệt thì ghi số âm.)</i>`, lines(4) + p3())}
<h3><i>4</i>Dạng 4 · Công làm nóng vật rồi nhiệt truyền sang nước ★★★</h3>${tag('8·2')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 42mm"><div>Khoan lỗ trên khối đồng khối lượng ${kg('0,300')} đặt trong cốc cách nhiệt chứa ${kg('0,250')} nước ở ${oC('24,0')}. Trong một lượt khoan, mũi khoan thực hiện công ${J('5 400')} lên khối đồng; cuối lượt nước ở ${oC('27,0')}. Coi nước chỉ nhận nhiệt từ khối đồng và không nhận công; nhiệt dung riêng của nước 4 200 ${cDv}. Độ biến thiên nội năng của khối đồng là bao nhiêu jun?</div>${H.khoanD4()}</div>`, 6)}
${tl('Phần III', `Khoan khối nhôm khối lượng ${kg('0,200')} đặt trong cốc cách nhiệt chứa ${kg('0,300')} nước ở ${oC('20,0')}. Mũi khoan thực hiện công ${J('6 000')} lên khối nhôm; cuối lượt nước ở ${oC('23,0')}. Nước chỉ nhận nhiệt từ nhôm và không nhận công; nhiệt dung riêng của nước 4 200 ${cDv}. Độ biến thiên nội năng của khối nhôm là bao nhiêu kJ? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(5) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Cả chu trình: ${m('\\Delta U=0')} ★★★</h3>${tag('9·1')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 46mm"><div>Trong tủ lạnh, gas tuần hoàn qua máy nén, dàn nóng, van tiết lưu, dàn lạnh rồi trở về đúng trạng thái đầu. Mỗi chu trình máy nén thực hiện công ${J('150')} lên gas; ở dàn nóng gas toả ra ${J('450')}. Van không có công, không trao đổi nhiệt; gas chỉ thu nhiệt ở dàn lạnh. Cần lấy ${u('54', 'kJ')} nhiệt từ ngăn lạnh. Tổng công máy nén thực hiện khi đó là bao nhiêu kJ?</div>${H.tuLanhD5()}</div>`, 6)}
${tl('Phần III', `Máy điều hoà: mỗi chu trình gas thu ${J('600')} ở dàn lạnh trong phòng, máy nén thực hiện công ${J('200')} lên gas; gas toả nhiệt ở dàn nóng ngoài trời và trở về đúng trạng thái đầu. Cần lấy ${u('1,2', 'MJ')} nhiệt khỏi phòng (${m('1\\ \\mathrm{MJ}=10^6\\ \\mathrm J')}). Tổng nhiệt lượng gas toả ra ngoài trời khi đó là bao nhiêu MJ?`, lines(5) + p3())}
<h3><i>6</i>Bài tổng hợp: khí trong xilanh động cơ</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1, 2, 5', `Khí trong xilanh một động cơ trải qua ba giai đoạn rồi trở về đúng trạng thái đầu. Nén: pit-tông thực hiện công ${J('300')} lên khí, khí toả ra thành xilanh ${J('50')}. Cháy và giãn nở: khí nhận ${J('900')} nhiệt từ nhiên liệu cháy và sinh công ${J('700')}. Thải: khí không nhận công, không sinh công, chỉ toả nhiệt.`
  + p2(['Ở giai đoạn nén, nội năng của khí biến đổi bằng cả thực hiện công và truyền nhiệt.',
        `Ở giai đoạn nén, độ biến thiên nội năng của khí là ${m('+350')} J.`,
        `Ở giai đoạn cháy và giãn nở, độ biến thiên nội năng của khí là ${m('+200')} J.`,
        `Ở giai đoạn thải, khí toả ra ${J('450')}.`]), lines(5))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: B &nbsp;|&nbsp; D2: 20 &nbsp;|&nbsp; D3: 30 &nbsp;|&nbsp; D4: 2,2 &nbsp;|&nbsp; D5: 1,6 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Đúng</div>
${foot(9)}</section>`;
};
