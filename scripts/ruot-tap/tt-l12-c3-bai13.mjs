// Bố cục TÓM TẮT cho ruột tập VL12 Bài 13 web · Đại cương về dòng điện xoay chiều (lesson 14) — theo mẫu bai14-tomtat.mjs (bài 17 VL12)
// và tt-l12-c3-bai9.mjs, brief BRIEF-tom-tat.md. Số bài in ở tiêu đề theo SGK KNTT (Bài 17 mục I–II, docs/ra-soat-sgk-2026-12-17/L12-B.md);
// khoiTao bai: TOM_TAT ? 17 : 13. Thêm độ lệch pha Δφ = φu − φi (SGK có, web thiếu — ghi trong rà soát).
// Nguồn: content/lesson-samples/l12-dong-dien-xoay-chieu/theory.src.html + scripts/data/bai-tap-mau/14.json (5 dạng). Hình: hinh-l12-c3-bai13.mjs (dùng lại).
// Kiểm tra nhanh: câu 1–6 chép tl-quiz của bài; không in đáp án. PhET Máy phát điện (generator, kiểm 200 + có "vi" ngày 18/12).
// Đáp số tự làm / tổng hợp tính bằng Python 18/12/2026:
//   D1 C (i = 6cos(80πt − 2π/3): I = 4,24 A, f = 40 Hz, i(0) = −3 A) · D2 5400 (I² = 18, P = 180 W, 30 s)
//   · D3 4,2 (I0 = 3√2, cosφ = 1/√2, đang tăng ⇒ φ = −π/4; t = 0,005 s: pha 0 ⇒ i = 3√2 = 4,24 A)
//   · D4 22,2 (Φ0 = 0,1 Wb, ω = 100π, E0 = 31,42 V, E = 22,21 V) · D5 2,8 (cos120πt = 1/2 ⇒ t = 1/360 s = 2,78 ms)
//   · tổng hợp Đ S Đ Đ (U = 220 V; φ = −π/2 nên giây đầu đổi chiều 99 lần; P = 220²/110 = 440 W; i(1/200) = 2√2 A).
//   Ví dụ (không in đáp án): D1 C (f = 20 Hz, T = 0,05 s) · D2 Đ S Đ S (I = 2√2 A, P = 200 W, Q = 24 kJ, dòng không đổi 2√2 A)
//   · D3 B (φ = −2π/3) · D4 Đ Đ S S (ω = 50π, Φ0 = 0,08 Wb, E0 = 12,6 V ⇒ E = 8,9 V; t = 0: e = 0) · D5 6,7 ms (T/3).
//   Bài toán mẫu: i = 2√2cos(100πt + π/4) A, Q = 6000 J. Thử thách (theo web): 100 V, 50 Hz, 0,02 s · 62,8 V, 44,4 V · 2/3 s.
import { hinhL12c3b13 as H } from './hinh-l12-c3-bai13.mjs';

export const traTT = 'khung quay 1·1 · máy phát mini 1·2 · biểu thức u, i 2·1 · T, f, ω 2·2 · hai LED 2·3 · hiệu dụng 3·1 · bẫy 3·2 · bài toán mẫu 3·3 · dạng 1–3 → 7·1 · dạng 4–5 → 8·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag, off } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const P = (n) => n + off;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s, d) => nw(m(`${s}\\ \\mathrm{${d}}`));
  const Om = (s) => nw(m(`${s}\\ \\Omega`));
  const bt = (s, d) => nw(m(s) + (d ? `&nbsp;${d}` : ''));
  const fsd = (w, txt, fig) => `<div class="fig-side" style="grid-template-columns:1fr ${w}mm"><div>${txt}</div>${fig}</div>`;
  const gi = (n, html) => html.replace('class="mau gian"', `class="mau gian" data-gian="${n}"`);
  const gT = (html) => html.replace('class="tl gian"', 'class="tl gian" data-gian="16"');
  const KTN = {
    1: { de: `Máy phát mini ở trên: tăng tốc độ quay từ 2 lên 6 vòng/s. Biên độ ${m('U_0')} và tần số ${m('f')} của điện áp thay đổi thế nào?`, ops: [`${m('U_0')} gấp 3 lần, ${m('f')} gấp 3 lần.`, `${m('U_0')} gấp 3 lần, ${m('f')} không đổi.`, `${m('U_0')} không đổi, ${m('f')} gấp 3 lần.`], doc: true },
    2: { de: `Dòng điện ${bt('i=4\\cos\\left(100\\pi t-\\tfrac{\\pi}{3}\\right)', 'A')}. Phát biểu nào đúng?`, ops: [`Tần số ${u('f=100', 'Hz')}.`, `Chu kì ${u('T=0{,}2', 's')}.`, 'Trong 1&nbsp;s dòng điện đổi chiều 100 lần.', `Pha ban đầu là ${m('+\\tfrac{\\pi}{3}')}.`], doc: true },
    3: { de: `Dòng xoay chiều có cường độ hiệu dụng ${u('2', 'A')} và dòng không đổi ${u('2', 'A')} cùng chạy qua một điện trở trong cùng thời gian. Nhiệt lượng toả ra:`, ops: ['Hai dòng toả bằng nhau.', `Dòng xoay chiều toả nhiều hơn, vì đỉnh là ${u('2\\sqrt2', 'A')}.`, 'Dòng xoay chiều toả ít hơn, vì trung bình bằng 0.'], doc: true },
    4: { de: `Dòng ${bt('i=2\\cos(100\\pi t)', 'A')} chạy qua điện trở ${Om('R=10')}. Công suất toả nhiệt của ${m('R')} là`, ops: [u('0', 'W'), u('40', 'W'), u('20', 'W'), u('28', 'W')] },
    5: { de: `Khung dây đang quay đều. Tại lúc mặt khung vuông góc với ${m('\\vec B')}, suất điện động trong khung`, ops: ['cực đại, vì từ thông cực đại.', 'bằng 0.', 'bằng một nửa cực đại.'], doc: true },
    6: { de: `Với ${bt('i=2\\sqrt2\\cos\\left(100\\pi t+\\tfrac{\\pi}{4}\\right)', 'A')}, thời điểm đầu tiên ${m('i=0')} là`, ops: [u('\\tfrac{1}{200}', 's'), u('\\tfrac{1}{400}', 's'), u('\\tfrac{3}{400}', 's')] },
  };
  const ktn = ktnTu(KTN);

  return `
<!-- TRANG 1: mục tiêu, dự đoán, khung dây quay, máy phát mini -->
<section class="page">
${head('BÀI 17 · ĐẠI CƯƠNG VỀ DÒNG ĐIỆN XOAY CHIỀU', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Giải thích vì sao <b>khung dây quay</b> trong từ trường sinh ra điện xoay chiều</div>
<div style="margin:.3mm 0"><span class="ck"></span>Đọc và viết biểu thức ${m('u')}, ${m('i')} theo thời gian; tính ${m('T')}, ${m('f')}, ${m('\\omega')}</div>
<div style="margin:.3mm 0"><span class="ck"></span>Nêu ý nghĩa <b>giá trị hiệu dụng</b>; đổi qua lại giữa giá trị hiệu dụng và cực đại</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Ổ điện trong nhà ghi 220&nbsp;V – 50&nbsp;Hz. Đèn bàn cắm vào sáng đều, không nhấp nháy. Nối dao động kí vào hai lỗ ổ điện: đỉnh cao nhất của sóng điện áp nằm ở khoảng</p>
<div class="opt"><span class="b">A</span><span>đúng 220&nbsp;V</span></div>
<div class="opt"><span class="b">B</span><span>khoảng 311&nbsp;V</span></div>
<div class="opt"><span class="b">C</span><span>khoảng 156&nbsp;V</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.oDien()}</div>
<h3><i>3</i>Khung dây quay trong từ trường</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Khung dây ${m('N')} vòng, diện tích ${m('S')}, quay đều ${m('n')} vòng/s quanh trục vuông góc với ${m('\\vec B')}: tốc độ góc ${m('\\omega=2\\pi n')}.</li>
<li>Pháp tuyến ${m('\\vec n')} hợp ${m('\\vec B')} góc ${m('\\alpha=\\omega t+\\varphi')}, với ${m('\\varphi')} là góc lúc ${m('t=0')}.</li>
<li>Từ thông: ${m('\\Phi=\\Phi_0\\cos(\\omega t+\\varphi)')}, trong đó ${m('\\Phi_0=NBS')}.</li>
</ul></div>${H.khungQuay()}</div>
<div class="tt-ly"><ul>
<li>Theo Faraday, ${m("e=-\\Phi'=NBS\\omega\\sin(\\omega t+\\varphi)")}. Viết lại thành hàm cos: ${m('e')} <b>chậm pha ${m('\\tfrac{\\pi}{2}')}</b> so với ${m('\\Phi')}.</li>
</ul>
<div class="fx"><div class="ten">Suất điện động xoay chiều của khung quay</div>
<div class="fxl">${m('e=E_0\\cos\\left(\\omega t+\\varphi-\\dfrac{\\pi}{2}\\right)\\qquad E_0=NBS\\omega')}</div>
<ul class="dn"><li><span class="ky">${m('e,\\ E_0')}</span><span>suất điện động tức thời, cực đại (V)</span></li><li><span class="ky">${m('N,\\ S')}</span><span>số vòng dây; diện tích một vòng (m²)</span></li><li><span class="ky">${m('B,\\ \\omega')}</span><span>cảm ứng từ (T); tốc độ góc của khung (rad/s)</span></li></ul></div>
<ul>
<li><b>Ví dụ:</b> ${m('N=100')} vòng, ${nw(m('S=50\\ \\mathrm{cm^2}=5\\cdot10^{-3}\\ \\mathrm{m^2}'))}, ${u('B=0{,}2', 'T')}, quay 50 vòng/s ${nw('(' + m('\\omega=100\\pi') + '&nbsp;rad/s)')}: ${nw(m('E_0=100\\cdot0{,}2\\cdot5\\cdot10^{-3}\\cdot100\\pi\\approx31\\ \\mathrm V'))}.</li>
</ul></div>
<h3><i>4</i>Thí nghiệm đo: máy phát mini quay tay</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> nối máy phát mini (một cặp cực) với dao động kí. Quay đều tay ở ${m('n=2,\\,4,\\,6,\\,8,\\,10')} vòng/s, mỗi lần đọc biên độ ${m('U_0')} trên màn. Coi tay quay đều trong lúc đọc số.</li>
<li><b>Thấy:</b> màn hiện đường hình sin; quay càng nhanh, sóng càng cao và càng dày.</li>
</ul></div>${H.mayPhat()}</div>
<div class="tt-ly">
<table class="gon"><tr><th>${m('n')} (vòng/s)</th><th>2</th><th>4</th><th>6</th><th>8</th><th>10</th></tr>
<tr><td>${m('U_0')} (V)</td><td>0,95</td><td>1,82</td><td>2,84</td><td>3,67</td><td>4,70</td></tr>
<tr><td>${m('U_0/n')} (V·s)</td><td>0,475</td><td>0,455</td><td>0,473</td><td>0,459</td><td>0,470</td></tr></table>
<ul>
<li><b>Rút ra:</b> ${m('U_0/n')} gần như không đổi (khoảng 0,47) nên ${m('U_0')} tỉ lệ với ${m('n')}, tức với ${m('\\omega')}, đúng với ${m('E_0=NBS\\omega')}. Mỗi vòng quay cho một chu kì điện: ${m('f=n')}.</li>
</ul><ul>
<li><b>Sai số:</b> đếm vòng trong 1&nbsp;s có thể lệch ±1 vòng (ở 2 vòng/s là lệch 50&nbsp;%); đếm trong 10&nbsp;s rồi chia 10 thì còn 5&nbsp;%. Đọc đỉnh sóng lệch nửa ô: đọc khoảng đỉnh – đỉnh rồi chia&nbsp;2.</li>
<li>Tần số máy phát do tốc độ quay quyết định, không cố định 50&nbsp;Hz như lưới điện.</li>
</ul></div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: biểu thức u, i; T, f, ω; hai LED -->
<section class="page">
${head('BIỂU THỨC u, i · CHU KÌ · TẦN SỐ')}
<h3><i>1</i>Biểu thức dòng điện và điện áp xoay chiều</h3>${tag('2·1')}
<div class="tt-ly"><ul>
<li>Nối khung với mạch ngoài, điện áp ${m('u')} và dòng điện ${m('i')} biến thiên điều hoà cùng tần số với ${m('e')}.</li>
</ul>
<div class="fx"><div class="ten">Điện áp và dòng điện xoay chiều</div>
<div class="fxl">${m('u=U_0\\cos(\\omega t+\\varphi_u)\\qquad i=I_0\\cos(\\omega t+\\varphi_i)')}</div>
<ul class="dn"><li><span class="ky">${m('u,\\ i')}</span><span>giá trị tức thời lúc ${m('t')} (V, A)</span></li><li><span class="ky">${m('U_0,\\ I_0')}</span><span>giá trị cực đại, luôn dương (V, A)</span></li><li><span class="ky">${m('\\varphi_u,\\ \\varphi_i')}</span><span>pha ban đầu của ${m('u')}, của ${m('i')} (rad)</span></li></ul></div>
<ul>
<li>${m('\\omega t+\\varphi_u')} và ${m('\\omega t+\\varphi_i')} là <b>pha</b> của ${m('u')}, của ${m('i')} tại lúc ${m('t')}.</li>
<li>Hiệu ${m('\\Delta\\varphi=\\varphi_u-\\varphi_i')} là <b>độ lệch pha</b> giữa điện áp và dòng điện.</li>
<li><b>Ví dụ:</b> ${bt('u=220\\sqrt2\\cos\\left(100\\pi t+\\tfrac{\\pi}{6}\\right)', 'V')} và ${bt('i=2\\cos(100\\pi t)', 'A')}: ${m('\\Delta\\varphi=\\tfrac{\\pi}{6}')}, điện áp sớm pha ${m('\\tfrac{\\pi}{6}')} so với dòng điện.</li>
</ul></div>
<h3><i>2</i>Tần số góc, chu kì, tần số</h3>${tag('2·2')}
<div class="tt-ly">
<div class="fx"><div class="ten">Liên hệ ${m('\\omega')}, ${m('T')}, ${m('f')}</div>
<div class="fxl">${m('\\omega=2\\pi f\\qquad T=\\dfrac{2\\pi}{\\omega}=\\dfrac{1}{f}')}</div>
<ul class="dn"><li><span class="ky">${m('\\omega')}</span><span>tần số góc (rad/s)</span></li><li><span class="ky">${m('f,\\ T')}</span><span>tần số (Hz); chu kì (s)</span></li></ul></div>
<ul>
<li>Điện lưới Việt Nam: ${u('f=50', 'Hz')}, nên ${nw(m('\\omega=100\\pi\\approx314') + '&nbsp;rad/s')} và ${u('T=0{,}02', 's')}.</li>
</ul><ul>
<li>Mỗi chu kì dòng điện đổi chiều 2 lần, nên mỗi giây đổi chiều ${m('2f')} lần: lưới 50&nbsp;Hz đổi chiều 100 lần/s.</li>
<li><b>Mở rộng:</b> nếu lúc ${m('t=0')} có ${m('i=0')} ${nw('(' + m('\\varphi_i=\\pm\\tfrac{\\pi}{2}') + ')')}, điểm ${m('t=0')} không tính là đổi chiều, nên giây đầu tiên chỉ có ${m('2f-1')} lần; từ giây thứ hai có đủ ${m('2f')} lần.</li>
</ul></div>
<h3><i>3</i>Thí nghiệm: hai đèn LED mắc ngược chiều</h3>${tag('2·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> nối máy phát tín hiệu với hai LED mắc song song, ngược chiều, qua điện trở bảo vệ. Chỉnh ${u('f=1', 'Hz')}, rồi tăng dần lên ${u('50', 'Hz')}. Mỗi LED chỉ cho dòng đi qua theo một chiều.</li>
<li><b>Thấy:</b> ở 1&nbsp;Hz, hai LED chớp luân phiên, mỗi LED 1 lần mỗi giây. Lên 50&nbsp;Hz, cả hai trông như sáng liên tục.</li>
</ul></div>${H.haiLed()}</div>
<div class="tt-ly"><ul>
<li><b>Rút ra:</b> mỗi chu kì mỗi LED sáng 1 lần, tức dòng đổi chiều 2 lần. Mắt không theo kịp 100 lần đổi chiều mỗi giây nên thấy đèn sáng đều.</li>
<li><b>Đếm ít sai:</b> đếm số lần nháy của một LED trong 10&nbsp;s rồi chia 10; bấm đồng hồ ở lần nháy 0.</li>
</ul></div>
${ktn([2])}
${foot(2)}</section>

<!-- TRANG 3: giá trị hiệu dụng, bẫy, bài toán mẫu -->
<section class="page">
${head('GIÁ TRỊ HIỆU DỤNG · BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Giá trị hiệu dụng</h3>${tag('3·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Trung bình của ${m('i')} trong một chu kì bằng 0, nhưng dây vẫn nóng lên: nhiệt toả ra tỉ lệ với ${m('i^2')} chứ không phải ${m('i')}.</li>
<li><b>Cường độ hiệu dụng</b> ${m('I')} là cường độ của dòng điện không đổi toả nhiệt bằng dòng xoay chiều, khi qua cùng một điện trở trong cùng thời gian.</li>
</ul></div>${H.dienAp()}</div>
<div class="tt-ly">
<div class="fx"><div class="ten">Giá trị hiệu dụng</div>
<div class="fxl">${m('I=\\dfrac{I_0}{\\sqrt2}\\qquad U=\\dfrac{U_0}{\\sqrt2}\\qquad E=\\dfrac{E_0}{\\sqrt2}')}</div>
<ul class="dn"><li><span class="ky">${m('I,\\ U,\\ E')}</span><span>giá trị hiệu dụng (A, V, V)</span></li><li><span class="ky">${m('I_0,\\ U_0,\\ E_0')}</span><span>giá trị cực đại (A, V, V)</span></li></ul></div>
<ul>
<li>Ampe kế, vôn kế xoay chiều và số ghi trên thiết bị đều là giá trị hiệu dụng. Ổ điện 220&nbsp;V có ${nw(m('U_0=220\\sqrt2\\approx311\\ \\mathrm V'))}.</li>
<li><b>Ví dụ:</b> ${bt('i=2\\sqrt2\\cos(100\\pi t)', 'A')} có ${nw(m('I_0=2\\sqrt2\\approx2{,}83\\ \\mathrm A'))}, nên ${u('I=2', 'A')}: ampe kế chỉ 2&nbsp;A.</li>
</ul><ul>
<li><b>Vì sao là ${m('\\sqrt2')} (mở rộng):</b> trung bình của ${m('\\cos^2')} trong một chu kì là ${m('\\tfrac12')}, nên ${m('P=R\\,\\overline{i^2}=\\tfrac{RI_0^2}{2}')}. Đặt bằng ${m('RI^2')} được ${m('I^2=\\tfrac{I_0^2}{2}')}.</li>
</ul></div>
${ktn([3])}
<h3><i>2</i>Hai cái bẫy hay sập</h3>${tag('3·2')}
<div class="tt-ly">
<table class="gon"><tr><th>Giá trị</th><th>Là gì · dùng khi nào</th></tr>
<tr><td>Tức thời ${m('u,\\ i')}</td><td>giá trị lúc ${m('t')}; viết biểu thức, vẽ đồ thị</td></tr>
<tr><td>Cực đại ${m('U_0,\\ I_0')}</td><td>đỉnh sóng; điện áp đánh thủng cách điện</td></tr>
<tr><td>Hiệu dụng ${m('U,\\ I')}</td><td>ghi trên máy, đồng hồ đo; tính công suất, nhiệt lượng</td></tr>
<tr><td>Trung bình</td><td>bằng 0 trong một chu kì; không dùng</td></tr></table>
<ul><li>Đổi: cực đại = hiệu dụng × ${m('\\sqrt2')}; hiệu dụng = cực đại : ${m('\\sqrt2')}.</li></ul>
</div>
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Trung bình bằng 0 thì không toả nhiệt.”</b> Nhiệt theo ${m('i^2')}: tính công suất bằng giá trị hiệu dụng, ${m('P=I^2R')}. Dùng ${m('I_0')} thay ${m('I')} thì ra gấp đôi.</span></div>
<div class="trap"><span><b>“Từ thông cực đại thì suất điện động cực đại.”</b> ${m("e=-\\Phi'")}: lúc ${m('\\Phi')} đạt đỉnh, đồ thị ${m('\\Phi')} nằm ngang, độ dốc bằng 0 nên ${m('e=0')}. Mặt khung vuông góc ${m('\\vec B')}: ${m('\\Phi')} cực đại, ${m('e=0')}; mặt khung song song ${m('\\vec B')}: ${m('\\Phi=0')}, ${m('e')} cực đại.</span></div></div>
${ktn([4, 5])}
<h3><i>3</i>Bài toán mẫu: viết biểu thức dòng điện</h3>${tag('3·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Dòng điện xoay chiều có tần số ${u('50', 'Hz')} và cường độ hiệu dụng ${u('2', 'A')}. Tại ${m('t=0')}, cường độ tức thời là ${u('2', 'A')} và đang giảm. <b>a)</b> Viết biểu thức ${m('i')}. <b>b)</b> Cho dòng này chạy qua ${Om('R=25')} trong 1 phút: tính nhiệt lượng toả ra.</p>
</div>${H.iMau()}</div>
<div class="tt-ly"><ul>
<li><b>Lời giải:</b> ${nw(m('\\omega=2\\pi f=100\\pi') + '&nbsp;rad/s')}; ${nw(m('I_0=I\\sqrt2=2\\sqrt2\\ \\mathrm A'))}.</li>
<li>Thế ${m('t=0')}: ${m('2\\sqrt2\\cos\\varphi=2')} nên ${m('\\cos\\varphi=\\tfrac{1}{\\sqrt2}')}, ${m('\\varphi=\\pm\\tfrac{\\pi}{4}')}.</li>
<li>Đang giảm: ${m("i'(0)=-I_0\\omega\\sin\\varphi<0")} nên ${m('\\sin\\varphi>0')}, chọn ${m('\\varphi=+\\tfrac{\\pi}{4}')}.</li>
<li>a) ${bt('i=2\\sqrt2\\cos\\left(100\\pi t+\\tfrac{\\pi}{4}\\right)', 'A')}. b) ${nw(m('Q=I^2R\\Delta t=2^2\\cdot25\\cdot60=6000\\ \\mathrm J'))}.</li>
<li><b>Tự kiểm:</b> thay ${m('t=0')} phải ra ${u('i=2', 'A')}. Dùng ${m('I_0')} ở câu b sẽ ra 12&nbsp;000&nbsp;J, gấp đôi.</li>
</ul></div>
${ktn([6])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Vì sao khung dây quay trong từ trường sinh ra điện xoay chiều?', 5)}
${cot(`<b>2.</b> Viết biểu thức ${m('i')}, nêu tên từng đại lượng. Độ lệch pha giữa ${m('u')} và ${m('i')} là gì?`, 5)}
${cot(`<b>3.</b> Liên hệ ${m('T')}, ${m('f')}, ${m('\\omega')}? Lưới 50&nbsp;Hz đổi chiều bao nhiêu lần mỗi giây?`, 4)}
${cot('<b>4.</b> Cường độ hiệu dụng là gì? Vì sao không dùng giá trị trung bình?', 4)}
${cot(`<b>5.</b> ${m('\\Phi')} và ${m('e')} lệch pha bao nhiêu? Khi ${m('e')} cực đại, khung nằm ở đâu?`, 4)}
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
    ['★', `${bt('u=100\\sqrt2\\cos(100\\pi t)', 'V')}. Tìm ${m('U')}, ${m('f')}, ${m('T')}.`, 2],
    ['★★', `Khung ${m('N=100')} vòng, ${nw(m('S=200\\ \\mathrm{cm^2}'))}, quay 50 vòng/s trong từ trường đều ${u('B=0{,}1', 'T')} (trục quay vuông góc với ${m('\\vec B')}). Tìm ${m('E_0')} và ${m('E')}.`, 3],
    ['★★★', `Đèn chỉ sáng khi ${nw(m('|u|\\ge110\\sqrt2\\ \\mathrm V'))}, mắc vào ${bt('u=220\\sqrt2\\cos(100\\pi t)', 'V')}. Mỗi giây đèn sáng bao lâu?`, 4],
  ])}
<h3><i>3</i>Mô phỏng PhET</h3>
${phet([['generator', 'Máy phát điện',
    '<div class="nd2">Mở vòi nước cho bánh xe nam châm quay, chậm rồi nhanh. Sau đó đổi số vòng dây, diện tích vòng dây, cường độ nam châm, mỗi lần một đại lượng; so độ sáng của đèn với ' + m('E_0=NBS\\omega') + '.</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 2)]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT (B3–B11, E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Đọc các đại lượng từ biểu thức ★</h3>${tag('7·1')}
${gi(10, vd('Phần I', `Điện áp tức thời giữa hai đầu một thiết bị là ${bt('u=20\\sqrt2\\cos\\left(40\\pi t+\\tfrac{\\pi}{3}\\right)', 'V')} (${m('t')} tính bằng giây). Phát biểu nào đúng?`
  + p1([`Điện áp hiệu dụng là ${u('20\\sqrt2', 'V')}.`, `Tần số là ${u('40', 'Hz')}.`, `Chu kì là ${u('0{,}05', 's')}.`, `Pha ban đầu là ${m('-\\tfrac{\\pi}{3}')}.`], true), 3))}
${tl('Phần I', `Dòng điện ${bt('i=6\\cos\\left(80\\pi t-\\tfrac{2\\pi}{3}\\right)', 'A')} (${m('t')} tính bằng giây). Phát biểu nào đúng?`
  + p1([`Cường độ hiệu dụng là ${u('6', 'A')}.`, `Tần số là ${u('80', 'Hz')}.`, `Tại ${m('t=0')}, cường độ tức thời là ${u('-3', 'A')}.`, `Pha ban đầu là ${m('+\\tfrac{2\\pi}{3}')}.`], true), chon())}
<h3><i>2</i>Dạng 2 · Công suất và nhiệt lượng toả ra trên điện trở ★★</h3>${tag('7·2')}
${vd('Phần II', `Dòng điện ${bt('i=4\\cos\\left(100\\pi t-\\tfrac{\\pi}{6}\\right)', 'A')} chạy qua điện trở ${Om('R=25')}.`
  + p2([`Cường độ hiệu dụng của dòng điện là ${nw(m('2\\sqrt2\\ \\mathrm A'))}.`,
        `Công suất toả nhiệt trung bình của ${m('R')} là ${u('400', 'W')}.`,
        `Nhiệt lượng toả ra trên ${m('R')} trong 2 phút là ${u('24', 'kJ')}.`,
        `Dòng điện không đổi toả cùng nhiệt lượng đó trên ${m('R')} trong cùng thời gian có cường độ ${u('4', 'A')}.`]), 4)}
${tl('Phần III', `Dòng điện ${bt('i=6\\cos\\left(100\\pi t+\\tfrac{\\pi}{4}\\right)', 'A')} chạy qua điện trở ${Om('R=10')}. Nhiệt lượng toả ra trên ${m('R')} trong 30&nbsp;s là bao nhiêu jun?`, lines(3) + p3())}
<h3><i>3</i>Dạng 3 · Viết biểu thức ${m('i')} từ ${m('f')}, ${m('I')} và giá trị lúc ${m('t=0')} ★★</h3>${tag('7·3')}
${vd('Phần I', fsd(44, `Dòng điện xoay chiều có tần số ${u('50', 'Hz')}, cường độ hiệu dụng ${u('2', 'A')}. Tại ${m('t=0')}, cường độ tức thời là ${nw(m('-\\sqrt2\\ \\mathrm A'))} và đang tăng. Biểu thức của ${m('i')} là`, H.d3())
  + p1([bt('i=2\\sqrt2\\cos\\left(100\\pi t+\\tfrac{2\\pi}{3}\\right)', 'A'), bt('i=2\\sqrt2\\cos\\left(100\\pi t-\\tfrac{2\\pi}{3}\\right)', 'A'), bt('i=2\\cos\\left(100\\pi t-\\tfrac{2\\pi}{3}\\right)', 'A'), bt('i=2\\sqrt2\\cos\\left(50\\pi t-\\tfrac{2\\pi}{3}\\right)', 'A')], true), 4)}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
${tl('Phần III', `Dòng điện xoay chiều có tần số ${u('25', 'Hz')}, cường độ hiệu dụng ${u('3', 'A')}. Tại ${m('t=0')}, cường độ tức thời là ${u('3', 'A')} và đang tăng. Cường độ tức thời tại ${u('t=0{,}005', 's')} là bao nhiêu ampe? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(4) + p3())}
<h3><i>4</i>Dạng 4 · Khung dây quay: từ thông và suất điện động ★★</h3>${tag('8·1')}
${vd('Phần II', fsd(42, `Khung dây ${m('N=200')} vòng, diện tích mỗi vòng ${nw(m('S=100\\ \\mathrm{cm^2}'))}, quay đều 1500 vòng/phút quanh trục vuông góc với đường sức của từ trường đều ${u('B=0{,}04', 'T')}. Lúc ${m('t=0')}, pháp tuyến của khung cùng hướng với ${m('\\vec B')}.`, H.d4())
  + p2([`Tần số góc của khung là ${nw(m('50\\pi') + '&nbsp;rad/s')}.`,
        `Từ thông cực đại qua khung là ${u('0{,}08', 'Wb')}.`,
        `Suất điện động hiệu dụng của khung khoảng ${u('12{,}6', 'V')}.`,
        `Tại ${m('t=0')}, suất điện động trong khung đạt cực đại.`]), 5)}
${tl('Phần III', `Khung dây ${m('N=100')} vòng, diện tích mỗi vòng ${nw(m('S=50\\ \\mathrm{cm^2}'))}, quay đều 3000 vòng/phút quanh trục vuông góc với đường sức của từ trường đều ${u('B=0{,}2', 'T')}. Suất điện động hiệu dụng của khung là bao nhiêu vôn? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(4) + p3())}
<h3><i>5</i>Dạng 5 · Thời gian đèn sáng, thời điểm đèn tắt ★★★</h3>${tag('8·2')}
${vd('Phần III', fsd(44, `Một bóng đèn chỉ sáng khi độ lớn điện áp tức thời đặt vào đèn không nhỏ hơn ${nw(m('100\\sqrt3\\ \\mathrm V'))}. Đặt vào đèn điện áp ${bt('u=200\\cos(100\\pi t)', 'V')} (${m('t')} tính bằng giây). Trong một chu kì, đèn sáng tổng cộng bao nhiêu mili giây? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, H.d5()), 5)}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
${tl('Phần III', `Một bóng đèn chỉ sáng khi độ lớn điện áp tức thời đặt vào đèn không nhỏ hơn ${u('90', 'V')}. Đặt vào đèn điện áp ${bt('u=180\\cos(120\\pi t)', 'V')} (${m('t')} tính bằng giây); lúc ${m('t=0')} đèn đang sáng. Kể từ ${m('t=0')}, đèn tắt lần đầu sau bao nhiêu mili giây? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(4) + p3())}
<h3><i>6</i>Bài tổng hợp: điện áp xoay chiều đặt vào điện trở</h3>${tag('9·1')}
${gT(tl('Phần II · gộp dạng 1, 2', `Đặt điện áp ${bt('u=220\\sqrt2\\cos\\left(100\\pi t-\\tfrac{\\pi}{2}\\right)', 'V')} (${m('t')} tính bằng giây) vào hai đầu điện trở ${Om('R=110')}.`
  + p2([`Vôn kế xoay chiều mắc vào hai đầu ${m('R')} chỉ ${u('220', 'V')}.`,
        `Trong giây đầu tiên kể từ ${m('t=0')}, dòng điện qua ${m('R')} đổi chiều 100 lần.`,
        `Công suất toả nhiệt của ${m('R')} là ${u('440', 'W')}.`,
        `Tại ${nw(m('t=\\tfrac{1}{200}\\ \\mathrm s'))}, cường độ tức thời qua ${m('R')} là ${nw(m('2\\sqrt2\\ \\mathrm A'))}.`]), lines(5)))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: C &nbsp;|&nbsp; D2: 5400 &nbsp;|&nbsp; D3: 4,2 &nbsp;|&nbsp; D4: 22,2 &nbsp;|&nbsp; D5: 2,8 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Đúng</div>
${foot(9)}</section>`;
};
