// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL11 Bài 3 · Vận tốc, gia tốc trong dao động điều hoà (lesson 22).
// Nội dung theo content/lesson-samples/l11-van-toc-gia-toc/theory.src.html (bản khớp SGK KNTT 17/12) + scripts/data/bai-tap-mau/22.json (5 dạng).
// Không có PhET trong bài → QR trỏ hai clip thí nghiệm dựng lại của bài (con lắc lò xo đo A, T; ba đồ thị x, v, a).
// Đáp số tự làm / tổng hợp tính bằng Python 18/12/2026 (radian, π máy tính).
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai3.mjs → out/ruot-tap-vl11-bai3-tomtat.pdf
import { hinhL11b3 as H } from './hinh-l11-bai3.mjs';

export const traTT = 'vận tốc 1·1 · thí nghiệm 1·2 · gia tốc 2·1 · quan hệ pha 2·2 · hệ thức 2·3 · thời gian tới mốc 3·1 · bẫy 3·2 · bài toán mẫu 3·3 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s) => nw(m(s));
  const om = m('\\omega'), vmx = m('v_{\\max}'), amx = m('|a|_{\\max}');
  const pi = nw(m('\\pi\\approx3{,}14'));
  const CLIP = (n) => `https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l11-vantocdddh-${n}-20261127.mp4`;
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (không in đáp án)
  const ktn = ktnTu({
    1: { de: `${m('\\varphi=0')}, ${m('x=A\\cos(\\omega t)')}. Tại ${m('t=T/4')}, vận tốc bằng bao nhiêu?`, ops: [m('+A\\omega'), m('0'), m('-A\\omega'), m('-A\\omega^2')] },
    2: { de: `${m('a_{\\max}=+A\\omega^2')} đạt tại đâu?`, ops: ['Biên dương.', 'Vị trí cân bằng, đang đi theo chiều dương.', 'Vị trí cân bằng, đang đi theo chiều âm.', 'Biên âm.'], doc: true },
    3: { de: `Vật dao động điều hoà với biên độ ${u('A=10\\ \\mathrm{cm}')}, ${u('\\omega=4\\ \\mathrm{rad/s}')}. Khi vật ở li độ ${u('x=6\\ \\mathrm{cm}')}, tốc độ của vật là`, ops: [u('8\\ \\mathrm{cm/s}'), u('16\\ \\mathrm{cm/s}'), u('\\approx46{,}6\\ \\mathrm{cm/s}'), u('32\\ \\mathrm{cm/s}')] },
    4: { de: `Từ O tới ${m('\\pm A\\sqrt2/2')} mất bao lâu?`, ops: [m('T/12'), m('T/6'), m('T/4'), m('T/8')] },
    5: { de: 'Vật qua O theo chiều âm. Phát biểu nào đúng?', ops: [`${m('v=-A\\omega')} và ${m('|v|=A\\omega')}.`, `${m('v=+A\\omega')}, vì tốc độ lớn nhất luôn lấy dấu dương.`, `${m('v=0')}, vì ${m('a=0')} tại O.`, `${m('|v|=0')}, vì vật đổi chiều tại O.`], doc: true },
    6: { de: 'Vật đi từ O ra biên dương. Câu nào đúng?', ops: [`${m('\\vec a')} cùng chiều ${m('\\vec v')}, nhanh dần đều.`, `${m('\\vec a')} cùng chiều ${m('\\vec v')}, nhanh dần không đều.`, `${m('\\vec a')} ngược chiều ${m('\\vec v')}, chậm dần không đều.`, `${m('a=0')} trên cả đoạn, vì tốc độ đang giảm.`], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, vận tốc, thí nghiệm -->
<section class="page">
${head('BÀI 3 · VẬN TỐC, GIA TỐC TRONG DAO ĐỘNG ĐIỀU HOÀ', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Viết <b>${m('v')} và ${m('a')}</b> khi biết ${m('x=A\\cos(\\omega t+\\varphi)')}, kể cả ${m('a=-\\omega^2x')}</div>
<div style="margin:.3mm 0"><span class="ck"></span>Chỉ chỗ ${m('|v|')}, ${m('|a|')} lớn nhất và nhỏ nhất; đọc chiều ${m('\\vec v')}, ${m('\\vec a')}</div>
<div style="margin:.3mm 0"><span class="ck"></span>Dùng ba <b>hệ thức không chứa ${m('t')}</b> và các mốc thời gian ${m('T/12')}, ${m('T/8')}, ${m('T/6')}, ${m('T/4')}</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Ghế xích đu đưa lên cao rồi hạ xuống. Trên quỹ đạo của ghế, chỗ nào tốc độ lớn nhất?</p>
<div class="opt"><span class="b">A</span><span>Hai điểm cao nhất, vì ghế vừa tích được đà</span></div>
<div class="opt"><span class="b">B</span><span>Chỗ thấp nhất, khi qua vị trí cân bằng</span></div>
<div class="opt"><span class="b">C</span><span>Mọi chỗ như nhau, vì chu kì không đổi</span></div>
<div class="opt"><span class="b">D</span><span>Ngay sau khi rời điểm cao, vì lúc đó mới bắt đầu nhanh</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.xichDu()}</div>
<h3><i>3</i>Vận tốc: sớm pha π/2, cực đại khi qua O</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div>
<ul style="margin-top:0"><li>Vật là hình chiếu của điểm ${m('M')} chạy đều trên đường tròn bán kính ${m('A')}. ${m('M')} có tốc độ ${m('A\\omega')}, hướng theo tiếp tuyến; chiếu vận tốc của ${m('M')} lên trục ${m('Ox')} được ${m('v')}.</li></ul>
<ul><li>${m('v')} biến thiên điều hoà cùng tần số, <b>sớm pha ${m('\\pi/2')}</b> (vuông pha) so với ${m('x')}; ${m('x')} theo cm thì ${m('v')} theo cm/s.</li></ul>
</div>${H.vongTron('Điểm M chạy đều trên vòng tròn; bóng của M trên trục x là vật.')}</div>
<div class="fx"><div class="ten">Vận tốc</div>
<div class="fxl">${m('\\begin{aligned}v&=-A\\omega\\sin(\\omega t+\\varphi)=A\\omega\\cos\\!\\left(\\omega t+\\varphi+\\tfrac{\\pi}{2}\\right)\\\\ v_{\\max}&=A\\omega\\end{aligned}')}</div>
<ul class="dn"><li><span class="ky">${m('v')}</span><span>vận tốc (cm/s hoặc m/s)</span></li><li><span class="ky">${vmx}</span><span>tốc độ cực đại (cm/s hoặc m/s)</span></li><li><span class="ky">${m('A,\\ \\omega,\\ \\varphi')}</span><span>biên độ, tần số góc (rad/s), pha ban đầu (rad)</span></li></ul></div>
<div class="tt-ly"><ul style="margin-top:0"><li><b>Tốc độ</b> ${m('|v|')}: bằng 0 tại hai biên, lớn nhất ${m('A\\omega')} khi qua vị trí cân bằng O.</li></ul></div>
<div class="tt-ly"><ul style="margin-top:0"><li><b>Vận tốc</b> ${m('v')} có dấu: ${m('v=+A\\omega')} khi qua O theo chiều dương; ${m('v_{\\min}=-A\\omega')} (không phải 0) khi qua O theo chiều âm.</li></ul></div>
<div class="tt-ly"><ul style="margin-top:0"><li>${m('\\vec v')} cùng chiều chuyển động. Từ O ra biên: chậm dần. Từ biên về O: nhanh dần. Vật đổi chiều tại hai biên.</li></ul></div>
${ktn([1])}
<h3><i>4</i>Thí nghiệm: đo A, T rồi tính v và a</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div>
<ul style="margin-top:0"><li><b>Làm:</b> con lắc lò xo nằm ngang. Kéo lệch ${u('A=4{,}0\\ \\mathrm{cm}')} (thước, sai số ${u('0{,}1\\ \\mathrm{cm}')}) rồi thả. Bấm giờ 10 dao động ${m('t_{10}')}, năm lần: 8,02 s; 7,96 s; 8,08 s; 7,94 s; 8,00 s.</li></ul>
<ul><li><b>Tính:</b> ${m('T=t_{10}/10')}, trung bình ${u('T=0{,}800\\ \\mathrm s')}; ${m('\\omega=2\\pi/T=7{,}854\\ \\mathrm{rad/s}')}; ${m('v_{\\max}=A\\omega=31{,}42\\ \\mathrm{cm/s}')}.</li></ul>
</div>${H.conLac()}</div>
<div class="tt-ly"><ul style="margin-top:0"><li><b>Rút ra:</b> tại ${u('x=2{,}0\\ \\mathrm{cm}')} tốc độ 27,21 cm/s, tại biên bằng 0: càng xa O, tốc độ càng nhỏ, ${m('|a|')} càng lớn. ${m('\\Delta A/A=0{,}025>\\Delta T/T\\approx0{,}009')}: thước đo ${m('A')} quyết định sai số của ${vmx}.</li></ul></div>
${foot(1)}</section>

<!-- TRANG 2: gia tốc, quan hệ pha, hệ thức độc lập -->
<section class="page">
${head('GIA TỐC · QUAN HỆ PHA · HỆ THỨC BỎ t')}
<h3><i>1</i>Gia tốc: trái dấu với x, luôn hướng về O</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div>
<ul style="margin-top:0"><li>${m('|a|=0')} tại O; ${amx} tại hai biên. ${m('a_{\\min}=-A\\omega^2')} tại biên dương, ${m('a_{\\max}=+A\\omega^2')} tại biên âm.</li></ul>
<ul><li>${m('\\vec a')} luôn hướng về O, đổi chiều khi qua O.</li></ul>
<ul><li>Ra biên: ${m('\\vec v')}, ${m('\\vec a')} ngược chiều, chậm dần. Về O: cùng chiều, nhanh dần. ${m('|a|')} đổi theo ${m('x')} nên <b>không có</b> nhanh dần đều hay chậm dần đều.</li></ul>
<ul><li>Trong một chu kì, ${m('v')} và ${m('a')} cùng dấu trong ${m('\\Delta t=T/2')} (hai quãng từ biên về O). Với ${m('\\varphi=0')}: tại ${m('T/2')} vật ở ${m('-A')}, ${m('v=0')}, ${m('a=+A\\omega^2')}.</li></ul>
</div>${H.xva('<span style="font-family:KaTeX_Math;font-style:italic">φ</span> = 0. Nét liền: x · nét đứt: v · nét chấm: a. Vạch đứt dọc: T/4, T/2, 3T/4, T.')}</div>
<div class="fx"><div class="ten">Gia tốc</div>
<div class="fxl">${m('\\begin{aligned}a&=-A\\omega^2\\cos(\\omega t+\\varphi)=-\\omega^2x\\\\ |a|_{\\max}&=A\\omega^2\\end{aligned}')}</div>
<ul class="dn"><li><span class="ky">${m('a')}</span><span>gia tốc (cm/s² hoặc m/s²); ${m('x')}: li độ</span></li></ul></div>
${ktn([2])}
<h3><i>2</i>Quan hệ pha và vị trí đặc biệt</h3>${tag('2·2')}
<div class="two"><table class="gon"><tr><th>Cặp</th><th>Lệch pha</th></tr>
<tr><td>${m('v')} so với ${m('x')}</td><td>sớm ${m('\\pi/2')}: vuông pha</td></tr>
<tr><td>${m('a')} so với ${m('v')}</td><td>sớm ${m('\\pi/2')}: vuông pha</td></tr>
<tr><td>${m('a')} so với ${m('x')}</td><td>sớm ${m('\\pi')}: ngược pha</td></tr></table>
<table class="gon"><tr><th>Vị trí</th><th>${m('|v|')}</th><th>${m('|a|')}</th></tr>
<tr><td>O</td><td>${vmx}</td><td>0</td></tr>
<tr><td>${m('\\pm A/2')}</td><td>${m('v_{\\max}\\sqrt3/2')}</td><td>${m('a_{\\max}/2')}</td></tr>
<tr><td>${m('\\pm A\\sqrt2/2')}</td><td>${m('v_{\\max}\\sqrt2/2')}</td><td>${m('a_{\\max}\\sqrt2/2')}</td></tr>
<tr><td>${m('\\pm A\\sqrt3/2')}</td><td>${m('v_{\\max}/2')}</td><td>${m('a_{\\max}\\sqrt3/2')}</td></tr>
<tr><td>${m('\\pm A')}</td><td>0</td><td>${m('a_{\\max}')}</td></tr></table></div>
<div class="tt-ly"><ul><li>Dấu của ${m('v')} theo chiều chuyển động, không theo dấu ${m('x')}; ${m('a')} luôn trái dấu ${m('x')}. Trong bảng, ${m('a_{\\max}')} là độ lớn ${m('A\\omega^2')}.</li></ul></div>
<h3><i>3</i>Hệ thức độc lập với thời gian (mở rộng)</h3>${tag('2·3')}
<div class="fx"><div class="ten">Hệ thức không chứa t</div>
<div class="fxl">${m('\\begin{aligned}A^2&=x^2+\\dfrac{v^2}{\\omega^2}\\\\ A^2&=\\dfrac{v^2}{\\omega^2}+\\dfrac{a^2}{\\omega^4}\\\\ a&=-\\omega^2x\\end{aligned}')}</div>
<div class="fxg">Đồ thị ${m('x')}–${m('v')} và ${m('v')}–${m('a')} là elip; đồ thị ${m('a')}–${m('x')} là đoạn thẳng qua gốc. Gốc: hai đại lượng vuông pha, biên độ ${m('M')}, ${m('N')} thì ${m('(m/M)^2+(n/N)^2=1')}.</div></div>
<div class="vd"><b>Ví dụ:</b> ${u('\\omega=10\\ \\mathrm{rad/s}')}; lúc ${u('x=3\\ \\mathrm{cm}')} thì ${u('v=40\\ \\mathrm{cm/s}')}: ${m('v/\\omega=4\\ \\mathrm{cm}')}, ${m('A^2=3^2+4^2=25')}, nên ${u('A=5\\ \\mathrm{cm}')}.</div>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: thời gian tới mốc, bẫy, bài toán mẫu, đời sống -->
<section class="page">
${head('THỜI GIAN TỚI MỐC · BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Thời gian tới vị trí đặc biệt (mở rộng)</h3>${tag('3·1')}
<div class="tt-ly"><ul style="margin-top:0"><li>${m('x=A\\cos\\theta')}: tại O thì ${m('|\\theta|=\\pi/2')}, tại ${m('A/2')} thì ${m('|\\theta|=\\pi/3')}. Góc quét ${m('\\pi/2-\\pi/3=\\pi/6')}, nên ${m('\\Delta t=\\dfrac{\\pi/6}{2\\pi}T=\\dfrac{T}{12}')}.</li></ul></div>
<div class="two"><table class="gon"><tr><th>Từ O tới</th><th>Thời gian ngắn nhất</th></tr>
<tr><td>${m('\\pm A/2')}</td><td>${m('T/12')}</td></tr>
<tr><td>${m('\\pm A\\sqrt2/2')}</td><td>${m('T/8')}</td></tr>
<tr><td>${m('\\pm A\\sqrt3/2')}</td><td>${m('T/6')}</td></tr>
<tr><td>${m('\\pm A')}</td><td>${m('T/4')}</td></tr></table>
<div class="fx" style="margin:0"><div class="ten">Thời gian ↔ góc quét</div>
<div class="fxl">${m('\\Delta t=\\dfrac{\\Delta\\theta}{2\\pi}\\,T')}</div>
<div class="fxg">Từ ${m('A/2')} ra biên: ${m('T/6')}. Từ ${m('-A/2')} tới ${m('A/2')} qua O: ${m('T/6')}.</div></div></div>
${ktn([4])}
<h3><i>2</i>Ba cái bẫy hay gặp</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>Lẫn vận tốc với tốc độ.</b> ${m('v')} chạy từ ${m('-A\\omega')} đến ${m('+A\\omega')}; tốc độ ${m('|v|')} chỉ từ 0 đến ${m('A\\omega')}.</span></div>
<div class="trap"><span><b>Tưởng ${m('\\vec a')} luôn cùng chiều ${m('\\vec v')}, hoặc có chuyển động “đều”.</b> Chỉ cùng chiều khi vật đi về O; ${m('|a|')} đổi theo ${m('x')}.</span></div>
<div class="trap"><span><b>Tưởng ${m('v=0')} thì ${m('a=0')}.</b> Tại biên ${m('v=0')} nhưng ${m('|a|')} lớn nhất; ${m('a=0')} khi qua O.</span></div></div>
${ktn([5, 6])}
<h3><i>3</i>Bài toán mẫu</h3>${tag('3·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin-top:0">Vật dao động điều hoà trên trục ${m('Ox')}, ${u('A=4\\ \\mathrm{cm}')}, ${u('\\omega=10\\ \\mathrm{rad/s}')}. Lúc ${m('t=0')} vật ở biên dương. a) Viết ${m('v(t)')}, ${m('a(t)')}. b) Khi qua ${u('x=2\\ \\mathrm{cm}')} theo chiều âm, tính ${m('v')} và ${m('a')}. c) Thời gian từ biên dương tới ${u('x=2\\ \\mathrm{cm}')}.</p>
<ul><li>${m('t=0')} ở biên dương: ${m('A\\cos\\varphi=A\\Rightarrow\\varphi=0')}; ${m('x=4\\cos(10t)')} cm.</li></ul>
<ul><li>a) ${m('v=-40\\sin(10t)')} cm/s; ${m('a=-400\\cos(10t)')} cm/s².</li></ul>
<ul><li>b) ${m('|v|=\\omega\\sqrt{A^2-x^2}=10\\sqrt{12}=20\\sqrt3')}; chiều âm nên ${m('v\\approx-34{,}6')} cm/s; ${m('a=-\\omega^2x=-200')} cm/s². ${m('v')}, ${m('a')} cùng dấu: nhanh dần về O.</li></ul>
<ul><li>c) Biên tới O mất ${m('T/4')}, O tới ${m('A/2')} mất ${m('T/12')}: còn ${m('T/4-T/12=T/6=\\pi/30\\approx0{,}105')} s.</li></ul>
</div>${H.btm('A = 4 cm, <span style="font-family:KaTeX_Math;font-style:italic">ω</span> = 10 rad/s. Lúc t = 0 vật ở +4 cm.')}</div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot(`<b>1.</b> Viết ${m('v')} khi ${m('x=A\\cos(\\omega t+\\varphi)')}. Tốc độ ${m('|v|')} và vận tốc ${m('v')} cực trị ở đâu?`, 5)}
${cot(`<b>2.</b> Viết ${m('a')}. ${m('a_{\\max}')}, ${m('a_{\\min}')} và ${m('a=0')} ở đâu?`, 4)}
${cot(`<b>3.</b> Pha của ${m('v')} so với ${m('x')}, ${m('a')} so với ${m('v')}, ${m('a')} so với ${m('x')}.`, 3)}
${cot(`<b>4.</b> Ba hệ thức không chứa ${m('t')}.`, 4)}
${cot(`<b>5.</b> Thời gian ngắn nhất từ O tới ${m('A/2')}, ${m('A\\sqrt2/2')}, ${m('A\\sqrt3/2')}, ${m('A')}.`, 3)}
${cot(`<b>6.</b> Ra biên và về O: ${m('\\vec v')}, ${m('\\vec a')} cùng hay ngược chiều? Vì sao không có nhanh dần đều?`, 4)}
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
${thuThach([
    ['★', `Vật dao động điều hoà với ${u('A=3\\ \\mathrm{cm}')}, ${u('T=0{,}5\\ \\mathrm s')}; ${pi}. Tính tốc độ cực đại.`, 2],
    ['★★', `Vật có ${u('A=4\\ \\mathrm{cm}')}, ${u('\\omega=10\\ \\mathrm{rad/s}')}, đang ở li độ ${m('x=-A\\sqrt3/2')} và đi ra biên âm. Tính ${m('v')} và ${m('a')} (kể cả dấu). Vật nhanh dần hay chậm dần?`, 4],
    ['★★★', `Chứng minh: trong một chu kì, ${m('v')} và ${m('a')} cùng dấu trong khoảng thời gian tổng cộng đúng ${m('T/2')}, với mọi pha ban đầu ${m('\\varphi')}.`, 4],
  ])}
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    [CLIP('01'), 'Con lắc lò xo: đo A, T', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    [CLIP('02'), 'Ba đồ thị x, v, a', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Viết v(t), a(t) từ phương trình li độ ★</h3>${tag('7·1')}
${vd('Phần II', `Một vật dao động điều hoà dọc trục ${m('Ox')} với phương trình ${m('x=5\\cos\\left(4\\pi t+\\dfrac{\\pi}{3}\\right)')} (${m('x')} tính bằng cm, ${m('t')} tính bằng s); ${pi}.`
  + p2([`Tốc độ cực đại của vật bằng ${u('20\\pi\\ \\mathrm{cm/s}')}.`,
        `Phương trình gia tốc là ${m('a=-80\\pi^2\\cos\\left(4\\pi t+\\dfrac{\\pi}{3}\\right)')} (cm/s²).`,
        `Tại ${u('t=\\tfrac{1}{12}\\ \\mathrm s')}, vận tốc của vật xấp xỉ ${u('-54{,}4\\ \\mathrm{cm/s}')}.`,
        `Tại ${u('t=\\tfrac{1}{12}\\ \\mathrm s')}, vật đang chuyển động về vị trí cân bằng.`]), 8)}
${tl('Phần I', `Một vật dao động điều hoà với phương trình ${m('x=4\\cos\\left(2\\pi t-\\dfrac{\\pi}{6}\\right)')} (${m('x')}: cm, ${m('t')}: s). Độ lớn gia tốc cực đại của vật là`
  + p1([u('8\\pi\\ \\mathrm{cm/s^2}'), u('16\\pi^2\\ \\mathrm{cm/s^2}'), u('8\\pi^2\\ \\mathrm{cm/s^2}'), u('4\\pi^2\\ \\mathrm{cm/s^2}')]), chon())}
<h3><i>2</i>Dạng 2 · Biết li độ, tìm tốc độ và gia tốc ★★</h3>${tag('7·2')}
${vd('Phần III', `Một vật dao động điều hoà với biên độ ${u('A=10\\ \\mathrm{cm}')}, tần số góc ${u('\\omega=5\\ \\mathrm{rad/s}')}. Vật đi qua li độ ${u('x=-8\\ \\mathrm{cm}')} theo chiều dương. Gia tốc của vật tại vị trí đó bằng bao nhiêu ${m('\\mathrm{cm/s^2}')} (kể cả dấu)? Vật đang nhanh dần hay chậm dần?`, 4)}
${tl('Phần III', `Một vật dao động điều hoà với biên độ ${u('A=13\\ \\mathrm{cm}')}, tần số góc ${u('\\omega=2\\ \\mathrm{rad/s}')}. Vật đi qua li độ ${u('x=5\\ \\mathrm{cm}')} theo chiều âm. Tốc độ của vật tại vị trí đó bằng bao nhiêu cm/s?`, lines(2) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Đọc đồ thị x–t, suy ra v và a ★★</h3>${tag('8·1')}
${vd('Phần I', `<div class="fig-side" style="grid-template-columns:1fr 50mm"><div>Hình bên là đồ thị li độ ${m('x')} theo thời gian ${m('t')} của một vật dao động điều hoà (${m('x')}: cm, ${m('t')}: s). Phương trình vận tốc của vật là</div>${H.d3('Vạch t cách nhau 0,2 s.')}</div>`
  + p1([`${m('v=10\\pi\\cos\\left(\\dfrac{5\\pi}{3}t+\\dfrac{5\\pi}{6}\\right)')} cm/s.`, `${m('v=10\\pi\\cos\\left(\\dfrac{5\\pi}{3}t-\\dfrac{\\pi}{6}\\right)')} cm/s.`, `${m('v=10\\pi\\cos\\left(\\dfrac{5\\pi}{3}t+\\dfrac{\\pi}{3}\\right)')} cm/s.`, `${m('v=6\\cos\\left(\\dfrac{5\\pi}{3}t+\\dfrac{5\\pi}{6}\\right)')} cm/s.`], true), 0)}
${tl('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 50mm"><div>Hình bên là đồ thị li độ ${m('x')} theo thời gian ${m('t')} của một vật dao động điều hoà (${m('x')}: cm, ${m('t')}: s); ${pi}. Vận tốc của vật tại ${m('t=0')} bằng bao nhiêu cm/s (kể cả dấu)? <i>(Kết quả làm tròn đến hàng đơn vị.)</i></div>${H.tt32('Vạch t cách nhau 0,1 s.')}</div>`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Tốc độ bằng một phần cực đại: li độ và thời gian ★★★</h3>${tag('8·2')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 46mm"><div>Một vật dao động điều hoà với biên độ ${u('A=8\\ \\mathrm{cm}')}, chu kì ${u('T=1{,}2\\ \\mathrm s')}. Chọn ${m('t=0')} lúc vật ở biên dương. Khoảng thời gian ngắn nhất từ ${m('t=0')} đến lúc tốc độ của vật lần đầu bằng một nửa tốc độ cực đại là bao nhiêu giây?</div>${H.d4()}</div>`, 5)}
${tl('Phần I', `Một vật dao động điều hoà với biên độ ${u('A=4\\ \\mathrm{cm}')}, chu kì ${u('T=0{,}8\\ \\mathrm s')}; lúc ${m('t=0')} vật ở biên dương. Khoảng thời gian ngắn nhất từ ${m('t=0')} đến lúc tốc độ của vật bằng ${m('\\tfrac{\\sqrt2}{2}v_{\\max}')} là`
  + p1([u('0{,}067\\ \\mathrm s'), u('0{,}20\\ \\mathrm s'), u('0{,}10\\ \\mathrm s'), u('0{,}05\\ \\mathrm s')]), chon())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Biết hai cặp (x, v): tìm ω, A, T ★★★</h3>${tag('9·1')}
${vd('Phần III', `Một vật dao động điều hoà trên một đoạn thẳng. Khi vật qua li độ ${u('x_1=3\\ \\mathrm{cm}')} thì tốc độ là ${u('40\\ \\mathrm{cm/s}')}; khi qua li độ ${u('x_2=4\\ \\mathrm{cm}')} thì tốc độ là ${u('30\\ \\mathrm{cm/s}')}. Biên độ dao động của vật bằng bao nhiêu cm?`, 6)}
${tl('Phần III', `Một vật dao động điều hoà. Khi vật qua li độ ${u('x_1=6\\ \\mathrm{cm}')} thì tốc độ là ${u('16\\ \\mathrm{cm/s}')}; khi qua li độ ${u('x_2=8\\ \\mathrm{cm}')} thì tốc độ là ${u('12\\ \\mathrm{cm/s}')}; ${pi}. Chu kì dao động của vật bằng bao nhiêu giây? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(4) + p3())}
<h3><i>6</i>Bài tổng hợp: vật xuất phát từ vị trí cân bằng</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1, 2, 4', `Một vật dao động điều hoà với biên độ ${u('A=6\\ \\mathrm{cm}')}, chu kì ${u('T=2\\ \\mathrm s')}. Lúc ${m('t=0')}, vật đi qua vị trí cân bằng theo chiều dương; ${pi}.`
  + p2([`Tốc độ cực đại của vật xấp xỉ ${u('18{,}8\\ \\mathrm{cm/s}')}.`,
        `Tại ${m('t=0')}, gia tốc của vật có độ lớn cực đại.`,
        `Khi vật ở li độ ${u('x=3\\ \\mathrm{cm}')}, tốc độ của vật xấp xỉ ${u('16{,}3\\ \\mathrm{cm/s}')}.`,
        `Khoảng thời gian ngắn nhất từ ${m('t=0')} đến lúc vật tới li độ ${u('x=3\\ \\mathrm{cm}')} là ${u('\\tfrac13\\ \\mathrm s')}.`]), lines(6))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: B &nbsp;|&nbsp; D2: 24 &nbsp;|&nbsp; D3: −39 &nbsp;|&nbsp; D4: C &nbsp;|&nbsp; D5: 3,14 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
