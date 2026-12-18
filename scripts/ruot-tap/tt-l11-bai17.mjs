// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL11 Bài 17 · Khái niệm điện trường (lesson 36).
// Nội dung theo content/lesson-samples/l11-khai-niem-dien-truong/theory.src.html (bản khớp SGK KNTT 17/12) + scripts/data/bai-tap-mau/36.json (5 dạng).
// Ví dụ dùng lại số liệu bài tập mẫu web (hình d1–d5 đã vẽ); Tự làm + bài tổng hợp số mới, đáp số tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai17.mjs → out/ruot-tap-vl11-bai17-tomtat.pdf
import { hinhL11b17 as H } from './hinh-l11-bai17.mjs';

export const traTT = 'điện trường 1·1 · cường độ 1·2 · điện tích điểm 2·1 · cân điện tử 2·2 · đường sức 2·3 · chồng chất 3·1 · bẫy 3·2 · bài mẫu 3·3 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const vE = m('\\vec E'), vF = m('\\vec F');
  const nC = (s) => nw(m(`${s}\\ \\mathrm{nC}`));
  const cm = (s) => nw(m(`${s}\\ \\mathrm{cm}`));
  const Vm = (s) => nw(m(`${s}\\ \\mathrm{V/m}`));
  const kk = nw(m('k=9\\cdot10^{9}\\ \\mathrm{N\\cdot m^2/C^2}'));
  const ee = nw(m('e=1{,}6\\cdot10^{-19}\\ \\mathrm C'));
  const kk1 = `${kk}; không khí ${nw(m('\\varepsilon\\approx1'))}`;
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (Câu 1–6 + câu "Thay số ngay" ở mục 5 → đánh số lại 1–7), không in đáp án
  const ktn = ktnTu({
    1: { de: `Tại M, điện trường hướng về phía đông. Đặt một electron tại M, lực điện lên electron hướng:`, ops: ['về phía đông, cùng hướng điện trường.', 'về phía bắc, vuông góc điện trường.', 'không có lực, vì electron quá nhẹ.', 'về phía tây, ngược hướng điện trường.'], doc: true },
    2: { de: `Điện tích điểm ${m('Q')} gây ra tại M cách nó ${cm(10)} điện trường ${Vm('3{,}6\\cdot10^{4}')}. Tại N cách ${m('Q')} ${cm(30)}, cường độ điện trường là`, ops: [Vm('4\\cdot10^{3}'), Vm('1{,}2\\cdot10^{4}'), Vm('1{,}08\\cdot10^{5}'), Vm('3{,}6\\cdot10^{4}')] },
    3: { de: 'Phát biểu nào về đường sức điện của điện trường tĩnh là <b>sai</b>?', ops: ['Các đường sức không cắt nhau.', 'Đường sức là đường cong khép kín.', 'Chỗ đường sức mau thì điện trường mạnh.', 'Đường sức đi ra từ điện tích dương.'], doc: true },
    4: { de: `${m('q_1=q_2=+3\\ \\mathrm{nC}')} đặt tại A và B trong không khí. Điểm M cách A và B đều ${cm(3)}, góc ${m('\\widehat{AMB}=120^\\circ')}. Cường độ điện trường tổng hợp tại M là`, ops: [Vm('6\\cdot10^{4}'), Vm('3\\cdot10^{4}'), nw(m('\\approx5{,}2\\cdot10^{4}\\ \\mathrm{V/m}')), Vm('900')] },
    5: { de: `Tại M, điện tích thử ${m('q')} chịu lực ${m('F')}. Thay bằng điện tích thử ${m('3q')} đặt đúng chỗ đó. Kết luận nào đúng?`, ops: ['Lực tăng 3 lần, cường độ điện trường tại M không đổi.', 'Lực không đổi, cường độ điện trường giảm 3 lần.', 'Lực tăng 3 lần, cường độ điện trường tăng 3 lần.', 'Lực tăng 9 lần, cường độ điện trường không đổi.'], doc: true },
    6: { de: `Đặt điện tích ${m('+Q')} tại A và ${m('-Q')} tại B. M là trung điểm AB; mỗi điện tích gây tại M điện trường độ lớn ${m('E_1')}. Điện trường tổng hợp tại M`, ops: ['bằng 0, vì hai điện tích trái dấu.', `bằng ${m('E_1')}, hướng về A.`, `bằng ${m('2E_1')}, hướng về B.`, `bằng ${m('2E_1')}, hướng về A.`] },
    7: { de: `Vẫn ${m('q_1=+12\\ \\mathrm{nC}')} tại A, ${m('q_2=-16\\ \\mathrm{nC}')} tại B, nhưng ${m('AB=6\\ \\mathrm{cm}')} và M là trung điểm AB. Cường độ điện trường tổng hợp tại M là`, ops: [Vm('4\\cdot10^{4}'), Vm('2{,}8\\cdot10^{5}'), Vm('2\\cdot10^{5}'), m('0')] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, điện trường, cường độ điện trường -->
<section class="page">
${head('BÀI 17 · KHÁI NIỆM ĐIỆN TRƯỜNG', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Giải thích vì sao thước nhựa cọ tóc hút giấy vụn khi chưa chạm</div>
<div style="margin:.3mm 0"><span class="ck"></span>Nêu <b>điện trường</b>, <b>đường sức điện</b> là gì</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính, vẽ ${vE} của điện tích điểm; cộng ${vE} theo <b>nguyên lí chồng chất</b></div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Thước nhựa vừa cọ vào tóc hút được giấy vụn ở cách vài centimét, khi chưa chạm, vì</p>
<div class="opt"><span class="b">A</span><span>thước làm không khí chuyển động, gió hút giấy lên</span></div>
<div class="opt"><span class="b">B</span><span>lực hút chỉ có khi chạm nhau; giấy tự bay lên trước</span></div>
<div class="opt"><span class="b">C</span><span>quanh thước có một “môi trường” đặc biệt tác dụng lực lên giấy</span></div>
<div class="opt"><span class="b">D</span><span>lực hấp dẫn giữa thước và giấy tăng lên khi cọ</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.thuocGiay()}</div>
<h3><i>3</i>Điện trường</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Điện trường:</b> dạng vật chất quanh điện tích, do điện tích tạo ra; truyền tương tác giữa các điện tích.</li>
<li><b>Tính chất cơ bản:</b> tác dụng lực điện lên điện tích đặt trong nó. Do điện tích đứng yên gây ra: <b>điện trường tĩnh</b>.</li>
<li>Dò điện trường: đặt vào đó một <b>điện tích thử</b> đủ nhỏ, xem nó có chịu lực điện không.</li>
</ul></div>
<h3><i>4</i>Cường độ điện trường</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>${vE} đặc trưng cho điện trường về <b>tác dụng lực</b> tại một điểm. Điện tích thử ${m('q')} đặt ở đó chịu lực ${vF}.</li>
<li>${m('q\\gt0')}: ${vF} cùng chiều ${vE}. ${m('q\\lt0')}: ${vF} ngược chiều ${vE}.</li>
<li>${m('E')} <b>không phụ thuộc</b> điện tích thử ${m('q')}.</li>
</ul></div>${H.efDau()}</div>
<div class="fx"><div class="ten">Cường độ điện trường</div>
<div class="fxl">${m('\\vec E=\\dfrac{\\vec F}{q}\\quad\\Rightarrow\\quad \\vec F=q\\vec E,\\quad F=|q|\\,E')}</div>
<ul class="dn"><li><span class="ky">${vE}</span><span>cường độ điện trường tại điểm xét (V/m hay N/C)</span></li><li><span class="ky">${vF}</span><span>lực điện tác dụng lên điện tích thử (N)</span></li><li><span class="ky">${m('q')}</span><span>điện tích thử (C)</span></li></ul></div>
<div class="vd"><b>Ví dụ:</b> ${m('q=10\\ \\mathrm{nC}')} chịu lực ${m('4{,}0\\cdot10^{-3}\\ \\mathrm N')} nên ${m('E=\\dfrac{4{,}0\\cdot10^{-3}}{10\\cdot10^{-9}}=4{,}0\\cdot10^{5}\\ \\mathrm{V/m}')}.</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: điện tích điểm, cân điện tử, đường sức -->
<section class="page">
${head('ĐIỆN TÍCH ĐIỂM · ĐƯỜNG SỨC ĐIỆN')}
<h3><i>1</i>Điện trường của một điện tích điểm</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Điểm đặt:</b> tại điểm đang xét.</li>
<li><b>Phương:</b> đường thẳng nối ${m('Q')} với điểm đó.</li>
<li><b>Chiều:</b> ${m('Q\\gt0')} hướng ra xa ${m('Q')}; ${m('Q\\lt0')} hướng về phía ${m('Q')}.</li>
</ul></div>${H.quanhQ()}</div>
<div class="fx"><div class="ten">Cường độ điện trường của điện tích điểm</div>
<div class="fxl">${m('E=k\\dfrac{|Q|}{\\varepsilon r^2},\\quad k=9\\cdot10^{9}\\ \\mathrm{N\\cdot m^2/C^2}')}</div>
<ul class="dn"><li><span class="ky">${m('Q')}</span><span>điện tích gây ra điện trường (C)</span></li><li><span class="ky">${m('r')}</span><span>khoảng cách tới ${m('Q')} (m); quả cầu tích điện đều: đo từ tâm</span></li><li><span class="ky">${m('\\varepsilon')}</span><span>hằng số điện môi (không khí ${m('\\approx1')}, dầu ăn ${m('\\approx3')})</span></li></ul></div>
<div class="vd"><b>Ví dụ:</b> ${m('Q=40\\ \\mathrm{nC}')} trong không khí, ${m('r=4\\ \\mathrm{cm}')}: ${m('E=9\\cdot10^9\\cdot\\dfrac{40\\cdot10^{-9}}{0{,}04^2}=2{,}25\\cdot10^5\\ \\mathrm{V/m}')}.</div>
${ktn([2])}
<h3><i>2</i>Thí nghiệm: cân điện tử “cân” lực điện</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> quả cầu ${m('q=10\\ \\mathrm{nC}')} đặt trên cân (độ chia 0,01 g); giữ ${m('Q=40\\ \\mathrm{nC}')} cùng dấu phía trên, cách 3, 4, 6 cm. Rồi cho ${m('q')} còn 5 nC, đo lại ở 4 cm.</li>
<li><b>Tính:</b> ${m('F=\\Delta m\\cdot g')} (đổi ${m('\\Delta m')} ra kg, ${m('g\\approx9{,}8\\ \\mathrm{m/s^2}')}), ${m('E=F/q')}.</li>
</ul></div>${H.canDien()}</div>
<table class="gon"><tr><th>Lần đo</th><th>${m('\\Delta m')} (g)</th><th>${m('E=F/q')} (V/m)</th></tr>
<tr><td>${m('r=3')} cm, ${m('q=10')} nC</td><td>0,41</td><td>${m('4{,}0\\cdot10^{5}')}</td></tr>
<tr><td>${m('r=4')} cm, ${m('q=10')} nC</td><td>0,23</td><td>${m('2{,}3\\cdot10^{5}')}</td></tr>
<tr><td>${m('r=6')} cm, ${m('q=10')} nC</td><td>0,10</td><td>${m('9{,}8\\cdot10^{4}')}</td></tr>
<tr><td>${m('r=4')} cm, ${m('q=5')} nC</td><td>0,12</td><td>${m('2{,}4\\cdot10^{5}')}</td></tr></table>
<div style="margin:.6mm 0 0"><b>Rút ra:</b> ${m('r')} gấp đôi (3 → 6 cm), ${m('E')} giảm khoảng 4 lần. Ở 4 cm, ${m('q')} giảm một nửa thì ${m('F')} giảm một nửa, ${m('E')} gần như giữ nguyên (lệch 4 %, trong sai số đọc cân; số liệu minh hoạ).</div>
<h3><i>3</i>Đường sức điện</h3>${tag('2·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Đường sức điện:</b> đường mà tiếp tuyến tại mỗi điểm là giá của ${vE} tại điểm đó; đường sức có hướng của ${vE}.</li>
<li>Qua mỗi điểm chỉ có một đường sức: các đường sức <b>không cắt nhau</b>.</li>
<li>Đường sức điện trường tĩnh <b>không khép kín</b>: ra từ điện tích dương, vào ở điện tích âm (hoặc ra/vào ở vô cực).</li>
<li>Chỗ ${m('E')} lớn đường sức <b>mau</b>, chỗ ${m('E')} nhỏ đường sức <b>thưa</b>.</li>
<li><b>Điện phổ:</b> bột hạt cách điện rắc trong dầu, quanh điện cực nối máy phát tĩnh điện, xếp thành chuỗi dọc đường sức.</li>
</ul></div>${H.duongSuc()}</div>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: chồng chất, bẫy, bài toán mẫu -->
<section class="page">
${head('NGUYÊN LÍ CHỒNG CHẤT · BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Nguyên lí chồng chất điện trường</h3>${tag('3·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Các điện tích ${m('q_1,\\dots,q_n')} gây ra tại M các vectơ ${m('\\vec E_1,\\dots,\\vec E_n')}; điện trường tổng hợp tại M bằng <b>tổng vectơ</b> của chúng. Hai vectơ thì cộng theo quy tắc hình bình hành.</li>
<li>Mỗi điện tích gây ra tại M một vectơ riêng, tính như thể các điện tích khác không có mặt.</li>
</ul></div>
<div class="fx"><div class="ten">Nguyên lí chồng chất điện trường</div>
<div class="fxl">${m('\\vec E=\\vec E_1+\\vec E_2+\\dots+\\vec E_n')}</div></div>
<table class="gon"><tr><th style="width:62mm">Hai vectơ</th><th>Độ lớn ${m('E')}</th></tr>
<tr><td>Cùng chiều</td><td>${m('E_1+E_2')}</td></tr>
<tr><td>Ngược chiều</td><td>${m('|E_1-E_2|')}</td></tr>
<tr><td>Vuông góc</td><td>${m('\\sqrt{E_1^2+E_2^2}')}</td></tr>
<tr><td>Hợp góc ${m('\\alpha')}</td><td>${m('E^2=E_1^2+E_2^2+2E_1E_2\\cos\\alpha')}</td></tr>
<tr><td>${m('E_1=E_2')}, hợp góc ${m('\\alpha')}</td><td>${m('E=2E_1\\cos\\dfrac{\\alpha}{2}')}</td></tr></table>
<div class="vd"><b>Ví dụ:</b> ${m('q_1=+4\\ \\mathrm{nC}')} ở A, ${m('q_2=+12\\ \\mathrm{nC}')} ở B, không khí; ${m('MA=3\\ \\mathrm{cm}')}, ${m('MB=6\\ \\mathrm{cm}')}, ${m('\\widehat{AMB}=90^\\circ')}: ${m('E_1=4\\cdot10^4')}, ${m('E_2=3\\cdot10^4\\ \\mathrm{V/m}')}, hai vectơ vuông góc nên ${m('E=\\sqrt{16+9}\\cdot10^4=5\\cdot10^4\\ \\mathrm{V/m}')}.</div>
${ktn([4])}
<h3><i>2</i>Ba cái bẫy hay sập</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“${m('E=F/q')}, nên ${m('q')} càng lớn thì ${m('E')} càng nhỏ.”</b> ${m('E=F/q')} chỉ là cách đo; ${m('E')} tại M do điện tích nguồn quyết định.</span></div>
<div class="trap"><span><b>Cộng độ lớn thay vì cộng vectơ.</b> Dấu của ${m('Q')} chỉ để định chiều ${vE}, không để cộng trừ. Vẽ các mũi tên trước, rồi mới cộng theo góc giữa chúng.</span></div>
<div class="trap"><span><b>“Đường sức là đường điện tích chạy theo.”</b> Đường sức chỉ hướng lực; điện tích có vận tốc ban đầu thì quỹ đạo thường lệch khỏi đường sức.</span></div></div>
${ktn([5, 6])}
<h3><i>3</i>Bài toán mẫu: hai điện tích và một góc vuông ẩn</h3>${tag('3·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin-top:0">Trong không khí, ${m('q_1=+12\\ \\mathrm{nC}')} tại A, ${m('q_2=-16\\ \\mathrm{nC}')} tại B, ${m('AB=5\\ \\mathrm{cm}')}; M cách A ${cm(3)}, cách B ${cm(4)}. Tính ${m('E_1')}, ${m('E_2')}, ${m('E')} tổng hợp tại M và lực lên electron đặt tại M.</p>
<ul>
<li>${m('E_1=9\\cdot10^9\\cdot\\dfrac{12\\cdot10^{-9}}{0{,}03^2}=1{,}2\\cdot10^5\\ \\mathrm{V/m}')}, ra xa A; ${m('E_2=9\\cdot10^4\\ \\mathrm{V/m}')}, về B.</li>
<li>${m('3^2+4^2=5^2')}: tam giác AMB vuông tại M nên ${m('\\vec E_1\\perp\\vec E_2')}.</li>
<li>${m('E=\\sqrt{(1{,}2\\cdot10^5)^2+(9\\cdot10^4)^2}=1{,}5\\cdot10^5\\ \\mathrm{V/m}')}.</li>
<li>${m('F=|q|E=1{,}6\\cdot10^{-19}\\cdot1{,}5\\cdot10^5=2{,}4\\cdot10^{-14}\\ \\mathrm N')}, ngược chiều ${vE}.</li>
</ul></div>${H.tamGiac345()}</div>
${ktn([7])}
<h3><i>4</i>Đời sống</h3>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Lọc bụi tĩnh điện:</b> điện trường hút bụi tích điện vào tấm thu. <b>Máy in laser, photocopy:</b> mực bột bám vào chỗ trống tích điện.</li>
<li><b>Điện trường Trái Đất</b> gần mặt đất lúc trời quang cỡ 100–200 V/m, hướng xuống. <b>Sét:</b> điện trường giữa mây và đất đủ mạnh làm không khí dẫn điện.</li>
</ul></div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Điện trường là gì? Tính chất cơ bản của nó? Dò điện trường bằng cách nào?', 4)}
${cot(`<b>2.</b> Công thức định nghĩa cường độ điện trường, đơn vị. Khi nào ${vF} ngược chiều ${vE}?`, 4)}
${cot(`<b>3.</b> ${vE} của điện tích điểm ${m('Q')}: chiều, độ lớn? ${m('r')} gấp đôi thì ${m('E')} thế nào?`, 5)}
${cot('<b>4.</b> Kể các đặc điểm của đường sức điện: tiếp tuyến, cắt nhau không, ra – vào ở đâu, mau – thưa nói gì?', 5)}
${cot('<b>5.</b> Phát biểu nguyên lí chồng chất. Hai vectơ vuông góc thì độ lớn tổng hợp tính thế nào?', 4)}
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
<p style="margin:0 0 .6mm">${kk1}.</p>
<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>${thuThach([
    ['★', `Điện tích ${m('Q=+2\\ \\mathrm{nC}')} trong không khí. Tính ${m('E')} tại điểm cách nó ${cm(3)} và lực lên ${m('q=-1\\ \\mathrm{nC}')} đặt ở đó (độ lớn, hướng).`, 3],
    ['★★', `${m('q_1=+4\\ \\mathrm{nC}')} tại A, ${m('q_2=+1\\ \\mathrm{nC}')} tại B, ${m('AB=9\\ \\mathrm{cm}')}, trong không khí. Tìm điểm có điện trường tổng hợp bằng 0.`, 4],
    ['★★★', `Ba điện tích ${m('+q')} bằng nhau đặt ở ba đỉnh tam giác đều. Điện trường ở tâm tam giác bằng bao nhiêu? Lập luận, không tính số.`, 4],
  ])}</div>${H.tamGiacDeu('Ba điện tích +q bằng nhau.')}</div>
<h3><i>3</i>Mô phỏng PhET</h3>
${phet([
    ['charges-and-fields', 'Điện tích và điện trường', wl('Dự đoán: mũi tên quanh +1 nC chỉ về', 1) + wl('Thấy khi đưa đầu đo ra xa:', 2)],
  ])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<p style="margin:0 0 .6mm">Dùng cho cả phần bài tập: ${kk1}; ${ee}.</p>
<h3><i>1</i>Dạng 1 · Từ lực trên điện tích thử tìm ${m('E')} ★</h3>${tag('7·1')}
${vd('Phần I', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Tại điểm M trong một điện trường, đặt điện tích thử ${m('q_1=-4\\ \\mathrm{nC}')} thì nó chịu lực điện ${m('6\\cdot10^{-4}\\ \\mathrm N')} hướng về phía bắc. Cường độ điện trường tại M</div>${H.d1('')}</div>`
  + p1([`có độ lớn ${Vm('1{,}5\\cdot10^{5}')}, hướng về phía bắc.`, `có độ lớn ${Vm('1{,}5\\cdot10^{5}')}, hướng về phía nam.`, `có độ lớn ${Vm('2{,}4\\cdot10^{-12}')}, hướng về phía nam.`, `có độ lớn ${Vm('6{,}7\\cdot10^{-6}')}, hướng về phía bắc.`], true), 3)}
${tl('Phần III', `Tại M, điện tích thử ${m('q_1=+3\\ \\mathrm{nC}')} chịu lực điện ${nw(m('1{,}0\\cdot10^{-3}\\ \\mathrm N'))}. Bỏ ${m('q_1')}, đặt vào M điện tích thử ${m('q_2=-2\\ \\mathrm{nC}')}. Lực điện lên ${m('q_2')} bằng ${m('x\\cdot10^{-4}\\ \\mathrm N')}. Tìm ${m('x')} <i>(làm tròn kết quả đến chữ số hàng phần mười)</i>.`, lines(3) + p3())}
<h3><i>2</i>Dạng 2 · Điện trường của một điện tích điểm ★</h3>${tag('7·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Một điện tích điểm ${m('Q=-6\\ \\mathrm{nC}')} đặt cố định trong không khí. Điểm M cách ${m('Q')} một đoạn ${cm(3)}. Đặt tại M điện tích thử ${m('q=+2\\ \\mathrm{nC}')}.</div>${H.d2('')}</div>`
  + p2([`Cường độ điện trường tại M hướng ra xa ${m('Q')}.`,
        `Cường độ điện trường tại M có độ lớn ${Vm('6{,}0\\cdot10^{4}')}.`,
        `Lực điện lên ${m('q')} có độ lớn ${nw(m('1{,}2\\cdot10^{-4}\\ \\mathrm N'))}.`,
        `Nếu M cách ${m('Q')} một đoạn ${cm(6)} thì cường độ điện trường tại M giảm còn một nửa.`]), 7)}
${tl('Phần I', `Một điện tích điểm ${m('Q=+4\\ \\mathrm{nC}')} đặt trong không khí. Cường độ điện trường tại điểm M cách ${m('Q')} một đoạn ${cm(6)} là`
  + p1([`${Vm('6{,}0\\cdot10^{2}')}, hướng ra xa ${m('Q')}.`, `${Vm('1{,}0\\cdot10^{4}')}, hướng về phía ${m('Q')}.`, `${Vm('1{,}0\\cdot10^{4}')}, hướng ra xa ${m('Q')}.`, `${Vm('6{,}0\\cdot10^{2}')}, hướng về phía ${m('Q')}.`], true), chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Điện trường trong điện môi, tỉ lệ theo khoảng cách ★★</h3>${tag('8·1')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 46mm"><div>Một điện tích điểm ${m('Q=+8\\ \\mathrm{nC}')} đặt cố định trong dầu có hằng số điện môi ${m('\\varepsilon=2')}. Điểm M, N nằm trên một tia đi ra từ ${m('Q')}, cách ${m('Q')} lần lượt ${cm(4)} và ${cm(12)}. Điểm P trên tia đó có cường độ điện trường ${Vm('900')}. Khoảng cách từ P đến ${m('Q')} bằng bao nhiêu cm?</div>${H.d3('')}</div>`, 5)}
${tl('Phần III', `Một điện tích điểm ${m('Q=+5\\ \\mathrm{nC}')} đặt trong dầu có ${m('\\varepsilon=2{,}5')}. Điểm P có cường độ điện trường ${Vm('500')}. Khoảng cách từ P đến ${m('Q')} bằng bao nhiêu cm? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Hai vectơ cùng phương ★★</h3>${tag('8·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 50mm"><div>Trong không khí, đặt ${m('q_1=+9\\ \\mathrm{nC}')} tại A và ${m('q_2=-4\\ \\mathrm{nC}')} tại B, ${m('AB=4\\ \\mathrm{cm}')}. I là trung điểm AB; M nằm trên đường thẳng AB, ngoài đoạn AB, về phía B, cách B ${cm(2)}.</div>${H.d4('')}</div>`
  + p2([`Tại I, ${m('\\vec E_1')} và ${m('\\vec E_2')} cùng chiều.`,
        `Cường độ điện trường tổng hợp tại I xấp xỉ ${Vm('2{,}9\\cdot10^{5}')}.`,
        `Tại M, ${m('\\vec E_1')} và ${m('\\vec E_2')} cùng chiều.`,
        `Cường độ điện trường tổng hợp tại M bằng ${Vm('6{,}75\\cdot10^{4}')} và hướng ra xa B.`]), 5)}
${tl('Phần III', `Trong không khí, đặt ${m('q_1=+2\\ \\mathrm{nC}')} tại A và ${m('q_2=-8\\ \\mathrm{nC}')} tại B, ${m('AB=10\\ \\mathrm{cm}')}. Điểm M nằm trên đường thẳng AB, ngoài đoạn AB, về phía A, cách A ${cm(5)}. Cường độ điện trường tổng hợp tại M bằng bao nhiêu V/m?`, lines(4) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Hai điện tích bằng nhau, điểm trên trung trực ★★★</h3>${tag('9·1')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Trong không khí, hai quả cầu nhỏ cùng tích điện ${m('Q=+5\\ \\mathrm{nC}')} giữ cố định tại A và B, ${m('AB=8\\ \\mathrm{cm}')}. Điểm M nằm trên đường trung trực của AB, cách trung điểm H của AB một đoạn ${cm(3)}. Cường độ điện trường tổng hợp tại M bằng ${m('x\\cdot10^{4}\\ \\mathrm{V/m}')}. Tìm ${m('x')} <i>(làm tròn kết quả đến chữ số hàng phần mười)</i>.</div>${H.d5('')}</div>`, 8)}
${tl('Phần I', `Trong không khí, hai điện tích ${m('Q=+4\\ \\mathrm{nC}')} đặt tại A và B, ${m('AB=6\\ \\mathrm{cm}')}. Điểm M nằm trên đường trung trực của AB, cách trung điểm H của AB một đoạn ${cm(4)}. Cường độ điện trường tổng hợp tại M có độ lớn xấp xỉ`
  + p1([Vm('2{,}9\\cdot10^{4}'), Vm('2{,}3\\cdot10^{4}'), Vm('1{,}7\\cdot10^{4}'), m('0')]), chon())}
<h3><i>6</i>Bài tổng hợp: hai điện tích trái dấu</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1, 2, 4, 5', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Trong không khí, đặt ${m('q_1=+8\\ \\mathrm{nC}')} tại A và ${m('q_2=-8\\ \\mathrm{nC}')} tại B, ${m('AB=8\\ \\mathrm{cm}')}. H là trung điểm AB; M nằm trên đường trung trực của AB, cách H ${cm(3)}.</div>${H.ttTH('')}</div>`
  + p2([`Điện trường do ${m('q_1')} gây ra tại H có độ lớn ${Vm('4{,}5\\cdot10^{4}')}.`,
        'Điện trường tổng hợp tại H bằng 0 vì hai điện tích trái dấu, cùng độ lớn.',
        'Điện trường tổng hợp tại M song song với AB, hướng từ A sang B.',
        `Một electron đặt tại H chịu lực điện ${nw(m('1{,}44\\cdot10^{-14}\\ \\mathrm N'))} hướng về B.`]), lines(5))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 6,7 &nbsp;|&nbsp; D2: C &nbsp;|&nbsp; D3: 19 &nbsp;|&nbsp; D4: 4000 &nbsp;|&nbsp; D5: B &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
