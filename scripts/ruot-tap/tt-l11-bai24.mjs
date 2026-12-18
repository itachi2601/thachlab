// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs, tt-l11-bai22.mjs) cho VL11 Bài 24 · Nguồn điện (lesson 43).
// Nội dung theo content/lesson-samples/l11-nguon-dien/theory.src.html (bản khớp SGK KNTT 17/12) + scripts/data/bai-tap-mau/43.json (4 dạng;
// thêm dạng "I = ℰ/(R + r), U hai cực" theo bài toán mẫu của bài web để mỗi công thức lõi có một dạng).
// PhET circuit-construction-kit-dc + ba clip thí nghiệm dựng lại của bài (tụ – pin, vôn kế khi đổi R, nối tắt pin tiểu).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai24.mjs → out/ruot-tap-vl11-bai24-tomtat.pdf
import { hinhL11b24 as H } from './hinh-l11-bai24.mjs';

export const traTT = 'nguồn điện 1·1 · tụ – pin 1·2 · lực lạ, suất điện động 2·1 · điện trở trong, U = ℰ − Ir 2·2 · Ohm toàn mạch, đoản mạch 3·1 · ghép nguồn 3·2 · bẫy 3·3 · bài mẫu 3·4 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

const CLIP = (n) => `https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l11-nguon-dien-0${n}-20261127.mp4`;

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s) => nw(m(s));
  const E = m('\\mathcal E'), r = m('r'), R = m('R'), U = m('U'), I = m('I');
  const V = (s) => u(`${s}\\ \\mathrm V`), A = (s) => u(`${s}\\ \\mathrm A`), Om = (s) => u(`${s}\\ \\Omega`);
  const fs = (w) => `grid-template-columns:1fr ${w}mm`;
  // Kiểm tra nhanh: 6 câu tl-quiz của theory.src.html (bỏ ô "chắc/không chắc"), không in đáp án
  const ktn = ktnTu({
    1: { de: 'Vỏ pin ghi “1,5 V”. Câu nào nói đúng ý nghĩa của con số này?', ops: [`${U} hai cực pin luôn là ${V('1{,}5')}, dù mạch kín hay mạch hở.`, `Lực điện luôn làm công ${u('1{,}5\\ \\mathrm J')} khi ${u('1\\ \\mathrm C')} qua mạch ngoài.`, `Mỗi giây pin đẩy ${u('1{,}5\\ \\mathrm C')} điện tích qua mạch.`, `Lực lạ làm công ${u('1{,}5\\ \\mathrm J')} đưa ${u('1\\ \\mathrm C')} qua nguồn.`], doc: true },
    2: { de: 'Trong mạch kín, chiều dòng điện (quy ước) bên trong nguồn là', ops: ['từ (+) sang (−).', 'từ (−) sang (+), nhờ lực lạ.', 'không có dòng trong nguồn.', `tuỳ cách mắc ${R}.`] },
    3: { de: `Pin hở mạch ${V('1{,}50')}. Trong bảng: ${A('I=0{,}10')} thì ${V('U=1{,}40')}; ${A('I=0{,}60')} thì ${V('U=0{,}90')}. Điện trở trong ${r} của pin bằng`, ops: [Om('0{,}5'), Om('1{,}0'), Om('1{,}5'), Om('14')] },
    4: { de: `Nguồn ${u('\\mathcal E=6{,}0\\ \\mathrm V')}, ${Om('r=0{,}50')} nối với ${Om('R=2{,}5')}. Cường độ dòng điện là`, ops: [A('2{,}0'), A('2{,}4'), A('12'), A('3{,}0')] },
    5: { de: `Pin ${u('\\mathcal E=1{,}5\\ \\mathrm V')}, ${Om('r=0{,}5')}. Vôn kế lí tưởng mắc vào hai cực pin khi hở mạch, rồi khi nối ${Om('R=2{,}5')}. Hai số chỉ là`, ops: [`${V('1{,}5')} và ${V('1{,}5')}.`, `${V('0')} và ${V('1{,}25')}.`, `${V('1{,}25')} và ${V('1{,}25')}.`, `${V('1{,}5')} và ${V('1{,}25')}.`] },
    6: { de: `Nguồn ${u('\\mathcal E=12\\ \\mathrm V')}, ${Om('r=0{,}5')} nối với ${Om('R=5{,}5')}. Hiệu điện thế hai cực nguồn là`, ops: [V('12'), V('1{,}0'), V('11'), V('13')] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, nguồn điện, thí nghiệm tụ – pin -->
<section class="page">
${head('BÀI 24 · NGUỒN ĐIỆN', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu vì sao cần <b>nguồn điện</b> và <b>lực lạ</b> làm gì bên trong nguồn</div>
<div style="margin:.3mm 0"><span class="ck"></span>Phân biệt <b>suất điện động</b> ${E} với hiệu điện thế hai cực ${U} của nguồn</div>
<div style="margin:.3mm 0"><span class="ck"></span>Giải mạch kín một nguồn; nhận ra <b>đoản mạch</b>; tính bộ nguồn <b>ghép</b></div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="${fs(46)}"><div>
<p style="margin:0 0 1mm">Bật khoá xe máy: đèn pha sáng rõ. Bấm nút đề: đèn tối hẳn một giây, máy nổ rồi đèn mới sáng lại. Vẫn bình đó, dây đó. Điều gì làm đèn tối đi lúc đề?</p>
<div style="display:grid;grid-template-columns:1fr 1fr;column-gap:2mm"><div class="opt"><span class="b">A</span><span>Nút đề cắt bớt điện của đèn</span></div>
<div class="opt"><span class="b">B</span><span>Ắc quy hết điện rồi tự nạp lại</span></div>
<div class="opt"><span class="b">C</span><span>Dòng đề lớn làm ${U} hai cực giảm</span></div>
<div class="opt"><span class="b">D</span><span>Dây nóng lên, điện trở dây tăng</span></div></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.denPha()}</div>
<h3><i>3</i>Nguồn điện duy trì hiệu điện thế</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Quả cầu A tích điện ${m('+q')}, B tích điện ${m('-q')}, nối dây: dòng điện chạy từ A sang B.</li>
<li>Một lát sau hai quả cầu trung hoà, ${m('V_A=V_B')}: dòng ngừng. Muốn dòng chạy mãi phải giữ ${m('U_{AB}\\ne0')}.</li>
</ul></div>
<div class="fx"><div class="ten">Nguồn điện</div>
<div style="font-size:var(--fs-body)">Thiết bị <b>tạo ra và duy trì</b> hiệu điện thế giữa hai cực (+) và (−), nhờ đó duy trì dòng điện trong mạch kín. Ví dụ: pin, ắc quy, máy phát điện, pin mặt trời.</div></div>
<h3><i>4</i>Thí nghiệm: tụ điện “giả làm” nguồn</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="${fs(46)}"><div><ul style="margin-top:0">
<li><b>Làm:</b> tụ ${u('1{,}0\\ \\mathrm F')} nạp tới ${V('2{,}7')} và hai pin nối tiếp (${V('3{,}0')}) cùng nuôi điện trở ${Om('100')}; vôn kế đo hai đầu mỗi điện trở.</li></ul>
<table class="gon"><tr><th>${m('t')} (s)</th><td>0</td><td>20</td><td>40</td><td>60</td><td>300</td></tr>
<tr><th>Mạch tụ (V)</th><td>2,7</td><td>2,2</td><td>1,8</td><td>1,5</td><td>0,1</td></tr>
<tr><th>Mạch pin (V)</th><td>2,98</td><td>2,98</td><td>2,98</td><td>2,98</td><td>2,98</td></tr></table>
<ul style="margin:0"><li><b>Rút ra:</b> tụ xả dần là hết; pin <b>duy trì</b> được hiệu điện thế.</li></ul></div>${H.tuPin()}</div>
${foot(1)}</section>

<!-- TRANG 2: lực lạ, suất điện động, điện trở trong, U = ℰ − Ir -->
<section class="page">
${head('LỰC LẠ · SUẤT ĐIỆN ĐỘNG · ĐIỆN TRỞ TRONG')}
<h3><i>1</i>Lực lạ và suất điện động</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="${fs(42)}"><div><ul style="margin-top:0">
<li>Mạch ngoài: dòng điện chạy từ cực (+) về cực (−).</li>
<li>Trong nguồn: điện tích dương phải đi từ (−) sang (+), <b>ngược chiều điện trường</b>; lực điện không làm nổi.</li>
<li>Cần <b>lực lạ</b>, khác bản chất lực điện: lực hoá học trong pin, lực điện từ trong máy phát điện. Trong nguồn, công lực lạ lớn hơn độ lớn công cản của lực điện.</li>
</ul></div>${H.lucLa()}</div>
<div class="fx"><div class="ten">Suất điện động: khả năng thực hiện công của nguồn điện</div>
<div class="fxl">${m('\\mathcal E=\\dfrac{A}{q}')}</div>
<ul class="dn"><li><span class="ky">${E}</span><span>suất điện động (V); ${nw('1 V = 1 J/C')}</span></li><li><span class="ky">${m('A')}</span><span>công của lực lạ đưa điện tích dương từ (−) sang (+) trong nguồn (J)</span></li><li><span class="ky">${m('q')}</span><span>điện tích dương được đưa đi (C)</span></li></ul></div>
<div class="tt-ly"><ul style="margin-top:0"><li><b>Ví dụ:</b> lực lạ trong pin làm công ${u('3{,}0\\ \\mathrm J')} đưa ${u('2{,}0\\ \\mathrm C')} qua nguồn: ${u('\\mathcal E=\\dfrac{3{,}0}{2{,}0}=1{,}5\\ \\mathrm V')}, tức ${u('1{,}5\\ \\mathrm J')} cho mỗi coulomb.</li></ul></div>
${ktn([1, 2])}
<h3><i>2</i>Điện trở trong và hiệu điện thế hai cực</h3>${tag('2·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Điện tích đi trong nguồn bị cản (va chạm với vật chất của nguồn): nguồn có <b>điện trở trong</b> ${r} (Ω).</li>
<li><b>Thí nghiệm đo:</b> pin tiểu đã dùng, hở mạch vôn kế ở hai cực chỉ ${V('1{,}50')}. Mắc hộp điện trở ${R} và ampe kế nối tiếp; đổi ${R}, đọc ${I} và ${U}.</li>
</ul></div>
<div class="fig-side" style="${fs(52)}"><div>
<table class="gon"><tr><th>${R} (Ω)</th><th>${I} (A)</th><th>${U} (V)</th></tr>
<tr><td>14</td><td>0,10</td><td>1,40</td></tr>
<tr><td>9</td><td>0,15</td><td>1,35</td></tr>
<tr><td>4</td><td>0,30</td><td>1,20</td></tr>
<tr><td>2</td><td>0,50</td><td>1,00</td></tr>
<tr><td>1,5</td><td>0,60</td><td>0,90</td></tr></table>
<div style="margin-top:.6mm"><b>Rút ra:</b> ${R} giảm, ${I} tăng, ${U} tụt. Hiệu ${m('\\mathcal E-U')} tỉ lệ thuận với ${I}; hệ số tỉ lệ là ${r}.</div></div>
${H.doThiUI('Năm cặp số đo (I; U) của bảng.')}</div>
<div class="fx"><div class="ten">Hiệu điện thế hai cực của nguồn</div>
<div class="fxl">${m('U=\\mathcal E-Ir')}</div>
<ul class="dn"><li><span class="ky">${I}</span><span>cường độ dòng điện qua nguồn (A)</span></li><li><span class="ky">${r}</span><span>điện trở trong của nguồn (Ω)</span></li><li><span class="ky">${m('Ir')}</span><span>độ giảm thế trên ${r}, mạch ngoài không nhận được</span></li></ul>
<div style="font-size:var(--fs-body)">Hở mạch (${m('I=0')}): ${m('U=\\mathcal E')}. Đồ thị ${U} theo ${I}: đường thẳng đi xuống, cắt trục ${U} tại ${E}, độ dốc ${m('-r')}.</div></div>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: định luật Ohm toàn mạch, đoản mạch, ghép nguồn, bẫy, bài toán mẫu -->
<section class="page">
${head('ĐỊNH LUẬT OHM CHO TOÀN MẠCH · GHÉP NGUỒN')}
<h3><i>1</i>Định luật Ohm cho toàn mạch · đoản mạch</h3>${tag('3·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Bảo toàn năng lượng: công của nguồn ${m('\\mathcal E It')} bằng nhiệt toả ở ${R} và ${r}: ${m('\\mathcal E It=RI^2t+rI^2t')}. Chia hai vế cho ${m('It')}: ${m('\\mathcal E=I(R+r)')}.</li>
</ul></div>
<div class="fx"><div class="ten">Định luật Ohm cho toàn mạch (mạch ngoài chỉ có điện trở)</div>
<div class="fxl">${m('I=\\dfrac{\\mathcal E}{R+r}')} &nbsp;&nbsp;&nbsp; Đoản mạch (${m('R\\to0')}): ${m('I_{\\max}=\\dfrac{\\mathcal E}{r}')}</div>
<div style="font-size:var(--fs-body)">Cường độ dòng điện trong mạch kín tỉ lệ thuận với ${E}, tỉ lệ nghịch với điện trở toàn phần ${m('R+r')}. Với ${m('U=IR')} lại được ${m('U=\\mathcal E-Ir')}.</div></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Nối tắt pin tiểu</b> 3 giây (không tự làm): pin mới 5,0 A, pin đã dùng 1,5 A, dù cả hai đều ${V('1{,}5')} khi hở mạch. Ắc quy xe máy (${Om('r=0{,}02')}) nối tắt: ${m('I_{\\max}=630\\ \\mathrm A')}. ${r} càng nhỏ, đoản mạch càng nguy hiểm; cầu chì chặn dòng đoản mạch.</li>
</ul></div>
${ktn([4])}
<h3><i>2</i>Ghép nguồn thành bộ</h3>${tag('3·2')}
<div class="fig-side" style="${fs(46)}"><div>
<table class="gon"><tr><th>Cách ghép</th><th>${m('\\mathcal E_b')}</th><th>${m('r_b')}</th></tr>
<tr><td>Nối tiếp</td><td>${u('\\mathcal E_1+\\mathcal E_2+\\dots')}</td><td>${u('r_1+r_2+\\dots')}</td></tr>
<tr><td>Song song ${m('n')} nguồn như nhau</td><td>${E}</td><td>${m('r/n')}</td></tr>
<tr><td>Xung đối, ${m('\\mathcal E_1>\\mathcal E_2')}</td><td>${m('\\mathcal E_1-\\mathcal E_2')}</td><td>${m('r_1+r_2')}</td></tr>
<tr><td>${m('n')} dãy, mỗi dãy ${m('m')} nguồn</td><td>${m('m\\mathcal E')}</td><td>${m('mr/n')}</td></tr></table>
<div style="margin-top:.6mm"><b>Ví dụ:</b> 6 pin (${V('1{,}5')}; ${Om('0{,}6')}) ghép 2 dãy, mỗi dãy 3 pin: ${m('\\mathcal E_b=4{,}5\\ \\mathrm V')}, ${m('r_b=0{,}9\\ \\Omega')}.</div></div>
${H.honHop('2 dãy, mỗi dãy 3 pin.', { n: 2, m: 3 })}</div>
<h3><i>3</i>Ba cái bẫy hay sập</h3>${tag('3·3')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Suất điện động là hiệu điện thế hai cực.”</b> Có dòng thì ${m('U<\\mathcal E')}; ${E} không đổi theo dòng.</span></div>
<div class="trap"><span><b>“Trong nguồn dòng cũng chạy từ (+) sang (−).”</b> Lực lạ đẩy dòng từ (−) lên (+), như máy bơm đưa nước lên bể cao.</span></div>
<div class="trap"><span><b>“Vôn kế chỉ 1,5 V thì pin còn tốt.”</b> Hở mạch pin nào cũng ${V('1{,}5')}. Nối ${Om('3')}: pin mới (${Om('r=0{,}3')}) còn ${V('1{,}36')}, pin gần hết (${Om('r=3')}) chỉ ${V('0{,}75')}.</span></div></div>
${ktn([5])}
<h3><i>4</i>Bài toán mẫu: nguồn nuôi một điện trở</h3>${tag('3·4')}
<div class="tt-ly fig-side" style="${fs(40)}"><div>
<p style="margin-top:0">Nguồn ${u('\\mathcal E=9{,}0\\ \\mathrm V')}, ${Om('r=1{,}0')} nối với ${Om('R=8{,}0')} thành mạch kín. Tính: <b>a)</b> cường độ dòng điện; <b>b)</b> hiệu điện thế hai cực nguồn; <b>c)</b> ${U} khi thay ${R} bằng ${Om("R'=2{,}0")}; <b>d)</b> dòng điện khi nối tắt hai cực nguồn.</p>
</div>${H.mach('')}</div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>a)</b> ${u('I=\\dfrac{\\mathcal E}{R+r}=\\dfrac{9{,}0}{8{,}0+1{,}0}=1{,}0\\ \\mathrm A')}. &nbsp;<b>b)</b> ${u('U=IR=8{,}0\\ \\mathrm V')}; kiểm: ${u('\\mathcal E-Ir=9{,}0-1{,}0=8{,}0\\ \\mathrm V')}.</li>
<li><b>c)</b> ${u("I'=\\dfrac{9{,}0}{2{,}0+1{,}0}=3{,}0\\ \\mathrm A")}; ${u("U'=9{,}0-3{,}0\\cdot1{,}0=6{,}0\\ \\mathrm V")}. &nbsp;<b>d)</b> ${u('I_{\\max}=\\dfrac{\\mathcal E}{r}=9{,}0\\ \\mathrm A')}, gấp 9 lần câu a; lúc này ${u('U=0')}.</li>
</ul></div>
${ktn([6])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Nguồn điện là gì? Vì sao hai quả cầu A, B tích điện hay tụ đã nạp không phải nguồn điện?', 4)}
${cot('<b>2.</b> Lực lạ là gì, làm việc ở đâu, theo chiều nào? Kể hai loại lực lạ.', 4)}
${cot(`<b>3.</b> Định nghĩa, công thức, đơn vị suất điện động. Vỏ pin ghi “1,5 V” nghĩa là gì?`, 4)}
${cot(`<b>4.</b> Điện trở trong; viết ${U} theo ${E}, ${I}, ${r}. Khi nào ${m('U=\\mathcal E')}? Đồ thị ${U} theo ${I} có dạng gì?`, 5)}
${cot('<b>5.</b> Định luật Ohm cho toàn mạch suy ra từ đâu? Đoản mạch là gì, vì sao nguy hiểm?', 5)}
${cot(`<b>6.</b> Ghép nối tiếp, song song, hỗn hợp đối xứng: ${m('\\mathcal E_b')} và ${m('r_b')} bằng bao nhiêu?`, 4)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, PhET + video thí nghiệm -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
${thuThach([
    ['★', `Pin ${u('\\mathcal E=3{,}0\\ \\mathrm V')}, ${Om('r=0{,}40')} nối với ${Om('R=3{,}6')}. Tính ${I} và ${U}.`, 3],
    ['★★', `Nguồn nối ${Om('R_1=4{,}0')} thì ${A('I_1=1{,}0')}; nối ${Om('R_2=9{,}0')} thì ${A('I_2=0{,}50')}. Tìm ${E} và ${r}.`, 4],
    ['★★★', `Xe máy: ắc quy ${u('\\mathcal E=12{,}6\\ \\mathrm V')}, mô tơ đề lấy ${A('60')}. Đèn pha còn sáng rõ khi ${m('U\\ge9{,}0\\ \\mathrm V')}. Tìm ${r} tối đa. Ắc quy mới (${Om('0{,}02')}) và ắc quy yếu (${Om('0{,}05')}), cái nào đạt?`, 5],
  ])}
<h3><i>3</i>Mô phỏng và video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:0 4mm">${phet([
    ['circuit-construction-kit-dc', 'Pin có điện trở trong (PhET, màn Lab)', wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    [CLIP(1), 'Tụ nạp sẵn và pin cùng nuôi điện trở', wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    [CLIP(2), 'Vôn kế ở hai cực pin khi đổi R', wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    [CLIP(3), 'Nối tắt pin mới và pin đã dùng', wl('Dự đoán:', 1) + wl('Thấy:', 1)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<div class="nd2">Các bài dưới đây: vôn kế, ampe kế lí tưởng; bỏ qua điện trở dây nối.</div>
<h3><i>1</i>Dạng 1 · Suất điện động: công lực lạ, điện tích, thời gian ★</h3>${tag('7·1')}
${vd('Phần II', `Ắc quy ${u('\\mathcal E=12\\ \\mathrm V')} cho dòng điện không đổi ${A('0{,}50')} chạy qua; trong thời gian đó lực lạ thực hiện công ${u('A=1{,}8\\cdot10^{3}\\ \\mathrm J')}.`
  + p2([`Điện tích dịch chuyển qua nguồn là ${nw('150 C')}.`,
        'Dòng điện đã chạy trong 5,0 phút.',
        `Pin ${V('1{,}5')} đưa cùng lượng điện tích đó qua nguồn: công lực lạ là ${u('1{,}8\\cdot10^{3}\\ \\mathrm J')}.`,
        'Trong ắc quy, lực lạ đưa điện tích dương từ cực (+) sang cực (−).']), 3)}
${tl('Phần I', `Pin có suất điện động ${V('9{,}0')}. Công của lực lạ khi đưa ${u('20\\ \\mathrm C')} điện tích dương qua nguồn là`
  + p1([u('2{,}2\\ \\mathrm J'), u('0{,}45\\ \\mathrm J'), u('180\\ \\mathrm J'), u('29\\ \\mathrm J')]), chon())}
<h3><i>2</i>Dạng 2 · Định luật Ohm cho toàn mạch: I, U hai cực ★</h3>${tag('7·2')}
${vd('Phần III', `<div class="fig-side" style="${fs(32)}"><div>Nguồn điện có suất điện động ${V('4{,}5')}, điện trở trong ${Om('0{,}60')} nối với điện trở ${Om('R=8{,}4')} thành mạch kín. Hiệu điện thế giữa hai cực nguồn bằng bao nhiêu vôn?</div>${H.mach('')}</div>`, 3)}
${tl('Phần III', `Nguồn điện có suất điện động ${V('9{,}0')}, điện trở trong ${Om('1{,}2')} nối với điện trở ${Om('R=5{,}0')} thành mạch kín. Hiệu điện thế giữa hai cực nguồn bằng bao nhiêu vôn? <i>(Làm tròn kết quả đến chữ số hàng phần mười.)</i>`, lines(2) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Hở mạch và có tải: ${E}, ${I}, ${r}, dòng nối tắt ★★</h3>${tag('8·1')}
${vd('Phần II', `<div class="fig-side" style="${fs(40)}"><div>Một pin đã dùng lâu. Vôn kế mắc ở hai cực pin chỉ ${V('9{,}0')} khi K mở. Đóng K, nối hai cực pin với điện trở ${Om('R=30')}, vôn kế chỉ ${V('7{,}5')}.</div>${H.mach('', { von: true, khoa: true })}</div>`
  + p2([`Suất điện động của pin là ${V('9{,}0')}.`,
        `Khi K đóng, cường độ dòng điện trong mạch là ${A('0{,}25')}.`,
        `Điện trở trong của pin là ${Om('1{,}5')}.`,
        `Nối tắt hai cực pin thì dòng điện qua pin là ${A('1{,}5')}.`]), 3)}
${tl('Phần III', `Vôn kế mắc ở hai cực ắc quy xe máy chỉ ${V('12{,}6')} khi chưa bật đèn. Bật đèn pha, coi như nối hai cực ắc quy với điện trở ${Om('2{,}0')}, vôn kế chỉ ${V('12{,}0')}. Nếu hai cực ắc quy bị nối tắt thì dòng điện qua ắc quy bằng bao nhiêu ampe?`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Hai lần đo cùng một nguồn: lập hệ hai ẩn ★★★</h3>${tag('8·2')}
${vd('Phần III', `Nối một nguồn điện lần lượt với ${Om('R_1=3{,}0')} và ${Om('R_2=10')}; vôn kế ở hai cực nguồn chỉ ${V('U_1=3{,}6')} và ${V('U_2=5{,}0')} tương ứng. Suất điện động của nguồn bằng bao nhiêu vôn?`, 4)}
${tl('Phần III', `Nối một nguồn điện với ${Om('R_1=2{,}0')} thì dòng điện là ${A('1{,}6')}; với ${Om('R_2=6{,}0')} thì ${A('0{,}60')}. Suất điện động của nguồn bằng bao nhiêu vôn? <i>(Làm tròn đến hàng phần mười.)</i>`, lines(3) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Ghép nguồn: ${m('\\mathcal E_b')}, ${m('r_b')}, dòng qua mỗi pin ★★★</h3>${tag('9·1')}
${vd('Phần II', `<div class="fig-side" style="${fs(38)}"><div>Đèn pin dùng 8 pin giống nhau (mỗi pin ${u('\\mathcal E_0=1{,}5\\ \\mathrm V')}, ${Om('r_0=0{,}50')}), ghép 2 dãy song song, mỗi dãy 4 pin nối tiếp, nuôi bóng đèn coi như điện trở ${Om('R=3{,}0')}.</div>${H.honHop('', { n: 2, m: 4 })}</div>`
  + p2([`Suất điện động của bộ nguồn là ${V('12')}.`,
        `Điện trở trong của bộ nguồn là ${Om('1{,}0')}.`,
        `Cường độ dòng điện qua bóng đèn là ${A('1{,}5')}.`,
        `Cường độ dòng điện qua mỗi pin là ${A('1{,}5')}.`]), 3)}
${tl('Phần I', `<div class="fig-side" style="${fs(44)}"><div>Bốn pin giống nhau, mỗi pin ${V('1{,}5')}, ${Om('0{,}50')}, mắc nối tiếp nhưng pin thứ ba bị lắp ngược; mạch ngoài là điện trở ${Om('R=4{,}0')}. Cường độ dòng điện qua ${R} là</div>${H.nguoc()}</div>`
  + p1([A('1{,}0'), A('0{,}75'), A('1{,}5'), A('0{,}50')]), chon())}
<h3><i>6</i>Bài tổng hợp: ắc quy xe máy lúc đề</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–5', `Một ắc quy xe máy. Chỉ bật đèn pha: ampe kế chỉ ${A('2{,}0')}, vôn kế ở hai cực ắc quy chỉ ${V('12{,}5')}. Bấm đề: dòng điện qua ắc quy là ${A('60')}, vôn kế chỉ ${V('9{,}6')}.`
  + p2([`Điện trở trong của ắc quy là ${Om('0{,}050')}.`,
        `Suất điện động của ắc quy là ${V('12{,}5')}.`,
        `Trong 2,0 s bấm đề, lực lạ trong ắc quy thực hiện công ${u('756\\ \\mathrm J')}.`,
        `Ghép song song thêm một ắc quy giống hệt; coi dòng đề vẫn là ${A('60')} thì vôn kế lúc đề chỉ ${V('11{,}1')}.`]), lines(3))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: C &nbsp;|&nbsp; D2: 7,3 &nbsp;|&nbsp; D3: 126 &nbsp;|&nbsp; D4: 3,8 &nbsp;|&nbsp; D5: D &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};
