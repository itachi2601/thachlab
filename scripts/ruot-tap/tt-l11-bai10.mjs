// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL11 Bài 10 · Thực hành: đo tần số của sóng âm (lesson 29).
// Nội dung theo content/lesson-samples/l11-thuc-hanh-do-tan-so-am/theory.src.html (bản khớp SGK KNTT 17/12). Bài thực hành, không có bài tập mẫu trên web:
// trang 1–3 = cơ sở lí thuyết, dụng cụ, các bước, bảng số liệu để điền, xử lí trung bình + sai số, nguồn sai số, bẫy, bài toán mẫu (7 câu Kiểm tra nhanh chép tl-quiz);
// trang 7–9 = 5 dạng câu hỏi thực hành theo đề TN THPT (đọc màn, chọn độ chia, xử lí nhiều lần đo, một lần đo, nguồn sai số) + bài tổng hợp Phần II.
// Hình dùng lại hinh-l11-bai10.mjs, hình chỉ nổi trong phần lý thuyết (và màn ở Ví dụ dạng 1). PhET sound-waves + QR video âm thoa trên dao động kí.
// Đáp số tính bằng Python 18/12/2026: D1 278 · D2 A · D3 26 · D4 A · D5 B · tổng hợp Đ Đ S Đ.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai10.mjs → out/ruot-tap-vl11-bai10-tomtat.pdf
import { hinhL11b10 as H } from './hinh-l11-bai10.mjs';

export const traTT = 'tần số, chu kì 1·1 · dụng cụ, sơ đồ 1·2 · đọc màn dao động kí 2·1 · các bước đo 2·2 · bảng số liệu 2·3 · xử lí sai số 3·1 · nguồn sai số 3·2 · đo bằng điện thoại 3·3 · bẫy 3·4 · bài toán mẫu 3·5 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const f = (w = 18) => `<span class="fill" style="min-width:${w}mm"></span>`;
  const hz = (s) => nw(m(s) + ' Hz');
  const ms = (s) => nw(m(s) + ' ms');
  const mo = (s) => nw(m(s) + ' ms/ô');
  const o = (s) => nw(m(s) + ' ô');
  const fb = m('\\bar f'), dfb = m('\\Delta\\bar f'), dfdc = m('\\Delta f_{dc}'), df = m('\\Delta f');

  // Kiểm tra nhanh: chép 7 câu tl-quiz của theory.src.html theo thứ tự; không in đáp án
  const ktn = ktnTu({
    1: { de: `Một âm đơn có chu kì ${ms('T=5')}. Tần số của âm là`, ops: [hz('0{,}2') + '.', hz('200') + '.', hz('5\\,000') + '.', hz('0{,}005') + '.'] },
    2: { de: `Núm TIME/DIV ở ${mo('1')}. Ba chu kì liên tiếp chiếm ${o('6{,}0')}. Tần số của âm là`, ops: [hz('167') + '.', hz('0{,}5') + '.', hz('56') + '.', hz('500') + '.'] },
    3: { de: 'Muốn kết quả ít lệch hơn với cùng dao động kí này, nên làm gì?', ops: ['Đo nhiều chu kì liên tiếp hơn, miễn còn vừa màn.', 'Đo một chu kì nhưng vặn VOLT/DIV cho sóng cao hơn.', 'Vặn to loa để sóng có biên độ lớn hơn.', 'Đếm đỉnh sóng thay cho đếm chu kì cho nhanh.'], doc: true },
    4: { de: `Núm TIME/DIV ở ${mo('0{,}5')}. Đếm được 6 đỉnh dương liên tiếp, từ đỉnh đầu tới đỉnh cuối cách nhau ${o('8{,}0')}. Tần số là`, ops: [hz('1\\,500') + '.', hz('1\\,250') + '.', hz('625') + '.', hz('250') + '.'] },
    5: { de: `Núm TIME/DIV ở ${mo('0{,}2')}. Bốn chu kì chiếm ${o('8{,}0')}. Tần số là`, ops: [hz('2{,}5') + '.', hz('625') + '.', hz('25\\,000') + '.', hz('2\\,500') + '.'] },
    6: { de: 'Hai âm đơn A và B có biên độ như nhau. Trên màn cùng độ chia, trong cùng số ô, A có 3 chu kì và B có 6 chu kì. Nhận xét đúng là', ops: ['B cao hơn A, tần số gấp đôi.', 'B to hơn A vì có nhiều đỉnh hơn.', 'Hai âm cùng độ cao vì sóng cao như nhau.', 'B trầm hơn A vì chu kì gấp đôi.'], doc: true },
    7: { de: `Âm thoa ${hz('440')}, TIME/DIV ở ${mo('1')}, đếm 3 chu kì liên tiếp. Từ ${m('T=\\tfrac{L\\,k}{N}')}, ba chu kì chiếm khoảng`, ops: [o('2{,}3') + '.', o('4{,}5') + '.', o('6{,}8') + '.', o('0{,}76') + '.'] },
  });

  // Bảng số liệu điền tay (dòng viết ≥ 8 mm)
  const bslCss = '<style>.bsl th{text-align:center;padding:.5mm .8mm;font-size:var(--fs-sm);line-height:1.25;vertical-align:middle}.bsl td{padding:.3mm .8mm;font-size:var(--fs-body);text-align:center}.bsl th,.bsl td{border:.2mm solid var(--grid)}.bsl{border-collapse:collapse;width:100%;margin:.6mm 0}</style>';
  const hang = (lab, n = 4, h = 8.5) => `<tr><td style="height:${h}mm"><b>${lab}</b></td>${'<td></td>'.repeat(n)}</tr>`;
  const bangNhom = `<table class="bsl"><tr><th style="width:14mm">Lần</th><th>${m('L')} (ô)</th><th>${m('T=\\tfrac{L\\,k}{N}')} (ms)</th><th>${m('f_i')} (Hz)</th><th>${m('\\Delta f_i=|f_i-\\bar f|')} (Hz)</th></tr>
${[1, 2, 3, 4, 5].map((i) => hang(i)).join('')}${hang('TB')}</table>`;

  return `${bslCss}
<!-- TRANG 1: mục tiêu, dự đoán, tần số – chu kì, dụng cụ và sơ đồ -->
<section class="page">
${head('BÀI 10 · THỰC HÀNH: ĐO TẦN SỐ CỦA SÓNG ÂM', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu phương án đo tần số âm: dụng cụ, sơ đồ, các bước</div>
<div style="margin:.3mm 0"><span class="ck"></span>Đọc chu kì, tính tần số từ màn dao động kí</div>
<div style="margin:.3mm 0"><span class="ck"></span>Xử lí 5 lần đo, ghi ${m('f=\\bar f\\pm\\Delta f')}, nêu nguồn sai số</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Ứng dụng lên dây đàn trên điện thoại báo một con số tính bằng héc (Hz). Điện thoại chỉ có một chiếc micro. Ứng dụng xác định con số đó bằng cách nào?</p>
<div class="opt"><span class="b">A</span><span>Đo độ to của tiếng đàn rồi đổi ra Hz</span></div>
<div class="opt"><span class="b">B</span><span>Đo thời gian âm đi từ dây đàn tới micro</span></div>
<div class="opt"><span class="b">C</span><span>Đếm màng micro dao động bao nhiêu lần mỗi giây</span></div>
<div class="opt"><span class="b">D</span><span>Đo bước sóng của âm bằng cảm biến khoảng cách</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.dienThoai()}</div>
<h3><i>3</i>Tần số, chu kì và âm đơn</h3>${tag('1·1')}
<div class="fx"><div class="ten">Tần số và chu kì · đếm ${m('N')} dao động trong thời gian ${m('t')}</div>
<div class="fxl">${m('f=\\dfrac{1}{T}')} &nbsp;&nbsp;·&nbsp;&nbsp; ${m('f=\\dfrac{N}{t}')}</div>
<ul class="dn"><li><span class="ky">${m('f')}</span><span>tần số: số dao động toàn phần trong 1 s (Hz)</span></li><li><span class="ky">${m('T')}</span><span>chu kì: thời gian một dao động toàn phần (s)</span></li></ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Âm đơn</b> có một tần số duy nhất; đồ thị theo thời gian là hình sin. Hai đỉnh liền nhau cách nhau một chu kì.</li>
</ul><ul>
<li><b>Thay số:</b> âm thoa ${hz('440')} có ${m('T=\\tfrac{1}{440}\\approx2{,}27')} ms. Nhớ ${m('1')} ms ${m('=10^{-3}')} s.</li>
</ul></div>${H.sinSong()}</div>
${ktn([1])}
<h3><i>4</i>Dụng cụ và sơ đồ nối</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Nguồn âm đơn:</b> âm thoa ${hz('440')} có hộp cộng hưởng, hoặc loa nối máy phát tần số.</li>
</ul><ul>
<li><b>Micro</b> đổi âm thành điện áp cùng tần số, nối vào CH1 của dao động kí.</li>
</ul><ul>
<li><b>Dao động kí:</b> TIME/DIV là số ms một ô ngang, dùng tính ${m('f')}; VOLT/DIV là số vôn một ô dọc; TRIGGER giữ sóng đứng yên.</li>
</ul></div>${H.soDo()}</div>
${foot(1)}</section>

<!-- TRANG 2: đọc tần số trên màn, các bước đo, bảng số liệu của nhóm -->
<section class="page">
${head('ĐỌC TẦN SỐ TRÊN MÀN · CÁC BƯỚC ĐO')}
<h3><i>1</i>Tần số từ màn dao động kí</h3>${tag('2·1')}
<div class="fx"><div class="ten">${m('N')} chu kì liên tiếp chiếm ${m('L')} ô, độ chia thời gian ${m('k')} (ms/ô)</div>
<div class="fxl">${m('T=\\dfrac{L\\,k}{N}')} &nbsp;&nbsp;·&nbsp;&nbsp; ${m('f=\\dfrac{1}{T}')}</div>
<div class="fxg">${m('T')} ra ms khi ${m('k')} tính bằng ms/ô; đổi ${m('T')} ra s trước khi tính ${m('f')}</div></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Hai điểm cùng pha liên tiếp (hai đỉnh liền nhau, hoặc hai lần liên tiếp sóng cắt trục đi lên) cách nhau đúng một chu kì.</li>
</ul><ul>
<li><b>Thay số:</b> âm thoa ${hz('440')}, ${m('N=4')} chu kì chiếm ${o('9{,}1')}, ${mo('k=1')}: ${m('T=\\tfrac{9{,}1\\cdot1}{4}\\approx2{,}28')} ms, nên ${m('f\\approx440')} Hz.</li>
</ul><ul>
<li><b>Mẹo nhớ</b> “Nhân – Chia – Đổi – Lật”: nhân số ô với độ chia, chia cho số chu kì, đổi ms ra s, lật ngược.</li>
</ul></div>${H.man()}</div>
${ktn([2])}
<h3><i>2</i>Các bước đo</h3>${tag('2·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Bước 1.</b> Nối micro vào CH1; đặt TIME/DIV ở ${mo('1')}, núm biến thiên của TIME/DIV về vị trí chuẩn (CAL).</li>
</ul><ul>
<li><b>Bước 2.</b> Gõ âm thoa sát micro; chỉnh VOLT/DIV và TRIGGER cho hình sóng rõ, đứng yên.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Bước 3.</b> Đo bề rộng ${m('L')} của ${m('N=4')} chu kì liên tiếp, đọc tới ${o('0{,}1')}, mắt nhìn thẳng, lấy điểm cắt trục làm mốc.</li>
</ul><ul>
<li><b>Bước 4.</b> Sóng nhỏ dần thì gõ lại; đo đủ 5 lần, ghi vào bảng.</li>
</ul></div>
<h3><i>3</i>Bảng số liệu của nhóm</h3>${tag('2·3')}
<div>${m('N=')} ${f(12)} &nbsp;·&nbsp; ${m('k=')} ${f(12)} ms/ô &nbsp;·&nbsp; độ lệch đọc ${m('\\Delta L=')} ${f(12)} ô &nbsp;·&nbsp; nguồn âm ghi ${f(14)} Hz</div>
${bangNhom}
${foot(2)}</section>

<!-- TRANG 3: xử lí số liệu, nguồn sai số, đo bằng điện thoại, bẫy, bài toán mẫu -->
<section class="page">
${head('XỬ LÍ SỐ LIỆU · SAI SỐ · BA CÁI BẪY')}
<h3><i>1</i>Xử lí nhiều lần đo</h3>${tag('3·1')}
<div class="fx"><div class="ten">Trung bình, sai số ngẫu nhiên, sai số dụng cụ, sai số tổng</div>
<div class="fxl">${m('\\bar f=\\dfrac{\\sum f_i}{n}')} &nbsp;·&nbsp; ${m('\\Delta f_i=|f_i-\\bar f|')} &nbsp;·&nbsp; ${dfb} ${m('=')} trung bình các ${m('\\Delta f_i')}</div>
<div class="fxl">${m('\\Delta f_{dc}=\\bar f\\cdot\\dfrac{\\Delta L}{\\bar L}')} &nbsp;·&nbsp; ${m('\\Delta f=\\Delta\\bar f+\\Delta f_{dc}')} &nbsp;·&nbsp; ${m('\\delta=\\dfrac{\\Delta f}{\\bar f}')}</div>
<div class="fxg">Ghi ${m('f=\\bar f\\pm\\Delta f')}: ${df} lấy 1–2 chữ số có nghĩa, ${fb} làm tròn cùng hàng</div></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Số liệu minh hoạ</b> (${m('N=4')}, ${mo('k=1')}):</li></ul></div>
<table class="gon"><tr><th>Lần</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr>
<tr><th>${m('L')} (ô)</th><td>9,1</td><td>9,0</td><td>9,2</td><td>9,1</td><td>9,0</td></tr>
<tr><th>${m('f_i')} (Hz)</th><td>439,6</td><td>444,4</td><td>434,8</td><td>439,6</td><td>444,4</td></tr>
<tr><th>${m('\\Delta f_i')} (Hz)</th><td>1,0</td><td>3,9</td><td>5,8</td><td>1,0</td><td>3,9</td></tr></table>
<div class="tt-ly"><ul>
<li>${m('\\bar f\\approx440{,}6')} Hz; ${m('\\Delta\\bar f\\approx3{,}1')} Hz; ${m('\\Delta f_{dc}=440{,}6\\cdot\\tfrac{0{,}1}{9{,}1}\\approx4{,}8')} Hz.</li>
</ul><ul>
<li>${m('\\Delta f\\approx3{,}1+4{,}8\\approx8')} Hz, ở hàng đơn vị nên ${fb} làm tròn thành ${m('441')}: <b>${m('f=441\\pm8')} Hz</b>, ${m('\\delta\\approx1{,}8\\,\\%')}. Khoảng này chứa ${hz('440')}.</li>
</ul></div>
<div><b>Kết quả của nhóm:</b> ${fb} ${m('=')} ${f(14)} · ${dfb} ${m('=')} ${f(12)} · ${dfdc} ${m('=')} ${f(12)} · ${df} ${m('=')} ${f(12)}</div>
<div style="margin-top:1mm">${m('f=')} ${f(16)} ${m('\\pm')} ${f(12)} Hz &nbsp;·&nbsp; ${m('\\delta=')} ${f(12)} % &nbsp;·&nbsp; khoảng đo có chứa số ghi trên nguồn âm? <span class="ck"></span>có <span class="ck"></span>không</div>
<h3><i>2</i>Nguồn sai số và cách giảm</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Đọc ô:</b> lệch cỡ ${o('0{,}1')}. Vì ${m('\\tfrac{\\Delta f}{f}=\\tfrac{\\Delta L}{L}')}, một chu kì ${o('2{,}3')} lệch ${m('4{,}3\\,\\%')}; bốn chu kì ${o('9{,}1')} chỉ ${m('1{,}1\\,\\%')}. Chọn ${m('N')} và TIME/DIV cho ${m('L')} gần kín màn 10 ô.</li>
</ul><ul>
<li><b>Sóng nhỏ dần:</b> âm thoa tắt dần, gõ lại rồi mới đo. <b>Nhãn nguồn âm</b> có dung sai, đổi theo nhiệt độ.</li>
</ul></div>${H.haiCach()}</div>
<div class="chot"><b>Ngẫu nhiên:</b> lệch lúc thừa lúc thiếu, lấy trung bình làm nhỏ đi. <b>Hệ thống:</b> mọi lần lệch cùng chiều (núm biến thiên TIME/DIV chưa về CAL), lấy trung bình không sửa được; kiểm bằng nguồn đã biết tần số.</div>
${ktn([3])}
<h3><i>3</i>Không có dao động kí: dùng điện thoại (mở rộng)</h3>${tag('3·3')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Phân tích phổ:</b> đọc tần số ở đỉnh cao nhất của phổ (độ mạnh của âm theo tần số).</li>
</ul><ul>
<li><b>Cảm biến âm nối máy tính:</b> đồ thị hiện 4–8 chu kì, đọc như trên màn dao động kí.</li>
</ul><ul>
<li><b>Ghi âm:</b> phóng to dạng sóng, đọc thời gian ${m('t')} của ${m('N=10')} chu kì liên tiếp, ${m('f=\\tfrac{N}{t}')}.</li>
</ul></div>
<h3><i>4</i>Ba cái bẫy hay gặp</h3>${tag('3·4')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>Đếm đỉnh thay cho đếm chu kì.</b> Số chu kì ${m('=')} số đỉnh liên tiếp ${m('-1')}: 6 đỉnh là 5 chu kì.</span></div>
<div class="trap"><span><b>Nhầm núm, nhầm đơn vị độ chia.</b> Chu kì đọc trên trục ngang (TIME/DIV); ${nw('200 μs/ô = 0,2 ms/ô')}.</span></div>
<div class="trap"><span><b>Lấy biên độ làm tần số.</b> Sóng cao (trục dọc) là âm to; âm cao đọc ở độ dày sóng theo trục ngang.</span></div>
<div class="trap"><span><b>Lấy số ghi trên nguồn âm làm kết quả.</b> Số ghi là giá trị cần kiểm tra; kết quả đo là số tính từ màn.</span></div></div>
${ktn([4, 5, 6])}
<h3><i>5</i>Bài toán mẫu: xử lí một lần đo</h3>${tag('3·5')}
<div class="tt-ly"><p style="margin-top:0">Đo âm thoa ghi ${hz('440')}, TIME/DIV ở ${mo('2')}; 5 chu kì liên tiếp chiếm ${o('5{,}7')}, đọc có thể lệch ${o('0{,}1')}. a) Tính ${m('T')} và ${m('f')}. b) So với số ghi. c) Ước lượng sai số, viết ${m('f=\\ldots\\pm\\ldots')}</p>
<ul><li>a) ${m('L\\,k=5{,}7\\cdot2=11{,}4')} ms cho 5 chu kì: ${m('T=2{,}28')} ms; ${m('f=\\tfrac{1}{2{,}28\\cdot10^{-3}}\\approx438{,}6')} Hz.</li></ul>
<ul><li>b) Lệch ${hz('1{,}4')}, khoảng ${m('0{,}3\\,\\%')}.</li></ul>
<ul><li>c) Một lần đo: ${m('\\tfrac{\\Delta f}{f}=\\tfrac{0{,}1}{5{,}7}\\approx0{,}0175')}, ${m('\\Delta f\\approx7{,}7\\approx8')} Hz: <b>${m('f=439\\pm8')} Hz</b>, chứa ${hz('440')}.</li></ul>
</div>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Tần số, chu kì là gì? Liên hệ và đơn vị?', 3)}
${cot('<b>2.</b> Nối dụng cụ thế nào? Núm nào dùng để tính ' + nw(m('f') + '?'), 3)}
${cot('<b>3.</b> Từ màn dao động kí tính ' + m('f') + ' theo bốn bước nào?', 4)}
${cot('<b>4.</b> Xử lí 5 lần đo và ghi kết quả thế nào?', 5)}
${cot('<b>5.</b> Sai số ngẫu nhiên và hệ thống khác nhau thế nào? Không có dao động kí thì đo cách nào?', 4)}
${cot('<b>6.</b> Nêu các bước đo. Vì sao đo nhiều chu kì liên tiếp?', 5)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, PhET + video âm thoa -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
${thuThach([
    ['★', `Âm đơn ${nw('1 000 Hz')}. Tính chu kì theo ms.`, 1],
    ['★★', 'Chỉ có cảm biến âm, máy tính và một loa lạ. Thiết kế phương án đo tần số của loa: bố trí, các bước, cách tính, nguồn sai số.', 5],
    ['★★★', `Âm ${nw('440 Hz')}, TIME/DIV ở ${nw('2 ms/ô')}, đọc lệch ${nw('0,1 ô')}. Để sai số tỉ đối không quá ${nw('1,5 %')} cần đếm ít nhất mấy chu kì? Có vừa màn 10 ô không?`, 4],
  ])}
<h3><i>3</i>Mô phỏng PhET · video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['sound-waves', 'Sóng âm', '<div class="nd2">Màn Giới thiệu: kéo tần số lên. Khoảng cách giữa hai vòng nén liên tiếp ngắn lại hay dài ra?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    ['https://www.youtube.com/watch?v=y5Si0RBKths', 'Âm thoa trên dao động kí', '<div class="nd2">Sóng của âm thoa có dạng gì? Một chu kì dài mấy ô?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 1)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: câu hỏi thực hành theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Đọc chu kì, tần số trên màn dao động kí ★</h3>${tag('7·1')}
${vd('Phần I', `<div class="fig-side" style="grid-template-columns:1fr 40mm;gap:3mm"><div>Màn dao động kí như hình, núm TIME/DIV ở ${nw('0,5 ms/ô')}. Các chấm đánh dấu những đỉnh sóng liên tiếp. Tần số của âm là</div>${H.man({ cap: 'Chấm: các đỉnh sóng liên tiếp.' })}</div>`
  + p1([hz('1\\,250') + '.', hz('250') + '.', hz('1\\,000') + '.', hz('1{,}0') + '.']), 2)}
${tl('Phần III', `Núm TIME/DIV ở ${nw('2 ms/ô')}; 5 chu kì liên tiếp chiếm ${nw('9,0 ô')}. Tần số của âm bằng bao nhiêu Hz? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, lines(3) + p3())}
<h3><i>2</i>Dạng 2 · Chọn độ chia và số chu kì ★★</h3>${tag('7·2')}
${vd('Phần II', `Đo một âm đơn ${nw('500 Hz')} bằng dao động kí có màn rộng 10 ô ngang; mỗi lần đọc bề rộng có thể lệch ${nw('0,1 ô')}.`
  + p2([`Với TIME/DIV ở ${nw('1 ms/ô')}, một chu kì chiếm ${nw('2,0 ô')}.`,
        `Với TIME/DIV ở ${nw('0,5 ms/ô')}, ba chu kì liên tiếp không vừa màn.`,
        `Đo một chu kì ở ${nw('1 ms/ô')} thì sai số tỉ đối do đọc ô bằng ${nw('0,5 %')}.`,
        `Vặn VOLT/DIV cho sóng cao gấp đôi thì sai số tỉ đối của ${m('f')} giảm một nửa.`]), 4)}
${tl('Phần I', `Đo âm đơn ${nw('250 Hz')} trên màn rộng 10 ô ngang. Phương án nào cho sai số tỉ đối do đọc ô nhỏ nhất mà sóng đo vẫn vừa màn?`
  + p1([`${nw('1 ms/ô')}, đo 2 chu kì.`, `${nw('2 ms/ô')}, đo 2 chu kì.`, `${nw('0,5 ms/ô')}, đo 2 chu kì.`, `${nw('5 ms/ô')}, đo 5 chu kì.`]), chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Xử lí 5 lần đo: trung bình và sai số ★★</h3>${tag('8·1')}
${vd('Phần III', `Đo ${m('N=4')} chu kì, TIME/DIV ở ${nw('0,5 ms/ô')}, năm lần đọc bề rộng ${m('L')} (ô): ${nw('8,2; 8,3; 8,1; 8,2; 8,3')}. Giá trị trung bình ${fb} của tần số bằng bao nhiêu Hz? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, 5)}
${tl('Phần III', `Đo ${m('N=4')} chu kì, TIME/DIV ở ${nw('0,5 ms/ô')}, năm lần đọc ${m('L')} (ô): ${nw('7,6; 7,5; 7,7; 7,6; 7,4')}; độ lệch đọc ${nw('0,1 ô')}. Tính sai số tổng ${m('\\Delta f=\\Delta\\bar f+\\Delta f_{dc}')} theo Hz, với ${m('\\Delta f_{dc}=\\bar f\\cdot\\tfrac{\\Delta L}{\\bar L}')}. <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, lines(6) + p3())}
<h3><i>4</i>Dạng 4 · Một lần đo: ước lượng sai số từ độ lệch đọc ★★</h3>${tag('8·2')}
${vd('Phần III', `Núm TIME/DIV ở ${nw('0,2 ms/ô')}; 3 chu kì liên tiếp chiếm ${nw('7,5 ô')}, đọc có thể lệch ${nw('0,1 ô')}. Sai số ${df} của tần số đo được bằng bao nhiêu Hz? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, 4)}
${tl('Phần I', `Núm TIME/DIV ở ${nw('0,5 ms/ô')}; 5 chu kì liên tiếp chiếm ${nw('9,6 ô')}, đọc có thể lệch ${nw('0,1 ô')}. Kết quả đo viết đúng là`
  + p1([`${m('f=1\\,042\\pm11')} Hz.`, `${m('f=1\\,042\\pm0{,}1')} Hz.`, `${m('f=208\\pm2')} Hz.`, `${m('f=1\\,042\\pm1')} Hz.`]), chon())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Nguồn sai số, ngẫu nhiên hay hệ thống ★★★</h3>${tag('9·1')}
${vd('Phần II', `Một nhóm đo âm thoa ghi ${nw('440 Hz')}, được ${m('f=452\\pm5')} Hz. Kiểm tra lại máy thì thấy núm biến thiên của TIME/DIV chưa về vị trí chuẩn (CAL).`
  + p2([`Khoảng giá trị đo được không chứa ${nw('440 Hz')}.`,
        'Đo thêm nhiều lần rồi lấy trung bình sẽ đưa kết quả về gần 440 Hz.',
        'Núm biến thiên chưa về CAL gây sai số hệ thống, mọi lần đo lệch cùng chiều.',
        `Sai số tỉ đối của kết quả khoảng ${nw('1,1 %')}.`]), 3)}
${tl('Phần I', 'Trường hợp nào sau đây gây sai số ngẫu nhiên?'
  + p1(['Núm biến thiên của TIME/DIV chưa về CAL.', 'Mắt đọc vị trí đỉnh sóng lúc thừa lúc thiếu 0,1 ô.', 'Thang thời gian của phần mềm chạy nhanh 2 %.', 'Dùng nhầm 1 ms/ô thay cho 0,5 ms/ô suốt buổi.'], true), chon())}
<h3><i>6</i>Bài tổng hợp: đo bằng ghi âm điện thoại</h3>
${tl('Phần II · gộp dạng 1, 3, 5', `Ghi âm âm thoa ghi ${nw('440 Hz')}, phóng to dạng sóng, đọc thời gian ${m('t')} của 10 chu kì liên tiếp ở ba đoạn: ${nw('22,6 ms; 22,8 ms; 22,7 ms')}.`
  + p2([`Tần số tính từ đoạn thứ nhất khoảng ${nw('442 Hz')}.`,
        `Giá trị trung bình của tần số khoảng ${nw('440,5 Hz')}.`,
        `Kết quả khác ${nw('440 Hz')} chứng tỏ số ghi trên âm thoa bị sai.`,
        'Cùng độ lệch đọc thời gian, đo 1 chu kì thay cho 10 chu kì thì sai số tỉ đối lớn gấp 10 lần.']), lines(2))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 278 &nbsp;|&nbsp; D2: A &nbsp;|&nbsp; D3: 26 &nbsp;|&nbsp; D4: A &nbsp;|&nbsp; D5: B &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};
