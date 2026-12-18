// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL10 Bài 4 · Độ dịch chuyển và quãng đường đi được (lesson 49).
// Nội dung theo content/lesson-samples/l10-do-dich-chuyen-quang-duong/theory.src.html (bản khớp SGK KNTT 17/12: mở bài vòng sân trường,
// II.1–II.5, ba bẫy, bài toán mẫu đạp xe, câu 1–7) + scripts/data/bai-tap-mau/49.json (5 dạng). Bảng ray uốn lấy từ ruột tập cũ (cùng số web).
// Không có PhET trong bài → QR trỏ hai video thí nghiệm dựng lại của bài (xe tới–lùi trên thước, xe trên ray uốn).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai4.mjs → out/ruot-tap-vl10-bai4-tomtat.pdf
import { hinhL10b4 as H } from './hinh-l10-bai4.mjs';

export const traTT = 'chất điểm 1·1 · hệ quy chiếu 1·2 · độ dịch chuyển 2·1 · quãng đường 2·2 · tốc độ trung bình 3·1 · bẫy 3·2 · bài toán mẫu 3·3 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const vtb = m('v_{\\mathrm{tb}}');
  const pi = nw(m('\\pi\\approx3{,}14'));
  const kmh = nw(m('1\\ \\mathrm{m/s}=3{,}6\\ \\mathrm{km/h}'));
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (Câu 1–7), không in đáp án
  const ktn = ktnTu({
    1: { de: 'Trường hợp nào vật được coi là chất điểm?', ops: ['Ô tô đang lùi vào chỗ đỗ trong gara', 'Người ngồi trên ghế xoay đang quay tròn tại chỗ', 'Xe khách chạy từ Hà Nội vào Huế', 'Trái Đất khi xét chuyển động tự quay quanh trục'], doc: true },
    2: { de: `Cùng thước như hình xe tới rồi lùi. Xe đi từ ${nw(m('x_1=70\\ \\mathrm{cm}'))} tới ${nw('90 cm')} rồi lùi về ${nw(m('x_2=40\\ \\mathrm{cm}'))}. Độ dịch chuyển là`, ops: [m('30\\ \\mathrm{cm}'), m('70\\ \\mathrm{cm}'), m('-50\\ \\mathrm{cm}'), m('-30\\ \\mathrm{cm}')] },
    3: { de: `Xe chạy từ vạch ${nw('20 cm')} tới ${nw('80 cm')} rồi lùi về ${nw('50 cm')}, hết ${nw('6 s')}. Tốc độ trung bình là`, ops: [m('5\\ \\mathrm{cm/s}'), m('8{,}3\\ \\mathrm{cm/s}'), m('10\\ \\mathrm{cm/s}'), m('15\\ \\mathrm{cm/s}')] },
    4: { de: 'Trường hợp nào độ lớn độ dịch chuyển bằng quãng đường đi được?', ops: ['Thang máy đi thẳng từ tầng 1 lên tầng 8, không quay xuống', `Vận động viên chạy đúng một vòng sân vận động ${nw('400 m')}`, 'Xe đi thẳng từ A đến B rồi quay về A trên cùng con đường', 'Ô tô chạy theo đường đèo uốn lượn từ chân lên đỉnh dốc'], doc: true },
    5: { de: `Chọn trục ${m('Ox')} hướng từ Tây sang Đông. Một xe đi thẳng ${nw('5 km')} về phía Tây, không đổi chiều. Nhận xét đúng là`, ops: [m('d=5\\ \\mathrm{km};\\ s=-5\\ \\mathrm{km}'), m('d=-5\\ \\mathrm{km};\\ s=5\\ \\mathrm{km}'), m('d=-5\\ \\mathrm{km};\\ s=-5\\ \\mathrm{km}'), `${m('d=5\\ \\mathrm{km};\\ s=5\\ \\mathrm{km}')}, vì độ dài không âm`], doc: true },
    6: { de: `Robot hút bụi đi thẳng ${nw('6 m')} về phía Bắc, rồi rẽ đi thẳng ${nw('8 m')} về phía Đông. Độ lớn độ dịch chuyển của robot là`, ops: [m('14\\ \\mathrm m'), m('2\\ \\mathrm m'), m('10\\ \\mathrm m'), m('48\\ \\mathrm m')] },
    7: { de: `Hôm sau, người đó đi ${nw('1,2 km')} về phía Đông, rồi quay lại ${nw('0,5 km')} về phía Tây trên cùng con đường, hết ${nw('6 phút')}. Độ lớn độ dịch chuyển và tốc độ trung bình là`, ops: [`${nw('1,3 km')} và ${nw('17 km/h')}`, `${nw('1,7 km')} và ${nw('17 km/h')}`, `${nw('0,7 km')} và ${nw('7 km/h')}`, `${nw('0,7 km')} và ${nw('17 km/h')}`] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, chuyển động – chất điểm, hệ quy chiếu -->
<section class="page">
${head('BÀI 4 · ĐỘ DỊCH CHUYỂN VÀ QUÃNG ĐƯỜNG ĐI ĐƯỢC', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu <b>chất điểm</b>, <b>hệ quy chiếu</b>; xác định vị trí bằng toạ độ</div>
<div style="margin:.3mm 0"><span class="ck"></span>Phân biệt <b>độ dịch chuyển</b> với <b>quãng đường đi được</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính độ dịch chuyển, tốc độ trung bình</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Chạy đúng một vòng sân trường rồi dừng ngay vạch xuất phát. Đồng hồ thể thao báo “đã đi ${nw('60 m')}”, người bạn đứng ở vạch nói “không dịch chuyển tí nào”. Ai đúng?</p>
<div class="opt"><span class="b">A</span><span>Chỉ đồng hồ đúng: đi 60 m tức là dịch chuyển 60 m</span></div>
<div class="opt"><span class="b">B</span><span>Cả hai đúng: mỗi người nói về một đại lượng khác</span></div>
<div class="opt"><span class="b">C</span><span>Chỉ người bạn đúng: về chỗ cũ nên đồng hồ đo sai</span></div>
<div class="opt"><span class="b">D</span><span>Cả hai sai: dịch chuyển phải là nửa vòng, 30 m</span></div>
<div class="ln"><b>Dự đoán:</b></div><div class="ln"><b>Vì:</b></div><div class="ln"></div></div>
${H.sanTruong()}</div>
<h3><i>3</i>Chuyển động, chất điểm, quỹ đạo</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Chuyển động cơ:</b> vị trí của vật thay đổi so với vật khác theo thời gian. Chuyển động có <b>tính tương đối</b>: ngồi trên xe buýt thì đứng yên so với ghế nhưng chuyển động so với cột đèn.</li>
</ul><ul style="margin-top:0">
<li><b>Chất điểm:</b> vật có kích thước rất nhỏ so với độ dài đường đi (hoặc khoảng cách đang xét); khối lượng bằng khối lượng của vật.</li>
</ul><ul style="margin-top:0">
<li><b>Quỹ đạo:</b> đường mà chất điểm vạch ra khi chuyển động.</li>
</ul></div>
<div class="vd"><b>Ví dụ:</b> máy bay bay TP.HCM – Hà Nội (khoảng ${nw('1150 km')}) là chất điểm trên bản đồ; cũng máy bay ấy lăn vào ô đỗ thì không coi là chất điểm.</div>
${ktn([1])}
<h3><i>4</i>Hệ quy chiếu: vị trí và thời điểm</h3>${tag('1·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Vị trí:</b> chọn vật mốc ${m('O')}, trục ${m('Ox')} dọc đường đi. Vật ở ${m('M')} có toạ độ ${m('x=\\overline{OM}')} (độ dài kèm dấu): dương khi ${m('M')} ở phía dương của ${m('O')}, âm khi ở phía âm.</li>
</ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Trên mặt phẳng:</b> hệ toạ độ ${m('Oxy')} có tỉ lệ xích; hệ toạ độ địa lí: ${m('Ox')} Tây – Đông, ${m('Oy')} Nam – Bắc (vd ${nw('30 m')}, ${nw('45°')} Đông – Bắc).</li>
<li><b>Thời điểm:</b> chọn gốc thời gian, dùng đồng hồ đo thời gian từ gốc. Khoảng thời gian ${m('\\Delta t')} là hiệu hai thời điểm; đổi gốc thời gian thì thời điểm đổi, ${m('\\Delta t')} giữ nguyên.</li>
</ul></div>${H.trucToaDo()}</div>
<div class="vd"><b>Ví dụ:</b> xe điều khiển chạy dọc cây thước trên sàn; gốc ${m('O')} ở đầu thước, ${m('Ox')} dương sang phải. Xe ở vạch ${nw('80 cm')} thì ${nw(m('x=+80\\ \\mathrm{cm}'))}. Đi “từ 7 giờ đến 7 giờ 45 phút” thì ${nw(m('\\Delta t=45'))} phút.</div>
<div class="chot"><div class="nhan">Hệ quy chiếu</div>Hệ toạ độ gắn với vật mốc + gốc thời gian và đồng hồ. Đổi vật mốc thì toạ độ đổi; đổi gốc thời gian thì thời điểm đổi.</div>
${foot(1)}</section>

<!-- TRANG 2: độ dịch chuyển, quãng đường, thí nghiệm ray uốn -->
<section class="page">
${head('ĐỘ DỊCH CHUYỂN · QUÃNG ĐƯỜNG ĐI ĐƯỢC')}
<h3><i>1</i>Độ dịch chuyển</h3>${tag('2·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Độ dịch chuyển</b> ${m('\\vec d')} là đại lượng <b>vectơ</b>, cho biết độ dài và hướng của sự thay đổi vị trí.</li>
</ul><ul style="margin-top:0">
<li>Vẽ bằng mũi tên nối <b>vị trí đầu</b> tới <b>vị trí cuối</b>; độ lớn bằng khoảng cách giữa hai vị trí.</li>
</ul></div>
<div class="fx"><div class="ten">Độ dịch chuyển trên đường thẳng</div>
<div class="fxl">${m('d=\\Delta x=x_2-x_1')}</div>
<ul class="dn"><li><span class="ky">${m('d')}</span><span>độ dịch chuyển (m); dấu của ${m('d')} cho biết chiều dịch chuyển</span></li><li><span class="ky">${m('x_1')}</span><span>toạ độ vị trí đầu (m)</span></li><li><span class="ky">${m('x_2')}</span><span>toạ độ vị trí cuối (m)</span></li></ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Ví dụ xe tới rồi lùi:</b> xe điều khiển đi từ ${nw(m('x_1=20\\ \\mathrm{cm}'))} tới ${nw('80 cm')}, rồi lùi về ${nw(m('x_2=50\\ \\mathrm{cm}'))}.</li>
<li>Đoạn đã chạy ${m('60+30=90\\ \\mathrm{cm}')}, nhưng ${m('d=50-20=30\\ \\mathrm{cm}')}: độ dịch chuyển chỉ cần điểm đầu và điểm cuối.</li>
</ul></div>${H.xeToiLui('Nét đứt: đường xe chạy. Mũi tên đỏ: nối vị trí đầu với vị trí cuối.')}</div>
${ktn([2])}
<h3><i>2</i>Quãng đường đi được, so với độ dịch chuyển</h3>${tag('2·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Quãng đường đi được</b> ${m('s')}: độ dài vật đi được trong suốt quá trình; đại lượng <b>vô hướng</b>, không âm.</li>
</ul></div>
<table class="gon"><tr><th style="width:70mm">Cách đi</th><th>So sánh</th></tr>
<tr><td>Thẳng, không đổi chiều</td><td>${m('|d|=s')}</td></tr>
<tr><td>Đổi chiều hoặc đi đường cong</td><td>${m('|d|<s')}</td></tr>
<tr><td>Quay về chỗ cũ</td><td>${m('d=0')}, còn ${m('s>0')}</td></tr></table>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Thí nghiệm ray uốn:</b> xe đồ chơi chạy trên ray uốn 4 hình; đo ${m('s')} bằng sợi chỉ đặt dọc ray, đo ${m('d')} bằng thước nối thẳng điểm đầu với điểm dừng (số liệu minh hoạ).</li>
</ul></div>${H.rayUon()}</div>
<table class="gon"><tr><th>Hình ray</th><th>${m('s')} (cm)</th><th>${m('d')} (cm)</th></tr>
<tr><td>thẳng ${nw('30 cm')}</td><td>30,2</td><td>30,0</td></tr>
<tr><td>nửa vòng, ${nw(m('r=10\\ \\mathrm{cm}'))}</td><td>31,9</td><td>20,1</td></tr>
<tr><td>chữ L ${nw('30 cm + 40 cm')}</td><td>70,6</td><td>49,9</td></tr>
<tr><td>trọn vòng, ${nw(m('r=10\\ \\mathrm{cm}'))}</td><td>63,5</td><td>0,0</td></tr></table>
<div class="tt-ly"><ul>
<li><b>Rút ra:</b> chỉ ray thẳng cho ${m('d\\approx s')}; vòng kín cho ${m('d=0')} dù xe chạy hơn ${nw('60 cm')}. Theo lí thuyết nửa vòng có ${m('s=\\pi r\\approx31{,}4\\ \\mathrm{cm}')}, ${m('d=2r=20\\ \\mathrm{cm}')}; cột ${m('s')} lệch hơn vì sợi chỉ khó bám sát chỗ cong.</li>
</ul></div>
${foot(2)}</section>

<!-- TRANG 3: tốc độ trung bình, ba cái bẫy, bài toán mẫu -->
<section class="page">
${head('TỐC ĐỘ TRUNG BÌNH · BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Tốc độ trung bình (học kĩ ở Bài 5)</h3>${tag('3·1')}
<div class="fx"><div class="ten">Tốc độ trung bình</div>
<div class="fxl">${m('v_{\\mathrm{tb}}=\\dfrac{s}{t}')}</div>
<ul class="dn"><li><span class="ky">${vtb}</span><span>tốc độ trung bình (m/s hoặc km/h); không cho biết hướng</span></li><li><span class="ky">${m('s')}</span><span>quãng đường đi được (m hoặc km)</span></li><li><span class="ky">${m('t')}</span><span>thời gian đi hết quãng đường đó (s hoặc h)</span></li></ul>
<div class="fxg">${kmh} vì ${nw(m('1\\ \\mathrm h=3600\\ \\mathrm s'))}</div></div>
<div class="vd"><b>Ví dụ:</b> chạy một vòng sân ${nw('60 m')} hết ${nw('20 s')}: ${m('d=0')} nhưng ${m('v_{\\mathrm{tb}}=60/20=3\\ \\mathrm{m/s}')} ${nw(`${m('=10{,}8\\ \\mathrm{km/h}')}`)}.</div>
${ktn([3])}
<h3><i>2</i>Ba cái bẫy</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Đi bao nhiêu thì dịch chuyển bấy nhiêu.”</b> Chỉ khi <b>thẳng và không đổi chiều</b> mới có ${m('|d|=s')}; chạy một vòng sân thì ${m('s=60\\ \\mathrm m')} nhưng ${m('d=0')}.</span></div>
<div class="trap"><span><b>Thấy dấu âm là gạch bỏ.</b> Dấu của ${m('d')} cho biết vật dịch chuyển ngược chiều dương đã chọn; ${m('s')} luôn không âm.</span></div>
<div class="trap"><span><b>Cộng độ dịch chuyển như cộng số.</b> Tổng hợp là tổng vectơ ${m('\\vec d=\\vec d_1+\\vec d_2')} (nối đuôi hai mũi tên): đi ${nw('3 m')} về Bắc rồi ${nw('4 m')} về Đông thì ${m('s=7\\ \\mathrm m')} nhưng ${m('d=5\\ \\mathrm m')}. Trong bảng, ${m('d_1')}, ${m('d_2')} là độ lớn từng đoạn.</span></div></div>
${ktn([4, 5])}
<table class="gon"><tr><th>Hai đoạn cùng phương</th><th>Hai đoạn vuông góc</th></tr>
<tr><td>Cùng chiều: ${m('d=d_1+d_2')}</td><td>Độ lớn: ${m('d=\\sqrt{d_1^2+d_2^2}')}</td></tr>
<tr><td>Ngược chiều: ${m('d=|d_1-d_2|')}</td><td>Hướng: so với đoạn 1, ${m('\\tan\\alpha=d_2/d_1')}</td></tr></table>
${ktn([6])}
<h3><i>3</i>Bài toán mẫu: đạp xe từ nhà tới trường</h3>${tag('3·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin-top:0">Một người đạp xe đi thẳng ${nw('1,2 km')} về phía Đông tới ngã tư, rồi rẽ trái đi thẳng ${nw('0,5 km')} về phía Bắc tới trường, hết ${nw('6 phút')}. Tính quãng đường, độ dịch chuyển (độ lớn và hướng), tốc độ trung bình.</p>
<ul>
<li>${m('s=1{,}2+0{,}5=1{,}7\\ \\mathrm{km}')}.</li>
<li>Hai đoạn vuông góc: ${m('d=\\sqrt{1{,}2^2+0{,}5^2}=1{,}3\\ \\mathrm{km}')}.</li>
<li>${m('\\tan\\alpha=0{,}5/1{,}2')} ${m('\\Rightarrow\\alpha\\approx23^\\circ')} từ hướng Đông về phía Bắc.</li>
<li>${m('t=0{,}1\\ \\mathrm h')}; ${m('v_{\\mathrm{tb}}=1{,}7/0{,}1=17\\ \\mathrm{km/h}')} (dùng ${m('s')}, không dùng ${m('d')}).</li>
<li><b>Tự kiểm:</b> có rẽ nên ${m('d<s')}; ${m('d')} lớn hơn từng cạnh, nhỏ hơn tổng hai cạnh.</li>
</ul></div>${H.dapXe()}</div>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Chuyển động cơ là gì? Vì sao chuyển động có tính tương đối? Khi nào coi vật là chất điểm?', 4)}
${cot(`<b>2.</b> Hệ quy chiếu gồm những gì? Toạ độ ${m('x')} mang dấu thế nào? Thời điểm khác khoảng thời gian ra sao?`, 4)}
${cot(`<b>3.</b> Độ dịch chuyển là gì? Vẽ thế nào, tính thế nào trên trục ${m('Ox')}?`, 4)}
${cot(`<b>4.</b> Quãng đường khác độ dịch chuyển ở đâu? Khi nào ${m('|d|=s')}, khi nào ${m('|d|<s')}?`, 3)}
${cot('<b>5.</b> Tốc độ trung bình tính thế nào, có cho biết hướng không? Đổi m/s ra km/h ra sao?', 3)}
${cot('<b>6.</b> Cộng hai độ dịch chuyển cùng phương, vuông góc thế nào?', 3)}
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
<div class="fig-side" style="grid-template-columns:1fr 42mm"><div>${thuThach([
    ['★', `Xe đi trên trục ${m('Ox')} từ ${nw(m('x_1=15\\ \\mathrm{km}'))} đến ${nw(m('x_2=5\\ \\mathrm{km}'))}, không đổi chiều. Tìm ${m('d')} và ${m('s')}.`, 2],
    ['★★', `Chạy ${nw('1,5 vòng')} quanh sân tròn bán kính ${nw('50 m')}; ${pi}. Tìm ${m('s')} và độ lớn ${m('d')}.`, 3],
    ['★★★', 'Có khi nào độ lớn độ dịch chuyển lớn hơn quãng đường không? Lập luận.', 3],
  ])}</div>${H.vongRuoi('Chạy 1,5 vòng từ chỗ xuất phát. Dừng ở đâu?')}</div>
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-dd-qd-02-20261203.mp4', 'Xe tới rồi lùi trên thước', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-dd-qd-01-20261127.mp4', 'Xe trên ray uốn', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Đi rồi quay lại trên một đường thẳng ★</h3>${tag('7·1')}
${vd('Phần I', `<div class="fig-side" style="grid-template-columns:1fr 46mm"><div>Trên một đường thẳng, nhà A cách bưu điện B ${nw('800 m')}; tiệm tạp hoá C nằm giữa A và B, cách nhà ${nw('300 m')}. Chọn gốc ${m('O')} ở A, chiều dương từ A tới B. Một người đi từ A tới B rồi quay lại C. Độ dịch chuyển và quãng đường đi được lần lượt là</div>${H.d1Truc('')}</div>`
  + p1([`${nw('300 m')} và ${nw('1300 m')}.`, `${nw('1300 m')} và ${nw('300 m')}.`, `${nw('300 m')} và ${nw('800 m')}.`, `${nw('−500 m')} và ${nw('1300 m')}.`]), 0)}
${tl('Phần III', `Một người bơi trong bể dài ${nw('25 m')}: từ đầu bể bơi tới cuối bể rồi quay lại, cứ thế đủ 2 lượt đi – về, sau đó bơi thêm ${nw('10 m')} từ đầu bể thì dừng. Độ lớn độ dịch chuyển của người đó bằng bao nhiêu mét?`, lines(2) + p3())}
<h3><i>2</i>Dạng 2 · Toạ độ có dấu: ${m('d')} âm nghĩa là gì ★</h3>${tag('7·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 46mm"><div>Một xe tải chạy trên đường thẳng. Chọn gốc ${m('O')} ở trạm xăng, trục ${m('Ox')} hướng về phía Đông. Xe xuất phát ở ${nw(m('x_1=12\\ \\mathrm{km}'))}, chạy một mạch về phía Tây tới ${nw(m('x_2=-3\\ \\mathrm{km}'))}, rồi quay đầu chạy về phía Đông tới ${nw(m('x_3=2\\ \\mathrm{km}'))} thì dừng.</div>${H.d2Truc('')}</div>`
  + p2([`Độ dịch chuyển trên đoạn ${m('x_1\\to x_2')} là ${nw('−15 km')}.`,
        `Quãng đường đi được trên đoạn ${m('x_1\\to x_2')} là ${nw('−15 km')}.`,
        `Độ dịch chuyển cả hành trình là ${nw('−10 km')}.`,
        `Quãng đường đi được cả hành trình là ${nw('10 km')}.`]), 6)}
${tl('Phần I', `Chọn trục ${m('Ox')} thẳng đứng hướng lên, gốc ở sàn tầng trệt. Thang máy đi từ vị trí ${nw(m('x_1=18\\ \\mathrm m'))} xuống tầng hầm ở ${nw(m('x_2=-3\\ \\mathrm m'))}, rồi đi lên tới ${nw(m('x_3=6\\ \\mathrm m'))} thì dừng. Độ dịch chuyển cả hành trình của thang máy là`
  + p1([m('-12\\ \\mathrm m'), m('12\\ \\mathrm m'), m('30\\ \\mathrm m'), m('-21\\ \\mathrm m')]), chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Hai đoạn vuông góc: độ lớn và hướng của ${m('d')} ★★</h3>${tag('8·1')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 42mm"><div>Một học sinh đi bộ từ nhà tới trường: đi thẳng ${nw('900 m')} về phía Đông tới ngã tư, rồi rẽ trái đi thẳng ${nw('1200 m')} về phía Bắc thì tới trường. Độ dịch chuyển của học sinh hợp với hướng Đông một góc bao nhiêu độ? <i>(Kết quả làm tròn đến hàng đơn vị.)</i></div>${H.d3VuongGoc('')}</div>`, 4)}
${tl('Phần III', `Một thuyền đi thẳng ${nw('2,4 km')} về phía Bắc, rồi đổi hướng đi thẳng ${nw('1,0 km')} về phía Đông. Độ lớn độ dịch chuyển của thuyền bằng bao nhiêu kilômét?`, lines(2) + p3())}
<h3><i>4</i>Dạng 4 · Tốc độ trung bình khi có đoạn nghỉ ★★</h3>${tag('8·2')}
${vd('Phần III', `Một người đạp xe trên đường thẳng, không đổi chiều: đạp ${nw('4 km')} từ nhà tới công viên hết ${nw('20 phút')}, nghỉ ${nw('10 phút')}, rồi đạp tiếp ${nw('2 km')} tới sân bóng hết ${nw('20 phút')}. Tốc độ trung bình trên cả hành trình bằng bao nhiêu km/h? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, 4)}
${tl('Phần I', `Một người chạy bộ trên đường thẳng, không đổi chiều: chạy ${nw('3 km')} hết ${nw('15 phút')}, nghỉ ${nw('5 phút')}, rồi chạy tiếp ${nw('2 km')} hết ${nw('20 phút')}. Tốc độ trung bình trên cả hành trình là`
  + p1([m('7{,}5\\ \\mathrm{km/h}'), m('9{,}0\\ \\mathrm{km/h}'), m('8{,}6\\ \\mathrm{km/h}'), m('10\\ \\mathrm{km/h}')]), chon())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Quay đầu rồi rẽ vuông góc ★★★</h3>${tag('9·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 42mm"><div>Một xe mô hình chạy trên sàn nhà. Từ điểm ${m('O')}, xe đi thẳng ${nw('7 m')} về phía Đông, quay đầu đi ${nw('3 m')} về phía Tây trên cùng đường, rồi rẽ đi thẳng ${nw('3 m')} về phía Bắc thì dừng. Cả hành trình mất ${nw('26 s')}.</div>${H.d5QuayRe()}</div>`
  + p2([`Quãng đường xe đi được là ${nw('13 m')}.`,
        `Độ lớn độ dịch chuyển của xe là ${nw('5 m')}.`,
        `Tốc độ trung bình của xe xấp xỉ ${nw('0,19 m/s')}.`,
        `Độ dịch chuyển hợp với hướng Đông một góc khoảng ${nw('37°')} về phía Bắc.`]), 5)}
${tl('Phần III', `Một ô tô đồ chơi đi thẳng ${nw('8 m')} về phía Bắc, quay đầu đi ${nw('2 m')} về phía Nam trên cùng đường, rồi rẽ đi thẳng ${nw('8 m')} về phía Đông thì dừng. Độ lớn độ dịch chuyển của ô tô bằng bao nhiêu mét?`, lines(3) + p3())}
<h3><i>6</i>Bài tổng hợp: đạp xe qua ba điểm</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–5', `Chọn gốc ${m('O')} ở nhà, trục ${m('Ox')} hướng về phía Đông. Một người đạp xe ${nw('3,0 km')} về phía Đông tới hiệu sách, quay lại ${nw('1,0 km')} về phía Tây tới tiệm bánh, rồi rẽ đi ${nw('1,5 km')} về phía Bắc tới nhà bạn. Thời gian đạp tổng cộng ${nw('20 phút')}, thêm ${nw('4 phút')} nghỉ ở hiệu sách.`
  + p2([`Độ dịch chuyển từ hiệu sách tới tiệm bánh là ${nw('+1,0 km')}.`,
        `Quãng đường đi được cả hành trình là ${nw('5,5 km')}.`,
        `Độ lớn độ dịch chuyển từ nhà tới nhà bạn là ${nw('2,5 km')}.`,
        `Kể cả lúc nghỉ, tốc độ trung bình cả hành trình là ${nw('16,5 km/h')}.`]), lines(5))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 10 &nbsp;|&nbsp; D2: A &nbsp;|&nbsp; D3: 2,6 &nbsp;|&nbsp; D4: A &nbsp;|&nbsp; D5: 10 &nbsp;|&nbsp; Tổng hợp: a) Sai · b) Đúng · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
