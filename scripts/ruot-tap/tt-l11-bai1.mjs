// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL11 Bài 1 · Dao động điều hoà (lesson 20).
// Nội dung theo content/lesson-samples/l11-dao-dong-dieu-hoa/theory.src.html (bản khớp SGK KNTT 17/12) + scripts/data/bai-tap-mau/20.json (5 dạng).
// Hình dùng lại hinh-l11-bai1.mjs (không thêm hình mới). PhET: Masses and Springs (bản tiếng Việt, đã kiểm 200 ngày 18/12/2026).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026 (math.cos theo radian).
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai1.mjs → out/ruot-tap-vl11-bai1-tomtat.pdf
import { hinhL11b1 as H } from './hinh-l11-bai1.mjs';

export const traTT = 'dao động cơ 1·1 · tuần hoàn 1·2 · đồ thị x–t 2·1 · phương trình 2·2 · chuyển động tròn đều 3·1 · bẫy 3·2 · bài toán mẫu 3·3 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const w = m('\\omega'), ph = m('\\varphi');
  const PT = m('x=A\\cos(\\omega t+\\varphi)');
  // Kiểm tra nhanh: chép các câu tự kiểm (tl-quiz) của theory.src.html theo thứ tự trong bài, không in đáp án
  const ktn = ktnTu({
    1: { de: 'Chuyển động nào là dao động tuần hoàn?', ops: ['Lá cờ bay phần phật trong gió.', 'Quả lắc đồng hồ cứ 2 s lại qua đáy theo cùng chiều.', 'Quả bóng nảy, mỗi lần nảy thấp hơn lần trước.', 'Chiếc lá rơi lắc lư xuống đất.'], doc: true },
    2: { de: `Dây đàn dao động ${nw('440 lần')} trong 1 s. Chu kì của nó là`, ops: [m('440\\ \\mathrm s'), m('440\\ \\mathrm{Hz}'), m('\\dfrac{1}{440}\\approx0{,}0023\\ \\mathrm s'), m('2\\pi\\cdot440\\ \\mathrm s')] },
    3: { de: `Vật dao động theo ${nw(m('x=3\\cos(4\\pi t)'))} cm. Chu kì dao động là`, ops: [m('4\\pi\\ \\mathrm s'), m('0{,}5\\ \\mathrm s'), m('2\\ \\mathrm s'), m('3\\ \\mathrm s')] },
    4: { de: `Vật dao động theo ${nw(m('x=4\\cos(\\pi t)'))} cm. Khi vật ở biên phía âm, li độ bằng`, ops: [m('4\\ \\mathrm{cm}'), m('0'), m('8\\ \\mathrm{cm}'), m('-4\\ \\mathrm{cm}')] },
    5: { de: `Biên độ của dao động ${nw(m('x=-3\\cos(2t)'))} cm là`, ops: [m('-3\\ \\mathrm{cm}'), m('3\\ \\mathrm{cm}'), m('6\\ \\mathrm{cm}'), m('2\\ \\mathrm{cm}')] },
    6: { de: `Vật dao động theo ${nw(m('x=10\\cos(2\\pi t)'))} cm. Lúc ${nw(m('t=0{,}25\\ \\mathrm s'))}, li độ bằng`, ops: [m('10\\ \\mathrm{cm}'), m('-10\\ \\mathrm{cm}'), m('0'), m('5\\ \\mathrm{cm}')] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, dao động cơ, dao động tuần hoàn -->
<section class="page">
${head('BÀI 1 · DAO ĐỘNG ĐIỀU HOÀ', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nhận ra <b>dao động cơ</b>, <b>dao động tuần hoàn</b>; nêu được <b>chu kì</b>, <b>tần số</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Đọc <b>đồ thị li độ – thời gian</b>: biên độ, chu kì, li độ tại một thời điểm</div>
<div style="margin:.3mm 0"><span class="ck"></span>Từ phương trình dao động, đọc ra biên độ, tần số góc, pha ban đầu</div>
<div style="margin:.3mm 0"><span class="ck"></span>Giải thích vì sao dao động điều hoà là hình chiếu của <b>chuyển động tròn đều</b></div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Một học sinh ngồi trên đu, được đẩy nhẹ một cái. Đu đi tới, dừng lại, quay về, qua chỗ cũ, sang phía bên kia… Bấm đồng hồ thấy cứ ${nw('3 s')} đu lại về đúng chỗ cũ và đi theo hướng cũ. Chuyển động của đu thuộc loại nào?</p>
<div class="opt"><span class="b">A</span><span>Tuần hoàn, vì sau những khoảng thời gian bằng nhau đu trở lại như cũ</span></div>
<div class="opt"><span class="b">B</span><span>Không tuần hoàn, vì đu lúc nhanh lúc chậm</span></div>
<div class="opt"><span class="b">C</span><span>Chỉ tuần hoàn khi đu đi thật nhanh</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.du('Đu đi tới, dừng, quay về, sang phía bên kia…')}</div>
<h3><i>3</i>Dao động cơ</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Dao động cơ</b> là chuyển động qua lại quanh một <b>vị trí cân bằng</b> (VTCB).</li>
<li><b>Thí nghiệm con lắc lò xo:</b> vật đang đứng yên, kéo lệch ra rồi thả tay. Vật đi qua lại hai bên chỗ đứng yên ban đầu.</li>
<li>Chỗ đứng yên ban đầu là VTCB; vật đi qua lại giữa hai biên ${m('-A')} và ${m('+A')}.</li>
</ul></div>${H.conLac()}</div>
<h3><i>4</i>Dao động tuần hoàn · dao động điều hoà</h3>${tag('1·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Tuần hoàn:</b> sau những khoảng thời gian bằng nhau, vật trở lại vị trí cũ <b>theo hướng cũ</b>. Nhanh hay chậm trong mỗi lần đi về không quan trọng; qua chỗ cũ mà đi ngược chiều thì chưa phải lặp lại.</li>
</ul></div>
<table class="gon"><tr><th style="width:34mm">Loại</th><th style="width:52mm">Ví dụ</th><th>Vì sao</th></tr>
<tr><td>Tuần hoàn</td><td>con lắc đồng hồ</td><td>lặp lại đều đặn</td></tr>
<tr><td>Không tuần hoàn</td><td>lá cờ trong gió lúc mạnh lúc nhẹ; đu đẩy mạnh dần rồi yếu dần</td><td>mỗi lần một khác, không lặp lại</td></tr></table>
<div class="chot"><b>Dao động điều hoà</b> là dao động tuần hoàn đơn giản nhất: li độ biến thiên theo hàm côsin của thời gian. Hàm côsin nhận giá trị từ −1 đến 1 và lặp lại sau mỗi góc ${m('2\\pi')} rad.</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: đồ thị li độ – thời gian, phương trình dao động -->
<section class="page">
${head('ĐỒ THỊ LI ĐỘ – THỜI GIAN · PHƯƠNG TRÌNH')}
<h3><i>1</i>Đồ thị li độ – thời gian</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Thí nghiệm:</b> gắn bút lên vật dao động, kéo tờ giấy chạy đều qua đầu bút. Nét bút vẽ ra đường lượn sóng đều đặn: đồ thị li độ theo thời gian là <b>đường hình sin</b>.</li>
<li>${m('x')} (<b>li độ</b>): vị trí của vật so với VTCB, có thể âm.</li>
<li>${m('A')} (<b>biên độ</b>): giá trị lớn nhất của li độ.</li>
<li>${m('T')} (<b>chu kì</b>): thời gian ngắn nhất để vật về chỗ cũ theo hướng cũ. Cái đu ở phần Dự đoán: ${nw(m('T=3\\ \\mathrm s'))}.</li>
</ul></div>${H.butVe()}</div>
<div class="tt-ly"><ul style="margin-top:0">
<li>${m('f=\\dfrac{1}{T}')} (<b>tần số</b>): số dao động trong 1 s, đơn vị Hz. Cái đu: ${m('f=\\frac13\\approx0{,}33\\ \\mathrm{Hz}')}.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>“Đường hình sin” là tên chung cho đồ thị hàm sin và hàm côsin.</li>
</ul></div>
${ktn([2])}
<h3><i>2</i>Phương trình dao động điều hoà</h3>${tag('2·2')}
<div class="fx"><div class="ten">Phương trình dao động điều hoà · Biên – Tần – Pha</div>
<div class="fxl">${PT} &nbsp;&nbsp;&nbsp; ${m('\\omega=\\dfrac{2\\pi}{T}=2\\pi f')}</div></div>
<table class="gon"><tr><th style="width:20mm">Kí hiệu</th><th style="width:34mm">Tên</th><th>Ghi nhớ</th></tr>
<tr><td>${m('x')}</td><td>li độ</td><td>có thể âm; cm hoặc m</td></tr>
<tr><td>${m('A')}</td><td>biên độ</td><td>${m('A\\gt0')}, không đổi; cm hoặc m</td></tr>
<tr><td>${w}</td><td>tần số góc</td><td>rad/s</td></tr>
<tr><td>${m('\\omega t+\\varphi')}</td><td>pha</td><td>cho biết vị trí và chiều chuyển động lúc ${m('t')} (rad)</td></tr>
<tr><td>${ph}</td><td>pha ban đầu</td><td>pha lúc ${m('t=0')} (rad)</td></tr>
<tr><td>${m('T')}</td><td>chu kì</td><td>thời gian một dao động (s)</td></tr></table>
<div class="vd"><b>Ví dụ:</b> ${m('x=5\\cos\\left(2\\pi t+\\frac{\\pi}{3}\\right)')} cm có ${m('A=5')} cm, ${m('\\omega=2\\pi')} rad/s, ${m('\\varphi=\\frac{\\pi}{3}')} rad. Lúc ${m('t=0')}: ${m('x=5\\cos\\frac{\\pi}{3}=2{,}5')} cm.</div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Tính côsin của pha: để máy tính ở chế độ <b>R</b> (radian); ${m('\\pi\\ \\mathrm{rad}=180^\\circ')}.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Đổi ${ph}: đồ thị giữ nguyên hình dạng, chỉ dịch ngang; <b>tăng ${ph} thì dịch sang trái</b>. Đồ thị ứng với ${m('\\varphi=\\frac{\\pi}{2}')} lệch sang trái ${m('\\frac{T}{4}')} so với đồ thị ứng với ${m('\\varphi=0')}.</li>
</ul></div>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: chuyển động tròn đều, bẫy, bài toán mẫu, đời sống -->
<section class="page">
${head('CHUYỂN ĐỘNG TRÒN ĐỀU · BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Liên hệ với chuyển động tròn đều</h3>${tag('3·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Bóng van xe đạp:</b> bánh xe quay đều, chiếu đèn song song với mặt bánh xe. Van chạy vòng tròn, còn bóng van trên tường chạy qua lại theo một đường thẳng.</li>
<li>${m('M')} quay đều với tốc độ góc ${w}, bán kính ${m('OM=A')}; lúc ${m('t=0')}, ${m('OM')} hợp với trục ${m('Ox')} góc ${ph}.</li>
</ul></div>${H.tronDeu()}</div>
<div class="chot">Hình chiếu ${m('Q')} của ${m('M')} lên ${m('Ox')} dao động điều hoà: ${PT}. <b>Biên độ</b> = bán kính, <b>tần số góc</b> = tốc độ góc, <b>pha ban đầu</b> = góc của ${m('OM')} với ${m('Ox')} lúc ${m('t=0')}.</div>
<div class="tt-ly"><ul>
<li>Từ biên này sang biên kia: ${m('M')} quay nửa vòng, mất ${m('\\frac{T}{2}')}.</li>
</ul></div>
<h3><i>2</i>Ba cái bẫy hay sập</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Li độ là quãng đường đã đi.”</b> ${m('x')} là vị trí so với VTCB, có thể âm.</span></div>
<div class="trap"><span><b>“Biên độ có thể âm.”</b> ${m('A\\gt0')}; dấu trừ nằm ở pha: ${m('-\\cos\\alpha=\\cos(\\alpha+\\pi)')}.</span></div>
<div class="trap"><span><b>“Hết một chu kì thì ${m('x=0')}.”</b> Hết một chu kì, vật về đúng vị trí cũ, theo chiều cũ. Đi từ biên này sang biên kia mới được nửa chu kì.</span></div></div>
${ktn([4, 5])}
<h3><i>3</i>Bài toán mẫu: đọc phương trình, tính li độ</h3>${tag('3·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div>
<p style="margin-top:0">Vật dao động điều hoà theo ${m('x=6\\cos\\left(5\\pi t+\\frac{\\pi}{2}\\right)')} cm (${m('t')} tính bằng s). Xác định biên độ, tần số góc, pha ban đầu và li độ lúc ${m('t=0')}, lúc ${m('t=0{,}1')} s.</p>
<ul>
<li>Đối chiếu với ${PT}: ${m('A=6')} cm; ${m('\\omega=5\\pi')} rad/s; ${m('\\varphi=\\frac{\\pi}{2}')} rad.</li>
<li>Lúc ${m('t=0')}: ${m('x=6\\cos\\frac{\\pi}{2}=0')}, vật ở VTCB.</li>
<li>Lúc ${m('t=0{,}1')} s: pha ${m('=5\\pi\\cdot0{,}1+\\frac{\\pi}{2}=\\pi')}, ${m('x=6\\cos\\pi=-6')} cm (biên âm).</li>
<li>Kiểm tra: ${m('|x|')} không vượt ${m('A')}; máy tính để chế độ radian.</li>
</ul></div>${H.tronMau()}</div>
${ktn([6])}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Đời sống:</b> con lắc đồng hồ dao động tuần hoàn để đếm giờ; pít-tông động cơ chạy nhờ trục khuỷu quay đều nên gần giống bóng van xe; con lắc đơn chỉ gần đúng điều hoà khi góc lệch nhỏ (cỡ ${m('10^\\circ')} trở xuống).</li>
</ul></div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Dao động cơ là gì?', 3)}
${cot('<b>2.</b> Dao động tuần hoàn là gì? Dao động điều hoà là gì?', 4)}
${cot('<b>3.</b> Đồ thị li độ – thời gian có dạng gì? Chu kì, tần số là gì?', 5)}
${cot('<b>4.</b> Viết phương trình dao động điều hoà, nêu tên từng kí hiệu (Biên – Tần – Pha).', 6)}
${cot(`<b>5.</b> Dao động điều hoà liên hệ thế nào với chuyển động tròn đều? ${m('A')}, ${w}, ${ph} ứng với gì?`, 5)}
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
<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>${thuThach([
    ['★', `Điểm ${m('M')} quay đều một vòng hết ${nw('2 s')}, bán kính ${nw('10 cm')}. Hình chiếu ${m('Q')} đi từ biên này sang biên kia mất bao lâu?`, 2],
    ['★★', `Vật dao động theo ${nw(m('x=8\\cos\\left(2\\pi t+\\frac{\\pi}{3}\\right)'))} cm. Tính li độ lúc ${m('t=0')} và lúc ${nw(m('t=\\frac16\\ \\mathrm s'))}. Trong thời gian đó, điểm ${m('M')} tương ứng trên đường tròn quay được góc bao nhiêu?`, 4],
    ['★★★', `Pít-tông chạy qua lại giữa hai điểm cách nhau ${nw('12 cm')}. Biên độ bằng bao nhiêu? Vì sao chuyển động của pít-tông chỉ <b>gần</b> dao động điều hoà?`, 3],
  ])}</div>${H.tronTT()}</div>
<h3><i>3</i>Mô phỏng PhET: vật nặng treo lò xo</h3>
${phet([
    ['masses-and-springs', 'Masses and Springs (Lò xo và vật nặng)', `<div class="nd2">Màn hình Giới thiệu: treo quả cân, kéo xuống một đoạn rồi thả; đo thời gian 5 dao động rồi chia 5.</div>${wl('Dự đoán: vật nặng hơn thì dao động', 1)}`],
  ])}
<table class="gon"><tr><th style="width:58mm">Quả cân (g)</th><th>50</th><th>100</th><th>250</th></tr>
<tr><td>${m('T')} (s)</td><td></td><td></td><td></td></tr></table>
${wl('Rút ra (khối lượng):', 1)}${wl('Rút ra (lò xo cứng hơn):', 1)}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Đọc phương trình: ${m('A')}, ${w}, ${ph}, ${m('T')}, li độ ★</h3>${tag('7·1')}
${vd('Phần II', `Một vật dao động điều hoà theo phương trình ${nw(m('x=10\\cos\\left(4\\pi t+\\frac{2\\pi}{3}\\right)'))}, với ${m('x')} tính bằng cm, ${m('t')} tính bằng s.`
  + p2(['Biên độ dao động bằng 10 cm.',
        'Tần số góc của dao động bằng 4 rad/s.',
        'Chu kì dao động bằng 0,5 s.',
        `Lúc ${m('t=0{,}25')} s, li độ của vật bằng 5 cm.`]), 4)}
${tl('Phần III', `Một vật dao động điều hoà theo phương trình ${nw(m('x=8\\cos\\left(2\\pi t+\\frac{\\pi}{6}\\right)'))} (${m('x')}: cm, ${m('t')}: s). Li độ của vật lúc ${nw(m('t=0{,}5\\ \\mathrm s'))} bằng bao nhiêu xentimét? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(3) + p3())}
<h3><i>2</i>Dạng 2 · Dấu trừ trước côsin: đưa về ${m('A\\gt0')} ★★</h3>${tag('7·2')}
${vd('Phần I', `Một vật dao động điều hoà theo phương trình ${nw(m('x=-6\\cos\\left(5\\pi t-\\frac{\\pi}{3}\\right)'))} (${m('x')}: cm, ${m('t')}: s). Viết lại phương trình dưới dạng ${PT} với ${m('A\\gt0')} và ${m('-\\pi\\lt\\varphi\\le\\pi')}. Pha ban đầu của dao động là`
  + p1([m('-\\dfrac{\\pi}{3}'), m('\\dfrac{2\\pi}{3}'), m('\\dfrac{4\\pi}{3}'), m('\\dfrac{\\pi}{3}')]), 0)}
${tl('Phần I', `Một vật dao động điều hoà theo phương trình ${nw(m('x=-4\\cos(2\\pi t)'))} (${m('x')}: cm, ${m('t')}: s). Khi viết lại dưới dạng ${PT} với ${m('A\\gt0')} và ${m('-\\pi\\lt\\varphi\\le\\pi')}, biên độ và pha ban đầu lần lượt là`
  + p1([`${m('-4')} cm; ${m('0')}`, `4 cm; ${m('\\pi')}`, `4 cm; ${m('-\\pi')}`, `4 cm; ${m('0')}`]), chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Đọc đồ thị li độ – thời gian ★★</h3>${tag('8·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 46mm"><div>Hình bên là đồ thị li độ ${m('x')} (cm) theo thời gian ${m('t')} (s) của một vật dao động điều hoà.</div>${H.doThiD3('')}</div>`
  + p2(['Biên độ dao động bằng 4 cm.',
        'Chu kì dao động bằng 0,5 s.',
        `Lúc ${m('t=0')}, vật ở biên âm.`,
        `Phương trình dao động là ${nw(m('x=4\\cos(2\\pi t)'))} cm.`]), 4)}
${tl('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Hình bên là đồ thị li độ ${m('x')} (cm) theo thời gian ${m('t')} (s) của một vật dao động điều hoà. Tần số góc của dao động bằng bao nhiêu rad/s? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i></div>${H.doThiTT2()}</div>`, lines(2) + p3())}
<h3><i>4</i>Dạng 4 · Viết phương trình từ quỹ đạo và gốc thời gian ★★★</h3>${tag('8·2')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Một vật dao động điều hoà trên đoạn thẳng dài ${nw('16 cm')}. Trong ${nw('20 s')} vật thực hiện 30 dao động toàn phần. Chọn gốc toạ độ O ở VTCB, chiều dương sang phải, gốc thời gian lúc vật ở biên âm. Li độ của vật lúc ${nw(m('t=\\frac13\\ \\mathrm s'))} bằng bao nhiêu xentimét?</div>${H.quyDao('Lúc t = 0 vật ở biên âm.')}</div>`, 5)}
${tl('Phần I', `Một vật dao động điều hoà trên đoạn thẳng dài ${nw('10 cm')}; vật thực hiện 20 dao động toàn phần trong ${nw('10 s')}. Chọn gốc toạ độ ở VTCB, gốc thời gian lúc vật ở biên dương. Phương trình dao động của vật là`
  + p1([nw(m('x=10\\cos(4\\pi t)')) + ' cm', nw(m('x=5\\cos(4\\pi t)')) + ' cm', nw(m('x=5\\cos(4\\pi t+\\pi)')) + ' cm', nw(m('x=5\\cos(2\\pi t)')) + ' cm'], true), chon())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Hình chiếu của chuyển động tròn đều ★★★</h3>${tag('9·1')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Một đĩa tròn bán kính ${nw(m('R=12\\ \\mathrm{cm}'))} quay đều quanh tâm O với tốc độ ${nw('150 vòng/phút')}, ngược chiều kim đồng hồ. Q là hình chiếu của điểm M ở mép đĩa lên trục Ox nằm ngang qua O (chiều dương sang phải). Lúc ${m('t=0')}, M ở điểm cao nhất. Li độ của Q lúc ${nw(m('t=\\frac{1}{30}\\ \\mathrm s'))} bằng bao nhiêu xentimét?</div>${H.diaD5()}</div>`, 6)}
${tl('Phần III', `Một đĩa tròn bán kính ${nw('8 cm')} quay đều ${nw('30 vòng/phút')}, ngược chiều kim đồng hồ. Q là hình chiếu của điểm M ở mép đĩa lên trục Ox nằm ngang qua tâm (chiều dương sang phải). Lúc ${m('t=0')}, M ở điểm <b>thấp nhất</b> của mép đĩa. Li độ của Q lúc ${nw(m('t=\\frac13\\ \\mathrm s'))} bằng bao nhiêu xentimét? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(4) + p3())}
<h3><i>6</i>Bài tổng hợp: hình chiếu của điểm quay đều</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–5', `Điểm M chuyển động tròn đều ngược chiều kim đồng hồ trên đường tròn tâm O bán kính ${nw('5 cm')}, mỗi vòng hết ${nw('0,5 s')}. Q là hình chiếu của M lên trục Ox nằm ngang qua O (chiều dương sang phải). Lúc ${m('t=0')}, M nằm trên Ox, ở phía âm.`
  + p2(['Q dao động điều hoà với biên độ 5 cm và tần số 2 Hz.',
        `Phương trình dao động của Q là ${nw(m('x=5\\cos(4\\pi t)'))} cm.`,
        'Q chạy qua lại trên một đoạn thẳng dài 10 cm.',
        `Lúc ${nw(m('t=0{,}125\\ \\mathrm s'))}, li độ của Q bằng ${nw('−5 cm')}.`]), lines(6))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: −6,9 &nbsp;|&nbsp; D2: B &nbsp;|&nbsp; D3: 15,7 &nbsp;|&nbsp; D4: B &nbsp;|&nbsp; D5: 6,9 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
