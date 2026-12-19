// Ruột tập VL10 Bài 28 · Động lượng (lesson 73) — bố cục TÓM TẮT + chữ to (mẫu bài 17 VL12 bai14-tomtat.mjs, thầy chốt 17–18/12/2026).
// Nội dung lấy từ content/lesson-samples/l10-dong-luong/theory.src.html (bản khớp SGK KNTT 17/12: mục II.1–II.4, hai thí nghiệm, ba bẫy, 6 câu tl-quiz,
// thử thách) + scripts/data/bai-tap-mau/73.json (5 dạng). Bảng thí nghiệm đệm lò xo: content/thi-nghiem/tn-l10-dongluong-01.json.
// Đáp số mọi câu ví dụ/tự làm/tổng hợp/thử thách tính bằng Python 18/12/2026. Hình dùng lại hinh-l10-bai28.mjs.
// Dựng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai28.mjs → out/ruot-tap-vl10-bai28-tomtat.pdf
import { hinhL10b28 as H } from './hinh-l10-bai28.mjs';

export const traTT = 'động lượng 1·1 · hệ hai vật 1·2 · xung lượng 2·1 · đo Δp 2·2 · bẫy 3·1 · bài toán mẫu 3·2 · dạng 1–2 → 7·1–7·2 · dạng 3–4 → 8·1–8·2 · dạng 5 → 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag, off } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s, d) => nw(m(`${s}\\ \\mathrm{${d}}`));
  const KMS = '\\mathrm{kg\\cdot m/s}';
  const kms = (s) => nw(m(`${s}\\ ${KMS}`));
  const P = (n) => n + off;
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (giữ thứ tự câu), không in đáp án.
  // Câu 1 sau Động lượng một vật, 2 sau Xung lượng, 3–5 sau ba Bẫy, 6 sau bài toán mẫu (như web).
  const ktn = ktnTu({
    1: { de: `Hành khách ${u('60', 'kg')} ngồi yên trên tàu đang chạy thẳng đều ${u('15', 'm/s')}. Động lượng của hành khách đối với toa tàu và đối với sân ga lần lượt là`,
      ops: [`${m('0')} và ${kms('900')}.`, `${m('900')} và ${kms('900')}.`, `${m('0')} và ${kms('0')}.`, `${m('900')} và ${kms('0')}.`] },
    2: { de: `Vật ${u('2', 'kg')} đứng yên trên mặt ngang không ma sát, chịu lực ngang ${u('50', 'N')} trong ${u('0{,}2', 's')}. Tốc độ của vật ngay sau đó là`,
      ops: [u('10', 'm/s') + '.', u('20', 'm/s') + '.', u('125', 'm/s') + '.', u('5', 'm/s') + '.'] },
    3: { de: `Bóng tennis ${u('0{,}06', 'kg')} rơi chạm sàn với tốc độ ${u('5', 'm/s')}, nảy thẳng lên với tốc độ ${u('4', 'm/s')}. Độ lớn độ biến thiên động lượng của bóng là`,
      ops: [kms('0{,}06') + '.', kms('0{,}54') + '.', kms('0{,}30') + '.', kms('0{,}24') + '.'] },
    4: { de: `Trên sân trường, Lan ${u('40', 'kg')} chạy ${u('3', 'm/s')} về hướng đông; Minh ${u('50', 'kg')} chạy ${u('3{,}2', 'm/s')} về hướng bắc. Độ lớn động lượng của hệ hai bạn là`,
      ops: [kms('280') + '.', kms('40') + '.', kms('200') + '.', kms('0') + '.'] },
    5: { de: 'Khi nhảy từ bậc cao xuống, người ta gập gối lúc chạm đất. Việc gập gối có tác dụng', doc: true,
      ops: ['kéo dài thời gian dừng, lực lên chân nhỏ.', 'giảm độ biến thiên động lượng của người.', 'giảm tốc độ của người ngay lúc chạm đất.', 'tăng xung lượng để người dừng nhanh hơn.'] },
    6: { de: `Ô tô ${u('1\\,200', 'kg')} đang chạy ${u('15', 'm/s')} thì phanh, dừng hẳn sau ${u('3{,}0', 's')}. Độ lớn lực hãm trung bình là`,
      ops: [u('18\\,000', 'N') + '.', u('54\\,000', 'N') + '.', u('5', 'N') + '.', u('6\\,000', 'N') + '.'] },
  });
  const vp = m('\\vec p'), vv = m('\\vec v');
  const PH = nw(m('p') + '<sub>hệ</sub>'), PHv = nw(m('\\vec p') + '<sub>hệ</sub>');   // chữ "hệ" ngoài KaTeX (KaTeX không có ệ)

  return `
<!-- TRANG 1: mục tiêu, dự đoán, động lượng một vật, hệ nhiều vật -->
<section class="page">
${head('BÀI 28 · ĐỘNG LƯỢNG', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu được <b>động lượng</b> là gì: công thức, hướng, đơn vị</div>
<div style="margin:.3mm 0"><span class="ck"></span>Cộng động lượng của <b>hệ hai vật</b> theo quy tắc vector</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính đúng ${m('\\Delta p')} khi vật <b>bật ngược lại</b>; tính lực trung bình</div>
<div style="margin:.3mm 0"><span class="ck"></span>Giải thích vì sao đệm hơi, túi khí làm giảm lực va chạm</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Trên sân trường, hai người đi ván trượt lướt thẳng về phía một người đứng chặn: bạn nhỏ ${u('30', 'kg')} lướt ${u('4', 'm/s')}, người lớn ${u('60', 'kg')} lướt ${u('2', 'm/s')}. Bỏ qua ma sát. Muốn mỗi người dừng hẳn trong cùng ${u('1', 's')}, phải đẩy ai mạnh hơn?</p>
<div class="opt"><span class="b">A</span><span>Bạn nhỏ, vì lướt nhanh gấp đôi</span></div>
<div class="opt"><span class="b">B</span><span>Người lớn, vì nặng gấp đôi</span></div>
<div class="opt"><span class="b">C</span><span>Mạnh như nhau</span></div>
<div class="opt"><span class="b">D</span><span>Không so sánh được khi chưa biết lực</span></div>
<div class="ln"><b>Dự đoán:</b></div>
</div>${H.sanBang()}</div>
<h3><i>3</i>Động lượng của một vật</h3>${tag('1·1')}
<div class="tt-ly">
<div class="fx"><div class="ten">Động lượng</div>
<div style="display:flex;gap:8mm;align-items:center"><span>${m('\\vec p=m\\vec v')}</span><span>Độ lớn: ${m('p=mv')}</span></div>
<ul class="dn"><li><span class="ky">${vp}</span><span>động lượng, vector <b>cùng hướng</b> ${vv} (${m(KMS)})</span></li><li><span class="ky">${m('m')}</span><span>khối lượng (kg)</span></li><li><span class="ky">${vv}</span><span>vận tốc (m/s)</span></li></ul></div>
<ul>
<li>Động lượng đặc trưng cho khả năng <b>truyền chuyển động</b> khi tương tác với vật khác.</li>
<li>Động lượng phụ thuộc <b>hệ quy chiếu</b> (mở rộng), vì vận tốc phụ thuộc hệ quy chiếu.</li>
</ul>
<div class="vd"><b>Ví dụ:</b> bóng đá ${u('0{,}45', 'kg')} bay ${u('20', 'm/s')} có ${m('p=9')} ${m(KMS)}; xe tải 10 tấn bò ${u('1', 'm/s')} có ${m('p=10\\,000')} ${m(KMS)}.</div>
</div>
${ktn([1])}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li><b>Thí nghiệm bi lăn va khúc gỗ. Làm:</b> thả bi thép ${u('50', 'g')} từ máng nghiêng ở độ cao ${u('10', 'cm')} rồi ${u('20', 'cm')}; chân máng đặt khúc gỗ. Lặp lại với bi ${u('100', 'g')}.</li>
<li><b>Thấy:</b> bi thả cao hơn (nhanh hơn) hoặc bi nặng hơn đẩy khúc gỗ đi xa hơn.</li>
<li><b>Rút ra:</b> khả năng truyền chuyển động phụ thuộc cả ${m('m')} lẫn ${m('v')}, gộp lại là ${m('p=mv')}.</li>
</ul></div>${H.biGo()}</div>
<h3><i>4</i>Động lượng của hệ nhiều vật</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div>
<div class="fx"><div class="ten">Động lượng của hệ</div>${PHv} ${m('=\\vec p_1+\\vec p_2+\\dots')}<div class="fxg">Cộng vector, không cộng số.</div></div>
<ul>
<li>Hai vật, ${m('\\alpha')} là góc giữa ${m('\\vec p_1')} và ${m('\\vec p_2')}:<span class="vrk"><span>cùng hướng (${m('\\alpha=0^\\circ')}): ${m('p=p_1+p_2')}</span><span>ngược hướng (${m('\\alpha=180^\\circ')}): ${m('p=|p_1-p_2|')}</span><span>vuông góc (${m('\\alpha=90^\\circ')}): ${m('p=\\sqrt{p_1^2+p_2^2}')}</span><span>góc bất kì (mở rộng): ${m('p^2=p_1^2+p_2^2+2p_1p_2\\cos\\alpha')}</span></span></li>
<li>${m('\\alpha')} là góc giữa hai vector <b>chung gốc</b> (không phải góc trong tam giác) nên trước ${m('2p_1p_2\\cos\\alpha')} là dấu ${m('+')}.</li>
<li>Tình huống ở phần Dự đoán: mỗi người ${kms('120')}; cùng lướt một hướng thì ${PH} ${m('=240')}, lướt ngược hướng nhau thì ${PH} ${m('=0')}.</li>
</ul></div>${H.binhHanh()}</div>
${foot(1)}</section>

<!-- TRANG 2: xung lượng, thí nghiệm đệm lò xo -->
<section class="page">
${head('XUNG LƯỢNG · THÍ NGHIỆM ĐO')}
<h3><i>1</i>Xung lượng và độ biến thiên động lượng</h3>${tag('2·1')}
<div class="tt-ly">
<ul>
<li><b>Xung lượng</b> của lực ${m('\\vec F')} trong thời gian ${m('\\Delta t')} là tích ${m('\\vec F\\Delta t')}; đơn vị ${m('\\mathrm{N\\cdot s}=\\mathrm{kg\\cdot m/s}')}.</li>
<li><b>Độ biến thiên động lượng</b> ${m('\\Delta\\vec p=\\vec p_2-\\vec p_1')} (sau trừ trước), cũng là vector.</li>
</ul>
<div class="fx"><div class="ten">Độ biến thiên động lượng bằng xung lượng của lực</div><div class="fxl">${m('\\begin{aligned}\\Delta\\vec p&=\\vec F\\,\\Delta t\\\\\\vec F&=\\dfrac{\\Delta\\vec p}{\\Delta t}\\end{aligned}')}</div>
<ul class="dn"><li><span class="ky">${m('\\vec F')}</span><span>hợp lực tác dụng lên vật (N); lực thay đổi thì là lực trung bình</span></li><li><span class="ky">${m('\\Delta t')}</span><span>thời gian lực tác dụng (s)</span></li></ul>
<div class="fxg">${m('\\vec F=\\Delta\\vec p/\\Delta t')}: dạng tổng quát của định luật II Newton</div></div>
<ul>
<li>Suy ra từ ${m('\\vec F=m\\vec a')} với ${m('\\vec a=\\Delta\\vec v/\\Delta t')}: ${m('\\vec F=\\dfrac{m\\vec v_2-m\\vec v_1}{\\Delta t}')} (khối lượng không đổi).</li>
<li>Tình huống ở phần Dự đoán: dừng bạn nhỏ (${m('\\Delta p=0-120')}) trong ${u('1', 's')} cần lực độ lớn ${u('120', 'N')}; người lớn cũng vậy.</li>
<li><b>Lực nhỏ thì phải lâu:</b> cùng một ${m('\\Delta p')}, kéo dài ${m('\\Delta t')} thì ${m('F')} nhỏ đi.</li>
</ul>
</div>
${ktn([2])}
<h3><i>2</i>Đo xung lượng bằng cảm biến lực</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> xe ${u('0{,}250', 'kg')} trên ray đệm khí bật vào đệm lò xo gắn cảm biến lực. Cổng quang đo vận tốc lúc tới ${m('v_1')} và lúc bật lại ${m('v_2')}; phần mềm tính xung lượng bằng diện tích dưới đồ thị ${m('F')}–${m('t')}. Chiều dương là chiều xe chạy tới; đo 4 lần, đẩy mạnh dần.</li>
<li><b>Thấy:</b> ${m('v_2')} mang dấu âm; ${m('|\\Delta p|=m|v_2-v_1|')} gần bằng số cảm biến (bảng, số liệu minh hoạ).</li>
</ul></div>${H.demLoXo()}</div>
<table class="gon"><tr><th>Lần</th><th>${m('v_1')} (m/s)</th><th>${m('v_2')} (m/s)</th><th>Cảm biến (N·s)</th><th>${m('|\\Delta p|')} (${m(KMS)})</th></tr>
<tr><td>1</td><td>0,40</td><td>−0,32</td><td>0,176</td><td>0,180</td></tr>
<tr><td>2</td><td>0,60</td><td>−0,49</td><td>0,268</td><td>0,2725</td></tr>
<tr><td>3</td><td>0,80</td><td>−0,63</td><td>0,352</td><td>0,3575</td></tr>
<tr><td>4</td><td>1,00</td><td>−0,81</td><td>0,445</td><td>0,4525</td></tr></table>
<div class="chot"><div class="nhan">Rút ra</div>Chênh lệch nhỏ hơn sai số dụng cụ (cổng quang ${m('\\pm0{,}01')} m/s, cảm biến ${m('\\pm2\\,\\%')}), nên khớp ${m('\\Delta\\vec p=\\vec F\\Delta t')}.</div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li><b>Bóng nước rơi xuống sàn và xuống gối</b> (cùng độ cao): ${m('\\Delta p')} như nhau nên diện tích dưới hai đồ thị ${m('F')}–${m('t')} bằng nhau.</li>
<li>Gối dừng bóng lâu hơn nên lực trung bình nhỏ hơn: bóng không vỡ.</li>
</ul></div>${H.ftDoThi()}</div>
${foot(2)}</section>

<!-- TRANG 3: ba cái bẫy, bài toán mẫu (mục V web) + kiểm tra nhanh -->
<section class="page">
${head('BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>Tính ${m('\\Delta p')} bằng hiệu hai độ lớn.</b> Bật ngược lại thì hai vận tốc trái dấu. Xe tới ${u('1', 'm/s')}, bật lại ${u('1', 'm/s')}, chiều dương là chiều tới: ${m('\\Delta p=m(-1-1)=-2m')}, không phải 0.</span></div>
<div class="trap"><span><b>Cộng động lượng như cộng số.</b> Hai xe giống nhau chạy ngược chiều cùng tốc độ: ${PHv} ${m('=\\vec 0')}, không phải ${m('2mv')}. Góc ${m('\\alpha')} quyết định công thức.</span></div>
<div class="trap"><span><b>“Đệm mềm làm giảm ${m('\\Delta p')}.”</b> Sai: cùng vật, cùng tốc độ chạm, cùng dừng hẳn thì ${m('\\Delta p')} như nhau; đệm kéo dài ${m('\\Delta t')} nhiều lần nên hợp lực ${m('F')} nhỏ đi đúng ngần ấy lần.</span></div></div>
${ktn([3, 4, 5])}
<h3><i>2</i>Bài toán mẫu: bóng đập tường</h3>${tag('3·2')}
<div class="tt-ly">
<p style="margin-top:0">Quả bóng đá ${u('0{,}45', 'kg')} bay theo phương ngang ${u('12', 'm/s')}, đập vuông góc vào tường rồi bật ngược lại theo phương cũ với ${u('8', 'm/s')}; thời gian chạm tường ${u('0{,}05', 's')}. Tìm ${m('\\Delta p')} của bóng và lực trung bình do tường tác dụng lên bóng.</p>
<p><b>Đáp số:</b> chiều dương là chiều bóng bay tới tường: ${m('v_1=12')}, ${m('v_2=-8')} (m/s). ${m('\\Delta p=m(v_2-v_1)=0{,}45\\cdot(-20)=-9{,}0')} ${m(KMS)}; ${m('F=\\Delta p/\\Delta t=-180\\ \\mathrm N')} (tường đẩy bóng ${u('180', 'N')}, hướng ra xa tường).</p>
</div>
${ktn([6])}
<h3><i>3</i>Trong đời sống</h3>
<div class="tt-ly"><ul>
<li>Túi khí, đai an toàn, găng đấm bốc, thủ môn thu tay theo đà bóng: kéo dài ${m('\\Delta t')}, lực nhỏ đi.</li>
<li>Búa đóng đinh làm ngược lại: mặt búa cứng, ${m('\\Delta t')} rất ngắn nên lực lên đinh rất lớn.</li>
</ul></div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Động lượng là gì? Viết công thức, đơn vị, hướng.', 4)}
${cot('<b>2.</b> Vì sao động lượng phụ thuộc hệ quy chiếu? Cho ví dụ.', 4)}
${cot('<b>3.</b> Động lượng của hệ hai vật tính thế nào? Các trường hợp góc đặc biệt?', 5)}
${cot('<b>4.</b> Xung lượng của lực là gì, đơn vị gì?', 3)}
${cot(`<b>5.</b> Liên hệ giữa ${m('\\Delta\\vec p')} và lực; dạng tổng quát định luật II Newton.`, 4)}
${cot('<b>6.</b> Đệm hơi cứu hộ giúp người nhảy xuống an toàn nhờ đâu?', 4)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, PhET -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>${thuThach([
  ['★', `Viên đạn ${u('10', 'g')} bay ${u('800', 'm/s')} và quả bóng ${u('0{,}45', 'kg')} bay ${u('12', 'm/s')}: vật nào có động lượng lớn hơn?`, 2],
  ['★★', `Hai vật có động lượng cùng độ lớn ${kms('6')}, hợp với nhau góc ${m('120^\\circ')} (${m('\\cos120^\\circ=-0{,}5')}). Tìm độ lớn động lượng của hệ.`, 3],
  ['★★★', `Người ${u('60', 'kg')} rơi từ độ cao ${u('5', 'm')} xuống đệm hơi, dừng hẳn sau ${u('0{,}50', 's')}; ${m('g=9{,}8\\ \\mathrm{m/s^2}')}, tốc độ chạm ${m('v=\\sqrt{2gh}')}. Tìm lực trung bình đệm tác dụng lên người. Nếu rơi xuống bê tông, dừng trong ${u('0{,}010', 's')} thì lực trung bình mặt bê tông tác dụng lên người gấp khoảng bao nhiêu lần?`, 6],
])}</div>${H.demHoi()}</div>
<h3><i>3</i>Mô phỏng PhET</h3>
${phet([['collision-lab', 'Phòng thí nghiệm va chạm · Phần giới thiệu', '<div class="nd2">Bóng nặng hơn, cùng vận tốc thì động lượng lớn hơn hay nhỏ hơn? Mỗi lần chỉ đổi một đại lượng.</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 2)]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Động lượng của một vật, đổi đơn vị ★</h3>${tag('7·1')}
${vd('Phần I', `Xe tải khối lượng 1,5 tấn chạy thẳng với tốc độ ${u('54', 'km/h')}. Độ lớn động lượng của xe tải là`
  + p1([kms('81\\,000') + '.', kms('22\\,500') + '.', kms('22{,}5') + '.', kms('81') + '.']), 0)}
${tl('Phần III', `Quả bóng chày khối lượng ${u('145', 'g')} bay với tốc độ ${u('144', 'km/h')}. Độ lớn động lượng của quả bóng là bao nhiêu ${m(KMS)}? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(3) + p3())}
<h3><i>2</i>Dạng 2 · Xung lượng của lực và tốc độ thu được ★</h3>${tag('7·2')}
${vd('Phần III', `Trong nòng súng nằm ngang, khí thuốc súng đẩy viên đạn ${u('10', 'g')} đang đứng yên bằng lực trung bình ${u('9000', 'N')} trong thời gian ${u('1{,}0', 'ms')}. Bỏ qua ma sát. Tốc độ của viên đạn khi ra khỏi nòng là bao nhiêu m/s?`, 4)}
${tl('Phần I', `Gậy golf đánh vào quả bóng ${u('46', 'g')} đang đứng yên bằng lực trung bình ${u('2300', 'N')} trong ${u('1{,}0', 'ms')}. Tốc độ của bóng ngay sau cú đánh là`
  + p1([u('2{,}3', 'm/s') + '.', u('50', 'm/s') + '.', u('50\\,000', 'm/s') + '.', u('0{,}11', 'm/s') + '.']), chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Động lượng của hệ hai vật theo góc ★★</h3>${tag('8·1')}
${vd('Phần II', `Hai xe đẩy trượt trên sàn nhẵn: xe 1 khối lượng ${u('50', 'kg')} chạy với tốc độ ${u('6{,}0', 'm/s')}, xe 2 khối lượng ${u('80', 'kg')} chạy với tốc độ ${u('5{,}0', 'm/s')}. Lấy ${m('\\cos60^\\circ=0{,}5')}.`
  + p2([`Động lượng của xe 1 có độ lớn ${kms('300')}.`,
        `Khi hai xe chạy ngược chiều, động lượng của hệ có độ lớn ${kms('700')}.`,
        `Khi hai xe chạy theo hai hướng vuông góc, động lượng của hệ có độ lớn ${kms('500')}.`,
        `Khi hai vận tốc hợp với nhau góc ${m('60^\\circ')}, động lượng của hệ có độ lớn khoảng ${kms('361')}.`]), 5)}
${tl('Phần III', `Bi 1 khối lượng ${u('1{,}0', 'kg')} chuyển động với tốc độ ${u('4{,}0', 'm/s')}; bi 2 khối lượng ${u('1{,}5', 'kg')} chuyển động với tốc độ ${u('2{,}0', 'm/s')}; hai vận tốc hợp với nhau góc ${m('60^\\circ')} (${m('\\cos60^\\circ=0{,}5')}). Độ lớn động lượng của hệ là bao nhiêu ${m(KMS)}? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(4) + p3())}
<h3><i>4</i>Dạng 4 · Độ biến thiên động lượng khi bật ngược lại ★★</h3>${tag('8·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Quả bóng cao su ${u('0{,}10', 'kg')} lăn trên sàn nhẵn, đập vuông góc vào vách cứng với tốc độ ${u('4{,}0', 'm/s')}. Chọn chiều dương là chiều bóng tới vách.</div>${H.bongTuong('4,0 m/s', '? m/s', 'Trước (nét liền) và sau va chạm (nét đứt).')}</div>`
  + p2([`Nếu bóng bật ngược lại với cùng tốc độ thì vận tốc của bóng sau va chạm là ${u('-4{,}0', 'm/s')}.`,
        `Nếu bóng bật ngược lại với cùng tốc độ thì ${m('\\Delta p=0')}.`,
        `Nếu bóng bật ngược lại với tốc độ ${u('3{,}0', 'm/s')} thì ${m('\\Delta p=')}${kms('-0{,}70')}.`,
        `Nếu chọn chiều dương ngược lại thì độ lớn ${m('\\Delta p')} ở ý c) thay đổi.`]), 4)}
${tl('Phần I', `Quả bóng chuyền ${u('0{,}27', 'kg')} bay tới đập vuông góc vào tay chắn của cầu thủ với tốc độ ${u('14', 'm/s')} rồi bật ngược lại theo phương cũ với tốc độ ${u('9{,}0', 'm/s')}. Độ lớn độ biến thiên động lượng của bóng là`
  + p1([kms('1{,}35') + '.', kms('6{,}21') + '.', kms('3{,}78') + '.', kms('2{,}43') + '.']), chon())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Lực trung bình ★★★</h3>${tag('9·1')}
${vd('Phần II', `Thủ môn bắt quả bóng ${u('0{,}40', 'kg')} đang bay ngang với tốc độ ${u('20', 'm/s')} và giữ cho bóng dừng hẳn. Coi lực của tay nằm ngang, bỏ qua trọng lượng bóng trong lúc bắt. Chọn chiều dương là chiều bay của bóng.`
  + p2([`Độ biến thiên động lượng của bóng là ${kms('-8{,}0')}.`,
        `Nếu giữ cứng tay, bóng dừng sau ${u('0{,}010', 's')} thì lực trung bình của tay có độ lớn ${u('800', 'N')}.`,
        `Nếu thu tay về theo đà bóng, bóng dừng sau ${u('0{,}050', 's')} thì lực trung bình của tay có độ lớn ${u('1600', 'N')}.`,
        `Thu tay về theo đà bóng làm giảm độ lớn độ biến thiên động lượng của bóng.`]), 5)}
${tl('Phần III', `Người ${u('60', 'kg')} nhảy xuống, chạm đất với tốc độ ${u('6{,}0', 'm/s')}, gập gối rồi dừng hẳn sau ${u('0{,}30', 's')}. Độ lớn hợp lực trung bình tác dụng lên người trong lúc dừng là bao nhiêu niutơn?`, lines(3) + p3())}
<h3><i>6</i>Bài tổng hợp: cú đánh trả bóng tennis</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1, 2, 4, 5', `Quả bóng tennis ${u('0{,}060', 'kg')} bay ngang tới mặt vợt với tốc độ ${u('25', 'm/s')}, bị đánh bật ngược lại theo phương cũ với tốc độ ${u('35', 'm/s')}. Thời gian bóng tiếp xúc với vợt là ${u('0{,}015', 's')}. Chọn chiều dương là chiều bóng bay tới vợt; bỏ qua trọng lượng bóng trong lúc tiếp xúc.`
  + p2([`Ngay trước khi chạm vợt, động lượng của bóng có độ lớn ${kms('1{,}5')}.`,
        `Độ biến thiên động lượng của bóng có độ lớn ${kms('0{,}6')}.`,
        `Lực trung bình do vợt tác dụng lên bóng có độ lớn ${u('240', 'N')}.`,
        `Muốn bóng bật lại với cùng tốc độ nhưng lực lên bóng nhỏ hơn thì thời gian tiếp xúc phải ngắn hơn.`]), lines(6))}
<div class="dap"><b>Đáp án phần tự làm (bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: 5,8 &nbsp;|&nbsp; D2: B &nbsp;|&nbsp; D3: 6,1 &nbsp;|&nbsp; D4: B &nbsp;|&nbsp; D5: 1200 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
