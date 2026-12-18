// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL10 Bài 3 · Đơn vị và sai số trong vật lí (lesson 48).
// Nội dung theo content/lesson-samples/l10-thuc-hanh-sai-so/theory.src.html (bản khớp SGK KNTT 17/12) + scripts/data/bai-tap-mau/48.json (3 dạng).
// Bảng con lắc 5 lần đo lấy từ build_figs.py của bài (TC = 20,19; 19,85; 20,14; 19,94; 20,23 s). PhET: pendulum-lab bản tiếng Việt.
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai3.mjs → out/ruot-tap-vl10-bai3-tomtat.pdf
import { hinhL10b3 as H } from './hinh-l10-bai3.mjs';

export const traTT = 'đơn vị SI 1·1 · thứ nguyên 1·2 · loại sai số 2·1 · sai số tuyệt đối 2·2 · tỉ đối 2·3 · gián tiếp 3·1 · ghi kết quả 3·2 · bẫy 3·3 · bài mẫu 3·4 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const Ab = m('\\overline{A}'), dA = m('\\Delta A'), dl = m('\\delta A'), Adc = m('\\Delta A_{\\mathrm{dc}}');
  const pc = (s) => nw(m(s + '\\,\\%'));
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (Câu 1–7), không in đáp án
  const ktn = ktnTu({
    1: { de: 'Công thức nào chắc chắn sai?', ops: [m('v=at'), m('s=\\dfrac12 at^2'), m('s=vt+at'), m('v^2=2as')] },
    2: { de: `Từ bảng con lắc, sai số tuyệt đối ${m('\\Delta t')} của phép đo là`, ops: [nw('0,15 s'), nw('0,14 s'), nw('0,70 s'), nw('0,22 s')] },
    3: { de: `Đo cạnh hình lập phương được ${m('\\delta a=0{,}5\\,\\%')}. Sai số tỉ đối của thể tích ${m('V=a^3')} là`, ops: [pc('0{,}5'), pc('1{,}0'), pc('0{,}17'), pc('1{,}5')] },
    4: { de: `Đo chiều dài bàn nhiều lần được ${nw(m('\\overline{l}=1{,}5273\\ \\mathrm m'))} và ${nw(m('\\Delta l=0{,}004\\ \\mathrm m'))}. Cách ghi đúng là`, ops: [m('l=(1{,}5273\\pm0{,}004)\\ \\mathrm m'), m('l=(1{,}53\\pm0{,}004)\\ \\mathrm m'), m('l=(1{,}527\\pm0{,}004)\\ \\mathrm m'), m('l=1{,}527\\ \\mathrm m')], doc: true },
    5: { de: `Cân điện tử chưa chỉnh về số 0, luôn chỉ thừa ${nw('0,3 g')}. Cân vật 5 lần, lấy trung bình. Kết luận đúng là`, ops: [`Trung bình vẫn thừa khoảng ${nw('0,3 g')}; đo thêm không sửa được.`, 'Hết sai số, vì đã lấy trung bình.', `Độ lệch còn khoảng ${nw('0,06 g')}, vì chia cho 5.`, 'Đo thêm 100 lần thì độ lệch triệt tiêu.'], doc: true },
    6: { de: `Thước kẻ vạch ${nw('1 mm')} đo một lần: tấm bìa ${nw(m('(250{,}0\\pm0{,}5)\\ \\mathrm{mm}'))}, cục tẩy ${nw(m('(12{,}0\\pm0{,}5)\\ \\mathrm{mm}'))}. Phép đo nào chính xác hơn, vì sao?`, ops: ['Cục tẩy, vì vật nhỏ nên ít sai số.', `Như nhau, vì cùng ${m('\\Delta A=0{,}5\\ \\mathrm{mm}')}.`, `Cục tẩy, vì ${m('\\delta=0{,}2\\,\\%')} nhỏ hơn ${m('\\delta\\approx4{,}2\\,\\%')} của tấm bìa.`, `Tấm bìa, vì ${m('\\delta=0{,}2\\,\\%')} nhỏ hơn ${m('\\delta\\approx4{,}2\\,\\%')} của cục tẩy.`], doc: true },
    7: { de: 'Số nào có đúng 3 chữ số có nghĩa?', ops: [m('0{,}0035'), m('0{,}0350'), m('0{,}35'), m('1001')] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, đơn vị SI, thứ nguyên -->
<section class="page">
${head('BÀI 3 · ĐƠN VỊ VÀ SAI SỐ TRONG VẬT LÍ', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Dùng đơn vị <b>SI</b>, <b>thứ nguyên</b> để kiểm công thức</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính sai số <b>tuyệt đối</b>, <b>tỉ đối</b> của phép đo trực tiếp và gián tiếp</div>
<div style="margin:.3mm 0"><span class="ck"></span>Ghi kết quả ${m('A=\\overline{A}\\pm\\Delta A')} đúng <b>chữ số có nghĩa</b></div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Hai bạn cùng đo độ dày một cục tẩy. A dùng thước kẻ vạch ${nw('1 mm')}, đọc “${nw('12 mm')}”; B dùng thước điện tử, đọc “${nw('12,05 mm')}”. Hai con số khác nhau. Điều nào hợp lí nhất?</p>
<div class="opt"><span class="b">A</span><span>Một bạn chắc chắn đọc sai, vì kích thước thật chỉ có một con số</span></div>
<div class="opt"><span class="b">B</span><span>Cả hai có thể đúng: phép đo nào cũng có sai số, dụng cụ chia nhỏ hơn thì sát giá trị thật hơn</span></div>
<div class="opt"><span class="b">C</span><span>Bạn A chỉ cần ghi ${nw('12,00 mm')} là chính xác ngang bạn B</span></div>
<div class="opt"><span class="b">D</span><span>Thước kẻ hỏng vì không đọc được phần lẻ</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.haiThuoc('Cùng một cục tẩy, đo bằng hai dụng cụ.')}</div>
<h3><i>3</i>Đơn vị SI</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Hệ SI có <b>7 đơn vị cơ bản</b>; các đơn vị khác là <b>dẫn xuất</b>, phân tích được thành đơn vị cơ bản (tốc độ ${m('\\mathrm{m/s}')}, diện tích ${m('\\mathrm{m^2}')}).</li>
</ul>
<table class="gon"><tr><th>Đại lượng</th><th>Đơn vị</th><th>Đại lượng</th><th>Đơn vị</th></tr>
<tr><td>Chiều dài</td><td>mét (m)</td><td>Cường độ dòng điện</td><td>ampe (A)</td></tr>
<tr><td>Khối lượng</td><td>kilôgam (kg)</td><td>Lượng chất</td><td>mol (mol)</td></tr>
<tr><td>Thời gian</td><td>giây (s)</td><td>Cường độ ánh sáng</td><td>candela (cd)</td></tr>
<tr><td>Nhiệt độ</td><td>kelvin (K)</td><td></td><td></td></tr></table>
<ul>
<li><b>Tiếp đầu ngữ</b> hay dùng: giga ${m('10^{9}')} · mega ${m('10^{6}')} · kilo ${m('10^{3}')} · mili ${m('10^{-3}')} · micro ${m('10^{-6}')} · nano ${m('10^{-9}')}.</li>
</ul></div>
<div class="vd"><b>Ví dụ:</b> ${nw(m('12\\ \\mathrm{mm}=12\\cdot10^{-3}\\ \\mathrm m'))}; ${nw(m('36\\ \\mathrm{km/h}=\\dfrac{36\\cdot10^{3}}{3600}\\ \\mathrm{m/s}=10\\ \\mathrm{m/s}'))}.</div>
<h3><i>4</i>Thứ nguyên</h3>${tag('1·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Thứ nguyên</b> ${m('[X]')}: đơn vị của ${m('X')} phụ thuộc đơn vị cơ bản thế nào. Kí hiệu: ${m('\\mathrm L')} chiều dài · ${m('\\mathrm M')} khối lượng · ${m('\\mathrm T')} thời gian · ${m('\\mathrm I')} dòng điện · ${m('\\mathrm K')} nhiệt độ.</li>
</ul>
<ul style="margin-top:0">
<li>Hai vế của công thức, và các số hạng cộng, trừ với nhau, phải <b>cùng thứ nguyên</b>. Hệ số như ${m('\\tfrac12')}, ${m('2')} không có thứ nguyên.</li>
</ul></div>
<div class="vd"><b>Ví dụ:</b> kiểm ${m('s=vt')}: ${m('[v]=\\mathrm{L\\cdot T^{-1}}')} nên ${m('[vt]=\\mathrm{L\\cdot T^{-1}\\cdot T}=\\mathrm L=[s]')}, công thức hợp lệ.</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: phép đo, loại sai số, sai số tuyệt đối, tỉ đối -->
<section class="page">
${head('PHÉP ĐO VÀ SAI SỐ')}
<h3><i>1</i>Phép đo và các loại sai số</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Đo trực tiếp:</b> đọc ngay trên dụng cụ (cân khối lượng, bình chia độ). <b>Đo gián tiếp:</b> tính qua công thức từ các đại lượng đo trực tiếp (khối lượng riêng, tốc độ).</li>
</ul><ul style="margin-top:0">
<li><b>Sai số hệ thống:</b> lặp lại ở mọi lần đo, lệch cùng một phía; do dụng cụ chưa chỉnh về 0, do độ chia nhỏ nhất (ĐCNN).</li>
</ul><ul style="margin-top:0">
<li><b>Sai số dụng cụ</b> ${Adc} thường lấy bằng <b>nửa ĐCNN</b> (thước ${nw('1 mm')}: ${nw('0,5 mm')}), hoặc theo số nhà sản xuất ghi.</li>
</ul><ul style="margin-top:0">
<li><b>Sai số ngẫu nhiên:</b> do thao tác, phản xạ, yếu tố bên ngoài; các lần đo tản hai phía quanh trung bình. <b>Đo nhiều lần</b> chỉ giảm được loại này.</li>
</ul></div>${H.haiHang('Hai dãy năm lần đo; nét đứt là giá trị thật.')}</div>
<h3><i>2</i>Sai số tuyệt đối của phép đo trực tiếp</h3>${tag('2·2')}
<div class="fx"><div class="ten">Đo trực tiếp ${m('n')} lần</div>
<div class="fxl">${m('\\begin{aligned}\\overline{A}&=\\dfrac{A_1+A_2+\\dots+A_n}{n};\\quad \\Delta A_i=|\\overline{A}-A_i|\\\\ \\Delta A&=\\overline{\\Delta A}+\\Delta A_{\\mathrm{dc}}\\end{aligned}')}</div>
<ul class="dn"><li><span class="ky">${m('\\overline{\\Delta A}')}</span><span>trung bình các ${m('\\Delta A_i')}</span></li><li><span class="ky">${Adc}</span><span>sai số dụng cụ; mọi ${m('\\Delta')} cùng đơn vị với ${m('A')}</span></li></ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Chỉ đo <b>một lần</b>: ${m('\\Delta A=\\Delta A_{\\mathrm{dc}}')}. Phải đọc cả hai đầu thước thì sai số hai lần đọc cộng lại thành 1 ĐCNN.</li>
</ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Thí nghiệm:</b> con lắc đơn dài ${nw('1,000 m')}, đồng hồ số ĐCNN ${nw('0,01 s')} (${m('\\Delta t_{\\mathrm{dc}}=0{,}005\\ \\mathrm s')}); bấm thời gian ${m('t')} của 10 dao động, 5 lần.</li>
</ul></div>${H.diemDo('Năm lần đo thời gian 10 dao động (s).')}</div>
<table class="gon"><tr><th>Lần đo</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr>
<tr><td>${m('t')} (s)</td><td>20,19</td><td>19,85</td><td>20,14</td><td>19,94</td><td>20,23</td></tr>
<tr><td>${m('\\Delta t_i')} (s)</td><td>0,12</td><td>0,22</td><td>0,07</td><td>0,13</td><td>0,16</td></tr></table>
<div style="margin:.6mm 0 0">${m('\\overline{t}=\\dfrac{100{,}35}{5}=20{,}07\\ \\mathrm s')}. Tay bấm sớm, muộn cỡ ${nw('0,1–0,2 s')}: sai số ngẫu nhiên lấn át sai số dụng cụ.</div>
${ktn([2])}
<h3><i>3</i>Sai số tỉ đối</h3>${tag('2·3')}
<div class="fx"><div class="ten">Sai số tỉ đối</div>
<div class="fxl">${m('\\delta A=\\dfrac{\\Delta A}{\\overline{A}}\\cdot100\\,\\%')}</div>
<ul class="dn"><li><span class="ky">${dl}</span><span>sai số tỉ đối (%): càng nhỏ, phép đo càng chính xác</span></li></ul></div>
<div class="vd"><b>Ví dụ:</b> con lắc trên: ${m('\\delta t=\\dfrac{0{,}15}{20{,}07}\\cdot100\\,\\%\\approx0{,}75\\,\\%')}. Cùng ${dA}, đại lượng đo càng nhỏ thì ${dl} càng lớn.</div>
${foot(2)}</section>

<!-- TRANG 3: gián tiếp, ghi kết quả, CSCN, bẫy, bài toán mẫu -->
<section class="page">
${head('ĐO GIÁN TIẾP · GHI KẾT QUẢ ĐO')}
<h3><i>1</i>Sai số của phép đo gián tiếp</h3>${tag('3·1')}
<div class="fx"><div class="ten">Phép đo gián tiếp</div>
<div class="fxl">${m('\\begin{aligned}&F=X\\pm Y\\pm Z: && \\Delta F=\\Delta X+\\Delta Y+\\Delta Z\\\\ &A=X\\dfrac{Y}{Z}: && \\delta A=\\delta X+\\delta Y+\\delta Z\\\\ &A=X^{n}\\dfrac{Y^{m}}{Z^{k}}: && \\delta A=n\\,\\delta X+m\\,\\delta Y+k\\,\\delta Z\\end{aligned}')}</div>
<ul class="dn"><li><span class="ky">${m('\\Delta,\\ \\delta')}</span><span>sai số tuyệt đối, tỉ đối; phép trừ cũng cộng sai số</span></li><li><span class="ky">${m('n,\\ m,\\ k')}</span><span>số mũ; hằng số như ${m('\\pi')}, ${m('2')} bỏ qua sai số</span></li></ul></div>
<div class="vd"><b>Ví dụ:</b> xe đồ chơi, ${m('s=0{,}600\\ \\mathrm m')}, ${m('\\Delta s=0{,}0005\\ \\mathrm m')}; ${m('\\overline{t}=2{,}49\\ \\mathrm s')}, ${m('\\Delta t\\approx0{,}03\\ \\mathrm s')}. ${m('v=s/t')} nên ${m('\\delta v=\\delta s+\\delta t\\approx0{,}08+1{,}20=1{,}28\\,\\%')}; ${m('\\overline{v}\\approx0{,}241\\ \\mathrm{m/s}')}, ${m('\\Delta v\\approx0{,}003\\ \\mathrm{m/s}')}.</div>
${ktn([3])}
<h3><i>2</i>Ghi kết quả đo và chữ số có nghĩa</h3>${tag('3·2')}
<div class="fx"><div class="ten">Kết quả đo</div>
<div class="fxl">${m('A=\\overline{A}\\pm\\Delta A')}</div>
<ul class="dn"><li><span class="ky">${dA}</span><span>làm tròn tới hàng của ĐCNN (bước trung gian giữ thêm một chữ số); dưới 5 bỏ, từ 5 tăng 1</span></li><li><span class="ky">${Ab}</span><span>viết cùng bậc thập phân với ${dA}</span></li></ul></div>
<div class="vd"><b>Ví dụ:</b> ${m('m=25{,}468\\ \\mathrm g')}, ${m('\\Delta m=0{,}03\\ \\mathrm g')} thì ${m('m=(25{,}47\\pm0{,}03)\\ \\mathrm g')}.</div>
<table class="gon"><tr><th style="width:80mm">Chữ số có nghĩa (CSCN)</th><th>Ví dụ</th></tr>
<tr><td>Chữ số khác 0: có nghĩa</td><td>${m('1{,}12')} có 3</td></tr>
<tr><td>Số 0 giữa hai chữ số khác 0: có nghĩa</td><td>${m('1001')} có 4</td></tr>
<tr><td>Số 0 cuối phần thập phân: có nghĩa</td><td>${m('1{,}30')} có 3</td></tr>
<tr><td>Số 0 đứng đầu: không có nghĩa</td><td>${m('0{,}0005')} có 1</td></tr></table>
${ktn([4])}
<h3><i>3</i>Ba cái bẫy hay sập</h3>${tag('3·3')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Đo nhiều lần thì sai số nào cũng nhỏ đi.”</b> Trung bình chỉ làm nhỏ sai số <b>ngẫu nhiên</b> (tản hai phía); sai số hệ thống lệch cùng phía vẫn còn nguyên, phải chỉnh dụng cụ.</span></div>
<div class="trap"><span><b>“${dA} nhỏ là phép đo chính xác.”</b> So độ chính xác bằng ${dl}, không bằng ${dA}.</span></div>
<div class="trap"><span><b>“Ghi thêm số 0 cho đẹp.”</b> Số 0 cuối phần thập phân có nghĩa: ${nw('1,5 m')} là đo tới dm, ${nw('1,50 m')} là đo tới cm.</span></div></div>
${ktn([5, 6, 7])}
<h3><i>4</i>Bài toán mẫu: đo g bằng con lắc đơn</h3>${tag('3·4')}
<div class="tt-ly"><p style="margin-top:0">${m('g=\\dfrac{4\\pi^2 l}{T^2}')}. Dây ${m('l=1{,}000\\ \\mathrm m')} đo bằng thước ĐCNN ${nw('1 mm')}; ${m('t')} của 10 dao động lấy từ bảng thí nghiệm con lắc (mục ${2 + K.off}·2). Bỏ qua sai số của ${m('\\pi')}. Tính ${m('g')} và ghi kết quả.</p>
<ul>
<li>${m('\\overline{t}=20{,}07\\ \\mathrm s')}, ${m('\\Delta t\\approx0{,}15\\ \\mathrm s')} nên ${m('T=2{,}007\\ \\mathrm s')}, ${m('\\delta T=\\dfrac{0{,}15}{20{,}07}\\approx0{,}747\\,\\%')}.</li>
<li>${m('\\Delta l=0{,}0005\\ \\mathrm m')}, ${m('\\delta l=0{,}05\\,\\%')}; ${m('\\overline{g}=\\dfrac{4\\pi^2\\cdot1{,}000}{2{,}007^2}\\approx9{,}80\\ \\mathrm{m/s^2}')}.</li>
<li>${m('\\delta g=\\delta l+2\\,\\delta T\\approx1{,}54\\,\\%')}; ${m('\\Delta g\\approx9{,}80\\cdot0{,}0154\\approx0{,}15\\ \\mathrm{m/s^2}')}.</li>
<li>${m('g=(9{,}80\\pm0{,}15)\\ \\mathrm{m/s^2}')}. Phần lớn sai số đến từ ${m('T')} (số mũ 2).</li>
</ul></div>
<h3><i>5</i>Đời sống</h3>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Cân điện tử:</b> nhấn “về 0” trước mỗi lần cân để bỏ sai số hệ thống.</li>
</ul><ul style="margin-top:0">
<li><b>Chạy 100 m:</b> bấm tay lệch cỡ ${nw('0,1–0,2 s')}; hai vận động viên về đích sát nhau phải nhờ cảm biến điện tử.</li>
</ul></div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Kể 7 đơn vị cơ bản SI. Thứ nguyên là gì, dùng kiểm công thức thế nào?', 4)}
${cot('<b>2.</b> Sai số hệ thống khác sai số ngẫu nhiên thế nào? Đo nhiều lần giảm loại nào?', 4)}
${cot('<b>3.</b> Sai số tuyệt đối của phép đo trực tiếp: đo nhiều lần, đo một lần.', 4)}
${cot('<b>4.</b> Sai số tỉ đối: công thức và ý nghĩa.', 3)}
${cot('<b>5.</b> Sai số của phép đo gián tiếp: tổng, hiệu; tích, thương; có số mũ.', 4)}
${cot('<b>6.</b> Ghi kết quả đo thế nào? Số 0 nào có nghĩa, số 0 nào không?', 4)}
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
    ['★', `Thước ĐCNN ${nw('1 mm')} đo một lần chiếc bút được ${nw('143,0 mm')} (vạch 0 trùng một đầu bút). Tính sai số tỉ đối của phép đo.`, 2],
    ['★★', `Cạnh hình vuông ${nw(m('a=(20{,}0\\pm0{,}2)\\ \\mathrm{cm}'))}. Ghi kết quả diện tích ${m('S')} dạng ${m('\\overline{S}\\pm\\Delta S')}.`, 3],
    ['★★★', `Khối lập phương cạnh ${nw(m('a=(5{,}00\\pm0{,}05)\\ \\mathrm{cm}'))}, khối lượng ${nw(m('m=(1000\\pm5)\\ \\mathrm g'))}. Ghi kết quả khối lượng riêng ${m('\\rho=m/a^3')}.`, 5],
  ])}
<h3><i>3</i>Mô phỏng: đo chu kì con lắc</h3>
${phet([['pendulum-lab', 'Con lắc (PhET)', `<div class="hint">Màn Giới thiệu, tích Đồng hồ; đo thời gian 10 dao động 5 lần, thả lại từ cùng vị trí.</div>${wl('5 lần đo:', 1)}${wl('Trung bình, sai số:', 2)}`]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Đo trực tiếp nhiều lần: trung bình, sai số, ghi kết quả ★</h3>${tag('7·1')}
${vd('Phần II', `Một viên bi thép được cân bốn lần bằng cân điện tử có sai số dụng cụ ${nw('0,01 g')}, số chỉ lần lượt: ${nw('5,38 g')}; ${nw('5,42 g')}; ${nw('5,38 g')}; ${nw('5,42 g')}.`
  + p2([`Giá trị trung bình ${m('\\overline{m}=5{,}40\\ \\mathrm g')}.`,
        `Sai số tuyệt đối của phép đo ${m('\\Delta m=0{,}02\\ \\mathrm g')}.`,
        `Sai số tỉ đối ${m('\\delta m\\approx0{,}56\\,\\%')}.`,
        `Kết quả đo ghi đúng là ${m('m=(5{,}4\\pm0{,}03)\\ \\mathrm g')}.`]), 5)}
${tl('Phần III', `Đo đường kính viên bi năm lần bằng thước kẹp có sai số dụng cụ ${nw('0,01 mm')}: ${nw('12,34')}; ${nw('12,38')}; ${nw('12,36')}; ${nw('12,32')}; ${nw('12,35 mm')}. Sai số tuyệt đối ${m('\\Delta d')} của phép đo bằng bao nhiêu milimét? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(4) + p3())}
<h3><i>2</i>Dạng 2 · Đo gián tiếp (nhân, chia): cộng sai số tỉ đối ★★</h3>${tag('7·2')}
${vd('Phần I', `Một xe lăn chạy hết đường ray; quãng đường ${nw(m('s=(2{,}50\\pm0{,}01)\\ \\mathrm m'))}, thời gian ${nw(m('t=(4{,}2\\pm0{,}1)\\ \\mathrm s'))}. Tốc độ trung bình tính bằng ${m('v=\\dfrac{s}{t}')}. Sai số tỉ đối ${m('\\delta v')} xấp xỉ bằng`
  + p1([pc('0{,}4'), pc('2{,}0'), pc('2{,}4'), pc('2{,}8')]), 0)}
${tl('Phần III', `Đo khối lượng riêng một viên sỏi: cân được ${nw(m('m=(78{,}0\\pm0{,}1)\\ \\mathrm g'))}, thể tích đo bằng bình chia độ ${nw(m('V=(10{,}0\\pm0{,}5)\\ \\mathrm{cm^3}'))}; ${m('\\rho=\\dfrac{m}{V}')}. Sai số tuyệt đối ${m('\\Delta\\rho')} bằng bao nhiêu ${m('\\mathrm{g/cm^3}')}? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(3) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Gián tiếp có số mũ, tìm nguồn sai số lớn nhất ★★★</h3>${tag('8·1')}
${vd('Phần II', `Vật trượt không vận tốc đầu trên mặt phẳng nghiêng dài ${nw(m('s=(1{,}20\\pm0{,}01)\\ \\mathrm m'))}. Thời gian trượt đo năm lần bằng đồng hồ số có sai số dụng cụ ${nw('0,01 s')}: ${nw('1,54')}; ${nw('1,48')}; ${nw('1,48')}; ${nw('1,51')}; ${nw('1,49 s')}. Gia tốc tính theo ${m('a=\\dfrac{2s}{t^{2}}')}.`
  + p2([`Giá trị trung bình của thời gian ${m('\\overline{t}=1{,}50\\ \\mathrm s')}.`,
        `Sai số tuyệt đối của phép đo thời gian ${m('\\Delta t=0{,}02\\ \\mathrm s')}.`,
        `Sai số tỉ đối ${m('\\delta a=\\delta s+2\\,\\delta t\\approx4{,}8\\,\\%')}.`,
        `Phép đo quãng đường ${m('s')} đóng góp vào ${m('\\delta a')} nhiều hơn phép đo thời gian ${m('t')}.`]), 4)}
${tl('Phần III', `Đo gia tốc rơi tự do bằng con lắc đơn: ${nw(m('l=(0{,}800\\pm0{,}001)\\ \\mathrm m'))}, chu kì ${nw(m('T=(1{,}80\\pm0{,}02)\\ \\mathrm s'))}; ${m('g=\\dfrac{4\\pi^2 l}{T^2}')}, bỏ qua sai số của ${m('\\pi')}. Sai số tỉ đối ${m('\\delta g')} bằng bao nhiêu phần trăm? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(4) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>4</i>Bài tổng hợp: thể tích viên bi</h3>${tag('9·1')}
${tl('Phần II · gộp dạng 1–3', `Đo đường kính một viên bi bốn lần bằng thước kẹp có sai số dụng cụ ${nw('0,02 mm')}: ${nw('20,02')}; ${nw('19,98')}; ${nw('20,00')}; ${nw('20,04 mm')}. Thể tích viên bi tính theo ${m('V=\\dfrac{\\pi d^{3}}{6}')}, bỏ qua sai số của ${m('\\pi')}.`
  + p2([`Giá trị trung bình ${m('\\overline{d}=20{,}01\\ \\mathrm{mm}')}.`,
        `Sai số tuyệt đối của phép đo đường kính ${m('\\Delta d=0{,}02\\ \\mathrm{mm}')}.`,
        `Sai số tỉ đối của thể tích ${m('\\delta V\\approx0{,}2\\,\\%')}.`,
        `Kết quả đo đường kính ghi đúng là ${m('d=(20{,}01\\pm0{,}04)\\ \\mathrm{mm}')}.`]), lines(6))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 0,03 &nbsp;|&nbsp; D2: 0,4 &nbsp;|&nbsp; D3: 2,3 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};
