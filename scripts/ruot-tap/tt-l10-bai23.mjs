// Bố cục TÓM TẮT cho ruột tập VL10 Bài 23 · Năng lượng. Công cơ học (lesson 68) — theo mẫu bai14-tomtat.mjs (bài 17 VL12), brief BRIEF-tom-tat.md.
// Nội dung lấy từ content/lesson-samples/l10-nang-luong-cong-co-hoc/theory.src.html (bản khớp SGK KNTT 17/12: ba lô 6 kg, 1 cal = 4,184 J,
// bài toán mẫu ván có bánh xe trên sân gạch, ma sát lăn 0,05) + scripts/data/bai-tap-mau/68.json (5 dạng). Bài không có PhET → QR trỏ hai video thí nghiệm.
// Kiểm tra nhanh: câu 2, 3, 5–8 chép tl-quiz của bài (câu 1–6 trên web), câu 1 và 4 là câu dừng giữa video thí nghiệm (data-khung dung_dua).
// Đáp số phần tự làm, tổng hợp, thử thách tính bằng Python 18/12/2026.
import { hinhL10b23 as H } from './hinh-l10-bai23.mjs';

const VID = (n) => `https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-nang-luong-cong-0${n}-20261127.mp4`;

export const traTT = 'năng lượng 1·1 · công 2·1 · dấu của công 2·2 · trọng lực, ma sát 2·3 · mặt nghiêng 2·4 · bẫy 3·1 · bài toán mẫu 3·2 · dạng 1–2 → 7·1 · dạng 3–4 → 8·1 · dạng 5 → 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag, off } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const P = (n) => n + off;
  const g10 = `<span class="nw">${m('g=10\\ \\mathrm{m/s^2}')}</span>`;
  const vF = m('\\vec F'), vd_ = m('\\vec d'), al = m('\\alpha');
  const KTN = {
    1: { de: `Thả bóng tennis từ độ cao 1,0 m xuống sàn gạch, bóng nảy thấp dần. Phần lớn nhiệt năng và năng lượng âm thanh sinh ra vào lúc nào?`, ops: ['Lúc bóng rơi xuống.', 'Lúc bóng chạm sàn.', 'Lúc bóng bay lên.', 'Chia đều cho cả ba lúc.'] },
    2: { de: `Kéo vali bằng lực 50 N, dây hợp với phương ngang ${m('60^\\circ')}, vali đi thẳng 20 m trên sàn. Công của lực kéo là`, ops: [m('1000\\ \\mathrm J.'), m('866\\ \\mathrm J.'), m('-500\\ \\mathrm J.'), m('500\\ \\mathrm J.')] },
    3: { de: 'Thang máy hạ cabin thẳng xuống, chậm đều. Công của lực căng dây cáp lên cabin', ops: ['âm, vì lực hướng lên, cabin đi xuống.', 'dương, vì dây cáp kéo giữ cabin.', 'bằng 0, vì cabin đi đều.', 'dương, vì cabin đi cùng chiều trọng lực.'], doc: true },
    4: { de: 'Kéo đều xe 2,0 N lên cùng độ cao 0,20 m. Máng dài gấp đôi (từ 0,40 m lên 0,80 m) thì công kéo F·s', ops: ['giảm còn một nửa.', 'tăng gấp đôi.', 'gần như không đổi.', 'tăng gấp bốn.'] },
    5: { de: 'Một người xách xô nước nặng 100 N, đi đều 10 m trên sàn nằm ngang, xô giữ ở độ cao không đổi. Công của lực tay lên xô là', ops: [m('1000\\ \\mathrm J.'), m('-1000\\ \\mathrm J.'), m('0.'), m('10\\ \\mathrm J.')] },
    6: { de: 'Một học sinh ngồi trên ghế xoay có bánh xe, đẩy mép bàn bằng lực 150 N và lùi ra xa được 2 m. Công của lực đẩy lên mép bàn là', ops: [m('300\\ \\mathrm J.'), m('0.'), m('-300\\ \\mathrm J.'), m('75\\ \\mathrm J.')] },
    7: { de: `Kéo thùng lên dốc nghiêng ${m('30^\\circ')} bằng lực 200 N song song mặt dốc, thùng đi được 5 m dọc dốc. Công của lực kéo là`, ops: [m('866\\ \\mathrm J.'), m('500\\ \\mathrm J.'), m('-1000\\ \\mathrm J.'), m('1000\\ \\mathrm J.')] },
    8: { de: `Cùng bài toán mẫu (dây chếch lên ${m('30^\\circ')}), nếu Lan kéo ván đi được 30 m thì công của lực ma sát là`, ops: [m('-420\\ \\mathrm J.'), m('-210\\ \\mathrm J.'), m('420\\ \\mathrm J.'), m('-450\\ \\mathrm J.')] },
  };
  const ktn = ktnTu(KTN);

  return `
<!-- TRANG 1: mục tiêu, dự đoán, năng lượng + thí nghiệm bóng nảy -->
<section class="page">
${head('BÀI 23 · NĂNG LƯỢNG · CÔNG CƠ HỌC', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Kể được các <b>dạng năng lượng</b>; nêu sự chuyển hoá và <b>bảo toàn</b> năng lượng</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính công ${m('A=Fs\\cos\\alpha')} và xét <b>dấu của công</b> theo góc ${al}</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính công của <b>trọng lực</b> và của <b>lực ma sát</b></div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Minh ôm ba lô 6 kg đứng chờ bạn suốt 5 phút, mỏi rã tay. Lan đẩy nhẹ lưng Hà đang ngồi trên xe đạp một đoạn ngắn rồi buông; xe Hà lăn đi 3 m. Theo vật lí, ai đã thực hiện công lên vật mình tác dụng lực?</p>
<div class="opt"><span class="b">A</span><span>Chỉ Minh, vì giữ ba lô lâu và mỏi tay hơn</span></div>
<div class="opt"><span class="b">B</span><span>Chỉ Lan, vì Hà dịch chuyển theo hướng lực</span></div>
<div class="opt"><span class="b">C</span><span>Cả hai như nhau, vì cả hai đều dùng lực tay</span></div>
<div class="opt"><span class="b">D</span><span>Không ai, vì không có vật nào nóng lên</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.sanBang('Minh ôm ba lô đứng yên. Lan đẩy Hà rồi buông.')}</div>
<h3><i>3</i>Năng lượng: nhiều dạng, không tự mất</h3>${tag('1·1')}
<div class="tt-ly">
<ul>
<li>Năng lượng tồn tại ở <b>nhiều dạng</b>; có thể <b>chuyển hoá</b> từ dạng này sang dạng khác hoặc <b>truyền</b> từ vật này sang vật khác.</li>
<li>Năng lượng là đại lượng <b>vô hướng</b>, đơn vị <b>jun</b> (J). Đơn vị khác: calo, ${m('1\\ \\mathrm{cal}=4{,}184\\ \\mathrm J')} (năng lượng làm 1 g nước nóng thêm ${m('1\\ ^\\circ\\mathrm C')}).</li>
<li>Hai nhóm lớn: <b>động năng</b> (do chuyển động) và <b>thế năng</b> (dự trữ, do vị trí hoặc trạng thái).</li>
</ul>
<table class="gon"><tr><th style="width:30mm">Dạng</th><th>Ví dụ</th></tr>
<tr><td>Động năng</td><td>xe đạp đang chạy</td></tr>
<tr><td>Thế năng</td><td>dây cung kéo căng; người đứng trên đỉnh cầu trượt</td></tr>
<tr><td>Nhiệt năng</td><td>than nóng đỏ; ấm nước vừa đun sôi</td></tr>
<tr><td>Điện năng</td><td>dòng điện chạy trong dây sạc điện thoại</td></tr>
<tr><td>Quang năng</td><td>ánh sáng Mặt Trời chiếu lên pin mặt trời</td></tr></table>
<ul><li>Còn có hoá năng (thức ăn, xăng, pin), năng lượng âm thanh, năng lượng hạt nhân.</li></ul>
<div class="chot"><div class="nhan">Định luật bảo toàn năng lượng</div>Năng lượng không tự sinh ra, không tự mất đi; chỉ chuyển hoá từ dạng này sang dạng khác hoặc truyền từ vật này sang vật khác.</div>
</div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 38mm"><div><ul style="margin-top:0">
<li><b>Thí nghiệm:</b> thả bóng tennis từ độ cao 1 m xuống sàn gạch, đặt thước dựng đứng bên cạnh, nhìn độ cao mỗi lần nảy.</li>
<li><b>Thấy:</b> bóng nảy thấp dần rồi nằm yên.</li>
<li><b>Rút ra:</b> thế năng và động năng chuyển hoá qua lại; mỗi lần chạm sàn, một phần cơ năng thành nhiệt năng (bóng, sàn ấm lên rất ít) và âm thanh. Tổng năng lượng vẫn bằng thế năng lúc thả.</li>
<li>Quạt điện: điện năng → động năng cánh quạt, không khí + nhiệt năng ở động cơ + âm thanh.</li>
</ul></div>${H.bongNay('Bóng nảy thấp dần trên sàn gạch.')}</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: công cơ học, dấu của công, công của trọng lực và ma sát, thí nghiệm mặt nghiêng -->
<section class="page">
${head('CÔNG CƠ HỌC')}
<h3><i>1</i>Công của lực không đổi</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Lực làm vật dịch chuyển thì <b>thực hiện công</b>, tức là truyền năng lượng cho vật.</li>
<li>Chỉ phần lực dọc đường đi, ${m('F\\cos\\alpha')}, mới sinh công.</li>
<li>Vật đi thẳng một chiều thì độ dịch chuyển ${m('d')} bằng quãng đường ${m('s')}, nên viết ${m('A=Fs\\cos\\alpha')}; ${vd_} chỉ để định góc ${al}.</li>
</ul></div>${H.phanTichLuc('Lực F chếch lên so với đường đi.')}</div>
<div class="fx"><div class="ten">Công của lực không đổi</div>
<div class="big">${m('A=F\\,s\\cos\\alpha')}</div>
<ul class="dn"><li><span class="ky">${m('A')}</span><span>công của lực (J), ${m('1\\ \\mathrm J=1\\ \\mathrm{N\\cdot m}')}</span></li><li><span class="ky">${m('F')}</span><span>độ lớn lực (N)</span></li><li><span class="ky">${m('s')}</span><span>quãng đường đi được, bằng độ dịch chuyển ${m('d')} (m)</span></li><li><span class="ky">${al}</span><span>góc giữa ${vF} và ${vd_}</span></li></ul></div>
<div class="vd"><b>Ví dụ:</b> Lan đẩy Hà bằng lực 30 N cùng hướng đi, tay theo 0,5 m: ${m('A=30\\cdot0{,}5\\cdot\\cos0^\\circ=15\\ \\mathrm J')}.</div>
<h3><i>2</i>Dấu của công</h3>${tag('2·2')}
<table class="gon"><tr><th style="width:40mm">Góc ${al}</th><th style="width:22mm">Dấu ${m('A')}</th><th>Tên gọi</th></tr>
<tr><td>${m('0^\\circ\\le\\alpha\\lt90^\\circ')} (nhọn)</td><td>${m('A\\gt0')}</td><td>công phát động (truyền năng lượng cho vật)</td></tr>
<tr><td>${m('\\alpha=90^\\circ')} (vuông)</td><td>${m('A=0')}</td><td>lực không sinh công</td></tr>
<tr><td>${m('90^\\circ\\lt\\alpha\\le180^\\circ')} (tù)</td><td>${m('A\\lt0')}</td><td>công cản (lấy bớt năng lượng của vật)</td></tr></table>
${ktn([2, 3])}
<h3><i>3</i>Công của trọng lực và của lực ma sát</h3>${tag('2·3')}
<div class="fx"><div class="ten">Công của trọng lực và của ma sát trượt</div><div class="fxl"><div>Đi xuống, độ cao giảm ${m('h')}: &nbsp;${m('A_P=+Ph')}</div><div>Đi lên, độ cao tăng ${m('h')}: &nbsp;${m('A_P=-Ph')}</div><div>Đi ngang: &nbsp;${m('A_P=0')}</div><div>Ma sát trượt, quãng đường ${m('s')}: &nbsp;${m('A_{\\mathrm{ms}}=-F_{\\mathrm{ms}}\\,s')}</div></div>
<ul class="dn"><li><span class="ky">${m('P')}</span><span>trọng lượng (N), ${m('P=mg')}</span></li><li><span class="ky">${m('h')}</span><span>độ chênh cao (m)</span></li><li><span class="ky">${m('F_{\\mathrm{ms}}')}</span><span>độ lớn lực ma sát (N), ${m('F_{\\mathrm{ms}}=\\mu N')}; ${m('N')}: phản lực, ${m('\\mu')}: hệ số ma sát</span></li></ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li>Dốc dài ${m('s')}, nghiêng góc ${m('\\theta')}: ${m('h=s\\sin\\theta')}. Đi lên tới độ cao ${m('h')} theo đường nào cũng có ${m('A_P=-Ph')}.</li>
<li>Công của trọng lực chỉ phụ thuộc độ cao đầu và cuối, không phụ thuộc đường đi: trọng lực là <b>lực thế</b>.</li>
<li>Ma sát trượt ngược hướng chuyển động (${m('\\alpha=180^\\circ')}) nên công của nó <b>luôn âm</b>.</li>
<li><b>Ví dụ:</b> xe 2,0 N kéo lên cao 0,20 m: ${m('A_P=-0{,}40\\ \\mathrm J')}; hộp trượt 2 m, ma sát 3 N: ${m('A_{\\mathrm{ms}}=-6\\ \\mathrm J')}.</li>
</ul></div>${H.docTrongLuc('Vật lên dốc: công của P tính theo h.')}</div>
<h3><i>4</i>Thí nghiệm: đưa xe lên cùng độ cao bằng nhiều đường</h3>${tag('2·4')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div>
<p style="margin:0 0 1mm"><b>Làm:</b> kéo đều xe ${m('P=2{,}0\\ \\mathrm N')} lên cao ${m('h=0{,}20\\ \\mathrm m')}: lần 1 kéo thẳng đứng, ba lần sau kéo song song mặt nghiêng dài ${m('s')}.</p>
<table class="gon"><tr><th>${m('s\\ (\\mathrm m)')}</th><th>${m('F\\ (\\mathrm N)')}</th><th>${m('Fs\\ (\\mathrm J)')}</th></tr>
<tr><td>0,20 (thẳng đứng)</td><td>2,00</td><td>0,400</td></tr>
<tr><td>0,40</td><td>1,06</td><td>0,424</td></tr>
<tr><td>0,80</td><td>0,56</td><td>0,448</td></tr>
<tr><td>1,00</td><td>0,46</td><td>0,460</td></tr></table>
</div>${H.keoXe('Kéo đều xe lên cùng độ cao h = 0,20 m.')}</div>
<ul><li><b>Thấy:</b> ${m('Fs')} đều sát ${m('Ph=0{,}40\\ \\mathrm J')}; phần dôi ra do ma sát lăn ở bánh xe, thành nhiệt.</li></ul>
<div class="chot"><div class="nhan">Rút ra</div>Mặt nghiêng lợi về lực, thiệt về đường đi, không lợi về công.</div>
${ktn([4])}
${foot(2)}</section>

<!-- TRANG 3: bẫy, bài toán mẫu giải đủ -->
<section class="page">
${head('BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Mỏi tay là có công.”</b> Mỏi là chuyện cơ bắp. Vật đứng yên (${m('d=0')}) hoặc lực vuông góc đường đi (${m('\\alpha=90^\\circ')}) thì ${m('A=0')}.</span></div>
<div class="trap"><span><b>“Lấy quãng đường của người tác dụng lực.”</b> Lấy ${m('s')} của <b>vật nhận lực</b> (điểm đặt lực): đẩy bàn đứng yên thì ${m('A=0')}.</span></div>
<div class="trap"><span><b>“${al} là góc dốc.”</b> ${al} là góc giữa ${vF} và ${vd_}: kéo song song mặt dốc thì ${m('\\alpha=0^\\circ')}. Góc dốc chỉ dùng khi tính ${m('h')} cho công của trọng lực.</span></div></div>
${ktn([5, 6, 7])}
<h3><i>2</i>Bài toán mẫu: kéo ván trượt</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Trên sân trường lát gạch nằm ngang, Lan kéo chiếc ván trượt có bánh xe chở em nhỏ, tổng khối lượng 30 kg, bằng dây chếch lên hợp với phương ngang ${m('30^\\circ')}, lực kéo 40 N. Ván đi thẳng được 15 m. Hệ số ma sát lăn 0,05; lấy ${g10}. Tính công của lực kéo, trọng lực, phản lực và lực ma sát.</p>
<p style="margin:0"><b>Lời giải:</b></p>
<ul style="margin-top:0">
<li>${m('P=mg=300\\ \\mathrm N')}; ${m('\\vec P')}, ${m('\\vec N')} vuông góc đường đi: ${m('A_P=A_N=0')}.</li>
<li>${m('A_F=Fs\\cos30^\\circ=40\\cdot15\\cdot\\cos30^\\circ\\approx520\\ \\mathrm J')}.</li>
<li>Theo phương thẳng đứng: ${m('N+F\\sin30^\\circ=P')} ⇒ ${m('N=300-20=280\\ \\mathrm N')}.</li>
<li>${m('F_{\\mathrm{ms}}=\\mu N=14\\ \\mathrm N')}; ${m('A_{\\mathrm{ms}}=-F_{\\mathrm{ms}}s=-210\\ \\mathrm J')}.</li>
</ul></div>${H.vanTruot('Bốn lực lên ván; dây chếch lên 30°.')}</div>
<ul><li><b>Tự kiểm:</b> ${m('N')} nhỏ hơn ${m('mg')} vì dây chếch lên; tổng công ${m('\\approx310\\ \\mathrm J\\gt0')} nên ván nhanh dần. Đẩy chếch xuống ${m('30^\\circ')} thì ${m('N=320\\ \\mathrm N')}, ma sát lớn hơn, tốn thêm công cho ma sát.</li></ul>
${ktn([8])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Kể 5 dạng năng lượng, mỗi dạng một ví dụ.', 5)}
${cot('<b>2.</b> Phát biểu định luật bảo toàn năng lượng.', 3)}
${cot('<b>3.</b> Viết công thức tính công, nói rõ từng kí hiệu và đơn vị.', 5)}
${cot('<b>4.</b> Khi nào công dương, âm, bằng 0? Gọi tên từng loại.', 4)}
${cot('<b>5.</b> Công của trọng lực và của ma sát trượt tính thế nào?', 4)}
${cot('<b>6.</b> Hai trường hợp mỏi tay mà công bằng 0?', 3)}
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
<p style="margin:0 0 1mm">Lấy ${g10}; ${m('1\\ \\mathrm{kcal}=1000\\ \\mathrm{cal}')}, ${m('1\\ \\mathrm{cal}=4{,}184\\ \\mathrm J')}.</p>
${thuThach([
    ['★', 'Nâng đều hộp 2 kg lên kệ cao 1,5 m. Công của lực nâng?', 1],
    ['★★', 'Thanh sô-cô-la ghi 200 kcal. Đổi ra jun; năng lượng đó đủ nâng người 50 kg lên cao bao nhiêu nếu chuyển hết thành công?', 3],
    ['★★★', `Vật 2 kg trượt xuống hết dốc dài 4 m nghiêng ${m('30^\\circ')}, hệ số ma sát 0,1. Công của trọng lực, phản lực, ma sát? <span class="nw">(Trên dốc ${m('N=P\\cos30^\\circ')}.)</span>`, 6],
  ])}
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;column-gap:4mm">${phet([
    [VID(1), 'Bóng tennis nảy trên sàn gạch', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    [VID(2), 'Kéo xe lên cùng độ cao qua nhiều máng', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT (B3–B11, E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Chuyển hoá và bảo toàn năng lượng ★</h3>${tag('7·1')}
${vd('Phần I', `Mỗi giây, máy xay sinh tố nhận 300 J điện năng và cho dao, hoa quả 240 J động năng; phần còn lại thành nhiệt năng và năng lượng âm thanh. Phần năng lượng thành nhiệt và âm trong 20 s là`
  + p1(['60 J.', '1200 J.', '4800 J.', '6000 J.']), 0)}
${tl('Phần I', `Mỗi giây, một bóng đèn LED nhận 10 J điện năng và phát ra 4,0 J quang năng; phần còn lại thành nhiệt năng. Nhiệt năng đèn toả ra trong 1 phút là`
  + p1(['6,0 J.', '240 J.', '360 J.', '600 J.']), chon())}
<h3><i>2</i>Dạng 2 · Lực cùng phương với dịch chuyển ★</h3>${tag('7·2')}
${vd('Phần II', `Nam đẩy xe siêu thị đi thẳng <b>đều</b> 12 m trên sàn nằm ngang bằng lực 25 N cùng chiều chuyển động.`
  + p2(['Công của lực đẩy là 300 J.',
        'Lực cản của sàn lên xe có độ lớn 25 N.',
        'Công của lực cản là 300 J.',
        'Tổng công của các lực tác dụng lên xe bằng 0.']), 4)}
${tl('Phần II', `Đẩy xe hàng đi thẳng 20 m trên sàn nằm ngang bằng lực 50 N cùng chiều chuyển động; lực cản 35 N ngược chiều chuyển động.`
  + p2(['Công của lực đẩy là 1000 J.',
        'Công của lực cản là 700 J.',
        'Tổng công của lực đẩy và lực cản là 300 J.',
        'Xe chuyển động thẳng đều.']), lines(2))}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Lực xiên góc và dấu của công ★★</h3>${tag('8·1')}
<div class="fig-side" style="grid-template-columns:1fr 44mm">${vd('Phần II', `Một thùng trượt thẳng 8,0 m trên sàn nằm ngang dưới tác dụng của lực ${m('F=70\\ \\mathrm N')}. Xét ba trường hợp hướng của ${vF}.`
  + p2([`${vF} hợp với hướng chuyển động ${m('60^\\circ')}: công của ${vF} là 280 J.`,
        `${vF} thẳng đứng hướng lên: ${vF} không sinh công.`,
        `${vF} hợp với hướng chuyển động ${m('120^\\circ')}: công của ${vF} là công phát động.`,
        `Độ lớn công của ${vF} ở trường hợp ${m('60^\\circ')} và ${m('120^\\circ')} bằng nhau.`]), 4)}${H.baGoc3('Cùng F = 70 N, cùng s = 8,0 m.')}</div>
<div class="fig-side" style="grid-template-columns:1fr 44mm">${tl('Phần II', `Một vật đi thẳng 10 m trên sàn nằm ngang dưới tác dụng của lực ${m('F=50\\ \\mathrm N')}; xét ba góc giữa ${vF} và hướng chuyển động: ${m('30^\\circ')}, ${m('90^\\circ')}, ${m('150^\\circ')}.`
  + p2([`Góc ${m('30^\\circ')}: công của ${vF} xấp xỉ 433 J.`,
        `Góc ${m('90^\\circ')}: công của ${vF} bằng 0.`,
        `Góc ${m('150^\\circ')}: công của ${vF} xấp xỉ −433 J, là công cản.`,
        `Giảm góc từ ${m('30^\\circ')} về ${m('0^\\circ')} thì công của ${vF} giảm.`]), lines(2))}${H.baGocTT('F = 50 N, s = 10 m.')}</div>
<h3><i>4</i>Dạng 4 · Công của trọng lực và của ma sát trên dốc ★★</h3>${tag('8·2')}
<div class="fig-side" style="grid-template-columns:1fr 44mm">${vd('Phần III', `Kéo đều một thùng 40 kg lên dốc nghiêng ${m('30^\\circ')}, thùng đi được 6,0 m dọc dốc; lực ma sát trượt 40 N; lấy ${g10}. Tổng công của trọng lực và lực ma sát tác dụng lên thùng là bao nhiêu jun?`, 5)}${H.docD4('Kéo đều lên dốc.')}</div>
<div class="fig-side" style="grid-template-columns:1fr 44mm">${tl('Phần III', `Một vật 5,0 kg trượt xuống hết dốc dài 8,0 m nghiêng ${m('30^\\circ')}; lực ma sát trượt 6,0 N; lấy ${g10}. Tổng công của trọng lực và lực ma sát tác dụng lên vật là bao nhiêu jun?`, lines(4) + p3())}${H.docTT('Dốc dài 8,0 m, nghiêng 30°.')}</div>
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Nhiều lực: tìm N, lực ma sát rồi công ★★★</h3>${tag('9·1')}
<div class="fig-side" style="grid-template-columns:1fr 46mm">${vd('Phần III', `Kéo một thùng 25 kg trên nền nằm ngang bằng dây chếch lên hợp với phương ngang ${m('30^\\circ')}, lực kéo 100 N; thùng đi thẳng 12 m. Hệ số ma sát trượt 0,20; lấy ${g10}. Công của lực ma sát là bao nhiêu jun?`, 5)}${H.thungKeo('Dây chếch lên 30°.')}</div>
${tl('Phần III', `Đẩy một xe 30 kg trên nền nằm ngang từ phía sau bằng lực 100 N chếch <b>xuống</b> hợp với phương ngang ${m('30^\\circ')}; xe đi thẳng 8,0 m. Hệ số ma sát 0,10; lấy ${g10}. Tổng công của các lực tác dụng lên xe là bao nhiêu jun? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, lines(5) + p3())}
<h3><i>6</i>Bài tổng hợp: kéo thùng hàng</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1, 3, 4, 5', `Một người kéo thùng hàng 40 kg đi thẳng 10 m trên sàn nằm ngang bằng dây chếch lên hợp với phương ngang ${m('30^\\circ')}, lực kéo 120 N. Hệ số ma sát trượt 0,15; lấy ${g10}.`
  + p2(['Công của trọng lực tác dụng lên thùng bằng 0.',
        'Công của lực kéo xấp xỉ 1039 J.',
        'Lực ma sát tác dụng lên thùng có độ lớn 60 N.',
        'Phần năng lượng chuyển thành nhiệt do ma sát là 510 J.']), lines(8))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: C &nbsp;|&nbsp; D2: a) Đúng · b) Sai · c) Đúng · d) Sai &nbsp;|&nbsp; D3: a) Đúng · b) Đúng · c) Đúng · d) Sai &nbsp;|&nbsp; D4: 152 &nbsp;|&nbsp; D5: 413 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};
