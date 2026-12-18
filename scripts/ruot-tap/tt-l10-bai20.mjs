// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs, tt-l10-bai19.mjs) cho VL10 Bài 20 · Một số ví dụ về cách giải
// các bài toán thuộc phần động lực học (lesson 65). Nội dung theo content/lesson-samples/l10-giai-bai-toan-dong-luc-hoc/theory.src.html
// (bản khớp SGK KNTT 17/12: mở bài hai làn cầu trượt, hành trang H1–H2, II.1 bốn bước + cầu nối a, II.2 mặt ngang + kéo xiên, II.3 mặt nghiêng
// + thí nghiệm hai hộp, II.4 hai vật nối dây, II.5 đo thử xe lăn (bảng số liệu minh hoạ), bốn bẫy, Trả bài, bài toán mẫu V, đời sống, thử thách).
// Không có scripts/data/bai-tap-mau/65.json → 4 dạng theo bài tập mẫu ruột tập cũ (mặt ngang/kéo xiên, mặt nghiêng, bài toán ngược, hai vật nối dây),
// mỗi dạng một Ví dụ + một Tự làm (số liệu mới), đề theo cấu trúc đề Bộ; tổng hợp Phần II gộp dạng 3, 4.
// Soát chéo số liệu cùng trang: Câu 3 (web Câu 1) đổi sang hộp 15 kg/60 N để khác ví dụ thùng 20 kg/80 N của mục mặt ngang; ví dụ hai vật trên sàn
// đổi F = 50 N (a = 3) để khác a = 2 của bài toán mẫu và thí nghiệm xe lăn; ví dụ trong hộp bẫy (bóng sút, tung bóng, hộp 10 kg/30 N) khác
// các câu Kiểm tra nhanh ngay sau (hộp lên dốc, ván 20°→40°, tủ 50 kg/120 N). Thử thách ★★ đổi số (20 m/s, 50 m) để khác Dạng 3.
// Bài không có PhET → trang 6 QR hai video thí nghiệm (hai hộp trên ván nghiêng, xe lăn – quả nặng).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_DO=1 RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai20.mjs → out/ruot-tap-vl10-bai20-tomtat.pdf
import { hinhL10b20 as H } from './hinh-l10-bai20.mjs';

export const traTT = 'hành trang 1·1 · bốn bước 1·2 · mặt ngang, kéo xiên 1·3 · mặt nghiêng 2·1 · hai hộp 2·2 · hai vật nối dây 2·3 · xe lăn 2·4 · bẫy 3·1 · bài toán mẫu 3·2 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  // Ví dụ: dòng lấp đáy trang tối đa +1 so với bài giải mẫu
  const vd = (phan, de, k) => T.vd(phan, de, k).replace('class="mau gian"', `class="mau gian" data-gian="${k ? 1 : 0}"`);
  const nw = (s) => `<span class="nw">${s}</span>`;
  const sm = (fig, w = 40) => fig.replace('<figure class="fig"', `<figure class="fig" style="width:${w}mm;justify-self:end"`);
  const u = (s) => nw(m(s));
  const N = (x) => u(`${x}\\ \\mathrm N`), kg = (x) => u(`${x}\\ \\mathrm{kg}`);
  const ms = (x) => u(`${x}\\ \\mathrm{m/s}`), ms2 = (x) => u(`${x}\\ \\mathrm{m/s^2}`);
  const mm = (x) => u(`${x}\\ \\mathrm m`), ss = (x) => u(`${x}\\ \\mathrm s`);
  const g10 = u('g=10\\ \\mathrm{m/s^2}');
  const Fms = m('F_{\\mathrm{ms}}');
  const vid = (f) => `https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-giaibt-dlh-${f}.mp4`;
  // Tự làm Phần I: khung không kéo quá ~4 dòng (lấp đáy tối đa tới 4 dòng)
  const tl1 = (de, k) => tl('Phần I', de, wl('Lời giải ngắn:', k) + chon()).replace('class="tl gian"', `class="tl gian" data-gian="${4 - k}"`);
  const ul = (s) => `<div class="tt-ly"><ul style="margin-top:0">${s}</ul></div>`;
  // câu hỏi + dòng viết chung một khối (không để dòng viết mồ côi đầu trang sau)
  const ulv = (s, k) => `<div class="tt-ly"><ul style="margin-top:0">${s}</ul>${wl('', k)}</div>`;
  // Kiểm tra nhanh: chép H1–H2 (hành trang) và tl-quiz Câu 1–7 của theory.src.html, đánh số lại theo thứ tự in, không in đáp án;
  // Câu 3 đổi số (khác ví dụ thùng sách cùng trang); phương án viết lại cho dài xấp xỉ nhau.
  const ktn = ktnTu({
    1: { de: `Vật nằm trên mặt phẳng nghiêng góc ${m('\\alpha')} so với phương ngang. Thành phần của trọng lực ${m('P')} song song với mặt nghiêng là`,
      ops: [m('P\\cos\\alpha'), m('P\\tan\\alpha'), m('P\\sin\\alpha'), m('P')] },
    2: { de: `Vật trượt trên sàn, phản lực của sàn ${N(50)}, hệ số ma sát trượt ${u('\\mu=0{,}2')}. Lực ma sát trượt là`,
      ops: [N(10), N(250), N('0{,}004'), N('50{,}2')] },
    3: { de: `Kéo hộp ${kg(15)} trên sàn ngang bằng lực ${N(60)}, dây chếch lên ${u('30^\\circ')} so với sàn; ${u('\\mu=0{,}2')}; ${g10}. Lực ma sát trượt là`,
      ops: [N(30), N(24), N(36), N('10{,}4')] },
    4: { de: `Hộp trượt xuống dốc nghiêng ${u('30^\\circ')}, ${u('\\mu=0{,}2')}, ${g10}. Gia tốc của hộp xấp xỉ`,
      ops: [ms2('5{,}0'), ms2('3{,}0'), ms2('6{,}7'), ms2('3{,}3')] },
    5: { de: `Với chiều (+) đi vòng theo dây như hình ở mục 3, phương trình đúng cho vật treo ${m('m_2')} là`,
      ops: [m('P_2-T=m_2a'), m('T-P_2=m_2a'), m('P_2=m_2a'), m('P_2-T=(m_1+m_2)\\,a')], doc: true },
    6: { de: 'Đẩy hộp trượt lên một con dốc rồi buông tay. Lúc hộp còn đang trượt lên, các lực tác dụng lên hộp là',
      ops: [`${m('\\vec P')}, ${m('\\vec N')}, lực đẩy của tay và ma sát.`, `${m('\\vec P')}, ${m('\\vec N')}, “lực đà” lên dốc và ma sát.`,
        `${m('\\vec P')}, ${m('\\vec N')} và ma sát hướng xuống dốc.`, `${m('\\vec P')}, ${m('\\vec N')} và ma sát hướng lên dốc.`], doc: true },
    7: { de: `Hộp trượt xuống một tấm ván. Nâng ván từ ${u('20^\\circ')} lên ${u('40^\\circ')} (hộp vẫn trượt). Phản lực ${m('N')} và ma sát trượt thay đổi thế nào?`,
      ops: ['Cả hai không đổi.', 'Cả hai cùng giảm.', `${m('N')} giảm, ma sát tăng.`, 'Cả hai cùng tăng.'] },
    8: { de: `Đẩy hộp trượt lên tấm ván nghiêng góc ${m('\\alpha')} rồi buông tay (bỏ ma sát); hộp dừng lại rồi trượt xuống. Chọn chiều (+) hướng lên dốc. Gia tốc của hộp`,
      ops: [`lên ${m('-g\\sin\\alpha')}; xuống ${m('+g\\sin\\alpha')}.`, `lên ${m('+g\\sin\\alpha')}; xuống ${m('-g\\sin\\alpha')}.`,
        `ở đỉnh 0; lúc khác ${m('-g\\sin\\alpha')}.`, `luôn bằng ${m('-g\\sin\\alpha')}.`], doc: true },
    9: { de: `Đẩy ngang một tủ quần áo ${kg(50)} bằng lực ${N(120)}, tủ không nhúc nhích. Hệ số ma sát nghỉ ${u('0{,}4')}, ${g10}. Lực ma sát của sàn lên tủ là`,
      ops: [N(120), N(200), N(0), N(80)] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán cầu trượt, hành trang, bốn bước, mặt ngang + kéo xiên -->
<section class="page">
${head('BÀI 20 · GIẢI BÀI TOÁN ĐỘNG LỰC HỌC', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Thuộc quy trình <b>4 bước</b> giải bài toán động lực học</div>
<div style="margin:.3mm 0"><span class="ck"></span>Áp vào <b>mặt ngang</b>, <b>mặt nghiêng</b>, <b>hai vật nối dây</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Tránh bốn cái bẫy thường gặp</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Cầu trượt đôi: hai làn giống hệt nhau, cùng độ dốc. Hai bạn, một bạn nặng gấp đôi bạn kia, mặc quần cùng loại vải, ngồi ở đỉnh hai làn, cùng buông tay. Bỏ qua sức cản không khí. Ai xuống tới chân cầu trượt trước?</p>
<div class="opt"><span class="b">A</span><span>Bạn nặng gấp đôi, xuống nhanh gấp đôi.</span></div>
<div class="opt"><span class="b">B</span><span>Bạn nặng hơn, xuống nhanh hơn một chút.</span></div>
<div class="opt"><span class="b">C</span><span>Hai bạn tới chân cầu gần như cùng lúc.</span></div>
<div class="opt"><span class="b">D</span><span>Bạn nhẹ hơn xuống nhanh hơn một chút.</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.cauTruot('Hai làn cầu trượt cùng độ dốc.')}</div>
<h3><i>3</i>Hành trang</h3>${tag('1·1')}
${ul(`<li>Mặt nghiêng góc ${m('\\alpha')}: thành phần của ${m('\\vec P')} dọc mặt nghiêng và vuông góc mặt nghiêng (ôn Bài 13).</li>`)}
${ul(`<li>Ma sát trượt ${u('F_{\\mathrm{ms}}=\\mu N')} (Bài 18); định luật II Newton ${u('\\vec a=\\vec F/m')}, ${m('\\vec F')} là hợp lực (Bài 15).</li>`)}
${ktn([1, 2])}
<h3><i>4</i>Bốn bước, một cầu nối</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Vẽ:</b> hình, chọn vật khảo sát, chọn hệ trục: Ox theo chiều chuyển động dự kiến, chọn một lần, giữ đến hết bài; Oy vuông góc.</li>
<li><b>Kể lực:</b> mỗi lực phải chỉ ra được vật nào gây ra; vẽ chung gốc ở trọng tâm.</li>
</ul></div>${H.cauNoi()}</div>
${ul(`<li><b>Viết</b> định luật II Newton cho vật: ${u('\\vec P+\\vec N+\\vec F+\\dots=m\\vec a')} (vế trái chỉ gồm lực tác dụng lên vật khảo sát).</li>`)}
${ul('<li><b>Chiếu và giải:</b> chiếu lên Ox, Oy (lực cùng chiều trục ghi +, ngược chiều ghi −, vuông góc ghi 0); tìm gia tốc, ghép công thức chuyển động; kiểm đơn vị, dấu.</li>')}
${ul(`<li><b>Bài toán thuận:</b> biết lực → tìm ${m('a')} → tìm ${m('v')}, ${m('s')}, ${m('t')}. <b>Bài toán ngược:</b> biết ${m('v')}, ${m('s')}, ${m('t')} → tìm ${m('a')} → tìm lực.</li>`)}
<div class="fx"><div class="ten">Công thức động học hay ghép ở bước 4</div>
<div class="fxl">${m('\\begin{aligned}v&=v_0+at\\\\ s&=v_0t+\\tfrac12at^2\\\\ v^2-v_0^2&=2as\\end{aligned}')}</div></div>
<h3><i>5</i>Tình huống 1: mặt ngang có ma sát</h3>${tag('1·3')}
${ul(`<li><b>Ví dụ:</b> kéo thùng sách ${kg(20)} trên sàn bằng lực nằm ngang ${N(80)}, ${u('\\mu=0{,}3')}, ${g10}. Ox theo chiều kéo, Oy hướng lên.</li>`)}
${ul(`<li>Kể lực: ${m('\\vec P')} (Trái Đất), ${m('\\vec N')} (sàn), ${m('\\vec F')} (dây), ${m('\\vec F_{\\mathrm{ms}}')} (sàn, ngược chiều trượt).</li>`)}
${ul(`<li>Oy: ${u('N-P=0')}, nên ${u('N=200\\ \\mathrm N')}. Ox: ${u('F-\\mu N=ma')}, nên ${u('a=\\dfrac{80-60}{20}=1\\ \\mathrm{m/s^2}')}.</li>`)}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Kéo xiên lên góc ${m('\\alpha')}:</b> dây nhấc bớt thùng, Oy cho ${u('N+F\\sin\\alpha-P=0')}.</li>
<li>Phản lực nhỏ hơn ${m('mg')} nên ma sát nhỏ hơn khi kéo ngang.</li>
</ul></div>${H.keoXien()}</div>
<div class="fx"><div class="ten">Kéo xiên lên trên mặt ngang có ma sát</div>
<div class="fxl">${m('\\begin{aligned}N&=mg-F\\sin\\alpha\\\\ F\\cos\\alpha-\\mu N&=ma\\end{aligned}')}</div></div>
${ktn([3])}
${foot(1)}</section>

<!-- TRANG 2: mặt nghiêng, thí nghiệm hai hộp, hai vật nối dây, đo thử xe lăn -->
<section class="page">
${head('MẶT NGHIÊNG · HAI VẬT NỐI DÂY')}
<h3><i>1</i>Tình huống 2: mặt phẳng nghiêng</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 48mm"><div><ul style="margin-top:0">
<li>Chọn Ox <b>dọc mặt nghiêng</b>, chiều xuống dốc; Oy vuông góc mặt nghiêng.</li>
<li>Chỉ ${m('\\vec P')} phải tách: dọc dốc ${m('P\\sin\\alpha')}, vuông góc ${m('P\\cos\\alpha')}.</li>
<li>Oy: ${u('N-P\\cos\\alpha=0')}. Ox (trượt xuống): ${u('mg\\sin\\alpha-\\mu mg\\cos\\alpha=ma')}.</li>
</ul></div>${H.docTach()}</div>
<div class="fx"><div class="ten">Vật trượt xuống dốc có ma sát</div>
<div class="fxl">${m('\\begin{aligned}N&=mg\\cos\\alpha\\\\ a&=g(\\sin\\alpha-\\mu\\cos\\alpha)\\end{aligned}')}</div>
<div>Không còn ${m('m')}: mọi vật cùng hệ số ma sát trượt xuống với cùng gia tốc. Bỏ ma sát: ${u('a=g\\sin\\alpha')}.</div></div>
${ul(`<li><b>Vật nằm yên trên dốc</b> khi ${u('mg\\sin\\alpha\\le\\mu_n mg\\cos\\alpha')}, tức ${u('\\tan\\alpha\\le\\mu_n')} (${m('\\mu_n')}: hệ số ma sát nghỉ). Ma sát nghỉ lúc đó bằng ${m('mg\\sin\\alpha')}, vừa đủ giữ vật.</li>`)}
<h3><i>2</i>Thí nghiệm: hai hộp, một nhẹ một nặng</h3>${tag('2·2')}
${ul(`<li><b>Làm:</b> hai hộp bút giống nhau, một hộp rỗng, một hộp nhét đầy đồ. Đặt cạnh nhau ở đầu tấm ván nghiêng khoảng ${u('30^\\circ')}, thả cùng lúc.</li>`)}
${ul('<li><b>Quan sát:</b> hộp nào tới chân ván trước?</li>')}
${wl('', 1)}
${ulv('<li><b>Rút ra:</b> gia tốc trượt có phụ thuộc khối lượng không? Đối chiếu với câu Dự đoán ở mục Dự đoán trước khi học.</li>', 1)}
${ktn([4])}
<h3><i>3</i>Tình huống 3: hai vật nối dây qua ròng rọc</h3>${tag('2·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Dây không dãn:</b> hai vật có cùng độ lớn gia tốc ${m('a')}.</li>
<li><b>Dây và ròng rọc nhẹ</b>, không ma sát: lực căng ${m('T')} như nhau ở hai đầu dây.</li>
<li><b>Chiều (+) đi vòng theo dây</b> (như hình), để một ${m('a')} dùng chung cho cả hai vật.</li>
<li>Viết định luật II cho <b>từng vật</b> rồi cộng lại: ${m('T')} triệt tiêu.</li>
</ul></div>${H.rrDuong()}</div>
${ktn([5])}
${ul(`<li><b>Ví dụ trên sàn ngang:</b> lực ngang ${N(50)} kéo vật ${u('m_1=4\\ \\mathrm{kg}')}; dây không dãn nối ${m('m_1')} với ${u('m_2=6\\ \\mathrm{kg}')} phía sau; ${u('\\mu=0{,}2')} cho cả hai; ${g10}.</li>`)}
${ul(`<li>${m('m_1')}: ${u('F-T-\\mu m_1g=m_1a')}. ${m('m_2')}: ${u('T-\\mu m_2g=m_2a')}. Cộng lại: ${u('50-0{,}2\\cdot100=10a')}, nên ${u('a=3\\ \\mathrm{m/s^2}')}.</li>`)}
${ul(`<li>Từ ${m('m_2')}: ${u('T=6\\cdot3+0{,}2\\cdot60=30\\ \\mathrm N')}. Kiểm ${m('m_1')}: ${u('50-30-8=12=4\\cdot3')}.</li>`)}
<h3><i>4</i>Đo thử: xe lăn kéo bởi quả nặng</h3>${tag('2·4')}
${ul(`<li><b>Làm:</b> xe lăn ${u('m_1=0{,}40\\ \\mathrm{kg}')} trên máng ngang, nối dây qua ròng rọc với quả nặng ${u('m_2=0{,}10\\ \\mathrm{kg}')}. Thả từ nghỉ, đo thời gian ${m('t')} xe đi ${mm('0{,}80')} bằng cổng quang; làm 5 lần, tính ${u('a=2s/t^2')}.</li>`)}
${ul(`<li><b>Quan sát</b> (số liệu minh hoạ): điền các ô trống.</li>`)}
<table class="gon"><tr><th>Lần</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr>
<tr><th>${m('t')} (s)</th><td>0,93</td><td>0,95</td><td>0,92</td><td>0,94</td><td>0,93</td></tr>
<tr><th>${m('a')} (m/s²)</th><td>1,85</td><td></td><td>1,89</td><td></td><td>1,85</td></tr></table>
${ulv(`<li><b>Rút ra:</b> bỏ ma sát, viết định luật II cho từng vật, tìm ${m('a')} theo ${m('m_1')}, ${m('m_2')}, ${m('g')}. Đem so với ${m('a')} đo: lệch về một phía hay lung tung? Vì sao?</li>`, 3)}
${foot(2)}</section>

<!-- TRANG 3: bốn bẫy, bài toán mẫu, đời sống -->
<section class="page">
${head('BỐN CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Bốn cái bẫy của bài này</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Thiếu lực, thừa lực.”</b> Mỗi lực phải do một vật gây ra. Quả bóng đã rời chân thì không còn “lực sút”; nó bay tiếp nhờ quán tính. Hay quên: ${m('\\vec N')}, ma sát, lực căng.</span></div>
<div class="trap"><span><b>“Phản lực lúc nào cũng bằng ${m('mg')}.”</b> Chỉ đúng trên mặt ngang, không có lực xiên. Kéo xiên lên: ${u('N=mg-F\\sin\\alpha')}; mặt nghiêng: ${u('N=mg\\cos\\alpha')}. Đọc ${m('N')} từ trục Oy.</span></div>
<div class="trap"><span><b>“Đổi chiều (+) giữa chừng.”</b> Tung bóng thẳng lên, chọn (+) hướng lên: ${u('a=-g')} cả lúc lên, lúc ở đỉnh, lúc xuống. Vật quay đầu thì ${m('v')} đổi dấu, ${m('a')} thì không.</span></div>
<div class="trap"><span><b>“Ma sát nghỉ cũng bằng ${m('\\mu N')}.”</b> Hộp ${kg(10)}, ${u('\\mu_n=0{,}5')}, đẩy ngang ${N(30)} mà hộp đứng yên: ma sát nghỉ bằng ${N(30)} (từ cân bằng), không phải ${N(50)}. Chỉ ma sát trượt mới bằng ${m('\\mu N')}.</span></div></div>
${ktn([6])}
${ktn([7])}
${ktn([8])}
${ktn([9])}
<h3><i>2</i>Bài toán mẫu: hai vật nối dây qua ròng rọc</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>Khối gỗ ${u('m_1=2\\ \\mathrm{kg}')} trên mặt bàn ngang, nối dây nhẹ không dãn vắt qua ròng rọc ở mép bàn với quả nặng ${u('m_2=1\\ \\mathrm{kg}')} treo thẳng đứng. Hệ số ma sát gỗ – bàn ${u('0{,}2')} (nghỉ và trượt như nhau). Thả hệ từ nghỉ; bỏ qua khối lượng, ma sát của ròng rọc; ${g10}. Tính gia tốc, lực căng dây và quãng đường quả nặng đi được sau ${ss(1)}.</li>
</ul></div>${H.d5('')}</div>
${ul(`<li><b>Kiểm trượt:</b> giả sử đứng yên thì ${u('T=P_2=10\\ \\mathrm N')}, cần ma sát nghỉ ${N(10)}, vượt mức trần ${u('\\mu m_1g=4\\ \\mathrm N')}: hệ chuyển động, ma sát trượt ${N(4)}.</li>`)}
${ul(`<li><b>Kể lực, viết, chiếu:</b> ${m('m_1')} (chịu ${m('\\vec P_1')}, ${m('\\vec N_1')}, ${m('\\vec T')}, ${m('\\vec F_{\\mathrm{ms}}')}): ${u('T-\\mu m_1g=m_1a')}. ${m('m_2')} (chịu ${m('\\vec P_2')}, ${m('\\vec T')}): ${u('m_2g-T=m_2a')}.</li>`)}
${ul(`<li><b>Giải:</b> cộng lại, ${u('a=\\dfrac{m_2g-\\mu m_1g}{m_1+m_2}=\\dfrac{10-4}{3}=2\\ \\mathrm{m/s^2}')}; ${u('T=m_2(g-a)=8\\ \\mathrm N')}; ${u('s=\\tfrac12\\cdot2\\cdot1^2=1\\ \\mathrm m')}.</li>`)}
${ul(`<li><b>Kiểm:</b> ${u('a>0')}: đúng chiều đã chọn; ${u('T<P_2')}: hợp lí vì quả nặng đi xuống nhanh dần; thế lại ${m('m_1')}: ${u('8-4=2\\cdot2')}.</li>`)}
${ul(`<li><b>Đổi số:</b> quả nặng ${kg(2)}: ${u('a=\\dfrac{20-4}{4}=4\\ \\mathrm{m/s^2}')}; ${u('T=2\\,(10-4)=12\\ \\mathrm N')}.</li>`)}
${ulv(`<li><b>Điền bước còn thiếu:</b> cùng hệ, lót khối gỗ bằng cao su, hệ số ma sát ${u('0{,}6')}. Ma sát nghỉ lớn nhất bằng bao nhiêu? Hệ có chuyển động không? Ma sát lúc này bằng bao nhiêu?</li>`, 1)}
<h3><i>3</i>Đời sống</h3>
${ul('<li><b>Cầu trượt, máng trượt nước:</b> muốn nhanh hơn thì dốc hơn hoặc dội nước cho bớt ma sát.</li>')}
${ul(`<li><b>Ô tô đỗ trên dốc:</b> ma sát nghỉ giữ xe bằng ${m('mg\\sin\\alpha')}; dốc quá thì vượt mức trần ${m('\\mu_n mg\\cos\\alpha')}, xe trượt dù đã phanh.</li>`)}
${ul('<li><b>Cáp treo lên núi:</b> ca bin và cáp là hệ vật nối dây; lực căng cáp tính theo 4 bước cho từng ca bin.</li>')}
${ul(`<li><b>Kéo bao gạo:</b> kéo hơi xiên lên nhẹ tay hơn kéo ngang vì ${m('N')} giảm; xiên quá thì phần kéo ngang ${m('F\\cos\\alpha')} giảm nhiều, lại tốn sức hơn.</li>`)}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell, 6 câu theo 4 ô Chốt mục + 2 câu Trả bài) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Bốn bước giải bài toán động lực học là gì? Chọn trục Ox thế nào?', 4)}
${cot('<b>2.</b> Đại lượng nào nối lực với chuyển động? Nêu hai loại bài toán.', 3)}
${cot(`<b>3.</b> Kéo xiên lên góc ${m('\\alpha')} trên mặt ngang: phản lực ${m('N')} bằng bao nhiêu? Viết phương trình chiếu lên Ox.`, 3)}
${cot(`<b>4.</b> Mặt nghiêng góc ${m('\\alpha')}: chọn trục thế nào, ${m('N')} bằng bao nhiêu, gia tốc khi trượt xuống?`, 4)}
${cot('<b>5.</b> Hai vật nối dây qua ròng rọc: chung những gì? Chiều (+) chọn ra sao?', 3)}
${cot(`<b>6.</b> Khi nào được dùng ${u('F_{\\mathrm{ms}}=\\mu N')}? Vật đứng yên thì ma sát tính thế nào?`, 3)}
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
    ['★', `Vật trượt không ma sát, từ nghỉ, trên dốc ${u('30^\\circ')}; ${g10}. Tính gia tốc và tốc độ sau ${ss(2)}.`, 3],
    ['★★', `<b>Bài toán ngược.</b> Ô tô ${kg(1000)} đang chạy ${ms(20)} trên đường ngang thì phanh gấp, trượt ${mm(50)} rồi dừng; ${g10}. Tính lực hãm (chỉ là ma sát trượt) và hệ số ma sát trượt.`, 4],
  ])}
<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>${thuThach([
    ['★★★', `<b>Vật chồng.</b> Ván ${kg(2)} trên sàn nhẵn, khối ${kg(1)} đặt trên ván, hệ số ma sát khối – ván ${u('0{,}3')} (nghỉ và trượt như nhau); ${g10}. Kéo ván ngang bằng ${N(6)}: khối có trượt trên ván không? Kéo ${N(12)} thì sao?`, 5],
  ])}</div>${H.vatChong('')}</div>
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    [vid('01-20261127'), 'Hai hộp bút trên ván nghiêng', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    [vid('02-20261127'), 'Xe lăn nối quả nặng qua ròng rọc', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Mặt ngang: kéo ngang, kéo xiên ★</h3>${tag('7·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Thùng hàng ${kg(30)} đứng yên trên sàn ngang; hệ số ma sát trượt giữa thùng và sàn là ${u('0{,}25')}; ${g10}. Kéo thùng bằng lực ${N(120)}. Cho ${u('\\sin37^\\circ=0{,}6')}; ${u('\\cos37^\\circ=0{,}8')}.</div>${sm(H.d2(''), 40)}</div>`
  + p2([`Nếu kéo nằm ngang thì phản lực của sàn lên thùng là ${N(300)}.`,
        `Kéo bằng dây chếch lên ${u('37^\\circ')} thì phản lực của sàn lên thùng là ${N(372)}.`,
        `Kéo bằng dây chếch lên ${u('37^\\circ')} thì lực ma sát trượt là ${N(57)}.`,
        `Kéo bằng dây chếch lên ${u('37^\\circ')} thì gia tốc của thùng là ${ms2('1{,}3')}.`]), 4)}
${tl1(`Kéo hộp ${kg(10)} từ nghỉ trên sàn ngang bằng lực nằm ngang ${N(40)}; hệ số ma sát trượt ${u('0{,}3')}; ${g10}. Gia tốc của hộp là`
  + p1([ms2('4{,}0'), ms2('1{,}0'), ms2('3{,}0'), ms2('7{,}0')]), 2)}
<h3><i>2</i>Dạng 2 · Vật trượt xuống mặt phẳng nghiêng ★★</h3>${tag('7·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Vật ${kg('2{,}0')} trượt từ nghỉ ở đỉnh dốc dài ${mm(10)}, nghiêng ${u('30^\\circ')} so với phương ngang; hệ số ma sát trượt ${u('0{,}1')}; ${g10}; ${u('\\cos30^\\circ\\approx0{,}866')}.</div>${sm(H.d3(''), 40)}</div>`
  + p2([`Phản lực của mặt dốc lên vật là ${N(20)}.`,
        `Gia tốc của vật xấp xỉ ${ms2('4{,}1')}.`,
        `Tốc độ của vật ở chân dốc xấp xỉ ${ms('9{,}1')}.`,
        `Thay bằng vật ${kg('4{,}0')} có đáy cùng chất liệu thì thời gian trượt hết dốc giảm một nửa.`]), 4)}
${tl('Phần III', `Vật trượt từ nghỉ xuống hết dốc dài ${mm('8{,}0')}, nghiêng ${u('37^\\circ')} (${u('\\sin37^\\circ=0{,}6')}; ${u('\\cos37^\\circ=0{,}8')}); hệ số ma sát trượt ${u('0{,}25')}; ${g10}. Tốc độ của vật ở chân dốc là bao nhiêu ${m('\\mathrm{m/s}')}?`, lines(3) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Bài toán ngược: từ chuyển động tìm lực ★★</h3>${tag('8·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Ô tô ${kg('1\\,200')} đang chạy ${ms(15)} trên đường ngang thì phanh gấp, bánh bị khoá, xe trượt ${mm('22{,}5')} rồi dừng. Chọn chiều (+) là chiều chạy; ${g10}.</div>${sm(H.d4(''), 40)}</div>`
  + p2([`Gia tốc của ô tô là ${ms2('-5{,}0')}.`,
        `Lực hãm tác dụng lên ô tô có độ lớn ${N('6\\,000')}.`,
        `Hệ số ma sát trượt giữa lốp và mặt đường là ${u('0{,}6')}.`,
        `Thời gian từ lúc phanh tới lúc dừng là ${ss('3{,}0')}.`]), 4)}
${tl('Phần II', `Ô tô ${kg('1\\,000')} đang chạy ${ms(10)} trên đường ngang thì hãm phanh, chuyển động chậm dần đều và dừng lại sau ${ss('5{,}0')}; ${g10}.`
  + p2([`Gia tốc của ô tô có độ lớn ${ms2('2{,}0')}.`,
        `Lực hãm tác dụng lên ô tô có độ lớn ${N('2\\,000')}.`,
        `Quãng đường ô tô đi được từ lúc hãm tới lúc dừng là ${mm(50)}.`,
        `Nếu lực hãm chỉ là ma sát trượt thì hệ số ma sát trượt giữa lốp và mặt đường là ${u('0{,}2')}.`]), lines(4)).replace('class="tl gian"', 'class="tl gian" data-gian="1"')}
<h3><i>4</i>Dạng 4 · Hai vật nối dây qua ròng rọc ★★★</h3>${tag('8·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Khối ${u('m_1=3{,}0\\ \\mathrm{kg}')} trên bàn ngang, nối dây nhẹ không dãn qua ròng rọc nhẹ ở mép bàn với quả nặng ${u('m_2=2{,}0\\ \\mathrm{kg}')} treo thẳng đứng. Hệ số ma sát giữa ${m('m_1')} và bàn là ${u('0{,}2')}. Thả hệ từ nghỉ; ${g10}.</div>${sm(H.d6(''), 40)}</div>`
  + p2([`Lực ma sát trượt tác dụng lên ${m('m_1')} là ${N('6{,}0')}.`,
        `Gia tốc của hệ là ${ms2('4{,}0')}.`,
        `Lực căng dây là ${N(20)}.`,
        `Sau ${ss('2{,}0')} kể từ lúc thả, quả nặng đi được ${mm('5{,}6')}.`]), 5)}
${tl('Phần III', `Khối ${u('m_1=4{,}0\\ \\mathrm{kg}')} trên bàn ngang, nối dây nhẹ không dãn qua ròng rọc nhẹ ở mép bàn với quả nặng ${u('m_2=1{,}5\\ \\mathrm{kg}')} treo; hệ số ma sát giữa ${m('m_1')} và bàn là ${u('0{,}2')}; thả từ nghỉ; ${g10}. Lực căng dây là bao nhiêu ${m('\\mathrm N')} (làm tròn kết quả đến hàng phần mười)?`, lines(4) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Bài tổng hợp: từ quãng đường đo được tìm ma sát</h3>${tag('9·1')}
${tl('Phần II · gộp dạng 3, 4', `Khối gỗ ${u('m_1=2{,}0\\ \\mathrm{kg}')} trên bàn ngang, nối dây nhẹ không dãn qua ròng rọc nhẹ ở mép bàn với quả nặng ${u('m_2=1{,}0\\ \\mathrm{kg}')} treo thẳng đứng. Thả hệ từ nghỉ, sau ${ss('1{,}0')} quả nặng đi được ${mm('1{,}5')}. Lấy ${g10}.`
  + p2([`Gia tốc của hệ là ${ms2('3{,}0')}.`,
        `Lực căng dây là ${N('7{,}0')}.`,
        `Hệ số ma sát trượt giữa khối gỗ và mặt bàn là ${u('0{,}2')}.`,
        `Đặt thêm lên khối gỗ một vật ${kg('2{,}0')} (vật không trượt trên khối gỗ) thì gia tốc của hệ là ${ms2('1{,}8')}.`]), lines(6))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: B &nbsp;|&nbsp; D2: 8 &nbsp;|&nbsp; D3: a) Đúng · b) Đúng · c) Sai · d) Đúng &nbsp;|&nbsp; D4: 13,1 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Sai</div>
${foot(9)}</section>`;
};
