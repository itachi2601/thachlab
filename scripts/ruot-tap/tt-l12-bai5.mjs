// Bố cục TÓM TẮT ruột tập VL12 · Bài 5 Thuyết động học phân tử chất khí (lesson 6) — theo mẫu bài 17 VL12 (bai14-tomtat.mjs), brief BRIEF-tom-tat.md (18/12/2026).
// Nguồn: content/lesson-samples/l12-thuyet-dong-hoc-phan-tu/theory.src.html (bản khớp SGK 17/12: mục, số liệu, tl-quiz 1–7, bẫy, Trả bài, bài toán mẫu túi khí,
// thử thách, PhET gas-properties + diffusion) + scripts/data/bai-tap-mau/6.json (5 dạng). Hình dùng lại hinh-l12-bai5.mjs (không vẽ hình mới).
// Dựng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l12-bai5.mjs → out/ruot-tap-vl12-bai5-tomtat.pdf
// Đáp số tính bằng Python 18/12/2026 (N_A = 6,02·10²³, 22,4 lít/mol ở đktc):
//   Tự làm: D1 Đ S S Đ · D2 n = 20 mol, N = 1,204·10²⁵ → 1,20 · D3 n = 0,5 mol, m(N₂) = 14 g · D4 V = 8 cm³, m = 21,6 g, n = 0,8 mol, N = 4,816·10²³ → 4,82
//   · D5 V₁ = 3,72·10⁻²⁵ m³, d = 7,19·10⁻⁹ m, d/D = 23,98 → 24 · tổng hợp n = 10 mol, N = 6,02·10²⁴, m(He) = 40 g → Đ S Đ S.
//   Ví dụ (không in đáp án): D1 Đ Đ S S · D2 B (3,01·10²⁴) · D3 Đ S Đ Đ (0,25 mol, 1,0 g, 5,6 lít, 0,5 g H₂) · D4 1,12·10²¹ → 1,12 · D5 d/D = 11,1 → 11.
//   Thử thách: ★ 3,01·10²³ · ★★★ 1 cm³ → 4,46·10⁻⁵ mol → 2,7·10¹⁹ phân tử. Bài toán mẫu túi khí: 3 mol, 1,806·10²⁴, 67,2 lít, 132 g.
import { hinhL12b5 as H } from './hinh-l12-bai5.mjs';

export const traTT = 'Brown 1·1 · thuyết 1·2 · ống khói 2·1 · khí lí tưởng 2·2 · mol 2·3 · bẫy 3·1 · túi khí 3·2 · dạng 1–2 → 7·1 · dạng 3–4 → 8·1 · dạng 5 → 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag, btvn, sub, off } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, lines, wl } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s) => nw(m(s));
  const ch = (s) => m(`\\mathrm{${s}}`);
  const N2 = ch('N_2'), O2 = ch('O_2'), CO2 = ch('CO_2'), H2 = ch('H_2'), NH3 = ch('NH_3');
  const NA = u('N_A=6{,}02\\cdot10^{23}\\ \\mathrm{mol^{-1}}');
  const gmol = (s) => u(`M=${s}\\ \\mathrm{g/mol}`);
  const P = (n) => n + off;
  // Kiểm tra nhanh: chép tl-quiz 1–7 của theory.src.html (giữ thứ tự, đặt sau mục tương ứng như trên web); không in đáp án
  const ktn = ktnTu({
    1: { de: 'Về thí nghiệm hạt khói trên, phát biểu nào sau đây <b>sai</b>?', ops: ['Mỗi hạt khói nhảy hỗn loạn, gấp khúc, không dừng.', 'Phân tử khí chuyển động hỗn loạn, không ngừng.', 'Hạt bị phân tử va đập không cân bằng từ mọi phía.', 'Đường gấp khúc của hạt chính là đường đi của phân tử.'], doc: true },
    2: { de: 'Điều nào đúng khi nói về lực tương tác giữa các phân tử khí?', ops: ['Giữa các phân tử khí không có lực nào.', 'Có cả lực hút và lực đẩy, nhưng rất yếu vì khoảng cách lớn.', 'Chỉ có lực hút rất mạnh, hơn cả thể rắn.', 'Lực đẩy mạnh đến mức phân tử không lại gần nhau.'], doc: true },
    3: { de: `Ở đktc, 44,8&nbsp;lít khí ${CO2} chứa bao nhiêu phân tử?`, ops: [`${u('1{,}204\\cdot10^{24}')} phân tử.`, `${u('6{,}02\\cdot10^{23}')} phân tử.`, '2 phân tử.', `${u('2{,}70\\cdot10^{25}')} phân tử.`] },
    4: { de: 'Ống thuỷ tinh kín ở thí nghiệm ống khói trắng không có gió; vòng khói hiện ra sau cỡ 3 phút dù phân tử bay vài trăm m/s. Vì sao chậm vậy?', ops: ['Vì tốc độ vài trăm m/s là sai, từng phân tử bay rất chậm.', 'Vì phân tử bị va đập liên tục, đường đi gấp khúc; cả đám chỉ lan cỡ 0,1 cm/s.', 'Vì mắt người cần vài phút mới nhìn ra vòng khói.', 'Vì phân tử khí chỉ di chuyển khi có gió thổi.'], doc: true },
    5: { de: 'Câu nào mô tả đúng mô hình khí lí tưởng?', ops: ['Phân tử thật sự không có kích thước, không có lực tương tác.', 'Phân tử hút nhau rất mạnh nên dính thành cụm.', 'Phân tử là chất điểm, chỉ tương tác khi va chạm (đàn hồi); giữa hai va chạm đi thẳng đều.', 'Giữa hai va chạm, phân tử đi theo đường cong vì hút nhau.'], doc: true },
    6: { de: `Bình A chứa 1&nbsp;mol ${N2}, bình B chứa 1&nbsp;mol ${CO2}, cùng ở đktc. Kết luận nào đúng?`, ops: ['Hai bình cùng thể tích, khối lượng khí khác nhau.', 'Hai bình cùng thể tích và cùng khối lượng.', `Bình ${CO2} thể tích lớn hơn vì phân tử nặng hơn.`, 'Hai bình cùng khối lượng, thể tích khác nhau.'], doc: true },
    7: { de: `Một bình chứa 2&nbsp;mol khí helium (He, ${gmol('4')}) ở đktc. Khối lượng và thể tích lượng khí đó là`, ops: ['8&nbsp;g và 2&nbsp;lít.', '4&nbsp;g và 44,8&nbsp;lít.', '8&nbsp;g và 22,4&nbsp;lít.', '8&nbsp;g và 44,8&nbsp;lít.'] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, chuyển động Brown, ba nội dung của thuyết -->
<section class="page">
${head('BÀI 8 · MÔ HÌNH ĐỘNG HỌC PHÂN TỬ CHẤT KHÍ', sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu được <b>chuyển động Brown</b> và ba nội dung của <b>thuyết động học phân tử chất khí</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Nêu được bốn giả thiết của <b>mô hình khí lí tưởng</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính số mol, số phân tử, khối lượng, thể tích khí ở đktc</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card">
<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>
<p style="margin:0 0 1mm">Hộp kính đậy kín chứa khói hương, không có gió. Rọi chùm sáng ngang qua, nhìn bằng kính lúp: mỗi hạt khói hiện thành một chấm sáng. Các chấm sáng sẽ chuyển động thế nào?</p>
<div class="opt"><span class="b">A</span><span>Đứng yên, lơ lửng một chỗ</span></div>
<div class="opt"><span class="b">B</span><span>Rơi chậm, thẳng xuống đáy hộp</span></div>
<div class="opt"><span class="b">C</span><span>Nhảy hỗn loạn theo đường gấp khúc</span></div>
<div class="opt"><span class="b">D</span><span>Cùng trôi đều về một phía</span></div>
</div>${H.hopKhoi()}</div>
<div class="ln"><b>Dự đoán:</b></div>
</div>
<h3><i>3</i>Chuyển động Brown: hạt khói trong hộp kín</h3>${tag('1·1')}
<div class="tt-ly">
<div class="chot"><div class="nhan">Chuyển động Brown</div>Hạt nhỏ lơ lửng trong chất khí hoặc chất lỏng (hạt khói, hạt phấn hoa) chuyển động <b>hỗn loạn, không ngừng</b>, vì bị phân tử va đập <b>không cân bằng</b> từ mọi phía.</div>
</div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> Brown (1827) soi hạt phấn hoa trong nước; trong không khí dùng hạt khói. Đậy kín hộp, chờ 30 s, rọi đèn ngang, theo dõi vài chấm sáng; làm lại khi hộp ấm hơn.</li>
<li><b>Thấy:</b> mỗi chấm sáng đi theo đường gấp khúc, không dừng; hai chấm cạnh nhau đi khác kiểu; hộp ấm hơn thì chấm sáng nhảy mạnh hơn.</li>
<li><b>Rút ra:</b> phân tử khí chuyển động hỗn loạn, không ngừng, va đập hạt khói từ mọi phía; hai phía không bao giờ cân bằng nên hạt bị đẩy lệch liên tục.</li>
<li><b>Giới hạn:</b> không thấy phân tử; đường gấp khúc là của <b>hạt khói</b>, không phải của phân tử (bằng chứng gián tiếp).</li>
</ul></div>${H.vaDap()}</div>
${ktn([1])}
<h3><i>4</i>Ba nội dung của thuyết: Nhỏ – Loạn – Đập</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li><b>Nhỏ:</b> chất khí gồm rất nhiều phân tử, mỗi phân tử rất nhỏ so với khoảng cách giữa chúng. Vì vậy lực tương tác (cả hút lẫn đẩy) rất yếu, yếu hơn hẳn ở thể lỏng và thể rắn.</li>
<li><b>Loạn:</b> phân tử chuyển động hỗn loạn, không ngừng; nhiệt độ càng cao thì chuyển động càng nhanh.</li>
<li><b>Đập:</b> phân tử va vào thành bình, mỗi va chạm đẩy thành một lực; vô số cú đẩy tạo nên <b>áp suất khí</b>.</li>
</ul></div>${H.baNoiDung()}</div>
<div class="fx"><div class="ten">Tốc độ trung bình của phân tử</div><div class="fxl">${m('\\bar v=\\dfrac{v_1+v_2+\\dots+v_N}{N}')}</div>
<ul class="dn"><li><span class="ky">${m('v_1,\\dots,v_N')}</span><span>tốc độ từng phân tử, đổi sau mỗi va chạm</span></li><li><span class="ky">${m('N')}</span><span>số phân tử (rất lớn): tốc độ chỉ có nghĩa thống kê</span></li></ul></div>
<div class="tt-ly"><ul>
<li>Ở đktc (0&nbsp;°C, 1&nbsp;atm), ${m('\\bar v')} cỡ vài trăm m/s; phân tử ${N2} ở 0&nbsp;°C khoảng 455&nbsp;m/s.</li>
<li>Bóng bay buộc kín nhúng nước nóng thì căng, nhúng nước đá thì xẹp: nóng hơn thì phân tử nhanh hơn, đập vào vỏ mạnh hơn.</li>
<li>Áp suất khí càng lớn khi mỗi giây càng nhiều phân tử va vào thành và mỗi va chạm càng mạnh.</li>
</ul></div>
${ktn([2])}
${foot(1)}</section>

<!-- TRANG 2: ống khói trắng (mở rộng), mô hình khí lí tưởng, lượng chất và mol -->
<section class="page">
${head('PHÂN TỬ NHANH, KHÍ LAN CHẬM · KHÍ LÍ TƯỞNG · MOL')}
<h3><i>1</i>Ống khói trắng: khí tự lan nhanh cỡ nào? <span class="hint">(mở rộng)</span></h3>${tag('2·1')}
<div class="tt-ly"><ul>
<li><b>Làm:</b> ống thuỷ tinh dài 40&nbsp;cm nằm ngang; tẩm bông đầu A bằng amoniac ${NH3}, đầu B bằng axit clohiđric HCl, bịt kín, bấm đồng hồ. Hai khí gặp nhau tạo vòng khói trắng ${ch('NH_4Cl')}.</li>
<li><b>Thấy:</b> vòng khói hiện sau cỡ 3 phút, luôn gần đầu HCl hơn.</li>
</ul></div>
<div class="fig-side" style="grid-template-columns:1fr 46mm"><table class="gon"><tr><th>Lần đo (số minh hoạ)</th><th>1</th><th>2</th><th>3</th></tr>
<tr><td>Vòng khói cách đầu ${NH3}: ${m('x')} (cm)</td><td>23,5</td><td>24,0</td><td>24,2</td></tr>
<tr><td>Thời gian ${m('t')} (s)</td><td>180</td><td>177</td><td>188</td></tr></table>${H.ongKhoi()}</div>
<div class="tt-ly"><ul>
<li><b>Rút ra:</b> không có gió, hai khí vẫn tự đi vào nhau (khuếch tán). Tốc độ lan chỉ cỡ ${m('24/180\\approx0{,}13')} cm/s, chậm hơn tốc độ một phân tử (455&nbsp;m/s) cỡ ba trăm nghìn lần, vì phân tử va chạm liên tục, đường đi gấp khúc.</li>
<li>Cùng nhiệt độ, phân tử nặng hơn chuyển động chậm hơn: HCl (${gmol('36{,}5')}) chậm hơn ${NH3} (${gmol('17')}) nên vòng khói gần đầu HCl.</li>
<li><b>Sai số:</b> ba lần đo lệch nhau gần 1&nbsp;cm do mắt xác định lúc vòng khói hiện (cỡ ±5 s), khí ngoài lọt vào lúc tẩm bông, nhiệt độ phòng thay đổi giữa các lần đo.</li>
</ul></div>
<h3><i>2</i>Mô hình khí lí tưởng: Chấm – Không lực – Thẳng – Nảy</h3>${tag('2·2')}
<div class="tt-ly">
<div class="chot"><div class="nhan">Khí lí tưởng</div><b>Chấm:</b> mỗi phân tử là một chất điểm. <b>Không lực:</b> bỏ qua lực tương tác khi chưa va chạm. <b>Thẳng:</b> giữa hai va chạm, phân tử chuyển động thẳng đều. <b>Nảy:</b> va chạm hoàn toàn đàn hồi với nhau và với thành bình.</div>
</div>
<div class="tt-ly"><ul>
<li>Khí thực ở nhiệt độ, áp suất bình thường gần đúng như khí lí tưởng.</li>
<li>Nén mạnh hay làm lạnh sâu thì phân tử ở gần nhau: kích thước và lực hút không còn nhỏ so với khoảng cách, mô hình sai rõ; khí thực khi đó có thể hoá lỏng, khí lí tưởng thì không.</li>
</ul></div>
<h3><i>3</i>Lượng chất, mol và số Avogadro <span class="hint">(ôn Hoá học 10)</span></h3>${tag('2·3')}
<div class="tt-ly"><ul>
<li>Lượng chất đo bằng số phân tử, đơn vị <b>mol</b>: 1&nbsp;mol chứa ${NA} phân tử (số Avogadro).</li>
<li><b>Khối lượng mol</b> ${m('M')}: khối lượng của 1&nbsp;mol chất (g/mol), mỗi chất một khác.</li>
<li><b>Thể tích mol</b> ở đktc (0&nbsp;°C, 1&nbsp;atm): mọi chất khí đều là 22,4&nbsp;lít ${m('=0{,}0224\\ \\mathrm{m^3}')}.</li>
</ul></div>
<div class="fx"><div class="ten">Lượng chất (số mol)</div><div class="fxl">${m('n=\\dfrac{N}{N_A}=\\dfrac{m}{M}\\qquad n=\\dfrac{V}{22{,}4}')} &nbsp;<span class="hint">(khí ở đktc)</span></div>
<ul class="dn"><li><span class="ky">${m('n')}</span><span>lượng chất (mol)</span></li><li><span class="ky">${m('N')}</span><span>số phân tử trong mẫu (không đơn vị)</span></li><li><span class="ky">${m('m,\\ M')}</span><span>khối lượng mẫu (g); khối lượng mol (g/mol)</span></li><li><span class="ky">${m('V')}</span><span>thể tích khí ở đktc (lít)</span></li></ul></div>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: ba cái bẫy, bài toán mẫu túi khí -->
<section class="page">
<h3><i>4</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Phân tử bay vài trăm m/s thì khí phải lan tức thì”.</b> Lẫn tốc độ một phân tử với tốc độ lan của cả đám: phân tử va chạm liên tục, đường đi gấp khúc, cả đám chỉ lan cỡ 0,1 cm/s trong ống kín. Mùi lan nhanh trong phòng là nhờ luồng không khí mang đi.</span></div>
<div class="trap"><span><b>“Khí lí tưởng: phân tử không có kích thước, không có lực”.</b> Mô hình <b>bỏ qua</b> hai thứ đó vì chúng không đáng kể khi khí loãng; phân tử thật vẫn có cả hai.</span></div>
<div class="trap"><span><b>“1&nbsp;mol khí nào cũng nặng 22,4 g”.</b> 22,4 là <b>lít</b> (thể tích mol ở đktc, như nhau cho mọi khí); khối lượng mol mỗi khí một khác: ${N2} 28, ${O2} 32, ${CO2} 44 g/mol.</span></div></div>
${ktn([4, 5, 6])}
<h3><i>5</i>Bài toán mẫu: túi khí an toàn trên ô tô</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 34mm"><div>
<p style="margin:0 0 .6mm">Túi khí phồng lên bằng khí ${N2}. Coi túi ở đktc chứa 84&nbsp;g ${N2}, ${gmol('28')}; ${NA}. Tìm số mol, số phân tử, thể tích túi; túi thứ hai cùng thể tích, cùng điều kiện chứa ${CO2} (${gmol('44')}) thì khối lượng khí bao nhiêu?</p>
<div class="vd"><b>Lời giải:</b> ${nw(m('n=\\dfrac{m}{M}=\\dfrac{84}{28}=3')+' mol')}; ${u('N=nN_A=3\\cdot6{,}02\\cdot10^{23}\\approx1{,}806\\cdot10^{24}')}; ${u('V=n\\cdot22{,}4=67{,}2')} lít. Cùng ${nw(m('V')+',')} cùng điều kiện nên cùng ${nw(m('n=3')+' mol')}: ${u('m\'=nM\'=3\\cdot44=132')} g. Khác vì khối lượng mol khác.<br><b>Kiểm:</b> ${nw(m('3\\cdot28=84')+' g')} và ${nw(m('67{,}2:22{,}4=3')+' mol')} khớp đề.</div>
</div>${H.tuiKhi()}</div>
<div class="tt-ly"><ul><li>Bí ở bước nào thì xem Dạng 2 ${nw('(' + m('m\\to n\\to N')+',')} Tập 7·2) và Dạng 3 ${nw('(' + m('N\\to n\\to m,\\ V')+',')} Tập 8·1).</li><li><b>Các bước:</b> ${m('m\\to n=m/M')} (${m('m')} tính bằng g) ${m('\\to N=nN_A')} ${nw(m('\\to V=n\\cdot22{,}4')+' lít')}.</li></ul></div>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Chuyển động Brown là gì? Nó chứng tỏ điều gì?', 4)}
${cot('<b>2.</b> Ba nội dung của thuyết động học phân tử chất khí?', 5)}
${cot('<b>3.</b> Vì sao lực tương tác giữa các phân tử khí rất yếu?', 3)}
${cot('<b>4.</b> Áp suất khí lên thành bình sinh ra từ đâu? Nóng lên thì sao?', 4)}
${cot('<b>5.</b> Mô hình khí lí tưởng gồm những gì? Khi nào dùng được?', 5)}
${cot(`<b>6.</b> Mol là gì? Viết hệ thức tính ${m('n')} theo ${m('N')}, ${m('m')} và ${m('V')} ở đktc.`, 4)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, PhET -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
${thuThach([
    ['★', `Bình chứa 0,5&nbsp;mol khí; ${NA}. Bình có bao nhiêu phân tử?`, 2],
    ['★★', `Ống khói trắng (Tập ${P(2)}·1) dùng HBr (${gmol('81')}) thay HCl: vòng khói gần đầu HBr hơn hay xa hơn lúc dùng HCl? Vì sao?`, 3],
    ['★★★', `${u('1\\ \\mathrm{cm^3}')} khí ở đktc chứa bao nhiêu phân tử? Vì sao hạt khói nhỏ nhảy hỗn loạn dữ dội?`, 5]])}
<h3><i>3</i>Mô phỏng PhET</h3>
${phet([['gas-properties', 'Tính chất chất khí: màn hình Khí lý tưởng, bơm khoảng 50 hạt, tích Máy đếm số va chạm', wl('Dự đoán: áp kế chỉ số từ đâu?', 1) + wl('Thấy khi bơm thêm hạt:', 2)],
    ['diffusion', 'Khuếch tán: hai loại hạt khối lượng 28 và 4, bấm Bỏ vách ngăn', wl('Dự đoán: loại nào lan nhanh hơn?', 1) + wl('Thấy, khi đổi nhiệt độ ban đầu:', 2)]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (B3–B11, E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Đối chiếu phát biểu với thuyết ★</h3>${tag('7·1')}
${vd('Phần II', 'Một hộp kín đựng khói hương. Rọi chùm sáng ngang qua hộp, quan sát bằng kính lúp thấy mỗi hạt khói là một chấm sáng đi theo đường gấp khúc, không dừng lại.'
  + p2(['Hạt khói bị phân tử khí va đập từ mọi phía, hai phía không cân bằng nên hạt bị đẩy lệch liên tục.',
        'Chuyển động của hạt khói chứng tỏ các phân tử khí chuyển động hỗn loạn, không ngừng.',
        'Áp suất của khí lên thành hộp là do trọng lượng của khí đè xuống đáy hộp.',
        'Nhiệt độ khí càng cao thì các phân tử khí chuyển động càng chậm.']), 4)}
${tl('Phần II', 'Xét các phát biểu về mô hình khí lí tưởng.'
  + p2(['Mỗi phân tử khí được coi là một chất điểm.',
        'Khí thực bị nén rất mạnh vẫn có tính chất giống hệt khí lí tưởng.',
        'Khi chưa va chạm, các phân tử khí lí tưởng hút nhau mạnh.',
        'Va chạm của phân tử với thành bình là va chạm hoàn toàn đàn hồi.']), lines(2))}
<h3><i>2</i>Dạng 2 · Từ khối lượng khí tính số mol, số phân tử ★</h3>${tag('7·2')}
${vd('Phần I', `Một bình kín chứa ${u('0{,}16\\ \\mathrm{kg}')} khí oxygen ${O2}, ${gmol('32')}. Lấy ${NA}. Số phân tử oxygen trong bình là`
  + p1([`${u('3{,}01\\cdot10^{21}')}.`, `${u('3{,}01\\cdot10^{24}')}.`, '5.', `${u('9{,}63\\cdot10^{25}')}.`]), 0)}
${tl('Phần III', `Một bình chứa ${u('0{,}56\\ \\mathrm{kg}')} khí nitrogen ${N2}, ${gmol('28')}. Lấy ${NA}. Số phân tử ${N2} trong bình là ${m('x\\cdot10^{25}')}. Tìm ${m('x')} <i>(làm tròn kết quả đến chữ số hàng phần trăm)</i>.`, lines(3) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Từ số phân tử tính khối lượng, thể tích ở đktc ★★</h3>${tag('8·1')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần II', `Bình 1 chứa ${u('1{,}505\\cdot10^{23}')} nguyên tử helium (He, ${gmol('4')}) ở đktc. Bình 2 cùng thể tích, cùng điều kiện, chứa khí hydrogen ${H2} (${gmol('2')}). Lấy ${NA}.`
  + p2([`Số mol helium trong bình 1 là ${nw('0,25&nbsp;mol')}.`,
        'Khối lượng helium trong bình 1 là 4&nbsp;g.',
        'Thể tích mỗi bình là 5,6&nbsp;lít.',
        'Khối lượng hydrogen trong bình 2 là 0,5&nbsp;g.']), 5)}${H.haiBinhD3()}</div>
${tl('Phần III', `Bình 1 chứa ${u('3{,}01\\cdot10^{23}')} phân tử ${O2} ở đktc. Bình 2 cùng thể tích, cùng điều kiện, chứa khí ${N2} (${gmol('28')}). Lấy ${NA}. Khối lượng ${N2} trong bình 2 là bao nhiêu gam?`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Chuỗi nhiều khâu: thể tích, khối lượng, số mol, số phân tử ★★★</h3>${tag('8·2')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần III', `Một giọt nước hình cầu đường kính ${u('4{,}0\\ \\mathrm{mm}')}. Nước có khối lượng riêng ${u('\\rho=1{,}0\\ \\mathrm{g/cm^3}')}, ${gmol('18')}; ${NA}; thể tích hình cầu ${u('V=\\dfrac{\\pi d^3}{6}')}. Số phân tử nước trong giọt là ${m('x\\cdot10^{21}')}. Tìm ${m('x')} <i>(làm tròn kết quả đến chữ số hàng phần trăm)</i>.`, 6)}${H.giotD4()}</div>
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
${tl('Phần III', `Một khối nhôm hình lập phương cạnh ${u('2{,}0\\ \\mathrm{cm}')}. Nhôm có khối lượng riêng ${u('\\rho=2{,}7\\ \\mathrm{g/cm^3}')}, ${gmol('27')}; ${NA}. Số nguyên tử nhôm trong khối là ${m('x\\cdot10^{23}')}. Tìm ${m('x')} <i>(làm tròn kết quả đến chữ số hàng phần trăm)</i>.`, lines(4) + p3())}
<h3><i>5</i>Dạng 5 · Khoảng cách giữa các phân tử khí so với kích thước phân tử ★★★</h3>${tag('9·1')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần III', `Khí nitrogen ở đktc có thể tích mol 22,4&nbsp;lít; ${NA}. Coi mỗi phân tử nằm ở tâm một hình lập phương nhỏ cạnh ${m('d')}; các hình xếp khít, lấp đầy thể tích khí. Đường kính phân tử ${N2} cỡ ${u('D=3{,}0\\cdot10^{-10}\\ \\mathrm{m}')}. Khoảng cách ${m('d')} giữa hai phân tử kề nhau gấp bao nhiêu lần ${m('D')}? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, 6)}${H.lapPhuongD5()}</div>
${tl('Phần III', `Khí nitrogen ở 0&nbsp;°C nhưng áp suất chỉ 0,10&nbsp;atm có thể tích mol 224&nbsp;lít; ${NA}; đường kính phân tử ${u('D=3{,}0\\cdot10^{-10}\\ \\mathrm{m}')}. Coi mỗi phân tử ở tâm một hình lập phương cạnh ${m('d')} xếp khít. Khoảng cách ${m('d')} gấp bao nhiêu lần ${m('D')}? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, lines(4) + p3())}
<h3><i>6</i>Bài tổng hợp: bình oxygen y tế</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–3', `Một bình chứa ${u('0{,}32\\ \\mathrm{kg}')} khí oxygen ${O2} (${gmol('32')}) ở đktc. Lấy ${NA}.`
  + p2(['Lượng khí trong bình là 10&nbsp;mol.',
        `Số phân tử ${O2} trong bình là ${u('6{,}02\\cdot10^{23}')}.`,
        `Một bình cùng thể tích, cùng điều kiện chứa helium ${nw('('+gmol('4')+')')} thì khối lượng helium là 40&nbsp;g.`,
        'Áp suất khí lên thành bình là do trọng lượng của khí đè lên đáy bình.']), lines(4))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: a) Đúng · b) Sai · c) Sai · d) Đúng &nbsp;|&nbsp; D2: 1,20 &nbsp;|&nbsp; D3: 14 &nbsp;|&nbsp; D4: 4,82 &nbsp;|&nbsp; D5: 24 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
