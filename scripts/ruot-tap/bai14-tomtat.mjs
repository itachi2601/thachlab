// BẢN THỬ bố cục "tóm tắt đủ + ghi chú + mẫu/tự làm" cho ruột tập bài 14 (Bài 17 · Hạt nhân và nguyên tử) — thầy đặt hướng 17/12/2026:
// 1) Lý thuyết viết ĐẦY ĐỦ dạng tóm tắt, không điền khuyết (HS chép từ màn chiếu nên điền khuyết không tạo hiệu ứng tự sinh; bản đủ = chỗ tra đáng tin ở nhà).
// 2) Trang ghi chú sau buổi học kiểu Cornell: cột trái là câu Trả bài (gấp phần tóm tắt lại, tự trả lời rồi mới mở ra đối chiếu), cột phải dòng kẻ;
//    trang hai có gợi ý đầu mục (điều thầy nhấn mạnh, chỗ chưa hiểu, bẫy suýt mắc) — trang trắng trơn thì HS 14–18 tuổi thường bỏ không.
// 3) Bài tập mẫu (thầy chốt 17/12): mỗi dạng một VÍ DỤ đề theo cấu trúc đề TN THPT của Bộ (Phần I A–D / Phần II Đúng–Sai / Phần III trả lời ngắn;
//    B3–B11 skill cap-nhat-ngan-hang-phong-cach-bo, E1) để trống dòng "Giải cùng thầy" — giáo viên giải mẫu trên lớp; rồi một bài TỰ LÀM cùng dạng,
//    cùng kiểu đề, có ô trả lời như phiếu thi. Cuối phần: bài tổng hợp Phần II gộp 5 dạng; đáp án tự làm in ngược (ví dụ không in đáp án).
// Bật: RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/bai14.mjs → out/ruot-tap-vl12-bai14-tomtat.pdf. Số liệu lấy từ theory.src.html và scripts/data/bai-tap-mau/15.json.
export const tomTatCss = `
.tt-ly p{margin:.5mm 0}.tt-ly ul{margin:.4mm 0 .8mm;padding-left:4.5mm}.tt-ly li{margin:.3mm 0}
.vd{font-size:var(--fs-body);color:var(--ink);background:var(--soft);border-radius:1mm;padding:.5mm 2mm;margin:.8mm 0}
table.gon td,table.gon th{padding:.4mm 1.5mm;font-size:var(--fs-body);line-height:1.35}
.co{display:grid;grid-template-columns:40mm 1fr;border:.3mm solid var(--navy);border-radius:1.5mm;background:#fff;margin-bottom:1.6mm}
.co .q{border-right:.3mm solid var(--navy);padding:1mm 2mm;font-size:var(--fs-body);line-height:1.35;color:var(--navy)}
.co .a{padding:0 2mm}
.mau,.tl{display:flow-root;border-radius:1.5mm;padding:1mm 3mm 1.2mm;margin-bottom:1.6mm}
.mau{background:var(--soft);border:.3mm solid var(--grid)}
.tl{background:#fff;border:.3mm solid var(--navy)}
.mh{display:flex;justify-content:space-between;gap:2mm;font-weight:700;color:var(--navy);font-size:var(--fs-sm);line-height:5mm}
.mh span:last-child{font-weight:400;color:var(--ink);white-space:nowrap}
.mau .de,.tl .de{font-size:var(--fs-body);line-height:1.4;margin:.2mm 0 .8mm}
.st{display:grid;grid-template-columns:5mm 1fr;gap:1mm;margin:.5mm 0;font-size:var(--fs-body);line-height:1.45}
.st>b{color:var(--navy)}
.ds{font-size:var(--fs-body);border-top:.3mm dashed var(--hint);margin-top:.8mm;padding-top:.5mm}
/* dòng kẻ có nhãn: chấm chỉ chạy sau chữ, không gạch dưới chữ (thầy góp ý 17/12) */
.ln:has(>b){display:flex;border-bottom:0}.ln:has(>b)>b{white-space:nowrap}.ln:has(>b)::after{content:"";flex:1;min-width:8mm;border-bottom:.2mm dotted var(--hint);margin-left:1.5mm}
.pa{display:grid;grid-template-columns:1fr 1fr;gap:.3mm 4mm;font-size:var(--fs-body);margin:.6mm 0 .4mm}
.pb{display:grid;grid-template-columns:1fr auto;gap:.6mm 3mm;align-items:center;font-size:var(--fs-body);margin:.6mm 0 .4mm}.pb>span{white-space:nowrap}.pb .ck{width:3.8mm;height:3.8mm;vertical-align:-.8mm;margin:0 .6mm 0 1.5mm}
.pc{display:flex;gap:1.2mm;align-items:center;justify-content:flex-end;font-size:var(--fs-body);margin:.8mm 0 .4mm}.pc span{width:6.5mm;height:7.5mm;border:.3mm solid var(--navy);border-radius:.6mm;background:#fff}
.chon{font-size:var(--fs-body);margin:.6mm 0;text-align:right}.oc{display:inline-flex;width:5.5mm;height:5.5mm;border:.3mm solid var(--navy);border-radius:50%;align-items:center;justify-content:center;font-weight:700;color:var(--navy);margin-left:1.5mm}
.lg{height:5mm;border-bottom:.2mm dotted var(--hint);background:#fff}
/* Dòng viết tay (thầy góp ý 17/12): chữ viết HS 15–17 tuổi cao ~2,5–3,5 mm phần thân, cả nét trên/dưới và dấu chồng tiếng Việt (ế, ộ, ẫ) ~7 mm
   → khoảng dòng 8 mm (gần vở kẻ ngang HS THPT dùng; giấy "college ruled" 7,1 mm là mức tối thiểu cho người lớn). Ô ly 5 mm chỉ hợp để vẽ/viết số. */
.ln,.lg{height:8mm}.ln:has(>b){align-items:flex-end}.ln:has(>b)>b{margin-bottom:.6mm}
.fxl{margin:.6mm 0 .4mm}.fxg{font-size:var(--fs-sm);color:var(--hint);border-top:.3mm dashed var(--hint);padding-top:.6mm;margin-top:.6mm}
.vrk{display:block;margin:.4mm 0 .4mm 3mm}.vrk>span{display:block;white-space:nowrap}
.ktn{background:#fff;border:.3mm solid var(--grid);border-radius:1.5mm;padding:.6mm 3mm 1mm;margin:1.2mm 0 1.6mm}.ktn .kq{margin-top:.8mm;line-height:1.45}.ktn .pa1{grid-template-columns:1fr}.ktn .pa{margin-left:4mm}
.tth{display:grid;grid-template-columns:11mm 1fr;align-items:baseline;line-height:1.45;margin-top:1mm}.tth>b{color:var(--navy);letter-spacing:-.3mm}
.nd2{font-size:var(--fs-body);margin:.3mm 0 .6mm}
/* 18/12 (thầy góp ý): dồn trang, ít khung. CHỈ đóng khung mục cần ghi nhớ: công thức (.fx), kết luận (.chot), lỗi thường gặp (.bay), bảng.
   Mục tiêu, dự đoán, ví dụ, tự làm, kiểm tra nhanh, Cornell, hình: bỏ khung, tách nhau bằng nhãn đậm + một vạch mảnh (C1: khung thừa là nhiễu thị giác). */
.page .card,.page .card.soft,.page .chb{border:0;background:none;border-radius:0;padding:0;margin-bottom:1mm}
.mau,.tl{background:none;border:0;border-top:.2mm solid var(--grid);border-radius:0;padding:.8mm 0 .4mm;margin-bottom:1mm}
.ktn{border:0;border-top:.2mm dashed var(--hint);border-radius:0;padding:.6mm 0 .2mm;margin:1mm 0}
.co{border:0;border-top:.2mm solid var(--grid);border-radius:0;margin-bottom:0}.co:last-of-type{border-bottom:.2mm solid var(--grid)}
.co .q{border-right:.2mm solid var(--grid);padding:1mm 2mm 1mm 0}
.page .fig{border:0;padding:0}
.tt-ly.fl{display:flow-root}.tt-ly.fl>ul{margin-top:0}
/* PhET: mã QR mở thẳng mô phỏng (bản tiếng Việt) cạnh dòng ghi dự đoán/quan sát (18/12) */
.phq{display:grid;grid-template-columns:22mm 1fr;gap:3mm;align-items:start;margin:1mm 0 2mm}.phq .qr{width:22mm;height:22mm;padding:0;border:0}.phq .qr svg{width:22mm;height:22mm}
.ghi-day{margin-top:2mm}.ghi-day .ln:has(>b)>b{color:var(--hint);font-weight:400}
.page div[style*="border:.3mm solid var(--grid)"]{border:0!important;border-radius:0!important;padding-left:0!important;padding-right:0!important}
.page>.top:not(:first-child){margin-top:2.5mm}
h3{margin-top:2.2mm}
/* 18/12 (thầy chốt): câu trắc nghiệm A–D chừa chỗ nháp BÊN PHẢI phương án (dòng chấm 8 mm tự kéo theo chiều cao), không chừa dòng bên dưới */
.tn{display:grid;grid-template-columns:1fr 44mm;gap:3mm;align-items:stretch;margin:.4mm 0 .8mm}.tn .pa{margin:0;align-content:start}
.tn .nhap{min-height:16mm;border-left:.2mm solid var(--grid);background:linear-gradient(to right,var(--hint) 40%,transparent 0) 2mm 7.8mm/1mm .2mm repeat-x,linear-gradient(to right,var(--hint) 40%,transparent 0) 2mm 15.8mm/1mm .2mm repeat-x,linear-gradient(to right,var(--hint) 40%,transparent 0) 2mm 23.8mm/1mm .2mm repeat-x}
/* 17/12: chú giải kí hiệu dưới công thức là nội dung cần đọc → cùng cỡ thân với lời văn (một cỡ đọc, C3) */
.fx ul.dn{font-size:var(--fs-body)}
`;

export const tomTatPages = ({ m, head, foot, tag, lines, wl, hinh, rkTable, rkRow, OFF, qrOf }) => {
  const box = (inner, extra = '') => `<div style="${extra}">${inner}</div>`;   // không khung (18/12)
  const tl = (phan, de, khung) => `<div class="tl gian"><div class="mh"><span>Tự làm · ${phan}</span><span></span></div><div class="de">${de}</div>${khung}</div>`;
  // Đề theo cấu trúc đề Bộ (E1): Phần I A. B. C. D.; Phần II a) b) c) d) + Đúng/Sai; Phần III ô đáp số 4 kí tự (B10).
  const p1 = (ops) => `<div class="tn"><div class="pa">${ops.map((x, i) => `<div><b>${'ABCD'[i]}.</b> ${x}</div>`).join('')}</div><div class="nhap"></div></div>`;
  const p2 = (ys) => `<div class="pb">${ys.map((x, i) => `<div><b>${'abcd'[i]})</b> ${x}</div><span><span class="ck"></span>Đúng <span class="ck"></span>Sai</span>`).join('')}</div>`;
  const p3 = () => `<div class="pc"><b>Đáp số:</b>${'<span></span>'.repeat(4)}</div>`;
  const o = (c) => `<span class="oc">${c}</span>`;
  // 18/12 (rà chỗ viết bằng HS ảo, scripts/ruot-tap/ra-soat-cho-viet-bai17.md): k là số dòng 8 mm thật, tính theo bài làm mẫu của HS (≈ 52 kí tự/dòng toàn khổ,
  // 35 kí tự/dòng cột Cornell hay cạnh hình, phân số chồng tầng +½ dòng) — không quy đổi từ dòng 5 mm nữa. .gian vẫn lấp thêm chỗ trống đáy trang.
  const vd = (phan, de, k) => `<div class="mau gian"><div class="mh"><span>Ví dụ · ${phan}</span><span></span></div><div class="de">${de}</div>${k ? `<div class="ln"><b>Lời giải:</b></div>${'<div class="lg"></div>'.repeat(k - 1)}` : ''}</div>`;   // k = 0: câu trắc nghiệm, nháp ở cột phải   // .lg: dòng để giáo viên giải mẫu — tachTrang (gon) không bớt
  const cot = (q, k) => `<div class="co"><div class="q">${q}</div><div class="a gian">${lines(k)}</div></div>`;
  const P = (n) => n + OFF;
  // Kiểm tra nhanh: câu chiếu trên lớp (tl-quiz trong theory.src.html) nằm ngay sau mục lý thuyết như trên web — câu 1–2 sau Cấu tạo, 3 sau Đồng vị,
  // 4 sau Rutherford, 5 sau Kích thước và u, 6–7 sau Bẫy (thầy chốt 17/12). Mỗi câu: ô chọn A–D + 2 dòng làm.
  const KTN = {
    1: { de: `Hạt nhân ${m('{}^{65}_{29}\\mathrm{Cu}')} có`, ops: ['65 prôtôn và 29 nơtron.', '29 nuclôn và 36 nơtron.', '29 prôtôn và 36 nơtron.', '29 prôtôn và 65 nơtron.'], k: 1 },
    2: { de: 'Ra xa hơn kích thước hạt nhân, lực hạt nhân', ops: ['yếu đi rất nhanh, coi như không còn tác dụng.', 'vẫn mạnh như trong hạt nhân.', 'đổi thành lực đẩy.'], k: 1, doc: true },
    3: { de: 'Hai hạt nhân nào sau đây là đồng vị của nhau?', ops: [`${m('{}^{16}_{8}\\mathrm{O}')} và ${m('{}^{17}_{8}\\mathrm{O}')}.`, `${m('{}^{14}_{6}\\mathrm{C}')} và ${m('{}^{14}_{7}\\mathrm{N}')}.`, `${m('{}^{3}_{1}\\mathrm{H}')} và ${m('{}^{3}_{2}\\mathrm{He}')}.`, `${m('{}^{13}_{6}\\mathrm{C}')} và ${m('{}^{14}_{7}\\mathrm{N}')}.`], k: 1 },
    4: { de: 'Về thí nghiệm tán xạ hạt alpha, phát biểu nào sau đây <b>sai</b>?', ops: ['Phần lớn hạt alpha đi thẳng qua lá vàng, số ít bị lệch với các góc khác nhau.', 'Kết quả cho thấy nguyên tử không có cấu tạo như mô hình Thomson.', 'Hạt alpha tán xạ góc lớn là do tương tác điện với các êlectron.', 'Thí nghiệm không chứng minh êlectron chuyển động trên quỹ đạo dừng.'], k: 1, doc: true },
    5: { de: `Một mol có ${m('N_A=6{,}022\\cdot10^{23}')} nguyên tử; khối lượng mol ${m('M')} (g/mol) là khối lượng của ${m('N_A')} nguyên tử ấy. Muốn tính khối lượng một nguyên tử thì`, ops: [`lấy ${m('M')} nhân với ${m('N_A')}.`, `lấy ${m('M')} chia cho ${m('N_A')}.`, `lấy số khối ${m('A')} làm khối lượng (tính bằng u).`, `lấy ${m('M')} chia cho số khối ${m('A')}.`], k: 2, doc: true },
    6: { de: 'Theo mô hình Rutherford, phát biểu nào sau đây đúng?', ops: ['Điện tích dương rải đều khắp nguyên tử, êlectron nằm rải rác bên trong.', 'Nguyên tử gần như trống; hạt nhân rất nhỏ ở tâm mang toàn bộ điện tích dương và gần hết khối lượng.', 'Êlectron nằm trong hạt nhân, nơtron chuyển động quanh hạt nhân.'], k: 1, doc: true },
    7: { de: `Hạt nhân urani ${m('{}^{238}_{92}\\mathrm{U}')} có`, ops: ['238 nuclôn, 238 prôtôn, 92 nơtron.', '238 nuclôn, 92 prôtôn, 92 nơtron.', '238 nuclôn, 92 prôtôn, 146 nơtron.', '330 nuclôn, 92 prôtôn, 238 nơtron.'], k: 1, doc: true },
  };
  // câu chép từ tl-quiz của theory.src.html (giữ thứ tự câu, đổi chính tả theo tập: prôtôn, nơtron, êlectron); không in đáp án; doc: phương án dài → một cột
  const ktn = (ds) => `<div class="ktn">${ds.map((c, j) => { const q = KTN[c];
    return `<div class="kc">${j ? '' : '<div class="mh"><span>Kiểm tra nhanh</span><span></span></div>'}<div class="kq"><b>Câu ${c}.</b> ${q.de}</div><div class="tn"><div class="${q.doc ? 'pa pa1' : 'pa'}">${q.ops.map((x, i) => `<div><b>${'ABCD'[i]}.</b> ${x}</div>`).join('')}</div><div class="nhap"></div></div></div>`; }).join('')}</div>`;   // .kc: một câu đi nguyên khối khi sang trang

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
<p style="margin:0 0 1mm">Thomson cho rằng nguyên tử là khối cầu điện dương đặc, êlectron nằm rải rác. Năm 1909, Rutherford bắn hàng vạn hạt alpha (điện ${m('+2e')}) vào lá vàng mỏng. Kết quả nào sẽ quan sát được?</p>
<div class="opt"><span class="b">A</span><span>Mọi hạt đi gần thẳng, không hạt nào lệch rõ</span></div>
<div class="opt"><span class="b">B</span><span>Phần lớn đi thẳng, số ít lệch nhiều góc, rất ít hạt bật ngược</span></div>
<div class="opt"><span class="b">C</span><span>Phần lớn hạt lệch mạnh hoặc bật lại, vì vàng rất đặc</span></div>
<div class="ln"><b>Dự đoán:</b></div>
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
${ktn([1, 2])}
<h3><i>4</i>Đồng vị</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li><b>Đồng vị</b> là những nguyên tử <b>cùng số prôtôn</b> ${m('Z')}, <b>khác số nơtron</b> ${m('N')} (nên khác ${m('A')}).</li>
<li>Cùng ${m('Z')} là cùng nguyên tố, cùng số êlectron, nên tính chất hoá học giống nhau; chỉ khác khối lượng.</li>
<li>Hiđrô có ba đồng vị: ${m('{}^{1}_{1}\\mathrm{H}')}, ${m('{}^{2}_{1}\\mathrm{H}')} (đơteri), ${m('{}^{3}_{1}\\mathrm{H}')} (triti): cùng 1 prôtôn, số nơtron 0 / 1 / 2.</li>
<li>Một nguyên tố có thể có cả đồng vị bền lẫn đồng vị phóng xạ: tự nhiên (${m('{}^{14}\\mathrm{C}')}) hoặc nhân tạo (${m('{}^{131}\\mathrm{I}')}).</li>
</ul></div>${hinh.dongViH('Cùng 1 prôtôn (đặc, +), khác số nơtron (rỗng).')}</div>
${ktn([3])}
${foot(1)}</section>

<!-- TRANG 2: Rutherford, kích thước, u -->
<section class="page">
${head('MÔ HÌNH RUTHERFORD · KÍCH THƯỚC HẠT NHÂN')}
<h3><i>1</i>Thí nghiệm tán xạ hạt alpha (1909–1911)</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 22mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> bắn chùm hạt alpha (${m('+2e')}) vào lá vàng mỏng trong buồng chân không; đếm chớp sáng trên màn kẽm sunfua ở nhiều góc lệch.</li>
<li><b>Thấy:</b> phần lớn hạt đi thẳng; số ít lệch với các góc khác nhau; khoảng 1/8 000 hạt lệch quá ${m('90^\\circ')}; vài hạt bật ngược.</li>
<li><b>Rút ra:</b> mô hình Thomson bị bác bỏ. Điện tích dương và gần hết khối lượng dồn vào một vùng rất nhỏ ở tâm: <b>hạt nhân</b>. Êlectron quá nhẹ (nhẹ hơn hạt alpha hơn 7 000 lần), không làm hạt alpha đổi hướng được.</li>
</ul></div>${hinh.anh('rutherford-alpha-qua-la-vang.png')}</div>
<div class="chot"><div class="nhan">Mô hình Rutherford</div>Hạt nhân rất nhỏ mang điện dương ở giữa, êlectron ở vỏ; nguyên tử gần như trống rỗng.</div>
<table class="gon"><tr><th style="width:24mm">Mô hình</th><th>Nguyên tử ra sao</th><th style="width:40mm">Giới hạn</th></tr>
<tr><td>Thomson 1904</td><td>Khối cầu điện dương rải đều, êlectron cắm rải rác bên trong</td><td>Bị thí nghiệm lá vàng bác bỏ</td></tr>
<tr><td>Rutherford 1911</td><td>Hạt nhân nhỏ, dương, nặng ở tâm; êlectron ở vỏ; nguyên tử gần như trống</td><td>Chưa nói êlectron chuyển động thế nào</td></tr>
<tr><td>Bohr 1913 <span class="hint">(đọc thêm)</span></td><td>Giữ mô hình Rutherford; êlectron chỉ ở quỹ đạo có năng lượng xác định</td><td>Không phải kết quả thí nghiệm lá vàng</td></tr></table>
${ktn([4])}
<h3><i>2</i>Kích thước hạt nhân và đơn vị u</h3>${tag('2·2')}
<div class="tt-ly">
<div class="fx"><div class="ten">Bán kính hạt nhân</div>${m('R=1{,}2\\cdot10^{-15}\\,A^{1/3}\\ \\ (\\mathrm{m})')} &nbsp;<span class="hint">${m('A')}: số khối</span></div>
<ul>
<li>Nuclôn xếp sát nhau nên thể tích ${m('V\\sim A')}; mà ${m('V=\\tfrac43\\pi R^3')} nên ${m('R\\sim A^{1/3}')}. Vì vậy mọi hạt nhân có khối lượng riêng gần như nhau.</li>
<li>Bán kính tính theo công thức trên:<span class="vrk"><span>nhôm (${m('A=27')}): ${m('R\\approx3{,}6\\cdot10^{-15}\\ \\mathrm{m}')}</span><span>đồng (${m('A=63')}): ${m('R\\approx4{,}8\\cdot10^{-15}\\ \\mathrm{m}')}</span><span>vàng (${m('A=197')}): ${m('R\\approx7{,}0\\cdot10^{-15}\\ \\mathrm{m}')}</span></span>${m('A')} tăng 7,3 lần nhưng ${m('R')} chỉ tăng khoảng 2 lần.</li>
<li>Nguyên tử cỡ ${m('10^{-10}')} m, hạt nhân cỡ ${m('10^{-15}')}–${m('10^{-14}')} m: hạt nhân nhỏ hơn nguyên tử khoảng chục nghìn đến trăm nghìn lần.</li>
</ul>
<div class="fx"><div class="ten">Đơn vị khối lượng nguyên tử</div><div class="fxl">${m('\\begin{aligned}1\\ \\mathrm{u}&=\\tfrac{1}{12}\\,m\\big({}^{12}_{6}\\mathrm{C}\\big)\\\\&\\approx1{,}66054\\cdot10^{-27}\\ \\mathrm{kg}\\\\&\\approx931{,}5\\ \\mathrm{MeV}/c^{2}\\\\[.4em]1\\ \\mathrm{MeV}&=1{,}6\\cdot10^{-13}\\ \\mathrm{J}\\end{aligned}')}</div><div class="fxg">${m('m\\big({}^{12}_{6}\\mathrm{C}\\big)')}: khối lượng một nguyên tử cacbon 12</div></div>
<ul><li>Khối lượng một nguyên tử ${m('=M/N_A')}; tính ra u thì cùng con số với khối lượng mol tính ra g/mol (nhôm: ${m('26{,}98')} u).</li></ul>
</div>
${ktn([5])}
${foot(2)}</section>

<!-- TRANG 3: bẫy, bài toán mẫu giải đủ -->
<section class="page">
${head('BA CÁI BẪY')}
<h3><i>1</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>Lấy số khối làm khối lượng.</b> ${m('A')} là số đếm nuclôn, khối lượng (u) là số đo. Neon ghi ${m('20{,}18')} u vì là trung bình hai đồng vị: ${m('0{,}91\\cdot20+0{,}09\\cdot22\\approx20{,}18')}. Nhôm chỉ một đồng vị vẫn nặng ${m('26{,}98')} u (độ hụt khối, bài sau).</span></div>
<div class="trap"><span><b>“Đồng vị khác số prôtôn”.</b> Sai: đồng vị phải cùng ${m('Z')}. Cùng số khối hay cùng số nơtron mà khác ${m('Z')} thì vẫn là hai nguyên tố.</span></div>
<div class="trap"><span><b>“Hạt alpha lệch mạnh do êlectron”.</b> Sai: êlectron quá nhẹ; chỉ hạt nhân nặng, điện dương tập trung mới đẩy được hạt alpha quay ngược.</span></div></div>
${ktn([6, 7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Hạt nhân gồm những hạt nào? Vì sao không vỡ ra?', 5)}
${cot('<b>2.</b> Viết kí hiệu hạt nhân, nói rõ từng chữ.', 6)}
${cot('<b>3.</b> Đồng vị là gì? Ba đồng vị của hiđrô giống, khác nhau ở đâu?', 5)}
${cot('<b>4.</b> Thí nghiệm lá vàng thấy gì, rút ra gì? Mô hình Rutherford?', 6)}
${cot('<b>5.</b> Đơn vị u là gì? Công thức bán kính hạt nhân?', 5)}
${foot(4)}</section>
<section class="page trong"><!-- trang ghi chép tự do: dòng chấm 8 mm phủ kín trang (thầy chốt 17/12) -->
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, PhET -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
<h3><i>1</i>Đề BTVN</h3>
<div class="card" style="padding:1.2mm 3mm">
<div><b>Đề:</b> <span class="fill" style="min-width:52mm"></span> &nbsp;<b>Số câu:</b> <span class="fill" style="min-width:10mm"></span></div>
<div style="margin-top:.8mm"><b>Làm ở:</b> <span class="ck"></span>thachlab &nbsp;<span class="ck"></span>Azota &nbsp;<span class="ck"></span>giấy &nbsp;· <b>Hạn:</b> ……/……</div>
${wl('Ghi chú về đề:', 2)}
<div style="margin-top:.8mm"><b>Điểm:</b> ……/…… &nbsp;· <b>Câu sai:</b> <span class="fill" style="min-width:34mm"></span></div>
</div>
<h3><i>2</i>Thử thách phân tầng</h3>
<div class="fig-side" style="grid-template-columns:1fr 42mm">${box(`<div class="tth"><b>★</b><span>Hạt nhân ${m('{}^{4}_{2}\\mathrm{He}')}: <span class="nw">số prôtôn <span class="fill" style="min-width:10mm"></span>,</span> <span class="nw">số nơtron <span class="fill" style="min-width:10mm"></span></span></span></div>`
  + `<div class="tth"><b>★★</b><span>Vì sao nơtron làm hạt nhân bền hơn?</span></div>` + lines(3)
  + `<div class="tth"><b>★★★</b><span>Hạt nhân vàng ${m('{}^{197}_{79}\\mathrm{Au}')} chiếm bao nhiêu phần thể tích nguyên tử? <span class="nw">(Bán kính nguyên tử cỡ ${m('10^{-10}')} m.)</span></span></div>` + lines(6))}${hinh.kichThuoc()}</div>
<h3><i>3</i>Mô phỏng PhET</h3>
${[['rutherford-scattering', 'Tán xạ Rutherford', wl('Dự đoán:', 1) + wl('Thấy:', 2)], ['isotopes-and-atomic-mass', 'Đồng vị và khối lượng nguyên tử (neon)', wl('Dự đoán:', 1) + wl('Thấy, vì sao 20,18 u:', 2)]]
  .map(([sim, ten, o]) => `<div class="phq"><div class="qr">${qrOf(`https://phet.colorado.edu/sims/html/${sim}/latest/${sim}_all.html?locale=vi`)}</div><div><b>${ten}</b> <span class="hint">· quét mã để mở mô phỏng</span>${o}</div></div>`).join('')}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu viết theo cấu trúc đề TN THPT của Bộ (B3–B11, E1); ví dụ để trống cho giáo viên giải mẫu trên lớp -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Đọc kí hiệu hạt nhân ★</h3>${tag('7·1')}
${vd('Phần I', `Đồng vị bền phổ biến nhất của đồng có kí hiệu ${m('{}^{63}_{29}\\mathrm{Cu}')}. Số nơtron trong hạt nhân này là`
  + p1(['29.', '34.', '63.', '92.']), 0)}
${tl('Phần I', `Nhiên liệu của nhà máy điện hạt nhân chứa đồng vị ${m('{}^{235}_{92}\\mathrm{U}')}. Hạt nhân này có`
  + p1(['92 prôtôn và 235 nơtron.', '92 prôtôn và 143 nơtron.', '143 prôtôn và 92 nơtron.', '235 prôtôn và 92 nơtron.']), `<div class="chon">Chọn: ${o('A')} ${o('B')} ${o('C')} ${o('D')}</div>`)}
<h3><i>2</i>Dạng 2 · Nhận ra đồng vị ★★</h3>${tag('7·2')}
${vd('Phần II', `Cacbon trong khí quyển có hai đồng vị ${m('{}^{12}_{6}\\mathrm{C}')} và ${m('{}^{14}_{6}\\mathrm{C}')} (đồng vị phóng xạ, dùng để xác định tuổi cổ vật); nitơ trong khí quyển chủ yếu là ${m('{}^{14}_{7}\\mathrm{N}')}.`
  + p2([`Hai hạt nhân ${m('{}^{12}_{6}\\mathrm{C}')} và ${m('{}^{14}_{6}\\mathrm{C}')} có cùng số prôtôn.`,
        `Hạt nhân ${m('{}^{14}_{6}\\mathrm{C}')} có 8 nơtron.`,
        `Hạt nhân ${m('{}^{14}_{6}\\mathrm{C}')} và ${m('{}^{14}_{7}\\mathrm{N}')} là hai đồng vị vì có cùng số khối.`,
        `Nguyên tử ${m('{}^{14}_{6}\\mathrm{C}')} có tính chất hoá học khác nguyên tử ${m('{}^{12}_{6}\\mathrm{C}')} vì khác số nơtron.`]), 4)}
${tl('Phần II', `Hiđrô có ba đồng vị ${m('{}^{1}_{1}\\mathrm{H}')}, ${m('{}^{2}_{1}\\mathrm{H}')} (đơteri), ${m('{}^{3}_{1}\\mathrm{H}')} (triti); heli có đồng vị ${m('{}^{3}_{2}\\mathrm{He}')}.`
  + p2([`Ba đồng vị của hiđrô đều có 1 prôtôn.`,
        `Hạt nhân triti có 3 nơtron.`,
        `Hạt nhân ${m('{}^{3}_{1}\\mathrm{H}')} và ${m('{}^{3}_{2}\\mathrm{He}')} có cùng số khối nhưng không phải đồng vị.`,
        `Hạt nhân đơteri và hạt nhân ${m('{}^{3}_{2}\\mathrm{He}')} có cùng số nơtron.`]), lines(2))}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Bán kính, thể tích theo số khối ★★</h3>${tag('8·1')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần III', `Bán kính hạt nhân có số khối ${m('A')} được tính gần đúng bằng ${m('R=1{,}2\\cdot10^{-15}A^{1/3}')} m. Bán kính hạt nhân ${m('{}^{238}_{92}\\mathrm{U}')} gấp bao nhiêu lần bán kính hạt nhân ${m('{}^{64}_{30}\\mathrm{Zn}')}? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, 6)}${hinh.banKinh('Số khối tăng 3,7 lần (64 → 238) nhưng bán kính chỉ tăng ≈ ? lần.')}</div>
${tl('Phần III', `Coi hạt nhân là hình cầu, ${m('R=1{,}2\\cdot10^{-15}A^{1/3}')} m. Thể tích hạt nhân ${m('{}^{125}_{53}\\mathrm{I}')} (dùng trong y học) gấp bao nhiêu lần thể tích hạt nhân ${m('{}^{8}_{4}\\mathrm{Be}')}? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Đếm hạt trong một khối lượng chất ★★★</h3>${tag('8·2')}
${vd('Phần III', `Một mẫu sắt ${m('{}^{56}_{26}\\mathrm{Fe}')} có khối lượng 14 g. Lấy khối lượng mol của sắt là 56 g/mol, ${m('N_A=6{,}022\\cdot10^{23}\\ \\mathrm{mol}^{-1}')}. Số nơtron trong mẫu là ${m('x\\cdot10^{24}')}. Tìm ${m('x')} <i>(làm tròn kết quả đến chữ số hàng phần trăm)</i>.`, 6)}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
${tl('Phần III', `Một mẫu than chì nặng 6,0 g, coi như chỉ gồm ${m('{}^{12}_{6}\\mathrm{C}')}, khối lượng mol 12 g/mol. Lấy ${m('N_A=6{,}022\\cdot10^{23}\\ \\mathrm{mol}^{-1}')}, ${m('e=1{,}6\\cdot10^{-19}')} C. Tổng điện tích của các prôtôn trong mẫu là ${m('x\\cdot10^{5}')} C. Tìm ${m('x')} <i>(làm tròn kết quả đến chữ số hàng phần trăm)</i>.`, lines(5) + p3())}
<h3><i>5</i>Dạng 5 · Khối lượng nguyên tử trung bình ★★★</h3>${tag('9·1')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần III', `Bo trong tự nhiên gồm hai đồng vị ${m('{}^{10}_{5}\\mathrm{B}')} (10,013 u) và ${m('{}^{11}_{5}\\mathrm{B}')} (11,009 u); khối lượng nguyên tử trung bình của bo là 10,811 u. Phần trăm số nguyên tử ${m('{}^{10}_{5}\\mathrm{B}')} trong bo tự nhiên là bao nhiêu (%)? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, 8)}${hinh.canDongVi()}</div>
${tl('Phần III', `Clo trong tự nhiên gồm hai đồng vị ${m('{}^{35}_{17}\\mathrm{Cl}')} (34,969 u) và ${m('{}^{37}_{17}\\mathrm{Cl}')} (36,966 u); khối lượng nguyên tử trung bình của clo là 35,453 u. Phần trăm số nguyên tử ${m('{}^{35}_{17}\\mathrm{Cl}')} trong clo tự nhiên là bao nhiêu (%)? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(5) + p3())}
<h3><i>6</i>Bài tổng hợp: đọc nhãn mẫu kim loại</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–5', `<div class="fig-side" style="grid-template-columns:1fr 30mm"><div>Một mẫu kim loại trong phòng thí nghiệm có nhãn ghi ${m('{}^{27}_{13}\\mathrm{Al}')}, khối lượng mol 26,98 g/mol. Lấy ${m('N_A=6{,}022\\cdot10^{23}\\ \\mathrm{mol}^{-1}')}; bán kính hạt nhân ${m('R=1{,}2\\cdot10^{-15}A^{1/3}')} m.</div>${hinh.nhanKimLoai()}</div>`
  + p2([`Hạt nhân nhôm có 13 prôtôn và 14 nơtron.`,
        `Bán kính hạt nhân nhôm là ${m('3{,}6\\cdot10^{-15}')} m.`,
        `Khối lượng một nguyên tử nhôm xấp xỉ ${m('4{,}48\\cdot10^{-23}')} kg.`,
        `Trong 2,698 g nhôm có khoảng ${m('8{,}43\\cdot10^{23}')} nơtron.`]), lines(9))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: B &nbsp;|&nbsp; D2: a) Đúng · b) Sai · c) Đúng · d) Đúng &nbsp;|&nbsp; D3: 15,6 &nbsp;|&nbsp; D4: 2,89 &nbsp;|&nbsp; D5: 75,8 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};
