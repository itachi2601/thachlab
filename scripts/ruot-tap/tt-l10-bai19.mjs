// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs, tt-l10-bai17.mjs) cho VL10 Bài 19 · Lực cản và lực nâng (lesson 64).
// Nội dung theo content/lesson-samples/l10-luc-can-luc-nang/theory.src.html (bản khớp SGK KNTT 17/12: mở bài hai tờ giấy, hành trang H1–H2,
// II.1 lực cản + thí nghiệm phễu giấy (bảng 4 chồng phễu), II.2 ba giai đoạn + nhảy dù, II.3 lực nâng + bảng lực cản/lực nâng, II.4 lực đẩy
// Archimedes + thí nghiệm bình tràn, II.5 chênh lệch áp suất, II.6 nổi/lơ lửng/chìm, ba bẫy, bài toán mẫu khối nhôm + đổi chiều, tl-quiz Câu 1–6).
// Không có scripts/data/bai-tap-mau/64.json → 4 dạng theo bài tập mẫu của ruột tập cũ (quả cầu chìm, bung dù, lực kế tìm ρ chất lỏng) + dạng vật nổi
// (thử thách ★★ của web), mỗi dạng một Ví dụ + một Tự làm (số liệu mới), đề theo cấu trúc đề Bộ.
// Số liệu ví dụ trong hộp bẫy khác các câu Kiểm tra nhanh ngay sau (Bẫy 1: hạt mưa, không số ↔ Câu 5: dù 5 m/s; Bẫy 2: bóng 4,0/0,5 dm³ ↔ Câu 6: gỗ 2,0/1,2 dm³).
// Thay số mục II.4 dùng viên đá 30 cm³ (không lộ 0,98 N của thí nghiệm bình tràn cùng trang).
// PhET projectile-motion (màn Lực cản) ở trang 6; QR ba video thí nghiệm (phễu giấy, nhảy dù, bình tràn) đặt ngay tại mục thí nghiệm để dồn trang.
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_DO=1 RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai19.mjs → out/ruot-tap-vl10-bai19-tomtat.pdf
import { hinhL10b19 as H } from './hinh-l10-bai19.mjs';

export const traTT = 'hành trang 1·1 · lực cản 1·2 · phễu giấy 1·3 · ba giai đoạn 2·1 · nhảy dù 2·2 · lực nâng 2·3 · Archimedes 3·1 · bình tràn 3·2 · chênh áp suất 3·3 · nổi, chìm 3·4 · bẫy 3·5 · bài toán mẫu 3·6 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  // Ví dụ: dòng lấp đáy trang tối đa +1 so với bài giải mẫu
  const vd = (phan, de, k) => T.vd(phan, de, k).replace('class="mau gian"', `class="mau gian" data-gian="${k ? 1 : 0}"`);
  const nw = (s) => `<span class="nw">${s}</span>`;
  const sm = (fig, w = 40) => fig.replace('<figure class="fig"', `<figure class="fig" style="width:${w}mm;justify-self:end"`);
  const u = (s) => nw(m(s));
  const N = (x) => u(`${x}\\ \\mathrm N`), kg = (x) => u(`${x}\\ \\mathrm{kg}`);
  const ms = (x) => u(`${x}\\ \\mathrm{m/s}`), ms2 = (x) => u(`${x}\\ \\mathrm{m/s^2}`);
  const m3 = (x) => u(`${x}\\ \\mathrm{m^3}`), dm3 = (x) => u(`${x}\\ \\mathrm{dm^3}`), cm3 = (x) => u(`${x}\\ \\mathrm{cm^3}`);
  const kgm3 = (x) => u(`${x}\\ \\mathrm{kg/m^3}`);
  const gg = (x) => u(`g=${x}\\ \\mathrm{m/s^2}`);
  const g10 = gg(10);
  const gp = (x) => nw(`(${m(`g=${x}\\ \\mathrm{m/s^2}`)})`);
  const rn = nw(`${m('\\rho')}<sub>nước</sub> ${m('=1000\\ \\mathrm{kg/m^3}')}`);
  // QR video thí nghiệm đặt ngay tại thí nghiệm (dồn trang lý thuyết, trang 6 chỉ còn PhET)
  const qv = (f, ten, nhin) => phet([[`https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-luc-can-luc-nang-${f}.mp4`, ten, `<div>${nhin}</div>`]]);
  // Tự làm Phần I: khung không kéo quá ~4 dòng (lấp đáy tối đa tới 4 dòng)
  const tl1 = (de, k) => tl('Phần I', de, wl('Lời giải ngắn:', k) + chon()).replace('class="tl gian"', `class="tl gian" data-gian="${4 - k}"`);
  const ul = (s) => `<div class="tt-ly"><ul style="margin-top:0">${s}</ul></div>`;
  // Kiểm tra nhanh: chép H1–H2 (hành trang) và tl-quiz Câu 1–6 của theory.src.html, đánh số lại theo thứ tự in, không in đáp án;
  // phương án viết lại cho dài xấp xỉ nhau.
  const ktn = ktnTu({
    1: { de: `${u('5')} lít bằng bao nhiêu mét khối?`, ops: [m3('5\\cdot10^{-3}'), m3('5\\cdot10^{-6}'), m3('5\\cdot10^{-2}'), m3('5')] },
    2: { de: `Áp suất do nước ${nw(`(${m('\\rho=1000\\ \\mathrm{kg/m^3}')})`)} gây ra ở độ sâu ${u('3\\ \\mathrm m')} là bao nhiêu? Lấy ${g10}.`,
      ops: [u('3\\,000\\ \\mathrm{Pa}'), u('30\\,000\\ \\mathrm{Pa}'), u('3\\,333\\ \\mathrm{Pa}'), u('30\\ \\mathrm{Pa}')] },
    3: { de: 'Vận động viên đua xe đạp cúi gập người trên ghi-đông, mặc đồ bó sát, đội mũ thuôn dài. Mục đích chính là',
      ops: ['tăng trọng lượng để ép bánh xe xuống mặt đường.', 'giảm ma sát giữa lốp xe và mặt đường nhựa.', 'giảm lực cản không khí nhờ dáng thuôn, ít hứng gió.', 'tăng lực đẩy Archimedes của không khí lên người.'], doc: true },
    4: { de: 'Thép có khối lượng riêng gấp gần 8 lần nước, vậy mà tàu thép vẫn nổi. Lí do đúng là',
      ops: ['thép đóng tàu là loại thép đặc biệt, nhẹ hơn nước.', 'khi tàu nổi yên, lực đẩy Archimedes lớn hơn trọng lượng tàu.', 'không khí phía trên nâng phần thân tàu nằm trên mặt nước.', 'thân rỗng chiếm chỗ nhiều nước; nổi yên thì lực đẩy bằng trọng lượng.'], doc: true },
    5: { de: `Người nhảy dù đã mở dù, đang rơi đều ${ms(5)} (bỏ qua lực đẩy Archimedes của không khí). Nhận xét đúng là`,
      ops: ['lực cản bằng trọng lượng người và dù; hợp lực bằng 0.', 'không còn lực nào tác dụng lên người và dù nữa.', 'lực cản lớn hơn trọng lượng, nên người không nhanh thêm.', 'lực cản nhỏ hơn trọng lượng, vì người vẫn đang đi xuống.'], doc: true },
    6: { de: `Khối gỗ thể tích ${dm3('2{,}0')} nổi trên nước, phần chìm ${dm3('1{,}2')}. Lấy ${rn}, ${g10}. Lực đẩy Archimedes là`,
      ops: [N(20), N('12\\,000'), N(8), N(12)] },
    7: { de: `Quả nặng chìm hẳn trong bể được hạ từ độ sâu ${u('20\\ \\mathrm{cm}')} xuống ${u('60\\ \\mathrm{cm}')} (chưa chạm đáy). Lực đẩy Archimedes lên nó`,
      ops: ['tăng gấp 3, vì độ sâu tăng gấp 3.', 'không đổi, vì thể tích phần chìm không đổi.', 'giảm, vì nước phía trên đè nặng hơn.', 'tăng thêm, vì cộng thêm áp suất khí quyển.'], doc: true },
    8: { de: `Vẫn khối nhôm ấy (${N('5{,}4')} ngoài không khí), nhưng chỉ nhúng một nửa thể tích vào nước. Lực kế chỉ`,
      ops: [N('3{,}4'), N('1{,}0'), N('4{,}4'), N('5{,}4')] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán hai tờ giấy, hành trang, lực cản, thí nghiệm phễu giấy -->
<section class="page">
${head('BÀI 19 · LỰC CẢN VÀ LỰC NÂNG', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu được đặc điểm <b>lực cản</b> của chất lưu; mô tả ba giai đoạn vật rơi trong không khí</div>
<div style="margin:.3mm 0"><span class="ck"></span>Viết và dùng công thức <b>lực đẩy Archimedes</b>; giải thích bằng chênh lệch áp suất</div>
<div style="margin:.3mm 0"><span class="ck"></span>Biết khi nào vật nổi, lơ lửng hay chìm</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Hai tờ A4 giống hệt nhau: một tờ vo tròn, tờ kia để phẳng, thả cùng lúc, cùng độ cao. Viên giấy chạm sàn trước, tờ phẳng chao lượn mãi mới rơi. Vì sao tờ phẳng rơi chậm hơn hẳn?</p>
<div class="opt"><span class="b">A</span><span>Viên giấy vo tròn nặng hơn tờ giấy để phẳng.</span></div>
<div class="opt"><span class="b">B</span><span>Không khí cản tờ phẳng mạnh hơn, vì nó hứng gió trên diện tích lớn.</span></div>
<div class="opt"><span class="b">C</span><span>Trái Đất hút tờ phẳng yếu hơn, vì nó trải rộng ra.</span></div>
<div class="opt"><span class="b">D</span><span>Lực đẩy Archimedes của không khí lên tờ phẳng lớn hơn.</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.haiTo()}</div>
<h3><i>3</i>Hành trang (KHTN 8)</h3>${tag('1·1')}
${ul(`<li>${u('1')} lít ${u('=1\\ \\mathrm{dm^3}=10^{-3}\\ \\mathrm{m^3}')}; ${u('1\\ \\mathrm{cm^3}=1\\ \\mathrm{ml}=10^{-6}\\ \\mathrm{m^3}')}.</li>`)}
${ul(`<li>Khối lượng riêng ${u('\\rho=\\dfrac{m}{V}')}; áp suất chất lỏng ở độ sâu ${m('h')}: ${u('p=\\rho gh')} (KHTN 8 viết ${u('p=d\\cdot h')}, ${u('d=10\\rho')}).</li>`)}
${ktn([1, 2])}
<h3><i>4</i>Lực cản của chất lưu</h3>${tag('1·2')}
${ul('<li><b>Chất lưu</b> là chất lỏng và chất khí (nước, dầu, không khí…): những chất chảy được.</li>')}
${ul('<li>Vật chuyển động trong chất lưu luôn chịu <b>lực cản</b>. <b>Điểm đặt:</b> vẽ tại trọng tâm vật.</li>')}
${ul('<li><b>Phương, chiều:</b> cùng phương, ngược chiều chuyển động của vật.</li>')}
${ul('<li><b>Độ lớn:</b> phụ thuộc hình dạng và tốc độ của vật.</li>')}
${ul('<li>Ngồi xe máy, xoè tay chắn gió bị đẩy mạnh, nghiêng tay thì nhẹ hẳn; xe càng nhanh, đẩy càng mạnh. Cá heo, tàu cao tốc có thân thuôn để giảm lực cản.</li>')}
<h3><i>5</i>Thí nghiệm: phễu giấy rơi</h3>${tag('1·3')}
${ul(`<li><b>Làm:</b> thả phễu giấy (khuôn nướng bánh) từ cao ${u('2{,}5\\ \\mathrm m')}, quay video chậm, đo thời gian ${m('t')} rơi đoạn ${u('1{,}50\\ \\mathrm m')} cuối (đoạn này phễu đã rơi đều). Chồng 1, 2, 3, 4 phễu lồng khít (trọng lượng gấp 1, 2, 3, 4); mỗi chồng thả 3 lượt, lấy trung bình.</li>`)}
${ul(`<li><b>Quan sát:</b> số liệu mẫu. Tính ${u('v=1{,}50/t')} và ${u('v^2/n')} (${m('n')}: số phễu), điền các ô trống.</li>`)}
<table class="gon"><tr><th>Số phễu ${m('n')}</th><td>1</td><td>2</td><td>3</td><td>4</td></tr>
<tr><th>${m('t')} (s)</th><td>1,38</td><td>0,95</td><td>0,80</td><td>0,67</td></tr>
<tr><th>${m('v')} (m/s)</th><td>1,09</td><td></td><td>1,88</td><td></td></tr>
<tr><th>${m('v^2/n')}</th><td>1,19</td><td></td><td>1,18</td><td></td></tr></table>
${ul('<li><b>Rút ra:</b> khi rơi đều, lực cản so với trọng lượng thế nào? Trọng lượng gấp 4 thì tốc độ rơi đều gấp mấy? Lực cản tăng theo tốc độ ra sao?</li>')}
${wl('', 3)}
${qv('02-20261127', 'Video: chồng phễu giấy rơi đều', 'Nhìn vào: so mũi tên lực cản lên 1 phễu và lên 4 phễu.')}
${ktn([3])}
${foot(1)}</section>

<!-- TRANG 2: ba giai đoạn, nhảy dù, lực nâng -->
<section class="page">
${head('VẬT RƠI TRONG KHÔNG KHÍ · LỰC NÂNG')}
<h3><i>1</i>Vật rơi trong không khí: ba giai đoạn</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div><ul style="margin-top:0">
<li><b>Giai đoạn 1</b> (rất ngắn): vừa thả, ${m('v')} nhỏ nên lực cản gần bằng 0; gần như nhanh dần đều, ${u('a\\approx g')}.</li>
<li><b>Giai đoạn 2:</b> ${m('v')} tăng, lực cản tăng dần, hợp lực giảm nên gia tốc giảm: tốc độ vẫn tăng nhưng tăng chậm dần.</li>
<li><b>Giai đoạn 3:</b> lực cản bằng trọng lượng, hợp lực bằng 0: rơi đều với <b>tốc độ giới hạn</b> ${m('v_{gh}')}.</li>
<li>Ghi 1, 2, 3 vào ba ô trên đồ thị cho đúng giai đoạn.</li>
</ul></div>${H.vt('Đường liền: vật rơi trong không khí. Đường đứt: rơi tự do.')}</div>
<h3><i>2</i>Ví dụ: người nhảy dù</h3>${tag('2·2')}
${ul('<li><b>Chưa mở dù:</b> người nằm sấp rơi qua ba giai đoạn trên, rồi rơi đều (số liệu minh hoạ: sau khoảng 12 s tốc độ cỡ 50 m/s, không tăng nữa).</li>')}
${ul('<li><b>Dù vừa bung:</b> lực cản tăng vọt, lớn hơn trọng lượng; hợp lực hướng lên, ngược chiều vận tốc nên người rơi chậm dần.</li>')}
${ul('<li><b>Rơi đều trở lại</b> khi lực cản giảm về bằng trọng lượng, với tốc độ giới hạn nhỏ hơn nhiều. Cùng một người, dù càng rộng thì tốc độ giới hạn càng nhỏ.</li>')}
${qv('04-20261202', 'Video: người nhảy dù, bung dù thì sao?', 'Nhìn vào: bung dù thì chuyển động đổi ra sao?')}
<h3><i>3</i>Lực nâng của chất lưu</h3>${tag('2·3')}
${ul('<li><b>Khinh khí cầu:</b> lực đẩy Archimedes của không khí lớn hơn trọng lượng cả khí cầu nên bay lên. Khí nóng loãng hơn, nên khối khí trong bóng nhẹ hơn khối không khí lạnh cùng thể tích bên ngoài; tắt lửa, khí nguội, khí cầu hạ xuống.</li>')}
${ul('<li><b>Máy bay:</b> lực nâng khác loại, do không khí chuyển động qua cánh, nên phải chạy đủ nhanh mới cất cánh.</li>')}
${ul(`<li><b>Thay số:</b> máy bay ${u('300')} tấn bay ngang đều, lực nâng cân bằng trọng lượng: ${u('F_n=mg=3\\cdot10^5\\cdot10=3\\cdot10^6\\ \\mathrm N')}.</li>`)}
<table class="gon"><tr><th></th><th>Lực cản</th><th>Lực nâng</th></tr>
<tr><td>Hướng</td><td>ngược chiều chuyển động</td><td>hướng lên, chống lại trọng lực</td></tr>
<tr><td>Khi nào có</td><td>chỉ khi vật chuyển động trong chất lưu</td><td>cả khi vật đứng yên (lực đẩy Archimedes)</td></tr>
<tr><td>Vai trò</td><td>làm vật chậm lại</td><td>giữ vật nổi, giúp vật bay lên</td></tr></table>
${foot(2)}</section>

<!-- TRANG 3: lực đẩy Archimedes, bình tràn, chênh áp suất, nổi/chìm, ba bẫy, bài toán mẫu, đời sống -->
<section class="page">
${head('LỰC ĐẨY ARCHIMEDES · NỔI, LƠ LỬNG, CHÌM')}
<h3><i>1</i>Lực đẩy Archimedes</h3>${tag('3·1')}
${ul('<li>Có trong mọi chất lưu; dưới đây xét chất lỏng. <b>Điểm đặt:</b> trọng tâm phần chất lỏng bị vật chiếm chỗ.</li>')}
${ul('<li><b>Phương:</b> thẳng đứng. <b>Chiều:</b> từ dưới lên. <b>Độ lớn:</b> bằng trọng lượng phần chất lỏng bị vật chiếm chỗ.</li>')}
<div class="fx"><div class="ten">Lực đẩy Archimedes</div>
<div class="fxl">${m('F_A=\\rho gV=dV')}</div>
<ul class="dn"><li><span class="ky">${m('\\rho')}</span><span>khối lượng riêng của chất lỏng (kg/m³)</span></li><li><span class="ky">${m('V')}</span><span>thể tích phần chất lỏng bị chiếm chỗ (m³)</span></li><li><span class="ky">${m('d')}</span><span>trọng lượng riêng của chất lỏng, ${u('d=\\rho g')} (N/m³)</span></li></ul></div>
${ul(`<li><b>Áp dụng:</b> vật nhúng một phần hay toàn bộ trong chất lưu đứng yên; ${m('V')} chỉ tính phần chìm.</li>`)}
${ul(`<li><b>Thay số:</b> viên đá ${cm3(30)} chìm hẳn trong nước, ${gg('9{,}8')}: ${u('F_A=1000\\cdot9{,}8\\cdot30\\cdot10^{-6}\\approx0{,}29\\ \\mathrm N')}.</li>`)}
<h3><i>2</i>Thí nghiệm: lực kế và bình tràn</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 48mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> treo khối nhôm ${cm3(100)} vào lực kế, nhúng dần vào bình nước đầy tới miệng, hứng nước tràn ra cốc ${gp('9{,}8')}.</li>
<li><b>Quan sát:</b> lực kế chỉ ${N('2{,}65')} ngoài không khí, ${N('2{,}16')} khi chìm một nửa, ${N('1{,}67')} khi chìm hẳn; hạ sâu thêm vẫn ${N('1{,}67')}. Chìm hẳn: nước tràn ra ${cm3(100)}, nặng ${N('0{,}98')}.</li>
</ul></div>${H.binhTran()}</div>
${ul('<li><b>Xử lí:</b> tính độ giảm số chỉ lực kế khi chìm hẳn, so với trọng lượng nước tràn ra.</li>')}
${wl('', 2)}
${ul('<li><b>Rút ra:</b> lực đẩy đổi theo phần chìm hay theo độ sâu?</li>')}
${wl('', 1)}
${qv('03-20261127', 'Video: lực kế, khối nhôm và bình tràn', 'Nhìn vào: so độ giảm số chỉ lực kế với nước tràn ra.')}
<h3><i>3</i>Vì sao có lực đẩy: chênh lệch áp suất (mở rộng)</h3>${tag('3·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>Áp suất ở độ sâu ${m('h')}: ${u('p=p_0+\\rho gh')} (${m('p_0')}: áp suất khí quyển).</li>
<li>Hai điểm chênh nhau độ sâu ${m('\\Delta h')}: ${u('\\Delta p=\\rho g\\Delta h')}, không phụ thuộc ${m('p_0')}.</li>
<li>Khối hộp đáy ${m('S')}, cao ${m('\\Delta h')} chìm trong chất lỏng: mặt dưới sâu hơn nên ${u('F_2>F_1')}; các mặt bên cân bằng nhau.</li>
<li>${u('F_2-F_1=\\Delta p\\cdot S=\\rho g\\Delta h\\,S=\\rho gV')}: đó chính là ${m('F_A')}.</li>
</ul></div>${H.hopApSuat()}</div>
<h3><i>4</i>Nổi, lơ lửng hay chìm (ôn KHTN 8)</h3>${tag('3·4')}
<table class="gon"><tr><th>Khi vật chìm hẳn</th><th>Vật sẽ</th></tr>
<tr><td>${m('P>F_A')}</td><td>chìm xuống đáy</td></tr>
<tr><td>${m('P=F_A')}</td><td>lơ lửng trong chất lỏng</td></tr>
<tr><td>${m('P<F_A')}</td><td>nổi lên, tới khi ${m('F_A')} của phần chìm bằng ${m('P')}</td></tr></table>
${ul(`<li>Khi đã nổi yên trên mặt: ${u('F_A=P')}, không lớn hơn; ${m('V')} trong ${m('F_A')} là thể tích phần chìm.</li>`)}
${ktn([4])}
<h3><i>5</i>Ba cái bẫy hay sập</h3>${tag('3·5')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Rơi đều là hết lực.”</b> Trọng lực không bao giờ tắt. Hạt mưa rơi đều: lực cản bằng trọng lượng, hợp lực bằng 0, nên vận tốc không đổi.</span></div>
<div class="trap"><span><b>“Lấy ${m('\\rho')} của vật, ${m('V')} cả vật.”</b> ${m('\\rho')} là của chất lỏng; ${m('V')} là phần chìm, đổi ra m³. Quả bóng ${dm3('4{,}0')} nổi, chìm ${dm3('0{,}5')}: ${u('F_A=1000\\cdot10\\cdot0{,}5\\cdot10^{-3}=5\\ \\mathrm N')}, không phải ${N(40)}.</span></div>
<div class="trap"><span><b>“Càng sâu, lực đẩy càng lớn.”</b> Áp suất tăng theo độ sâu, nhưng ${u('F_A=\\rho gV')} không có ${m('h')}: chìm hẳn rồi, sâu mấy cũng thế.</span></div></div>
${ktn([5])}
${ktn([6, 7])}
<h3><i>6</i>Bài toán mẫu: khối nhôm treo lực kế</h3>${tag('3·6')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>Một khối nhôm đặc treo vào lực kế, ngoài không khí lực kế chỉ ${N('5{,}4')}. Nhúng khối nhôm chìm hoàn toàn trong nước. Khối lượng riêng của nhôm ${kgm3(2700)}, của nước ${kgm3(1000)}, ${g10}. Tìm thể tích khối nhôm, lực đẩy Archimedes và số chỉ lực kế.</li>
</ul></div>${H.nhomLucKe()}</div>
${ul(`<li>Khối lượng: ${u('m=P/g=0{,}54\\ \\mathrm{kg}')}.</li>`)}
${ul(`<li>Thể tích: ${u('V=m/\\rho_v=0{,}54/2700=2\\cdot10^{-4}\\ \\mathrm{m^3}')}; chìm hoàn toàn nên phần chìm bằng ${m('V')}.</li>`)}
${ul(`<li>Lực đẩy: ${u('F_A=1000\\cdot10\\cdot2\\cdot10^{-4}=2\\ \\mathrm N')}.</li>`)}
${ul(`<li>Vật đứng yên: ${u('T+F_A=P')}, nên ${u('T=5{,}4-2=3{,}4\\ \\mathrm N')}.</li>`)}
${ul(`<li><b>Tự kiểm:</b> ${u('P/F_A=2{,}7')}, đúng bằng tỉ số khối lượng riêng nhôm/nước.</li>`)}
${ul(`<li><b>Đổi chiều:</b> biết vật nặng ${N('5{,}4')} ngoài không khí, chìm hẳn trong nước lực kế chỉ ${N('3{,}4')}: ${u('F_A=2\\ \\mathrm N')}, ${u('V=F_A/(\\rho g)=2\\cdot10^{-4}\\ \\mathrm{m^3}')}, ${u('\\rho_v=0{,}54/(2\\cdot10^{-4})=2700\\ \\mathrm{kg/m^3}')}: nhôm. Cách này kiểm vật liệu mà không cần đo kích thước.</li>`)}
${ktn([8])}
<h3><i>7</i>Đời sống</h3>
${ul('<li><b>Ô tô, tàu cao tốc:</b> mũi thuôn, gầm phẳng để giảm lực cản, đỡ tốn nhiên liệu.</li>')}
${ul('<li><b>Dù hãm:</b> máy bay chiến đấu, xe đua bung dù phía sau để tăng lực cản, dừng nhanh hơn.</li>')}
${ul('<li><b>Tàu ngầm:</b> bơm nước vào hoặc ra khoang dằn để lặn, lơ lửng, nổi.</li>')}
${ul('<li><b>Phao cứu sinh:</b> thể tích lớn, nhẹ; chìm một phần nhỏ đã đủ đẩy cả người lên.</li>')}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell, 6 câu theo các ô Chốt mục + Trả bài) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Nêu đặc điểm lực cản của chất lưu: điểm đặt, phương, chiều, độ lớn phụ thuộc gì?', 3)}
${cot('<b>2.</b> Vật rơi trong không khí trải qua mấy giai đoạn? Kể tên và nêu lực cản, gia tốc ở mỗi giai đoạn.', 4)}
${cot('<b>3.</b> Viết công thức lực đẩy Archimedes; nêu tên và đơn vị của từng kí hiệu.', 3)}
${cot('<b>4.</b> Lực đẩy Archimedes đặt ở đâu, hướng nào?', 2)}
${cot('<b>5.</b> Độ chênh áp suất giữa hai điểm trong chất lỏng phụ thuộc gì? Vì sao có lực đẩy?', 3)}
${cot('<b>6.</b> Khi nào vật nổi, lơ lửng, chìm? Vật nổi yên thì lực đẩy bằng bao nhiêu?', 3)}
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
    ['★', `Người và dù tổng ${kg(80)} đang rơi đều. Lấy ${g10}, bỏ qua lực đẩy của không khí. Lực cản bằng bao nhiêu?`, 2],
    ['★★', `Khối gỗ ${nw(`${m('\\rho')}<sub>gỗ</sub> ${m('=600\\ \\mathrm{kg/m^3}')}`)} nổi yên trên nước ${rn}. Phần chìm chiếm bao nhiêu phần trăm thể tích khối gỗ?`, 3],
    ['★★★', `Băng ${kgm3(920)} nổi trên nước biển ${kgm3(1030)}. Vì sao người ta nói “chỉ thấy phần nổi của tảng băng”? Phần nổi trên mặt nước chiếm bao nhiêu phần trăm thể tích tảng băng?`, 4],
  ])}
<h3><i>3</i>Mô phỏng</h3>
${phet([['projectile-motion', 'PhET: Chuyển động ném, màn Lực cản', wl('Dự đoán: tích ô Sức cản không khí, quỹ đạo ngắn hơn hay dài hơn?', 1) + wl('Thấy:', 2)]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Tính lực đẩy Archimedes ★</h3>${tag('7·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Một quả cầu thể tích ${cm3(400)} treo bằng sợi dây, nhúng chìm hoàn toàn trong nước biển có khối lượng riêng ${kgm3(1030)}. Lấy ${g10}.</div>${sm(H.cauBien(''), 40)}</div>`
  + p2([`Thể tích quả cầu là ${m3('4\\cdot10^{-4}')}.`,
        `Lực đẩy Archimedes tác dụng lên quả cầu là ${N('4{,}12')}.`,
        'Hạ quả cầu sâu thêm (vẫn chưa chạm đáy) thì lực đẩy Archimedes tăng.',
        `Nếu chỉ một nửa thể tích quả cầu chìm trong nước biển thì lực đẩy là ${N('2{,}06')}.`]), 4)}
${tl1(`Một viên bi sắt thể tích ${cm3(250)} chìm hoàn toàn trong nước, ${rn}, ${g10}. Lực đẩy Archimedes tác dụng lên viên bi là`
  + p1([N('0{,}25'), N('2{,}5'), N(25), N('2\\,500')]), 2)}
<h3><i>2</i>Dạng 2 · Vật rơi trong không khí: hợp lực, gia tốc ★★</h3>${tag('7·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 36mm"><div>Người nhảy dù cùng dù có tổng khối lượng ${kg(75)} đang rơi thẳng đứng. Ngay sau khi bung dù, lực cản của không khí hướng lên, độ lớn ${N('2\\,250')}. Bỏ qua lực đẩy Archimedes của không khí; ${g10}.</div>${sm(H.bungDu(''), 36)}</div>`
  + p2([`Trọng lượng của người và dù là ${N(750)}.`,
        `Ngay sau khi bung dù, hợp lực có độ lớn ${N('1\\,500')}, hướng lên.`,
        `Ngay sau khi bung dù, người rơi nhanh dần với gia tốc ${ms2(20)}.`,
        `Khi người rơi đều trở lại, lực cản của không khí là ${N(750)}.`]), 5)}
${tl('Phần III', `Người cùng dù có tổng khối lượng ${kg(90)} rơi thẳng đứng, chưa mở dù. Lúc tốc độ còn nhỏ, lực cản của không khí là ${N(540)}. Bỏ qua lực đẩy của không khí; ${g10}. Gia tốc của người lúc đó là bao nhiêu ${m('\\mathrm{m/s^2}')}?`, lines(3) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Lực kế khi nhúng vật vào chất lỏng ★★</h3>${tag('8·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Một khối đồng đặc treo vào lực kế; ngoài không khí lực kế chỉ ${N('8{,}9')}. Nhúng chìm hoàn toàn khối đồng vào một chất lỏng thì lực kế chỉ ${N('8{,}1')}. Khối lượng riêng của đồng ${kgm3('8\\,900')}, của nước ${kgm3('1\\,000')}; ${g10}; bỏ qua lực đẩy của không khí.</div>${sm(H.dongLong(''), 40)}</div>`
  + p2([`Thể tích khối đồng là ${m3('10^{-4}')}.`,
        `Lực đẩy Archimedes của chất lỏng lên khối đồng là ${N('8{,}1')}.`,
        `Khối lượng riêng của chất lỏng là ${kgm3(800)}.`,
        `Nhúng chìm hoàn toàn khối đồng trong nước thì lực kế chỉ ${N('7{,}9')}.`]), 5)}
${tl1(`Một vật treo vào lực kế, ngoài không khí lực kế chỉ ${N('6{,}0')}; nhúng chìm hoàn toàn trong nước thì lực kế chỉ ${N('4{,}0')}. Lấy ${rn}, ${g10}; bỏ qua lực đẩy của không khí. Khối lượng riêng của vật là`
  + p1([kgm3('2\\,000'), kgm3('1\\,500'), kgm3('3\\,000'), kgm3('333')]), 3)}
<h3><i>4</i>Dạng 4 · Vật nổi yên trên mặt chất lỏng ★★★</h3>${tag('8·2')}
${vd('Phần II', `Một khối gỗ đặc thể tích ${dm3('4{,}0')}, khối lượng riêng ${kgm3(700)}, thả vào nước ${nw(`(${rn})`)}; khối gỗ nổi yên trên mặt nước. Lấy ${g10}.`
  + p2(['Khi khối gỗ nổi yên, lực đẩy Archimedes lớn hơn trọng lượng khối gỗ.',
        `Trọng lượng của khối gỗ là ${N(28)}.`,
        `Thể tích phần gỗ chìm trong nước là ${dm3('2{,}8')}.`,
        `Muốn khối gỗ vừa ngập hết trong nước, cần đặt lên nó một vật có khối lượng ít nhất ${kg('1{,}2')}.`]), 5)}
${tl('Phần III', `Một khối gỗ đặc thể tích ${dm3('3{,}0')} nổi yên trên mặt nước, phần nổi trên mặt nước có thể tích ${dm3('1{,}1')}. Lấy ${rn}. Khối lượng riêng của gỗ là bao nhiêu ${m('\\mathrm{kg/m^3}')} (làm tròn kết quả đến hàng đơn vị)?`, lines(3) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Bài tổng hợp: khối nhựa trong nước, dầu và nước muối</h3>${tag('9·1')}
${tl('Phần II · gộp dạng 1, 3, 4', `Một khối nhựa đặc treo vào lực kế; ngoài không khí lực kế chỉ ${N('3{,}0')}. Nhúng chìm hoàn toàn khối nhựa trong nước ${nw(`(${rn})`)} thì lực kế chỉ ${N('0{,}5')}. Lấy ${g10}; bỏ qua lực đẩy của không khí.`
  + p2([`Lực đẩy Archimedes của nước lên khối nhựa là ${N('2{,}5')}.`,
        `Khối lượng riêng của khối nhựa là ${kgm3('1\\,500')}.`,
        `Nhúng chìm hoàn toàn khối nhựa trong dầu có khối lượng riêng ${kgm3(800)} thì lực kế chỉ ${N('1{,}0')}.`,
        `Tháo khối nhựa khỏi lực kế rồi thả vào nước muối có khối lượng riêng ${kgm3('1\\,250')} thì khối nhựa nổi lên.`]), lines(6))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: B &nbsp;|&nbsp; D2: 4 &nbsp;|&nbsp; D3: C &nbsp;|&nbsp; D4: 633 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Đúng</div>
${foot(9)}</section>`;
};
