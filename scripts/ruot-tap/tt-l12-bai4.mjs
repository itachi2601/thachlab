// Ruột tập VL12 · Bài 4 (Thực hành: đo nhiệt dung riêng, nhiệt nóng chảy riêng, nhiệt hoá hơi riêng, lesson 5) — bố cục TÓM TẮT
// (thầy chốt 17–18/12/2026, mẫu bài 17 VL12: bai14-tomtat.mjs; quy tắc: skill sach-in-tu-web mục "Bố cục tóm tắt + chữ to").
// Bài THỰC HÀNH: tr.1–3 = mục đích, dụng cụ, cơ sở lí thuyết (Q = Pτ, đồ thị t–τ), các bước tiến hành ba phép đo (tóm tắt),
// bảng số liệu kẻ sẵn để ghi, xử lí số liệu (trung bình, sai số, nguồn sai số có chiều — T7), bẫy; Kiểm tra nhanh ngay sau mục.
// tr.7–9 = câu hỏi thí nghiệm theo đề TN THPT (khung T1–T14, docs/QUY-TAC-THI-NGHIEM-TRONG-BAI.md): mỗi dạng Ví dụ + Tự làm, cuối có bài tổng hợp.
// Nguồn: content/lesson-samples/l12-thuc-hanh-nhiet/theory.src.html (mục, số liệu, câu tl-quiz 2, 4, 5, bẫy, Trả bài, thử thách, clip)
//        + scripts/data/bai-tap-mau/5.json (dạng 1, 2, 6; bỏ dạng 3 trộn kim loại, dạng 4 thả đá vào nước ấm: bài cân bằng nhiệt; dạng 5 phễu bỏ cho vừa 3 trang, đã có ở 2·2).
// Đáp số tính bằng Python 18/12/2026:
//   Tự làm: D1 B · D2 200·240/(0,25·92,3) = 2080,2 → 2,08 · D3 500·210/(0,25·100) = 4200 · D4 trung bình 2,48, Δ = 0,0667, δ = 2,69 % → 2,7
//           · tổng hợp Q = 120 000 J, L₁ = 2,40·10⁶, L₂ = 2,31·10⁶, TB 2,35·10⁶ (chia m′: 8,0·10⁵) → Đ S Đ S.
//   Ví dụ (không in đáp án): D1 B · D2 150·300/(0,3·73) = 2054,8 → 2,05 · D3 L = 400·1150/0,2 = 2,30·10⁶ → 2,30 · D4 TB 4210, Δ = 20, δ = 0,475 % → 0,48.
//   Thử thách: ★ 300·420/(0,5·60) = 4200 · ★★ 252 000/0,75/1000 = 336 s · ★★★ 1 517 500 J → 3035 s ≈ 50,6 phút (hoá hơi 74 %).
//   Lý thuyết: ba lần c 4221/4202/4198 → TB 4207, Δc = 9,3 ≈ 9, δ = 0,22 %.
//   Bài toán mẫu (web mục V, thêm 19/12): m = 0,050 kg, Q = 130 200 J, L = 2,604·10⁶ ≈ 2,60·10⁶ J/kg (lớn hơn 2,26·10⁶ khoảng 15 %).
import { hinhL12b4 as H } from './hinh-l12-bai4.mjs';

export const traTT = 'dụng cụ, Q = Pτ 1·1 · đồ thị t–τ 1·2 · các bước đo 2·1 · đo λ, L theo SGK, phễu (mở rộng) 2·2 · bài toán mẫu L 2·3 · bảng số liệu 3·1 · xử lí, sai số 3·2 · bẫy 3·3 · dạng 1–2 → 7·1 · dạng 3 → 8·1 · dạng 4 → 8·2 · tổng hợp → 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, lines, wl } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const f = (w = 18) => `<span class="fill" style="min-width:${w}mm"></span>`;
  const ck = '<span class="ck"></span>';
  const u = (s) => m(`\\ \\mathrm{${s}}`);
  const P = m('P'), tau = m('\\tau'), c = m('c'), lam = m('\\lambda'), L = m('L'), dt = m('\\Delta t');
  const cdv = u('J/(kg\\cdot K)');

  // Bảng ghi số liệu tay (kẻ sẵn, dòng cao ≥ 8 mm để viết số)
  const bang = (cols, rows, h = 8.5) => `<table class="bsl"><tr>${cols.map((x, i) => `<th${i === 0 ? ' style="width:13mm"' : ''}>${x}</th>`).join('')}</tr>${rows.map((r) => `<tr><td style="height:${h}mm"><b>${r}</b></td>${cols.slice(1).map(() => '<td></td>').join('')}</tr>`).join('')}</table>`;
  const bslCss = '<style>.bsl th{text-align:center;padding:.5mm .8mm;font-size:var(--fs-sm);line-height:1.25;vertical-align:middle}.bsl td{padding:.3mm .8mm;font-size:var(--fs-body);text-align:center}.bsl th,.bsl td{border:.2mm solid var(--grid)}.bsl{border-collapse:collapse;width:100%;margin:.6mm 0}</style>';

  // Kiểm tra nhanh: chép tl-quiz câu 2, 4, 5 của theory.src.html, đánh số lại 1–3 (câu 1 về Q = Pτ, câu 3 về giả thuyết c phụ thuộc m bỏ cho vừa trang); đúng thứ tự phương án, không in đáp án
  const ktn = ktnTu({
    1: { de: `Đồ thị ${m('t')} theo ${tau} của chất đang đun có hai đoạn nằm ngang. Đoạn ngang thứ hai (nhiệt độ cao hơn) ứng với quá trình nào?`, ops: ['Nóng chảy, vì nhiệt độ không đổi.', 'Nóng chảy lần hai, ở nhiệt độ cao hơn.', 'Hoá hơi (sôi), ở nhiệt độ cao hơn.'], doc: true },
    2: { de: 'Về phương án phễu hai giai đoạn, phát biểu nào sau đây <b>sai</b>?', ops: ['Ở giai đoạn 1, nước đá tan do nhận nhiệt từ môi trường.', `Phần đá tan do nhiệt từ dây điện trở là ${m('m_2-m_1')}.`, 'Ở giai đoạn 2, đá chỉ tan do nhiệt từ dây điện trở.', `Phương án coi phần tan do môi trường trong hai khoảng ${tau} như nhau.`], doc: true },
    3: { de: `Một học sinh tính ${m('c=\\dfrac{500\\times120}{500\\times40}')} (đơn vị W, s, g, K) và được ${m('3{,}0')}${cdv}. Lỗi ở đâu?`, ops: ['Ở thời gian: phải đổi 120 s thành 2 phút.', 'Ở nhiệt độ: phải đổi 40 K thành 313 K.', 'Ở khối lượng: phải đổi 500 g thành 0,500 kg.', `Không có lỗi, ${m('3{,}0')}${cdv} là kết quả đúng.`], doc: true },
  });

  // Clip thí nghiệm dựng lại của bài (không có PhET cho bài này): QR mở thẳng clip
  const CLIP = (s) => `https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l12-thuchanh-${s}.mp4`;

  return `${bslCss}
<!-- TRANG 1: mục tiêu, dự đoán, dụng cụ + Q = Pτ, đồ thị t–τ -->
<section class="page">
${head('BÀI 4 · THỰC HÀNH: ĐO NHIỆT DUNG RIÊNG, NHIỆT NÓNG CHẢY RIÊNG, NHIỆT HOÁ HƠI RIÊNG', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0">${ck}Nêu được đại lượng cần đo và dụng cụ; đọc đồ thị nhiệt độ theo thời gian</div>
<div style="margin:.3mm 0">${ck}Tính được ${c}, ${lam}, ${L} từ số đo; tính giá trị trung bình và sai số</div>
<div style="margin:.3mm 0">${ck}Chỉ ra nguồn sai số và kết quả bị lệch về phía lớn hơn hay nhỏ hơn</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div>
<p style="margin:0 0 1mm">Đun một cốc nước đá, khuấy đều. Trong lúc <b>đá còn đang tan</b>, nhiệt kế chỉ thế nào?</p>
<div style="display:grid;grid-template-columns:1fr 1fr;column-gap:3mm"><div class="opt"><span class="b">A</span><span>Tăng đều, như khi đun nước lỏng</span></div>
<div class="opt"><span class="b">B</span><span>Đứng yên cho tới khi đá tan hết</span></div>
<div class="opt"><span class="b">C</span><span>Giảm dần, vì đá hút bớt nhiệt</span></div>
<div class="opt"><span class="b">D</span><span>Tăng nhanh lúc đầu rồi chậm dần</span></div></div>
<div class="ln"><b>Dự đoán:</b></div></div>
<h3><i>3</i>Mục đích, dụng cụ, nhiệt lượng bếp truyền</h3>${tag('1·1')}
<div class="tt-ly">
<ul style="margin-top:0"><li>Đo ${c} của nước, ${lam} của nước đá, ${L} của nước. Không dụng cụ nào đọc thẳng nhiệt lượng: đo ${P}, ${tau}, ${m('m')}, ${m('t')} rồi suy ra.</li></ul>
<ul><li><b>Oát kế</b>: ${P} (W), ${tau} (s) · <b>cân</b>: ${m('m')} (kg) · <b>nhiệt kế</b> 0,1 °C: ${m('t')} · bình xốp có nắp, que khuấy: giữ nhiệt, nhiệt độ đồng nhất.</li></ul>
<ul><li>Nhiệt lượng bếp truyền: <b>${m('Q=P\\tau')}</b> (${P} không đổi, bỏ qua mất nhiệt).</li></ul>
</div>
<h3><i>4</i>Cơ sở lí thuyết: đọc đồ thị nhiệt độ theo thời gian</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div>
<ul style="margin-top:0"><li><b>Đoạn nghiêng:</b> đang đổi nhiệt độ, cho ${c}.</li></ul>
<ul><li><b>Đoạn ngang:</b> đang chuyển thể, cho ${lam} (thấp, nóng chảy) hoặc ${L} (cao, sôi); nhiệt vẫn vào, dùng phá liên kết nên nhiệt độ không tăng.</li></ul>
</div>${H.doThi('Đun đá liên tục tới khi sôi: ba đoạn (1)–(3).')}</div>
<div class="fx"><div class="ten">Ba hệ thức đo</div><div class="fxl">${m('\\begin{aligned}c&=\\dfrac{P\\,\\Delta\\tau}{m\\,\\Delta t}=\\dfrac{P}{mk},\\quad k=\\dfrac{\\Delta t}{\\Delta\\tau}\\\\[.3em]\\lambda&=\\dfrac{P\\tau_1}{m}\\qquad L=\\dfrac{P\\tau_2}{m}\\end{aligned}')}</div>
<div class="fxg">${m('k')}: độ dốc đoạn nghiêng (K/s) · ${m('\\tau_1,\\ \\tau_2')}: thời gian của đoạn ngang thứ nhất, thứ hai</div></div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: các bước tiến hành ba phép đo -->
<section class="page">
${head('CÁC BƯỚC TIẾN HÀNH')}
<h3><i>1</i>Đo nhiệt dung riêng của nước</h3>${tag('2·1')}
<div class="tt-ly">
<ul style="margin-top:0"><li><b>(1)</b> Cân ${m('m')} nước vào bình xốp, đọc ${m('t_1')}; dây điện trở ngập nước rồi mới bật nguồn.</li></ul>
<ul><li><b>(2)</b> Bật nguồn, bấm giờ cùng lúc, khuấy đều; ghi ${P} và ${m('t')} mỗi 100 s tới 300 s. Coi rằng toàn bộ ${m('P\\tau')} làm nóng nước.</li></ul>
<ul><li><b>(3)</b> Lặp lại, đổi ${m('m')}: ba lần (0,2; 0,3; 0,4 kg) cho ${c} chênh dưới 1 %, nên ${c} không phụ thuộc ${m('m')}.</li></ul>
</div>
<h3><i>2</i>Đo nhiệt nóng chảy riêng, nhiệt hoá hơi riêng</h3>${tag('2·2')}
<div class="tt-ly">
<ul style="margin-top:0"><li><b>Cách SGK, đo ${lam}:</b> đá với ít nước lạnh, đun và đọc ${m('t')} mỗi 2 phút; kẻ hai đường thẳng sát các điểm (đoạn gần ngang, đoạn dốc), lấy giao điểm M: ${m('\\lambda=\\dfrac{P\\tau_M}{m}')}.</li></ul>
<ul><li><b>Phễu nước đá</b> (mở rộng, ngoài SGK; dây điện trở vùi trong đá, cốc hứng trên cân). <b>Giai đoạn 1</b> (chưa cấp điện, thời gian ${tau}): đá tan do môi trường, hứng ${m('m_1')}.</li></ul>
<ul><li><b>Giai đoạn 2</b> (cấp điện ${m('U')}, ${m('I')}, cùng ${tau}): tan do dây và môi trường, hứng ${m('m_2')}.</li></ul>
<ul><li>Coi rằng phần tan do môi trường ở hai giai đoạn như nhau: ${m('\\lambda=\\dfrac{UI\\tau}{m_2-m_1}')}.</li></ul>
<ul><li><b>Đo ${L}:</b> ấm nước <b>đang sôi</b> trên cân: khối lượng ${m('m_0')}, đun thêm ${tau}, còn ${m('m\\prime')}: ${m('L=\\dfrac{P\\tau}{m_0-m\\prime}')} (chỉ phần đã hoá hơi). Cách SGK: vẽ ${m('m')} theo ${tau} (đường thẳng đi xuống), chọn hai điểm P, Q: ${m('L=\\dfrac{P(\\tau_Q-\\tau_P)}{m_P-m_Q}')}.</li></ul>
</div>
${ktn([2])}
<h3><i>3</i>Bài toán mẫu: nhiệt hoá hơi riêng của nước</h3>${tag('2·3')}
<div class="tt-ly">
<p style="margin:0 0 1mm">Đun ${nw(m('0{,}150')+' kg')} nước đã sôi ở 100 °C bằng bếp có oát kế chỉ ${nw(m('420')+' W')}. Sau ${nw(m('310')+' s')} nước còn lại ${nw(m('0{,}100')+' kg')}. Tính nhiệt lượng bếp truyền, nhiệt hoá hơi riêng của nước và so với ${nw(m('2{,}26\\cdot10^6')+' J/kg')}.</p>
<p style="margin:0"><b>Lời giải:</b></p>
<ul style="margin-top:0"><li>Khối lượng đã hoá hơi: ${m('m=0{,}150-0{,}100=0{,}050')} kg (không dùng ${m('m_0')} hay ${m('m\\prime')}).</li>
<li>${m('Q=P\\tau=420\\cdot310=130\\,200')} J; ${m('L=\\dfrac{Q}{m}=\\dfrac{130\\,200}{0{,}050}\\approx2{,}60\\cdot10^6')} J/kg.</li>
<li>Lớn hơn tra bảng khoảng 15 %: nhiệt mất ra không khí và thành bình, nước nhận ít hơn ${m('P\\tau')}.</li></ul>
</div>
${foot(2)}</section>

<!-- TRANG 3: bảng số liệu, xử lí, sai số, bẫy -->
<section class="page">
${head('BẢNG SỐ LIỆU · XỬ LÍ SỐ LIỆU')}
<h3><i>1</i>Bảng số liệu đo nhiệt dung riêng của nhóm</h3>${tag('3·1')}
<div>${nw(`${m('m=')} ${f(14)} kg`)} &nbsp; ${nw(`${P} = ${f(14)} W`)} &nbsp; ${nw(`${m('t_1=')} ${f(14)} °C`)}</div>
${bang([`${tau} (s)`, `${m('t_2')} lần 1 (°C)`, `${m('t_2')} lần 2 (°C)`, `${m('\\bar t_2')} (°C)`, `${dt} (K)`, `${c} (J/(kg·K))`], ['100', '200', '300'])}
<h3><i>2</i>Xử lí số liệu: giá trị trung bình, sai số</h3>${tag('3·2')}
<div class="fx"><div class="ten">Đo ${m('n')} lần (bỏ qua sai số dụng cụ)</div><div class="fxl">${m('\\bar A=\\dfrac{A_1+\\dots+A_n}{n}\\quad\\Delta A=\\dfrac{|A_1-\\bar A|+\\dots+|A_n-\\bar A|}{n}')}</div><div class="fxl">${m('A=\\bar A\\pm\\Delta A\\qquad\\delta A=\\dfrac{\\Delta A}{\\bar A}\\cdot100\\,\\%')}</div></div>
<div class="vd"><b>Ví dụ:</b> ba lần đo ${c} được 4221; 4202; 4198${cdv}: ${m('\\bar c=4207')}; độ lệch 14; 5; 9 nên ${m('\\Delta c\\approx9')}${cdv}; ${m('c=(4207\\pm9)')}${cdv}, ${m('\\delta c\\approx0{,}2\\,\\%')}.</div>
<div class="tt-ly">
<ul><li><b>Mất nhiệt</b> (bình, môi trường) → ${c}, ${lam}, ${L} <b>lớn hơn</b> thật; giảm: bình có nắp, khuấy, không đun quá nóng.</li></ul>
<ul><li>Nhiệt kế chạm dây → ${c} <b>nhỏ hơn</b> thật · nước sôi bắn ra → ${L} <b>nhỏ hơn</b> thật.</li></ul>
</div>
<h3><i>3</i>Hai cái bẫy hay sập</h3>${tag('3·3')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Nhiệt kế đứng yên là hết truyền nhiệt”.</b> Sai: ở đoạn ngang nhiệt vẫn vào để chuyển thể.</span></div>
<div class="trap"><span><b>Hai cách tính ${c} lệch nhau là “một cách sai”.</b> Một mốc lẻ lệch: đọc sai; mọi mốc lệch cùng phía: mất nhiệt.</span></div></div>
${ktn([3])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Dụng cụ của phép đo nhiệt dung riêng, mỗi dụng cụ đo gì?', 4)}
${cot(`<b>2.</b> Đồ thị ${m('t')} theo ${tau}: đoạn nghiêng, đoạn ngang cho đại lượng nào? Công thức?`, 4)}
${cot('<b>3.</b> Phễu nước đá: vì sao cần giai đoạn chưa cấp điện? Tính λ thế nào?', 4)}
${cot('<b>4.</b> Đo nhiệt hoá hơi riêng: chia nhiệt lượng cho khối lượng nào?', 3)}
${cot('<b>5.</b> Ba nguồn sai số, mỗi nguồn làm kết quả lệch về phía nào?', 4)}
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
<div class="hint">Lấy ${m('c_{\\mathrm{nc}}=4200')}${cdv} (nước), ${m('c_{\\mathrm{d}}=2100')}${cdv} (nước đá), ${m('\\lambda=3{,}34\\cdot10^{5}\\ \\mathrm{J/kg}')}, ${m('L=2{,}26\\cdot10^{6}\\ \\mathrm{J/kg}')}.</div>
${thuThach([
  ['★', `Đun ${m('0{,}500\\ \\mathrm{kg}')} nước bằng bếp ${m('300\\ \\mathrm W')}, sau ${m('420\\ \\mathrm s')} nhiệt độ tăng từ 25 °C lên 85 °C. Bỏ qua mất nhiệt: ${nw(`${c} = ${f(26)}`)}`, 0],
  ['★★', `Ấm đun ${m('0{,}800\\ \\mathrm{kg}')} nước từ 25 °C bằng bếp ${m('1000\\ \\mathrm W')}, hiệu suất 75 %. Sau bao lâu nước sôi (100 °C)?`, 3],
  ['★★★', `Đun ${m('0{,}500\\ \\mathrm{kg}')} nước đá ở −10 °C bằng bếp ${m('500\\ \\mathrm W')} tới khi toàn bộ thành hơi ở 100 °C, bỏ qua mất nhiệt. Tính tổng thời gian. Giai đoạn nào tốn nhiều nhiệt nhất?`, 5],
])}
<h3><i>3</i>Clip thí nghiệm dựng lại</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
  [CLIP('01-20261121'), 'Đun nước, ba khối lượng', wl('Thấy:', 2)],
  [CLIP('03-20261126'), 'Phễu nước đá, hai giai đoạn', wl('Thấy:', 2)],
])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: câu hỏi thí nghiệm theo cấu trúc đề TN THPT (khung T1–T14); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Chọn phương án, đại lượng cần đo ★</h3>${tag('7·1')}
${vd('Phần I', `Một nhóm học sinh muốn kiểm tra giả thuyết: nhiệt dung riêng của nước phụ thuộc vào khối lượng nước. Phương án thí nghiệm nào sau đây phù hợp?`
  + p1([`Giữ nguyên khối lượng nước, đổi công suất bếp, đo ${dt} rồi tính ${c} mỗi lần.`,
        `Đổi khối lượng nước, giữ nguyên ${P} và ${tau}, đo ${dt} rồi tính ${c} mỗi lần.`,
        `Đổi cùng lúc khối lượng nước và công suất bếp, đo ${dt} rồi tính ${c} mỗi lần.`,
        `Đổi khối lượng nước, chỉ đo nhiệt độ cuối, không cần đo nhiệt độ đầu.`], true), 0)}
${tl('Phần I', `Để đo nhiệt hoá hơi riêng của nước bằng cách đun nước đang sôi đặt trên cân, cần đo những đại lượng nào?`
  + p1([`${P}, ${tau}, nhiệt độ đầu và nhiệt độ cuối của nước.`,
        `${P}, ${tau}, khối lượng nước lúc đầu và khối lượng nước còn lại.`,
        `Khối lượng nước lúc đầu và nhiệt độ sôi.`,
        `${m('U')}, ${m('I')} và nhiệt độ sôi của nước.`], true), chon())}
<h3><i>2</i>Dạng 2 · Tính nhiệt dung riêng từ số liệu ★</h3>${tag('7·2')}
${vd('Phần III', `Đun ${m('0{,}300\\ \\mathrm{kg}')} dầu ăn bằng bếp ${m('150\\ \\mathrm W')} trong ${m('300\\ \\mathrm s')}, nhiệt độ tăng từ 25,0 °C lên 98,0 °C. Bỏ qua mất nhiệt. Nhiệt dung riêng của dầu là bao nhiêu ${m('\\mathrm{kJ/(kg\\cdot K)}')}? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, 2)}
${tl('Phần III', `Đun ${m('0{,}250\\ \\mathrm{kg}')} dầu ăn bằng bếp ${m('200\\ \\mathrm W')} trong ${m('240\\ \\mathrm s')}, nhiệt độ tăng từ 20,0 °C lên 112,3 °C. Bỏ qua mất nhiệt. Nhiệt dung riêng của dầu là bao nhiêu ${m('\\mathrm{kJ/(kg\\cdot K)}')}? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(2) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>1</i>Dạng 3 · Đọc đồ thị nhiệt độ theo thời gian ★★</h3>${tag('8·1')}
<div class="fig-side" style="grid-template-columns:1fr 46mm">${vd('Phần III', `Đun ${m('0{,}200\\ \\mathrm{kg}')} nước đá đang tan (từ 0 °C) bằng bếp ${m('P=400\\ \\mathrm W')} không đổi, khuấy đều; đồ thị dừng khi nước vừa hoá hơi hết; các mốc gãy ở ${m('170')}, ${m('385')}, ${m('1535\\ \\mathrm s')}. Coi nhiệt bếp truyền hết cho chất. Nhiệt hoá hơi riêng của nước là ${m('x\\cdot10^{6}\\ \\mathrm{J/kg}')}. Tìm ${m('x')} <i>(làm tròn kết quả đến chữ số hàng phần trăm)</i>.`, 4)}${H.doThi('Đồ thị của đề; mốc gãy trên trục τ.', ['170', '385', '1535'])}</div>
${tl('Phần III', `Đun ${m('0{,}250\\ \\mathrm{kg}')} nước đá đang tan (từ 0 °C) bằng bếp ${m('500\\ \\mathrm W')}, coi nhiệt bếp truyền hết cho chất. Đoạn ngang thứ nhất kết thúc ở ${m('\\tau=170\\ \\mathrm s')}; đoạn nghiêng (0 °C lên 100 °C) kết thúc ở ${m('380\\ \\mathrm s')}; đoạn ngang thứ hai kết thúc ở ${m('1510\\ \\mathrm s')}. Nhiệt dung riêng của nước tính theo đoạn nghiêng là bao nhiêu J/(kg·K)?`, lines(3) + p3())}
<h3><i>2</i>Dạng 4 · Giá trị trung bình và sai số ★★</h3>${tag('8·2')}
${vd('Phần III', `Ba lần đo nhiệt dung riêng của nước được 4240; 4180; 4210${cdv}. Sai số tuyệt đối lấy bằng trung bình các độ lệch ${m('|c_i-\\bar c|')} (bỏ qua sai số dụng cụ). Sai số tỉ đối là bao nhiêu phần trăm <i>(làm tròn đến hàng phần trăm)</i>?`, 3)}
${tl('Phần III', `Ba lần đo nhiệt hoá hơi riêng của nước được ${m('2{,}46')}; ${m('2{,}58')}; ${m('2{,}40')} (đơn vị ${m('10^{6}\\ \\mathrm{J/kg}')}). Sai số tuyệt đối lấy bằng trung bình các độ lệch ${m('|L_i-\\bar L|')} (bỏ qua sai số dụng cụ). Sai số tỉ đối là bao nhiêu phần trăm <i>(làm tròn đến hàng phần mười)</i>?`, lines(3) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>1</i>Bài tổng hợp: đo nhiệt hoá hơi riêng</h3>${tag('9·1')}
${tl('Phần II · gộp dạng 1–4', `Đặt ấm nước đang sôi (100 °C) lên cân, bếp có oát kế chỉ ${m('P=400\\ \\mathrm W')}. Lần 1: sau ${m('300\\ \\mathrm s')}, khối lượng nước giảm từ ${m('0{,}200\\ \\mathrm{kg}')} còn ${m('0{,}150\\ \\mathrm{kg}')}. Lần 2: sau ${m('300\\ \\mathrm s')}, giảm từ ${m('0{,}150\\ \\mathrm{kg}')} còn ${m('0{,}098\\ \\mathrm{kg}')}.`
  + p2([`Ở lần 1, khối lượng nước đã hoá hơi là ${m('0{,}050\\ \\mathrm{kg}')}.`,
        `Ở lần 1, nhiệt hoá hơi riêng tính ra là ${m('8{,}0\\cdot10^{5}\\ \\mathrm{J/kg}')}.`,
        `Giá trị trung bình của hai lần đo xấp xỉ ${m('2{,}35\\cdot10^{6}\\ \\mathrm{J/kg}')}.`,
        `Nhiệt toả ra không khí làm kết quả đo được nhỏ hơn giá trị thật.`]), lines(3))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web: quét mã ở trang cuối):</b> D1: B &nbsp;|&nbsp; D2: 2,08 &nbsp;|&nbsp; D3: 4200 &nbsp;|&nbsp; D4: 2,7 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
