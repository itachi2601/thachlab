// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs, tt-l10-bai13.mjs) cho VL10 Bài 14 · Định luật 1 Newton (lesson 59).
// Nội dung theo content/lesson-samples/l10-dinh-luat-1-newton/theory.src.html (bản khớp SGK KNTT 17/12: mở bài xe đẩy siêu thị, hành trang H1–H2,
// II.1 Galilei hai máng + bảng số liệu mẫu, II.2 định luật 1, II.3 quán tính + bảng tình huống + thí nghiệm đồng xu, ba bẫy, bài toán mẫu xe tải + biến thể).
// Không có scripts/data/bai-tap-mau/59.json → dạng 1–3 lấy từ ruột tập cũ (l10-bai14.mjs), thêm dạng 4 (giải thích hiện tượng quán tính, câu khái niệm hay gặp ở đề Bộ).
// Bài không có PhET → QR trỏ hai video thí nghiệm của bài (hai máng nghiêng, đồng xu – bìa – cốc).
// Đáp số tự làm / tổng hợp tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai14.mjs → out/ruot-tap-vl10-bai14-tomtat.pdf
import { hinhL10b14 as H } from './hinh-l10-bai14.mjs';

export const traTT = 'Galilei 1·1 · định luật 1 2·1 · quán tính 2·2 · bẫy 3·1 · bài toán mẫu 3·2 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  // Ví dụ: dòng lấp đáy trang tối đa +1 so với bài giải mẫu (câu Phần I k = 0: không thêm)
  const vd = (phan, de, k) => T.vd(phan, de, k).replace('class="mau gian"', `class="mau gian" data-gian="${k ? 1 : 0}"`);
  const nw = (s) => `<span class="nw">${s}</span>`;
  const sm = (fig, w = 36) => fig.replace('<figure class="fig"', `<figure class="fig" style="width:${w}mm;justify-self:end"`);
  const u = (s) => nw(m(s));
  const N = (x) => u(`${x}\\ \\mathrm N`), kg = (x) => u(`${x}\\ \\mathrm{kg}`), dg = (x) => u(`${x}^\\circ`);
  const ms = (x) => u(`${x}\\ \\mathrm{m/s}`), kmh = (x) => u(`${x}\\ \\mathrm{km/h}`), cm = (x) => u(`${x}\\ \\mathrm{cm}`);
  const g10 = u('g=10\\ \\mathrm{m/s^2}');
  const Fhl = m('\\vec F_{\\mathrm{hl}}'), v0 = m('\\vec 0');
  const ul = (s) => `<div class="tt-ly"><ul style="margin-top:0">${s}</ul></div>`;
  // Kiểm tra nhanh: chép H1–H2 (hành trang) và tl-quiz Câu 1–6 của theory.src.html, đánh số lại theo thứ tự in, không in đáp án
  const ktn = ktnTu({
    1: { de: `Một xe chạy thẳng đều với tốc độ ${ms(15)} trong ${u('10\\ \\mathrm s')}. Gia tốc của xe là`, ops: [u('1{,}5\\ \\mathrm{m/s^2}'), u('15\\ \\mathrm{m/s^2}'), u('150\\ \\mathrm{m/s^2}'), u('0')] },
    2: { de: 'Hai lực cân bằng là hai lực', ops: ['đặt lên hai vật khác nhau, cùng độ lớn, ngược chiều.', 'cùng đặt lên một vật, cùng độ lớn, cùng chiều.',
      'cùng đặt lên một vật, cùng độ lớn, cùng phương, ngược chiều.', 'cùng đặt lên một vật, cùng phương, ngược chiều, độ lớn khác nhau.'], doc: true },
    3: { de: `Ô tô chạy thẳng đều ${kmh(60)} trên đường nằm ngang. Hợp lực tác dụng lên xe`,
      ops: [`bằng ${v0}.`, 'hướng về phía trước, vì xe đang chạy về phía trước.', 'hướng về phía sau, vì xe chịu lực cản.', 'bằng lực kéo của động cơ.'], doc: true },
    4: { de: 'Xe buýt đang chạy thẳng thì rẽ gấp sang trái. Hành khách đứng không vịn bị xô về phía nào?', ops: ['Phía trước.', 'Phía sau.', 'Bên trái.', 'Bên phải.'] },
    5: { de: 'Hòn đá vừa rời tay, đang bay thẳng lên (bỏ qua lực cản không khí). Lực tác dụng lên hòn đá là',
      ops: ['lực ném hướng lên và trọng lực.', 'chỉ có trọng lực, hướng xuống.', 'chỉ có lực ném, hướng lên.', 'không có lực nào, vì đá đang bay tự do.'], doc: true },
    6: { de: 'Quyển sách nằm yên trên mặt bàn nằm ngang. Phát biểu nào đúng?',
      ops: ['Không có lực nào tác dụng lên sách.', 'Chỉ có trọng lực, nhưng sách nhẹ nên không rơi.', `Có trọng lực và lực đỡ của bàn, hợp lực bằng ${v0}.`, 'Lực đỡ của bàn lớn hơn trọng lực.'], doc: true },
    7: { de: 'Xe buýt phanh gấp, hành khách chúi về phía trước. Giải thích đúng là',
      ops: ['chân bị sàn xe kéo chậm lại, thân người vẫn giữ vận tốc cũ.', 'có một lực quán tính hướng về phía trước đẩy người.',
        'lực phanh của xe truyền sang người, đẩy người về trước.', 'không khí trong xe dồn về phía trước, kéo người theo.'], doc: true },
    8: { de: `Toa tàu kín chạy thẳng đều ${kmh(72)}. Một hành khách đứng giữa toa thả rơi quả bóng từ ngang vai. So với toa, bóng chạm sàn ở đâu?`,
      ops: ['Lùi về phía đuôi toa, vì tàu chạy tới trước.', 'Vượt lên phía đầu toa, vì quán tính.', 'Chưa xác định được nếu chưa biết khối lượng bóng.', 'Ngay bên dưới chỗ thả.'], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán xe đẩy, hành trang, thí nghiệm Galilei -->
<section class="page">
${head('BÀI 14 · ĐỊNH LUẬT 1 NEWTON', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Phát biểu <b>định luật 1 Newton</b>; nêu đúng vai trò của lực đối với vận tốc</div>
<div style="margin:.3mm 0"><span class="ck"></span>Giải thích hiện tượng <b>quán tính</b>: phanh gấp, rẽ gấp, giũ áo</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tìm lực chưa biết khi vật <b>đứng yên</b> hoặc <b>chuyển động thẳng đều</b></div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Chiếc xe đẩy siêu thị rời tay, chạy trên sàn ngang hoàn toàn không ma sát, không có không khí. Sau khi rời tay, xe sẽ</p>
<div class="opt"><span class="b">A</span><span>dừng ngay, vì không còn lực đẩy của tay.</span></div>
<div class="opt"><span class="b">B</span><span>chậm dần rồi dừng, vì “lực đẩy” của tay hao dần.</span></div>
<div class="opt"><span class="b">C</span><span>chuyển động thẳng đều mãi mãi.</span></div>
<div class="opt"><span class="b">D</span><span>nhanh dần lên, vì không còn gì cản.</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.xeDay()}</div>
${ktn([1, 2])}
<h3><i>3</i>Thí nghiệm của Galilei: hòn bi trên hai máng nghiêng</h3>${tag('1·1')}
${ul('<li>Aristotle cho rằng trạng thái tự nhiên của vật là đứng yên, muốn vật chạy phải luôn có lực đẩy. Thế kỉ XVII, Galilei kiểm tra lại bằng hai máng nghiêng.</li>')}
${ul(`<li><b>Làm:</b> thả bi từ độ cao ${u('h_0=20\\ \\mathrm{cm}')} trên máng (1) nghiêng ${dg(30)}; bi lăn xuống rồi lên máng (2). Hạ dần máng (2): ${dg(30)}, ${dg(15)}, ${dg(5)}; mỗi lần đo quãng đường ${m('d')} trên máng (2) và độ cao ${m('h')} bi lên được.</li>`)}
<div class="fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm"><b>Quan sát:</b> số liệu mẫu (thước chia tới ${cm('0{,}5')}).</p>
<table class="gon"><tr><th>Góc máng (2)</th><td>${dg(30)}</td><td>${dg(15)}</td><td>${dg(5)}</td></tr>
<tr><th>${m('d')} (cm)</th><td>37,3</td><td>69,4</td><td>180,3</td></tr>
<tr><th>${m('h')} (cm)</th><td>18,7</td><td>18,0</td><td>15,7</td></tr></table></div>
${H.haiMang('Thả bi từ độ cao h<sub>0</sub> trên máng (1). Hạ dần máng (2): 30°, 15°, 5°.')}</div>
${ul(`<li><b>Rút ra:</b> máng (2) càng thoải, bi lăn càng <span class="fill" style="min-width:22mm"></span>; bi lên thấp hơn ${m('h_0')} vì <span class="fill" style="min-width:22mm"></span>. Không ma sát, máng (2) nằm ngang thì bi <span class="fill" style="min-width:60mm"></span> (đối chiếu câu Dự đoán).</li>`)}
${ul(`<li>Hai hàng ${m('h')} đầu chỉ chênh ${cm('0{,}7')}, cỡ sai số hai lần đọc thước (tới ${cm(1)}) nên phải đo lặp; cột ${m('d')} tăng rõ rệt (${cm('37')} lên ${cm('180')}) mới cho kết luận chắc chắn.</li>`)}
${foot(1)}</section>

<!-- TRANG 2: định luật 1 Newton, vai trò của lực, quán tính + thí nghiệm đồng xu -->
<section class="page">
${head('ĐỊNH LUẬT 1 NEWTON · QUÁN TÍNH')}
<h3><i>1</i>Định luật 1 Newton</h3>${tag('2·1')}
<div class="chot"><b>Định luật 1 Newton:</b> nếu một vật không chịu tác dụng của lực nào hoặc chịu tác dụng của các lực có hợp lực bằng không, thì vật đang đứng yên sẽ tiếp tục <b>đứng yên</b>, vật đang chuyển động sẽ tiếp tục <b>chuyển động thẳng đều</b>.</div>
<div class="fx"><div class="ten">Định luật 1 Newton</div>
<div class="fxl">${m('\\vec F_{\\mathrm{hl}}=\\vec 0\\ \\Rightarrow\\ \\vec v=\\mathrm{const}')}</div>
<ul class="dn"><li><span class="ky">${Fhl}</span><span>hợp lực tác dụng lên vật, tổng vectơ các lực (N)</span></li><li><span class="ky">${m('\\vec v')}</span><span>vận tốc của vật (m/s), không đổi cả độ lớn lẫn hướng</span></li></ul></div>
${ul('<li>Đứng yên (<i>v</i> = 0) hoặc chuyển động thẳng đều gọi chung là <b>trạng thái cân bằng</b>.</li>')}
${ul('<li><b>Điều kiện áp dụng:</b> vận tốc đo so với mặt đất, hoặc so với vật chạy thẳng đều trên mặt đất (như toa tàu chạy đều): <b>hệ quy chiếu quán tính</b>.</li>')}
${ul(`<li><b>Ví dụ:</b> ô tô chạy thẳng đều, lực kéo ${N(2000)}, lực cản ${N(2000)} ngược chiều: ${u('F_{\\mathrm{hl}}=2000-2000=0')} nên vận tốc giữ nguyên.</li>`)}
<div class="chot"><b>Lực là nguyên nhân làm thay đổi vận tốc</b> (độ lớn, hướng, hoặc cả hai), không phải nguyên nhân duy trì chuyển động.</div>
${ul(`<li><b>Đọc thêm:</b> tàu Voyager 1 nhiều chục năm không tăng tốc mà vẫn bay xa Mặt Trời khoảng ${u('17\\ \\mathrm{km/s}')}: ở rất xa các thiên thể, hầu như không lực nào làm nó chậm lại.</li>`)}
${ktn([3])}
<h3><i>2</i>Quán tính</h3>${tag('2·2')}
<div class="chot"><b>Quán tính:</b> mọi vật có xu hướng giữ nguyên vận tốc, cả độ lớn lẫn hướng. Vận tốc không thể thay đổi tức thời; lực chỉ làm vận tốc đổi dần.</div>
${ul('<li>Định luật 1 còn gọi là <b>định luật quán tính</b>; chuyển động thẳng đều khi hợp lực bằng 0 là <b>chuyển động theo quán tính</b>.</li>')}
<table class="gon"><tr><th>Tình huống</th><th>Kết quả do quán tính</th></tr>
<tr><td>Xe đang chạy, phanh gấp</td><td>Người chúi về phía trước</td></tr>
<tr><td>Xe đứng yên, tăng tốc đột ngột</td><td>Người ngả ra phía sau</td></tr>
<tr><td>Giũ mạnh chiếc áo</td><td>Áo khựng lại, bụi giữ vận tốc nên văng ra</td></tr>
<tr><td>Gõ đuôi cán búa xuống nền</td><td>Cán dừng, đầu búa giữ vận tốc nên ngập vào cán</td></tr></table>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Thí nghiệm · Làm:</b> đặt tấm bìa cứng lên miệng cốc, đồng xu ở giữa bìa. Búng thật nhanh vào mép bìa theo phương ngang. Lặp lại nhưng kéo bìa thật chậm.</li>
<li><b>Quan sát:</b> búng nhanh thì bìa bay ra, đồng xu rơi thẳng vào cốc; kéo chậm thì đồng xu đi theo bìa.</li>
<li><b>Rút ra:</b> ma sát của bìa lên xu chỉ tác dụng trong thời gian rất ngắn, xu gần như giữ vận tốc bằng 0 theo phương ngang; kéo chậm thì ma sát đủ thời gian kéo xu theo.</li>
</ul></div>${H.dongXu()}</div>
${ul('<li>Xe tải chở đầy hàng khó dừng hơn xe máy dù cùng tốc độ: khối lượng càng lớn, quán tính càng lớn (khối lượng là số đo mức quán tính).</li>')}
${ktn([4])}
${foot(2)}</section>

<!-- TRANG 3: ba bẫy, bài toán mẫu xe tải + biến thể, đời sống -->
<section class="page">
${head('BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Đang chạy thì phải có lực đẩy theo chiều chạy.”</b> Chạy không cần lực, đổi vận tốc mới cần lực. Hết lực đẩy, vật không dừng ngay; vật dừng vì có lực cản.</span></div>
<div class="trap"><span><b>“Đứng yên nghĩa là không có lực nào.”</b> Vật đứng yên trên mặt đất vẫn chịu trọng lực ${m('\\vec P')} và lực đỡ ${m('\\vec N')}; chỉ là hợp lực bằng ${v0}.</span></div>
<div class="trap"><span><b>“Quán tính là lực đẩy người về phía trước.”</b> Quán tính là tính chất, không phải lực: không có vật nào tác dụng “lực quán tính” lên người.</span></div></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Xe phanh gấp:</b> theo phương ngang chỉ có lực ma sát của sàn lên chân, hướng về phía sau, làm chân chậm lại.</li>
<li>Thân trên không chạm sàn, không có lực ngang nào tác dụng riêng lên nó nên nó có xu hướng giữ vận tốc cũ: người chúi về phía trước.</li>
</ul></div>${H.phanhGap('Xe phanh gấp: chỉ có ma sát của sàn lên chân.')}</div>
${ktn([5, 6, 7])}
<h3><i>2</i>Bài toán mẫu: xe tải chạy thẳng đều</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin-top:0">Xe tải khối lượng 5 tấn chạy thẳng đều trên đường nằm ngang với tốc độ ${kmh(54)}. Lực cản tác dụng lên xe bằng 0,04 trọng lượng xe. Lấy ${g10}. Tính lực kéo của động cơ và lực đỡ của mặt đường lên xe.</p>
<ul style="margin-top:0"><li>“Chạy thẳng đều” nên hợp lực bằng ${v0}; xét riêng phương ngang (${m('F_k')}, ${m('F_c')}) và phương đứng (${m('P')}, ${m('N')}).</li>
<li>${u('P=mg=5000\\cdot10=50\\,000\\ \\mathrm N')}; ${u('F_c=0{,}04P=2000\\ \\mathrm N')}.</li>
<li>Phương ngang: ${u('F_k=F_c=2000\\ \\mathrm N')}. Phương đứng: ${u('N=P=50\\,000\\ \\mathrm N')}.</li>
<li>Tốc độ ${kmh(54)} là dữ kiện thừa: thẳng đều thì không cần ${m('v')}.</li></ul>
</div>${H.xeTai()}</div>
${ul(`<li><b>Biến thể đổi vai:</b> lực kéo ${N(3000)}, xe chạy thẳng đều, lực cản bằng 0,05 trọng lượng: ${u('F_k=F_c=0{,}05mg')} nên ${u('m=\\dfrac{3000}{0{,}05\\cdot10}=6000\\ \\mathrm{kg}')}.</li>`)}
${ul(`<li><b>Biến thể tắt máy:</b> ${u('F_k=0')}, hợp lực là ${u('F_c=2000\\ \\mathrm N')} ngược chiều chạy: xe chậm dần nhưng vẫn lăn thêm một đoạn nhờ quán tính.</li>`)}
${ktn([8])}
<h3><i>3</i>Đời sống</h3>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 36mm"><div><ul style="margin-top:0">
<li><b>Dây an toàn, túi khí:</b> xe đâm, thân người giữ vận tốc cũ; dây và túi khí giữ người lại trong thời gian dài hơn so với đập vào vô lăng hay kính, nên lực lên người nhỏ hơn.</li>
<li><b>Tựa đầu ghế:</b> xe đứng yên bị tông từ phía sau, ghế đẩy thân người vọt tới, đầu giữ vận tốc cũ nên ngả mạnh ra sau; tựa đầu đỡ đầu và cổ.</li>
<li><b>Xe buýt, xe máy:</b> tăng tốc và giảm tốc từ từ; hành khách bám tay vịn, người đi xe máy đội mũ bảo hiểm.</li>
<li><b>Đạp xe:</b> ngừng đạp, xe vẫn lăn tiếp; vòng bi và lốp bơm căng làm ma sát nhỏ nên xe lăn xa.</li>
</ul></div>${H.anhVaCham()}</div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell, 6 câu Trả bài) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Phát biểu định luật 1 Newton.', 4)}
${cot('<b>2.</b> Trạng thái cân bằng gồm những trạng thái nào? Điều kiện là gì?', 2)}
${cot('<b>3.</b> Thí nghiệm Galilei: hạ dần máng (2) thì thấy gì, suy ra gì?', 4)}
${cot('<b>4.</b> Lực là nguyên nhân của cái gì?', 2)}
${cot('<b>5.</b> Quán tính là gì? Nêu hai ví dụ.', 4)}
${cot('<b>6.</b> “Không chịu lực” khác “chịu các lực cân bằng” thế nào? Quán tính có phải lực không?', 3)}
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
    ['★', `Vật đang chạy ${ms(3)} thì chịu hai lực cùng độ lớn ${N(10)}, cùng phương, ngược chiều. Tính vận tốc của vật sau ${u('5\\ \\mathrm s')}.`, 2],
    ['★★', `Người ${kg(60)} đứng trên cân trong thang máy đang đi lên đều. Lấy ${g10}. Tính lực đỡ của sàn lên người.`, 2],
    ['★★★', 'Quả cầu treo bằng dây trên trần toa tàu. Tàu chạy thẳng đều thì dây thẳng đứng hay lệch? Tàu phanh thì dây lệch về phía đầu tàu hay đuôi tàu? Giải thích.', 4],
  ])}
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-dl1-newton-01-20261127.mp4', 'Hai máng nghiêng', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    ['https://youtu.be/Bb4o8lKTnCY', 'Đồng xu – bìa – cốc', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Vật trượt đều trên sàn ngang: ma sát và phản lực ★</h3>${tag('7·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Chiếc tủ khối lượng ${kg(60)} được đẩy trượt <b>thẳng đều</b> trên sàn nằm ngang bằng lực nằm ngang có độ lớn ${N(150)}. Lấy ${g10}.</div>${sm(H.tuTruot(), 44)}</div>`
  + p2([`Hợp lực tác dụng lên tủ bằng ${v0}.`,
        `Lực ma sát của sàn lên tủ có độ lớn ${N(150)}.`,
        `Phản lực của sàn lên tủ có độ lớn ${N(60)}.`,
        `Tăng lực đẩy lên ${N(180)} (ma sát không đổi) thì tủ vẫn trượt thẳng đều.`]), 5)}
${tl('Phần III', `Xe đạp và người có tổng khối lượng ${kg(70)} chạy thẳng đều trên đường nằm ngang. Lực cản tổng cộng bằng 0,03 trọng lượng của xe và người. Lấy ${g10}. Lực phát động theo phương ngang mà mặt đường tác dụng lên xe là bao nhiêu niutơn?`, lines(3) + p3())}
<h3><i>2</i>Dạng 2 · Chuyển động đều theo phương thẳng đứng ★★</h3>${tag('7·2')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Cần cẩu nâng kiện hàng khối lượng ${kg(450)} bằng cáp thẳng đứng; kiện hàng đi lên với tốc độ không đổi ${ms('0{,}5')}. Bỏ qua khối lượng cáp. Lấy ${g10}. Lực căng của cáp là bao nhiêu niutơn?</div>${sm(H.canCau(), 40)}</div>`, 3)}
${tl('Phần I', `Người nhảy dù cùng dù có tổng khối lượng ${kg(80)} đang rơi thẳng đứng với tốc độ không đổi. Lấy ${g10}. Lực cản của không khí tác dụng lên người và dù có độ lớn là`
  + p1([N(0), N(80), N(400), N(800)]), wl('Lời giải ngắn:', 2) + chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Dây kéo chếch: ma sát và phản lực ★★★</h3>${tag('8·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Kéo thùng ${kg(20)} trượt thẳng đều trên sàn nằm ngang bằng dây chếch lên, hợp với phương ngang góc ${m('\\alpha')} có ${u('\\cos\\alpha=0{,}8')}, ${u('\\sin\\alpha=0{,}6')}. Lực căng dây có độ lớn ${N(50)}. Lấy ${g10}.</div>${sm(H.thungD3(), 44)}</div>`
  + p2([`Thành phần nằm ngang của lực căng dây có độ lớn ${N(40)}.`,
        `Lực ma sát của sàn lên thùng có độ lớn ${N(50)}.`,
        `Phản lực của sàn lên thùng có độ lớn ${N(170)}.`,
        'Phản lực của sàn lên thùng lớn hơn trọng lượng của thùng.']), 6)}
${tl('Phần III', `Kéo vali ${kg(12)} trượt thẳng đều trên sàn nằm ngang bằng dây chếch lên, hợp với phương ngang góc ${dg(30)}. Lực căng dây có độ lớn ${N(40)}. Lấy ${g10}. Lực ma sát của sàn lên vali là bao nhiêu niutơn (làm tròn kết quả đến chữ số hàng phần mười)?`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Giải thích hiện tượng quán tính ★</h3>${tag('8·2')}
${vd('Phần I', 'Hành khách ngồi trên xe buýt đang chạy thẳng đều bỗng thấy người mình bị nghiêng sang bên phải. Khi đó xe buýt đang'
  + p1(['phanh gấp.', 'tăng tốc đột ngột.', 'rẽ sang trái.', 'rẽ sang phải.']), 0)}
${tl('Phần II', 'Một ô tô đang chạy thẳng đều trên đường nằm ngang.'
  + p2([`Hợp lực tác dụng lên ô tô bằng ${v0}.`,
        'Lực kéo của động cơ lớn hơn lực cản tác dụng lên ô tô.',
        'Tài xế tắt máy thì ô tô dừng lại ngay lập tức.',
        'Ô tô đột ngột tăng tốc thì hành khách ngả người ra phía sau.']), lines(2))}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Bài tổng hợp: kéo xe trượt tuyết</h3>${tag('9·1')}
${tl('Phần II · gộp dạng 1, 3, 4', `Xe trượt tuyết khối lượng ${kg(40)} được kéo trượt thẳng đều trên mặt tuyết nằm ngang bằng dây chếch lên, hợp với phương ngang góc ${dg(37)} (lấy ${u('\\sin37^\\circ=0{,}6')}, ${u('\\cos37^\\circ=0{,}8')}). Lực căng dây có độ lớn ${N(100)}. Lấy ${g10}.`
  + p2([`Hợp lực tác dụng lên xe bằng ${v0}.`,
        `Lực ma sát của mặt tuyết lên xe có độ lớn ${N(80)}.`,
        `Phản lực của mặt tuyết lên xe có độ lớn ${N(400)}.`,
        'Dây kéo bị đứt thì xe chuyển động chậm dần rồi dừng lại.']), lines(5))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 21 &nbsp;|&nbsp; D2: D &nbsp;|&nbsp; D3: 34,6 &nbsp;|&nbsp; D4: a) Đúng · b) Sai · c) Sai · d) Đúng &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};
