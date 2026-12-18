// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs, tt-l10-bai5.mjs) cho VL10 Bài 7 · Đồ thị độ dịch chuyển – thời gian (lesson 52).
// Nội dung theo content/lesson-samples/l10-do-thi-dich-chuyen-thoi-gian/theory.src.html (bản khớp SGK KNTT 17/12: mở bài đồ thị xe đạp,
// mục 1–5, thí nghiệm bọt khí + đi bộ, ba bẫy, 7 câu tự kiểm tra, bài toán mẫu xe đồ chơi, thử thách) + scripts/data/bai-tap-mau/52.json (4 dạng).
// Bài không có PhET → QR trỏ hai video thí nghiệm của bài (bọt khí trong ống nước, đi bộ vẽ đồ thị).
// Đáp số tự làm / tổng hợp tính bằng Python 18/12/2026: D1 s = 6 + 8 = 14 m (C) · D2 tốc độ TB = 30/25 = 1,2 m/s · D3 60t = 180 − 90t → t = 1,2 h, x = 72 km
// · D4 40t = 60(t − 1) → t = 3 h, x = 120 km · Tổng hợp 2: 50t = 170 − 70(t − 1) → t = 2 h, x = 100 km · Tổng hợp (0;2)(2;2)(6;10)(8;10)(12;4): a) Đ · b) v = 8/4 = 2 m/s Đ · c) v = −1,5 m/s S · d) d = 4 − 2 = 2 m S.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai7.mjs → out/ruot-tap-vl10-bai7-tomtat.pdf
import { hinhL10b7 as H } from './hinh-l10-bai7.mjs';

export const traTT = 'd và s 1·1 · phương trình 1·2 · vẽ đồ thị 2·1 · độ dốc 2·2 · đọc đồ thị 3·1 · bẫy 3·2 · bài mẫu 3·3 · dạng 1 7·1 · dạng 2 8·1 · dạng 3 9·1 · dạng 4 9·2';

export const tomTat = (K, T) => {
  // số trong vòng tròn tự vẽ (số khoanh tròn Unicode không có trong phông BV → rơi về HiraginoSans)
  const so = (n) => `<span style="display:inline-block;width:3.6mm;height:3.6mm;border:.25mm solid currentColor;border-radius:50%;text-align:center;line-height:3.3mm;font-size:.78em;font-weight:700;vertical-align:.05em;margin:0 .3mm">${n}</span>`;
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const sm = (fig, w = 40) => fig.replace('<figure class="fig"', `<figure class="fig" style="width:${w}mm;justify-self:end"`);
  const vdg = (...a) => vd(...a).replace('class="mau gian"', 'class="mau gian" data-gian="1"');
  const u = (x, d) => nw(m(`${x}\\ \\mathrm{${d}}`));
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (Câu 1–7), không in đáp án
  const ktn = ktnTu({
    1: { de: `Một người trượt thẳng ${u(25, 'm')} theo chiều dương rồi quay lại ${u(15, 'm')} trên cùng đường. Quãng đường ${m('s')} và độ dịch chuyển ${m('d')} là`, ops: [`${m('s=40\\ \\mathrm m')}; ${m('d=10\\ \\mathrm m')}`, `${m('s=10\\ \\mathrm m')}; ${m('d=40\\ \\mathrm m')}`, `${m('s=40\\ \\mathrm m')}; ${m('d=40\\ \\mathrm m')}`, `${m('s=10\\ \\mathrm m')}; ${m('d=10\\ \\mathrm m')}`] },
    2: { de: `Theo hình trên, vận tốc của xe ${so(4)} là`, ops: [u(3, 'm/s'), u('-3{,}5', 'm/s'), u('0{,}5', 'm/s'), u(-3, 'm/s')] },
    3: { de: 'Đồ thị d–t của một người gồm: đoạn 1 xiên lên, dốc ít; đoạn 2 nằm ngang; đoạn 3 xiên xuống, dốc hơn đoạn 1. Mô tả đúng là', ops: ['đi lên dốc, đi trên đường bằng, rồi xuống dốc.', 'đi chậm ra xa, đứng lại, rồi quay về nhanh hơn.', 'đi chậm, đều, rồi nhanh, cùng một chiều.', 'đi nhanh ra xa, đứng lại, rồi quay về chậm hơn.'], doc: true },
    4: { de: 'Xe chạy trên đường thẳng nằm ngang; đồ thị d–t của xe là một đường thẳng xiên lên. Câu nào đúng?', ops: ['Xe đang leo dốc.', 'Xe đi theo chiều dương, vận tốc không đổi.', 'Xe đang tăng tốc, vì đồ thị đi lên.', 'Xe đi ngược chiều dương.'], doc: true },
    5: { de: `Ở hình bốn xe (mục Độ dốc là vận tốc), đường ${so(1)} và đường ${so(4)} cắt nhau tại ${u(2, 's')}. Câu nào đúng?`, ops: [`Lúc ${u(2, 's')}, hai xe có cùng vận tốc.`, `Xe ${so(4)} nhanh hơn xe ${so(1)}, vì lúc ${m('t=0')} đường ${so(4)} nằm cao hơn.`, `Lúc ${u(2, 's')}, cả hai xe đều đứng yên.`, `Lúc ${u(2, 's')}, hai xe ở cùng chỗ ${m('d=8\\ \\mathrm m')} nhưng chạy ngược chiều.`], doc: true },
    6: { de: `Người trong thí nghiệm đi bộ đi ra ${u(5, 'm')}, đứng ${u(3, 's')}, rồi về đúng vạch 0. Tính cho cả lượt:`, ops: [`${m('d=0')}; ${m('s=10\\ \\mathrm m')}`, `${m('d=10\\ \\mathrm m')}; ${m('s=10\\ \\mathrm m')}`, `${m('d=0')}; ${m('s=0')}`, `${m('d=5\\ \\mathrm m')}; ${m('s=10\\ \\mathrm m')}`] },
    7: { de: `Đề bài toán mẫu, nhưng chọn chiều dương từ cọc cờ về vạch mốc (gốc vẫn ở vạch mốc). Vận tốc đoạn ${m('BC')} và độ dịch chuyển lúc ${u(4, 's')} là`, ops: [`${m('v_{BC}=-2\\ \\mathrm{m/s}')}; ${m('d=8\\ \\mathrm m')}`, `${m('v_{BC}=2\\ \\mathrm{m/s}')}; ${m('d=8\\ \\mathrm m')}`, `${m('v_{BC}=2\\ \\mathrm{m/s}')}; ${m('d=-8\\ \\mathrm m')}`, `${m('v_{BC}=-2\\ \\mathrm{m/s}')}; ${m('d=-8\\ \\mathrm m')}`], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, d và s, phương trình chuyển động thẳng đều -->
<section class="page">
${head('BÀI 7 · ĐỒ THỊ ĐỘ DỊCH CHUYỂN – THỜI GIAN', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Vẽ được <b>đồ thị độ dịch chuyển – thời gian</b> từ bảng số liệu</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính được <b>vận tốc từ độ dốc</b> của đồ thị, giữ đúng dấu</div>
<div style="margin:.3mm 0"><span class="ck"></span><b>Đọc đồ thị</b>: đi, dừng, nhanh, chậm, đổi chiều; tách ${m('s')} với ${m('d')}</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Ứng dụng bản đồ vẽ toạ độ ${m('x')} của một người đi xe đạp qua lại trên con đường thẳng; gốc toạ độ ở nhà, cũng là chỗ xuất phát. Màn hình vẽ ba đoạn thẳng ${so(1)}, ${so(2)}, ${so(3)}. Trong đoạn ${so(2)} (nằm ngang), người đi xe đạp đang làm gì?</p>
<div class="opt"><span class="b">A</span><span>Đi trên một đoạn đường nằm ngang, bằng phẳng</span></div>
<div class="opt"><span class="b">B</span><span>Chạy đều, tốc độ không đổi</span></div>
<div class="opt"><span class="b">C</span><span>Đứng yên một lúc</span></div>
<div class="opt"><span class="b">D</span><span>Đạp ngược về nhà</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.xeDap('Toạ độ x của người đi xe đạp theo thời gian t (gốc ở nhà).')}</div>
<h3><i>3</i>Độ dịch chuyển và quãng đường</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Chuyển động thẳng đều</b>: quỹ đạo thẳng, đi một chiều, tốc độ không đổi.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Đi một chiều: ${m('\\lvert d\\rvert=s')}. Quay đầu: quãng đường vẫn cộng thêm, còn độ dịch chuyển giảm, có thể âm.</li>
</ul></div>
<div class="fx"><div class="ten">Tốc độ trung bình · vận tốc trung bình</div>
<div class="fxl">${m('v_{\\mathrm{tb}}=\\dfrac{s}{t}\\qquad \\vec v_{\\mathrm{tb}}=\\dfrac{\\vec d}{t}')}</div>
<ul class="dn"><li><span class="ky">${m('s')}</span><span>quãng đường đi được, không âm (m)</span></li><li><span class="ky">${m('d')}</span><span>độ dịch chuyển, có dấu theo chiều dương (m)</span></li><li><span class="ky">${m('t')}</span><span>thời gian chuyển động (s)</span></li></ul></div>
${ktn([1])}
<h3><i>4</i>Phương trình chuyển động thẳng đều</h3>${tag('1·2')}
<div class="fx"><div class="ten">Phương trình chuyển động thẳng đều</div>
<div class="fxl">${m('x=x_0+vt\\qquad v=\\dfrac{x-x_0}{t}')}</div>
<ul class="dn"><li><span class="ky">${m('x')}</span><span>toạ độ của vật lúc ${m('t')} (m)</span></li><li><span class="ky">${m('x_0')}</span><span>toạ độ lúc ${m('t_0=0')} (m)</span></li><li><span class="ky">${m('v')}</span><span>vận tốc, không đổi (m/s)</span></li></ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>${m('v>0')}: đi theo chiều dương; ${m('v<0')}: đi ngược chiều dương. Gốc toạ độ ở chỗ xuất phát (${m('x_0=0')}) thì ${m('x=d=vt')}.</li>
</ul></div>
<div class="vd"><b>Ví dụ:</b> xe đồ chơi xuất phát cách vạch mốc ${u(2, 'm')}, chạy ra xa vạch mốc với ${u('1{,}5', 'm/s')}: ${m('x=2+1{,}5t')} (m). Lúc ${u(4, 's')}: ${m('x=2+1{,}5\\cdot4=8\\ \\mathrm m')}. Chạy về vạch mốc cùng tốc độ thì ${m('v=-1{,}5\\ \\mathrm{m/s}')}.</div>
${foot(1)}</section>

<!-- TRANG 2: vẽ đồ thị từ bảng, thí nghiệm bọt khí, độ dốc là vận tốc -->
<section class="page">
${head('VẼ ĐỒ THỊ · ĐỘ DỐC LÀ VẬN TỐC')}
<h3><i>1</i>Vẽ đồ thị từ bảng số liệu</h3>${tag('2·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Trục ngang: ${m('t')}; trục đứng: ${m('d')}, tính từ một gốc ${m('O')} chung (tức vị trí vật). Ghi đơn vị ở đầu mỗi trục.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Thẳng đều, xuất phát ở ${m('O')}: ${m('d=vt')} có dạng ${m('y=ax')}, nên đồ thị là <b>đường thẳng</b>, hệ số góc là ${m('v')}.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Điểm đo lệch nhẹ do sai số: kẻ <b>một đường thẳng đi gần mọi điểm</b>, không nối gấp khúc.</li>
</ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 62mm"><div><ul style="margin-top:0">
<li><b>Thí nghiệm bọt khí:</b> ống thuỷ tinh đầy nước còn một bọt khí, dán vạch 0, 10, …, ${u(50, 'cm')}; đặt ống nghiêng, bấm đồng hồ khi bọt khí qua vạch 0, đọc thời điểm qua từng vạch.</li>
</ul>
<table class="gon"><tr><th>${m('d')} (cm)</th><th>10</th><th>20</th><th>30</th><th>40</th><th>50</th></tr>
<tr><td>${m('t')} (s)</td><td>2,1</td><td>3,9</td><td>6,1</td><td>7,9</td><td>10,0</td></tr></table>
<ul>
<li><b>Rút ra:</b> các điểm ${m('(t;\\,d)')} gần một đường thẳng: bọt khí chuyển động thẳng đều. Độ dốc giữa hai điểm xa nhau trên đường: ${m('\\dfrac{30\\ \\mathrm{cm}}{6\\ \\mathrm s}=5\\ \\mathrm{cm/s}')}.</li>
</ul></div>${H.luoiBotKhi()}</div>
<h3><i>2</i>Độ dốc là vận tốc</h3>${tag('2·2')}
<div class="fx"><div class="ten">Vận tốc là độ dốc của đồ thị</div>
<div class="fxl">${m('v=\\dfrac{\\Delta d}{\\Delta t}=\\dfrac{d_2-d_1}{t_2-t_1}')}</div>
<ul class="dn"><li><span class="ky">${m('d_1,\\ d_2')}</span><span>giá trị ${m('d')} đọc trên trục đứng tại hai điểm đã chọn (m)</span></li><li><span class="ky">${m('t_1,\\ t_2')}</span><span>thời điểm tương ứng (s)</span></li></ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 60mm"><div><ul style="margin-top:0">
<li>Lấy hai điểm <b>xa nhau</b> trên cùng một đoạn thẳng, đọc số trên trục, giữ đơn vị.</li>
<li>Đi lên: ${m('v>0')} · nằm ngang: ${m('v=0')} · đi xuống: ${m('v<0')}.</li>
<li>Nhanh hay chậm: so <b>độ lớn</b> độ dốc, bỏ dấu.</li>
<li>Đồ thị cong (ngoài SGK): vật chạy nhanh dần hoặc chậm dần; vận tốc tức thời là độ dốc tiếp tuyến.</li>
</ul></div>${H.bonXe()}</div>
${ktn([2])}
${foot(2)}</section>

<!-- TRANG 3: đọc đồ thị, thí nghiệm đi bộ, bẫy, bài toán mẫu -->
<section class="page">
${head('ĐỌC ĐỒ THỊ · BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Đọc đồ thị: kể lại chuyển động</h3>${tag('3·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Chia đồ thị theo các điểm gãy. Mỗi đoạn: dấu độ dốc cho chiều đi; độ lớn cho nhanh/chậm; nằm ngang là dừng.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Đồ thị đang đi lên chuyển sang đi xuống: vật <b>đổi chiều</b>.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Thí nghiệm đi bộ:</b> trải thước dây ${u(10, 'm')} dọc hành lang. Một người đi chậm ra xa vạch 0 tới vạch ${u(5, 'm')}, đứng lại ${u(3, 's')}, rồi bước nhanh về vạch 0; ghi vị trí mỗi giây.</li>
<li><b>Thấy:</b> ba đoạn: xiên lên thoải, nằm ngang, xiên xuống dốc hơn. Mỗi kiểu đi cho một dạng đường riêng.</li>
</ul></div>
${ktn([3])}
<h3><i>2</i>Ba cái bẫy hay sập</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Đồ thị là con đường.”</b> Đồ thị xiên lên không có nghĩa là vật leo dốc: trục đứng là vị trí của vật tính từ gốc, không phải độ cao. Xe chạy trên sân phẳng vẫn có đồ thị xiên lên.</span></div>
<div class="trap"><span><b>“Đường nằm cao hơn là xe nhanh hơn.”</b> Độ cao của điểm cho biết vật ở đâu; độ nghiêng mới cho biết nhanh cỡ nào. Hai đường cắt nhau: hai vật gặp nhau (cùng vị trí, không cùng vận tốc). Hai đường song song mới là hai vật cùng vận tốc.</span></div>
<div class="trap"><span><b>“Đọc quãng đường ở điểm cuối.”</b> Điểm cuối trừ điểm đầu cho ${m('d')} (vật xuất phát ở gốc thì đọc ngay ở điểm cuối); có quay đầu thì ${m('s')} phải cộng độ lớn từng đoạn.</span></div></div>
${ktn([4, 5, 6])}
<h3><i>3</i>Bài toán mẫu: xe đồ chơi đi, dừng, về</h3>${tag('3·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div>
<p style="margin-top:0">Xe đồ chơi chạy trên đường thẳng ở sân trường, chiều dương từ vạch mốc ra cọc cờ; đồ thị ${m('d')}–${m('t')} ở hình bên. a) Mô tả chuyển động từng đoạn ${m('OA')}, ${m('AB')}, ${m('BC')}. b) Tính vận tốc mỗi đoạn. c) Tính ${m('s')}, ${m('d')}, tốc độ trung bình, vận tốc trung bình trong ${u(10, 's')}.</p>
</div>${H.xeDoChoi()}</div>
<div class="tt-ly"><ul style="margin-top:0">
<li>a) ${m('OA')}: đi đều ra phía cọc cờ · ${m('AB')}: đứng yên ${u(2, 's')} ở chỗ cách vạch mốc ${u(8, 'm')} · ${m('BC')}: đi đều ngược lại, về đúng vạch mốc.</li>
<li>b) ${m('v_{OA}=\\dfrac{8-0}{4}=2\\ \\mathrm{m/s}')}; ${m('v_{AB}=0')}; ${m('v_{BC}=\\dfrac{0-8}{10-6}=-2\\ \\mathrm{m/s}')}.</li>
<li>c) ${m('s=8+0+8=16\\ \\mathrm m')}; ${m('d=0')}. Tốc độ trung bình ${m('16:10=1{,}6\\ \\mathrm{m/s}')}; vận tốc trung bình bằng 0 vì xe về đúng chỗ cũ.</li>
<li>Xe ở đâu lúc ${u(8, 's')}? Đoạn ${m('BC')} bắt đầu lúc ${m('t_0=6\\ \\mathrm s')}: ${m('d=8+(-2)(t-6)')}, nên ${m('d=8-4=4\\ \\mathrm m')}. Quên ${m('t_0')} sẽ ra ${m('-8\\ \\mathrm m')}, vô lí.</li>
</ul></div>
${ktn([7])}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Đời sống:</b> biểu đồ chạy tàu vẽ vị trí từng đoàn tàu theo thời gian; hai đường cắt nhau là hai tàu gặp nhau, phải bố trí tránh ở ga.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Đồ thị độ cao – thời gian của thang máy chung cư: độ dốc là vận tốc của thang (âm khi đi xuống); đoạn nằm ngang là lúc thang dừng mở cửa.</li>
</ul></div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Chuyển động thẳng đều là gì? Khi nào độ lớn độ dịch chuyển bằng quãng đường?', 4)}
${cot('<b>2.</b> Viết phương trình chuyển động thẳng đều, nêu nghĩa từng kí hiệu.', 3)}
${cot('<b>3.</b> Đồ thị d–t của chuyển động thẳng đều có dạng gì? Vì sao?', 3)}
${cot('<b>4.</b> Tính vận tốc từ đồ thị thế nào?', 3)}
${cot('<b>5.</b> Nhìn đồ thị, làm sao biết vật dừng, nhanh, chậm, đổi chiều?', 4)}
${cot('<b>6.</b> Hai đường cắt nhau nghĩa là gì? Quãng đường đọc ở đâu?', 3)}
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
    ['★', `Một xe máy chạy trên đoạn đường thẳng có đồ thị d–t là đường thẳng qua ${m('(0;\\,0)')} và ${m('(8\\ \\mathrm s;\\ 96\\ \\mathrm m)')}. Tính vận tốc của xe.`, 1],
    ['★★', `Xe ${so(1)} có ${m('x=4t')}, xe ${so(4)} có ${m('x=14-3t')} (${m('x')} tính bằng m, ${m('t')} tính bằng s), chính là hai đường ở hình bốn xe (mục Độ dốc là vận tốc). Tính thời điểm và vị trí hai xe gặp nhau, rồi so với hình.`, 3],
  ])}
<div class="fig-side" style="grid-template-columns:1fr 62mm"><div>${thuThach([
    ['★★★', `Một xe đồ chơi chạy ra ${u(120, 'cm')} trong ${u(4, 's')}, dừng ${u(2, 's')}, rồi chạy về ${u(60, 'cm')} trong ${u(3, 's')}. Vẽ đồ thị d–t vào hệ trục bên; tính tốc độ trung bình và vận tốc trung bình trong ${u(9, 's')}.`, 4],
  ])}</div>${H.luoiTT()}</div>
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-dt-dctg-01-20261127.mp4', 'Bọt khí trong ống nước', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-dt-dctg-02-20261127.mp4', 'Đi bộ vẽ đồ thị d–t', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu (dòng = bài giải mẫu cần + 1, không nhận dòng lấp đáy) -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Đọc đồ thị: mô tả, vị trí, quãng đường, độ dịch chuyển ★</h3>${tag('7·1')}
${vdg('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 52mm"><div>Một xe đồ chơi điều khiển từ xa chạy trên đường thẳng; chiều dương là chiều xe chạy lúc đầu, gốc toạ độ ở điểm xuất phát. Đồ thị độ dịch chuyển – thời gian của xe vẽ ở hình bên.</div>${sm(H.d1(), 52)}</div>`
  + p2([`Từ ${u(2, 's')} đến ${u(4, 's')}, xe đứng yên.`,
        `Lúc ${u(8, 's')}, xe đi qua điểm xuất phát.`,
        `Quãng đường xe đi được trong ${u(10, 's')} là ${u(1, 'm')}.`,
        `Độ dịch chuyển của xe sau ${u(10, 's')} là ${u(-1, 'm')}.`]), 5)}
${tl('Phần I', `<div class="fig-side" style="grid-template-columns:1fr 52mm"><div>Đồ thị độ dịch chuyển – thời gian của một xe đồ chơi chạy trên đường thẳng vẽ ở hình bên. Quãng đường xe đi được trong ${u(10, 's')} là</div>${sm(H.tt1a(), 52)}</div>`
  + p1([u(2, 'm'), u(6, 'm'), u(14, 'm'), u(8, 'm')]), chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>2</i>Dạng 2 · Độ dốc: vận tốc từng đoạn, tốc độ và vận tốc trung bình ★★</h3>${tag('8·1')}
${vdg('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 52mm"><div>Một người đi bộ trên đường thẳng; chiều dương là chiều ra xa cột mốc ${m('O')}, độ dịch chuyển tính từ ${m('O')}, gốc thời gian lúc bắt đầu đi. Đồ thị độ dịch chuyển – thời gian vẽ ở hình bên.</div>${sm(H.d2(), 52)}</div>`
  + p2([`Trong ${u(10, 's')} đầu, vận tốc của người đó là ${u(2, 'm/s')}.`,
        `Từ ${u(20, 's')} đến ${u(50, 's')}, vận tốc của người đó là ${u('0{,}5', 'm/s')}.`,
        `Người đó cách ${m('O')} ${u(10, 'm')} vào hai thời điểm ${u(5, 's')} và ${u(40, 's')}.`,
        `Tốc độ trung bình trong cả ${u(50, 's')} là ${u('0{,}1', 'm/s')}.`]), 6)}
${tl('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 52mm"><div>Một người chạy trên đường thẳng có đồ thị độ dịch chuyển – thời gian như hình bên. Tốc độ trung bình của người đó trong cả ${u(25, 's')} bằng bao nhiêu m/s?</div>${sm(H.tt2a(), 52)}</div>`, lines(2) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Hai đồ thị thẳng: phương trình và chỗ gặp nhau ★★</h3>${tag('9·1')}
${vdg('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 52mm"><div>Hai ô tô chạy trên đường thẳng nối hai bến ${m('A')} và ${m('B')}; xe I xuất phát từ ${m('A')}, xe II xuất phát từ ${m('B')}. Gốc toạ độ tại ${m('A')}, chiều dương từ ${m('A')} đến ${m('B')}, gốc thời gian lúc hai xe cùng xuất phát. Đồ thị toạ độ – thời gian ở hình bên.</div>${sm(H.d3(), 52)}</div>`
  + p2([`Xe I có vận tốc ${u(40, 'km/h')}.`,
        `Xe II có vận tốc ${u(60, 'km/h')}.`,
        `Phương trình chuyển động của xe II là ${m('x=150-60t')} (km).`,
        `Hai xe gặp nhau tại nơi cách ${m('A')} là ${u(90, 'km')}.`]), 6)}
${tl('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 52mm"><div>Hai xe chạy ngược chiều trên đường thẳng ${m('AB')}: xe I từ ${m('A')}, xe II từ ${m('B')}, cùng xuất phát lúc ${m('t=0')}. Gốc toạ độ tại ${m('A')}, chiều dương từ ${m('A')} đến ${m('B')}; đồ thị toạ độ – thời gian ở hình bên. Hai xe gặp nhau tại nơi cách ${m('A')} bao nhiêu km?</div>${sm(H.tt3a(), 52)}</div>`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Xuất phát lệch giờ: phương trình và chỗ gặp ★★★</h3>${tag('9·2')}
${vdg('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 52mm"><div>Hai người đi bộ ở hai đầu đoạn đường thẳng ${m('AB')} dài ${u(10, 'km')}, đi ngược chiều để gặp nhau. Người ở ${m('A')} xuất phát trước người ở ${m('B')} ${u('0{,}5', 'h')}; sau khi người ở ${m('B')} đi được ${u(1, 'h')} thì hai người gặp nhau. Hai người đi nhanh như nhau. Gốc toạ độ tại ${m('A')}, chiều dương từ ${m('A')} đến ${m('B')}, gốc thời gian lúc người ở ${m('A')} xuất phát.</div>${sm(H.d4('Hệ trục để vẽ đồ thị hai người.'), 52)}</div>`
  + p2([`Vận tốc của mỗi người có độ lớn ${u(4, 'km/h')}.`,
        `Phương trình chuyển động của người ở ${m('B')} là ${m('x=10-4t')} (km).`,
        `Hai người gặp nhau lúc ${u('1{,}5', 'h')} kể từ khi người ở ${m('A')} xuất phát.`,
        `Chỗ gặp nhau cách ${m('A')} là ${u(4, 'km')}.`]), 6)}
${tl('Phần III', `Lúc 7 h 00, một xe máy rời bến ${m('A')} chạy thẳng đều với ${u(40, 'km/h')}. Lúc 8 h 00, một ô tô rời ${m('A')} đuổi theo cùng chiều, chạy thẳng đều với ${u(60, 'km/h')}. Chỗ ô tô đuổi kịp xe máy cách ${m('A')} bao nhiêu km?`, lines(3) + p3())}
<h3><i>5</i>Bài tổng hợp: một vật đi, dừng, về</h3>${tag('9·3')}
${tl('Phần II · gộp dạng 1, 2', `<div class="fig-side" style="grid-template-columns:1fr 52mm"><div>Một vật chuyển động trên đường thẳng có đồ thị độ dịch chuyển – thời gian như hình bên (${m('d')} tính từ gốc ${m('O')}, tính bằng m; ${m('t')} tính bằng s).</div>${sm(H.tt1b(), 52)}</div>`
  + p2(['Trong 2 s đầu, vật đứng yên.',
        `Từ ${u(2, 's')} đến ${u(6, 's')}, vận tốc của vật là ${u(2, 'm/s')}.`,
        `Từ ${u(8, 's')} đến ${u(12, 's')}, vận tốc của vật là ${u('1{,}5', 'm/s')}.`,
        `Độ dịch chuyển của vật trong ${u(12, 's')} là ${u(4, 'm')}.`]), lines(3))}
<h3><i>6</i>Bài tổng hợp: hai xe lệch giờ ngược chiều</h3>${tag('9·4')}
${tl('Phần III · gộp dạng 3, 4', `Hai bến ${m('A')} và ${m('B')} cách nhau ${u(170, 'km')} trên một đường thẳng. Lúc 6 h 00, xe I rời ${m('A')} chạy về phía ${m('B')} với ${u(50, 'km/h')}. Lúc 7 h 00, xe II rời ${m('B')} chạy về phía ${m('A')} với ${u(70, 'km/h')}. Hai xe chạy thẳng đều. Chỗ hai xe gặp nhau cách ${m('A')} bao nhiêu km?`, lines(3) + p3())}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: C &nbsp;|&nbsp; D2: 1,2 &nbsp;|&nbsp; D3: 72 &nbsp;|&nbsp; D4: 120 &nbsp;|&nbsp; Tổng hợp 1: a) Đúng · b) Đúng · c) Sai · d) Sai &nbsp;|&nbsp; Tổng hợp 2: 100</div>
${foot(9)}</section>`;
};
