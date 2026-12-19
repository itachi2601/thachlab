// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL11 Bài 6 · Dao động tắt dần. Dao động cưỡng bức.
// Hiện tượng cộng hưởng (lesson 25). Nội dung theo content/lesson-samples/l11-tat-dan-cuong-buc/theory.src.html (bản khớp SGK KNTT 17/12)
// + scripts/data/bai-tap-mau/25.json (5 dạng: phân loại · bảng quét tần số · tắt dần theo e^(−βt) · gờ giảm tốc · chọn đệm chống rung).
// PhET: pendulum-lab (mục II.6 của bài web). Hình dùng lại hinh-l11-bai6.mjs.
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai6.mjs → out/ruot-tap-vl11-bai6-tomtat.pdf
import { hinhL11b6 as H } from './hinh-l11-bai6.mjs';

export const traTT = 'tắt dần 1·1 · ba môi trường 1·2 · duy trì 2·1 · cưỡng bức 2·2 · cộng hưởng 2·3 · quét tần số 3·1 · ba loại 3·2 · bẫy 3·3 · bài toán mẫu 3·4 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (so, dv) => nw(m(`${so.replace(/,/g, '{,}')}\\ \\mathrm{${dv}}`));   // số + đơn vị không gãy dòng
  const f0 = m('f_0'), T0 = m('T_0'), w0 = m('\\omega_0');
  const fv = nw('<i>f</i><sub>vật</sub>'), fl = nw('<i>f</i><sub>lực</sub>');
  // bảng quét tần số nằm ngang: hàng f, hàng A
  const bangF = (fs, As, pm = '') => `<table class="gon" style="margin:.6mm 0"><tr><th style="width:18mm">${m('f\\ (\\mathrm{Hz})')}</th>${fs.map((x) => `<td style="text-align:center">${x}</td>`).join('')}</tr>
<tr><th>${m('A\\ (\\mathrm{cm})')}</th>${As.map((x) => `<td style="text-align:center">${x}${pm}</td>`).join('')}</tr></table>`;
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (Tự kiểm tra ngay, bẫy, thử sức), không in đáp án
  const ktn = ktnTu({
    1: { de: 'Dầu đặc hơn bảng trên, ma sát quá lớn. Con lắc sẽ thế nào?', ops: ['Về cân bằng rồi dừng, không kịp qua lại.', 'Vẫn điều hoà, chỉ chu kì dài hơn.', 'Năng lượng giảm, biên độ giữ nguyên.', 'Li độ không đổi từ lúc thả.'], doc: true },
    2: { de: 'Đồng hồ quả lắc chạy được nhiều ngày nhờ cơ cấu bù năng lượng. Phát biểu nào đúng?', ops: ['Cơ cấu đẩy quả lắc liên tục, như lực cưỡng bức.', 'Chu kì đồng hồ bằng chu kì của pin.', 'Biên độ giảm, vì đây là tắt dần thuần.', 'Mỗi nhịp chỉ bù phần đã mất; chu kì vẫn là chu kì riêng.'], doc: true },
    3: { de: 'Theo bảng quét tần số ở trên, kết luận nào đúng?', ops: [`${m('A')} lớn nhất ở ${u('1,0', 'Hz')} vì lực mới bắt đầu.`, `Đỉnh ở ${u('2,0', 'Hz')}; chênh ${u('1,8', 'cm')} vượt ngưỡng ${u('0,4', 'cm')}.`, `${u('1,5', 'Hz')} và ${u('2,5', 'Hz')} khác nhau rõ.`, `Tần số vật luôn bằng ${u('2,0', 'Hz')}.`], doc: true },
    4: { de: 'Một học sinh nói nhún xích đu đúng nhịp chính là dao động cưỡng bức vì có ngoại lực. Chỗ cần sửa là gì?', ops: ['Xích đu không có ngoại lực.', 'Cưỡng bức không có ngoại lực.', 'Nhún chỉ bù một phần nhịp; cưỡng bức thì lực liên tục, vật theo tần số lực.', 'Hai loại cùng một chu kì.'], doc: true },
    5: { de: `${nw(m('f_0=10\\ \\mathrm{Hz}'))}, lực rất mạnh nhưng ${nw(m('f=25\\ \\mathrm{Hz}'))}. Biên độ ${m('A')} có cực đại không?`, ops: [`Không cực đại: cần ${m('f=f_0')}, không phải chỉ lực mạnh.`, 'Cực đại, vì lực mạnh thì luôn cộng hưởng.', `${m('A=0')}, vì ${m('f')} khác ${f0} thì vật không dao động.`, `Vật dao động với ${nw(m('f=10\\ \\mathrm{Hz}'))}, tức ${f0}.`], doc: true },
    6: { de: 'Con lắc tắt dần chậm, nhìn gần như đều. Phát biểu nào đúng?', ops: ['Chu kì giữ nguyên, nên vẫn là điều hoà.', 'Biên độ giảm nên chu kì cũng giảm theo.', 'Động năng và thế năng không còn phụ thuộc thời gian.', 'Chu kì gần như không đổi, nhưng biên độ giảm nên không còn điều hoà.'], doc: true },
    7: { de: `${nw(m('f_0=12\\ \\mathrm{Hz}'))}, động cơ ở ${nw(m('f=18\\ \\mathrm{Hz}'))}. Tần số dao động của bệ là`, ops: [`${u('12', 'Hz')}, vì hệ chỉ dao động ở tần số riêng.`, `${u('18', 'Hz')}, vì lúc ổn định tần số vật bằng tần số lực.`, `${u('30', 'Hz')}, bằng tổng hai tần số.`, `${u('6', 'Hz')}, bằng hiệu hai tần số.`], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, dao động tắt dần, thí nghiệm ba môi trường -->
<section class="page">
${head('BÀI 6 · DAO ĐỘNG TẮT DẦN · CƯỠNG BỨC · CỘNG HƯỞNG', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Phân biệt dao động <b>tắt dần</b>, <b>cưỡng bức</b> (và <b>duy trì</b>, mở rộng) theo nguyên nhân, chu kì, biên độ</div>
<div style="margin:.3mm 0"><span class="ck"></span>Nêu điều kiện xảy ra <b>cộng hưởng</b>; kể một lợi, một hại</div>
<div style="margin:.3mm 0"><span class="ck"></span>Đọc <b>bảng quét tần số</b>, so hai số đọc với sai số</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Ngồi yên trên xích đu thì mỗi nhịp thấp hơn nhịp trước, rồi đu dừng. Nhún đúng lúc đu đang đi xuống thì độ cao giữ gần như cũ. Vì sao?</p>
<div class="opt"><span class="b">A</span><span>Đu không có chu kì, nên ngồi yên là dừng ngay</span></div>
<div class="opt"><span class="b">B</span><span>Nhún đẩy liên tục; tần số nào cũng làm đu cao mãi</span></div>
<div class="opt"><span class="b">C</span><span>Ma sát lấy năng lượng; nhún chỉ bù một phần nhịp</span></div>
<div class="opt"><span class="b">D</span><span>Nhún đổi chu kì của đu, nhờ vậy đu giữ độ cao</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.xichDu()}</div>
<h3><i>3</i>Dao động tắt dần</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Biên độ</b> và <b>cơ năng</b> giảm dần: ma sát, lực cản sinh công âm, cơ năng chuyển thành <b>nhiệt</b>.</li></ul>
<ul><li>Li độ, vận tốc, gia tốc, động năng, thế năng vẫn đổi theo thời gian, nhưng dao động <b>không còn điều hoà</b>.</li></ul>
<ul><li>Lực cản nhỏ: chu kì <b>gần như không đổi</b>; ma sát quá lớn: vật về cân bằng rồi dừng, không kịp qua lại.</li></ul>
<ul><li>Có lợi: giảm xóc ô tô, xe máy; cửa tự đóng. Có hại khi cần dao động lâu: khắc phục bằng cách giảm ma sát.</li>
</ul></div>
<h3><i>4</i>Thí nghiệm: cùng một con lắc, ba môi trường</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>Thả lệch ${u('5,0', 'cm')} trong không khí, nước, dầu nhớt; đọc biên độ còn lại sau ${u('2', 's')}.</li></ul>
<table class="gon"><tr><th>Môi trường</th><th>Không khí</th><th>Nước</th><th>Dầu nhớt</th></tr>
<tr><th>${m('A')} sau 2 s</th><td>${u('2,2', 'cm')}</td><td>${u('0,5', 'cm')}</td><td>${u('0,0', 'cm')}</td></tr></table>
<ul><li><b>Rút ra:</b> môi trường càng nhớt, biên độ giảm càng nhanh.</li></ul></div>
${H.baMoiTruong('Cùng lệch 5,0 cm, cùng lúc thả. Nét đặc, đứt, chấm: ba môi trường.')}</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: duy trì, cưỡng bức, cộng hưởng -->
<section class="page">
${head('DUY TRÌ · CƯỠNG BỨC · CỘNG HƯỞNG')}
<h3><i>1</i>Dao động duy trì (mở rộng, ngoài SGK)</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li><b>Chu kì riêng</b> ${T0}: chu kì hệ tự dao động khi không có ngoại lực, bỏ qua ma sát.</li></ul>
<ul><li>Mỗi chu kì, ngoại lực <b>bù đúng phần năng lượng đã mất</b>; lực cùng chiều chuyển động, chỉ trong một phần chu kì.</li></ul>
<ul><li>Biên độ <b>không đổi</b>; chu kì bằng chu kì riêng ${T0}.</li></ul>
<ul><li>Ví dụ: đồng hồ quả lắc; xích đu nhún đúng nhịp.</li></ul></div>
${H.dongHo()}</div>
<div class="fx"><div class="ten">Tần số riêng, tần số góc riêng</div>
<div class="fxl">${m('f_0=\\dfrac{1}{T_0}\\qquad \\omega_0=2\\pi f_0')}</div>
<div class="fxg">${T0} (s) · ${f0} (Hz) · ${w0} (rad/s). Ví dụ: ${nw(m('T_0=2\\ \\mathrm s'))} thì ${nw(m('f_0=0{,}5\\ \\mathrm{Hz}'))}, ${nw(m('\\omega_0=\\pi\\ \\mathrm{rad/s}'))}.</div></div>
${ktn([2])}
<h3><i>2</i>Dao động cưỡng bức</h3>${tag('2·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Vật chịu <b>ngoại lực tuần hoàn</b> tác dụng <b>liên tục</b>.</li></ul>
<div class="fx"><div class="ten">Ngoại lực cưỡng bức</div>
<div class="fxl">${m('F=F_0\\cos(\\omega t+\\varphi_0)')}</div>
<div class="fxg">${m('F_0')}: biên độ lực (N) · ${m('\\omega=2\\pi f')}: tần số góc của lực (rad/s) · ${m('\\varphi_0')}: pha ban đầu (rad)</div></div>
<ul><li>Khi ổn định: ${fv} = ${fl}, có thể khác ${f0}.</li></ul>
<ul><li>Biên độ lớn khi ${m('F_0')} lớn, lực cản nhỏ, ${m('|f-f_0|')} nhỏ.</li></ul></div>
<h3><i>3</i>Cộng hưởng</h3>${tag('2·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>Biên độ dao động cưỡng bức <b>cực đại</b> khi tần số lực bằng tần số riêng của hệ.</li></ul>
<div class="fx"><div class="ten">Điều kiện cộng hưởng</div>
<div class="fxl">${m('f=f_0\\ \\Leftrightarrow\\ \\omega=\\omega_0\\ \\Leftrightarrow\\ T=T_0')}</div></div>
<ul><li>Lực cản nhỏ: đỉnh <b>cao, hẹp</b>; lực cản lớn: đỉnh <b>thấp, thoải</b>.</li></ul></div>
${H.congHuong('Cùng F<sub>0</sub>: (1) lực cản nhỏ, (2) lực cản lớn.')}</div>
${foot(2)}</section>

<!-- TRANG 3: thí nghiệm quét tần số, ba loại, bẫy, bài toán mẫu -->
<section class="page">
${head('QUÉT TẦN SỐ · BA LOẠI · BẪY')}
<h3><i>1</i>Thí nghiệm: quét tần số lực cưỡng bức</h3>${tag('3·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Con lắc lò xo gắn mô-tơ lệch tâm; đổi tần số lực, chờ ổn định rồi đọc ${m('A')} một lần; sai số đọc ${nw(m('\\pm0{,}2\\ \\mathrm{cm}'))}.</li></ul>
${bangF(['1,0', '1,5', '2,0', '2,5', '3,0'], ['2,7', '4,2', '6,0', '4,2', '2,7'], ' ± 0,2')}
<ul><li><b>Rút ra:</b> ${m('A')} lớn nhất tại ${u('2,0', 'Hz')} nên ${nw(m('f_0=2{,}0\\ \\mathrm{Hz}'))}: đỉnh tại ${m('f=f_0')}.</li></ul>
<ul><li>Mỗi số đọc sai ${nw(m('\\pm0{,}2\\ \\mathrm{cm}'))}: hai số đọc chỉ chắc khác nhau khi hiệu vượt ${nw(m('2\\times0{,}2=0{,}4\\ \\mathrm{cm}'))}.</li></ul></div>
${ktn([3])}
<h3><i>2</i>Ba loại, nhìn một lượt: Mất – Bù – Theo – Trùng</h3>${tag('3·2')}
<table class="gon"><tr><th style="width:22mm">Loại</th><th>Nguyên nhân</th><th style="width:30mm">Chu kì</th><th style="width:32mm">Biên độ</th></tr>
<tr><td><b>Tắt dần</b> (Mất)</td><td>ma sát tiêu hao cơ năng</td><td>gần như không đổi (cản nhỏ)</td><td>giảm dần</td></tr>
<tr><td><b>Duy trì</b> (Bù)</td><td>bù đúng lúc, một phần chu kì</td><td>bằng chu kì riêng</td><td>không đổi</td></tr>
<tr><td><b>Cưỡng bức</b> (Theo)</td><td>ngoại lực tuần hoàn, liên tục</td><td>bằng chu kì của lực</td><td>theo ${m('F_0')}, lực cản, ${m('|f-f_0|')}</td></tr></table>
<div class="tt-ly"><ul style="margin-top:.6mm"><li>Cưỡng bức có ${m('f=f_0')}: <b>Trùng</b>, tức cộng hưởng (biên độ cực đại).</li></ul>
<ul><li><b>Cộng hưởng có hại:</b> nhà, cầu, bệ máy, khung xe phải có ${f0} khác xa tần số lực. <b>Có lợi:</b> hộp đàn, lò vi sóng.</li></ul></div>
<h3><i>3</i>Ba cái bẫy hay sập</h3>${tag('3·3')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Có ngoại lực nên là cưỡng bức.”</b> Phân biệt bằng lịch đẩy: duy trì chỉ bù một phần nhịp, giữ chu kì riêng; cưỡng bức có lực liên tục, chu kì theo lực.</span></div>
<div class="trap"><span><b>“Lực mạnh là cộng hưởng.”</b> Cộng hưởng do tần số (${m('f=f_0')}), không do lực mạnh; lệch tần số thì biên độ không cực đại.</span></div>
<div class="trap"><span><b>“Tắt chậm vẫn là điều hoà.”</b> Chu kì gần như không đổi, nhưng biên độ giảm nên không còn điều hoà.</span></div></div>
${ktn([4, 5, 6])}
<h3><i>4</i>Bài toán mẫu: tìm tần số riêng và so biên độ</h3>${tag('3·4')}
<div class="tt-ly"><div>
<p style="margin-top:0">Bệ máy chưa biết ${f0}, chịu lực ${nw(m('F=20\\cos(2\\pi ft)\\ \\mathrm N'))}; ${m('F_0')} và lực cản không đổi; sai số đọc ${nw(m('\\pm0{,}2\\ \\mathrm{cm}'))}. a) Tìm ${f0}. b) Ở ${u('16', 'Hz')}, bệ dao động với tần số nào? c) So ${m('A')} lúc ${u('16', 'Hz')} với lúc cộng hưởng.</p>
${bangF(['8', '10', '12', '14', '16'], ['1,0', '2,4', '5,0', '2,4', '1,0'], ' ± 0,2')}
<ul>
<li>a) ${m('A')} lớn nhất ở ${u('12', 'Hz')} nên ${nw(m('f_0=12\\ \\mathrm{Hz}'))}; chỉnh lực tới ${u('12', 'Hz')} thì cộng hưởng.</li>
<li>b) ${u('16', 'Hz')}: lúc ổn định, tần số vật bằng tần số lực.</li>
<li>c) ${u('1,0', 'cm')} so với ${u('5,0', 'cm')}: hiệu ${u('4,0', 'cm')} vượt ${u('0,4', 'cm')} nên khác thật.</li>
</ul></div></div>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Tắt dần: biên độ, cơ năng, chu kì thay đổi thế nào? Vì sao? Ma sát quá lớn thì sao?', 4)}
${cot('<b>2.</b> Duy trì: ngoại lực bù khi nào? Chu kì và biên độ ra sao?', 3)}
${cot('<b>3.</b> Cưỡng bức: viết dạng lực. Khi ổn định, tần số vật bằng gì? Biên độ phụ thuộc gì?', 4)}
${cot('<b>4.</b> Khi nào có cộng hưởng? Lực cản nhỏ, lực cản lớn thì đỉnh thế nào?', 3)}
${cot('<b>5.</b> Một lợi, một hại của cộng hưởng? Tắt dần dùng vào việc gì?', 3)}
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
${thuThach([
    ['★', `Con lắc có ${nw(m('f_0=2\\ \\mathrm{Hz}'))}, lực cưỡng bức có ${nw(m('f=2\\ \\mathrm{Hz}'))}. Có cộng hưởng không? Vì sao?`, 1],
    ['★★', `${nw(m('f_0=5\\ \\mathrm{Hz}'))}, cùng ${m('F_0')} và lực cản. Lần 1 lực có ${nw(m('f=5\\ \\mathrm{Hz}'))}, lần 2 có ${nw(m('f=8\\ \\mathrm{Hz}'))}. Tần số dao động của vật lần 2? Lần nào biên độ lớn hơn?`, 2],
    ['★★', `Con lắc đơn dài ${u('40', 'cm')} treo trong toa tàu, bị giật mỗi khi bánh qua chỗ nối ray; mỗi thanh ray dài ${u('12', 'm')}; ${nw(m('g=9{,}8\\ \\mathrm{m/s^2}'))}. Tàu chạy bao nhiêu km/h thì con lắc dao động mạnh nhất?`, 3],
    ['★★★', `Động cơ chạy ${u('25', 'Hz')} đặt trên bệ có lò xo và ống dầu. Nên chọn bệ có ${nw(m('f_0=25\\ \\mathrm{Hz}'))} hay ${m('8\\ \\mathrm{Hz}')}? Dầu nhớt nhiều hay ít? Vì sao?`, 3],
  ])}
<h3><i>3</i>Mô phỏng PhET</h3>
${phet([
    ['pendulum-lab', 'Phòng thí nghiệm con lắc · màn hình Giới thiệu', wl('Ma sát nhỏ nhất, dự đoán biên độ sau vài chu kì:', 1) + wl('Tăng ma sát, thấy:', 2)],
  ])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Phân biệt tắt dần, duy trì, cưỡng bức ★</h3>${tag('7·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 50mm"><div>Ba con lắc lò xo giống nhau, chu kì riêng ${nw(m('T_0=1{,}0\\ \\mathrm s'))}; đồ thị li độ trong ${u('4', 's')} đầu như hình. (1) kéo lệch ${u('4,0', 'cm')} rồi thả trong không khí; (2) như (1) nhưng mỗi chu kì có cơ cấu cấp đúng phần năng lượng đã mất; (3) đặt trên bệ rung tần số ${u('1,5', 'Hz')}, lực tác dụng liên tục, đã ổn định.</div>${H.d1()}</div>`
  + p2(['Con lắc (1) dao động tắt dần.',
        'Con lắc (2) dao động cưỡng bức vì có cơ cấu tác dụng lực.',
        `Chu kì dao động của con lắc (3) xấp xỉ ${u('0,67', 's')}.`,
        `Chu kì dao động của con lắc (2) bằng ${u('1,0', 's')}.`]), 5)}
${tl('Phần I', `Một con lắc lò xo có chu kì riêng ${u('0,50', 's')} đặt trên bệ rung tần số ${u('3,0', 'Hz')}, bệ tác dụng lực tuần hoàn liên tục, dao động đã ổn định. Phát biểu nào sau đây <b>đúng</b>?`
  + p1([`Dao động duy trì, chu kì ${u('0,50', 's')}.`, `Dao động cưỡng bức, chu kì khoảng ${u('0,33', 's')}.`, `Dao động cưỡng bức, chu kì ${u('0,50', 's')}.`, 'Có cộng hưởng vì có ngoại lực tác dụng.'], true), chon())}
<h3><i>2</i>Dạng 2 · Bảng quét tần số: tìm ${f0}, so biên độ với sai số ★★</h3>${tag('7·2')}
${vd('Phần II', `Cột biển quảng cáo trên bàn rung, cùng một lực, đổi tần số ${m('f')}, đọc biên độ ${m('A')} lúc ổn định (sai số đọc ${nw(m('\\pm0{,}2\\ \\mathrm{cm}'))}):`
  + bangF(['2,0', '3,0', '3,5', '4,0', '5,0', '6,0'], ['3,3', '5,4', '6,0', '5,4', '3,3', '2,2'])
  + p2([`Tần số riêng của cột là ${u('3,5', 'Hz')}.`,
        `Đất rung đều ${u('5,0', 'Hz')} thì cột dao động ${u('3,5', 'Hz')}.`,
        `Đất rung ${u('4,0', 'Hz')} thì ${m('A')} lớn hơn lúc ${u('5,0', 'Hz')}.`,
        `${m('A')} ở ${u('4,0', 'Hz')} và ${u('5,0', 'Hz')} khác nhau không vượt sai số đọc.`]), 3)}
${tl('Phần III', `Giá đỡ trên bàn rung, cùng một lực, đọc biên độ lúc ổn định:` + bangF(['4,0', '5,0', '6,0', '7,0', '8,0'], ['2,0', '3,2', '4,5', '3,2', '2,0'])
  + `Chu kì dao động riêng của giá đỡ bằng bao nhiêu giây? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(2) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Tắt dần: biên độ theo thời gian, cơ năng còn lại ★★</h3>${tag('8·1')}
${vd('Phần III', `Con lắc đơn dao động trong không khí, chu kì xấp xỉ ${u('1,0', 's')}, biên độ ban đầu ${nw(m('A_0=5{,}0\\ \\mathrm{cm}'))}. Biên độ giảm theo ${m('A=A_0e^{-\\beta t}')} với ${nw(m('\\beta=0{,}20\\ \\mathrm{s^{-1}}'))}; ${nw(m('\\ln2\\approx0{,}693'))}. Sau bao nhiêu giây kể từ lúc thả thì biên độ còn một nửa biên độ ban đầu? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, 4)}
${tl('Phần III', `Con lắc trong nước: ${nw(m('A_0=4{,}0\\ \\mathrm{cm}'))}, ${m('A=A_0e^{-\\beta t}')} với ${nw(m('\\beta=0{,}50\\ \\mathrm{s^{-1}}'))}; cơ năng tỉ lệ với ${m('A^2')}. Sau ${u('2,0', 's')}, cơ năng còn bao nhiêu phần trăm cơ năng ban đầu? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Xe qua gờ giảm tốc: vận tốc gây cộng hưởng ★★★</h3>${tag('8·2')}
${vd('Phần III', `Xe con chạy trên đường có các gờ giảm tốc cách đều ${nw(m('L=6{,}0\\ \\mathrm m'))}. Thân xe và lò xo treo dao động thẳng đứng với chu kì riêng ${nw(m('T_0=0{,}80\\ \\mathrm s'))}; mỗi lần qua một gờ, xe bị đẩy một lần; ${nw('1 m/s = 3,6 km/h')}. Xe phải chạy với vận tốc bao nhiêu km/h để thân xe rung mạnh nhất?`, 4)}
${tl('Phần I', `Gờ giảm tốc cách đều ${u('5,0', 'm')}; thân xe có chu kì riêng ${u('0,50', 's')}; ${nw('1 m/s = 3,6 km/h')}. Thân xe rung mạnh nhất khi xe chạy với vận tốc`
  + p1([u('2,8', 'km/h'), u('9,0', 'km/h'), u('10', 'km/h'), u('36', 'km/h')]), lines(1) + chon())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Chọn đệm chống rung: chạy ổn định và lúc khởi động ★★★</h3>${tag('9·1')}
${vd('Phần II', `Máy bơm trên bệ có đệm chống rung, chạy ổn định tạo lực tuần hoàn ${u('20', 'Hz')}; khi khởi động, tần số lực tăng dần từ 0 lên ${u('20', 'Hz')}. Biên độ của bệ: ${m('A(f)=\\dfrac{A_r\\,b}{\\sqrt{(f-f_0)^2+b^2}}')}. Hai đệm cùng ${nw(m('f_0=5{,}0\\ \\mathrm{Hz}'))}: X có ${nw(m('A_r=7{,}5\\ \\mathrm{cm}'))}, ${nw(m('b=0{,}40\\ \\mathrm{Hz}'))}; Y có ${nw(m('A_r=2{,}0\\ \\mathrm{cm}'))}, ${nw(m('b=1{,}5\\ \\mathrm{Hz}'))}. Yêu cầu: chạy ổn định ${m('A\\le0{,}30\\ \\mathrm{cm}')}; lúc khởi động ${m('A\\le3{,}0\\ \\mathrm{cm}')}.`
  + p2([`Lúc chạy ổn định, bệ dao động với tần số ${u('5,0', 'Hz')}.`,
        `Lúc chạy ổn định, biên độ của bệ trên đệm X xấp xỉ ${u('0,20', 'cm')}.`,
        `Lúc khởi động, biên độ lớn nhất của bệ trên đệm X là ${u('7,5', 'cm')}.`,
        'Nên chọn đệm X.']), 5)}
${tl('Phần III', `Bệ có ${nw(m('f_0=4{,}0\\ \\mathrm{Hz}'))}, ${nw(m('A_r=3{,}0\\ \\mathrm{cm}'))}, ${nw(m('b=0{,}50\\ \\mathrm{Hz}'))} (công thức ${m('A(f)')} như ví dụ). Biên độ của bệ khi tần số lực bằng ${u('4,5', 'Hz')} là bao nhiêu xentimét? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(3) + p3())}
<h3><i>6</i>Bài tổng hợp: con lắc trên giá có mô-tơ</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–5', `Con lắc lò xo có chu kì riêng ${u('0,50', 's')}. Thả trong không khí, biên độ giảm theo ${m('A=A_0e^{-\\beta t}')} với ${nw(m('\\beta=0{,}10\\ \\mathrm{s^{-1}}'))}; cơ năng tỉ lệ với ${m('A^2')}. Sau đó gắn mô-tơ tác dụng lực tuần hoàn liên tục lên con lắc, giữ nguyên độ lớn lực, đổi được tần số.`
  + p2(['Khi chưa có mô-tơ, con lắc dao động tắt dần.',
        `Mô-tơ tạo lực ${u('3,0', 'Hz')}; khi ổn định, con lắc dao động với tần số ${u('2,0', 'Hz')}.`,
        `Giảm tần số lực từ ${u('3,0', 'Hz')} xuống ${u('2,0', 'Hz')} thì biên độ ổn định tăng.`,
        `Khi chưa có mô-tơ, sau ${u('10', 's')} cơ năng còn khoảng ${nw('37 %')} cơ năng ban đầu.`]), lines(5))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: B &nbsp;|&nbsp; D2: 0,17 &nbsp;|&nbsp; D3: 14 &nbsp;|&nbsp; D4: D &nbsp;|&nbsp; D5: 2,1 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
