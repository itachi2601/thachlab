// Ruột tập VL12 · Chương 3 · Bài 11 (Thực hành: đo độ lớn cảm ứng từ, lesson 12) — bố cục TÓM TẮT
// (thầy chốt 17–18/12/2026, mẫu bài 17 VL12: bai14-tomtat.mjs; thực hành cùng lớp: tt-l12-bai4.mjs; cùng chương: tt-l12-c3-bai9.mjs).
// Số bài in ở tiêu đề theo SGK KNTT: Bài 15 mục III (docs/ra-soat-sgk-2026-12-17/L12-B.md); khoiTao bai: TOM_TAT ? 15 : 11.
// Bộ dụng cụ: theo web (cân điện tử + nam châm chữ U + khung một vòng treo giá riêng, như SGK Bài 20 BT4); SGK Bài 15 dùng khung
// 200 vòng treo vào lực kế — ghi một dòng ở mục dụng cụ, thử thách ★★★ dùng cuộn nhiều vòng.
// Bài THỰC HÀNH: tr.1–3 = mục đích, dụng cụ, cơ sở lí thuyết, các bước, bảng số liệu kẻ sẵn, xử lí số liệu (trung bình, sai số,
// độ dốc), nguồn sai số có chiều (T7), bẫy; Kiểm tra nhanh = 6 câu tl-quiz của theory.src.html, đặt ngay sau mục tương ứng.
// tr.7–9 = 7 dạng câu hỏi thí nghiệm theo đề TN THPT (khung T1–T14, docs/QUY-TAC-THI-NGHIEM-TRONG-BAI.md), mỗi dạng Ví dụ + Tự làm,
// cuối có bài tổng hợp Phần II (kiểu đề 2025 câu II.2: dây mang dòng trên cân trong từ trường).
// Đáp số tính bằng Python 18/12/2026 (g = 9,81):
//   Lý thuyết: bảng web l = 4,0 cm: B = 0,1226; 0,1189; 0,1185; 0,1208; 0,1197 → B̄ = 0,1201, ΔB = 0,0013 → (0,120 ± 0,001) T;
//             k = 26,87/55 = 0,4885 g/A → B = 0,120 T; sai số dụng cụ hàng 3,0 A: 0,69 + 1,67 + 1,25 ≈ 3,6 %.
//   Tự làm: D1 A (đảo cả I và B: lực giữ chiều) · D2 C · D3 1,62e-3·9,81/(2,5·0,05) = 0,1271 T → 127 · D4 TB 98, Δ = 2, δ = 2,04 % → 2,0
//           · D5 0,51 + 1,25 + 1,25 = 3,01 % → 3,0 · D6 k = 2,20/4,0 = 0,55 g/A → B = 0,1079 T → 108
//           · D7 Đ S Đ S (Δm đúng = (2,17 + 1,77)/2 = 1,97 g; lệch 30°: F = BIl/2 nên B tính ra bằng nửa, không gấp đôi)
//           · tổng hợp Đ Đ S Đ (B = 1,02e-3·9,81/(2,0·0,05) = 0,1001 T; 3,0 A đảo chiều: −1,53 g; δ = 0,98 + 2,5 + 1,0 = 4,48 %).
//   Ví dụ (không in đáp án): D1 B (cân giảm → nam châm bị kéo lên → lực lên dây hướng xuống) · D2 D · D3 1,80e-3·9,81/(3,0·0,06) = 0,0981 T → 98
//           · D4 TB 0,120, Δ = 0,0015 T → 1,5 mT · D5 0,83 + 2,5 + 1,0 = 4,33 % → 4,3 · D6 k = 0,408 g/A → B = 0,1001 T → 100 · D7 Đ S Đ Đ.
//   Bài toán mẫu (web mục V, thêm 19/12): F = 2,403·10⁻² N, B = 0,1202 T; δB = 0,41 + 1,25 + 1,0 = 2,66 % → ΔB = 0,003 T; 2,0 A → 1,225 ≈ 1,23 g.
//   Thử thách: ★ 0,1185 → 0,119 T · ★★ 2,04 A ≈ 2,0 A · ★★★ F = 20·0,12·0,50·0,040 = 0,048 N → 4,89 g ≈ 4,9 g.
//   Kiểm tra nhanh câu 4: 1,0 A: 2,0 + 5,0 + 1,25 ≈ 8,3 %; 5,0 A: 0,4 + 1,0 + 1,25 ≈ 2,7 %. Câu 6: sin 60° = 0,866.
import { hinhL12c3b11 as H } from './hinh-l12-c3-bai11.mjs';

export const traTT = 'dụng cụ 1·1 · cơ sở lí thuyết 1·2 · các bước 2·1 · giá đỡ riêng 2·2 · bảng số liệu 3·1 · xử lí, sai số 3·2 · bẫy 3·3 · bài toán mẫu 3·4 · dạng 1–3 → 7·1 · dạng 4–6 → 8·1 · dạng 7, tổng hợp → 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag, off } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, lines, wl } = T;
  const P = (n) => n + off;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const ck = '<span class="ck"></span>';
  const Bm = m('B'), I = m('I'), l = m('l'), dm = m('\\Delta m'), F = m('F');
  const g981 = nw(m('g=9{,}81\\ \\mathrm{m/s^2}'));
  const A_ = (s) => nw(m(`${s}\\ \\mathrm A`)), G_ = (s) => nw(m(`${s}\\ \\mathrm g`)), cm = (s) => nw(m(`${s}\\ \\mathrm{cm}`));
  const dc = `cân ${nw(m('\\pm0{,}01\\ \\mathrm g'))}, ampe kế ${nw(m('\\pm0{,}05\\ \\mathrm A'))}, thước kẹp ${nw(m('\\pm0{,}5\\ \\mathrm{mm}'))}`;
  const lam = (s) => `<i>(Kết quả làm tròn ${s}.)</i>`;

  // Bảng ghi số liệu tay (kẻ sẵn, dòng cao ≥ 8 mm để viết số) — cùng kiểu tt-l12-bai4.mjs
  const bslCss = '<style>.bsl th{text-align:center;padding:.5mm .8mm;font-size:var(--fs-sm);line-height:1.25;vertical-align:middle}.bsl td{padding:.3mm .8mm;font-size:var(--fs-body);text-align:center}.bsl th,.bsl td{border:.2mm solid var(--grid)}.bsl{border-collapse:collapse;width:100%;margin:.6mm 0}</style>';
  const bang = (cols, rows, h = 8.5) => `<table class="bsl"><tr>${cols.map((x, i) => `<th${i === 0 ? ' style="width:13mm"' : ''}>${x}</th>`).join('')}</tr>${rows.map((r) => `<tr><td style="height:${h}mm"><b>${r}</b></td>${cols.slice(1).map(() => '<td></td>').join('')}</tr>`).join('')}</table>`;
  const tbDe = (hd, rows) => `<table class="bsl"><tr>${hd.map((x) => `<th>${x}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

  // Kiểm tra nhanh: chép 6 câu tl-quiz của theory.src.html (đúng thứ tự phương án), không in đáp án
  const ktn = ktnTu({
    1: { de: `Đang đo với dòng ${A_('3{,}0')} thì cân chỉ ${G_('+1{,}45')}. Giữ nguyên độ lớn dòng nhưng đảo chiều dòng điện. Số trên cân sẽ là`, ops: ['0,00 g, vì hai chiều dòng điện triệt tiêu nhau', '+1,45 g, vì độ lớn của lực từ không đổi', '−1,45 g, vì lực từ đổi chiều còn độ lớn giữ nguyên', '+2,90 g, vì lực từ cộng thêm lực cũ'], doc: true },
    3: { de: 'Một nhóm lỡ để chân giá đỡ khung tựa lên chính bệ cân (cùng nam châm). Khi đóng mạch, số trên cân sẽ', ops: ['gần như vẫn 0,00 g, vì hai lực ngược chiều triệt tiêu trên cân', 'báo lỗi quá tải, vì giá đỡ đè thêm lên bệ cân', `vẫn chỉ đúng ${dm} như trước, giá đỡ không ảnh hưởng`, 'tăng gấp đôi, vì cân đo cả lực lên dây lẫn nam châm'], doc: true },
    2: { de: `Về thí nghiệm đo ${dm} ở năm nấc dòng 1,0–5,0 A, phát biểu nào <b>sai</b>?`, ops: [`Tăng ${I} thì ${dm} tăng theo.`, `Lực từ tỉ lệ thuận với cường độ ${I}.`, 'Chưa biết lực đổi thế nào khi dây lệch góc.', 'Lực từ lên dây hướng lên nên cân chỉ giảm.'], doc: true },
    4: { de: `So hai lần đo: ${A_('I=1{,}0')} (${G_('\\Delta m=0{,}50')}) và ${A_('I=5{,}0')} (${G_('\\Delta m=2{,}44')}). Lần nào cho ${Bm} có sai số tương đối nhỏ hơn?`, ops: ['Lần 1,0 A, vì dòng nhỏ thì dây ít nóng hơn nhiều', 'Lần 5,0 A, vì số đo lớn thì sai số tỉ đối nhỏ', 'Hai lần như nhau, vì dụng cụ giống nhau', `Lần 1,0 A, vì ${dm} nhỏ thì sai số của cân cũng nhỏ theo`], doc: true },
    5: { de: `Khi đóng mạch, cân tăng thêm ${G_('1{,}45')}. Lực từ lên dây hướng`, ops: ['lên, vì phản lực lên nam châm hướng xuống', 'nằm ngang, vì dây nằm ngang trong khe', 'xuống, vì cân tăng nghĩa là có lực ép xuống', 'chưa xác định được, vì đề chưa cho chiều dòng điện'], doc: true },
    6: { de: `Do giá đỡ lệch, dây hợp với đường sức góc ${nw(m('60^\\circ'))} thay vì ${nw(m('90^\\circ'))}, nhưng nhóm vẫn dùng ${nw(m('B=\\dfrac{\\Delta m\\,g}{Il}'))}. Giá trị ${Bm} tính ra so với thật là`, ops: ['lớn hơn khoảng 13 %, vì dây lệch làm lực tăng', `nhỏ hơn khoảng 50 %, vì lực chỉ còn ${m('\\cos60^\\circ')} lần`, `nhỏ hơn khoảng 13 %, vì lực chỉ còn ${m('\\sin60^\\circ')} lần`, `không đổi, vì ${Bm} là đặc trưng của nam châm`], doc: true },
  });

  // Clip thí nghiệm dựng lại của bài (không có PhET cho bài này): QR mở thẳng clip
  const CLIP = (s) => `https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l12-thuchanhtu-${s}.mp4`;

  return `${bslCss}
<!-- TRANG 1: mục tiêu, dự đoán, mục đích + dụng cụ, cơ sở lí thuyết -->
<section class="page">
${head('BÀI 15 (MỤC III) · THỰC HÀNH: ĐO ĐỘ LỚN CẢM ỨNG TỪ', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0">${ck}Giải thích nguyên lí đo lực từ bằng cân dòng điện</div>
<div style="margin:.3mm 0">${ck}Tính cảm ứng từ ${Bm} từ từng lần đo và từ độ dốc đồ thị ${dm} theo ${I}</div>
<div style="margin:.3mm 0">${ck}Tính giá trị trung bình, sai số; nêu nguồn sai số làm kết quả lớn hơn hay nhỏ hơn</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Nam châm chữ U đặt trên đĩa cân, bấm TARE (trừ bì) cho cân về 0,00 g. Khung dây treo trên giá riêng; cạnh dưới lọt vào khe nam châm nhưng không chạm nam châm hay cân. Đóng công tắc cho dòng điện chạy qua dây. Số chỉ của cân sẽ thế nào?</p>
<div class="opt"><span class="b">A</span><span>Không đổi, vì dây không chạm cân hay nam châm</span></div>
<div class="opt"><span class="b">B</span><span>Đổi một lượng nhỏ; đảo chiều dòng điện thì số chỉ đổi dấu</span></div>
<div class="opt"><span class="b">C</span><span>Tăng đúng bằng khối lượng dây, chiều dòng nào cũng vậy</span></div>
<div class="opt"><span class="b">D</span><span>Nhảy lung tung, vì từ trường làm cân hiển thị sai</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.soDo('Cân đã TARE về 0,00 g; dây không chạm cân.')}</div>
<h3><i>3</i>Mục đích và dụng cụ</h3>${tag('1·1')}
<div class="tt-ly">
<ul style="margin-top:0"><li><b>Mục đích:</b> đo cảm ứng từ ${Bm} trong khe nam châm chữ U bằng "cân dòng điện".</li></ul>
<ul><li><b>Cân điện tử</b> chia 0,01 g; <b>nam châm chữ U</b> đặt trên đĩa cân; <b>khung dây</b> treo trên giá đứng riêng, cạnh dưới dài ${l} nằm trong khe (đo bằng thước kẹp); <b>nguồn một chiều, biến trở, ampe kế</b> nối tiếp với khung; công tắc K. (SGK treo khung nhiều vòng vào lực kế; ở đây dùng cân.)</li></ul>
</div>
<h3><i>4</i>Cơ sở lí thuyết: cân đo phản lực lên nam châm</h3>${tag('1·2')}
<div class="tt-ly">
<ul style="margin-top:0"><li>Dây ngang, vuông góc đường sức, có dòng ${I}: lực từ ${F} lên dây thẳng đứng. Nam châm chịu phản lực ${m('F\\prime')} cùng độ lớn, ngược chiều (định luật III Newton), nằm trên đĩa cân nên cân đọc được ${dm}.</li></ul>
</div>
<div class="fx"><div class="ten">Tính cảm ứng từ bằng cân dòng điện</div>
<div class="fxl">${m('F=BIl\\qquad F=\\Delta m\\,g\\qquad B=\\dfrac{\\Delta m\\,g}{I\\,l}')}</div>
<div class="fxg">${dm}: độ thay đổi số chỉ cân (kg) · ${l}: chiều dài dây trong khe (m) · ${g981}</div></div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: các bước tiến hành, giá đỡ riêng -->
<section class="page">
${head('CÁC BƯỚC TIẾN HÀNH')}
<h3><i>1</i>Các bước đo</h3>${tag('2·1')}
<div class="tt-ly">
<ul style="margin-top:0"><li><b>(1)</b> Lắp như hình ở trang ${P(1)}: nam châm trên đĩa cân, khung treo giá riêng, cạnh dưới vuông góc đường sức. Đo ${l} bằng thước kẹp.</li></ul>
<ul><li><b>(2)</b> Chưa có dòng: bấm TARE, cân về 0,00 g.</li></ul>
<ul><li><b>(3)</b> Đóng K, chỉnh biến trở tới ${A_('I=1{,}0')}, đợi số cân ổn định, đọc ${dm} rồi <b>ngắt K ngay</b> (đóng lâu thì dây nóng, số cân trôi); kiểm tra cân về 0,00 g.</li></ul>
<ul><li><b>(4)</b> Đảo hai đầu nguồn, đóng K, đọc ${dm} khi dòng đảo chiều, ngắt K. Lấy trung bình độ lớn hai số đọc.</li></ul>
<ul><li><b>(5)</b> Lặp lại ở 2,0; 3,0; 4,0; 5,0 A. Ghi vào bảng (trang ${P(3)}).</li></ul>
<ul><li><b>Coi rằng</b> từ trường trong khe đều, đoạn dây vuông góc đường sức. <b>Bỏ qua</b> lực lên hai cạnh bên và từ trường Trái Đất.</li></ul>
</div>
${ktn([2])}
<h3><i>2</i>Vì sao giá đỡ khung phải đứng riêng?</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div>
<ul style="margin-top:0"><li>Cân chỉ đo tổng lực mà vật bên ngoài tác dụng lên những vật đang tựa trên đĩa cân.</li></ul>
<ul><li>Giá đỡ tựa lên đĩa cân thì cả dây lẫn nam châm cùng nằm trên cân: cặp lực – phản lực giữa chúng triệt tiêu, cân gần như vẫn chỉ 0,00 g.</li></ul>
</div>${H.soDo('Chân giá đứng đặt lên đĩa cân.', true)}</div>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: bảng số liệu, xử lí số liệu, nguồn sai số, bẫy -->
<section class="page">
${head('BẢNG SỐ LIỆU · XỬ LÍ SỐ LIỆU')}
<h3><i>1</i>Bảng số liệu của nhóm (${m('l=')} …… cm)</h3>${tag('3·1')}
${bang([`${I} (A)`, `${dm} lần 1 (g)`, `${dm} lần 2 (g)`, `${dm} đảo chiều (g)`, `${nw(m('|\\Delta m|'))} TB (g)`, `${Bm} (T)`], ['1,0', '2,0', '3,0', '4,0', '5,0'], 8)}
<h3><i>2</i>Xử lí số liệu: giá trị trung bình, sai số, độ dốc</h3>${tag('3·2')}
<div class="fx"><div class="ten">Đo ${m('n')} lần</div>
<div class="fxl">${m('\\begin{aligned}\\bar B&=\\dfrac{B_1+\\dots+B_n}{n}\\qquad \\Delta B=\\dfrac{|B_1-\\bar B|+\\dots+|B_n-\\bar B|}{n}\\\\[.3em]\\delta B&\\approx\\delta(\\Delta m)+\\delta I+\\delta l\\qquad B=\\bar B\\pm\\Delta B\\end{aligned}')}</div>
<ul class="dn"><li><span class="ky">${m('\\delta X')}</span><span>sai số tương đối của ${m('X')}: sai số dụng cụ chia giá trị đo</span></li></ul></div>
<div class="tt-ly">
<ul><li><b>Ví dụ</b> (${cm('l=4{,}0')}): năm nấc 1,0–5,0 A cho ${dm} = 0,50; 0,97; 1,45; 1,97; 2,44 g, tính ra ${Bm} = 0,123; 0,119; 0,119; 0,121; 0,120 T. ${nw(m('\\bar B\\approx0{,}120\\ \\mathrm T'))}, ${nw(m('\\Delta B\\approx0{,}001\\ \\mathrm T'))}: ${nw(m('B=(0{,}120\\pm0{,}001)\\ \\mathrm T'))}.</li></ul>
<ul><li><b>Sai số dụng cụ</b> (${dc}), hàng 3,0 A: ${nw(m('\\delta B\\approx0{,}7\\,\\%+1{,}7\\,\\%+1{,}25\\,\\%\\approx3{,}6\\,\\%'))}. Đo ở dòng lớn thì số đo lớn, sai số tương đối nhỏ.</li></ul>
<ul><li><b>Độ dốc:</b> đồ thị ${dm} theo ${I} là đường thẳng qua gốc, độ dốc ${nw(m('k=\\dfrac{Bl}{g}'))} nên ${nw(m('B=\\dfrac{k\\,g}{l}'))} (đổi ${m('k')} từ g/A sang kg/A). Cách này ít bị một lần đo lỗi kéo lệch.</li></ul>
</div>
${ktn([4])}
<h3><i>3</i>Nguồn sai số và hai cái bẫy</h3>${tag('3·3')}
<div class="tt-ly">
<ul style="margin-top:0"><li><b>Quên TARE</b> (cân lệch +0,02 g lúc chưa có dòng) → ${Bm} <b>lớn hơn</b> thật. Cách giảm: đọc cân lúc ${m('I=0')} rồi trừ, hoặc đảo chiều dòng, lấy nửa hiệu hai số đọc.</li></ul>
</div>
<div class="fig-side" style="grid-template-columns:1fr 46mm"><div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Cân đo lực lên dây”.</b> Sai: dây không nằm trên cân; cân đo phản lực lên nam châm. Cân tăng thì nam châm bị ép xuống, lực từ lên dây hướng <b>lên</b>.</span></div>
<div class="trap"><span><b>“Dây lệch một chút không sao”.</b> Dây hợp đường sức góc ${m('\\theta')}: ${nw(m('F=BIl\\sin\\theta'))}. Vẫn dùng công thức vuông góc thì ${Bm} tính ra <b>nhỏ hơn</b> thật.</span></div></div>${H.gocV('Dây hợp với đường sức góc θ.')}</div>
${ktn([5, 6])}
<h3><i>4</i>Bài toán mẫu: tính ${Bm} và sai số</h3>${tag('3·4')}
<div class="tt-ly">
<p style="margin:0 0 1mm">Cân dòng điện, cạnh khung ${cm('l=5{,}0')}; với ${A_('I=4{,}0')} cân tăng ${G_('2{,}45')}; ${dc}; ${g981}. Tính ${Bm}, sai số tương đối và viết kết quả; giảm dòng xuống ${A_('2{,}0')} thì cân chỉ bao nhiêu?</p>
<p style="margin:0"><b>Lời giải:</b></p>
<ul style="margin-top:0"><li>${nw(m('F=\\Delta m\\,g=2{,}45\\cdot10^{-3}\\cdot9{,}81\\approx2{,}40\\cdot10^{-2}\\ \\mathrm N'))}; ${nw(m('B=\\dfrac{F}{Il}=\\dfrac{2{,}40\\cdot10^{-2}}{4{,}0\\cdot0{,}050}\\approx0{,}120\\ \\mathrm T'))}.</li>
<li>${nw(m('\\delta B\\approx\\tfrac{0{,}01}{2{,}45}+\\tfrac{0{,}05}{4{,}0}+\\tfrac{0{,}5}{50}\\approx0{,}4\\,\\%+1{,}25\\,\\%+1{,}0\\,\\%\\approx2{,}7\\,\\%'))}; ${nw(m('\\Delta B\\approx0{,}003\\ \\mathrm T'))}: ${nw(m('B=(0{,}120\\pm0{,}003)\\ \\mathrm T'))}.</li>
<li>${dm} tỉ lệ với ${I}: ở 2,0 A cân chỉ ${nw(m('2{,}45/2\\approx1{,}23\\ \\mathrm g'))}. Ra ${Bm} cỡ ${m('10^{2}')} T là quên đổi gam sang kilôgam.</li></ul>
</div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Kể dụng cụ của cân dòng điện. Nam châm và khung dây đặt ở đâu?', 4)}
${cot(`<b>2.</b> Cân đọc được lực nào? Viết công thức tính ${Bm}; đổi đơn vị gì trước khi thay số?`, 4)}
${cot('<b>3.</b> Đảo chiều dòng điện thì số cân đổi thế nào, và vì sao?', 4)}
${cot(`<b>4.</b> Tìm ${Bm} bằng độ dốc đồ thị thế nào? Vì sao nên đo ở dòng lớn?`, 4)}
${cot(`<b>5.</b> Quên TARE, dây lệch đường sức: ${Bm} tính ra lớn hơn hay nhỏ hơn thật? Cách tránh?`, 4)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, clip thí nghiệm (QR) -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
<div class="hint">Lấy ${g981}; dây vuông góc đường sức.</div>
${thuThach([
  ['★', `${cm('l=4{,}0')}, ${A_('I=3{,}0')}, cân tăng ${G_('1{,}45')}. Tính ${Bm}.`, 2],
  ['★★', `Với ${nw(m('B=0{,}12\\ \\mathrm T'))}, ${cm('l=4{,}0')}: muốn cân tăng ít nhất ${G_('1{,}00')} thì dòng điện tối thiểu bằng bao nhiêu?`, 3],
  ['★★★', `Thay khung một vòng bằng cuộn 20 vòng, cạnh dưới vẫn dài ${cm('4{,}0')} (mỗi vòng có một cạnh nằm trong khe), dòng chỉ ${A_('0{,}50')}, ${nw(m('B=0{,}12\\ \\mathrm T'))}. Cân tăng bao nhiêu gam? Vì sao cuộn nhiều vòng đo dễ hơn?`, 4],
])}
<h3><i>3</i>Clip thí nghiệm dựng lại</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
  [CLIP('04-20261120'), 'Tăng dòng, đảo chiều dòng', wl('Thấy:', 2)],
  [CLIP('03-20261121'), 'Xoay dây lệch khỏi 90°', wl('Thấy:', 2)],
])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: câu hỏi thí nghiệm theo cấu trúc đề TN THPT (khung T1–T14); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Cân đọc lực nào, chiều lực từ ★</h3>${tag('7·1')}
${vd('Phần I', `Nam châm chữ U đặt trên đĩa cân điện tử, đã bấm TARE; đoạn dây treo trên giá riêng, nằm ngang trong khe nam châm. Khi đóng mạch, số chỉ của cân giảm ${G_('0{,}85')}. Lực từ tác dụng lên đoạn dây hướng`
  + p1(['lên.', 'xuống.', 'nằm ngang, dọc theo đường sức.', 'chưa xác định được, vì chưa biết chiều dòng điện.']), 3)}
${tl('Phần I', `Đang đo bằng cân dòng điện, cân chỉ ${G_('+1{,}20')}. Đồng thời đảo chiều dòng điện và đổi chỗ hai cực nam châm, giữ nguyên độ lớn dòng điện. Cân chỉ`
  + p1(['+1,20 g.', '−1,20 g.', '0,00 g.', '+2,40 g.']), chon())}
<h3><i>2</i>Dạng 2 · Phương án và các bước đo ★</h3>${tag('7·2')}
${vd('Phần I', `Các bước đo ${Bm} bằng cân dòng điện: (1) bấm TARE khi chưa có dòng; (2) đóng K, chỉnh tới dòng ${I} cần đo, đọc ${dm} rồi ngắt K; (3) đặt nam châm lên đĩa cân, treo khung trên giá riêng; (4) đo chiều dài ${l} của đoạn dây trong khe. Thứ tự hợp lí là`
  + p1(['(1), (3), (4), (2).', '(3), (2), (4), (1).', '(4), (2), (3), (1).', '(3), (4), (1), (2).']), 2)}
${tl('Phần I', `Một nhóm muốn kiểm tra giả thuyết: lực từ lên đoạn dây tỉ lệ thuận với cường độ dòng điện. Phương án nào phù hợp?`
  + p1([`Giữ dòng ${I}, lần lượt thay nam châm khác, đo ${dm} mỗi lần.`,
        `Đổi cùng lúc dòng ${I} và chiều dài ${l}, đo ${dm} mỗi lần.`,
        `Giữ nam châm và khung, đổi ${I} theo từng nấc, đo ${dm} mỗi nấc.`,
        `Đổi ${I} theo từng nấc, không bấm TARE, chỉ đọc số cân lớn nhất.`], true), chon())}
<h3><i>3</i>Dạng 3 · Tính ${Bm} từ một lần đo ★</h3>${tag('7·3')}
${vd('Phần III', `Cân dòng điện: đoạn dây trong khe dài ${cm('6{,}0')}, vuông góc đường sức. Với dòng ${A_('3{,}0')}, cân tăng ${G_('1{,}80')}. Lấy ${g981}. Cảm ứng từ trong khe là bao nhiêu mT? ${lam('đến hàng đơn vị')}`, 4)}
${tl('Phần III', `Cân dòng điện: đoạn dây trong khe dài ${cm('5{,}0')}, vuông góc đường sức. Với dòng ${A_('2{,}5')}, cân tăng ${G_('1{,}62')}. Lấy ${g981}. Cảm ứng từ trong khe là bao nhiêu mT? ${lam('đến hàng đơn vị')}`, lines(3) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>1</i>Dạng 4 · Giá trị trung bình và sai số tuyệt đối ★★</h3>${tag('8·1')}
${vd('Phần III', `Bốn lần đo cảm ứng từ trong khe một nam châm được kết quả trong bảng. Sai số tuyệt đối lấy bằng trung bình các độ lệch ${m('|B_i-\\bar B|')} (bỏ qua sai số dụng cụ). Sai số tuyệt đối là bao nhiêu mT? ${lam('đến chữ số hàng phần mười')}`
  + tbDe(['Lần', '1', '2', '3', '4'], [[`${Bm} (T)`, '0,118', '0,123', '0,120', '0,119']]), 4)}
${tl('Phần III', `Bốn lần đo cảm ứng từ trong khe một nam châm khác được kết quả trong bảng. Sai số tuyệt đối lấy bằng trung bình các độ lệch ${m('|B_i-\\bar B|')} (bỏ qua sai số dụng cụ). Sai số tương đối của phép đo là bao nhiêu phần trăm? ${lam('đến chữ số hàng phần mười')}`
  + tbDe(['Lần', '1', '2', '3', '4'], [[`${Bm} (mT)`, '95', '99', '101', '97']]), lines(3) + p3())}
<h3><i>2</i>Dạng 5 · Sai số tương đối từ sai số dụng cụ ★★</h3>${tag('8·2')}
${vd('Phần III', `Một lần đo: ${cm('l=5{,}0')}, ${A_('I=2{,}0')}, ${G_('\\Delta m=1{,}20')}. Sai số dụng cụ: ${dc}. Dùng ${nw(m('\\delta B\\approx\\delta(\\Delta m)+\\delta I+\\delta l'))}. Sai số tương đối của ${Bm} là bao nhiêu phần trăm? ${lam('đến chữ số hàng phần mười')}`, 4)}
${tl('Phần III', `Một lần đo: ${cm('l=4{,}0')}, ${A_('I=4{,}0')}, ${G_('\\Delta m=1{,}96')}. Sai số dụng cụ: ${dc}. Dùng ${nw(m('\\delta B\\approx\\delta(\\Delta m)+\\delta I+\\delta l'))}. Sai số tương đối của ${Bm} là bao nhiêu phần trăm? ${lam('đến chữ số hàng phần mười')}`, lines(3) + p3())}
<h3><i>3</i>Dạng 6 · Tìm ${Bm} từ độ dốc đồ thị ★★</h3>${tag('8·3')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 50mm"><div>Đồ thị ${dm} theo ${I} của một nhóm là đường thẳng qua gốc toạ độ như hình. Đoạn dây trong khe dài ${cm('4{,}0')}, vuông góc đường sức; lấy ${g981}. Cảm ứng từ trong khe là bao nhiêu mT? ${lam('đến hàng đơn vị')}</div>${H.doThi('5,0', '2,04', 'Đồ thị của nhóm.')}</div>`, 4)}
${tl('Phần III', `Đồ thị ${dm} theo ${I} của một nhóm là đường thẳng qua gốc toạ độ và qua điểm (4,0 A; 2,20 g). Đoạn dây trong khe dài ${cm('5{,}0')}, vuông góc đường sức; lấy ${g981}. Cảm ứng từ trong khe là bao nhiêu mT? ${lam('đến hàng đơn vị')}`, lines(3) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>1</i>Dạng 7 · Nguồn sai số: kết quả lớn hơn hay nhỏ hơn ★★★</h3>${tag('9·1')}
${vd('Phần II', `Một nhóm đo ${Bm} bằng cân dòng điện, đoạn dây dài ${cm('4{,}0')} trong khe nam châm chữ U.`
  + p2([`Không bấm TARE, cân lệch +0,02 g từ trước khi có dòng: giá trị ${Bm} tính ra lớn hơn thật.`,
        `Dây hợp với đường sức góc ${nw(m('60^\\circ'))} mà vẫn dùng công thức cho dây vuông góc: ${Bm} tính ra lớn hơn thật.`,
        `Đo ở dòng ${A_('5{,}0')} cho sai số tương đối của ${Bm} nhỏ hơn đo ở dòng ${A_('1{,}0')}.`,
        'Đảo chiều dòng điện, lấy nửa hiệu hai số đọc thì loại được sai lệch do quên TARE.']), 4)}
${tl('Phần II', `Một nhóm khác không bấm TARE; lúc chưa có dòng cân chỉ ${G_('+0{,}20')}. Với dòng ${A_('4{,}0')}: đóng mạch, cân chỉ ${G_('+2{,}17')}; đảo chiều dòng, cân chỉ ${G_('-1{,}77')}.`
  + p2(['Nếu chân giá đỡ khung tựa lên đĩa cân thì khi đóng mạch cân gần như không đổi số chỉ.',
        'Nên giữ mạch đóng liên tục suốt buổi đo để số cân ổn định.',
        `Độ lớn ${dm} đúng do lực từ là ${G_('1{,}97')}.`,
        `Nếu dây hợp với đường sức góc ${nw(m('30^\\circ'))} mà vẫn dùng công thức cho dây vuông góc thì ${Bm} tính ra lớn gấp đôi ${Bm} thật.`]), lines(2))}
<h3><i>2</i>Bài tổng hợp: cân dòng điện trong từ trường</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1, 3, 5', `Nam châm chữ U đặt trên đĩa cân, đã bấm TARE. Đoạn dây nằm ngang trong khe, vuông góc đường sức, dài ${cm('5{,}0')}, treo trên giá riêng. Với dòng ${A_('2{,}0')}, cân chỉ ${G_('+1{,}02')}. Lấy ${g981}; sai số dụng cụ: ${dc}.`
  + p2(['Lực từ tác dụng lên đoạn dây hướng lên.',
        `Cảm ứng từ trong khe xấp xỉ ${nw(m('0{,}100\\ \\mathrm T'))}.`,
        `Tăng dòng lên ${A_('3{,}0')} và đảo chiều dòng điện thì cân chỉ ${G_('+1{,}53')}.`,
        `Sai số tương đối của ${Bm} ở lần đo ${A_('2{,}0')} xấp xỉ 4,5 %.`]), lines(4))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web: quét mã ở trang ${P(12)}):</b> D1: A &nbsp;|&nbsp; D2: C &nbsp;|&nbsp; D3: 127 &nbsp;|&nbsp; D4: 2,0 &nbsp;|&nbsp; D5: 3,0 &nbsp;|&nbsp; D6: 108 &nbsp;|&nbsp; D7: a) Đúng · b) Sai · c) Đúng · d) Sai &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};
