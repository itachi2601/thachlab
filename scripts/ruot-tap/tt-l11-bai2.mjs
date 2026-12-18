// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL11 Bài 2 · Mô tả dao động điều hoà (lesson 21).
// Nội dung theo content/lesson-samples/l11-mo-ta-dao-dong/theory.src.html (bản khớp SGK KNTT 17/12) + scripts/data/bai-tap-mau/21.json (5 dạng).
// PhET: pendulum-lab (URL lấy từ theory.src.html, kiểm 200 ngày 18/12/2026) + video thí nghiệm lò xo của bài.
// Đáp số tự làm / tổng hợp tính bằng Python 18/12/2026 (math, radian).
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai2.mjs → out/ruot-tap-vl11-bai2-tomtat.pdf
import { hinhL11b2 as H } from './hinh-l11-bai2.mjs';

export const traTT = 'li độ, biên độ 1·1 · thí nghiệm lò xo 1·2 · chu kì, tần số 2·1 · pha ban đầu 2·2 · lệch pha 3·1 · đồ thị x–t 3·2 · bẫy 3·3 · bài toán mẫu 3·4 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const x = m('x'), A = m('A'), Tc = m('T'), f = m('f'), w = m('\\omega'), ph = m('\\varphi'), t0 = nw(m('t=0'));
  const cm = (s) => nw(`${m(s)} cm`);
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (Câu 1–7), không in đáp án
  const ktn = ktnTu({
    1: { de: `Tần số góc ${nw(m('\\omega=10\\pi\\ \\mathrm{rad/s}'))}. Chu kì bằng bao nhiêu?`, ops: [m('10\\pi\\ \\mathrm s'), m('5\\ \\mathrm s'), m('0{,}1\\ \\mathrm s'), m('0{,}2\\ \\mathrm s')] },
    2: { de: `Vật dao động theo ${nw(m('x=A\\cos\\left(\\omega t-\\frac{\\pi}{3}\\right)'))}. Lúc ${t0} vật ở đâu?`, ops: [`Ở ${m('x=A/2')}, sắp sang phía ${x} dương.`, `Ở ${m('x=A/2')}, sắp sang phía ${x} âm.`, `Ở ${m('x=-A/2')}, sắp sang phía ${x} âm.`, `Ở ${m('x=-A/2')}, sắp sang phía ${x} dương.`], doc: true },
    3: { de: `Trên đồ thị ${x}–${m('t')}, hai đỉnh dương liên tiếp cách nhau ${nw('0,4 s')} và đỉnh cao ${nw('3 cm')}. Kết luận nào đúng?`, ops: [`${nw('T = 0,2 s')}; ${nw('A = 3 cm')}.`, `${nw('f = 0,4 Hz')}.`, `${nw('T = 0,4 s')}; ${nw('A = 3 cm')}.`, `${nw('A = 0,4 cm')}; ${nw('T = 3 s')}.`] },
    4: { de: 'Vật đi từ biên dương về đúng vị trí cân bằng. Câu nào đúng?', ops: [`Li độ bằng ${A}, quãng đường bằng 0.`, `Li độ bằng 0, quãng đường bằng ${A}.`, `Cả li độ và quãng đường đều bằng ${A}.`, 'Cả li độ và quãng đường đều bằng 0.'], doc: true },
    5: { de: `Tại thời điểm đang xét, ${nw(m('x=2\\ \\mathrm{cm}'))} và ${nw(m('A=5\\ \\mathrm{cm}'))}. Câu nào đúng?`, ops: ['Biên độ bằng 2 cm vì đó là li độ hiện tại.', 'Li độ bằng 5 cm vì biên độ chính là li độ.', 'Biên độ đang giảm từ 5 cm xuống 2 cm.', 'Li độ bằng 2 cm; biên độ vẫn là 5 cm.'], doc: true },
    6: { de: `Hai dao động cùng chu kì. Đổi mốc ${t0}. Điều nào đúng?`, ops: ['Pha ban đầu mỗi vật đổi; độ lệch pha không đổi.', 'Độ lệch pha đổi; pha ban đầu không đổi.', 'Cả pha ban đầu và độ lệch pha đều đổi.', 'Không đại lượng nào đổi, vì cùng chu kì.'], doc: true },
    7: { de: `So sánh ${cm('x_2=4\\cos\\left(2\\pi t-\\frac{\\pi}{2}\\right)')} với ${cm('x_1=4\\cos(2\\pi t)')}. Dao động 2 so với dao động 1 là`, ops: [`sớm pha ${m('\\pi/2')}.`, 'đồng pha, vì cùng biên độ.', `trễ pha ${m('\\pi/2')}.`, 'ngược pha.'], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, li độ và biên độ, thí nghiệm lò xo -->
<section class="page">
${head('BÀI 2 · MÔ TẢ DAO ĐỘNG ĐIỀU HOÀ', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Viết phương trình <b>dao động điều hoà</b>; gọi tên li độ, biên độ, pha, pha ban đầu</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính ${Tc}, ${f}, ${w}; đọc ${ph}: lúc ${t0} vật ở đâu, sắp đi chiều nào</div>
<div style="margin:.3mm 0"><span class="ck"></span>So <b>sớm, trễ, đồng, ngược pha</b>; đọc ${A}, ${Tc} trên đồ thị ${x}–${m('t')}</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Quả lắc đồng hồ đung đưa trong một khoảng cố định. An bắt đầu bấm giờ lúc quả lắc ở đầu bên phải; Bình bấm giờ muộn hơn, lúc nó đang qua giữa. Cùng một con lắc, hai người bắt đầu nhìn ở hai lúc khác nhau. Đại lượng nào đổi?</p>
<div class="opt"><span class="b">A</span><span>Biên độ và chu kì đều đổi</span></div>
<div class="opt"><span class="b">B</span><span>Chỉ pha ban đầu đổi; biên độ, chu kì không đổi</span></div>
<div class="opt"><span class="b">C</span><span>Tần số đổi vì người sau đếm ít nhịp hơn</span></div>
<div class="opt"><span class="b">D</span><span>Mọi đại lượng mô tả dao động đều đổi</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.conLac()}</div>
<h3><i>3</i>Li độ và biên độ</h3>${tag('1·1')}
<div class="fx"><div class="ten">Phương trình dao động điều hoà</div>
<div class="fxl">${m('x=A\\cos(\\omega t+\\varphi)')}</div>
<ul class="dn"><li><span class="ky">${x}</span><span>li độ (cm hoặc m)</span></li><li><span class="ky">${A}</span><span>biên độ (cm hoặc m)</span></li><li><span class="ky">${w}</span><span>tần số góc (rad/s)</span></li><li><span class="ky">${ph}</span><span>pha ban đầu (rad)</span></li><li><span class="ky">${m('\\omega t+\\varphi')}</span><span>pha của dao động tại thời điểm ${m('t')} (rad)</span></li></ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Li độ</b> ${x}: độ dịch chuyển của vật khỏi <b>vị trí cân bằng</b> (vị trí vật nằm yên nếu không dao động), có dấu.</li>
</ul><ul style="margin-top:0">
<li><b>Biên độ</b> ${A}: độ dịch chuyển cực đại, luôn dương; vật luôn ở trong đoạn ${m('[-A;A]')}. ${A} phụ thuộc <b>cách kích thích</b>: kéo xa thì ${A} lớn.</li>
</ul></div>
<div class="vd"><b>Ví dụ:</b> ${cm('x=4\\cos(\\pi t)')} có ${nw(m('A=4\\ \\mathrm{cm}'))}, ${nw(m('\\omega=\\pi\\ \\mathrm{rad/s}'))}, ${nw(m('\\varphi=0'))}; lúc ${t0}: ${nw(m('x=4\\cos0=4\\ \\mathrm{cm}'))}.</div>
<h3><i>4</i>Thí nghiệm: vật không ra khỏi đoạn [−A; A]</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> lò xo nằm ngang, đánh dấu O. Kéo vật lệch ${nw('4 cm')} rồi thả; ${nw(m('T=2\\ \\mathrm s'))}. Ghi li độ lúc ${t0} rồi cứ thêm ${m('T/4')}.</li>
</ul><ul style="margin-top:0">
<li><b>Quan sát:</b> vật qua O, tới đầu âm rồi quay lại, không vượt hai đầu.</li>
</ul>
<table class="gon"><tr><th>${m('t')} (s)</th><td>0</td><td>0,5</td><td>1,0</td><td>1,5</td></tr><tr><th>${x} (cm)</th><td>4</td><td>0</td><td>−4</td><td>0</td></tr></table>
<ul style="margin-top:.6mm">
<li><b>Rút ra:</b> li độ nằm trong ${m('[-4;4]')} cm; ${nw(m('A=4\\ \\mathrm{cm}'))} do cách kéo. Hai lần ${m('x=0')} là hai trạng thái khác nhau: muốn biết vật sắp đi đâu phải xem pha.</li>
</ul></div>${H.loXo('Bên kia O, vật đi xa nhất tới vạch nào?')}</div>
${foot(1)}</section>

<!-- TRANG 2: chu kì, tần số, tần số góc; pha ban đầu -->
<section class="page">
${head('CHU KÌ · TẦN SỐ · PHA BAN ĐẦU')}
<h3><i>1</i>Chu kì, tần số, tần số góc</h3>${tag('2·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Chu kì</b> ${Tc}: thời gian thực hiện một dao động toàn phần, tức vật trở lại vị trí cũ theo chiều cũ (${m('+A\\to-A\\to+A')}).</li>
</ul><ul style="margin-top:0">
<li><b>Tần số</b> ${f}: số dao động toàn phần thực hiện trong một giây.</li>
</ul></div>
<div class="fx"><div class="ten">Chu kì, tần số, tần số góc</div>
<div class="fxl">${m('f=\\dfrac{1}{T}\\qquad\\omega=2\\pi f=\\dfrac{2\\pi}{T}')}</div>
<ul class="dn"><li><span class="ky">${Tc}</span><span>chu kì (s)</span></li><li><span class="ky">${f}</span><span>tần số (Hz)</span></li><li><span class="ky">${w}</span><span>tần số góc, luôn dương (rad/s)</span></li></ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>${Tc}, ${f}, ${w} do <b>cấu tạo hệ</b>; ${A} do <b>cách kích thích</b>. Với một vật, bốn đại lượng này không đổi theo lúc bắt đầu nhìn; ${ph} thì đổi.</li>
</ul></div>
<div class="vd"><b>Ví dụ:</b> đếm 20 dao động hết ${nw('16 s')}: ${nw(m('T=16/20=0{,}8\\ \\mathrm s'))}, ${nw(m('f=1{,}25\\ \\mathrm{Hz}'))}, ${nw(m('\\omega=2{,}5\\pi\\ \\mathrm{rad/s}'))}. Chú ý: ${m('\\omega/(2\\pi)')} là ${f}, chưa phải ${Tc}.</div>
${ktn([1])}
<h3><i>2</i>Pha ban đầu</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Pha ${m('\\omega t+\\varphi')} cho biết trạng thái của vật lúc ${m('t')}; ${ph} là pha lúc ${t0}, lấy trong ${m('(-\\pi;\\pi]')}, phụ thuộc cách kích thích và cách chọn mốc ${t0}.</li>
</ul><ul style="margin-top:0">
<li><b>Vòng tròn pha:</b> điểm M chạy đều trên vòng tròn bán kính ${A}, ngược chiều kim đồng hồ; hình chiếu P của M lên Ox là li độ. ${ph} là góc có hướng từ Ox tới bán kính OM lúc ${t0}: dương nếu quay ngược chiều kim đồng hồ.</li>
</ul></div>${H.vongPha()}</div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Mẹo chiều:</b> tăng ${m('t')} một chút; ${x} giảm thì vật đi về phía âm, ${x} tăng thì đi về phía dương.</li>
</ul></div>
<table class="gon"><tr><th>Lúc ${t0}</th><th style="width:30mm">${ph}</th></tr>
<tr><td>ở biên dương, sắp về O</td><td>${m('0')}</td></tr>
<tr><td>ở O, sắp sang phía dương</td><td>${m('-\\pi/2')}</td></tr>
<tr><td>ở biên âm, sắp về O</td><td>${m('\\pi')}</td></tr>
<tr><td>ở O, sắp sang phía âm</td><td>${m('\\pi/2')}</td></tr></table>
<div class="tt-ly"><ul style="margin-top:.6mm">
<li><b>Đổi lúc bấm giờ:</b> bắt đầu nhìn muộn ${m('\\tau')} thì ${nw(m("t=t'+\\tau"))}; pha ban đầu mới là ${nw(m('\\varphi+\\omega\\tau'))}, còn ${A}, ${w} giữ nguyên.</li>
</ul></div>
${foot(2)}</section>

<!-- TRANG 3: độ lệch pha, đồ thị x–t, bẫy, bài toán mẫu -->
<section class="page">
${head('ĐỘ LỆCH PHA · ĐỒ THỊ LI ĐỘ – THỜI GIAN')}
<h3><i>1</i>Độ lệch pha</h3>${tag('3·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>Hai dao động cùng ${w}: hiệu pha không phụ thuộc ${m('t')}.</li>
</ul><ul style="margin-top:0">
<li>Ví dụ ${nw(m('x_1=A\\cos(\\omega t)'))} và ${nw(m('x_2=A\\cos(\\omega t-\\pi/2)'))} lệch pha ${m('\\pi/2')}: đỉnh của dao động 1 đến trước một khoảng ${nw(m('T/4'))}.</li>
</ul></div>${H.lechPha()}</div>
<div class="fx"><div class="ten">Độ lệch pha và thời gian lệch</div>
<div class="fxl">${m('\\Delta\\varphi=|\\varphi_1-\\varphi_2|\\qquad\\Delta t=\\dfrac{\\Delta\\varphi}{\\omega}')}</div>
<ul class="dn"><li><span class="ky">${m('\\Delta\\varphi')}</span><span>độ lệch pha (rad)</span></li><li><span class="ky">${m('\\Delta t')}</span><span>khoảng thời gian lệch (s)</span></li></ul></div>
<table class="gon"><tr><th style="width:52mm">Khi</th><th>Dao động 1 so với dao động 2</th></tr>
<tr><td>${m('\\varphi_1>\\varphi_2')}</td><td>sớm pha (đỉnh đến trước)</td></tr>
<tr><td>${m('\\varphi_1<\\varphi_2')}</td><td>trễ pha</td></tr>
<tr><td>${m('\\varphi_1=\\varphi_2')}</td><td>đồng pha: cùng lên, cùng xuống</td></tr>
<tr><td>${m('\\varphi_1=\\varphi_2\\pm\\pi')}</td><td>ngược pha: vật 1 ở ${m('+A')} thì vật 2 ở ${m('-A')}</td></tr></table>
<div class="tt-ly"><ul style="margin-top:.6mm">
<li><b>Hiệu lớn hơn ${m('\\pi')}:</b> cộng hoặc trừ ${m('2\\pi')} để đưa hiệu về ${m('[-\\pi;\\pi]')} rồi mới so. Ví dụ ${m('\\varphi_1=5\\pi/6')}, ${m('\\varphi_2=-5\\pi/6')}: hiệu ${m('5\\pi/3')}, trừ ${m('2\\pi')} còn ${m('-\\pi/3')}, nên dao động 1 trễ pha ${m('\\pi/3')}.</li>
</ul></div>
${ktn([2])}
<h3><i>2</i>Đọc đồ thị li độ – thời gian</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>Độ cao đỉnh dương là ${A}; hai đỉnh dương liên tiếp cách nhau ${Tc}. Trục hoành là <b>thời gian</b>, không phải quãng đường. Đồ thị dốc xuống: vật đi về phía âm; dốc lên: về phía dương.</li>
</ul><ul style="margin-top:0">
<li><b>Thí nghiệm năm lần đọc:</b> ${nw('A = 5,0 cm')}, ${nw('T = 1,00 s')}, ${nw(m('\\varphi=0'))}; đọc thước (độ chia ${nw('0,1 cm')}) mỗi ${nw('0,10 s')}.</li>
</ul></div>${H.namCham()}</div>
<table class="gon"><tr><th>${m('t')} (s)</th><td>0</td><td>0,10</td><td>0,20</td><td>0,30</td><td>0,40</td></tr>
<tr><th>${x} tính (cm)</th><td>5,000</td><td>4,045</td><td>1,545</td><td>−1,545</td><td>−4,045</td></tr>
<tr><th>${x} đọc (cm)</th><td>5,0</td><td>4,0</td><td>1,5</td><td>−1,5</td><td>−4,0</td></tr></table>
<div class="tt-ly"><ul style="margin-top:.6mm">
<li><b>Rút ra:</b> năm chấm nằm trên đường côsin. Ở ${nw('t = 0,10 s')}, sai số tuyệt đối ${nw(m('|4{,}045-4{,}0|=0{,}045\\ \\mathrm{cm}'))}, do thước chỉ chia tới ${nw('0,1 cm')}. Mỗi ${nw('0,10 s')}, li độ đổi ít ở gần biên, nhiều ở gần O.</li>
</ul></div>
${ktn([3])}
<h3><i>3</i>Ba cái bẫy hay sập</h3>${tag('3·3')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Về giữa rồi nên quãng đường cũng bằng 0.”</b> Li độ là độ lệch khỏi O, có dấu; quãng đường là độ dài đã đi, luôn dương, cộng dồn, có thể lớn hơn ${A}.</span></div>
<div class="trap"><span><b>“Thấy ${m('x=2')} cm thì ${m('A=2')} cm.”</b> Li độ đổi từng lúc; biên độ là cực đại của cả dao động, với một vật không đổi.</span></div>
<div class="trap"><span><b>“Đổi mốc ${t0} thì độ lệch pha đổi.”</b> Mỗi pha cộng thêm cùng ${m('\\omega\\tau')}, hiệu giữ nguyên. Cùng biên độ chưa phải đồng pha.</span></div></div>
${ktn([4, 5, 6])}
<h3><i>4</i>Bài toán mẫu: đọc phương trình, viết dao động trễ pha</h3>${tag('3·4')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin-top:0">Một vật dao động điều hoà trên trục Ox: ${cm('x=6\\cos\\left(\\pi t+\\frac{\\pi}{3}\\right)')}, ${m('t')} tính bằng giây. a) Xác định ${A}, ${w}, ${ph}, rồi tính ${Tc} và ${f}. b) Lúc ${t0}, vật ở đâu và sắp đi chiều nào? c) Viết phương trình dao động cùng ${A}, cùng ${w}, trễ pha ${m('\\pi/2')} so với dao động này.</p>
<ul>
<li>a) ${nw(m('A=6\\ \\mathrm{cm}'))}, ${nw(m('\\omega=\\pi\\ \\mathrm{rad/s}'))}, ${nw(m('\\varphi=\\pi/3'))}; ${nw(m('T=2\\pi/\\omega=2\\ \\mathrm s'))}, ${nw(m('f=0{,}5\\ \\mathrm{Hz}'))}.</li>
</ul><ul>
<li>b) ${nw(m('x_0=6\\cos\\frac{\\pi}{3}=3\\ \\mathrm{cm}'))}; tăng ${m('t')}, góc lớn hơn ${m('\\pi/3')} nên côsin giảm: vật đi theo chiều âm, về phía O.</li>
</ul><ul>
<li>c) Trễ pha là trừ: ${nw(m("\\varphi'=\\frac{\\pi}{3}-\\frac{\\pi}{2}=-\\frac{\\pi}{6}"))}, nên ${cm("x'=6\\cos\\left(\\pi t-\\frac{\\pi}{6}\\right)")}.</li>
</ul></div>${H.mauVong('M lúc t = 0 trên vòng tròn pha.')}</div>
${ktn([7])}
<h3><i>5</i>Đời sống</h3>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Đồng hồ quả lắc, xích đu:</b> đẩy mạnh chỉ đổi ${A}; nhịp ${Tc} do cấu tạo (chiều dài dây).</li>
</ul><ul style="margin-top:0">
<li><b>Máy đếm nhịp:</b> mỗi tiếng gõ cách nhau một chu kì.</li>
</ul></div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Viết phương trình dao động điều hoà, gọi tên từng đại lượng.', 4)}
${cot(`<b>2.</b> ${x} và ${A} khác nhau thế nào? Vật nằm trong đoạn nào?`, 4)}
${cot(`<b>3.</b> Viết ${f} và ${w} theo ${Tc}. Đại lượng nào do cấu tạo hệ, đại lượng nào do cách kích thích?`, 4)}
${cot(`<b>4.</b> ${ph} cho biết gì? Nằm trong khoảng nào? Trên vòng tròn pha, ${ph} là góc nào?`, 4)}
${cot(`<b>5.</b> ${m('x_1=A\\cos(\\omega t)')} và ${m('x_2=A\\cos(\\omega t-\\pi/2)')}: đỉnh của dao động nào đến trước, trước bao lâu?`, 4)}
${cot(`<b>6.</b> Đọc ${A} và ${Tc} trên đồ thị ${x}–${m('t')} thế nào? Vì sao số đọc trên thước lệch số tính?`, 4)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, PhET con lắc + video thí nghiệm -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
${thuThach([
    ['★', `${nw('A = 5 cm')}, ${nw('T = 2 s')}, ${nw(m('\\varphi=0'))}. Tính ${f} và ${w}.`, 2],
    ['★★', `${cm('x=3\\cos(4\\pi t+\\pi/6)')}. Lúc ${t0}, vật ở li độ nào và đi theo chiều nào?`, 3],
    ['★★★', `Hai dao động cùng ${nw('T = 2 s')} có ${m('\\varphi_1=\\pi/3')}, ${m('\\varphi_2=-\\pi/6')}. Dao động nào sớm pha? Lệch bao nhiêu (${m('\\Delta\\varphi')}, ${m('\\Delta t')})? Đổi mốc thời gian sang ${nw('t = 0,5 s')} thì độ lệch pha còn như cũ không?`, 5],
  ])}
<h3><i>3</i>Mô phỏng và video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['pendulum-lab', 'Đo chu kì con lắc', `<div class="hint">Màn Giới thiệu; tích Đồng hồ và Đánh dấu chu kỳ. Đổi khối lượng, rồi đổi chiều dài.</div>` + wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l11-motadddh-01-20261127.mp4', 'Con lắc lò xo kéo lệch 4 cm', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Đọc phương trình: A, ω, φ, T, f và li độ ★</h3>${tag('7·1')}
${vd('Phần II', `Một vật dao động điều hoà trên trục Ox với phương trình ${cm('x=8\\cos\\left(5\\pi t-\\frac{\\pi}{3}\\right)')}, ${m('t')} tính bằng giây.`
  + p2([`Biên độ dao động là ${nw('8 cm')}.`,
        `Pha ban đầu của dao động là ${nw(m('\\pi/3\\ \\mathrm{rad}'))}.`,
        `Chu kì dao động là ${nw('0,4 s')}.`,
        `Lúc ${nw('t = 0,1 s')}, li độ của vật xấp xỉ ${nw('6,93 cm')}.`]), 4)}
${tl('Phần III', `Một vật dao động điều hoà với phương trình ${cm('x=10\\cos\\left(4\\pi t+\\frac{\\pi}{6}\\right)')}, ${m('t')} tính bằng giây. Li độ của vật lúc ${nw('t = 0,25 s')} bằng bao nhiêu xentimét? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(2) + p3())}
<h3><i>2</i>Dạng 2 · Viết phương trình từ li độ và chiều chuyển động lúc t = 0 ★★</h3>${tag('7·2')}
${vd('Phần I', `Một vật dao động điều hoà trên trục Ox với biên độ ${nw('6 cm')}, chu kì ${nw('0,5 s')}. Chọn ${t0} lúc vật ở li độ ${nw('−3 cm')} và đang chuyển động theo chiều dương. Phương trình dao động của vật là`
  + p1([cm('x=6\\cos\\left(4\\pi t+\\frac{2\\pi}{3}\\right)'), cm('x=6\\cos\\left(4\\pi t-\\frac{2\\pi}{3}\\right)'), cm('x=6\\cos\\left(2\\pi t-\\frac{2\\pi}{3}\\right)'), cm('x=6\\cos\\left(4\\pi t-\\frac{\\pi}{3}\\right)')], true), 3)}
${tl('Phần III', `Một vật dao động điều hoà với biên độ ${nw('4 cm')}, chu kì ${nw('1 s')}. Chọn ${t0} lúc vật ở li độ ${nw('2 cm')} và đang chuyển động theo chiều âm. Kể từ ${t0}, sau bao nhiêu giây vật tới biên âm lần đầu tiên? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(3) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Độ lệch pha: sớm, trễ, lệch bao lâu, ngược pha ★★</h3>${tag('8·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 36mm"><div>Hai vật dao động điều hoà trên hai trục song song, cùng chiều dương, với ${cm('x_1=3\\cos\\left(4\\pi t+\\frac{\\pi}{6}\\right)')} và ${cm('x_2=5\\cos\\left(4\\pi t-\\frac{\\pi}{3}\\right)')}, ${m('t')} tính bằng giây.</div>${H.haiBanKinh()}</div>`
  + p2([`Dao động ${m('x_1')} sớm pha hơn dao động ${m('x_2')}.`,
        `Độ lệch pha của hai dao động là ${nw(m('\\pi/3\\ \\mathrm{rad}'))}.`,
        `Đỉnh dương của ${m('x_1')} đến trước đỉnh dương của ${m('x_2')} một khoảng ${nw('0,125 s')}.`,
        `Dao động ${cm('x_3=3\\cos\\left(4\\pi t-\\frac{5\\pi}{6}\\right)')} ngược pha với ${m('x_1')}.`]), 6)}
${tl('Phần I', `Hai dao động điều hoà ${cm('x_1=4\\cos\\left(2\\pi t+\\frac{3\\pi}{4}\\right)')} và ${cm('x_2=4\\cos\\left(2\\pi t-\\frac{3\\pi}{4}\\right)')}. Dao động ${m('x_1')} so với dao động ${m('x_2')}`
  + p1([`sớm pha ${m('3\\pi/2')}.`, `trễ pha ${m('\\pi/2')}.`, `sớm pha ${m('\\pi/2')}.`, 'ngược pha.']), chon())}
<h3><i>4</i>Dạng 4 · Đọc đồ thị li độ – thời gian ★★★</h3>${tag('8·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 50mm"><div>Đồ thị li độ – thời gian của một vật dao động điều hoà như hình bên (${x} tính bằng cm, ${m('t')} tính bằng giây).</div>${H.doThiD4('Điểm lúc t = 0: đồ thị đi lên hay đi xuống?')}</div>`
  + p2([`Biên độ dao động là ${nw('4 cm')}.`,
        `Chu kì dao động là ${nw('1,5 s')}.`,
        `Tần số góc của dao động xấp xỉ ${nw('4,19 rad/s')}.`,
        `Lúc ${t0}, vật đang chuyển động theo chiều dương.`]), 4)}
${tl('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 50mm"><div>Đồ thị li độ – thời gian của một vật dao động điều hoà như hình bên (${x} tính bằng cm, ${m('t')} tính bằng giây). Tần số góc của dao động bằng bao nhiêu rad/s? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i></div>${H.doThiTT1('Đọc khoảng cách hai đỉnh dương liên tiếp.')}</div>`, lines(2) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Đổi mốc thời gian: pha ban đầu đổi ★★★</h3>${tag('9·1')}
${vd('Phần I', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Hai học sinh An và Bình cùng quan sát một con lắc lò xo. Theo đồng hồ của An, ${cm('x=8\\cos\\left(2\\pi t-\\frac{5\\pi}{6}\\right)')}, ${m('t')} tính bằng giây. Bình bấm đồng hồ muộn hơn An ${nw('0,25 s')}: khi đồng hồ của Bình chỉ ${nw(m("t'=0"))} thì đồng hồ của An chỉ ${nw('t = 0,25 s')}. Phương trình li độ theo đồng hồ của Bình là</div>${H.haiDongHo()}</div>`
  + p1([cm("x=8\\cos\\left(2\\pi t'-\\frac{\\pi}{3}\\right)"), cm("x=8\\cos\\left(2\\pi t'+\\frac{2\\pi}{3}\\right)"), cm("x=8\\cos\\left(2\\pi t'-\\frac{5\\pi}{6}\\right)"), cm("x=4\\cos\\left(2\\pi t'-\\frac{\\pi}{3}\\right)")], true), 3)}
${tl('Phần III', `Theo đồng hồ của An, một vật dao động với ${cm('x=6\\cos\\left(4\\pi t+\\frac{\\pi}{3}\\right)')}, ${m('t')} tính bằng giây. Bình bấm đồng hồ muộn hơn An ${nw('0,125 s')}. Lúc Bình bắt đầu bấm giờ, li độ của vật bằng bao nhiêu xentimét? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(3) + p3())}
<h3><i>6</i>Bài tổng hợp</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1, 2, 3, 5', `Một vật dao động điều hoà trên trục Ox với phương trình ${cm('x=4\\cos\\left(2\\pi t+\\frac{\\pi}{6}\\right)')}, ${m('t')} tính bằng giây.`
  + p2([`Chu kì dao động là ${nw('1 s')}.`,
        `Lúc ${t0}, vật ở li độ ${nw('2 cm')} và đi theo chiều dương.`,
        `Dao động ${cm('x_2=4\\cos\\left(2\\pi t-\\frac{\\pi}{3}\\right)')} trễ pha ${m('\\pi/2')} so với dao động trên.`,
        `Chọn lại mốc thời gian muộn hơn ${nw('0,5 s')} thì pha ban đầu mới là ${nw(m('-5\\pi/6\\ \\mathrm{rad}'))}.`]), lines(4))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: −8,7 &nbsp;|&nbsp; D2: 0,33 &nbsp;|&nbsp; D3: B &nbsp;|&nbsp; D4: 5,24 &nbsp;|&nbsp; D5: −5,2 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Đúng</div>
${foot(9)}</section>`;
};
