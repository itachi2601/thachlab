// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs / tt-l11-bai18.mjs) cho VL11 Bài 23 · Điện trở. Định luật Ohm (lesson 42).
// Nội dung theo content/lesson-samples/l11-dien-tro-dinh-luat-ohm/theory.src.html (bản khớp SGK KNTT 17/12) + scripts/data/bai-tap-mau/42.json (5 dạng).
// PhET ohms-law (bản tiếng Việt) + ba clip thí nghiệm dựng lại của bài (điện trở 10 Ω, đèn 6 V – 3 W, NTC trong nước).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026; hằng số α, ρ in sẵn trong đề.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai23.mjs → out/ruot-tap-vl11-bai23-tomtat.pdf
import { hinhL11b23 as H } from './hinh-l11-bai23.mjs';

export const traTT = 'điện trở 1·1 · đặc trưng V–A 1·2 · định luật Ohm 2·1 · vì sao có R 2·2 · R theo nhiệt độ 2·3 · NTC, PTC 2·4 · bẫy 3·1 · bài mẫu 3·2 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

const CLIP = (n) => `https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l11-dien-tro-ohm-0${n}-20261127.mp4`;

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const fs = (w) => `grid-template-columns:1fr ${w}mm`;
  const V = (s) => nw(m(`${s}\\ \\mathrm V`)), A = (s) => nw(m(`${s}\\ \\mathrm A`)), mA = (s) => nw(m(`${s}\\ \\mathrm{mA}`));
  const Om = (s) => nw(m(`${s}\\ \\Omega`)), kOm = (s) => nw(m(`${s}\\ \\mathrm{k}\\Omega`));
  const oC = (s) => nw(m(`${s}\\ ^\\circ\\mathrm C`));
  const aK = (s) => nw(m(`\\alpha=${s}\\cdot10^{-3}\\ \\mathrm{K^{-1}}`));
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (5/7 câu: bỏ câu "chọn hàng tính R" và câu bẫy 3 (Dạng 3 hỏi lại) để lý thuyết vừa 4 trang; bỏ ô "chắc/không chắc"), không in đáp án
  const ktn = ktnTu({
    1: { de: `Điện trở ${kOm('2{,}2')} mắc vào hiệu điện thế ${V('11')}. Dòng điện qua nó là`, ops: ['5 A.', '5 mA.', '0,2 A.', '24,2 mA.'] },
    2: { de: `Bảng đo đèn: ${m('R')} là ${Om('7{,}7')} ở ${V('2{,}0')} nhưng ${Om('12')} ở ${V('6{,}0')}. Vì sao?`, ops: ['Đo sai; dây tóc chỉ có một điện trở.', `${m('U')} lớn thì ${m('R')} lớn, vì ${m('R=U/I')}.`, 'Dây tóc nóng hơn, cản electron nhiều hơn.', 'Dây tóc có ít electron tự do hơn hẳn.'] },
    3: { de: `Điện trở ${Om('10')} (nhiệt độ ổn định) đang chịu ${V('2{,}0')}. Tăng lên ${V('4{,}0')} thì`, ops: [`${m('R=20\\ \\Omega')}, ${m('I')} giữ nguyên.`, `${m('R=20\\ \\Omega')}, ${m('I')} gấp đôi.`, `${m('R=10\\ \\Omega')}, ${m('I')} từ 0,20 A lên 0,40 A.`, `${m('R=5\\ \\Omega')}, ${m('I')} gấp 4.`] },
    4: { de: `NTC ${kOm('10')} trong pin điện thoại (thí nghiệm: ${kOm('4{,}3')} tại ${oC('45')}, ${kOm('3{,}0')} tại ${oC('55')}). Pin nóng từ ${oC('25')} lên ${oC('50')}. Điện trở NTC`, ops: ['giảm, còn khoảng 3,6 kΩ.', 'tăng lên khoảng 11 kΩ.', 'không đổi, vì không phải kim loại.', 'giảm về 0 (siêu dẫn).'] },
    5: { de: `Dây tóc vonfram khác: ${m('R_0=2{,}0\\ \\Omega')} ở ${oC('20')}, khi sáng đạt ${oC('2\\,020')} (${aK('4{,}5')}). Điện trở lúc sáng là`, ops: ['0,2 Ω.', '20 Ω.', '18 Ω.', '11 Ω.'] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, điện trở, đường đặc trưng vôn – ampe -->
<section class="page">
${head('BÀI 23 · ĐIỆN TRỞ. <span>Đ</span>ỊNH LUẬT OHM', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Tính <b>điện trở</b> ${m('R=U/I')}, đổi đúng kΩ, mA; dùng <b>định luật Ohm</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Đọc <b>đường đặc trưng vôn – ampe</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Giải thích ${m('R')} của kim loại, NTC, PTC đổi theo <b>nhiệt độ</b></div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="${fs(36)}"><div>
<p style="margin:0 0 1mm">Bóng đèn sợi đốt hay đứt đúng lúc bật công tắc, hiếm khi đứt lúc đang sáng. Cùng bóng đèn, cùng ổ 220 V: dòng điện qua dây tóc lớn nhất vào lúc nào?</p>
<div style="display:grid;grid-template-columns:1fr 1fr;column-gap:2mm"><div class="opt"><span class="b">A</span><span>Lúc vừa bật, dây tóc còn nguội</span></div>
<div class="opt"><span class="b">B</span><span>Lúc đã sáng ổn định</span></div>
<div class="opt"><span class="b">C</span><span>Như nhau, vì U không đổi</span></div>
<div class="opt"><span class="b">D</span><span>Lúc vừa tắt, dây tóc còn nóng</span></div></div>
<div class="ln"><b>Dự đoán:</b></div><div class="ln"><b>Vì sao?</b></div></div>
${H.denBat()}</div>
<h3><i>3</i>Điện trở là gì</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Mức “cản” dòng điện của vật dẫn là <b>điện trở</b>. Cùng ${V('12')}: dây A cho ${A('2')} (${Om('6')}), dây B chỉ ${A('0{,}5')} (${Om('24')}, cản gấp 4 lần).</li>
</ul></div>
<div class="fx"><div class="ten">Điện trở</div>
<div class="fxl">${m('R=\\dfrac{U}{I}')}</div>
<ul class="dn"><li><span class="ky">${m('R')}</span><span>điện trở (Ω); ${m('1\\ \\Omega=1\\ \\mathrm{V/A}')}</span></li><li><span class="ky">${m('U')}</span><span>hiệu điện thế hai đầu vật dẫn (V)</span></li><li><span class="ky">${m('I')}</span><span>cường độ dòng điện qua vật dẫn (A)</span></li></ul>
<div class="fxg">${nw(m('1\\ \\mathrm{k}\\Omega=10^{3}\\ \\Omega'))} · ${nw(m('1\\ \\mathrm{M}\\Omega=10^{6}\\ \\Omega'))} · ${nw(m('1\\ \\mathrm{mA}=10^{-3}\\ \\mathrm A'))}</div></div>
${ktn([1])}
<h3><i>4</i>Đường đặc trưng vôn – ampe của điện trở</h3>${tag('1·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Thí nghiệm:</b> điện trở ${Om('10')} (ít nóng) nối nguồn điều chỉnh được; ampe kế nối tiếp (${A('\\pm0{,}01')}), vôn kế song song (${V('\\pm0{,}1')}).</li>
</ul></div>
<table class="gon"><tr><th>${m('U')} (V)</th><td>1,0</td><td>2,0</td><td>3,0</td><td>4,0</td><td>5,0</td></tr>
<tr><th>${m('I')} (A)</th><td>0,10</td><td>0,20</td><td>0,30</td><td>0,40</td><td>0,50</td></tr>
<tr><th>${m('U/I')} (Ω)</th><td>10</td><td>10</td><td>10</td><td>10</td><td>10</td></tr></table>
<div class="tt-ly"><ul>
<li><b>Đường đặc trưng vôn – ampe:</b> đồ thị ${m('I')} theo ${m('U')} của một linh kiện. Điện trở: đường thẳng qua gốc, ${m('I=kU')}; ${m('k=1/R')} là độ dẫn điện. Đường dốc hơn là ${m('R')} nhỏ hơn.</li>
</ul></div>
<div class="tt-ly"><ul>
<li><b>Sai số</b> tương đối của ${m('R')}: ${m('\\tfrac{\\Delta U}{U}+\\tfrac{\\Delta I}{I}')}; hàng 1,0 V: ${nw('20 %')}, hàng 5,0 V: ${nw('4 %')}. Tốt nhất: vẽ đường qua cả 5 điểm.</li>
</ul></div>
${foot(1)}</section>

<!-- TRANG 2: định luật Ohm, vì sao có điện trở, R theo nhiệt độ, NTC – PTC -->
<section class="page">
${head('ĐỊNH LUẬT OHM · ĐIỆN TRỞ THEO NHIỆT ĐỘ')}
<h3><i>1</i>Định luật Ohm</h3>${tag('2·1')}
<div class="fx"><div class="ten">Định luật Ohm cho đoạn mạch chỉ có điện trở</div>
<div class="fxl">${m('I=\\dfrac{U}{R}')}</div>
<div style="font-size:var(--fs-body)">Cường độ dòng điện qua vật dẫn tỉ lệ thuận với hiệu điện thế hai đầu vật dẫn, tỉ lệ nghịch với điện trở của nó.</div></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Điều kiện:</b> đoạn mạch chỉ có điện trở, không chứa nguồn; kim loại ở nhiệt độ không đổi. “${m('I')} tỉ lệ thuận ${m('U')}” chỉ đúng khi ${m('R')} không đổi.</li>
</ul></div>
<div class="vd"><b>Ví dụ:</b> LED cần ${mA('20')}, điện trở nối tiếp với LED chịu ${V('3{,}0')}: ${m('R=\\dfrac{3{,}0}{0{,}020}=150\\ \\Omega')}.</div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Lớp 9:</b> nối tiếp ${nw(m('R=R_1+R_2'))}; song song ${nw(m('\\tfrac1R=\\tfrac1{R_1}+\\tfrac1{R_2}'))}; dây đồng chất ${nw(m('R=\\rho\\tfrac{l}{S}'))}, ${m('\\rho')}: điện trở suất (Ω·m).</li>
</ul></div>
<h3><i>2</i>Vì sao kim loại có điện trở</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="${fs(38)}"><div><ul style="margin-top:0">
<li>Ion dương ở nút mạng dao động nhiệt; electron tự do trôi qua va vào ion (và tạp chất), bị cản: đó là điện trở.</li>
<li>Nóng hơn → ion rung mạnh hơn → va chạm nhiều hơn → cùng ${m('U')} thì ${m('I')} nhỏ hơn → ${m('R')} tăng.</li>
</ul></div>${H.mangIon('Trái: lạnh. Phải: nóng. Đường đỏ: một electron trôi qua.')}</div>
<h3><i>3</i>Điện trở phụ thuộc nhiệt độ</h3>${tag('2·3')}
<div class="tt-ly fig-side" style="${fs(46)}"><div><ul style="margin-top:0">
<li><b>Thí nghiệm:</b> thay điện trở 10 Ω bằng đèn 6 V – 3 W, tăng ${m('U')} từ 1,0 V tới 6,0 V, chờ ổn định rồi ghi ${m('I')}.</li>
<li>${m('U')} tăng 6 lần, ${m('I')} chỉ tăng khoảng 3 lần; ${m('U/I')} tăng dần: dây tóc nóng lên nên ${m('R')} tăng, đường đặc trưng <b>cong</b>, dốc giảm dần.</li>
<li>Điốt chỉ cho dòng đi một chiều nên đường đặc trưng cũng không thẳng.</li>
</ul></div>${H.dacTrungTT()}</div>
<table class="gon"><tr><th>${m('U')} (V)</th><td>1,0</td><td>2,0</td><td>3,0</td><td>4,0</td><td>5,0</td><td>6,0</td></tr>
<tr><th>${m('I')} (A)</th><td>0,17</td><td>0,26</td><td>0,33</td><td>0,39</td><td>0,45</td><td>0,50</td></tr>
<tr><th>${m('U/I')} (Ω)</th><td>5,9</td><td>7,7</td><td>9,1</td><td>10,3</td><td>11,1</td><td>12,0</td></tr></table>
<div class="fx"><div class="ten">Điện trở kim loại theo nhiệt độ</div>
<div class="fxl">${m('R=R_0\\,[1+\\alpha\\,(t-t_0)]')}</div>
<ul class="dn"><li><span class="ky">${m('R_0')}</span><span>điện trở ở ${m('t_0')}, thường 20 °C (Ω)</span></li><li><span class="ky">${m('\\alpha')}</span><span>hệ số nhiệt điện trở (K⁻¹), kim loại ${m('\\alpha>0')}; đồng ${nw(m('4{,}3\\cdot10^{-3}'))}, vonfram ${nw(m('4{,}5\\cdot10^{-3}'))}</span></li><li><span class="ky">${m('t,\\ t_0')}</span><span>nhiệt độ (°C); ${m('t-t_0')} tính °C hay K như nhau</span></li></ul>
<div class="fxg">Điện trở suất cũng đổi như vậy: ${m('\\rho=\\rho_0\\,[1+\\alpha\\,(t-t_0)]')}</div></div>
<div class="vd"><b>Ví dụ:</b> dây đồng ${Om('10')} ở ${oC('20')} lên ${oC('70')}: ${m('R=10\\,[1+4{,}3\\cdot10^{-3}\\cdot50]\\approx12{,}2\\ \\Omega')}.</div>
${ktn([2])}
<h3><i>4</i>Điện trở nhiệt: NTC và PTC</h3>${tag('2·4')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Điện trở nhiệt:</b> ${m('R')} đổi rất mạnh theo nhiệt độ, dùng làm cảm biến nhiệt. <b>NTC</b> (hệ số âm): nóng thì ${m('R')} giảm mạnh. <b>PTC</b> (hệ số dương): nóng thì ${m('R')} tăng vọt; làm cầu chì tự phục hồi.</li>
<li><b>Đo NTC ${kOm('10')}</b> trong nước: 25 °C: 10,0 kΩ · 35 °C: 6,5 kΩ · 45 °C: 4,3 kΩ · 55 °C: 3,0 kΩ.</li>
</ul></div>
${foot(2)}</section>

<!-- TRANG 3: ba cái bẫy, bài toán mẫu -->
<section class="page">
${head('BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“${m('U')} tăng thì ${m('R')} tăng, vì ${m('R=U/I')}.”</b> Đó chỉ là cách đo; ${m('R')} do vật liệu và nhiệt độ quyết định.</span></div>
<div class="trap"><span><b>“Cái gì nóng lên cũng tăng điện trở.”</b> Kim loại tăng từ từ; NTC nóng lên thì ${m('R')} <b>giảm</b>.</span></div>
<div class="trap"><span><b>“Đường dốc hơn là điện trở lớn hơn.”</b> Đọc trục trước: ${m('I')} theo ${m('U')} dốc ${m('1/R')}; ${m('U')} theo ${m('I')} dốc ${m('R')}.</span></div></div>
${ktn([3, 4])}
<h3><i>2</i>Bài toán mẫu: dây tóc lúc nguội và lúc sáng</h3>${tag('3·2')}
<div class="tt-ly">
<p style="margin:0">Dây tóc vonfram có ${m('R_0=4{,}0\\ \\Omega')} ở ${oC('20')}, ${aK('4{,}5')}. Khi sáng bình thường: ${V('12')}, dòng ${A('0{,}25')}. Tính <b>a)</b> ${m('R')} khi sáng; <b>b)</b> nhiệt độ dây tóc lúc đó; <b>c)</b> dòng lúc vừa bật (dây tóc ${oC('20')}), gấp mấy lần lúc sáng.</p>
</div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>a)</b> ${m('R=U/I=12/0{,}25=48\\ \\Omega')}.</li>
<li><b>b)</b> ${m('R/R_0=12=1+4{,}5\\cdot10^{-3}(t-20)')} ⇒ ${m('t-20\\approx2444')} ⇒ ${nw(m('t\\approx2{,}5\\cdot10^{3}\\ ^\\circ\\mathrm C'))}.</li>
<li><b>c)</b> ${m('I_0=U/R_0=12/4{,}0=3{,}0\\ \\mathrm A')}, gấp 12 lần lúc sáng: đèn hay đứt lúc bật.</li>
</ul></div>
${ktn([5])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Điện trở là gì? Công thức, đơn vị, các bội số kΩ, MΩ và ước mA?', 4)}
${cot(`<b>2.</b> Phát biểu định luật Ohm. Khi nào ${m('I')} tỉ lệ thuận với ${m('U')}?`, 4)}
${cot('<b>3.</b> Đường đặc trưng vôn – ampe của điện trở và của bóng đèn khác nhau thế nào? Vì sao?', 5)}
${cot('<b>4.</b> Vì sao kim loại có điện trở? Vì sao nóng lên thì điện trở tăng?', 5)}
${cot(`<b>5.</b> Công thức ${m('R')} theo nhiệt độ; ý nghĩa từng kí hiệu?`, 4)}
${cot('<b>6.</b> NTC, PTC khác kim loại ở chỗ nào? Dùng làm gì?', 4)}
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
<div class="fig-side" style="${fs(44)}"><div>${thuThach([
    ['★', `Điện trở ${Om('470')} mắc vào ${V('9{,}4')}. Tính ${m('I')} ra mA.`, 1],
    ['★★', `Hình bên: đường đứt nối ${m('O')} với điểm ${nw('(6,0 V; 0,50 A)')} của bảng đo đèn. Điểm đo ${nw('(2,0 V; 0,26 A)')} nằm trên hay dưới đường đứt? Vì sao?`, 3],
  ])}</div>${H.luoiDen('Đường đứt: R = 12 Ω không đổi.')}</div>
${thuThach([
    ['★★★', `Cuộn dây đồng máy giặt: ${Om('1{,}50')} ở ${oC('20')} (${nw(m('\\alpha_{\\mathrm{Cu}}=4{,}3\\cdot10^{-3}\\ \\mathrm{K^{-1}}'))}); chạy một giờ, tắt máy đo ngay: ${Om('1{,}80')}. Tìm nhiệt độ cuộn dây. Vì sao phải đo “ngay”?`, 3],
  ])}
<h3><i>3</i>Mô phỏng và video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:0 4mm">${phet([
    ['ohms-law', 'Định luật Ohm', wl('Dự đoán (tăng V, giữ R):', 1) + wl('Thấy:', 1)],
    [CLIP(1), 'Đồ thị U–I của điện trở', wl('Thấy:', 1)],
    [CLIP(2), 'Đồ thị U–I của bóng đèn', wl('Thấy:', 1)],
    [CLIP(3), 'NTC trong cốc nước ấm', wl('Thấy:', 1)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Tính R và I, đổi mA sang A ★</h3>${tag('7·1')}
${vd('Phần III', `Một điện trở mắc vào nguồn điều chỉnh được, nhiệt độ của nó giữ ổn định. Khi hiệu điện thế hai đầu điện trở là ${V('6{,}0')} thì ampe kế chỉ ${mA('24')}. Tăng hiệu điện thế lên ${V('15')} thì cường độ dòng điện qua điện trở bằng bao nhiêu mA?`, 3)}
${tl('Phần III', `Một điện trở ${kOm('4{,}7')}, nhiệt độ ổn định, mắc vào hiệu điện thế ${V('9{,}0')}. Cường độ dòng điện qua điện trở bằng bao nhiêu mA? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(2) + p3())}
<h3><i>2</i>Dạng 2 · Điện trở thuần hay điện trở nhiệt ★</h3>${tag('7·2')}
${vd('Phần II', `Hai linh kiện X và Y: một là điện trở thuần, một là NTC. Mỗi lần đo đều chờ ổn định. X: ${nw('(2,0 V; 2,0 mA)')}, ${nw('(4,0 V; 4,0 mA)')}, ${nw('(6,0 V; 6,0 mA)')}. Y: ${nw('(1,0 V; 0,50 mA)')}, ${nw('(3,0 V; 2,0 mA)')}, ${nw('(6,0 V; 6,6 mA)')}.`
  + p2([`Tỉ số ${m('U/I')} của X bằng ${kOm('1{,}0')} ở cả ba lần đo.`,
        `Ở lần đo ${V('1{,}0')}, ${m('U/I')} của Y bằng ${kOm('2{,}0')}.`,
        'Đường đặc trưng của Y là đường thẳng qua gốc.',
        'Y là NTC: dòng lớn làm Y nóng, điện trở giảm.']), 3)}
${tl('Phần I', `Một linh kiện cho các số đo ${nw('(2,0 V; 0,40 A)')}, ${nw('(4,0 V; 0,62 A)')}, ${nw('(6,0 V; 0,75 A)')}, mỗi lần chờ ổn định. Linh kiện này là`
  + p1([`điện trở thuần ${Om('5{,}0')}.`, 'bóng đèn sợi đốt.', 'điện trở nhiệt NTC.', 'dây đồng giữ ở nhiệt độ không đổi.']), lines(2) + chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · So sánh hai đường đặc trưng, trục I tính bằng mA ★★</h3>${tag('8·1')}
${vd('Phần I', `<div class="fig-side" style="${fs(40)}"><div>Trên cùng hệ trục (trục ngang ${m('U')} tính bằng V, trục đứng ${m('I')} tính bằng mA), đường đặc trưng của hai điện trở ${m('R_1')}, ${m('R_2')} là hai đường thẳng qua gốc: (1) qua ${nw('(6,0 V; 3,0 mA)')}, (2) qua ${nw('(6,0 V; 1,2 mA)')}. Kết luận đúng là</div>${H.haiDuongD3('')}</div>`
  + p1([`${m('R_1=2{,}0\\ \\mathrm{k}\\Omega')}; (1) dốc hơn nên ${m('R_1>R_2')}.`, `${m('R_1=2{,}0\\ \\mathrm{k}\\Omega')}, ${m('R_2=5{,}0\\ \\mathrm{k}\\Omega')}.`, `${m('R_1=0{,}5\\ \\mathrm{k}\\Omega')}, ${m('R_2=0{,}2\\ \\mathrm{k}\\Omega')}.`, `${m('R_1=2{,}0\\ \\Omega')}, ${m('R_2=5{,}0\\ \\Omega')}.`], true), 0)}
${tl('Phần III', `<div class="fig-side" style="${fs(34)}"><div><b>Chú ý trục:</b> trục ngang ${m('I')} (mA), trục đứng ${m('U')} (V). Đường (1) qua ${nw('(2,0 mA; 6,0 V)')}, đường (2) qua ${nw('(2,0 mA; 3,0 V)')}. Đặt hiệu điện thế ${V('7{,}5')} vào hai đầu điện trở ứng với đường (1). Dòng điện qua nó bằng bao nhiêu mA?</div>${H.uTheoI('')}</div>`, lines(2) + p3())}
<h3><i>4</i>Dạng 4 · Từ U, I tìm nhiệt độ dây kim loại ★★</h3>${tag('8·2')}
${vd('Phần III', `Nhiệt kế điện trở dây platin: ${m('R_0=100\\ \\Omega')} ở ${m('t_0=0\\ ^\\circ\\mathrm C')}; ${aK('3{,}9')}. Đưa dây vào một lò nhỏ, đặt ${V('0{,}89')} vào hai đầu dây thì ampe kế chỉ ${mA('5{,}0')}. Nhiệt độ của lò bằng bao nhiêu °C?`, 4)}
${tl('Phần III', `Cuộn dây đồng của động cơ: ${m('R_0=16\\ \\Omega')} ở ${oC('20')}; ${nw(m('\\alpha_{\\mathrm{Cu}}=4{,}3\\cdot10^{-3}\\ \\mathrm{K^{-1}}'))}. Khi động cơ chạy, đặt ${V('12')} vào hai đầu cuộn dây thì dòng điện ${A('0{,}60')}. Nhiệt độ cuộn dây bằng bao nhiêu °C? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, lines(3) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Dây nung: R khi nóng, dòng lúc cắm, ρ ★★★</h3>${tag('9·1')}
${vd('Phần II', `Dây nung bàn là bằng nicrom: ở ${oC('20')} có ${m('R_0=40{,}0\\ \\Omega')}, ${nw(m('\\rho_0=1{,}10\\cdot10^{-6}\\ \\Omega{\\cdot}\\mathrm m'))}; ${aK('0{,}40')}. Bàn là cắm vào ${V('220')}; khi nóng ổn định, dây nung ở ${oC('270')}.`
  + p2([`Điện trở khi nóng ổn định là ${Om('44{,}0')}.`,
        `Dòng điện khi nóng ổn định là ${A('5{,}5')}.`,
        'Lúc vừa cắm (dây 20 °C), dòng gấp 1,1 lần dòng khi nóng.',
        `Điện trở suất khi nóng vẫn là ${nw(m('1{,}10\\cdot10^{-6}\\ \\Omega{\\cdot}\\mathrm m'))}.`]), 4)}
${tl('Phần I', `Dây tóc vonfram: ${m('R_0=10\\ \\Omega')} ở ${oC('20')}; ${aK('4{,}5')}. Đèn cắm vào ${V('220')}, khi sáng dây tóc ở ${oC('2\\,020')}. Dòng điện lúc vừa bật (dây ${oC('20')}) gấp mấy lần dòng lúc sáng?`
  + p1(['4,5 lần.', '9,0 lần.', '10 lần.', '11 lần.']), lines(2) + chon())}
<h3><i>6</i>Bài tổng hợp: dây tóc bóng đèn 12 V</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1, 3, 4, 5', `Bóng đèn 12 V có dây tóc vonfram, ${m('R_0=4{,}0\\ \\Omega')} ở ${oC('20')}; ${aK('4{,}5')}. Khi đèn sáng bình thường, dòng điện qua đèn là ${A('0{,}30')}.`
  + p2([`Khi sáng bình thường, điện trở dây tóc là ${Om('40')}.`,
        `Khi sáng bình thường, dây tóc ở ${oC('2\\,020')}.`,
        `Lúc vừa bật (dây ${oC('20')}), dòng vẫn là ${A('0{,}30')} vì cùng 12 V.`,
        `Đồ thị ${m('I')} theo ${m('U')} của đèn dốc hơn ở vùng ${m('U')} lớn.`]), lines(3))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 1,9 &nbsp;|&nbsp; D2: B &nbsp;|&nbsp; D3: 2,5 &nbsp;|&nbsp; D4: 78 &nbsp;|&nbsp; D5: C &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Sai</div>
${foot(9)}</section>`;
};
