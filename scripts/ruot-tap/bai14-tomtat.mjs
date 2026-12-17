// BẢN THỬ bố cục "tóm tắt đủ + ghi chú + mẫu/tự làm" cho ruột tập bài 14 (Bài 17 · Hạt nhân và nguyên tử) — thầy đặt hướng 17/12/2026:
// 1) Lý thuyết viết ĐẦY ĐỦ dạng tóm tắt, không điền khuyết (HS chép từ màn chiếu nên điền khuyết không tạo hiệu ứng tự sinh; bản đủ = chỗ tra đáng tin ở nhà).
// 2) Trang ghi chú sau buổi học kiểu Cornell: cột trái là câu Trả bài (gấp phần tóm tắt lại, tự trả lời rồi mới mở ra đối chiếu), cột phải dòng kẻ;
//    trang hai có gợi ý đầu mục (điều thầy nhấn mạnh, chỗ chưa hiểu, bẫy suýt mắc) — trang trắng trơn thì HS 14–18 tuổi thường bỏ không.
// 3) Bài tập mẫu theo cặp "bài mẫu → tự làm ngay bài cùng dạng" (example–problem pairs, van Gog 2011), lời giải mờ dần qua các dạng
//    (Renkl & Atkinson 2003; Kalyuga 2003 expertise reversal): D1–D2 mẫu giải đủ, D3–D4 mẫu gọn, D5 chỉ mấu chốt; khung tự làm D1 có sẵn bước,
//    D2–D3 chỉ tên bước, D4–D5 ô trống. Đáp số tự làm in ngược ở cuối phần (Dunlosky 2013: phản hồi sau khi tự làm).
// Bật: RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/bai14.mjs → out/ruot-tap-vl12-bai14-tomtat.pdf. Số liệu lấy từ theory.src.html và scripts/data/bai-tap-mau/15.json.
export const tomTatCss = `
.tt-ly p{margin:.5mm 0}.tt-ly ul{margin:.4mm 0 .8mm;padding-left:4.5mm}.tt-ly li{margin:.3mm 0}
.vd{font-size:var(--fs-sm);color:var(--ink);background:var(--soft);border-radius:1mm;padding:.5mm 2mm;margin:.8mm 0}
table.gon td,table.gon th{padding:.4mm 1.5mm;font-size:var(--fs-sm);line-height:1.35}
.co{display:grid;grid-template-columns:40mm 1fr;border:.3mm solid var(--navy);border-radius:1.5mm;background:#fff;margin-bottom:1.6mm}
.co .q{border-right:.3mm solid var(--navy);padding:1mm 2mm;font-size:var(--fs-sm);line-height:1.35;color:var(--navy)}
.co .a{padding:0 2mm}
.goi{background:#fff;border:.3mm solid var(--grid);border-radius:1.5mm;padding:.6mm 3mm;margin-bottom:1.6mm}
.goi .gh{font-weight:700;color:var(--navy);font-size:var(--fs-sm);line-height:5mm}
.mau,.tl{display:flow-root;border-radius:1.5mm;padding:1mm 3mm 1.2mm;margin-bottom:1.6mm}
.mau{background:var(--soft);border:.3mm solid var(--grid)}
.tl{background:#fff;border:.3mm solid var(--navy)}
.mh{display:flex;justify-content:space-between;gap:2mm;font-weight:700;color:var(--navy);font-size:var(--fs-sm);line-height:5mm}
.mh span:last-child{font-weight:400;color:var(--ink);white-space:nowrap}
.mau .de,.tl .de{font-size:var(--fs-sm);line-height:1.4;margin:.2mm 0 .8mm}
.st{display:grid;grid-template-columns:5mm 1fr;gap:1mm;margin:.5mm 0;font-size:var(--fs-sm);line-height:1.45}
.st>b{color:var(--navy)}
.ds{font-size:var(--fs-sm);border-top:.3mm dashed var(--hint);margin-top:.8mm;padding-top:.5mm}
.nd2{font-size:var(--fs-sm);margin:.3mm 0 .6mm}
`;

export const tomTatPages = ({ m, head, foot, tag, lines, wl, hinh, box, rkTable, rkRow, OFF }) => {
  const st = (i, s) => `<div class="st"><b>${i}</b><div>${s}</div></div>`;
  const ok = '<span><span class="ck"></span>đúng &nbsp;<span class="ck"></span>sai, đã sửa</span>';
  const mau = (de, buoc, ds, nhan = 'Bài mẫu') => `<div class="mau"><div class="mh"><span>${nhan}</span><span></span></div><div class="de">${de}</div>${buoc}<div class="ds"><b>Đáp số:</b> ${ds}</div></div>`;
  const tl = (de, khung) => `<div class="tl"><div class="mh"><span>Tự làm ngay · không nhìn bài mẫu</span>${ok}</div><div class="de">${de}</div>${khung}</div>`;
  const cot = (q, k) => `<div class="co"><div class="q">${q}</div><div class="a">${lines(k)}</div></div>`;
  const goi = (g, k) => `<div class="goi"><div class="gh">${g}</div>${lines(k)}</div>`;
  const P = (n) => n + OFF;

  return `
<!-- TRANG 1: mục tiêu, dự đoán, cấu tạo hạt nhân, đồng vị -->
<section class="page">
${head('BÀI 17 · HẠT NHÂN VÀ NGUYÊN TỬ', 'Vật lí 12 · Chương 4: Vật lí hạt nhân')}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu được hạt nhân gồm <b>prôtôn, nơtron</b> và lực giữ chúng lại</div>
<div style="margin:.3mm 0"><span class="ck"></span>Đọc và viết đúng kí hiệu ${m('{}^{A}_{Z}\\mathrm{X}')}, tính số nơtron</div>
<div style="margin:.3mm 0"><span class="ck"></span>Nói được <b>đồng vị</b> là gì; mô hình nguyên tử <b>Rutherford</b>; tính bán kính hạt nhân, đổi đơn vị u</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card">
<p style="margin:0 0 1mm">Thomson cho rằng nguyên tử là khối cầu điện dương đặc, êlectron nằm rải rác. Năm 1909, Rutherford bắn hàng vạn hạt alpha (điện ${m('+2e')}) vào lá vàng mỏng. Theo em, sẽ thấy:</p>
<div class="opt"><span class="b">A</span><span>Mọi hạt đi gần thẳng, không hạt nào lệch rõ</span></div>
<div class="opt"><span class="b">B</span><span>Phần lớn đi thẳng, số ít lệch nhiều góc, rất ít hạt bật ngược</span></div>
<div class="opt"><span class="b">C</span><span>Phần lớn hạt lệch mạnh hoặc bật lại, vì vàng rất đặc</span></div>
<div style="margin-top:1mm">Em chọn: <span class="fill" style="min-width:10mm"></span> &nbsp;<span class="ck"></span>chắc &nbsp;<span class="ck"></span>không chắc · học xong: <span class="ck"></span>đúng <span class="ck"></span>sai</div>
</div>
<h3><i>3</i>Cấu tạo hạt nhân, lực hạt nhân, kí hiệu</h3>${tag('1·1')}
<div class="tt-ly">
<ul>
<li>Hạt nhân gồm <b>prôtôn</b> ${m('p')} (điện tích ${m('+e')}) và <b>nơtron</b> ${m('n')} (không mang điện), gọi chung là <b>nuclôn</b>.</li>
<li>Nguyên tử trung hoà nên số êlectron ở vỏ bằng số prôtôn.</li>
<li><b>Lực hạt nhân</b> liên kết các nuclôn: rất mạnh, thắng lực đẩy tĩnh điện giữa các prôtôn, chỉ tác dụng trong phạm vi cỡ <span class="nw">${m('10^{-15}\\ \\mathrm{m}')}</span>; ra xa hơn thì coi như không còn.</li>
</ul>
<table class="gon"><tr><th>Hạt</th><th>Khối lượng</th><th>Điện tích</th></tr>
<tr><td>Prôtôn ${m('{}^{1}_{1}\\mathrm{p}')}</td><td>${m('1{,}67262\\cdot10^{-27}\\ \\mathrm{kg}\\approx1{,}00728\\ \\mathrm{u}')}</td><td>${m('+e')}</td></tr>
<tr><td>Nơtron ${m('{}^{1}_{0}\\mathrm{n}')}</td><td>${m('1{,}67493\\cdot10^{-27}\\ \\mathrm{kg}\\approx1{,}00866\\ \\mathrm{u}')}</td><td>0</td></tr></table>
<div class="fx"><div class="ten">Kí hiệu hạt nhân</div>
<div style="display:flex;gap:6mm;align-items:center"><span class="big" style="font-size:6mm">${m('{}^{A}_{Z}\\mathrm{X}')}</span><span>${m('A=Z+N\\quad\\Longleftrightarrow\\quad N=A-Z')}</span></div>
<ul class="dn"><li><span class="ky">${m('\\mathrm{X}')}</span><span>kí hiệu hoá học của nguyên tố</span></li><li><span class="ky">${m('Z')}</span><span>số prôtôn (nguyên tử số), bằng điện tích hạt nhân tính theo ${m('e')}</span></li><li><span class="ky">${m('A')}</span><span>số nuclôn (số khối)</span></li><li><span class="ky">${m('N')}</span><span>số nơtron</span></li></ul></div>
<div class="vd"><b>Ví dụ:</b> ${m('{}^{12}_{6}\\mathrm{C}')} có 12 nuclôn, 6 prôtôn, nên ${m('12-6=6')} nơtron. <b>Nhớ:</b> trên là tổng, dưới là prôtôn.</div>
</div>
<h3><i>4</i>Đồng vị</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li><b>Đồng vị</b> là những nguyên tử <b>cùng số prôtôn</b> ${m('Z')}, <b>khác số nơtron</b> ${m('N')} (nên khác ${m('A')}).</li>
<li>Cùng ${m('Z')} là cùng nguyên tố, cùng số êlectron, nên tính chất hoá học giống nhau; chỉ khác khối lượng.</li>
<li>Hiđrô có ba đồng vị: ${m('{}^{1}_{1}\\mathrm{H}')}, ${m('{}^{2}_{1}\\mathrm{H}')} (đơteri), ${m('{}^{3}_{1}\\mathrm{H}')} (triti): cùng 1 prôtôn, số nơtron 0 / 1 / 2.</li>
<li>Một nguyên tố có thể có cả đồng vị bền lẫn đồng vị phóng xạ: tự nhiên (${m('{}^{14}\\mathrm{C}')}) hoặc nhân tạo (${m('{}^{131}\\mathrm{I}')}).</li>
</ul></div>${hinh.dongViH('Cùng 1 prôtôn (đặc, +), khác số nơtron (rỗng).')}</div>
${foot(1)}</section>

<!-- TRANG 2: Rutherford, kích thước, u -->
<section class="page">
${head('MÔ HÌNH RUTHERFORD · KÍCH THƯỚC HẠT NHÂN')}
<h3><i>1</i>Thí nghiệm tán xạ hạt alpha (1909–1911)</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 36mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> bắn chùm hạt alpha (${m('+2e')}) vào lá vàng mỏng trong buồng chân không; đếm chớp sáng trên màn kẽm sunfua ở nhiều góc lệch.</li>
<li><b>Thấy:</b> phần lớn hạt đi thẳng; số ít lệch với các góc khác nhau; khoảng 1/8 000 hạt lệch quá ${m('90^\\circ')}; vài hạt bật ngược.</li>
<li><b>Rút ra:</b> mô hình Thomson bị bác bỏ. Điện tích dương và gần hết khối lượng dồn vào một vùng rất nhỏ ở tâm: <b>hạt nhân</b>. Êlectron quá nhẹ (nhẹ hơn hạt alpha hơn 7 000 lần), không làm hạt alpha đổi hướng được.</li>
</ul></div>${hinh.anh('rutherford-alpha-qua-la-vang.png', 'Hạt alpha bay qua các nguyên tử vàng; chấm đỏ là hạt nhân.')}</div>
<div class="chot"><div class="nhan">Mô hình Rutherford</div>Hạt nhân rất nhỏ mang điện dương ở giữa, êlectron ở vỏ; nguyên tử gần như trống rỗng.</div>
<table class="gon"><tr><th style="width:24mm">Mô hình</th><th>Nguyên tử ra sao</th><th style="width:40mm">Giới hạn</th></tr>
<tr><td>Thomson 1904</td><td>Khối cầu điện dương rải đều, êlectron cắm rải rác bên trong</td><td>Bị thí nghiệm lá vàng bác bỏ</td></tr>
<tr><td>Rutherford 1911</td><td>Hạt nhân nhỏ, dương, nặng ở tâm; êlectron ở vỏ; nguyên tử gần như trống</td><td>Chưa nói êlectron chuyển động thế nào</td></tr>
<tr><td>Bohr 1913 <span class="hint">(đọc thêm)</span></td><td>Giữ mô hình Rutherford; êlectron chỉ ở quỹ đạo có năng lượng xác định</td><td>Không phải kết quả thí nghiệm lá vàng</td></tr></table>
<h3><i>2</i>Kích thước hạt nhân và đơn vị u</h3>${tag('2·2')}
<div class="tt-ly">
<div class="fx"><div class="ten">Bán kính hạt nhân</div>${m('R=1{,}2\\cdot10^{-15}\\,A^{1/3}\\ \\ (\\mathrm{m})')} &nbsp;<span class="hint">${m('A')}: số khối</span></div>
<ul>
<li>Nuclôn xếp sát nhau nên thể tích ${m('V\\sim A')}; mà ${m('V=\\tfrac43\\pi R^3')} nên ${m('R\\sim A^{1/3}')}. Vì vậy mọi hạt nhân có khối lượng riêng gần như nhau.</li>
<li>Nhôm (${m('A=27')}): ${m('3{,}6\\cdot10^{-15}')} m · đồng (63): ${m('4{,}8\\cdot10^{-15}')} m · vàng (197): ${m('7{,}0\\cdot10^{-15}')} m. ${m('A')} tăng 7,3 lần nhưng ${m('R')} chỉ tăng khoảng 2 lần.</li>
<li>Nguyên tử cỡ ${m('10^{-10}')} m, hạt nhân cỡ ${m('10^{-15}')}–${m('10^{-14}')} m: hạt nhân nhỏ hơn nguyên tử khoảng chục nghìn đến trăm nghìn lần.</li>
</ul>
<div class="fx"><div class="ten">Đơn vị khối lượng nguyên tử</div>${m('1\\ \\mathrm{u}=\\tfrac{1}{12}')} khối lượng nguyên tử ${m('{}^{12}_{6}\\mathrm{C}')} ${m('\\approx1{,}66054\\cdot10^{-27}\\ \\mathrm{kg}\\approx931{,}5\\ \\mathrm{MeV}/c^2')}
<div>${m('1\\ \\mathrm{MeV}=1{,}6\\cdot10^{-13}\\ \\mathrm{J}')}</div></div>
<ul><li>Khối lượng một nguyên tử ${m('=M/N_A')}; tính ra u thì cùng con số với khối lượng mol tính ra g/mol (nhôm: ${m('26{,}98')} u).</li></ul>
</div>
${foot(2)}</section>

<!-- TRANG 3: bẫy, bài toán mẫu giải đủ -->
<section class="page">
${head('BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Bẫy: đánh dấu bẫy em từng sập</div>
<div class="trap"><span class="ck"></span><span><b>Lấy số khối làm khối lượng.</b> ${m('A')} là số đếm nuclôn, khối lượng (u) là số đo. Neon ghi ${m('20{,}18')} u vì là trung bình hai đồng vị: ${m('0{,}91\\cdot20+0{,}09\\cdot22\\approx20{,}18')}. Nhôm chỉ một đồng vị vẫn nặng ${m('26{,}98')} u (độ hụt khối, bài sau).</span></div>
<div class="trap"><span class="ck"></span><span><b>“Đồng vị khác số prôtôn”.</b> Sai: đồng vị phải cùng ${m('Z')}. Cùng số khối hay cùng số nơtron mà khác ${m('Z')} thì vẫn là hai nguyên tố.</span></div>
<div class="trap"><span class="ck"></span><span><b>“Hạt alpha lệch mạnh do êlectron”.</b> Sai: êlectron quá nhẹ; chỉ hạt nhân nặng, điện dương tập trung mới đẩy được hạt alpha quay ngược.</span></div></div>
<h3><i>2</i>Bài toán mẫu: đọc nhãn mẫu kim loại</h3>${tag('3·2')}
<div class="card soft fig-side" style="grid-template-columns:1fr 34mm;padding:1.2mm 3mm"><div>Mẫu kim loại ghi ${m('{}^{27}_{13}\\mathrm{Al}')}, khối lượng mol ${m('26{,}98\\ \\mathrm{g/mol}')}; ${m('N_A=6{,}022\\cdot10^{23}\\ \\mathrm{mol}^{-1}')}. Đồng tự nhiên gồm ${m('{}^{63}_{29}\\mathrm{Cu}')} và ${m('{}^{65}_{29}\\mathrm{Cu}')}.
<div><b>a)</b> Số prôtôn, số nơtron của hạt nhân nhôm. <b>b)</b> Bán kính hạt nhân nhôm. <b>c)</b> Khối lượng một nguyên tử nhôm ra u và kg. <b>d)</b> Hai đồng vị của đồng khác nhau ở đại lượng nào?</div></div>${hinh.nhanKimLoai()}</div>
<div class="mau"><div class="mh"><span>Lời giải</span><span></span></div>
${st('a)', `Đọc kí hiệu: ${m('Z=13')} prôtôn, ${m('A=27')}; ${m('N=A-Z=27-13=14')} nơtron.`)}
${st('b)', `${m('R=1{,}2\\cdot10^{-15}\\cdot27^{1/3}=1{,}2\\cdot10^{-15}\\cdot3=3{,}6\\cdot10^{-15}\\ \\mathrm{m}')}.`)}
${st('c)', `${m('m=\\dfrac{M}{N_A}=\\dfrac{26{,}98}{6{,}022\\cdot10^{23}}\\approx4{,}48\\cdot10^{-23}\\ \\mathrm{g}=4{,}48\\cdot10^{-26}\\ \\mathrm{kg}')}; chia cho ${m('1{,}66054\\cdot10^{-27}')} kg được ${m('\\approx26{,}98\\ \\mathrm{u}')}.`)}
${st('d)', `Cùng ${m('Z=29')}; số nơtron ${m('63-29=34')} và ${m('65-29=36')}: khác số nơtron nên khác số khối; tính chất hoá học như nhau.`)}
<div class="ds"><b>Tự kiểm:</b> khối lượng một nguyên tử tính ra u cùng con số với khối lượng mol ra g/mol; ${m('27^{1/3}=3')} nên câu b không có sai số làm tròn.</div></div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Gấp phần tóm tắt lại, tự trả lời cột trái bằng lời của mình, rồi mới mở ra đối chiếu')}
${cot('<b>1.</b> Hạt nhân gồm những hạt nào? Vì sao không vỡ ra?', 4)}
${cot('<b>2.</b> Viết kí hiệu hạt nhân, nói rõ từng chữ.', 4)}
${cot('<b>3.</b> Đồng vị là gì? Ba đồng vị của hiđrô giống, khác nhau ở đâu?', 5)}
${cot('<b>4.</b> Thí nghiệm lá vàng thấy gì, rút ra gì? Mô hình Rutherford?', 5)}
${cot('<b>5.</b> Đơn vị u là gì? Công thức bán kính hạt nhân?', 4)}
<div class="card soft" style="padding:1mm 3mm">Tự trả lời được ……/5 câu · câu phải mở sách: <span class="fill" style="min-width:24mm"></span></div>
${foot(4)}</section>
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
${goi('Điều thầy nhấn mạnh trên lớp mà tóm tắt chưa có', 4)}
${goi('Chỗ em chưa hiểu, câu muốn hỏi thầy', 3)}
${goi('Bẫy em suýt mắc hoặc đã mắc', 3)}
${goi('Cả bài trong hai câu, bằng lời của em', 2)}
<h3><i>1</i>Kết quả tự kiểm tra (đề chiếu trên lớp)</h3>
<div class="two">${rkTable(rkRow(1) + rkRow(2) + rkRow(3) + rkRow(4))}${rkTable(rkRow(5) + rkRow(6) + rkRow(7))}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, PhET -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
<h3><i>1</i>Đề BTVN</h3>
<div class="card" style="padding:1.2mm 3mm">
<div><b>Đề:</b> <span class="fill" style="min-width:52mm"></span> &nbsp;<b>Số câu:</b> <span class="fill" style="min-width:10mm"></span></div>
<div style="margin-top:.8mm"><b>Làm ở:</b> <span class="ck"></span>thachlab &nbsp;<span class="ck"></span>Azota &nbsp;<span class="ck"></span>giấy &nbsp;· <b>Hạn:</b> ……/……</div>
${wl('Ghi chú của thầy về đề:', 2)}
<div style="margin-top:.8mm"><b>Điểm:</b> ……/…… &nbsp;· <b>Câu sai:</b> <span class="fill" style="min-width:34mm"></span></div>
</div>
<h3><i>2</i>Thử thách phân tầng</h3>
<div class="fig-side" style="grid-template-columns:1fr 42mm">${box(`<div class="ln"><b>★ ${m('{}^{4}_{2}\\mathrm{He}')}:</b> số prôtôn <span class="fill" style="min-width:10mm"></span> · số nơtron <span class="fill" style="min-width:10mm"></span></div>` + wl('★★ Vì sao nơtron làm hạt nhân bền hơn?', 3) + wl('★★★ Hạt nhân vàng (Au-197) chiếm bao nhiêu phần thể tích nguyên tử? (nguyên tử cỡ 10⁻¹⁰ m)', 4))}${hinh.kichThuoc()}</div>
<h3><i>3</i>Mô phỏng PhET</h3>
${box(wl('Bắn hạt alpha (Rutherford) · Dự đoán:', 1) + wl('Thấy:', 2) + wl('Đồng vị neon · Dự đoán:', 1) + wl('Thấy / vì sao 20,18:', 2))}
${foot(6)}</section>

<!-- TRANG 7–10: bài tập mẫu theo cặp mẫu → tự làm, lời giải mờ dần -->
<section class="page">
${head('BÀI TẬP MẪU · XEM MẪU RỒI TỰ LÀM', 'Mỗi dạng: đọc bài mẫu, rồi làm ngay bài bên dưới không nhìn mẫu. Càng về sau mẫu càng gọn.')}
<h3><i>1</i>Dạng 1 · Đọc kí hiệu hạt nhân ★</h3>${tag('7·1')}
${mau(`${m('{}^{63}_{29}\\mathrm{Cu}')}: <b>a)</b> số prôtôn, nuclôn · <b>b)</b> số nơtron · <b>c)</b> số êlectron của nguyên tử trung hoà, điện tích hạt nhân · <b>d)</b> hạt nhân có 82 prôtôn, 124 nơtron (chì, Pb): số khối, kí hiệu.`,
    st(1, `Đọc hai chỉ số: dưới ${m('Z=29')} prôtôn, trên ${m('A=63')} nuclôn.`)
  + st(2, `${m('N=A-Z=63-29=34')} nơtron.`)
  + st(3, `Nguyên tử trung hoà: số êlectron ${m('=Z=29')}. Chỉ prôtôn mang điện: ${m('q=+Ze=+29e')}.`)
  + st(4, `${m('A=Z+N=82+124=206')}, kí hiệu ${m('{}^{206}_{82}\\mathrm{Pb}')}.`)
  + st('✓', `${m('29+34=63=A')}. Lấy ${m('A')} làm điện tích (ra ${m('63e')}) là sai vì nơtron không mang điện.`),
    `a) 29; 63 · b) 34 · c) 29; ${m('+29e')} · d) 206, ${m('{}^{206}_{82}\\mathrm{Pb}')}`, 'Bài mẫu · giải đủ')}
${tl(`${m('{}^{40}_{20}\\mathrm{Ca}')}: <b>a)</b> số prôtôn, nơtron, êlectron của nguyên tử Ca trung hoà · <b>b)</b> hạt nhân có 92 prôtôn và 143 nơtron (urani, U): số khối, kí hiệu.`,
    wl('1. Đọc chỉ số: Z = ……… , A = ………', 1) + wl('2. N = A − Z = ……………… = ………', 1) + wl('3. Số êlectron = ……… vì ………………………………', 1) + wl('4. A = Z + N = ……………… = ……… ; kí hiệu ………', 1))}
<h3><i>2</i>Dạng 2 · Nhận ra đồng vị ★★</h3>${tag('7·2')}
${mau(`${m('{}^{12}_{6}\\mathrm{C},\\ {}^{14}_{6}\\mathrm{C},\\ {}^{14}_{7}\\mathrm{N},\\ {}^{15}_{7}\\mathrm{N},\\ {}^{16}_{8}\\mathrm{O},\\ {}^{17}_{8}\\mathrm{O}')}: <b>a)</b> số nơtron từng hạt · <b>b)</b> bao nhiêu cặp đồng vị · <b>c)</b> ${m('{}^{14}_{6}\\mathrm{C}')} và ${m('{}^{14}_{7}\\mathrm{N}')} có phải đồng vị?`,
    st(1, `${m('N=A-Z')}: 6; 8; 7; 8; 8; 9.`)
  + st(2, `Đồng vị phải cùng ${m('Z')}, khác ${m('N')}. Nhóm theo chỉ số dưới: ${m('Z=6')}: C-12, C-14 · ${m('Z=7')}: N-14, N-15 · ${m('Z=8')}: O-16, O-17.`)
  + st(3, `Mỗi nhóm hai hạt khác ${m('N')} → 3 cặp đồng vị.`)
  + st(4, `${m('{}^{14}_{6}\\mathrm{C}')} (${m('Z=6')}) và ${m('{}^{14}_{7}\\mathrm{N}')} (${m('Z=7')}) chỉ cùng số khối, khác ${m('Z')}: không phải đồng vị.`),
    'a) 6; 8; 7; 8; 8; 9 · b) 3 cặp · c) không', 'Bài mẫu · giải đủ')}
${tl(`${m('{}^{1}_{1}\\mathrm{H},\\ {}^{2}_{1}\\mathrm{H},\\ {}^{3}_{1}\\mathrm{H},\\ {}^{3}_{2}\\mathrm{He},\\ {}^{4}_{2}\\mathrm{He}')}: <b>a)</b> số nơtron từng hạt · <b>b)</b> bao nhiêu cặp đồng vị · <b>c)</b> ${m('{}^{3}_{1}\\mathrm{H}')} và ${m('{}^{3}_{2}\\mathrm{He}')} có phải đồng vị?`,
    wl('1. Số nơtron từng hạt:', 1) + wl('2. Nhóm theo Z, đếm cặp:', 2) + wl('3. Câu c, vì sao:', 1))}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Bán kính, thể tích theo số khối ★★</h3>${tag('8·1')}
<div class="fig-side" style="grid-template-columns:1fr 44mm">${mau(`${m('{}^{64}_{30}\\mathrm{Zn}')} và ${m('{}^{238}_{92}\\mathrm{U}')}: <b>a)</b> ${m('R_{\\mathrm{Zn}}')} · <b>b)</b> ${m('R_{\\mathrm{U}}')} · <b>c)</b> ${m('R_{\\mathrm{U}}/R_{\\mathrm{Zn}}')} · <b>d)</b> ${m('V_{\\mathrm{U}}/V_{\\mathrm{Zn}}')}`,
    st(1, `${m('R_{\\mathrm{Zn}}=1{,}2\\cdot10^{-15}\\cdot64^{1/3}=4{,}8\\cdot10^{-15}')} m`)
  + st(2, `${m('R_{\\mathrm{U}}=1{,}2\\cdot10^{-15}\\cdot238^{1/3}\\approx7{,}44\\cdot10^{-15}')} m`)
  + st(3, `Lập tỉ số từ số khối: ${m('\\left(\\tfrac{238}{64}\\right)^{1/3}\\approx1{,}55')}`)
  + st(4, `${m('V\\propto R^3\\propto A')}: ${m('\\tfrac{238}{64}\\approx3{,}72')}`),
    `a) ${m('4{,}8\\cdot10^{-15}')} m · b) ${m('7{,}44\\cdot10^{-15}')} m · c) 1,55 · d) 3,72`, 'Bài mẫu · giải gọn')}${hinh.banKinh()}</div>
${tl(`${m('{}^{8}_{4}\\mathrm{Be}')} và ${m('{}^{125}_{53}\\mathrm{I}')}: <b>a)</b> ${m('R_{\\mathrm{Be}}')} · <b>b)</b> ${m('R_{\\mathrm{I}}')} · <b>c)</b> ${m('R_{\\mathrm{I}}/R_{\\mathrm{Be}}')} · <b>d)</b> ${m('V_{\\mathrm{I}}/V_{\\mathrm{Be}}')}.`,
    wl('1. R của Be:', 1) + wl('2. R của I:', 1) + wl('3. Tỉ số bán kính (lập từ số khối):', 1) + wl('4. Tỉ số thể tích:', 1))}
<h3><i>4</i>Dạng 4 · Đếm hạt trong một khối lượng chất ★★★</h3>${tag('8·2')}
${mau(`${m('14\\ \\mathrm{g}')} sắt ${m('{}^{56}_{26}\\mathrm{Fe}')}, ${m('M\\approx56\\ \\mathrm{g/mol}')}, ${m('N_A=6{,}022\\cdot10^{23}\\ \\mathrm{mol}^{-1}')}, ${m('e=1{,}6\\cdot10^{-19}\\ \\mathrm{C}')}: <b>a)</b> số mol · <b>b)</b> số hạt nhân · <b>c)</b> số nơtron · <b>d)</b> tổng điện tích các prôtôn.`,
    st(1, `${m('n=m/M=14/56=0{,}25')} mol → ${m('N_{\\mathrm{hn}}=nN_A\\approx1{,}51\\cdot10^{23}')}`)
  + st(2, `Mỗi hạt nhân ${m('56-26=30')} nơtron → ${m('30N_{\\mathrm{hn}}\\approx4{,}52\\cdot10^{24}')}`)
  + st(3, `${m('Q=N_{\\mathrm{hn}}\\cdot Z\\cdot e\\approx6{,}26\\cdot10^{5}')} C`),
    `a) 0,25 mol · b) ${m('1{,}51\\cdot10^{23}')} · c) ${m('4{,}52\\cdot10^{24}')} · d) ${m('6{,}26\\cdot10^{5}')} C`, 'Bài mẫu · giải gọn')}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
${tl(`<b>Dạng 4.</b> ${m('6{,}0\\ \\mathrm{g}')} cacbon ${m('{}^{12}_{6}\\mathrm{C}')}, ${m('M=12\\ \\mathrm{g/mol}')}: <b>a)</b> số mol · <b>b)</b> số hạt nhân · <b>c)</b> số nơtron · <b>d)</b> tổng điện tích các prôtôn (C).`, wl('Phân tích và giải:', 7))}
<h3><i>5</i>Dạng 5 · Khối lượng nguyên tử trung bình ★★★</h3>${tag('9·1')}
<div class="fig-side" style="grid-template-columns:1fr 44mm">${mau(`Bo: ${m('{}^{10}_{5}\\mathrm{B}')} (${m('10{,}013\\ \\mathrm{u}')}), ${m('{}^{11}_{5}\\mathrm{B}')} (${m('11{,}009\\ \\mathrm{u}')}), trung bình ${m('10{,}811\\ \\mathrm{u}')}: <b>a)</b> % mỗi đồng vị · <b>b)</b> một nguyên tử ${m('{}^{11}_{5}\\mathrm{B}')} ra kg · <b>c)</b> ra ${m('\\mathrm{MeV}/c^2')}.`,
    `<div class="nd2"><b>Mấu chốt:</b> gọi ${m('x')} là tỉ lệ ${m('{}^{10}\\mathrm{B}')}, lập ${m('10{,}013x+11{,}009(1-x)=10{,}811')}. Đổi đơn vị: nhân với ${m('1{,}66054\\cdot10^{-27}')} kg hoặc ${m('931{,}5\\ \\mathrm{MeV}/c^2')}.</div>`,
    `a) 19,9%; 80,1% · b) ${m('1{,}83\\cdot10^{-26}')} kg · c) ${m('1{,}025\\cdot10^{4}\\ \\mathrm{MeV}/c^2')}`, 'Bài mẫu · chỉ mấu chốt')}${hinh.canDongVi()}</div>
${tl(`Clo: ${m('{}^{35}\\mathrm{Cl}')} (${m('34{,}969\\ \\mathrm{u}')}), ${m('{}^{37}\\mathrm{Cl}')} (${m('36{,}966\\ \\mathrm{u}')}), trung bình ${m('35{,}453\\ \\mathrm{u}')}: <b>a)</b> % mỗi đồng vị · <b>b)</b> một nguyên tử ${m('{}^{35}\\mathrm{Cl}')} ra kg.`, wl('Phân tích và giải:', 6))}
<div class="card soft" style="padding:1.2mm 3mm">Tự làm đúng ……/5 dạng · dạng em thấy khó nhất: D…… · luyện thêm bài cùng dạng trên web (mã QR trang ${P(12)}).</div>
<div class="dap"><b>Đáp số phần tự làm (lật ngược trang để đọc, làm xong mới xem):</b> D1: a) 20; 20; 20 · b) 235, ${m('{}^{235}_{92}\\mathrm{U}')} &nbsp;|&nbsp; D2: a) 0; 1; 2; 1; 2 · b) 4 · c) không &nbsp;|&nbsp; D3: a) ${m('2{,}4\\cdot10^{-15}')} m · b) ${m('6{,}0\\cdot10^{-15}')} m · c) 2,5 · d) 15,6 &nbsp;|&nbsp; D4: a) 0,5 mol · b) ${m('3{,}01\\cdot10^{23}')} · c) ${m('1{,}81\\cdot10^{24}')} · d) ${m('2{,}89\\cdot10^{5}')} C &nbsp;|&nbsp; D5: a) 75,8% Cl-35; 24,2% Cl-37 · b) ${m('5{,}81\\cdot10^{-26}')} kg</div>
${foot(9)}</section>`;
};
