// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs, tt-l10-bai32.mjs) cho VL10 Bài 5 · Tốc độ và vận tốc (lesson 50).
// Nội dung theo content/lesson-samples/l10-toc-do-van-toc/theory.src.html (bản khớp SGK KNTT 17/12: mở bài đạp xe quanh hồ 1 200 m / 300 s,
// thay đường đua trượt băng của ruột tập cũ) + scripts/data/bai-tap-mau/50.json (6 dạng).
// Bài không có PhET → QR trỏ hai video thí nghiệm của bài (xe chạy nửa vòng tròn, bút vẽ trên giấy bị kéo).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai5.mjs → out/ruot-tap-vl10-bai5-tomtat.pdf
import { hinhL10b5 as H } from './hinh-l10-bai5.mjs';

export const traTT = 'tốc độ TB 1·1 · đo tốc độ 1·2 · tức thời 2·1 · vận tốc 2·2 · cộng vận tốc 3·1 · bẫy 3·2 · bài mẫu 3·3 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1 · dạng 6 9·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const sm = (fig, w = 36) => fig.replace('<figure class="fig"', `<figure class="fig" style="width:${w}mm;justify-self:end"`);
  const vtb = m('v_{\\mathrm{tb}}'), vvtb = m('\\vec v_{\\mathrm{tb}}'), vd_ = m('\\vec d');
  const vv = (s) => m(`\\vec v_{${s}}`);
  const v = (s) => m(`v_{${s}}`);
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (câu "Thay số ngay" + Câu 1–6), không in đáp án
  const ktn = ktnTu({
    1: { de: `Một xe máy đi được ${nw('18 km')} trong ${nw('30 phút')}. Tốc độ trung bình của xe là`, ops: [m('10\\ \\mathrm{m/s}'), m('0{,}6\\ \\mathrm{m/s}'), m('36\\ \\mathrm{m/s}'), m('\\approx130\\ \\mathrm{m/s}')] },
    2: { de: `Xe máy đi từ nhà tới trường ${nw('6 km')} hết ${nw('15 phút')}. Lúc qua cổng trường, tốc kế chỉ ${nw('20 km/h')}. Phát biểu đúng là`, ops: [`Tốc độ trung bình cả đường là ${nw('20 km/h')}, như tốc kế.`, `Suốt đường, tốc kế luôn chỉ đúng ${nw('24 km/h')}.`, 'Xe chuyển động đều, vì tốc kế lúc nào cũng có số.', `Tốc độ trung bình ${nw('24 km/h')}; ở cổng tốc độ tức thời ${nw('20 km/h')}.`], doc: true },
    3: { de: `Xe ở hình trên đang đi qua điểm ${m('M')} trên cung tròn. Vectơ vận tốc tức thời tại ${m('M')} có hướng`, ops: [`tiếp tuyến tại ${m('M')}, theo chiều xe chạy.`, `từ ${m('M')} hướng vào tâm ${m('O')}.`, `từ ${m('A')} sang ${m('B')}, như độ dịch chuyển.`, `từ tâm ${m('O')} hướng ra ${m('M')}.`], doc: true },
    4: { de: `Với ví dụ người đi trên toa tàu ở trên (${nw('1 m/s')} so với toa, tàu ${nw('10 m/s')} so với đường ray), vận tốc kéo theo là`, ops: [`${nw('1 m/s')}: người so với toa.`, `${nw('11 m/s')}: người so với đường ray.`, `${nw('10 m/s')}: tàu so với đường ray.`, `${nw('9 m/s')}: hiệu hai vận tốc.`], doc: true },
    5: { de: `Một bạn chạy đúng 2 vòng sân ${nw('400 m')} hết ${nw('160 s')}, về đúng chỗ xuất phát. Kết luận đúng là`, ops: [`tốc độ trung bình ${nw('5 m/s')}; vận tốc trung bình bằng 0.`, `tốc độ trung bình bằng 0; vận tốc trung bình ${nw('5 m/s')}.`, `cả hai đều bằng ${nw('5 m/s')}.`, `cả hai đều bằng ${nw('2,5 m/s')}.`], doc: true },
    6: { de: `Xe đi nửa đầu quãng đường với ${nw('40 km/h')}, nửa sau với ${nw('60 km/h')}. Tốc độ trung bình cả quãng là`, ops: [m('50\\ \\mathrm{km/h}'), m('48\\ \\mathrm{km/h}'), m('100\\ \\mathrm{km/h}'), m('52\\ \\mathrm{km/h}')] },
    7: { de: `Một người bơi ngược dòng với ${nw('1,5 m/s')} so với nước; nước chảy ${nw('2 m/s')} so với bờ. So với bờ, người đó`, ops: [`tiến lên ngược dòng với ${nw('3,5 m/s')}.`, `tiến lên ngược dòng với ${nw('0,5 m/s')}.`, 'đứng yên, vì đang bơi hết sức.', `bị trôi theo chiều dòng nước với ${nw('0,5 m/s')}.`], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, tốc độ trung bình, thí nghiệm đi bộ -->
<section class="page">
${head('BÀI 5 · TỐC ĐỘ VÀ VẬN TỐC', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Tính được <b>tốc độ trung bình</b>; đổi km/h ↔ m/s</div>
<div style="margin:.3mm 0"><span class="ck"></span>Phân biệt <b>tốc độ</b> với <b>vận tốc</b>; tốc độ trung bình với tốc độ tức thời</div>
<div style="margin:.3mm 0"><span class="ck"></span>Dùng <b>công thức cộng vận tốc</b> cho ba trường hợp: cùng chiều, ngược chiều, vuông góc</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Đường đạp xe quanh hồ công viên dài ${nw('1 200 m')} một vòng. Một người xuất phát ở cổng, đạp đúng một vòng hết ${nw('300 s')} rồi dừng lại đúng ở cổng cũ. Ứng dụng điện thoại báo tốc độ trung bình ${nw('4 m/s')}. <b>Vận tốc trung bình</b> sau cả vòng là bao nhiêu?</p>
<div class="opt"><span class="b">A</span><span>${nw('4 m/s')}, vì lấy ${nw('1 200 m')} chia ${nw('300 s')}</span></div>
<div class="opt"><span class="b">B</span><span>Bằng 0</span></div>
<div class="opt"><span class="b">C</span><span>${nw('2 m/s')}, trung bình của 0 (lúc đứng ở cổng) và ${nw('4 m/s')}</span></div>
<div class="opt"><span class="b">D</span><span>Không tính được, vì đường đi cong</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.hoXe()}</div>
<h3><i>3</i>Tốc độ trung bình</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>So nhanh chậm: cùng thời gian, vật đi xa hơn thì nhanh hơn. <b>Tốc độ trung bình</b> là quãng đường đi được trong một đơn vị thời gian.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Tốc độ là đại lượng <b>vô hướng</b>: chỉ có độ lớn, cho biết vật chuyển động nhanh hay chậm.</li>
</ul></div>
<div class="fx"><div class="ten">Tốc độ trung bình</div>
<div class="fxl">${m('v_{\\mathrm{tb}}=\\dfrac{s}{t}=\\dfrac{\\Delta s}{\\Delta t}')}</div>
<ul class="dn"><li><span class="ky">${vtb}</span><span>tốc độ trung bình (m/s)</span></li><li><span class="ky">${m('s')}</span><span>quãng đường đi được (m)</span></li><li><span class="ky">${m('t')}</span><span>thời gian đi hết quãng đường ${m('s')} (s)</span></li></ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Đơn vị SI: m/s; hay dùng km/h. ${nw(m('1\\ \\mathrm{km/h}=\\dfrac{1000\\ \\mathrm m}{3600\\ \\mathrm s}'))} nên <b>km/h → m/s: chia 3,6</b>; <b>m/s → km/h: nhân 3,6</b>.</li>
</ul></div>
<div class="vd"><b>Ví dụ:</b> vòng quanh hồ ở trên: ${m('v_{\\mathrm{tb}}=1200:300=4\\ \\mathrm{m/s}')}, tức ${m('4\\cdot3{,}6=14{,}4\\ \\mathrm{km/h}')}.</div>
${ktn([1])}
<h3><i>4</i>Thí nghiệm: đo tốc độ đi bộ</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> hai vạch cách nhau ${nw(m('s=10{,}0\\ \\mathrm m'))}; một bạn đi đều qua hai vạch, bạn khác bấm đồng hồ lúc chân chạm mỗi vạch; đo 5 lần.</li>
</ul></div>${H.diBo('')}</div>
<table class="gon"><tr><th>Lần</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>TB</th></tr>
<tr><td>${m('t')} (s)</td><td>7,9</td><td>8,3</td><td>8,1</td><td>7,7</td><td>8,0</td><td>8,0</td></tr></table>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Rút ra:</b> ${m('v_{\\mathrm{tb}}=10{,}0:8{,}0=1{,}25\\ \\mathrm{m/s}')}. Lần 2 và lần 4 lệch ${nw('0,3 s')} (khoảng 4 %) do phản xạ tay khi bấm đồng hồ. Giảm sai số: đo nhiều lần lấy trung bình, đo đoạn dài hơn hoặc dùng cổng quang điện (Bài 6).</li>
</ul></div>
${foot(1)}</section>

<!-- TRANG 2: tốc độ tức thời, vận tốc -->
<section class="page">
${head('TỐC ĐỘ TỨC THỜI · VẬN TỐC')}
<h3><i>1</i>Tốc độ tức thời</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 34mm"><div><ul style="margin-top:0">
<li><b>Tốc độ tức thời</b>: tốc độ tại một thời điểm, tức tốc độ trung bình trong khoảng thời gian rất nhỏ.</li>
<li>Số trên tốc kế xe máy, ô tô là tốc độ tức thời.</li>
<li>Tốc độ tức thời không đổi ⇒ <b>chuyển động đều</b>.</li>
</ul></div>${H.tocKe('')}</div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Đời sống:</b> trên cao tốc, hai camera cách nhau một đoạn ghi thời điểm xe đi qua; quãng đường chia thời gian ra tốc độ trung bình, dù lúc qua camera xe có giảm tốc.</li>
</ul></div>
${ktn([2])}
<h3><i>2</i>Vận tốc</h3>${tag('2·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Quãng đường ${m('s')}: độ dài đường đi thật. Độ dịch chuyển ${vd_}: mũi tên nối thẳng điểm đầu → điểm cuối.</li>
</ul></div>
<div class="fx"><div class="ten">Vận tốc trung bình</div>
<div class="fxl">${m('\\vec v_{\\mathrm{tb}}=\\dfrac{\\vec d}{t}=\\dfrac{\\Delta\\vec d}{\\Delta t}')}</div>
<ul class="dn"><li><span class="ky">${vvtb}</span><span>vận tốc trung bình, một vectơ (m/s)</span></li><li><span class="ky">${vd_}</span><span>độ dịch chuyển (m)</span></li><li><span class="ky">${m('t')}</span><span>thời gian dịch chuyển (s)</span></li></ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Vectơ ${vvtb}: <b>gốc</b> ở vị trí đầu của vật · <b>hướng</b> theo độ dịch chuyển · <b>độ dài</b> tỉ lệ độ lớn.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Vận tốc tức thời</b>: vận tốc tại một thời điểm, hướng theo chiều đang đi (đường cong: theo tiếp tuyến); độ lớn bằng tốc độ tức thời.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Đi thẳng, không đổi chiều: ${m('d=s')}, nên độ lớn vận tốc trung bình bằng tốc độ trung bình.</li>
</ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li><b>Ví dụ:</b> xe đồ chơi chạy nửa vòng tròn ${nw(m('R=20\\ \\mathrm{cm}'))} từ ${m('A')} tới ${m('B')} hết ${nw('4 s')}.</li>
<li>${m('s=\\pi R\\approx62{,}8\\ \\mathrm{cm}')}; ${m('d=AB=2R=40\\ \\mathrm{cm}')}.</li>
<li>Tốc độ trung bình ${m('\\approx62{,}8:4\\approx15{,}7\\ \\mathrm{cm/s}')}; vận tốc trung bình ${m('40:4=10\\ \\mathrm{cm/s}')}, hướng ${m('A\\to B')}.</li>
</ul></div>${H.nuaVong()}</div>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: tính tương đối, cộng vận tốc, bẫy, bài toán mẫu -->
<section class="page">
${head('CỘNG VẬN TỐC · BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Tính tương đối và công thức cộng vận tốc</h3>${tag('3·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Vật đứng yên so với hệ quy chiếu này vẫn có thể chuyển động so với hệ khác: vận tốc có <b>tính tương đối</b>.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Đánh số: (1) vật đang xét · (2) hệ chuyển động · (3) hệ đứng yên.</li>
</ul></div>
<div class="fx"><div class="ten">Công thức cộng vận tốc</div>
<div class="fxl">${m('\\vec v_{13}=\\vec v_{12}+\\vec v_{23}')}</div>
<ul class="dn"><li><span class="ky">${vv('13')}</span><span>vận tốc tuyệt đối: vật so với hệ đứng yên</span></li><li><span class="ky">${vv('12')}</span><span>vận tốc tương đối: vật so với hệ chuyển động</span></li><li><span class="ky">${vv('23')}</span><span>vận tốc kéo theo: hệ chuyển động so với hệ đứng yên</span></li></ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Mẹo “khử số 2”: nối ${m('1\\to2')} với ${m('2\\to3')} thì được ${m('1\\to3')}.</li>
</ul></div>
<div class="fig-side" style="grid-template-columns:1fr 40mm"><table class="gon"><tr><th>${vv('12')} và ${vv('23')}</th><th>Độ lớn ${v('13')}</th></tr>
<tr><td>Cùng chiều</td><td>${m('v_{12}+v_{23}')}</td></tr>
<tr><td>Ngược chiều</td><td>${m('\\lvert v_{12}-v_{23}\\rvert')}, chiều theo vận tốc lớn hơn</td></tr>
<tr><td>Vuông góc</td><td>${m('\\sqrt{v_{12}^2+v_{23}^2}')}</td></tr></table>${H.baTH('')}</div>
<div class="vd"><b>Ví dụ:</b> người đi về phía đầu tàu ${nw('1 m/s')} so với toa (1 → 2); tàu chạy ${nw('10 m/s')} so với đường ray (2 → 3). Cùng chiều nên ${m('v_{13}=1+10=11\\ \\mathrm{m/s}')}.</div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Đời sống:</b> đi cùng chiều thang cuốn thì tốc độ so với sàn là tổng hai tốc độ, đi ngược chiều là hiệu.</li>
</ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li><b>Thí nghiệm giấy bị kéo:</b> A kéo đều dải giấy dọc mép bàn; B đưa bút dạ đều theo thước vuông góc mép bàn.</li>
<li>So với bàn, ngòi bút đi thẳng dọc thước; vệt mực trên giấy là đường xiên. Bút (1), giấy (2), bàn (3): vệt trên giấy ứng với ${vv('12')}, đường dọc thước ứng với ${vv('13')}.</li>
</ul></div>${H.giayKeo('')}</div>
${ktn([4])}
<h3><i>2</i>Ba cái bẫy hay sập</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Tốc độ trung bình = độ lớn vận tốc trung bình.”</b> Chỉ đúng khi đi thẳng, không quay đầu; đi vòng hay quay lại thì ${m('d\\lt s')}, có khi ${m('d=0')}.</span></div>
<div class="trap"><span><b>“Tốc độ trung bình = trung bình cộng các tốc độ.”</b> Phải lấy tổng quãng đường chia tổng thời gian; ${m('\\tfrac{v_1+v_2}{2}')} chỉ đúng khi hai đoạn đi <b>cùng thời gian</b>.</span></div>
<div class="trap"><span><b>“Cộng vận tốc như cộng hai con số.”</b> Đây là cộng vectơ: vẽ vectơ trước; ngược chiều thì trừ, vuông góc dùng Pythagore.</span></div></div>
${ktn([5, 6, 7])}
<h3><i>3</i>Bài toán mẫu: ca nô qua sông</h3>${tag('3·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin-top:0">Ca nô chạy ${nw('4 m/s')} so với nước, mũi luôn vuông góc với bờ. Sông rộng ${nw('120 m')}, nước chảy đều ${nw('3 m/s')} so với bờ. Tính: a) độ lớn vận tốc của ca nô so với bờ; b) thời gian sang sông; c) khoảng cách ${m('BC')} từ điểm cập bến ${m('C')} tới điểm ${m('B')} đối diện chỗ xuất phát ${m('A')}.</p>
</div>${H.caNo()}</div>
<div class="tt-ly"><ul style="margin-top:0">
<li>(1) ca nô, (2) nước, (3) bờ: ${m('v_{12}=4\\ \\mathrm{m/s}')}, ${m('v_{23}=3\\ \\mathrm{m/s}')}, ${vv('12')} ⊥ ${vv('23')}.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>a) ${m('v_{13}=\\sqrt{4^2+3^2}=5\\ \\mathrm{m/s}')}.</li>
<li>b) Chỉ ${vv('12')} đưa ca nô sang bờ bên kia: ${m('t=120:4=30\\ \\mathrm s')} (chia ${v('12')}, không chia ${v('13')}).</li>
<li>c) ${m('BC=v_{23}\\,t=3\\cdot30=90\\ \\mathrm m')}. Thử lại: ${m('AC=\\sqrt{120^2+90^2}=150\\ \\mathrm m=v_{13}\\,t')}.</li>
</ul></div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Công thức tốc độ trung bình, ý nghĩa từng kí hiệu; đổi km/h sang m/s thế nào?', 4)}
${cot('<b>2.</b> Tốc độ tức thời là gì? Thế nào là chuyển động đều?', 3)}
${cot('<b>3.</b> Vận tốc trung bình tính thế nào? Vectơ của nó có ba đặc điểm gì?', 4)}
${cot('<b>4.</b> Khi nào độ lớn vận tốc trung bình bằng tốc độ trung bình?', 3)}
${cot('<b>5.</b> Vận tốc tuyệt đối, tương đối, kéo theo là vận tốc của cái gì so với cái gì?', 4)}
${cot('<b>6.</b> Công thức cộng vận tốc và ba trường hợp đặc biệt.', 4)}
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
    ['★', `Đổi ${nw('72 km/h')} sang m/s.`, 1],
    ['★★', `Xe đi nửa đầu <b>thời gian</b> với ${nw('40 km/h')}, nửa sau với ${nw('60 km/h')}. Tính tốc độ trung bình. So với Câu 6 Kiểm tra nhanh: vì sao kết quả khác?`, 4],
    ['★★★', `Ca nô ${nw('5 m/s')} so với nước, nước chảy ${nw('3 m/s')}, sông rộng ${nw('120 m')}. Muốn cập bến đúng điểm đối diện, mũi ca nô phải lệch bao nhiêu độ so với phương vuông góc bờ, về phía nào? Mất bao lâu?`, 5],
  ])}</div>${H.caNoLech()}</div>
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-tdvt-02-20261203.mp4', 'Xe chạy nửa vòng tròn', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-tdvt-03-20261127.mp4', 'Bút vẽ trên giấy bị kéo', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Tốc độ trung bình khi đi nhiều đoạn ★</h3>${tag('7·1')}
${vd('Phần I', `Một bạn chạy bộ trên đường thẳng, không đổi chiều: ${nw('4 phút')} đầu với tốc độ ${nw('4 m/s')}, ${nw('6 phút')} sau với tốc độ ${nw('3 m/s')}. Tốc độ trung bình của bạn trên cả quãng chạy là`
  + p1([m('3{,}5\\ \\mathrm{m/s}'), m('3{,}4\\ \\mathrm{m/s}'), m('3{,}0\\ \\mathrm{m/s}'), m('3{,}6\\ \\mathrm{m/s}')]), 0)}
${tl('Phần III', `Xe đạp đi trên đường thẳng, không đổi chiều: ${nw('20 phút')} đầu với ${nw('18 km/h')}, ${nw('10 phút')} sau với ${nw('12 km/h')}. Tốc độ trung bình cả chuyến bằng bao nhiêu m/s? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(4) + p3())}
<h3><i>2</i>Dạng 2 · Quãng đường và độ dịch chuyển trên lộ trình gấp khúc ★</h3>${tag('7·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 36mm"><div>Một học sinh đi từ nhà ${m('A')} đến trường ${m('C')}: đoạn ${nw(m('AB=480\\ \\mathrm m'))} hướng đông hết ${nw('6 phút')}, rồi đoạn ${nw(m('BC=360\\ \\mathrm m'))} hướng bắc hết ${nw('4 phút')}.</div>${sm(H.loTrinh())}</div>`
  + p2([`Quãng đường học sinh đi được là ${nw('840 m')}.`,
        `Độ lớn độ dịch chuyển từ nhà đến trường là ${nw('600 m')}.`,
        `Tốc độ trung bình trên cả lộ trình là ${nw('1,4 m/s')}.`,
        'Độ lớn vận tốc trung bình bằng tốc độ trung bình.']), 5)}
${tl('Phần III', `Từ cổng trường, An đi ${nw('300 m')} về hướng bắc rồi rẽ vuông góc đi ${nw('400 m')} về hướng đông, hết tất cả ${nw('250 s')}. Độ lớn vận tốc trung bình của An bằng bao nhiêu km/h?`, lines(3) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Đi rồi quay lại: dấu của vận tốc ★★</h3>${tag('8·1')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 36mm"><div>Một người bơi dọc bể dài ${nw('50 m')}: từ đầu bể đến cuối bể hết ${nw('40 s')}, rồi từ cuối bể quay về đầu bể hết ${nw('50 s')}. Tốc độ trung bình cả đi lẫn về bằng bao nhiêu m/s? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i></div>${sm(H.beBoi())}</div>`, 3)}
${tl('Phần I', `Trên một đường thẳng, Bình chạy từ ${m('A')} tới ${m('B')} cách nhau ${nw('600 m')} hết ${nw('200 s')}, rồi quay lại tới trung điểm ${m('C')} của ${m('AB')} hết ${nw('100 s')}. Chọn chiều dương từ ${m('A')} tới ${m('B')}. Vận tốc trung bình của Bình trong cả quá trình là`
  + p1([m('+3{,}0\\ \\mathrm{m/s}'), m('+1{,}0\\ \\mathrm{m/s}'), m('-1{,}0\\ \\mathrm{m/s}'), m('0')]), chon())}
<h3><i>4</i>Dạng 4 · Cộng vận tốc cùng chiều: đuổi kịp ★★</h3>${tag('8·2')}
${vd('Phần III', `Mô tô của đài truyền hình chạy cùng chiều đoàn đua xe đạp, giữ tốc độ ${nw('60 km/h')} so với mặt đường. Vận động viên dẫn đầu ở phía trước, cách mô tô ${nw('10 km')}; sau ${nw('30 phút')} mô tô bắt kịp. Coi các xe chuyển động thẳng đều. Tốc độ của vận động viên dẫn đầu so với mặt đường bằng bao nhiêu km/h?`, 4)}
${tl('Phần III', `Ô tô chạy ${nw('54 km/h')} đuổi theo xe tải chạy cùng chiều ${nw('36 km/h')}; lúc đầu hai xe cách nhau ${nw('2 km')}, hai xe chạy thẳng đều. Sau bao nhiêu phút ô tô đuổi kịp xe tải? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(3) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Cộng vận tốc vuông góc: ca nô ngang sông ★★</h3>${tag('9·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 36mm"><div>Ca nô chạy ${nw('14,4 km/h')} so với nước, mũi luôn hướng về phía đông, vuông góc với bờ; sông rộng ${nw('200 m')}; nước chảy về phía nam ${nw('3 m/s')} so với bờ.</div>${sm(H.caNoD5())}</div>`
  + p2([`Vận tốc của ca nô so với nước có độ lớn ${nw('4 m/s')}.`,
        `Vận tốc của ca nô so với bờ có độ lớn ${nw('5 m/s')}.`,
        `Thời gian ca nô qua sông là ${nw('40 s')}.`,
        `Điểm cập bến cách điểm đối diện chỗ xuất phát ${nw('150 m')}.`]), 5)}
${tl('Phần III', `Thuyền chạy ${nw('1,2 m/s')} so với nước, mũi luôn vuông góc với bờ; nước chảy ${nw('0,5 m/s')} so với bờ; sông rộng ${nw('60 m')}. Điểm cập bến cách điểm đối diện chỗ xuất phát bao nhiêu mét?`, lines(3) + p3())}
<h3><i>6</i>Dạng 6 · Chọn hướng mũi để tới đúng điểm đối diện ★★★</h3>${tag('9·2')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 36mm"><div>Ca nô chạy ${nw('4 m/s')} so với nước (giữ nguyên ở mọi lần), đi từ ${m('A')} sang ${m('B')} ở bờ đối diện (${m('AB')} vuông góc bờ). Lần 1, mũi hướng thẳng tới ${m('B')}: sau ${nw('100 s')} cập bờ tại ${m('C')}, cách ${m('B')} ${nw('200 m')} về hạ lưu. Lần 2, mũi lệch về thượng lưu, cập đúng ${m('B')}. Thời gian qua sông lần 2 bằng bao nhiêu giây? <i>(Kết quả làm tròn đến hàng đơn vị.)</i></div>${sm(H.caNoD6())}</div>`, 7)}
${tl('Phần I', `Ca nô chạy ${nw('2,6 m/s')} so với nước, nước chảy ${nw('1,0 m/s')} so với bờ, sông rộng ${nw('120 m')}. Người lái hướng mũi chếch lên thượng lưu để ca nô cập bến đúng điểm đối diện. Thời gian qua sông là`
  + p1([m('46\\ \\mathrm s'), m('50\\ \\mathrm s'), m('120\\ \\mathrm s'), m('33\\ \\mathrm s')]), wl('Lời giải ngắn:', 3) + chon())}
<h3><i>7</i>Bài tổng hợp: ca nô xuôi rồi ngược dòng</h3>${tag('9·3')}
${tl('Phần II · gộp dạng 1, 3, 4', `Ca nô chạy ${nw('5 m/s')} so với nước trên một khúc sông thẳng, nước chảy ${nw('2 m/s')} so với bờ. Ca nô chạy xuôi dòng ${nw('210 m')} rồi quay đầu chạy ngược dòng về đúng chỗ xuất phát.`
  + p2([`Khi xuôi dòng, vận tốc của ca nô so với bờ có độ lớn ${nw('7 m/s')}.`,
        `Thời gian chạy ngược dòng là ${nw('30 s')}.`,
        `Tốc độ trung bình của ca nô cả đi lẫn về là ${nw('5 m/s')}.`,
        'Vận tốc trung bình của ca nô cả đi lẫn về bằng 0.']), lines(5))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 4,4 &nbsp;|&nbsp; D2: 7,2 &nbsp;|&nbsp; D3: B &nbsp;|&nbsp; D4: 6,7 &nbsp;|&nbsp; D5: 25 &nbsp;|&nbsp; D6: B &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};
