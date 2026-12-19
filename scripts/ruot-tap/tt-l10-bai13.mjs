// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs, tt-l10-bai9.mjs) cho VL10 Bài 13 · Tổng hợp và phân tích lực. Cân bằng lực (lesson 58).
// Nội dung theo content/lesson-samples/l10-tong-hop-phan-tich-luc/theory.src.html (bản khớp SGK KNTT 17/12: mở bài hai dây kéo xe, II.1–II.6,
// thí nghiệm vòng nhẫn + bảng số liệu mẫu, thí nghiệm ván nghiêng, ba bẫy, bài toán mẫu hai bạn kéo xe + đèn treo; Kiểm tra nhanh câu đèn và Thử thách ★ chép số web 19/12/2026) + scripts/data/bai-tap-mau/58.json (6 dạng).
// Bài không có PhET → QR trỏ hai video thí nghiệm của bài (quả nặng trên ván nghiêng, treo vật bằng hai dây có lực kế).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai13.mjs → out/ruot-tap-vl10-bai13-tomtat.pdf
import { hinhL10b13 as H } from './hinh-l10-bai13.mjs';

export const traTT = 'tổng hợp lực, vòng nhẫn 1·1 · cùng phương 2·1 · hình bình hành 2·2 · song song 2·3 · phân tích 3·1 · ván nghiêng 3·2 · cân bằng 3·3 · bẫy 3·4 · bài toán mẫu 3·5 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1 · dạng 6 9·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  // Ví dụ: dòng lấp đáy trang tối đa +1 so với bài giải mẫu (câu Phần I k = 0: không thêm)
  const vd = (phan, de, k) => T.vd(phan, de, k).replace('class="mau gian"', `class="mau gian" data-gian="${k ? 1 : 0}"`);
  const nw = (s) => `<span class="nw">${s}</span>`;
  const sm = (fig, w = 36) => fig.replace('<figure class="fig"', `<figure class="fig" style="width:${w}mm;justify-self:end"`);
  const u = (s) => nw(m(s));
  const N = (x) => u(`${x}\\ \\mathrm N`), kg = (x) => u(`${x}\\ \\mathrm{kg}`), mm = (x) => u(`${x}\\ \\mathrm m`), dg = (x) => u(`${x}^\\circ`);
  const g10 = u('g=10\\ \\mathrm{m/s^2}');
  const vF = (i = '') => m(`\\vec F${i ? `_${i}` : ''}`);
  const ul = (s) => `<div class="tt-ly"><ul style="margin-top:0">${s}</ul></div>`;
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (Câu 1–6), đánh số theo thứ tự in, không in đáp án
  const ktn = ktnTu({
    1: { de: `Tam giác ${m('ABC')} vuông tại ${m('A')}, cạnh huyền ${u('BC=10\\ \\mathrm{cm}')}, góc ${u('B=30^\\circ')}. Cạnh ${m('AB')} (cạnh kề góc ${m('B')}) dài`, ops: [u('5\\ \\mathrm{cm}'), u('5{,}8\\ \\mathrm{cm}'), u('8{,}7\\ \\mathrm{cm}'), u('11{,}5\\ \\mathrm{cm}')] },
    2: { de: `Hai lực đồng quy, mỗi lực ${N(10)}, hợp nhau góc ${dg(120)}. Độ lớn hợp lực là`, ops: [N(10), N(20), N('17{,}3'), N(0)] },
    3: { de: `Chất điểm đứng yên chịu ba lực. Hai lực ${u('F_1=3\\ \\mathrm N')} và ${u('F_2=4\\ \\mathrm N')} vuông góc nhau. Gọi ${m('\\vec F_{12}')} là hợp của ${vF(1)}, ${vF(2)}. Lực thứ ba ${vF(3)} phải`,
      ops: [`có độ lớn ${N(7)}, cùng hướng ${m('\\vec F_{12}')}.`, `có độ lớn ${N(1)}, ngược hướng ${vF(2)}.`, `có độ lớn ${N(5)}, cùng hướng ${m('\\vec F_{12}')}.`, `có độ lớn ${N(5)}, ngược hướng ${m('\\vec F_{12}')}.`], doc: true },
    4: { de: `Hai lực đồng quy ${N(6)} và ${N(8)}. Hợp lực của chúng có thể có độ lớn`, ops: [N(1), N(10), N(15), N(20)] },
    5: { de: `Quyển sách nằm yên trên bàn. Lực nào là phản lực (định luật III) của trọng lực ${m('\\vec P')} (Trái Đất hút sách)?`,
      ops: [`Phản lực ${m('\\vec N')} của mặt bàn lên sách.`, 'Lực sách ép xuống mặt bàn.', 'Lực ma sát nghỉ giữa sách và bàn.', 'Lực sách hút Trái Đất.'], doc: true },
    6: { de: `Thùng ${kg(5)} đặt trên dốc nghiêng ${dg(30)}, lấy ${g10}. Thành phần trọng lực kéo thùng dọc theo dốc là`, ops: [N(25), N(50), N('43{,}3'), N(5)] },
    7: { de: `Đèn ${N(20)} vẫn treo đối xứng; đổi dây dài hơn nên góc giữa hai dây giảm từ ${dg(120)} còn ${dg(60)}. Lực căng mỗi dây`,
      ops: ['tăng lên.', 'không đổi, vì trọng lượng đèn không đổi.', 'giảm xuống.', `luôn bằng ${N(10)}, vì mỗi dây đỡ một nửa.`], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán hai dây kéo xe, tổng hợp lực + thí nghiệm vòng nhẫn -->
<section class="page">
${head('BÀI 13 · TỔNG HỢP VÀ PHÂN TÍCH LỰC · CÂN BẰNG LỰC', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Tổng hợp hai lực <b>cùng phương</b>, hai lực <b>đồng quy</b> (quy tắc hình bình hành)</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tìm hợp lực hai lực <b>song song cùng chiều</b>: độ lớn và vị trí giá</div>
<div style="margin:.3mm 0"><span class="ck"></span><b>Phân tích</b> một lực thành hai thành phần vuông góc, kể cả trọng lực trên dốc</div>
<div style="margin:.3mm 0"><span class="ck"></span>Dùng <b>điều kiện cân bằng</b> để tìm lực căng dây</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Trên sàn nhẵn, hai người cùng kéo một chiếc xe đẩy bằng hai dây, mỗi người kéo ${N(100)}. Hợp lực của hai lực kéo tác dụng lên xe là bao nhiêu?</p>
<div class="opt"><span class="b">A</span><span>Luôn bằng ${N(200)}, vì ${m('100+100=200')}</span></div>
<div class="opt"><span class="b">B</span><span>Luôn bằng ${N(100)}, vì xe chỉ có một chiều chạy</span></div>
<div class="opt"><span class="b">C</span><span>Từ ${N(0)} đến ${N(200)}, tuỳ góc giữa hai dây</span></div>
<div class="opt"><span class="b">D</span><span>Luôn bằng ${N(0)}, vì hai lực kéo triệt tiêu nhau</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.haiDay('Nhìn từ trên xuống. Mỗi người kéo 100 N.')}</div>
${ktn([1])}
<h3><i>3</i>Tổng hợp lực</h3>${tag('1·1')}
<div class="chot"><b>Tổng hợp lực</b>: thay các lực cùng tác dụng lên một vật bằng <b>một lực</b> (<b>hợp lực</b>) có tác dụng y hệt; các lực bị thay là <b>lực thành phần</b>: ${m('\\vec F=\\vec F_1+\\vec F_2+\\dots')}</div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> buộc ba dây vào một vòng nhẫn, mỗi dây móc một lực kế. Kéo lực kế 1, 2 hợp góc ${m('\\alpha')}, kéo lực kế 3 cho vòng nằm yên. Đọc ba số, vạch ba hướng dây.</li>
<li><b>Quan sát:</b> đường chéo hình bình hành dựng từ ${vF(1)}, ${vF(2)} bằng số chỉ lực kế 3, ngược hướng dây 3.</li>
</ul></div>${H.vongNhan()}</div>
${foot(1)}</section>

<!-- TRANG 2: hai lực cùng phương, quy tắc hình bình hành, hai lực song song cùng chiều -->
<section class="page">
${head('CÙNG PHƯƠNG · ĐỒNG QUY · SONG SONG CÙNG CHIỀU')}
<h3><i>1</i>Hai lực cùng phương</h3>${tag('2·1')}
<div class="fx"><div class="ten">Hợp lực hai lực cùng phương</div>
<div class="fxl">${m('\\begin{aligned}F&=F_1+F_2\\\\ F&=\\lvert F_1-F_2\\rvert\\end{aligned}')}</div>
<ul class="dn"><li><span class="ky">${m('F_1+F_2')}</span><span>cùng chiều: hợp lực cùng chiều hai lực</span></li><li><span class="ky">${m('\\lvert F_1-F_2\\rvert')}</span><span>ngược chiều: hợp lực cùng chiều lực lớn hơn</span></li></ul></div>
${ul(`<li><b>Ví dụ:</b> kéo co ${N(800)} với ${N(750)}: ${N(50)}, về phía đội ${N(800)}. Hai dây kéo xe song song cùng chiều: ${u('100+100=200\\ \\mathrm N')}; kéo ngược chiều: ${u('\\lvert100-100\\rvert=0')}, xe đứng yên.</li>`)}
<h3><i>2</i>Hai lực đồng quy: quy tắc hình bình hành</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Đồng quy:</b> giá (đường thẳng chứa vectơ lực) của hai lực cắt nhau tại một điểm; vẽ hai lực chung gốc tại đó.</li>
<li><b>Quy tắc:</b> hợp lực là đường chéo (kẻ từ điểm đồng quy) của hình bình hành dựng trên ${vF(1)}, ${vF(2)}.</li>
</ul></div>${H.hbh()}</div>
<div class="fx"><div class="ten">Hợp lực hai lực đồng quy</div>
<div class="fxl">${m('F^2=F_1^2+F_2^2+2F_1F_2\\cos\\alpha')}</div>
<ul class="dn"><li><span class="ky">${m('\\alpha')}</span><span>góc giữa ${vF(1)}, ${vF(2)} chung gốc (độ)</span></li><li><span class="ky">${m('F')}</span><span>độ lớn hợp lực (N)</span></li></ul></div>
<table class="gon"><tr><th>Trường hợp</th><th>Hợp lực</th></tr>
<tr><td>${u('\\alpha=90^\\circ')} (vuông góc)</td><td>${m('F=\\sqrt{F_1^2+F_2^2}')}</td></tr>
<tr><td>${m('F_1=F_2')} (hình thoi)</td><td>${m('F=2F_1\\cos\\dfrac{\\alpha}{2}')}</td></tr></table>
${ul(`<li>Góc ${m('\\alpha')} càng mở, ${m('\\cos\\alpha')} càng nhỏ nên hợp lực càng nhỏ.</li>`)}
${ul(`<li><b>Kiểm chứng</b> bằng thí nghiệm vòng nhẫn (mục Tổng hợp lực). Số liệu mẫu với ${u('F_1=3{,}0\\ \\mathrm N')}, ${u('F_2=4{,}0\\ \\mathrm N')}; lực kế chia độ ${N('0{,}1')}, sai số ${u('\\pm0{,}1\\ \\mathrm N')}:</li>`)}
<table class="gon"><tr><th>Góc ${m('\\alpha')}</th><td>${dg(0)}</td><td>${dg(60)}</td><td>${dg(90)}</td><td>${dg(120)}</td><td>${dg(180)}</td></tr>
<tr><th>${m('F')} tính (N)</th><td>7,0</td><td>6,1</td><td>5,0</td><td>3,6</td><td>1,0</td></tr>
<tr><th>${m('F_3')} đọc (N)</th><td>6,9</td><td>6,1</td><td>5,1</td><td>3,7</td><td>1,1</td></tr></table>
${ul(`<li><b>Rút ra:</b> cột tính và cột đọc lệch tối đa ${N('0{,}1')}, cỡ sai số lực kế: quy tắc hình bình hành đúng với lực.</li>`)}
${ktn([2])}
<h3><i>3</i>Hai lực song song cùng chiều (mở rộng)</h3>${tag('2·3')}
<div class="fx"><div class="ten">Hợp lực hai lực song song cùng chiều</div>
<div class="fxl">${m('F=F_1+F_2;\\quad \\dfrac{F_1}{F_2}=\\dfrac{d_2}{d_1}')}</div>
<ul class="dn"><li><span class="ky">${m('d_1,\\ d_2')}</span><span>khoảng cách từ giá ${vF(1)}, ${vF(2)} tới giá hợp lực (m)</span></li></ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Hợp lực cùng chiều hai lực; giá nằm <b>giữa</b> hai giá, <b>gần lực lớn hơn</b> (chia tỉ lệ nghịch). Áp dụng cho vật rắn.</li>
<li><b>Ví dụ:</b> đòn gánh ${mm(1)}, hai thùng ${N(30)} và ${N(20)}: ${u('d_2=1{,}5\\,d_1')}, ${u('d_1+d_2=1\\ \\mathrm m')} nên vai cách thùng ${N(30)} là ${mm('0{,}4')}, vai đỡ ${N(50)}.</li>
</ul></div>${H.donGanh()}</div>
${foot(2)}</section>

<!-- TRANG 3: phân tích lực, thí nghiệm ván nghiêng, cân bằng lực, bẫy, bài toán mẫu đèn treo -->
<section class="page">
${head('PHÂN TÍCH LỰC · CÂN BẰNG LỰC · BẪY')}
<h3><i>1</i>Phân tích lực</h3>${tag('3·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Phân tích lực ngược với tổng hợp: chọn hai phương vuông góc ${m('Ox')}, ${m('Oy')}, hạ vuông góc từ ngọn lực xuống từng phương để lấy thành phần.</li>
<li>Chỉ phân tích theo hai phương mà lực thật sự gây tác dụng (vd dọc dốc và ép vào dốc).</li>
</ul></div>${H.keo()}</div>
<div class="fx"><div class="ten">Phân tích lực thành hai thành phần vuông góc</div>
<div class="fxl">${m('\\begin{aligned}F_x&=F\\cos\\alpha\\\\ F_y&=F\\sin\\alpha\\end{aligned}')}</div>
<ul class="dn"><li><span class="ky">${m('\\alpha')}</span><span>góc giữa ${vF()} và ${m('Ox')} (độ)</span></li><li><span class="ky">cos, sin</span><span>cạnh kề góc dùng cos, cạnh đối góc dùng sin</span></li></ul></div>
${ul(`<li><b>Ví dụ:</b> dây kéo xe ${N(100)} chếch ${dg(30)}: ${u('F_x=100\\cos30^\\circ\\approx87\\ \\mathrm N')} kéo xe chạy, ${u('F_y=50\\ \\mathrm N')} nhấc bớt xe lên.</li>`)}
<h3><i>2</i>Thí nghiệm: vật trên ván nghiêng</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> quả nặng ${u('P=2{,}0\\ \\mathrm N')} trên ván trơn nghiêng góc ${m('\\alpha')}; lực kế song song với ván giữ vật đứng yên. Đọc ở ${dg(15)}, ${dg(30)}, ${dg(45)}.</li>
<li><b>Rút ra:</b> số chỉ lực kế bằng thành phần ${m('P_x')} của ${m('\\vec P')} dọc ván; dốc càng đứng, ${m('P_x')} càng lớn.</li>
</ul></div>${H.docTN()}</div>
<div class="fx"><div class="ten">Trọng lực trên dốc nghiêng góc ${m('\\alpha')}</div>
<div class="fxl">${m('\\begin{aligned}P_x&=P\\sin\\alpha\\\\ P_y&=P\\cos\\alpha\\end{aligned}')}</div>
<ul class="dn"><li><span class="ky">${m('P_x')}</span><span>dọc dốc, kéo vật xuống dốc (N)</span></li><li><span class="ky">${m('P_y')}</span><span>vuông góc dốc, ép vật vào dốc (N)</span></li></ul></div>
${ul(`<li><b>Ví dụ:</b> quả nặng ${u('P=2{,}0\\ \\mathrm N')} trên ván nghiêng ${dg(45)}: ${u('P_x=P_y=2{,}0\\cdot\\sin45^\\circ\\approx1{,}4\\ \\mathrm N')}; ván dốc hơn thì ${m('P_x')} tăng, ${m('P_y')} giảm.</li>`)}
<h3><i>3</i>Cân bằng lực</h3>${tag('3·3')}
<div class="chot"><b>Điều kiện cân bằng của chất điểm</b> (đứng yên hoặc chuyển động thẳng đều): ${m('\\vec F_1+\\vec F_2+\\dots=\\vec 0')}. Ba lực: hợp của hai lực bằng và ngược chiều lực thứ ba (nối đuôi thành tam giác lực khép kín).</div>
${ul(`<li>Vật ${N('2{,}0')} treo yên bằng hai dây: hợp hai lực căng bằng ${N('2{,}0')}, hướng lên.</li>`)}
${ul(`<li>Chuyển động thẳng đều cũng là cân bằng: xe chạy đều trên đường ngang thì lực kéo bằng lực cản.</li>`)}
${ul(`<li>Hợp lực khác ${m('0')} thì vận tốc thay đổi: lực kéo ${N(600)}, lực cản ${N(450)} cho hợp lực ${N(150)} về phía trước, xe nhanh dần.</li>`)}
${ktn([3])}
<h3><i>4</i>Ba cái bẫy hay sập</h3>${tag('3·4')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Hợp lực luôn bằng tổng hai lực.”</b> Lực cộng theo vectơ: ${m('\\lvert F_1-F_2\\rvert\\le F\\le F_1+F_2')}, có thể nhỏ hơn cả hai lực thành phần.</span></div>
<div class="trap"><span><b>Nhầm cân bằng với lực – phản lực.</b> Hai lực cân bằng đặt lên <b>cùng một vật</b>. Lực – phản lực đặt lên <b>hai vật khác nhau</b> (“A lên B”, “B lên A”).</span></div>
<div class="trap"><span><b>Nhầm sin, cos trên dốc.</b> Góc giữa ${m('\\vec P')} và phương vuông góc dốc bằng ${m('\\alpha')}; thành phần dọc dốc đối diện góc ấy.</span></div></div>
${ktn([4, 5, 6])}
<h3><i>5</i>Bài toán mẫu: hai bạn kéo xe · đèn treo bằng hai dây</h3>${tag('3·5')}
<div class="tt-ly"><div>
<p style="margin-top:0"><b>Bài 1.</b> Hai bạn kéo một xe đẩy trên sàn nhẵn: dây bạn A kéo ${N(30)} về phía đông, dây bạn B kéo ${N(40)} về phía bắc. Tìm độ lớn và hướng của hợp lực.</p>
<ul style="margin-top:0"><li>Hai lực vuông góc: ${u('F=\\sqrt{30^2+40^2}=50\\ \\mathrm N')}; ${u('\\cos\\theta=\\dfrac{30}{50}=0{,}6')} nên ${u('\\theta\\approx53^\\circ')}, lệch từ hướng đông về phía bắc.</li></ul>
<p style="margin-top:0"><b>Bài 2.</b> Đèn khối lượng ${kg('2{,}0')} treo trần bằng hai dây đối xứng, hai dây hợp nhau góc ${dg(60)}. Lấy ${g10}. Tính lực căng của mỗi dây.</p>
<ul style="margin-top:0"><li>Đèn đứng yên: ${m('\\vec T_1+\\vec T_2+\\vec P=\\vec 0')}, ${u('P=mg=20\\ \\mathrm N')}; mỗi dây lệch ${dg(30)} so với phương thẳng đứng.</li>
<li>Theo phương thẳng đứng: ${u('2T\\cos30^\\circ=20')} nên ${u('T=\\dfrac{20}{\\sqrt3}\\approx11{,}5\\ \\mathrm N')}, lớn hơn nửa trọng lượng vì dây kéo nghiêng.</li></ul>
</div></div>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Tổng hợp lực là gì? Hợp lực và lực thành phần là gì?', 3)}
${cot('<b>2.</b> Hợp lực hai lực cùng phương: cùng chiều, ngược chiều?', 2)}
${cot('<b>3.</b> Quy tắc hình bình hành, công thức tính hợp lực? Góc mở rộng thì hợp lực đổi thế nào?', 4)}
${cot('<b>4.</b> Hai lực song song cùng chiều: hợp lực bao nhiêu, giá ở đâu?', 3)}
${cot(`<b>5.</b> Viết ${m('F_x')}, ${m('F_y')}; ${m('\\alpha')} là góc nào? Trên dốc, thành phần nào dùng sin?`, 3)}
${cot('<b>6.</b> Điều kiện cân bằng của chất điểm? Cân bằng khác lực – phản lực ở đâu?', 4)}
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
    ['★', `Hai lực ${N(6)} và ${N(8)} đồng quy, vuông góc nhau. Tính độ lớn hợp lực.`, 2],
    ['★★', `Hai lực đồng quy ${u('F_1=F_2=12\\ \\mathrm N')} có hợp lực ${N(12)}. Tìm góc giữa hai lực.`, 3],
    ['★★★', `Thùng ${kg(10)} nằm yên trên dốc nghiêng ${dg(37)} (lấy ${u('\\sin37^\\circ=0{,}6')}, ${u('\\cos37^\\circ=0{,}8')}, ${g10}). Tính lực ma sát giữ thùng khỏi trượt và phản lực ${m('N')} của mặt dốc.`, 5],
  ])}
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-tonghopluc-02-20261127.mp4', 'Quả nặng trên ván nghiêng', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-tonghopluc-03-20261203.mp4', 'Treo vật bằng hai dây', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Hợp lực hai lực đồng quy theo góc ★</h3>${tag('7·1')}
${vd('Phần II', `Hai sợi dây buộc vào một vòng nhẫn O, mỗi dây kéo qua một lực kế: lực kế thứ nhất chỉ ${u('F_1=5{,}0\\ \\mathrm N')}, lực kế thứ hai chỉ ${u('F_2=12\\ \\mathrm N')}. Góc ${m('\\alpha')} giữa hai dây thay đổi được.`
  + p2([`Khi ${u('\\alpha=0^\\circ')}, hợp lực có độ lớn ${N(17)}.`,
        `Khi ${u('\\alpha=180^\\circ')}, hợp lực có độ lớn ${N('7{,}0')}.`,
        `Khi ${u('\\alpha=90^\\circ')}, hợp lực có độ lớn ${N(17)}.`,
        `Khi ${u('\\alpha=60^\\circ')}, hợp lực có độ lớn xấp xỉ ${N('15{,}1')}.`]), 6)}
${tl('Phần III', `Hai lực đồng quy có độ lớn ${N('6{,}0')} và ${N('8{,}0')}, hợp với nhau góc ${dg(60)}. Độ lớn hợp lực là bao nhiêu niutơn (làm tròn kết quả đến chữ số hàng phần mười)?`, lines(3) + p3())}
<h3><i>2</i>Dạng 2 · Khoảng giá trị của hợp lực, tìm góc ★★</h3>${tag('7·2')}
${vd('Phần III', `Hai lực đồng quy có độ lớn ${u('F_1=7{,}0\\ \\mathrm N')} và ${u('F_2=15\\ \\mathrm N')} cùng tác dụng lên một chất điểm. Biết hợp lực có độ lớn ${N(20)}. Góc giữa hai lực bằng bao nhiêu độ (làm tròn kết quả đến hàng đơn vị)?`, 4)}
${tl('Phần I', `Hai lực đồng quy có độ lớn ${N('9{,}0')} và ${N(12)}. Hợp lực của chúng <b>không thể</b> có độ lớn nào sau đây?`
  + p1([N('3{,}5'), N(15), N(21), N(22)]), wl('Lời giải ngắn:', 2) + chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Phân tích lực kéo xiên ★★</h3>${tag('8·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Một người kéo thùng hàng trượt trên sàn nhà bằng sợi dây nhẹ. Dây hợp với phương ngang góc ${dg(40)}, lực kéo của dây có độ lớn ${N(45)}. Chọn ${m('Ox')} nằm ngang theo chiều chuyển động, ${m('Oy')} thẳng đứng hướng lên.</div>${sm(H.keoD3(), 44)}</div>`
  + p2([`Thành phần nằm ngang của lực kéo có độ lớn xấp xỉ ${N('34{,}5')}.`,
        `Thành phần thẳng đứng của lực kéo có độ lớn xấp xỉ ${N('37{,}7')}.`,
        `Thành phần thẳng đứng làm thùng ép xuống sàn mạnh hơn.`,
        `Nâng dây lên hợp với phương ngang ${dg(60)}, lực kéo vẫn ${N(45)}, thì thành phần nằm ngang còn ${N('22{,}5')}.`]), 4)}
${tl('Phần III', `Một người kéo vali bằng tay cầm hợp với phương ngang góc ${dg(35)}, lực kéo có độ lớn ${N(40)}. Thành phần nằm ngang của lực kéo là bao nhiêu niutơn (làm tròn kết quả đến chữ số hàng phần mười)?`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Phân tích trọng lực trên dốc ★★</h3>${tag('8·2')}
${vd('Phần I', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Một thùng hàng khối lượng ${kg('8{,}0')} đặt trên mặt dốc nghiêng góc ${dg(40)} so với phương ngang. Lấy ${g10}. Thành phần của trọng lực song song với mặt dốc có độ lớn xấp xỉ</div>${sm(H.docD4(), 40)}</div>`
  + p1([N('51{,}4'), N('61{,}3'), N('80{,}0'), N('67{,}1')]), 0)}
${tl('Phần III', `Một vật khối lượng ${kg('2{,}0')} nằm trên mặt dốc nghiêng góc ${dg(25)} so với phương ngang. Lấy ${g10}. Thành phần của trọng lực vuông góc với mặt dốc là bao nhiêu niutơn (làm tròn kết quả đến chữ số hàng phần mười)?`, lines(3) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Vật treo bằng hai dây: lực căng ★★★</h3>${tag('9·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Vật ${kg('3{,}0')} treo vào vòng nhẫn O (coi là chất điểm) bằng một dây nhẹ. Vòng được giữ yên bằng dây OA nằm ngang buộc vào tường và dây OB hợp với phương thẳng đứng góc ${dg(30)} buộc vào trần. Lấy ${g10}.</div>${sm(H.oab(), 44)}</div>`
  + p2([`Tổng các lực tác dụng lên vòng O bằng ${m('\\vec 0')}.`,
        `Lực căng dây OB có độ lớn ${N(30)}.`,
        `Lực căng dây OB có độ lớn xấp xỉ ${N('34{,}6')}.`,
        `Lực căng dây OA có độ lớn ${N(15)}.`]), 6)}
${tl('Phần III', `Đèn ${kg('1{,}5')} treo vào vòng nhẫn O. Vòng được giữ yên bằng dây OA nằm ngang và dây OB hợp với phương thẳng đứng góc ${dg(50)}. Lấy ${g10}. Lực căng dây OA là bao nhiêu niutơn (làm tròn kết quả đến chữ số hàng phần mười)?`, lines(4) + p3())}
<h3><i>6</i>Dạng 6 · Dây võng: lực căng mỗi nhánh ★★★</h3>${tag('9·2')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Hai đầu A, B của một dây điện nhẹ buộc vào hai cột cùng độ cao, cách nhau ${mm('6{,}0')}. Treo đèn ${kg('4{,}0')} vào chính giữa dây thì chỗ treo võng xuống ${mm('0{,}50')} so với AB, đèn đứng yên. Lấy ${g10}. Lực căng mỗi nhánh dây là bao nhiêu niutơn (làm tròn kết quả đến hàng đơn vị)?</div>${sm(H.vong(), 44)}</div>`, 5)}
${tl('Phần I', `Dây phơi căng giữa hai cọc cùng độ cao, cách nhau ${mm('4{,}0')}. Treo vật ${kg('1{,}0')} vào chính giữa thì dây võng xuống ${mm('0{,}20')}, vật đứng yên. Lấy ${g10}. Lực căng mỗi nhánh dây gần nhất với giá trị`
  + p1([N('5{,}0'), N(25), N(50), N(100)]), wl('Lời giải ngắn:', 3) + chon())}
<h3><i>7</i>Bài tổng hợp: vật giữ yên trên dốc bằng dây</h3>${tag('9·3')}
${tl('Phần II · gộp dạng 1, 4, 5', `Vật ${kg('2{,}0')} nằm yên trên mặt dốc nhẵn nghiêng ${dg(30)} nhờ một sợi dây nhẹ song song với mặt dốc buộc vào cọc ở đỉnh dốc. Lấy ${g10}.`
  + p2([`Trọng lượng của vật là ${N(20)}.`,
        `Thành phần trọng lực vuông góc với mặt dốc có độ lớn ${N(10)}.`,
        `Lực căng dây có độ lớn ${N(10)}.`,
        `Hợp lực của lực căng dây và phản lực của mặt dốc có độ lớn ${N(20)}, hướng thẳng đứng lên trên.`]), lines(5))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 12,2 &nbsp;|&nbsp; D2: D &nbsp;|&nbsp; D3: 32,8 &nbsp;|&nbsp; D4: 18,1 &nbsp;|&nbsp; D5: 17,9 &nbsp;|&nbsp; D6: C &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Đúng</div>
${foot(9)}</section>`;
};
