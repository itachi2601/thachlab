// Bố cục TÓM TẮT cho ruột tập VL12 Bài 14 web · Máy phát điện xoay chiều. Máy biến áp (lesson 125) — theo mẫu bai14-tomtat.mjs (bài 17 VL12)
// và tt-l12-c3-bai13.mjs, brief BRIEF-tom-tat.md. Ghép SGK KNTT Bài 17 mục III–IV + Bài 18 mục I (docs/ra-soat-sgk-2026-12-17/L12-B.md);
// khoiTao bai: TOM_TAT ? 18 : 14. Bổ sung theo rà soát ("Cần bổ sung"): tác dụng của dòng xoay chiều theo SGK (nhiệt, từ, phát sáng, sinh lí),
// ứng dụng y học, ý nghĩa thông số ghi trên thiết bị, đủ quy tắc an toàn điện (sạc pin, sấm sét, biển báo), lí do chổi quét mòn;
// nhãn "(mở rộng)" cho f = np, Ud = √3·Up, hao phí ΔP = RP²/U².
// Nguồn: content/lesson-samples/l12-may-phat-dien-bien-ap/theory.src.html + scripts/data/bai-tap-mau/125.json (5 dạng). Hình: hinh-l12-c3-bai14.mjs (dùng lại;
// baPha thêm tham số goc). Kiểm tra nhanh: câu 1–7 chép tl-quiz của bài; không in đáp án. Không có PhET → QR 2 clip thí nghiệm của bài (03, 04; kiểm 200 ngày 18/12).
// Đáp số tự làm / tổng hợp tính bằng Python 18/12/2026:
//   D1 24 (125 vòng/phút = 2,083 vòng/s; p = 50/2,083) · D2 17,8 (ω = 100π, E0 = 200·0,04·0,01·100π = 25,13 V, E = 17,77 V)
//   · D3 A (N2 = 110 vòng, I1 = 2·11/220 = 0,10 A) · D4 C (I = 40 A, ΔP = 16 kW, H = 99,2 %) · D5 2000 (ΔP ≤ 2 kW ⇒ U ≥ 5000 V, N2 = 200·5000/500)
//   · tổng hợp Đ S Đ S (f = 10·5 = 50 Hz; U2 = 10 kV, I = 5 A; ΔP = 4·25 = 100 W; bỏ máy biến áp: I = 50 A, ΔP = 10 kW, tăng 100 lần).
//   Ví dụ (không in đáp án): D1 B (50 Hz) · D2 Đ Đ S Đ (ω = 40π, E0 = 7,54 V, E = 5,33 V, E0 tỉ lệ n) · D3 Đ Đ S Đ (U2 = 12 V, I1 = 0,136 A, P = 30 W)
//   · D4 98,5 (I = 60 A, ΔP = 18 kW) · D5 Đ Đ S Đ (U = 10 kV, I = 40 A, ΔP = 16 kW, H = 96 %; H ≥ 99 % ⇒ U ≥ 20 kV, N2 ≥ 10 000).
//   Bài toán mẫu: 50 Hz; tăng áp, U2 = 5000 V; ΔP = 3200 W → 32 W. Thử thách (theo web): 44 V · từ thông không đổi · H = 98 %, U ≥ 7,1 kV.
import { hinhL12c3b14 as H } from './hinh-l12-c3-bai14.mjs';

const CLIP = (s) => `https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l12-mayphatdien-${s}.mp4`;

export const traTT = 'khung quay 1·1 · máy phát 1·2 · f = np 2·1 · ba pha 2·2 · an toàn 2·3 · biến áp 3·1 · truyền tải 3·2 · bẫy 3·3 · bài mẫu 3·4 · dạng 1–3 → 7·1 · 4–5 → 8·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag, off } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const P = (n) => n + off;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s, d) => nw(m(`${s}\\ \\mathrm{${d}}`));
  const Om = (s) => nw(m(`${s}\\ \\Omega`));
  const vp = (s) => nw(`${s}&nbsp;vòng/phút`);
  const vs = (s) => nw(`${s}&nbsp;vòng/s`);
  const fsd = (w, txt, fig) => `<div class="fig-side" style="grid-template-columns:1fr ${w}mm"><div>${txt}</div>${fig}</div>`;
  const gi = (n, html) => html.replace('class="mau gian"', `class="mau gian" data-gian="${n}"`);
  const gT = (html) => html.replace('class="tl gian"', 'class="tl gian" data-gian="16"');
  const KTN = {
    1: { de: 'Đại lượng nào quyết định suất điện động cảm ứng trong khung dây quay?', ops: ['Độ lớn của từ thông qua khung.', 'Chiều dài các cạnh của khung dây.', 'Điện trở của dây quấn khung.', 'Tốc độ biến thiên của từ thông.'], doc: true },
    2: { de: `Rô-to 2 cặp cực quay ${vp('1200')}. Tần số dòng điện là`, ops: [u('2400', 'Hz'), u('80', 'Hz'), u('40', 'Hz'), u('20', 'Hz')] },
    3: { de: 'Ba suất điện động của máy phát ba pha có đặc điểm nào?', ops: [`Cùng tần số, cùng biên độ, lệch pha ${nw(m('120^\\circ'))}.`, 'Cùng tần số, cùng pha, biên độ giảm dần.', `Cùng biên độ, lệch pha ${nw(m('120^\\circ'))}, tần số khác nhau.`, `Cùng tần số, cùng biên độ, lệch pha ${nw(m('90^\\circ'))}.`], doc: true },
    4: { de: 'Về thí nghiệm quấn thêm vòng ở cuộn thứ cấp, phát biểu nào <b>sai</b>?', ops: ['Gấp đôi số vòng thứ cấp thì vôn kế chỉ gần gấp đôi.', 'Kết quả ủng hộ giả thuyết điện áp tỉ lệ với số vòng.', 'Không đo dòng nên chưa kiểm được tỉ số dòng điện.', 'Cuộn nhiều vòng có điện áp lớn vì từ thông qua mỗi vòng của nó lớn hơn.'], doc: true },
    5: { de: 'Cùng công suất truyền đi, tăng điện áp nơi phát lên 3 lần thì hao phí trên dây', ops: ['giảm 3 lần.', 'không đổi.', 'giảm 9 lần.', 'tăng 3 lần.'] },
    6: { de: `Một máy biến áp lí tưởng tăng điện áp từ ${u('220', 'V')} lên ${u('22', 'kV')}. Điều nào sau đây đúng?`, ops: ['Công suất thứ cấp lớn hơn 100 lần, dòng điện giữ nguyên.', 'Công suất hai cuộn bằng nhau, dòng điện giảm 100 lần.', 'Dòng điện giảm 100 lần, công suất thứ cấp nhỏ hơn sơ cấp 100 lần.', 'Công suất hai cuộn bằng nhau, tần số tăng 100 lần.'], doc: true },
    7: { de: `Vẫn bài toán mẫu (${Om('R=2')}, ${u('U_1=500', 'V')}), cuộn thứ cấp có 10&nbsp;000 vòng. Hao phí trên đường dây là`, ops: [u('8', 'W'), u('32', 'W'), u('160', 'W'), u('3200', 'W')] },
  };
  const ktn = ktnTu(KTN);

  return `
<!-- TRANG 1: mục tiêu, dự đoán, nguyên tắc, máy phát một pha -->
<section class="page">
${head('Bài 17 (III–IV) và Bài 18 (I). Máy phát điện, máy biến áp', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu cấu tạo, nguyên tắc hoạt động của <b>máy phát điện xoay chiều</b> một pha, ba pha</div>
<div style="margin:.3mm 0"><span class="ck"></span>Nêu các tác dụng của dòng điện xoay chiều và quy tắc <b>sử dụng điện an toàn</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Nêu cấu tạo, công thức của <b>máy biến áp</b>; vai trò của nó trong truyền tải điện năng đi xa</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 56mm"><div>
<p style="margin:0 0 1mm">Từ nhà máy thuỷ điện tới ổ cắm 220&nbsp;V – 50&nbsp;Hz, điện được đẩy lên ${u('500', 'kV')} rồi hạ dần. Đường dây được đẩy lên ${u('500', 'kV')} để</p>
<div class="opt"><span class="b">A</span><span>sinh thêm điện năng vì điện áp cao</span></div>
<div class="opt"><span class="b">B</span><span>giảm điện năng toả nhiệt trên dây dẫn</span></div>
<div class="opt"><span class="b">C</span><span>giữ cho dòng trên dây không đổi chiều</span></div>
<div class="opt"><span class="b">D</span><span>tăng tần số cho động cơ quay nhanh hơn</span></div>
<div class="ln"><b>Dự đoán:</b></div><div class="ln"><b>Vì sao?</b></div></div>
${H.duongDay()}</div>
<h3><i>3</i>Nguyên tắc tạo dòng điện xoay chiều</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li>Khung ${m('N')} vòng, diện tích ${m('S')}, quay đều với tốc độ góc ${m('\\omega')} quanh trục vuông góc với ${m('\\vec B')}.</li>
<li>Góc ${nw(m('\\alpha=\\omega t+\\varphi'))} giữa pháp tuyến và ${m('\\vec B')} đổi đều, nên từ thông ${nw(m('\\Phi=NBS\\cos\\alpha'))} biến thiên tuần hoàn: trong khung xuất hiện suất điện động xoay chiều.</li>
<li>Quay khung → từ thông biến thiên → suất điện động ${nw(m("e=E_0\\cos(\\omega t+\\varphi')"))} với ${nw(m('E_0=NBS\\omega'))} (Bài 17 mục I). Khung quay một vòng thì ${m('e')} lặp lại một chu kì.</li>
</ul></div>${H.khungQuay()}</div>
${ktn([1])}
<h3><i>4</i>Máy phát điện xoay chiều một pha</h3>${tag('1·2')}
<div class="tt-ly"><ul>
<li><b>Phần cảm</b> (nam châm): tạo ra từ trường. <b>Phần ứng</b> (cuộn dây): sinh ra suất điện động cảm ứng.</li>
</ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li>Bộ phận đứng yên là <b>stato</b>, bộ phận quay là <b>rô-to</b>. Phần cảm hay phần ứng làm rô-to đều được.</li>
<li>Phần ứng quay: dòng điện từ khung đang quay ra mạch ngoài qua <b>hai vành khuyên và hai chổi quét</b>.</li>
</ul></div>${H.roTo4()}</div>
<div class="tt-ly"><ul>
<li>Máy phát trong nhà máy điện cho nam châm quay, cuộn dây đứng yên: lấy điện thẳng từ hai đầu cuộn dây. Ở tốc độ cao, chổi quét cọ xát mạnh, toé lửa và mau mòn.</li>
</ul>
<div class="fx"><div class="ten">Tần số của máy phát một pha (mở rộng)</div>
<div class="fxl">${m('f=np')} <span style="font-size:var(--fs-body)">(${m('n')}: vòng/s)</span>${m('\\qquad f=\\dfrac{np}{60}')} <span style="font-size:var(--fs-body)">(${m('n')}: vòng/phút)</span></div>
<ul class="dn"><li><span class="ky">${m('n')}</span><span>tốc độ quay của rô-to; ${m('f')}: tần số (Hz)</span></li><li><span class="ky">${m('p')}</span><span>số cặp cực, không phải số cực (hình trên: 4 cực, ${m('p=2')})</span></li></ul></div>
<ul>
<li><b>Ví dụ:</b> ${m('p=2')}, ${vs('25')} thì ${nw(m('f=25\\cdot2=50\\ \\mathrm{Hz}'))}, đúng tần số lưới điện.</li>
</ul></div>
${foot(1)}</section>

<!-- TRANG 2: thí nghiệm f = np, máy phát ba pha, tác dụng và an toàn điện -->
<section class="page">
${head('TẦN SỐ · MÁY PHÁT BA PHA · AN TOÀN ĐIỆN')}
<h3><i>1</i>Thí nghiệm đo: máy phát mini quay ở nhiều tốc độ</h3>${tag('2·1')}
<div class="tt-ly">
<ul><li><b>Làm:</b> quay rô-to 2 cặp cực của máy phát mini ở 5 tốc độ, tần số kế đọc ${m('f')}.</li></ul>
<table class="gon"><tr><th>${m('n')} (vòng/s)</th><th>5</th><th>10</th><th>15</th><th>20</th><th>25</th></tr>
<tr><td>${m('f')} đo (Hz)</td><td>9,8</td><td>20,1</td><td>30,2</td><td>39,6</td><td>50,3</td></tr>
<tr><td>${m('f/n')}</td><td>1,96</td><td>2,01</td><td>2,01</td><td>1,98</td><td>2,01</td></tr></table>
<ul>
<li><b>Rút ra:</b> ${m('f/n')} luôn xấp xỉ 2, đúng bằng số cặp cực, nên ${m('f=np')}. Lệch nhỏ hai phía do quay không đều (sai số ngẫu nhiên).</li>
</ul></div>
${ktn([2])}
<h3><i>2</i>Máy phát điện xoay chiều ba pha</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 34mm"><div><ul style="margin-top:0">
<li>Stato: ba cuộn dây giống nhau đặt lệch nhau ${nw(m('120^\\circ'))}; rô-to (nam châm) quay đều ở giữa.</li>
<li>Ba suất điện động ${m('e_1')}, ${m('e_2')}, ${m('e_3')} cùng tần số, cùng biên độ, lệch pha nhau ${m('\\tfrac{2\\pi}{3}')} (đỉnh lệch nhau ${m('\\tfrac{T}{3}')}).</li>
<li><b>Thí nghiệm:</b> nối mỗi cuộn với một đèn LED, quay nam châm chậm: ba đèn lần lượt sáng mạnh nhất, nối tiếp nhau đều đặn.</li>
</ul></div>${H.baPha(undefined, { goc: '120°' })}</div>
<div class="tt-ly"><ul>
<li>Hệ ba pha (máy phát, đường dây, động cơ ba pha) tiết kiệm dây dẫn, tạo được từ trường quay.</li>
<li><b>Mở rộng:</b> lưới mắc hình sao có ba dây pha và một dây trung hoà; ${nw(m('U_d=\\sqrt3\\,U_p'))}. Với ${u('U_p=220', 'V')} thì ${nw(m('U_d\\approx380\\ \\mathrm V'))}.</li>
</ul></div>
${ktn([3])}
<h3><i>3</i>Tác dụng của dòng điện xoay chiều · An toàn điện</h3>${tag('2·3')}
<div class="tt-ly">
<table class="gon"><tr><th>Tác dụng</th><th>Ví dụ ứng dụng</th></tr>
<tr><td>nhiệt</td><td>bàn là, bếp điện, ấm siêu tốc</td></tr>
<tr><td>phát sáng</td><td>đèn LED, đèn huỳnh quang</td></tr>
<tr><td>từ</td><td>động cơ điện, nam châm điện; y học: máy chụp cộng hưởng từ</td></tr>
<tr><td>sinh lí</td><td>điện giật gây nguy hiểm; y học: máy sốc điện tim, máy đo điện tim</td></tr></table>
</div>
<div class="chot"><div class="nhan">Sử dụng điện an toàn</div>
<ul style="margin:0">
<li>Không chạm vào chỗ dây điện hở; ngắt cầu dao trước khi sửa chữa.</li>
<li>Không vừa sạc pin vừa dùng thiết bị; có sấm sét thì rút phích cắm, ngắt nguồn.</li>
<li>Thấy biển báo nguy hiểm điện (tia sét trong tam giác vàng): tránh xa.</li>
<li>Ổ cắm, cầu dao đặt nơi khô ráo; chọn thiết bị đúng điện áp, công suất.</li>
</ul></div>
<div class="tt-ly"><ul>
<li><b>Thông số trên thiết bị:</b> “220&nbsp;V – 1000&nbsp;W” là điện áp định mức (hiệu dụng) và công suất khi dùng đúng điện áp đó. Chọn ổ cắm, dây, aptomat chịu được dòng ${nw(m('I=\\tfrac{P}{U}\\approx4{,}5\\ \\mathrm A'))}.</li>
</ul></div>
${foot(2)}</section>

<!-- TRANG 3: máy biến áp, truyền tải, bẫy, bài toán mẫu -->
<section class="page">
${head('MÁY BIẾN ÁP · TRUYỀN TẢI ĐIỆN NĂNG')}
<h3><i>1</i>Máy biến áp</h3>${tag('3·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li>Hai cuộn dây ${nw(m('N_1\\ne N_2'))} quấn trên một lõi kín bằng lá thép silic; từ thông qua mỗi vòng của hai cuộn như nhau.</li>
<li>Cuộn <b>sơ cấp</b> ${m('N_1')} nối nguồn xoay chiều; cuộn <b>thứ cấp</b> ${m('N_2')} nối tải.</li>
<li>Lõi ghép từ lá mỏng sơn cách điện để giảm dòng Foucault (dòng xoáy) làm nóng lõi.</li>
</ul></div>${H.bienAp()}</div>
<div class="tt-ly">
<div class="fx"><div class="ten">Máy biến áp lí tưởng</div>
<div class="fxl">${m('\\dfrac{U_1}{U_2}=\\dfrac{N_1}{N_2}=\\dfrac{I_2}{I_1}')}</div>
<ul class="dn"><li><span class="ky">${m('U_1,\\ U_2')}</span><span>điện áp hiệu dụng ở cuộn sơ cấp, thứ cấp (V)</span></li><li><span class="ky">${m('I_1,\\ I_2')}</span><span>cường độ hiệu dụng ở cuộn sơ cấp, thứ cấp (A)</span></li></ul></div>
</div>
<div class="tt-ly"><ul>
<li>Đặt ${nw(m('k=\\tfrac{N_1}{N_2}'))}: ${nw(m('k>1'))} là máy <b>hạ áp</b>, ${nw(m('k<1'))} là máy <b>tăng áp</b>. Tần số giữ nguyên.</li>
<li>Nối với nguồn một chiều không đổi: từ thông trong lõi không biến thiên, cuộn thứ cấp không có suất điện động.</li>
<li><b>Mở rộng:</b> máy thực có hiệu suất ${nw(m('H=\\tfrac{P_2}{P_1}<1'))} do hao phí ở lõi và dây quấn.</li>
<li><b>Thí nghiệm:</b> ${m('N_1=200')} vòng, ${u('U_1=12{,}0', 'V')}, đo ${m('U_2')} khi chưa nối tải.</li>
</ul></div>
<div class="tt-ly"><table class="gon"><tr><th>${m('N_2')} (vòng)</th><th>100</th><th>200</th><th>400</th><th>600</th></tr>
<tr><td>${m('N_1/N_2')}</td><td>2,00</td><td>1,00</td><td>0,500</td><td>0,333</td></tr>
<tr><td>${m('U_2')} đo (V)</td><td>5,9</td><td>11,6</td><td>23,5</td><td>35,1</td></tr>
<tr><td>${m('U_1/U_2')}</td><td>2,03</td><td>1,03</td><td>0,511</td><td>0,342</td></tr></table></div>
<div class="tt-ly"><ul><li><b>Rút ra:</b> ${m('U_1/U_2')} bám sát ${m('N_1/N_2')}, lớn hơn một chút do hao phí ở lõi và điện trở cuộn dây.</li></ul></div>
${ktn([4])}
<h3><i>2</i>Truyền tải điện năng đi xa</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div><ul style="margin-top:0">
<li>Phát công suất ${m('P')} ở điện áp ${m('U')} nơi phát: dòng trên dây ${nw(m('I=\\tfrac{P}{U}'))}; dây điện trở ${m('R')} toả nhiệt ${nw(m('\\Delta P=RI^2'))}.</li>
<li>Tăng ${m('U')} lên 10 lần thì ${m('I')} giảm 10 lần, ${m('\\Delta P')} giảm ${nw(m('10^2=100'))} lần.</li>
</ul></div>${H.truyenTai()}</div>
<div class="tt-ly">
<div class="fx"><div class="ten">Hao phí khi truyền tải (mở rộng; coi hệ số công suất bằng 1)</div>
<div class="fxl">${m('\\Delta P=RI^2=\\dfrac{RP^2}{U^2}\\qquad H=1-\\dfrac{\\Delta P}{P}')}</div>
<ul class="dn"><li><span class="ky">${m('R')}</span><span>điện trở tổng cộng của đường dây (Ω)</span></li><li><span class="ky">${m('U')}</span><span>điện áp hiệu dụng nơi phát (V), không phải độ sụt áp</span></li><li><span class="ky">${m('H')}</span><span>hiệu suất truyền tải (khác hiệu suất máy biến áp)</span></li></ul></div>
<ul><li><b>Ví dụ:</b> truyền 10&nbsp;kW trên dây ${Om('4')}: ở ${u('500', 'V')} hao phí ${u('1600', 'W')} (16&nbsp;%); ở ${u('5000', 'V')} chỉ còn ${u('16', 'W')} (0,16&nbsp;%).</li>
<li><b>Thí nghiệm:</b> đèn 12&nbsp;V nối nguồn 12&nbsp;V qua hai cuộn dây mảnh dài 20&nbsp;m sáng yếu hẳn, dây ấm lên: phần hụt là ${m('\\Delta P=RI^2')}.</li></ul>
</div>
${ktn([5])}
<h3><i>3</i>Ba lỗi thường gặp</h3>${tag('3·3')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Máy biến áp sinh thêm điện năng.”</b> Máy lí tưởng: ${nw(m('P_1=P_2'))}; điện áp tăng bao nhiêu lần thì cường độ giảm bấy nhiêu lần, tần số giữ nguyên.</span></div>
<div class="trap"><span><b>“${m('f=n')}, khỏi để ý số cặp cực.”</b> Đúng là ${m('f=np')}: cùng ${vs('25')}, rô-to 1 cặp cực cho 25&nbsp;Hz, 2 cặp cực cho 50&nbsp;Hz.</span></div>
<div class="trap"><span><b>“Phần cảm là cuộn dây, phần ứng là nam châm.”</b> Gọi theo nhiệm vụ: phần cảm tạo từ trường, phần ứng sinh suất điện động; cái nào quay cũng được.</span></div></div>
${ktn([6])}
<h3><i>4</i>Bài toán mẫu: tổ máy 20&nbsp;kW và đường dây ${Om('2')}</h3>${tag('3·4')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 52mm"><div>
<p style="margin:0 0 1mm">Tổ máy phát một pha có rô-to 2 cặp cực, quay ${vp('1500')}, phát ra ${u('500', 'V')}, công suất ${u('20', 'kW')}. <b>a)</b> Tính tần số. <b>b)</b> Nối máy phát vào cuộn sơ cấp (500 vòng) của máy biến áp lí tưởng, đường dây nối cuộn thứ cấp (5000 vòng). Máy tăng áp hay hạ áp? Tính ${m('U_2')}. <b>c)</b> Đường dây có điện trở tổng ${Om('2')}: tính hao phí khi chưa dùng và khi đã dùng máy biến áp.</p>
</div>${H.mau()}</div>
<div class="tt-ly"><ul>
<li><b>Lời giải:</b> a) ${nw(m('n=\\tfrac{1500}{60}=25') + '&nbsp;vòng/s')}, ${nw(m('f=np=50\\ \\mathrm{Hz}'))}.</li>
<li>b) ${nw(m('k=\\tfrac{500}{5000}=0{,}1<1'))}: máy tăng áp; ${nw(m('U_2=500\\cdot10=5000\\ \\mathrm V'))}.</li>
<li>c) Chưa dùng: ${nw(m('I=\\tfrac{20\\,000}{500}=40\\ \\mathrm A'))}, ${nw(m('\\Delta P=2\\cdot40^2=3200\\ \\mathrm W'))}.</li>
<li>Đã dùng: ${nw(m('I=\\tfrac{20\\,000}{5000}=4\\ \\mathrm A'))}, ${nw(m('\\Delta P=2\\cdot4^2=32\\ \\mathrm W'))}.</li>
<li><b>Tự kiểm:</b> điện áp tăng 10 lần thì hao phí phải giảm ${nw(m('10^2=100'))} lần: ${nw('3200 : 100 = 32')}.</li>
</ul></div>
${ktn([7])}
<h3><i>5</i>Máy biến áp quanh ta</h3>
<div class="tt-ly"><ul>
<li>Bộ sạc điện thoại, máy tính xách tay: máy biến áp hạ 220&nbsp;V xuống 5–20&nbsp;V, rồi mạch chỉnh lưu đổi thành dòng một chiều.</li>
<li>Lưới điện: máy tăng áp ở nhà máy, đường dây 220–500&nbsp;kV, các trạm hạ áp dần về 220&nbsp;V ở ổ cắm.</li>
</ul></div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Máy phát một pha gồm những bộ phận nào? Vành khuyên và chổi quét để làm gì?', 5)}
${cot(`<b>2.</b> Viết ${m('f=np')}, nói rõ ${m('n')}, ${m('p')}. Rô-to 6 cặp cực quay ${vp('600')} cho ${m('f')} bao nhiêu?`, 4)}
${cot('<b>3.</b> Ba suất điện động của máy phát ba pha có đặc điểm gì? Nêu ba quy tắc sử dụng điện an toàn.', 5)}
${cot('<b>4.</b> Máy biến áp: cấu tạo, công thức. Khi nào là máy tăng áp?', 5)}
${cot('<b>5.</b> Viết công thức hao phí truyền tải. Vì sao tăng điện áp thì hao phí giảm theo bình phương?', 5)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, clip thí nghiệm -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
${thuThach([
    ['★', `Máy biến áp lí tưởng: ${m('N_1=1000')} vòng, ${m('N_2=200')} vòng, ${u('U_1=220', 'V')}. Tăng áp hay hạ áp? Tính ${m('U_2')}.`, 2],
    ['★★', 'Vì sao máy biến áp không dùng được với dòng điện một chiều không đổi?', 3],
    ['★★★', `Đường dây ${Om('R=5')} truyền ${u('P=100', 'kW')} ở ${u('U=5', 'kV')}. Tính hiệu suất truyền tải. Muốn hiệu suất 99&nbsp;% thì ${m('U')} ít nhất bao nhiêu?`, 4],
  ])}
<h3><i>3</i>Clip thí nghiệm dựng lại</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    [CLIP('03-20261121'), 'Quấn thêm vòng ở cuộn thứ cấp (50 giây)', '<div class="nd2">' + m('U_2') + ' đổi thế nào khi ' + m('N_2') + ' tăng?</div>' + wl('Thấy:', 2)],
    [CLIP('04-20261203'), 'Đèn 12&nbsp;V cuối hai cuộn dây dài (50 giây)', '<div class="nd2">Lắp máy tăng áp, hạ áp thì đèn sáng thế nào?</div>' + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT (B3–B11, E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Tần số dòng điện của máy phát: ${m('f=np')} ★</h3>${tag('7·1')}
${gi(8, vd('Phần I', `Rô-to của một máy phát điện xoay chiều một pha là nam châm có 4 cặp cực, quay đều với tốc độ ${vp('750')}. Tần số của dòng điện do máy phát ra là`
  + p1([u('3000', 'Hz'), u('50', 'Hz'), u('100', 'Hz'), u('12{,}5', 'Hz')]), 3))}
${tl('Phần III', `Rô-to của một máy phát thuỷ điện quay đều ${vp('125')}. Muốn dòng điện phát ra có tần số ${u('50', 'Hz')} thì rô-to phải có bao nhiêu cặp cực?`, lines(2) + p3())}
<h3><i>2</i>Dạng 2 · Suất điện động của khung dây quay ★★</h3>${tag('7·2')}
${vd('Phần II', `Một khung dây phẳng gồm 400 vòng, diện tích mỗi vòng ${nw(m('50\\ \\mathrm{cm^2}'))}, quay đều với tốc độ ${vp('1200')} quanh một trục vuông góc với đường sức của từ trường đều có ${u('B=0{,}030', 'T')}.`
  + p2([`Tần số góc của khung là ${nw(m('40\\pi') + '&nbsp;rad/s')}.`,
        `Suất điện động cực đại trong khung khoảng ${u('7{,}5', 'V')}.`,
        `Suất điện động hiệu dụng trong khung khoảng ${u('7{,}5', 'V')}.`,
        `Tăng tốc độ quay lên ${vp('1800')} thì suất điện động cực đại tăng 1,5 lần.`]), 5)}
${tl('Phần III', `Một khung dây phẳng gồm 200 vòng, diện tích mỗi vòng ${nw(m('100\\ \\mathrm{cm^2}'))}, quay đều ${vp('3000')} quanh trục vuông góc với đường sức của từ trường đều ${u('B=0{,}040', 'T')}. Suất điện động hiệu dụng trong khung là bao nhiêu vôn? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(4) + p3())}
<h3><i>3</i>Dạng 3 · Máy biến áp lí tưởng: điện áp, cường độ, công suất ★★</h3>${tag('7·3')}
${vd('Phần II', fsd(42, `Một máy biến áp lí tưởng có cuộn sơ cấp 1100 vòng, cuộn thứ cấp 60 vòng. Cuộn sơ cấp mắc vào mạng điện có điện áp hiệu dụng ${u('220', 'V')}; cuộn thứ cấp nối với một bóng đèn, cường độ hiệu dụng ở cuộn thứ cấp là ${u('2{,}5', 'A')}.`, H.bienAp('Sơ cấp nối mạng điện, thứ cấp nối đèn.'))
  + p2(['Đây là máy hạ áp.',
        `Điện áp hiệu dụng ở hai đầu cuộn thứ cấp là ${u('12', 'V')}.`,
        `Cường độ hiệu dụng ở cuộn sơ cấp khoảng ${u('45{,}8', 'A')}.`,
        `Công suất mạch sơ cấp lấy từ mạng điện là ${u('30', 'W')}.`]), 5)}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
${tl('Phần I', `Bộ sạc có một máy biến áp lí tưởng hạ điện áp ${u('220', 'V')} xuống ${u('11', 'V')}. Cuộn thứ cấp cấp dòng điện có cường độ hiệu dụng ${u('2{,}0', 'A')}. Cường độ hiệu dụng ở cuộn sơ cấp là`
  + p1([u('0{,}10', 'A'), u('40', 'A'), u('2{,}0', 'A'), u('0{,}20', 'A')]), chon())}
<h3><i>4</i>Dạng 4 · Hao phí và hiệu suất truyền tải ★★</h3>${tag('8·1')}
${gi(12, vd('Phần III', fsd(50, `Một nhà máy truyền công suất ${u('1{,}2', 'MW')} đến nơi tiêu thụ bằng đường dây có điện trở tổng cộng ${Om('5')}. Điện áp hiệu dụng ở nơi phát là ${u('20', 'kV')}, coi hệ số công suất bằng 1. Hiệu suất truyền tải là bao nhiêu phần trăm? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, H.truyenTai('U là điện áp nơi phát; dây R toả nhiệt.')), 5))}
${tl('Phần I', `Truyền công suất ${u('2{,}0', 'MW')} trên đường dây có điện trở tổng cộng ${Om('10')}, điện áp hiệu dụng nơi phát ${u('50', 'kV')}, hệ số công suất bằng 1. Hiệu suất truyền tải là`
  + p1([nw('96,8&nbsp;%'), nw('98,4&nbsp;%'), nw('99,2&nbsp;%'), nw('99,6&nbsp;%')]), chon())}
<h3><i>5</i>Dạng 5 · Máy tăng áp trước đường dây ★★★</h3>${tag('8·2')}
${vd('Phần II', fsd(50, `Một máy phát điện có công suất ${u('400', 'kW')}, điện áp hiệu dụng ở hai cực ${u('2', 'kV')}. Điện được đưa qua máy biến áp lí tưởng có ${m('N_1=1000')} vòng, ${m('N_2=5000')} vòng rồi truyền đi trên đường dây có điện trở tổng cộng ${Om('10')}; hệ số công suất bằng 1.`, H.soDoD5())
  + p2([`Điện áp hiệu dụng ở đầu đường dây là ${u('10', 'kV')}.`,
        `Cường độ hiệu dụng trên đường dây là ${u('40', 'A')}.`,
        'Hiệu suất truyền tải là 98&nbsp;%.',
        `Muốn hiệu suất truyền tải ít nhất 99&nbsp;% (giữ nguyên công suất, ${m('R')}, ${m('U_1')}, ${m('N_1')}) thì cuộn thứ cấp phải có ít nhất 10&nbsp;000 vòng.`]), 6)}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
${tl('Phần III', `Máy phát công suất ${u('100', 'kW')}, điện áp hai cực ${u('500', 'V')}, nối cuộn sơ cấp 200 vòng của một máy tăng áp lí tưởng; cuộn thứ cấp nối đường dây có điện trở tổng cộng ${Om('5')}, hệ số công suất bằng 1. Muốn hiệu suất truyền tải ít nhất 98&nbsp;% thì cuộn thứ cấp phải có ít nhất bao nhiêu vòng?`, lines(5) + p3())}
<h3><i>6</i>Bài tổng hợp: từ máy phát tới đường dây</h3>${tag('9·1')}
${gT(tl('Phần II · gộp dạng 1, 3, 4', `Máy phát điện xoay chiều một pha có rô-to 5 cặp cực quay đều ${vp('600')}, phát công suất ${u('50', 'kW')} ở điện áp hiệu dụng ${u('1', 'kV')}. Máy phát nối cuộn sơ cấp (400 vòng) của một máy biến áp lí tưởng; cuộn thứ cấp (4000 vòng) nối đường dây có điện trở tổng cộng ${Om('4')}; hệ số công suất bằng 1.`
  + p2([`Tần số dòng điện do máy phát ra là ${u('50', 'Hz')}.`,
        `Cường độ hiệu dụng trên đường dây là ${u('50', 'A')}.`,
        `Công suất hao phí trên đường dây là ${u('100', 'W')}.`,
        'Nối thẳng máy phát vào đường dây (bỏ máy biến áp) thì công suất hao phí tăng 10 lần.']), lines(5)))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: 24 &nbsp;|&nbsp; D2: 17,8 &nbsp;|&nbsp; D3: A &nbsp;|&nbsp; D4: C &nbsp;|&nbsp; D5: 2000 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
