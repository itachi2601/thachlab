// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs, tt-l10-bai5.mjs) cho VL10 Bài 8 · Chuyển động biến đổi. Gia tốc (lesson 53).
// Nội dung theo content/lesson-samples/l10-chuyen-dong-bien-doi-gia-toc/theory.src.html (bản khớp SGK KNTT 17/12: mở bài đèn xanh,
// hai thí nghiệm vết bi + xe lăn, bảng xe lăn lấy từ build_figs.py, ba bẫy, bài toán mẫu ô tô hãm phanh) + scripts/data/bai-tap-mau/53.json (5 dạng).
// Bài không có PhET → QR trỏ hai video thí nghiệm của bài (vết viên bi, xe lăn xuống máng nghiêng).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai8.mjs → out/ruot-tap-vl10-bai8-tomtat.pdf
import { hinhL10b8 as H, vongH as V } from './hinh-l10-bai8.mjs';

export const traTT = 'chuyển động biến đổi 1·1 · vết bi 1·2 · gia tốc 2·1 · xe lăn 2·2 · nhanh/chậm dần 2·3 · đồ thị v–t 3·1 · bẫy 3·2 · bài toán mẫu 3·3 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

export const tomTat = (K, T) => {
  // số trong vòng tròn tự vẽ (số khoanh tròn Unicode không có trong phông BV → rơi về HiraginoSans)
  const so = (n) => `<span style="display:inline-block;width:3.6mm;height:3.6mm;border:.25mm solid currentColor;border-radius:50%;text-align:center;line-height:3.3mm;font-size:.78em;font-weight:700;vertical-align:.05em;margin:0 .3mm">${n}</span>`;
  const { m, head, foot, tag } = K;
  const { tl, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  // Ví dụ: dòng lấp đáy trang tối đa +1 so với bài giải mẫu (câu Phần I k = 0: không thêm)
  const vd = (phan, de, k) => T.vd(phan, de, k).replace('class="mau gian"', `class="mau gian" data-gian="${k ? 1 : 0}"`);
  const nw = (s) => `<span class="nw">${s}</span>`;
  const sm = (fig, w = 36) => fig.replace('<figure class="fig"', `<figure class="fig" style="width:${w}mm;justify-self:end"`);
  const u = (s) => nw(m(s));
  const ms = (x) => u(`${x}\\ \\mathrm{m/s}`), kmh = (x) => u(`${x}\\ \\mathrm{km/h}`), sec = (x) => u(`${x}\\ \\mathrm s`), ms2 = (x) => u(`${x}\\ \\mathrm{m/s^2}`);
  const va = m('\\vec a'), vv = m('\\vec v');
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (Câu 1–6), không in đáp án
  const ktn = ktnTu({
    1: { de: `Đoàn tàu rời ga có gia tốc ${ms2('0{,}5')}. Câu nào đúng?`, ops: [`Mỗi giây tàu đi được ${u('0{,}5\\ \\mathrm m')}.`, `Tàu luôn chạy với vận tốc ${ms('0{,}5')}.`, `Cứ sau ${sec('0{,}5')}, vận tốc tàu tăng thêm ${ms(1)}.`, `Mỗi giây, vận tốc tàu tăng thêm ${ms('0{,}5')}.`], doc: true },
    2: { de: `Đồ thị ${m('v')}–${m('t')} của một xe là đoạn thẳng đi từ ${u('v=4\\ \\mathrm{m/s}')} lúc ${u('t=0')} lên ${u('v=10\\ \\mathrm{m/s}')} lúc ${u('t=3\\ \\mathrm s')}. Gia tốc và tính chất chuyển động là`, ops: [`${ms2(2)}, nhanh dần đều.`, `${ms2('\\approx3{,}3')}, nhanh dần đều.`, `${ms2(2)}, chậm dần đều.`, `${ms2('0{,}5')}, nhanh dần đều.`], doc: true },
    3: { de: `Máy bay bay thẳng đều ${ms(250)}. Xe máy rời vạch dừng, sau ${sec(2)} đạt ${ms(6)}. Câu đúng là`, ops: ['Máy bay có gia tốc lớn hơn vì bay nhanh hơn.', `Máy bay có ${m('a=0')}; xe máy có ${ms2(6)}.`, `Máy bay có ${m('a=0')}; xe máy có ${ms2(3)}.`, 'Không so sánh được vì chưa biết khối lượng.'], doc: true },
    4: { de: `Một xe đang chạy chậm dần đều. Chọn chiều dương ngược chiều chuyển động của xe. Dấu của ${m('v')} và ${m('a')} là`, ops: [m('v>0,\\ a<0'), m('v<0,\\ a>0'), m('v<0,\\ a<0'), m('v>0,\\ a>0')] },
    5: { de: `Xe chạy qua khúc cua tròn, đồng hồ tốc độ luôn chỉ ${kmh(40)}. Xe có gia tốc không?`, ops: ['Không, vì tốc độ không đổi.', 'Có, gia tốc hướng theo chiều chuyển động.', 'Không, vì mỗi giây xe đi được quãng đường như nhau.', 'Có, vì hướng của vận tốc thay đổi.'], doc: true },
    6: { de: `Xe máy rời vạch dừng, chuyển động nhanh dần đều, sau ${sec(4)} đạt ${kmh(36)}. Gia tốc của xe là`, ops: [ms2(9), ms2('0{,}4'), ms2('2{,}5'), ms2(10)] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, chuyển động biến đổi, thí nghiệm vết bi -->
<section class="page">
${head('BÀI 8 · CHUYỂN ĐỘNG BIẾN ĐỔI · GIA TỐC', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nhận ra <b>chuyển động biến đổi</b> và <b>thẳng biến đổi đều</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Nêu định nghĩa, công thức, đơn vị, ý nghĩa của <b>gia tốc</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Phân biệt <b>nhanh dần</b> và <b>chậm dần</b> qua chiều của ${va} so với ${vv}</div>
<div style="margin:.3mm 0"><span class="ck"></span>Đọc <b>đồ thị ${m('v')}–${m('t')}</b>: tính gia tốc và độ dịch chuyển</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Đèn vừa chuyển xanh. Xe máy ở vạch dừng vọt lên, sau ${sec(5)} đạt ${ms(10)}. Cùng lúc, ô tô trên cầu vượt tăng từ ${ms(10)} lên ${ms(20)} trong ${sec(10)}. Xe nào “tăng tốc” mạnh hơn?</p>
<div class="opt"><span class="b">A</span><span>Ô tô, vì đạt vận tốc cuối lớn hơn, ${ms(20)}</span></div>
<div class="opt"><span class="b">B</span><span>Xe máy, vì tăng ${ms(10)} chỉ trong ${sec(5)}</span></div>
<div class="opt"><span class="b">C</span><span>Như nhau, vì cả hai cùng tăng ${ms(10)}</span></div>
<div class="opt"><span class="b">D</span><span>Ô tô, vì tăng tốc lâu hơn</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.denXanh()}</div>
<h3><i>3</i>Chuyển động biến đổi</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Chuyển động biến đổi</b>: chuyển động có vận tốc thay đổi. Vận tốc là vectơ nên “thay đổi” gồm cả đổi <b>độ lớn</b> lẫn đổi <b>hướng</b>.</li>
</ul></div>
<div class="chot"><b>Thẳng biến đổi đều</b>: chuyển động thẳng có độ lớn vận tốc <b>tăng đều</b> hoặc <b>giảm đều</b> theo thời gian. “Đều”: cứ mỗi giây, vận tốc tăng (hoặc giảm) cùng một lượng.</div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Nhận biết trên xe:</b> cứ vài giây ghi số tốc kế một lần, đổi ra m/s; số tăng dần là nhanh dần, giảm dần là chậm dần.</li>
</ul></div>
<h3><i>4</i>Thí nghiệm: dấu vết viên bi qua video</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> quay video viên bi lăn trên mặt bàn ngang, xuống máng nghiêng, rồi lên máng nghiêng. Dừng hình mỗi ${sec('0{,}2')}, mỗi giai đoạn lấy 5 vị trí, chấm lên giấy.</li>
<li><b>Quan sát:</b> trên bàn các chấm gần cách đều; xuống dốc các khoảng <b>dài dần</b>; lên dốc các khoảng <b>ngắn dần</b>.</li>
</ul></div>${H.vetBi()}</div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Rút ra:</b> khoảng đi được trong mỗi ${sec('0{,}2')} thay đổi, tức vận tốc thay đổi: đó là chuyển động biến đổi.</li>
</ul></div>
${foot(1)}</section>

<!-- TRANG 2: gia tốc, thí nghiệm xe lăn, nhanh dần / chậm dần -->
<section class="page">
${head('GIA TỐC · NHANH DẦN, CHẬM DẦN')}
<h3><i>1</i>Gia tốc</h3>${tag('2·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Gia tốc</b> đặc trưng cho độ biến thiên của vận tốc theo thời gian: vận tốc thay đổi nhanh hay chậm. Gia tốc là <b>vectơ</b>.</li>
</ul></div>
<div class="fx"><div class="ten">Gia tốc</div>
<div class="fxl">${m('\\begin{aligned}\\vec a&=\\dfrac{\\Delta\\vec v}{\\Delta t}=\\dfrac{\\vec v_2-\\vec v_1}{\\Delta t}\\\\ a&=\\dfrac{\\Delta v}{\\Delta t}=\\dfrac{v_2-v_1}{\\Delta t}\\end{aligned}')}</div>
<ul class="dn"><li><span class="ky">${m('a')}</span><span>gia tốc (m/s²); chuyển động thẳng: dương nếu ${va} cùng chiều dương, âm nếu ngược lại</span></li><li><span class="ky">${m('\\Delta v')}</span><span>độ biến thiên vận tốc (m/s)</span></li><li><span class="ky">${m('v_1,\\ v_2')}</span><span>vận tốc lúc đầu và lúc sau (m/s)</span></li><li><span class="ky">${m('\\Delta t')}</span><span>khoảng thời gian vận tốc thay đổi (s)</span></li></ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Công thức cho gia tốc trung bình trong ${m('\\Delta t')}; lấy ${m('\\Delta t')} rất nhỏ thì được <b>gia tốc tức thời</b>.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Đọc đơn vị:</b> ${ms2(2)} nghĩa là “mỗi giây, vận tốc thay đổi ${ms(2)}”.</li>
</ul></div>
${ktn([1])}
<h3><i>2</i>Thí nghiệm: đo gia tốc xe lăn xuống máng nghiêng</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> thả xe lăn xuống máng nghiêng nhẹ; cảm biến chuyển động (hoặc video + phần mềm Tracker) ghi vận tốc xe ở 5 thời điểm cách nhau ${sec('0{,}2')} (số liệu minh hoạ).</li>
</ul></div>${H.xeMang()}</div>
<table class="gon"><tr><th>${m('t')} (s)</th><td>0,0</td><td>0,2</td><td>0,4</td><td>0,6</td><td>0,8</td></tr>
<tr><th>${m('v')} (m/s)</th><td>0,20</td><td>0,30</td><td>0,40</td><td>0,49</td><td>0,59</td></tr>
<tr><th>${m('\\Delta v/\\Delta t')} (m/s²)</th><td>—</td><td>0,50</td><td>0,50</td><td>0,45</td><td>0,50</td></tr></table>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Rút ra:</b> các giá trị ${m('\\Delta v/\\Delta t')} gần bằng nhau nên xe chuyển động <b>nhanh dần đều</b>. Lấy cả khoảng ${m('0\\to0{,}8\\ \\mathrm s')}: ${m('a=\\dfrac{0{,}59-0{,}20}{0{,}8}\\approx0{,}49\\ \\mathrm{m/s^2}')}.</li>
<li>Bốn khoảng lệch nhau vì máy chỉ hiện tới ${ms('0{,}01')}; khoảng thời gian dài cho gia tốc tin cậy hơn.</li>
</ul></div>
<h3><i>3</i>Nhanh dần đều và chậm dần đều</h3>${tag('2·3')}
<table class="gon"><tr><th></th><th>Nhanh dần đều</th><th>Chậm dần đều</th></tr>
<tr><td>Độ lớn ${m('v')}</td><td>tăng đều</td><td>giảm đều</td></tr>
<tr><td>${va} so với ${vv}</td><td>cùng chiều</td><td>ngược chiều</td></tr>
<tr><td>Dấu ${m('a\\cdot v')}</td><td>${m('a\\cdot v>0')}</td><td>${m('a\\cdot v<0')}</td></tr>
<tr><td>Ví dụ</td><td>xe máy rời vạch dừng</td><td>ô tô hãm phanh</td></tr></table>
<div class="tt-ly"><ul style="margin-top:0">
<li>Đạp mạnh cho xe đạp tăng tốc: ${va} hướng tới trước, cùng chiều ${vv}. Bóp phanh: ${va} hướng về sau, chậm dần.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Bi lăn lên dốc tới khi dừng rồi lăn ngược xuống: lên dốc <b>chậm dần đều</b>, xuống dốc <b>nhanh dần đều</b>, dù ${va} suốt lúc đó vẫn hướng xuống dốc.</li>
</ul></div>
${foot(2)}</section>

<!-- TRANG 3: đồ thị v–t, bẫy, bài toán mẫu -->
<section class="page">
${head('ĐỒ THỊ v–t · BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Đồ thị vận tốc – thời gian</h3>${tag('3·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Xét vật chuyển động thẳng, không đổi chiều.</li>
<li><b>Thẳng đều:</b> đồ thị song song trục ${m('Ot')}, ${m('a=0')}.</li>
<li><b>Thẳng biến đổi đều:</b> đường thẳng xiên góc, tạo với trục thời gian góc ${m('\\alpha')}.</li>
<li>Khi ${m('v>0')}: đi lên là nhanh dần (${m('a>0')}), đi xuống là chậm dần (${m('a<0')}).</li>
</ul></div>${H.baDoThi(`${V(1)} thẳng đều · ${V(2)} nhanh dần đều · ${V(3)} chậm dần đều.`)}</div>
<div class="fx"><div class="ten">Gia tốc từ độ dốc đồ thị ${m('v')}–${m('t')}</div>
<div class="fxl">${m('a=\\tan\\alpha=\\dfrac{v_2-v_1}{t_2-t_1}')}</div>
<ul class="dn"><li><span class="ky">${m('v_1,\\ v_2')}</span><span>vận tốc tại hai thời điểm đọc trên đồ thị (m/s)</span></li><li><span class="ky">${m('t_1,\\ t_2')}</span><span>hai thời điểm tương ứng (s)</span></li></ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Tính ${m('\\tan\\alpha')} bằng số đọc trên hai trục, không đo góc bằng thước đo độ.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Diện tích</b> dưới đồ thị từ ${m('t_1')} đến ${m('t_2')} là <b>độ dịch chuyển</b> (bằng quãng đường vì không đổi chiều; học kĩ ở Bài 9).</li>
</ul></div>
<div class="vd"><b>Ví dụ:</b> ô tô ở mục Dự đoán (từ ${ms(10)} lên ${ms(20)} trong ${sec(10)}):<div>gia tốc ${u('a=\\dfrac{20-10}{10-0}=1\\ \\mathrm{m/s^2}')};</div><div>diện tích hình thang ${u('d=\\dfrac{(10+20)\\cdot10}{2}=150\\ \\mathrm m')}.</div></div>
${ktn([2])}
<h3><i>2</i>Ba cái bẫy hay sập</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Nhanh thì gia tốc lớn.”</b> Vận tốc lớn chưa chắc gia tốc lớn: chạy thẳng đều thì ${m('a=0')} dù rất nhanh; vật vừa xuất phát có ${m('v=0')} vẫn có gia tốc.</span></div>
<div class="trap"><span><b>“Gia tốc âm là chậm dần.”</b> Dấu của ${m('a')} phụ thuộc chiều dương đã chọn. Nhanh hay chậm dần xét dấu của tích ${m('a\\cdot v')}.</span></div>
<div class="trap"><span><b>“Tốc độ không đổi thì không có gia tốc.”</b> Xe vào cua, tốc kế đứng yên nhưng hướng vận tốc đổi liên tục, nên ${m('\\Delta\\vec v\\neq\\vec 0')}: xe vẫn có gia tốc.</span></div></div>
${ktn([3, 4, 5])}
<h3><i>3</i>Bài toán mẫu: ô tô hãm phanh</h3>${tag('3·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin-top:0">Ô tô đang chạy thẳng ${kmh(54)} thì hãm phanh, chậm dần đều và dừng lại sau ${sec(5)}. Chọn chiều dương là chiều chuyển động. Tính gia tốc, cho biết chiều của gia tốc, và dùng đồ thị ${m('v')}–${m('t')} tính quãng đường đi được khi hãm phanh.</p>
<ul style="margin-top:0"><li>${m('v_1=54:3{,}6=15\\ \\mathrm{m/s}')}; dừng: ${m('v_2=0')}; ${m('\\Delta t=5\\ \\mathrm s')}.</li></ul>
</div>${H.phanh('Ô tô hãm phanh: diện tích phần tô là quãng đường.')}</div>
<div class="tt-ly"><ul style="margin-top:0">
<li>${m('a=\\dfrac{0-15}{5}=-3\\ \\mathrm{m/s^2}')}: ${va} ngược chiều chuyển động.</li>
<li>Diện tích tam giác: ${m('s=\\tfrac12\\cdot15\\cdot5=37{,}5\\ \\mathrm m')}.</li>
<li>Chọn chiều dương ngược lại: ${m('v_1=-15\\ \\mathrm{m/s}')}, ${m('a=+3\\ \\mathrm{m/s^2}')}; xe vẫn chậm dần vì ${u('a\\cdot v<0')}.</li>
</ul></div>
${ktn([6])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Chuyển động biến đổi là gì? Thẳng biến đổi đều là gì?', 4)}
${cot('<b>2.</b> Gia tốc: định nghĩa, công thức, đơn vị.', 4)}
${cot(`<b>3.</b> ${m('a=3\\ \\mathrm{m/s^2}')} nghĩa là gì?`, 2)}
${cot('<b>4.</b> Khi nào nhanh dần, khi nào chậm dần? Xét dấu của đại lượng nào?', 3)}
${cot(`<b>5.</b> Đồ thị ${m('v')}–${m('t')}: dạng của thẳng đều, thẳng biến đổi đều? Độ dốc và diện tích cho biết gì?`, 4)}
${cot('<b>6.</b> Tốc độ không đổi thì có thể có gia tốc không? Nêu ví dụ.', 3)}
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
<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>${thuThach([
    ['★', `Tàu hoả tăng đều từ ${kmh(36)} lên ${kmh(54)} trong ${sec(10)}. Tính gia tốc.`, 2],
    ['★★', `Xe máy đang chạy ${ms(8)} thì phanh, chậm dần đều với gia tốc có độ lớn ${ms2(2)}. Sau bao lâu xe dừng? Đi thêm bao xa (dùng diện tích dưới đồ thị)?`, 4],
    ['★★★', `Vật có gia tốc không đổi ${m('a=-2\\ \\mathrm{m/s^2}')}, lúc ${m('t=0')} có ${ms(4)}. Lúc ${sec(3)}, vật nhanh dần hay chậm dần? Vì sao?`, 5],
  ])}</div>${H.doiChieu('Đồ thị v–t của vật ở câu ★★★.')}</div>
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-gia-toc-01-20261127.mp4', 'Dấu vết viên bi', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-gia-toc-02-20261127.mp4', 'Xe lăn xuống máng nghiêng', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Tính gia tốc từ hai vận tốc, đổi km/h ★</h3>${tag('7·1')}
${vd('Phần I', `Một ô tô tải đang chạy thẳng với vận tốc ${kmh(18)} thì tăng ga, vận tốc tăng đều. Sau ${sec(20)} kể từ lúc tăng ga, vận tốc đạt ${kmh(36)}. Gia tốc của xe là`
  + p1([ms2('0{,}9'), ms2('0{,}25'), ms2('1{,}8'), ms2('0{,}5')]), 0)}
${tl('Phần III', `Đoàn tàu rời ga, chuyển động nhanh dần đều, sau ${sec(25)} đạt vận tốc ${kmh(45)}. Gia tốc của tàu bằng bao nhiêu ${m('\\mathrm{m/s^2}')}?`, lines(3) + p3())}
<h3><i>2</i>Dạng 2 · Xe phanh: dấu của gia tốc và chiều dương ★★</h3>${tag('7·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 36mm"><div>Một xe máy đang chạy thẳng với vận tốc ${kmh(36)} thì người lái phanh gấp. Xe chuyển động chậm dần đều và dừng lại sau ${sec(4)}.</div>${sm(H.chieuDuong('Hai cách chọn chiều dương.'))}</div>`
  + p2([`Chọn chiều dương là chiều chuyển động thì gia tốc của xe là ${ms2('-2{,}5')}.`,
        `Chọn chiều dương ngược chiều chuyển động thì ${m('a>0')}, nên xe chuyển động nhanh dần.`,
        `Sau ${sec(2)} kể từ lúc bắt đầu phanh, tốc độ của xe là ${ms(5)}.`,
        `Vectơ gia tốc ${va} cùng chiều với vectơ vận tốc ${vv}.`]), 6)}
${tl('Phần I', `Ô tô đang chạy thẳng với vận tốc ${kmh(72)} thì hãm phanh, chuyển động chậm dần đều và dừng lại sau ${sec(8)}. Chọn chiều dương ngược chiều chuyển động của ô tô. Gia tốc của ô tô là`
  + p1([ms2('-2{,}5'), ms2('+2{,}5'), ms2('+9'), ms2('-9')]), wl('Lời giải ngắn:', 2) + chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Đọc đồ thị ${m('v')}–${m('t')}: gia tốc từng giai đoạn ★★</h3>${tag('8·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Đồ thị vận tốc – thời gian của một đoàn tàu điện chạy trên đường thẳng gồm ba đoạn thẳng ${V(1)}, ${V(2)}, ${V(3)} như hình. Chọn chiều dương là chiều chuyển động của tàu.</div>${sm(H.tauDien(), 44)}</div>`
  + p2([`Trong giai đoạn ${so(1)}, tàu chuyển động nhanh dần đều.`,
        `Gia tốc của tàu trong giai đoạn ${so(1)} là ${ms2(2)}.`,
        `Lúc ${m('t=18\\ \\mathrm s')}, tàu chuyển động nhanh dần.`,
        `Độ lớn gia tốc trong giai đoạn ${so(3)} lớn hơn trong giai đoạn ${so(1)}.`]), 5)}
${tl('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Đồ thị ${m('v')}–${m('t')} của một thang máy đi lên gồm ba giai đoạn như hình. Độ lớn gia tốc của thang máy trong giai đoạn ${V(1)} bằng bao nhiêu ${m('\\mathrm{m/s^2}')}?</div>${sm(H.thangMay(), 40)}</div>`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Quãng đường từ diện tích dưới đồ thị ${m('v')}–${m('t')} ★★</h3>${tag('8·2')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Vận tốc của một xe máy trên đường thẳng được ghi tại các mốc: ${u('t=0')}: ${u('v=0')}; ${u('t=8\\ \\mathrm s')}: ${u('v=12\\ \\mathrm{m/s}')}; ${u('t=20\\ \\mathrm s')}: ${u('v=12\\ \\mathrm{m/s}')}; ${u('t=30\\ \\mathrm s')}: ${u('v=0')}. Giữa hai mốc liên tiếp, vận tốc thay đổi đều theo thời gian. Quãng đường xe đi được trong ${sec(30)} là bao nhiêu mét?</div>${sm(H.luoiTrong(), 44)}</div>`, 4)}
${tl('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Đồ thị ${m('v')}–${m('t')} của một xe chạy thẳng, không đổi chiều như hình. Quãng đường xe đi được trong ${sec(15)} là bao nhiêu mét?</div>${sm(H.xeBon(), 40)}</div>`, lines(3) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Vật đổi hướng: độ biến thiên vận tốc và gia tốc ★★★</h3>${tag('9·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Một quả bóng tennis đang bay ngang với tốc độ ${ms(25)} theo hướng đông thì đập vuông góc vào tường và bật lại với tốc độ ${ms(15)} theo hướng tây. Thời gian va chạm giữa bóng và tường là ${sec('0{,}05')}. Chọn chiều dương hướng đông.</div>${sm(H.bongTuong(), 40)}</div>`
  + p2([`Độ biến thiên tốc độ của bóng là ${ms(-10)}.`,
        `Độ biến thiên vận tốc của bóng là ${ms(-10)}.`,
        `Gia tốc trung bình của bóng trong thời gian va chạm có độ lớn ${ms2(800)}.`,
        'Gia tốc trung bình của bóng hướng về phía đông.']), 6)}
${tl('Phần I', `Quả bóng rơi chạm sàn với vận tốc ${ms(6)} hướng xuống rồi nảy lên với vận tốc ${ms(4)} hướng lên. Thời gian bóng chạm sàn là ${sec('0{,}1')}. Gia tốc trung bình của bóng trong thời gian chạm sàn có độ lớn và hướng là`
  + p1([`${ms2(20)}, hướng xuống.`, `${ms2(20)}, hướng lên.`, `${ms2(100)}, hướng lên.`, `${ms2(100)}, hướng xuống.`]), wl('Lời giải ngắn:', 2) + chon())}
<h3><i>6</i>Bài tổng hợp: ô tô tăng tốc, chạy đều rồi hãm phanh</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–4', `Một ô tô chạy trên đường thẳng, không đổi chiều: từ trạng thái đứng yên, xe nhanh dần đều và sau ${sec(10)} đạt ${kmh(54)}; sau đó chạy đều ${sec(20)}; cuối cùng hãm phanh, chậm dần đều và dừng lại sau ${sec(6)}. Chọn chiều dương là chiều chuyển động.`
  + p2([`Gia tốc của ô tô trong ${sec(10)} đầu là ${ms2('5{,}4')}.`,
        `Khi hãm phanh, gia tốc của ô tô là ${ms2('-2{,}5')}.`,
        `Quãng đường ô tô đi được trong cả ${sec(36)} là ${u('420\\ \\mathrm m')}.`,
        `Tốc độ trung bình của ô tô trên cả quãng đường lớn hơn ${ms(12)}.`]), lines(5))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 0,5 &nbsp;|&nbsp; D2: B &nbsp;|&nbsp; D3: 1,5 &nbsp;|&nbsp; D4: 109 &nbsp;|&nbsp; D5: C &nbsp;|&nbsp; Tổng hợp: a) Sai · b) Đúng · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
