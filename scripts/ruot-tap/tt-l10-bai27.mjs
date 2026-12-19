// Ruột tập VL10 Bài 27 · Hiệu suất (lesson 72) — bố cục TÓM TẮT + chữ to (mẫu bài 17 VL12 bai14-tomtat.mjs; brief BRIEF-tom-tat.md, 18/12/2026).
// Nguồn: content/lesson-samples/l10-hieu-suat/theory.src.html (bản khớp SGK KNTT 17/12: bóng sợi đốt 4,2 W ánh sáng, H = 7 %; Bảng 27.1; xe máy 30 % · 90 %)
// + scripts/data/bai-tap-mau/72.json (5 dạng). Bài không có PhET → QR trỏ 2 clip thí nghiệm của bài. Đáp số tính bằng Python (báo cáo phiên 18/12).
// Dựng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai27.mjs
import { hinhBai27 as H } from './hinh-l10-bai27.mjs';

const CLIP = 'https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/';

export const traTT = 'có ích – hao phí 1·1 · quạt 1·2 · hiệu suất 2·1 · ván nghiêng 2·2 · nối tiếp 2·3 · bẫy 3·1 · bài toán mẫu 3·2 · dạng 1–2 → 7·1, 7·2 · dạng 3–4 → 8·1, 8·2 · dạng 5 → 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { box, tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const P = (n) => n + K.off;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s, d) => nw(m(`${s}\\ \\mathrm{${d}}`));
  const pct = (s) => nw(m(`${s}\\,\\%`));
  const W = (s) => m(`W_{\\mathrm{${s}}}`), Pw = (s) => m(`P_{\\mathrm{${s}}}`);
  const g10 = nw(m('g=10\\ \\mathrm{m/s^2}'));
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (Câu 1–6), không in đáp án
  const ktn = ktnTu({
    1: { de: `Một xe máy nhận năng lượng ${u('2000', 'kJ')} từ xăng, trong đó ${u('500', 'kJ')} thành công có ích để xe chạy. Năng lượng hao phí là`, ops: [u('2500', 'kJ'), u('500', 'kJ'), u('4', 'kJ'), u('1500', 'kJ')] },
    2: { de: `Động cơ của một xe máy điện nhận ${u('5{,}0', 'kW')} điện từ pin, trục quay nhận ${u('4{,}0', 'kW')} cơ. Hiệu suất của động cơ là`, ops: [pct('80'), pct('20'), pct('125'), u('1{,}0', 'kW')] },
    3: { de: `Máy X nhận ${u('10', 'kW')} điện, ${nw(m('H=60\\,\\%'))}. Máy Y nhận ${u('4', 'kW')} điện, ${nw(m('H=80\\,\\%'))}. Kết luận nào đúng?`, ops: [`Y có ${Pw('ci')} lớn hơn.`, `X có ${m('H')} cao hơn.`, `X có ${Pw('ci')} lớn hơn nhưng ${m('H')} thấp hơn.`, 'Không so được vì kW khác %.'], doc: true },
    4: { de: `Một máy nhận ${u('800', 'J')}, toả ra ${u('200', 'J')} nhiệt hao phí, phần còn lại là cơ năng có ích. Hiệu suất của máy là`, ops: [pct('25'), pct('75'), pct('133'), u('600', 'J')] },
    5: { de: `Động cơ điện ${nw(m('H_1=90\\,\\%'))} truyền chuyển động qua hộp giảm tốc ${nw(m('H_2=80\\,\\%'))}. Hiệu suất cả hệ là`, ops: [pct('85'), pct('170'), pct('90'), pct('72')] },
    6: { de: `Vẫn thang máy ở bài toán mẫu, coi hiệu suất giữ nguyên, nâng tải ${u('300', 'kg')} lên ${u('5', 'm')} nhưng chạy nhanh gấp đôi, chỉ trong ${u('10', 's')}. Công suất điện thang máy tiêu thụ là`, ops: [u('2{,}5', 'kW'), u('1{,}25', 'kW'), u('1{,}5', 'kW'), u('0{,}9', 'kW')] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, có ích – hao phí, thí nghiệm quạt -->
<section class="page">
${head('BÀI 27 · HIỆU SUẤT', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Phân biệt năng lượng <b>có ích</b> và <b>hao phí</b> của một máy</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính <b>hiệu suất</b> ${m('H')} theo năng lượng và theo công suất</div>
<div style="margin:.3mm 0"><span class="ck"></span>Giải thích vì sao ${m('H')} luôn nhỏ hơn 100&nbsp;%; biết cách giảm hao phí</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính hiệu suất khi <b>ghép nhiều máy nối tiếp</b></div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 42mm"><div>
<p style="margin:0 0 1mm">Bóng sợi đốt ${u('60', 'W')} và bóng LED ${u('9', 'W')} sáng ngang nhau. Sau mười phút, bóng sợi đốt nóng hơn hẳn, bóng LED chỉ âm ấm. Điện năng bóng sợi đốt nhận vào đã đi đâu?</p>
<div class="opt"><span class="b">A</span><span>Phần không thành ánh sáng thì biến mất</span></div>
<div class="opt"><span class="b">B</span><span>Một phần thành ánh sáng, phần còn lại thành nhiệt</span></div>
<div class="opt"><span class="b">C</span><span>Bóng tự tạo thêm năng lượng cho mình</span></div>
<div class="opt"><span class="b">D</span><span>Toàn bộ thành ánh sáng, chỉ dây dẫn nóng</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.haiBong()}</div>
<h3><i>3</i>Năng lượng có ích và hao phí</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Toàn phần</b> ${W('tp')}: năng lượng máy nhận vào.</li>
<li><b>Có ích</b> ${W('ci')}: phần thành dạng ta cần (cơ năng, ánh sáng…). Nếu phần này là công thì gọi là <b>công có ích</b>.</li>
<li><b>Hao phí</b> ${W('hp')}: phần thành nhiệt, âm, rung.</li>
<li>Hao phí không biến mất, chỉ đi sang dạng ta không dùng được: năng lượng vẫn <b>bảo toàn</b>.</li>
</ul></div>${H.baLoai('Bề dày dải tỉ lệ năng lượng; dải nét đứt là hao phí.')}</div>
<div class="fx"><div class="ten">Ba loại năng lượng của một máy</div>${m('W_{\\mathrm{tp}}=W_{\\mathrm{ci}}+W_{\\mathrm{hp}}')} &nbsp;<span class="hint">(đơn vị J)</span></div>
<div class="vd"><b>Ví dụ:</b> mỗi giây bóng sợi đốt nhận ${u('60', 'J')} điện, cho khoảng ${u('4{,}2', 'J')} ánh sáng, nên ${nw(m('W_{\\mathrm{hp}}=60-4{,}2=55{,}8\\ \\mathrm{J}'))} thành nhiệt.</div>
${ktn([1])}
<h3><i>4</i>Thí nghiệm: sờ vỏ quạt bàn</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 33mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> bật quạt bàn chạy 10 phút; áp mu bàn tay lên vỏ động cơ (1), rồi lên vỏ nhựa chân đế (2); không chạm cánh quạt.</li>
<li><b>Thấy:</b> vỏ động cơ ấm hơn rõ, chân đế vẫn mát; quạt chạy có tiếng kêu.</li>
<li><b>Rút ra:</b> điện năng nhận vào không thành hết cơ năng của cánh quạt; một phần thành nhiệt và âm, đó là ${W('hp')}.</li>
</ul></div>${H.quat()}</div>
${foot(1)}</section>

<!-- TRANG 2: hiệu suất, ván nghiêng, vì sao H < 100 %, ghép nối tiếp -->
<section class="page">
${head('HIỆU SUẤT · VÁN NGHIÊNG · GHÉP NỐI TIẾP')}
<h3><i>1</i>Hiệu suất</h3>${tag('2·1')}
<div class="tt-ly">
<div class="fx"><div class="ten">Hiệu suất</div><div class="fxl">${m('H=\\dfrac{W_{\\mathrm{ci}}}{W_{\\mathrm{tp}}}\\cdot100\\,\\%\\qquad H=\\dfrac{P_{\\mathrm{ci}}}{P_{\\mathrm{tp}}}\\cdot100\\,\\%')}</div>
<ul class="dn"><li><span class="ky">${W('ci')}</span><span>năng lượng có ích (J)</span></li><li><span class="ky">${W('tp')}</span><span>năng lượng toàn phần (J)</span></li><li><span class="ky">${Pw('ci')}</span><span>công suất có ích (W)</span></li><li><span class="ky">${Pw('tp')}</span><span>công suất toàn phần (W)</span></li></ul></div>
<ul>
<li>${m('H')} cho biết bao nhiêu phần trăm năng lượng nhận vào thành có ích; ${m('H')} tính bằng %, không có đơn vị khác. Máy thật luôn có ${nw(m('H<100\\,\\%'))}.</li>
<li>Chia tử và mẫu cho cùng thời gian ${m('t')} (${m('P=W/t')}) được dạng theo công suất.</li>
<li>Bóng sợi đốt ${u('60', 'W')} cho ${u('4{,}2', 'W')} ánh sáng: ${nw(m('H=4{,}2/60=7\\,\\%'))}. Bóng LED ${u('9', 'W')} cho cùng ${u('4{,}2', 'W')}: ${nw(m('H\\approx47\\,\\%'))}, gấp gần 7 lần nên bóng chỉ âm ấm.</li>
<li>Động cơ nhiệt: ${nw(m('H=\\dfrac{A}{Q}\\cdot100\\,\\%'))}; ${m('A')} là công cơ học động cơ sinh ra, ${m('Q')} là nhiệt lượng nhận từ nhiên liệu đốt cháy.</li>
<li><b>Bảng 27.1 SGK:</b> máy phát điện, động cơ điện 96&nbsp;%; bếp điện 90&nbsp;%; động cơ xăng 35&nbsp;%; máy hơi nước 15&nbsp;%.</li>
</ul>
</div>
${ktn([2])}
<h3><i>2</i>Thí nghiệm: hiệu suất của ván nghiêng</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> kéo đều xe gỗ ${u('0{,}40', 'kg')} lên ván bằng lực kế tới độ cao ${nw(m('h=20\\ \\mathrm{cm}'))} ở bốn góc ${m('\\alpha')}; đọc ${m('F')}, đo quãng đường ${m('s')} trên ván (${g10}).</li>
<li>Có ích là nâng xe lên cao ${m('h')}: ${nw(m('W_{\\mathrm{ci}}=mgh=0{,}80\\ \\mathrm{J}'))} ở mọi góc. Toàn phần là công ta bỏ ra: ${nw(m('W_{\\mathrm{tp}}=Fs'))}, gồm cả phần thắng ma sát.</li>
</ul></div>${H.vanNghieng('Lực kéo F dọc ván; ma sát (nét đứt) ngược chiều chuyển động.')}</div>
<table class="gon"><tr><th>Góc ${m('\\alpha')}</th><th>15°</th><th>25°</th><th>35°</th><th>45°</th></tr>
<tr><td>${m('W_{\\mathrm{tp}}=Fs')} (J)</td><td>1,55</td><td>1,22</td><td>1,09</td><td>1,00</td></tr>
<tr><td>${m('W_{\\mathrm{hp}}=W_{\\mathrm{tp}}-W_{\\mathrm{ci}}')} (J)</td><td>0,75</td><td>0,42</td><td>0,29</td><td>0,20</td></tr>
<tr><td>${m('H')} (%)</td><td>51,6</td><td>65,6</td><td>73,4</td><td>80,0</td></tr></table>
<div class="chot"><div class="nhan">Rút ra</div>Cả bốn lần ${m('H<100\\,\\%')} vì có ma sát giữa xe và ván. Ván dốc hơn cho ${m('H')} cao hơn: ván thoải thì quãng đường ${nw(m('s=h/\\sin\\alpha'))} dài hơn, công ma sát lớn hơn nên hao phí lớn hơn.</div>
<div class="tt-ly"><ul><li><b>Sai số:</b> lực kế sai ${nw(m('\\pm0{,}02\\ \\mathrm{N}'))} (ở 15° đã là 1&nbsp;%); kéo lực kế không song song ván hoặc không đều cũng làm ${m('F')} sai.</li></ul></div>
<h3><i>3</i>Vì sao ${m('H<100\\,\\%')}; ghép nhiều máy</h3>${tag('2·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>Ma sát biến cơ năng thành nhiệt, dây dẫn nóng lên, máy rung và kêu: giảm được, không xoá hết được. Nên ${nw(m('W_{\\mathrm{hp}}>0'))} và ${nw(m('H<100\\,\\%'))}.</li>
<li>Ròng rọc, mặt phẳng nghiêng giảm lực kéo nhưng phải kéo quãng đường dài hơn: không lợi về công.</li>
<li><b>Ghép nối tiếp:</b> máy sau nhận năng lượng ra của máy trước; đổi mỗi ${m('H')} ra số thập phân rồi nhân.</li>
<li>Xe máy (hình bên): động cơ 30&nbsp;%, truyền động 90&nbsp;% nên ${nw(m('H=0{,}30\\cdot0{,}90=27\\,\\%'))}, thấp hơn mỗi khâu.</li>
</ul></div>${H.noiTiep('Động cơ 30 %, truyền động 90 %. Khâu sau nhận phần ra của khâu trước.', '27 kJ', '3 kJ', 10.8)}</div>
<div class="fx"><div class="ten">Hiệu suất khi ghép nối tiếp (mở rộng)</div>${m('H=H_1\\cdot H_2\\cdots')} &nbsp;<span class="hint">(mỗi ${m('H')} viết dạng số thập phân)</span></div>
<div class="tt-ly"><ul><li><b>Giảm hao phí:</b> bôi trơn, bảo dưỡng, cách nhiệt, bớt khâu truyền, dùng thiết bị hiệu suất cao.</li></ul></div>
${foot(2)}</section>

<!-- TRANG 3: bẫy, bài toán mẫu giải đủ -->
<section class="page">
${head('BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Hiệu suất cao thì máy mạnh.”</b> Máy mạnh là máy có ${Pw('ci')} lớn; ${m('H')} chỉ là tỉ lệ: ${nw(m('P_{\\mathrm{ci}}=H\\cdot P_{\\mathrm{tp}}'))}. Máy ${m('H')} cao chưa chắc có ${Pw('ci')} lớn, còn tuỳ ${Pw('tp')}.</span></div>
<div class="trap"><span><b>Lấy nhầm tử và mẫu.</b> Tử là có ích, mẫu là toàn phần; ${m('H')} không có đơn vị J hay W; “hiệu suất 120&nbsp;%” là vô lí. Đề cho hao phí thì trừ ra ${W('ci')} trước rồi mới chia.</span></div>
<div class="trap"><span><b>“Ghép hai máy thì cộng hiệu suất.”</b> Nối tiếp thì nhân: ${nw(m('H=H_1H_2'))}, luôn nhỏ hơn từng khâu.</span></div></div>
${ktn([3, 4, 5])}
<h3><i>2</i>Bài toán mẫu: thang máy chung cư</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 34mm"><div>
<p><b>Đề:</b> thang máy nâng đều cabin cùng người ${u('300', 'kg')} lên cao ${u('5', 'm')} trong ${u('20', 's')}; động cơ tiêu thụ công suất điện ${u('1{,}25', 'kW')}; ${g10}. Tính công suất có ích, hiệu suất và nhiệt hao phí trong 20 s.</p>
<ul>
<li>Nâng đều nên động năng không đổi: ${nw(m('W_{\\mathrm{ci}}=mgh=300\\cdot10\\cdot5=15\\,000\\ \\mathrm{J}'))}.</li>
<li>${nw(m('P_{\\mathrm{ci}}=W_{\\mathrm{ci}}/t=15\\,000/20=750\\ \\mathrm{W}'))}.</li>
<li>${nw(m('H=P_{\\mathrm{ci}}/P_{\\mathrm{tp}}=750/1250=60\\,\\%'))}.</li>
<li>${nw(m('W_{\\mathrm{tp}}=P_{\\mathrm{tp}}t=25\\,000\\ \\mathrm{J}'))}, nên ${nw(m('W_{\\mathrm{hp}}=25\\,000-15\\,000=10\\,000\\ \\mathrm{J}'))}.</li>
<li><b>Kiểm:</b> ${nw(m('W_{\\mathrm{ci}}/W_{\\mathrm{tp}}=15\\,000/25\\,000'))} cũng ra 60&nbsp;%.</li>
</ul></div>${H.thangMay()}</div>
<div class="bay"><div class="nhan">Chú ý</div>Công suất điện không phải số cố định của máy: cùng công, cùng ${m('H')}, làm nhanh hơn thì ${Pw('tp')} lớn hơn.</div>
${ktn([6])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot(`<b>1.</b> ${W('tp')}, ${W('ci')}, ${W('hp')} liên hệ thế nào? Hao phí đi đâu?`, 4)}
${cot('<b>2.</b> Hiệu suất là gì? Viết hai công thức.', 4)}
${cot('<b>3.</b> Vì sao <i>H</i> luôn nhỏ hơn 100 %?', 4)}
${cot('<b>4.</b> Hiệu suất khác công suất ở chỗ nào?', 4)}
${cot('<b>5.</b> Ghép hai máy nối tiếp thì hiệu suất cả hệ tính thế nào?', 4)}
${cot('<b>6.</b> Đọc đề, nhận ra phần có ích và phần toàn phần bằng cách nào?', 4)}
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
    ['★', `Máy có ${nw(m('P_{\\mathrm{ci}}=800\\ \\mathrm{W}'))}, ${nw(m('H=80\\,\\%'))}. Công suất toàn phần: ${nw(m('P_{\\mathrm{tp}}=') + '<span class="fill" style="min-width:16mm"></span> W')}`, 1],
    ['★★', `Tấm pin diện tích ${u('1{,}6', 'm^2')} nhận ${u('1000', 'W/m^2')} ánh sáng, ${nw(m('H=20\\,\\%'))}. Công suất điện tấm pin cho ra?`, 3],
    ['★★★', `Động cơ ${nw('(' + pct('90') + ')')}, hộp giảm tốc ${nw('(' + pct('80') + ')')}, vít me ${nw('(' + pct('75') + ')')} nối tiếp. Cần ${u('2{,}7', 'kW')} ở đầu ra thì điện vào bao nhiêu?`, 5],
  ]))}${H.pinMT()}</div>
<h3><i>3</i>Video thí nghiệm</h3>
${phet([
    [CLIP + 'tn-l10-hieu-suat-01-20261127.mp4', 'Sờ vỏ quạt bàn sau khi chạy (49 giây)', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    [CLIP + 'tn-l10-hieu-suat-02-20261127.mp4', 'Ván nghiêng nhiều góc, cùng nâng xe lên 20 cm', wl('Dự đoán:', 1) + wl('Thấy, vì sao ván thoải hao phí nhiều:', 2)],
  ])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT (Phần I A–D / Phần II Đúng–Sai / Phần III trả lời ngắn); ví dụ để giáo viên giải -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Năng lượng toàn phần, có ích, hao phí ★</h3>${tag('7·1')}
<div class="fig-side" style="grid-template-columns:1fr 44mm">${vd('Phần I', `Mỗi lần khoan, máy khoan nhận ${u('150', 'kJ')} điện năng, trong đó ${u('105', 'kJ')} thành cơ năng làm quay mũi khoan. Năng lượng hao phí mỗi lần khoan là`
    + p1([u('45', 'kJ'), u('105', 'kJ'), u('255', 'kJ'), u('1{,}43', 'kJ')]), 0)}${H.khoan()}</div>
${tl('Phần I', `Máy xay sinh tố nhận ${u('60', 'kJ')} điện năng, trong đó ${u('42', 'kJ')} thành cơ năng quay lưỡi dao. Năng lượng hao phí là`
    + p1([u('102', 'kJ'), u('42', 'kJ'), u('18', 'kJ'), u('1{,}43', 'kJ')]), chon())}
<h3><i>2</i>Dạng 2 · Hiệu suất theo năng lượng và theo công suất ★</h3>${tag('7·2')}
${vd('Phần II', `Một máy bơm nước chạy ${nw('5 phút')}, nhận điện năng ${u('540', 'kJ')} và truyền cho nước cơ năng ${u('405', 'kJ')}.`
    + p2([`Hiệu suất của máy bơm là ${pct('75')}.`,
          `Công suất toàn phần của máy bơm là ${u('108', 'W')}.`,
          `Công suất có ích của máy bơm là ${u('1{,}35', 'kW')}.`,
          `Năng lượng hao phí trong 5 phút là ${u('135', 'kJ')}.`]), 5)}
${tl('Phần III', `Trong ${nw('2 phút')}, một máy nâng hàng nhận ${u('96', 'kJ')} điện năng và sinh công có ích ${u('60', 'kJ')}. Hiệu suất của máy nâng hàng là bao nhiêu phần trăm? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(2) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Cho hiệu suất, tìm công suất hoặc năng lượng ★★</h3>${tag('8·1')}
${vd('Phần III', `Động cơ xe đạp điện có hiệu suất ${pct('80')}. Để xe nhận công có ích ${u('144', 'kJ')}, động cơ phải nhận điện năng bao nhiêu kilôjun?`, 3)}
${tl('Phần I', `Một động cơ có hiệu suất ${pct('85')}, công suất có ích ${u('1{,}7', 'kW')}. Điện năng động cơ tiêu thụ trong ${nw('10 phút')} là`
    + p1([u('1020', 'kJ'), u('1200', 'kJ'), u('867', 'kJ'), u('2000', 'kJ')]), chon())}
<h3><i>4</i>Dạng 4 · Hiệu suất của máy kéo vật lên cao ★★</h3>${tag('8·2')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần II', `Tời điện kéo đều thùng vữa ${u('350', 'kg')} lên cao ${u('12', 'm')} trong ${u('24', 's')} qua ròng rọc cố định; công suất điện tời tiêu thụ là ${u('2{,}5', 'kW')}. Lấy ${g10}.`
    + p2([`Công có ích của tời là ${u('42', 'kJ')}.`,
          `Công suất có ích của tời là ${u('175', 'W')}.`,
          `Hiệu suất của tời là ${pct('70')}.`,
          `Năng lượng hao phí trong thời gian kéo là ${u('18', 'kJ')}.`]), 6)}${H.toi()}</div>
${tl('Phần III', `Cần cẩu nâng đều kiện hàng ${u('500', 'kg')} lên cao ${u('18', 'm')} trong ${u('30', 's')}; công suất điện cần cẩu tiêu thụ là ${u('4{,}0', 'kW')}. Lấy ${g10}. Năng lượng hao phí trong 30 s là bao nhiêu kilôjun?`, lines(3) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Ghép nhiều khâu nối tiếp ★★★</h3>${tag('9·1')}
<div class="fig-side" style="grid-template-columns:1fr 44mm">${vd('Phần III', `Xe điện nhỏ: pin → bộ điều khiển ${nw('(' + pct('95') + ')')} → động cơ ${nw('(' + pct('80') + ')')} → hộp số ${nw('(' + pct('75') + ')')} → bánh xe. Để bánh xe nhận ${u('5{,}7', 'kJ')} năng lượng có ích, pin phải cấp bao nhiêu kilôjun?`, 3)}${H.baKhau()}</div>
${tl('Phần III', `Khi sạc rồi chạy xe điện, năng lượng đi qua bộ sạc ${nw('(' + pct('90') + ')')}, pin ${nw('(' + pct('80') + ')')} rồi động cơ ${nw('(' + pct('85') + ')')}. Hiệu suất của cả chuỗi là bao nhiêu phần trăm? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(1) + p3())}
<h3><i>6</i>Bài tổng hợp: máy bơm lên bể nước</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–5', `Một máy bơm đưa ${u('1200', 'kg')} nước lên bể cao ${u('10', 'm')} trong ${nw('4 phút')}. Máy gồm động cơ điện ${nw('(' + pct('80') + ')')} nối tiếp với bơm ${nw('(' + pct('75') + ')')}. Lấy ${g10}.`
    + p2([`Công có ích để đưa nước lên bể là ${u('120', 'kJ')}.`,
          `Hiệu suất của cả máy bơm là ${pct('77{,}5')}.`,
          `Điện năng máy bơm tiêu thụ là ${u('200', 'kJ')}.`,
          `Công suất hao phí trung bình của máy là ${u('500', 'W')}.`]), lines(5))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: C &nbsp;|&nbsp; D2: 62,5 &nbsp;|&nbsp; D3: B &nbsp;|&nbsp; D4: 30 &nbsp;|&nbsp; D5: 61,2 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
