// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL11 Bài 13 · Sóng dừng (lesson 32).
// Nội dung theo content/lesson-samples/l11-song-dung/theory.src.html (bản khớp SGK KNTT 17/12) + scripts/data/bai-tap-mau/32.json (6 dạng).
// Hình dùng lại hinh-l11-bai13.mjs (bấm phím đàn, xung phản xạ, dây thun, hai trường hợp, máy rung, biên độ); hình chỉ nổi trong phần lý thuyết.
// PhET wave-on-a-string + QR video máy rung (số bó). Đáp số tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai13.mjs → out/ruot-tap-vl11-bai13-tomtat.pdf
import { hinhL11b13 as H } from './hinh-l11-bai13.mjs';

export const traTT = 'sóng phản xạ 1·1 · nút, bụng 1·2 · điều kiện 2·1 · đo bước sóng, tốc độ 2·2 · đầu tự do 2·3 · biên độ 3·1 · bẫy 3·2 · bài toán mẫu 3·3 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1 · dạng 6 9·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const L = m('\\lambda');
  const u = (s, d) => nw(m(`${s}\\ \\mathrm{${d}}`));
  // Kiểm tra nhanh: chép tl-quiz Câu 1–7 của theory.src.html theo thứ tự; không in đáp án
  const ktn = ktnTu({
    1: { de: 'Trên một sợi dây có sóng dừng, hai nút sóng liên tiếp cách nhau', ops: [m('\\tfrac{\\lambda}{2}') + '.', m('\\lambda') + '.', m('\\tfrac{\\lambda}{4}') + '.', m('2\\lambda') + '.'] },
    2: { de: `Dây AB dài ${u('1{,}2', 'm')}, hai đầu cố định, có sóng dừng với 3 bó sóng. Bước sóng trên dây là`, ops: [u('1{,}2', 'm') + '.', u('0{,}4', 'm') + '.', u('0{,}6', 'm') + '.', u('0{,}8', 'm') + '.'] },
    3: { de: `Sóng tới có biên độ ${m('A')}. Tại một bụng sóng, biên độ dao động và bề rộng vùng dao động lần lượt là`, ops: [`${m('A')} và ${m('2A')}.`, `${m('2A')} và ${m('4A')}.`, `${m('2A')} và ${m('2A')}.`, `${m('4A')} và ${m('4A')}.`] },
    4: { de: 'Tại một nút sóng trên dây đang có sóng dừng, hai sóng thành phần', ops: ['không có sóng nào tới đó.', `cùng pha nhau, biên độ ${m('2A')}.`, `ngược pha nhau, cộng lại thành ${m('0')}.`, `vuông pha nhau, biên độ ${m('A\\sqrt2')}.`], doc: true },
    5: { de: `Dây dài ${u('0{,}6', 'm')}, một đầu cố định và một đầu tự do, tốc độ truyền sóng trên dây ${u('v=12', 'm/s')}. Tần số nhỏ nhất để trên dây có sóng dừng là`, ops: [u('5', 'Hz') + '.', u('2{,}5', 'Hz') + '.', u('10', 'Hz') + '.', u('20', 'Hz') + '.'] },
    6: { de: `Dây dài ${u('60', 'cm')}, hai đầu cố định, có sóng dừng với 3 bó sóng. Trên dây có bao nhiêu nút sóng?`, ops: ['3 nút.', '5 nút.', '6 nút.', '4 nút.'] },
    7: { de: `Dây AB dài ${u('1{,}0', 'm')}, hai đầu cố định, ${u('v=20', 'm/s')}, cho dây rung với ${u('f=30', 'Hz')}. Trên dây có bao nhiêu bó sóng?`, ops: ['2 bó.', '3 bó.', '4 bó.', '5 bó.'] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, sóng phản xạ, nút và bụng -->
<section class="page">
${head('BÀI 13 · SÓNG DỪNG', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Chỉ đúng nút, bụng trên dây và khoảng cách giữa chúng</div>
<div style="margin:.3mm 0"><span class="ck"></span>Viết điều kiện có sóng dừng: dây hai đầu cố định, dây một đầu tự do</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính bước sóng, tốc độ truyền sóng từ sóng dừng</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Bấm phím cho đoạn dây đàn rung ngắn lại, giữ nguyên sức căng. Tần số âm phát ra sẽ thế nào?</p>
<div class="opt"><span class="b">A</span><span>Thấp hơn, vì dây ngắn dao động chậm hơn</span></div>
<div class="opt"><span class="b">B</span><span>Không đổi, vì vẫn là sợi dây đó</span></div>
<div class="opt"><span class="b">C</span><span>Cao hơn, vì đoạn dây ngắn thì tần số lớn hơn</span></div>
<div class="opt"><span class="b">D</span><span>Không đổi, vì tai không phân biệt được</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.danBam()}</div>
<h3><i>3</i>Sóng phản xạ và sóng dừng</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Sóng gặp vật cản thì phản xạ quay lại, <b>cùng tần số, cùng bước sóng</b> với sóng tới.</li>
</ul><ul>
<li><b>Đầu cố định</b> (buộc chặt): sóng phản xạ <b>ngược pha</b> với sóng tới tại điểm phản xạ, vì điểm đó không được dao động.</li>
</ul><ul>
<li><b>Đầu tự do</b> (vòng nhẹ trượt trên cọc): sóng phản xạ <b>cùng pha</b> với sóng tới.</li>
</ul></div>${H.phanXa()}</div>
<div class="chot"><b>Sóng dừng:</b> sóng tổng hợp của hai sóng cùng biên độ, cùng bước sóng, truyền ngược chiều nhau (thường là sóng tới và sóng phản xạ). Chỗ mạnh, chỗ yếu đứng yên tại chỗ.</div>
<h3><i>4</i>Nút sóng và bụng sóng</h3>${tag('1·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Nút:</b> hai sóng thành phần ngược pha, điểm không dao động, biên độ ${m('0')}. <b>Bụng:</b> hai sóng cùng pha, dao động mạnh nhất, biên độ ${m('2A')} (${m('A')}: biên độ sóng tới).</li>
</ul><ul>
<li>Đầu cố định luôn là <b>nút</b>; đầu tự do luôn là <b>bụng</b>.</li>
</ul><ul>
<li>Hai nút (hai bụng) liên tiếp cách nhau ${m('\\tfrac{\\lambda}{2}')}, gọi là một <b>bó sóng</b>; nút và bụng liền kề cách nhau ${m('\\tfrac{\\lambda}{4}')}.</li>
</ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Thí nghiệm dây thun:</b> buộc một đầu vào chân ghế, tay trái giữ căng đầu kia, tay phải vung đầu dây lên xuống đều.</li>
</ul><ul>
<li><b>Quan sát:</b> dây chia thành những múi vồng lên vồng xuống, có chỗ đứng yên hẳn.</li>
</ul><ul>
<li><b>Rút ra:</b> chỗ đứng yên là nút, chỗ vồng mạnh nhất là bụng; mỗi múi là một bó sóng.</li>
</ul></div>${H.dayThun()}</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: điều kiện có sóng dừng, đo bước sóng và tốc độ, dây một đầu tự do -->
<section class="page">
${head('ĐIỀU KIỆN CÓ SÓNG DỪNG · ĐO BƯỚC SÓNG')}
<h3><i>1</i>Điều kiện để có sóng dừng</h3>${tag('2·1')}
<div class="fx"><div class="ten">Dây hai đầu cố định (hai đầu là nút)</div>
<div class="fxl">${m('l=k\\tfrac{\\lambda}{2}')} &nbsp;·&nbsp; ${m('f=k\\tfrac{v}{2l}')} &nbsp;·&nbsp; ${m('f_0=\\tfrac{v}{2l}')} &nbsp;&nbsp; (${m('k=1,2,3,\\dots')}: số bó)</div>
<div class="fxg">Số bụng ${m('=k')}, số nút ${m('=k+1')} (kể cả hai đầu)</div></div>
<div class="fx"><div class="ten">Dây một đầu cố định, một đầu tự do (đầu tự do là bụng)</div>
<div class="fxl">${m('l=(2k+1)\\tfrac{\\lambda}{4}')} &nbsp;·&nbsp; ${m('f=(2k+1)\\tfrac{v}{4l}')} &nbsp;·&nbsp; ${m('f_0=\\tfrac{v}{4l}')} &nbsp;&nbsp; (${m('k=0,1,2,\\dots')})</div>
<div class="fxg">Số bụng ${m('=')} số nút ${m('=k+1')}</div>
<ul class="dn"><li><span class="ky">${m('l')}</span><span>chiều dài dây (m)</span></li><li><span class="ky">${m('v')}</span><span>tốc độ truyền sóng trên dây (m/s)</span></li><li><span class="ky">${m('f_0')}</span><span>tần số nhỏ nhất có sóng dừng (Hz)</span></li></ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Mẹo nhớ:</b> Cố định – Nút – Ngược pha – Nguyên lần ${m('\\tfrac{\\lambda}{2}')}; Tự do – Bụng – Cùng pha – Lẻ lần ${m('\\tfrac{\\lambda}{4}')}.</li>
</ul><ul>
<li><b>Thay số:</b> dây đàn ${u('l=0{,}65', 'm')}, ${u('v=260', 'm/s')} có ${m('f_0=\\tfrac{260}{2\\cdot0{,}65}=200')} Hz; rung 2 bó thì ${u('f=400', 'Hz')}.</li>
</ul></div>${H.haiTH()}</div>
${ktn([2])}
<h3><i>2</i>Đo bước sóng và tốc độ truyền sóng</h3>${tag('2·2')}
<div class="fx"><div class="ten">Từ sóng dừng (hai đầu cố định, đếm được ${m('k')} bó)</div>
<div class="fxl">${m('\\lambda=\\dfrac{2l}{k}')} &nbsp;&nbsp;·&nbsp;&nbsp; ${m('v=\\lambda f')}</div></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Thí nghiệm:</b> dây đàn hồi ${u('l=0{,}80', 'm')}; đầu A gắn máy rung (coi là nút), đầu B buộc vào giá. Tăng dần tần số tới khi dây rung rõ nét, ghi ${m('f')}, đếm ${m('k')}.</li>
</ul><ul>
<li><b>Rút ra:</b> bốn lần đo đều cho ${m('v\\approx20')} m/s: tốc độ truyền sóng do sợi dây quyết định, không do tần số máy rung.</li>
</ul></div>${H.mayRung()}</div>
<table class="gon"><tr><th>Số bó ${m('k')}</th><td>2</td><td>3</td><td>4</td><td>5</td></tr>
<tr><th>${m('f')} (Hz)</th><td>24,9</td><td>37,4</td><td>50,2</td><td>62,3</td></tr>
<tr><th>${m('\\lambda=\\tfrac{2l}{k}')} (m)</th><td>0,80</td><td>0,53</td><td>0,40</td><td>0,32</td></tr>
<tr><th>${m('v=\\lambda f')} (m/s)</th><td>19,9</td><td>19,9</td><td>20,1</td><td>19,9</td></tr></table>
<div class="tt-ly"><ul>
<li><b>Sai số</b> hay đến từ: đọc chiều dài dây bằng thước, đếm nhầm số bó khi dây rung chưa rõ, vạch chia tần số của máy rung.</li>
</ul></div>
<h3><i>3</i>Dây một đầu tự do</h3>${tag('2·3')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Đầu tự do là bụng, cách nút gần nhất ${m('\\tfrac{\\lambda}{4}')}, nên dây gồm ${m('k')} bó cộng nửa bó: ${m('l=k\\tfrac{\\lambda}{2}+\\tfrac{\\lambda}{4}=(2k+1)\\tfrac{\\lambda}{4}')}.</li>
</ul><ul>
<li><b>Thí nghiệm:</b> cùng dây trên, tháo đầu B khỏi giá, gắn vào vòng nhẹ trượt trên thanh thẳng đứng; quét tần số từ ${u('25', 'Hz')} xuống. Ở ${u('25', 'Hz')} mất sóng dừng; tới ${u('18{,}75', 'Hz')} dây rung rõ trở lại, đầu B vung mạnh nhất.</li>
</ul><ul>
<li><b>Giải thích:</b> hai đầu cố định ${m('f_0=\\tfrac{v}{2l}=\\tfrac{20}{1{,}6}=12{,}5')} Hz; một đầu tự do ${m('f_0=\\tfrac{v}{4l}=6{,}25')} Hz. ${m('18{,}75=3\\times6{,}25')} (lẻ lần) nên có sóng dừng; ${m('25=4\\times6{,}25')} (chẵn lần) nên không.</li>
</ul></div>
<div class="chot">Cùng sợi dây, đổi một đầu thành tự do thì tần số nhỏ nhất giảm còn một nửa (bước sóng cần có dài gấp đôi).</div>
${foot(2)}</section>

<!-- TRANG 3: biên độ, bẫy, bài toán mẫu, đời sống -->
<section class="page">
${head('BIÊN ĐỘ · BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Biên độ của một điểm trên dây (mở rộng)</h3>${tag('3·1')}
<div class="fx"><div class="ten">Điểm cách nút gần nhất đoạn ${m('x')}</div>
<div class="fxl">${m('A_M=2A\\left|\\sin\\left(2\\pi\\tfrac{x}{\\lambda}\\right)\\right|')} &nbsp;&nbsp;·&nbsp;&nbsp; bề rộng vùng dao động của bụng ${m('=4A')}</div>
<ul class="dn"><li><span class="ky">${m('A')}</span><span>biên độ sóng tới (cm)</span></li><li><span class="ky">${m('x')}</span><span>khoảng cách tới nút gần nhất, cùng đơn vị với ${L}</span></li></ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Các điểm trong cùng một bó dao động <b>cùng pha</b>; hai bó kề nhau dao động <b>ngược pha</b>.</li>
</ul><ul>
<li><b>Thay số:</b> ${m('x=\\tfrac{\\lambda}{12}')} cho ${m('A_M=2A\\sin\\tfrac{\\pi}{6}=A')}; ${m('x=\\tfrac{\\lambda}{4}')} cho ${m('A_M=2A')} (bụng).</li>
</ul><ul>
<li>Bụng vung từ ${m('+2A')} xuống ${m('-2A')}: bề rộng ${m('4A')}, đừng lẫn với biên độ ${m('2A')}.</li>
</ul></div>${H.bienDo()}</div>
${ktn([3])}
<h3><i>2</i>Ba cái bẫy hay gặp</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Nút là chỗ sóng không tới.”</b> Hai sóng đều tới nhưng ngược pha, cộng lại bằng ${nw(m('0') + ';')} năng lượng nằm lại trong từng bó.</span></div>
<div class="trap"><span><b>Dây một đầu tự do vẫn dùng ${m('l=k\\tfrac{\\lambda}{2}')}.</b> Đếm số đầu cố định trước: một đầu tự do thì ${m('l=(2k+1)\\tfrac{\\lambda}{4}')}.</span></div>
<div class="trap"><span><b>“Bao nhiêu bó thì bấy nhiêu nút.”</b> Hai đầu cố định: ${m('k')} bó có ${m('k+1')} nút (kể cả hai đầu).</span></div></div>
${ktn([4, 5, 6])}
<h3><i>3</i>Bài toán mẫu: dây hai đầu cố định</h3>${tag('3·3')}
<div class="tt-ly"><p style="margin-top:0">Sợi dây AB dài ${u('l=1{,}0', 'm')}, hai đầu cố định, ${u('v=20', 'm/s')}. a) Tính tần số nhỏ nhất để có sóng dừng và bước sóng khi đó. b) Với ${u('f=40', 'Hz')}, trên dây có bao nhiêu bó, bao nhiêu nút? c) Giữ ${u('f=40', 'Hz')}, thả đầu B cho tự do. Còn sóng dừng không?</p>
<ul><li>a) ${m('k=1')}: ${m('\\lambda=2l=2{,}0')} m; ${m('f_0=\\tfrac{v}{2l}=\\tfrac{20}{2}=10')} Hz.</li></ul>
<ul><li>b) ${m('\\lambda=\\tfrac{v}{f}=0{,}5')} m; ${m('k=\\tfrac{2l}{\\lambda}=4')} (nguyên): <b>4 bó, 5 nút</b>.</li></ul>
<ul><li>c) ${m('\\tfrac{l}{\\lambda/4}=\\tfrac{1{,}0}{0{,}125}=8')}, số chẵn: <b>không có sóng dừng</b>.</li></ul>
</div>
${ktn([7])}
<!-- chỗ ghi chép lấp đáy trang cuối phần học (bản chữ to) để khung Cornell sang trang mới, không vắt hai trang (HS ảo 18/12) -->
<div class="ghi-nhan">Ghi chép</div>
<div class="ghi-tu-do gian gi" data-gian="20">${lines(6)}</div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Sóng dừng được tạo thành khi nào? Phản xạ ở đầu cố định và ở đầu tự do khác nhau thế nào?', 4)}
${cot('<b>2.</b> Nút, bụng: biên độ mỗi loại? Nút–nút, nút–bụng liền kề cách nhau bao nhiêu?', 4)}
${cot('<b>3.</b> Viết điều kiện có sóng dừng cho hai trường hợp, kèm số bụng, số nút.', 5)}
${cot('<b>4.</b> Từ sóng dừng tính bước sóng và tốc độ truyền sóng thế nào? Tốc độ do gì quyết định?', 3)}
${cot('<b>5.</b> Đổi một đầu thành tự do, tần số nhỏ nhất đổi thế nào? Vì sao?', 3)}
${cot('<b>6.</b> Cho ' + m('l') + ', ' + m('v') + ', ' + m('f') + ': làm sao biết trên dây có sóng dừng?', 3)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, PhET + video máy rung -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
${thuThach([
    ['★', `Dây đàn ghi-ta dài ${nw('0,65 m')}, hai đầu cố định, ${nw('v = 260 m/s')}. Tính tần số nhỏ nhất. Bấm phím cho dây còn ${nw('0,52 m')} thì tần số đó bằng bao nhiêu?`, 2],
    ['★★', `Dây phơi dài ${nw('4 m')}, hai đầu buộc chặt, rung thành 2 bó sóng với tần số ${nw('3 Hz')}. Tính tốc độ truyền sóng trên dây.`, 2],
    ['★★★', `Dây dài ${nw('1,2 m')}, một đầu cố định, một đầu tự do, ${nw('v = 24 m/s')}, rung ${nw('30 Hz')}. Có sóng dừng không? Nếu không, tìm hai tần số gần ${nw('30 Hz')} nhất cho sóng dừng.`, 3],
  ])}
<h3><i>3</i>Mô phỏng PhET · video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['wave-on-a-string', 'Sóng trên sợi dây', '<div class="nd2">Chọn Dao động, Vật cản cố định; tăng tần số tới khi có 1, 2, 3 bó. Các tần số có theo tỉ lệ 1 : 2 : 3?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    ['https://www.youtube.com/watch?v=WJQk1-VE_HA', 'Máy rung, số bó', '<div class="nd2">Tăng tần số máy rung thì số bó trên dây thay đổi thế nào?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 1)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Dây hai đầu cố định: số bó, số nút ★</h3>${tag('7·1')}
${vd('Phần I', `Sợi dây đàn hồi AB dài ${nw('0,6 m')}, hai đầu cố định. Tốc độ truyền sóng trên dây là ${nw('24 m/s')}. Cho dây rung với tần số ${nw('60 Hz')} thì trên dây có sóng dừng. Số bụng và số nút sóng (kể cả hai đầu) lần lượt là`
  + p1(['3 bụng, 4 nút.', '4 bụng, 4 nút.', '3 bụng, 3 nút.', '4 bụng, 5 nút.']), 3)}
${tl('Phần III', `Dây dài ${nw('1,2 m')}, hai đầu cố định, tốc độ truyền sóng ${nw('36 m/s')}, rung với tần số ${nw('75 Hz')}. Trên dây có bao nhiêu nút sóng (kể cả hai đầu)?`, lines(3) + p3())}
<h3><i>2</i>Dạng 2 · Dây một đầu cố định, một đầu tự do ★★</h3>${tag('7·2')}
${vd('Phần II', `Dây AB dài ${nw('0,9 m')}, đầu A cố định, đầu B gắn vào vòng nhẹ trượt trên cọc thẳng đứng (đầu tự do). Tốc độ truyền sóng trên dây là ${nw('18 m/s')}.`
  + p2([`Tần số nhỏ nhất để trên dây có sóng dừng là ${nw('5 Hz')}.`,
        `Với ${nw('f = 30 Hz')}, trên dây có sóng dừng.`,
        `Với ${nw('f = 45 Hz')}, trên dây có 5 bụng sóng.`,
        `Với ${nw('f = 45 Hz')}, số nút trên dây nhiều hơn số bụng một nút.`]), 5)}
${tl('Phần I', `Dây dài ${nw('0,8 m')}, một đầu cố định, một đầu tự do, tốc độ truyền sóng ${nw('16 m/s')}. Tần số nào sau đây cho sóng dừng trên dây?`
  + p1(['10 Hz.', '20 Hz.', '25 Hz.', '30 Hz.']), chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Từ số nút tìm bước sóng, tốc độ ★★</h3>${tag('8·1')}
${vd('Phần III', `Sợi dây đàn hồi dài ${nw('1,5 m')}, hai đầu cố định, có sóng dừng khi nguồn rung với tần số ${nw('40 Hz')}. Ngoài hai đầu dây còn có 4 điểm khác trên dây luôn đứng yên. Tốc độ truyền sóng trên dây bằng bao nhiêu m/s?`, 4)}
${tl('Phần III', `Dây dài ${nw('1,0 m')}, hai đầu cố định, rung với tần số ${nw('25 Hz')}; ngoài hai đầu còn 5 điểm luôn đứng yên. Tốc độ truyền sóng bằng bao nhiêu m/s? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Đổi tần số trên cùng một sợi dây ★★★</h3>${tag('8·2')}
${vd('Phần III', `Sợi dây AB dài ${nw('1,5 m')}, hai đầu cố định, tốc độ truyền sóng không đổi. Với tần số ${nw('42 Hz')} trên dây có sóng dừng với 7 nút (kể cả hai đầu). Muốn trên dây có sóng dừng với 5 nút (kể cả hai đầu) thì tần số phải bằng bao nhiêu Hz?`, 4)}
${tl('Phần I', `Dây dài ${nw('1,2 m')}, hai đầu cố định, tốc độ truyền sóng không đổi. Với tần số ${nw('60 Hz')} dây có 5 nút (kể cả hai đầu). Để dây có 3 nút (kể cả hai đầu), tần số phải bằng`
  + p1(['36 Hz.', '30 Hz.', '45 Hz.', '20 Hz.']), chon())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Biên độ một điểm trên dây (mở rộng) ★★★</h3>${tag('9·1')}
${vd('Phần II', `Sợi dây AB dài ${nw('90 cm')}, hai đầu cố định, có sóng dừng với 3 bó sóng. Biên độ dao động tại bụng sóng là ${nw('4 cm')}. Điểm M trên dây cách đầu A ${nw('5 cm')}.`
  + p2([`Bước sóng bằng ${nw('60 cm')}.`,
        `Biên độ dao động của M bằng ${nw('2 cm')}.`,
        `Điểm gần A nhất có biên độ ${nw(m('2\\sqrt3') + ' cm')} cách A ${nw('5 cm')}.`,
        `Bề rộng vùng dao động của một bụng sóng bằng ${nw('4 cm')}.`]), 5)}
${tl('Phần III', `Dây dài ${nw('120 cm')}, hai đầu cố định, có sóng dừng với 4 bó; biên độ bụng ${nw('6 cm')}. Điểm M cách đầu A ${nw('7,5 cm')}. Biên độ dao động của M bằng bao nhiêu cm? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(3) + p3())}
<h3><i>6</i>Dạng 6 · Hai tần số liên tiếp cho sóng dừng ★★★</h3>${tag('9·2')}
${vd('Phần I', `Sợi dây AB dài ${nw('0,75 m')}, hai đầu cố định. Thay đổi tần số nguồn rung thì thấy hai tần số liên tiếp cho sóng dừng là ${nw('150 Hz')} và ${nw('200 Hz')}. Tốc độ truyền sóng trên dây là`
  + p1(['75 m/s.', '150 m/s.', '300 m/s.', '37,5 m/s.']), 3)}
${tl('Phần III', `Dây dài ${nw('0,6 m')}, hai đầu cố định; hai tần số liên tiếp cho sóng dừng là ${nw('84 Hz')} và ${nw('105 Hz')}. Tốc độ truyền sóng trên dây bằng bao nhiêu m/s?`, lines(2) + p3())}
<h3><i>7</i>Bài tổng hợp: một sợi dây, nhiều câu hỏi</h3>
${tl('Phần II · gộp dạng 1–3', `Sợi dây AB dài ${nw('1,2 m')}, hai đầu cố định. Khi rung với tần số ${nw('40 Hz')}, trên dây có sóng dừng với 4 bó sóng.`
  + p2([`Bước sóng trên dây bằng ${nw('0,6 m')}.`,
        `Tốc độ truyền sóng trên dây bằng ${nw('24 m/s')}.`,
        `Tần số nhỏ nhất để trên dây có sóng dừng là ${nw('20 Hz')}.`,
        `Giữ ${nw('f = 40 Hz')} rồi thả đầu B cho tự do thì trên dây vẫn có sóng dừng.`]), lines(4))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 6 &nbsp;|&nbsp; D2: C &nbsp;|&nbsp; D3: 8,3 &nbsp;|&nbsp; D4: B &nbsp;|&nbsp; D5: 4,2 &nbsp;|&nbsp; D6: 25,2 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Sai</div>
${foot(9)}</section>`;
};
