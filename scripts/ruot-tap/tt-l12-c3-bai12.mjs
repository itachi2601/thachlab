// Bố cục TÓM TẮT cho ruột tập VL12 Bài 12 · Hiện tượng cảm ứng điện từ (lesson 13) — theo mẫu bai14-tomtat.mjs (bài 17 VL12)
// và tt-l12-c3-bai9.mjs, brief BRIEF-tom-tat.md. Số bài in ở tiêu đề theo SGK KNTT (Bài 16 · Từ thông. Hiện tượng cảm ứng điện từ,
// docs/ra-soat-sgk-2026-12-17/L12-B.md — Đạt); khoiTao bai: TOM_TAT ? 16 : 12.
// Nguồn: content/lesson-samples/l12-cam-ung-dien-tu/theory.src.html + scripts/data/bai-tap-mau/13.json (5 dạng). Hình: hinh-l12-c3-bai12.mjs
// (dùng lại hình bản cũ). Kiểm tra nhanh: câu 1–7 chép tl-quiz của bài; không in đáp án.
// Đáp số tính bằng Python 18/12/2026:
//   Tự làm: D1 5,4 (Φ = 0,045·2,4·10⁻³·cos60° = 5,4·10⁻⁵ Wb) · D2 A (N rơi tới: mặt trên cực Bắc, đẩy; nhìn từ trên ngược KĐH)
//   · D3 0,15 (|ΔΦ| = 0,60·4,0·10⁻³·0,5 = 1,2·10⁻³ Wb; e = 0,060 V; I = 0,15 A) · D4 0,43 (ΔΦ = 1,0·10⁻³ Wb; e = 3,0 V; I = 3/7)
//   · D5 0,67 (e = 0,012/0,060 = 0,20 V; I = 0,667 A) · tổng hợp Đ Đ S S (Φ = 5,0·10⁻³ Wb; e = 0,050 V; B vào tăng → ngược KĐH; B đứng yên → 0).
//   Ví dụ (không in đáp án): D1 C (1,57·10⁻³ Wb) · D2 Đ S Đ S · D3 0,24 A · D4 Đ Đ S S (e = 2,0 V) · D5 Đ Đ S S (I1 = 0,40 A, I3 = 0,80 A).
//   Bài toán mẫu: e = 0,04 V, i = 0,08 A. Thử thách: 2·10⁻³ Wb · 20 V · 0,4 A, cùng chiều.
import { hinhL12c3b12 as H } from './hinh-l12-c3-bai12.mjs';

export const traTT = 'từ thông 1·1 · thí nghiệm điện kế 2·1 · hiện tượng 2·2 · Lenz 2·3 · Faraday 3·1 · thanh trượt 3·2 · bẫy 3·3 · bài mẫu 3·4 · dạng 1–3 → 7·1 · dạng 4–5 → 8·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag, off } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const P = (n) => n + off;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (v, d) => nw(m(`${v}\\ \\mathrm{${d}}`));
  const Om = (v) => nw(m(`${v}\\ \\Omega`));
  const dg = (s) => nw(m(`${s}^\\circ`));
  // ngoặc đơn: "(" dính từ đầu, ")" dính từ cuối — không để dấu ngoặc đứng riêng một dòng
  const ng = (s) => { const w = s.split(' '); return w.length <= 3 ? nw(`(${s})`) : `(${w.slice(0, 2).join('&nbsp;')} ${w.slice(2, -2).join(' ')} ${w.slice(-2).join('&nbsp;')})`; };
  const lt = (s) => `<i>${ng(s)}</i>`;
  const Phi = m('\\Phi'), al = m('\\alpha'), vB = m('\\vec B'), Bc = m('\\vec B_c'), ec = m('e_c');
  const kdh = 'chiều kim đồng hồ';
  // Ví dụ có hình: chỉ đề + hình đặt cạnh nhau; phương án và Lời giải toàn khổ (không lồng vd() trong fig-side)
  const vdH = (phan, de, fig, w, sau, k) => `<div class="mau gian"><div class="mh"><span>Ví dụ · ${phan}</span><span></span></div><div class="fig-side" style="grid-template-columns:1fr ${w}mm"><div class="de">${de}</div>${fig}</div>${sau}<div class="ln"><b>Lời giải:</b></div>${'<div class="lg"></div>'.repeat(k - 1)}</div>`;
  const KTN = {
    1: { de: `Khung dây diện tích ${u('0{,}05', 'm^2')} đặt trong từ trường đều ${u('B=0{,}2', 'T')}. Pháp tuyến của khung hợp với ${vB} góc ${dg('60')}. Từ thông qua khung là`, ops: [u('1{,}0\\cdot10^{-2}', 'Wb'), u('8{,}7\\cdot10^{-3}', 'Wb'), m('0'), u('5{,}0\\cdot10^{-3}', 'Wb')] },
    2: { de: 'Về thí nghiệm nam châm và cuộn dây nối điện kế, phát biểu nào sau đây <b>sai</b>?', ops: ['Nam châm lại gần hoặc ra xa cuộn dây thì kim lệch.', 'Từ trường càng mạnh thì dòng cảm ứng luôn càng lớn.', 'Nam châm chuyển động làm từ thông biến thiên, sinh dòng.', 'Thí nghiệm chưa cho quy tắc tìm chiều dòng cảm ứng.'], doc: true },
    3: { de: 'Đưa cực Bắc của thanh nam châm lại gần một vòng dây kín (theo trục vòng dây). Theo định luật Lenz, đầu vòng dây gần nam châm trở thành', ops: ['cực Nam và hút nam châm vào.', 'không có cực nào, nên không có lực tác dụng lên nam châm.', 'cực Bắc và đẩy nam châm ra.', 'cực Bắc và hút nam châm vào.'], doc: true },
    4: { de: 'Kéo cực Nam của thanh nam châm ra xa một vòng dây kín (theo trục vòng dây). Đầu vòng dây gần nam châm trở thành', ops: ['cực Nam, đẩy nam châm ra xa.', 'cực Bắc, kéo nam châm lại gần.', 'cực Bắc, đẩy nam châm ra xa.', 'cực Nam, kéo nam châm lại gần.'], doc: true },
    5: { de: `Từ thông qua một mạch kín giảm đều từ ${u('6', 'mWb')} về 0 trong ${u('0{,}03', 's')}. Độ lớn suất điện động cảm ứng trong mạch là`, ops: [u('0{,}2', 'V'), u('2', 'V'), u('0{,}02', 'V'), u('1{,}8\\cdot10^{-4}', 'V')] },
    6: { de: `Thanh kim loại dài ${u('20', 'cm')} trượt đều với tốc độ ${u('50', 'cm/s')} trên hai ray, vuông góc từ trường đều ${u('B=0{,}4', 'T')}. Điện trở toàn mạch ${Om('2')}. Cường độ dòng điện trong mạch là`, ops: [u('20', 'mA'), u('2', 'A'), u('40', 'mA'), u('80', 'mA')] },
    7: { de: `Giữ nguyên khung dây của bài toán mẫu, nhưng nay ${m('B')} tăng đều từ ${u('0{,}1', 'T')} đến ${u('0{,}4', 'T')} trong ${u('0{,}12', 's')}. Cường độ dòng điện cảm ứng trong khung là`, ops: [u('40', 'mA'), u('50', 'mA'), u('133', 'mA'), u('100', 'mA')] },
  };
  const ktn = ktnTu(KTN);

  return `
<!-- TRANG 1: mục tiêu, dự đoán, từ thông -->
<section class="page">
${head('BÀI 16 · Từ thông. Hiện tượng cảm ứng điện từ', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Tính <b>từ thông</b> qua khung dây phẳng; lấy đúng góc ${al}</div>
<div style="margin:.3mm 0"><span class="ck"></span>Nêu <b>điều kiện</b> để mạch kín xuất hiện dòng điện cảm ứng</div>
<div style="margin:.3mm 0"><span class="ck"></span>Xác định <b>chiều</b> dòng điện cảm ứng bằng định luật Lenz</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính <b>suất điện động cảm ứng</b> bằng định luật Faraday</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Đèn dynamo xe đạp sáng mà không cần pin. Nối hai đầu một cuộn dây với điện kế&nbsp;(không có pin), đưa thanh nam châm vào trong lòng cuộn dây rồi giữ yên ở đó. Kim điện kế sẽ ra sao?</p>
<div class="opt"><span class="b">A</span><span>Lệch liên tục suốt thời gian nam châm còn nằm yên trong lòng cuộn dây</span></div>
<div class="opt"><span class="b">B</span><span>Không lệch lúc nào, vì mạch chỉ có cuộn dây và điện kế, không có pin</span></div>
<div class="opt"><span class="b">C</span><span>Lệch trong lúc nam châm đang chuyển động, rồi về 0 khi nam châm đứng yên</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.duDoan()}</div>
<h3><i>3</i>Từ thông</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Từ thông</b> đo lượng đường sức xuyên qua mặt phẳng diện tích ${m('S')} đặt trong từ trường đều ${m('B')}.</li>
</ul></div>${H.tuThong()}</div>
<div class="tt-ly">
<div class="fx"><div class="ten">Từ thông</div>
<div class="fxl">${m('\\Phi=BS\\cos\\alpha')}</div>
<ul class="dn"><li><span class="ky">${Phi}</span><span>từ thông qua khung, đơn vị vêbe&nbsp;(Wb)</span></li><li><span class="ky">${m('B')}</span><span>cảm ứng từ&nbsp;(T)</span></li><li><span class="ky">${m('S')}</span><span>diện tích khung ${ng('m²')}; ${nw(m('1\\ \\mathrm{cm^2}=10^{-4}\\ \\mathrm{m^2}'))}</span></li><li><span class="ky">${al}</span><span>góc giữa pháp tuyến ${m('\\vec n')} của mặt khung và ${vB}</span></li></ul></div>
</div>
<div class="tt-ly"><ul>
<li>${nw(m('\\alpha=0^\\circ'))}: ${nw(m('\\Phi=BS'))}&nbsp;(lớn nhất); ${nw(m('\\alpha=90^\\circ'))}: ${nw(m('\\Phi=0'))}.</li>
</ul><ul>
<li><b>Lấy góc cho đúng:</b> đề cho “mặt khung hợp với đường sức góc ${dg('30')}” thì ${nw(m('\\alpha=90^\\circ-30^\\circ=60^\\circ'))}.</li>
</ul></div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: hiện tượng cảm ứng điện từ, định luật Lenz -->
<section class="page">
${head('HIỆN TƯỢNG CẢM ỨNG ĐIỆN TỪ · ĐỊNH LUẬT LENZ')}
<h3><i>1</i>Thí nghiệm: nam châm, cuộn dây, điện kế</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> nối hai đầu cuộn dây với điện kế&nbsp;(không có pin). Đưa nam châm vào, giữ yên trong cuộn, rút ra; lặp lại nhanh hơn.</li>
<li><b>Thấy:</b> nam châm đang lại gần hay ra xa thì kim lệch, hai chiều lệch ngược nhau; nam châm đứng yên thì kim về 0. Đưa càng nhanh, kim lệch càng nhiều.</li>
</ul></div>${H.thiNghiem()}</div>
<h3><i>2</i>Hiện tượng cảm ứng điện từ</h3>${tag('2·2')}
<div class="tt-ly">
<div class="chot"><div class="nhan">Hiện tượng cảm ứng điện từ</div>Khi từ thông qua một mạch kín biến thiên thì trong mạch xuất hiện <b>dòng điện cảm ứng</b>. Dòng này chỉ tồn tại trong lúc từ thông còn biến thiên.</div>
<ul>
<li>Ba cách làm ${Phi} biến thiên: đổi ${m('B')} (nam châm lại gần, ra xa) · đổi ${m('S')}&nbsp;(kéo dãn khung) · đổi ${al}&nbsp;(quay khung).</li>
</ul></div>
${ktn([2])}
<h3><i>3</i>Chiều dòng điện cảm ứng: định luật Lenz</h3>${tag('2·3')}
<div class="tt-ly">
<div class="chot"><div class="nhan">Định luật Lenz</div>Dòng điện cảm ứng có chiều sao cho từ trường do nó sinh ra chống lại sự biến thiên của từ thông qua mạch kín: từ thông tăng thì chống tăng, giảm thì chống giảm.</div>
</div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>${Phi} tăng (nam châm lại gần): ${Bc} ngược chiều ${vB} ngoài, vòng dây đẩy nam châm ra.</li>
<li>${Phi} giảm (nam châm rút ra): ${Bc} cùng chiều ${vB} ngoài, vòng dây kéo nam châm lại.</li>
<li>Mặt có đường sức cảm ứng đi ra là mặt Bắc. Chiều dòng: quy tắc nắm tay phải, ngón cái theo ${Bc}.</li>
<li>Mẹo nhớ: tiến thì đẩy · lùi thì kéo.</li>
</ul></div>${H.lenz()}</div>
<div class="tt-ly"><ul>
<li><b>Lenz là bảo toàn năng lượng:</b> nếu cuộn dây hút nam châm đang tiến vào, nam châm càng nhanh, dòng càng mạnh, tự tăng mà không ai tốn công: vô lí. Thực tế phải tốn công thắng lực cản; công đó biến thành điện năng.</li>
</ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 24mm"><div><ul style="margin-top:0">
<li><b>Thí nghiệm ống nhôm:</b> thả cùng lúc từ miệng một ống nhôm thẳng đứng một cục nam châm và một cục nhôm cùng hình dạng. Cục nhôm ra đáy ống gần như ngay; nam châm rơi chậm hơn rất nhiều.</li>
<li><b>Rút ra:</b> nam châm rơi làm từ thông qua thành ống biến thiên, sinh <b>dòng xoáy</b> (dòng cảm ứng khép kín trong khối kim loại). Theo Lenz, dòng này cản chuyển động: nguyên lí phanh từ.</li>
<li><b>Ứng dụng:</b> dynamo, máy phát điện (quay làm từ thông biến thiên); bếp từ (dòng xoáy làm đáy nồi nóng lên); phanh từ (không mòn má phanh).</li>
</ul></div>${H.ongNhom()}</div>
${ktn([3, 4])}
${foot(2)}</section>

<!-- TRANG 3: Faraday, thanh trượt, bẫy, bài toán mẫu -->
<section class="page">
${head('SUẤT ĐIỆN ĐỘNG CẢM ỨNG · BÀI TOÁN MẪU')}
<h3><i>1</i>Định luật Faraday</h3>${tag('3·1')}
<div class="tt-ly">
<div class="fx"><div class="ten">Suất điện động cảm ứng</div>
<div class="fxl">${m('|e_c|=\\left|\\dfrac{\\Delta\\Phi}{\\Delta t}\\right|\\qquad |e_c|=N\\left|\\dfrac{\\Delta\\Phi}{\\Delta t}\\right|\\qquad i=\\dfrac{|e_c|}{R}')}</div>
<ul class="dn"><li><span class="ky">${ec}</span><span>suất điện động cảm ứng&nbsp;(V)</span></li><li><span class="ky">${m('\\Delta\\Phi')}</span><span>độ biến thiên từ thông&nbsp;(Wb); cuộn ${m('N')} vòng: ${Phi} qua một vòng</span></li><li><span class="ky">${m('\\Delta t')}</span><span>thời gian biến thiên&nbsp;(s)</span></li><li><span class="ky">${m('i,\\ R')}</span><span>dòng cảm ứng&nbsp;(A), điện trở của mạch ${ng('Ω')}</span></li></ul></div>
<ul>
<li>Dấu trừ trong ${m('e_c=-\\dfrac{\\Delta\\Phi}{\\Delta t}')} chính là định luật Lenz. Mạch hở vẫn có ${ec}, không có dòng.</li>
</ul></div>
${ktn([5])}
<h3><i>2</i>Thanh kim loại trượt cắt đường sức</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>Thanh dài ${m('\\ell')} trượt đều với tốc độ ${m('v')} trên hai ray nối kín; ${vB}, thanh, ${m('\\vec v')} đôi một vuông góc.</li>
<li>Trong ${m('\\Delta t')}: ${nw(m('\\Delta S=\\ell v\\Delta t'))}, ${nw(m('\\Delta\\Phi=B\\ell v\\Delta t'))} nên ${nw(m('|e_c|=B\\ell v'))}.</li>
</ul></div>${H.thanhTruot()}</div>
<div class="tt-ly"><ul>
<li>Mạch có điện trở ${m('R')}: ${nw(m('I=\\dfrac{B\\ell v}{R}'))}, ${nw(m('P=I^2R'))}. Lực từ lên thanh ${nw(m('F=BI\\ell'))} ngược chiều chuyển động; muốn thanh trượt đều phải có lực kéo bằng ${m('F')}.</li>
</ul></div>
${ktn([6])}
<h3><i>3</i>Ba cái bẫy hay gặp</h3>${tag('3·3')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Từ thông lớn thì có dòng điện.”</b> Cần từ thông biến thiên. Vòng dây đứng yên trong từ trường đều rất mạnh không có dòng cảm ứng.</span></div>
<div class="trap"><span><b>“Từ trường cảm ứng luôn ngược chiều từ trường ngoài.”</b> Chỉ khi từ thông tăng. Từ thông giảm thì ${Bc} cùng chiều ${vB}, bù lại.</span></div>
<div class="trap"><span><b>“Thay thẳng cm², mWb, ms vào công thức.”</b> Phải đổi ra m², Wb, s trước; quên đổi làm kết quả lệch ${nw('10<sup>3</sup>–10<sup>4</sup>')} lần.</span></div></div>
<h3><i>4</i>Bài toán mẫu: khung dây, ${m('B')} tăng đều</h3>${tag('3·4')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 32mm"><div>
<p style="margin:0 0 1mm">Khung dây kín phẳng diện tích ${u('200', 'cm^2')}, điện trở ${Om('0{,}5')}, đặt trong từ trường đều, mặt khung vuông góc với đường sức. Cảm ứng từ tăng đều từ ${u('0{,}1', 'T')} đến ${u('0{,}5', 'T')} trong ${u('0{,}2', 's')}. Tính suất điện động cảm ứng và cường độ dòng điện trong khung.</p>
</div>${H.khungMau('B vào giấy, tăng đều.')}</div>
<div class="tt-ly"><ul>
<li><b>Lời giải:</b> ${nw(m('S=0{,}02\\ \\mathrm{m^2}'))}, ${nw(m('\\alpha=0^\\circ'))}: ${m('|\\Delta\\Phi|=(B_2-B_1)S=8\\cdot10^{-3}\\ \\mathrm{Wb}')}.</li>
<li>${nw(m('|e_c|=\\dfrac{8\\cdot10^{-3}}{0{,}2}=0{,}04\\ \\mathrm V'))}; ${nw(m('i=\\dfrac{0{,}04}{0{,}5}=0{,}08\\ \\mathrm A'))}.</li>
</ul></div>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot(`<b>1.</b> Viết công thức từ thông, đơn vị; ${al} là góc nào? Khi nào ${Phi} lớn nhất, bằng 0?`, 4)}
${cot('<b>2.</b> Khi nào trong mạch xuất hiện dòng điện cảm ứng? Kể ba cách làm từ thông biến thiên.', 4)}
${cot('<b>3.</b> Phát biểu định luật Lenz. Nam châm tiến lại hay lùi ra thì vòng dây đẩy hay kéo?', 4)}
${cot('<b>4.</b> Vì sao nam châm rơi trong ống nhôm lại chậm?', 3)}
${cot(`<b>5.</b> Viết định luật Faraday (một vòng, ${m('N')} vòng, dòng ${m('i')}). Dấu trừ nghĩa là gì?`, 4)}
${cot(`<b>6.</b> Thanh dài ${m('\\ell')} trượt với tốc độ ${m('v')} cắt đường sức: ${ec}, ${m('I')}, lực từ?`, 3)}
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
${thuThach([
    ['★', `Khung dây ${u('50', 'cm^2')} đặt vuông góc đường sức của từ trường đều ${u('B=0{,}4', 'T')}. Tính từ thông qua khung.`, 2],
    ['★★', `Cuộn dây 100&nbsp;vòng, từ thông qua mỗi vòng giảm đều từ ${u('4', 'mWb')} về 0 trong ${u('0{,}02', 's')}. Tính suất điện động cảm ứng trong cả cuộn.`, 2],
    ['★★★', `Khung kín một vòng, ${u('S=0{,}02', 'm^2')}, ${Om('R=0{,}5')}, trong từ trường đều ${u('B=0{,}5', 'T')}. Quay khung đều trong ${u('0{,}05', 's')} từ vị trí pháp tuyến song song ${vB} đến vị trí pháp tuyến vuông góc ${vB}. Tính ${m('i')} trung bình. Từ trường cảm ứng cùng hay ngược chiều ${vB} ngoài?`, 4],
  ])}
<h3><i>3</i>Mô phỏng PhET</h3>
${phet([['faradays-law', 'Định luật Faraday',
    '<div class="nd2">Kéo nam châm vào cuộn dây rồi để yên trong cuộn; đẩy vào, kéo ra lúc nhanh lúc chậm; bấm đảo cực rồi lặp lại. Tích ô Vôn kế để xem thêm.</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 2)]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT (B3–B11, E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Từ thông qua khung dây: góc của pháp tuyến ★</h3>${tag('7·1')}
${vdH('Phần I', `Khung dây dẫn phẳng hình tròn bán kính ${u('5{,}0', 'cm')} đặt trong từ trường đều ${u('B=0{,}40', 'T')}; mặt phẳng khung hợp với đường sức từ góc ${dg('30')}. Lấy ${nw(m('\\pi\\approx3{,}14'))}. Từ thông qua khung là`, H.khungD1(), 40, p1([u('3{,}14\\cdot10^{-3}', 'Wb'), u('2{,}72\\cdot10^{-3}', 'Wb'), u('1{,}57\\cdot10^{-3}', 'Wb'), u('0', 'Wb')]), 4)}
${tl('Phần III', `Khung dây chữ nhật ${nw(m('4{,}0\\ \\mathrm{cm}\\times6{,}0\\ \\mathrm{cm}'))} đặt trong từ trường đều ${u('B=0{,}045', 'T')}; mặt khung hợp với đường sức góc ${dg('30')}. Từ thông qua khung là ${nw(m('x\\cdot10^{-5}')+' Wb')}. Tìm ${m('x')}.`, lines(3) + p3())}
<h3><i>2</i>Dạng 2 · Chiều dòng điện cảm ứng theo định luật Lenz ★★</h3>${tag('7·2')}
${vd('Phần II', `Một vòng dây dẫn kín nằm trong mặt phẳng tờ giấy. Từ trường đều vuông góc với tờ giấy, hướng vào trong&nbsp;(⊗). Chiều kim đồng hồ xét khi nhìn từ phía người đọc.`
  + p2([`Khi độ lớn ${vB} tăng đều, từ trường cảm ứng ngược chiều từ trường ngoài.`,
        `Khi độ lớn ${vB} tăng đều, dòng điện cảm ứng chạy cùng ${kdh}.`,
        `Khi độ lớn ${vB} giảm đều, dòng điện cảm ứng chạy cùng ${kdh}.`,
        `Khi ${vB} không đổi nhưng rất lớn, trong vòng dây có dòng điện cảm ứng.`]), 4)}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<div class="fig-side" style="grid-template-columns:1fr 24mm">${tl('Phần I', `Thanh nam châm thẳng đứng, cực Bắc ở dưới, rơi theo trục về phía một vòng dây kín nằm ngang bên dưới. Lúc nam châm đang tới gần vòng dây, phát biểu nào đúng?`
  + p1(['Mặt trên của vòng dây là cực Bắc, vòng dây đẩy nam châm.', 'Mặt trên của vòng dây là cực Nam, vòng dây hút nam châm.', `Nhìn từ trên xuống, dòng cảm ứng chạy cùng ${kdh}.`, 'Chưa có dòng cảm ứng, vì nam châm chưa đi vào trong vòng.'], true), chon())}${H.roiTT()}</div>
<h3><i>3</i>Dạng 3 · Suất điện động, dòng cảm ứng khi ${m('B')} biến thiên ★★</h3>${tag('7·3')}
${vd('Phần III', `Khung dây dẫn kín hình vuông cạnh ${u('6{,}0', 'cm')}, điện trở ${Om('0{,}30')}, đặt trong từ trường đều, mặt khung vuông góc với đường sức. Cảm ứng từ giảm đều từ ${u('0{,}50', 'T')} xuống ${u('0{,}20', 'T')} trong ${u('15', 'ms')}. Cường độ dòng điện cảm ứng trong khung là bao nhiêu ampe? ${lt('Kết quả làm tròn đến chữ số hàng phần trăm.')}`, 4)}
${tl('Phần III', `Khung dây dẫn kín hình chữ nhật ${nw(m('5{,}0\\ \\mathrm{cm}\\times8{,}0\\ \\mathrm{cm}'))}, điện trở ${Om('0{,}40')}; pháp tuyến của khung hợp với ${vB} góc ${dg('60')}. Cảm ứng từ giảm đều từ ${u('0{,}80', 'T')} xuống ${u('0{,}20', 'T')} trong ${u('20', 'ms')}. Cường độ dòng điện cảm ứng trong khung là bao nhiêu ampe? ${lt('Kết quả làm tròn đến chữ số hàng phần trăm.')}`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Cuộn ${m('N')} vòng, quay khung đổi góc ${al} ★★★</h3>${tag('8·1')}
${vd('Phần II', `Cuộn dây dẹt 100&nbsp;vòng, diện tích mỗi vòng ${u('50', 'cm^2')}, điện trở cả cuộn ${Om('4{,}0')}, đặt trong từ trường đều ${u('B=0{,}40', 'T')}. Ban đầu mặt cuộn dây vuông góc với đường sức. Quay đều cuộn dây quanh trục nằm trong mặt cuộn, vuông góc với đường sức, trong ${u('0{,}050', 's')}, tới khi mặt cuộn hợp với đường sức góc ${dg('30')}.`
  + p2([`Lúc đầu, góc giữa pháp tuyến và ${vB} là ${dg('0')}.`,
        `Độ biến thiên từ thông qua một vòng có độ lớn ${u('1{,}0\\cdot10^{-3}', 'Wb')}.`,
        `Suất điện động cảm ứng trung bình trong cuộn dây là ${u('0{,}020', 'V')}.`,
        'Trong lúc quay, từ trường cảm ứng ngược chiều từ trường ngoài.']), 5)}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
${tl('Phần III', `Cuộn dây dẹt 150&nbsp;vòng, diện tích mỗi vòng ${u('40', 'cm^2')}, điện trở cả cuộn ${Om('7{,}0')}, đặt trong từ trường đều ${u('B=0{,}50', 'T')}. Ban đầu mặt cuộn vuông góc với đường sức; quay đều trong ${u('0{,}050', 's')} tới khi mặt cuộn hợp với đường sức góc ${dg('30')}. Cường độ dòng điện trung bình trong cuộn dây là bao nhiêu ampe? ${lt('Kết quả làm tròn đến chữ số hàng phần trăm.')}`, lines(4) + p3())}
<h3><i>5</i>Dạng 5 · Đọc đồ thị từ thông theo thời gian ★★★</h3>${tag('9·1')}
${vdH('Phần II', `Vòng dây dẫn kín điện trở ${Om('0{,}50')}; từ trường vuông góc mặt vòng, hướng vào trong tờ giấy&nbsp;(⊗); pháp tuyến chọn cùng chiều ${vB}. Từ thông qua vòng biến thiên như đồ thị.`, H.doThiD5(), 48, p2(['Trong đoạn&nbsp;(2) không có dòng điện cảm ứng.',
        `Cường độ dòng cảm ứng trong đoạn&nbsp;(1) là ${u('0{,}40', 'A')}.`,
        'Dòng cảm ứng trong đoạn&nbsp;(3) nhỏ hơn trong đoạn&nbsp;(1).',
        'Dòng cảm ứng trong đoạn&nbsp;(1) và đoạn&nbsp;(3) cùng chiều.']), 4)}
<div class="fig-side" style="grid-template-columns:1fr 46mm">${tl('Phần III', `Vòng dây dẫn kín điện trở ${Om('0{,}30')}; từ thông qua vòng biến thiên theo thời gian như đồ thị bên. Cường độ dòng điện cảm ứng trong khoảng ${u('0{,}10', 's')} – ${u('0{,}16', 's')} là bao nhiêu ampe? ${lt('Kết quả làm tròn đến chữ số hàng phần trăm.')}`, lines(3) + p3())}${H.doThiTT()}</div>
<h3><i>6</i>Bài tổng hợp: khung dây trong từ trường tăng rồi đứng yên</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1, 2, 3', `Khung dây dẫn kín hình vuông cạnh ${u('10', 'cm')}, điện trở ${Om('0{,}25')}, nằm trong mặt phẳng tờ giấy; từ trường đều vuông góc với tờ giấy, hướng vào trong&nbsp;(⊗). Cảm ứng từ tăng đều từ 0 đến ${u('0{,}50', 'T')} trong ${u('0{,}10', 's')}, sau đó giữ không đổi.`
  + p2([`Khi ${u('B=0{,}50', 'T')}, từ thông qua khung là ${u('5{,}0\\cdot10^{-3}', 'Wb')}.`,
        `Trong ${u('0{,}10', 's')} đầu, suất điện động cảm ứng là ${u('0{,}050', 'V')}.`,
        `Trong ${u('0{,}10', 's')} đầu, nhìn từ phía người đọc, dòng cảm ứng chạy cùng ${kdh}.`,
        `Sau khi ${m('B')} giữ không đổi, cường độ dòng cảm ứng trong khung là ${u('0{,}20', 'A')}.`]), lines(4))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: 5,4 &nbsp;|&nbsp; D2: A &nbsp;|&nbsp; D3: 0,15 &nbsp;|&nbsp; D4: 0,43 &nbsp;|&nbsp; D5: 0,67 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Sai</div>
${foot(9)}</section>`;
};
