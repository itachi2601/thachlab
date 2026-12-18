// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs, tt-l10-bai16.mjs) cho VL10 Bài 18 · Lực ma sát (lesson 63).
// Nội dung theo content/lesson-samples/l10-luc-ma-sat/theory.src.html (bản khớp SGK KNTT 17/12: mở bài thùng nước, hành trang H1–H2, II.1 ma sát nghỉ,
// II.2 ma sát trượt + thí nghiệm đổi mặt/tốc độ/lăn, II.3 đo hệ số ma sát + bảng số liệu mẫu + bảng 18.3, II.4 phản lực N + thí nghiệm nâng ván,
// II.5 ma sát lăn, có lợi – có hại, ba bẫy, bài toán mẫu cầu trượt + đổi chiều, đời sống, thử thách).
// Dạng 1–5 theo scripts/data/bai-tap-mau/63.json; đề Ví dụ/Tự làm viết lại theo cấu trúc đề TN THPT của Bộ (E1).
// Bài không có PhET → QR trỏ 3 video thí nghiệm của bài. Hộp bẫy không dùng số liệu trùng câu Kiểm tra nhanh (soát chéo 18/12).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai18.mjs → out/ruot-tap-vl10-bai18-tomtat.pdf
import { hinhL10b18 as H } from './hinh-l10-bai18.mjs';

export const traTT = 'ma sát nghỉ 1·1 · ma sát trượt 2·1 · đo hệ số ma sát 2·2 · phản lực N 3·1 · ma sát lăn 3·2 · bẫy 3·3 · bài toán mẫu 3·4 · dạng 1–2 → 7·1–7·2 · dạng 3–5 → 8·1–8·3';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  // Ví dụ: dòng lấp đáy trang tối đa +1 so với bài giải mẫu (câu Phần I k = 0: không thêm)
  const vd = (phan, de, k) => T.vd(phan, de, k).replace('class="mau gian"', `class="mau gian" data-gian="${k ? 1 : 0}"`);
  // Tự làm: g = số dòng lấp đáy tối đa (Phần I chỉ +1 để khung không kéo quá ~4 dòng)
  const tl = (phan, de, khung, g = 2) => T.tl(phan, de, khung).replace('class="tl gian"', `class="tl gian" data-gian="${g}"`);
  const nw = (s) => `<span class="nw">${s}</span>`;
  const sm = (fig, w = 36) => fig.replace('<figure class="fig"', `<figure class="fig" style="width:${w}mm;justify-self:end"`);
  const u = (s) => nw(m(s));
  const N = (x) => u(`${x}\\ \\mathrm N`), kg = (x) => u(`${x}\\ \\mathrm{kg}`), s_ = (x) => u(`${x}\\ \\mathrm s`), mm = (x) => u(`${x}\\ \\mathrm m`);
  const ms = (x) => u(`${x}\\ \\mathrm{m/s}`), ms2 = (x) => u(`${x}\\ \\mathrm{m/s^2}`), dg = (x) => u(`${x}^\\circ`);
  const g98 = u('g=9{,}8\\ \\mathrm{m/s^2}'), g10 = u('g=10\\ \\mathrm{m/s^2}');
  const Fmsn = m('F_{\\mathrm{msn}}'), Fmst = m('F_{\\mathrm{mst}}'), Fmax = m('F_{\\mathrm{msn\\,max}}');
  const ul = (s) => `<div class="tt-ly"><ul style="margin-top:0">${s}</ul></div>`;
  // Kiểm tra nhanh: chép H1–H2 (hành trang) và tl-quiz Câu 1–6 của theory.src.html, đánh số lại theo thứ tự in, không in đáp án; bỏ "em"
  const ktn = ktnTu({
    1: { de: `Kéo một thùng bằng lực ${N(50)}, dây hợp với phương ngang góc ${dg(60)}. Thành phần nằm ngang của lực kéo là`, ops: [N(25), N('43{,}3'), N(50), N(100)] },
    2: { de: `Thùng ${kg(3)} nằm yên trên sàn ngang, chỉ chịu trọng lực và phản lực của sàn. Lấy ${g10}. Phản lực ${m('N')} của sàn là`, ops: [N(3), N(0), N(13), N(30)] },
    3: { de: `Hộp đang trượt đều. Dựng đứng hộp cho diện tích tiếp xúc còn ${m('1/3')}, kéo cùng tốc độ. Lực ma sát trượt`,
      ops: [`giảm còn ${m('1/3')}, vì chỗ chạm nhỏ hơn.`, 'tăng gấp 3, vì hộp đè mạnh hơn lên mỗi chỗ chạm.', 'gần như không đổi.', 'bằng 0, vì hộp đứng không vững.'], doc: true },
    4: { de: `Kéo vật ${kg(3)} trên sàn ngang bằng lực ${N(20)} chếch lên ${dg(30)}. Lấy ${g98}. Phản lực ${m('N')} của sàn lên vật là`, ops: [N('29{,}4'), N('39{,}4'), N('12{,}1'), N('19{,}4')] },
    5: { de: `Tủ ${kg(40)} có ma sát nghỉ cực đại ${N(200)}. Đẩy ngang tủ bằng lực ${N(120)}, tủ đứng yên. Lực ma sát sàn tác dụng lên tủ là`, ops: [N(120), N(200), N(80), N(0)] },
    6: { de: `Quyển sách ${kg('0{,}5')} đang trượt xuống mặt bàn nghiêng ${dg(30)}; ${u('\\mu=0{,}3')}; ${g98}. Lực ma sát trượt bằng khoảng`, ops: [N('1{,}47'), N('0{,}74'), N('1{,}27'), N('2{,}45')] },
    7: { de: 'Khi một người bước đi, lực ma sát do mặt đường tác dụng lên bàn chân đang đạp đất hướng',
      ops: ['ra sau, vì ma sát luôn cản chuyển động.', 'thẳng đứng lên trên.', 'không có, vì chân không trượt.', 'tới trước, cùng chiều người đi.'], doc: true },
    8: { de: `Đẩy thùng ${kg(45)} đang trượt trên sàn ngang bằng lực ngang ${N(200)}; ${u('\\mu=0{,}30')}; ${g98}. Gia tốc của thùng khoảng`, ops: [ms2('1{,}5'), ms2('4{,}4'), ms2('7{,}4'), ms2('2{,}9')] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán thùng nước, hành trang, ma sát nghỉ -->
<section class="page">
${head('BÀI 18 · LỰC MA SÁT', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Phân biệt ma sát <b>nghỉ</b>, <b>trượt</b>, <b>lăn</b>: khi nào xuất hiện, hướng ra sao, lớn bao nhiêu</div>
<div style="margin:.3mm 0"><span class="ck"></span>Dùng ${u('F_{\\mathrm{mst}}=\\mu N')}; tính phản lực ${m('N')} trên mặt ngang, khi kéo chếch, trên dốc</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tìm hệ số ma sát từ bảng số liệu; giải bài toán có ma sát, kể cả trên mặt nghiêng</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">An đẩy ngang thùng nước khoáng bằng lực ${N(50)}, thùng chưa nhúc nhích. Lúc đó sàn tác dụng lên thùng lực ma sát</p>
<div class="opt"><span class="b">A</span><span>bằng 0, vì thùng chưa chuyển động.</span></div>
<div class="opt"><span class="b">B</span><span>đúng ${N(50)}, ngược chiều lực đẩy.</span></div>
<div class="opt"><span class="b">C</span><span>bằng một giá trị cố định của sàn.</span></div>
<div class="opt"><span class="b">D</span><span>lớn hơn ${N(50)}, nên thùng mới đứng yên.</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.anDay()}</div>
${ul(`<li><b>Nhắc nhanh:</b> lực ${m('F')} hợp với phương ngang góc ${m('\\alpha')}: ${u('F_x=F\\cos\\alpha')}, ${u('F_y=F\\sin\\alpha')}. Vật đứng yên: các lực theo mỗi phương triệt tiêu nhau. Định luật 2 Newton: ${u('a=F/m')}, ${m('F')} là hợp lực.</li>`)}
${ktn([1, 2])}
<h3><i>3</i>Ma sát nghỉ</h3>${tag('1·1')}
${ul('<li>Xuất hiện khi có ngoại lực kéo/đẩy mà vật vẫn <b>đứng yên</b> trên mặt tiếp xúc.</li>')}
${ul('<li>Điểm đặt: trên vật, tại mặt tiếp xúc. Phương: song song mặt tiếp xúc. Chiều: ngược <b>xu hướng</b> chuyển động tương đối.</li>')}
${ul('<li>Có giới hạn: lực đẩy vượt ma sát nghỉ cực đại thì vật bắt đầu trượt.</li>')}
<div class="fx"><div class="ten">Ma sát nghỉ</div>
<div class="fxl">${m('F_{\\mathrm{msn}}=F_{\\parallel}')} &nbsp;;&nbsp; ${m('0\\le F_{\\mathrm{msn}}\\le F_{\\mathrm{msn\\,max}}')}</div>
<ul class="dn"><li><span class="ky">${m('F_{\\parallel}')}</span><span>thành phần ngoại lực song song mặt tiếp xúc (N)</span></li><li><span class="ky">${Fmax}</span><span>ma sát nghỉ cực đại (N)</span></li></ul>
<div class="fxg">Ma sát nghỉ tự điều chỉnh theo ngoại lực, không tính bằng ${m('\\mu N')}. Chỉ mức cực đại tính được: ${u('F_{\\mathrm{msn\\,max}}=\\mu_n N')} (${m('\\mu_n')}: hệ số ma sát nghỉ, không đơn vị).</div></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div><ul style="margin-top:0">
<li><b>Đồ thị bên:</b> đoạn OA hộp còn đứng yên, ma sát nghỉ tăng theo lực kéo; tại A ma sát nghỉ cực đại; từ B hộp trượt, ma sát trượt gần như không đổi.</li>
<li><b>Ví dụ hai bạn đẩy tủ:</b> muốn tủ dịch cần lực ngang ít nhất ${N(250)}. Một bạn đẩy ${N(180)}, bạn kia kéo ${N(50)} cùng chiều. Tủ chuyển động hay nằm yên? Ma sát nghỉ khi đó bằng bao nhiêu?</li></ul>${lines(3)}</div>
${H.doThi('Kéo hộp gỗ, tăng dần lực kéo. Trục đứng: lực ma sát.')}</div>
${foot(1)}</section>

<!-- TRANG 2: ma sát trượt, thí nghiệm đổi mặt / tốc độ / lăn, đo hệ số ma sát -->
<section class="page">
${head('MA SÁT TRƯỢT · ĐO HỆ SỐ MA SÁT')}
<h3><i>1</i>Ma sát trượt</h3>${tag('2·1')}
${ul('<li>Xuất hiện khi vật <b>trượt</b> trên bề mặt; ngược chiều chuyển động tương đối.</li>')}
${ul(`<li><b>Không</b> phụ thuộc diện tích tiếp xúc và tốc độ (gần đúng). <b>Phụ thuộc</b> vật liệu, tình trạng hai mặt (nhẵn, khô, ướt…); tỉ lệ với phản lực ${m('N')}.</li>`)}
${ul('<li>Thường nhỏ hơn ma sát nghỉ cực đại: vì thế giữ thùng trượt tiếp nhẹ tay hơn lúc đẩy cho thùng “bật” đi.</li>')}
<div class="fx"><div class="ten">Lực ma sát trượt</div>
<div class="fxl">${m('F_{\\mathrm{mst}}=\\mu N')}</div>
<ul class="dn"><li><span class="ky">${Fmst}</span><span>lực ma sát trượt (N)</span></li><li><span class="ky">${m('\\mu')}</span><span>hệ số ma sát trượt, không có đơn vị</span></li><li><span class="ky">${m('N')}</span><span>phản lực của mặt lên vật, bằng áp lực vật ép lên mặt (N)</span></li></ul>
<div class="fxg">Chỉ dùng khi vật đang trượt; vật đứng yên thì dùng ma sát nghỉ.</div></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Thí nghiệm · Làm:</b> kéo hộp ${kg('0{,}40')} trượt đều khi hộp nằm (mặt rộng), rồi dựng đứng (mặt hẹp), rồi kéo nhanh hơn. Cuối cùng kê hộp lên hai bút chì tròn cho lăn.</li></ul></div>
${H.butChi()}</div>
<div class="tt-ly">${wl('Rút ra: đổi diện tích, đổi tốc độ thì', 1)}${wl('So lần lăn với lần trượt:', 1)}</div>
${ktn([3])}
<h3><i>2</i>Đo hệ số ma sát</h3>${tag('2·2')}
${ul(`<li><b>Làm:</b> hộp gỗ trên bàn gỗ, kéo ngang bằng lực kế, tăng dần; đọc số chỉ lúc hộp vừa bật đi (nghỉ cực đại) và lúc hộp trượt đều (trượt). Tổng khối lượng ${kg('0{,}20')}; ${kg('0{,}40')}; ${kg('0{,}60')}; ${kg('0{,}80')}.</li>`)}
<p style="margin:.6mm 0 .6mm"><b>Quan sát:</b> số liệu mẫu (mỗi số đọc lực kế sai khoảng ${u('\\pm 0{,}05\\ \\mathrm N')}).</p>
<table class="gon"><tr><th>${m('N')} (N)</th><th>Nghỉ cực đại (N)</th><th>Trượt (N)</th><th style="width:40mm">${m('F_{\\mathrm{mst}}/N')}</th></tr>
<tr><td>1,96</td><td>0,7</td><td>0,6</td><td></td></tr>
<tr><td>3,92</td><td>1,5</td><td>1,2</td><td></td></tr>
<tr><td>5,88</td><td>2,1</td><td>1,7</td><td></td></tr>
<tr><td>7,84</td><td>2,9</td><td>2,4</td><td></td></tr></table>
<div class="tt-ly">${wl(`Rút ra: ${m('\\mu')} trung bình ≈`, 1)}${wl('Lần đo kém tin cậy nhất và lí do:', 1)}</div>
<div class="fig-side" style="grid-template-columns:1fr 1fr;gap:3mm"><div>
<table class="gon"><tr><th>Hai mặt tiếp xúc</th><th>${m('\\mu')}</th></tr>
<tr><td>Gỗ – gỗ (khô)</td><td>0,20</td></tr>
<tr><td>Thép – thép: khô / có dầu</td><td>0,57 / 0,07</td></tr>
<tr><td>Cao su – bê tông: khô / ướt</td><td>0,70 / 0,50</td></tr>
<tr><td>Cao su – băng</td><td>0,10</td></tr></table></div>
<div class="tt-ly"><ul style="margin-top:0"><li>Hệ số ma sát trượt gần đúng (SGK Bảng 18.3).</li><li>Cùng cặp vật liệu, mặt ướt hay có dầu thì ${m('\\mu')} giảm rõ.</li></ul></div></div>
${foot(2)}</section>

<!-- TRANG 3: phản lực N, nâng ván, ma sát lăn, ba bẫy, bài toán mẫu cầu trượt, đời sống -->
<section class="page">
${head('PHẢN LỰC N · BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Phản lực ${m('N')}: không phải lúc nào cũng bằng ${m('mg')}</h3>${tag('3·1')}
${ul('<li>Chiếu các lực lên phương <b>vuông góc</b> mặt tiếp xúc: cùng chiều trục ghi +, ngược chiều ghi −, vuông góc ghi 0.</li>')}
${ul(`<li>Mặt nghiêng góc ${m('\\alpha')}: tách ${m('P')} thành ${u('P_x=mg\\sin\\alpha')} (dọc dốc) và ${u('P_y=mg\\cos\\alpha')} (ép vào dốc); ${m('N')} cân bằng ${m('P_y')}.</li>`)}
<div class="fig-side" style="grid-template-columns:1fr 50mm"><div>
<ul style="margin:0 0 1mm;padding-left:4.5mm"><li>Kéo chếch lên góc ${m('\\alpha')}: ${u('N+F\\sin\\alpha-mg=0')}.</li></ul>
<table class="gon"><tr><th>Tình huống</th><th>Phản lực</th></tr>
<tr><td>Mặt ngang, kéo ngang</td><td>${u('N=mg')}</td></tr>
<tr><td>Kéo chếch lên góc ${m('\\alpha')}</td><td>${u('N=mg-F\\sin\\alpha')}</td></tr>
<tr><td>Mặt nghiêng góc ${m('\\alpha')}</td><td>${u('N=mg\\cos\\alpha')}</td></tr></table></div>
${H.keoCheo()}</div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div><ul style="margin-top:0">
<li><b>Thí nghiệm nâng ván · Làm:</b> đặt hộp gỗ trên ván gỗ dài ${u('L=1{,}00\\ \\mathrm m')}, nâng dần một đầu, đo độ cao ${m('h')} lúc hộp bắt đầu trượt. Hạ ván, búng nhẹ hộp, tìm ${m('h')} để hộp trượt đều.</li>
<li><b>Quan sát</b> (số đo mẫu): bắt đầu trượt khi ${u('h\\approx 0{,}34\\ \\mathrm m')}; trượt đều khi ${u('h\\approx 0{,}29\\ \\mathrm m')}. Góc nghiêng: ${u('\\sin\\alpha=h/L')}.</li>
</ul></div>${H.nangVan()}</div>
<div class="tt-ly">${wl(`Rút ra: điều kiện cân bằng dọc ván lúc sắp trượt cho ${m('\\mu_n=')}`, 1)}${wl(`Từ số đo: ${m('\\mu_n\\approx')} ……… ; ${m('\\mu\\approx')}`, 1)}</div>
${ktn([4])}
<h3><i>2</i>Ma sát lăn; ma sát có lợi và có hại</h3>${tag('3·2')}
${ul('<li><b>Ma sát lăn</b> xuất hiện khi vật lăn trên bề mặt; nhỏ hơn ma sát trượt rất nhiều (bánh xe, vòng bi).</li>')}
${ul('<li><b>Có lợi:</b> quẹt diêm cháy, phấn bám bảng, lốp bám đường để phanh. <b>Có hại:</b> mòn lốp, xích xe đạp, má phanh, bạc đạn.</li>')}
<div class="chot"><b>So sánh:</b> ma sát nghỉ cực đại ≥ ma sát trượt, và lớn hơn rất nhiều ma sát lăn. Đẩy cho vật “bật” đi khó hơn giữ cho vật trượt.</div>
<h3><i>3</i>Ba cái bẫy hay sập</h3>${tag('3·3')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Ma sát lúc nào cũng bằng ${m('\\mu N')}.”</b> Vật đứng yên thì ma sát là ma sát nghỉ: tính bằng cân bằng lực, không dùng ${m('\\mu N')}; ${m('\\mu_n N')} chỉ là mức trần.</span></div>
<div class="trap"><span><b>“Phản lực ${m('N')} luôn bằng ${m('mg')}.”</b> Chỉ đúng khi mặt ngang và không có lực nào khác theo phương thẳng đứng. Kéo chếch lên thì ${m('N')} giảm; trên mặt nghiêng ${u('N=mg\\cos\\alpha')}.</span></div>
<div class="trap"><span><b>“Ma sát luôn cản chuyển động.”</b> Ma sát ngược chiều trượt tương đối giữa hai mặt, không nhất thiết ngược chiều chuyển động của vật: băng tải dốc giữ túi hàng đi lên nhờ ma sát nghỉ hướng lên.</span></div></div>
${ktn([5, 6, 7])}
<h3><i>4</i>Bài toán mẫu: cầu trượt</h3>${tag('3·4')}
<p style="margin:.4mm 0">Một bạn nhỏ được thả không vận tốc đầu từ đỉnh cầu trượt dài ${mm('3{,}0')}, nghiêng ${dg(30)} so với phương ngang; hệ số ma sát trượt ${u('\\mu=0{,}25')}; ${g98}. Tìm gia tốc của bạn và tốc độ ở chân cầu trượt.</p>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div><ul style="margin-top:0"><li>Ba lực: ${m('\\vec P')}, ${m('\\vec N')}, ${m('\\vec F_{\\mathrm{mst}}')} (hướng lên dốc). Trục Ox dọc dốc hướng xuống.</li>
<li>Oy: ${u('N=mg\\cos 30^\\circ')}, nên ${u('F_{\\mathrm{mst}}=\\mu mg\\cos 30^\\circ')}.</li>
<li>Ox: ${u('ma=mg\\sin 30^\\circ-\\mu mg\\cos 30^\\circ')}</li></ul>
</div>${H.cauTruot().replace('>2,0 m<', '>3,0 m<')}</div>
${ul(`<li>${u('a=g(\\sin 30^\\circ-\\mu\\cos 30^\\circ)=9{,}8\\,(0{,}5-0{,}25\\cdot 0{,}866)\\approx 2{,}8\\ \\mathrm{m/s^2}')}</li>`)}
${ul(`<li>${u('v=\\sqrt{2as}=\\sqrt{2\\cdot 2{,}78\\cdot 3{,}0}\\approx 4{,}1\\ \\mathrm{m/s}')}. Tự kiểm: ${m('a')} nhỏ hơn ${u('g\\sin\\alpha=4{,}9\\ \\mathrm{m/s^2}')} (cầu trượt không ma sát).</li>`)}
${ul(`<li><b>Đổi chiều bài toán:</b> người và xe đạp tổng ${kg(72)} đang chạy ${ms(5)} thì phanh khoá bánh, xe trượt ${mm('2{,}5')} rồi dừng; ${g10}. Từ ${u('v^2-v_0^2=2as')}: ${u('a=-5\\ \\mathrm{m/s^2}')}; ${u('F_{\\mathrm{mst}}=m|a|=360\\ \\mathrm N')}; ${u('N=mg=720\\ \\mathrm N')}; ${u('\\mu=360/720=0{,}5')}.</li>`)}
${ktn([8])}
<h3><i>5</i>Đời sống</h3>
${ul(`<li><b>Phanh ABS:</b> không cho bánh khoá cứng, giữ lốp gần ngưỡng ma sát nghỉ cực đại (lớn hơn ma sát trượt) nên dừng ngắn hơn, vẫn đánh lái được. <b>Lốp có gai:</b> tăng ${m('\\mu')} để bám đường ướt.</li>`)}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell, 6 câu Trả bài) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Ma sát nghỉ xuất hiện khi nào? Chiều và độ lớn thế nào?', 3)}
${cot('<b>2.</b> Ma sát trượt phụ thuộc và không phụ thuộc vào những gì?', 3)}
${cot('<b>3.</b> Viết công thức ma sát trượt, nói tên và đơn vị từng kí hiệu.', 3)}
${cot(`<b>4.</b> Phản lực ${m('N')} trong ba trường hợp: mặt ngang, kéo chếch lên, mặt nghiêng?`, 3)}
${cot('<b>5.</b> So sánh ma sát nghỉ cực đại, ma sát trượt, ma sát lăn.', 3)}
${cot('<b>6.</b> “Ma sát luôn ngược chiều chuyển động của vật” — đúng hay sai? Nêu một ví dụ.', 3)}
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
    ['★', `Kéo thùng ${kg(20)} trượt đều trên sàn ngang bằng lực ngang ${N(60)}; ${g10}. Tìm hệ số ma sát trượt ${m('\\mu')}.`, 2],
    ['★★', `Vật ở Câu 4 Kiểm tra nhanh (${kg(3)}, kéo ${N(20)} chếch lên ${dg(30)}) trượt trên sàn với ${u('\\mu=0{,}5')}; ${g98}. Tìm gia tốc của vật.`, 3],
    ['★★★', `Thùng hàng trọng lượng ${N(500)} trượt xuống dốc nghiêng ${dg(30)} với gia tốc đo được ${ms2(2)}; ${g10}. Tìm ${m('\\mu')}.`, 3],
  ])}
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm 4mm">${phet([
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-luc-ma-sat-02-20261127.mp4', 'Trượt hay lăn?', wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-luc-ma-sat-01-20261127.mp4', 'Kéo hộp gỗ bằng lực kế', wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-luc-ma-sat-03-20261127.mp4', 'Nâng dần tấm ván', wl('Dự đoán:', 1) + wl('Thấy:', 1)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Ma sát nghỉ hay ma sát trượt ★</h3>${tag('7·1')}
${vd('Phần II', `Một tủ lạnh ${kg(50)} đặt trên sàn nằm ngang. Kéo tủ theo phương ngang, tăng lực dần: tủ bắt đầu trượt khi lực kéo bằng ${N(160)}. Khi tủ đã trượt, muốn tủ trượt đều phải kéo bằng lực ngang ${N(120)}. Lấy ${g10}.`
  + p2([`Kéo ngang bằng lực ${N(140)} thì tủ vẫn đứng yên.`,
        `Kéo ngang bằng lực ${N(140)} thì lực ma sát sàn tác dụng lên tủ là ${N(120)}.`,
        `Hệ số ma sát trượt giữa tủ và sàn là ${m('0{,}24')}.`,
        `Kéo ngang bằng lực ${N(200)} thì gia tốc của tủ là ${ms2('0{,}8')}.`]), 5)}
${tl('Phần II', `Bàn học ${kg(20)} đặt trên sàn ngang. Kéo ngang tăng dần thì bàn bắt đầu trượt khi lực kéo bằng ${N(80)}; giữ bàn trượt đều cần lực ngang ${N(60)}. Lấy ${g10}.`
  + p2([`Bàn đang đứng yên, kéo ngang bằng lực ${N(50)} thì bàn vẫn đứng yên.`,
        `Kéo ngang bằng lực ${N(50)} thì lực ma sát sàn tác dụng lên bàn là ${N(60)}.`,
        `Hệ số ma sát trượt giữa bàn và sàn là ${m('0{,}30')}.`,
        `Kéo ngang bằng lực ${N(100)} thì gia tốc của bàn là ${ms2('2{,}0')}.`]), lines(3), 3)}
<h3><i>2</i>Dạng 2 · Ma sát trượt trên mặt ngang ★★</h3>${tag('7·2')}
${vd('Phần III', `Thùng gỗ ${kg(40)} trên sàn xi măng nằm ngang. Kéo ngang bằng lực ${N(98)} thì thùng trượt đều. Lấy ${g98}. Kéo thùng từ trạng thái nghỉ bằng lực ngang ${N(150)} trong ${s_('4{,}0')} rồi buông dây. Sau khi buông dây, thùng còn trượt thêm bao nhiêu mét (làm tròn đến hàng phần mười)?`, 6)}
${tl('Phần II', `Đẩy hộp ${kg('2{,}0')} trên mặt bàn nằm ngang; hộp rời tay với tốc độ ${ms('3{,}0')}, trượt thêm ${mm('1{,}5')} rồi dừng. Lấy ${g10}.`
  + p2(['Sau khi rời tay, lực làm hộp chậm dần là lực ma sát trượt.',
        `Độ lớn gia tốc của hộp là ${ms2('3{,}0')}.`,
        `Lực ma sát trượt tác dụng lên hộp có độ lớn ${N('3{,}0')}.`,
        `Hệ số ma sát trượt giữa hộp và mặt bàn là ${m('0{,}30')}.`]), lines(3), 5)}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Kéo chếch lên: áp lực thay đổi ★★</h3>${tag('8·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 46mm"><div>Thùng ${kg('6{,}0')} trên sàn nằm ngang, hệ số ma sát trượt ${u('\\mu=0{,}30')}. Kéo thùng bằng dây chếch lên, hợp với phương ngang góc ${dg(30)}, lực kéo ${N(30)}; thùng trượt từ trạng thái nghỉ. Lấy ${g98}.</div>${sm(H.d3(), 46)}</div>`
  + p2([`Áp lực của thùng lên sàn bằng ${N('58{,}8')}.`,
        `Lực ma sát trượt tác dụng lên thùng khoảng ${N('13{,}1')}.`,
        `Gia tốc của thùng khoảng ${ms2('2{,}1')}.`,
        `Kéo bằng lực ${N(30)} theo phương ngang thì thùng có gia tốc lớn hơn.`]), 5)}
${tl('Phần III', `Thùng ${kg(10)} trên sàn ngang, ${u('\\mu=0{,}25')}. Kéo thùng bằng dây chếch lên ${dg(30)} so với phương ngang, lực kéo ${N(40)}. Lấy ${g10}. Gia tốc của thùng là bao nhiêu ${m('\\mathrm{m/s^2}')} (làm tròn đến hàng phần mười)?`, lines(4) + p3())}
<h3><i>4</i>Dạng 4 · Trượt xuống mặt phẳng nghiêng ★★★</h3>${tag('8·2')}
<div class="fig-side" style="grid-template-columns:1fr 1fr;gap:4mm">
${vd('Phần I', `Bao hàng ${kg(12)} được thả không vận tốc đầu ở đỉnh tấm ván dốc dài ${mm('5{,}0')}, nghiêng ${dg(35)} so với phương ngang; hệ số ma sát trượt ${m('0{,}30')}; ${g98}. Tốc độ của bao hàng khi tới chân ván khoảng`
  + p1([ms('3{,}2'), ms('5{,}2'), ms('5{,}7'), ms('7{,}5')], true), 0)}
${tl('Phần I', `Một vật trượt <b>đều</b> xuống tấm ván nghiêng ${dg(20)} so với phương ngang. Hệ số ma sát trượt giữa vật và ván là`
  + p1([m('0{,}34'), m('0{,}36'), m('0{,}47'), m('0{,}94')], true), wl('Lời giải ngắn:', 1) + chon(), 0)}
</div>
<h3><i>5</i>Dạng 5 · Lên dốc rồi có tụt xuống không ★★★</h3>${tag('8·3')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 46mm"><div>Vật ${kg('3{,}0')} ở chân mặt phẳng nghiêng ${dg(25)} so với phương ngang, được truyền vận tốc đầu ${ms('6{,}0')} dọc mặt dốc, hướng lên. Hệ số ma sát giữa vật và mặt dốc là ${m('0{,}20')} (coi ma sát nghỉ cực đại bằng ma sát trượt). Lấy ${g98}.</div>${sm(H.d5(), 46)}</div>`
  + p2(['Khi vật đi lên, lực ma sát hướng xuống dọc theo mặt dốc.',
        `Gia tốc của vật lúc đi lên có độ lớn khoảng ${ms2('5{,}9')}.`,
        'Tới điểm cao nhất, vật nằm yên trên mặt dốc.',
        `Khi về tới chân dốc, tốc độ của vật bằng ${ms('6{,}0')}.`]), 6)}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
${tl('Phần III · dạng 5', `Vật ${kg('1{,}0')} ở chân dốc nghiêng ${dg(15)}, được truyền vận tốc ${ms('4{,}0')} dọc mặt dốc, hướng lên; ${u('\\mu=0{,}40')}; ${g98}. Quãng đường vật đi lên được trên mặt dốc là bao nhiêu mét (làm tròn đến hàng phần trăm)?`, lines(4) + p3(), 4)}
<h3><i>6</i>Bài tổng hợp: thùng hàng trên sàn và trên ván</h3>${tag('9·1')}
${tl('Phần II · gộp dạng 1, 3, 4', `Thùng hàng ${kg(20)} đặt trên sàn nằm ngang. Muốn thùng bắt đầu trượt cần lực đẩy ngang ${N(90)}; hệ số ma sát trượt giữa thùng và sàn là ${m('0{,}35')}. Lấy ${g10}.`
  + p2([`Đẩy ngang bằng lực ${N(60)} thì thùng đứng yên và lực ma sát bằng ${N(60)}.`,
        `Khi thùng đang trượt, lực ma sát trượt bằng ${N(70)}.`,
        `Kéo thùng bằng dây chếch lên ${dg(30)} với lực ${N(100)} thì áp lực của thùng lên sàn bằng ${N(200)}.`,
        `Đặt thùng lên tấm ván nghiêng ${dg(30)} cùng vật liệu với sàn rồi thả, thùng trượt xuống với gia tốc khoảng ${ms2('2{,}0')}.`]), lines(4), 6)}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang cuối bài):</b> D1: a) Đúng · b) Sai · c) Đúng · d) Đúng &nbsp;|&nbsp; D2: a) Đúng · b) Đúng · c) Sai · d) Đúng &nbsp;|&nbsp; D3: 1,5 &nbsp;|&nbsp; D4: B &nbsp;|&nbsp; D5: 1,27 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};
