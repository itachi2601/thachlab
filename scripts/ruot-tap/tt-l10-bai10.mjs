// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs, tt-l10-bai8.mjs) cho VL10 Bài 10 · Sự rơi tự do (lesson 55).
// Nội dung theo content/lesson-samples/l10-su-roi-tu-do/theory.src.html (bản khớp SGK KNTT 17/12: mở bài tờ giấy – hòn bi, ba lần thả + ống Newton,
// dây dọi + video quay chậm, công thức, bảng g theo vĩ độ, cổng quang (số liệu tính lại từ build_figs.py: TAU = 0,003 s), ba bẫy, bài toán mẫu chậu hoa)
// + scripts/data/bai-tap-mau/55.json (5 dạng). Bài không có PhET → QR trỏ hai video thí nghiệm dựng lại của bài (dây dọi, cổng quang).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai10.mjs → out/ruot-tap-vl10-bai10-tomtat.pdf
import { hinhL10b10 as H } from './hinh-l10-bai10.mjs';

export const traTT = 'rơi tự do 1·1 · ba lần thả, ống Newton 1·2 · đặc điểm 2·1 · dây dọi 2·2 · công thức 2·3 · gia tốc g 3·1 · cổng quang 3·2 · bẫy 3·3 · bài toán mẫu 3·4 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  // Ví dụ: dòng lấp đáy trang tối đa +1 so với bài giải mẫu (câu Phần I k = 0: không thêm)
  const vd = (phan, de, k) => T.vd(phan, de, k).replace('class="mau gian"', `class="mau gian" data-gian="${k ? 1 : 0}"`);
  const nw = (s) => `<span class="nw">${s}</span>`;
  const sm = (fig, w = 36) => fig.replace('<figure class="fig"', `<figure class="fig" style="width:${w}mm;justify-self:end"`);
  const u = (s) => nw(m(s));
  const ms = (x) => u(`${x}\\ \\mathrm{m/s}`), mm = (x) => u(`${x}\\ \\mathrm m`), sec = (x) => u(`${x}\\ \\mathrm s`), ms2 = (x) => u(`${x}\\ \\mathrm{m/s^2}`);
  const g10 = `lấy ${u('g=10\\ \\mathrm{m/s^2}')}`, g98 = `lấy ${u('g=9{,}8\\ \\mathrm{m/s^2}')}`;
  const kc = 'Bỏ qua lực cản của không khí';
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (Câu 1–6), số tính lại theo build_figs.py; không in đáp án
  const ktn = ktnTu({
    1: { de: 'Chuyển động nào được coi là rơi tự do?', ops: ['Hòn bi thép được thả rơi thẳng từ mép bàn xuống sàn.', 'Chiếc lá rơi từ cành cây.', 'Người nhảy dù rơi sau khi đã bung dù.', 'Tờ giấy A4 để phẳng rơi xuống sàn.'], doc: true },
    2: { de: `Hòn đá được thả rơi tự do tại nơi có ${u('g=9{,}8\\ \\mathrm{m/s^2}')}. Sau ${sec(3)}, vận tốc và quãng đường đã rơi là`, ops: [`${ms('29{,}4')} và ${mm('88{,}2')}.`, `${ms('29{,}4')} và ${mm('14{,}7')}.`, `${ms('9{,}8')} và ${mm('44{,}1')}.`, `${ms('29{,}4')} và ${mm('44{,}1')}.`], doc: true },
    3: { de: 'Năm 1971, trên Mặt Trăng (không có không khí), phi hành gia David Scott thả cùng lúc một cái búa và một chiếc lông chim từ cùng độ cao. Kết quả là', ops: ['Búa chạm đất trước, vì nặng hơn mấy chục lần.', 'Lông chim lơ lửng, vì trên Mặt Trăng không có trọng lực.', 'Lông chim chạm đất sau, nhưng chênh ít hơn trên Trái Đất.', 'Hai vật chạm đất cùng lúc.'], doc: true },
    4: { de: `Vật rơi tự do tại nơi có ${u('g=9{,}8\\ \\mathrm{m/s^2}')}. Quãng đường vật rơi trong giây thứ 2 là`, ops: [mm('19{,}6'), mm('14{,}7'), mm('9{,}8'), mm('4{,}9')] },
    5: { de: `Thả viên bi từ độ cao ${m('h')}, bi chạm đất sau ${sec('0{,}6')}. Thả từ độ cao ${m('4h')} tại cùng nơi, thời gian rơi là`, ops: [sec('2{,}4'), sec('9{,}6'), sec('1{,}2'), sec('0{,}85')] },
    6: { de: `Một vật rơi tự do, chạm đất với vận tốc ${ms(25)}. Lấy ${u('g=10\\ \\mathrm{m/s^2}')}. Vật được thả từ độ cao`, ops: [mm('31{,}25'), mm('62{,}5'), mm('2{,}5'), mm('1{,}25')] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, rơi trong không khí và rơi tự do, thí nghiệm ba lần thả -->
<section class="page">
${head('BÀI 10 · SỰ RƠI TỰ DO', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu được thế nào là <b>rơi tự do</b> và các <b>đặc điểm</b> của nó</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính <b>thời gian, quãng đường, vận tốc</b> khi rơi tự do</div>
<div style="margin:.3mm 0"><span class="ck"></span>Nêu được <b>gia tốc rơi tự do</b> ${m('g')} phụ thuộc vào gì</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Vo chặt một tờ giấy A4 thành viên tròn, rồi thả cùng lúc với hòn bi thép từ độ cao khoảng ${mm('1{,}5')}. Điều gì xảy ra?</p>
<div class="opt"><span class="b">A</span><span>Hòn bi chạm sàn trước rõ rệt, vì nó nặng hơn nhiều lần</span></div>
<div class="opt"><span class="b">B</span><span>Viên giấy rơi chậm như tờ giấy phẳng, vì khối lượng không đổi</span></div>
<div class="opt"><span class="b">C</span><span>Hai vật chạm sàn gần như cùng lúc</span></div>
<div class="opt"><span class="b">D</span><span>Viên giấy chạm sàn trước, vì nó nhẹ hơn</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.giayBi('Thả cùng lúc từ cùng độ cao 1,5 m.')}</div>
<h3><i>3</i>Rơi trong không khí và rơi tự do</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Trong không khí, vật nào chịu <b>lực cản</b> của không khí <b>bé hơn</b> (so với trọng lượng của nó) thì rơi nhanh hơn. Bỏ hết không khí: mọi vật rơi nhanh như nhau.</li>
</ul></div>
<div class="chot"><b>Rơi tự do</b>: sự rơi của vật khi <b>trọng lực là lực duy nhất</b> tác dụng lên nó. Lực cản rất bé so với trọng lượng thì sự rơi trong không khí cũng xem như rơi tự do.</div>
<h3><i>4</i>Thí nghiệm: ba lần thả và ống Newton</h3>${tag('1·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Làm:</b> (1) thả cùng lúc tờ giấy phẳng và quyển sách; (2) đặt tờ giấy (nhỏ hơn bìa sách) nằm phẳng trên quyển sách rồi thả; (3) vo tròn tờ giấy, thả cùng hòn bi; (4) thả hai bi cùng cỡ, một bằng sắt, một bằng thuỷ tinh.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Quan sát:</b> (1) sách chạm sàn trước; (2) tờ giấy rơi sát theo sách, không tách ra; (3) và (4): tự thả thử ở nhà, so với ô Dự đoán.</li>
</ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Rút ra:</b> nhanh hay chậm do lực cản so với trọng lượng. Ở (2), quyển sách “che gió” nên tờ giấy nhẹ vẫn rơi nhanh như sách.</li>
<li>Trong <b>ống Newton</b> đã hút hết không khí, lông chim và hòn bi rơi như nhau.</li>
</ul></div>${H.ongNewton()}</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: đặc điểm, thí nghiệm dây dọi, công thức -->
<section class="page">
${head('ĐẶC ĐIỂM · CÔNG THỨC RƠI TỰ DO')}
<h3><i>1</i>Đặc điểm của chuyển động rơi tự do</h3>${tag('2·1')}
<div class="chot"><div><b>Phương:</b> thẳng đứng (phương của dây dọi).</div><div><b>Chiều:</b> từ trên xuống dưới.</div><div><b>Tính chất:</b> chuyển động thẳng nhanh dần đều.</div></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Dây dọi</b> dùng để thử tường có thẳng đứng, kết hợp êke để thử sàn có nằm ngang.</li>
</ul></div>
<h3><i>2</i>Thí nghiệm: dây dọi và video quay chậm</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 32mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> treo dây dọi cạnh thước dài ${mm('1{,}5')} dựng đứng. Thả hòn bi sát dây, quay video chậm. Dừng hình mỗi ${sec('0{,}1')}, đánh dấu vị trí bi (số liệu minh hoạ).</li>
<li><b>Quan sát:</b> bi rơi dọc theo dây dọi; các khoảng giữa hai vị trí liền nhau <b>dài dần</b>.</li>
</ul></div>${H.dayDoi('Chấm: vị trí bi sau mỗi 0,1 s.')}</div>
<table class="gon"><tr><th>${m('t')} (s)</th><td>0</td><td>0,1</td><td>0,2</td><td>0,3</td><td>0,4</td><td>0,5</td></tr>
<tr><th>Vị trí (cm)</th><td>0</td><td>4,9</td><td>19,6</td><td>44,1</td><td>78,4</td><td>122,5</td></tr>
<tr><th>Khoảng (cm)</th><td>—</td><td>4,9</td><td>14,7</td><td>24,5</td><td>34,3</td><td>44,1</td></tr></table>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Rút ra:</b> mỗi khoảng dài hơn khoảng trước đúng ${u('9{,}8\\ \\mathrm{cm}')}, tức vận tốc tăng đều: <b>nhanh dần đều</b>. Phần dài thêm bằng ${m('gT^2')}, với ${u('T=0{,}1\\ \\mathrm s')}.</li>
<li>Các khoảng rơi liên tiếp tỉ lệ ${m('1:3:5:7:9')}.</li>
</ul></div>
<h3><i>3</i>Công thức rơi tự do</h3>${tag('2·3')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Gốc toạ độ tại điểm thả, <b>chiều dương hướng xuống</b>, gốc thời gian lúc thả. Thay ${u('v_0=0')}, ${u('a=g')} vào công thức Bài 9; vật không đổi chiều nên quãng đường ${m('s')} bằng độ dịch chuyển.</li>
</ul></div>
<div class="fx"><div class="ten">Công thức rơi tự do</div>
<div class="fxl">${m('\\begin{aligned}v&=gt\\\\ s&=\\tfrac12 gt^2\\\\ v^2&=2gs\\end{aligned}')}</div>
<div class="fxl">Khi chạm đất (${u('s=h')}): ${m('t=\\sqrt{\\dfrac{2h}{g}}')}, &nbsp; ${m('v=\\sqrt{2gh}')}</div>
<ul class="dn"><li><span class="ky">${m('v')}</span><span>vận tốc của vật lúc ${m('t')} (m/s)</span></li><li><span class="ky">${m('g')}</span><span>gia tốc rơi tự do (m/s²)</span></li><li><span class="ky">${m('t')}</span><span>thời gian rơi kể từ lúc thả (s)</span></li><li><span class="ky">${m('s')}</span><span>quãng đường đã rơi (m)</span></li><li><span class="ky">${m('h')}</span><span>độ cao thả, tức quãng đường rơi tới đất (m)</span></li></ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>${m('g')} là phần vận tốc <b>tăng thêm sau mỗi giây</b>: rơi được ${m('n')} giây thì ${u('v=n\\cdot g')}.</li>
</ul></div>
<div class="vd"><b>Ví dụ:</b> thả viên bi từ độ cao ${mm('7{,}2')}, ${g10}:<div>${u('t=\\sqrt{\\dfrac{2\\cdot7{,}2}{10}}=1{,}2\\ \\mathrm s')};</div><div>${u('v=gt=10\\cdot1{,}2=12\\ \\mathrm{m/s}')}; kiểm lại ${u('v^2=144=2\\cdot10\\cdot7{,}2')}.</div></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Mẹo nhớ</b> với ${u('g=10\\ \\mathrm{m/s^2}')}: rơi 1, 2, 3, 4 giây được 5 – 20 – 45 – 80 m.</li>
</ul></div>
${ktn([2])}
${foot(2)}</section>

<!-- TRANG 3: gia tốc rơi tự do, cổng quang, bẫy, bài toán mẫu -->
<section class="page">
${head('GIA TỐC RƠI TỰ DO · BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Gia tốc rơi tự do</h3>${tag('3·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Ở một nơi xác định trên Trái Đất, mọi vật rơi tự do có <b>cùng gia tốc</b> ${m('g')}, gọi là gia tốc rơi tự do (m/s²).</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>${m('g')} phụ thuộc <b>vĩ độ</b> và <b>độ cao</b>: càng gần địa cực ${m('g')} càng lớn; càng lên cao ${m('g')} càng nhỏ.</li>
<li>Gần mặt đất thường lấy ${u('g=9{,}8\\ \\mathrm{m/s^2}')}; bài tập hay làm tròn ${ms2(10)}.</li>
</ul></div>
<table class="gon"><tr><th>Nơi (ngang mặt biển)</th><td>Xích đạo</td><td>Vĩ độ 45°</td><td>Hai địa cực</td></tr>
<tr><th>${m('g')} (m/s²)</th><td>≈ 9,78</td><td>≈ 9,81</td><td>≈ 9,83</td></tr></table>
<h3><i>2</i>Thí nghiệm: đo g bằng cổng quang</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> nam châm điện giữ bi; ngắt điện thì bi rơi, đồng hồ hiện số bắt đầu đếm; bi qua cổng quang thì đồng hồ dừng. Đo ${m('t')} với ${m('s')} = 0,20; 0,40; 0,60; 0,80; 1,00 m.</li>
</ul></div>${H.congQuang('Cổng quang đặt ở mốc s.')}</div>
<table class="gon"><tr><th>${m('s')} (m)</th><td>0,20</td><td>0,40</td><td>0,60</td><td>0,80</td><td>1,00</td></tr>
<tr><th>${m('t')} (s)</th><td>0,205</td><td>0,289</td><td>0,353</td><td>0,407</td><td>0,455</td></tr>
<tr><th>${m('g=2s/t^2')}</th><td>9,52</td><td>9,58</td><td>9,63</td><td>9,66</td><td>9,66</td></tr></table>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Rút ra:</b> năm giá trị ${m('g')} sát nhau, gần ${ms2('9{,}8')}: tại một nơi, bi rơi với cùng một gia tốc (số liệu minh hoạ).</li>
<li>Mọi giá trị đều nhỏ hơn 9,8: nam châm nhả bi chậm một chút nên thời gian đo dư; quãng rơi càng ngắn, sai số càng lớn. Đo ở quãng rơi dài để giảm sai số.</li>
</ul></div>
<h3><i>3</i>Ba cái bẫy hay sập</h3>${tag('3·3')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Vật nặng rơi nhanh hơn.”</b> Nhanh hay chậm do lực cản, không do khối lượng. Không còn lực cản thì mọi vật có cùng gia tốc ${m('g')}.</span></div>
<div class="trap"><span><b>“Giây thứ n” lẫn với “n giây đầu”.</b> “Trong 3 giây đầu” là cả quãng từ lúc thả; “trong giây thứ 3” chỉ là quãng từ ${u('t=2\\ \\mathrm s')} đến ${u('t=3\\ \\mathrm s')}: lấy ${m('s_3-s_2')}. “Giây cuối” cũng vậy.</span></div>
<div class="trap"><span><b>“Độ cao gấp đôi thì thời gian gấp đôi.”</b> Quãng đường tăng theo ${m('t^2')}, nên thời gian rơi và vận tốc chạm đất chỉ tăng theo ${m('\\sqrt h')}.</span></div></div>
${ktn([3, 4, 5])}
<h3><i>4</i>Bài toán mẫu: chậu hoa rơi từ ban công</h3>${tag('3·4')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin-top:0">Một chậu hoa tuột khỏi móc ở ban công cao ${mm(20)} so với mặt đất và rơi thẳng xuống. ${kc}, ${g10}. Tính: a) thời gian rơi tới đất; b) vận tốc lúc chạm đất; c) quãng đường rơi trong giây cuối cùng.</p>
</div>${H.chauHoa('Gốc tại móc, chiều dương hướng xuống.')}</div>
<div class="tt-ly"><ul style="margin-top:0">
<li>“Tuột khỏi móc”: ${u('v_0=0')}; chạm đất khi ${u('s=h=20\\ \\mathrm m')}.</li>
<li>a) ${m('t=\\sqrt{\\dfrac{2h}{g}}=\\sqrt{\\dfrac{2\\cdot20}{10}}=2\\ \\mathrm s')}.</li>
<li>b) ${u('v=gt=10\\cdot2=20\\ \\mathrm{m/s}')}.</li>
<li>c) Trong ${sec(1)} đầu rơi ${u('\\tfrac12\\cdot10\\cdot1^2=5\\ \\mathrm m')}, nên giây cuối rơi ${u('20-5=15\\ \\mathrm m')}.</li>
<li>Tự kiểm: ${u('v^2=400=2gh')}; giây đầu 5 m, giây sau 15 m, đúng tỉ lệ ${m('1:3')}.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Đổi số:</b> thả từ ${mm(80)} (gấp 4 lần) thì ${u('t=\\sqrt{2\\cdot80/10}=4\\ \\mathrm s')}, chỉ gấp đôi (bẫy thứ ba).</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Đời sống:</b> vật rơi từ ban công cao ${mm(20)} chạm đất với ${ms(20)}, tức ${u('72\\ \\mathrm{km/h}')}. Vì thế không để chậu cây, đồ đạc ở mép lan can.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Đo độ sâu giếng:</b> thả hòn đá, bấm giờ tới lúc nghe tiếng “tõm”. Giếng thật hơi nông hơn số tính được, vì tiếng động cũng cần thời gian đi lên.</li>
</ul></div>
${ktn([6])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Vì sao trong không khí các vật rơi nhanh, chậm khác nhau?', 3)}
${cot('<b>2.</b> Rơi tự do là gì? Khi nào sự rơi trong không khí được coi là rơi tự do?', 4)}
${cot('<b>3.</b> Nêu ba đặc điểm (phương, chiều, tính chất) của chuyển động rơi tự do.', 3)}
${cot(`<b>4.</b> Viết công thức vận tốc, quãng đường và hệ thức không có thời gian (${m('v_0=0')}).`, 4)}
${cot(`<b>5.</b> Thời gian rơi và vận tốc chạm đất khi thả từ độ cao ${m('h')}?`, 3)}
${cot(`<b>6.</b> Gia tốc ${m('g')}: như nhau khi nào, phụ thuộc gì, thường lấy bao nhiêu?`, 4)}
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
<div class="fig-side" style="grid-template-columns:1fr 38mm"><div>${thuThach([
    ['★', `Quả táo rơi từ cành cao ${mm('3{,}2')}, ${g10}. Tính thời gian rơi và vận tốc chạm đất.`, 3],
    ['★★', `Một người buông thước dựng đứng, người kia bắt được sau khi thước rơi ${u('20\\ \\mathrm{cm}')}, ${g98}. Thời gian phản xạ của người bắt là bao nhiêu?`, 3],
    ['★★★', `Thả bi 1, đúng ${sec(1)} sau thả bi 2 từ cùng chỗ, ${g10}. Khi bi 2 đã rơi được ${m('t')} giây, hai bi cách nhau bao xa? Khoảng cách đó thay đổi thế nào theo thời gian?`, 5],
  ])}</div>${H.thuoc('Thước đo thời gian phản xạ (câu ★★).')}</div>
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-roi-tu-do-02-20261127.mp4', 'Dây dọi và video quay chậm', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-roi-tu-do-03-20261127.mp4', 'Đo g bằng cổng quang', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Biết thời gian rơi: tìm độ cao và vận tốc ★</h3>${tag('7·1')}
${vd('Phần I', `<div class="fig-side" style="grid-template-columns:1fr 36mm"><div>Một người thả nhẹ hòn đá từ mép một cây cầu xuống mặt sông và đo được thời gian rơi là ${sec('4{,}0')}. ${kc}, ${g98}. Mặt cầu cao bao nhiêu so với mặt sông?</div>${sm(H.cauSong('Thả nhẹ từ mép cầu.'))}</div>`
  + p1([mm('39{,}2'), mm('78{,}4'), mm('156{,}8'), mm('19{,}6')]), 0)}
${tl('Phần III', `Quả táo rơi tự do từ cành cây, chạm đất sau ${sec('0{,}6')}, ${g10}. Cành cây cao bao nhiêu mét so với mặt đất?`, lines(3) + p3())}
<h3><i>2</i>Dạng 2 · Quãng đường trong n giây đầu và trong giây thứ n ★★</h3>${tag('7·2')}
${vd('Phần II', `Một vật được thả rơi tự do từ đỉnh một cột cao ${mm(125)}. ${kc}, ${g10}.`
  + p2([`Vật chạm đất sau ${sec(5)}.`,
        `Quãng đường vật rơi trong ${sec(3)} đầu tiên là ${mm(25)}.`,
        `Quãng đường vật rơi trong giây thứ 3 là ${mm(25)}.`,
        `Quãng đường vật rơi trong giây cuối cùng là ${mm(40)}.`]), 5)}
${tl('Phần I', `Vật rơi tự do tại nơi có ${u('g=9{,}8\\ \\mathrm{m/s^2}')}. Quãng đường vật rơi trong giây thứ 4 là`
  + p1([mm('78{,}4'), mm('44{,}1'), mm('39{,}2'), mm('34{,}3')]), wl('Lời giải ngắn:', 2) + chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Biết quãng đường giây cuối: tìm thời gian rơi và độ cao ★★</h3>${tag('8·1')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Một viên sỏi được thả rơi tự do từ cửa sổ một toà nhà xuống sân. Trong giây cuối cùng trước khi chạm sân, viên sỏi rơi được ${mm('24{,}5')}. ${kc}, ${g98}. Cửa sổ cao bao nhiêu mét so với mặt sân?</div>${sm(H.toaNha('Quãng rơi trong giây cuối.'), 40)}</div>`, 4)}
${tl('Phần III', `Một vật rơi tự do; trong giây cuối cùng trước khi chạm đất, vật rơi được ${mm(35)}. ${kc}, ${g10}. Vật được thả từ độ cao bao nhiêu mét?`, lines(4) + p3())}
<h3><i>4</i>Dạng 4 · Rơi tự do kết hợp truyền âm: độ sâu của hang ★★★</h3>${tag('8·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Một người thả hòn đá rơi tự do vào một cái hang sâu. Sau ${sec('4{,}25')} kể từ lúc thả thì người đó nghe thấy tiếng hòn đá chạm đáy hang. Tốc độ truyền âm trong không khí là ${ms(320)}. ${kc}, ${g10}.</div>${sm(H.hang('Đá rơi xuống, tiếng động đi lên.'), 40)}</div>`
  + p2([`Thời gian hòn đá rơi tới đáy hang nhỏ hơn ${sec('4{,}25')}.`,
        `Độ sâu của hang là ${mm(80)}.`,
        `Âm truyền từ đáy hang lên tới người mất ${sec('0{,}25')}.`,
        `Nếu bỏ qua thời gian truyền âm, độ sâu tính ra lớn hơn độ sâu thật khoảng ${mm(10)}.`]), 6)}
${tl('Phần III', `Hòn đá rơi tự do ${sec('3{,}0')} thì chạm đáy giếng. Tốc độ truyền âm là ${ms(340)}, ${g10}. Kể từ lúc thả, sau bao nhiêu giây thì nghe tiếng đá chạm đáy (làm tròn đến hai chữ số sau dấu phẩy)?`, lines(4) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Hai vật thả cách nhau một khoảng thời gian ★★★</h3>${tag('9·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Từ đỉnh một cột cao ${mm(125)} thả rơi tự do viên bi A. Đúng ${sec(1)} sau, thả tiếp viên bi B từ cùng điểm đó. ${kc}, ${g10}. Xét lúc cả hai bi còn đang rơi.</div>${sm(H.haiBi('Bi A thả trước 1 s.'), 40)}</div>`
  + p2([`Khi bi A đã rơi được ${sec(3)} thì bi B đã rơi được ${sec(2)}.`,
        `Khi bi A đã rơi được ${sec(3)}, hai bi cách nhau ${mm(25)}.`,
        `Hiệu vận tốc ${m('v_A-v_B')} luôn bằng ${ms(10)}.`,
        'Khoảng cách giữa hai bi không đổi trong khi rơi.']), 5)}
${tl('Phần I', `Từ mái nhà cao ${mm(20)}, hai giọt nước lần lượt rơi tự do cách nhau ${sec('0{,}5')}, ${g10}. Khi giọt thứ nhất đã rơi được ${sec('1{,}5')}, hai giọt cách nhau`
  + p1([mm('11{,}25'), mm('5{,}00'), mm('6{,}25'), mm('1{,}25')]), wl('Lời giải ngắn:', 3) + chon())}
<h3><i>6</i>Bài tổng hợp: quả bóng rơi từ tầng thượng</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–3', `Một quả bóng nhỏ được thả rơi tự do từ tầng thượng một toà nhà, chạm đất với vận tốc ${ms(30)}. ${kc}, ${g10}.`
  + p2([`Thời gian quả bóng rơi là ${sec(3)}.`,
        `Tầng thượng cao ${mm(90)} so với mặt đất.`,
        `Trong giây cuối cùng, quả bóng rơi được ${mm(25)}.`,
        `Thả từ độ cao gấp 4 lần thì vận tốc chạm đất là ${ms(60)}.`]), lines(5))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 1,8 &nbsp;|&nbsp; D2: D &nbsp;|&nbsp; D3: 80 &nbsp;|&nbsp; D4: 3,13 &nbsp;|&nbsp; D5: C &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Đúng</div>
${foot(9)}</section>`;
};
