// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL11 Bài 21 · Tụ điện (lesson 40).
// Nội dung theo content/lesson-samples/l11-tu-dien/theory.src.html (bản khớp SGK KNTT 17/12) + scripts/data/bai-tap-mau/40.json (5 dạng).
// Hình dùng lại hinh-l11-bai21.mjs (không thêm hình mới). PhET capacitor-lab-basics + video thí nghiệm tụ nạp/phóng qua LED.
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026 (k = 9·10⁹ N·m²/C²).
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai21.mjs → out/ruot-tap-vl11-bai21-tomtat.pdf
import { hinhL11b21 as H } from './hinh-l11-bai21.mjs';

export const traTT = 'tụ điện 1·1 · LED 1·2 · điện dung 2·1 · đo Q–U 2·2 · cấu tạo 2·3 · năng lượng 3·1 · ghép tụ 3·2 · bẫy 3·3 · bài toán mẫu 3·4 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s) => nw(m(s));
  const uF = (v) => u(`${v}\\ \\mu\\mathrm F`), uC = (v) => u(`${v}\\ \\mu\\mathrm C`), V = (v) => u(`${v}\\ \\mathrm V`);
  const C1 = m('C_1'), C2 = m('C_2'), C3 = m('C_3');
  const kk = nw(m('k=9\\cdot10^{9}\\ \\mathrm{N\\cdot m^2/C^2}'));
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (7 câu theo thứ tự trên web), không in đáp án
  const ktn = ktnTu({
    1: { de: `Mắc nối tiếp pin ${V(9)}, tụ ${uF(1000)} và đèn LED. LED loé lên rồi tắt hẳn dù pin vẫn còn nối. Vì sao?`, ops: ['Pin hết điện ngay sau cú loé.', 'Điện tích xuyên qua điện môi rồi mất.', 'Đèn LED cháy vì dòng quá lớn.', 'Tụ nạp đầy nên dòng ngừng hẳn.'], doc: true },
    2: { de: 'Từ bảng đo ở mục 2, nên báo điện dung của tụ là bao nhiêu?', ops: ['490 µF, lấy theo lần đo đầu tiên.', '470 µF, vì trên vỏ ghi như vậy.', 'Khoảng 480 µF, trung bình năm lần đo.', '4800 µF, lấy Q lớn nhất trong bảng.'], doc: true },
    3: { de: 'Cùng một tụ, nạp ở hiệu điện thế gấp đôi thì năng lượng của tụ', ops: ['tăng 4 lần.', 'tăng 2 lần.', 'không đổi.', 'giảm 2 lần.'] },
    4: { de: `Hai tụ ${uF(4)} và ${uF(12)} ghép nối tiếp. Điện dung của bộ là`, ops: [uF(16), uF(8), uF(4), uF(3)] },
    5: { de: `Một tụ đang nối nguồn ${V(6)}. Đổi sang nguồn ${V(12)} thì điện dung của tụ`, ops: ['giảm một nửa.', 'không đổi.', 'tăng gấp đôi.', 'tăng gấp bốn.'] },
    6: { de: 'Tụ phẳng nạp xong thì ngắt khỏi nguồn, rồi kéo hai bản ra xa gấp đôi. Hiệu điện thế giữa hai bản', ops: ['tăng gấp đôi.', 'không đổi.', 'giảm một nửa.', 'tăng gấp bốn.'] },
    7: { de: `Hai tụ ${m('C_1=2\\ \\mu\\mathrm F')}, ${m('C_2=6\\ \\mu\\mathrm F')} nối tiếp vào nguồn ${V(16)}. Hiệu điện thế trên ${C1} là`, ops: [V(4), V(8), V(12), V(16)] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, tụ điện là gì, thí nghiệm LED -->
<section class="page">
${head('BÀI 21 · TỤ ĐIỆN', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nói được <b>tụ điện</b> là gì, cách tích điện, vì sao nó chặn dòng một chiều</div>
<div style="margin:.3mm 0"><span class="ck"></span>Dùng ${m('C=Q/U')}, đổi µF, nF, pF; biết ${m('C')} chỉ do <b>cấu tạo</b> quyết định</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính <b>năng lượng</b> của tụ; giải bài ghép <b>nối tiếp</b>, <b>song song</b></div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Đèn flash rời chạy bằng hai pin tiểu, tổng chỉ ${V(3)}, vậy mà loé chói trong khoảng một phần nghìn giây. Bấm chụp xong phải chờ vài giây đèn báo mới sáng lại. Năng lượng cho cú loé đến từ đâu?</p>
<div class="opt"><span class="b">A</span><span>Pin đẩy thẳng điện vào bóng đúng lúc bấm chụp</span></div>
<div class="opt"><span class="b">B</span><span>Một linh kiện gom điện tích từ pin trong vài giây, rồi xả hết một lần</span></div>
<div class="opt"><span class="b">C</span><span>Bóng đèn tự sinh năng lượng khi có ánh sáng chiếu vào</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.flash()}</div>
<h3><i>3</i>Tụ điện là gì</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li><b>Cấu tạo:</b> hai vật dẫn (hai bản) đặt gần nhau, ngăn cách bằng lớp <b>điện môi</b> (chất cách điện). Tụ phẳng: hai bản kim loại phẳng, song song.</li>
<li><b>Tác dụng:</b> tích trữ điện tích; trong mạch xoay chiều, mạch vô tuyến thì tích và phóng điện liên tục.</li>
<li><b>Tích điện:</b> nối hai bản với hai cực nguồn; bản nối cực dương tích ${m('+Q')}, bản kia tích ${m('-Q')}.</li>
<li><b>Điện tích của tụ</b> là độ lớn ${m('Q')} trên mỗi bản (không cộng hai bản).</li>
</ul></div>${H.tuPhang('Tụ phẳng nối với nguồn. Bên phải: kí hiệu tụ trong sơ đồ.')}</div>
<h3><i>4</i>Thí nghiệm: tụ nạp rồi tự xả qua đèn LED</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> mắc nối tiếp pin ${V(9)}, tụ ${uF(1000)} và đèn LED (có điện trở bảo vệ). Sau đó tháo pin, nối hai đầu tụ qua LED nhưng đảo chiều LED.</li>
<li><b>Quan sát:</b> nhìn LED từ lúc nối pin tới vài giây sau khi pin vẫn còn nối; rồi tháo pin, nối tụ với LED và nhìn lần nữa.</li>
<li><b>Rút ra:</b> tụ nạp điện tích rồi giữ lại, sau đó phóng ra được. Dòng một chiều không đi qua tụ vì giữa hai bản là chất cách điện.</li>
</ul></div>${H.ledMach()}</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: điện dung, đo Q theo U, C do cấu tạo -->
<section class="page">
${head('ĐIỆN DUNG · ĐO Q THEO U · C DO CẤU TẠO')}
<h3><i>1</i>Điện dung</h3>${tag('2·1')}
<div class="tt-ly">
<div class="fx" style="margin-top:0"><div class="ten">Điện dung của tụ</div>
<div class="fxl">${m('C=\\dfrac{Q}{U}\\qquad Q=CU')}</div>
<ul class="dn"><li><span class="ky">${m('C')}</span><span>điện dung (F, fara)</span></li><li><span class="ky">${m('Q')}</span><span>điện tích của tụ (C)</span></li><li><span class="ky">${m('U')}</span><span>hiệu điện thế giữa hai bản (V)</span></li></ul></div>
<table class="gon"><tr><th>Ước số</th><th>1 mF</th><th>1 µF</th><th>1 nF</th><th>1 pF</th></tr>
<tr><td>Quy đổi</td><td>${m('10^{-3}')} F</td><td>${m('10^{-6}')} F</td><td>${m('10^{-9}')} F</td><td>${m('10^{-12}')} F</td></tr></table></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>1 F là điện dung của tụ tích ${m('1\\ \\mathrm C')} khi đặt ${m('1\\ \\mathrm V')}: rất lớn, tụ thường gặp dùng ước số.</li>
<li><b>Vỏ tụ ghi hai số</b>, ví dụ “${nw('1000 µF – 10 V')}”: điện dung và hiệu điện thế tối đa. Vượt số vôn đó, tụ bị <b>đánh thủng</b> (điện môi bị phá, tụ thành vật dẫn).</li>
</ul></div>
<div class="vd"><b>Ví dụ:</b> tụ đèn flash ${uF(150)} nạp tới ${V(300)} (mạch tăng áp đưa 3 V của pin lên) tích ${m('Q=150\\cdot10^{-6}\\cdot300=0{,}045\\ \\mathrm C')}.</div>
<h3><i>2</i>Thí nghiệm đo: Q theo U của tụ ghi “470 µF – 16 V”</h3>${tag('2·2')}
<div class="tt-ly"><div class="fig-side" style="grid-template-columns:1fr 50mm"><div>
<table class="gon"><tr><th>${m('U\\ (\\mathrm V)')}</th><td>2</td><td>4</td><td>6</td><td>8</td><td>10</td></tr>
<tr><th>${m('Q\\ (\\mu\\mathrm C)')}</th><td>980</td><td>1900</td><td>2890</td><td>3820</td><td>4800</td></tr>
<tr><th>${m('Q/U\\ (\\mu\\mathrm F)')}</th><td>490</td><td>475</td><td>482</td><td>478</td><td>480</td></tr></table>
<ul><li><b>Rút ra:</b> ${m('Q')} tỉ lệ thuận với ${m('U')}; tỉ số ${m('Q/U')} gần như không đổi, đó là ${m('C')} của tụ.</li></ul>
</div>${H.doThiQU()}</div></div>
${ktn([2])}
<h3><i>3</i>Điện dung do cấu tạo quyết định</h3>${tag('2·3')}
<div class="tt-ly"><ul style="margin-top:0">
<li>${m('C')} chỉ phụ thuộc cấu tạo (hình dạng, kích thước, điện môi), <b>không</b> phụ thuộc ${m('Q')} hay ${m('U')}.</li>
</ul>
<div class="fx"><div class="ten">Điện dung của tụ phẳng</div>
<div class="fxl">${m('C=\\dfrac{\\varepsilon S}{9\\cdot10^{9}\\cdot4\\pi d}')}</div>
<ul class="dn"><li><span class="ky">${m('S')}</span><span>diện tích phần đối diện của hai bản (${m('\\mathrm{m^2}')})</span></li><li><span class="ky">${m('d')}</span><span>khoảng cách hai bản (m)</span></li><li><span class="ky">${m('\\varepsilon')}</span><span>hằng số điện môi (không khí ${m('\\varepsilon=1')})</span></li></ul></div>
</div>
<div class="vd"><b>Ví dụ:</b> tụ tự chế không khí, ${m('S=0{,}2\\cdot0{,}2=0{,}04\\ \\mathrm{m^2}')}, ${m('d=10^{-3}\\ \\mathrm m')}:<br>${u('C=\\dfrac{0{,}04}{9\\cdot10^{9}\\cdot4\\pi\\cdot10^{-3}}\\approx3{,}5\\cdot10^{-10}\\ \\mathrm F\\approx354\\ \\mathrm{pF}')}.</div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>${m('S')} lớn, ${m('d')} nhỏ, ${m('\\varepsilon')} lớn thì ${m('C')} lớn.</li>
<li>(Đọc thêm) <b>Loại tụ</b> theo điện môi: tụ không khí, giấy, mica, sứ, gốm, tụ hoá (lớp ôxit mỏng, điện dung lớn). <b>Tụ xoay:</b> điện dung đổi được khi xoay núm (dò đài radio).</li>
<li>Điện trường giữa hai bản là đều, hướng từ bản + sang bản −: ${m('E=U/d')}. Điện môi chỉ chịu được ${m('E_{\\max}')} nên ${m('U_{\\max}=E_{\\max}d')}: đó là số vôn ghi trên vỏ.</li>
<li><b>Tụ tự chế</b> hai tấm nhôm ${nw('20 cm × 20 cm')}, cách ${nw('1 mm')}: đo được ${nw('354 pF')}. Tăng ${m('d')} lên 2 mm hoặc trượt lệch nửa tấm: ${nw('177 pF')}; chèn nhựa ${m('\\varepsilon\\approx3')} kín khe: ${nw('1061 pF')}.</li>
</ul></div>${H.tamNhom()}</div>
${foot(2)}</section>

<!-- TRANG 3: năng lượng, ghép tụ, ba cái bẫy, bài toán mẫu -->
<section class="page">
${head('NĂNG LƯỢNG · GHÉP TỤ · BA CÁI BẪY')}
<h3><i>1</i>Năng lượng của tụ</h3>${tag('3·1')}
<div class="tt-ly"><div class="fx" style="margin-top:0"><div class="ten">Năng lượng của tụ điện</div>
<div class="fxl">${m('W=\\tfrac12QU=\\tfrac12CU^2=\\dfrac{Q^2}{2C}')}</div></div></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div>
<ul style="margin-top:0"><li>Năng lượng nằm trong điện trường giữa hai bản. Lúc nạp, ${m('U')} tăng dần từ 0, nên ${m('W')} là diện tích tam giác dưới đường ${m('Q')}–${m('U')}: có ${m('\\tfrac12')}.</li>
<li>Còn nối nguồn (${m('U')} giữ nguyên): dùng ${m('\\tfrac12CU^2')}. Đã ngắt nguồn (${m('Q')} giữ nguyên): dùng ${m('Q^2/(2C)')}.</li></ul>
</div>${H.tamGiac()}</div>
<div class="vd"><b>Ví dụ:</b> tụ flash ${uF(150)}, ${V(300)}: ${m('W=\\tfrac12\\cdot150\\cdot10^{-6}\\cdot300^2\\approx6{,}75\\ \\mathrm J')}, xả trong 1 ms.</div>
${ktn([3])}
<h3><i>2</i>Ghép tụ: nối tiếp và song song</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div>
<table class="gon"><tr><th style="width:16mm">Ghép</th><th>Nối tiếp</th><th>Song song</th></tr>
<tr><td>${m('Q')}</td><td>${m('Q=Q_1=Q_2')}</td><td>${m('Q=Q_1+Q_2')}</td></tr>
<tr><td>${m('U')}</td><td>${m('U=U_1+U_2')}</td><td>${m('U=U_1=U_2')}</td></tr>
<tr><td>${m('C')} bộ</td><td>${m('\\dfrac1C=\\dfrac1{C_1}+\\dfrac1{C_2}')}</td><td>${m('C=C_1+C_2')}</td></tr>
<tr><td>So sánh</td><td>nhỏ hơn tụ nhỏ nhất</td><td>lớn hơn tụ lớn nhất</td></tr></table>
</div>${H.ghep()}</div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Hai tụ nối tiếp: ${m('C=\\dfrac{C_1C_2}{C_1+C_2}')}. Công thức ghép đúng khi các tụ <b>chưa tích điện</b>; tụ đã tích sẵn thì dùng bảo toàn điện tích.</li>
</ul></div>
${ktn([4])}
<h3><i>3</i>Ba cái bẫy hay sập</h3>${tag('3·3')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“${m('C=Q/U')} nên tăng ${m('U')} thì ${m('C')} giảm.”</b> ${m('C=Q/U')} là cách tính, không phải cái làm ra ${m('C')}. Cấu tạo không đổi thì ${m('C')} không đổi, chỉ ${m('Q')} đổi theo ${m('U')}.</span></div>
<div class="trap"><span><b>Nối tiếp mà “chia đều ${m('U')}” hay cộng thẳng ${m('C')}.</b> Nối tiếp: ${m('Q')} bằng nhau nên ${m('U_i=Q/C_i')}, tụ ${m('C')} nhỏ gánh ${m('U')} lớn; ${m('C')} bộ nhỏ hơn tụ nhỏ nhất.</span></div>
<div class="trap"><span><b>Quên hỏi “còn nối nguồn hay đã ngắt?”.</b> Còn nối: ${m('U')} giữ nguyên, ${m('Q=CU')} đổi theo ${m('C')}. Đã ngắt: ${m('Q')} giữ nguyên, ${m('U=Q/C')} đổi theo ${m('C')}.</span></div></div>
${ktn([5, 6])}
<h3><i>4</i>Bài toán mẫu: hai tụ nối tiếp</h3>${tag('3·4')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div>
<p style="margin-top:0">Hai tụ chưa tích điện, ${m('C_1=3\\ \\mu\\mathrm F')} và ${m('C_2=6\\ \\mu\\mathrm F')}, ghép nối tiếp rồi nối vào nguồn ${m('U=12\\ \\mathrm V')}. Tính điện dung của bộ, điện tích và hiệu điện thế mỗi tụ, năng lượng của bộ.</p>
<ul>
<li>Nối tiếp: ${u('C=\\dfrac{3\\cdot6}{3+6}=2\\ \\mu\\mathrm F')}; ${u('Q_1=Q_2=CU=24\\ \\mu\\mathrm C')}.</li>
<li>${u('U_1=Q/C_1=8\\ \\mathrm V')}, ${u('U_2=Q/C_2=4\\ \\mathrm V')}; kiểm: ${u('U_1+U_2=12\\ \\mathrm V')}, tụ ${m('C')} nhỏ gánh ${m('U')} lớn.</li>
<li>${m('W=\\tfrac12CU^2=\\tfrac12\\cdot2\\cdot10^{-6}\\cdot12^2=1{,}44\\cdot10^{-4}\\ \\mathrm J=144\\ \\mu\\mathrm J')}.</li>
</ul></div>${H.baiMau()}</div>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Tụ điện cấu tạo thế nào? Điện tích của tụ là gì? Dòng một chiều có đi qua tụ không?', 5)}
${cot('<b>2.</b> Định nghĩa điện dung, đơn vị, ước số. Vỏ tụ ghi “1000 µF – 10 V” nghĩa là gì? Quá 10 V thì sao?', 5)}
${cot('<b>3.</b> Điện dung phụ thuộc vào gì? Viết công thức tụ phẳng.', 4)}
${cot('<b>4.</b> Ba dạng công thức năng lượng của tụ. Khi nào dùng dạng nào?', 4)}
${cot('<b>5.</b> Nối tiếp và song song: đại lượng nào chung, điện dung bộ tính thế nào?', 4)}
${cot('<b>6.</b> Tăng U thì C thế nào? Còn nối nguồn hay đã ngắt nguồn, đại lượng nào giữ nguyên?', 4)}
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
${thuThach([['★', `Tụ ${uF(20)} nối vào nguồn ${V(10)}. Tính điện tích và năng lượng của tụ.`, 0]])}${'<div class="lg"></div>'.repeat(2)}
<div class="fig-side" style="grid-template-columns:1fr 42mm"><div>${thuThach([
    ['★★', `Tụ ${uF(2)} và tụ ${uF(4)}, mỗi tụ chịu tối đa ${V(50)}, ghép nối tiếp. Bộ chịu được hiệu điện thế tối đa bao nhiêu vôn?`, 3],
  ])}</div>${H.thuThach()}</div>
${thuThach([['★★★', 'Tụ phẳng nạp xong rồi ngắt nguồn, kéo hai bản ra xa gấp đôi. Năng lượng của tụ tăng hay giảm? Phần chênh lệch đến từ đâu?', 0]])}${'<div class="lg"></div>'.repeat(3)}
<h3><i>3</i>Mô phỏng PhET · video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['capacitor-lab-basics', 'Điện dung của tụ điện', wl('Dự đoán (tăng S thì C?):', 1) + wl('Thấy:', 2)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l11-tudien-01-20261127.mp4', 'Tụ nạp rồi phóng qua LED', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Điện dung C = Q/U và đổi đơn vị ★</h3>${tag('7·1')}
${vd('Phần I', `Nối hai bản của tụ điện A vào nguồn có hiệu điện thế ${V('9{,}0')}. Khi nạp đầy, tụ A tích điện tích ${uC(63)}. Điện dung của tụ A là`
  + p1([uF('7{,}0'), uF(567), uF('0{,}14'), u('7{,}0\\ \\mathrm{nF}')]), 2)}
${tl('Phần III', `Một tụ điện có ghi “${nw('220 µF – 16 V')}”. Điện tích lớn nhất mà tụ có thể tích được là bao nhiêu milicoulomb (mC)? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(2) + p3())}
<h3><i>2</i>Dạng 2 · Năng lượng của tụ điện ★</h3>${tag('7·2')}
${vd('Phần III', `Một tụ điện có điện dung ${uF(50)} được nạp tới hiệu điện thế ${V(40)}. Năng lượng của tụ bằng bao nhiêu milijun (mJ)?`, 3)}
${tl('Phần I', `Máy khử rung tim dùng một tụ điện ${uF(100)} nạp tới hiệu điện thế ${V(2000)}. Năng lượng của tụ là`
  + p1([u('0{,}20\\ \\mathrm J'), u('100\\ \\mathrm J'), u('200\\ \\mathrm J'), u('400\\ \\mathrm J')]), lines(2) + chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Tụ phẳng: điện dung theo cấu tạo ★★</h3>${tag('8·1')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 36mm"><div>Một tụ phẳng gồm hai bản kim loại hình vuông cạnh ${nw('30 cm')}, đặt đối diện nhau, cách nhau ${nw('2,0 mm')}. Khoảng giữa hai bản được lấp đầy bằng một tấm điện môi có ${m('\\varepsilon=4')}; ${kk}. Điện dung của tụ bằng bao nhiêu picôfara (pF)? <i>(Kết quả làm tròn đến hàng đơn vị.)</i></div>${H.tuVuong('30 cm', '2 mm', '')}</div>`, 4)}
${tl('Phần III', `Một tụ phẳng không khí gồm hai bản hình vuông cạnh ${nw('10 cm')}, cách nhau ${nw('0,50 mm')}; ${kk}. Điện dung của tụ bằng bao nhiêu picôfara (pF)? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, lines(2) + p3())}
<h3><i>4</i>Dạng 4 · Ghép tụ hỗn hợp ★★</h3>${tag('8·2')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Ba tụ điện chưa tích điện, ${m('C_1=5{,}0\\ \\mu\\mathrm F')}, ${m('C_2=20\\ \\mu\\mathrm F')}, ${m('C_3=6{,}0\\ \\mu\\mathrm F')}, ghép như hình: ${C1} nối tiếp ${C2}, nhánh đó song song với ${C3}. Nối hai đầu bộ vào nguồn ${V(60)}. Điện tích của tụ ${C1} bằng bao nhiêu microcoulomb (µC)?</div>${H.honHop('')}</div>`, 5)}
${tl('Phần I', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Ba tụ chưa tích điện: ${m('C_1=3\\ \\mu\\mathrm F')} nối tiếp ${m('C_2=6\\ \\mu\\mathrm F')}, nhánh đó song song với ${m('C_3=4\\ \\mu\\mathrm F')}. Nối hai đầu bộ vào nguồn ${V(30)}. Hiệu điện thế giữa hai bản tụ ${C1} là</div>${H.honHop('', ['3 µF', '6 µF', '4 µF'], '30 V')}</div>`
  + p1([V(10), V(15), V(20), V(30)]), lines(2) + chon())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Ngắt nguồn, kéo hai bản ra xa: năng lượng và công ★★★</h3>${tag('9·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 38mm"><div>Một tụ điện phẳng không khí có điện dung ${u('C_0=40\\ \\mathrm{nF}')} được nạp tới hiệu điện thế ${V(150)} rồi ngắt khỏi nguồn. Sau đó kéo hai bản ra xa nhau cho tới khi khoảng cách giữa hai bản tăng gấp ba.</div>${H.keoBan('')}</div>`
  + p2([`Điện tích của tụ giữ nguyên, bằng ${uC('6{,}0')}.`,
        `Hiệu điện thế giữa hai bản sau khi kéo là ${V(50)}.`,
        `Năng lượng của tụ sau khi kéo là ${u('1{,}35\\ \\mathrm{mJ}')}.`,
        `Công cần thực hiện để kéo hai bản ra xa là ${u('0{,}45\\ \\mathrm{mJ}')}.`]), 4)}
${tl('Phần III', `Một tụ phẳng không khí có điện dung ${u('20\\ \\mathrm{nF}')} được nạp tới ${V(100)} rồi ngắt khỏi nguồn. Kéo hai bản ra xa cho tới khi khoảng cách giữa hai bản tăng gấp đôi. Công cần thực hiện bằng bao nhiêu microjun (µJ)?`, lines(3) + p3())}
<h3><i>6</i>Bài tổng hợp: hai tụ ghép</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1, 2, 4', `Hai tụ chưa tích điện ${m('C_1=2\\ \\mu\\mathrm F')} và ${m('C_2=8\\ \\mu\\mathrm F')}, mỗi tụ chịu hiệu điện thế tối đa ${V(50)}.`
  + p2([`Ghép song song, điện dung của bộ là ${uF(10)}.`,
        `Ghép nối tiếp rồi nối vào nguồn ${V(50)}, hiệu điện thế trên tụ ${C1} là ${V(10)}.`,
        `Ghép nối tiếp rồi nối vào nguồn ${V(50)}, năng lượng của bộ là ${u('2{,}0\\ \\mathrm{mJ}')}.`,
        `Ghép nối tiếp, bộ chịu được hiệu điện thế tối đa ${V(100)}.`]), lines(4))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 3,52 &nbsp;|&nbsp; D2: C &nbsp;|&nbsp; D3: 177 &nbsp;|&nbsp; D4: C &nbsp;|&nbsp; D5: 100 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
