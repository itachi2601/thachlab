// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs, tt-l10-bai9.mjs) cho VL10 Bài 12 · Chuyển động ném (lesson 57).
// Nội dung theo content/lesson-samples/l10-chuyen-dong-nem/theory.src.html (bản khớp SGK KNTT 17/12: mở bài hai gói hàng, II.1–II.4 ném ngang,
// thí nghiệm hai bi + bắn bi ở ba độ cao, ba bẫy, bài toán mẫu bờ kè, VI ném xiên + bẫy ở đỉnh + bài mẫu cú sút) + scripts/data/bai-tap-mau/57.json (6 dạng).
// PhET projectile-motion (bản _all.html?locale=vi) + QR video thí nghiệm hai bi. Hình dùng lại hinh-l10-bai12.mjs (quỹ đạo vẽ theo số liệu đề).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai12.mjs → out/ruot-tap-vl10-bai12-tomtat.pdf
import { hinhL10b12 as H } from './hinh-l10-bai12.mjs';

export const traTT = 'ném ngang 1·1 · hai bi 1·2 · quỹ đạo 2·1 · t, L 2·2 · ba độ cao 2·3 · vận tốc 2·4 · bẫy 3·1 · bờ kè 3·2 · ném xiên 3·3 · H, t, L 3·4 · cú sút 3·5 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1 · dạng 6 9·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  // Ví dụ: dòng lấp đáy trang tối đa +1 so với bài giải mẫu (câu Phần I k = 0: không thêm)
  const vd = (phan, de, k) => T.vd(phan, de, k).replace('class="mau gian"', `class="mau gian" data-gian="${k ? 1 : 0}"`);
  const nw = (s) => `<span class="nw">${s}</span>`;
  const sm = (fig, w = 36) => fig.replace('<figure class="fig"', `<figure class="fig" style="width:${w}mm;justify-self:end"`);
  const u = (s) => nw(m(s));
  const ms = (x) => u(`${x}\\ \\mathrm{m/s}`), sec = (x) => u(`${x}\\ \\mathrm s`), mm = (x) => u(`${x}\\ \\mathrm m`), deg = (x) => u(`${x}^\\circ`);
  const g98 = u('g=9{,}8\\ \\mathrm{m/s^2}'), g10 = u('g=10\\ \\mathrm{m/s^2}');
  const ul = (s) => `<div class="tt-ly"><ul style="margin-top:0">${s}</ul></div>`;
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (Câu 1–6), đánh số theo thứ tự in, không in đáp án
  const ktn = ktnTu({
    1: { de: `Một vật được ném ngang từ độ cao ${m('h')}. Muốn tầm xa tăng gấp đôi mà giữ nguyên ${m('v_0')}, phải ném vật từ độ cao`, ops: [m('2h'), m('4h'), m('\\dfrac{h}{2}'), m('\\sqrt2\\,h')] },
    2: { de: `Hai vật cùng được ném ngang từ độ cao ${mm(20)}, lấy ${g10}. Vật A có ${u('v_0=5\\ \\mathrm{m/s}')}, vật B có ${u('v_0=20\\ \\mathrm{m/s}')}. Kết luận đúng là`, ops: ['A chạm đất trước B.', 'B chạm đất trước A.', 'hai vật chạm đất cùng lúc và cùng tầm xa.', 'hai vật chạm đất cùng lúc, B bay xa gấp bốn lần A.'], doc: true },
    3: { de: `Trong chuyển động ném ngang (bỏ qua lực cản), quãng đường vật đi được theo phương ngang trong mỗi khoảng ${sec('0{,}5')} liên tiếp thì`, ops: ['tăng dần, vì vật bay càng lúc càng nhanh.', 'giảm dần, vì vật mất dần năng lượng.', `bằng nhau, vì ${m('v_x=v_0')} không đổi.`, 'tăng rồi giảm, vì quỹ đạo là parabol.'], doc: true },
    4: { de: 'Trong chuyển động ném ngang, đại lượng tăng đều theo thời gian là', ops: [`vận tốc thẳng đứng ${m('v_y')}.`, `vận tốc ngang ${m('v_x')}.`, `tốc độ ${m('v')} của vật.`, `toạ độ ${m('y')} của vật.`] },
    5: { de: `Hai quả bóng được đá từ mặt đất với cùng tốc độ ${m('v_0')}, một quả hợp góc ${deg(30)}, quả kia hợp góc ${deg(60)} so với phương ngang (bỏ qua lực cản). So sánh đúng là`, ops: [`quả ${deg(60)} bay xa hơn vì lên cao hơn.`, `quả ${deg(30)} bay xa hơn vì thành phần ngang lớn hơn.`, `cùng tầm xa; quả ${deg(60)} lên cao hơn, bay lâu hơn.`, 'cùng thời gian bay và cùng tầm xa.'], doc: true },
    6: { de: `Vật ném xiên từ mặt đất với ${ms(20)}, góc ${u('\\alpha=60^\\circ')}. Tại điểm cao nhất, vận tốc của vật là`, ops: [m('0'), `${ms(10)}, nằm ngang`, `${ms('17{,}3')}, nằm ngang`, `${ms(20)}, nằm ngang`] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán hai gói hàng, ném ngang = hai chuyển động thành phần, thí nghiệm hai bi -->
<section class="page">
${head('BÀI 12 · CHUYỂN ĐỘNG NÉM', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Tách <b>ném ngang</b>, <b>ném xiên</b> thành hai chuyển động thành phần</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính <b>thời gian bay, tầm xa, vận tốc</b> khi ném ngang</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính <b>tầm cao, tầm xa</b> khi ném xiên từ mặt đất</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Cùng độ cao, cùng lúc: gói 1 thả từ máy bay đang bay ngang, gói 2 thả từ trực thăng đứng yên (bỏ qua lực cản). Gói nào chạm đất trước?</p>
<div class="opt"><span class="b">A</span><span>Hai gói chạm đất cùng lúc</span></div>
<div class="opt"><span class="b">B</span><span>Gói 2, vì nó rơi thẳng đứng</span></div>
<div class="opt"><span class="b">C</span><span>Gói 1, vì nó đang bay nhanh</span></div>
<div class="opt"><span class="b">D</span><span>Máy bay càng nhanh, gói 1 càng lâu chạm đất</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.thaGoi()}</div>
<h3><i>3</i>Ném ngang: hai chuyển động thành phần</h3>${tag('1·1')}
<div class="chot"><b>Ném ngang</b>: ${m('\\vec v_0')} nằm ngang, sau đó vật <b>chỉ chịu trọng lực</b> (bỏ qua lực cản).</div>
${ul(`<li>Gốc O tại điểm ném · Ox ngang theo ${m('\\vec v_0')} · Oy thẳng đứng hướng xuống. Trọng lực chỉ gây gia tốc theo Oy: ${m('a_x=0')}, ${m('a_y=g')}.</li>`)}
<table class="gon"><tr><th></th><th>Chuyển động</th><th>Vận tốc</th><th>Toạ độ</th></tr>
<tr><td>Ox (ngang)</td><td>thẳng đều</td><td>${m('v_x=v_0')}</td><td>${m('x=v_0t')}</td></tr>
<tr><td>Oy (xuống)</td><td>rơi tự do</td><td>${m('v_y=gt')}</td><td>${m('y=\\tfrac12gt^2')}</td></tr></table>
${ul(`<li>Hai chuyển động <b>độc lập</b>, chỉ chung thời gian ${m('t')}.</li>`)}
${ul(`<li><b>Ví dụ:</b> ${u('v_0=10\\ \\mathrm{m/s}')}, ${g10}, sau ${sec(1)}: ${mm('x=10')}, ${mm('y=5')}.</li>`)}
<h3><i>4</i>Thí nghiệm: một bi thả rơi, một bi bắn ngang</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> gạt viên bi 1 bay ngang khỏi máng ở mép bàn; đồng thời thả rơi viên bi 2 từ đúng độ cao mép bàn. Quay chậm, đánh dấu vị trí sau những khoảng thời gian bằng nhau.</li>
<li><b>Quan sát:</b> bi 1 đi xa dần, bi 2 rơi thẳng đứng; ở mỗi nhịp, hai viên luôn nằm trên cùng một đường ngang.</li>
</ul></div>${H.haiBi()}</div>
${ul('<li><b>Rút ra:</b> phần rơi của hai viên giống hệt nhau.</li>')}
${foot(1)}</section>

<!-- TRANG 2: quỹ đạo, thời gian bay – tầm xa, thí nghiệm ba độ cao, vận tốc tại một điểm -->
<section class="page">
${head('QUỸ ĐẠO · THỜI GIAN BAY, TẦM XA · VẬN TỐC')}
<h3><i>1</i>Quỹ đạo: một phần parabol (mở rộng)</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>Khử ${m('t')}: thế ${m('t=\\dfrac{x}{v_0}')} vào ${m('y=\\tfrac12gt^2')}.</li>
<li>${m('y')} tỉ lệ với ${m('x^2')}: quỹ đạo là một phần <b>parabol</b>, đỉnh tại điểm ném.</li>
<li>Sau những khoảng thời gian bằng nhau: đoạn ngang bằng nhau, đoạn rơi theo tỉ lệ ${m('1:3:5:7')}.</li>
</ul></div>${H.quyDao()}</div>
<div class="fx"><div class="ten">Quỹ đạo ném ngang</div>
<div class="fxl">${m('y=\\dfrac{g}{2v_0^2}\\,x^2')}</div>
<ul class="dn"><li><span class="ky">${m('y')}</span><span>độ sâu dưới điểm ném (m)</span></li><li><span class="ky">${m('x')}</span><span>quãng đường ngang đã đi (m)</span></li></ul></div>
<h3><i>2</i>Thời gian bay và tầm xa</h3>${tag('2·2')}
${ul(`<li>Chạm đất khi ${m('y=h')}, tức ${m('h=\\tfrac12gt^2')}; tầm xa ${m('L=v_0t')}.</li>`)}
<div class="fx"><div class="ten">Ném ngang từ độ cao ${m('h')}</div>
<div class="fxl">${m('t=\\sqrt{\\dfrac{2h}{g}}\\qquad L=v_0t=v_0\\sqrt{\\dfrac{2h}{g}}')}</div>
<ul class="dn"><li><span class="ky">${m('t')}</span><span>thời gian bay (s)</span></li><li><span class="ky">${m('L')}</span><span>tầm xa theo phương ngang (m)</span></li><li><span class="ky">${m('h')}</span><span>độ cao ném (m), SGK kí hiệu ${m('H')}</span></li></ul></div>
${ul(`<li>${m('t')} chỉ phụ thuộc ${m('h')} và ${m('g')}, không phụ thuộc ${m('v_0')}; ${m('L')} phụ thuộc cả ${m('v_0')} lẫn ${m('h')}.</li>`)}
${ktn([1])}
<h3><i>3</i>Thí nghiệm: bắn bi ngang ở ba độ cao</h3>${tag('2·3')}
${ul(`<li><b>Làm:</b> kẹp súng bắn bi, nòng nằm ngang, ở ba độ cao; giấy than đánh dấu điểm chạm, đo tầm xa ${m('L')}; độ cao ${mm('0{,}80')} bắn hai lần. Tính ${m('t=\\sqrt{2h/g}')} (${g98}) rồi ${m('v_0=L/t')}.</li>`)}
<table class="gon"><tr><th>${m('h')} (m)</th><td>0,45</td><td>0,80</td><td>0,80</td><td>1,25</td></tr>
<tr><th>${m('t')} (s)</th><td>0,303</td><td>0,404</td><td>0,404</td><td>0,505</td></tr>
<tr><th>${m('L')} đo (m)</th><td>0,451</td><td>0,611</td><td>0,606</td><td>0,757</td></tr>
<tr><th style="height:9mm">${m('v_0=L/t')} (m/s)</th><td></td><td></td><td></td><td></td></tr></table>
${ul('<li><b>Rút ra:</b> so bốn giá trị <i>v</i><sub>0</sub> với nhau: cùng một súng thì vận tốc ném gần như không đổi.</li>')}
${ul(`<li><b>Sai số:</b> đọc vạch thước (${mm('\\pm0{,}002')}); lò xo súng nhả hơi khác nhau; lực cản làm ${m('L')} đo hơi ngắn nên ${m('v_0')} suy ra hơi nhỏ.</li>`)}
<h3><i>4</i>Vận tốc tại một điểm</h3>${tag('2·4')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>${m('\\vec v=\\vec v_x+\\vec v_y')}; hai thành phần vuông góc nên dùng định lí Pythagore.</li>
<li>${m('v_x')} giữ nguyên, ${m('v_y')} lớn dần. Chạm đất: ${m('v_y=\\sqrt{2gh}')}.</li>
<li><b>Ví dụ:</b> ${u('v_0=10\\ \\mathrm{m/s}')}, ${g10}, ${sec('t=1')}: ${u('v=\\sqrt{10^2+10^2}\\approx14{,}1\\ \\mathrm{m/s}')}, ${m('\\tan\\alpha=1')} nên ${u('\\alpha=45^\\circ')}.</li>
</ul></div>${H.vanToc()}</div>
<div class="fx"><div class="ten">Vận tốc của vật ném ngang</div>
<div class="fxl">${m('v=\\sqrt{v_0^2+(gt)^2}\\qquad v_{\\mathrm{cd}}=\\sqrt{v_0^2+2gh}')}</div><div class="fxl">${m('\\tan\\alpha=\\dfrac{v_y}{v_x}=\\dfrac{gt}{v_0}')}</div>
<ul class="dn"><li><span class="ky">${m('v_{\\mathrm{cd}}')}</span><span>vận tốc lúc chạm đất (m/s)</span></li><li><span class="ky">${m('\\alpha')}</span><span>góc giữa ${m('\\vec v')} và phương ngang</span></li></ul></div>
${foot(2)}</section>

<!-- TRANG 3: ba bẫy, bài toán mẫu bờ kè, ném xiên, bẫy ở đỉnh, bài toán mẫu cú sút -->
<section class="page">
${head('BẪY · BÀI TOÁN MẪU · NÉM XIÊN')}
<h3><i>1</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Máy bay bay nhanh hơn thì gói hàng rơi lâu hơn.”</b> ${m('v_0')} chỉ đổi tầm xa; thời gian rơi chỉ do ${m('h')} quyết định.</span></div>
<div class="trap"><span><b>“Vật bay xa dần nên theo phương ngang cũng nhanh dần.”</b> Theo Ox vật chuyển động thẳng đều; chỉ ${m('v_y')} tăng.</span></div>
<div class="trap"><span><b>“Ném ngang là chuyển động nhanh dần đều.”</b> Chỉ ${m('v_y=gt')} tăng đều; tốc độ ${m('v=\\sqrt{v_0^2+(gt)^2}')} tăng không đều.</span></div></div>
${ktn([2, 3, 4])}
<h3><i>2</i>Bài toán mẫu: hòn sỏi ném từ bờ kè</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin-top:0">Từ bờ kè cao ${u('h=20\\ \\mathrm m')} so với mặt nước, một người ném ngang hòn sỏi với ${u('v_0=15\\ \\mathrm{m/s}')}. Bỏ qua lực cản, ${g98}. a) Sau bao lâu sỏi chạm nước? b) Điểm chạm nước cách chân kè bao xa? c) Tính vận tốc lúc chạm nước và góc của nó với phương ngang.</p>
</div>${H.boKe()}</div>
${ul(`<li>a) ${u('t=\\sqrt{\\dfrac{2\\cdot20}{9{,}8}}\\approx2{,}02\\ \\mathrm s')}; b) ${u('L=v_0t=15\\cdot2{,}02\\approx30{,}3\\ \\mathrm m')}.</li>`)}
${ul(`<li>c) ${u('v=\\sqrt{v_0^2+2gh}=\\sqrt{617}\\approx24{,}8\\ \\mathrm{m/s}')}; ${u('\\tan\\alpha=\\dfrac{v_y}{v_x}=\\dfrac{19{,}8}{15}')} nên ${u('\\alpha\\approx53^\\circ')}.</li>`)}
<h3><i>3</i>Ném xiên: tách vận tốc ban đầu</h3>${tag('3·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Ném xiên</b>: ${m('\\vec v_0')} hợp với phương ngang <b>góc ném</b> ${m('\\alpha')} (khác góc lệch ở mục Vận tốc), sau đó chỉ còn trọng lực.</li>
<li>Chọn Oy hướng <b>lên</b> nên ${m('a_y=-g')}.</li>
<li>Tách ${m('v_{0x}=v_0\\cos\\alpha')}, ${m('v_{0y}=v_0\\sin\\alpha')}.</li>
</ul></div>${H.nemXien('H: tầm cao · L: tầm xa.')}</div>
<table class="gon"><tr><th></th><th>Chuyển động</th><th>Vận tốc</th><th>Toạ độ</th></tr>
<tr><td>Ox</td><td>thẳng đều</td><td>${m('v_x=v_0\\cos\\alpha')}</td><td>${m('x=v_0\\cos\\alpha\\cdot t')}</td></tr>
<tr><td>Oy (lên)</td><td>gia tốc ${m('-g')}</td><td>${m('v_y=v_0\\sin\\alpha-gt')}</td><td>${m('y=v_0\\sin\\alpha\\cdot t-\\tfrac12gt^2')}</td></tr></table>
<h3><i>4</i>Tầm cao, thời gian bay, tầm xa</h3>${tag('3·4')}
${ul(`<li>Đỉnh: ${m('v_y=0')}, thời gian lên ${m('t_1=\\dfrac{v_0\\sin\\alpha}{g}')}. Ném từ mặt đất: chạm đất khi ${m('y=0')}, bay hết ${m('t=2t_1')}.</li>`)}
<div class="fx"><div class="ten">Ném xiên từ mặt đất</div>
<div class="fxl">${m('H=\\dfrac{v_0^2\\sin^2\\alpha}{2g}\\qquad t=\\dfrac{2v_0\\sin\\alpha}{g}')}</div><div class="fxl">${m('L=\\dfrac{v_0^2\\sin2\\alpha}{g}')}</div>
<ul class="dn"><li><span class="ky">${m('H')}</span><span>tầm cao (m)</span></li><li><span class="ky">${m('t,\\ L')}</span><span>thời gian bay (s), tầm xa (m)</span></li></ul></div>
${ul(`<li>${m('L')} lớn nhất khi ${u('\\alpha=45^\\circ')}. Hai góc phụ nhau (${deg(15)} và ${deg(75)}) cho cùng ${m('L')}, vì ${m('\\sin2\\alpha=\\sin(180^\\circ-2\\alpha)')}.</li>`)}
${ktn([5])}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Lên tới đỉnh thì vật dừng lại.”</b> Ở đỉnh ${m('v_y=0')} nhưng ${m('v=v_0\\cos\\alpha\\neq0')}; gia tốc vẫn là ${m('g')} hướng xuống.</span></div></div>
${ktn([6])}
<h3><i>5</i>Bài toán mẫu: cú sút bóng</h3>${tag('3·5')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin-top:0">Cầu thủ sút bóng từ mặt sân với ${u('v_0=20\\ \\mathrm{m/s}')}, hợp với phương ngang góc ${deg(30)}. Bỏ qua lực cản, ${g10}. Tính a) tầm cao, b) thời gian bay, c) tầm xa, d) vận tốc ở điểm cao nhất.</p>
</div>${H.sutBong()}</div>
${ul(`<li>a) ${u('H=\\dfrac{20^2\\cdot0{,}5^2}{2\\cdot10}=5\\ \\mathrm m')}; b) ${u('t=\\dfrac{2\\cdot20\\cdot0{,}5}{10}=2\\ \\mathrm s')}.</li>`)}
${ul(`<li>c) ${u('L=\\dfrac{400\\sin60^\\circ}{10}\\approx34{,}6\\ \\mathrm m')}; d) ${u('v=v_0\\cos30^\\circ\\approx17{,}3\\ \\mathrm{m/s}')}, nằm ngang.</li>`)}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Chuyển động ném ngang là gì? Vật chịu lực nào? Theo mỗi phương, vật chuyển động thế nào?', 4)}
${cot('<b>2.</b> Viết phương trình quỹ đạo. Quỹ đạo có dạng gì, đỉnh ở đâu?', 2)}
${cot('<b>3.</b> Viết thời gian bay và tầm xa. Thời gian bay phụ thuộc gì?', 3)}
${cot(`<b>4.</b> Viết ${m('v')} tại thời điểm ${m('t')}, ${m('v')} lúc chạm đất và góc lệch ${m('\\alpha')}.`, 3)}
${cot(`<b>5.</b> Ném xiên khác ném ngang ở đâu? Viết ${m('H')}, ${m('t')}, ${m('L')}.`, 4)}
${cot('<b>6.</b> Góc ném nào cho tầm xa lớn nhất? Ở điểm cao nhất, vận tốc bằng bao nhiêu?', 3)}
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
<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>${thuThach([
    ['★', `Lấy ${g10} cho mọi câu. Ném ngang từ độ cao ${mm(80)}: tính thời gian rơi.`, 1],
    ['★★', `Cũng vật đó, ném với ${ms(25)}: tính tầm xa và tốc độ lúc chạm đất.`, 2],
    ['★★', `Ném xiên từ mặt đất với ${ms(20)}, góc ${deg(45)}: tính ${m('H')} và ${m('L')}.`, 2],
    ['★★★', `Máy bay bay ngang ở độ cao ${mm(500)} với ${ms(100)}. Phải thả hàng khi còn cách đích bao xa theo phương ngang? Vì sao không thả khi ở ngay trên đích?`, 3],
  ])}</div>${H.thaHang('Câu ★★★.')}</div>
<h3><i>3</i>Mô phỏng và video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['projectile-motion', 'Chuyển động ném (PhET)', wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-nemngang-01-20261120.mp4', 'Bi ném ngang và bi thả cùng lúc', wl('Dự đoán:', 1) + wl('Thấy:', 1)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Ném ngang: thời gian bay và tầm xa ★</h3>${tag('7·1')}
${vd('Phần I', `Máy bay cứu hộ bay ngang ở độ cao ${mm(490)} với vận tốc ${ms(60)} rồi thả một gói hàng. Bỏ qua lực cản, lấy ${g98}. Để gói hàng rơi trúng đích, phi công phải thả gói khi máy bay còn cách đích theo phương ngang một khoảng`
  + p1([mm(300), mm(600), mm(1200), mm(100)]), 0)}
${tl('Phần III', `Một viên bi lăn khỏi mép bàn cao ${mm('1{,}2')} với vận tốc nằm ngang ${ms('2{,}5')}. Bỏ qua lực cản, lấy ${g98}. Viên bi chạm sàn cách chân bàn bao nhiêu mét theo phương ngang (làm tròn kết quả đến chữ số hàng phần trăm)?`, lines(3) + p3())}
<h3><i>2</i>Dạng 2 · Ném ngang: vận tốc và góc lúc chạm đất ★</h3>${tag('7·2')}
${vd('Phần II', `Từ mép một vách đá cao ${mm('78{,}4')}, một hòn đá được ném ngang với vận tốc ${ms(30)}. Bỏ qua lực cản, lấy ${g98}.`
  + p2([`Thời gian từ lúc ném đến lúc chạm đất là ${sec(4)}.`,
        `Lúc chạm đất, thành phần vận tốc theo phương thẳng đứng là ${ms(30)}.`,
        `Tốc độ của hòn đá lúc chạm đất xấp xỉ ${ms('49{,}4')}.`,
        `Lúc chạm đất, vận tốc hợp với phương ngang góc xấp xỉ ${deg('37{,}4')}.`]), 6)}
${tl('Phần III', `Từ đỉnh một tháp cao ${mm(45)}, một vật được ném ngang với vận tốc ${ms(20)}. Bỏ qua lực cản, lấy ${g10}. Lúc chạm đất, vận tốc của vật hợp với phương ngang góc bao nhiêu độ (làm tròn kết quả đến hàng đơn vị)?`, lines(4) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Ném ngang, bài ngược: tìm vận tốc ném, xét vật cản ★★</h3>${tag('8·1')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Từ mép mái nhà cao ${mm('19{,}6')}, một người ném ngang hòn đá; hòn đá chạm đất cách chân nhà ${mm(15)}. Cách chân nhà ${mm(10)} có một cây cao ${mm(10)}. Bỏ qua lực cản, lấy ${g98}. Khi bay qua phía trên cây, hòn đá cao hơn ngọn cây bao nhiêu mét (làm tròn kết quả đến chữ số hàng phần mười)?</div>${sm(H.nhaCay(), 44)}</div>`, 6)}
${tl('Phần I', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Từ ban công cao ${mm('11{,}25')}, ném ngang một quả bóng; bóng chạm đất cách chân nhà ${mm(9)}. Cách chân nhà ${mm(6)} có bức tường cao ${mm(5)}. Bỏ qua lực cản, lấy ${g10}. Khi bay qua phía trên bức tường, quả bóng cao hơn đỉnh tường</div>${sm(H.ttTuong(), 44)}</div>`
  + p1([mm('6{,}25'), mm('5{,}00'), mm('1{,}25'), mm('0{,}75')]), wl('Lời giải ngắn:', 3) + chon())}
<h3><i>4</i>Dạng 4 · Ném xiên từ mặt đất: tầm cao, thời gian bay, tầm xa ★★</h3>${tag('8·2')}
${vd('Phần II', `Một vận động viên nhảy xa bật khỏi mặt đất với vận tốc ${ms('9{,}8')} theo phương hợp với phương ngang góc ${deg(30)}. Coi người là chất điểm, điểm tiếp đất cùng độ cao điểm bật; bỏ qua lực cản, lấy ${g98}.`
  + p2([`Thành phần vận tốc ban đầu theo phương ngang xấp xỉ ${ms('8{,}49')}.`,
        `Thời gian từ lúc bật đến lúc lên tới điểm cao nhất là ${sec(1)}.`,
        `Tầm cao của vận động viên xấp xỉ ${mm('1{,}2')}.`,
        `Tầm xa của cú nhảy xấp xỉ ${mm('4{,}24')}.`]), 6)}
${tl('Phần III', `Thủ môn phát bóng từ mặt sân với vận tốc ${ms(24)}, hướng hợp với phương ngang góc ${deg(30)}; bóng rơi xuống mặt sân. Bỏ qua lực cản, lấy ${g10}. Tầm xa của quả bóng là bao nhiêu mét (làm tròn kết quả đến hàng đơn vị)?`, lines(4) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Ném xiên từ độ cao ★★★</h3>${tag('9·1')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Từ mép vách đá thẳng đứng cao ${mm('22{,}05')}, một hòn đá được ném lên với vận tốc ${ms('14{,}7')}, hợp với phương ngang góc ${deg(30)}. Bỏ qua lực cản, lấy ${g98}. Điểm chạm đất cách chân vách bao nhiêu mét theo phương ngang (làm tròn kết quả đến chữ số hàng phần mười)?</div>${sm(H.vachXien(), 44)}</div>`, 6)}
${tl('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Từ mái nhà cao ${mm(25)}, một quả bóng được ném lên với vận tốc ${ms(20)}, hợp với phương ngang góc ${deg(30)}. Bỏ qua lực cản, lấy ${g10}.</div>${sm(H.ttMai(), 44)}</div>`
  + p2([`Thời gian từ lúc ném đến lúc bóng lên tới điểm cao nhất là ${sec(1)}.`,
        `Độ cao lớn nhất của bóng so với mặt đất là ${mm(30)}.`,
        `Thời gian từ lúc ném đến lúc chạm đất là ${sec(2)}.`,
        `Tốc độ của bóng lúc chạm đất là ${ms(30)}.`]), lines(5))}
<h3><i>6</i>Dạng 6 · Ném xiên, bài ngược: tìm góc ném ★★★</h3>${tag('9·2')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Một khẩu pháo bắn đạn với tốc độ ${ms(14)}, nòng nghiêng góc ${m('\\alpha')} so với phương ngang; đạn rơi xuống mặt phẳng ngang cùng độ cao nòng pháo. Bỏ qua lực cản, lấy ${g98}. Để đạn rơi cách pháo ${mm(15)}, góc ${m('\\alpha')} nhỏ nhất bằng bao nhiêu độ (làm tròn kết quả đến chữ số hàng phần mười)?</div>${sm(H.phao(''), 44)}</div>`, 5)}
${tl('Phần I', `Một vòi nước đặt trên mặt đất phun nước với tốc độ ${ms(20)}; nước rơi xuống mặt đất cùng độ cao miệng vòi. Bỏ qua lực cản, lấy ${g10}. Để nước rơi cách vòi ${mm(20)}, góc nghiêng của vòi so với phương ngang là`
  + p1([`${deg(30)} hoặc ${deg(60)}`, `${deg(15)} hoặc ${deg(75)}`, `chỉ ${deg(15)}`, `chỉ ${deg(45)}`]), wl('Lời giải ngắn:', 3) + chon())}
<h3><i>7</i>Bài tổng hợp: ném ngang và ném xiên</h3>${tag('9·3')}
${tl('Phần II · gộp dạng 1, 2, 4', `Một quả bóng được ném ngang từ độ cao ${mm(20)} với vận tốc ${ms(15)}. Bỏ qua lực cản, lấy ${g10}.`
  + p2([`Thời gian bay của quả bóng là ${sec(2)}.`,
        `Tầm xa của quả bóng là ${mm(30)}.`,
        `Tốc độ của quả bóng lúc chạm đất là ${ms(35)}.`,
        `Nếu ném xiên từ mặt đất với cùng tốc độ ${ms(15)}, góc ${deg(45)}, thì tầm xa là ${mm('22{,}5')}.`]), lines(5))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 1,24 &nbsp;|&nbsp; D2: 56 &nbsp;|&nbsp; D3: C &nbsp;|&nbsp; D4: 50 &nbsp;|&nbsp; D5: a) Đúng · b) Đúng · c) Sai · d) Đúng &nbsp;|&nbsp; D6: B &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};
