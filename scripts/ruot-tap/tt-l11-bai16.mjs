// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL11 Bài 16 · Lực tương tác giữa hai điện tích (lesson 35).
// Nội dung theo content/lesson-samples/l11-luc-coulomb/theory.src.html (bản khớp SGK KNTT 17/12) + scripts/data/bai-tap-mau/35.json (5 dạng).
// PhET: coulombs-law (bản _all.html?locale=vi, kiểm 200 ngày 18/12/2026).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai16.mjs → out/ruot-tap-vl11-bai16-tomtat.pdf
import { hinhL11b16 as H } from './hinh-l11-bai16.mjs';

export const traTT = 'nhiễm điện 1·1 · thước nhựa 1·2 · bảo toàn điện tích 2·1 · Coulomb 2·2 · cân điện tử 2·3 · tổng hợp lực 3·1 · cân bằng 3·2 · bẫy 3·3 · bài toán mẫu 3·4 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const kC = nw(m('k=9\\cdot10^9\\ \\mathrm{N{\\cdot}m^2/C^2}'));
  const eC = nw(m('|e|=1{,}6\\cdot10^{-19}\\ \\mathrm C'));
  const g10 = nw(m('g=10\\ \\mathrm{m/s^2}'));
  const q0 = m('q_0'), q1 = m('q_1'), q2 = m('q_2'), eps = m('\\varepsilon'), al = m('\\alpha');
  const nC = (s) => nw(m(`${s}\\ \\mathrm{nC}`)), uC = (s) => nw(m(`${s}\\ \\mu\\mathrm C`)), cm = (s) => nw(m(`${s}\\ \\mathrm{cm}`));
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (7 câu), không in đáp án
  const ktn = ktnTu({
    1: { de: `Hai điện tích trong không khí hút nhau lực ${nw('8 N')}. Đặt vào dầu ${nw(m('\\varepsilon=2'))} và giảm khoảng cách còn một nửa, lực là bao nhiêu?`, ops: ['16 N', '32 N', '4 N', '8 N'] },
    2: { de: `Tam giác đều cạnh ${cm('3')}: ${m('q_1=+3')} nC ở A, ${m('q_2=-3')} nC ở B, ${m('q_0=+2')} nC ở C; mỗi lực lên ${q0} bằng ${nw(m('6\\cdot10^{-5}\\ \\mathrm N'))}. Hợp lực lên ${q0} là`, ops: [m('1{,}04\\cdot10^{-4}\\ \\mathrm N'), m('6\\cdot10^{-5}\\ \\mathrm N'), m('0\\ \\mathrm N'), m('1{,}2\\cdot10^{-4}\\ \\mathrm N')] },
    3: { de: `Cho ${m('AB=8')} cm, ${m('q_1=+9\\ \\mu\\mathrm C')} tại A, ${m('q_2=+1\\ \\mu\\mathrm C')} tại B. Đặt ${q0} ở đâu để nó cân bằng?`, ops: ['CA = 2 cm, CB = 6 cm', 'Trung điểm AB', 'CA = 6 cm, CB = 2 cm', 'Ngoài AB, phía B, CB = 4 cm'] },
    4: { de: `Hai điện tích ${m('q_1=q_2=2\\ \\mu\\mathrm C')} đặt cách nhau ${cm('3')} trong không khí. Lực tương tác là`, ops: [m('4\\cdot10^{-3}\\ \\mathrm N'), m('1{,}2\\ \\mathrm N'), m('4\\cdot10^{7}\\ \\mathrm N'), m('40\\ \\mathrm N')] },
    5: { de: `Hai quả cầu giống hệt mang ${uC('+6')} và ${uC('-2')}, cho chạm nhau rồi đặt lại đúng khoảng cách cũ. So với lúc đầu,`, ops: ['vẫn hút, lực giảm 3 lần.', 'đẩy nhau, lực giảm 3 lần.', `đẩy nhau, lực tăng ${m('\\tfrac43')} lần.`, 'hết tương tác (trung hoà).'] },
    6: { de: `${m('q_1=4\\ \\mu\\mathrm C')}, ${m('q_2=1\\ \\mu\\mathrm C')} đặt gần nhau. So sánh lực ${q1} tác dụng lên ${q2} và lực ${q2} tác dụng lên ${q1}:`, ops: ['Hai lực bằng nhau.', `Lực lên ${q2} gấp 4 lần.`, `Lực lên ${q1} gấp 4 lần.`, `Lực lên ${q2} gấp 2 lần.`] },
    7: { de: `Bài toán mẫu đổi số: giữ góc ${m('90^\\circ')} và ${m('r=6')} cm, nhưng mỗi quả nặng ${nw('0,4 g')}. Điện tích mỗi quả là`, ops: ['80 nC', '20 nC', '40 nC', '10 nC'] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, nhiễm điện, thí nghiệm thước nhựa -->
<section class="page">
${head('BÀI 16 · LỰC TƯƠNG TÁC GIỮA HAI ĐIỆN TÍCH', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Giải thích nhiễm điện bằng <b>thuyết electron</b>; dùng <b>bảo toàn điện tích</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính lực bằng <b>định luật Coulomb</b>, đổi đúng đơn vị SI</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tổng hợp lực điện; tìm vị trí để điện tích <b>cân bằng</b></div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 42mm"><div>
<p style="margin:0 0 1mm">Đẩy xe qua sàn nhựa ở siêu thị, chạm tay vào kệ sắt: tách! Cú giật nhẹ ấy đến từ đâu?</p>
<div class="opt"><span class="b">A</span><span>Có sẵn trong sàn nhà, truyền qua đế giày vào người</span></div>
<div class="opt"><span class="b">B</span><span>Đế giày, quần áo cọ xát làm electron dời từ vật này sang vật kia</span></div>
<div class="opt"><span class="b">C</span><span>Cơ thể tự sinh ra điện tích mới mỗi khi bước đi</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.sieuThi()}</div>
<h3><i>3</i>Nhiễm điện và thuyết electron</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Quy ước dấu: thuỷ tinh cọ lụa nhiễm điện <b>dương</b>; nhựa cọ len nhiễm điện <b>âm</b>.</li>
<li><b>Thuyết electron</b> (mở rộng): nguyên tử bình thường trung hoà (tổng điện tích bằng 0). Electron nhẹ, linh động, dễ rời nguyên tử.</li>
<li><b>Thừa electron: âm · thiếu electron: dương.</b> Điện tích luôn là bội của điện tích nguyên tố: ${nw(m('|q|=n|e|'))}, ${eC}.</li>
</ul></div>
<table class="gon"><tr><th style="width:40mm">Cách nhiễm điện (ngoài SGK)</th><th>Kết quả</th><th>Electron</th></tr>
<tr><td>Cọ xát</td><td>hai vật nhiễm điện trái dấu</td><td>sang vật kia</td></tr>
<tr><td>Tiếp xúc</td><td>cùng dấu vật đã nhiễm điện</td><td>qua chỗ chạm</td></tr>
<tr><td>Hưởng ứng</td><td>đầu gần trái dấu vật kia, đầu xa cùng dấu</td><td>chỉ dời chỗ</td></tr></table>
<div class="vd"><b>Ví dụ:</b> thuỷ tinh cọ lụa tích ${nC('+13')}: ${nw(m('n=13\\cdot10^{-9}/(1{,}6\\cdot10^{-19})\\approx8{,}1\\cdot10^{10}'))} electron sang lụa, lụa nhiễm điện âm.</div>
<h3><i>4</i>Thí nghiệm: thước nhựa, giấy vụn, lon nhôm</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> thước nhựa cọ tóc khô, đưa gần giấy vụn, rồi gần (không chạm) lon nhôm nằm ngang.</li>
<li><b>Thấy:</b> giấy vụn bị hút; lon lăn lại gần thước.</li>
<li><b>Rút ra:</b> thước nhiễm điện do cọ xát; lon do hưởng ứng: đầu gần trái dấu thước, bị hút mạnh hơn đầu xa bị đẩy.</li>
</ul></div>${H.lonNhom()}</div>
${foot(1)}</section>

<!-- TRANG 2: bảo toàn điện tích, định luật Coulomb, cân điện tử -->
<section class="page">
${head('BẢO TOÀN ĐIỆN TÍCH · ĐỊNH LUẬT COULOMB')}
<h3><i>1</i>Bảo toàn điện tích (mở rộng)</h3>${tag('2·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Hệ cô lập</b> (không trao đổi điện tích với bên ngoài): <b>tổng đại số</b> điện tích không đổi. Tổng đại số: cộng giữ nguyên dấu + và −.</li>
</ul></div>
<div class="fx"><div class="ten">${m('n')} quả cầu giống hệt chạm nhau rồi tách ra</div>
<div class="fxl">${m("q'=\\dfrac{q_1+q_2+\\dots+q_n}{n}")}</div>
<ul class="dn"><li><span class="ky">${m('q_i')}</span><span>điện tích trước khi chạm, kể cả dấu; ví dụ ${m('+5')}, ${m('-1')}, ${m('+2')} nC → ${m("q'=+2")} nC</span></li></ul></div>
<h3><i>2</i>Định luật Coulomb</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Điện tích điểm:</b> vật tích điện rất nhỏ so với khoảng cách đang xét. Cùng dấu thì đẩy, trái dấu thì hút.</li>
<li>Chỉ đúng cho điện tích điểm đứng yên; quả cầu tích điện đều: coi điện tích ở tâm.</li>
<li>Lực giữa hai điện tích điểm trong chân không có phương trùng đường nối chúng, độ lớn tỉ lệ thuận với tích độ lớn hai điện tích, tỉ lệ nghịch với bình phương khoảng cách.</li>
</ul></div>${H.haiDienTich()}</div>
<div class="fx"><div class="ten">Định luật Coulomb</div>
<div class="fxl">${m('F=k\\dfrac{|q_1q_2|}{\\varepsilon r^2}')}</div>
<ul class="dn"><li><span class="ky">${m('k')}</span><span>${m('9\\cdot10^9\\ \\mathrm{N{\\cdot}m^2/C^2}')}; ${m('F')} (N), ${m('q')} (C), ${m('r')} (m)</span></li><li><span class="ky">${eps}</span><span>hằng số điện môi, ${m('\\varepsilon\\ge1')}; chân không ${m('\\varepsilon=1')}, không khí ${m('\\varepsilon\\approx1')}; trong dầu, thuỷ tinh, nước nguyên chất lực giảm ${eps} lần</span></li></ul></div>
<div class="vd"><b>Ví dụ:</b> hai quả cầu ${nC('20')} cách nhau ${cm('2')} trong không khí: ${m('F=9\\cdot10^9\\cdot\\dfrac{(20\\cdot10^{-9})^2}{0{,}02^2}=9\\cdot10^{-3}\\ \\mathrm N')}.</div>
<h3><i>3</i>Số liệu minh hoạ: cân điện tử “cân” lực điện</h3>${tag('2·3')}
<div class="tt-ly"><div>
<p style="margin-top:0">Quả cầu A ${nC('+20')} trên cân (đã trừ bì); hạ quả B ${nC('+20')} thẳng phía trên A. Lực đẩy ${nw(`${m('F')} = (số cân)·${m('g')}`)}, ${nw(m('g=9{,}8\\ \\mathrm{m/s^2}'))}.</p>
<table class="gon"><tr><th>${m('r')} (cm)</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
<tr><td>Số cân (g)</td><td>0,92</td><td>0,41</td><td>0,23</td><td>0,15</td><td>0,10</td></tr>
<tr><td>${m('Fr^2')} (${m('10^{-6}')} N·m²)</td><td>3,61</td><td>3,62</td><td>3,61</td><td>3,68</td><td>3,53</td></tr></table>
<div style="margin:.6mm 0 0"><b>Kết luận:</b> tích ${m('Fr^2')} gần như không đổi, nên ${m('F')} tỉ lệ nghịch với ${m('r^2')}. Số đọc càng nhỏ, sai số tương đối càng lớn.</div>
</div></div>
${ktn([1])}
${foot(2)}</section>

<!-- TRANG 3: tổng hợp lực, cân bằng, ba cái bẫy, bài toán mẫu -->
<section class="page">
${head('TỔNG HỢP LỰC · CÂN BẰNG · BẪY')}
<h3><i>1</i>Tổng hợp lực điện</h3>${tag('3·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 38mm"><div>
<p style="margin-top:0">${q0} chịu lực của nhiều điện tích: ${m('\\vec F=\\vec F_1+\\vec F_2+\\dots')}, mỗi lực vẽ đúng chiều hút/đẩy.</p>
<table class="gon"><tr><th style="width:30mm">Hai lực</th><th>Hợp lực</th></tr>
<tr><td>Cùng chiều</td><td>${m('F=F_1+F_2')}</td></tr>
<tr><td>Ngược chiều</td><td>${m('F=|F_1-F_2|')}</td></tr>
<tr><td>Vuông góc</td><td>${m('F=\\sqrt{F_1^2+F_2^2}')}</td></tr>
<tr><td>Góc ${al} bất kì</td><td>${m('F^2=F_1^2+F_2^2+2F_1F_2\\cos\\alpha')}</td></tr>
<tr><td>${m('F_1=F_2')}, góc ${al}</td><td>${m('F=2F_1\\cos\\dfrac{\\alpha}{2}')}</td></tr></table>
</div>${H.deuLuc()}</div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Cùng hút hoặc cùng đẩy: ${nw(m('\\alpha=\\widehat{ACB}'))} · một hút, một đẩy: ${nw(m('\\alpha=180^\\circ-\\widehat{ACB}'))} (${q1} tại A, ${q2} tại B, ${q0} tại C).</li>
</ul></div>
<div class="vd"><b>Ví dụ:</b> tam giác đều cạnh ${cm('3')}, ${m('q_1=q_2=+3')} nC ở A, B; ${m('q_0=+2')} nC ở C. ${m('F_1=F_2=9\\cdot10^9\\cdot\\dfrac{3\\cdot10^{-9}\\cdot2\\cdot10^{-9}}{0{,}03^2}=6\\cdot10^{-5}\\ \\mathrm N')}; cùng đẩy nên ${m('\\alpha=60^\\circ')}; ${m('F=2F_1\\cos30^\\circ\\approx1{,}04\\cdot10^{-4}\\ \\mathrm N')}, theo phân giác góc C, hướng ra xa AB.</div>
${ktn([2])}
<h3><i>2</i>Cân bằng của điện tích chịu nhiều lực</h3>${tag('3·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li>${q0} ở C cân bằng dưới lực của ${q1} (A) và ${q2} (B): ${m('\\vec F_{10}+\\vec F_{20}=\\vec 0')}, hai lực cùng phương, ngược chiều, bằng độ lớn.</li></ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>C nằm trên đường thẳng AB, <b>gần điện tích có độ lớn nhỏ hơn</b>.</li></ul><ul>
<li><b>Cùng dấu:</b> C ở giữa A và B, ${nw(m('r_1+r_2=AB'))}. <b>Trái dấu:</b> C ở ngoài đoạn AB, ${nw(m('|r_1-r_2|=AB'))}. Vị trí C không phụ thuộc dấu, độ lớn của ${q0}.</li>
</ul></div>${H.canBang()}</div>
<div class="fx"><div class="ten">Vị trí cân bằng</div>
<div class="fxl">${m('\\dfrac{r_1}{r_2}=\\sqrt{\\dfrac{|q_1|}{|q_2|}}')}</div></div>
${ktn([3])}
<h3><i>3</i>Ba cái bẫy hay sập</h3>${tag('3·3')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>Quên đổi đơn vị, quên bình phương.</b> ${m('\\mu\\mathrm C')}, nC, pC là ${m('10^{-6}')}, ${m('10^{-9}')}, ${m('10^{-12}')} C; cm đổi ra m rồi mới bình phương.</span></div>
<div class="trap"><span><b>Chạm rồi tách: cộng độ lớn.</b> Cộng có dấu: ${uC('+8')} chạm ${uC('-4')} → mỗi quả ${uC('+2')}, không phải ${uC('6')}.</span></div>
<div class="trap"><span><b>“Điện tích lớn hơn đẩy mạnh hơn.”</b> Hai lực giữa ${q1}, ${q2} là cặp lực theo định luật III Newton: bằng độ lớn, ngược chiều.</span></div></div>
${ktn([4, 5, 6])}
<h3><i>4</i>Bài toán mẫu: hai quả cầu treo (mở rộng)</h3>${tag('3·4')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin-top:0">Hai quả cầu nhỏ giống nhau, mỗi quả ${nw('0,1 g')}, treo vào cùng một điểm bằng hai dây mảnh cách điện dài bằng nhau. Tích điện bằng nhau, chúng đẩy nhau; khi cân bằng hai dây hợp nhau ${m('90^\\circ')}, hai quả cách nhau ${cm('6')}; ${g10}. Tìm độ lớn điện tích mỗi quả.</p>
<ul>
<li>Mỗi quả chịu ${m('\\vec P')}, ${m('\\vec F')} (ngang), ${m('\\vec T')} (dọc dây); cân bằng nên ${m('\\vec F+\\vec P')} nằm dọc dây.</li>
<li>Mỗi dây lệch ${m('\\alpha=45^\\circ')}: ${m('\\tan\\alpha=\\dfrac FP')} nên ${m('F=mg\\tan45^\\circ=10^{-3}\\ \\mathrm N')}.</li>
<li>${m('|q|=r\\sqrt{\\dfrac Fk}=0{,}06\\sqrt{\\dfrac{10^{-3}}{9\\cdot10^9}}=2\\cdot10^{-8}\\ \\mathrm C=20\\ \\mathrm{nC}')}.</li>
</ul></div>${H.quaCauTreo('Lực lên quả bên phải.')}</div>
${ktn([7])}
<h3><i>5</i>Lực điện trong đời sống</h3>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Lọc bụi tĩnh điện:</b> máy lọc không khí hút bụi mịn lên tấm tích điện.</li>
<li><b>Máy in laser, photocopy:</b> mực bột bám lên trống tích điện theo hình chữ cần in.</li>
<li><b>Vòng chống tĩnh điện:</b> nối người lắp máy tính với đất, tránh tia lửa làm hỏng chip.</li>
</ul></div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Vật nhiễm điện âm, dương theo thuyết electron? Ba cách nhiễm điện, mỗi cách cho kết quả gì?', 5)}
${cot('<b>2.</b> Định luật bảo toàn điện tích; quả cầu giống hệt chạm nhau rồi tách ra?', 4)}
${cot('<b>3.</b> Định luật Coulomb: phát biểu, công thức, đơn vị.', 5)}
${cot(`<b>4.</b> Hợp lực của hai lực vuông góc; của hai lực bằng nhau hợp góc ${al}?`, 3)}
${cot(`<b>5.</b> Đặt ${q0} ở đâu để cân bằng giữa ${q1}, ${q2}?`, 4)}
${cot('<b>6.</b> Đổi đơn vị gì trước khi thay số? Hai lực của một cặp so với nhau ra sao?', 3)}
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
<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>${thuThach([
    ['★', `Quả cầu tích điện ${nw(m('+3{,}2\\cdot10^{-9}\\ \\mathrm C'))}; ${eC}. Quả cầu thừa hay thiếu bao nhiêu electron?`, 2],
    ['★★', `Tam giác ABC vuông tại C, ${m('CA=3')} cm, ${m('CB=4')} cm, trong không khí; ${m('q_A=-9\\cdot10^{-8}')} C, ${m('q_B=+1{,}2\\cdot10^{-7}')} C, ${m('q_0=+10^{-8}')} C tại C; ${kC}. Tính hợp lực lên ${q0}.`, 4],
    ['★★★', `${m('q_1=-2\\ \\mu\\mathrm C')} tại A, ${m('q_2=+8\\ \\mu\\mathrm C')} tại B, ${m('AB=12')} cm. Đặt ${q0} ở đâu để nó cân bằng? Kết quả có đổi nếu ${q0} âm?`, 4],
  ])}</div>${H.tamGiacTT()}</div>
<h3><i>3</i>Mô phỏng PhET</h3>
${phet([['coulombs-law', 'Định luật Coulomb (màn hình Thang đo vĩ mô)', wl('Dự đoán: khoảng cách còn một nửa, lực tăng mấy lần?', 1) + wl('Thấy:', 2)]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Chạm nhau rồi tách: điện tích, số electron chuyển ★</h3>${tag('7·1')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 50mm"><div>Hai quả cầu kim loại nhỏ giống hệt nhau mang ${m('q_1=-8{,}0')} nC và ${m('q_2=+2{,}0')} nC. Cho hai quả chạm nhau rồi tách ra; hệ cô lập; ${eC}. Số electron đã chuyển giữa hai quả là ${m('x\\cdot10^{10}')}. Tìm ${m('x')} <i>(làm tròn kết quả đến chữ số hàng phần mười)</i>.</div>${H.chamD1('')}</div>`, 3)}
${tl('Phần I', `Hai quả cầu kim loại nhỏ giống hệt nhau mang ${nC('+5{,}0')} và ${nC('-9{,}0')}, cho chạm nhau rồi tách ra; hệ cô lập. Điện tích mỗi quả sau khi tách là`
  + p1([nC('-2{,}0'), nC('+7{,}0'), nC('-4{,}0'), nC('-7{,}0')]), chon())}
<h3><i>2</i>Dạng 2 · Định luật Coulomb: lực, hút hay đẩy, điện tích ★</h3>${tag('7·2')}
${vd('Phần I', `Trong không khí, hai điện tích điểm ${m('q_1=+3{,}0\\ \\mu\\mathrm C')} và ${m('q_2=-5{,}0\\ \\mu\\mathrm C')} cách nhau ${cm('30')}; ${kC}. Lực tương tác giữa hai điện tích`
  + p1([`có độ lớn ${nw('1,5 N')}, là lực đẩy.`, `có độ lớn ${nw('1,5 N')}, là lực hút.`, `có độ lớn ${nw('0,45 N')}, là lực hút.`, `có độ lớn ${nw(m('1{,}5\\cdot10^{-4}\\ \\mathrm N'))}, là lực hút.`], true), 3)}
${tl('Phần III', `Hai điện tích điểm có độ lớn bằng nhau, đặt trong không khí cách nhau ${cm('4{,}0')}, đẩy nhau với lực ${nw('2,0 N')}; ${kC}. Độ lớn mỗi điện tích bằng bao nhiêu ${m('\\mu\\mathrm C')}? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(2) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Đổi môi trường, khoảng cách, điện tích ★★</h3>${tag('8·1')}
${vd('Phần II', `Hai điện tích điểm đặt trong không khí, cách nhau ${cm('6{,}0')}, hút nhau với lực ${nw(m('F_0=4{,}0\\ \\mathrm{mN}'))}.`
  + p2(['Hai điện tích trái dấu.',
        `Nhúng cả hai vào dầu có ${nw(m('\\varepsilon=4{,}0'))}, giữ nguyên khoảng cách, lực tương tác bằng ${nw('1,0 mN')}.`,
        `Vẫn trong dầu đó, muốn lực lại bằng ${nw('4,0 mN')} thì phải đặt hai điện tích cách nhau ${cm('1{,}5')}.`,
        `Trong không khí, tăng độ lớn ${q1} lên 3 lần và giảm khoảng cách còn ${cm('3{,}0')} thì lực bằng ${nw('48 mN')}.`]), 4)}
${tl('Phần III', `Hai điện tích điểm đặt trong không khí, cách nhau ${cm('6{,}0')}, hút nhau với lực ${nw(m('F_0'))}. Nhúng cả hai vào chất lỏng có ${nw(m('\\varepsilon=2{,}0'))}. Phải đặt chúng cách nhau bao nhiêu cm để lực vẫn bằng ${nw(m('F_0'))}? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(2) + p3())}
<h3><i>4</i>Dạng 4 · Vị trí cân bằng trên đường nối hai điện tích ★★</h3>${tag('8·2')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 50mm"><div>Trên thanh nhựa thẳng nằm ngang, đủ dài về hai phía, trong không khí, gắn cố định ${m('q_1=+36')} nC tại A và ${m('q_2=-4{,}0')} nC tại B, ${m('AB=9{,}0')} cm. Hạt nhỏ ${m('q_0=+2{,}0')} nC xâu vào thanh, trượt không ma sát. Hạt nằm cân bằng tại C cách A bao nhiêu cm?</div>${H.mienD4('')}</div>`, 4).replace('class="mau gian"', 'class="mau gian" data-gian="10"')}
${tl('Phần I', `Trong không khí, gắn cố định ${m('q_1=+4{,}0')} nC tại A và ${m('q_2=+9{,}0')} nC tại B, ${m('AB=10')} cm. Điện tích ${q0} đặt tại C nằm cân bằng. Điểm C`
  + p1([`nằm trong đoạn AB, ${m('CA=4{,}0')} cm.`, `nằm trong đoạn AB, ${m('CA=6{,}0')} cm.`, `nằm ngoài đoạn AB, phía A, ${m('CA=20')} cm.`, `nằm ngoài đoạn AB, phía B, ${m('CB=20')} cm.`], true), chon())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Hợp lực của hai điện tích lên một điện tích ★★★</h3>${tag('9·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Trong không khí, ${m('q_1=+4{,}0')} nC tại A, ${m('q_2=-12')} nC tại B, ${m('q_0=+2{,}0')} nC tại C; ${m('CA=3{,}0')} cm, ${m('CB=6{,}0')} cm, CA vuông góc CB; ${kC}.</div>${H.tamGiacD5('')}</div>`
  + p2([`Lực ${m('\\vec F_1')} do ${q1} đẩy ${q0} ra xa A.`,
        `Lực do ${q2} tác dụng lên ${q0} có độ lớn ${nw(m('6{,}0\\cdot10^{-5}\\ \\mathrm N'))}.`,
        `Hợp lực tác dụng lên ${q0} có độ lớn ${nw(m('1{,}4\\cdot10^{-4}\\ \\mathrm N'))}.`,
        `Góc giữa hợp lực và ${m('\\vec F_1')} xấp xỉ ${m('37^\\circ')}.`]), 4)}
${tl('Phần III', `Trong không khí, ${m('q_1=+6{,}0')} nC tại A, ${m('q_2=+16')} nC tại B, ${m('q_0=+1{,}0')} nC tại C; ${m('CA=3{,}0')} cm, ${m('CB=4{,}0')} cm, CA vuông góc CB; ${kC}. Hợp lực tác dụng lên ${q0} bằng ${m('x\\cdot10^{-5}\\ \\mathrm N')}. Tìm ${m('x')} <i>(làm tròn kết quả đến chữ số hàng phần mười)</i>.`, lines(3) + p3())}
<h3><i>6</i>Bài tổng hợp: hai quả cầu chạm nhau</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–5', `Hai quả cầu kim loại nhỏ giống hệt nhau đặt tại A và B trong không khí, ${m('AB=3{,}0')} cm, mang ${m('q_A=+6{,}0')} nC và ${m('q_B=-2{,}0')} nC; ${kC}.`
  + p2([`Ban đầu hai quả hút nhau với lực ${nw(m('1{,}2\\cdot10^{-4}\\ \\mathrm N'))}.`,
        'Cho hai quả chạm nhau rồi đặt lại chỗ cũ, hai quả đẩy nhau với lực bằng một phần ba lực ban đầu.',
        `Sau khi chạm, đặt điện tích ${nC('+1{,}0')} tại trung điểm AB thì điện tích này nằm cân bằng.`,
        `Sau khi chạm, đặt điện tích ${nC('+1{,}0')} tại C sao cho tam giác ABC đều thì hợp lực tác dụng lên nó có độ lớn ${nw(m('4{,}0\\cdot10^{-5}\\ \\mathrm N'))}.`]), lines(4))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: A &nbsp;|&nbsp; D2: 0,60 &nbsp;|&nbsp; D3: 4,2 &nbsp;|&nbsp; D4: A &nbsp;|&nbsp; D5: 10,8 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
