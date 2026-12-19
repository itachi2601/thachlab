// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL11 Bài 11 · Sóng điện từ (lesson 30).
// Nội dung theo content/lesson-samples/l11-song-dien-tu/theory.src.html (bản khớp SGK KNTT 17/12) + scripts/data/bai-tap-mau/30.json (4 dạng).
// Hình dùng lại hinh-l11-bai11.mjs (vệ tinh, E–B, sô-cô-la, ra-đa); hình chỉ đặt nổi trong phần lý thuyết, không cạnh câu Kiểm tra nhanh.
// Không có PhET: QR trỏ hai video thí nghiệm của bài (lồng Faraday, sô-cô-la trong lò vi sóng). Đáp số tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai11.mjs → out/ruot-tap-vl11-bai11-tomtat.pdf
import { hinhL11b11 as H } from './hinh-l11-bai11.mjs';

export const traTT = 'sóng điện từ 1·1 · E, B 1·2 · c, bước sóng 2·1 · lò vi sóng 2·2 · thang 3·1 · truyền thông, ra-đa 3·2 · bẫy 3·3 · bài toán mẫu 3·4 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const E = m('\\vec E'), B = m('\\vec B'), L = m('\\lambda'), fq = m('f'), c = m('c');
  const C8 = nw(m('c=3\\cdot10^{8}\\ \\mathrm{m/s}'));
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (câu 1–3, bẫy 1–3, câu 4), xếp theo mục; không in đáp án
  const ktn = ktnTu({
    1: { de: `Sóng từ vệ tinh truyền thẳng đứng xuống mặt đất. Tại một điểm, ${E} nằm ngang theo hướng Đông – Tây. ${B} tại đó nằm theo phương`, ops: ['Bắc – Nam.', 'Đông – Tây.', 'thẳng đứng.', 'nằm ngang bất kì.'] },
    2: { de: `Hai vệt sô-cô-la chảy liền nhau cách nhau nửa bước sóng. Từ ${m('d')} trung bình ${nw('6,10 cm')} và ${nw(m('f=2{,}45\\ \\mathrm{GHz}'))}, tốc độ sóng điện từ tính được là`, ops: [m('1{,}49\\cdot10^{8}\\ \\mathrm{m/s}'), m('2{,}99\\cdot10^{8}\\ \\mathrm{m/s}'), m('2{,}99\\cdot10^{10}\\ \\mathrm{m/s}'), m('4{,}98\\cdot10^{-11}\\ \\mathrm{m/s}')] },
    3: { de: `Một bức xạ có tần số ${nw(m('1{,}0\\cdot10^{15}\\ \\mathrm{Hz}'))} trong chân không. Nó thuộc vùng`, ops: ['hồng ngoại.', 'ánh sáng nhìn thấy.', 'sóng vô tuyến.', 'tử ngoại.'] },
    4: { de: 'Trên Mặt Trăng không có không khí. Hai nhà du hành đứng cách nhau 20 m muốn nói chuyện. Cách nào dùng được?', ops: ['Hét thật to qua mũ.', 'Nói qua bộ đàm vô tuyến.', 'Không có cách nào.', 'Dùng còi siêu âm.'] },
    5: { de: 'Sóng đài FM và tia X cùng đi trong chân không. Tốc độ của chúng', ops: ['bằng nhau.', 'tia X lớn hơn.', 'sóng FM lớn hơn.', 'tuỳ độ đâm xuyên.'] },
    6: { de: 'Điện thoại gửi nhạc tới loa bluetooth (chặng 1). Loa phát tiếng tới tai người nghe (chặng 2). Chặng 1, chặng 2 lần lượt dùng sóng', ops: ['âm; âm.', 'âm; điện từ.', 'điện từ; điện từ.', 'điện từ; âm.'] },
    7: { de: `Một đài phát thanh AM phát sóng tần số ${nw('600 kHz')}. Bước sóng của đài là`, ops: [m('0{,}5\\ \\mathrm m'), m('2\\cdot10^{-3}\\ \\mathrm m'), m('500\\ \\mathrm m'), m('1{,}8\\cdot10^{14}\\ \\mathrm m')] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, sóng điện từ là gì, E và B -->
<section class="page">
${head('BÀI 11 · SÓNG ĐIỆN TỪ', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu cái gì dao động trong sóng điện từ, theo phương nào</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính ${L} từ ${fq} và ngược lại; đổi đúng kHz, MHz, GHz, nm</div>
<div style="margin:.3mm 0"><span class="ck"></span>Xếp bảy vùng thang sóng điện từ, nêu công dụng mỗi vùng</div>
<div style="margin:.3mm 0"><span class="ck"></span>Hiểu cách gửi tin bằng sóng và ra-đa đo khoảng cách</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 42mm"><div>
<p style="margin:0 0 1mm">Giữa vệ tinh và mặt đất là hàng chục nghìn km gần như chân không. Tín hiệu vẫn tới chảo thu vì:</p>
<div class="opt"><span class="b">A</span><span>Tín hiệu đi theo lớp khí loãng còn sót ngoài vũ trụ</span></div>
<div class="opt"><span class="b">B</span><span>Vệ tinh nối với mặt đất bằng một sợi cáp dài</span></div>
<div class="opt"><span class="b">C</span><span>Sóng mang tín hiệu không cần môi trường vật chất</span></div>
<div class="opt"><span class="b">D</span><span>Đó là sóng âm tần số rất cao, xuyên được chân không</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.veTinh()}</div>
<h3><i>3</i>Sóng điện từ là gì?</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Faraday:</b> từ trường biến thiên sinh ra điện trường (gây dòng điện cảm ứng). <b>Maxwell:</b> điện trường biến thiên cũng sinh ra từ trường. Hai trường sinh ra nhau liên tiếp nên lan đi thành sóng.</li>
</ul><ul>
<li><b>Sóng điện từ</b> là điện từ trường biến thiên tuần hoàn, lan truyền trong không gian. <b>Nguồn phát:</b> vật tạo ra điện trường hay từ trường biến thiên, như ăng ten, tia lửa điện.</li>
</ul><ul>
<li><b>Ví dụ:</b> radio đang bắt đài AM, bật – tắt công tắc đèn cạnh đó thì loa kêu “rẹt”: tia lửa điện ở công tắc phát sóng điện từ, radio thu được.</li>
</ul></div>
<h3><i>4</i>Hướng của ${E} và ${B}</h3>${tag('1·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li>${E}: vectơ cường độ điện trường; ${B}: vectơ cảm ứng từ.</li>
</ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Tại mỗi điểm ${E} <b>vuông góc</b> với ${B}; cả hai vuông góc với phương truyền: sóng điện từ là <b>sóng ngang</b>.</li>
</ul><ul>
<li>${E} và ${B} dao động <b>cùng pha, cùng tần số</b> (mở rộng).</li>
</ul><ul>
<li>Sóng điện từ <b>mang năng lượng</b> (nắng làm da nóng).</li>
</ul></div>${H.eb()}</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: truyền trong chân không, bước sóng, đổi môi trường, hộp sắt; đo c bằng lò vi sóng -->
<section class="page">
${head('TỐC ĐỘ VÀ BƯỚC SÓNG · ĐO TỐC ĐỘ BẰNG LÒ vi SÓNG')}
<h3><i>1</i>Truyền cả trong chân không, nhanh nhất là ${c}</h3>${tag('2·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Sóng điện từ truyền trong rắn, lỏng, khí và cả <b>chân không</b>; sóng cơ thì không.</li>
</ul><ul>
<li>Trong chân không mọi sóng điện từ cùng tốc độ ${C8}, bằng tốc độ ánh sáng: ánh sáng là sóng điện từ. Trong nước, thuỷ tinh: tốc độ ${m('v')} nhỏ hơn ${c}.</li>
</ul><ul>
<li><b>Đổi môi trường:</b> ${fq}, ${m('T')}, ${m('\\omega')} giữ nguyên; tốc độ và ${L} đổi.</li>
</ul></div>
<div class="fx"><div class="ten">Bước sóng điện từ</div>
<div class="fxl">Chân không: ${m('\\lambda=\\dfrac{c}{f}=cT')} &nbsp;&nbsp;·&nbsp;&nbsp; môi trường tốc độ ${m('v')}: ${m('\\lambda=\\dfrac{v}{f}')}</div>
<div class="fxg">${L} (m) · ${fq} (Hz) · 1 MHz = ${m('10^{6}')} Hz · 1 GHz = ${m('10^{9}')} Hz · 1 nm = ${m('10^{-9}')} m</div></div>
<div class="vd"><b>Ví dụ:</b> sóng 4G ${nw('900 MHz')}: ${m('\\lambda=\\tfrac{3\\cdot10^{8}}{9\\cdot10^{8}}\\approx0{,}33\\ \\mathrm m')}. <b>Đổi môi trường:</b> ánh sáng ${nw('600 nm')} (chân không) vào thuỷ tinh có ${nw(m('v=2\\cdot10^{8}\\ \\mathrm{m/s}'))}: ${m('f=5\\cdot10^{14}\\ \\mathrm{Hz}')} giữ nguyên, ${m("\\lambda'=\\tfrac{v}{f}=400\\ \\mathrm{nm}")}.</div>
<div class="tt-ly"><ul>
<li><b>Thí nghiệm:</b> điện thoại trong hộp giấy vẫn đổ chuông; trong hộp sắt đậy kín thì “không liên lạc được”. Vỏ kim loại kín (lồng Faraday) phản xạ gần hết sóng, như cabin thang máy.</li>
</ul></div>
<h3><i>2</i>Đo tốc độ sóng điện từ bằng lò vi sóng</h3>${tag('2·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Làm:</b> bỏ đĩa xoay để sô-cô-la không quay, bật lò ${nw('15–20 s')}, đo ${m('d')} giữa tâm hai vệt chảy liền nhau; làm 5 lần.</li>
</ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Sóng phản xạ qua lại giữa các thành lò, chồng lên nhau tạo những chỗ nóng nhất cách đều nhau nửa bước sóng: ${m('d=\\dfrac{\\lambda}{2}')}.</li>
</ul><ul>
<li>Lò gia dụng: ${nw(m('f=2{,}45\\ \\mathrm{GHz}'))}; tính ${m('c=\\lambda f')}.</li>
</ul><ul>
<li><b>An toàn:</b> không bật lò trống, không cho kim loại vào lò; sô-cô-la chảy rất nóng.</li>
</ul></div>${H.soCoLa()}</div>
<table class="gon"><tr><th>Lần</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><th>Trung bình</th></tr>
<tr><th>${m('d')} (cm)</th><td>6,0</td><td>6,2</td><td>5,9</td><td>6,3</td><td>6,1</td><td>6,10</td></tr></table>
<div class="tt-ly"><ul>
<li><b>Sai số:</b> vệt chảy rộng khoảng 1 cm, khó xác định tâm; tần số thật của lò lệch chút ít quanh 2,45 GHz. Đo 5 lần, lấy trung bình để giảm sai số ngẫu nhiên.</li>
</ul></div>
${ktn([2])}
${foot(2)}</section>

<!-- TRANG 3: thang sóng điện từ, truyền thông, ra-đa, bẫy, bài toán mẫu -->
<section class="page">
${head('THANG SÓNG ĐIỆN TỪ · TRUYỀN THÔNG · LỖI THƯỜNG GẶP')}
<h3><i>1</i>Thang sóng điện từ</h3>${tag('3·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Mọi vùng <b>cùng bản chất</b>, chỉ khác ${L} (hay ${fq}) nên khác tính chất, công dụng. Đơn vị nhỏ: 1 ${m('\\mu')}m = ${m('10^{-6}')} m · 1 nm = ${m('10^{-9}')} m · 1 pm = ${m('10^{-12}')} m.</li>
</ul></div>
<table class="gon"><tr><th style="width:44mm">Vùng (${L} giảm dần)</th><th style="width:38mm">Bước sóng</th><th>Dùng làm gì</th></tr>
<tr><td>Sóng vô tuyến</td><td>1 mm – 100 km</td><td>phát thanh, truyền hình</td></tr>
<tr><td>Vi sóng (thuộc vô tuyến)</td><td>1 mm – 1 m</td><td>điện thoại, wifi, lò vi sóng</td></tr>
<tr><td>Hồng ngoại</td><td>0,76 ${m('\\mu')}m – 1 mm</td><td>sưởi, điều khiển ti vi</td></tr>
<tr><td>Ánh sáng nhìn thấy</td><td>0,38 – 0,76 ${m('\\mu')}m</td><td>nhìn, chụp ảnh</td></tr>
<tr><td>Tử ngoại</td><td>1 – 380 nm</td><td>diệt khuẩn</td></tr>
<tr><td>Tia X</td><td>30 pm – 3 nm</td><td>chụp X-quang, soi hành lí</td></tr>
<tr><td>Tia gamma</td><td>${m('10^{-5}')} – 0,1 nm</td><td>xạ trị ung thư</td></tr></table>
<div class="tt-ly"><ul>
<li>Ranh giới các vùng chỉ gần đúng, có chồng lấn. Trong ánh sáng nhìn thấy: <b>đỏ dài nhất</b> (760 nm), <b>tím ngắn nhất</b> (380 nm).</li>
</ul><ul>
<li><b>Thí nghiệm:</b> bấm giữ nút điều khiển ti vi, nhìn đầu điều khiển bằng mắt thì không thấy gì, qua camera điện thoại thì thấy nhấp nháy: đó là hồng ngoại (${m('\\lambda\\approx940\\ \\mathrm{nm}')}), dài hơn ánh sáng đỏ.</li>
</ul></div>
${ktn([3])}
<h3><i>2</i>Sóng điện từ trong truyền thông</h3>${tag('3·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Liên lạc dùng chủ yếu sóng vô tuyến (gồm cả vi sóng): ${m('\\lambda>1\\ \\mathrm m')} cho đài AM, FM; vi sóng cho 4G/5G, wifi, bluetooth, GPS, truyền hình vệ tinh.</li>
</ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li><b>Phát:</b> máy tạo <b>sóng mang</b> là sóng điện từ cao tần. <b>Biến điệu</b> (mở rộng): tín hiệu làm biên độ (AM) hoặc tần số (FM) của sóng mang biến đổi theo.</li>
</ul><ul>
<li><b>Thu:</b> ăng ten thu nhận sóng, máy tách lại tín hiệu. <b>Vệ tinh địa tĩnh</b> đứng yên so với mặt đất, nhận rồi phát lại sóng đi rất xa.</li>
</ul><ul>
<li><b>Ra-đa</b> (mở rộng): sóng đi tới vật rồi phản xạ về, quãng đường gấp đôi khoảng cách.</li>
</ul></div>${H.raDa('Xung đi tới máy bay rồi về; t tính từ lúc phát đến lúc thu.')}</div>
<div class="fx"><div class="ten">Ra-đa đo khoảng cách (mở rộng)</div>
<div class="fxl">${m('s=\\dfrac{ct}{2}')}</div>
<ul class="dn"><li><span class="ky">${m('t')}</span><span>thời gian từ lúc phát đến lúc thu sóng phản xạ (s)</span></li></ul></div>
<div class="vd"><b>Ví dụ:</b> nhận sóng phản xạ sau ${m('t=2\\cdot10^{-4}\\ \\mathrm s')}: ${m('s=\\dfrac{3\\cdot10^{8}\\times2\\cdot10^{-4}}{2}=3\\cdot10^{4}\\ \\mathrm m=30\\ \\mathrm{km}')}.</div>
<h3><i>3</i>Lỗi thường gặp</h3>${tag('3·3')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Sóng điện từ cũng cần không khí.”</b> Sóng điện từ truyền được trong chân không; sóng âm (sóng cơ) thì không.</span></div>
<div class="trap"><span><b>“Tần số càng lớn, sóng chạy càng nhanh.”</b> Trong chân không mọi sóng điện từ cùng tốc độ ${c}; ${fq} lớn thì ${L} nhỏ, tích ${m('\\lambda f')} vẫn là ${c}.</span></div>
<div class="trap"><span><b>“Wifi, vi sóng là sóng âm.”</b> Vi sóng là sóng điện từ, đi ${m('3\\cdot10^{8}\\ \\mathrm{m/s}')}; siêu âm là sóng cơ, đi khoảng ${nw('340 m/s')} trong không khí.</span></div></div>
${ktn([4, 5, 6])}
<h3><i>4</i>Bài toán mẫu: sóng trong nhà Minh</h3>${tag('3·4')}
<div class="tt-ly"><p style="margin-top:0">Nhà Minh có radio bắt đài FM ${nw('100 MHz')}, bộ phát wifi hai băng ${nw('2,4 GHz')} và ${nw('5 GHz')}, xem truyền hình qua vệ tinh địa tĩnh cao ${nw('36 000 km')}. Lấy ${C8}. a) Tính bước sóng của đài FM. b) Tính bước sóng hai băng wifi; băng nào ngắn hơn, mấy lần? c) Tín hiệu đi thẳng từ vệ tinh xuống chảo thu ngay bên dưới mất bao lâu?</p>
<ul><li>a) ${m('f_1=10^{8}\\ \\mathrm{Hz}')}: ${m('\\lambda_1=\\dfrac{c}{f_1}=3\\ \\mathrm m')}. b) ${m('\\lambda_2=\\dfrac{3\\cdot10^{8}}{2{,}4\\cdot10^{9}}=12{,}5\\ \\mathrm{cm}')}, ${m('\\lambda_3=\\dfrac{3\\cdot10^{8}}{5\\cdot10^{9}}=6\\ \\mathrm{cm}')}: băng 5 GHz ngắn hơn khoảng ${nw('2,1 lần')}.</li></ul>
<ul><li>c) ${m('s=3{,}6\\cdot10^{7}\\ \\mathrm m')}: ${m('t=\\dfrac{s}{c}=0{,}12\\ \\mathrm s')}.</li></ul></div>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Sóng điện từ là gì? Nguồn phát sóng điện từ là gì? Cho một ví dụ.', 4)}
${cot(`<b>2.</b> ${E}, ${B} và phương truyền nằm thế nào với nhau? Pha của ${E} và ${B}?`, 3)}
${cot('<b>3.</b> Tốc độ sóng điện từ trong chân không bằng bao nhiêu? Sóng điện từ khác sóng cơ ở điểm nào?', 3)}
${cot('<b>4.</b> Viết công thức bước sóng trong chân không và trong môi trường, kèm đơn vị. Đổi môi trường thì đại lượng nào giữ nguyên, đại lượng nào đổi?', 4)}
${cot('<b>5.</b> Kể bảy vùng thang sóng điện từ theo bước sóng giảm dần, mỗi vùng một công dụng.', 5)}
${cot('<b>6.</b> Biến điệu là gì? Ra-đa tính khoảng cách tới vật thế nào?', 4)}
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
    ['★', `Sóng 4G có tần số ${nw('1 800 MHz')}. Lấy ${C8}. Tính bước sóng của sóng này.`, 2],
    ['★★', `Mặt Trời cách Trái Đất ${nw(m('1{,}5\\cdot10^{8}\\ \\mathrm{km}'))}. Lấy ${C8}. Ánh sáng từ Mặt Trời tới Trái Đất mất bao lâu?`, 3],
    ['★★★', `Thời gian truyền sóng từ vệ tinh GPS tới máy thu đo lệch ${nw(`1 ${m('\\mu')}s`)} (${m('10^{-6}')} s). Lấy ${C8}. Khoảng cách tính ra sai bao nhiêu? Vì sao vệ tinh GPS cần đồng hồ nguyên tử?`, 4],
  ])}
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['https://www.youtube.com/watch?v=yzMx0rMKHJo', 'Điện thoại trong lồng Faraday', '<div class="nd2">Điện thoại trong lồng kim loại còn đổ chuông không?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    ['https://www.youtube.com/watch?v=7WXW2bBWBEg', 'Sô-cô-la trong lò vi sóng', '<div class="nd2">Các vệt chảy cách nhau bao xa?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Tính bước sóng hoặc tần số ★</h3>${tag('7·1')}
${vd('Phần III', `Bộ đàm của đội cứu hộ phát sóng điện từ có tần số ${nw('150 MHz')}. Một trạm 4G phát sóng điện từ có bước sóng ${nw('15 cm')}. Coi hai sóng truyền trong không khí như trong chân không, lấy ${C8}. Bước sóng của sóng bộ đàm dài gấp bao nhiêu lần bước sóng của sóng trạm 4G? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, 3)}
${tl('Phần III', `Lò vi sóng phát sóng điện từ có bước sóng ${nw('12,2 cm')} trong không khí. Coi không khí như chân không, lấy ${C8}. Tần số của sóng này bằng bao nhiêu GHz? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(3) + p3())}
<h3><i>2</i>Dạng 2 · Xác định vùng của bức xạ trên thang sóng điện từ ★★</h3>${tag('7·2')}
${vd('Phần II', `Một nguồn phát ra hai bức xạ điện từ trong chân không, có tần số ${nw(m('f_1=6{,}0\\cdot10^{14}\\ \\mathrm{Hz}'))} và ${nw(m('f_2=3{,}0\\cdot10^{12}\\ \\mathrm{Hz}'))}. Lấy ${C8}. Ánh sáng nhìn thấy có bước sóng từ ${nw('380 nm')} đến ${nw('760 nm')}; hồng ngoại từ ${nw('760 nm')} đến ${nw('1 mm')}; vi sóng từ ${nw('1 mm')} đến ${nw('1 m')}.`
  + p2([`Bước sóng của bức xạ thứ nhất bằng ${nw('500 nm')}.`,
        'Bức xạ thứ nhất thuộc vùng ánh sáng nhìn thấy.',
        `Bước sóng của bức xạ thứ hai bằng ${nw('0,1 mm')}, thuộc vùng vi sóng.`,
        'Trong chân không, bức xạ thứ hai truyền chậm hơn bức xạ thứ nhất.']), 7)}
${tl('Phần I', `Một đèn phát bức xạ có tần số ${nw(m('1{,}2\\cdot10^{15}\\ \\mathrm{Hz}'))} trong chân không. Lấy ${C8}; ánh sáng nhìn thấy có bước sóng từ ${nw('380 nm')} đến ${nw('760 nm')}. Bước sóng và vùng của bức xạ này là`
  + p1([`${nw('250 nm')}, ánh sáng nhìn thấy.`, `${nw('250 nm')}, tử ngoại.`, `${nw(`2,5 ${m('\\mu')}m`)}, hồng ngoại.`, `${nw('25 nm')}, tia X.`], true), chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Nhận định đúng, sai về sóng điện từ ★★</h3>${tag('8·1')}
${vd('Phần II', 'Một sóng điện từ truyền thẳng đứng từ vệ tinh xuống mặt đất.'
  + p2(['Sóng này cần có không khí làm môi trường truyền.',
        `Tại mỗi điểm, ${E} và ${B} vuông góc với nhau và cùng vuông góc với phương truyền.`,
        'Khi sóng đi từ không khí vào thuỷ tinh, tần số của sóng giảm còn tốc độ truyền không đổi.',
        'Trong chân không, ánh sáng đỏ và ánh sáng tím truyền với cùng một tốc độ.']), 8)}
${tl('Phần I', 'Phát biểu nào sau đây về sóng điện từ là <b>sai</b>?'
  + p1(['Sóng điện từ truyền được trong chân không.', `${E} và ${B} tại mỗi điểm dao động cùng pha.`, 'Sóng điện từ là sóng dọc.', 'Trong chân không, mọi sóng điện từ có cùng tốc độ.'], true), chon())}
<h3><i>4</i>Dạng 4 · Ra-đa đo khoảng cách và tốc độ ★★★</h3>${tag('8·2')}
${vd('Phần III', `Một ra-đa phát xung sóng điện từ về phía một drone đang bay thẳng ra xa nó. Xung phản xạ thu lại sau ${nw(m('t_1=160\\ \\mu\\mathrm s'))} kể từ lúc phát. Sau ${nw('30 s')}, ra-đa đo lần hai và thu xung phản xạ sau ${nw(m('t_2=164\\ \\mu\\mathrm s'))}. Lấy ${C8}; ${nw(`1 ${m('\\mu')}s = ${m('10^{-6}')} s`)}. Tốc độ trung bình của drone bằng bao nhiêu m/s?`, 5)}
${tl('Phần III', `Một ra-đa thu xung phản xạ từ một máy bay sau ${nw(m('200\\ \\mu\\mathrm s'))} kể từ lúc phát; ${nw('20 s')} sau, ra-đa đo lại và thu xung phản xạ sau ${nw(m('180\\ \\mu\\mathrm s'))}. Máy bay bay thẳng về phía ra-đa. Lấy ${C8}. Tốc độ trung bình của máy bay bằng bao nhiêu m/s?`, lines(4) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Bài tổng hợp: ra-đa thời tiết</h3>${tag('9·1')}
${tl('Phần II · gộp dạng 1–4', `Một ra-đa thời tiết phát sóng điện từ có tần số ${nw('3,0 GHz')} về phía một đám mây. Sóng phản xạ từ đám mây trở về ra-đa sau ${nw(m('400\\ \\mu\\mathrm s'))} kể từ lúc phát. Coi sóng truyền trong không khí như trong chân không, lấy ${C8}.`
  + p2([`Bước sóng của sóng ra-đa bằng ${nw('10 cm')}.`,
        'Sóng ra-đa này thuộc vùng tia X.',
        `Đám mây cách ra-đa ${nw('120 km')}.`,
        'Khi sóng đi vào đám mây (gồm các giọt nước), tần số của sóng không đổi.']), lines(5))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 2,46 &nbsp;|&nbsp; D2: B &nbsp;|&nbsp; D3: C &nbsp;|&nbsp; D4: 150 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};
