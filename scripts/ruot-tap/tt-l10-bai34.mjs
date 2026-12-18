// Bố cục TÓM TẮT ruột tập VL10 · Bài 34 Khối lượng riêng. Áp suất chất lỏng (lesson 79) — theo mẫu bài 17 VL12 (bai14-tomtat.mjs), brief BRIEF-tom-tat.md 18/12/2026.
// Nguồn: content/lesson-samples/l10-khoi-luong-rieng-ap-suat/theory.src.html (mục II.1–II.6, ba bẫy, tl-quiz câu 1–7, Trả bài 6 câu, PhET density + under-pressure)
// + scripts/data/bai-tap-mau/79.json (5 dạng). Đề ví dụ/tự làm viết lại theo cấu trúc đề TN THPT (E1); đáp số tính bằng Python 18/12/2026:
// D1 tự làm: C (7800) · D2: 942 (3·10⁴·π·0,1² = 942,48 N) · D3: Đ S Đ S (2,06·10⁵; 3,06·10⁵; 3,02 atm; tại 10 m còn 2,03·10⁵ = 0,66 lần)
// D4: 0,96 (12 − 12·0,92) · D5: Đ Đ S Đ (5,4 N; 2,0 N; 3,4 N; 2700 < 13 600) · tổng hợp: Đ S Đ Đ (120 kg; 1,05·10⁵ Pa; 1200 N; 4,0 N).
// Thử thách: ★ 2700 kg/m³ · ★★ 3,0 cm · ★★★ p₁ = 2,0·10⁵ Pa, p₆ = 5,0·10⁴ Pa ≥ 0,3·10⁵ → đủ.
import { hinhL10b34 as H } from './hinh-l10-bai34.mjs';

export const traTT = 'khối lượng riêng 1·1 · đo khối lượng riêng 1·2 · áp suất 2·1 · áp suất chất lỏng 2·2 · bình thông nhau 3·1 · Archimedes 3·2 · bẫy 3·3 · dạng 1–2 → 7·1–7·2 · dạng 3–4 → 8·1–8·2 · dạng 5 → 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag, btvn, off } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s) => nw(m(s));
  const P = (n) => n + off;
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (câu 1 sau KLR, 2 sau áp suất, 3 sau áp suất chất lỏng, 4–7 sau bẫy); không in đáp án
  const ktn = ktnTu({
    1: { de: 'Cưa một khối sắt đặc thành hai nửa bằng nhau. So với cả khối, mỗi nửa có', ops: [`khối lượng giảm một nửa, ${m('\\rho')} giữ nguyên.`, `khối lượng và ${m('\\rho')} cùng giảm một nửa.`, `khối lượng giữ nguyên, ${m('\\rho')} giảm một nửa.`, `khối lượng giảm một nửa, ${m('\\rho')} tăng gấp đôi.`], doc: true },
    2: { de: `Viên gạch ${u('2\\ \\mathrm{kg}')}, kích thước ${nw('20 cm × 10 cm × 5 cm')}, đặt đứng trên mặt ${nw('10 cm × 5 cm')}. Lấy ${u('g=10\\ \\mathrm{m/s^2}')}. Áp suất gạch gây ra trên mặt sàn là`, ops: [u('0{,}4\\ \\mathrm{Pa}'), u('400\\ \\mathrm{Pa}'), u('1000\\ \\mathrm{Pa}'), u('4000\\ \\mathrm{Pa}')] },
    3: { de: `Vòi nước tầng 1 và tầng 5 của một chung cư cùng nối với bồn trên mái; vòi tầng 1 thấp hơn vòi tầng 5 là ${u('12\\ \\mathrm m')}. Khi khoá cả hai vòi, áp suất nước ở vòi tầng 1 lớn hơn ở vòi tầng 5 một lượng (${u('g=10\\ \\mathrm{m/s^2}')})`, ops: [u('1{,}2\\cdot10^4\\ \\mathrm{Pa}'), u('1{,}2\\cdot10^5\\ \\mathrm{Pa}'), u('120\\ \\mathrm{Pa}'), u('0\\ \\mathrm{Pa}')] },
    4: { de: `Bình hẹp chứa 0,5 lít nước, mực nước cao ${u('30\\ \\mathrm{cm}')}. Bình rộng chứa 5 lít nước, mực nước cao ${u('20\\ \\mathrm{cm}')}. Áp suất do nước gây ra ở đáy`, ops: ['ở bình hẹp lớn hơn.', 'ở bình rộng lớn hơn.', 'ở hai bình bằng nhau.', 'chưa so được khi chưa biết diện tích đáy.'], doc: true },
    5: { de: `Thợ lặn ở độ sâu ${u('15\\ \\mathrm m')} trong hồ nước ngọt. Áp suất khí quyển ${u('1{,}0\\cdot10^5\\ \\mathrm{Pa}')}; lấy ${u('g=10\\ \\mathrm{m/s^2}')}. Áp suất tuyệt đối tại chỗ thợ lặn là`, ops: [u('1{,}5\\cdot10^5\\ \\mathrm{Pa}'), u('1{,}6\\cdot10^5\\ \\mathrm{Pa}'), u('2{,}5\\cdot10^5\\ \\mathrm{Pa}'), u('1{,}5\\cdot10^4\\ \\mathrm{Pa}')] },
    6: { de: `Chai dầu ăn có ${u('\\rho=0{,}92\\ \\mathrm{g/cm^3}')}, cột dầu cao ${u('50\\ \\mathrm{cm}')}, ${u('g=10\\ \\mathrm{m/s^2}')}. Áp suất do dầu gây ra ở đáy chai là`, ops: [u('4{,}6\\ \\mathrm{Pa}'), u('460\\ \\mathrm{Pa}'), u('460\\,000\\ \\mathrm{Pa}'), u('4600\\ \\mathrm{Pa}')] },
    7: { de: `Bình loe miệng (miệng rộng hơn đáy) có diện tích đáy ${u('0{,}02\\ \\mathrm{m^2}')}, chứa 9 kg nước, mực nước cao ${u('30\\ \\mathrm{cm}')}; ${u('g=10\\ \\mathrm{m/s^2}')}. Áp lực của nước lên đáy bình là`, ops: [u('90\\ \\mathrm{N}'), u('60\\ \\mathrm{N}'), u('6000\\ \\mathrm{N}'), u('3000\\ \\mathrm{N}')] },
  });

  return `
<!-- TRANG 1: mục tiêu, số liệu, dự đoán, khối lượng riêng, đo khối lượng riêng -->
<section class="page">
${head('BÀI 34 · KHỐI LƯỢNG RIÊNG · ÁP SUẤT CHẤT LỎNG', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Tính <b>khối lượng riêng</b> ${m('\\rho')}; đổi g/cm³ sang kg/m³</div>
<div style="margin:.3mm 0"><span class="ck"></span>Phân biệt <b>áp lực</b> và <b>áp suất</b>; tính áp suất vật rắn ép lên mặt</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính <b>áp suất chất lỏng</b> tại một điểm; nêu nó phụ thuộc những đại lượng nào</div>
<div style="margin:.3mm 0"><span class="ck"></span>Vận dụng vào <b>bình thông nhau</b> và <b>lực đẩy Archimedes</b> (mở rộng, ôn KHTN 8)</div>
</div>
<div class="vd"><b>Số liệu dùng trong cả tập</b> (đề không cho thì lấy): ${u('g=10\\ \\mathrm{m/s^2}')}; nước ${u('\\rho=1000\\ \\mathrm{kg/m^3}')}; áp suất khí quyển ${u('p_a=1{,}0\\cdot10^5\\ \\mathrm{Pa}')}; ${u('1\\ \\mathrm{atm}=1{,}013\\cdot10^5\\ \\mathrm{Pa}')}.</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Lặn xuống đúng 2 m dưới mặt nước ở một bể bơi hẹp và ở một hồ rộng. Ở nơi nào tai bị nước ép mạnh hơn?</p>
<div class="opt"><span class="b">A</span><span>Ở hồ, vì phía trên có nhiều nước hơn</span></div>
<div class="opt"><span class="b">B</span><span>Ở bể bơi, vì thành bể dồn nước ép lại</span></div>
<div class="opt"><span class="b">C</span><span>Như nhau ở hai nơi</span></div>
<div class="opt"><span class="b">D</span><span>Ở hồ, vì mặt hồ rộng hứng nhiều không khí</span></div>
<div class="ln"><b>Dự đoán, vì sao:</b></div>
</div>${H.beHo()}</div>
<h3><i>3</i>Khối lượng riêng</h3>${tag('1·1')}
<div class="tt-ly">
<ul>
<li><b>Khối lượng riêng</b> là khối lượng của một đơn vị thể tích chất (của 1 m³ chất).</li>
<li>Mỗi chất có một ${m('\\rho')} riêng, dùng để nhận biết chất. Cưa nhỏ hay ghép to thì ${m('\\rho')} không đổi.</li>
</ul>
<div class="fx"><div class="ten">Khối lượng riêng</div>
<div style="display:flex;gap:6mm;align-items:center"><span style="font-size:5mm">${m('\\rho=\\dfrac{m}{V}')}</span><span>${m('1\\ \\mathrm{g/cm^3}=1000\\ \\mathrm{kg/m^3}')}</span></div>
<ul class="dn"><li><span class="ky">${m('\\rho')}</span><span>khối lượng riêng (kg/m³)</span></li><li><span class="ky">${m('m')}</span><span>khối lượng (kg)</span></li><li><span class="ky">${m('V')}</span><span>thể tích (m³); 1 lít ${m('=1\\ \\mathrm{dm^3}=10^{-3}\\ \\mathrm{m^3}')}</span></li></ul></div>
<ul><li>Trọng lượng ${m('P=mg=\\rho Vg')}; trọng lượng riêng ${m('d=\\rho g')} (N/m³, mở rộng).</li></ul>
<table class="gon"><tr><th>Chất</th><th>Dầu ăn</th><th>Nước</th><th>Nhôm</th><th>Sắt</th><th>Thuỷ ngân</th></tr>
<tr><td>${m('\\rho')} (kg/m³)</td><td>≈ 920</td><td>1000</td><td>2700</td><td>7800</td><td>13 600</td></tr></table>
<div class="vd"><b>Ví dụ:</b> chai nước 1,5 lít: ${m('V=1{,}5\\cdot10^{-3}\\ \\mathrm{m^3}')}, nên ${m('m=\\rho V=1000\\cdot1{,}5\\cdot10^{-3}=1{,}5\\ \\mathrm{kg}')}.</div>
</div>
${ktn([1])}
<h3><i>4</i>Đo khối lượng riêng bằng cân và bình chia độ</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> cân từng khối nhôm (độ chia 0,1 g) lấy ${m('m')}; thả khối vào bình chia độ có nước (độ chia 1 cm³): ${m('V=V_2-V_1')} (mực sau trừ mực trước).</li>
<li><b>Thấy:</b> bốn khối to nhỏ khác nhau nhưng ${m('\\rho=m/V')} đều gần ${m('2{,}7\\ \\mathrm{g/cm^3}')}; chênh lệch nhỏ do sai số đọc ${m('V')}.</li>
<li><b>Rút ra:</b> khối lượng riêng là đặc trưng của chất, không phụ thuộc vật to hay nhỏ.</li>
</ul></div>${H.binhChia()}</div>
${foot(1)}</section>

<!-- TRANG 2: áp lực, áp suất; áp suất chất lỏng -->
<section class="page">
${head('ÁP LỰC VÀ ÁP SUẤT · ÁP SUẤT CHẤT LỎNG')}
<h3><i>1</i>Áp lực và áp suất</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li><b>Áp lực</b> ${m('F')}: lực ép có phương vuông góc với mặt bị ép (N).</li>
<li><b>Áp suất</b> ${m('p')}: áp lực trên một đơn vị diện tích bị ép.</li>
<li>Vật đặt trên sàn ngang: ${m('F=P=mg')}. Vật trên mặt nghiêng góc ${m('\\alpha')}: ${m('F=P\\cos\\alpha')} (nhỏ hơn ${m('P')}).</li>
<li><b>Thí nghiệm:</b> kẹp bút chì đã gọt giữa ngón cái (đầu bằng) và ngón trỏ (đầu nhọn). Bút đứng yên nên áp lực lên hai ngón bằng nhau; đầu nhọn có ${m('S')} nhỏ nên áp suất lớn, ngón trỏ đau hơn.</li>
</ul></div>${H.butChi('Bút đứng yên giữa hai ngón tay.')}</div>
<div class="fx"><div class="ten">Áp suất</div>
<div style="display:flex;gap:6mm;align-items:center"><span style="font-size:5mm">${m('p=\\dfrac{F}{S}')}</span><span>${m('1\\ \\mathrm{Pa}=1\\ \\mathrm{N/m^2}')}; ${m('1\\ \\mathrm{cm^2}=10^{-4}\\ \\mathrm{m^2}')}</span></div>
<ul class="dn"><li><span class="ky">${m('p')}</span><span>áp suất (Pa)</span></li><li><span class="ky">${m('F')}</span><span>áp lực (N)</span></li><li><span class="ky">${m('S')}</span><span>diện tích bị ép (m²)</span></li></ul></div>
<div class="vd"><b>Ví dụ:</b> người 50 kg đứng hai chân, ${m('S=0{,}04\\ \\mathrm{m^2}')}: ${m('p=500/0{,}04=12\\,500\\ \\mathrm{Pa}')}. Cùng áp lực: ${m('S')} nhỏ thì ${m('p')} lớn.</div>
${ktn([2])}
<h3><i>2</i>Áp suất chất lỏng</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Chất lỏng gây áp suất lên đáy, thành bình và mọi vật trong lòng nó, <b>theo mọi phương</b>.</li>
<li>Áp suất tăng theo độ sâu. Cùng chất lỏng đứng yên, <b>cùng độ sâu thì cùng áp suất</b>.</li>
<li><b>Thí nghiệm:</b> chai 1 đục 3 lỗ ở ba độ cao, chai 2 đục 4 lỗ quanh thân ở cùng một độ cao; đổ đầy nước, mở lỗ.</li>
<li><b>Thấy:</b> ở chai 1, tia ở lỗ thấp nhất mạnh nhất; ở chai 2, bốn tia mạnh như nhau về bốn phía.</li>
<li>Xuống sâu thêm 10 m nước, áp suất tăng thêm ${m('\\rho g\\Delta h=10^5\\ \\mathrm{Pa}')}, cỡ 1 atm.</li>
</ul></div>${H.doSau()}</div>
<div class="fx"><div class="ten">Áp suất tại điểm ở độ sâu h</div>
<div class="fxl">${m('p=p_a+\\rho g h\\qquad\\quad \\Delta p=\\rho g\\,\\Delta h')}</div>
<ul class="dn"><li><span class="ky">${m('p')}</span><span>áp suất tại điểm đang xét (Pa)</span></li><li><span class="ky">${m('p_a')}</span><span>áp suất khí quyển trên mặt thoáng (Pa)</span></li><li><span class="ky">${m('\\rho g h')}</span><span>phần do chất lỏng gây ra</span></li><li><span class="ky">${m('h')}</span><span>độ sâu tính từ mặt thoáng xuống điểm (m)</span></li><li><span class="ky">${m('\\Delta h')}</span><span>chênh lệch độ sâu của hai điểm</span></li></ul></div>
<div class="vd"><b>Ví dụ:</b> sâu 2 m trong nước: ${m('\\rho g h=1000\\cdot10\\cdot2=2\\cdot10^4\\ \\mathrm{Pa}')}; ${m('p\\approx1{,}2\\cdot10^5\\ \\mathrm{Pa}')} ở cả bể lẫn hồ.</div>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: bình thông nhau, Archimedes, bẫy -->
<section class="page">
${head('BÌNH THÔNG NHAU · LỰC ĐẨY ARCHIMEDES')}
<h3><i>1</i>Bình thông nhau</h3>${tag('3·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li>Một chất lỏng đứng yên: mực ở các nhánh <b>ngang nhau</b> (vòi ấm và thân ấm).</li>
<li>Hai chất lỏng không hoà tan (mở rộng): chọn A ở mặt phân cách, B ngang mức A ở nhánh kia. A, B cùng nằm trong một chất lỏng liên thông, đứng yên nên ${m('p_A=p_B')}: ${m('p_a+\\rho_1gh_1=p_a+\\rho_2gh_2')}.</li>
<li>${m('h_1,\\ h_2')}: chiều cao cột chất lỏng tính từ mức A–B lên mặt thoáng mỗi nhánh.</li>
</ul></div>${H.thongNhau()}</div>
<div class="fx"><div class="ten">Hai chất lỏng không hoà tan</div>${m('\\rho_1h_1=\\rho_2h_2')}</div>
<div class="vd"><b>Ví dụ:</b> dầu ${m('\\rho_1=800\\ \\mathrm{kg/m^3}')} cao ${m('h_1=10\\ \\mathrm{cm}')}: cột nước ${m('h_2=800\\cdot10/1000=8\\ \\mathrm{cm}')}.</div>
<h3><i>2</i>Lực đẩy Archimedes (mở rộng)</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li>Mặt dưới của vật sâu hơn mặt trên nên bị ép mạnh hơn; hiệu áp lực ${m('\\Delta p\\cdot S=\\rho_\\ell gHS')} là lực đẩy hướng lên.</li>
<li>Vật đặc (${m('\\rho_{\\mathrm v}')}: của vật) thả vào chất lỏng: ${m('\\rho_{\\mathrm v}\\lt\\rho_\\ell')} thì nổi; ${m('\\rho_{\\mathrm v}\\gt\\rho_\\ell')} thì chìm; bằng nhau thì lơ lửng. Sắt chìm trong nước nhưng nổi trên thuỷ ngân.</li>
<li>Vật nổi, đứng yên: ${m('F_A=P')}.</li>
</ul></div>${H.archimedes('Khối chìm hẳn: mặt trên sâu h<sub>1</sub>, mặt dưới sâu h<sub>2</sub>.')}</div>
<div class="fx"><div class="ten">Lực đẩy Archimedes</div>${m('F_A=\\rho_\\ell\\, g\\, V_{\\text{chìm}}')} &nbsp;<span class="hint">${m('V_{\\text{chìm}}')}: thể tích phần vật chìm (m³)</span></div>
<div class="vd"><b>Ví dụ:</b> khúc gỗ ${m('2\\ \\mathrm{dm^3}')} nặng 12 N nổi, phần chìm ${m('1{,}2\\cdot10^{-3}\\ \\mathrm{m^3}')}: ${m('F_A=1000\\cdot10\\cdot1{,}2\\cdot10^{-3}=12\\ \\mathrm N=P')}. Thế cả ${m('2\\ \\mathrm{dm^3}')} ra 20 N là sai.</div>
<h3><i>3</i>Ba cái bẫy hay sập</h3>${tag('3·3')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Nhiều nước thì đáy chịu áp suất lớn.”</b> Áp suất ở đáy chỉ theo ${m('\\rho')} và ${m('h')}; lượng nước, diện tích đáy, hình dạng bình không có trong ${m('\\rho gh')}. Bình loe miệng: nước ở chỗ loe tựa lên thành bình, áp lực lên đáy ${m('F=pS')} nhỏ hơn trọng lượng nước.</span></div>
<div class="trap"><span><b>“Quên ${m('p_a')}.”</b> Áp suất <b>tại</b> điểm (tuyệt đối): ${m('p_a+\\rho gh')}. Áp suất <b>do chất lỏng</b> hay số chỉ áp kế (áp suất dư): chỉ ${m('\\rho gh')}; ở mặt thoáng áp suất dư bằng 0.</span></div>
<div class="trap"><span><b>“Thế số chưa đổi đơn vị.”</b> ${m('1\\ \\mathrm{g/cm^3}=1000\\ \\mathrm{kg/m^3}')}; cm ra m; ${m('1\\ \\mathrm{cm^2}=10^{-4}\\ \\mathrm{m^2}')}; 1 lít ${m('=10^{-3}\\ \\mathrm{m^3}')} trước khi thế số.</span></div></div>
${ktn([4, 5, 6, 7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell, 6 câu Trả bài) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Khối lượng riêng là gì? Công thức, đơn vị, đổi g/cm³ ra kg/m³.', 4)}
${cot('<b>2.</b> Áp lực khác áp suất ở đâu? Công thức áp suất.', 4)}
${cot('<b>3.</b> Công thức áp suất tại điểm ở độ sâu h; h đo từ đâu? Hai điểm cùng độ sâu thì sao?', 4)}
${cot('<b>4.</b> Bình thông nhau: một chất lỏng thì sao, hai chất lỏng không hoà tan thì sao?', 4)}
${cot('<b>5.</b> Lực đẩy Archimedes: công thức, hướng; điều kiện vật nổi.', 4)}
${cot('<b>6.</b> Vì sao áp suất ở đáy không phụ thuộc hình dạng bình và lượng chất lỏng?', 4)}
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
<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>${thuThach([
    ['★', `Sỏi 54 g thả vào bình chia độ, nước dâng thêm 20 cm³. <span class="nw">Khối lượng riêng của sỏi: ${m('\\rho=')} <span class="fill" style="min-width:20mm"></span> kg/m³</span>`, 0],
    ['★★', `Ống chữ U chứa nước; rót vào một nhánh cột dầu ${u('\\rho=800\\ \\mathrm{kg/m^3}')} cao 15 cm. Mặt dầu cao hơn mặt nước ở nhánh kia bao nhiêu?`, 3],
    ['★★★', `Hình bên: mặt nước trong bồn cao hơn vòi tầng 1 là 20 m; vòi tầng 6 cao hơn vòi tầng 1 là 15 m. Tính áp suất dư ở hai vòi khi khoá. Máy giặt ở tầng 6 cần áp suất dư ít nhất ${u('0{,}3\\cdot10^5\\ \\mathrm{Pa}')}: bồn có đủ cao không?`, 5],
  ])}</div>${H.bonMai('Bồn trên mái, ống xuống vòi tầng 1 và tầng 6.')}</div>
<h3><i>3</i>Mô phỏng PhET</h3>
${phet([
    ['density', 'Khối lượng riêng (mô phỏng gọi là “mật độ”, đơn vị kg/L; 1 kg/L = 1000 kg/m³)', wl('Chọn Gỗ: nổi hay chìm? Dự đoán:', 1) + wl('Đổi khối lượng, thể tích: mật độ', 1) + wl('Nổi hay chìm phụ thuộc so sánh:', 1)],
    ['under-pressure', 'Áp suất chất lỏng: kéo áp kế xuống bể', wl('Dự đoán: xuống sâu gấp đôi thì', 1) + wl('Thấy (khí quyển Có/Không, đổi chất lỏng):', 2)],
  ])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT (E1); ví dụ để trống cho giáo viên giải mẫu trên lớp -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Khối lượng riêng và áp suất ${m('p=F/S')}&nbsp;★</h3>${tag('7·1')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần I', `Một khối kim loại hình hộp chữ nhật kích thước ${nw('3,0 cm × 4,0 cm × 15 cm')}, khối lượng 1,26 kg, đặt trên mặt bàn nằm ngang. Lấy ${u('g=10\\ \\mathrm{m/s^2}')}. Khi dựng đứng khối trên mặt nhỏ nhất (${nw('3,0 cm × 4,0 cm')}), áp suất khối ép lên mặt bàn là`
  + p1([u('1{,}05\\ \\mathrm{Pa}'), u('1050\\ \\mathrm{Pa}'), u('2100\\ \\mathrm{Pa}'), u('10\\,500\\ \\mathrm{Pa}')]), 0)}${H.khoiHop('Cùng một khối, hai cách đặt trên bàn.')}</div>
${tl('Phần I', `Một khối sắt hình hộp kích thước ${nw('2,0 cm × 5,0 cm × 12 cm')}, khối lượng 936 g. Khối lượng riêng của sắt là`
  + p1([u('7{,}8\\ \\mathrm{kg/m^3}'), u('780\\ \\mathrm{kg/m^3}'), u('7800\\ \\mathrm{kg/m^3}'), u('78\\,000\\ \\mathrm{kg/m^3}')]), chon())}
<h3><i>2</i>Dạng 2 · Áp suất chất lỏng theo độ sâu ${m('p=\\rho gh')}&nbsp;★</h3>${tag('7·2')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần III', `Một bể chứa dầu hoả có khối lượng riêng ${u('0{,}80\\ \\mathrm{g/cm^3}')}, mực dầu cao 2,5 m. Ở đáy bể có một nắp van diện tích ${u('20\\ \\mathrm{cm^2}')}. Lấy ${u('g=10\\ \\mathrm{m/s^2}')}. Chỉ xét áp suất do dầu gây ra. Áp lực của dầu lên nắp van là bao nhiêu niutơn?`, 5)}${H.beDau('Bể dầu, nắp van ở đáy.')}</div>
${tl('Phần III', `Một hồ nước sâu 3,0 m. Ở đáy hồ có một ô kính tròn đường kính 20 cm. Lấy ${u('g=10\\ \\mathrm{m/s^2}')}. Chỉ xét áp suất do nước gây ra. Áp lực của nước lên ô kính là bao nhiêu niutơn? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, lines(4) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Áp suất tuyệt đối và áp suất dư ★★</h3>${tag('8·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Một thùng hình trụ cao 1,8 m, miệng hở, đựng đầy nước. Áp suất khí quyển ${u('1{,}0\\cdot10^5\\ \\mathrm{Pa}')}; lấy ${u('g=10\\ \\mathrm{m/s^2}')}. Điểm A trong nước cách <b>đáy</b> thùng 50 cm; áp kế gắn tại A đo áp suất dư.</div>${H.thungA('Thùng hở, đầy nước. A cách đáy 50 cm.')}</div>`
  + p2(['Áp suất do nước gây ra ở đáy thùng là 18 000 Pa.',
        `Áp suất tuyệt đối tại đáy thùng là ${u('1{,}18\\cdot10^5\\ \\mathrm{Pa}')}.`,
        'Số chỉ của áp kế gắn tại A là 5000 Pa.',
        `Điểm B có áp suất tuyệt đối ${u('1{,}12\\cdot10^5\\ \\mathrm{Pa}')} nằm sâu 1,2 m dưới mặt thoáng.`]), 4)}
${tl('Phần II', `Một thợ lặn ở độ sâu 20 m trong nước biển có khối lượng riêng ${u('1030\\ \\mathrm{kg/m^3}')}. Áp suất khí quyển ${u('1{,}0\\cdot10^5\\ \\mathrm{Pa}')}; ${u('1\\ \\mathrm{atm}=1{,}013\\cdot10^5\\ \\mathrm{Pa}')}; lấy ${u('g=10\\ \\mathrm{m/s^2}')}.`
  + p2([`Áp suất dư tại chỗ thợ lặn là ${u('2{,}06\\cdot10^5\\ \\mathrm{Pa}')}.`,
        `Áp suất tuyệt đối tại chỗ thợ lặn là ${u('2{,}06\\cdot10^5\\ \\mathrm{Pa}')}.`,
        'Áp suất tuyệt đối tại chỗ thợ lặn xấp xỉ 3,02 atm.',
        'Khi thợ lặn nổi lên độ sâu 10 m, áp suất tuyệt đối tại chỗ thợ lặn giảm còn một nửa.']), lines(3))}
<h3><i>4</i>Dạng 4 · Bình thông nhau chứa hai chất lỏng ★★★</h3>${tag('8·2')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần III', `Một ống chữ U tiết diện đều, hai đầu hở, chứa thuỷ ngân (${u('13\\,600\\ \\mathrm{kg/m^3}')}). Rót nước vào nhánh trái, tạo cột nước cao 20,4 cm tính từ mặt phân cách nước – thuỷ ngân. Hai chất lỏng đứng yên. Mặt nước ở nhánh trái cao hơn mặt thuỷ ngân ở nhánh phải bao nhiêu xentimét? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, 6)}${H.uHg('Nước nằm trên thuỷ ngân ở nhánh trái; hai nhánh hở.')}</div>
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${tl('Phần III', `Một ống chữ U tiết diện đều, hai đầu hở, chứa nước. Rót dầu ăn (${u('920\\ \\mathrm{kg/m^3}')}) vào nhánh trái, tạo cột dầu cao 12 cm tính từ mặt phân cách dầu – nước. Mặt dầu ở nhánh trái cao hơn mặt nước ở nhánh phải bao nhiêu xentimét? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(4) + p3())}${H.uDau('Dầu nổi trên nước ở nhánh trái; hai nhánh hở.')}</div>
<h3><i>5</i>Dạng 5 · Lực đẩy Archimedes, vật nổi và chìm hẳn ★★★</h3>${tag('9·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Một khối gỗ hình hộp đáy ${nw('20 cm × 20 cm')}, cao 10 cm, khối lượng 2,4 kg, được thả vào nước sao cho đáy nằm ngang. Lấy ${u('g=10\\ \\mathrm{m/s^2}')}. Bể đủ rộng để mực nước coi như không đổi.</div>${H.goNoi()}</div>`
  + p2([`Khối lượng riêng của gỗ là ${u('600\\ \\mathrm{kg/m^3}')}.`,
        'Khi khối gỗ nổi đứng yên, lực đẩy Archimedes tác dụng lên khối là 40 N.',
        'Phần khối gỗ chìm trong nước cao 6,0 cm.',
        'Để khối gỗ vừa chìm hẳn, cần đặt lên mặt trên của khối một vật nhỏ có khối lượng tối thiểu 1,6 kg.']), 5)}
${tl('Phần II', `Một vật đặc bằng nhôm (${u('2700\\ \\mathrm{kg/m^3}')}), thể tích ${u('200\\ \\mathrm{cm^3}')}, treo vào lực kế rồi nhúng chìm hẳn trong nước. Lấy ${u('g=10\\ \\mathrm{m/s^2}')}; thuỷ ngân có khối lượng riêng ${u('13\\,600\\ \\mathrm{kg/m^3}')}.`
  + p2(['Trọng lượng của vật là 5,4 N.',
        'Lực đẩy Archimedes của nước tác dụng lên vật là 2,0 N.',
        'Khi vật chìm hẳn trong nước và đứng yên, lực kế chỉ 7,4 N.',
        'Thả vật vào một chậu thuỷ ngân thì vật nổi.']), lines(3))}
<h3><i>6</i>Bài tổng hợp: bể cá</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1, 2, 3, 5', `<div class="fig-side" style="grid-template-columns:1fr 36mm"><div>Bể cá thành thẳng đứng, đáy hình chữ nhật ${nw('60 cm × 40 cm')}, chứa nước cao 50 cm. Áp suất khí quyển ${u('1{,}0\\cdot10^5\\ \\mathrm{Pa}')}; lấy ${u('g=10\\ \\mathrm{m/s^2}')}.</div>${H.beCa('Bể cá nhìn từ phía trước.')}</div>`
  + p2(['Khối lượng nước trong bể là 120 kg.',
        'Áp suất tại đáy bể (kể cả áp suất khí quyển) là 5000 Pa.',
        'Áp lực của nước lên đáy bể là 1200 N.',
        `Thả vào bể một khối nhựa đặc (${u('800\\ \\mathrm{kg/m^3}')}) thể tích ${u('500\\ \\mathrm{cm^3}')}; khi khối nổi đứng yên, lực đẩy Archimedes lên khối là 4,0 N.`]), lines(5))}
<div class="dap"><b>Đáp án phần tự làm (bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: C &nbsp;|&nbsp; D2: 942 &nbsp;|&nbsp; D3: a) Đúng · b) Sai · c) Đúng · d) Sai &nbsp;|&nbsp; D4: 0,96 &nbsp;|&nbsp; D5: a) Đúng · b) Đúng · c) Sai · d) Đúng &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Đúng</div>
${foot(9)}</section>`;
};
