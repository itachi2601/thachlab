// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL10 Bài 32 · Lực hướng tâm và gia tốc hướng tâm (lesson 77).
// Nội dung theo content/lesson-samples/l10-luc-huong-tam/theory.src.html (bản khớp SGK KNTT 17/12) + scripts/data/bai-tap-mau/77.json (5 dạng).
// Không có PhET trong bài → QR trỏ hai video thí nghiệm của bài (đồng xu trên bàn xoay, nút cao su quay trên đầu ống).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026 (π lấy 3,14 hay π máy tính đều ra cùng kết quả đã làm tròn).
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai32.mjs → out/ruot-tap-vl10-bai32-tomtat.pdf
import { hinhL10b32 as H } from './hinh-l10-bai32.mjs';

export const traTT = 'gia tốc hướng tâm 1·1 · lực hướng tâm 2·1 · nút cao su 2·2 · bẫy 3·1 · bài mẫu 3·2 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const aht = m('a_{\\mathrm{ht}}'), Fht = m('F_{\\mathrm{ht}}'), om = m('\\omega');
  const g10 = nw(m('g=10\\ \\mathrm{m/s^2}'));
  const pi = nw(m('\\pi\\approx3{,}14'));
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (Câu 1–6), không in đáp án
  const ktn = ktnTu({
    1: { de: 'Vẫn khúc cua ấy, xe chạy với tốc độ gấp đôi. Gia tốc hướng tâm của xe', ops: ['không đổi, vì vẫn khúc cua ấy.', 'tăng gấp đôi.', 'giảm còn một nửa.', 'tăng gấp bốn.'] },
    2: { de: 'Vệ tinh chuyển động tròn đều quanh Trái Đất. Lực đóng vai lực hướng tâm của vệ tinh là', ops: ['lực đẩy của động cơ vệ tinh chĩa vào tâm.', 'lực hấp dẫn của Trái Đất lên vệ tinh.', 'không lực nào, vệ tinh bay nhờ quán tính.', 'hợp của lực hấp dẫn và lực li tâm.'], doc: true },
    3: { de: 'Một cục tẩy nằm trên đĩa bàn xoay, quay đều cùng đĩa, không trượt. Các lực tác dụng lên cục tẩy là', ops: [`${m('\\vec P')}, ${m('\\vec N')} và ma sát nghỉ hướng vào tâm.`, `${m('\\vec P')}, ${m('\\vec N')}, ma sát nghỉ hướng vào tâm và lực hướng tâm.`, `${m('\\vec P')}, ${m('\\vec N')} và lực li tâm hướng ra ngoài.`, `${m('\\vec P')}, ${m('\\vec N')} và ma sát nghỉ theo chiều quay.`], doc: true },
    4: { de: 'Xe rẽ trái gấp, người ngồi trong xe bị dồn vào cửa bên phải. Giải thích đúng là', ops: ['lực li tâm đẩy người văng ra phía ngoài khúc cua.', 'ghế và cửa xe sinh ra lực kéo người sang phải.', 'người giữ hướng đi thẳng cũ, còn xe rẽ trái dồn vào.', 'lực hướng tâm của xe khi rẽ hướng ra phía ngoài.'], doc: true },
    5: { de: `Chiếc đĩa CD quay đều trong ổ đọc. Điểm A trên mặt đĩa cách tâm ${nw('4 cm')}, điểm B cách tâm ${nw('2 cm')}. So sánh gia tốc hướng tâm:`, ops: [m('a_A=a_B'), m('a_A=2a_B'), m('a_A=\\tfrac12 a_B'), m('a_A=4a_B')] },
    6: { de: `Ô tô ${nw('1000 kg')} chạy đều ${nw('72 km/h')} qua khúc cua phẳng bán kính ${nw('40 m')}. Lực ma sát nghỉ cần có để xe đi đúng đường cong là`, ops: [m('10\\,000\\ \\mathrm N'), m('129\\,600\\ \\mathrm N'), m('500\\ \\mathrm N'), m('10\\ \\mathrm N')] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, gia tốc hướng tâm -->
<section class="page">
${head('BÀI 32 · LỰC HƯỚNG TÂM VÀ GIA TỐC HƯỚNG TÂM', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Phân biệt <b>tốc độ</b> và <b>vận tốc</b>; nêu gốc, phương, chiều, độ lớn của <b>gia tốc hướng tâm</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Chỉ ra lực nào đóng vai <b>lực hướng tâm</b>; tính ${Fht}</div>
<div style="margin:.3mm 0"><span class="ck"></span>Gỡ ba hiểu lầm về lực hướng tâm và “lực li tâm”</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Ô tô vào khúc cua tròn, kim đồng hồ tốc độ đứng yên ở ${nw('36 km/h')} suốt khúc cua. Trong lúc qua cua, xe có gia tốc không? Nếu có, gia tốc hướng về đâu?</p>
<div class="opt"><span class="b">A</span><span>Không có, vì kim tốc độ đứng yên</span></div>
<div class="opt"><span class="b">B</span><span>Có, hướng theo chiều xe đang chạy</span></div>
<div class="opt"><span class="b">C</span><span>Có, hướng vào phía trong khúc cua</span></div>
<div class="opt"><span class="b">D</span><span>Có, hướng ra phía ngoài khúc cua</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.khucCua('Tốc độ không đổi suốt khúc cua.')}</div>
<h3><i>3</i>Hướng vận tốc đổi nên có gia tốc hướng tâm</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li>Gia tốc đo độ biến đổi của <b>vectơ vận tốc</b>, cả độ lớn lẫn hướng. Tròn đều: tốc độ giữ nguyên, hướng đổi liên tục, nên <b>vẫn có gia tốc</b>.</li>
<li>Hiệu ${m('\\Delta\\vec v=\\vec v_2-\\vec v_1')} của hai lúc gần nhau song song với bán kính ở điểm giữa hai vị trí, chĩa vào tâm.</li>
<li><b>Gia tốc hướng tâm</b> đặc trưng cho sự thay đổi về hướng của vận tốc.</li>
<li><b>Gốc</b> tại vật · <b>phương</b> trùng bán kính, vuông góc với vận tốc · <b>chiều</b> luôn hướng vào tâm.</li>
</ul></div>${H.deltaVTT()}</div>
<div class="fx"><div class="ten">Gia tốc hướng tâm</div>
<div class="fxl">${m('a_{\\mathrm{ht}}=\\dfrac{v^2}{r}=\\omega^2 r')}</div>
<ul class="dn"><li><span class="ky">${aht}</span><span>gia tốc hướng tâm (${m('\\mathrm{m/s^2}')})</span></li><li><span class="ky">${m('v')}</span><span>tốc độ của vật (m/s)</span></li><li><span class="ky">${m('r')}</span><span>bán kính quỹ đạo (m)</span></li><li><span class="ky">${om}</span><span>tốc độ góc (rad/s); ${m('v=\\omega r')} (Bài 31)</span></li></ul></div>
<div class="vd"><b>Ví dụ:</b> lồng vắt máy giặt quay 600 vòng/phút: ${m('f=10')} vòng/s, ${m('\\omega=2\\pi f\\approx62{,}8\\ \\mathrm{rad/s}')}. Thành lồng cách trục ${m('r=0{,}20\\ \\mathrm m')} nên ${m('a_{\\mathrm{ht}}=\\omega^2 r\\approx790\\ \\mathrm{m/s^2}')}, gấp khoảng 80 lần ${m('g')}.</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: lực hướng tâm, thí nghiệm đồng xu, thí nghiệm nút cao su -->
<section class="page">
${head('LỰC HƯỚNG TÂM · ĐO THỬ F = mv²/r')}
<h3><i>1</i>Lực hướng tâm: tên gọi một vai, không phải lực mới</h3>${tag('2·1')}
<div class="tt-ly">
<ul style="margin-top:0">
<li>Vật chuyển động tròn đều luôn chịu một lực, hoặc hợp lực, chỉ vào tâm quỹ đạo; lực đó gọi là <b>lực hướng tâm</b>. Đây không phải loại lực mới mà là một lực đã học hoặc hợp lực của chúng.</li>
</ul>
<div class="fx"><div class="ten">Lực hướng tâm</div>
<div class="fxl">${m('F_{\\mathrm{ht}}=m\\,a_{\\mathrm{ht}}=m\\dfrac{v^2}{r}=m\\,\\omega^2 r')}</div>
<ul class="dn"><li><span class="ky">${Fht}</span><span>lực (hợp lực) hướng tâm (N)</span></li><li><span class="ky">${m('m')}</span><span>khối lượng của vật (kg)</span></li></ul></div>
<div class="vd"><b>Ví dụ:</b> hành khách ${nw('50 kg')} trên xe ${nw('10 m/s')} qua cua bán kính ${nw('25 m')}: ${m('F_{\\mathrm{ht}}=50\\cdot\\dfrac{10^2}{25}=200\\ \\mathrm N')}, do ghế và cửa xe đẩy người vào trong.</div>
<table class="gon"><tr><th style="width:62mm">Tình huống</th><th>Lực đóng vai lực hướng tâm</th></tr>
<tr><td>Mặt Trăng, vệ tinh quanh Trái Đất</td><td>lực hấp dẫn của Trái Đất</td></tr>
<tr><td>Ô tô qua cua trên đường phẳng</td><td>ma sát nghỉ giữa lốp và mặt đường</td></tr>
<tr><td>Vật quay bằng dây trên bàn nhẵn</td><td>lực căng dây</td></tr></table>
</div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Thí nghiệm đồng xu trên bàn xoay</b> (xu cách tâm ${nw('10 cm')}, quay chậm rồi nhanh dần): quay chậm, xu đi theo đĩa; quay đủ nhanh, xu trượt ra. Lực giữ xu đi vòng là <b>ma sát nghỉ</b>; khi ${m('m\\omega^2 r')} vượt ma sát nghỉ lớn nhất, xu trượt.</li>
</ul></div>
${ktn([2])}
<h3><i>2</i>Đo thử: nút cao su quay trên đầu ống</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Bố trí:</b> nút ${nw(m('m=0{,}050\\ \\mathrm{kg}'))} buộc dây luồn qua ống, đầu dưới treo quả nặng ${m('M')}; kẹp giữ đoạn dây ${nw(m('r=0{,}50\\ \\mathrm m'))}.</li>
<li><b>Làm:</b> quay nút cho kẹp đứng yên sát miệng ống, bấm giờ 10 vòng ${m('t_{10}')} với ${nw(m('M=0{,}10;\\ 0{,}20;\\ 0{,}30\\ \\mathrm{kg}'))}.</li>
<li><b>Rút ra:</b> lực căng dây bằng ${m('Mg')}, thành phần nằm ngang của nó đóng vai lực hướng tâm. Dây chếch góc ${m('\\varphi')} với ${m('\\sin\\varphi=m/M')}; ${m('R=r\\cos\\varphi')}, ${m('T=t_{10}/10')}, ${m('v=2\\pi R/T')}; so ${m('Mg\\cos\\varphi')} với ${m('mv^2/R')}.</li>
</ul></div>${H.nutCaoSu('Quả nặng M đứng yên, nút m quay tròn.')}</div>
<table class="gon"><tr><th>${m('Mg')} (N)</th><th>${m('\\varphi')}</th><th>${m('t_{10}')} (s)</th><th>${m('Mg\\cos\\varphi')} (N)</th><th>${m('mv^2/R')} (N)</th></tr>
<tr><td>0,98</td><td>30°</td><td>10,2</td><td>0,85</td><td>0,82</td></tr>
<tr><td>1,96</td><td>14,5°</td><td>7,0</td><td>1,90</td><td>1,95</td></tr>
<tr><td>2,94</td><td>9,6°</td><td>5,7</td><td>2,90</td><td>3,00</td></tr></table>
<div style="margin:.6mm 0 0"><b>Kết luận:</b> hai cột lực lệch dưới 4 %, ${m('F_{\\mathrm{ht}}=mv^2/R')} được xác nhận (số liệu minh hoạ, ${m('g=9{,}8\\ \\mathrm{m/s^2}')}).</div>
${foot(2)}</section>

<!-- TRANG 3: ba cái bẫy, bài toán mẫu -->
<section class="page">
${head('BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>Vẽ thêm “lực hướng tâm” bên cạnh các lực khác.</b> Đó là tên vai của một lực đã có; vẽ thêm là đếm một lực hai lần.</span></div>
<div class="trap"><span><b>“Lực li tâm làm vật văng ra.”</b> Không vật nào gây ra lực ấy; bị xô ra khi xe vào cua là do quán tính. Mất lực hướng tâm, vật bay theo <b>tiếp tuyến</b>; lực hướng tâm không đủ thì vật rời xa tâm (<b>chuyển động li tâm</b>).</span></div>
<div class="trap"><span><b>“${m('r')} lớn thì ${aht} nhỏ.”</b> <b>Cùng ${m('v')}</b> thì ${m('a=v^2/r')}, ${m('r')} lớn ${m('a')} nhỏ; <b>cùng ${om}</b> (mọi điểm trên một vật quay) thì ${m('a=\\omega^2 r')}, ${m('r')} lớn ${m('a')} lớn.</span></div></div>
${ktn([3, 4, 5])}
<h3><i>2</i>Bài toán mẫu: ô tô qua khúc cua</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin-top:0">Ô tô ${nw('1200 kg')} chạy đều ${nw('36 km/h')} qua khúc cua tròn bán kính ${nw('50 m')} trên đường nằm ngang. Ma sát nghỉ lớn nhất bằng ${m('0{,}5')} lần trọng lượng xe; ${g10}. Tính lực hướng tâm. Xe có trượt không? Tốc độ lớn nhất để qua cua an toàn?</p>
<ul>
<li>${m('v=36/3{,}6=10\\ \\mathrm{m/s}')}; đường ngang nên ${m('\\vec P')}, ${m('\\vec N')} triệt tiêu, <b>ma sát nghỉ</b> là lực hướng tâm.</li>
<li>${m('F_{\\mathrm{ht}}=mv^2/r=1200\\cdot10^2/50=2400\\ \\mathrm N')}.</li>
<li>${m('F_{\\max}=0{,}5\\,mg=6000\\ \\mathrm N>2400\\ \\mathrm N')}: xe không trượt.</li>
<li>${m('mv_{\\max}^2/r=0{,}5\\,mg\\Rightarrow v_{\\max}=\\sqrt{0{,}5\\,gr}=\\sqrt{250}\\approx15{,}8\\ \\mathrm{m/s}\\approx57\\ \\mathrm{km/h}')}; ${m('m')} triệt tiêu, xe nặng hay nhẹ cùng tốc độ giới hạn.</li>
</ul></div>${H.xeSau('Nhìn từ phía sau, tâm cua ở bên trái.')}</div>
${ktn([6])}
<h3><i>3</i>Đời sống</h3>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Đường đua ở khúc cua</b> làm nghiêng: phản lực có thành phần hướng vào tâm cua, bớt dựa vào ma sát.</li>
<li><b>Máy giặt vắt:</b> lực bám không đủ giữ giọt nước đi vòng, nước bay theo tiếp tuyến qua lỗ lồng.</li>
</ul></div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Vì sao chuyển động tròn đều có gia tốc dù tốc độ không đổi?', 4)}
${cot('<b>2.</b> Gốc, phương, chiều, độ lớn, đơn vị của gia tốc hướng tâm.', 5)}
${cot('<b>3.</b> Lực hướng tâm là gì? Có phải loại lực mới? Nêu ba ví dụ.', 5)}
${cot('<b>4.</b> Thí nghiệm nút cao su: lực nào đóng vai lực hướng tâm? Kiểm chứng thế nào?', 4)}
${cot(`<b>5.</b> Dây đứt, vật bay theo hướng nào? “Lực li tâm” có làm vật văng ra? ${m('r')} tăng thì ${aht} tăng hay giảm?`, 5)}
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
    ['★', `Xe chạy ${nw('20 m/s')} qua cua bán kính ${nw('100 m')}. Gia tốc hướng tâm bằng bao nhiêu?`, 2],
    ['★★', `Đồng xu cách tâm bàn xoay ${nw('10 cm')}, bàn quay ${nw('30 vòng/phút')}; ma sát nghỉ lớn nhất bằng 0,3 lần trọng lượng xu; ${g10}, ${pi}. Xu có trượt không? Đặt xa tâm nhất bao nhiêu thì xu còn đứng yên?`, 4],
    ['★★★', `Trạm vũ trụ bay tròn ở độ cao ${nw('400 km')} (bán kính Trái Đất ${nw('6400 km')}) với tốc độ ${nw('7,7 km/s')}. Tính ${aht}. Phi hành gia “lơ lửng” có phải vì hết trọng lực?`, 4],
  ])}</div>${H.traiDat()}</div>
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['https://youtu.be/WdcfWf07UIg?t=30', 'Đồng xu trên bàn xoay', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    ['https://youtu.be/Bc9vp2M5Mk0?t=28', 'Nút cao su quay', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Vận tốc đổi hướng nên có gia tốc hướng tâm ★</h3>${tag('7·1')}
${vd('Phần I', `Một hòn bi buộc vào đầu sợi dây nhẹ, đầu kia giữ cố định tại ${m('O')}. Hòn bi chuyển động tròn đều trên mặt bàn nhẵn nằm ngang với tốc độ ${nw('2,0 m/s')}, bán kính quỹ đạo ${nw(m('r=0{,}50\\ \\mathrm m'))}. Gia tốc của hòn bi`
  + p1(['bằng 0 vì tốc độ không đổi.', `có độ lớn ${nw('4,0 m/s²')}, hướng vào ${m('O')}.`, `có độ lớn ${nw('8,0 m/s²')}, hướng vào ${m('O')}.`, `có độ lớn ${nw('8,0 m/s²')}, cùng hướng vận tốc.`]), 0)}
${tl('Phần I', `Xe đồ chơi chạy tròn đều trên ray bán kính ${nw('0,80 m')} với tốc độ ${nw('0,40 m/s')}. Phát biểu nào sau đây <b>đúng</b>?`
  + p1(['Vận tốc của xe không đổi.', `Gia tốc của xe bằng ${nw('0,50 m/s²')}.`, 'Gia tốc của xe vuông góc với vận tốc.', 'Gia tốc của xe cùng hướng chuyển động.']), chon())}
<h3><i>2</i>Dạng 2 · Gia tốc hướng tâm từ chu kì và bán kính ★</h3>${tag('7·2')}
${vd('Phần III', `Một vòng quay công viên bán kính ${nw('15 m')} quay đều, mỗi vòng hết ${nw('40 s')}. Một khách ngồi trong cabin ở mép vòng; ${pi}. Gia tốc hướng tâm của khách bằng bao nhiêu ${m('\\mathrm{m/s^2}')}? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, 3)}
${tl('Phần III', `Máy li tâm quay ${nw('3000 vòng/phút')}, ống nghiệm cách trục ${nw('10 cm')}; ${pi}. Gia tốc hướng tâm của ống nghiệm là ${m('x\\cdot10^{3}\\ \\mathrm{m/s^2}')}. Tìm ${m('x')} <i>(làm tròn kết quả đến chữ số hàng phần mười)</i>.`, lines(2) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Giữ nguyên ${om} hay giữ nguyên ${m('v')} ★★</h3>${tag('8·1')}
${vd('Phần II', `Một quạt trần quay đều với tốc độ góc ${nw(m('\\omega=20\\ \\mathrm{rad/s}'))}. Điểm ${m('A')} cách trục quay ${nw('10 cm')}, điểm ${m('B')} ở đầu cánh cách trục ${nw('30 cm')}. Hai xe máy cùng chạy đều ${nw('10 m/s')} qua hai khúc cua tròn bán kính ${nw(m('r_1=20\\ \\mathrm m'))} và ${nw(m('r_2=40\\ \\mathrm m'))}.`
  + p2([`Hai điểm ${m('A')} và ${m('B')} có cùng tốc độ góc.`,
        `Gia tốc hướng tâm của ${m('B')} gấp 3 lần gia tốc hướng tâm của ${m('A')}.`,
        'Xe trên khúc cua bán kính nhỏ hơn có gia tốc hướng tâm nhỏ hơn.',
        `Xe thứ nhất tăng tốc độ lên ${nw('12 m/s')} trên khúc cua ${m('r_1')} thì gia tốc hướng tâm tăng 1,2 lần.`]), 4)}
${tl('Phần III', `Một đĩa quay đều với tốc độ góc ${nw(m('3{,}5\\ \\mathrm{rad/s}'))}. Điểm ${m('M')} cách tâm ${nw('5,0 cm')}, điểm ${m('N')} cách tâm ${nw('15 cm')}. Gia tốc hướng tâm của ${m('N')} bằng bao nhiêu ${m('\\mathrm{m/s^2}')}? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(2) + p3())}
<h3><i>4</i>Dạng 4 · Lực nào đóng vai lực hướng tâm ★★</h3>${tag('8·2')}
${vd('Phần III', `Một vật nhỏ khối lượng ${nw('50 g')} đặt trên đĩa nằm ngang, cách trục quay ${nw('20 cm')}. Đĩa quay đều ${nw('60 vòng/phút')}, vật nằm yên so với đĩa; ${pi}. Lực ma sát nghỉ do đĩa tác dụng lên vật bằng bao nhiêu niutơn? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, 4)}
${tl('Phần I', `Quả cầu ${nw('200 g')} buộc vào sợi dây, quay tròn đều trên mặt bàn nằm ngang nhẵn với bán kính ${nw('0,50 m')}, tốc độ ${nw('3,0 m/s')}. Lực đóng vai lực hướng tâm của quả cầu và độ lớn của nó là`
  + p1(['trọng lực, 2,0 N.', 'lực căng dây, 3,6 N.', 'lực căng dây, 1,2 N.', 'lực li tâm, 3,6 N.']), chon())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Lực hướng tâm so với ma sát nghỉ cực đại ★★★</h3>${tag('9·1')}
${vd('Phần III', `Một mô tô cùng người lái có tổng khối lượng ${nw('200 kg')} chạy đều ${nw('54 km/h')} vào một đoạn đường vòng nằm ngang. Khi đường ướt, lực ma sát nghỉ cực đại giữa lốp và mặt đường bằng ${m('0{,}30')} lần trọng lượng; ${g10}; ${nw('1 m/s = 3,6 km/h')}. Bán kính cong nhỏ nhất của đường vòng để xe không trượt khi đường ướt là bao nhiêu mét?`, 6)}
${tl('Phần III', `Ô tô ${nw('1000 kg')} qua khúc cua phẳng bán kính ${nw('40 m')}; lực ma sát nghỉ cực đại bằng ${m('0{,}50')} lần trọng lượng xe; ${g10}; ${nw('1 m/s = 3,6 km/h')}. Tốc độ lớn nhất để xe qua cua an toàn bằng bao nhiêu km/h? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, lines(4) + p3())}
<h3><i>6</i>Bài tổng hợp: đồng xu trên bàn xoay</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–5', `<div class="fig-side" style="grid-template-columns:1fr 36mm"><div>Một đồng xu đặt trên mặt bàn xoay nằm ngang, cách tâm ${nw('12 cm')}. Bàn quay đều ${nw('45 vòng/phút')}. Lực ma sát nghỉ cực đại giữa xu và mặt bàn bằng ${m('0{,}40')} lần trọng lượng xu; ${g10}, ${pi}.</div>${H.xuTT('')}</div>`
  + p2(['Xu có gia tốc hướng vào tâm bàn; lực ma sát nghỉ của mặt bàn đóng vai lực hướng tâm.',
        `Gia tốc hướng tâm của xu xấp xỉ ${nw('2,7 m/s²')}.`,
        'Xu không bị trượt trên mặt bàn.',
        `Đặt xu cách tâm ${nw('20 cm')}, bàn vẫn quay ${nw('45 vòng/phút')} thì xu vẫn không trượt.`]), lines(6))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: C &nbsp;|&nbsp; D2: 9,9 &nbsp;|&nbsp; D3: 1,8 &nbsp;|&nbsp; D4: B &nbsp;|&nbsp; D5: 51 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
