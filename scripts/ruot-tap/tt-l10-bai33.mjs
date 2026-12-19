// Bố cục TÓM TẮT ruột tập VL10 · Bài 33 Biến dạng của vật rắn (lesson 78) — theo mẫu bài 17 VL12 (bai14-tomtat.mjs), brief BRIEF-tom-tat.md (18/12/2026).
// Nguồn: content/lesson-samples/l10-bien-dang-vat-ran/theory.src.html (mục, số liệu, tl-quiz 1–7, bẫy, Trả bài, PhET hookes-law, thử thách)
// + scripts/data/bai-tap-mau/78.json (5 dạng). Đáp số phần tự làm, tổng hợp, thử thách tính bằng Python 18/12/2026. g in sẵn ở mọi đề có trọng lượng.
// Dựng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai33.mjs → out/ruot-tap-vl10-bai33-tomtat.pdf
import { hinhL10b33 as H, hinhTT as HT } from './hinh-l10-bai33.mjs';

export const traTT = 'biến dạng 1·1 · bút bi 1·2 · lực đàn hồi 1·3 · định luật Hooke 2·1 · đo k 2·2 · bẫy 3·1 · bài toán mẫu 3·2 · dạng 1–2 → 7·1–7·2 · dạng 3–4 → 8·1–8·2 · dạng 5 → 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag, btvn, sub, off } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, lines, wl } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s) => nw(m(s));
  const g10 = u('g=10\\ \\mathrm{m/s^2}');
  const Fdh = m('F_{\\text{đh}}'), dl = m('|\\Delta l|'), l0 = m('l_0');
  const P = (n) => n + off;
  // Kiểm tra nhanh: chép tl-quiz 1–7 của theory.src.html (giữ thứ tự; "em ngồi" → "người ngồi" cho giọng trung tính); không in đáp án
  const ktn = ktnTu({
    1: { de: 'Trường hợp nào vật chịu biến dạng nén?', ops: ['Dây cáp treo buồng thang máy.', 'Dây chun buộc tóc đang bị kéo căng.', 'Chân ghế khi có người ngồi lên.', 'Dây đàn guitar đã lên dây.'], doc: true },
    2: { de: 'Lò xo nằm ngang, đầu trái gắn tường, đầu phải gắn một xe nhỏ. Tay kéo xe sang phải cho lò xo dãn rồi giữ yên. Lực đàn hồi của lò xo lên xe hướng', ops: ['sang phải, cùng chiều tay kéo.', 'sang trái, về phía tường.', 'thẳng đứng hướng lên.', 'không có, vì xe đứng yên.'], doc: true },
    3: { de: `Kéo móc một lực kế bằng lực ${u('3\\ \\mathrm{N}')} thì lò xo bên trong dãn ${u('6\\ \\mathrm{cm}')}. Độ cứng của lò xo là`, ops: [u('0{,}5\\ \\mathrm{N/m}'), u('18\\ \\mathrm{N/m}'), u('2\\ \\mathrm{N/m}'), u('50\\ \\mathrm{N/m}')] },
    4: { de: `Lò xo dài tự nhiên ${u('30\\ \\mathrm{cm}')}, độ cứng ${u('100\\ \\mathrm{N/m}')}. Ép hai đầu cho lò xo còn dài ${u('26\\ \\mathrm{cm}')}. Độ lớn lực đàn hồi là`, ops: [u('4\\ \\mathrm{N}'), u('26\\ \\mathrm{N}'), u('400\\ \\mathrm{N}'), u('30\\ \\mathrm{N}')] },
    5: { de: `Treo vật ${u('2\\ \\mathrm{N}')}, một lò xo dãn ${u('4\\ \\mathrm{cm}')}. Đổi sang vật ${u('3\\ \\mathrm{N}')} (vẫn trong giới hạn đàn hồi). Nhận định đúng là`, ops: [`${m('k')} tăng 1,5 lần, lò xo vẫn dãn ${u('4\\ \\mathrm{cm}')}.`, `${m('k')} giảm, vì lò xo đã bị kéo dãn từ trước.`, `${m('k')} không đổi, lò xo dãn thêm ${u('3\\ \\mathrm{cm}')} nữa.`, `${m('k')} không đổi, lò xo dãn tổng cộng ${u('6\\ \\mathrm{cm}')}.`], doc: true },
    6: { de: `Một lò xo có ${u('k=100\\ \\mathrm{N/m}')}, chỉ còn đàn hồi khi lực kéo không quá ${u('5\\ \\mathrm{N}')}. Bạn Bình treo vật ${u('8\\ \\mathrm{N}')} rồi tính độ dãn ${u('8/100=0{,}08\\ \\mathrm{m}')}. Nhận xét đúng là`, ops: [`Đúng, ${u('F=k|\\Delta l|')} dùng được với mọi lực kéo.`, `Sai, vì ${u('8\\ \\mathrm{N}')} vượt giới hạn đàn hồi.`, `Sai, phải tính ${u('100/8=12{,}5')}.`, 'Đúng, miễn là lò xo được treo thẳng đứng.'], doc: true },
    7: { de: `Lò xo ${u('k=80\\ \\mathrm{N/m}')}, dài tự nhiên ${u('20\\ \\mathrm{cm}')}, treo thẳng đứng. Móc vật ${u('400\\ \\mathrm{g}')}, ${g10}. Khi vật đứng yên, lò xo dài`, ops: [u('25\\ \\mathrm{cm}'), u('5\\ \\mathrm{cm}'), u('15\\ \\mathrm{cm}'), u('20{,}05\\ \\mathrm{cm}')] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, biến dạng, thí nghiệm bút bi, lực đàn hồi -->
<section class="page">
${head('BÀI 33 · BIẾN DẠNG CỦA VẬT RẮN', sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Phân biệt biến dạng <b>kéo, nén</b>; biến dạng <b>đàn hồi, dẻo</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Nêu điểm đặt, phương, chiều của <b>lực đàn hồi</b> của lò xo</div>
<div style="margin:.3mm 0"><span class="ck"></span>Dùng <b>định luật Hooke</b> đúng điều kiện: tính độ cứng, độ biến dạng, chiều dài lò xo</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Lò xo của cân treo ở chợ dài ${u('20\\ \\mathrm{cm}')}; treo 1 túi ${u('200\\ \\mathrm{g}')} thì dài ${u('22\\ \\mathrm{cm}')}. Treo 2 túi như thế, lò xo dài bao nhiêu?</p>
<div class="opt"><span class="b">A</span><span>${u('44\\ \\mathrm{cm}')}, vì treo gấp đôi</span></div>
<div class="opt"><span class="b">B</span><span>${u('24\\ \\mathrm{cm}')}, vì phần dài thêm gấp đôi</span></div>
<div class="opt"><span class="b">C</span><span>${u('22\\ \\mathrm{cm}')}, lò xo đã dãn hết cỡ</span></div>
<div class="opt"><span class="b">D</span><span>${u('40\\ \\mathrm{cm}')}, gấp đôi chiều dài ban đầu</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>${H.canTreo()}
</div>
<h3><i>3</i>Biến dạng kéo, nén · đàn hồi, dẻo</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Ngoại lực làm vật rắn đổi hình dạng, kích thước: vật bị <b>biến dạng</b> (lực càng lớn, biến dạng càng nhiều).</li>
<li><b>Biến dạng kéo:</b> cặp lực ngược chiều, vuông góc bề mặt, hướng <b>ra ngoài</b> vật; vật dài ra.</li>
<li><b>Biến dạng nén:</b> cặp lực ngược chiều, vuông góc bề mặt, hướng <b>vào trong</b> vật; vật ngắn lại.</li>
<li><b>Biến dạng đàn hồi:</b> thôi lực, vật lấy lại hình dạng, kích thước ban đầu (dây chun).</li>
<li><b>Biến dạng dẻo:</b> thôi lực, vật không trở lại như cũ (đất nặn).</li>
</ul></div>${H.keoNen('Nét đứt: đầu thanh lúc chưa có lực. (a) bị kéo, dài ra; (b) bị nén, ngắn lại.')}</div>
<div class="chot"><div class="nhan">Giới hạn đàn hồi</div>Mức lực lớn nhất mà vật còn đàn hồi; vượt quá thì biến dạng thành dẻo.</div>
<h3><i>4</i>Thí nghiệm: chiếc lò xo bút bi</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 36mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> kéo lò xo bút bi (dài ${u('4{,}0\\ \\mathrm{cm}')}) bằng lực kế rồi thả, đo lại chiều dài.</li>
<li><b>Thấy:</b> kéo ${u('1\\ \\mathrm{N}')}, ${u('3\\ \\mathrm{N}')} rồi thả: về đúng ${u('4{,}0\\ \\mathrm{cm}')}; kéo ${u('6\\ \\mathrm{N}')} rồi thả: còn dài ${u('6{,}5\\ \\mathrm{cm}')}.</li>
<li><b>Rút ra:</b> lực nhỏ: đàn hồi; lực lớn: dẻo. Giới hạn đàn hồi ở giữa ${u('3\\ \\mathrm{N}')} và ${u('6\\ \\mathrm{N}')}.</li>
</ul></div>${H.butBi('Trên: trước khi kéo. Dưới: kéo mạnh rồi thả.')}</div>
${ktn([1])}
<h3><i>5</i>Lực đàn hồi của lò xo</h3>${tag('1·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Xuất hiện khi lò xo biến dạng, có xu hướng đưa lò xo về chiều dài cũ.</li>
<li><b>Điểm đặt:</b> lên vật gắn hoặc tì vào mỗi đầu lò xo.</li>
<li><b>Phương:</b> trùng trục lò xo.</li>
<li><b>Chiều:</b> ngược chiều biến dạng. Lò xo <b>dãn</b> thì kéo vật về phía lò xo; lò xo <b>nén</b> thì đẩy vật ra xa lò xo.</li>
<li>Ví dụ: ngồi lên yên xe đạp, lò xo bị nén, đẩy ngược lên người.</li>
</ul></div>${HT.lucDH()}</div>
${ktn([2])}
<div class="tt-ly"><ul>
<li><b>Ứng dụng:</b> lực kế, cân treo; giảm xóc xe máy, yên xe đạp, nệm lò xo; bút bi bấm.</li>
</ul></div>
${foot(1)}</section>

<!-- TRANG 2: định luật Hooke, thí nghiệm đo k -->
<section class="page">
${head('ĐỊNH LUẬT HOOKE')}
<h3><i>1</i>Định luật Hooke</h3>${tag('2·1')}
<div class="tt-ly">
<p>Trong giới hạn đàn hồi, độ lớn lực đàn hồi của lò xo tỉ lệ thuận với độ biến dạng.</p>
<div class="kc"><div class="fx"><div class="ten">Định luật Hooke · chỉ đúng trong giới hạn đàn hồi</div>
<div class="fxl">${m('F_{\\text{đh}}=k\\,|\\Delta l|\\qquad |\\Delta l|=|l-l_0|')}</div>
<ul class="dn"><li><span class="ky">${Fdh}</span><span>độ lớn lực đàn hồi (N)</span></li><li><span class="ky">${m('k')}</span><span>độ cứng (N/m), riêng của từng lò xo</span></li><li><span class="ky">${dl}</span><span>độ biến dạng: phần dài thêm hoặc ngắn đi (m)</span></li><li><span class="ky">${m('l')}, ${l0}</span><span>chiều dài lúc biến dạng, chiều dài tự nhiên (m)</span></li></ul></div></div>
<ul><li>${m('k')} do vật liệu, độ dày dây, kích thước lò xo quyết định.</li></ul>
<div class="vd"><b>Ví dụ (cân treo ở chợ):</b> túi ${u('200\\ \\mathrm{g}')} treo yên nên ${u('F_{\\text{đh}}=P=mg=2\\ \\mathrm{N}')} (${g10}); lò xo dãn ${u('0{,}02\\ \\mathrm{m}')}, nên ${u('k=\\dfrac{2}{0{,}02}=100\\ \\mathrm{N/m}')}.</div>
<ul><li>Vật treo đứng yên: lực đàn hồi cân bằng trọng lực, ${u('F_{\\text{đh}}=mg')}.</li></ul>
</div>
${ktn([3])}
<h3><i>2</i>Thí nghiệm đo độ cứng ${m('k')}</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> treo lò xo cạnh thước mm, ${u('l_0=10{,}0\\ \\mathrm{cm}')}. Lần lượt móc 1, 2, 3, 4, 5 quả nặng ${u('50\\ \\mathrm{g}')}; đọc chiều dài ${m('l')} mỗi lần. Vật đứng yên nên ${u('F=mg')} (lấy ${u('g=9{,}8\\ \\mathrm{m/s^2}')}; số liệu minh hoạ).</li>
</ul>
<table class="gon"><tr><th>${m('F')} (N)</th><td>0,49</td><td>0,98</td><td>1,47</td><td>1,96</td><td>2,45</td></tr><tr><th>${m('l')} (cm)</th><td>11,9</td><td>13,9</td><td>15,9</td><td>17,9</td><td>19,8</td></tr><tr><th>${m('\\Delta l')} (cm)</th><td>1,9</td><td>3,9</td><td>5,9</td><td>7,9</td><td>9,8</td></tr><tr><th>${m('F/|\\Delta l|')} (N/m)</th><td>25,8</td><td>25,1</td><td>24,9</td><td>24,8</td><td>25,0</td></tr></table>
<ul><li><b>Rút ra:</b> tỉ số ${m('F/|\\Delta l|')} gần như không đổi, khoảng ${u('25\\ \\mathrm{N/m}')}: đó là độ cứng ${m('k')}. Hàng đầu lệch nhiều nhất vì ${m('\\Delta l')} nhỏ, sai số đọc thước ${u('0{,}1\\ \\mathrm{cm}')} chiếm phần lớn hơn.</li>
<li>Đồ thị ${m('F')} theo ${m('\\Delta l')} là đường thẳng qua gốc toạ độ.</li></ul>
</div>${HT.doThi()}</div>
<h3><i>3</i>Thí nghiệm: hai lò xo, cùng một quả nặng</h3>${tag('2·3')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Làm:</b> treo cùng một quả nặng ${u('100\\ \\mathrm{g}')} lần lượt vào lò xo dây to và lò xo dây mảnh.</li>
<li><b>Thấy:</b> lò xo dây mảnh dãn nhiều hơn.</li>
<li><b>Rút ra:</b> cùng lực, lò xo dãn nhiều hơn có ${m('k')} nhỏ hơn. ${m('k')} là đặc trưng riêng của từng lò xo; muốn đổi ${m('k')} phải đổi lò xo, không phải đổi lực.</li>
</ul></div>
${foot(2)}</section>

<!-- TRANG 3: ba cái bẫy, bài toán mẫu (mục V web) + kiểm tra nhanh 4–7 -->
<section class="page">
${head('BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="kc"><div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>Lấy chiều dài ${m('l')} thay cho độ biến dạng ${m('\\Delta l')}.</b> Lực đàn hồi tỉ lệ với phần dài thêm hoặc ngắn đi, không tỉ lệ với cả chiều dài: lò xo ${u('l_0=10\\ \\mathrm{cm}')} bị kéo thành ${u('13\\ \\mathrm{cm}')} thì ${u('|\\Delta l|=3\\ \\mathrm{cm}')}. Vạch chia trên cân treo cách đều vì ${m('\\Delta l')} tỉ lệ khối lượng.</span></div>
<div class="trap"><span><b>“Kéo mạnh hơn thì ${m('k')} lớn hơn”.</b> Sai: ${m('F')} tăng thì ${m('\\Delta l')} tăng đúng tỉ lệ, thương ${m('F/|\\Delta l|')} giữ nguyên. ${m('k')} thuộc về lò xo; muốn đổi ${m('k')} phải đổi lò xo.</span></div>
<div class="trap"><span><b>Dùng định luật Hooke cho mọi lực.</b> Sai: chỉ đúng trong giới hạn đàn hồi. Quá giới hạn, đồ thị ${m('F')} theo ${m('\\Delta l')} cong đi (sau điểm A), thôi lực lò xo không về chiều dài cũ.</span></div></div></div>
<div class="chot"><div class="nhan">Đổi đơn vị trước khi thay số</div>${m('\\Delta l')} và ${m('l')} đổi ra mét; khối lượng đổi ra kilôgam rồi mới tính ${u('P=mg')}.</div>
${ktn([4, 5, 6])}
<h3><i>2</i>Bài toán mẫu: lò xo treo vật</h3>${tag('3·2')}
<div class="tt-ly">
<p style="margin-top:0">Lò xo nhẹ treo thẳng đứng, chiều dài tự nhiên ${u('25\\ \\mathrm{cm}')}. Treo vật ${u('200\\ \\mathrm{g}')}, khi vật đứng yên lò xo dài ${u('29\\ \\mathrm{cm}')}; ${g10}, lò xo luôn trong giới hạn đàn hồi. a) Tính độ cứng. b) Treo thêm vật ${u('300\\ \\mathrm{g}')} nữa thì lò xo dài bao nhiêu? c) Muốn lò xo dài ${u('32\\ \\mathrm{cm}')} phải treo tổng cộng bao nhiêu gam?</p>
<p><b>Đáp số:</b> a) ${m('k=mg/|\\Delta l|=2/0{,}04=50\\ \\mathrm{N/m}')}. b) Tổng ${u('500\\ \\mathrm{g}')}: ${m('|\\Delta l|=5/50=0{,}10\\ \\mathrm m')} ⇒ ${u('l=35\\ \\mathrm{cm}')}.</p>
<p>c) ${m('|\\Delta l|=7\\ \\mathrm{cm}')}: ${m('F=50\\cdot0{,}07=3{,}5\\ \\mathrm N')} ⇒ tổng ${u('350\\ \\mathrm{g}')}.</p>
</div>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Biến dạng kéo và nén khác nhau ở chiều cặp lực thế nào?', 4)}
${cot('<b>2.</b> Biến dạng đàn hồi, biến dạng dẻo, giới hạn đàn hồi là gì?', 5)}
${cot('<b>3.</b> Lực đàn hồi của lò xo: điểm đặt, phương, chiều?', 5)}
${cot('<b>4.</b> Phát biểu định luật Hooke: công thức, đơn vị, đúng khi nào?', 5)}
${cot(`<b>5.</b> ${m('k')} phụ thuộc vào gì? Kéo mạnh hơn thì ${m('k')} có đổi không?`, 4)}
${cot(`<b>6.</b> Lực đàn hồi tỉ lệ với ${m('l')} hay ${m('\\Delta l')}? Cho một ví dụ.`, 4)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, PhET -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>${thuThach([
    ['★', `Lò xo ${u('k=200\\ \\mathrm{N/m}')} bị kéo dãn ${u('3\\ \\mathrm{cm}')}. Lực đàn hồi: <span class="fill" style="min-width:14mm"></span> N`, 1],
    ['★★', `Lò xo ${u('k=100\\ \\mathrm{N/m}')} được cắt đôi thành hai nửa giống nhau. Treo vật ${u('1\\ \\mathrm{N}')} vào một nửa thì nửa đó dãn bao nhiêu? Độ cứng của một nửa là bao nhiêu?`, 4],
    ['★★★', `Treo vật ${u('200\\ \\mathrm{g}')} vào lò xo ${u('k=50\\ \\mathrm{N/m}')} trong thang máy đang đi lên nhanh dần với gia tốc ${u('2\\ \\mathrm{m/s^2}')}, ${g10}. Lò xo dãn bao nhiêu? So với lúc thang máy đứng yên?`, 5],
  ])}</div>${H.thangMay()}</div>
<h3><i>3</i>Mô phỏng PhET</h3>
${phet([['hookes-law', 'Định luật Hooke (màn hình Phần giới thiệu)', wl('Dự đoán: lực gấp đôi thì độ dãn', 1) + wl('Thấy:', 1) + wl('Đổi hệ số đàn hồi, cùng lực:', 1)]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Biến dạng kéo, nén, đàn hồi, dẻo ★</h3>${tag('7·1')}
${vd('Phần II', `Một lò xo dài tự nhiên ${u('20\\ \\mathrm{cm}')}, một đầu gắn vào tường. Kéo đầu còn lại ra xa tường bằng lực ${m('F')} tăng dần qua năm lần thử; mỗi lần đọc chiều dài ${m('l')} khi có lực, rồi thôi lực và đọc chiều dài ${m("l'")}.
<table class="gon" style="margin:.8mm 0"><tr><th>${m('F')} (N)</th><td>2</td><td>4</td><td>6</td><td>8</td><td>10</td></tr><tr><th>${m('l')} (cm), khi có lực</th><td>22</td><td>24</td><td>26</td><td>28</td><td>33</td></tr><tr><th>${m("l'")} (cm), sau khi thôi lực</th><td>20</td><td>20</td><td>20</td><td>20</td><td>22</td></tr></table>`
  + p2(['Lò xo chịu biến dạng kéo.',
        `Ở lần thử với lực ${u('8\\ \\mathrm{N}')}, lò xo bị biến dạng dẻo.`,
        `Trong các lần thử, lực lớn nhất mà lò xo còn đàn hồi là ${u('8\\ \\mathrm{N}')}.`,
        `Giới hạn đàn hồi của lò xo lớn hơn ${u('10\\ \\mathrm{N}')}.`]), 4).replace('mau gian', 'mau gian" data-gian="7')}
${tl('Phần I', 'Trường hợp nào sau đây vật bị biến dạng dẻo?'
  + p1(['Dây chun buộc tóc tháo ra, co lại như cũ.', 'Lò xo giảm xóc xe máy sau khi xe qua ổ gà.', 'Kẹp giấy bị bẻ cong, thả tay vẫn cong.', 'Cành tre bị gió uốn cong rồi thẳng lại.'], true), chon())}
<h3><i>2</i>Dạng 2 · Định luật Hooke: tìm độ cứng, độ dãn, lực ★</h3>${tag('7·2')}
${vd('Phần I', `Một lò xo nhẹ nằm ngang, một đầu cố định. Kéo đầu còn lại bằng lực ${u('6{,}0\\ \\mathrm{N}')} thì lò xo dãn thêm ${u('4{,}0\\ \\mathrm{cm}')}. Lò xo luôn trong giới hạn đàn hồi. Kéo bằng lực ${u('9{,}0\\ \\mathrm{N}')} thì lò xo dãn thêm`
  + p1([`${u('6{,}0\\ \\mathrm{cm}')}.`, `${u('1{,}5\\ \\mathrm{cm}')}.`, `${u('13{,}5\\ \\mathrm{cm}')}.`, `${u('0{,}06\\ \\mathrm{cm}')}.`]), 0)}
${tl('Phần III', `Một lò xo nhẹ có độ cứng ${u('80\\ \\mathrm{N/m}')}, một đầu cố định. Kéo đầu còn lại bằng lực ${u('2{,}0\\ \\mathrm{N}')} dọc theo trục lò xo (trong giới hạn đàn hồi). Lò xo dãn thêm bao nhiêu xentimét?`, lines(2) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Chiều dài lò xo khi bị kéo hoặc nén ★★</h3>${tag('8·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Một lò xo nhẹ nằm ngang, một đầu gắn vào tường, chiều dài tự nhiên ${u('24\\ \\mathrm{cm}')}, độ cứng ${u('120\\ \\mathrm{N/m}')}. Tác dụng lực dọc theo trục lên đầu tự do; lò xo luôn trong giới hạn đàn hồi.</div>${H.ngang()}</div>`
  + p2([`Kéo đầu tự do bằng lực ${u('3{,}6\\ \\mathrm{N}')} thì lò xo dài ${u('27\\ \\mathrm{cm}')}.`,
        `Đẩy đầu tự do về phía tường bằng lực ${u('4{,}8\\ \\mathrm{N}')} thì lò xo dài ${u('28\\ \\mathrm{cm}')}.`,
        'Khi lò xo bị đẩy, lực đàn hồi của lò xo lên tay hướng ra xa tường.',
        `Muốn lò xo dài ${u('30\\ \\mathrm{cm}')} phải kéo đầu tự do bằng lực ${u('7{,}2\\ \\mathrm{N}')}.`]), 5)}
${tl('Phần III', `Một lò xo nhẹ nằm ngang, một đầu gắn vào tường, chiều dài tự nhiên ${u('30\\ \\mathrm{cm}')}, độ cứng ${u('150\\ \\mathrm{N/m}')}. Đẩy đầu tự do về phía tường bằng lực ${u('6{,}0\\ \\mathrm{N}')} dọc theo trục (trong giới hạn đàn hồi). Chiều dài lò xo khi đó là bao nhiêu xentimét?`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Lò xo treo vật đứng yên ★★★</h3>${tag('8·2')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần III', `Một lò xo nhẹ có chiều dài tự nhiên ${u('20\\ \\mathrm{cm}')}, treo thẳng đứng, đầu trên cố định. Treo vào đầu dưới vật khối lượng ${u('120\\ \\mathrm{g}')}; khi vật đứng yên, lò xo dài ${u('23\\ \\mathrm{cm}')}. Lấy ${g10}, lò xo luôn trong giới hạn đàn hồi. Treo thêm vào vật đó một vật ${u('80\\ \\mathrm{g}')} nữa. Khi đứng yên, lò xo dài bao nhiêu xentimét?`, 6)}${H.treo({ l0: '20 cm', l: '23 cm', m: '120 g', h0: 100, h: 115 })}</div>
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
${tl('Phần III', `Một lò xo nhẹ treo thẳng đứng có chiều dài tự nhiên ${u('25\\ \\mathrm{cm}')}, độ cứng ${u('60\\ \\mathrm{N/m}')}. Treo vào đầu dưới một vật; khi vật đứng yên, lò xo dài ${u('29{,}5\\ \\mathrm{cm}')}. Lấy ${g10}, lò xo trong giới hạn đàn hồi. Khối lượng của vật là bao nhiêu gam?`, lines(4) + p3())}
<h3><i>5</i>Dạng 5 · Biết hai chiều dài, tìm ${m('l_0')} và ${m('k')} ★★★</h3>${tag('9·1')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần III', `Một lò xo nhẹ treo thẳng đứng, đầu trên cố định. Treo vào đầu dưới vật ${u('160\\ \\mathrm{g}')}, khi đứng yên lò xo dài ${u('24\\ \\mathrm{cm}')}. Treo thêm một vật nữa để tổng khối lượng treo là ${u('480\\ \\mathrm{g}')}, khi đứng yên lò xo dài ${u('28\\ \\mathrm{cm}')}. Lấy ${g10}, lò xo luôn trong giới hạn đàn hồi. Chiều dài tự nhiên của lò xo là bao nhiêu xentimét?`, 7)}${H.haiLan()}</div>
${tl('Phần III', `Một lò xo nhẹ treo thẳng đứng. Treo vật ${u('100\\ \\mathrm{g}')}, khi đứng yên lò xo dài ${u('31\\ \\mathrm{cm}')}; treo vật ${u('400\\ \\mathrm{g}')}, khi đứng yên lò xo dài ${u('38\\ \\mathrm{cm}')}. Lấy ${g10}, lò xo luôn trong giới hạn đàn hồi. Chiều dài tự nhiên của lò xo là bao nhiêu xentimét? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(5) + p3())}
<h3><i>6</i>Bài tổng hợp: cân treo ở chợ</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–4', `Một cân treo ở chợ dùng lò xo nhẹ có chiều dài tự nhiên ${u('12\\ \\mathrm{cm}')}, độ cứng ${u('500\\ \\mathrm{N/m}')}; lò xo chỉ còn đàn hồi khi lực kéo không quá ${u('40\\ \\mathrm{N}')}. Lấy ${g10}.`
  + p2(['Khi treo túi cam, lò xo trong cân chịu biến dạng kéo.',
        `Treo túi cam ${u('1{,}0\\ \\mathrm{kg}')}, khi đứng yên lò xo dài ${u('14\\ \\mathrm{cm}')}.`,
        `Treo túi ${u('2{,}0\\ \\mathrm{kg}')} thì độ cứng của lò xo tăng lên ${u('1000\\ \\mathrm{N/m}')}.`,
        `Có thể dùng định luật Hooke để tính chiều dài lò xo khi treo bao gạo ${u('5{,}0\\ \\mathrm{kg}')}.`]), lines(6))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: C &nbsp;|&nbsp; D2: 2,5 &nbsp;|&nbsp; D3: 26 &nbsp;|&nbsp; D4: 270 &nbsp;|&nbsp; D5: 28,7 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Sai</div>
${foot(9)}</section>`;
};
