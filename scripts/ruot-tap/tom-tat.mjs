// Bố cục ruột tập "tóm tắt + chữ to" (mẫu: bài 17 VL12, bai14-tomtat.mjs; thầy chốt 17–18/12/2026) dùng chung cho mọi bài dựng bằng khung.mjs.
// Bài dùng: tạo file tt-l<lớp>-bai<N>.mjs export `tomTat = (K, T) => 'HTML 9 trang gốc'` (K = khoiTao(...), T = tomTatBo(...)), truyền vào K.dung({ tomTat, ... }).
// 9 trang gốc (tachTrang cho chảy liền nên số lượng nội dung mỗi trang gốc không cần vừa khít):
//   1–3 lý thuyết viết đủ (mục tiêu, dự đoán, từng mục + Kiểm tra nhanh ngay sau mục, bẫy) · 4 Ghi chú sau buổi học (Cornell) · 5 trang ghi chép trống
//   6 BTVN + thử thách phân tầng + PhET (QR) · 7–9 bài tập mẫu: mỗi dạng Ví dụ (giáo viên giải) + Tự làm, cuối có bài tổng hợp + đáp án tự làm.
// Khung tự thêm 10 Sửa bài trên lớp, 11 Sửa bài kiểm tra chương, 12 Làm lại câu sai + QR. Quy tắc: skill sach-in-tu-web mục "Bố cục tóm tắt + chữ to".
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
.ktn{background:#fff;border:.3mm solid var(--grid);border-radius:1.5mm;padding:.6mm 3mm 1mm;margin:1.2mm 0 1.6mm}.ktn .kq{margin-top:.8mm;line-height:1.45}.ktn .pa1,.tn .pa.pa1{grid-template-columns:1fr}.ktn .pa{margin-left:4mm}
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

// Bộ dựng khối cho bố cục tóm tắt — chép y cách bài 17 (bai14-tomtat.mjs) đang dùng.
export const tomTatBo = ({ m, lines, wl, qrOf }) => {
  const box = (inner, extra = '') => `<div style="${extra}">${inner}</div>`;   // không khung (18/12)
  // Tự làm: phan 'Phần I' | 'Phần II' | 'Phần III'; khung = ô trả lời (chon() cho Phần I, lines(k) cho Phần II, lines(k)+p3() cho Phần III)
  const tl = (phan, de, khung) => `<div class="tl gian"><div class="mh"><span>Tự làm · ${phan}</span><span></span></div><div class="de">${de}</div>${khung}</div>`;
  // Đề theo cấu trúc đề Bộ (E1): Phần I A. B. C. D. (nháp cột phải); Phần II a) b) c) d) + Đúng/Sai; Phần III ô đáp số 4 kí tự (B10).
  const p1 = (ops, doc = false) => `<div class="tn"><div class="${doc ? 'pa pa1' : 'pa'}">${ops.map((x, i) => `<div><b>${'ABCD'[i]}.</b> ${x}</div>`).join('')}</div><div class="nhap"></div></div>`;
  const p2 = (ys) => `<div class="pb">${ys.map((x, i) => `<div><b>${'abcd'[i]})</b> ${x}</div><span><span class="ck"></span>Đúng <span class="ck"></span>Sai</span>`).join('')}</div>`;
  const p3 = () => `<div class="pc"><b>Đáp số:</b>${'<span></span>'.repeat(4)}</div>`;
  const o = (c) => `<span class="oc">${c}</span>`;
  const chon = () => `<div class="chon">Chọn: ${o('A')} ${o('B')} ${o('C')} ${o('D')}</div>`;
  // Ví dụ: k = số dòng 8 mm cho giáo viên giải mẫu (theo bài làm mẫu: ~52 kí tự/dòng toàn khổ, ~35 cạnh hình); k = 0 cho câu Phần I (nháp cột phải)
  const vd = (phan, de, k) => `<div class="mau gian"><div class="mh"><span>Ví dụ · ${phan}</span><span></span></div><div class="de">${de}</div>${k ? `<div class="ln"><b>Lời giải:</b></div>${'<div class="lg"></div>'.repeat(k - 1)}` : ''}</div>`;
  // Cornell: câu Trả bài cột trái, k dòng cột phải (~35 kí tự/dòng)
  const cot = (q, k) => `<div class="co"><div class="q">${q}</div><div class="a gian">${lines(k)}</div></div>`;
  // Kiểm tra nhanh: KTN = { số câu: { de, ops: [...], doc?: true } } chép từ tl-quiz của theory.src.html (không in đáp án);
  // ktn([1, 2]) đặt ngay sau mục lý thuyết tương ứng; mỗi câu một khối .kc tách được khi sang trang.
  const ktnTu = (KTN) => (ds) => `<div class="ktn">${ds.map((c, j) => { const q = KTN[c];
    return `<div class="kc">${j ? '' : '<div class="mh"><span>Kiểm tra nhanh</span><span></span></div>'}<div class="kq"><b>Câu ${c}.</b> ${q.de}</div><div class="tn"><div class="${q.doc ? 'pa pa1' : 'pa'}">${q.ops.map((x, i) => `<div><b>${'ABCD'[i]}.</b> ${x}</div>`).join('')}</div><div class="nhap"></div></div></div>`; }).join('')}</div>`;
  // PhET: [[sim, tên, html dòng ghi]] — QR 22 mm mở thẳng bản tiếng Việt; không có PhET thì truyền url đầy đủ (video thí nghiệm) ở vị trí sim
  const phet = (ds) => ds.map(([sim, ten, ghi]) => { const url = /^https?:/.test(sim) ? sim : `https://phet.colorado.edu/sims/html/${sim}/latest/${sim}_all.html?locale=vi`;
    return `<div class="phq"><div class="qr">${qrOf(url)}</div><div><b>${ten}</b> <span class="hint">· quét mã để mở ${/phet/.test(url) ? 'mô phỏng' : 'video'}</span>${ghi}</div></div>`; }).join('');
  // Thử thách phân tầng: [['★', 'câu', k dòng], …]
  const thuThach = (ds) => ds.map(([s, q, k]) => `<div class="tth"><b>${s}</b><span>${q}</span></div>` + (k ? lines(k) : '')).join('');
  return { box, tl, p1, p2, p3, o, chon, vd, cot, ktnTu, phet, thuThach, wl, lines };
};
