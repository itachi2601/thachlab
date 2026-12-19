// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL11 Bài 15 · Thực hành: đo tốc độ truyền âm (lesson 34).
// Nội dung theo content/lesson-samples/l11-thuc-hanh-do-toc-do-am/theory.src.html (bản khớp SGK KNTT 17/12) + scripts/data/bai-tap-mau/34.json.
// Bài thực hành: trang 1–3 = đặc trưng âm, v = λf, cột khí cộng hưởng, dụng cụ, các bước, bảng số liệu để điền, xử lí trung bình + sai số,
// nguồn sai số, bẫy, bài toán mẫu (7 câu Kiểm tra nhanh chép tl-quiz); trang 7–9 = 5 dạng câu hỏi thực hành theo đề TN THPT + bài tổng hợp Phần II.
// Hình dùng lại hinh-l11-bai15.mjs. PhET sound-waves + QR video thổi chai.
// Đáp số tính bằng Python 18/12/2026: D1 3,16 · D2 59 · D3 C · D4 5 · D5 B · tổng hợp Đ Đ S S.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai15.mjs → out/ruot-tap-vl11-bai15-tomtat.pdf
import { hinhL11b15 as H } from './hinh-l11-bai15.mjs';

export const traTT = 'độ cao, độ to, âm sắc 1·1 · v = λf 1·2 · cột khí cộng hưởng 2·1 · dụng cụ 2·2 · các bước đo 2·3 · bảng số liệu 2·4 · xử lí sai số 3·1 · nguồn sai số 3·2 · bẫy 3·3 · bài toán mẫu 3·4 · dạng 1 → 7·1 · dạng 2 → 7·2 · dạng 3 → 8·1 · dạng 4 → 8·2 · dạng 5 → 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const f = (w = 18) => `<span class="fill" style="min-width:${w}mm"></span>`;
  const u = (s) => nw(m(s));
  const cm = (s) => nw(m(s + '\\ \\mathrm{cm}'));
  const hz = (s) => nw(m(s + '\\ \\mathrm{Hz}'));
  const mps = (s) => nw(m(s + '\\ \\mathrm{m/s}'));
  const dC = (s) => nw(s + ' °C');
  const fr = (fig, w = 46) => fig.replace('<figure class="fig">', `<figure class="fig" style="float:right;width:${w}mm;margin:0 0 1mm 3mm">`);
  const lam = m('\\lambda'), l1 = m('l_1'), l2 = m('l_2'), e = m('e'), v = m('v');

  // Kiểm tra nhanh: chép 7 câu tl-quiz của theory.src.html theo thứ tự; không in đáp án
  const ktn = ktnTu({
    1: { de: `Đàn ghi-ta và sáo cùng chơi nốt La ${hz('440')}, cùng độ to, tai vẫn phân biệt được. Hai âm khác nhau ở đặc trưng vật lí nào?`, ops: ['Dạng đồ thị dao động.', 'Tần số của âm cơ bản.', 'Mức cường độ âm.', 'Tốc độ truyền âm.'] },
    2: { de: `Âm ${hz('500')} trong không khí ${dC('20')} (${mps('v\\approx343')}). Chiều dài cột khí ${l1} của lần cộng hưởng đầu tiên gần bằng`, ops: [cm('69') + '.', cm('34') + '.', cm('8{,}6') + '.', cm('17') + '.'] },
    3: { de: `Chỉ tính sai số ngẫu nhiên, bảng minh hoạ ở mục Trung bình và sai số cho ${m('v=341{,}6\\pm2{,}0')} m/s. Giá trị tham khảo ở ${dC('20')} là ${mps('343')}. Nhận xét nào hợp lí?`, ops: [`Sai, vì ${m('341{,}6')} khác ${m('343')} ở hàng đơn vị.`, `Phù hợp, vì ${m('343')} nằm trong khoảng ${m('339{,}6')}–${m('343{,}6')} m/s.`, 'Phù hợp, vì năm lần đo cho cùng một giá trị.', `Không phù hợp, vì ${m('343')} lớn hơn ${m('341{,}6')}.`], doc: true },
    4: { de: `${hz('f=400')}, ${cm('l_1=20{,}9')}, ${cm('l_2=63{,}8')}. An tính ${u('v=4l_1f\\approx334')} m/s; Bình tính ${u('v=2(l_2-l_1)f\\approx343')} m/s. Nhận xét đúng là`, ops: [`Bình đúng, vì hiệu ${m('l_2-l_1')} loại được ${e}.`, `An đúng, vì ${l1} đúng bằng ${m('\\tfrac{\\lambda}{4}')}.`, 'Cả hai đúng, chênh do làm tròn số.', `Cả hai sai, phải lấy ${m('\\lambda=2l_1')}.`], doc: true },
    5: { de: `Với ${hz('f=1000')}, các vị trí nghe to liên tiếp ở ${nw('8,1; 25,2; 42,4; 59,5 cm')}. Bước sóng gần bằng`, ops: [cm('17') + '.', cm('8') + '.', cm('68') + '.', cm('34') + '.'] },
    6: { de: `Giữ nguyên ống và căn phòng, đổi máy phát từ ${hz('500')} lên ${hz('800')}. Điều nào đúng?`, ops: [`${lam} không đổi, ${v} tăng lên.`, `${lam} giảm, ${v} gần như không đổi.`, `Cả ${lam} và ${v} đều giảm.`, `Cả ${lam} và ${v} đều tăng.`] },
    7: { de: `Cùng ống, cùng ${hz('500')} nhưng phòng nóng ${dC('30')}. Hiệu ${m('l_2-l_1')} dự kiến là`, ops: [cm('69{,}8') + '.', cm('17{,}5') + '.', cm('34{,}9') + '.', cm('34{,}3') + '.'] },
  });

  // Bảng số liệu điền tay (dòng viết ≥ 8 mm)
  const bslCss = '<style>.bsl th{text-align:center;padding:.5mm .8mm;font-size:var(--fs-sm);line-height:1.25;vertical-align:middle}.bsl td{padding:.3mm .8mm;font-size:var(--fs-body);text-align:center}.bsl th,.bsl td{border:.2mm solid var(--grid)}.bsl{border-collapse:collapse;width:100%;margin:.6mm 0}</style>';
  const hang = (lab, n = 6, h = 8.5) => `<tr><td style="height:${h}mm"><b>${lab}</b></td>${'<td></td>'.repeat(n)}</tr>`;
  const bangNhom = `<table class="bsl"><tr><th style="width:12mm">Lần</th><th>${l1} (cm)</th><th>${l2} (cm)</th><th>${m('\\lambda=2(l_2-l_1)')} (cm)</th><th>${m('v=\\lambda f')} (m/s)</th><th>${m('|l_1-\\bar l_1|')} (cm)</th><th>${m('|l_2-\\bar l_2|')} (cm)</th></tr>
${[1, 2, 3, 4, 5].map((i) => hang(i)).join('')}${hang('TB')}</table>`;
  const tbDe = (a, b) => `<table class="gon"><tr><th>Lần</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><th>${l1} (cm)</th>${a.map((x) => `<td>${x}</td>`).join('')}</tr><tr><th>${l2} (cm)</th>${b.map((x) => `<td>${x}</td>`).join('')}</tr></table>`;

  return `${bslCss}
<!-- TRANG 1: mục tiêu, dự đoán, đặc trưng âm, v = λf -->
<section class="page">
${head('BÀI 15 · THỰC HÀNH: ĐO TỐC ĐỘ TRUYỀN ÂM', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Giải thích vì sao mực nước khác nhau thì tiếng thổi chai khác nhau</div>
<div style="margin:.3mm 0"><span class="ck"></span>Đo tốc độ âm bằng ống cộng hưởng, nêu chỗ dễ sai</div>
<div style="margin:.3mm 0"><span class="ck"></span>Từ bảng số đo tính ${lam}, ${v} kèm sai số</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 48mm"><div>
<p style="margin:0 0 1mm">Chai A nhiều nước nhất, chai C ít nước nhất. Thổi ngang miệng cả ba chai, tiếng kêu của chai A so với chai C:</p>
<div class="opt"><span class="b">A</span><span>Thấp hơn, vì chai A chứa nhiều nước nên nặng hơn</span></div>
<div class="opt"><span class="b">B</span><span>Như nhau, vì ba chai cùng một loại</span></div>
<div class="opt"><span class="b">C</span><span>Cao hơn, vì cột không khí trong chai A ngắn hơn</span></div>
<div class="opt"><span class="b">D</span><span>Cao hơn, vì nước sóng sánh làm tiếng to hơn</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.chai()}</div>
<h3><i>3</i>Âm: cảm giác của tai và đại lượng đo được</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Tai nghe được âm từ cỡ ${hz('20')} đến ${hz('20\\,000')}.</li>
</ul><ul>
<li><b>Độ cao</b> ứng với tần số ${m('f')}: ${m('f')} lớn thì nghe thanh, cao.</li>
</ul><ul>
<li><b>Độ to</b> ứng với mức cường độ âm ${m('L')} (dB): ${m('L')} lớn thì nghe to.</li>
</ul><ul>
<li><b>Âm sắc</b> ứng với dạng đồ thị dao động: phân biệt đàn với sáo khi cùng nốt, cùng độ to.</li>
</ul><ul>
<li><b>Mở rộng:</b> ${m('L=10\\lg\\tfrac{I}{I_0}')} (dB); ${m('I')}: cường độ âm, ${m('I_0=10^{-12}\\ \\mathrm{W/m^2}')}: ngưỡng nghe.</li>
</ul></div>
${ktn([1])}
<h3><i>4</i>Tốc độ truyền âm</h3>${tag('1·2')}
<div class="fx"><div class="ten">Trong một chu kì sóng đi được một bước sóng</div>
<div class="fxl">${m('v=\\lambda f')} &nbsp;&nbsp;·&nbsp;&nbsp; không khí (mở rộng): ${m('v\\approx331+0{,}6\\,t')}</div>
<div class="fxg">${v}: m/s · ${lam}: m · ${m('f')}: Hz · ${m('t')}: nhiệt độ không khí (°C)</div></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Thay số:</b> ở ${dC('20')}, ${m('v\\approx331+0{,}6\\cdot20=343')} m/s; âm thoa ${hz('440')} cho ${m('\\lambda=\\tfrac{343}{440}\\approx0{,}78')} m.</li>
</ul><ul>
<li>Đổi ${m('f')} thì ${lam} đổi theo, ${v} giữ nguyên (môi trường quyết định). Âm nhanh nhất trong chất rắn, chậm nhất trong chất khí.</li>
</ul></div>
${foot(1)}</section>

<!-- TRANG 2: cột khí cộng hưởng, dụng cụ, các bước, bảng số liệu của nhóm -->
<section class="page">
${head('CỘT KHÍ CỘNG HƯỞNG · CÁC BƯỚC ĐO')}
<h3><i>1</i>Cột khí cộng hưởng</h3>${tag('2·1')}
<div class="fx"><div class="ten">Ống một đầu kín: mặt nước là nút, bụng cao hơn miệng ống một đoạn ${e}</div>
<div class="fxl">${m('l+e=(2k+1)\\dfrac{\\lambda}{4}')} &nbsp;(${m('k=0,1,2,\\dots')})</div>
<div class="fxl">${m('l_2-l_1=\\dfrac{\\lambda}{2}')} &nbsp;·&nbsp; ${m('\\lambda=2(l_2-l_1)')} &nbsp;·&nbsp; ${m('v=2(l_2-l_1)f')}</div>
<div class="fxg">${m('l')}: cột khí từ miệng ống xuống mặt nước; ${e}: hiệu chỉnh đầu hở, cỡ 0,6 lần bán kính ống</div></div>
<div class="tt-ly fl">${fr(H.ong('Biên độ dao động của không khí ở hai lần to nhất đầu tiên.'), 44)}
<ul style="margin-top:0"><li>Sóng phản xạ ở mặt nước gặp sóng tới, tạo sóng dừng trong cột khí.</li></ul>
<ul><li>Lần to đầu ứng với ${m('k=0')}: ${m('l_1+e=\\tfrac{\\lambda}{4}')}; lần hai ứng với ${m('k=1')}: ${m('l_2+e=\\tfrac{3\\lambda}{4}')}.</li></ul>
<ul><li>Trừ vế với vế, ${e} mất đi. Mẹo nhớ: “hiệu hai lần, nửa bước sóng”.</li></ul>
<ul><li><b>Thay số:</b> ${hz('f=500')}, ${cm('l_1=16{,}8')}, ${cm('l_2=50{,}8')}: ${m('\\lambda=68{,}0')} cm, ${m('v=0{,}680\\cdot500=340')} m/s.</li></ul></div>
${ktn([2])}
<h3><i>2</i>Dụng cụ</h3>${tag('2·2')}
<div class="tt-ly"><ul style="margin-top:0"><li><b>Nguồn âm:</b> máy phát tần số (tín hiệu sin) nối loa đặt sát miệng ống; hoặc âm thoa.</li></ul>
<ul><li><b>Ống trụ trong suốt</b> có thước: đường kính trong ${nw('16 mm')} (nên ${m('e\\approx0{,}5')} cm), dài ${nw('670 mm')}.</li></ul>
<ul><li><b>Đầu kín:</b> mặt nước nối bình thông nhau; hoặc pít-tông kéo xa dần, đọc ${m('l')} ở vạch chuẩn.</li></ul></div>
<h3><i>3</i>Các bước đo</h3>${tag('2·3')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Bước 1.</b> Chỉnh máy phát ${hz('f=500')}, âm vừa đủ nghe; ghi nhiệt độ phòng.</li>
</ul><ul>
<li><b>Bước 2.</b> Hạ từ từ bình nước, dừng ở chỗ nghe to nhất lần đầu, đọc ${l1} tại mặt nước, mắt ngang mặt nước.</li>
</ul><ul>
<li><b>Bước 3.</b> Hạ tiếp tới lần to nhất thứ hai, đọc ${l2}.</li>
</ul><ul>
<li><b>Bước 4.</b> Đưa nước về sát miệng ống, làm đủ 5 lần, ghi vào bảng.</li>
</ul></div>
<h3><i>4</i>Bảng số liệu của nhóm</h3>${tag('2·4')}
<div style="display:flow-root">
<div>${m('f=')} ${f(12)} Hz &nbsp;·&nbsp; ${m('\\Delta f=')} ${f(8)} Hz &nbsp;·&nbsp; ${m('t=')} ${f(10)} °C &nbsp;·&nbsp; ${m('\\Delta l_{dc}=')} ${f(10)} cm</div>
${bangNhom}</div>
${foot(2)}</section>

<!-- TRANG 3: xử lí số liệu, nguồn sai số, bẫy, bài toán mẫu -->
<section class="page">
${head('XỬ LÍ SỐ LIỆU · SAI SỐ · BA CÁI BẪY')}
<h3><i>1</i>Trung bình và sai số</h3>${tag('3·1')}
<div class="fx"><div class="ten">Hiệu: cộng sai số tuyệt đối · tích: cộng sai số tỉ đối</div>
<div class="fxl">${m('\\Delta l=\\overline{\\Delta l}+\\Delta l_{dc}')} &nbsp;·&nbsp; ${m('\\Delta\\lambda=2(\\Delta l_1+\\Delta l_2)')}</div>
<div class="fxl">${m('\\dfrac{\\Delta v}{\\bar v}=\\dfrac{\\Delta\\lambda}{\\bar\\lambda}+\\dfrac{\\Delta f}{f}')} &nbsp;·&nbsp; ghi ${m('v=\\bar v\\pm\\Delta v')}</div>
<div class="fxg">${m('\\overline{\\Delta l}')}: trung bình độ lệch khỏi giá trị trung bình; ${m('\\Delta l_{dc}')}: sai số dụng cụ (đọc thước)</div></div>
${tbDe(['16,8', '16,7', '16,8', '16,6', '16,7'], ['50,8', '50,9', '50,9', '50,8', '51,0'])}
<div class="tt-ly"><ul>
<li><b>Minh hoạ</b> (${m('f=500\\pm1')} Hz, ${dC('20')}): ${m('\\bar l_1=16{,}72')}, ${m('\\bar l_2=50{,}88')} cm; ${m('\\bar\\lambda=2(50{,}88-16{,}72)=68{,}32')} cm; ${m('\\bar v\\approx341{,}6')} m/s.</li>
</ul><ul>
<li>${m('\\overline{\\Delta l_1}\\approx\\overline{\\Delta l_2}\\approx0{,}064')} cm; chỉ tính phần này: ${m('\\Delta\\lambda\\approx0{,}26')} cm, ${m('\\Delta v\\approx2{,}0')} m/s.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Cộng thêm ${m('\\Delta l_{dc}=0{,}2')} cm: ${m('\\Delta l\\approx0{,}26')} cm, ${m('\\Delta\\lambda\\approx1{,}06')} cm, ${m('\\tfrac{\\Delta v}{\\bar v}\\approx1{,}75\\,\\%')}: <b>${m('v=342\\pm6')} m/s</b>.</li>
</ul><ul>
<li>Giá trị tham khảo ${m('v_{tk}=331+0{,}6\\,t')} nằm trong khoảng đo thì phép đo phù hợp.</li>
</ul></div>
<div><b>Kết quả của nhóm:</b> ${m('\\Delta l_1=')} ${f(10)} · ${m('\\Delta l_2=')} ${f(10)} cm (đã cộng ${m('\\Delta l_{dc}')}) · ${m('\\bar\\lambda=')} ${f(12)} · ${m('\\Delta\\lambda=')} ${f(10)} cm</div>
<div style="margin-top:1mm">${m('v=')} ${f(14)} ${m('\\pm')} ${f(10)} m/s · ${m('v_{tk}=')} ${f(12)} m/s · trong khoảng đo? <span class="ck"></span>có <span class="ck"></span>không</div>
${ktn([3])}
<h3><i>2</i>Sai số đến từ đâu, khắc phục thế nào</h3>${tag('3·2')}
<div class="tt-ly fl">${fr(H.docThuoc(), 44)}
<ul style="margin-top:0"><li><b>Nhiễu, dụng cụ:</b> giữ phòng yên lặng; kiểm tra máy phát, pít-tông trước khi đo.</li></ul>
<ul><li><b>Thao tác:</b> hạ nước quá nhanh nên bỏ qua chỗ to nhất; đọc thước lệch mắt. Hạ chậm, mắt ngang mặt nước.</li></ul>
<ul><li><b>Đọc nhầm mốc</b> (mép bình, đỉnh ống): lệch cùng một đoạn ở mọi lần thì hiệu ${m('l_2-l_1')} vẫn đúng; lệch mỗi lần một khác thì sai.</li></ul>
<ul><li><b>Nhiệt độ phòng:</b> phòng ${dC('35')} cho ${m('v\\approx352')} m/s, không phải ${m('343')}.</li></ul>
<ul><li><b>Đo nhiều lần</b> rồi lấy trung bình: giảm sai số ngẫu nhiên, không sửa được sai số hệ thống.</li></ul>
<ul><li><b>Phương án hai</b> (mở rộng): hai micro nối cùng một máy ghi, cách nhau ${m('d')}; đọc độ trễ ${m('\\Delta t')}, ${m('v=\\tfrac{d}{\\Delta t}')}.</li></ul></div>
<h3><i>3</i>Ba cái bẫy hay gặp</h3>${tag('3·3')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>Lấy ${m('\\lambda=4l_1')}:</b> thiếu ${m('4e')}, ${v} nhỏ hơn thật. Dùng ${m('\\lambda=2(l_2-l_1)')}.</span></div>
<div class="trap"><span><b>Hai lần to liên tiếp cách nhau ${m('\\tfrac{\\lambda}{2}')}</b>, không phải ${lam}.</span></div>
<div class="trap"><span><b>Nguồn quyết định ${m('f')}, môi trường quyết định ${v}</b>; âm cao không truyền nhanh hơn.</span></div></div>
${ktn([4, 5, 6])}
<h3><i>4</i>Bài toán mẫu: xử lí một bộ số liệu</h3>${tag('3·4')}
<div class="tt-ly"><p style="margin-top:0">Máy phát ${m('f=500\\pm1')} Hz; nghe to nhất lần một khi ${cm('l_1=16{,}6')}, lần hai khi ${cm('l_2=50{,}8')}, mỗi số đọc sai ${cm('\\pm0{,}2')}. a) Tính ${lam}, ${v}. b) Ước lượng ${m('\\Delta v')}, viết ${m('v=\\bar v\\pm\\Delta v')}, so với ${mps('343')}.</p>
<ul><li>a) ${m('\\lambda=2(50{,}8-16{,}6)=68{,}4')} cm; ${m('v=0{,}684\\cdot500=342')} m/s.</li></ul>
<ul><li>b) ${m('\\Delta\\lambda=2(0{,}2+0{,}2)=0{,}8')} cm, ${m('\\tfrac{\\Delta\\lambda}{\\lambda}\\approx1{,}2\\,\\%')}; cộng ${m('\\tfrac{\\Delta f}{f}=0{,}2\\,\\%')} được ${m('1{,}4\\,\\%')}, ${m('\\Delta v\\approx5')} m/s.</li></ul>
<ul><li><b>${m('v=342\\pm5')} m/s</b>: khoảng ${m('337')} đến ${m('347')} m/s chứa ${m('343')}, phù hợp.</li></ul>
<ul><li><b>Kiểm tra:</b> ${m('\\tfrac{\\lambda}{4}=17{,}1')} cm nên ${m('e=17{,}1-16{,}6=0{,}5')} cm; ${m('\\tfrac{3\\lambda}{4}-e=50{,}8')} cm, đúng số đề cho.</li></ul>
</div>
<div style="margin:1mm 0"><b>Điền bước còn thiếu.</b> Âm thoa ${hz('440')}: ${cm('l_1=19{,}0')}, ${cm('l_2=58{,}0')}. ${m('\\lambda=')} ${f(14)} cm · ${m('v=')} ${f(14)} m/s · nếu dùng ${m('\\lambda=4l_1')} thì ${m('v=')} ${f(14)} m/s, thấp hơn ${f(10)} %.</div>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Độ cao, độ to, âm sắc ứng với đại lượng vật lí nào? Mức cường độ âm tính thế nào?', 3)}
${cot('<b>2.</b> Viết công thức tốc độ truyền âm. Đổi ' + m('f') + ' thì ' + v + ', ' + lam + ' ra sao?', 3)}
${cot('<b>3.</b> Mặt nước, miệng ống là nút hay bụng? Từ hai lần cộng hưởng tính ' + lam + ' thế nào?', 4)}
${cot('<b>4.</b> Nêu dụng cụ và các bước đo ' + l1 + ', ' + l2 + '.', 4)}
${cot('<b>5.</b> Tính sai số của ' + lam + ', ' + v + ' thế nào? So với giá trị tham khảo ra sao?', 5)}
${cot('<b>6.</b> Hai nguyên nhân sai số và cách khắc phục. Vì sao không dùng ' + m('4l_1') + '?', 4)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, PhET + video thổi chai -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
${thuThach([
    ['★', `Âm thoa ${nw('440 Hz')} ở ${nw('25 °C')}: tính ${v}, ${lam}, ${l1} (bỏ qua ${e}).`, 3],
    ['★★', `Cảm biến lùi xe nghe tiếng dội sau ${nw('12 ms')}, máy dùng ${nw('343 m/s')}. Trời ${nw('35 °C')} thì máy báo khoảng cách sai bao nhiêu?`, 4],
    ['★★★', `Ống cao ${nw('67 cm')}, ${nw('f = 200 Hz')}: tính ${lam} bằng ${m('l_2-l_1')} được không? Vì sao thí nghiệm chọn ${nw('500 Hz')}?`, 4],
  ])}
<h3><i>3</i>Mô phỏng PhET · video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4mm">${phet([
    ['sound-waves', 'Sóng âm', '<div class="nd2">Màn Đo đạc: đo ' + lam + ' ở hai tần số, tính ' + m('v=\\lambda f') + '. ' + v + ' có đổi không?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    ['https://www.youtube.com/watch?v=r86EGv46gb8', 'Thổi ngang miệng chai', '<div class="nd2">Cột khí ngắn hay dài thì tiếng cao hơn?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 1)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: câu hỏi thực hành theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Mức cường độ âm và đặc trưng của âm ★</h3>${tag('7·1')}
${vd('Phần I', `Loa trong phòng thực hành phát âm ${nw('800 Hz')}. Máy đo tại bàn nhóm ghi ${u('I=4{,}0\\cdot10^{-7}\\ \\mathrm{W/m^2}')}; ${u('I_0=10^{-12}\\ \\mathrm{W/m^2}')}. Mức cường độ âm tại bàn nhóm là`
  + p1([nw('66 dB') + '.', nw('5,6 dB') + '.', nw('56 dB') + '.', nw('76 dB') + '.']), 1)}
${tl('Phần III', `Ở một bàn khác, máy đo hiện ${nw('L = 85 dB')}; ${u('I_0=10^{-12}\\ \\mathrm{W/m^2}')}. Cường độ âm tại bàn đó bằng bao nhiêu ${u('10^{-4}\\ \\mathrm{W/m^2}')}? <i>(Kết quả làm tròn đến hai chữ số sau dấu phẩy.)</i>`, lines(2) + p3())}
<h3><i>2</i>Dạng 2 · Dự đoán các vị trí cộng hưởng ★★</h3>${tag('7·2')}
${vd('Phần II', `Ống cộng hưởng dài ${nw('67 cm')}, đáy có nước; loa sát miệng ống phát âm ${nw('600 Hz')}; phòng ${nw('15 °C')} (${m('v\\approx331+0{,}6\\,t')}). Bụng sóng cao hơn miệng ống ${cm('e=0{,}5')}. Mặt nước hạ dần từ miệng ống xuống đáy.`
  + p2([`Tốc độ truyền âm trong phòng khoảng ${nw('340 m/s')}.`,
        `Bước sóng của âm khoảng ${nw('28 cm')}.`,
        `Lần nghe to nhất đầu tiên khi cột khí dài khoảng ${nw('13,7 cm')}.`,
        'Trong ống này nghe được ba lần to nhất.']), 3)}
${tl('Phần III', `Âm thoa ${nw('440 Hz')}, phòng ${nw('25 °C')}, bỏ qua ${e}. Chiều dài cột khí ở lần nghe to nhất thứ hai bằng bao nhiêu cm? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, lines(3) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Từ hai lần cộng hưởng tính ${lam}, ${v} và ${e} ★★</h3>${tag('8·1')}
${vd('Phần III', `Âm thoa ${nw('640 Hz')} (coi chính xác). Hạ nước từ từ, nghe to nhất lần thứ nhất khi ${cm('l_1=13{,}0')}, lần thứ hai khi ${cm('l_2=39{,}9')}. Tốc độ truyền âm đo được bằng bao nhiêu m/s? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, 4)}
${tl('Phần I', `Máy phát ${nw('1 000 Hz')}; nghe to nhất ở ${cm('l_1=8{,}3')} và ${cm('l_2=25{,}2')}. Bụng sóng nằm cao hơn miệng ống một đoạn ${e} gần bằng`
  + p1([cm('8{,}5') + '.', cm('0{,}30') + '.', cm('0{,}15') + '.', cm('1{,}2') + '.']), lines(2) + chon())}
<h3><i>4</i>Dạng 4 · Bảng số liệu: trung bình và sai số ★★★</h3>${tag('8·2')}
${vd('Phần II', `Phòng ${nw('30 °C')}, máy phát ${m('f=400\\pm1')} Hz, ${m('\\Delta l_{dc}=0{,}1')} cm; sai số của mỗi ${m('\\bar l')} bằng độ lệch trung bình cộng thêm ${m('\\Delta l_{dc}')}.${tbDe(['21,5', '21,7', '21,6', '21,8', '21,4'], ['65,2', '65,1', '65,3', '65,2', '65,2'])}`
  + p2([`Bước sóng trung bình ${m('\\bar\\lambda=87{,}2')} cm.`,
        `Tốc độ truyền âm trung bình khoảng ${nw('174 m/s')}.`,
        `Sai số tuyệt đối của bước sóng là ${nw('0,36 cm')}.`,
        `Giá trị tham khảo ${m('v_{tk}=331+0{,}6\\,t')} nằm trong khoảng đo.`]), 5)}
${tl('Phần III', `${m('f=500\\pm1')} Hz; ${cm('\\bar l_1=16{,}8')}, ${cm('\\bar l_2=50{,}9')}, ${m('\\Delta l_1=\\Delta l_2=0{,}2')} cm. Sai số tuyệt đối ${m('\\Delta v')} bằng bao nhiêu m/s? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, lines(4) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Nguồn sai số, ngẫu nhiên hay hệ thống ★★</h3>${tag('9·1')}
${vd('Phần II', `Một nhóm đo trong phòng ${nw('35 °C')}. Cả năm lần, nhóm đều đọc vạch ở mép trên bình chứa thay vì ở mặt nước, nên mọi số đọc ${l1}, ${l2} cùng lớn hơn thật ${nw('1,0 cm')}.`
  + p2(['Đây là sai số hệ thống.',
        `Bước sóng tính bằng ${m('2(l_2-l_1)')} không bị ảnh hưởng bởi sai số này.`,
        'Hạ nước thật nhanh giúp giảm sai số ngẫu nhiên.',
        `Giá trị tham khảo để so sánh là ${nw('343 m/s')}.`]), 2)}
${tl('Phần I', 'Trường hợp nào sau đây gây sai số ngẫu nhiên?'
  + p1(['Máy phát chỉnh lệch thêm 5 Hz suốt buổi.', 'Mắt đọc thước lúc cao lúc thấp so với mặt nước.', 'Luôn đọc vạch ở mép bình thay vì mặt nước.', 'Thước gắn trên ống lệch 0,5 cm so với miệng ống.'], true), chon())}
<h3><i>6</i>Bài tổng hợp: một buổi đo với âm thoa</h3>
${tl('Phần II · gộp dạng 2, 3, 4', `Âm thoa ${nw('512 Hz')} (coi chính xác), phòng ${nw('25 °C')}, ống dài ${nw('70 cm')}. Ba lần đo: ${nw(l1 + ' = 16,4; 16,3; 16,5 cm')}; ${nw(l2 + ' = 50,2; 50,1; 50,3 cm')}.`
  + p2([`Bước sóng trung bình khoảng ${nw('67,6 cm')}.`,
        `Bụng sóng cao hơn miệng ống khoảng ${nw('0,5 cm')}.`,
        'Trong ống này nghe được lần to nhất thứ ba.',
        `Nếu mỗi số đọc trung bình sai ${nw('0,2 cm')} thì ${m('\\Delta v')} khoảng ${nw('2 m/s')}.`]), lines(3))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 3,16 &nbsp;|&nbsp; D2: 59 &nbsp;|&nbsp; D3: C &nbsp;|&nbsp; D4: 5 &nbsp;|&nbsp; D5: B &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Sai</div>
${foot(9)}</section>`;
};
