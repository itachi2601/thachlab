// Ruột tập bố cục TÓM TẮT · VL10 Bài 31 · Động học của chuyển động tròn đều (lesson 76) — theo brief scripts/ruot-tap/BRIEF-tom-tat.md (18/12/2026),
// mẫu bai14-tomtat.mjs (bài 17 VL12). Nội dung lấy từ content/lesson-samples/l10-chuyen-dong-tron-deu/theory.src.html (bản khớp SGK KNTT 17/12)
// + scripts/data/bai-tap-mau/76.json (5 dạng). Bài không có PhET → QR trỏ hai clip thí nghiệm dựng lại của bài (đĩa xoay lò vi sóng, giọt nước); clip tn-l10-trondeu-01 đã gỡ khỏi web.
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026:
//   D1 θ = 100/50 = 2,0 rad (A) · D2 T = 0,25 s, ω = 8π, θ(0,10 s) = 0,8π rad = 144° · D3 ω = 40π, θ(10 ms) = 0,4π rad = 72°
//   D4 ω = 6π ≈ 18,85 rad/s, v(0,30 m) ≈ 5,65 → 5,7 m/s · D5 n₂ = 3000·0,25/0,30 = 2500 vòng/phút
//   Tổng hợp (bánh 60 cm, 120 vòng/phút): T = 0,5 s Đ · v ≈ 3,77 m/s (7,5 là lấy r = d) S · v tại điểm thấp nhất nằm ngang Đ · bánh 40 cm: 120·0,6/0,4 = 180 vòng/phút Đ
//   Ví dụ (không in đáp án): D1 θ = 4,0 rad · D2 ω = π/12 ≈ 0,26 rad/s · D3 43,2° (C) · D4 ω = 1,5π ≈ 4,71; v_M ≈ 0,707; v_M/v_N = 3 · D5 r₂ = 0,60 m
import { hinhL10b31 as H } from './hinh-l10-bai31.mjs';

const KTN = (m) => ({
  1: { de: `Một vật đi được cung dài ${m('3{,}14\\ \\mathrm m')} trên đường tròn bán kính ${m('2\\ \\mathrm m')}. Độ dịch chuyển góc của vật là`, ops: [m('6{,}28\\ \\mathrm{rad}'), m('0{,}64\\ \\mathrm{rad}'), m('1{,}57\\ \\mathrm{rad}'), m('3{,}14\\ \\mathrm{rad}')] },
  2: { de: 'Kim phút của đồng hồ có tốc độ góc bằng', ops: [m('\\dfrac{\\pi}{1800}\\ \\mathrm{rad/s}'), m('\\dfrac{\\pi}{30}\\ \\mathrm{rad/s}'), m('\\dfrac{\\pi}{21\\,600}\\ \\mathrm{rad/s}'), m('120\\pi\\ \\mathrm{rad/s}')] },
  3: { de: 'Nhìn từ bên cạnh, bánh xe đạp quay ngược chiều kim đồng hồ. Giọt nước văng ra từ điểm thấp nhất của vành bánh, ngay lúc rời bánh, bay theo hướng nào? (Bỏ qua trọng lực, chỉ xét hướng vận tốc lúc vừa rời.)', ops: ['Thẳng xuống, ra xa tâm bánh.', 'Nằm ngang, sang trái.', 'Cong theo vành bánh một đoạn rồi mới bay thẳng.', 'Nằm ngang, sang phải.'], doc: true },
  4: { de: `Ô tô chạy vòng xuyến với tốc độ không đổi ${m('10\\ \\mathrm{m/s}')}. Sau một phần tư vòng, so với lúc đầu`, ops: [`vận tốc không đổi, vì tốc độ vẫn là ${m('10\\ \\mathrm{m/s}')}.`, `vận tốc đổi, vì hướng đã quay ${m('90^\\circ')}.`, 'vận tốc đổi, vì tốc độ giảm khi xe đổi hướng.', `vận tốc đổi hướng ${m('45^\\circ')}, vì mới đi được một phần tư vòng.`], doc: true },
  5: { de: `Cánh quạt trần quay đều. Điểm A ở đầu cánh cách trục ${m('60\\ \\mathrm{cm}')}, điểm B cách trục ${m('20\\ \\mathrm{cm}')}. So sánh nào đúng?`, ops: [m('\\omega_A=\\omega_B;\\ v_A=3v_B'), m('v_A=v_B;\\ \\omega_A=3\\omega_B'), m('\\omega_A=3\\omega_B;\\ v_A=3v_B'), m('\\omega_A=\\omega_B;\\ v_A=v_B')] },
  6: { de: `Lồng vắt của một máy giặt quay ${m('1500')} vòng/phút. Tốc độ góc của lồng là`, ops: [m('25\\ \\mathrm{rad/s}'), m('9425\\ \\mathrm{rad/s}'), m('157\\ \\mathrm{rad/s}'), m('0{,}25\\ \\mathrm{rad/s}')] },
  7: { de: `Bánh xe đạp đường kính ${m('60\\ \\mathrm{cm}')} quay đều 120 vòng/phút. Một xe đạp bánh nhỏ đường kính ${m('30\\ \\mathrm{cm}')}. Muốn điểm trên vành bánh nhỏ có đúng tốc độ như điểm trên vành bánh lớn, bánh nhỏ phải quay`, ops: ['60 vòng/phút.', '120 vòng/phút.', '480 vòng/phút.', '240 vòng/phút.'] },
});

export const traTT = 'radian 1·1 · ω, T, f 2·1 · v = ωr 2·2 · vectơ vận tốc 3·1 · bẫy 3·2 · dạng 1–2 → 7·1–7·2 · dạng 3–4 → 8·1–8·2 · dạng 5, tổng hợp → 9·1–9·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, box, lines, wl } = T;
  const ktn = ktnTu(KTN(m));
  const w = m('\\omega'), vv = m('\\vec v');
  const u = (s) => `<span class="nw">${m(s)}</span>`;
  const vph = 'vòng/phút';
  const vp = (so) => `<span class="nw">${so} ${vph}</span>`;   // số + vòng/phút không gãy dòng
  const clip = (s) => `https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-trondeu-${s}.mp4`;

  return `
<!-- TRANG 1: mục tiêu, dự đoán, chuyển động tròn đều và radian -->
<section class="page">
${head('BÀI 31 · ĐỘNG HỌC CỦA CHUYỂN ĐỘNG TRÒN ĐỀU', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Đo góc bằng <b>radian</b>; tính <b>độ dịch chuyển góc</b> từ cung và bán kính</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính <b>tốc độ góc</b> ${w}, <b>chu kì</b> ${m('T')}, <b>tần số</b> ${m('f')}; đổi ${vph} sang rad/s</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính <b>tốc độ</b> của một điểm trên vật quay; vẽ đúng <b>vectơ vận tốc</b></div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Cả hàng nắm tay, luôn thẳng, xoay quanh người trụ O. So người thứ hai (gần O) với người ngoài cùng, nhận xét nào đúng?</p>
<div class="opt"><span class="b">A</span><span>Hai người như nhau về mọi mặt, vì nắm tay nhau</span></div>
<div class="opt"><span class="b">B</span><span>Cùng quay hết một vòng trong cùng thời gian, nhưng người ngoài chạy nhanh hơn</span></div>
<div class="opt"><span class="b">C</span><span>Người ngoài cùng quay hết một vòng mất ít thời gian hơn</span></div>
<div class="opt"><span class="b">D</span><span>Người gần tâm chạy nhanh hơn, vì ở gần trục quay</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.hangXoay()}</div>
<h3><i>3</i>Chuyển động tròn đều và radian</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li><b>Chuyển động tròn đều:</b> quỹ đạo là đường tròn, tốc độ không đổi.</li>
<li>Vị trí của vật cho bằng cung ${m('s')} tính từ điểm mốc, hoặc bằng <b>độ dịch chuyển góc</b> ${m('\\theta')}: góc ở tâm mà bán kính quét được.</li>
<li><b>1 rad</b> là góc ở tâm chắn cung dài bằng bán kính, ${m('1\\ \\mathrm{rad}\\approx57{,}3^\\circ')}.</li>
<li><b>Thí nghiệm:</b> cắt sợi chỉ dài bằng bán kính nắp nồi, quấn sát vành từ A tới B rồi đo góc AOB. Nắp to hay nhỏ đều được khoảng ${m('57^\\circ')}: 1 rad không phụ thuộc cỡ đường tròn. Cả vòng dài ${m('2\\pi r')} ứng với ${m('2\\pi')} rad.</li>
</ul></div>${H.radian('Sợi chỉ AB dài bằng bán kính: góc AOB là 1 rad.')}</div>
<div class="fx"><div class="ten">Độ dịch chuyển góc</div>
<div style="display:flex;gap:6mm;align-items:center">${m('\\theta=\\dfrac{s}{r}')}<span>${m('180^\\circ=\\pi\\ \\mathrm{rad}')}; &nbsp;một vòng ${m('=360^\\circ=2\\pi\\ \\mathrm{rad}')}</span></div>
<ul class="dn"><li><span class="ky">${m('\\theta')}</span><span>độ dịch chuyển góc (rad)</span></li><li><span class="ky">${m('s')}</span><span>độ dài cung đã đi (m)</span></li><li><span class="ky">${m('r')}</span><span>bán kính quỹ đạo (m)</span></li></ul></div>
<table class="gon"><tr><th>Độ</th><td>${m('30^\\circ')}</td><td>${m('45^\\circ')}</td><td>${m('60^\\circ')}</td><td>${m('90^\\circ')}</td><td>${m('180^\\circ')}</td><td>${m('360^\\circ')}</td></tr>
<tr><th>rad</th><td>${m('\\dfrac{\\pi}{6}')}</td><td>${m('\\dfrac{\\pi}{4}')}</td><td>${m('\\dfrac{\\pi}{3}')}</td><td>${m('\\dfrac{\\pi}{2}')}</td><td>${m('\\pi')}</td><td>${m('2\\pi')}</td></tr></table>
<div class="vd"><b>Đổi:</b> độ sang rad nhân ${m('\\dfrac{\\pi}{180}')}; rad sang độ nhân ${m('\\dfrac{180}{\\pi}')}.</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: tốc độ góc, chu kì, tần số; v = ωr -->
<section class="page">
${head('TỐC ĐỘ GÓC · CHU KÌ · TẦN SỐ · TỐC ĐỘ')}
<h3><i>1</i>Tốc độ góc, chu kì, tần số</h3>${tag('2·1')}
<div class="tt-ly">
<ul style="margin-top:0">
<li><b>Tốc độ góc</b> ${w}: góc bán kính quét được trong mỗi giây. Chuyển động tròn đều thì ${w} không đổi.</li>
<li><b>Chu kì</b> ${m('T')}: thời gian đi hết một vòng. <b>Tần số</b> ${m('f')}: số vòng đi được trong một giây.</li>
</ul>
<div class="fx"><div class="ten">Tốc độ góc, chu kì, tần số</div><div class="fxl">${m('\\begin{aligned}\\omega&=\\dfrac{\\Delta\\theta}{\\Delta t}\\qquad T=\\dfrac{\\Delta t}{n}\\qquad f=\\dfrac{1}{T}=\\dfrac{n}{\\Delta t}\\\\[.3em]\\omega&=\\dfrac{2\\pi}{T}=2\\pi f\\end{aligned}')}</div>
<ul class="dn"><li><span class="ky">${w}</span><span>tốc độ góc (rad/s)</span></li><li><span class="ky">${m('\\Delta\\theta')}</span><span>góc quét được (rad) trong thời gian ${m('\\Delta t')} (s)</span></li><li><span class="ky">${m('n')}</span><span>số vòng quay được trong ${m('\\Delta t')}</span></li><li><span class="ky">${m('T')}</span><span>chu kì (s); ${m('f')}: tần số (Hz)</span></li></ul></div>
<div class="vd"><b>Ví dụ:</b> kim giây quay một vòng hết ${u('60\\ \\mathrm s')} nên ${m('\\omega=\\dfrac{2\\pi}{60}=\\dfrac{\\pi}{30}\\ \\mathrm{rad/s}')}. Trái Đất tự quay một vòng hết ${u('24\\ \\mathrm h=86\\,400\\ \\mathrm s')} nên ${m('\\omega\\approx7{,}27\\cdot10^{-5}\\ \\mathrm{rad/s}')}.</div>
</div>
${ktn([2])}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li><b>Thí nghiệm đo:</b> dán mẩu băng dính lên mép đĩa xoay lò vi sóng, bấm giờ đĩa quay 3 vòng, làm 5 lần (số liệu minh hoạ): 30,2 · 29,8 · 30,1 · 30,4 · 29,9 s.</li>
<li>Trung bình ${u('30{,}08\\ \\mathrm s')} nên ${m('T=\\dfrac{30{,}08}{3}\\approx10{,}0\\ \\mathrm s')}; ${m('f\\approx0{,}100\\ \\mathrm{Hz}')}; ${m('\\omega=\\dfrac{2\\pi}{T}\\approx0{,}627\\ \\mathrm{rad/s}')}.</li>
<li>Tính ${w} không cần bán kính: mọi điểm trên đĩa có cùng ${w}. Đo nhiều vòng rồi chia để giảm sai số do bấm đồng hồ bằng tay.</li>
</ul></div>${H.diaLoVi()}</div>
<h3><i>2</i>Tốc độ và tốc độ góc</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li><b>Tốc độ</b> (tốc độ dài) ${m('v=\\dfrac{\\Delta s}{\\Delta t}')} không đổi trong chuyển động tròn đều. Cung ${m('\\Delta s=\\Delta\\theta\\cdot r')}, chia cho ${m('\\Delta t')} được ${m('v=\\omega r')}.</li>
<li>Mọi điểm trên cùng một vật quay có chung ${w}, ${m('T')}, ${m('f')}; điểm xa tâm hơn có tốc độ lớn hơn.</li>
<li><b>Hàng người:</b> người ngoài cùng cách tâm ${u('6\\ \\mathrm m')}, cả hàng quay một vòng hết ${u('5\\ \\mathrm s')}: ${m('v=\\dfrac{2\\pi\\cdot6}{5}\\approx7{,}5\\ \\mathrm{m/s}')} (khoảng ${u('27\\ \\mathrm{km/h}')}). Người cách tâm ${u('2\\ \\mathrm m')} chỉ có ${m('v\\approx2{,}5\\ \\mathrm{m/s}')}, bằng ${m('\\tfrac13')}.</li>
</ul></div>${H.haiDiem('Hai điểm cùng quay một góc trong cùng thời gian; điểm ngoài đi cung dài hơn.')}</div>
<div class="fx"><div class="ten">Tốc độ và tốc độ góc</div>${m('v=\\omega r=\\dfrac{2\\pi r}{T}=2\\pi f r')}
<ul class="dn"><li><span class="ky">${m('v')}</span><span>tốc độ (dài) của điểm (m/s)</span></li><li><span class="ky">${m('r')}</span><span>khoảng cách từ điểm tới tâm quay (m)</span></li></ul></div>
${foot(2)}</section>

<!-- TRANG 3: vectơ vận tốc, bẫy -->
<section class="page">
${head('VECTƠ VẬN TỐC · LỖI THƯỜNG GẶP')}
<h3><i>1</i>Vectơ vận tốc: luôn tiếp tuyến</h3>${tag('3·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li><b>Phương:</b> tiếp tuyến với đường tròn, vuông góc với bán kính tại điểm đó.</li>
<li><b>Chiều:</b> theo chiều chuyển động. <b>Độ lớn:</b> bằng tốc độ ${m('v')}, không đổi.</li>
<li>Phương thay đổi theo vị trí nên vectơ vận tốc luôn đổi hướng.</li>
<li><b>Thí nghiệm:</b> dựng ngược xe đạp, nhỏ nước lên lốp rồi quay bánh. Đoạn đầu vệt nước gần như thẳng ngay từ chỗ rời vành, không bám theo vành, không bắn theo bán kính. Giọt nước rời bánh giữ vận tốc ở chỗ rời: tiếp tuyến với vành.</li>
</ul></div>${H.veVanToc('Vật quay ngược chiều kim đồng hồ. Mẫu: <b>v</b> tại B. Vẽ tiếp <b>v</b> tại A, C, D.')}</div>
<div class="chot"><div class="nhan">Ghi nhớ</div>Chuyển động tròn đều: tốc độ không đổi, nhưng vectơ vận tốc luôn đổi vì hướng luôn đổi.</div>
${ktn([3])}
<h3><i>2</i>Ba cái bẫy hay sập</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Tốc độ không đổi thì vận tốc không đổi.”</b> Tốc độ là một con số; ${vv} có hướng, đổi hướng là vận tốc đổi. Vận tốc đổi thì có gia tốc (Bài 32).</span></div>
<div class="trap"><span><b>“Cùng quay theo một vật thì cùng tốc độ.”</b> Chung ${w}, ${m('T')}, ${m('f')}; còn ${m('v=\\omega r')} khác theo ${m('r')}. Kim giây dài 2 cm hay 20 cm đều quay một vòng hết 60 s, nhưng đầu kim dài chạy nhanh gấp 10 lần.</span></div>
<div class="trap"><span><b>“Vòng/phút là rad/s.”</b> ${m('n')} ${vph}: chia 60 được ${m('f')}, rồi nhân ${m('2\\pi')}: ${m('\\omega=\\dfrac{2\\pi n}{60}')}.</span></div></div>
${ktn([4, 5, 6, 7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Chuyển động tròn đều là gì? Vị trí của vật cho bằng gì?', 3)}
${cot('<b>2.</b> 1 rad là gì? Viết công thức góc theo cung; đổi độ sang rad thế nào?', 4)}
${cot(`<b>3.</b> Định nghĩa tốc độ góc, chu kì, tần số kèm đơn vị.`, 4)}
${cot(`<b>4.</b> Viết các hệ thức nối ${m('\\omega,\\ T,\\ f,\\ v')}.`, 4)}
${cot('<b>5.</b> Vectơ vận tốc trong chuyển động tròn đều có phương, chiều, độ lớn thế nào?', 4)}
${cot(`<b>6.</b> Đổi ${m('n')} ${vph} sang rad/s thế nào?`, 3)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, video thí nghiệm (bài không có PhET) -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
<div class="fig-side" style="grid-template-columns:1fr 42mm">${box(thuThach([
    ['★', `Động cơ quay đều ${vp(3000)}. Tính tốc độ góc ${w} (rad/s).`, 2],
    ['★★', `Kim phút dài ${u('10\\ \\mathrm{cm}')}, kim giờ dài ${u('6\\ \\mathrm{cm}')}. Tốc độ đầu kim phút gấp mấy lần tốc độ đầu kim giờ?`, 3],
    ['★★★', `Hà Nội ở vĩ độ ${m('21^\\circ')}. Bán kính Trái Đất ${u('R=6400\\ \\mathrm{km}')}, Trái Đất tự quay một vòng hết ${u('T=24\\ \\mathrm h=86\\,400\\ \\mathrm s')}, ${u('\\cos21^\\circ\\approx0{,}934')}. Tính tốc độ của người đứng yên ở Hà Nội do Trái Đất tự quay. Vì sao không dùng thẳng ${m('R')}?`, 5],
  ]))}${H.traiDat('Hà Nội (H) ở vĩ độ 21°, quay quanh trục Bắc–Nam.')}</div>
<h3><i>3</i>Video thí nghiệm</h3>
${phet([
    [clip('03-20261127'), 'Đĩa xoay lò vi sóng: đo chu kì', wl('Dự đoán: 3 vòng hết khoảng 30 s; băng dính đang ở ngay mốc, sau 5 s nó ở đâu?', 1) + wl('Thấy:', 1)],
    [clip('04-20261203'), 'Giọt nước trên bánh xe đạp đang quay', wl('Dự đoán: giọt rời vành bay hướng nào?', 1) + wl('Thấy:', 1)],
  ])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu trên lớp -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Vectơ vận tốc, độ dịch chuyển góc ★</h3>${tag('7·1')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần II', `Một xe đồ chơi chạy ngược chiều kim đồng hồ trên đường ray tròn tâm O, bán kính ${u('0{,}50\\ \\mathrm m')} (nhìn từ trên xuống). Đồng hồ tốc độ của xe luôn chỉ ${u('0{,}40\\ \\mathrm{m/s}')}. Xét lúc xe qua điểm A xa nhất bên phải O.`
  + p2(['Chuyển động của xe là chuyển động tròn đều.',
        'Vì tốc độ không đổi nên vận tốc của xe không đổi.',
        'Tại A, vectơ vận tốc của xe vuông góc với OA.',
        `Sau ${u('5{,}0\\ \\mathrm s')} kể từ lúc qua A, độ dịch chuyển góc của xe là ${u('4{,}0\\ \\mathrm{rad}')}.`]), 4)}${H.ray('Xe chạy ngược chiều kim đồng hồ, đang qua A.')}</div>
${tl('Phần I', `Một vận động viên chạy trên đường tròn bán kính ${u('50\\ \\mathrm m')} với tốc độ không đổi ${u('5{,}0\\ \\mathrm{m/s}')}. Sau ${u('20\\ \\mathrm s')}, độ dịch chuyển góc của vận động viên là`
  + p1([m('2{,}0\\ \\mathrm{rad}'), m('100\\ \\mathrm{rad}'), m('0{,}50\\ \\mathrm{rad}'), m('250\\ \\mathrm{rad}')]), chon())}
<h3><i>2</i>Dạng 2 · Chu kì, tần số, tốc độ góc ★</h3>${tag('7·2')}
${vd('Phần III', `Một vòng đu quay quay đều, hết 5 vòng trong ${u('2{,}0')} phút. Tốc độ góc của vòng đu quay là bao nhiêu rad/s? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, 4)}
${tl('Phần III', `Một con quay đồ chơi quay đều, được 12 vòng trong ${u('3{,}0\\ \\mathrm s')}. Trong ${u('0{,}10\\ \\mathrm s')}, bán kính nối một điểm trên mép con quay với trục quét được góc bao nhiêu độ? Lấy ${m('\\pi\\ \\mathrm{rad}=180^\\circ')}.`, lines(3) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Đổi vòng/phút ra rad/s ★★</h3>${tag('8·1')}
${vd('Phần I', `Đĩa của một ổ cứng máy tính quay đều ${vp(7200)}. Trong khoảng thời gian ${u('1{,}0\\ \\mathrm{ms}')}, đĩa quay được một góc`
  + p1([m('0{,}754^\\circ'), m('7{,}2^\\circ'), m('43{,}2^\\circ'), m('120^\\circ')]), 0)}
${tl('Phần III', `Cánh quạt bàn quay đều ${vp(1200)}. Trong ${u('10\\ \\mathrm{ms}')}, cánh quạt quay được góc bao nhiêu độ?`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Các điểm cùng quay, khác bán kính ★★</h3>${tag('8·2')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần II', `Một đĩa than đường kính ${u('30\\ \\mathrm{cm}')} quay đều ${vp(45)} quanh trục qua tâm. Điểm M ở mép đĩa, điểm N cách tâm ${u('5{,}0\\ \\mathrm{cm}')}.`
  + p2(['Hai điểm M và N có cùng tốc độ góc.',
        `Tốc độ góc của đĩa xấp xỉ ${u('4{,}71\\ \\mathrm{rad/s}')}.`,
        `Tốc độ của điểm M xấp xỉ ${u('1{,}41\\ \\mathrm{m/s}')}.`,
        'Tốc độ của điểm M gấp 3 lần tốc độ của điểm N.']), 5)}${H.diaThan('M ở mép đĩa, N cách tâm 5,0 cm.')}</div>
${tl('Phần III', `Cánh quạt trần dài ${u('60\\ \\mathrm{cm}')} (tính từ trục), quay đều ${vp(180)}. Tốc độ của điểm ở giữa cánh là bao nhiêu m/s? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(4) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Giữ tốc độ đầu cánh, tìm chiều dài cánh ★★★</h3>${tag('9·1')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần III', `Cánh quạt của một máy làm mát dài ${u('0{,}40\\ \\mathrm m')} (tính từ trục tới đầu cánh), quay đều ${vp(480)}. Người ta thay cánh khác và cho quạt quay chậm lại còn ${vp(320)} nhưng vẫn giữ tốc độ của đầu cánh như trước. Cánh mới dài bao nhiêu mét? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, 6)}${H.canhQuat()}</div>
${tl('Phần III', `Lưỡi máy cắt cỏ dài ${u('0{,}25\\ \\mathrm m')} (tính từ trục), quay đều ${vp(3000)}. Thay lưỡi dài ${u('0{,}30\\ \\mathrm m')} mà vẫn giữ tốc độ của đầu lưỡi như cũ thì máy phải quay bao nhiêu ${vph}?`, lines(3) + p3())}
<h3><i>6</i>Bài tổng hợp: bánh xe đạp</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–5', `<div class="fig-side" style="grid-template-columns:1fr 36mm"><div>Bánh xe đạp đường kính ${u('60\\ \\mathrm{cm}')} quay đều ${vp(120)} quanh trục. Nhìn từ bên cạnh, bánh quay ngược chiều kim đồng hồ.</div>${H.banhXe('Bánh xe đường kính 60 cm, quay đều 120 vòng/phút.')}</div>`
  + p2(['Chu kì quay của bánh xe là 0,5 s.',
        `Tốc độ của một điểm trên vành bánh xe (so với trục) xấp xỉ ${u('7{,}5\\ \\mathrm{m/s}')}.`,
        'Tại điểm thấp nhất của vành, vectơ vận tốc (so với trục) có phương nằm ngang.',
        `Một bánh xe nhỏ đường kính ${u('40\\ \\mathrm{cm}')} phải quay ${vp(180)} thì điểm trên vành có cùng tốc độ với điểm trên vành bánh xe trên.`]), lines(8))}
<div class="dap"><b>Đáp án phần tự làm:</b> D1: A &nbsp;|&nbsp; D2: 144 &nbsp;|&nbsp; D3: 72 &nbsp;|&nbsp; D4: 5,7 &nbsp;|&nbsp; D5: 2500 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Đúng</div>
${foot(9)}</section>`;
};
