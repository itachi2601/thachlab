// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs, tt-l10-bai14.mjs) cho VL10 Bài 15 · Định luật 2 Newton (lesson 60).
// Nội dung theo content/lesson-samples/l10-dinh-luat-2-newton/theory.src.html (bản khớp SGK KNTT 17/12: mở bài bạn nhỏ 40 kg/chú bảo vệ 80 kg trên ván trượt có bánh xe — bản web bỏ trượt băng 19/12, hành trang H1–H2,
// II.1 thí nghiệm a–F (bảng 4 lần đo), II.2 thí nghiệm a–m, II.3 phát biểu + công thức + 1 N, II.4 khối lượng là mức quán tính (xe con/xe tải),
// II.5 các bước Vẽ – Kể – Viết – Chiếu, ba bẫy, bài toán mẫu xe đẩy siêu thị + đổi chiều, tl-quiz Câu 1–6).
// Bài tập mẫu: 6 dạng theo scripts/data/bai-tap-mau/60.json, mỗi dạng một Ví dụ (số liệu web) + một Tự làm (số liệu mới), đề theo cấu trúc đề Bộ.
// Bài không có PhET → QR trỏ hai video thí nghiệm của bài (a theo F, a theo m).
// Đáp số tự làm / tổng hợp tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_DO=1 RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai15.mjs → out/ruot-tap-vl10-bai15-tomtat.pdf
import { hinhL10b15 as H } from './hinh-l10-bai15.mjs';

export const traTT = 'a theo F 1·1 · a theo m 2·1 · định luật 2 2·2 · khối lượng 2·3 · các bước 3·1 · bẫy 3·2 · bài toán mẫu 3·3 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1 · dạng 6 9·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  // số trong vòng tròn tự vẽ (số khoanh tròn Unicode không có trong phông BV → rơi về HiraginoSans)
  const so = (n) => `<span style="display:inline-block;width:3.6mm;height:3.6mm;border:.25mm solid currentColor;border-radius:50%;text-align:center;line-height:3.3mm;font-size:.78em;font-weight:700;vertical-align:.05em;margin:0 .3mm">${n}</span>`;
  // Ví dụ: dòng lấp đáy trang tối đa +1 so với bài giải mẫu (câu Phần I k = 0: không thêm)
  const vd = (phan, de, k) => T.vd(phan, de, k).replace('class="mau gian"', `class="mau gian" data-gian="${k ? 1 : 0}"`);
  const nw = (s) => `<span class="nw">${s}</span>`;
  const sm = (fig, w = 40) => fig.replace('<figure class="fig"', `<figure class="fig" style="width:${w}mm;justify-self:end"`);
  const u = (s) => nw(m(s));
  const N = (x) => u(`${x}\\ \\mathrm N`), kg = (x) => u(`${x}\\ \\mathrm{kg}`), g = (x) => u(`${x}\\ \\mathrm g`);
  const ms = (x) => u(`${x}\\ \\mathrm{m/s}`), ms2 = (x) => u(`${x}\\ \\mathrm{m/s^2}`), kmh = (x) => u(`${x}\\ \\mathrm{km/h}`);
  const mm = (x) => u(`${x}\\ \\mathrm m`), s_ = (x) => u(`${x}\\ \\mathrm s`), tan = (x) => nw(`${m(String(x))} tấn`);
  const g10 = u('g=10\\ \\mathrm{m/s^2}');
  const Fms = m('F_{\\mathrm{ms}}');
  const ul = (s) => `<div class="tt-ly"><ul style="margin-top:0">${s}</ul></div>`;
  // Kiểm tra nhanh: chép H1–H2 (hành trang) và tl-quiz Câu 1–6 của theory.src.html, đánh số lại theo thứ tự in, không in đáp án
  const ktn = ktnTu({
    1: { de: `Xe máy tăng tốc đều từ đứng yên lên ${ms(10)} trong ${s_(5)}. Gia tốc của xe là bao nhiêu?`, ops: [ms2(50), ms2(2), ms2('0{,}5'), ms2(15)] },
    2: { de: `Xe đang chạy ${ms(10)} thì hãm phanh đều, đi thêm ${mm(25)} thì dừng. Độ lớn gia tốc của xe là bao nhiêu?`, ops: [ms2('0{,}2'), ms2('0{,}4'), ms2(4), ms2(2)] },
    3: { de: `Vẫn xe ${kg('0{,}50')} ấy, lực kéo tăng từ ${N('0{,}20')} lên ${N('0{,}60')}. Gia tốc của xe`,
      ops: ['không đổi, vì vẫn là chiếc xe cũ.', 'giảm còn một phần ba.', `tăng thêm ${ms2('0{,}40')}, thành ${ms2('0{,}80')}.`, `tăng gấp ba, thành ${ms2('1{,}2')}.`], doc: true },
    4: { de: 'Cùng một lực đẩy, xe chở hàng có tổng khối lượng gấp 3 xe rỗng. Gia tốc của xe chở hàng bằng',
      ops: ['một phần ba gia tốc xe rỗng.', 'gấp ba gia tốc xe rỗng.', 'gia tốc xe rỗng, vì cùng lực.', 'một phần chín gia tốc xe rỗng.'], doc: true },
    5: { de: `Kéo thùng ${kg(20)} trên sàn bằng lực nằm ngang ${N(100)}; lực ma sát là ${N(60)}. Gia tốc của thùng là`, ops: [ms2(5), ms2(8), ms2(2), ms2(3)] },
    6: { de: 'Xe đang chạy về hướng bắc thì tài xế đạp phanh. Trong lúc phanh, gia tốc của xe hướng về',
      ops: ['hướng bắc, cùng chiều chuyển động.', 'không hướng nào, vì gia tốc bằng không khi xe còn chạy.', 'phía dưới, xuống mặt đường.', 'hướng nam, ngược chiều vận tốc.'], doc: true },
    7: { de: `Xe đồ chơi ${g(200)} chịu hợp lực ${N('0{,}5')}. Gia tốc của xe là`, ops: [ms2('0{,}0025'), ms2('2{,}5'), ms2('0{,}4'), ms2(100)] },
    8: { de: `Ô tô ${kg(1000)} đang chạy ${ms(20)} thì phanh, dừng lại sau ${mm(40)}. Lực hãm (coi không đổi) là`,
      ops: [`${N(5000)}, ngược chiều chuyển động.`, `${N('10\\,000')}, ngược chiều chuyển động.`, `${N(500)}, ngược chiều chuyển động.`, `${N(5000)}, cùng chiều chuyển động.`], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán ván trượt, hành trang, thí nghiệm a theo F -->
<section class="page">
${head('BÀI 15 · ĐỊNH LUẬT 2 NEWTON', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Phát biểu <b>định luật 2 Newton</b>; viết ${m('\\vec F=m\\vec a')} với ${m('\\vec F')} là <b>hợp lực</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Nêu được khối lượng là <b>mức quán tính</b> của vật</div>
<div style="margin:.3mm 0"><span class="ck"></span>Biết lực → tìm chuyển động; biết chuyển động → tìm lực</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Trên sân trường, bạn nhỏ ${kg(40)} và chú bảo vệ ${kg(80)} cùng đứng trên ván trượt có bánh xe. Đẩy vào lưng mỗi người cùng một lực ${N(80)}; ma sát ở bánh xe coi bằng 0. Lúc đẩy, gia tốc hai người so với nhau thế nào?</p>
<div class="opt"><span class="b">A</span><span>Bằng nhau, vì cùng một lực đẩy ${N(80)}.</span></div>
<div class="opt"><span class="b">B</span><span>Bạn nhỏ có gia tốc gấp đôi chú bảo vệ.</span></div>
<div class="opt"><span class="b">C</span><span>Chú bảo vệ tăng tốc nhanh hơn, vì “đà” lớn.</span></div>
<div class="opt"><span class="b">D</span><span>Chú bảo vệ đứng yên, vì ${kg(80)} không nhỏ hơn ${N(80)}.</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.sanBang()}</div>
${ktn([1, 2])}
<h3><i>3</i>Thí nghiệm: gia tốc theo lực (giữ nguyên khối lượng)</h3>${tag('1·1')}
${ul(`<li><b>Làm:</b> xe ${kg('0{,}50')} trên máng đệm khí (ma sát gần như bằng 0); quả nặng kéo xe qua ròng rọc, cảm biến đo ${m('F')} (sai số ${N('\\pm0{,}01')}). Thả xe từ nghỉ ở cổng quang 1, đo thời gian ${m('t')} tới cổng 2 cách ${mm('0{,}50')}; tính ${u('a=\\dfrac{2s}{t^2}')}. Đổi quả nặng, đo 4 lần.</li>`)}
<div class="fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm"><b>Quan sát:</b> số liệu mẫu.</p>
<table class="gon"><tr><th>${m('F')} (N)</th><td>0,10</td><td>0,20</td><td>0,30</td><td>0,40</td></tr>
<tr><th>${m('t')} (s)</th><td>2,29</td><td>1,56</td><td>1,31</td><td>1,11</td></tr>
<tr><th>${m('a')} (m/s²)</th><td>0,19</td><td>0,41</td><td>0,58</td><td>0,81</td></tr>
<tr><th>${m('F/a')} (kg)</th><td></td><td></td><td></td><td></td></tr></table></div>
${H.mangDemKhi()}</div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Xử lí:</b> tính ${m('F/a')} điền vào hàng cuối; chấm 4 điểm ${m('(F;\\,a)')} lên lưới bên cạnh.</li>
<li><b>Rút ra:</b> ${m('F/a')} gần như <span class="fill" style="min-width:18mm"></span>, gần bằng <span class="fill" style="min-width:18mm"></span> của xe; các điểm nằm gần một đường <span class="fill" style="min-width:18mm"></span> qua gốc O: giữ ${m('m')}, gia tốc <span class="fill" style="min-width:24mm"></span> với lực.</li>
<li>Lần đo ${N('0{,}10')} kém tin cậy nhất: sai số cảm biến ${N('0{,}01')} đã bằng 10 % lực, ma sát còn sót chiếm phần lớn nhất.</li>
</ul></div>${H.doThiAF()}</div>
${ktn([3])}
${foot(1)}</section>

<!-- TRANG 2: thí nghiệm a theo m, định luật 2 Newton, khối lượng là mức quán tính -->
<section class="page">
${head('ĐỊNH LUẬT 2 NEWTON · KHỐI LƯỢNG')}
<h3><i>1</i>Thí nghiệm: gia tốc theo khối lượng (giữ nguyên lực)</h3>${tag('2·1')}
${ul(`<li><b>Làm:</b> chỉnh quả treo để cảm biến luôn đọc ${u('F=0{,}40\\ \\mathrm N')}; chất gia trọng lên xe để tổng khối lượng là 0,50; 0,75; 1,00; 1,50 kg. Đo ${m('a')} như trên.</li>`)}
${ul(`<li><b>Quan sát:</b> ghi ${m('a')} đọc từ video thí nghiệm (mã QR ở mục Video thí nghiệm, sau phần Bài tập về nhà) vào bảng; tính tích ${m('m\\cdot a')}.</li>`)}
<table class="gon"><tr><th>${m('m')} (kg)</th><td>0,50</td><td>0,75</td><td>1,00</td><td>1,50</td></tr>
<tr><th>${m('a')} (m/s²)</th><td></td><td></td><td></td><td></td></tr>
<tr><th>${m('m\\cdot a')} (N)</th><td></td><td></td><td></td><td></td></tr></table>
${ul(`<li><b>Rút ra:</b> ${m('m')} gấp đôi, gấp ba thì ${m('a')} <span class="fill" style="min-width:30mm"></span>; tích ${m('m\\cdot a')} gần bằng <span class="fill" style="min-width:18mm"></span>: giữ ${m('F')}, gia tốc <span class="fill" style="min-width:24mm"></span> với khối lượng (đối chiếu câu Dự đoán).</li>`)}
${ktn([4])}
<h3><i>2</i>Định luật 2 Newton</h3>${tag('2·2')}
<div class="chot"><b>Định luật 2 Newton:</b> gia tốc của một vật cùng hướng với hợp lực tác dụng lên vật. Độ lớn của gia tốc tỉ lệ thuận với độ lớn của hợp lực và tỉ lệ nghịch với khối lượng của vật.</div>
<div class="fx"><div class="ten">Định luật 2 Newton</div>
<div class="fxl">${m('\\vec a=\\dfrac{\\vec F}{m}\\qquad\\vec F=m\\vec a')}</div>
<ul class="dn"><li><span class="ky">${m('\\vec F')}</span><span>hợp lực, tổng vectơ mọi lực tác dụng lên vật (N)</span></li><li><span class="ky">${m('m')}</span><span>khối lượng của vật (kg)</span></li><li><span class="ky">${m('\\vec a')}</span><span>gia tốc của vật (m/s²)</span></li></ul></div>
${ul('<li>Dạng thứ nhất để tính gia tốc, dạng thứ hai để tính lực. Áp dụng trong hệ quy chiếu quán tính (gắn với mặt đất), khối lượng của vật không đổi.</li>')}
${ul(`<li><b>Đơn vị lực:</b> 1 N là lực truyền cho vật ${kg(1)} gia tốc ${ms2(1)}: ${u('1\\ \\mathrm N=1\\ \\mathrm{kg\\cdot m/s^2}')}.</li>`)}
<h3><i>3</i>Khối lượng là mức quán tính</h3>${tag('2·3')}
<div class="chot"><b>Khối lượng</b> đặc trưng cho mức quán tính của vật: khối lượng càng lớn, vận tốc càng khó thay đổi.</div>
${ul('<li>Tác dụng cùng một hợp lực, hai vật thu gia tốc như nhau thì có khối lượng bằng nhau (kể cả khác chất).</li>')}
${ul('<li><b>Tính chất:</b> không có hướng (vô hướng), giá trị dương, mỗi vật một giá trị không đổi.</li>')}
${ul(`<li><b>Cộng được:</b> xe ${kg(500)} chở ${kg(300)} hàng thì cả hệ ${kg(800)}.</li>`)}
${ul(`<li><b>Ví dụ:</b> xe con ${tan('1{,}5')} và xe tải ${tan(15)} cùng chạy ${ms(20)}, cùng lực hãm ${N('15\\,000')}.</li>`)}
<table class="gon"><tr><th></th><th>Gia tốc ${u('a=F/m')}</th><th>Quãng dừng ${u('s=v_0^2/(2a)')}</th></tr>
<tr><td>Xe con ${kg(1500)}</td><td>${ms2(10)}</td><td>${mm(20)}</td></tr>
<tr><td>Xe tải ${kg('15\\,000')}</td><td>${ms2(1)}</td><td>${mm(200)}</td></tr></table>
${ul('<li>Cùng lực hãm, xe càng nặng càng khó dừng: xe tải và xe chở nặng phải đi chậm, giữ khoảng cách lớn hơn.</li>')}
${foot(2)}</section>

<!-- TRANG 3: các bước giải, ba bẫy, bài toán mẫu xe đẩy + đổi chiều, đời sống -->
<section class="page">
${head('CÁC BƯỚC GIẢI · BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Bài toán động lực học: Vẽ – Kể – Viết – Chiếu</h3>${tag('3·1')}
${ul(`<li>${so(1)} <b>Vẽ:</b> hình, chọn vật khảo sát, chọn chiều dương (thường là chiều chuyển động).</li>
<li>${so(2)} <b>Kể lực:</b> vẽ mọi lực tác dụng lên vật.</li>
<li>${so(3)} <b>Viết</b> ${u('\\Sigma\\vec F=m\\vec a')} cho vật.</li>`)}
${ul(`<li>${so(4)} <b>Chiếu và giải:</b> lực cùng chiều dương mang dấu +, ngược chiều mang dấu −; ra ${u('a<0')} là gia tốc ngược chiều dương. Nối ${m('a')} với động học để tìm ${m('v')}, ${m('s')}, ${m('t')}.</li>`)}
<div class="fx"><div class="ten">Động học (gia tốc không đổi)</div>
<div class="fxl">${m('v=v_0+at\\qquad s=v_0t+\\tfrac12at^2\\qquad v^2-v_0^2=2as')}</div></div>
<h3><i>2</i>Ba cái bẫy hay sập</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“${m('F')} trong công thức là lực kéo.”</b> ${m('F')} là hợp lực: kéo ${N(50)}, ma sát ${N(20)} ngược chiều thì ${u('F=50-20=30\\ \\mathrm N')}.</span></div>
<div class="trap"><span><b>“Lực hướng đâu, vật chạy hướng đó.”</b> Lực quyết định gia tốc, không quyết định vận tốc: lực đổi thì gia tốc đổi ngay, vận tốc chỉ đổi dần.</span></div>
<div class="trap"><span><b>“Lấy trọng lượng làm khối lượng, để nguyên gam.”</b> ${u('P=mg')} là lực (N); ${m('m')} đo bằng kg. Đổi ${u('1\\ \\mathrm g=10^{-3}\\ \\mathrm{kg}')} trước khi thế số.</span></div></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Xe đang phanh:</b> vận tốc hướng sang phải, lực hãm hướng sang trái. Gia tốc cùng hướng với lực nào? Vẽ mũi tên gia tốc vào ô nét đứt trên hình.</li>
<li><b>Đề cho trọng lượng:</b> ${u('P=30\\ \\mathrm N')}, hợp lực ${N('4{,}5')}, ${g10}: tìm ${u('m=P/g=3\\ \\mathrm{kg}')} rồi ${u('a=4{,}5/3=1{,}5\\ \\mathrm{m/s^2}')}. Chia thẳng ${m('4{,}5/30')} là sai.</li>
</ul></div>${H.xePhanh()}</div>
${ktn([5])}
${ktn([6, 7])}
<h3><i>3</i>Bài toán mẫu: xe đẩy siêu thị</h3>${tag('3·3')}
${ul(`<li>Xe đẩy chở đầy hàng, tổng khối lượng ${kg(60)}, đang đứng yên. Người đẩy xe bằng lực nằm ngang ${N(90)}; lực ma sát cản xe ${N(30)}. Tìm gia tốc, vận tốc và quãng đường xe đi được sau ${s_(4)}.</li>`)}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>Chiều dương theo lực đẩy; “đứng yên” nên ${u('v_0=0')}.</li>
<li>${u('a=\\dfrac{F-F_{\\mathrm{ms}}}{m}=\\dfrac{90-30}{60}=1\\ \\mathrm{m/s^2}')}.</li>
<li>${u('v=at=1\\cdot4=4\\ \\mathrm{m/s}')}; ${u('s=\\tfrac12at^2=\\tfrac12\\cdot1\\cdot4^2=8\\ \\mathrm m')}.</li>
<li>Lấy hợp lực ${u('60\\ \\mathrm N')} chia ${m('m')}, không lấy riêng ${N(90)}.</li>
</ul></div>${H.xeDay()}</div>
${ul(`<li><b>Đổi chiều (biết chuyển động, tìm lực):</b> ô tô ${kg(1200)} chạy ${ms(15)} thì phanh, dừng sau ${mm(25)}: ${u('a=\\dfrac{0-15^2}{2\\cdot25}=-4{,}5\\ \\mathrm{m/s^2}')}; ${u('F=ma=-5400\\ \\mathrm N')}. Lực hãm ${N(5400)}, dấu trừ: ngược chiều chuyển động.</li>`)}
${ktn([8])}
<h3><i>4</i>Đời sống</h3>
${ul('<li><b>Xe tải chở hàng:</b> cùng lực kéo của động cơ, xe chở đầy hàng tăng tốc chậm hơn hẳn lúc xe chạy không.</li>')}
${ul('<li><b>Xe đua, máy bay:</b> giảm khối lượng (vỏ sợi carbon) để cùng động cơ cho gia tốc lớn hơn.</li>')}
${ul('<li><b>Đai an toàn, túi khí:</b> kéo dài quãng dừng của người, giảm gia tốc nên giảm lực tác dụng lên người.</li>')}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell, 6 câu Trả bài theo các ô Chốt mục) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Phát biểu định luật 2 Newton.', 4)}
${cot('<b>2.</b> Viết công thức, nêu tên và đơn vị từng kí hiệu. 1 N là gì?', 4)}
${cot('<b>3.</b> Thí nghiệm xe trên máng: giữ khối lượng, đổi lực thì thấy gì? Giữ lực, đổi khối lượng thì thấy gì?', 4)}
${cot('<b>4.</b> Khối lượng có những tính chất gì? Liên quan quán tính thế nào?', 3)}
${cot('<b>5.</b> Nêu các bước giải bài toán động lực học.', 4)}
${cot(`<b>6.</b> ${m('F')} trong công thức là lực nào? Gia tốc cùng hướng với gì? Khối lượng khác trọng lượng ra sao?`, 4)}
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
    ['★', `Lực ${N(12)} truyền cho vật gia tốc ${ms2(3)}. Tính khối lượng của vật.`, 2],
    ['★★', `Lực ${m('F')} truyền cho vật ${m('m_1')} gia tốc ${ms2(2)}, cho vật ${m('m_2')} gia tốc ${ms2(3)}. Ghép hai vật lại, cùng lực ấy truyền cho chúng gia tốc bao nhiêu?`, 3],
    ['★★★', `Ô tô ${tan(1)} đang chạy ${kmh(36)} thì thấy vật cản cách ${mm(30)}, phanh với lực hãm ${N(2000)}. Xe có dừng kịp trước vật cản không?`, 4],
  ])}
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-dl2-newton-01-20261127.mp4', 'Giữ khối lượng, đổi lực', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-dl2-newton-02-20261127.mp4', 'Giữ lực, chất thêm gia trọng', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1), dạng theo bai-tap-mau/60.json; ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Tìm gia tốc từ lực và khối lượng ★</h3>${tag('7·1')}
${vd('Phần III', `Một xe điều khiển từ xa khối lượng ${g(250)} đứng yên trên mặt bàn nhẵn. Động cơ kéo xe bằng lực nằm ngang ${N('0{,}8')}; bỏ qua ma sát và lực cản của không khí. Gia tốc của xe là bao nhiêu ${m('\\mathrm{m/s^2}')}?`, 3)}
${tl('Phần I', `Một vật khối lượng ${g(500)} chịu hợp lực ${N('1{,}2')}. Gia tốc của vật là`
  + p1([ms2('0{,}0024'), ms2('0{,}42'), ms2('2{,}4'), ms2(600)]), wl('Lời giải ngắn:', 2) + chon())}
<h3><i>2</i>Dạng 2 · Kéo vật có ma sát: hợp lực và gia tốc ★★</h3>${tag('7·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Công nhân kéo thùng hàng ${kg(35)} trên sàn kho bằng sợi dây nằm ngang với lực ${N(120)}. Sàn tác dụng lên thùng lực ma sát ${N(50)}. Thùng đang trượt về phía người kéo.</div>${sm(H.thungKeo(), 44)}</div>`
  + p2([`Hợp lực tác dụng lên thùng có độ lớn ${N(70)}.`,
        `Gia tốc của thùng có độ lớn ${ms2(2)}.`,
        'Gia tốc của thùng ngược chiều chuyển động.',
        `Nếu bỏ qua ma sát, gia tốc của thùng xấp xỉ ${ms2('3{,}4')}.`]), 5)}
${tl('Phần III', `Kéo thùng hàng ${kg(28)} trên sàn nằm ngang bằng lực nằm ngang ${N(95)}; lực ma sát giữa thùng và sàn là ${N(40)}. Gia tốc của thùng là bao nhiêu ${m('\\mathrm{m/s^2}')} (làm tròn kết quả đến chữ số hàng phần mười)?`, lines(3) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Khối lượng cộng được: chất thêm hàng ★★</h3>${tag('8·1')}
${vd('Phần III', `Xe đẩy siêu thị còn rỗng được đẩy bằng lực ngang ${N(15)} thì có gia tốc ${ms2('0{,}5')}. Sau khi chất lên xe một kiện hàng ${kg(40)}, người ta đẩy bằng lực ngang ${N(28)}. Bỏ qua ma sát. Gia tốc của xe khi đã chất hàng là bao nhiêu ${m('\\mathrm{m/s^2}')}?`, 4)}
${tl('Phần I', `Cùng một hợp lực, xe tải rỗng khối lượng ${tan('4{,}0')} có gia tốc ${ms2('0{,}50')}; khi chở hàng thì có gia tốc ${ms2('0{,}40')}. Khối lượng hàng trên xe là`
  + p1([tan('0{,}8'), tan('1{,}0'), tan('4{,}0'), tan('5{,}0')]), wl('Lời giải ngắn:', 3) + chon())}
<h3><i>4</i>Dạng 4 · Từ đứng yên: gia tốc, vận tốc, quãng đường ★★★</h3>${tag('8·2')}
${vd('Phần II', `Một thùng hàng ${kg(12)} đứng yên trên sàn nằm ngang. Người kéo thùng bằng lực nằm ngang ${N(54)}; lực ma sát giữa thùng và sàn là ${N(18)}.`
  + p2([`Hợp lực tác dụng lên thùng có độ lớn ${N(36)}.`,
        `Gia tốc của thùng có độ lớn ${ms2('4{,}5')}.`,
        `Sau ${s_(6)} kể từ lúc bắt đầu kéo, vận tốc của thùng là ${ms(18)}.`,
        `Quãng đường thùng đi được trong ${s_(6)} đầu là ${mm(108)}.`]), 6)}
${tl('Phần III', `Một thùng hàng ${kg(15)} đứng yên trên sàn nằm ngang được kéo bằng lực nằm ngang ${N(45)}; lực ma sát là ${N(21)}. Quãng đường thùng đi được sau ${s_(5)} kể từ lúc bắt đầu kéo là bao nhiêu mét?`, lines(4) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Từ quãng đường phanh tìm lực hãm ★★★</h3>${tag('9·1')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Ô tô khối lượng ${tan('1{,}4')} đang chạy thẳng với tốc độ ${kmh(108)} thì tài xế phanh gấp, để lại vết phanh dài ${mm(90)} rồi dừng hẳn. Coi lực hãm không đổi, bỏ qua các lực cản khác. Độ lớn lực hãm là bao nhiêu kilôniutơn?</div>${sm(H.otoPhanh(), 44)}</div>`, 4)}
${tl('Phần I', `Ô tô khối lượng ${tan('1{,}2')} đang chạy ${kmh(54)} thì phanh, đi thêm ${mm(15)} thì dừng. Coi lực hãm không đổi. Độ lớn lực hãm là`
  + p1([N(1200), N(9000), N('18\\,000'), N(4500)]), wl('Lời giải ngắn:', 3) + chon())}
<h3><i>6</i>Dạng 6 · Tắt máy khi đang chạy đều ★★★</h3>${tag('9·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Ô tô ${tan('1{,}8')} chạy thẳng đều ${kmh(90)} trên đường nằm ngang, lực kéo của động cơ ${N(900)}. Tại O tài xế tắt máy, xe chậm dần tới khi dừng. Coi lực cản không đổi.</div>${sm(H.tatMay(), 44)}</div>`
  + p2([`Khi xe chạy đều, lực cản tác dụng lên xe có độ lớn ${N(900)}.`,
        `Sau khi tắt máy, gia tốc của xe có độ lớn ${ms2('0{,}5')}.`,
        `Thời gian từ O đến khi xe dừng là ${s_(180)}.`,
        `Quãng đường từ O đến khi xe dừng là ${mm(625)}.`]), 6)}
${tl('Phần III', `Ô tô ${tan('1{,}5')} chạy thẳng đều ${kmh(72)} trên đường nằm ngang, lực kéo của động cơ ${N(600)}. Tài xế tắt máy, coi lực cản không đổi. Quãng đường xe đi được từ lúc tắt máy đến khi dừng là bao nhiêu mét?`, lines(4) + p3())}
<h3><i>7</i>Bài tổng hợp: đẩy xe hàng rồi buông tay</h3>${tag('9·3')}
${tl('Phần II · gộp dạng 2, 4, 6', `Xe đẩy hàng tổng khối lượng ${kg(50)} đang đứng yên trên sàn nằm ngang. Người đẩy xe bằng lực nằm ngang ${N(80)} trong ${s_(4)} rồi buông tay. Lực ma sát cản xe luôn bằng ${N(30)}.`
  + p2([`Trong lúc đẩy, gia tốc của xe có độ lớn ${ms2('1{,}6')}.`,
        `Lúc buông tay, vận tốc của xe là ${ms(4)}.`,
        `Sau khi buông tay, gia tốc của xe có độ lớn ${ms2('0{,}6')}, ngược chiều chuyển động.`,
        `Từ lúc buông tay đến khi dừng, xe đi thêm được xấp xỉ ${mm('13{,}3')}.`]), lines(5))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: C &nbsp;|&nbsp; D2: 2,0 &nbsp;|&nbsp; D3: B &nbsp;|&nbsp; D4: 20 &nbsp;|&nbsp; D5: B &nbsp;|&nbsp; D6: 500 &nbsp;|&nbsp; Tổng hợp: a) Sai · b) Đúng · c) Đúng · d) Đúng</div>
${foot(9)}</section>`;
};
