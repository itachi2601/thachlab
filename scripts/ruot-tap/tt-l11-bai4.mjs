// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL11 Bài 4 · Bài tập về dao động điều hoà (lesson 23).
// Nội dung theo content/lesson-samples/l11-bai-tap-dao-dong/theory.src.html (bốn họ bài tập, ba bẫy, Trả bài 6 câu, bài toán mẫu,
// Câu 1–7) + scripts/data/bai-tap-mau/23.json (5 dạng). Bài bài tập: trang 1–3 tóm tắt công thức/phương pháp từng họ.
// Không có PhET trong bài → QR trỏ hai clip thí nghiệm dựng lại của bài (băng giấy, quay chậm).
// Đáp số tự làm / tổng hợp tính bằng Python 18/12/2026 (radian; đếm lần qua li độ và quãng đường bằng tích phân số).
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai4.mjs → out/ruot-tap-vl11-bai4-tomtat.pdf
import { hinhL11b4 as H } from './hinh-l11-bai4.mjs';

export const traTT = 'Họ 1 1·1 · băng giấy 1·2 · Họ 2 2·1 · đo chu kì 2·2 · Họ 3 2·3 · Họ 4 3·1 · bẫy 3·2 · bài toán mẫu 3·3 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1 · tổng hợp 9·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s) => nw(m(s));
  const vmx = m('v_{\\max}'), amx = m('|a|_{\\max}');
  const pi = nw(m('\\pi\\approx3{,}14'));
  const CLIP = (n) => `https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l11-baitapdaodong-${n}-20261127.mp4`;
  // Kiểm tra nhanh: chép Câu 1–7 (tl-quiz) của theory.src.html, không in đáp án
  const ktn = ktnTu({
    1: { de: `Vật dao động theo ${u('x=-6\\cos(5\\pi t)\\ \\mathrm{cm}')}. Biên độ và pha ban đầu là`, ops: [`${u('A=-6\\ \\mathrm{cm}')}; ${m('\\varphi=0')}`, `${u('A=6\\ \\mathrm{cm}')}; ${m('\\varphi=\\pi')}`, `${u('A=6\\ \\mathrm{cm}')}; ${m('\\varphi=0')}`, `${u('A=6\\ \\mathrm{cm}')}; ${m('\\varphi=-\\tfrac{\\pi}{2}')}`] },
    2: { de: `Vật có ${u('A=5\\ \\mathrm{cm}')}, ${u('\\omega=10\\ \\mathrm{rad/s}')}, đang ở ${u('x=-3\\ \\mathrm{cm}')}. Tốc độ và gia tốc là`, ops: [`${u('40\\ \\mathrm{cm/s}')}; ${u('-300\\ \\mathrm{cm/s^2}')}`, `${u('20\\ \\mathrm{cm/s}')}; ${u('+300\\ \\mathrm{cm/s^2}')}`, `${u('50\\ \\mathrm{cm/s}')}; ${m('0')}`, `${u('40\\ \\mathrm{cm/s}')}; ${u('+300\\ \\mathrm{cm/s^2}')}`] },
    3: { de: `Từ bảng trên, lấy ${m('\\Delta t_{10}=\\tfrac{t_{\\max}-t_{\\min}}{2}')}; sai số của ${m('T')} làm tròn lên, giữ một chữ số có nghĩa. Kết quả đúng là`, ops: [u('T=1{,}20\\pm0{,}02\\ \\mathrm s'), u('T=12{,}03\\pm0{,}15\\ \\mathrm s'), u('T=1{,}20\\pm0{,}15\\ \\mathrm s'), u('T=1{,}20\\pm0{,}03\\ \\mathrm s')] },
    4: { de: `${u('A=4\\ \\mathrm{cm}')}. Lúc ${m('t=0')}, vật ở ${u('x=-2\\ \\mathrm{cm}')} và đang đi về biên âm. Pha ban đầu là`, ops: [m('-\\tfrac{2\\pi}{3}'), m('\\tfrac{2\\pi}{3}'), m('\\tfrac{\\pi}{3}'), m('-\\tfrac{\\pi}{3}')] },
    5: { de: `Vật có ${u('T=1{,}2\\ \\mathrm s')}. Thời gian ngắn nhất để vật đi từ ${m('x=-\\tfrac{A}{2}')} đến ${m('x=+\\tfrac{A}{2}')} là`, ops: [u('0{,}1\\ \\mathrm s'), u('0{,}3\\ \\mathrm s'), u('0{,}4\\ \\mathrm s'), u('0{,}2\\ \\mathrm s')] },
    6: { de: `${u('A=4\\ \\mathrm{cm}')}. Vật đi từ biên ${m('+A')} sang biên ${m('-A')} rồi quay về O. Quãng đường ${m('s')} và độ dời ${m('d')} là`, ops: [u('s=4\\ \\mathrm{cm};\\ d=-4\\ \\mathrm{cm}'), u('s=12\\ \\mathrm{cm};\\ d=12\\ \\mathrm{cm}'), u('s=12\\ \\mathrm{cm};\\ d=-4\\ \\mathrm{cm}'), u('s=8\\ \\mathrm{cm};\\ d=-4\\ \\mathrm{cm}')] },
    7: { de: `Đổi phương trình bài toán mẫu thành ${u('x=8\\cos\\left(2\\pi t+\\tfrac{\\pi}{3}\\right)\\ \\mathrm{cm}')}. Thời điểm vật qua vị trí cân bằng <b>lần thứ hai</b> là`, ops: [u('\\tfrac{7}{12}\\ \\mathrm s'), u('\\tfrac{1}{12}\\ \\mathrm s'), u('\\tfrac{5}{12}\\ \\mathrm s'), u('\\tfrac{1}{3}\\ \\mathrm s')] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, Họ 1, băng giấy -->
<section class="page">
${head('BÀI 4 · BÀI TẬP VỀ DAO ĐỘNG ĐIỀU HOÀ', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nhìn đề, gọi đúng <b>một trong bốn họ</b> bài tập dao động điều hoà</div>
<div style="margin:.3mm 0"><span class="ck"></span>Nhớ <b>công thức chủ chốt</b> của từng họ, kèm lỗi hay mất điểm</div>
<div style="margin:.3mm 0"><span class="ck"></span>Dùng <b>vòng tròn pha</b> để tính thời gian, quãng đường, tốc độ trung bình</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 38mm"><div>
<p style="margin:0 0 1mm">Bấm giờ lúc quả lắc đồng hồ ở biên trái, bấm lần nữa khi nó vừa tới biên phải: ${u('0{,}8\\ \\mathrm s')}. Chu kì dao động của quả lắc bằng bao nhiêu?</p>
<div style="display:grid;grid-template-columns:1fr 1fr"><div class="opt"><span class="b">A</span><span>${u('0{,}8\\ \\mathrm s')}</span></div><div class="opt"><span class="b">B</span><span>${u('0{,}4\\ \\mathrm s')}</span></div><div class="opt"><span class="b">C</span><span>${u('1{,}6\\ \\mathrm s')}</span></div><div class="opt"><span class="b">D</span><span>${u('3{,}2\\ \\mathrm s')}</span></div></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.quaLac()}</div>
<h3><i>3</i>Họ 1: đọc phương trình, đọc đồ thị</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0"><li>Dạng chuẩn ${m('x=A\\cos(\\omega t+\\varphi)')} với ${m('A>0')}, ${m('\\varphi\\in(-\\pi;\\pi]')}. Chỉ đọc ${m('A')}, ${m('\\varphi')} sau khi đã đưa về dạng chuẩn.</li></ul></div>
<div class="tt-ly"><ul style="margin-top:0"><li>Dấu trừ trước ${m('\\cos')}: ${m('-\\cos\\alpha=\\cos(\\alpha+\\pi)')}. Gặp ${m('\\sin')}: ${m('\\sin\\alpha=\\cos\\left(\\alpha-\\dfrac{\\pi}{2}\\right)')}.</li></ul></div>
<div class="tt-ly"><ul style="margin-top:0"><li>Đồ thị ${m('x')}–${m('t')}: đỉnh tới đáy bằng ${m('2A')}; hai đỉnh liền kề cách nhau ${m('T')}; đỉnh tới đáy kế tiếp cách ${m('T/2')}. Ví dụ: đỉnh ở ${u('+2\\ \\mathrm{cm}')}, đáy ở ${u('-2\\ \\mathrm{cm}')} thì ${u('A=2\\ \\mathrm{cm}')}; đỉnh ở ${u('t=0{,}1\\ \\mathrm s')}, đáy kế tiếp ở ${u('t=0{,}35\\ \\mathrm s')} thì ${u('T=0{,}5\\ \\mathrm s')}.</li></ul></div>
<div class="fx"><div class="ten">Dạng chuẩn và chu kì</div>
<div class="fxl">${m('x=A\\cos(\\omega t+\\varphi)\\qquad T=\\dfrac{2\\pi}{\\omega}\\qquad f=\\dfrac{1}{T}')}</div>
<div class="fxg">${m('A')}: biên độ (cm); ${m('\\omega')}: tần số góc (rad/s); ${m('\\varphi')}: pha ban đầu (rad); ${m('T')}: chu kì (s); ${m('f')}: tần số (Hz).</div></div>
<div class="vd"><b>Ví dụ:</b> ${u('x=5\\sin(4\\pi t)=5\\cos\\left(4\\pi t-\\tfrac{\\pi}{2}\\right)')} (cm): ${u('A=5\\ \\mathrm{cm}')}, ${m('\\varphi=-\\tfrac{\\pi}{2}')}, ${u('T=\\tfrac{2\\pi}{4\\pi}=0{,}5\\ \\mathrm s')}.</div>
${ktn([1])}
<h3><i>4</i>Thí nghiệm: vật tự vẽ đồ thị trên băng giấy</h3>${tag('1·2')}
<div class="tt-ly"><ul style="margin-top:0"><li>Bút gắn vào quả nặng treo lò xo, giấy kéo đều ${u('20\\ \\mathrm{cm/s}')} dưới đầu bút. Đỉnh cách đáy 6,0 cm, hai đỉnh liền kề cách 16,0 cm (số minh hoạ): ${u('A=3{,}0\\ \\mathrm{cm}')}, ${u('T=16:20=0{,}80\\ \\mathrm s')}.</li></ul></div>
${foot(1)}</section>

<!-- TRANG 2: Họ 2, đo chu kì, Họ 3 -->
<section class="page">
${head('QUAN HỆ x, v, a · VIẾT PHƯƠNG TRÌNH')}
<h3><i>1</i>Họ 2: quan hệ x, v, a</h3>${tag('2·1')}
<div class="tt-ly"><ul style="margin-top:0"><li>${m('v=-A\\omega\\sin(\\omega t+\\varphi)')}: tốc độ cực đại khi qua O; gia tốc có độ lớn cực đại ở hai biên; ${m('a')} luôn trái dấu ${m('x')}.</li></ul></div>
<div class="fx"><div class="ten">Quan hệ x, v, a</div>
<div class="fxl">${m('\\begin{aligned}v_{\\max}&=A\\omega\\qquad |a|_{\\max}=\\omega^2A\\\\ a&=-\\omega^2x\\qquad v^2=\\omega^2\\left(A^2-x^2\\right)\\end{aligned}')}</div>
<div class="fxg">${m('v')} (cm/s), ${m('a')} (cm/s²); ${vmx}: tốc độ cực đại; ${amx}: độ lớn gia tốc cực đại.</div></div>
<div class="vd"><b>Ví dụ:</b> ${u('A=5\\ \\mathrm{cm}')}, ${u('\\omega=10\\ \\mathrm{rad/s}')}. Tại ${u('x=4\\ \\mathrm{cm}')}: ${u('|v|=10\\sqrt{25-16}=30\\ \\mathrm{cm/s}')}; ${u('a=-100\\cdot4=-400\\ \\mathrm{cm/s^2}')}.</div>
${ktn([2])}
<h3><i>2</i>Thí nghiệm đo: chu kì chùm chìa khoá</h3>${tag('2·2')}
<div class="tt-ly"><ul style="margin-top:0"><li><b>Làm:</b> chùm chìa khoá treo dây 36 cm, kéo lệch ${u('5{,}0\\ \\mathrm{cm}')}, bấm giờ <b>10 dao động</b> ${m('t_{10}')}, đo 5 lần:</li></ul>
<table class="gon" style="margin:.5mm 0 .8mm 4.5mm"><tr><th>Lần</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><th>${m('t_{10}')} (s)</th><td>12,12</td><td>11,93</td><td>12,18</td><td>11,89</td><td>12,03</td></tr></table>
<ul><li><b>Rút ra:</b> ${u('T=1{,}203\\ \\mathrm s')}; ${u('\\omega=2\\pi/T\\approx5{,}22\\ \\mathrm{rad/s}')}, ${u('v_{\\max}=A\\omega\\approx26\\ \\mathrm{cm/s}')}.</li></ul></div>
${ktn([3])}
<h3><i>3</i>Họ 3: viết phương trình từ lúc t = 0</h3>${tag('2·3')}
<div class="tt-ly"><ul style="margin-top:0"><li><b>B1.</b> ${m('\\omega')} từ ${m('T')}, ${m('f')}. <b>B2.</b> ${m('A')}: đề cho, hoặc từ ${m('x_0')}, ${m('v_0')}. <b>B3.</b> ${m('\\cos\\varphi=x_0/A')} cho ${m('\\pm\\varphi')}. <b>B4.</b> Chọn dấu theo chiều đi: ${m('v_0>0')} thì ${m('\\varphi<0')}; ${m('v_0<0')} thì ${m('\\varphi>0')}.</li></ul></div>
<div class="fx"><div class="ten">Viết phương trình từ lúc t = 0</div>
<div class="fxl">${m('\\cos\\varphi=\\dfrac{x_0}{A}\\qquad A^2=x_0^2+\\left(\\dfrac{v_0}{\\omega}\\right)^2\\qquad v_0=-A\\omega\\sin\\varphi')}</div>
<div class="fxg">${m('x_0')}, ${m('v_0')}: li độ, vận tốc lúc ${m('t=0')}.</div></div>
<div class="vd"><b>Ví dụ:</b> ${u('A=10\\ \\mathrm{cm}')}, ${u('T=2\\ \\mathrm s')}; lúc ${m('t=0')} vật qua ${u('x=5\\ \\mathrm{cm}')} theo chiều dương. ${u('\\omega=\\pi\\ \\mathrm{rad/s}')}; ${m('\\cos\\varphi=\\tfrac12')}, đi chiều dương nên ${m('\\varphi=-\\dfrac{\\pi}{3}')}: ${u('x=10\\cos\\left(\\pi t-\\dfrac{\\pi}{3}\\right)\\ \\mathrm{cm}')}. Kiểm lại: ${m('x(0)=5')}, ${m('v(0)>0')}.</div>
${ktn([4])}
${foot(2)}</section>

<!-- TRANG 3: Họ 4, bẫy, bài toán mẫu -->
<section class="page">
${head('VÒNG TRÒN PHA · BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Họ 4: thời gian, quãng đường bằng vòng tròn pha (mở rộng)</h3>${tag('3·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div>
<ul style="margin-top:0"><li>Điểm M chạy trên vòng tròn bán kính ${m('A')}, góc pha ${m('\\omega t+\\varphi')} đo từ bán trục ${m('Ox')} dương, quay ngược chiều kim đồng hồ.</li></ul>
<ul><li>Hình chiếu của M lên ${m('Ox')} là li độ ${m('x')}. Pha ${m('\\pm\\dfrac{\\pi}{2}')}: vật qua O; pha ${m('0')} hoặc ${m('\\pi')}: vật ở biên. M ở nửa trên: ${m('v<0')}; nửa dưới: ${m('v>0')}.</li></ul>
<ul><li>Gần biên vật đi chậm: nửa quãng đường không mất nửa thời gian.</li></ul>
<ul><li>${m('\\dfrac{T}{4}')} đi được đúng ${m('A')} <b>chỉ khi</b> xuất phát ở O hoặc ở biên.</li></ul>
</div>${H.mocThoiGian('Góc quét từ O tới A/2 và từ A/2 ra biên.')}</div>
<div class="two"><div class="fx" style="margin:0"><div class="ten">Thời gian và quãng đường</div>
<div class="fxl">${m('\\Delta t=\\dfrac{\\Delta\\varphi}{\\omega}')}</div>
<div class="fxg">Nửa chu kì: ${m('s=2A')}. Một chu kì: ${m('s=4A')} (xuất phát ở đâu cũng đúng).</div></div>
<table class="gon"><tr><th>Đoạn đi</th><th>M quét</th><th>Thời gian</th></tr>
<tr><td>O → ${m('\\pm\\tfrac{A}{2}')}</td><td>30°</td><td>${m('T/12')}</td></tr>
<tr><td>${m('\\pm\\tfrac{A}{2}')} → biên</td><td>60°</td><td>${m('T/6')}</td></tr>
<tr><td>O → biên</td><td>90°</td><td>${m('T/4')}</td></tr></table></div>
${ktn([5])}
<h3><i>2</i>Ba cái bẫy mất điểm</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>Dấu của pha ban đầu.</b> Đi chiều dương thì ${m('\\varphi<0')}, đi chiều âm thì ${m('\\varphi>0')}. Biên dương: ${m('0')}; biên âm: ${m('\\pi')}.</span></div>
<div class="trap"><span><b>Quãng đường khác độ dời.</b> Quãng đường cộng từng đoạn; độ dời = cuối − đầu. Tốc độ trung bình ${m('=s/\\Delta t')} (luôn dương); vận tốc trung bình ${m('=(x_2-x_1)/\\Delta t')} (có dấu).</span></div>
<div class="trap"><span><b>Đồ thị và máy tính.</b> Đỉnh–đáy ${m('=2A')}; đỉnh tới đáy kế tiếp cách ${m('T/2')}, không phải ${m('T')}. Máy tính để chế độ rad.</span></div></div>
${ktn([6])}
<h3><i>3</i>Bài toán mẫu</h3>${tag('3·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin-top:0">Vật dao động điều hoà theo ${u('x=8\\cos\\left(2\\pi t-\\dfrac{\\pi}{3}\\right)\\ \\mathrm{cm}')} (${m('t')}: s). a) Tìm chu kì và tốc độ cực đại. b) Thời điểm đầu tiên vật qua vị trí cân bằng. c) Quãng đường và tốc độ trung bình từ ${m('t=0')} đến thời điểm đó.</p>
<ul><li>a) ${u('A=8\\ \\mathrm{cm}')}, ${m('\\omega=2\\pi')} nên ${u('T=1\\ \\mathrm s')}; ${u('v_{\\max}=16\\pi\\approx50{,}3\\ \\mathrm{cm/s}')}.</li></ul>
<ul><li>b) Lúc ${m('t=0')}: ${u('x=4\\ \\mathrm{cm}')}, ${m('\\varphi<0')} nên đi về biên dương. M quay từ ${m('-\\tfrac{\\pi}{3}')} tới ${m('\\tfrac{\\pi}{2}')}: ${m('\\Delta\\varphi=\\tfrac{5\\pi}{6}')}, ${u('\\Delta t=\\tfrac{5}{12}\\approx0{,}42\\ \\mathrm s')}.</li></ul>
<ul><li>c) ${m('4\\to8\\to0')}: ${u('s=4+8=12\\ \\mathrm{cm}')}; tốc độ trung bình ${u('12:\\tfrac{5}{12}=28{,}8\\ \\mathrm{cm/s}')}.</li></ul>
<ul><li>Tự kiểm: ${m('\\tfrac{T}{6}+\\tfrac{T}{4}=\\tfrac{5T}{12}')} khớp câu b; tốc độ trung bình nhỏ hơn ${vmx}.</li></ul>
</div>${H.mau(`Lúc t = 0, M ở pha −<span style="font-family:KaTeX_Main">π</span>/3.`)}</div>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell, 6 câu Trả bài) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot(`<b>1.</b> Từ ${m('x=A\\cos(\\omega t+\\varphi)')}, lấy ${m('T')}, ${m('f')} thế nào? Gặp dấu trừ, gặp ${m('\\sin')} thì đổi ra sao?`, 3)}
${cot(`<b>2.</b> Các công thức chủ chốt của Họ 2 về ${m('x')}, ${m('v')}, ${m('a')}?`, 3)}
${cot(`<b>3.</b> Biết ${m('x_0')} và chiều đi lúc ${m('t=0')}, chọn ${m('\\varphi')} thế nào?`, 3)}
${cot(`<b>4.</b> Thời gian đi giữa các mốc O, ${m('A/2')}, biên?`, 3)}
${cot(`<b>5.</b> Quãng đường trong ${m('T/2')} và trong ${m('T')}? Khi nào ${m('T/4')} cho đúng ${m('A')}?`, 2)}
${cot(`<b>6.</b> Tốc độ trung bình khác vận tốc trung bình ở đâu?`, 2)}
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
    ['★', `Vật dao động theo ${u('x=10\\cos\\left(4\\pi t+\\dfrac{\\pi}{6}\\right)\\ \\mathrm{cm}')}; ${pi}. Tính chu kì và tốc độ cực đại.`, 2],
    ['★★', `Vật có ${u('A=5\\ \\mathrm{cm}')}; tại ${u('x=4\\ \\mathrm{cm}')} tốc độ là ${u('6\\pi\\ \\mathrm{cm/s}')}. Tính chu kì.`, 3],
    ['★★★', `Vật dao động theo ${u('x=4\\cos\\left(2\\pi t-\\dfrac{\\pi}{2}\\right)\\ \\mathrm{cm}')}. Tính quãng đường từ ${m('t=0')} đến ${u('t=2{,}25\\ \\mathrm s')} và tốc độ trung bình trong khoảng đó.`, 4],
  ])}
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    [CLIP('02'), 'Quả nặng gắn bút vẽ lên băng giấy', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    [CLIP('03'), 'Quay chậm, đếm khung hình', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Đọc phương trình có sin, dấu trừ ★</h3>${tag('7·1')}
${vd('Phần II', `Một vật dao động điều hoà theo phương trình ${m('x=-4\\sin(5\\pi t)')} (${m('x')} tính bằng cm, ${m('t')} tính bằng s).`
  + p2([`Biên độ dao động của vật là ${u('4\\ \\mathrm{cm}')}.`,
        `Pha ban đầu của dao động là ${m('\\varphi=\\dfrac{\\pi}{2}')}.`,
        `Tần số dao động của vật là ${u('5\\ \\mathrm{Hz}')}.`,
        `Lúc ${m('t=0')}, vật đi qua vị trí cân bằng theo chiều âm.`]), 7)}
${tl('Phần I', `Một vật dao động điều hoà theo phương trình ${m('x=-6\\cos\\left(\\pi t-\\dfrac{\\pi}{3}\\right)')} (${m('x')}: cm, ${m('t')}: s). Pha ban đầu của dao động là`
  + p1([m('-\\dfrac{\\pi}{3}'), m('\\dfrac{2\\pi}{3}'), m('\\dfrac{\\pi}{3}'), m('-\\dfrac{2\\pi}{3}')]), chon())}
<h3><i>2</i>Dạng 2 · Hai cặp (x, v): tìm ω, A, T ★★</h3>${tag('7·2')}
${vd('Phần III', `Một vật dao động điều hoà. Khi vật ở li độ ${u('x_1=3{,}0\\ \\mathrm{cm}')} thì tốc độ là ${u('16\\pi\\ \\mathrm{cm/s}')}; khi ở li độ ${u('x_2=4{,}0\\ \\mathrm{cm}')} thì tốc độ là ${u('12\\pi\\ \\mathrm{cm/s}')}. Chu kì dao động của vật bằng bao nhiêu giây?`, 5)}
${tl('Phần III', `Một vật dao động điều hoà. Khi vật ở li độ ${u('x_1=6\\ \\mathrm{cm}')} thì tốc độ là ${u('16\\pi\\ \\mathrm{cm/s}')}; khi ở li độ ${u('x_2=8\\ \\mathrm{cm}')} thì tốc độ là ${u('12\\pi\\ \\mathrm{cm/s}')}. Lấy ${u('\\pi^2=10')}. Độ lớn gia tốc cực đại của vật bằng bao nhiêu ${m('\\mathrm{cm/s^2}')}?`, lines(4) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Đọc đồ thị x–t, viết phương trình ★★</h3>${tag('8·1')}
${vd('Phần I', `<div class="fig-side" style="grid-template-columns:1fr 50mm"><div>Hình bên là đồ thị li độ ${m('x')} theo thời gian ${m('t')} của một vật dao động điều hoà (${m('x')}: cm, ${m('t')}: s). Phương trình dao động của vật là</div>${H.doThiD3()}</div>`
  + p1([`${m('x=4\\cos\\left(\\dfrac{5\\pi}{3}t+\\dfrac{\\pi}{3}\\right)')} cm.`, `${m('x=4\\cos\\left(\\dfrac{5\\pi}{3}t-\\dfrac{\\pi}{3}\\right)')} cm.`, `${m('x=4\\cos\\left(\\dfrac{10\\pi}{3}t+\\dfrac{\\pi}{3}\\right)')} cm.`, `${m('x=2\\cos\\left(\\dfrac{5\\pi}{3}t+\\dfrac{\\pi}{3}\\right)')} cm.`], true), 0)}
${tl('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 50mm"><div>Hình bên là đồ thị li độ ${m('x')} theo thời gian ${m('t')} của một vật dao động điều hoà (${m('x')}: cm, ${m('t')}: s). Pha ban đầu của dao động bằng bao nhiêu rad? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i></div>${H.ttD3a()}</div>`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Vòng tròn pha: thời điểm qua li độ lần thứ n ★★★</h3>${tag('8·2')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 46mm"><div>Một vật dao động điều hoà theo phương trình ${m('x=6\\cos\\left(4\\pi t+\\dfrac{\\pi}{3}\\right)')} (${m('x')}: cm, ${m('t')}: s). Mỗi lần đi qua tính một lần, kể cả hai chiều. Vật đi qua li độ ${u('x=-3\\ \\mathrm{cm}')} lần thứ 5 vào thời điểm bao nhiêu giây? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i></div>${H.d4('M<sub>0</sub>: vị trí lúc t = 0. Đường đứt: x = −3 cm.')}</div>`, 10)}
${tl('Phần I', `Một vật dao động điều hoà theo phương trình ${m('x=10\\cos\\left(\\pi t+\\dfrac{\\pi}{6}\\right)')} (${m('x')}: cm, ${m('t')}: s). Mỗi lần đi qua tính một lần, kể cả hai chiều. Thời điểm vật đi qua li độ ${u('x=5\\ \\mathrm{cm}')} lần thứ 3 là`
  + p1([u('\\dfrac{3}{2}\\ \\mathrm s'), u('\\dfrac{7}{2}\\ \\mathrm s'), u('\\dfrac{13}{6}\\ \\mathrm s'), u('\\dfrac{1}{6}\\ \\mathrm s')]), chon())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Quãng đường, tốc độ trung bình ★★★</h3>${tag('9·1')}
${vd('Phần II', `Một vật dao động điều hoà với chu kì ${u('T=0{,}6\\ \\mathrm s')}, biên độ ${u('A=4\\ \\mathrm{cm}')}. Lúc ${m('t=0')} vật ở li độ ${u('x=2\\ \\mathrm{cm}')} và đang đi về phía biên âm. Xét khoảng thời gian từ ${m('t=0')} đến ${u('t=1{,}4\\ \\mathrm s')}.`
  + p2([`Khoảng thời gian đã cho bằng ${m('2T+\\dfrac{T}{3}')}.`,
        `Quãng đường vật đi được là ${u('38\\ \\mathrm{cm}')}.`,
        `Tốc độ trung bình của vật xấp xỉ ${u('27{,}1\\ \\mathrm{cm/s}')}.`,
        `Vận tốc trung bình của vật bằng tốc độ trung bình.`]), 7)}
${tl('Phần III', `Một vật dao động điều hoà với biên độ ${u('A=6\\ \\mathrm{cm}')}, chu kì ${u('T=1{,}2\\ \\mathrm s')}. Lúc ${m('t=0')} vật ở biên dương. Tốc độ trung bình của vật từ ${m('t=0')} đến ${u('t=2{,}0\\ \\mathrm s')} bằng bao nhiêu cm/s? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(4) + p3())}
<h3><i>6</i>Bài tổng hợp: đọc phương trình, thời điểm, quãng đường</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1, 4, 5', `Một vật dao động điều hoà theo phương trình ${m('x=-4\\cos\\left(\\pi t-\\dfrac{\\pi}{3}\\right)')} (${m('x')}: cm, ${m('t')}: s).`
  + p2([`Biên độ là ${u('4\\ \\mathrm{cm}')} và pha ban đầu là ${m('\\dfrac{2\\pi}{3}')}.`,
        `Lúc ${m('t=0')}, vật ở li độ ${u('-2\\ \\mathrm{cm}')} và đang đi theo chiều dương.`,
        `Thời điểm đầu tiên vật qua vị trí cân bằng là ${u('t=\\dfrac{5}{6}\\ \\mathrm s')}.`,
        `Quãng đường vật đi được từ ${m('t=0')} đến ${u('t=2{,}5\\ \\mathrm s')} là ${u('20\\ \\mathrm{cm}')}.`]), lines(6))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: B &nbsp;|&nbsp; D2: 400 &nbsp;|&nbsp; D3: 2,09 &nbsp;|&nbsp; D4: C &nbsp;|&nbsp; D5: 19,5 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
