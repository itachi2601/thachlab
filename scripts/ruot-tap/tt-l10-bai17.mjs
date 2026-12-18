// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs, tt-l10-bai15.mjs) cho VL10 Bài 17 · Trọng lực và lực căng (lesson 62).
// Nội dung theo content/lesson-samples/l10-trong-luc-luc-cang/theory.src.html (bản khớp SGK KNTT 17/12: mở bài đĩa CD, hành trang H1–H2,
// II.1 trọng lực, II.2 trọng tâm + thí nghiệm dây dọi, II.3 trọng lượng + thí nghiệm lực kế (bảng 4 lần đo), II.4 lực căng dây,
// II.5 hệ vật nối dây qua ròng rọc + thí nghiệm lực kế qua ròng rọc, ba bẫy, bài toán mẫu A–B + đổi đề, tl-quiz Câu 1–7).
// Bài tập mẫu: 5 dạng theo scripts/data/bai-tap-mau/62.json, mỗi dạng một Ví dụ (số liệu web) + một Tự làm (số liệu mới), đề theo cấu trúc đề Bộ.
// Số liệu ví dụ trong hộp bẫy khác số liệu các câu Kiểm tra nhanh ngay sau (Bẫy 1: 50 kg ↔ Câu 6: 60 kg; Bẫy 2: không thay số ↔ Câu 7: 500 kg).
// Bài không có PhET → QR trỏ ba video thí nghiệm của bài (dây dọi, lực kế – quả nặng, lực kế qua ròng rọc).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_DO=1 RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai17.mjs → out/ruot-tap-vl10-bai17-tomtat.pdf
import { hinhL10b17 as H } from './hinh-l10-bai17.mjs';

export const traTT = 'trọng lực 1·1 · trọng tâm 2·1 · dây dọi 2·2 · trọng lượng 2·3 · lực kế 2·4 · lực căng 3·1 · hệ nối dây 3·2 · ròng rọc 3·3 · bẫy 3·4 · bài toán mẫu 3·5 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  // Ví dụ: dòng lấp đáy trang tối đa +1 so với bài giải mẫu
  const vd = (phan, de, k) => T.vd(phan, de, k).replace('class="mau gian"', `class="mau gian" data-gian="${k ? 1 : 0}"`);
  const nw = (s) => `<span class="nw">${s}</span>`;
  const sm = (fig, w = 40) => fig.replace('<figure class="fig"', `<figure class="fig" style="width:${w}mm;justify-self:end"`);
  const u = (s) => nw(m(s));
  const N = (x) => u(`${x}\\ \\mathrm N`), kg = (x) => u(`${x}\\ \\mathrm{kg}`), g = (x) => u(`${x}\\ \\mathrm g`);
  const ms2 = (x) => u(`${x}\\ \\mathrm{m/s^2}`);
  const gg = (x) => u(`g=${x}\\ \\mathrm{m/s^2}`);
  const g10 = gg(10);
  const gp = (x) => nw(`(${m(`g=${x}\\ \\mathrm{m/s^2}`)})`);
  const ul = (s) => `<div class="tt-ly"><ul style="margin-top:0">${s}</ul></div>`;
  // Kiểm tra nhanh: chép H1–H2 (hành trang) và tl-quiz Câu 1–7 của theory.src.html, đánh số lại theo thứ tự in, không in đáp án
  const ktn = ktnTu({
    1: { de: `Một quả cam có khối lượng ${g(200)}. Lấy ${gg('9{,}8')}. Trọng lượng của quả cam là bao nhiêu?`, ops: [N(1960), N('0{,}2'), N('1{,}96'), N('20{,}4')] },
    4: { de: `Hai vật nối với nhau chuyển động cùng gia tốc. Tổng khối lượng ${kg(3)}, hợp lực tác dụng lên cả hệ là ${N(12)}. Gia tốc của hệ là bao nhiêu?`, ops: [ms2(4), ms2(36), ms2('0{,}25'), ms2(9)] },
    2: { de: `Một bao gạo ${kg(2)} đưa từ chân núi ${gp('9{,}8')} lên đỉnh núi ${gp('9{,}7')}. Nhận xét đúng là`,
      ops: ['khối lượng và trọng lượng đều giảm.', `khối lượng giảm, trọng lượng giữ nguyên ${N('19{,}6')}.`, 'cả hai giữ nguyên, vì vẫn là bao gạo đó.', `khối lượng giữ nguyên, trọng lượng giảm còn ${N('19{,}4')}.`], doc: true },
    3: { de: 'Một người kéo chiếc xe chở hàng bằng sợi dây buộc vào đầu xe, dây chếch lên phía trước. Lực căng dây tác dụng lên xe đặt',
      ops: ['ở chỗ buộc trên xe, dọc dây, hướng về người kéo.', 'ở tay người kéo, dọc dây, hướng về xe.', 'ở trọng tâm xe, nằm ngang, hướng về phía trước.', 'ở chỗ buộc trên xe, dọc dây, hướng ra xa người kéo.'], doc: true },
    5: { de: `Khối A ${kg(3)} trên bàn nhẵn nối qua ròng rọc với vật B ${kg(2)} treo, ${g10}. Gia tốc của hệ là`,
      ops: [ms2(10), ms2('6{,}7'), ms2(4), ms2(0)] },
    6: { de: `Một nhà du hành có khối lượng ${kg(60)}. Trên Mặt Trăng ${gp('1{,}6')}, số đo nào là đúng?`,
      ops: [`Khối lượng ${kg(10)}, trọng lượng ${N(96)}.`, `Khối lượng ${kg(60)}, trọng lượng ${N(588)}.`, `Khối lượng ${kg(60)}, trọng lượng ${N(96)}.`, `Khối lượng ${kg('9{,}6')}, trọng lượng ${N(60)}.`], doc: true },
    7: { de: `Thang máy chở người, tổng khối lượng ${kg(500)}, đi lên nhanh dần với gia tốc ${ms2('0{,}5')} ${gp(10)}. Lực căng của cáp là`,
      ops: [N('5\\,000'), N('5\\,250'), N('4\\,750'), N(250)] },
    8: { de: 'Con lắc gồm quả cầu treo dưới sợi dây, đang ở vị trí lệch sang phải. Lực căng dây tác dụng lên quả cầu hướng',
      ops: ['thẳng đứng lên trên.', 'dọc dây, từ điểm treo xuống quả cầu.', 'nằm ngang, về vị trí cân bằng.', 'dọc dây, từ quả cầu về phía điểm treo.'], doc: true },
    9: { de: `Giữ nguyên vật B ${kg('0{,}5')}, thay khối A bằng những khối ngày càng nặng (vẫn trên bàn nhẵn). Khối A càng nặng thì lực căng dây khi hệ chuyển động`,
      ops: [`càng lớn, tiến gần tới ${N(5)} nhưng không vượt.`, 'càng nhỏ, vì gia tốc nhỏ đi.', `luôn bằng ${N(5)}, vì bằng trọng lượng B.`, `càng lớn và vượt quá ${N(5)}, vì A nặng thêm.`], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán đĩa CD, hành trang, trọng lực -->
<section class="page">
${head('BÀI 17 · TRỌNG LỰC VÀ LỰC CĂNG', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu được <b>trọng lực</b>, <b>trọng tâm</b>; phân biệt khối lượng với trọng lượng</div>
<div style="margin:.3mm 0"><span class="ck"></span>Vẽ đúng <b>lực căng</b> ${m('\\vec T')} của dây</div>
<div style="margin:.3mm 0"><span class="ck"></span>Giải bài hệ vật nối dây qua ròng rọc</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 40mm"><div>
<p style="margin:0 0 1mm">Một chiếc đĩa CD (khoét lỗ ở giữa) được treo lên đinh bằng sợi dây buộc vào mép đĩa. Thả ra, đĩa lắc vài cái rồi đứng yên. Trọng lực tác dụng lên đĩa đặt ở đâu?</p>
<div class="opt"><span class="b">A</span><span>Ở điểm buộc dây trên mép đĩa, vì dây giữ đĩa ở đó.</span></div>
<div class="opt"><span class="b">B</span><span>Ở tâm lỗ, dù chỗ đó không có chút nhựa nào.</span></div>
<div class="opt"><span class="b">C</span><span>Rải đều trên vành, nên không có một điểm đặt nào.</span></div>
<div class="opt"><span class="b">D</span><span>Ở điểm thấp nhất của mép đĩa, chỗ gần đất nhất.</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.diaCD()}</div>
<h3><i>3</i>Trọng lực</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Trọng lực</b> là lực hấp dẫn do Trái Đất tác dụng lên vật, kí hiệu ${m('\\vec P')}.</li>
<li><b>Điểm đặt:</b> trọng tâm ${m('G')} của vật.</li>
<li><b>Phương:</b> thẳng đứng. <b>Chiều:</b> hướng về tâm Trái Đất (từ trên xuống).</li>
<li>Dây dọi của thợ xây chỉ đúng phương thẳng đứng, tức phương của trọng lực tại chỗ đó.</li>
</ul></div>${H.traiDat()}</div>
<div class="fx"><div class="ten">Độ lớn trọng lực (trọng lượng)</div>
<div class="fxl">${m('P=mg')}</div>
<ul class="dn"><li><span class="ky">${m('P')}</span><span>trọng lượng, độ lớn của trọng lực (N)</span></li><li><span class="ky">${m('m')}</span><span>khối lượng của vật (kg)</span></li><li><span class="ky">${m('g')}</span><span>gia tốc rơi tự do (m/s²)</span></li></ul></div>
${ul(`<li><b>Vì sao ${m('P=mg')}:</b> vật rơi tự do chỉ chịu trọng lực và có gia tốc ${m('g')}; theo định luật 2 Newton ${u('\\vec P=m\\vec g')}.</li>`)}
${ul(`<li><b>Thay số:</b> đĩa CD nặng khoảng ${g(16)}: ${u('P=0{,}016\\cdot9{,}8\\approx0{,}16\\ \\mathrm N')}.</li>`)}
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: trọng tâm + dây dọi, trọng lượng + lực kế -->
<section class="page">
${head('TRỌNG TÂM · TRỌNG LƯỢNG')}
<h3><i>1</i>Trọng tâm</h3>${tag('2·1')}
${ul('<li>Trọng tâm là điểm đặt của trọng lực. Tấm mỏng đồng chất, hình đối xứng: trọng tâm trùng tâm đối xứng.</li>')}
${ul('<li>Vị trí trọng tâm phụ thuộc sự phân bố khối lượng của vật.</li>')}
${ul('<li>Trọng tâm có thể nằm trong vật hoặc ngoài phần vật chất của vật (chiếc nhẫn, khung chữ U).</li>')}
<h3><i>2</i>Thí nghiệm: tìm trọng tâm tấm bìa bằng dây dọi</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> đục ba lỗ nhỏ ${m('A')}, ${m('B')}, ${m('C')} gần mép tấm bìa. Treo bìa ở lỗ ${m('A')} lên đinh, buộc dây dọi cùng đinh, kẻ theo dây. Làm lại với ${m('B')}, rồi với ${m('C')} để kiểm tra.</li>
<li><b>Quan sát:</b> ba đường kẻ gặp nhau thế nào? Đặt chỗ gặp nhau lên đầu bút chì: bìa có thăng bằng không?</li>
</ul></div>${H.biaDayDoi()}</div>
${wl('Ghi lại:', 2)}
${ul(`<li><b>Rút ra:</b> giao điểm các đường dây dọi là trọng tâm ${m('G')}; vật treo đứng yên khi ${m('G')} ở ngay dưới điểm treo.</li>`)}
<h3><i>3</i>Trọng lượng</h3>${tag('2·3')}
${ul(`<li>Trọng lực là vectơ ${m('\\vec P')} (có hướng); trọng lượng là con số ${u('P=mg')}, độ lớn của vectơ ấy (N).</li>`)}
${ul(`<li>Khối lượng ${m('m')} không đổi theo nơi đặt vật; ${m('g')} hơi khác theo vĩ độ, độ cao, nên ${m('P')} đổi theo.</li>`)}
${ul(`<li>Gần mặt đất ${gg('9{,}8')} (làm tròn ${m('10')}): vật ${kg(1)} có trọng lượng khoảng ${N('9{,}8')}.</li>`)}
<table class="gon"><tr><th></th><th>Khối lượng ${m('m')}</th><th>Trọng lượng ${m('P')}</th></tr>
<tr><td>Đơn vị</td><td>kg</td><td>N</td></tr>
<tr><td>Dụng cụ đo</td><td>cân</td><td>lực kế</td></tr>
<tr><td>Đổi chỗ đặt vật</td><td>không đổi</td><td>đổi theo ${m('g')}</td></tr>
<tr><td>Bản chất</td><td>vô hướng, lượng chất</td><td>độ lớn của một lực</td></tr></table>
<h3><i>4</i>Thí nghiệm: đo trọng lượng các quả nặng</h3>${tag('2·4')}
${ul(`<li><b>Làm:</b> lần lượt treo 1, 2, 3, 4 quả nặng ${g(50)} vào lực kế 0–${N('2{,}5')} (vạch chia ${N('0{,}05')}), đợi đứng yên rồi đọc.</li>`)}
<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>
<p style="margin:0 0 1mm"><b>Quan sát:</b> số liệu mẫu.</p>
<table class="gon"><tr><th>${m('m')} (kg)</th><td>0,050</td><td>0,100</td><td>0,150</td><td>0,200</td></tr>
<tr><th>${m('P')} (N)</th><td>0,50</td><td>0,95</td><td>1,45</td><td>1,95</td></tr>
<tr><th>${m('P/m')} (N/kg)</th><td></td><td></td><td></td><td></td></tr></table></div>
${H.lucKe()}</div>
${ul(`<li><b>Xử lí:</b> tính ${m('P/m')} điền vào hàng cuối. Hàng nào kém tin cậy nhất? Vì sao?</li>`)}
${wl('', 2)}
${ul(`<li><b>Rút ra:</b> ${m('P')} tỉ lệ thuận với ${m('m')}; ${m('P/m')} gần bằng ${m('g\\approx9{,}8')}. Hai đơn vị là một: ${u('1\\ \\mathrm{N/kg}=1\\ \\mathrm{m/s^2}')}.</li>`)}
${ul('<li><b>Nguồn sai khác:</b> lò xo chưa chỉnh về vạch 0, mắt đọc lệch vạch, quả nặng còn đung đưa.</li>')}
${ktn([2])}
${foot(2)}</section>

<!-- TRANG 3: lực căng, hệ nối dây, thí nghiệm ròng rọc, ba bẫy, bài toán mẫu, đời sống -->
<section class="page">
${head('LỰC CĂNG · HỆ VẬT NỐI DÂY')}
<h3><i>1</i>Lực căng dây</h3>${tag('3·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 38mm"><div><ul style="margin-top:0">
<li>Dây bị kéo căng: mọi điểm trên dây có lực chống lại việc kéo, gọi là <b>lực căng</b> ${m('\\vec T')}.</li>
<li><b>Điểm đặt:</b> chỗ đầu dây tiếp xúc với vật.</li>
<li><b>Phương:</b> trùng với sợi dây. <b>Chiều:</b> kéo vật về phía dây.</li>
<li>Dây chỉ kéo, không đẩy. Đèn treo đứng yên: hợp lực bằng ${m('\\vec 0')} nên ${u('T=P')}.</li>
</ul></div>${H.denTreo()}</div>
${ktn([3])}
<h3><i>2</i>Hệ vật nối dây qua ròng rọc (mở rộng)</h3>${tag('3·2')}
${ul('<li>Dây không dãn: các vật đi cùng quãng đường nên có cùng độ lớn gia tốc.</li>')}
${ul(`<li>Viết ${u('\\vec F=m\\vec a')} riêng cho từng vật, trục của mỗi vật theo chiều chuyển động của nó; chiếu: lực cùng chiều trục ghi +, ngược chiều ghi −.</li>`)}
<div class="fx"><div class="ten">Dây nhẹ, không dãn; ròng rọc nhẹ, nhẵn</div>
<div class="fxl">${m('a_1=a_2=a\\qquad T_1=T_2=T')}</div></div>
${ktn([4])}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div><ul style="margin-top:0">
<li><b>Thay số:</b> A ${kg(3)} trên bàn nhẵn, B ${kg(1)} treo, ${g10}.</li>
<li>Vật A: ${u('T=3a')}. Vật B: ${u('10-T=a')}.</li>
<li>Cộng lại: ${u('10=4a')}, nên ${u('a=2{,}5\\ \\mathrm{m/s^2}')}, ${u('T=7{,}5\\ \\mathrm N')}.</li>
</ul></div>${H.heLyThuyet()}</div>
${ktn([5])}
<h3><i>3</i>Thí nghiệm: lực kế kéo dây vắt qua ròng rọc</h3>${tag('3·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> treo quả nặng ${N('1{,}0')} vào một đầu dây vắt qua ròng rọc cố định; đầu kia móc lực kế, giữ quả nặng đứng yên. Kéo lực kế theo hướng 1 (thẳng đứng), 2 (chếch 45°), 3 (nằm ngang).</li>
<li><b>Quan sát:</b> ghi số chỉ lực kế từ video thí nghiệm (mã QR ở mục Video thí nghiệm).</li>
</ul></div>${H.rongRocLucKe()}</div>
<table class="gon"><tr><th>Hướng kéo</th><td>1</td><td>2</td><td>3</td></tr>
<tr><th>Số chỉ (N)</th><td></td><td></td><td></td></tr></table>
${ul('<li><b>Rút ra:</b> ròng rọc đổi hướng của dây nhưng lực căng hai bên ròng rọc bằng nhau.</li>')}
<h3><i>4</i>Ba cái bẫy hay sập</h3>${tag('3·4')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Người này nặng 50 kg.”</b> Trong vật lí, kg là đơn vị khối lượng (đo bằng cân, không đổi); trọng lượng tính bằng N (đo bằng lực kế, đổi theo ${m('g')}): ở nơi ${gg('9{,}8')}, người ${kg(50)} có ${u('P=490\\ \\mathrm N')}.</span></div>
<div class="trap"><span><b>“Lực căng luôn bằng trọng lượng vật treo.”</b> Chỉ đúng khi vật đứng yên hoặc đi thẳng đều. Có gia tốc thì ${u('T\\neq P')} (bảng dưới).</span></div>
<div class="trap"><span><b>“Vẽ ${m('\\vec T')} chĩa vào vật, hoặc đặt ở trọng tâm.”</b> Dây mềm chỉ kéo: ${m('\\vec T')} đặt ở chỗ buộc, mũi theo dây, hướng ra khỏi vật.</span></div></div>
<table class="gon"><tr><th>Vật treo</th><th>Lực căng</th></tr>
<tr><td>Đứng yên hoặc đi thẳng đều</td><td>${u('T=P')}</td></tr>
<tr><td>Gia tốc hướng lên (đi lên nhanh dần, đi xuống chậm dần)</td><td>${u('T=m(g+a)>P')}</td></tr>
<tr><td>Gia tốc hướng xuống (đi xuống nhanh dần, đi lên chậm dần)</td><td>${u('T=m(g-a)<P')}</td></tr></table>
${ul(`<li>Chọn chiều dương theo hướng gia tốc rồi viết định luật 2 Newton cho vật treo. Ví dụ: vật ${kg(2)} treo dưới lực kế trong thang máy đi lên nhanh dần với gia tốc ${ms2(1)} ${gp(10)}: ${u('T=2\\cdot(10+1)=22\\ \\mathrm N')}, lớn hơn ${u('P=20\\ \\mathrm N')}.</li>`)}
${ktn([6])}
${ktn([7, 8])}
<h3><i>5</i>Bài toán mẫu: khối trên bàn, vật treo</h3>${tag('3·5')}
${ul(`<li>Khối A ${kg(2)} trên mặt bàn nằm ngang nhẵn, nối bằng dây nhẹ, không dãn vắt qua ròng rọc nhẹ ở mép bàn với vật B ${kg('0{,}5')} treo thẳng đứng. Thả hệ từ nghỉ, bỏ qua mọi ma sát, ${g10}. Tính gia tốc của hệ và lực căng dây.</li>`)}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div><ul style="margin-top:0">
<li>Vẽ lực cho từng vật: A chỉ có ${m('\\vec T')} kéo ngang (${m('\\vec P_A')} cân bằng ${m('\\vec N')}); B có ${m('\\vec P_B')} hướng xuống, ${m('\\vec T')} hướng lên.</li>
<li>Vật A (chiều dương về phía ròng rọc): ${u('T=m_Aa=2a')}.</li>
<li>Vật B (chiều dương hướng xuống): ${u('P_B-T=m_Ba')}, tức ${u('5-T=0{,}5a')}.</li>
<li>Cộng lại: ${u('5=2{,}5a')}, nên ${u('a=2\\ \\mathrm{m/s^2}')}; ${u('T=4\\ \\mathrm N')}.</li>
<li><b>Tự kiểm:</b> ${m('T')} nhỏ hơn ${u('P_B=5\\ \\mathrm N')} vì B đi xuống nhanh dần.</li>
</ul></div>${H.vdMau()}</div>
${ul(`<li><b>Đổi đề:</b> tay giữ chặt khối A, cả hệ đứng yên: với B, ${u('T=P_B=5\\ \\mathrm N')}, lớn hơn ${N(4)} lúc thả tay.</li>`)}
${ktn([9])}
<h3><i>6</i>Đời sống</h3>
${ul('<li><b>Thang máy chung cư:</b> cáp chọn theo lực căng lúc khởi động đi lên, không chỉ theo trọng lượng thang và người.</li>')}
${ul('<li><b>Xe tải chở hàng cao:</b> trọng tâm lên cao, vào cua dễ lật; hàng nặng luôn xếp dưới.</li>')}
${ul('<li><b>Xách xô nước bên tay phải:</b> người tự nghiêng sang trái để trọng tâm chung nằm ngay trên hai bàn chân.</li>')}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell, 6 câu theo các ô Chốt mục + Trả bài) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Trọng lực là gì? Nêu điểm đặt, phương, chiều và công thức độ lớn.', 4)}
${cot('<b>2.</b> Trọng tâm vật phẳng đối xứng ở đâu? Có luôn nằm trên vật không?', 3)}
${cot('<b>3.</b> Tìm trọng tâm tấm bìa bằng dây dọi thế nào?', 3)}
${cot('<b>4.</b> Trọng lượng khác khối lượng ở những điểm nào?', 4)}
${cot('<b>5.</b> Lực căng dây: điểm đặt, phương, chiều? Khi nào lực căng khác trọng lượng vật treo?', 4)}
${cot('<b>6.</b> Hệ vật nối dây nhẹ, không dãn qua ròng rọc nhẹ: điều gì giống nhau giữa hai vật? Giải theo các bước nào?', 4)}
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
    ['★', `Vật ${kg(5)} ở nơi ${gg('9{,}8')}. Tính trọng lượng của vật.`, 2],
    ['★★', `Thang máy kéo thùng hàng ${kg(50)} đi xuống, chậm dần với gia tốc ${ms2(1)} ${gp(10)}. Tính lực căng của cáp.`, 3],
    ['★★★', `Hai vật ${kg(3)} và ${kg(2)} treo hai đầu dây nhẹ vắt qua ròng rọc cố định nhẹ ${gp(10)}. Thả từ nghỉ. Tìm gia tốc của mỗi vật và lực căng dây.`, 4],
  ])}
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-trong-luc-luc-cang-01-20261127.mp4', 'Dây dọi và tấm bìa treo', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-trong-luc-luc-cang-02-20261127.mp4', 'Lực kế và các quả nặng 50 g', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-trong-luc-luc-cang-03-20261127.mp4', 'Dây vắt qua ròng rọc cố định', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1), dạng theo bai-tap-mau/62.json; ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Khối lượng, trọng lượng ở từng nơi ★</h3>${tag('7·1')}
${vd('Phần II', `Một xe tự hành thám hiểm có khối lượng ${kg(90)} được kiểm tra trên Trái Đất ${gp('9{,}8')} rồi chuyển lên Sao Hoả, nơi ${gg('3{,}7')}. Mỗi nơi, xe được treo đứng yên vào một lực kế.`
  + p2([`Trên Trái Đất, lực kế chỉ ${N(882)}.`,
        `Trên Sao Hoả, khối lượng của xe xấp xỉ ${kg(34)}.`,
        `Trên Sao Hoả, trọng lượng của xe là ${N(333)}.`,
        `Lên Sao Hoả, số chỉ lực kế giảm đi ${N(549)}.`]), 5)}
${tl('Phần I', `Một robot khối lượng ${kg(25)} được đưa lên Mặt Trăng, nơi ${gg('1{,}6')}. Trọng lượng của robot trên Mặt Trăng là`
  + p1([N(245), N('15{,}6'), N(40), N(25)]), wl('Lời giải ngắn:', 2) + chon())}
<h3><i>2</i>Dạng 2 · Vật treo thẳng đứng: lực căng khi có gia tốc ★★</h3>${tag('7·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Một tời điện nâng thùng hàng ${kg(800)} bằng sợi cáp thép nhẹ, thẳng đứng. Lấy ${g10}. Cáp chịu được lực căng tối đa ${N('9\\,000')}.</div>${sm(H.toiCap(''), 40)}</div>`
  + p2([`Khi thùng đi lên thẳng đều, lực căng của cáp là ${N('8\\,000')}.`,
        `Lúc khởi động, thùng đi lên nhanh dần với gia tốc ${ms2('1{,}5')}; lực căng của cáp là ${N('9\\,200')}.`,
        `Sắp tới nơi, thùng đi lên chậm dần; gia tốc của thùng hướng lên.`,
        'Trong ba giai đoạn trên, cáp bị đứt ở giai đoạn khởi động.']), 5)}
${tl('Phần III', `Thang máy có tổng khối lượng ${kg(600)} đi xuống nhanh dần với gia tốc ${ms2('0{,}8')}. Lấy ${g10}. Lực căng của cáp là bao nhiêu niutơn?`, lines(3) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Vật trên bàn nhẵn nối vật treo qua ròng rọc ★★</h3>${tag('8·1')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 48mm"><div>Khối A ${kg('1{,}5')} nằm trên mặt bàn nằm ngang nhẵn, nối bằng sợi dây nhẹ, không dãn vắt qua ròng rọc nhẹ ở mép bàn với vật B ${kg('1{,}0')} treo thẳng đứng. Thả hệ từ nghỉ, bỏ qua mọi ma sát, ${g10}. Lực căng của dây là bao nhiêu niutơn?</div>${sm(H.heTT(''), 48)}</div>`, 4)}
${tl('Phần I', `Khối A ${kg('4{,}0')} trên bàn nằm ngang nhẵn nối qua ròng rọc nhẹ ở mép bàn với vật B ${kg('1{,}0')} treo; dây nhẹ, không dãn, ${g10}. Thả hệ từ nghỉ. Lực căng của dây là`
  + p1([N(10), N('8{,}0'), N('2{,}0'), N(12)]), wl('Lời giải ngắn:', 3) + chon())}
<h3><i>4</i>Dạng 4 · Hai vật treo hai bên ròng rọc cố định ★★★</h3>${tag('8·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Hai vật ${u('m_1=5{,}0\\ \\mathrm{kg}')} và ${u('m_2=3{,}0\\ \\mathrm{kg}')} buộc vào hai đầu sợi dây nhẹ, không dãn, vắt qua ròng rọc cố định nhẹ, không ma sát. Giữ hai vật ở cùng độ cao rồi thả nhẹ, ${g10}.</div>${sm(H.atwoodTT2(''), 40)}</div>`
  + p2([`Vật ${m('m_2')} đi xuống.`,
        `Gia tốc của mỗi vật có độ lớn ${ms2('2{,}5')}.`,
        `Lực căng của dây bằng trọng lượng vật ${m('m_2')}, tức ${N(30)}.`,
        `Lực căng của dây lớn hơn trọng lượng của ${m('m_2')}, nhỏ hơn trọng lượng của ${m('m_1')}.`]), 6)}
${tl('Phần III', `Hai vật ${u('m_1=6{,}0\\ \\mathrm{kg}')} và ${u('m_2=4{,}0\\ \\mathrm{kg}')} treo hai đầu sợi dây nhẹ, không dãn, vắt qua ròng rọc cố định nhẹ, không ma sát; ${g10}. Thả từ nghỉ. Lực căng của dây là bao nhiêu niutơn?`, lines(4) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Bài ngược: dây chỉ chịu lực căng tối đa ★★★</h3>${tag('9·1')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 48mm"><div>Khối A ${kg('2{,}0')} nằm trên mặt bàn nằm ngang nhẵn, nối bằng sợi dây nhẹ, không dãn vắt qua ròng rọc nhẹ ở mép bàn với vật B treo thẳng đứng. Dây chỉ chịu được lực căng tối đa ${N(12)}. Thả hệ từ nghỉ, bỏ qua mọi ma sát, ${g10}. Khối lượng lớn nhất của B để dây không đứt là bao nhiêu kilôgam?</div>${sm(H.heTT(''), 48)}</div>`, 5)}
${tl('Phần III', `Khối A ${kg('3{,}0')} trên bàn nằm ngang nhẵn nối qua ròng rọc nhẹ ở mép bàn với vật B treo; dây nhẹ, không dãn, chịu lực căng tối đa ${N('9{,}0')}; ${g10}. Khối lượng lớn nhất của B để dây không đứt khi thả hệ từ nghỉ là bao nhiêu kilôgam (làm tròn kết quả đến chữ số hàng phần trăm)?`, lines(4) + p3())}
<h3><i>6</i>Bài tổng hợp: hệ vật nối dây trên Trái Đất và trên Mặt Trăng</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1, 3, 5', `Khối A ${kg('2{,}5')} nằm trên mặt bàn nằm ngang nhẵn, nối bằng sợi dây nhẹ, không dãn vắt qua ròng rọc nhẹ ở mép bàn với vật B ${kg('1{,}5')} treo thẳng đứng. Thả hệ từ nghỉ, bỏ qua mọi ma sát. Trên Trái Đất lấy ${g10}; trên Mặt Trăng ${gg('1{,}6')}.`
  + p2([`Trên Trái Đất, trọng lượng của B là ${N(15)}.`,
        `Trên Trái Đất, gia tốc của hệ có độ lớn ${ms2('6{,}0')}.`,
        `Trên Trái Đất, lực căng dây xấp xỉ ${N('9{,}4')}, nên dây chịu tối đa ${N(10)} không bị đứt.`,
        `Làm lại thí nghiệm trên Mặt Trăng, lực căng dây là ${N('1{,}5')}.`]), lines(5))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: C &nbsp;|&nbsp; D2: 5520 &nbsp;|&nbsp; D3: B &nbsp;|&nbsp; D4: 48 &nbsp;|&nbsp; D5: 1,29 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Đúng</div>
${foot(9)}</section>`;
};
