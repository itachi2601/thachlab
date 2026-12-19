// Ruột tập bố cục TÓM TẮT cho VL10 Bài 25 · Động năng, thế năng (lid 70) — theo brief BRIEF-tom-tat.md, mẫu bai14-tomtat.mjs (bài 17 VL12).
// Nguồn: content/lesson-samples/l10-dong-nang-the-nang/theory.src.html (mục, số liệu, tl-quiz câu 1–7, bẫy, Trả bài, PhET) + scripts/data/bai-tap-mau/70.json (5 dạng).
// Hình dùng lại từ hinh-l10-bai25.mjs. Đáp số tự làm/tổng hợp/thử thách tính bằng Python (g = 10 m/s²):
//   D1 tl: v = √(2·200 000/1000) = 20 m/s → C · D2 tl: 45 J; 36 J; 45/(3·10) = 1,5 m → Đ S Đ S · D3 tl: 3·10·(1,2+5,0) = 186 J
//   D4 tl: 800·10·(120−1080) = −7,68 MJ → −7,7 · D5 tl: √(2·(250−75)/10) = 5,916 → 5,92 · Tổng hợp: ½·500·10² = 25 kJ (Đ); mốc B: 500·10·15 = 75 kJ ≠ 90 (S);
//   A_P = +75 kJ (S); v_B² = 100 + 2·10·15 = 400 → 20 m/s (Đ).
import { hinhB25 as H } from './hinh-l10-bai25.mjs';

export const traTT = 'động năng 1·1 · định lí động năng 1·2 · khúc gỗ trượt 1·3 · thế năng 2·1 · công trọng lực 2·2 · con lắc 2·3 · bẫy 3·1 · bài toán mẫu 3·2 · dạng 1–2 → 7·1 · dạng 3–4 → 8·1 · dạng 5 → 9·1';

export const tomTat = (K, T) => {
  const { head, foot, tag } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const m = (s) => K.m(s);
  const u = (s) => nw(K.m(s));   // số + đơn vị không gãy dòng
  const g10 = u('g=10\\ \\mathrm{m/s^2}');
  const Wd = m('W_\\mathrm{d}'), Wt = m('W_\\mathrm{t}');
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (câu 1–7), không in đáp án; câu 7 viết lại đủ dữ kiện, in sau bài toán mẫu (như web)
  const ktn = ktnTu({
    1: { de: `Một học sinh ${u('50\\ \\mathrm{kg}')} chạy nước rút với tốc độ ${u('8\\ \\mathrm{m/s}')}. Động năng của học sinh đó là`, ops: [u('200\\ \\mathrm J'), u('3200\\ \\mathrm J'), u('400\\ \\mathrm J'), u('1600\\ \\mathrm J')] },
    2: { de: `Ô tô ${u('1000\\ \\mathrm{kg}')} đang chạy ${u('72\\ \\mathrm{km/h}')} thì phanh. Lực hãm không đổi ${u('5000\\ \\mathrm N')}. Quãng đường từ lúc phanh đến lúc dừng là`, ops: [u('40\\ \\mathrm m'), u('80\\ \\mathrm m'), u('518{,}4\\ \\mathrm m'), u('2\\ \\mathrm m')] },
    3: { de: `Toa tàu lượn ${u('500\\ \\mathrm{kg}')} đi theo đường ray cong từ đỉnh cao ${u('30\\ \\mathrm m')} xuống chỗ thấp cao ${u('5\\ \\mathrm m')} so với mặt đất, ${g10}. Công của trọng lực là`, ops: [u('150\\ \\mathrm{kJ}'), u('125\\ \\mathrm{kJ}'), u('25\\ \\mathrm{kJ}'), u('-125\\ \\mathrm{kJ}')] },
    4: { de: `Vận động viên nhảy xa chạy đà, tăng tốc từ ${u('3\\ \\mathrm{m/s}')} lên ${u('9\\ \\mathrm{m/s}')} trước khi giậm nhảy. Động năng của người đó tăng`, ops: ['3 lần.', '81 lần.', '9 lần.', '6 lần.'] },
    5: { de: `Quả bóng ${u('0{,}2\\ \\mathrm{kg}')} rơi từ ban công xuống sân, sân thấp hơn ban công ${u('5\\ \\mathrm m')}. Chọn mốc thế năng tại ban công, ${g10}. Thế năng của bóng ở sân và công của trọng lực khi rơi là`,
      ops: [`${u('W_\\mathrm{t}=-10\\ \\mathrm J')}; ${u('A=+10\\ \\mathrm J')}.`, `${u('W_\\mathrm{t}=+10\\ \\mathrm J')}; ${u('A=+10\\ \\mathrm J')}.`, `${u('W_\\mathrm{t}=-10\\ \\mathrm J')}; ${u('A=-10\\ \\mathrm J')}.`, `${u('W_\\mathrm{t}=0')}; ${u('A=0')}.`], doc: true },
    6: { de: `Kéo thùng hàng ${u('40\\ \\mathrm{kg}')} từ nghỉ trên sàn ngang bằng lực ${u('300\\ \\mathrm N')} nằm ngang, đi được ${u('10\\ \\mathrm m')}. Lực ma sát ${u('100\\ \\mathrm N')}. Tốc độ của thùng lúc đó là`, ops: [u('12{,}2\\ \\mathrm{m/s}'), u('10\\ \\mathrm{m/s}'), u('14{,}1\\ \\mathrm{m/s}'), u('7{,}1\\ \\mathrm{m/s}')] },
    7: { de: `Toa tàu lượn rời điểm ${m('B')} cao ${u('3\\ \\mathrm m')} so với mặt đất với tốc độ ${u('20\\ \\mathrm{m/s}')}, leo lên đỉnh ${m('D')} cao ${u('13\\ \\mathrm m')}. Bỏ qua ma sát, ${g10}. Tốc độ của toa tại ${m('D')} là`, ops: [u('24{,}5\\ \\mathrm{m/s}'), u('11{,}8\\ \\mathrm{m/s}'), u('17{,}3\\ \\mathrm{m/s}'), u('14{,}1\\ \\mathrm{m/s}')] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, động năng, định lí động năng, thí nghiệm khúc gỗ -->
<section class="page">
${head('BÀI 25 · ĐỘNG NĂNG · THẾ NĂNG', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Giải thích vì sao xe càng nhanh thì quãng phanh càng dài</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính <b>động năng</b> ${m('W_\\mathrm{d}=\\tfrac12mv^2')} và dùng <b>định lí động năng</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính <b>thế năng trọng trường</b> ${m('W_\\mathrm{t}=mgz')} theo <b>mốc</b> đã chọn</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính <b>công của trọng lực</b> từ hiệu thế năng, không cần biết đường đi</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 38mm"><div>
<p style="margin:0 0 1mm">Minh đạp xe ${u('10\\ \\mathrm{km/h}')}, bóp chặt phanh: bánh xe lết ${u('2\\ \\mathrm m')} mới dừng. Hôm sau, cùng đường, xe chạy ${u('20\\ \\mathrm{km/h}')}, bóp phanh y như cũ (coi lực phanh như nhau). Lần này bánh xe lết khoảng bao xa?</p>
<div style="display:grid;grid-template-columns:1fr 1fr"><div class="opt"><span class="b">A</span><span>${u('2\\ \\mathrm m')}</span></div><div class="opt"><span class="b">B</span><span>${u('4\\ \\mathrm m')}</span></div><div class="opt"><span class="b">C</span><span>${u('8\\ \\mathrm m')}</span></div><div class="opt"><span class="b">D</span><span>${u('16\\ \\mathrm m')}</span></div></div>
<div class="ln"><b>Dự đoán, vì sao:</b></div></div>
${H.xeDap('Mũi tên vận tốc theo tỉ lệ; vạch lết hôm sau vẽ ngắt, không theo tỉ lệ.')}</div>
<h3><i>3</i>Động năng</h3>${tag('1·1')}
<div class="tt-ly">
<ul>
<li><b>Động năng</b> là năng lượng vật có do đang chuyển động. Vật có động năng thì tác dụng lực lên vật khác được, và lực đó sinh công.</li>
</ul>
<div class="fx"><div class="ten">Động năng</div>
<div class="fxl">${m('W_\\mathrm{d}=\\dfrac12mv^2')}</div>
<ul class="dn"><li><span class="ky">${Wd}</span><span>động năng (J)</span></li><li><span class="ky">${m('m')}</span><span>khối lượng của vật (kg)</span></li><li><span class="ky">${m('v')}</span><span>tốc độ của vật (m/s)</span></li></ul></div>
<ul>
<li>Với một vật đã cho, chỉ phụ thuộc <b>tốc độ</b>, không phụ thuộc hướng vận tốc.</li>
<li>Vô hướng, không âm: ${m('W_\\mathrm{d}\\ge0')}.</li>
<li>Có tính tương đối: đổi hệ quy chiếu thì ${m('v')} đổi, ${Wd} đổi. Vali nằm yên trên tàu hoả có ${m('W_\\mathrm{d}=0')} đối với toa, nhưng có động năng đối với mặt đất.</li>
</ul>
</div>
${ktn([1])}
<h3><i>4</i>Định lí động năng</h3>${tag('1·2')}
<div class="tt-ly">
<p>Độ biến thiên động năng của vật bằng tổng công các ngoại lực tác dụng lên vật:</p>
<div class="fx"><div class="ten">Định lí động năng</div>
<div class="fxl">${m('\\dfrac12mv^2-\\dfrac12mv_0^2=A_1+A_2+\\dots+A_n')}</div>
<ul class="dn"><li><span class="ky">${m('v_0,\\ v')}</span><span>tốc độ đầu, tốc độ cuối (m/s)</span></li><li><span class="ky">${m('A_i')}</span><span>công của từng ngoại lực (J), kể cả công âm</span></li></ul></div>
<ul>
<li>Tổng công dương: động năng tăng. Tổng công âm: động năng giảm.</li>
<li>Xe phanh, lực hãm ${m('F_\\mathrm{h}')} không đổi, dừng sau quãng ${m('s')}:</li>
</ul>
<div class="fx"><div class="ten">Quãng phanh</div><div class="fxl">${m('0-\\dfrac12mv_0^2=-F_\\mathrm{h}\\,s\\;\\Rightarrow\\;s=\\dfrac{mv_0^2}{2F_\\mathrm{h}}')}</div></div>
<ul><li>Quãng phanh tỉ lệ với ${m('v_0^2')}: tốc độ gấp đôi thì quãng phanh gấp ${m('2^2=4')} lần.</li></ul>
</div>
${ktn([2])}
<h3><i>5</i>Thí nghiệm: khúc gỗ trượt sau cổng quang</h3>${tag('1·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> đẩy khúc gỗ trên mặt bàn rồi buông tay; cổng quang đo tốc độ ${m('v')} lúc khúc gỗ đi qua, thước đo quãng trượt ${m('s')} tới chỗ dừng.</li>
<li><b>Thấy</b> (số liệu minh hoạ):
<table class="gon" style="margin:.6mm 0"><tr><th>${m('v')} (m/s)</th><td>1,00</td><td>1,50</td><td>2,00</td><td>2,50</td></tr>
<tr><th>${m('s')} (m)</th><td>0,21</td><td>0,44</td><td>0,82</td><td>1,22</td></tr>
<tr><th>${m('s/v^2')}</th><td>0,210</td><td>0,196</td><td>0,205</td><td>0,195</td></tr></table></li>
<li><b>Rút ra:</b> ${m('s/v^2')} gần như không đổi, nên ${m('s')} tỉ lệ với ${m('v^2')}. Ma sát sinh công âm ${m('-F_\\mathrm{ms}s')}, đúng bằng phần động năng mất đi.</li>
</ul></div>${H.congQuang('Cổng quang đo v; thước đo quãng trượt s.')}</div>
${foot(1)}</section>

<!-- TRANG 2: thế năng trọng trường, công của trọng lực, lực thế, con lắc vướng đinh -->
<section class="page">
${head('THẾ NĂNG · CÔNG CỦA TRỌNG LỰC')}
<h3><i>1</i>Thế năng trọng trường</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 36mm"><div><ul style="margin-top:0">
<li><b>Thế năng trọng trường</b>: năng lượng vật lưu trữ nhờ độ cao (năng lượng tương tác giữa Trái Đất và vật), phụ thuộc vị trí của vật.</li>
<li><b>Mốc thế năng</b>: vị trí chọn để ${m('W_\\mathrm{t}=0')}.</li>
<li>Công thức dùng gần mặt đất, nơi ${m('\\vec g')} mọi điểm cùng hướng, cùng độ lớn (trọng trường đều).</li>
</ul></div>${H.trucZ('Trục z hướng lên, gốc tại mốc.')}</div>
<div class="fx"><div class="ten">Thế năng trọng trường</div>
<div class="fxl">${m('W_\\mathrm{t}=mgz')} &nbsp; mốc ở mặt đất (${m('z=h')}): ${m('W_\\mathrm{t}=mgh')}</div>
<ul class="dn"><li><span class="ky">${m('g')}</span><span>gia tốc rơi tự do (m/s²)</span></li><li><span class="ky">${m('z')}</span><span>toạ độ của vật trên trục thẳng đứng hướng lên, gốc tại mốc (m)</span></li><li><span class="ky">${m('h')}</span><span>độ cao của vật so với mặt đất (m)</span></li></ul></div>
<ul class="tt-ly" style="padding-left:4.5mm">
<li>Trên mốc: ${m('z>0')}, ${m('W_\\mathrm{t}>0')}. Tại mốc: ${m('W_\\mathrm{t}=0')}. Dưới mốc: ${m('z<0')}, ${m('W_\\mathrm{t}<0')}.</li>
</ul>
<div class="vd"><b>Ví dụ:</b> sách ${u('0{,}5\\ \\mathrm{kg}')} trên giá cao ${u('2{,}0\\ \\mathrm m')} so với sàn; mặt bàn cao ${u('0{,}8\\ \\mathrm m')}; trần cao ${u('3{,}0\\ \\mathrm m')}; ${g10}. Mốc sàn: ${u('W_\\mathrm{t}=10\\ \\mathrm J')}. Mốc mặt bàn (${u('z=1{,}2\\ \\mathrm m')}): ${u('6\\ \\mathrm J')}. Mốc trần (${u('z=-1{,}0\\ \\mathrm m')}): ${u('-5\\ \\mathrm J')}. Sách nằm yên, chỉ đổi mốc.</div>
<h3><i>2</i>Công của trọng lực và lực thế</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li>Rơi tự do từ độ cao ${m('h')}: ${m('A=mgh')}. Trượt không ma sát trên mặt nghiêng dài ${m('s')}, góc ${m('\\alpha')}, cùng độ cao ${m('h=s\\sin\\alpha')}: vẫn ${m('A=mgs\\sin\\alpha=mgh')}.</li>
<li><b>Lực thế</b>: lực có công chỉ phụ thuộc điểm đầu, điểm cuối, không phụ thuộc đường đi: lực hấp dẫn (trọng lực), lực đàn hồi, lực điện (tĩnh điện).</li>
</ul>
<div class="fx"><div class="ten">Định lí thế năng</div><div class="fxl">${m('A_{MN}=W_{\\mathrm{t}M}-W_{\\mathrm{t}N}')}</div>
<ul class="dn"><li><span class="ky">${m('A_{MN}')}</span><span>công của lực thế khi vật đi từ ${m('M')} đến ${m('N')} (J)</span></li></ul></div>
<ul>
<li>Đi xuống: ${m('A_P>0')}, thế năng giảm; đi lên: ${m('A_P<0')}, thế năng tăng.</li>
<li>Sách rơi từ giá xuống sàn: ${u('A_P=10\\ \\mathrm J')}, mốc sàn (${m('10-0')}) hay mốc trần (${m('-5-(-15)')}) đều vậy.</li>
<li>Ma sát <b>không phải</b> lực thế: công của nó phụ thuộc đường đi.</li>
</ul></div>${H.haiDuong('Hai đường từ A lên B, cùng độ cao h.')}</div>
<h3><i>3</i>Thí nghiệm: con lắc vướng đinh</h3>${tag('2·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 38mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> kéo quả nặng lên ngang vạch rồi thả. Lần hai, đóng đinh dưới điểm treo cho dây vướng vào khi qua vị trí thấp nhất.</li>
<li><b>Thấy:</b> quỹ đạo bên kia cong gắt hơn, nhưng quả nặng vẫn lên tới đúng độ cao vạch lúc thả.</li>
<li><b>Rút ra:</b> lực căng dây luôn vuông góc với đường đi nên không sinh công. Hai điểm cao nhất đều có ${m('v=0')}, nên tổng công trọng lực bằng 0: công lúc xuống và lúc lên bằng nhau về độ lớn, chỉ phụ thuộc độ cao.</li>
</ul></div>${H.conLac('Dây vướng đinh: bên kia quả nặng lên tới đâu?')}</div>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: ba cái bẫy, bài toán mẫu (mục V web) + Kiểm tra nhanh 4–7 -->
<section class="page">
${head('BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Tốc độ gấp đôi thì động năng gấp đôi.”</b> Sai: ${Wd} và quãng phanh tỉ lệ với ${m('v^2')}. Lập tỉ số tốc độ rồi bình phương: xe đạp từ 10 lên 20 km/h thì quãng phanh từ 2 m thành 8 m, không phải 4 m.</span></div>
<div class="trap"><span><b>“Thế năng là con số cố định của vật.”</b> Sai: đổi mốc thì ${Wt} đổi, ghi thế năng phải nói rõ mốc. Hiệu thế năng và công trọng lực thì không đổi.</span></div>
<div class="trap"><span><b>“Định lí động năng chỉ tính công lực kéo.”</b> Sai: cộng công mọi ngoại lực, kể cả công âm của ma sát, lực cản, công trọng lực khi lên dốc; lực vuông góc đường đi có công bằng 0.</span></div></div>
${ktn([4, 5, 6])}
<h3><i>2</i>Bài toán mẫu: toa tàu lượn ${u('400\\ \\mathrm{kg}')}</h3>${tag('3·2')}
<div class="tt-ly">
<p style="margin-top:0">Toa tàu lượn cùng hành khách nặng ${u('400\\ \\mathrm{kg}')} qua điểm ${m('A')} cao ${u('18\\ \\mathrm m')} so với mặt đất với tốc độ ${u('10\\ \\mathrm{m/s}')}, rồi lao xuống điểm ${m('B')} cao ${u('3\\ \\mathrm m')}. Bỏ qua ma sát và lực cản, ${g10}. a) Mốc thế năng ở mặt đất: tính thế năng tại ${m('A')}, ${m('B')}. b) Công của trọng lực từ ${m('A')} đến ${m('B')}. c) Tốc độ của toa tại ${m('B')}.</p>
<p><b>Đáp số:</b> a) ${m('W_{\\mathrm tA}=mgz_A=72\\,000\\ \\mathrm J')}; ${m('W_{\\mathrm tB}=12\\,000\\ \\mathrm J')}. b) ${m('A_P=W_{\\mathrm tA}-W_{\\mathrm tB}=60\\,000\\ \\mathrm J')}.</p>
<p>c) Định lí động năng: ${m('v_B^2=v_A^2+2g(z_A-z_B)=100+300=400')} ⇒ ${m('v_B=20\\ \\mathrm{m/s}')}. Đổi mốc thế năng thì ${m('A_P')} và ${m('v_B')} không đổi.</p>
</div>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Động năng là gì? Công thức, đơn vị?', 4)}
${cot('<b>2.</b> Ba tính chất của động năng?', 4)}
${cot('<b>3.</b> Phát biểu định lí động năng. Quãng phanh phụ thuộc tốc độ đầu thế nào?', 5)}
${cot('<b>4.</b> Thế năng trọng trường: công thức; khi nào âm?', 4)}
${cot('<b>5.</b> Công của trọng lực từ M đến N tính thế nào? Dấu khi đi xuống, đi lên?', 5)}
${cot('<b>6.</b> Kể ba lực thế. Ma sát có phải lực thế không, vì sao?', 4)}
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
<div class="fig-side" style="grid-template-columns:1fr 42mm"><div>${thuThach([
  ['★', `Viên đạn ${u('10\\ \\mathrm g')} bay với tốc độ ${u('400\\ \\mathrm{m/s}')}. Động năng của viên đạn?`, 2],
  ['★★', 'Thả quả bóng xuống sàn. Ngay khi chạm sàn và bẹp lại, động năng của bóng chuyển thành dạng nào? Vì sao bóng không nảy lại tới độ cao cũ?', 3],
  ['★★★', `Ném hòn đá ${u('2\\ \\mathrm{kg}')} từ mép vực với tốc độ ${u('10\\ \\mathrm{m/s}')}, hướng tuỳ ý; lòng suối thấp hơn mép vực ${u('20\\ \\mathrm m')}. Chọn mốc ở mép vực, bỏ qua lực cản, ${g10}. Thế năng ở lòng suối? Tốc độ khi chạm nước có phụ thuộc hướng ném không?`, 6],
])}</div>${H.vuc('Ném cùng tốc độ đầu theo ba hướng.')}</div>
<h3><i>3</i>Mô phỏng PhET</h3>
${phet([['energy-skate-park-basics', 'Công viên trượt ván: năng lượng (cơ bản)', '<div class="nd2">Kéo nhân vật lên cao một bên đường chữ U rồi thả; mở bảng Năng lượng, tích Biểu đồ tròn. Ở đáy, tốc độ lớn nhất hay nhỏ nhất?</div>' + wl('Dự đoán:', 1) + wl('Thấy (động năng, thế năng ở đỉnh, giữa, đáy):', 2)]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Tính và so sánh động năng ★</h3>${tag('7·1')}
${vd('Phần I', `Một xe tải khối lượng ${u('4{,}0')} tấn chạy trên đường thẳng với tốc độ ${u('36\\ \\mathrm{km/h}')}. Động năng của xe tải là`
  + p1([u('400\\ \\mathrm{kJ}') + '.', u('200\\ \\mathrm{kJ}') + '.', u('2592\\ \\mathrm{kJ}') + '.', u('20\\ \\mathrm{kJ}') + '.']), 0)}
${tl('Phần I', `Một ô tô con khối lượng ${u('1{,}0')} tấn có động năng bằng động năng của xe tải ${u('4{,}0')} tấn chạy với tốc độ ${u('36\\ \\mathrm{km/h}')}. Tốc độ của ô tô con là`
  + p1([u('40\\ \\mathrm{m/s}') + '.', u('5{,}0\\ \\mathrm{m/s}') + '.', u('20\\ \\mathrm{m/s}') + '.', u('14{,}1\\ \\mathrm{m/s}') + '.']), chon())}
<h3><i>2</i>Dạng 2 · Thế năng khi mốc ở mặt đất ★</h3>${tag('7·2')}
${vd('Phần II', `Trong một kho hàng, thùng A khối lượng ${u('12\\ \\mathrm{kg}')} đặt trên giá ở độ cao ${u('1{,}5\\ \\mathrm m')}, thùng B khối lượng ${u('5{,}0\\ \\mathrm{kg}')} đặt trên giá ở độ cao ${u('3{,}6\\ \\mathrm m')} so với nền kho. Chọn mốc thế năng tại nền kho, ${g10}.`
  + p2([`Thế năng của thùng A là ${u('180\\ \\mathrm J')}.`,
        'Thùng B ở cao hơn nên thế năng của thùng B lớn hơn thế năng của thùng A.',
        `Thùng C khối lượng ${u('8{,}0\\ \\mathrm{kg}')} có thế năng ${u('240\\ \\mathrm J')} (cùng mốc) thì ở độ cao ${u('3{,}0\\ \\mathrm m')}.`,
        'Nếu chọn mốc thế năng tại giá đặt thùng A thì thế năng của thùng A bằng 0.']), 3)}
${tl('Phần II', `Trên giá sách, chậu hoa ${u('2{,}5\\ \\mathrm{kg}')} ở độ cao ${u('1{,}8\\ \\mathrm m')} và quyển từ điển ${u('1{,}5\\ \\mathrm{kg}')} ở độ cao ${u('2{,}4\\ \\mathrm m')} so với sàn. Chọn mốc thế năng tại sàn, ${g10}.`
  + p2([`Thế năng của chậu hoa là ${u('45\\ \\mathrm J')}.`,
        'Quyển từ điển ở cao hơn nên có thế năng lớn hơn chậu hoa.',
        `Một vật ${u('3{,}0\\ \\mathrm{kg}')} có thế năng ${u('45\\ \\mathrm J')} (cùng mốc) thì ở độ cao ${u('1{,}5\\ \\mathrm m')}.`,
        `Đặt chậu hoa xuống sàn thì thế năng của chậu hoa vẫn là ${u('45\\ \\mathrm J')}.`]), lines(2))}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Đổi mốc, xét dấu thế năng ★★</h3>${tag('8·1')}
<div class="fig-side" style="grid-template-columns:1fr 44mm">${vd('Phần III', `Một toà nhà có tầng hầm với sàn sâu ${u('4{,}0\\ \\mathrm m')} dưới mặt đường; sàn tầng 3 cao ${u('6{,}0\\ \\mathrm m')}, sàn tầng 6 cao ${u('15\\ \\mathrm m')} so với mặt đường. Chậu cây ${u('2{,}0\\ \\mathrm{kg}')} đặt trên sàn tầng 3, ${g10}. Chọn mốc thế năng tại sàn tầng 6, thế năng của chậu cây là bao nhiêu jun?`, 4)}${H.toaNha('')}</div>
${tl('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Mặt nước giếng ở sâu ${u('5{,}0\\ \\mathrm m')} dưới mặt đất. Gàu nước ${u('3{,}0\\ \\mathrm{kg}')} treo cao ${u('1{,}2\\ \\mathrm m')} trên mặt đất, ${g10}. Chọn mốc thế năng tại mặt nước, thế năng của gàu là bao nhiêu jun?</div>${H.gieng('')}</div>`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Công của trọng lực từ hiệu thế năng ★★</h3>${tag('8·2')}
<div class="fig-side" style="grid-template-columns:1fr 44mm">${vd('Phần III', `Một người đi xe đạp (tổng khối lượng ${u('60\\ \\mathrm{kg}')}) từ đỉnh dốc A cao ${u('40\\ \\mathrm m')} xuống chân dốc B cao ${u('12\\ \\mathrm m')}, rồi lên đồi C cao ${u('25\\ \\mathrm m')} (các độ cao tính từ cùng một mức chuẩn), ${g10}. Công của trọng lực khi người đi từ B đến C là bao nhiêu kJ? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, 4)}${H.doi('')}</div>
${tl('Phần III', `Cabin cáp treo cùng hành khách có khối lượng ${u('800\\ \\mathrm{kg}')} đi từ ga dưới ở độ cao ${u('120\\ \\mathrm m')} lên ga trên ở độ cao ${u('1080\\ \\mathrm m')} so với mực nước biển; đường cáp dài ${u('3{,}0\\ \\mathrm{km}')}, ${g10}. Công của trọng lực tác dụng lên cabin trên cả quãng đường là bao nhiêu MJ? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(3) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Định lí động năng với nhiều ngoại lực ★★★</h3>${tag('9·1')}
<div class="fig-side" style="grid-template-columns:1fr 44mm">${vd('Phần III', `Một người kéo thùng hàng ${u('20\\ \\mathrm{kg}')} từ trạng thái nghỉ ở chân dốc lên đỉnh dốc bằng sợi dây song song với mặt dốc. Dốc dài ${u('10\\ \\mathrm m')}, nghiêng ${m('30^\\circ')} so với phương ngang. Lực kéo không đổi ${u('150\\ \\mathrm N')}, lực ma sát ${u('25\\ \\mathrm N')}, ${g10}. Tốc độ của thùng khi tới đỉnh dốc là bao nhiêu m/s? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, 7)}${H.doc('')}</div>
${tl('Phần III', `Thùng hàng ${u('10\\ \\mathrm{kg}')} trượt từ trạng thái nghỉ ở đỉnh một dốc dài ${u('5{,}0\\ \\mathrm m')}, nghiêng ${m('30^\\circ')} so với phương ngang. Lực ma sát trên dốc là ${u('15\\ \\mathrm N')}, ${g10}. Tốc độ của thùng ở chân dốc là bao nhiêu m/s? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(5) + p3())}
<h3><i>6</i>Bài tổng hợp: toa tàu lượn</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–5', `<div class="fig-side" style="grid-template-columns:1fr 46mm"><div>Toa tàu lượn cùng hành khách có khối lượng ${u('500\\ \\mathrm{kg}')} qua điểm A cao ${u('18\\ \\mathrm m')} so với mặt đất với tốc độ ${u('10\\ \\mathrm{m/s}')}, rồi lao xuống điểm B cao ${u('3\\ \\mathrm m')}. Bỏ qua ma sát và lực cản, ${g10}.</div>${H.tauLuon('')}</div>`
  + p2([`Động năng của toa tại A là ${u('25\\ \\mathrm{kJ}')}.`,
        `Chọn mốc thế năng tại B thì thế năng của toa tại A là ${u('90\\ \\mathrm{kJ}')}.`,
        `Công của trọng lực từ A đến B là ${u('-75\\ \\mathrm{kJ}')}.`,
        `Tốc độ của toa tại B là ${u('20\\ \\mathrm{m/s}')}.`]), lines(9))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: C &nbsp;|&nbsp; D2: a) Đúng · b) Sai · c) Đúng · d) Sai &nbsp;|&nbsp; D3: 186 &nbsp;|&nbsp; D4: −7,7 &nbsp;|&nbsp; D5: 5,92 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};
