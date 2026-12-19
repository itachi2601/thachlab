// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs, tt-l11-bai24.mjs) cho VL11 Bài 26 · Thực hành: đo suất điện động
// và điện trở trong của pin điện hoá (lesson 45). Bài THỰC HÀNH: lý thuyết đi theo mạch bài web (content/lesson-samples/l11-thuc-hanh-do-sdd-pin/
// theory.src.html): cơ sở lí thuyết · dụng cụ + sơ đồ · các bước + an toàn · BẢNG SỐ LIỆU + LƯỚI ĐỒ THỊ cùng trang · xử lí kết quả + sai số ·
// bài toán mẫu · lỗi thường gặp. Bài tập mẫu theo scripts/data/bai-tap-mau/45.json (3 dạng) (Dạng 1 ví dụ = đề hai cặp số của
// 45.json Dạng 1, đổi 19/12/2026; hình đồ thị doThiSo không còn dùng): hai cặp số · số chỉ đồng hồ + R0 + lỗi mắc mạch, U/I · bảng số liệu + sai số; tổng hợp dùng bảng pin sạc (số liệu dựng từ ℰ = 1,30 V, r = 0,15 Ω).
// PhET circuit-construction-kit-dc + ba clip thí nghiệm dựng lại của bài. Đáp số tự làm / tổng hợp tính bằng Python 18/12/2026
// (bảng nhiều điểm: hai điểm xa nhất và hồi quy cho cùng kết quả sau làm tròn).
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai26.mjs → out/ruot-tap-vl11-bai26-tomtat.pdf
import { hinhL11b26 as H } from './hinh-l11-bai26.mjs';

export const traTT = 'cơ sở lí thuyết 1·1 · dụng cụ, sơ đồ 1·2 · các bước 2·1 · lỗi mắc mạch 2·2 · bảng số liệu, đồ thị 2·3 · xử lí kết quả 3·1 · sai số 3·2 · bài mẫu 3·3 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · tổng hợp 9·1';

const CLIP = (n, d) => `https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l11-do-sdd-pin-0${n}-${d}.mp4`;

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s) => nw(m(s));
  const E = m('\\mathcal E'), r = m('r'), U = m('U'), I = m('I'), R0 = m('R_0'), Rx = m('R_x');
  const V = (s) => u(`${s}\\ \\mathrm V`), A = (s) => u(`${s}\\ \\mathrm A`), Om = (s) => u(`${s}\\ \\Omega`);
  const fs = (w) => `grid-template-columns:1fr ${w}mm`;
  const bangNgang = (Rxs, Is, Us) => `<table class="gon" style="text-align:center;margin:.6mm 0"><tr><th style="text-align:left">Lần</th>${Rxs.map((_, i) => `<th>${i + 1}</th>`).join('')}</tr>`
    + `<tr><th style="text-align:left">${Rx} (Ω)</th>${Rxs.map((x) => `<td>${x}</td>`).join('')}</tr><tr><th style="text-align:left">${I} (A)</th>${Is.map((x) => `<td>${x}</td>`).join('')}</tr><tr><th style="text-align:left">${U} (V)</th>${Us.map((x) => `<td>${x}</td>`).join('')}</tr></table>`;
  const bangDien = (ten) => `<div><div style="font-weight:700;color:var(--navy);margin-bottom:.4mm">${ten}</div><table style="text-align:center;font-size:var(--fs-body)">
<tr><th style="width:10mm">Lần</th><th style="width:15mm">${Rx} (Ω)</th><th>${I} (A)</th><th>${U} (V)</th></tr>
${[100, 20, 10, 5, 2, 0].map((x, i) => `<tr><td style="height:9mm"><b>${i + 1}</b></td><td>${x}</td><td></td><td></td></tr>`).join('')}</table></div>`;
  // Kiểm tra nhanh: 6 câu tl-quiz của theory.src.html (bỏ ô "chắc/không chắc"), không in đáp án
  const ktn = ktnTu({
    1: { de: `Đường thẳng ${U}–${I} của một pin cắt trục ${U} tại ${V('1{,}50')} và đi qua điểm ${u('(0{,}50\\ \\mathrm A;\\ 1{,}10\\ \\mathrm V)')}. Điện trở trong của pin là`, ops: [Om('0{,}8'), Om('2{,}2'), Om('3{,}0'), Om('1{,}25')] },
    2: { de: `Vì sao phải mắc thêm điện trở bảo vệ ${Om('R_0=2{,}0')} nối tiếp với biến trở?`, ops: [`Để vôn kế đọc đúng ${E} mà không cần ngắt K.`, `Khi biến trở về 0, mạch ngoài còn ${Om('2')}, dòng điện không vọt lên.`, 'Để làm tăng suất điện động của pin lên một chút.', `Để đồ thị ${U}–${I} trở thành một đường thẳng.`], doc: true },
    5: { de: `Chỉ dùng hai trong sáu lần đo của bảng mẫu để tính ${r} (chưa vẽ đường). Muốn sai số nhỏ nhất thì chọn hai lần nào?`, ops: ['Lần 2 và 3, vì hai điểm gần nhau nên đường thẳng “sát” nhất.', 'Lần 3 và 4, nằm giữa bảng, tránh hai đầu.', 'Cặp nào cũng như nhau, mọi điểm đều trên một đường thẳng.', 'Lần 1 và 6, hai điểm xa nhau nhất.'], doc: true },
    3: { de: `Pin ${u('\\mathcal E=1{,}50\\ \\mathrm V')}, ${Om('r=0{,}8')} nối động cơ kéo dòng ${A('0{,}50')}. Hiệu điện thế hai đầu động cơ là`, ops: [V('1{,}50'), V('1{,}90'), V('1{,}10'), V('0{,}40')] },
    4: { de: 'Một học sinh lỡ mắc ampe kế song song với hai cực pin. Điều gì xảy ra?', ops: ['Ampe kế nối tắt hai cực: dòng điện rất lớn, pin nóng, ampe kế quá tải.', 'Ampe kế chỉ 0, vì không có dòng điện nào đi qua nó.', 'Ampe kế đọc đúng dòng điện qua biến trở nên không sao.', `Ampe kế làm việc như vôn kế, chỉ đúng ${E} của pin.`], doc: true },
    6: { de: `Lần đo 5 trong bảng mẫu: ${A('I=0{,}311')}, ${V('U=1{,}25')}. Một học sinh tính ${u('r=U/I=4{,}0\\ \\Omega')}. Nhận xét nào đúng?`, ops: [`Đúng, vì ${m('R=U/I')} áp dụng cho mọi đoạn mạch.`, `Sai, phải tính ${u('r=I/U=0{,}25\\ \\Omega')}.`, `Sai, phải lấy ${u('\\mathcal E/I=1{,}50/0{,}311\\approx4{,}8\\ \\Omega')}.`, `Sai: ${Om('4{,}0')} là ${m('R_0+R_x')}, điện trở mạch ngoài lần đo đó.`], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, cơ sở lí thuyết, dụng cụ + sơ đồ -->
<section class="page">
${head('BÀI 26 · THỰC HÀNH: ĐO SUẤT ĐIỆN ĐỘNG VÀ ĐIỆN TRỞ TRONG CỦA PIN', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Lắp mạch đo, đọc đúng ampe kế và vôn kế, ghi bảng số liệu ${m('(I;\\ U)')}</div>
<div style="margin:.3mm 0"><span class="ck"></span>Vẽ đồ thị ${U} theo ${I}, từ đường thẳng suy ra ${E} và ${r} của pin</div>
<div style="margin:.3mm 0"><span class="ck"></span>Ghi kết quả kèm sai số; nêu nguyên nhân sai số và cách giảm</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="${fs(46)}"><div>
<p style="margin:0 0 1mm">Xe đồ chơi chạy pin AA đứng ì. Vôn kế đo hai đầu viên pin lúc chưa lắp vào xe chỉ ${V('1{,}50')}; lúc động cơ đang quay chỉ còn ${V('1{,}06')}. Vì sao số đo tụt đi?</p>
<div class="opt"><span class="b">A</span><span>Đồng hồ đo sai mỗi khi có dòng chạy trong mạch</span></div>
<div class="opt"><span class="b">B</span><span>Động cơ “hút” bớt suất điện động của viên pin</span></div>
<div class="opt"><span class="b">C</span><span>Có dòng thì pin sụt áp bên trong, pin cũ sụt nhiều</span></div>
<div class="opt"><span class="b">D</span><span>Pin hết năng lượng, chỉ còn “điện áp ảo” ở hai cực</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.xeDoChoi()}</div>
<h3><i>3</i>Cơ sở lí thuyết: ${m('U=\\mathcal E-Ir')} là một đường thẳng</h3>${tag('1·1')}
<div class="fx"><div class="ten">Mạch ngoài: ${R0} nối tiếp ${Rx}. Định luật Ohm cho toàn mạch</div>
<div class="fxl">${m('I=\\dfrac{\\mathcal E}{R_0+R_x+r}\\ \\Rightarrow\\ U=I(R_0+R_x)=\\mathcal E-Ir')}</div>
<ul class="dn"><li><span class="ky">${U}</span><span>hiệu điện thế hai cực pin (V), vôn kế đọc</span></li><li><span class="ky">${I}</span><span>cường độ dòng điện trong mạch (A), ampe kế đọc</span></li><li><span class="ky">${m('\\mathcal E,\\ r')}</span><span>suất điện động (V), điện trở trong (Ω) của pin</span></li></ul></div>
<div class="tt-ly fig-side" style="${fs(52)}"><div><ul style="margin-top:0">
<li>Đồ thị ${U} theo ${I} là <b>đường thẳng dốc xuống</b>: cắt trục ${U} tại ${E} (lúc ${m('I=0')}); hệ số góc ${m('-r')}: thêm ${u('1\\ \\mathrm A')} thì ${U} tụt thêm ${r} vôn.</li>
<li>Hai điểm trên đường: ${u('U_1=\\mathcal E-I_1r')}, ${u('U_2=\\mathcal E-I_2r')}. Trừ vế: ${u('U_1-U_2=(I_2-I_1)\\,r')}.</li>
</ul></div>${H.duongThang('Đường U–I của một pin; hai điểm (1), (2) trên đường.')}</div>
<div class="fx"><div class="ten">Điện trở trong từ hai điểm trên đường thẳng</div>
<div class="fxl">${m('r=\\dfrac{U_1-U_2}{I_2-I_1}')} &nbsp;&nbsp;&nbsp; ${m('\\mathcal E=U+Ir')}</div>
<div style="font-size:var(--fs-body)">Mẹo nhớ: “vôn tụt chia ampe tăng”.</div></div>
${ktn([1])}
${phet([[CLIP(1, '20261127'), 'Video: pin cũ lúc hở mạch và lúc có tải', wl('Dự đoán:', 1) + wl('Thấy:', 1)]])}
<h3><i>4</i>Dụng cụ và sơ đồ mạch đo</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="${fs(58)}"><div><ul style="margin-top:0">
<li>Pin cần đo: pin AA đã dùng (pin cũ) và một pin mới cùng loại để so sánh.</li>
<li>Biến trở ${Rx} từ 0 đến ${Om('100')}: vặn để đổi dòng điện.</li>
<li>Điện trở bảo vệ ${Om('R_0=2{,}0')}: chặn dòng quá lớn khi ${m('R_x=0')}.</li>
<li>Hai đồng hồ đa năng hiện số: vôn kế thang ${V('2')} (đọc tới ${V('0{,}01')}), ampe kế thang ${A('2')} (đọc tới ${A('0{,}001')}).</li>
<li>Khoá K, bảng lắp mạch, dây nối.</li>
<li><b>Cách mắc:</b> vôn kế song song hai cực pin (đo ${U} giữa M và N); ampe kế nối tiếp; khoá K chỉ đóng lúc đọc số.</li>
</ul></div>${H.soDo()}</div>
${foot(1)}</section>

<!-- TRANG 2: các bước, an toàn, bảng số liệu + lưới đồ thị cùng trang -->
<section class="page">
${head('CÁC BƯỚC TIẾN HÀNH')}
<h3><i>1</i>Các bước tiến hành và an toàn</h3>${tag('2·1')}
<div class="tt-ly"><ol style="margin:0;padding-left:5mm">
<li>Lắp mạch theo sơ đồ. Kiểm tra cực đồng hồ, chọn thang: vôn kế ${V('2')}, ampe kế ${A('2')}. Khoá K mở.</li>
<li>Vặn ${m('R_x=100\\ \\Omega')}. Đóng K, đọc nhanh ${U} và ${I}, ghi bảng, <b>ngắt K ngay</b>.</li>
<li>Giảm ${Rx} lần lượt: 20; 10; 5; 2; ${Om('0')}; mỗi lần lặp bước 2. Tổng cộng 6 lần đo.</li>
<li>Thay pin mới, giữ nguyên mạch và các giá trị ${Rx}, đo lại 6 lần.</li>
<li>Vẽ đồ thị ${U} theo ${I} cho hai pin; đọc ${E}, tính ${r}; ước lượng sai số; ghi kết quả.</li>
</ol></div>
<div class="chot"><b>An toàn:</b> không nối thẳng hai cực pin bằng dây hay ampe kế (đoản mạch: pin nóng, hỏng đồng hồ); không đóng K lâu vì pin nóng lên, ${E} và ${r} thay đổi.</div>
${phet([[CLIP(2, '20261127'), 'Video: số chỉ vôn kế qua từng nấc biến trở', wl('Dự đoán:', 1) + wl('Thấy:', 1)]])}
${ktn([2])}
<h3><i>2</i>Lỗi thường gặp khi mắc mạch và đọc số</h3>${tag('2·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Vôn kế đọc 1,5 V nên pin cấp 1,5 V.”</b> Hở mạch vôn kế đọc ${E}; có tải chỉ còn ${m('U=\\mathcal E-Ir')}.</span></div>
<div class="trap"><span><b>Mắc nhầm chỗ ampe kế và vôn kế.</b> Ampe kế điện trở rất nhỏ: nối tiếp. Vôn kế điện trở rất lớn: song song.</span></div>
<div class="trap"><span><b>Lấy một cặp số rồi tính ${m('r=U/I')}.</b> ${m('U/I')} là điện trở mạch ngoài ${m('R_0+R_x')}; phải lấy ${m('(\\mathcal E-U)/I')} hoặc dùng cặp số thứ hai.</span></div></div>
${ktn([3, 4])}
<h3><i>3</i>Bảng số liệu và đồ thị ${U} theo ${I}</h3>${tag('2·3')}
<div style="display:flow-root">
<div class="two">${bangDien('Pin cũ')}${bangDien('Pin mới')}</div>
<div style="width:134mm;margin:1.5mm auto 0">${H.luoi('Pin cũ: chấm “×”, kẻ nét liền. Pin mới: chấm “o”, kẻ nét đứt. Kẻ đường thẳng để các điểm nằm đều hai bên.')}</div>
</div>
${foot(2)}</section>

<!-- TRANG 3: xử lí kết quả, sai số, bài toán mẫu, lỗi thường gặp -->
<section class="page">
${head('XỬ LÍ KẾT QUẢ · SAI SỐ')}
<h3><i>1</i>Xử lí kết quả</h3>${tag('3·1')}
<table style="text-align:center;font-size:var(--fs-body)"><tr><th style="width:18mm"></th><th>${E} (V)</th><th>Điểm A ${m('(I;\\ U)')}</th><th>Điểm B ${m('(I;\\ U)')}</th><th>${r} (Ω)</th></tr>
<tr><td style="height:9mm"><b>Pin cũ</b></td><td></td><td></td><td></td><td></td></tr>
<tr><td style="height:9mm"><b>Pin mới</b></td><td></td><td></td><td></td><td></td></tr></table>
<div class="tt-ly"><ul>
<li>${E}: đọc ở giao điểm của đường thẳng (kéo dài) với trục ${U}.</li>
<li>A, B chọn <b>trên đường thẳng</b> (không nhất thiết là điểm đo), xa nhau: ${u('r=\\dfrac{U_A-U_B}{I_B-I_A}')}.</li>
</ul></div>
<div class="fx" style="margin-top:2.5mm"><div class="ten">Sai số của ${r} (thương của hai hiệu)</div>
<div class="fxl">${m('\\dfrac{\\Delta r}{r}=\\dfrac{\\Delta U+\\Delta U}{U_A-U_B}+\\dfrac{\\Delta I+\\Delta I}{I_B-I_A}')}</div>
<div style="font-size:var(--fs-body)">Sai số của một hiệu bằng tổng hai sai số. ${E} đọc thẳng trên trục nên ${m('\\Delta\\mathcal E\\approx\\Delta U')}.</div></div>
${wl('Pin cũ:', 1)}${wl('Pin mới:', 1)}
<div class="gian"><div style="margin-top:1mm"><b>Báo cáo.</b> Pin nào có ${r} lớn hơn? Vì sao xe đồ chơi chạy yếu với pin cũ?</div>${lines(2)}</div>
<h3><i>2</i>Sai số đến từ đâu</h3>${tag('3·2')}
<table class="gon"><tr><th>Nguyên nhân</th><th>Khắc phục</th></tr>
<tr><td>Vôn kế ${V('\\pm0{,}01')}, ampe kế ${A('\\pm0{,}002')}</td><td>Tính ${r} từ hai điểm xa nhau</td></tr>
<tr><td>Dây nối giữa pin và chỗ kẹp vôn kế cộng thêm vào ${r}</td><td>Dây ngắn, kẹp vôn kế sát cực pin</td></tr>
<tr><td>Chuôi cắm, khoá K lỏng: số nhảy</td><td>Thay chuôi, khoá</td></tr>
<tr><td>Thang đo quá lớn: mất chữ số lẻ</td><td>Chọn thang ${V('2')}, ${A('2')}</td></tr>
<tr><td>Đóng K lâu: pin nóng, ${E} và ${r} trôi</td><td>Đọc nhanh, ngắt ngay</td></tr>
<tr><td>Đọc, ghi nhầm mA với A, nhầm cột</td><td>Đọc lại đơn vị, ghi ngay đúng cột</td></tr></table>
<div class="tt-ly"><ul><li>Ampe kế không nằm giữa M, N (hai điểm vôn kế kẹp) nên điện trở của ampe kế không cộng vào ${r} đo được.</li></ul></div>
<h3><i>3</i>Bài toán mẫu: xử lí bảng số liệu pin cũ</h3>${tag('3·3')}
<div class="tt-ly"><p style="margin-top:0">Pin cũ, ${Om('R_0=2{,}0')}; vôn kế ${V('\\pm0{,}01')}, ampe kế ${A('\\pm0{,}002')}:</p>
${bangNgang([100, 20, 10, 5, 2, 0], ['0,014', '0,066', '0,117', '0,191', '0,311', '0,534'], ['1,48', '1,44', '1,40', '1,35', '1,25', '1,06'])}
<ul>
<li><b>a)</b> Chấm 6 điểm, kẻ đường thẳng sao cho các điểm nằm đều hai bên.</li>
<li><b>b)</b> Giao trục ${U}: ${u('\\mathcal E=1{,}50\\ \\mathrm V')}. Hai điểm trên đường, xa nhau: A${m('(0;\\ 1{,}50)')}, B${m('(0{,}500;\\ 1{,}09)')}: ${u('r=\\dfrac{1{,}50-1{,}09}{0{,}500-0}=0{,}82\\ \\Omega')}.</li>
<li><b>c)</b> ${u('\\dfrac{\\Delta r}{r}=\\dfrac{0{,}02}{0{,}41}+\\dfrac{0{,}004}{0{,}500}\\approx0{,}057')}, ${u('\\Delta r\\approx0{,}05\\ \\Omega')}. Kết quả: ${u('\\mathcal E=1{,}50\\pm0{,}01\\ \\mathrm V')}; ${u('r=0{,}82\\pm0{,}05\\ \\Omega')}.</li>
<li><b>Kiểm tra:</b> thế lần 6: ${u('U=1{,}50-0{,}534\\cdot0{,}82\\approx1{,}06\\ \\mathrm V')}, khớp bảng.</li>
<li><b>Pin mới</b>, cùng mạch: đường thẳng thoải hơn hẳn; ${E} gần bằng pin cũ, ${r} nhỏ hơn nhiều lần. Pin “hết” là do ${r} tăng, không phải do mất ${E}.</li>
</ul></div>
${phet([[CLIP(3, '20261203'), 'Video: pin cũ và pin mới trên đồ thị U–I', wl('Dự đoán:', 1) + wl('Thấy:', 1)]])}
${ktn([5, 6])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot(`<b>1.</b> Vôn kế hở mạch đọc 1,5 V nghĩa là gì, không nghĩa là gì?`, 4)}
${cot(`<b>2.</b> Đồ thị ${U}–${I} của pin có dạng gì? Đọc ${E} và tính ${r} từ đồ thị thế nào?`, 5)}
${cot(`<b>3.</b> Kể dụng cụ và cách mắc. Bỏ ${R0} thì sao?`, 4)}
${cot('<b>4.</b> Nêu các bước đo cho pin cũ và pin mới, kèm điều cần giữ an toàn.', 5)}
${cot('<b>5.</b> Kể các nguồn sai số và hai cách giảm sai số chính.', 4)}
${cot(`<b>6.</b> Vì sao không tính ${r} bằng ${m('U/I')} của một cặp số? Pin “hết” là do ${E} giảm hay ${r} tăng?`, 4)}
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
    ['★', `Đường ${U}–${I} của ắc quy cắt trục ${U} tại ${V('12{,}6')}, đi qua ${u('(20\\ \\mathrm A;\\ 11{,}6\\ \\mathrm V)')}. Tính ${r}.`, 2],
    ['★★', `Pin cũ (${u('\\mathcal E=1{,}50\\ \\mathrm V')}, ${Om('r=0{,}82')}) cấp dòng ${A('0{,}50')}. Tính công suất hao phí trong pin, so với công suất pin phát.`, 3],
    ['★★★', `Chỉ có vôn kế và điện trở ${Om('R=4{,}0')} đã biết: nêu các bước đo ${r} và điều kiện để kết quả tin được.`, 4],
  ])}
<h3><i>3</i>Mô phỏng và video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:0 4mm">${phet([
    ['circuit-construction-kit-dc', `Đo ${E}, ${r} của pin (PhET, màn Lab)`, wl('Dự đoán:', 1) + wl('Thấy:', 1)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<div class="nd2">Các bài dưới đây: ampe kế, vôn kế lí tưởng; bỏ qua điện trở dây nối.</div>
<h3><i>1</i>Dạng 1 · Hai điểm của đường ${U}–${I}: ${r} và ${E} ★</h3>${tag('7·1')}
${vd('Phần II', `Đo một viên pin: mắc pin với điện trở bảo vệ, biến trở, ampe kế nối tiếp và vôn kế ở hai cực pin. Vặn biến trở hai lần, đọc được: lần 1 ${A('I_1=0{,}20')}, ${V('U_1=1{,}36')}; lần 2 ${A('I_2=0{,}60')}, ${V('U_2=1{,}00')}. Hai lần đo cùng một pin, ${E} và ${r} không đổi.`
  + p2([`Điện trở trong của pin là ${Om('0{,}90')}.`,
        `Suất điện động của pin là ${V('1{,}36')}.`,
        `Khi dòng điện qua pin là ${A('0{,}40')} thì hiệu điện thế hai cực pin là ${V('1{,}18')}.`,
        `Nối tắt hai cực pin thì dòng điện qua pin khoảng ${A('1{,}7')}.`]), 3)}
${tl('Phần III', `Một viên pin khác cho hai cặp số khi đổi biến trở: lần 1 ${A('I_1=0{,}10')}, ${V('U_1=1{,}45')}; lần 2 ${A('I_2=0{,}50')}, ${V('U_2=1{,}13')} (${U} là số chỉ vôn kế ở hai cực pin). Suất điện động của pin bằng bao nhiêu vôn?`, lines(3) + p3())}
<h3><i>2</i>Dạng 2 · Số chỉ đồng hồ, vai trò của ${R0}, lỗi mắc mạch ★★</h3>${tag('7·2')}
${vd('Phần II', `<div class="fig-side" style="${fs(48)}"><div>Mạch đo như hình: pin cũ có ${u('\\mathcal E=1{,}55\\ \\mathrm V')}, ${Om('r=0{,}60')}; điện trở bảo vệ ${Om('R_0=2{,}0')} nối tiếp biến trở đang ở ${Om('R_x=3{,}0')}; ampe kế thang ${A('2')}. Khoá K đóng.</div>${H.soDo('')}</div>`
  + p2([`Ampe kế chỉ khoảng ${A('0{,}28')}.`,
        `Vôn kế chỉ ${V('1{,}55')}.`,
        `Bỏ ${R0} rồi vặn biến trở về 0 thì dòng điện qua pin vẫn nằm trong thang ampe kế.`,
        `Mắc nhầm ampe kế song song với hai cực pin thì dòng điện qua ampe kế khoảng ${A('2{,}6')}.`]), 4)}
${tl('Phần I', `Một lần đo có ${Om('R_0=2{,}0')}, ${Om('R_x=3{,}0')}, ampe kế chỉ ${A('0{,}28')}, vôn kế ở hai cực pin chỉ ${V('1{,}40')}. Một học sinh tính ${u('U/I=5{,}0\\ \\Omega')}. Giá trị ${Om('5{,}0')} là`
  + p1(['điện trở trong của pin.', `điện trở toàn mạch ${m('R_0+R_x+r')}.`, `điện trở mạch ngoài ${m('R_0+R_x')}.`, 'điện trở của ampe kế.'], true), chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Bảng số liệu: chọn cặp điểm, tính ${r}, ${E}, sai số ★★★</h3>${tag('8·1')}
${vd('Phần II', `Bảng số liệu đo một viên pin AA, ${Om('R_0=2{,}0')}; vôn kế ${V('\\pm0{,}01')}, ampe kế ${A('\\pm0{,}002')}:`
  + bangNgang([100, 20, 10, 5, 2, 0], ['0,015', '0,069', '0,124', '0,208', '0,348', '0,633'], ['1,54', '1,52', '1,49', '1,46', '1,39', '1,27'])
  + p2(['Để tính r (không vẽ đồ thị) nên chọn lần 2 và lần 3, vì hai điểm gần nhau.',
        `Dùng lần 1 và lần 6, điện trở trong của pin khoảng ${Om('0{,}44')}.`,
        `Suất điện động của pin khoảng ${V('1{,}55')}.`,
        `Cộng sai số tỉ đối của tử và mẫu, sai số tuyệt đối của ${r} khoảng ${Om('0{,}10')}.`]), 4)}
${tl('Phần III', `Bảng số liệu một viên pin khác, ${Om('R_0=2{,}0')}:`
  + bangNgang([50, 10, 5, 2, 0], ['0,030', '0,124', '0,207', '0,343', '0,612'], ['1,54', '1,49', '1,45', '1,37', '1,22'])
  + `Dùng hai lần đo xa nhau nhất, điện trở trong của pin bằng bao nhiêu ôm? <i>(Làm tròn kết quả đến chữ số hàng phần trăm.)</i>`, lines(3) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>4</i>Bài tổng hợp: pin sạc</h3>${tag('9·1')}
${tl('Phần II · gộp dạng 1–3', `Đo một viên pin sạc AA với ${Om('R_0=2{,}0')}; vôn kế ${V('\\pm0{,}01')}, ampe kế ${A('\\pm0{,}002')}:`
  + bangNgang([100, 20, 10, 5, 2, 0], ['0,013', '0,059', '0,107', '0,182', '0,313', '0,605'], ['1,30', '1,29', '1,28', '1,27', '1,25', '1,21'])
  + p2([`Dùng lần 1 và lần 6, điện trở trong của pin khoảng ${Om('0{,}15')}.`,
        `Suất điện động của pin sạc khoảng ${V('1{,}50')}, như pin thường.`,
        `Ở lần 6, tỉ số ${u('U/I\\approx2{,}0\\ \\Omega')} là điện trở trong của pin.`,
        `Khi pin sạc cấp dòng ${A('0{,}50')}, hiệu điện thế hai cực pin khoảng ${V('1{,}22')}.`]), lines(3))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 1,53 &nbsp;|&nbsp; D2: C &nbsp;|&nbsp; D3: 0,55 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};
