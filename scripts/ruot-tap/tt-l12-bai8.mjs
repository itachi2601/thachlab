// Bố cục TÓM TẮT ruột tập VL12 · Bài 8 (SGK KNTT Bài 12) · Áp suất khí theo mô hình động học phân tử · Động năng phân tử (lesson 9)
// — theo mẫu bai14-tomtat.mjs (bài 17 VL12), brief BRIEF-tom-tat.md (18/12/2026); thống nhất cách trình bày với tt-l12-bai5/6.
// Nguồn: content/lesson-samples/l12-ap-suat-dong-nang/theory.src.html (mục 1–5, tl-quiz 1–7, hai bẫy, bài toán mẫu bình N₂, thử thách, PhET gas-properties)
// + scripts/data/bai-tap-mau/9.json (5 dạng). Hình dùng lại hinh-l12-bai8.mjs (không vẽ hình mới).
// Đáp số tính bằng Python 18/12/2026 (k = 1,38·10⁻²³ J/K, N_A = 6,02·10²³ mol⁻¹, R = 8,31 J/(mol·K)):
//   Tự làm: D1 Ē = 8,28·10⁻²¹ J → 8,28 · D2 √(560/280) = 1,41 → B · D3 p = 1,2·600²/3 = 1,44·10⁵ Pa → 1,44
//   · D4 m = 4,65·10⁻²⁶ kg Đ, Ē(N₂) = Ē(H₂) → S, v = 517 m/s Đ, √14 = 3,74 ≠ 14 → S · D5 T = 9,0·10⁴/(2,0·10²⁵·k) = 326,1 → 326
//   · tổng hợp μ = 3,01·10²⁵ (a sai: 10²²), Ē = 6,21·10⁻²¹ J Đ, p = 1,25·10⁵ Pa Đ, 600/300 = 2 nên v tăng √2 (d sai) → S Đ Đ S.
//   Ví dụ (không in đáp án): D1 6,62·10⁻²¹ J (C) · D2 Đ S Đ S (1,4; √1,4 = 1,18; 147/27 = 5,44) · D3 1,08·10⁵ Pa · D4 467 m/s · D5 μ/2, 390 K → 6,46·10⁴ Pa → 64,6 kPa → 65.
//   Thử thách: ★ 5,65·10⁻²¹ J; 6,21·10⁻²¹ J; 1,10 lần. Bài toán mẫu: μ = 4,0·10²⁵ m⁻³, Ē = 6,2·10⁻²¹ J, v = 517 m/s, p = 1,66·10⁵ Pa, tăng 1,2 lần.
import { hinhL12b8 as H } from './hinh-l12-bai8.mjs';

export const traTT = 'mô hình 1·1 · một phân tử 1·2 · N phân tử 2·1 · động năng – nhiệt độ 2·2 · bình kín 3·1 · bẫy 3·2 · bài toán mẫu 3·3 · dạng 1–2 → 7·1 · dạng 3–4 → 8·1 · dạng 5 → 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag, off } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const P = (n) => n + off;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s, d) => nw(m(`${s}\\ \\mathrm{${d}}`));
  const dC = (s) => nw(m(`${s}\\ ^\\circ\\mathrm C`));
  const ch = (s, n) => nw(`${s}${m(`_${n}`)}`);   // công thức hoá học: N₂, H₂, O₂
  const Ed = m('\\overline{E_d}'), v2 = m('\\overline{v^2}'), mu = m('\\mu'), vr = m('v_{rms}');
  const kB = nw(m('k=1{,}38\\cdot10^{-23}\\ \\mathrm{J/K}'));
  const NA = nw(m('N_A=6{,}02\\cdot10^{23}\\ \\mathrm{mol^{-1}}'));
  const RR = nw(m('R=8{,}31\\ \\mathrm{J/(mol{\\cdot}K)}'));
  const KTN = {
    1: { de: 'Trong mô hình khí lí tưởng, điều nào mô tả đúng một phân tử khí?', ops: ['Đứng yên ở đáy bình, đè lên thành.', 'Bay thẳng đều giữa hai va chạm; chạm thành thì bật ra.', 'Bị hút mạnh nên dính chặt vào thành.', 'Rất lớn, chiếm gần hết thể tích bình.'], doc: true },
    2: { de: `Phân tử khối lượng ${m('m')} bay vuông góc vào thành với tốc độ ${m('v')}, va chạm đàn hồi rồi bật ngược. Độ lớn độ biến thiên động lượng là`, ops: [`${m('0')}, vì tốc độ của phân tử không đổi.`, `${m('mv')}.`, `${m('2mv')}.`, `${m('mv/2')}.`] },
    3: { de: `Trong công thức ${m('p=\\tfrac23\\mu\\overline{E_d}')}, đại lượng ${mu} là`, ops: ['khối lượng riêng của khí (kg/m³).', 'mật độ phân tử: số phân tử trong 1 m³.', 'khối lượng một phân tử (kg).', 'số mol khí trong bình.'], doc: true },
    4: { de: 'Về thí nghiệm bình kín ở trên, phát biểu nào <b>sai</b>?', ops: ['Nước càng nóng, áp kế chỉ càng lớn.', `${m('p/T')} gần không đổi nên ${m('p')} tỉ lệ thuận với nhiệt độ tuyệt đối.`, 'Phân tử nhanh hơn, va chạm mạnh hơn và dày hơn.', 'Thí nghiệm đo trực tiếp động năng phân tử.'], doc: true },
    5: { de: `Hai bình kín cùng thể tích, cùng số phân tử, cùng ở ${dC('27')}: bình 1 chứa ${ch('H', 2)}, bình 2 chứa ${ch('O', 2)}. So sánh áp suất hai bình.`, ops: [`Bình ${ch('O', 2)} lớn hơn vì phân tử ${ch('O', 2)} nặng hơn.`, `Bình ${ch('H', 2)} lớn hơn vì phân tử ${ch('H', 2)} nhanh hơn.`, `Hai bình bằng nhau, vì cùng ${m('N')}, ${m('V')}, ${m('T')} nên ${m('m\\overline{v^2}')} như nhau.`, 'Không so sánh được vì hai khí khác khối lượng phân tử.'], doc: true },
    6: { de: `Bình kín ${nw(`${m('2{,}0')} lít`)} chứa ${u('0{,}30', 'mol')} ${ch('N', 2)}. Mật độ phân tử là`, ops: [u('9{,}0\\cdot10^{25}', 'm^{-3}'), u('9{,}0\\cdot10^{22}', 'm^{-3}'), u('6{,}0\\cdot10^{23}', 'm^{-3}'), u('0{,}15', 'm^{-3}')] },
    7: { de: `Cũng bình đó, nung từ ${dC('27')} lên ${dC('327')} (${m('V')} không đổi). Động năng tịnh tiến trung bình`, ops: ['tăng 2 lần, vì nhiệt độ tuyệt đối tăng từ 300&nbsp;K lên 600&nbsp;K.', `tăng 12,1 lần, vì ${m('327:27=12{,}1')}.`, 'không đổi, vì thể tích bình không đổi.', 'tăng 4 lần, vì động năng tỉ lệ với bình phương nhiệt độ.'], doc: true },
  };
  const ktn = ktnTu(KTN);

  return `
<!-- TRANG 1: mục tiêu, dự đoán, mô hình, một phân tử -->
<section class="page">
${head('BÀI 12 · ÁP SUẤT KHÍ · ĐỘNG NĂNG PHÂN TỬ', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Dùng mô hình động học phân tử giải thích vì sao khí gây <b>áp suất</b> lên thành bình</div>
<div style="margin:.3mm 0"><span class="ck"></span>Viết công thức áp suất do <b>một</b> và do <b>N</b> phân tử; nêu tên, đơn vị các kí hiệu</div>
<div style="margin:.3mm 0"><span class="ck"></span>Liên hệ <b>động năng tịnh tiến trung bình</b> của phân tử với <b>nhiệt độ tuyệt đối</b></div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 42mm"><div>
<p style="margin:0 0 1mm">Quả bóng bàn bị giẫm bẹp, nhúng vào nước ${dC('80')} thì vỏ phồng lại. Khi khí trong bóng nóng lên, các phân tử khí đập vào mặt trong vỏ bóng thay đổi thế nào?</p>
<div class="opt"><span class="b">A</span><span>Đập mạnh hơn vì phân tử nóng lên thì nặng thêm</span></div>
<div class="opt"><span class="b">B</span><span>Bay nhanh hơn: mỗi cú đập truyền động lượng lớn hơn, lại đập dày hơn</span></div>
<div class="opt"><span class="b">C</span><span>Không đổi; hơi nước thấm qua vỏ làm số phân tử tăng</span></div>
<div class="opt"><span class="b">D</span><span>Không đổi; vỏ bóng gặp nóng mềm ra và tự phồng lại</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.bongBan('Bóng bẹp nhúng vào nước 80&nbsp;°C: cái gì đẩy vỏ ra?')}</div>
<h3><i>3</i>Mô hình khí lí tưởng nhìn từ thành bình</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li><b>Nhỏ, Loạn:</b> rất nhiều phân tử, kích thước rất nhỏ so với khoảng cách giữa chúng, chuyển động hỗn loạn không ngừng. Bỏ qua lực tương tác khi chưa va chạm: giữa hai va chạm, phân tử bay thẳng đều.</li>
<li><b>Đập, Nảy:</b> chạm thành, phân tử truyền động lượng cho thành rồi bật ngược (va chạm hoàn toàn đàn hồi).</li>
<li><b>Thử:</b> lắc hộp kín đựng gạo; thêm hạt hoặc lắc nhanh hơn thì tiếng đập vào thành dày hơn, mạnh hơn.</li>
</ul></div>${H.hopKhi()}</div>
<div class="chot"><b>Kết luận:</b> vô số va chạm mỗi giây tạo lực đẩy đều lên thành: <b>áp suất khí</b>.</div>
${ktn([1])}
<h3><i>4</i>Một phân tử va chạm vào thành bình</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li>Bình lập phương cạnh ${m('l')}, ${nw(m('V=l^3'))}, ${nw(m('S=l^2'))}. Phân tử khối lượng ${m('m')} bay song song ${m('Ox')} với tốc độ ${m('v')}, đập vuông góc vào thành.</li>
<li>Động lượng trước ${m('+mv')}, sau ${m('-mv')} (bật ngược, tốc độ vẫn ${m('v')}): ${nw(m('|\\Delta p|=2mv'))}.</li>
</ul></div>${H.vaCham()}</div>
<div class="tt-ly"><ul>
<li>Mỗi lượt đi – về giữa hai thành mất ${m('\\Delta t=\\tfrac{2l}{v}')}, nên mỗi giây có ${m('\\tfrac{v}{2l}')} va chạm.</li>
<li>Lực trung bình: ${m('F=2mv\\cdot\\tfrac{v}{2l}=\\tfrac{mv^2}{l}')}; chia cho ${m('S=l^2')} được áp suất do một phân tử.</li>
</ul></div>
<div class="tt-ly"><div class="fx"><div class="ten">Áp suất do một phân tử</div><div class="fxl">${m('p_m=\\dfrac{F}{S}=\\dfrac{mv^2}{l^3}=\\dfrac{m}{V}v^2')}</div>
<div>${m('m')}: khối lượng một phân tử (kg); ${m('v')}: tốc độ (m/s); ${m('V')}: thể tích bình (m³).</div></div></div>
${ktn([2])}
${foot(1)}</section>

<!-- TRANG 2: N phân tử, động năng – nhiệt độ -->
<section class="page">
${head('ÁP SUẤT CỦA KHÍ · ĐỘNG NĂNG VÀ NHIỆT ĐỘ')}
<h3><i>1</i>N phân tử: công thức áp suất của khí</h3>${tag('2·1')}
<div class="tt-ly"><ul>
<li>Chỉ thành phần ${m('v_x')} vuông góc với thành mới gây áp suất lên thành đó. Vì ${m('\\overline{v^2}=\\overline{v_x^2}+\\overline{v_y^2}+\\overline{v_z^2}')} và ba phương bình đẳng nên ${m('\\overline{v_x^2}=\\tfrac13\\overline{v^2}')}.</li>
<li>Dùng trung bình của các bình phương tốc độ: ${m('\\overline{v^2}=\\dfrac{v_1^2+v_2^2+\\dots+v_N^2}{N}')}.</li>
</ul></div>
<div class="tt-ly"><div class="fx"><div class="ten">Áp suất của khí (N phân tử)</div><div class="fxl">${m('p=\\dfrac13\\rho\\,\\overline{v^2}=\\dfrac23\\mu\\,\\overline{E_d}')}</div>
<ul class="dn"><li><span class="ky">${mu}</span><span>mật độ phân tử, ${m('\\mu=N/V')} (m⁻³)</span></li><li><span class="ky">${m('\\rho')}</span><span>khối lượng riêng, ${m('\\rho=\\mu m')} (kg/m³); dạng theo ${m('\\rho')} là mở rộng</span></li><li><span class="ky">${Ed}</span><span>động năng tịnh tiến trung bình, ${m('\\overline{E_d}=\\tfrac12m\\overline{v^2}')} (J)</span></li><li><span class="ky">${v2}</span><span>trung bình bình phương tốc độ (m²/s²)</span></li></ul></div></div>
<div class="tt-ly"><ul>
<li><b>Ví dụ:</b> bình 2,0&nbsp;lít chứa ${m('6{,}02\\cdot10^{22}')} phân tử ${ch('N', 2)}: ${nw(m('\\rho=1{,}4')+' kg/m³')}; với ${nw(m('\\overline{v^2}=2{,}5\\cdot10^5')+' m²/s²')} thì ${nw(m('p\\approx1{,}2\\cdot10^5')+' Pa')}.</li>
</ul></div>
<div class="tt-ly"><ul>
<li><b>Khớp định luật Boyle:</b> nhân hai vế với ${m('V')}: ${m('pV=\\tfrac23N\\overline{E_d}')}. Giữ nguyên ${m('N')} và nhiệt độ ${nw('(' + Ed)} không đổi) thì ${m('pV')} không đổi.</li>
</ul></div>
${ktn([3])}
<h3><i>2</i>Động năng tịnh tiến trung bình và nhiệt độ tuyệt đối</h3>${tag('2·2')}
<div class="tt-ly"><ul>
<li>Phương trình trạng thái: ${m('p=\\dfrac{nRT}{V}=\\dfrac{N}{V}\\cdot\\dfrac{R}{N_A}T=\\mu kT')}. So với ${m('p=\\tfrac23\\mu\\overline{E_d}')}:</li>
</ul>
<div class="fx"><div class="ten">Động năng tịnh tiến trung bình</div><div class="fxl">${m('\\overline{E_d}=\\dfrac{m\\overline{v^2}}{2}=\\dfrac32kT')}</div>
<ul class="dn"><li><span class="ky">${m('k')}</span><span>hằng số Boltzmann, ${m('k=R/N_A=1{,}38\\cdot10^{-23}')} J/K</span></li><li><span class="ky">${m('T')}</span><span>nhiệt độ tuyệt đối (K)</span></li></ul></div>
</div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Ví dụ:</b> khí trong bóng ở ${dC('80')} (${nw(m('T=353')+' K')}): ${nw(m('\\overline{E_d}=\\tfrac32\\cdot1{,}38\\cdot10^{-23}\\cdot353\\approx7{,}3\\cdot10^{-21}')+' J')}.</li>
<li>Hệ số ${m('\\tfrac32')}: ba phương tịnh tiến, mỗi phương góp ${m('\\tfrac12kT')} (mở rộng).</li>
<li>${Ed} chỉ phụ thuộc ${m('T')}: mọi khí ở cùng nhiệt độ có cùng ${Ed}. Nhiệt độ tuyệt đối là số đo động năng trung bình của phân tử.</li>
</ul></div>${H.phanBo()}</div>
<div class="chot"><b>Tốc độ căn quân phương (mở rộng):</b> ${m('v_{rms}=\\sqrt{\\overline{v^2}}=\\sqrt{\\dfrac{3kT}{m}}')}. Cùng ${m('T')}, khí nhẹ hơn bay nhanh hơn; nhiệt độ cao hơn, phân tử chạy nhanh hơn.</div>
<div class="tt-ly"><ul><li><b>Ví dụ:</b> ở 300&nbsp;K, phân tử helium (${nw(m('m=6{,}64\\cdot10^{-27}')+' kg')}) có ${nw(m('v_{rms}=\\sqrt{3kT/m}\\approx1{,}37\\cdot10^3')+' m/s')}.</li></ul></div>
<div class="card soft" style="padding:.8mm 3mm"><b>Hằng số dùng trong bài:</b> ${kB}; ${NA}; ${RR}; ${nw(m('T=t+273'))}</div>
${foot(2)}</section>

<!-- TRANG 3: thí nghiệm bình kín, bẫy, bài toán mẫu -->
<section class="page">
${head('THÍ NGHIỆM · HAI CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Thực nghiệm: áp suất khí trong bình kín theo nhiệt độ</h3>${tag('3·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> bình kín (thể tích, lượng khí không đổi) nối áp kế, nhúng trong nước đun dần; đọc nhiệt kế và áp kế.</li>
</ul>
<table class="gon"><tr><th>${m('t')} (°C)</th><th>10</th><th>30</th><th>50</th><th>70</th></tr>
<tr><td>${m('T')} (K)</td><td>283</td><td>303</td><td>323</td><td>343</td></tr>
<tr><td>${m('p')} (kPa)</td><td>96,0</td><td>102,8</td><td>109,5</td><td>116,4</td></tr>
<tr><td>${m('p/T')}</td><td>0,3392</td><td>0,3393</td><td>0,3390</td><td>0,3394</td></tr></table>
</div>${H.binhKin()}</div>
<div class="tt-ly"><ul>
<li><b>Thấy:</b> nước càng nóng, áp kế chỉ càng lớn; ${m('p/T')} (kPa/K) gần không đổi. Số liệu minh hoạ.</li>
<li><b>Rút ra:</b> ${m('V')} không đổi thì ${m('p')} tỉ lệ thuận với ${m('T')} (K). Cơ chế: phân tử bay nhanh hơn, va chạm mạnh hơn và dày hơn.</li>
<li><b>Giới hạn:</b> dụng cụ chỉ đo được ${m('p')}, ${m('T')}; tốc độ, động năng phân tử là suy ra từ mô hình.</li>
<li><b>Sai số:</b> đọc ${m('p')} khi khí chưa kịp nóng bằng nước thì ${m('p')} đọc được thấp hơn, ${m('p/T')} nhỏ hơn giá trị thật. Khuấy nước, đợi áp kế đứng yên mới đọc.</li>
</ul></div>
${ktn([4])}
<h3><i>2</i>Hai cái bẫy hay sập</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Nhiệt độ gấp đôi thì động năng gấp đôi.”</b> ${m('T')} trong ${m('\\overline{E_d}=\\tfrac32kT')} là nhiệt độ tuyệt đối. ${dC('20')} → ${dC('40')} là 293&nbsp;K → 313&nbsp;K: ${Ed} chỉ tăng ${m('\\tfrac{313}{293}\\approx1{,}07')} lần. Đổi ra K rồi mới lấy tỉ số.</span></div>
<div class="trap"><span><b>“Phân tử nặng hơn thì động năng trung bình lớn hơn.”</b> Ở 300&nbsp;K, ${vr} của ${ch('H', 2)} ≈ 1930&nbsp;m/s, của ${ch('O', 2)} ≈ 484&nbsp;m/s, nhưng ${Ed} như nhau. ${ch('O', 2)} nặng gấp 16 lần nên ${vr} của ${ch('H', 2)} gấp 4 lần.</span></div></div>
${ktn([5])}
<h3><i>3</i>Bài toán mẫu: bình khí nitrogen trong phòng thí nghiệm</h3>${tag('3·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div>
<p style="margin:0 0 1mm">Bình kín dung tích ${nw(`${m('3{,}0')} lít`)} chứa ${u('0{,}20', 'mol')} khí nitrogen ở ${dC('27')}; ${u('M=28', 'g/mol')}. <b>a)</b> Tính ${mu} và ${Ed}. <b>b)</b> Tính ${vr}. <b>c)</b> Tính ${m('p')} theo hai cách. <b>d)</b> Nung lên ${dC('87')} (${m('V')} không đổi): ${m('p')} và ${Ed} tăng mấy lần?</p>
<ul style="margin-top:0">
<li><b>Lời giải:</b> ${m('V=3{,}0\\cdot10^{-3}\\ \\mathrm{m^3}')}, ${nw(m('T=300')+' K')}, ${nw(m('m=\\tfrac{M}{N_A}=\\tfrac{0{,}028}{6{,}02\\cdot10^{23}}=4{,}65\\cdot10^{-26}')+' kg')}.</li>
</ul></div>${H.binhN2()}</div>
<ul>
<li>a) ${m('\\mu=\\tfrac{nN_A}{V}=\\tfrac{0{,}20\\cdot6{,}02\\cdot10^{23}}{3{,}0\\cdot10^{-3}}\\approx4{,}0\\cdot10^{25}\\ \\mathrm{m^{-3}}')}; ${nw(m('\\overline{E_d}=\\tfrac32kT\\approx6{,}2\\cdot10^{-21}')+' J')}.</li>
<li>b) ${nw(m('v_{rms}=\\sqrt{3kT/m}\\approx5{,}2\\cdot10^2')+' m/s')}.</li>
<li>c) ${m('p=\\tfrac23\\mu\\overline{E_d}')} và ${m('p=\\tfrac{nRT}{V}')} cùng cho ${nw(m('p\\approx1{,}66\\cdot10^5')+' Pa')}.</li>
<li>d) ${m('T\'/T=360/300=1{,}2')}: ${m('p')} và ${Ed} cùng tăng 1,2 lần; ${vr} chỉ tăng ${m('\\sqrt{1{,}2}\\approx1{,}1')} lần.</li>
</ul>
<ul><li><b>Tự kiểm:</b> thay số đã làm tròn (4,0 và 6,2) ra ${nw(m('1{,}65\\cdot10^5')+' Pa')}: lệch chữ số thứ ba do làm tròn. Áp suất cỡ 1,6&nbsp;atm là hợp lí cho bình kín.</li></ul>
${ktn([6, 7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Mô hình động học phân tử nói gì? Vì sao khí gây áp suất lên thành bình?', 5)}
${cot(`<b>2.</b> Vì sao va chạm vuông góc với thành cho ${m('|\\Delta p|=2mv')}? Áp suất ${m('p_m')} do một phân tử bằng bao nhiêu?`, 5)}
${cot('<b>3.</b> Viết công thức áp suất do N phân tử (theo ρ; theo μ và động năng trung bình); nêu tên, đơn vị các kí hiệu.', 5)}
${cot('<b>4.</b> Động năng tịnh tiến trung bình liên hệ với nhiệt độ thế nào? k bằng bao nhiêu? Vì sao phải dùng kenvin?', 5)}
${cot(`<b>5.</b> Cùng nhiệt độ, ${ch('H', 2)} và ${ch('O', 2)} khác nhau thế nào về động năng trung bình, về tốc độ?`, 4)}
${cot('<b>6.</b> Bình khí cho V, n, T: tính áp suất bằng hai cách nào?', 4)}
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
<p style="margin:0 0 1mm">Cho ${kB}.</p>
${thuThach([
    ['★', `Tính ${Ed} của phân tử khí ở ${dC('0')} và ở ${dC('27')}. Động năng tăng bao nhiêu lần?`, 3],
    ['★★', `Cùng ${m('N')}, ${m('V')}, ${m('T')}, phân tử ${ch('H', 2)} bay nhanh gấp 4 lần ${ch('O', 2)} mà áp suất hai bình bằng nhau. Vì sao?`, 3],
    ['★★★', 'Bình kín giữ nguyên nhiệt độ, hút bớt một nửa số phân tử. Áp suất thay đổi thế nào? Giải bằng hai cách.', 4],
  ])}
<h3><i>3</i>Mô phỏng PhET</h3>
${phet([['gas-properties', 'Tính chất chất khí (màn hình Khí lý tưởng)',
    `<div class="nd2">Bơm khoảng 50 hạt Nhẹ; ở mục Đại lượng không đổi chọn Thể tích (V); tích ô Máy đếm số va chạm. Kéo thanh Nóng – Mát về phía Nóng, so sánh số va chạm và số chỉ áp kế trước, sau. Giữ nhiệt độ, bơm thêm hạt: áp suất đổi vì hạt chạy nhanh hơn hay vì nhiều hạt va chạm hơn?</div>` + wl('Dự đoán:', 1) + wl('Thấy:', 2)]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT (B3–B11, E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<div class="card soft" style="padding:.8mm 3mm"><b>Hằng số:</b> ${kB}; ${NA}; ${RR}; ${nw(m('T=t+273'))}</div>
<h3><i>1</i>Dạng 1 · Động năng tịnh tiến trung bình ở một nhiệt độ ★</h3>${tag('7·1')}
${vd('Phần I', `Trong phòng sấy, khí ${ch('H', 2)} và khí ${ch('O', 2)} trộn lẫn trong một bình kín, cùng ở ${dC('47')}. Động năng tịnh tiến trung bình của một phân tử ${ch('O', 2)} là`
  + p1([u('9{,}73\\cdot10^{-22}', 'J.'), u('4{,}42\\cdot10^{-21}', 'J.'), u('6{,}62\\cdot10^{-21}', 'J.'), u('1{,}32\\cdot10^{-20}', 'J.')]), 0)}
${tl('Phần III', `Khí trong một bình kín ở ${dC('127')}. Động năng tịnh tiến trung bình của một phân tử khí là ${nw(m('x\\cdot10^{-21}')+' J')}. Tìm ${m('x')} (làm tròn đến chữ số hàng phần trăm).`, lines(3) + p3())}
<h3><i>2</i>Dạng 2 · Nhiệt độ đổi thì động năng, tốc độ, áp suất đổi mấy lần ★★</h3>${tag('7·2')}
${vd('Phần II', `Khí helium trong bình kín (thể tích, lượng khí không đổi) được hơ nóng từ ${dC('27')} lên ${dC('147')}.`
  + p2([`Động năng tịnh tiến trung bình của phân tử tăng 1,4 lần.`,
        `Tốc độ căn quân phương ${vr} của phân tử tăng 1,4 lần.`,
        'Áp suất khí trong bình tăng 1,4 lần.',
        `Động năng tịnh tiến trung bình tăng khoảng 5,4 lần, vì ${m('147:27\\approx5{,}4')}.`]), 3)}
${tl('Phần I', `Khí oxygen trong bình kín (thể tích, lượng khí không đổi) được nung từ ${dC('7')} lên ${dC('287')}. Tốc độ căn quân phương của phân tử oxygen tăng`
  + p1(['2,00 lần.', '1,41 lần.', '41 lần.', '4,00 lần.']), chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Áp suất từ khối lượng riêng và tốc độ căn quân phương ★★</h3>${tag('8·1')}
${vd('Phần III', `Bình kín chứa khí neon có khối lượng riêng ${u('0{,}90', 'kg/m^3')}; tốc độ căn quân phương của phân tử là ${u('600', 'm/s')}. Áp suất khí trong bình là ${nw(m('y\\cdot10^5')+' Pa')}. Tìm ${m('y')} (làm tròn đến chữ số hàng phần trăm).`, 3)}
${tl('Phần III', `Khí nitrogen trong bình kín có khối lượng riêng ${u('1{,}2', 'kg/m^3')}, tốc độ căn quân phương ${u('500', 'm/s')}. Nung nóng khí (thể tích, lượng khí không đổi) đến khi tốc độ căn quân phương là ${u('600', 'm/s')}. Áp suất khí khi đó là ${nw(m('y\\cdot10^5')+' Pa')}. Tìm ${m('y')} (làm tròn đến chữ số hàng phần trăm).`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Tốc độ căn quân phương theo nhiệt độ, khối lượng mol ★★★</h3>${tag('8·2')}
${vd('Phần III', `Bình kín chứa khí argon ${nw('(' + u('M=40', 'g/mol') + ')')} ở ${dC('77')}. Tốc độ căn quân phương của phân tử argon là bao nhiêu mét trên giây (làm tròn đến hàng đơn vị)?`, 5)}
${tl('Phần II', `Bình kín chứa khí nitrogen ${nw('(' + u('M=28', 'g/mol') + ')')} ở ${dC('27')}. Khí hydrogen có ${u('M=2', 'g/mol')}.`
  + p2([`Khối lượng một phân tử nitrogen là ${u('4{,}65\\cdot10^{-26}', 'kg')}.`,
        `Ở cùng nhiệt độ, ${Ed} của phân tử ${ch('N', 2)} lớn hơn của phân tử ${ch('H', 2)}, vì ${ch('N', 2)} nặng hơn.`,
        `Tốc độ căn quân phương của phân tử nitrogen xấp xỉ ${u('517', 'm/s')}.`,
        `Ở cùng nhiệt độ, ${vr} của ${ch('H', 2)} gấp 14 lần của ${ch('N', 2)}.`]), lines(4))}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Bài ngược: từ áp suất và mật độ tìm nhiệt độ ★★★</h3>${tag('9·1')}
<div class="fig-side" style="grid-template-columns:1fr 44mm">${vd('Phần III', `Bình kín chứa khí helium có mật độ phân tử ${u('2{,}4\\cdot10^{25}', 'm^{-3}')}, áp suất ${u('1{,}0\\cdot10^5', 'Pa')}. Hút bớt khí cho số phân tử còn một nửa, rồi nung đến ${dC('117')} (vẫn bình đó). Áp suất khí lúc này là bao nhiêu kilôpascal (làm tròn đến hàng đơn vị)?`, 5)}${H.truocSau()}</div>
${tl('Phần III', `Bình kín chứa khí neon có mật độ phân tử ${u('2{,}0\\cdot10^{25}', 'm^{-3}')}, áp suất ${u('9{,}0\\cdot10^4', 'Pa')}. Nhiệt độ tuyệt đối của khí là bao nhiêu kenvin (làm tròn đến hàng đơn vị)?`, lines(3) + p3())}
<h3><i>6</i>Bài tổng hợp: bình khí helium</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1, 2, 4, 5', `Bình kín dung tích ${nw(`${m('2{,}0')} lít`)} chứa ${u('0{,}10', 'mol')} khí helium ${nw('(' + u('M=4', 'g/mol') + ')')} ở ${dC('27')}.`
  + p2([`Mật độ phân tử khí trong bình là ${u('3{,}01\\cdot10^{22}', 'm^{-3}')}.`,
        `Động năng tịnh tiến trung bình của một phân tử helium là ${u('6{,}21\\cdot10^{-21}', 'J')}.`,
        `Áp suất khí trong bình xấp xỉ ${u('1{,}25\\cdot10^5', 'Pa')}.`,
        `Nung khí tới ${dC('327')} thì tốc độ căn quân phương của phân tử tăng gấp đôi.`]), lines(6))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: 8,28 &nbsp;|&nbsp; D2: B &nbsp;|&nbsp; D3: 1,44 &nbsp;|&nbsp; D4: a) Đúng · b) Sai · c) Đúng · d) Sai &nbsp;|&nbsp; D5: 326 &nbsp;|&nbsp; Tổng hợp: a) Sai · b) Đúng · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
