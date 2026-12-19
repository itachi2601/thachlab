// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL11 Bài 8 · Mô tả sóng (lesson 27).
// Nội dung theo content/lesson-samples/l11-mo-ta-song/theory.src.html (bản khớp SGK KNTT 17/12) + scripts/data/bai-tap-mau/27.json (5 dạng).
// Hình dùng lại hinh-l11-bai8.mjs (khán đài, khay nước, truyền O→M, hai trục, bài mẫu O–M, sườn sóng, hai đồ thị d5/tt51).
// PhET: wave-on-a-string (bản tiếng Việt). Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai8.mjs → out/ruot-tap-vl11-bai8-tomtat.pdf
import { hinhL11b8 as H } from './hinh-l11-bai8.mjs';

export const traTT = 'sóng cơ 1·1 · sáu đại lượng 2·1 · phương trình sóng 2·2 · đồ thị u–t, u–x 3·1 · bẫy 3·2 · bài toán mẫu 3·3 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const L = m('\\lambda'), v = m('v'), fq = m('f'), Tc = m('T'), dp = m('\\Delta\\varphi'), uM = m('u_M');
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (bẫy 1–3, câu 1–3), xếp theo mục; không in đáp án
  const ktn = ktnTu({
    1: { de: 'Sóng lan tới chỗ một chiếc lá nổi trên mặt hồ. Chiếc lá sẽ', ops: ['nhấp nhô tại chỗ.', 'trôi theo chiều truyền.', 'đứng yên tuyệt đối.', 'bị kéo chìm xuống đáy.'] },
    2: { de: `Một sóng cơ có chu kì ${nw(m('T=0{,}4\\ \\mathrm s'))} lan truyền với tốc độ ${nw(m('v=2{,}5\\ \\mathrm{m/s}'))}. Bước sóng của sóng này là`, ops: [m('0{,}16\\ \\mathrm m'), m('1\\ \\mathrm m'), m('6{,}25\\ \\mathrm m'), m('0{,}4\\ \\mathrm m')] },
    3: { de: `Sóng có ${nw(m('v=40\\ \\mathrm{cm/s}'))}, ${nw(m('f=20\\ \\mathrm{Hz}'))}. Điểm M cách nguồn O đoạn ${nw('5 cm')}. Dao động của M so với O là`, ops: ['cùng pha.', 'ngược pha.', 'vuông pha.', 'chưa xác định được.'] },
    4: { de: 'Sóng truyền trên dây từ trái sang phải. Tại một thời điểm, điểm P ở sườn bên phải của một đỉnh sóng (phía trước theo chiều truyền). Ngay sau đó P sẽ', ops: ['đi lên.', 'đi xuống.', 'đứng yên.', 'chạy sang phải.'] },
    5: { de: `Sóng có ${nw(m('A=2\\ \\mathrm{cm}'))}, ${nw(m('f=50\\ \\mathrm{Hz}'))}, tốc độ truyền sóng ${nw(m('v=2\\ \\mathrm{m/s}'))}. So sánh tốc độ truyền sóng ${m('v')} với tốc độ dao động cực đại ${m('v_{\\max}')} của phần tử, phát biểu nào đúng?`, ops: [`${m('v_{\\max}=v')}.`, 'chỉ khác đơn vị.', `${m('v_{\\max}')} luôn nhỏ hơn ${m('v')}.`, `${m('v_{\\max}\\approx6{,}28\\ \\mathrm{m/s}')}.`] },
    6: { de: 'Một đồ thị hình sin có hai đỉnh liên tiếp cách nhau 4 đơn vị trên trục hoành, nhưng chưa thấy nhãn trục. Kết luận nào đúng?', ops: [`Bước sóng bằng ${nw('4 cm')}.`, `Chu kì bằng ${nw('4 s')}.`, `Chưa kết luận được: trục hoành là ${m('x')} thì đó là bước sóng, là ${m('t')} thì đó là chu kì.`, 'Cả bước sóng và chu kì đều bằng 4.'], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, sóng cơ -->
<section class="page">
${head('BÀI 8 · MÔ TẢ SÓNG', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Chỉ ra khi có sóng, cái gì truyền đi, cái gì ở tại chỗ</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính bước sóng: ${m('\\lambda=vT=\\dfrac{v}{f}')}</div>
<div style="margin:.3mm 0"><span class="ck"></span>Viết phương trình sóng tại M; tính độ lệch pha ${m('\\dfrac{2\\pi d}{\\lambda}')}</div>
<div style="margin:.3mm 0"><span class="ck"></span>Phân biệt đồ thị ${m('u')}–${m('t')} với đồ thị ${m('u')}–${m('x')}</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Khán giả lần lượt đứng lên rồi ngồi xuống, người sau chậm hơn người trước một nhịp. Làn sóng người chạy hết khán đài: thứ gì đã “đi” từ đầu này sang đầu kia?</p>
<div class="opt"><span class="b">A</span><span>Mọi khán giả đi sang khán đài bên kia rồi quay về</span></div>
<div class="opt"><span class="b">B</span><span>Chỉ trạng thái đứng lên – ngồi xuống; mỗi người vẫn ở ghế của mình</span></div>
<div class="opt"><span class="b">C</span><span>Không khí trong sân chuyển động thành một dòng chảy</span></div>
<div class="opt"><span class="b">D</span><span>Cả khán đài rung lên rồi dừng lại</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.khanDai()}</div>
<h3><i>3</i>Sóng cơ và sự truyền sóng</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Sóng cơ</b> là sự lan truyền của dao động cơ trong môi trường đàn hồi. Cần <b>nguồn dao động</b> và <b>lực liên kết</b> giữa các phần tử; chân không không truyền được sóng cơ.</li>
</ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Phần tử chỉ <b>dao động quanh vị trí cân bằng</b>; lan ra xa là <b>pha dao động</b> và <b>năng lượng</b>, không phải vật chất.</li>
<li><b>Khay nước:</b> chấm đầu vật nhọn O xuống nước đều tay; gợn tròn lan ra, miếng xốp C chỉ nhấp nhô tại chỗ.</li>
</ul></div>${H.khayNuoc('Gợn sóng lan từ O qua chỗ miếng xốp C.')}</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: sáu đại lượng, lệch pha theo khoảng cách, đổi môi trường, phương trình sóng -->
<section class="page">
${head('CÁC ĐẠI LƯỢNG ĐẶC TRƯNG · PHƯƠNG TRÌNH SÓNG')}
<h3><i>1</i>Sáu đại lượng đặc trưng của sóng</h3>${tag('2·1')}
<table class="gon"><tr><th style="width:44mm">Đại lượng</th><th>Ý nghĩa</th></tr>
<tr><td>Biên độ ${m('A')} (m, cm)</td><td>độ lệch lớn nhất khỏi vị trí cân bằng</td></tr>
<tr><td>Chu kì ${Tc} (s)</td><td>thời gian một dao động toàn phần</td></tr>
<tr><td>Tần số ${fq} (Hz)</td><td>số dao động toàn phần trong 1 s</td></tr>
<tr><td>Bước sóng ${L} (m, cm)</td><td>quãng đường sóng truyền trong một chu kì; khoảng cách gần nhất giữa hai điểm cùng phương truyền dao động cùng pha</td></tr>
<tr><td>Tốc độ truyền sóng ${v}</td><td>tốc độ lan truyền pha (m/s), do môi trường</td></tr>
<tr><td>Cường độ sóng ${m('I')}</td><td>${m('I=\\dfrac{E}{S\\,\\Delta t}')} (W/m²): năng lượng qua 1 m² vuông góc phương truyền trong 1 s</td></tr></table>
<div class="fx"><div class="ten">Liên hệ giữa các đại lượng</div>
<div class="fxl">${m('T=\\dfrac{1}{f}\\qquad \\lambda=vT=\\dfrac{v}{f}\\qquad v=\\lambda f')}</div></div>
<table class="gon"><tr><th>Hai điểm trên cùng phương truyền (${m('k')} nguyên)</th><th style="width:38mm">Khoảng cách gần nhất</th></tr>
<tr><td>Cùng pha: ${m('\\Delta\\varphi=2k\\pi')}</td><td>${m('d=\\lambda')}</td></tr>
<tr><td>Ngược pha: ${m('\\Delta\\varphi=(2k+1)\\pi')}</td><td>${m('d=\\dfrac{\\lambda}{2}')}</td></tr>
<tr><td>Vuông pha: ${m('\\Delta\\varphi=(2k+1)\\dfrac{\\pi}{2}')}</td><td>${m('d=\\dfrac{\\lambda}{4}')}</td></tr></table>
<div class="tt-ly"><ul>
<li><b>Sóng đổi môi trường:</b> nguồn quyết định nhịp nên ${fq}, ${Tc} giữ nguyên; môi trường quyết định ${v} nên ${v} đổi, kéo theo ${m('\\lambda=\\dfrac{v}{f}')} đổi. Rắn truyền nhanh nhất, rồi lỏng, khí chậm nhất. Từ đỉnh thứ nhất đến đỉnh thứ ${m('n')}: ${m('d=(n-1)\\lambda')}.</li>
</ul></div>
<div class="vd"><b>Ví dụ:</b> sóng biển đập vào bờ cách nhau ${nw('5 s')} nên ${m('T=5\\ \\mathrm s')}; hai đỉnh liên tiếp cách nhau ${nw('12 m')} nên ${m('\\lambda=12\\ \\mathrm m')}, ${m('v=\\dfrac{\\lambda}{T}=2{,}4\\ \\mathrm{m/s}')}.</div>
${ktn([2])}
<h3><i>2</i>Độ lệch pha và phương trình sóng (mở rộng)</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Nguồn O: ${m('u_O=A\\cos(\\omega t)')}; sóng truyền theo chiều dương tới M cách O đoạn ${m('d')} sau ${m('t_0=\\dfrac{d}{v}')} (trước lúc đó M đứng yên).</li>
<li>M dao động chậm hơn O đúng ${m('t_0')}: <b>trễ pha</b> ${m('\\Delta\\varphi=\\dfrac{2\\pi d}{\\lambda}')}</li>
</ul></div>${H.truyenOM()}</div>
<div class="fx"><div class="ten">Phương trình sóng tại M (sóng truyền theo chiều dương)</div>
<div class="fxl">${m('u_M=A\\cos\\left[\\omega\\left(t-\\dfrac{d}{v}\\right)\\right]=A\\cos\\left(\\omega t-\\dfrac{2\\pi d}{\\lambda}\\right)')}</div>
<ul class="dn"><li><span class="ky">${m('d')}</span><span>khoảng cách từ M tới nguồn, cùng đơn vị với ${L}</span></li></ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Xa thêm ${L} thì trễ thêm ${m('2\\pi')}; xa thêm ${m('\\dfrac{\\lambda}{2}')} thì trễ ${m('\\pi')}: hai điểm ngược pha. Điểm nào sóng tới sau thì bị <b>trừ pha</b>. Nguồn có pha ban đầu ${m('\\varphi_0')}: ${m('u_M=A\\cos\\left(\\omega t+\\varphi_0-\\dfrac{2\\pi d}{\\lambda}\\right)')}.</li>
</ul></div>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: đồ thị sóng, bẫy, bài toán mẫu -->
<section class="page">
${head('ĐỒ THỊ SÓNG · LỖI THƯỜNG GẶP · BÀI TOÁN MẪU')}
<h3><i>1</i>Đồ thị sóng: hai loại, đừng lẫn</h3>${tag('3·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Đồ thị ${m('u')}–${m('t')}</b> (MỘT điểm): hai đỉnh liên tiếp cách nhau ${Tc}; cho ${Tc}, ${fq}, ${m('A')} và điểm đó đang lên hay xuống.</li>
<li><b>Đồ thị ${m('u')}–${m('x')}</b> (MỘT lúc): hai đỉnh liên tiếp cách nhau ${L}; cho dạng sợi dây lúc đó.</li>
<li>Luôn <b>đọc nhãn trục hoành trước</b>.</li>
</ul></div>${H.haiTruc()}</div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Chiều chuyển động:</b> dịch dạng dây một chút theo chiều truyền. Sóng sang phải: sườn trước đỉnh đi lên, sườn sau đi xuống.</li>
</ul></div>
${ktn([4])}
<h3><i>2</i>Lỗi thường gặp</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Sóng đến thì vật trôi theo sóng.”</b> Phần tử chỉ nhấp nhô tại chỗ; sóng mang pha và năng lượng đi.</span></div>
<div class="trap"><span><b>Lẫn ${v} với ${m('v_{\\max}')}.</b> ${v} là tốc độ lan truyền pha, do môi trường; ${m('v_{\\max}=\\omega A')} là tốc độ lớn nhất của một phần tử, do nguồn. Không có quy luật “cái nào luôn lớn hơn”.</span></div>
<div class="trap"><span><b>Tưởng đổi môi trường thì tần số đổi.</b> ${fq}, ${Tc} khoá theo nguồn; chỉ ${v} và ${L} đổi.</span></div></div>
${ktn([5])}
<h3><i>3</i>Bài toán mẫu: phương trình sóng trên mặt nước</h3>${tag('3·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin-top:0">Sóng truyền trên mặt nước từ nguồn O theo chiều dương trục Ox với tốc độ ${nw(m('v=60\\ \\mathrm{cm/s}'))}; nguồn dao động ${nw(m('u_O=2\\cos(40\\pi t)'))} cm. a) Tính ${Tc}, ${fq}, ${L}. b) Viết phương trình của M cách O ${nw('9 cm')}. c) Tại ${nw(m('t=0{,}1625\\ \\mathrm s'))}, M ở đâu, đi theo chiều nào?</p>
<ul><li>a) ${m('f=20\\ \\mathrm{Hz}')}, ${m('T=0{,}05\\ \\mathrm s')}, ${m('\\lambda=\\dfrac{v}{f}=3\\ \\mathrm{cm}')}.</li></ul>
<ul><li>b) ${m('\\dfrac{d}{\\lambda}=3')} nên M cùng pha với O: ${m('u_M=2\\cos(40\\pi t)')} cm, dùng khi ${m('t\\ge\\dfrac{d}{v}=0{,}15\\ \\mathrm s')}.</li></ul>
<ul><li>c) ${m('0{,}1625\\ \\mathrm s>0{,}15\\ \\mathrm s')}: sóng đã tới M. Pha ${m('6{,}5\\pi')}: ${m('u_M=0')}, ${m('v_M=-\\omega A\\sin(6{,}5\\pi)<0')}, M qua vị trí cân bằng theo chiều âm.</li></ul></div>${H.mauOM()}</div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Sóng cơ là gì? Cần điều kiện nào? Có truyền được trong chân không không?', 4)}
${cot('<b>2.</b> Viết các công thức liên hệ giữa bước sóng, chu kì, tần số, tốc độ truyền sóng; nêu đơn vị. Phát biểu hai định nghĩa của bước sóng.', 5)}
${cot('<b>3.</b> Sóng sang môi trường khác: đại lượng nào không đổi, đại lượng nào đổi? Vì sao?', 4)}
${cot('<b>4.</b> M cách nguồn O đoạn d theo chiều truyền trễ pha bao nhiêu? Viết phương trình tại M.', 4)}
${cot(`<b>5.</b> Đồ thị ${m('u')}–${m('t')} và ${m('u')}–${m('x')} khác nhau ở đâu? Hai đỉnh liên tiếp cách nhau đại lượng nào?`, 4)}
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
    ['★', `Một sóng có chu kì ${nw(m('T=0{,}4\\ \\mathrm s'))} và bước sóng ${nw(m('\\lambda=2\\ \\mathrm m'))}. Tính tốc độ truyền sóng.`, 1],
    ['★★', `Hai điểm M, N trên cùng một phương truyền cách nhau ${m('\\dfrac{3\\lambda}{4}')}. Dao động của chúng lệch pha bao nhiêu? Cùng, ngược hay vuông pha?`, 2],
  ])}
<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>${thuThach([
    ['★★★', 'Hình bên: sóng truyền sang phải. Ngay sau thời điểm vẽ, P đi lên hay đi xuống? Q thì sao? Giải thích.', 4],
  ])}</div>${H.suon('Sóng truyền sang phải.')}</div>
<h3><i>3</i>Mô phỏng PhET</h3>
${phet([
    ['wave-on-a-string', 'Sóng trên sợi dây', '<div class="nd2">Chọn Dao động, Không vật cản, bật Thước. Tăng tần số: bước sóng dài ra hay ngắn lại?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Đếm ngọn sóng: chu kì, tần số, tốc độ truyền ★</h3>${tag('7·1')}
${vd('Phần III', `Một chiếc phao nổi trên mặt hồ có sóng. Người quan sát đếm được phao nhô lên ${nw('9 lần')} (tính từ lần nhô lên đầu tiên đến lần thứ chín) trong ${nw('20 s')} và đo được khoảng cách giữa hai ngọn sóng liên tiếp là ${nw('4,5 m')}. Tốc độ truyền sóng bằng bao nhiêu m/s?`, 3)}
${tl('Phần I', `Một chiếc thuyền nhô lên ${nw('11 lần')} (từ lần đầu đến lần cuối) trong ${nw('20 s')}; khoảng cách giữa ${nw('3 ngọn sóng')} liên tiếp là ${nw('6 m')}. Tốc độ truyền sóng là`
  + p1([m('3{,}0\\ \\mathrm{m/s}'), m('1{,}5\\ \\mathrm{m/s}'), m('1{,}65\\ \\mathrm{m/s}'), m('0{,}75\\ \\mathrm{m/s}')]), chon())}
<h3><i>2</i>Dạng 2 · Hai điểm trên phương truyền: độ lệch pha ★★</h3>${tag('7·2')}
${vd('Phần II', `Sóng ngang truyền trên một sợi dây dài theo chiều từ M đến N với tốc độ ${nw(m('v=1{,}2\\ \\mathrm{m/s}'))} và tần số ${nw(m('f=20\\ \\mathrm{Hz}'))}. Hai điểm M, N trên dây cách nhau ${nw('10,5 cm')}.`
  + p2([`Bước sóng bằng ${nw('6 cm')}.`,
        `Độ lệch pha giữa dao động của M và N bằng ${m('3{,}5\\pi')} rad.`,
        'M và N dao động ngược pha.',
        `Điểm P trên dây gần M nhất, dao động ngược pha với M, cách M ${nw('3 cm')}.`]), 4)}
${tl('Phần III', `Sóng truyền trên một sợi dây theo chiều từ M đến N với tốc độ ${nw(m('v=0{,}8\\ \\mathrm{m/s}'))}, tần số ${nw(m('f=10\\ \\mathrm{Hz}'))}; ${nw('MN = 22 cm')}. Độ lệch pha giữa dao động của M và N là ${m('x\\pi')} rad. Tìm ${m('x')}.`, lines(2) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Đọc phương trình sóng ★★</h3>${tag('8·1')}
${vd('Phần III', `Một sóng cơ lan truyền trên sợi dây dài theo phương Ox với phương trình ${nw(m('u=5\\cos(8\\pi t-0{,}2\\pi x)'))} (cm), trong đó ${m('x')} đo bằng cm, ${m('t')} đo bằng giây. Tốc độ truyền sóng bằng bao nhiêu m/s?`, 4)}
${tl('Phần I', `Một sóng cơ truyền theo phương Ox với phương trình ${nw(m('u=4\\cos(10\\pi t-0{,}5\\pi x)'))} (cm), ${m('x')} đo bằng cm, ${m('t')} đo bằng giây. Gọi ${m('\\lambda')} là bước sóng, ${m('f')} là tần số, ${m('v')} là tốc độ truyền sóng, ${m('v_{\\max}')} là tốc độ dao động cực đại của phần tử. Kết quả nào <b>đúng</b>?`
  + p1([`${m('\\lambda=0{,}5\\ \\mathrm{cm}')}.`, `${m('f=10\\ \\mathrm{Hz}')}.`, `${m('v=20\\ \\mathrm{cm/s}')}.`, `${m('v_{\\max}<v')}.`]), chon())}
<h3><i>4</i>Dạng 4 · Phương trình tại M, li độ và chiều chuyển động ★★★</h3>${tag('8·2')}
${vd('Phần II', `Nguồn O trên một sợi dây rất dài bắt đầu dao động tại ${m('t=0')} theo phương trình ${nw(m('u_O=4\\cos\\left(20\\pi t-\\dfrac{\\pi}{2}\\right)'))} (cm), tạo sóng truyền theo chiều dương trục Ox với tốc độ ${nw('1,5 m/s')}; biên độ sóng không đổi. Điểm M trên dây cách O ${nw('20 cm')}.`
  + p2([`Chu kì sóng bằng ${nw('0,1 s')}, bước sóng bằng ${nw('15 cm')}.`,
        `Dao động tại M trễ pha hơn dao động tại O một lượng ${m('\\dfrac{8\\pi}{3}')} rad.`,
        `Tại thời điểm ${nw(m('t=0{,}10\\ \\mathrm s'))}, M đã dao động.`,
        `Tại thời điểm ${nw(m('t=0{,}15\\ \\mathrm s'))}, M có li độ xấp xỉ ${nw('3,5 cm')} và đang chuyển động theo chiều âm.`]), 5)}
${tl('Phần III', `Nguồn O dao động theo phương trình ${nw(m('u_O=6\\cos\\left(4\\pi t+\\dfrac{\\pi}{3}\\right)'))} (cm), bắt đầu từ ${m('t=0')}; sóng truyền theo chiều dương Ox với tốc độ ${nw('0,6 m/s')}, biên độ không đổi. Điểm M cách O ${nw('10 cm')}. Li độ của M tại thời điểm ${nw(m('t=0{,}5\\ \\mathrm s'))} bằng bao nhiêu cm?`, lines(4) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Đọc hai đồ thị u–x và u–t ★★★</h3>${tag('9·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Một sóng cơ hình sin truyền trên sợi dây dài theo chiều dương trục Ox. Hình (a): li độ theo toạ độ ${m('x')} của các điểm trên dây tại ${m('t=0')}. Hình (b): li độ theo thời gian của điểm M có ${nw(m('x_M=6\\ \\mathrm{cm}'))}. Điểm N trên dây cách M ${nw('9 cm')} theo chiều truyền sóng.`
  + p2([`Bước sóng bằng ${nw('24 cm')}, chu kì bằng ${nw('0,4 s')}.`,
        `Tốc độ truyền sóng bằng ${nw('0,6 m/s')}.`,
        `Phương trình dao động của M là ${nw(m('u_M=3\\cos(5\\pi t)'))} (cm).`,
        'N dao động vuông pha với M.']) + `</div>${H.d5()}</div>`, 4)}
${tl('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Một sóng cơ hình sin truyền theo chiều dương trục Ox. Hình (a): li độ theo toạ độ ${m('x')} tại ${m('t=0')}. Hình (b): li độ theo thời gian của điểm M có ${nw(m('x_M=5\\ \\mathrm{cm}'))}. Tốc độ truyền sóng bằng bao nhiêu cm/s?${lines(3)}${p3()}</div>${H.tt51()}</div>`, '')}
<h3><i>6</i>Bài tổng hợp: phao trên mặt nước</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–4', `Sóng truyền trên mặt nước từ nguồn O theo chiều dương trục Ox với tốc độ ${nw(m('80\\ \\mathrm{cm/s}'))}; nguồn dao động theo phương trình ${nw(m('u_O=3\\cos(20\\pi t)'))} (cm). Một chiếc phao nhỏ M nằm trên Ox, cách O ${nw('12 cm')}.`
  + p2([`Bước sóng bằng ${nw('8 cm')}.`,
        'Khi sóng đã tới M, phao M dao động ngược pha với nguồn O.',
        'Phao M bị sóng đẩy trôi ra xa theo chiều truyền sóng.',
        'Tốc độ dao động cực đại của phao nhỏ hơn tốc độ truyền sóng.']), lines(4))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: B &nbsp;|&nbsp; D2: 5,5 &nbsp;|&nbsp; D3: C &nbsp;|&nbsp; D4: 3 &nbsp;|&nbsp; D5: 40 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Sai</div>
${foot(9)}</section>`;
};
