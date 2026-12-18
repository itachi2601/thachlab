// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL11 Bài 20 · Điện thế (lesson 39).
// Nội dung theo content/lesson-samples/l11-dien-the/theory.src.html (bản khớp SGK KNTT 17/12: mục II.1–II.4, hai thí nghiệm, hai bẫy,
// Câu 1–7 tl-quiz, bài toán mẫu hai bản 2 cm – 120 V, thử thách, PhET charges-and-fields) + scripts/data/bai-tap-mau/39.json (5 dạng).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai20.mjs → out/ruot-tap-vl11-bai20-tomtat.pdf
import { hinhL11b20 as H } from './hinh-l11-bai20.mjs';

export const traTT = 'công lực điện 1·1 · điện thế 1·2 · hiệu điện thế 2·1 · vôn kế 2·2 · U = Ed 2·3 · bẫy 3·1 · bài toán mẫu 3·2 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (x, d) => nw(m(`${x}\\ \\mathrm{${d}}`));
  const e19 = nw(m('e=1{,}6\\cdot10^{-19}\\ \\mathrm C'));
  const eV = nw(m('1\\ \\mathrm{eV}=1{,}6\\cdot10^{-19}\\ \\mathrm J'));
  const VM = m('V_M'), UMN = m('U_{MN}'), AMN = m('A_{MN}');
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (Câu 1–7), không in đáp án
  const ktn = ktnTu({
    1: { de: `Đặt ${m('q_1=2\\ \\mu\\mathrm C')} tại M thì thế năng là ${u('40', '\\mu J')}. Bỏ ${m('q_1')}, đặt ${m('q_2=-3\\ \\mu\\mathrm C')} vào đúng M. Điện thế tại M và thế năng của ${m('q_2')} là`,
      ops: [`${u('20', 'V')}; ${u('-60', '\\mu J')}`, `${u('-20', 'V')}; ${u('+60', '\\mu J')}`, `${u('20', 'V')}; ${u('60', '\\mu J')}`, `${u('-13{,}3', 'V')}; ${u('40', '\\mu J')}`] },
    2: { de: `Một electron đi từ M (${m('V_M=10\\ \\mathrm V')}) đến N (${m('V_N=60\\ \\mathrm V')}); ${e19}. Công của lực điện là`,
      ops: [u('-8{,}0\\cdot10^{-18}', 'J'), u('+1{,}12\\cdot10^{-17}', 'J'), u('-1{,}12\\cdot10^{-17}', 'J'), u('+8{,}0\\cdot10^{-18}', 'J')] },
    3: { de: `Cũng thí nghiệm khay nước muối (${m('E=60\\ \\mathrm{V/m}')}, mốc 0 V ở lá âm), đặt que đỏ ở ${m('x=9\\ \\mathrm{cm}')}. Vôn kế chỉ khoảng`,
      ops: [u('0{,}54', 'V'), u('5{,}4', 'V'), u('54', 'V'), u('6{,}0', 'V')] },
    4: { de: 'Bạn Nam nói: “Đặt một electron vào M thì điện thế tại M thành âm.” Nhận xét nào đúng?',
      ops: [`Nam đúng, vì ${m('V=W/q')} mà ${m('q')} âm nên ${m('V')} phải âm.`, 'Nam đúng, điện thế luôn cùng dấu điện tích đặt vào.', 'Nam sai, vì điện thế luôn dương.', 'Nam sai, điện thế do điện trường và mốc quyết định.'], doc: true },
    5: { de: `Điện trường đều ${m('E=1000\\ \\mathrm{V/m}')}. Đoạn ${m('MN=5\\ \\mathrm{cm}')} hợp với đường sức góc ${m('60^\\circ')}, N lệch về phía chiều đường sức so với M. ${UMN} bằng`,
      ops: [u('50', 'V'), u('43{,}3', 'V'), u('25', 'V'), u('0', 'V')] },
    6: { de: `Cùng đề mẫu, electron đi từ M (${m('30\\ \\mathrm V')}) tới bản dương. Công của lực điện là`,
      ops: [u('-1{,}44\\cdot10^{-17}', 'J'), u('+1{,}44\\cdot10^{-17}', 'J'), u('+4{,}8\\cdot10^{-18}', 'J'), u('+1{,}92\\cdot10^{-17}', 'J')] },
    7: { de: `Cùng đề mẫu nhưng chọn mốc điện thế ở <b>bản dương</b>. Điện thế tại M và hiệu điện thế ${m('U_{+-}=V_+-V_-')} là`,
      ops: [`${u('-90', 'V')}; ${u('120', 'V')}`, `${u('30', 'V')}; ${u('120', 'V')}`, `${u('90', 'V')}; ${u('-120', 'V')}`, `${u('-90', 'V')}; ${u('0', 'V')}`] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, công lực điện, điện thế -->
<section class="page">
${head('BÀI 20 · ĐIỆN THẾ', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Viết và giải thích ${m('V_M=\\dfrac{W_M}{q}')} và ${m('U_{MN}=V_M-V_N=\\dfrac{A_{MN}}{q}')}</div>
<div style="margin:.3mm 0"><span class="ck"></span>Phân biệt <b>điện thế</b> (của một điểm) với <b>thế năng</b> (của một điện tích)</div>
<div style="margin:.3mm 0"><span class="ck"></span>Dùng ${m('U=Ed')} trong điện trường đều, biết ${m('d')} đo <b>dọc đường sức</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Giải thích vì sao chim đậu trên dây điện cao thế mà không bị giật</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Đàn chim sẻ đậu trên dây truyền tải ${u('500', 'kV')}, rỉa lông bình thản; người đứng dưới đất chạm vào dây thì chết ngay. Chim không bị giật, chủ yếu là vì</p>
<div class="opt"><span class="b">A</span><span>lông và chân chim cách điện hoàn toàn</span></div>
<div class="opt"><span class="b">B</span><span>điện chỉ chạy trong lõi dây, không ra tới mặt dây</span></div>
<div class="opt"><span class="b">C</span><span>hai chân gần như cùng điện thế, giữa chúng hầu như không có hiệu điện thế</span></div>
<div class="opt"><span class="b">D</span><span>dây truyền tải có điện thế thấp hơn ổ cắm trong nhà</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.chimDay()}</div>
<h3><i>3</i>Công của lực điện (nhắc lại Bài 19)</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Công của lực điện <b>không phụ thuộc đường đi</b>, chỉ phụ thuộc điểm đầu và điểm cuối, giống công của trọng lực khi trượt dốc.</li>
<li>Điện trường đều: ${m('A_{MN}=qEd')}, ${m('d')} là hình chiếu <b>có dấu</b> của MN lên chiều đường sức.</li>
<li>Công bằng độ giảm thế năng: ${m('A_{MN}=W_M-W_N')}.</li>
</ul></div>${H.duongDi('Đi thẳng (liền) hay đi cong (đứt) từ M đến N: công như nhau.')}</div>
<h3><i>4</i>Điện thế: thế năng của một culông</h3>${tag('1·2')}
<div class="fx"><div class="ten">Điện thế tại điểm M</div>
<div class="fxl">${m('V_M=\\dfrac{W_M}{q}=\\dfrac{A_{M\\infty}}{q}\\qquad W_M=qV_M')}</div>
<ul class="dn"><li><span class="ky">${VM}</span><span>điện thế tại M (V); ${m('1\\ \\mathrm V=1\\ \\mathrm{J/C}')}</span></li><li><span class="ky">${m('W_M')}</span><span>thế năng của điện tích ${m('q')} đặt tại M (J)</span></li><li><span class="ky">${m('A_{M\\infty}')}</span><span>công lực điện đưa ${m('q')} từ M ra vô cực (J)</span></li></ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li>Điện thế đặc trưng cho điện trường tại M về khả năng tạo ra thế năng; là của <b>điểm</b>, <b>không phụ thuộc</b> ${m('q')} đặt vào.</li>
<li><b>Mốc</b> ${m('V=0')}: thường chọn Trái Đất hoặc vô cực. Chọn mốc khác (một bản cực) thì thay ${m('A_{M\\infty}')} bằng công đưa ${m('q')} từ M tới mốc.</li>
<li>Đại lượng đại số; mốc ở vô cực: điện tích nguồn ${m('Q\\gt0')} cho ${m('V\\gt0')}, ${m('Q\\lt0')} cho ${m('V\\lt0')}.</li>
</ul></div>${H.bacThang('Quả bóng hay cái tủ đặt lên bậc trên cùng: độ cao h của bậc vẫn vậy.')}</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: hiệu điện thế, vôn kế, U = Ed, thí nghiệm nước muối -->
<section class="page">
${head('HIỆU ĐIỆN THẾ · LIÊN HỆ U = Ed')}
<h3><i>1</i>Hiệu điện thế</h3>${tag('2·1')}
<div class="fx"><div class="ten">Hiệu điện thế giữa M và N</div>
<div class="fxl">${m('U_{MN}=V_M-V_N=\\dfrac{A_{MN}}{q}\\qquad A_{MN}=qU_{MN}')}</div>
<ul class="dn"><li><span class="ky">${UMN}</span><span>hiệu điện thế (điện áp) giữa M và N (V)</span></li><li><span class="ky">${AMN}</span><span>công lực điện khi ${m('q')} đi từ M đến N (J)</span></li></ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li>Đổi thứ tự thì đổi dấu: ${m('U_{NM}=-U_{MN}')}.</li>
<li>Theo chiều đường sức, điện thế <b>giảm dần</b>.</li>
<li>Đổi mốc: mọi ${m('V')} đổi, còn ${m('U')} giữ nguyên.</li>
<li>Electron: ${m('q=-e')}, ${e19}; giữ đủ dấu của ${m('q')} và ${m('U')}.</li>
<li>${eV}: năng lượng electron nhận khi đi qua hiệu điện thế 1 V.</li>
<li><b>Vì sao ${m('V_M-V_N=A_{MN}/q')}?</b> Công không phụ thuộc đường đi nên đi M → ∞ bằng đi M → N → ∞: ${m('A_{M\\infty}=A_{MN}+A_{N\\infty}')}; chia hai vế cho ${m('q')}.</li>
<li>Lưới điện Việt Nam: dưới 1 kV là hạ thế, từ 1 đến 66 kV là trung thế, trên 66 kV là cao thế.</li>
</ul></div>${H.dangThe('Nét đứt: đường đẳng thế, vuông góc đường sức.')}</div>
<h3><i>2</i>Thí nghiệm: vôn kế chỉ đo được “hiệu”</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> pin 1,5 V và vôn kế số. Lần 1: que đỏ chạm cực (+), que đen chạm cực (−). Lần 2: đổi hai que. Lần 3: hai que chạm hai điểm trên cùng một dây đồng nối cực (+).</li>
<li><b>Số đọc:</b> lần 1: ${u('1{,}5', 'V')}; lần 2: ${u('-1{,}5', 'V')}; lần 3: ${u('0{,}00', 'V')}.</li>
<li><b>Rút ra:</b> vôn kế hiện V<sub>đỏ</sub> − V<sub>đen</sub> (que đỏ trừ que đen), tức đo ${m('U')} giữa hai điểm, không đo ${m('V')} của một điểm. Hai điểm trên cùng dây dẫn: ${m('U\\approx0')}.</li>
</ul></div>${H.vonKe()}</div>
${ktn([2])}
<h3><i>3</i>Liên hệ U = Ed trong điện trường đều</h3>${tag('2·3')}
<div class="fx"><div class="ten">Ghép ${m('A_{MN}=qEd')} và ${m('A_{MN}=qU_{MN}')}</div>
<div class="fxl">${m('U=Ed\\qquad E=\\dfrac{U}{d}')}</div>
<ul class="dn"><li><span class="ky">${m('E')}</span><span>cường độ điện trường đều (V/m, cùng nghĩa N/C)</span></li><li><span class="ky">${m('d')}</span><span>hình chiếu có dấu của MN lên chiều đường sức (m); MN vuông góc đường sức thì ${m('U=0')}</span></li></ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Thí nghiệm khay nước muối:</b> hai lá đồng song song cách ${u('10', 'cm')}, nối nguồn ${u('6{,}0', 'V')}. Que đen chạm lá âm (0 V), que đỏ nhúng cách lá âm ${m('x')}.</li>
<li><b>Rút ra:</b> ${m('V')} tăng đều theo ${m('x')}; ${m('V/x\\approx U/d=60\\ \\mathrm{V/m}')}: điện trường gần như đều. Di que đỏ song song lá đồng, số chỉ gần như không đổi: đường song song bản cực là <b>đường đẳng thế</b>.</li>
</ul></div>${H.hinhChieu('MN xiên góc α với đường sức; đoạn ghi dấu ? là hình chiếu.')}</div>
<div class="tt-ly"><ul style="margin-top:0"><li><b>Sai số:</b> trung bình ${m('V/x\\approx59{,}9\\ \\mathrm{V/m}')}; lệch 0,02–0,04 V do đọc vị trí que đỏ (±1 mm), lá đồng không thật phẳng, nồng độ muối không đều. Sát mép lá đồng đường sức cong nên chỉ đo ở giữa khay.</li></ul></div>
<table class="gon"><tr><th>${m('x')} (cm)</th><th>2</th><th>4</th><th>6</th><th>8</th></tr>
<tr><td>${m('V')} (V)</td><td>1,18</td><td>2,43</td><td>3,57</td><td>4,84</td></tr>
<tr><td>${m('V/x')} (V/m)</td><td>59,0</td><td>60,8</td><td>59,5</td><td>60,5</td></tr></table>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: hai cái bẫy, bài toán mẫu, đời sống -->
<section class="page">
${head('HAI CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Hai cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Đặt electron vào thì điện thế âm.”</b> ${m('q')} âm thì ${m('W')} cũng đổi dấu, tỉ số ${m('W/q')} không đổi. Điện thế là của <b>điểm</b>; điện tích đặt vào chỉ quyết định thế năng ${m('W=qV')}.</span></div>
<div class="trap"><span><b>“${m('U')} = ${m('E')} nhân độ dài MN.”</b> Chỉ đúng khi MN dọc đường sức. MN xiên góc ${m('\\alpha')} với đường sức: ${m('d=MN\\cos\\alpha')}; MN vuông góc đường sức thì ${m('U=0')}.</span></div></div>
${ktn([4, 5])}
<div class="vd"><b>Đời sống:</b> khi sửa đường dây đang mang điện, nhân viên điện lực làm “đẳng thế” với dây, như con chim ở phần Dự đoán.</div>
<h3><i>2</i>Bài toán mẫu: hai bản song song</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin-top:0">Hai bản kim loại phẳng song song cách nhau ${u('2', 'cm')}, nối với nguồn ${u('120', 'V')}; mốc điện thế ở bản âm; ${e19}. a) Tính ${m('E')} giữa hai bản. b) Tính điện thế tại M cách bản âm ${u('0{,}5', 'cm')}. c) Electron đi từ bản âm sang bản dương: tính công lực điện (J và eV).</p>
<ul>
<li>a) Hai bản song song: điện trường đều; ${m('E=U/d=120/0{,}02=6000\\ \\mathrm{V/m}')}.</li>
<li>b) Từ M tới bản âm cùng chiều đường sức, ${m('d=+0{,}005\\ \\mathrm m')}: ${m('V_M-0=Ed=30\\ \\mathrm V')}.</li>
<li>c) ${m('U=0-120=-120\\ \\mathrm V')}; ${m('A=qU=(-1{,}6\\cdot10^{-19})(-120)=1{,}92\\cdot10^{-17}\\ \\mathrm J=120\\ \\mathrm{eV}')}.</li>
<li>Tự kiểm: ${VM} nằm giữa 0 và 120 V, nhỏ vì M gần bản âm; electron bị hút về bản dương nên công dương.</li>
</ul></div>${H.banMau()}</div>
<table class="gon"><tr><th style="width:62mm">Câu trong đề</th><th>Dữ liệu → kiến thức</th></tr>
<tr><td>“hai bản phẳng song song”</td><td>điện trường đều → dùng ${m('U=Ed')}</td></tr>
<tr><td>“cách nhau 2 cm, nguồn 120 V”</td><td>${m('d=0{,}02\\ \\mathrm m')}, ${m('U=120\\ \\mathrm V')} → ${m('E=U/d')}</td></tr>
<tr><td>“mốc ở bản âm”</td><td>${m('V_-=0')}, ${m('V_+=120\\ \\mathrm V')}</td></tr>
<tr><td>“electron đi từ bản âm sang bản dương”</td><td>${m('q=-e')}, ${m('A=qU')} với ${m('U')} = V<sub>đầu</sub> − V<sub>cuối</sub></td></tr></table>
${ktn([6, 7])}
<div class="vd"><b>Bugi xe máy:</b> hai điện cực cách ${u('0{,}8', 'mm')}, ${m('U')} cỡ hàng chục nghìn vôn nên ${m('E=U/d')} cỡ hàng chục triệu V/m, đủ đánh thủng không khí thành tia lửa.</div>
<div class="vd"><b>Điện tâm đồ:</b> máy đo hiệu điện thế cỡ milivôn giữa các điện cực dán trên ngực.</div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Công của lực điện phụ thuộc gì, không phụ thuộc gì? Viết công thức trong điện trường đều.', 4)}
${cot('<b>2.</b> Định nghĩa điện thế, công thức, đơn vị, mốc.', 5)}
${cot('<b>3.</b> Hiệu điện thế liên hệ với điện thế và với công của lực điện thế nào?', 4)}
${cot('<b>4.</b> Điện thế thay đổi thế nào dọc theo đường sức? Vôn kế đo đại lượng nào?', 4)}
${cot('<b>5.</b> Điện thế và thế năng khác nhau chỗ nào?', 4)}
${cot(`<b>6.</b> Hệ thức giữa ${m('E')} và ${m('U')}; nghĩa của ${m('d')} khi MN xiên với đường sức.`, 4)}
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
    ['★', `Gần mặt đất có điện trường ${m('E=120\\ \\mathrm{V/m}')} hướng thẳng xuống, coi là đều. Chọn mốc điện thế ở mặt đất, tính điện thế tại điểm cao ${u('4', 'm')}.`, 2],
    ['★★', `Ở bài toán mẫu hai bản song song, electron rời bản âm với vận tốc bằng 0. Tính tốc độ của electron khi tới bản dương; ${e19}, ${nw(m('m_e=9{,}1\\cdot10^{-31}\\ \\mathrm{kg}'))}.`, 0],
  ])}${'<div class="lg"></div>'.repeat(3)}${thuThach([
    ['★★★', `Hai bản của bài toán mẫu đặt nằm ngang. Hạt bụi tích điện âm, ${nw(m('m=9{,}8\\cdot10^{-13}\\ \\mathrm{kg}'))}, lơ lửng giữa hai bản; ${nw(m('g=9{,}8\\ \\mathrm{m/s^2}'))}. Bản nào phải ở trên? Hạt thừa bao nhiêu electron?`, 0],
  ])}${'<div class="lg"></div>'.repeat(3)}
<h3><i>3</i>Mô phỏng PhET</h3>
${phet([['charges-and-fields', 'Điện tích và điện trường', `<div style="margin:.6mm 0 0">Kéo một điện tích dương vào sân, bật “Hiệu thế”. Đặt dụng cụ đo điện thế ở hai điểm A, B (A gần điện tích hơn) rồi lấy hiệu hai số chỉ.</div>${wl('Dự đoán: V<sub>A</sub> lớn hay nhỏ hơn V<sub>B</sub>?', 1)}${wl('Thấy:', 1)}`]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Công của lực điện và độ giảm thế năng ★</h3>${tag('7·1')}
${vd('Phần I', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Điện tích ${m('q=+2{,}0\\ \\mu\\mathrm C')} đi từ M đến N theo một đường cong bất kì trong điện trường đều ${m('E=3000\\ \\mathrm{V/m}')}. Hình chiếu của MN lên đường sức dài ${u('4{,}0', 'cm')}, N lệch theo chiều đường sức so với M. Công của lực điện ${AMN} là</div>${H.duongD1('Đi cong hay đi thẳng: hình chiếu vẫn là 4,0 cm.')}</div>`
  + p1([u('2{,}4\\cdot10^{-4}', 'J'), u('-2{,}4\\cdot10^{-4}', 'J'), u('2{,}4\\cdot10^{-2}', 'J'), `0, vì đi theo đường cong.`]), 2)}
${tl('Phần I', `Điện tích ${m('q=-3{,}0\\ \\mu\\mathrm C')} đi từ M đến N trong điện trường đều ${m('E=2000\\ \\mathrm{V/m}')}; N lệch <b>ngược</b> chiều đường sức ${u('5{,}0', 'cm')} so với M. Thế năng điện của ${m('q')}`
  + p1([`tăng ${u('3{,}0\\cdot10^{-4}', 'J')}.`, `giảm ${u('3{,}0\\cdot10^{-4}', 'J')}.`, `tăng ${u('3{,}0\\cdot10^{-2}', 'J')}.`, 'không đổi.']), lines(2) + chon())}
<h3><i>2</i>Dạng 2 · Điện thế của một điểm, đổi điện tích đặt vào ★</h3>${tag('7·2')}
${vd('Phần II', `Quanh một quả cầu tích điện, chọn mốc điện thế ở vô cực. Điện tích thử ${m('q_1=+2{,}0\\ \\mathrm{nC}')} đặt tại M có thế năng điện ${u('3{,}0\\cdot10^{-7}', 'J')}. Điện thế tại điểm N là ${u('60', 'V')}.`
  + p2([`Điện thế tại M bằng ${u('150', 'V')}.`,
        'Quả cầu tích điện âm.',
        `Bỏ ${m('q_1')}, đặt ${m('q_2=-4{,}0\\ \\mathrm{nC}')} vào M thì điện thế tại M đổi thành ${u('-150', 'V')}.`,
        `Thế năng của ${m('q_2=-4{,}0\\ \\mathrm{nC}')} khi đặt tại N bằng ${u('-2{,}4\\cdot10^{-7}', 'J')}.`]), 4)}
${tl('Phần III', `Chọn mốc điện thế ở vô cực. Điện tích ${m('q_1=+5{,}0\\ \\mathrm{nC}')} đặt tại M có thế năng ${u('4{,}0\\cdot10^{-7}', 'J')}. Bỏ ${m('q_1')}, đặt ${m('q_2=-2{,}0\\ \\mathrm{nC}')} vào M. Thế năng của ${m('q_2')} tại M là ${m('x\\cdot10^{-7}\\ \\mathrm J')}. Tìm ${m('x')}.`, lines(2) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Hiệu điện thế và công A = qU với electron; đơn vị eV ★★</h3>${tag('8·1')}
${vd('Phần III', `Chọn mốc điện thế ở Trái Đất. Điện thế tại A là ${u('+45', 'V')}, tại B là ${u('+15', 'V')}; ${e19}, ${eV}. Một electron đi từ A đến B. Công của lực điện bằng bao nhiêu eV?`, 3)}
${tl('Phần I', `Một electron đi từ M (${m('V_M=-20\\ \\mathrm V')}) đến N (${m('V_N=40\\ \\mathrm V')}); ${e19}. Công của lực điện là`
  + p1([u('+9{,}6\\cdot10^{-18}', 'J'), u('-9{,}6\\cdot10^{-18}', 'J'), u('+3{,}2\\cdot10^{-18}', 'J'), u('-3{,}2\\cdot10^{-18}', 'J')]), lines(2) + chon())}
<h3><i>4</i>Dạng 4 · U = Ed: hình chiếu dọc đường sức ★★</h3>${tag('8·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Hai bản kim loại phẳng song song cách nhau ${u('6{,}0', 'cm')}, hiệu điện thế ${u('240', 'V')}; điện trường giữa hai bản coi là đều. Tam giác MNP vuông tại P nằm giữa hai bản: MP song song với đường sức, đi từ M đến P cùng chiều đường sức; ${m('MN=5{,}0\\ \\mathrm{cm}')}, ${m('NP=4{,}0\\ \\mathrm{cm}')}.</div>${H.tamD4()}</div>`
  + p2([`Cường độ điện trường giữa hai bản bằng ${u('4000', 'V/m')}.`,
        `${m('U_{MN}=E\\cdot MN=200\\ \\mathrm V')}.`,
        `${m('U_{NP}=160\\ \\mathrm V')}.`,
        `Mặt đẳng thế nằm về phía bản âm so với M, có hiệu điện thế với M bằng ${u('60', 'V')}, cách M ${u('1{,}5', 'cm')}.`]), 5)}
${tl('Phần III', `Điện trường đều ${m('E=2500\\ \\mathrm{V/m}')}. Đoạn ${m('MN=8{,}0\\ \\mathrm{cm}')} hợp với đường sức góc ${m('30^\\circ')}, N lệch theo chiều đường sức so với M. ${UMN} bằng bao nhiêu vôn? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, lines(2) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Hai bản song song: điện thế một điểm, công, đổi mốc ★★★</h3>${tag('9·1')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Hai bản kim loại phẳng song song cách nhau ${u('5{,}0', 'cm')}, nối với nguồn ${u('150', 'V')}: bản A nối cực dương, bản B nối cực âm. Điểm M giữa hai bản, cách bản B ${u('1{,}5', 'cm')}. Chọn mốc điện thế ở bản A; ${e19}.</div>${H.banD5()}</div>`
  + p2([`Cường độ điện trường giữa hai bản bằng ${u('3000', 'V/m')}.`,
        `Điện thế tại M bằng ${u('+45', 'V')}.`,
        `Công của lực điện khi một electron đi từ bản B đến M bằng ${u('+45', 'eV')}.`,
        `Chọn lại mốc ở bản B thì điện thế tại M bằng ${u('45', 'V')} và công ở ý c) thay đổi.`]), 5)}
${tl('Phần III', `Hai bản kim loại phẳng song song cách nhau ${u('4{,}0', 'cm')}, hiệu điện thế ${u('200', 'V')}. Chọn mốc điện thế ở bản dương. Điểm M giữa hai bản, cách bản âm ${u('1{,}0', 'cm')}. Điện thế tại M bằng bao nhiêu vôn?`, lines(3) + p3())}
<h3><i>6</i>Bài tổng hợp: hai bản song song</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1, 3, 4, 5', `Hai bản kim loại phẳng song song cách nhau ${u('4{,}0', 'cm')}, hiệu điện thế ${u('100', 'V')}; mốc điện thế ở bản âm. Điểm M cách bản âm ${u('1{,}0', 'cm')}, điểm N cách bản âm ${u('3{,}0', 'cm')}, MN song song với đường sức; ${e19}.`
  + p2([`Cường độ điện trường giữa hai bản bằng ${u('2500', 'V/m')}.`,
        `Điện thế tại M bằng ${u('25', 'V')}.`,
        `Công của lực điện khi một electron đi từ M đến N bằng ${u('-8{,}0\\cdot10^{-18}', 'J')}.`,
        `Điện tích ${m('q=+2{,}0\\ \\mathrm{nC}')} đi từ N về M theo một đường cong bất kì thì thế năng điện của nó tăng ${u('1{,}0\\cdot10^{-7}', 'J')}.`]), lines(5))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: B &nbsp;|&nbsp; D2: −1,6 &nbsp;|&nbsp; D3: A &nbsp;|&nbsp; D4: 173 &nbsp;|&nbsp; D5: −150 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Sai</div>
${foot(9)}</section>`;
};
