// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs, tt-l10-bai14.mjs) cho VL10 Bài 16 · Định luật 3 Newton (lesson 61).
// Nội dung theo content/lesson-samples/l10-dinh-luat-3-newton/theory.src.html (bản khớp SGK KNTT 17/12: mở bài đẩy tường trên ván trượt, hành trang H1–H2,
// II.1 lực và phản lực, II.2 bốn đặc điểm, II.3 hai lực kế + bảng số liệu mẫu, ba bẫy, bài toán mẫu hai bạn đẩy nhau + đổi chiều, thí nghiệm hai xe – lò xo, đời sống).
// Không có scripts/data/bai-tap-mau/61.json → dạng 1–3 lấy từ ruột tập cũ (l10-bai16.mjs), thêm dạng 4 (nhận biết cặp lực – phản lực, câu khái niệm hay gặp ở đề Bộ).
// Bài không có PhET → QR trỏ video thí nghiệm của bài (hai lực kế móc nhau, hai người đẩy nhau trên ván trượt).
// Hình dùng lại hinh-l10-bai16.mjs; nhãn "em đẩy"/"thành gắn" trong hình Dự đoán đổi bằng replace (giọng trung tính, khớp "bức tường" của bản web).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai16.mjs → out/ruot-tap-vl10-bai16-tomtat.pdf
import { hinhL10b16 as H } from './hinh-l10-bai16.mjs';

export const traTT = 'lực – phản lực 1·1 · bốn đặc điểm 2·1 · hai lực kế 2·2 · bẫy 3·1 · bài toán mẫu 3·2 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  // Ví dụ: dòng lấp đáy trang tối đa +1 so với bài giải mẫu (câu Phần I k = 0: không thêm)
  const vd = (phan, de, k) => T.vd(phan, de, k).replace('class="mau gian"', `class="mau gian" data-gian="${k ? 1 : 0}"`);
  const nw = (s) => `<span class="nw">${s}</span>`;
  const sm = (fig, w = 36) => fig.replace('<figure class="fig"', `<figure class="fig" style="width:${w}mm;justify-self:end"`);
  const u = (s) => nw(m(s));
  const N = (x) => u(`${x}\\ \\mathrm N`), kg = (x) => u(`${x}\\ \\mathrm{kg}`), s_ = (x) => u(`${x}\\ \\mathrm s`);
  const ms = (x) => u(`${x}\\ \\mathrm{m/s}`), ms2 = (x) => u(`${x}\\ \\mathrm{m/s^2}`);
  const FAB = m('\\vec F_{AB}'), FBA = m('\\vec F_{BA}');
  const ul = (s) => `<div class="tt-ly"><ul style="margin-top:0">${s}</ul></div>`;
  // Hình Dự đoán: bản web là "bức tường", giọng trung tính (không "em")
  const hinhDuDoan = H.thanhSan('Đứng trên ván trượt có bánh xe, hai tay đẩy mạnh vào bức tường.')
    .replace('>em đẩy<', '>đẩy<').replace('>thành gắn<', '>tường gắn<');
  // Kiểm tra nhanh: chép H1–H2 (hành trang) và tl-quiz Câu 1–6 của theory.src.html, đánh số lại theo thứ tự in, không in đáp án
  const ktn = ktnTu({
    1: { de: `Một vật ${kg(2)} chịu hợp lực ${N(6)}. Gia tốc của vật là`, ops: [ms2(12), ms2(3), ms2('0{,}33'), ms2(4)] },
    2: { de: `Vectơ ${m('-\\vec F')} so với vectơ ${m('\\vec F')} thì`, ops: ['cùng độ lớn, cùng chiều.', 'có độ lớn bằng 0.', `vuông góc với ${m('\\vec F')}.`, 'cùng độ lớn, cùng phương, ngược chiều.'], doc: true },
    3: { de: `Ở lần 3, số chỉ lực kế 2 lớn hơn lực kế 1 là ${N('0{,}1')}; ở lần 4 thì ngược lại. Kết luận hợp lí nhất là`,
      ops: [`chênh ${N('0{,}1')} nằm trong sai số đọc, lúc lệch bên này lúc bên kia.`, 'lực kế 2 mạnh hơn, vì người kéo đứng ở phía lực kế 2.',
        'phản lực xuất hiện chậm hơn lực nên hai số chưa kịp bằng nhau.', `định luật 3 Newton không còn đúng khi lực từ ${N(3)} trở lên.`], doc: true },
    4: { de: 'Chiếc đèn treo vào trần bằng một sợi dây, đang đứng yên. Hai lực nào là cặp lực – phản lực?',
      ops: ['Trọng lực tác dụng lên đèn và lực dây kéo đèn.', 'Trọng lực tác dụng lên đèn và lực đèn kéo dây.', 'Lực dây kéo đèn và lực trần kéo dây.', 'Lực dây kéo đèn và lực đèn kéo dây.'], doc: true },
    5: { de: 'Con muỗi đâm vào kính chắn gió của ô tô đang chạy nhanh. Lực của muỗi lên kính so với lực của kính lên muỗi thì',
      ops: ['nhỏ hơn rất nhiều, vì muỗi rất nhẹ.', 'bằng nhau về độ lớn.', 'lớn hơn, vì ô tô đang chạy nhanh.', 'bằng không, vì kính không hề hấn gì.'], doc: true },
    6: { de: 'Một phi hành gia lơ lửng đứng yên ngoài không gian rồi ném cái búa về phía trước. Phi hành gia sẽ',
      ops: ['vẫn đứng yên, vì không có gì để tựa vào.', 'trôi về phía trước theo cái búa.', 'trôi lùi về phía sau.', 'trôi lên phía trên.'], doc: true },
    7: { de: `Hai bạn ${kg(50)} và ${kg(70)} đang đứng yên trên hai ván trượt, đẩy nhau một lúc rồi buông tay. Sau đó`,
      ops: [`bạn ${kg(50)} có tốc độ lớn hơn.`, `bạn ${kg(70)} có tốc độ lớn hơn, vì bị đẩy mạnh hơn.`, 'hai bạn có cùng tốc độ, vì lực bằng nhau.', `bạn ${kg(70)} đứng yên, vì nặng hơn.`], doc: true },
    8: { de: `Hai xe đẩy trên bàn nhẵn, ép lò xo giữa hai xe rồi thả ra. Xe 1 nặng ${kg(1)} có gia tốc ${ms2(4)}. Xe 2 nặng ${kg(2)} có gia tốc là`,
      ops: [ms2('0{,}5'), ms2(2), ms2(4), ms2(8)] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán đẩy tường, hành trang, lực và phản lực -->
<section class="page">
${head('BÀI 16 · ĐỊNH LUẬT 3 NEWTON', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Phát biểu <b>định luật 3 Newton</b> và viết được biểu thức</div>
<div style="margin:.3mm 0"><span class="ck"></span>Nêu <b>bốn đặc điểm</b> của cặp lực – phản lực; phân biệt với <b>hai lực cân bằng</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Giải thích vì sao lực bằng nhau mà <b>gia tốc</b> hai vật khác nhau</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Một người đứng trên ván trượt có bánh xe, hai tay đẩy mạnh vào bức tường (tường gắn chặt với mặt đất). Người đó sẽ</p>
<div class="opt"><span class="b">A</span><span>đứng yên, vì bức tường không nhúc nhích.</span></div>
<div class="opt"><span class="b">B</span><span>trượt tiến về phía bức tường.</span></div>
<div class="opt"><span class="b">C</span><span>trượt lùi ra xa bức tường.</span></div>
<div class="opt"><span class="b">D</span><span>trượt sang bên, dọc theo bức tường.</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${hinhDuDoan}</div>
${ktn([1, 2])}
${ul(`<li><b>Nhắc nhanh:</b> định luật 2 Newton ${u('\\vec a=\\vec F/m')}, ${m('\\vec a')} cùng hướng hợp lực. Vectơ đối ${m('-\\vec F')} cùng độ lớn, cùng phương, ngược chiều với ${m('\\vec F')}. Từ nghỉ, gia tốc không đổi: ${u('v=at')}.</li>`)}
<h3><i>3</i>Lực và phản lực</h3>${tag('1·1')}
<div class="chot"><b>Định luật 3 Newton:</b> trong mọi trường hợp, khi vật A tác dụng lên vật B một lực thì vật B cũng tác dụng lại vật A một lực. Hai lực này có cùng giá, cùng độ lớn, nhưng ngược chiều.</div>
<div class="fx"><div class="ten">Định luật 3 Newton</div>
<div class="fxl">${m('\\vec F_{AB}=-\\vec F_{BA}')}</div>
<ul class="dn"><li><span class="ky">${FAB}</span><span>lực A tác dụng lên B (N)</span></li><li><span class="ky">${FBA}</span><span>lực B tác dụng lên A (N)</span></li></ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div><ul style="margin-top:0">
<li>Hai lực này gọi là <b>lực và phản lực</b>; gọi lực nào là “lực” cũng được. Hai lực cùng giá, ngược chiều, cùng độ lớn, đặt vào hai vật khác nhau gọi là hai lực <b>trực đối</b>.</li>
<li><b>Ví dụ:</b> người bơi đạp chân vào thành bể thì thành bể đẩy lại người; người lao về phía trước.</li>
<li><b>Phạm vi:</b> mọi cặp lực tương tác giữa hai vật, tiếp xúc hay từ xa, vật đứng yên hay chuyển động.</li>
</ul></div>${H.boiBe()}</div>
${foot(1)}</section>

<!-- TRANG 2: bốn đặc điểm, thí nghiệm hai lực kế -->
<section class="page">
${head('BỐN ĐẶC ĐIỂM · HAI LỰC KẾ')}
<h3><i>1</i>Bốn đặc điểm của cặp lực – phản lực</h3>${tag('2·1')}
<table class="gon"><tr><th style="width:44mm">Đặc điểm</th><th>Nghĩa là</th><th style="width:44mm">Ví dụ</th></tr>
<tr><td>Cùng lúc</td><td>cùng xuất hiện, cùng mất đi</td><td>hai kim lực kế cùng nhích</td></tr>
<tr><td>Cùng loại</td><td>cùng bản chất: cùng là lực hấp dẫn, lực đàn hồi hoặc ma sát</td><td>Trái Đất hút quả táo, quả táo hút Trái Đất</td></tr>
<tr><td>Cùng độ lớn, ngược chiều</td><td>${u('F_{AB}=F_{BA}')} dù hai vật nặng nhẹ khác nhau</td><td>xe tải đâm xe con</td></tr>
<tr><td>Khác vật</td><td>mỗi lực đặt lên một vật nên không cộng với nhau</td><td>lực tay đẩy đặt lên tường, lực tường đẩy đặt lên tay</td></tr></table>
<div class="chot"><b>Ba cùng – một ngược – một khác:</b> cùng lúc, cùng loại, cùng độ lớn; ngược chiều; khác vật.</div>
<h3><i>2</i>Thí nghiệm: hai lực kế kéo nhau</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 56mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> móc hai lực kế lò xo ${N(5)} (đã chỉnh số 0) vào nhau, đặt nằm ngang. Giữ đầu lực kế 1, kéo đầu lực kế 2 chậm và đều, tăng dần qua 5 lần; mỗi lần đọc cả hai số chỉ. Thử thêm một lần kéo giật.</li></ul></div>
${H.lucKe()}</div>
<div><p style="margin:0 0 1mm"><b>Quan sát:</b> số liệu mẫu (lực kế đọc được tới ${u('\\pm 0{,}1\\ \\mathrm N')}).</p>
<table class="gon"><tr><th>Lần</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr>
<tr><th>Lực kế 1 (N)</th><td>1,0</td><td>2,0</td><td>3,0</td><td>4,1</td><td>5,0</td></tr>
<tr><th>Lực kế 2 (N)</th><td>1,0</td><td>2,0</td><td>3,1</td><td>4,0</td><td>5,0</td></tr></table></div>
<div class="tt-ly">${wl('Rút ra: so hai số chỉ ở mỗi lần, kể cả lúc kéo giật:', 2)}</div>
${ul('<li>Mỗi lực kế chỉ đo lực đặt lên chính nó: lực kế 1 đo lực lực kế 2 kéo nó, lực kế 2 đo lực lực kế 1 kéo lại.</li>')}
${ul('<li><b>Vì sao bức tường không nhúc nhích?</b> Tường cũng bị đẩy, nhưng nó gắn chặt với mặt đất (khối lượng cả Trái Đất) nên gia tốc nhỏ đến mức không thấy. Người nhẹ hơn rất nhiều nên lùi ra rõ rệt.</li>')}
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: ba bẫy, bài toán mẫu hai bạn đẩy nhau, thí nghiệm hai xe – lò xo, đời sống -->
<section class="page">
${head('BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Bằng nhau, ngược chiều thì triệt tiêu.”</b> Lực và phản lực đặt lên hai vật khác nhau nên không cộng được với nhau. Chỉ cộng các lực cùng đặt lên một vật.</span></div>
<div class="trap"><span><b>“Xe nặng đâm xe nhẹ thì lực lớn hơn.”</b> Lực hai bên luôn bằng nhau; xe nhẹ hỏng nặng hơn vì ${u('a=F/m')} của nó lớn hơn.</span></div>
<div class="trap"><span><b>“Phải có thứ gì bên ngoài để đẩy.”</b> Tên lửa đẩy khí cháy ra sau, khí cháy đẩy lại tên lửa lên trước; trong chân không vẫn vậy.</span></div></div>
<div class="fig-side" style="grid-template-columns:1fr 46mm"><div>
<table class="gon"><tr><th></th><th>Hai lực cân bằng</th><th>Lực – phản lực</th></tr>
<tr><th>Đặt lên</th><td>cùng một vật</td><td>hai vật khác nhau</td></tr>
<tr><th>Triệt tiêu?</th><td>có</td><td>không</td></tr>
<tr><th>Loại lực</th><td>có thể khác loại</td><td>cùng loại</td></tr></table>
<p style="margin:1mm 0 0">Sách nằm yên: ${m('\\vec P')} và ${m('\\vec N')} là hai lực cân bằng; ${m('\\vec N')} và ${m('\\vec N\'')} là lực và phản lực.</p></div>
${H.sachBan()}</div>
${ktn([4, 5, 6])}
<h3><i>2</i>Đời sống: đẩy cái gì, cái đó đẩy lại</h3>
${ul('<li><b>Bơi:</b> tay đẩy nước ra sau, nước đẩy người tiến lên.</li>')}
${ul('<li><b>Đi bộ:</b> chân đẩy đất ra sau, đất đẩy người lên trước (ma sát nghỉ); sàn trơn khó đi vì lực này nhỏ.</li>')}
${ul('<li><b>Súng giật:</b> súng đẩy đạn về trước, đạn đẩy súng về sau. <b>Đá bóng:</b> chân đá vào bóng thì bóng đẩy lại chân.</li>')}
${ul('<li><b>Đạp xe:</b> chân đạp bàn đạp thì bàn đạp đẩy lại chân.</li>')}
<h3><i>3</i>Bài toán mẫu: hai bạn đẩy nhau trên ván trượt</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div>
<p style="margin-top:0">Hai bạn A (${kg(40)}) và B (${kg(60)}) đứng đối diện nhau trên hai ván trượt có bánh xe, hai tay chạm nhau. Bạn A đẩy bạn B bằng lực ${N(120)}. Bỏ qua ma sát. Tính gia tốc của mỗi bạn.</p>
<ul style="margin-top:0"><li>Định luật 3: ${u('F_{AB}=120\\ \\mathrm N')} nên ${u('F_{BA}=120\\ \\mathrm N')}, ngược chiều.</li>
<li>Định luật 2 cho từng bạn: ${u('a_A=\\dfrac{120}{40}=3\\ \\mathrm{m/s^2}')}; ${u('a_B=\\dfrac{120}{60}=2\\ \\mathrm{m/s^2}')}.</li>
<li>Kiểm tra: ${u('m_Aa_A=m_Ba_B=120\\ \\mathrm N')}; hai bạn trượt ngược chiều, bạn nhẹ có gia tốc lớn hơn.</li></ul>
</div>${H.haiBan()}</div>
${ul(`<li><b>Đổi chiều bài toán:</b> đo được ${u('a_B=1\\ \\mathrm{m/s^2}')} thì lực đẩy ${u('F=m_Ba_B=60\\ \\mathrm N')}; lực lên A cũng ${N(60)} nên ${u('a_A=\\dfrac{60}{40}=1{,}5\\ \\mathrm{m/s^2}')}.</li>`)}
<div class="fx"><div class="ten">Hai vật chỉ tương tác với nhau</div>
<div class="fxl">${m('m_Aa_A=m_Ba_B')}</div>
<div class="fxg">Chỉ dùng khi lực tương tác là hợp lực lên mỗi vật (bỏ qua ma sát và các lực khác).</div></div>
${ktn([7, 8])}
${ul(`<li><b>Thí nghiệm hai xe – lò xo · Làm:</b> ép lò xo giữa hai xe trên bàn nhẵn rồi thả; cảm biến đo lực và gia tốc từng xe; lặp lại khi chất thêm gia trọng lên một xe.</li>`)}
<div class="tt-ly">${wl('Quan sát và rút ra: so lực và gia tốc của xe nặng với xe nhẹ:', 2)}</div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell, 6 câu Trả bài) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Phát biểu định luật 3 Newton.', 3)}
${cot('<b>2.</b> Viết biểu thức, nói rõ từng kí hiệu.', 3)}
${cot('<b>3.</b> Nêu bốn đặc điểm của cặp lực – phản lực. Hai lực kế móc nhau chỉ thế nào?', 4)}
${cot('<b>4.</b> Hai lực cân bằng khác lực – phản lực ở những điểm nào?', 3)}
${cot('<b>5.</b> Lực hai bên bằng nhau, vì sao gia tốc hai vật lại khác nhau?', 3)}
${cot(`<b>6.</b> Hệ thức ${m('m_Aa_A=m_Ba_B')} suy ra từ đâu? Khi nào được dùng?`, 3)}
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
    ['★', `A đẩy B bằng lực ${N(30)}. Lực B đẩy A có độ lớn bao nhiêu, hướng nào?`, 1],
    ['★★', `Hai bạn ${kg(50)} và ${kg(40)} đứng trên hai ván trượt, đẩy nhau bằng lực ${N(100)}; bỏ qua ma sát. Tính gia tốc của mỗi bạn.`, 2],
    ['★★★', `Ngựa ${kg(400)} kéo xe ${kg(200)} bằng dây. Đất đẩy chân ngựa về phía trước ${N(900)}, ma sát cản xe ${N(300)}; ngựa và xe cùng gia tốc. Tính gia tốc và lực căng dây ${m('T')}. Gợi ý: viết định luật 2 riêng cho xe và cho ngựa; dây kéo ngựa về phía sau.`, 5],
  ])}
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-newton3-01-20261127.mp4', 'Hai lực kế móc nhau', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    ['https://youtu.be/UH0gJ6YhQ-U', 'Hai người đẩy nhau trên ván trượt', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Đẩy vật cố định: lực đẩy lại và gia tốc người ★</h3>${tag('7·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Một người khối lượng ${kg(60)} đi giày trượt patin, đặt hai tay vào bức tường thẳng đứng rồi đẩy tường bằng lực nằm ngang có độ lớn ${N(90)}. Bỏ qua ma sát giữa giày và sàn.</div>${sm(H.d1('Bỏ qua ma sát. Hình không vẽ lực của tường.').replace('>thành gắn<', '>tường gắn<'), 44)}</div>`
  + p2([`Lực tường tác dụng lên người có độ lớn ${N(90)}.`,
        'Lực người đẩy tường và lực tường đẩy người là hai lực cân bằng.',
        `Gia tốc của người lúc đang đẩy có độ lớn ${ms2('1{,}5')}.`,
        'Trong lúc đẩy, người chuyển động lại gần bức tường.']), 4)}
${tl('Phần III', `Phi hành gia khối lượng ${kg(80)} (kể cả bộ đồ) đang lơ lửng đứng yên cạnh trạm vũ trụ thì đẩy vào thành trạm bằng lực không đổi ${N(40)} trong ${s_('0{,}5')}. Tốc độ của phi hành gia lúc rời thành trạm là bao nhiêu mét trên giây?`, lines(3) + p3())}
<h3><i>2</i>Dạng 2 · Lực tương tác không cộng vào hợp lực ★★</h3>${tag('7·2')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 46mm"><div>Ngựa kéo xe khối lượng ${kg(300)} trên đường nằm ngang bằng lực ${N(800)} dọc theo dây kéo nằm ngang. Mặt đường tác dụng lên xe lực ma sát ${N(200)}. Gia tốc của xe là bao nhiêu ${m('\\mathrm{m/s^2}')}?</div>${sm(H.d2(), 46)}</div>`, 3)}
${tl('Phần I', `Đầu máy kéo toa xe khối lượng ${kg(2000)} trên đường ray nằm ngang bằng lực ${N(5000)}. Lực cản tác dụng lên toa có độ lớn ${N(1000)}. Gia tốc của toa xe là`
  + p1([ms2(0), ms2('2{,}0'), ms2('2{,}5'), ms2('3{,}0')]), wl('Lời giải ngắn:', 2) + chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Hai vật tương tác: gia tốc và vận tốc ★★★</h3>${tag('8·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 46mm"><div>Trên đường ray nhẵn nằm ngang, xe A khối lượng ${kg('1{,}5')} chạy tới va vào xe B khối lượng ${kg('0{,}5')} đang đứng yên. Trong ${s_('0{,}2')} hai xe tương tác, xe B tăng tốc từ nghỉ đến ${ms('2{,}4')}. Coi lực tương tác không đổi.</div>${sm(H.d3(), 46)}</div>`
  + p2([`Gia tốc của xe B có độ lớn ${ms2(12)}.`,
        'Lực xe B tác dụng lên xe A nhỏ hơn lực xe A tác dụng lên xe B, vì xe A nặng hơn.',
        `Gia tốc của xe A có độ lớn ${ms2(4)}.`,
        `Trong thời gian tương tác, vận tốc của xe A giảm ${ms('1{,}2')}.`]), 5)}
${tl('Phần III', `Hai bạn A (${kg(45)}) và B (${kg(60)}) đứng yên trên giày trượt, đẩy tay nhau trong ${s_('0{,}5')}; bỏ qua ma sát, coi lực đẩy không đổi. Lúc buông tay, A đạt tốc độ ${ms('2{,}0')}. Tốc độ của B lúc buông tay là bao nhiêu mét trên giây?`, lines(4) + p3())}
<h3><i>4</i>Dạng 4 · Nhận biết cặp lực – phản lực ★</h3>${tag('8·2')}
${vd('Phần I', 'Quả táo treo trên cành cây, đang đứng yên. Phản lực của trọng lực tác dụng lên quả táo là lực'
  + p1(['cành cây kéo quả táo.', 'quả táo kéo cành cây.', 'quả táo hút Trái Đất.', 'Trái Đất hút quả táo.']), 0)}
${tl('Phần II', 'Chiếc cặp sách treo vào móc trên tường bằng quai, đang đứng yên.'
  + p2(['Trọng lực tác dụng lên cặp và lực quai kéo cặp là hai lực cân bằng.',
        'Trọng lực tác dụng lên cặp và lực quai kéo cặp là cặp lực – phản lực.',
        'Phản lực của lực quai kéo cặp là lực cặp kéo quai.',
        'Phản lực của trọng lực tác dụng lên cặp đặt lên móc tường.']), lines(1))}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Bài tổng hợp: hai bạn đẩy nhau trên ván trượt</h3>${tag('9·1')}
${tl('Phần II · gộp dạng 1, 3, 4', `Hai bạn A (${kg(40)}) và B (${kg(50)}) đứng yên trên hai ván trượt có bánh xe, đẩy tay nhau bằng lực không đổi có độ lớn ${N(100)} trong ${s_('0{,}4')}. Bỏ qua ma sát.`
  + p2(['Lực A đẩy B và lực B đẩy A là hai lực cân bằng nên hai bạn vẫn đứng yên.',
        `Gia tốc của A có độ lớn ${ms2('2{,}5')}.`,
        `Lúc buông tay, tốc độ của B là ${ms('0{,}8')}.`,
        'Sau khi buông tay, hai bạn chuyển động cùng chiều.']), lines(5))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 0,25 &nbsp;|&nbsp; D2: B &nbsp;|&nbsp; D3: 1,5 &nbsp;|&nbsp; D4: a) Đúng · b) Sai · c) Đúng · d) Sai &nbsp;|&nbsp; Tổng hợp: a) Sai · b) Đúng · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
