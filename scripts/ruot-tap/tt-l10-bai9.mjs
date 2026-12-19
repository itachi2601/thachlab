// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs, tt-l10-bai8.mjs) cho VL10 Bài 9 · Chuyển động thẳng biến đổi đều (lesson 54).
// Nội dung theo content/lesson-samples/l10-chuyen-dong-thang-bien-doi-deu/theory.src.html (bản khớp SGK KNTT 17/12: mở bài quãng phanh 36/72 km/h,
// II.1–II.5, thí nghiệm xe lăn qua cổng quang điện, bảng quãng phanh, ba bẫy, bài toán mẫu ô tô đuổi xe máy) + scripts/data/bai-tap-mau/54.json (6 dạng).
// Bài không có PhET → QR trỏ hai video thí nghiệm của bài (xe lăn qua cổng quang điện, hai xe cùng phanh).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026. Ví dụ Dạng 1, 3, 4 đổi số theo 54.json 19/12/2026 (khớp lời giải web chiếu):
// D1 tàu 20 m/s, 0,5 m/s², 30 s → s = 825 m (B); D3 54 km/h, vết 37,5 m → a = −3, t = 5 s, v(2 s) = 9, s(7 s) = 37,5 → Đ-S-Đ-S; D4 → a = 2, giây thứ 8: 18 m.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai9.mjs → out/ruot-tap-vl10-bai9-tomtat.pdf
import { hinhL10b9 as H } from './hinh-l10-bai9.mjs';

export const traTT = 'nhanh/chậm dần đều 1·1 · công thức v, đồ thị v–t 2·1 · thí nghiệm 2·2 · độ dịch chuyển 2·3 · phương trình chuyển động 3·1 · không có t 3·2 · bẫy 3·3 · bài toán mẫu 3·4 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1 · dạng 6 9·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  // Ví dụ: dòng lấp đáy trang tối đa +1 so với bài giải mẫu (câu Phần I k = 0: không thêm)
  const vd = (phan, de, k) => T.vd(phan, de, k).replace('class="mau gian"', `class="mau gian" data-gian="${k ? 1 : 0}"`);
  const nw = (s) => `<span class="nw">${s}</span>`;
  const sm = (fig, w = 36) => fig.replace('<figure class="fig"', `<figure class="fig" style="width:${w}mm;justify-self:end"`);
  const u = (s) => nw(m(s));
  const ms = (x) => u(`${x}\\ \\mathrm{m/s}`), kmh = (x) => u(`${x}\\ \\mathrm{km/h}`), sec = (x) => u(`${x}\\ \\mathrm s`), ms2 = (x) => u(`${x}\\ \\mathrm{m/s^2}`), mm = (x) => u(`${x}\\ \\mathrm m`);
  const ul = (s) => `<div class="tt-ly"><ul style="margin-top:0">${s}</ul></div>`;
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (Câu 1–6 + câu "Thay số ngay" mục II.5), đánh số lại theo thứ tự in, không in đáp án
  const ktn = ktnTu({
    1: { de: `Xem đường B ở hình ba xe A, B, C bên trên. Gia tốc của xe B là`, ops: [ms2(-1), ms2('+1'), ms2(7), ms2(-6)] },
    2: { de: `Ô tô đang chạy ${ms(10)} thì tăng tốc đều, sau ${sec(5)} đạt ${ms(20)}. Quãng đường đi được trong ${sec(5)} đó là`, ops: [mm(50), mm(100), mm(75), mm(25)] },
    3: { de: `Xe đang chạy ${kmh(36)} thì tăng tốc đều với ${u('a=0{,}5\\ \\mathrm{m/s^2}')} trên quãng đường thẳng dài ${mm(300)}. Cuối quãng đó, tốc độ của xe là`, ops: [ms('\\approx17{,}3'), ms(400), ms(20), ms('\\approx40')] },
    4: { de: `Một xe chạy theo chiều âm của trục ${m('Ox')} với ${u('v=-10\\ \\mathrm{m/s}')}, gia tốc ${u('a=-2\\ \\mathrm{m/s^2}')}. Xe đang`, ops: [`chậm dần đều, vì ${m('a<0')}.`, 'chậm dần đều, vì xe đi ngược chiều dương.', `chuyển động thẳng đều, vì ${m('a')} không đổi.`, `nhanh dần đều, vì ${m('a')} cùng dấu ${m('v')}.`] },
    5: { de: `Ô tô đang chạy ${ms(10)} thì phanh, chậm dần đều với gia tốc có độ lớn ${ms2(2)}. Quãng đường xe đi được trong ${sec(8)} kể từ lúc phanh là`, ops: [mm(16), mm(25), mm(80), mm(144)] },
    6: { de: `Ở hình ba xe A, B, C (mục Công thức vận tốc), hai đường A và B cắt nhau tại ${u('t=3\\ \\mathrm s')}. Nhận xét đúng là`, ops: ['lúc đó hai xe có cùng gia tốc.', 'lúc đó chắc chắn hai xe gặp nhau.', 'lúc đó hai xe có cùng vận tốc.', 'lúc đó xe B dừng lại rồi đổi chiều.'], doc: true },
    7: { de: 'Trong bài toán mẫu, trước khi ô tô đuổi kịp, khoảng cách giữa hai xe lớn nhất vào lúc nào?', ops: [`Lúc ${u('t=0')}, khi vừa đèn xanh.`, `Lúc ${u('t=10\\ \\mathrm s')}, ngay trước khi gặp.`, 'Khoảng cách tăng đều, không có lúc nào lớn nhất.', `Lúc ${u('t=5\\ \\mathrm s')}, khi hai xe cùng vận tốc.`], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán quãng phanh, gia tốc không đổi -->
<section class="page">
${head('BÀI 9 · CHUYỂN ĐỘNG THẲNG BIẾN ĐỔI ĐỀU', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nhận ra <b>nhanh dần đều</b>, <b>chậm dần đều</b> qua dấu của ${m('a')} và ${m('v')}</div>
<div style="margin:.3mm 0"><span class="ck"></span>Đọc <b>đồ thị ${m('v')}–${m('t')}</b>: độ dốc cho gia tốc, diện tích cho độ dịch chuyển</div>
<div style="margin:.3mm 0"><span class="ck"></span>Dùng đúng ba công thức: vận tốc, độ dịch chuyển, công thức <b>không có thời gian</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Giải bài <b>hai xe gặp nhau</b> và bài <b>phanh gấp</b></div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Xe máy chạy ${kmh(36)} trên đường khô, bóp phanh thì trượt thêm ${mm(10)} rồi dừng. Hôm sau, cũng xe đó, cũng đoạn đường đó, chạy ${kmh(72)} và phanh y như cũ (cùng gia tốc). Xe trượt bao xa thì dừng?</p>
<div class="opt"><span class="b">A</span><span>${mm(20)}, vì tốc độ gấp đôi thì quãng phanh gấp đôi</span></div>
<div class="opt"><span class="b">B</span><span>${mm(40)}, gấp bốn lần</span></div>
<div class="opt"><span class="b">C</span><span>${mm(10)}, vì phanh như cũ</span></div>
<div class="opt"><span class="b">D</span><span>${mm(30)}, vì xe nặng đà hơn một chút</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.phanh()}</div>
<h3><i>3</i>Gia tốc không đổi: nhanh dần đều, chậm dần đều</h3>${tag('1·1')}
<div class="chot"><b>Chuyển động thẳng biến đổi đều</b>: quỹ đạo thẳng, gia tốc <b>không đổi</b> (cả độ lớn lẫn hướng).</div>
<table class="gon"><tr><th>Nhanh dần đều</th><th>Chậm dần đều</th></tr>
<tr><td>${m('a')} cùng dấu ${m('v')}: ${m('a\\cdot v>0')}</td><td>${m('a')} ngược dấu ${m('v')}: ${m('a\\cdot v<0')}</td></tr></table>
<div class="fx"><div class="ten">Gia tốc</div>
<div class="fxl">${m('a=\\dfrac{\\Delta v}{\\Delta t}=\\dfrac{v-v_0}{t-t_0}')}</div>
<ul class="dn"><li><span class="ky">${m('a')}</span><span>gia tốc (m/s²)</span></li><li><span class="ky">${m('v_0,\\ v')}</span><span>vận tốc lúc ${m('t_0')}, lúc ${m('t')} (m/s)</span></li><li><span class="ky">${m('t_0,\\ t')}</span><span>thời điểm đầu, thời điểm sau (s)</span></li></ul></div>
${ul(`<li><b>Ví dụ:</b> xe đạp tới chân dốc với ${ms(6)} rồi ngừng đạp, xe trôi lên dốc, mỗi giây chậm đi ${ms('0{,}5')}. Chọn chiều dương theo chiều xe chạy: ${m('v>0')}, ${u('a=-0{,}5\\ \\mathrm{m/s^2}')}, ngược dấu nên chậm dần đều.</li>`)}
${foot(1)}</section>

<!-- TRANG 2: công thức vận tốc, đồ thị v–t, thí nghiệm máng nghiêng, độ dịch chuyển -->
<section class="page">
${head('CÔNG THỨC VẬN TỐC · ĐỒ THỊ v–t · ĐỘ DỊCH CHUYỂN')}
<h3><i>1</i>Công thức vận tốc và đồ thị ${m('v')}–${m('t')}</h3>${tag('2·1')}
<div class="fx"><div class="ten">Vận tốc theo thời gian (chọn ${m('t_0=0')})</div>
<div class="fxl">${m('\\begin{aligned}v&=v_0+at\\\\ v&=at\\ \\ (v_0=0)\\end{aligned}')}</div>
<ul class="dn"><li><span class="ky">${m('t')}</span><span>thời gian kể từ gốc thời gian (s)</span></li><li><span class="ky">${m('v=at')}</span><span>khi bắt đầu từ nghỉ</span></li></ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>Đồ thị ${m('v')} theo ${m('t')} là <b>đoạn thẳng</b>, cắt trục ${m('v')} tại ${m('v_0')}.</li>
<li><b>Độ dốc</b> ${m('=\\dfrac{\\Delta v}{\\Delta t}=a')}: dốc lên thì ${m('a>0')}, dốc xuống thì ${m('a<0')}, nằm ngang thì ${m('a=0')}.</li>
<li>Xe đạp lên dốc ở mục trước: sau ${sec(4)}, ${u('v=6+(-0{,}5)\\cdot4=4\\ \\mathrm{m/s}')}.</li>
</ul></div>${H.vt3()}</div>
${ktn([1])}
<h3><i>2</i>Thí nghiệm: đo vận tốc xe lăn trên máng nghiêng</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> thả xe lăn từ nghỉ trên máng nghiêng; cổng quang điện đặt lần lượt cách chỗ thả 10, 20, 40, 60 cm.</li>
<li><b>Đo:</b> đồng hồ hiện số (chia ${sec('0{,}001')}) đo ${m('t')} từ lúc thả và thời gian chắn sáng ${m('\\tau')} của tấm chắn rộng ${u('b=2{,}00\\ \\mathrm{cm}')}; tính ${m('v=b/\\tau')}.</li>
</ul></div>${H.mang()}</div>
<table class="gon"><tr><th>${m('t')} (s)</th><td>0,635</td><td>0,892</td><td>1,262</td><td>1,551</td></tr>
<tr><th>${m('v')} (m/s)</th><td>0,31</td><td>0,44</td><td>0,63</td><td>0,77</td></tr>
<tr><th>${m('v/t')} (m/s²)</th><td>0,49</td><td>0,49</td><td>0,50</td><td>0,50</td></tr></table>
${ul('<li><b>Rút ra:</b> các giá trị <i>v/t</i> gần bằng nhau, đồ thị <i>v</i>–<i>t</i> là đường thẳng qua gốc: xe chuyển động <b>nhanh dần đều</b> từ nghỉ, <i>v</i> = <i>at</i> với <i>a</i> ≈ 0,5 m/s² (số minh hoạ).</li>')}
${ul(`<li>Xe càng nhanh, ${m('\\tau')} càng ngắn nên sai số tương đối của ${m('v')} càng lớn: hàng cuối (${u('\\tau\\approx0{,}026\\ \\mathrm s')}) kém tin cậy nhất.</li>`)}
<h3><i>3</i>Độ dịch chuyển: diện tích dưới đồ thị</h3>${tag('2·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Độ dịch chuyển</b> = diện tích giữa đồ thị ${m('v')}–${m('t')} và trục ${m('t')}.</li>
<li>Hình thang hai đáy ${m('v_0')}, ${m('v')}, chiều cao ${m('t')}: ${m('d=\\dfrac{v_0+v}{2}\\,t')}, tức vận tốc trung bình × thời gian.</li>
<li>Không đổi chiều chuyển động: quãng đường ${m('s=|d|')}.</li>
</ul></div>${H.thang()}</div>
<div class="fx"><div class="ten">Độ dịch chuyển</div>
<div class="fxl">${m('d=v_0t+\\tfrac12at^2')}</div>
<ul class="dn"><li><span class="ky">${m('d')}</span><span>độ dịch chuyển (m)</span></li></ul></div>
${ktn([2])}
${foot(2)}</section>

<!-- TRANG 3: phương trình chuyển động, công thức không có t, bẫy, bài toán mẫu -->
<section class="page">
${head('PHƯƠNG TRÌNH CHUYỂN ĐỘNG · KHÔNG CÓ t · BẪY')}
<h3><i>1</i>Phương trình chuyển động (mở rộng)</h3>${tag('3·1')}
<div class="fx"><div class="ten">Phương trình chuyển động</div>
<div class="fxl">${m('x=x_0+v_0t+\\tfrac12at^2')}</div>
<ul class="dn"><li><span class="ky">${m('x')}</span><span>toạ độ lúc ${m('t')} (m)</span></li><li><span class="ky">${m('x_0')}</span><span>toạ độ lúc ${m('t=0')} (m)</span></li></ul></div>
${ul(`<li>Trước khi viết, chọn đủ ba thứ: <b>gốc toạ độ</b>, <b>chiều dương</b>, <b>gốc thời gian</b>. Dấu của ${m('x_0')}, ${m('v_0')}, ${m('a')} đọc theo chiều dương đó.</li>`)}
${ul(`<li>Xe ở hình diện tích (${u('v_0=2\\ \\mathrm{m/s}')}, ${u('a=1\\ \\mathrm{m/s^2}')}) xuất phát ở ${u('x_0=5\\ \\mathrm m')}: lúc ${u('t=4\\ \\mathrm s')}, ${u('x=5+2\\cdot4+\\tfrac12\\cdot1\\cdot4^2=21\\ \\mathrm m')}.</li>`)}
<h3><i>2</i>Công thức không có thời gian</h3>${tag('3·2')}
<div class="fx"><div class="ten">Không có thời gian</div>
<div class="fxl">${m('\\begin{aligned}v^2-v_0^2&=2ad\\\\ d&=\\dfrac{v_0^2}{2|a|}\\ \\ (v=0)\\end{aligned}')}</div>
<ul class="dn"><li><span class="ky">${m('v_0,\\ v')}</span><span>vận tốc đầu, vận tốc cuối (m/s)</span></li><li><span class="ky">${m('d=\\frac{v_0^2}{2|a|}')}</span><span>quãng đường phanh tới dừng</span></li></ul></div>
${ul(`<li>Khử ${m('t')} giữa ${m('v=v_0+at')} và ${m('d=\\frac{v_0+v}{2}t')}. Dùng khi đề <b>không cho và không hỏi</b> thời gian.</li>`)}
<table class="gon"><tr><th>Tốc độ lúc phanh</th><td>${kmh(36)}</td><td>${kmh(54)}</td><td>${kmh(72)}</td><td>${kmh(90)}</td></tr>
<tr><th>Quãng phanh (${ms2(5)})</th><td>10 m</td><td>22,5 m</td><td>40 m</td><td>62,5 m</td></tr></table>
${ul(`<li>Quãng phanh tỉ lệ với ${m('v_0^2')}: tốc độ gấp đôi thì quãng phanh gấp bốn (số minh hoạ, chưa tính lúc phản xạ).</li>`)}
${ktn([3])}
<h3><i>3</i>Ba cái bẫy hay sập</h3>${tag('3·3')}
<div class="fig-side" style="grid-template-columns:1fr 44mm"><div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“${m('a')} âm là chậm dần.”</b> Dấu của ${m('a')} chỉ cho biết ${m('\\vec a')} cùng hay ngược chiều dương. Nhanh hay chậm dần xét dấu của tích ${m('a\\cdot v')}.</span></div>
<div class="trap"><span><b>Thay ${m('t')} quá lúc xe đã dừng.</b> ${m('d=v_0t+\\tfrac12at^2')} chỉ đúng khi gia tốc giữ nguyên suốt ${m('t')}. Bài phanh: tính lúc dừng ${m('t_d')} trước.</span></div>
<div class="trap"><span><b>“Hai đường ${m('v')}–${m('t')} cắt nhau là hai xe gặp nhau.”</b> Đồ thị ${m('v')}–${m('t')} cho vận tốc, không cho vị trí. Cắt nhau là cùng ${m('v')}.</span></div></div>${H.bayDung()}</div>
${ktn([4, 5, 6])}
<h3><i>4</i>Bài toán mẫu: ô tô đuổi xe máy (mở rộng)</h3>${tag('3·4')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin-top:0">Ô tô dừng ở vạch đèn đỏ. Đèn xanh, ô tô khởi hành nhanh dần đều với ${ms2(2)}. Đúng lúc đó, xe máy chạy thẳng đều ${ms(10)} đi qua vạch dừng, cùng chiều. Sau bao lâu ô tô đuổi kịp, ở đâu, lúc đó ô tô có vận tốc bao nhiêu?</p>
<ul style="margin-top:0"><li>Gốc toạ độ ở vạch dừng, chiều dương theo chiều chuyển động, gốc thời gian lúc đèn xanh.</li></ul>
</div>${H.haiXe()}</div>
${ul(`<li>${m('x_1=\\tfrac12\\cdot2\\,t^2=t^2')}; ${m('x_2=10t')}. Gặp nhau: ${m('t^2=10t')} nên ${u('t=10\\ \\mathrm s')} (loại ${m('t=0')}).</li>`)}
${ul(`<li>Chỗ gặp ${u('x=100\\ \\mathrm m')}; ${u('v_1=2\\cdot10=20\\ \\mathrm{m/s}')}.</li>`)}
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Chuyển động thẳng biến đổi đều là gì? Nhận ra nhanh dần, chậm dần bằng cách nào?', 3)}
${cot(`<b>2.</b> Công thức vận tốc? Khi nào chỉ còn ${m('v=at')}?`, 2)}
${cot(`<b>3.</b> Đồ thị ${m('v')}–${m('t')} có dạng gì? Đọc ${m('a')} và ${m('d')} từ đâu?`, 3)}
${cot(`<b>4.</b> Công thức độ dịch chuyển và phương trình chuyển động? Khi nào ${m('s=d')}?`, 4)}
${cot('<b>5.</b> Công thức không chứa thời gian? Vì sao quãng phanh tăng nhanh theo tốc độ?', 3)}
${cot('<b>6.</b> Bài hai xe gặp nhau: lập phương trình thế nào, gặp nhau khi nào?', 3)}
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
    ['★', `Xe khởi hành từ nghỉ với ${u('a=2\\ \\mathrm{m/s^2}')}. Sau ${sec(5)}, vận tốc và quãng đường của xe là bao nhiêu?`, 2],
    ['★★', `(Mở rộng) Vật nhanh dần đều từ nghỉ, đi được ${mm(5)} trong <b>giây thứ ba</b>. Tìm ${m('a')}.`, 3],
    ['★★★', `Ô tô chạy ${ms(15)}; người lái mất ${sec('0{,}8')} mới đạp phanh, rồi xe chậm dần đều với gia tốc độ lớn ${ms2(6)}. Tính tổng quãng đường từ lúc thấy vật cản tới lúc dừng.`, 5],
  ])}</div>${H.phanXa('Đồ thị v–t của ô tô ở câu ★★★.')}</div>
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-ctbdd-01-20261127.mp4', 'Xe lăn qua cổng quang điện', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-ctbdd-02-20261202.mp4', 'Hai xe cùng phanh ở vạch đỏ', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Tăng tốc đều: vận tốc và quãng đường ★</h3>${tag('7·1')}
${vd('Phần I', `Một đoàn tàu đang chạy thẳng với vận tốc ${ms(20)} thì tăng tốc đều với gia tốc ${ms2('0{,}5')} trong ${sec(30)}. Quãng đường tàu đi được trong ${sec(30)} đó là`
  + p1([mm(600), mm(825), mm(225), mm(1050)]), 0)}
${tl('Phần III', `Đoàn tàu đang chạy thẳng với vận tốc ${kmh(36)} thì tăng tốc đều với gia tốc ${ms2('0{,}2')}. Quãng đường tàu đi được trong ${sec(20)} kể từ lúc tăng tốc là bao nhiêu mét?`, lines(3) + p3())}
<h3><i>2</i>Dạng 2 · Đọc đồ thị ${m('v')}–${m('t')}: gia tốc và quãng đường ★</h3>${tag('7·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Một xe chuyển động thẳng theo một chiều, đồ thị vận tốc – thời gian gồm ba đoạn thẳng như hình. Chọn chiều dương là chiều chuyển động.</div>${sm(H.d2(), 44)}</div>`
  + p2([`Trong ${sec(6)} đầu, gia tốc của xe là ${ms2(2)}.`,
        `Từ ${u('t=6\\ \\mathrm s')} đến ${u('t=10\\ \\mathrm s')}, xe đứng yên.`,
        `Trong giai đoạn cuối, gia tốc của xe có độ lớn ${ms2(4)}.`,
        `Quãng đường xe đi được trong ${sec(14)} là ${mm(176)}.`]), 6)}
${tl('Phần III', `Một xe chạy thẳng theo một chiều: lúc ${u('t=0')} có vận tốc ${ms(10)}, giảm đều đến ${ms(4)} lúc ${u('t=3\\ \\mathrm s')}, rồi tăng đều đến ${ms(12)} lúc ${u('t=7\\ \\mathrm s')}. Quãng đường xe đi được trong ${sec(7)} là bao nhiêu mét?`, lines(4) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Phanh tới dừng: gia tốc, thời gian, quãng đường ★★</h3>${tag('8·1')}
${vd('Phần II', `Một xe máy đang chạy thẳng với vận tốc ${kmh(54)} thì phanh gấp, chuyển động chậm dần đều và dừng lại sau khi để lại vết phanh dài ${mm('37{,}5')}. Chọn chiều dương là chiều chuyển động.`
  + p2([`Gia tốc của xe là ${ms2(-3)}.`,
        `Thời gian từ lúc phanh đến lúc dừng là ${sec('2{,}5')}.`,
        `Sau ${sec(2)} kể từ lúc phanh, vận tốc của xe là ${ms(9)}.`,
        `Quãng đường xe đi được trong ${sec(7)} kể từ lúc phanh là ${mm('31{,}5')}.`]), 6)}
${tl('Phần I', `Ô tô đang chạy thẳng với vận tốc ${kmh(72)} thì phanh, chuyển động chậm dần đều với gia tốc có độ lớn ${ms2(4)}. Quãng đường ô tô đi được trong ${sec(6)} kể từ lúc phanh là`
  + p1([mm(48), mm(50), mm(120), mm(192)]), wl('Lời giải ngắn:', 2) + chon())}
<h3><i>4</i>Dạng 4 · Quãng đường trong giây thứ ${m('n')} ★★</h3>${tag('8·2')}
${vd('Phần III', `Một vật chuyển động thẳng nhanh dần đều với vận tốc ban đầu ${ms(3)}. Trong giây thứ 5 (kể từ lúc bắt đầu chuyển động), vật đi được ${mm(12)}. Quãng đường vật đi được trong giây thứ 8 là bao nhiêu mét?`, 5)}
${tl('Phần III', `Một vật chuyển động thẳng nhanh dần đều từ trạng thái nghỉ. Trong giây thứ 4, vật đi được ${mm(5)}. Quãng đường vật đi được trong ${sec(5)} đầu là bao nhiêu mét (làm tròn kết quả đến chữ số hàng phần mười)?`, lines(4) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Chuyển động hai giai đoạn: dốc rồi mặt ngang ★★★</h3>${tag('9·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Quả cầu bắt đầu lăn từ nghỉ ở đỉnh A của dốc dài ${mm(64)}, đến chân dốc B sau ${sec(8)}, rồi lăn tiếp trên mặt ngang thêm ${mm(32)} từ B đến C thì dừng. Coi mỗi giai đoạn là chuyển động thẳng biến đổi đều; quả cầu không đổi chiều.</div>${sm(H.d5(), 44)}</div>`
  + p2([`Gia tốc của quả cầu trên dốc là ${ms2(2)}.`,
        `Vận tốc của quả cầu ở chân dốc B là ${ms(8)}.`,
        `Trên mặt ngang, gia tốc của quả cầu có độ lớn ${ms2(4)}.`,
        `Tốc độ trung bình của quả cầu trên cả hành trình AC là ${ms(8)}.`]), 6)}
${tl('Phần III', `Một xe khởi hành từ nghỉ, chuyển động thẳng nhanh dần đều, sau ${sec(20)} đạt ${ms(10)}; sau đó phanh, chuyển động chậm dần đều thêm ${mm(25)} thì dừng. Tốc độ trung bình của xe trên cả hành trình là bao nhiêu ${m('\\mathrm{m/s}')}?`, lines(4) + p3())}
<h3><i>6</i>Dạng 6 · Hai xe ngược chiều: lúc và nơi gặp nhau ★★★</h3>${tag('9·2')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Ô tô qua chân dốc với vận tốc ${ms(20)}, lên dốc chậm dần đều với gia tốc có độ lớn ${ms2('0{,}4')}. Cùng lúc, xe đạp ở đỉnh dốc có vận tốc ${ms(2)}, xuống dốc nhanh dần đều với gia tốc có độ lớn ${ms2('0{,}2')}. Dốc dài ${mm(570)}. Chỗ hai xe gặp nhau cách chân dốc bao nhiêu mét?</div>${sm(H.d6(), 44)}</div>`, 6)}
${tl('Phần I', `Hai xe ở A và B cách nhau ${mm(200)}, cùng lúc chạy về phía nhau trên đường thẳng: xe từ A khởi hành từ nghỉ, nhanh dần đều với gia tốc ${ms2(2)}; xe từ B chạy thẳng đều với vận tốc ${ms(10)}. Hai xe gặp nhau sau`
  + p1([sec(5), sec(10), sec('14{,}1'), sec(20)]), wl('Lời giải ngắn:', 3) + chon())}
<h3><i>7</i>Bài tổng hợp: ô tô tăng tốc, chạy đều rồi phanh</h3>${tag('9·3')}
${tl('Phần II · gộp dạng 1, 3, 4', `Một ô tô đang chạy thẳng với vận tốc ${kmh(36)} thì tăng tốc đều, sau ${sec(10)} đạt ${kmh(72)}; sau đó chạy đều trong ${sec(5)}; cuối cùng phanh, chuyển động chậm dần đều, đi thêm ${mm(40)} thì dừng. Chọn chiều dương là chiều chuyển động.`
  + p2([`Quãng đường ô tô đi được trong ${sec(10)} đầu là ${mm(100)}.`,
        `Khi phanh, gia tốc của ô tô là ${ms2(-5)}.`,
        `Trong giây thứ 2 kể từ lúc phanh, ô tô đi được ${mm('12{,}5')}.`,
        `Từ lúc phanh đến lúc dừng mất ${sec(8)}.`]), lines(5))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 240 &nbsp;|&nbsp; D2: 53 &nbsp;|&nbsp; D3: B &nbsp;|&nbsp; D4: 17,9 &nbsp;|&nbsp; D5: 5 &nbsp;|&nbsp; D6: B &nbsp;|&nbsp; Tổng hợp: a) Sai · b) Đúng · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
