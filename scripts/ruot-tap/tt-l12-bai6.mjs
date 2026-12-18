// Bố cục TÓM TẮT cho ruột tập VL12 Bài 6 · Định luật Boyle. Định luật Charles (lesson 7) — theo mẫu bai14-tomtat.mjs (bài 17 VL12), brief BRIEF-tom-tat.md.
// Nguồn: content/lesson-samples/l12-boyle-charles/theory.src.html (bản khớp SGK KNTT 17/12, ứng với SGK Bài 9 + 10: thêm lập luận V = V0(1 + t/273),
// định nghĩa khí lí tưởng, đồ thị p theo 1/V) + scripts/data/bai-tap-mau/7.json (5 dạng). Hình: hinh-l12-bai6.mjs (dùng lại hình bản cũ).
// Kiểm tra nhanh: câu 1–6 chép tl-quiz của bài, câu 7 là câu "Thử sức: đổi số, đổi quá trình" sau bài toán mẫu; không in đáp án.
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026:
//   D1 B (4,0·10⁴ Pa) · D2 77 (°C) · D3 Đ Đ S Đ · D4 2,4 (atm) · D5 37,377 → 37,4 (cm) · tổng hợp Đ Đ Đ S (3,0 atm; 1,2 lần; 0,96 lít < 2,4 lít).
//   Ví dụ (không in đáp án): D1 3,0·10⁵ Pa · D2 90 cm³ · D3 Đ S Đ Đ · D4 1,6 lít · D5 48 cm. Thử thách ★ 3,0·10⁵ Pa · ★★ 3,0 lít.
import { hinhL12b6 as H } from './hinh-l12-bai6.mjs';

export const traTT = 'thông số, kenvin, đổi đơn vị 1·1 · Boyle, đồ thị p–V 1·2 · Charles, đồ thị V–T 2·2 · cột thuỷ ngân 2·3 · bẫy 3·1 · bài toán mẫu 3·2 · dạng 1–2 → 7·1 · dạng 3 → 8·1 · dạng 4 → 8·2 · dạng 5 → 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag, off } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const P = (n) => n + off;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s, d) => nw(m(`${s}\\ \\mathrm{${d}}`));
  const dC = (s) => nw(m(`${s}\\ ^\\circ\\mathrm C`));
  const lit = (s) => nw(`${m(s)} lít`);
  const p0 = nw(m('p_0=760\\ \\mathrm{mmHg}'));
  const KTN = {
    1: { de: `Nhiệt độ ${dC('27')} ứng với bao nhiêu kenvin?`, ops: [`${u('27', 'K')}, vì hai thang chỉ khác tên gọi.`, `${u('327', 'K')}.`, `${u('246', 'K')}.`, `${u('300', 'K')}.`], doc: true },
    2: { de: `Khí ở ${m('p_1=2{,}0\\ \\mathrm{atm}')}, ${nw(m('V_1=3{,}0')+' lít')}. Nén đẳng nhiệt cho thể tích còn ${lit('1{,}5')} thì ${m('p_2')} bằng`, ops: [`${u('1{,}0', 'atm')}, vì thể tích giảm thì áp suất cũng giảm.`, `${u('2{,}0', 'atm')}, vì khối lượng khí không đổi.`, `${u('4{,}0', 'atm')}.`, `${u('6{,}0', 'atm')}.`], doc: true },
    3: { de: 'Về thí nghiệm đo chiều dài cột khí theo nhiệt độ ở trên, phát biểu nào sau đây <b>sai</b>?', ops: ['Nước nóng hơn thì cột khí dài hơn.', `${m('\\ell/T')} gần không đổi, nên ${m('V')} tỉ lệ thuận với ${m('T')}.`, `Phân tử chạy nhanh hơn nên khí dãn, giữ ${m('p')} bằng áp suất ngoài.`, `Thí nghiệm chứng minh ${m('V=0')} khi ${nw(m('T=0')+' K')}.`], doc: true },
    4: { de: `Một lượng khí biến đổi sao cho ${m('pV')} luôn không đổi. Đó là quá trình nào?`, ops: ['Đẳng nhiệt, vì nhiệt độ được giữ không đổi.', 'Đẳng tích, vì thể tích không đổi.', 'Đẳng áp, vì áp suất không đổi.'], doc: true },
    5: { de: `Nung nóng đẳng áp một lượng khí từ ${dC('20')} lên ${dC('40')} thì thể tích`, ops: [`tăng gấp đôi, vì ${m('40')} gấp đôi ${m('20')}.`, `giảm còn khoảng ${m('0{,}94')} lần.`, 'không đổi, vì áp suất giữ nguyên.', `tăng khoảng ${m('1{,}07')} lần.`], doc: true },
    6: { de: `Trên đồ thị ${m('p')}–${m('V')}, hai đường đẳng nhiệt của cùng một lượng khí nằm cạnh nhau. Đường nằm xa gốc toạ độ hơn ứng với`, ops: ['nhiệt độ thấp hơn, vì khí bị nén nhiều hơn.', 'nhiệt độ cao hơn.', 'khối lượng khí lớn hơn.', 'nhiệt độ như nhau, vì đều là đường đẳng nhiệt.'], doc: true },
    7: { de: `Xilanh kín có pittông trượt tự do nên áp suất khí luôn là ${u('1{,}5', 'atm')}; ban đầu khí có thể tích ${lit('4{,}0')}, nhiệt độ ${u('300', 'K')}. Nung khí tới ${u('400', 'K')} rồi để nguội trở lại ${u('300', 'K')}. Cuối cùng khí có thể tích`, ops: [`${lit('5{,}3')}, vì lấy ${m('4{,}0\\cdot\\tfrac{400}{300}')}.`, `${lit('4{,}0')}, vì nhiệt độ và áp suất cuối bằng lúc đầu.`, `${lit('3{,}0')}.`, `${lit('2{,}0')}.`], doc: true },
  };
  const ktn = ktnTu(KTN);

  return `
<!-- TRANG 1: mục tiêu, dự đoán, thông số trạng thái, định luật Boyle -->
<section class="page">
${head('BÀI 9–10. Định luật Boyle, định luật Charles', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu ba <b>thông số trạng thái</b> của một lượng khí; thế nào là <b>đẳng quá trình</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Phát biểu, viết hệ thức định luật <b>Boyle</b>, <b>Charles</b>; đọc đường đẳng nhiệt, đẳng áp</div>
<div style="margin:.3mm 0"><span class="ck"></span>Đổi nhiệt độ ra <b>kenvin</b>; đổi đơn vị áp suất, thể tích; tính áp suất khí bị cột thuỷ ngân giam</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 40mm"><div>
<p style="margin:0 0 1mm">Bịt đầu ra của bơm xe đạp. Ấn cán bơm <b>thật chậm</b> (nhiệt độ khí coi như không đổi) cho thể tích khí trong thân bơm giảm còn một nửa. Áp suất khí thay đổi thế nào?</p>
<div class="opt"><span class="b">A</span><span>Giảm còn một nửa, vì khí bị dồn vào chỗ chật</span></div>
<div class="opt"><span class="b">B</span><span>Không đổi, vì lượng khí vẫn thế</span></div>
<div class="opt"><span class="b">C</span><span>Tăng gấp đôi</span></div>
<div class="opt"><span class="b">D</span><span>Tăng gấp bốn</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.bomXe()}</div>
<h3><i>3</i>Thông số trạng thái · Nhiệt độ tuyệt đối</h3>${tag('1·1')}
<div class="tt-ly">
<ul>
<li>Trạng thái của một lượng khí xác định bằng ba <b>thông số trạng thái</b>: áp suất ${m('p')} (đo bằng áp kế), thể tích ${m('V')}, nhiệt độ ${m('T')} (đo bằng nhiệt kế).</li>
<li>Khí chuyển từ trạng thái này sang trạng thái khác: một <b>quá trình biến đổi trạng thái</b>.</li>
<li>Quá trình có một thông số không đổi là <b>đẳng quá trình</b>: đẳng nhiệt (giữ ${m('T')}), đẳng áp (giữ ${m('p')}), đẳng tích (giữ ${m('V')}).</li>
</ul>
<div class="fx"><div class="ten">Nhiệt độ tuyệt đối</div><div class="big">${m('T=t+273')}</div>
<ul class="dn"><li><span class="ky">${m('T')}</span><span>nhiệt độ tuyệt đối (K, kenvin)</span></li><li><span class="ky">${m('t')}</span><span>nhiệt độ theo thang Celsius (°C)</span></li></ul></div>
<table class="gon"><tr><th style="width:24mm">Đại lượng</th><th>Đổi đơn vị</th></tr>
<tr><td>Áp suất</td><td>${nw(m('1\\ \\mathrm{atm}=760\\ \\mathrm{mmHg}=1{,}013\\cdot10^5\\ \\mathrm{Pa}'))}; ${nw(m('1\\ \\mathrm{bar}=10^5\\ \\mathrm{Pa}'))}; ${nw(m('1\\ \\mathrm{Pa}=1\\ \\mathrm{N/m^2}'))}</td></tr>
<tr><td>Thể tích</td><td>${nw(`1&nbsp;lít ${m('=1\\ \\mathrm{dm^3}=10^{-3}\\ \\mathrm{m^3}')}`)}; ${nw(m('1\\ \\mathrm{ml}=1\\ \\mathrm{cm^3}'))}</td></tr></table>
</div>
${ktn([1])}
<h3><i>4</i>Định luật Boyle · Quá trình đẳng nhiệt</h3>${tag('1·2')}
<div class="tt-ly">
<ul>
<li><b>Làm:</b> nhốt khí trong xilanh có áp kế, ấn pittông thật chậm; mỗi lần dừng lại đọc ${m('V')} và ${m('p')}.</li>
</ul>
<table class="gon"><tr><th>Lần đo</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr>
<tr><td>${m('V')} (ml)</td><td>8,0</td><td>6,0</td><td>5,0</td><td>4,0</td><td>3,0</td></tr>
<tr><td>${m('p')} (kPa)</td><td>100</td><td>142</td><td>170</td><td>215</td><td>267</td></tr>
<tr><td>${m('pV')} (kPa·ml)</td><td>800</td><td>852</td><td>850</td><td>860</td><td>801</td></tr></table>
<ul>
<li><b>Thấy:</b> ${m('V')} giảm thì ${m('p')} tăng; tích ${m('pV')} gần không đổi, lệch tối đa khoảng 8&nbsp;% (đọc vạch chia sai ${nw(m('\\pm0{,}2')+' ml')}, ma sát pittông, hơi nóng từ tay). Ghi ${nw(m('pV\\approx8{,}3\\cdot10^2')+' kPa·ml')}, sai số 5&nbsp;%.</li>
<li>Vẽ ${m('p')} theo ${m('1/V')} thì các điểm gần thẳng hàng trên một đường qua gốc.</li>
</ul>
<div class="fx"><div class="ten">Định luật Boyle</div>Một lượng khí xác định, nhiệt độ không đổi (đẳng nhiệt): áp suất tỉ lệ nghịch với thể tích.
<div class="fxl">${m('pV=\\mathrm{const}\\qquad p_1V_1=p_2V_2')}</div>
<ul class="dn"><li><span class="ky">${m('p,\\ V')}</span><span>áp suất, thể tích khí; ${m('p_1,\\ p_2')} cùng đơn vị, ${m('V_1,\\ V_2')} cùng đơn vị</span></li><li><span class="ky">${m('1,\\ 2')}</span><span>trạng thái đầu, trạng thái sau</span></li></ul></div>
</div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Đường đẳng nhiệt</b> trên đồ thị ${m('p')}–${m('V')} là một nhánh <b>hypebol</b>; nhiệt độ càng cao, đường càng xa gốc toạ độ.</li>
<li><b>Điều kiện áp dụng:</b> định luật gần đúng; khí thực chỉ tuân theo khi áp suất không quá cao, nhiệt độ không quá thấp. Khí tuân theo đúng định luật Boyle và Charles là <b>khí lí tưởng</b>.</li>
<li><b>Ví dụ:</b> khí trong bơm ${u('1{,}0', 'atm')}, ${lit('2{,}0')}, ấn chậm còn ${lit('1{,}0')}: ${m('p_2=\\dfrac{1{,}0\\cdot2{,}0}{1{,}0}=2{,}0\\ \\mathrm{atm}')}.</li>
</ul></div>${H.doThiPV()}</div>
${ktn([2])}
${foot(1)}</section>

<!-- TRANG 2: định luật Charles, cột thuỷ ngân -->
<section class="page">
${head('ĐỊNH LUẬT CHARLES · QUÁ TRÌNH ĐẲNG ÁP')}
<h3><i>1</i>Thí nghiệm: cột khí trong ống, áp suất không đổi</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li><b>Giả thuyết:</b> ở ${m('p')} không đổi, ${m('V')} tỉ lệ thuận với nhiệt độ tuyệt đối.</li>
<li><b>Làm:</b> ống hẹp một đầu kín, giọt dầu nhốt cột khí dài ${m('\\ell')}; ngâm ống lần lượt vào nước 0, 25, 50, ${dC('75')}, đợi hai phút rồi đo ${m('\\ell')}. Ống đều nên ${m('V')} tỉ lệ với ${m('\\ell')}; ${m('p')} luôn bằng áp suất khí quyển.</li>
</ul></div>${H.ongCharles()}</div>
<table class="gon"><tr><th>${m('t')} (°C)</th><th>0</th><th>25</th><th>50</th><th>75</th></tr>
<tr><td>${m('\\ell')} (cm)</td><td>10,0</td><td>10,9</td><td>11,9</td><td>12,9</td></tr>
<tr><td>${m('\\ell/T')} (cm/K)</td><td>0,0366</td><td>0,0366</td><td>0,0368</td><td>0,0371</td></tr></table>
<div class="tt-ly"><ul>
<li><b>Thấy:</b> nước càng nóng, cột khí càng dài; ${m('\\ell/T')} lệch nhau khoảng 1,3&nbsp;% (thước chia 1&nbsp;mm, ống không thật thẳng đứng, giọt dầu lệch vạch).</li>
<li><b>Rút ra:</b> ủng hộ giả thuyết. ${m('T')} tăng thì phân tử chạy nhanh hơn, khí dãn ra để ${m('p')} vẫn bằng áp suất ngoài.</li>
<li><b>Giới hạn:</b> chỉ đo từ 273&nbsp;K tới 348&nbsp;K; ${m('V=0')} ở 0&nbsp;K là đường kéo dài, không phải số đo.</li>
</ul></div>
${ktn([3])}
<h3><i>2</i>Định luật Charles</h3>${tag('2·2')}
<div class="tt-ly">
<div class="fx"><div class="ten">Định luật Charles</div>Một lượng khí xác định, áp suất không đổi (đẳng áp): thể tích tỉ lệ thuận với nhiệt độ tuyệt đối.
<div class="fxl">${m('\\dfrac{V}{T}=\\mathrm{const}\\qquad \\dfrac{V_1}{T_1}=\\dfrac{V_2}{T_2}')}</div>
<ul class="dn"><li><span class="ky">${m('V')}</span><span>thể tích khí (hai trạng thái cùng đơn vị)</span></li><li><span class="ky">${m('T')}</span><span>nhiệt độ tuyệt đối, bắt buộc tính bằng K</span></li></ul></div>
</div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Đường đẳng áp</b> trên đồ thị ${m('V')}–${m('T')} là đường thẳng, kéo dài đi qua gốc toạ độ; áp suất càng nhỏ, đường càng dốc (nằm cao hơn).</li>
<li>Charles đo được: nóng thêm ${dC('1')}, thể tích tăng thêm ${m('\\tfrac{1}{273}')} thể tích ${m('V_0')} ở ${dC('0')}: ${m('V=V_0\\big(1+\\tfrac{t}{273}\\big)')}. Đồ thị ${m('V')}–${m('t')} không qua gốc, kéo dài cắt trục ${m('t')} ở ${dC('-273')}, chọn làm 0&nbsp;K (độ không tuyệt đối).</li>
<li>Thay ${m('t=T-273')}: ${m('V=\\tfrac{V_0}{273}\\,T')}, tức ${m('V/T')} không đổi.</li>
<li><b>Ví dụ:</b> cột khí 10,0&nbsp;cm ở 273&nbsp;K, đun tới 323&nbsp;K: ${nw(m('\\ell_2=10{,}0\\cdot\\tfrac{323}{273}=11{,}8')+' cm')} (đo được 11,9&nbsp;cm).</li>
</ul></div>${H.doThiVT()}</div>
<h3><i>3</i>Mở rộng: áp suất khí bị cột thuỷ ngân giam</h3>${tag('2·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li>Cột thuỷ ngân cao ${m('h')} (mm) gây thêm áp suất ${nw(m('h')+' mmHg')}. Áp suất khí quyển trung bình ${p0}; ${m('h')} và ${m('p_0')} cùng đơn vị.</li>
<li>Miệng ống hướng lên: ${m('p=p_0+h')}. Miệng hướng xuống: ${m('p=p_0-h')}. Ống nằm ngang: ${m('p=p_0')}.</li>
<li>Bịt kín hai đầu, cột thuỷ ngân nằm giữa hai lượng khí: áp suất khí dưới = áp suất khí trên + ${m('h')}.</li>
<li>Ống tiết diện đều nên ${m('V\\sim\\ell')}: định luật Boyle viết thành ${m('p_1\\ell_1=p_2\\ell_2')}.</li>
<li>Cột nước: ${nw(m('13{,}6')+' mm')} nước tương đương 1&nbsp;mmHg. Pittông diện tích ${m('S')} chịu lực ${m('F')}: ${m('p=p_0\\pm\\tfrac{F}{S}')} (nén thêm lấy dấu +).</li>
</ul></div>${H.haiOng()}</div>
<div class="vd"><b>Ví dụ:</b> ống hở phía trên, cột thuỷ ngân 50&nbsp;mm: ${nw(m('p=760+50=810')+' mmHg')}, không phải 710&nbsp;mmHg (710&nbsp;mmHg là ống hở phía dưới).</div>
${foot(2)}</section>

<!-- TRANG 3: bẫy, bài toán mẫu giải đủ -->
<section class="page">
${head('BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Đẳng nhiệt thì thể tích không đổi.”</b> Tên quá trình là thông số được giữ: đẳng nhiệt giữ ${m('T')}, còn ${m('p')} và ${m('V')} đều đổi; đẳng tích mới giữ ${m('V')}.</span></div>
<div class="trap"><span><b>“Lấy tỉ số hai nhiệt độ °C.”</b> ${dC('7')} → ${dC('77')} trông như gấp 11 lần, nhưng 280&nbsp;K → 350&nbsp;K chỉ tăng 25&nbsp;%, nên thể tích cũng chỉ tăng 25&nbsp;%. Đổi ra K rồi mới lập tỉ số.</span></div>
<div class="trap"><span><b>“Đọc nhầm hai đồ thị.”</b> Đọc tên hai trục trước khi đọc dạng đường: thẳng qua gốc trên ${m('V')}–${m('T')} là đẳng áp; đẳng nhiệt trên ${m('p')}–${m('V')} là hypebol.</span></div></div>
${ktn([4, 5, 6])}
<h3><i>2</i>Bài toán mẫu: nén và nung khí trong xilanh y tế</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div>
<p style="margin:0 0 1mm">Xilanh y tế nhốt ${u('60', 'ml')} không khí ở ${u('1{,}0\\cdot10^5', 'Pa')} và ${dC('27')}. <b>a)</b> Bịt kín đầu xilanh, ấn pittông từ từ (nhiệt độ không đổi) cho thể tích còn ${u('25', 'ml')}. Tính áp suất khí. <b>b)</b> Đưa pittông về ${u('60', 'ml')}, nung khí tới ${dC('87')}, áp suất giữ không đổi. Thể tích tăng thêm bao nhiêu mililit? <b>c)</b> Ở ${dC('27')}, xilanh A có ${lit('6{,}0')}, ${u('0{,}6', 'atm')}, nén đẳng nhiệt tới ${lit('2{,}0')}; xilanh B cùng nhiệt độ có ${lit('4{,}0')}, ${u('0{,}8', 'atm')}, không bị nén. Khí trong xilanh nào có áp suất lớn hơn?</p>
<ul style="margin-top:0">
<li><b>Lời giải:</b> ${nw(m('V_1=60')+' ml')}, ${nw(m('T_1=27+273=300')+' K')}, ${nw(m('p_1=1{,}0\\cdot10^5')+' Pa')}.</li>
<li>a) Nhiệt độ không đổi: Boyle. ${nw(m('p_2=\\dfrac{p_1V_1}{V_2}=\\dfrac{1{,}0\\cdot10^5\\cdot60}{25}=2{,}4\\cdot10^5')+' Pa')}.</li>
<li>b) Áp suất không đổi: Charles. ${nw(m('T_2=360')+' K')}, ${nw(m('V_2=60\\cdot\\tfrac{360}{300}=72')+' ml')}, tăng thêm 12&nbsp;ml.</li>
<li>c) A: ${nw(m('p=\\tfrac{0{,}6\\cdot6{,}0}{2{,}0}=1{,}8')+' atm')}, lớn hơn B (0,8&nbsp;atm).</li>
</ul></div>${H.xilanh()}</div>
<ul><li><b>Tự kiểm:</b> ${m('p_2V_2=p_1V_1=6{,}0\\cdot10^6')} Pa·ml; ở câu b, ${m('V/T')} trước và sau đều bằng 0,2 ml/K. Gặp chữ “không đổi”: khoanh thông số được giữ, chọn định luật; đổi ${m('T')} ra K, ${m('p')} và ${m('V')} hai trạng thái cùng đơn vị.</li></ul>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Ba thông số trạng thái? Thế nào là đẳng quá trình? Đổi °C ra K thế nào?', 5)}
${cot('<b>2.</b> Phát biểu định luật Boyle; viết hệ thức cho hai trạng thái.', 5)}
${cot('<b>3.</b> Phát biểu định luật Charles; vì sao bắt buộc dùng kenvin?', 5)}
${cot('<b>4.</b> Đường đẳng nhiệt, đường đẳng áp có dạng gì? Hai đường đẳng nhiệt: đường nào nóng hơn?', 5)}
${cot(`<b>5.</b> Đổi ${m('1\\ \\mathrm{atm}')} ra Pa và mmHg. Ống hở phía trên, cột Hg 200&nbsp;mm, ${nw(m('p_0=760')+' mmHg')}: áp suất khí?`, 4)}
${cot('<b>6.</b> Đề có chữ “không đổi”: chọn định luật thế nào? Đổi gì trước khi thay số?', 4)}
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
    ['★', `Nén đẳng nhiệt khí ở ${u('1{,}0\\cdot10^5', 'Pa')}, ${u('300', 'K')}, ${lit('6{,}0')} cho còn ${lit('2{,}0')}. Áp suất khí bằng bao nhiêu?`, 2],
    ['★★', `Giữ áp suất ${u('3{,}0\\cdot10^5', 'Pa')}, nung lượng khí đó (${lit('2{,}0')}) từ ${u('300', 'K')} lên ${u('450', 'K')}. Thể tích bằng bao nhiêu?`, 2],
    ['★★★', 'Bơm xe bằng tay, ấn vài chục lần thì thân bơm nóng lên và cán bơm nặng tay hơn mức định luật Boyle dự đoán. Vì sao?', 4],
  ])}
<h3><i>3</i>Mô phỏng PhET</h3>
${phet([['gas-properties', 'Tính chất chất khí (màn hình Khí lý tưởng)',
    `<div class="nd2">Bơm khoảng 50 hạt; ở mục Đại lượng không đổi chọn Nhiệt độ (T); tích ô Bề rộng. Kéo thành trái cho bề rộng còn một nửa, đọc áp kế; lặp lại với vài bề rộng, nhân áp suất với bề rộng.</div>` + wl('Dự đoán:', 1) + wl('Thấy:', 2)]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT (B3–B11, E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Nén khí ở nhiệt độ không đổi (Boyle) ★</h3>${tag('7·1')}
${vd('Phần I', `Thân một bơm xe đạp được bịt kín đầu ra, bên trong có ${u('240', 'cm^3')} không khí ở áp suất ${u('1{,}0\\cdot10^5', 'Pa')}. Ấn cán bơm thật chậm cho thể tích khí còn ${u('80', 'cm^3')}; nhiệt độ khí không đổi. Áp suất khí lúc này là`
  + p1([u('3{,}3\\cdot10^4', 'Pa.'), u('1{,}0\\cdot10^5', 'Pa.'), u('2{,}4\\cdot10^5', 'Pa.'), u('3{,}0\\cdot10^5', 'Pa.')]), 0)}
${tl('Phần I', `Xilanh bịt kín chứa ${u('50', 'cm^3')} khí ở ${u('1{,}0\\cdot10^5', 'Pa')}. Kéo pittông thật chậm (nhiệt độ không đổi) cho thể tích khí thành ${u('125', 'cm^3')}. Áp suất khí lúc này là`
  + p1([u('2{,}5\\cdot10^5', 'Pa.'), u('4{,}0\\cdot10^4', 'Pa.'), u('6{,}0\\cdot10^4', 'Pa.'), u('1{,}0\\cdot10^5', 'Pa.')]), chon())}
<h3><i>2</i>Dạng 2 · Nung đẳng áp, đổi sang kenvin (Charles) ★★</h3>${tag('7·2')}
${vd('Phần III', `Một xilanh đặt thẳng đứng, miệng hướng lên, có pittông nhẹ trượt không ma sát; phía trên pittông thông với khí trời nên áp suất khí trong xilanh không đổi. Ban đầu khí chiếm ${u('450', 'cm^3')} ở ${dC('17')}. Đặt xilanh vào chậu nước nóng cho khí nóng đều tới ${dC('75')}. Thể tích khí tăng thêm bao nhiêu ${m('\\mathrm{cm^3}')}? Lấy ${m('T=t+273')}.`, 4)}
${tl('Phần III', `Xilanh có pittông trượt tự do chứa ${u('600', 'cm^3')} khí ở ${dC('7{,}0')}; áp suất khí không đổi. Phải nung khí tới nhiệt độ bao nhiêu độ C để thể tích khí là ${u('750', 'cm^3')}? Lấy ${m('T=t+273')}.`, lines(4) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Đọc đồ thị các đẳng quá trình ★★</h3>${tag('8·1')}
<div class="fig-side" style="grid-template-columns:1fr 44mm">${vd('Phần II', `Trên hệ trục ${m('V')}–${m('T')} (${m('V')} tính bằng lít, ${m('T')} tính bằng kenvin), một lượng khí xác định được vẽ hai đường (1) và (2), mỗi đường là đoạn thẳng kéo dài đi qua gốc toạ độ ${m('O')}. Tại ${u('300', 'K')}, điểm A trên đường (1) có ${lit('V=4')}, điểm B trên đường (2) có ${lit('V=6')}.`
  + p2(['Đường (1) và đường (2) đều là đường đẳng áp.',
        'Áp suất khí ở đường (2) lớn hơn ở đường (1).',
        `Tỉ số áp suất ${m('p_{(1)}/p_{(2)}=1{,}5')}.`,
        `Từ trạng thái B, nung đẳng áp khí tới ${u('450', 'K')} thì thể tích khí là ${lit('9')}.`]), 4)}${H.vtD3()}</div>
${tl('Phần II', `Trên hệ trục ${m('p')}–${m('V')}, hai đường đẳng nhiệt (1) và (2) của cùng một lượng khí. Ở cùng thể tích ${lit('2{,}0')}, đường (1) có ${u('p=3{,}0', 'atm')}, đường (2) có ${u('p=6{,}0', 'atm')}.`
  + p2(['Mỗi đường là một nhánh hypebol.',
        'Đường (2) nằm xa gốc toạ độ hơn đường (1).',
        'Nhiệt độ khí ở đường (1) cao hơn ở đường (2).',
        `Trên đường (2), khi thể tích khí là ${lit('4{,}0')} thì áp suất là ${u('3{,}0', 'atm')}.`]), lines(2))}
<h3><i>4</i>Dạng 4 · Hai giai đoạn nối tiếp ★★★</h3>${tag('8·2')}
${vd('Phần III', `Một xilanh kín có pittông chứa ${lit('3{,}0')} khí ở ${u('1{,}0', 'atm')} và ${dC('27')}. Giai đoạn 1: đẩy pittông thật chậm (nhiệt độ không đổi) đến khi áp suất đạt ${u('2{,}5', 'atm')}. Giai đoạn 2: giữ nguyên ${u('2{,}5', 'atm')} và nung khí tới ${dC('127')}. Thể tích khí sau giai đoạn 2 là bao nhiêu lít?`, 5)}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
${tl('Phần III', `Xilanh chứa ${lit('6{,}0')} khí ở ${u('1{,}5', 'atm')} và ${dC('27')}. Giai đoạn 1: giữ ${u('1{,}5', 'atm')}, làm lạnh khí tới ${dC('-73')}. Giai đoạn 2: nén đẳng nhiệt cho thể tích còn ${lit('2{,}5')}. Áp suất khí sau giai đoạn 2 là bao nhiêu atm?`, lines(4) + p3())}
<h3><i>5</i>Dạng 5 · Khí bị cột thuỷ ngân giam trong ống ★★★</h3>${tag('9·1')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần III', `Ống thuỷ tinh dài ${u('80', 'cm')}, tiết diện đều, một đầu kín. Đặt ống thẳng đứng, miệng hướng lên: cột thuỷ ngân cao ${u('20', 'cm')} giam ở đáy ống cột không khí dài ${u('28', 'cm')}; ${p0}. Lật nhẹ ống ${m('180^\\circ')} cho miệng hướng xuống; thuỷ ngân không chảy ra, nhiệt độ không đổi. Chiều dài cột khí sau khi lật là bao nhiêu xentimét?`, 6)}${H.latD5()}</div>
${tl('Phần III', `Ống thuỷ tinh dài ${u('60', 'cm')}, tiết diện đều, một đầu kín, đặt <b>nằm ngang</b>: cột thuỷ ngân dài ${u('15', 'cm')} giam cột khí dài ${u('30', 'cm')}; ${p0}. Dựng ống thẳng đứng, miệng hướng xuống; thuỷ ngân không chảy ra, nhiệt độ không đổi. Chiều dài cột khí lúc này là bao nhiêu xentimét? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(4) + p3())}
<h3><i>6</i>Bài tổng hợp: nén rồi nung khí trong xilanh</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1, 2, 4', `Một xilanh kín có pittông chứa ${lit('2{,}4')} khí ở ${u('1{,}0', 'atm')} và ${dC('27')}. Nén khí thật chậm (nhiệt độ không đổi) cho thể tích còn ${lit('0{,}80')}, sau đó giữ nguyên áp suất và nung khí tới ${dC('87')}. Lấy ${m('T=t+273')}.`
  + p2([`Trong giai đoạn nén, tích ${m('pV')} của khí không đổi.`,
        `Áp suất khí sau khi nén là ${u('3{,}0', 'atm')}.`,
        'Khi nung, thể tích khí tăng 1,2 lần.',
        'Thể tích khí cuối cùng lớn hơn thể tích khí ban đầu.']), lines(6))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: B &nbsp;|&nbsp; D2: 77 &nbsp;|&nbsp; D3: a) Đúng · b) Đúng · c) Sai · d) Đúng &nbsp;|&nbsp; D4: 2,4 &nbsp;|&nbsp; D5: 37,4 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
