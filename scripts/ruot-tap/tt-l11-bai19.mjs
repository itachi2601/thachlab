// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL11 Bài 19 · Thế năng điện (lesson 38).
// Nội dung theo content/lesson-samples/l11-the-nang-dien/theory.src.html (mục 1–6, ba bẫy, bài toán mẫu, 7 câu tl-quiz, thử thách) + scripts/data/bai-tap-mau/38.json (4 dạng).
// Bài không có PhET → QR trỏ clip thí nghiệm khay nước muối của bài (lesson-clips, kiểm 200 ngày 18/12/2026).
// Đáp số tự làm / tổng hợp tính bằng Python 18/12/2026 (e = 1,6·10⁻¹⁹ C; mₑ = 9,1·10⁻³¹ kg; mₚ = 1,67·10⁻²⁷ kg).
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai19.mjs → out/ruot-tap-vl11-bai19-tomtat.pdf
import { hinhL11b19 as H } from './hinh-l11-bai19.mjs';

export const traTT = 'công A = qEd 1·1 · không phụ thuộc đường đi 2·1 · thế năng 2·2 · thí nghiệm 2·3 · công và thế năng 3·1 · bẫy 3·2 · bài toán mẫu 3·3 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const vE = m('\\vec E');
  const qe = nw(m('q_e=-1{,}6\\cdot10^{-19}\\ \\mathrm C'));
  const qp = nw(m('q_p=+1{,}6\\cdot10^{-19}\\ \\mathrm C'));
  const me = nw(m('m_e=9{,}1\\cdot10^{-31}\\ \\mathrm{kg}'));
  const J = (a, n) => nw(m(`${a}\\cdot10^{${n}}\\ \\mathrm J`));
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (Câu 1–7), không in đáp án
  const ktn = ktnTu({
    1: { de: `Electron (${qe}) đi ${nw('2 cm')} ngược chiều đường sức trong điện trường đều ${nw(m('E=1000\\ \\mathrm{V/m}'))}. Công của lực điện:`, ops: [J('-3{,}2', -18), J('+3{,}2', -18), m('0'), J('+3{,}2', -16)] },
    2: { de: `Chọn mốc thế năng ở bản âm. Một electron đặt cách bản âm ${nw('2 cm')} trong điện trường đều có thế năng điện:`, ops: ['dương, vì nó nằm cao hơn mốc.', 'bằng 0, vì electron chưa chuyển động.', 'không xác định, vì còn tuỳ đường đi về mốc.', `âm, vì ${m('q<0')} nên ${m('qEd<0')}.`], doc: true },
    3: { de: `Điện tích đi từ M đến N, lực điện sinh công ${nw(m('A_{MN}=+2\\ \\mathrm{mJ}'))}. Thế năng điện của nó:`, ops: ['giảm 2 mJ, vì công dương lấy thế năng.', 'tăng 2 mJ, vì công dương thêm thế năng.', 'không đổi, vì công không phụ thuộc đường đi.', 'tăng hay giảm còn tuỳ mốc thế năng.'], doc: true },
    4: { de: `Điện trường đều ${nw(m('E=2000\\ \\mathrm{V/m}'))}. Proton đi đoạn MN dài ${nw('5 cm')}, MN hợp với chiều đường sức góc ${m('60^\\circ')}. Công của lực điện:`, ops: [J('1{,}6', -17), J('1{,}39', -17), J('8{,}0', -18), m('0')] },
    5: { de: 'Đổi mốc thế năng từ bản âm sang bản dương rồi tính lại cho electron đi từ M đến N. Đại lượng nào không đổi?', ops: [m('W_M'), m('W_M-W_N'), m('W_M+W_N'), m('W_N')] },
    6: { de: `Electron ở bài toán mẫu đi từ M lên điểm K cao hơn M ${nw('0,5 cm')}, theo một đường cong dài ${nw('7 cm')}. Công của lực điện:`, ops: [J('1{,}6', -18), J('2{,}24', -17), J('-1{,}6', -18), `${m('0')}, vì đường cong không dọc đường sức`] },
    7: { de: 'Vẫn bài toán mẫu, nhưng chọn mốc thế năng ở bản dương. Thế năng của electron tại M là', ops: [J('-3{,}2', -18), J('+3{,}2', -18), J('-9{,}6', -18), J('+9{,}6', -18)] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, công của lực điện -->
<section class="page">
${head('BÀI 19 · THẾ NĂNG ĐIỆN', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Tính công của lực điện ${m('A=qEd')}, đặt đúng <b>dấu</b> của ${m('q')} và ${m('d')}</div>
<div style="margin:.3mm 0"><span class="ck"></span>Nêu ý nghĩa <b>thế năng điện</b>, biết chọn mốc và tính ${m('W_M')}</div>
<div style="margin:.3mm 0"><span class="ck"></span>Dùng ${m('A_{MN}=W_M-W_N')} nối công, thế năng và động năng</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Máy lọc không khí: hạt bụi mang điện âm bị tấm thu hút về. Hai hạt bụi giống hệt cùng rời đầu kim, cùng bám vào N: một bay thẳng, một lượn cong. Chỉ xét lực điện, công của lực điện làm mỗi hạt đi từ đầu kim tới N thì:</p>
<div class="opt"><span class="b">A</span><span>Hạt bay cong lớn hơn, vì đi quãng dài hơn</span></div>
<div class="opt"><span class="b">B</span><span>Hạt bay thẳng lớn hơn, vì đi đúng hướng lực hút</span></div>
<div class="opt"><span class="b">C</span><span>Bằng nhau, vì cùng đầu, cùng cuối</span></div>
<div class="opt"><span class="b">D</span><span>Hạt bay cong bằng 0, vì không đi theo hướng lực</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.hatBui()}</div>
<h3><i>3</i>Công của lực điện trong điện trường đều</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li>Điện trường đều (giữa hai bản phẳng tích điện trái dấu): lực ${m('\\vec F=q\\vec E')} không đổi về hướng và độ lớn.</li>
<li>${m('d>0')}: hình chiếu cùng chiều đường sức; ${m('d<0')}: ngược chiều; đi vuông góc đường sức: ${m('d=0')}, ${m('A=0')}.</li>
<li>Đoạn dài ${m('s')} hợp với chiều đường sức góc ${m('\\alpha')}: ${m('d=s\\cos\\alpha')}.</li>
</ul></div>${H.hinhChieu('Đoạn d là hình chiếu của MN lên đường sức.')}</div>
<div class="fx"><div class="ten">Công của lực điện trong điện trường đều</div>
<div class="fxl">${m('A_{MN}=qEd')}</div>
<ul class="dn"><li><span class="ky">${m('A_{MN}')}</span><span>công của lực điện khi ${m('q')} đi từ M đến N (J)</span></li><li><span class="ky">${m('q')}</span><span>điện tích di chuyển (C), lấy cả dấu</span></li><li><span class="ky">${m('E')}</span><span>cường độ điện trường đều (V/m)</span></li><li><span class="ky">${m('d')}</span><span>độ dài đại số hình chiếu của MN lên một đường sức (m)</span></li></ul>
<div>Proton: ${qp} · electron: ${qe}</div></div>
<div class="vd"><b>Ví dụ:</b> proton đi đoạn MN dài ${nw('5 cm')}, hình chiếu lên đường sức ${nw('3 cm')} cùng chiều, ${nw(m('E=1000\\ \\mathrm{V/m}'))}: ${m('A=1{,}6\\cdot10^{-19}\\cdot1000\\cdot0{,}03=4{,}8\\cdot10^{-18}\\ \\mathrm J')} (dùng 3 cm, không dùng 5 cm).</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: công không phụ thuộc đường đi, thế năng điện, thí nghiệm -->
<section class="page">
${head('LỰC THẾ · THẾ NĂNG ĐIỆN · ĐO THỬ')}
<h3><i>1</i>Công không phụ thuộc đường đi · lực thế</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li>Đi gấp khúc M → P → N: MP vuông góc đường sức nên ${m('A_{MP}=0')}; PN dọc đường sức dài đúng ${m('d')} nên ${m('A_{PN}=qEd')}: bằng công đi thẳng MN.</li>
<li>Đường cong chia thành rất nhiều bậc nhỏ: bậc ngang cho công bằng 0, bậc dọc cộng lại đúng bằng ${m('d')}.</li>
</ul></div>${H.baDuong()}</div>
<div class="chot"><div class="nhan">Kết luận</div>Công của lực điện chỉ phụ thuộc <b>điểm đầu và điểm cuối</b>, không phụ thuộc đường đi (đúng cho mọi điện trường tĩnh). Đi một vòng kín: ${m('A=0')}. Lực có tính chất này là <b>lực thế</b> (mở rộng): trọng lực, lực đàn hồi, lực điện; lực ma sát không phải lực thế.</div>
<h3><i>2</i>Thế năng điện</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li>Thế năng điện của ${m('q')} tại M đặc trưng cho khả năng sinh công của điện trường khi đặt ${m('q')} tại M.</li>
<li>Số đo: ${m('W_M')} bằng công của lực điện khi ${m('q')} đi từ M tới <b>điểm mốc</b> thế năng. Phải chọn mốc trước.</li>
<li>Mẹo “${m('qEd')} như ${m('mgh')}”: ${m('q')} giống khối lượng, ${m('E')} giống ${m('g')}, ${m('d')} giống độ cao tính từ mốc. Nhưng ${m('q')} có dấu: với ${m('q<0')}, càng xa mốc thế năng càng âm.</li>
</ul></div>${H.haiBan()}</div>
<div class="fx"><div class="ten">Thế năng điện của điện tích q tại M</div>
<div class="fxl">${m('\\begin{aligned}&W_M=qEd&&\\text{(1)}\\\\&W=k\\dfrac{qQ}{r}&&\\text{(2)}\\end{aligned}')}</div>
<ul class="dn"><li><span class="ky">(1)</span><span>điện trường đều, mốc ở bản âm; ${m('d')} là khoảng cách từ M tới bản âm</span></li><li><span class="ky">(2)</span><span>điện tích điểm ${m('Q')} trong chân không, mốc ở vô cực (mở rộng); ${nw(m('k=9\\cdot10^9\\ \\mathrm{N\\,m^2/C^2}'))}</span></li><li><span class="ky">${m('q,\\ Q')}</span><span>điện tích (C), lấy cả dấu; ${m('r')}: khoảng cách giữa ${m('q')} và ${m('Q')} (m)</span></li></ul></div>
<div class="vd"><b>Ví dụ:</b> proton cách bản âm ${nw('3 cm')}, ${nw(m('E=1000\\ \\mathrm{V/m}'))}: ${m('W_M=1{,}6\\cdot10^{-19}\\cdot1000\\cdot0{,}03=4{,}8\\cdot10^{-18}\\ \\mathrm J')}, đúng bằng công khi nó đi về bản âm.</div>
${ktn([2])}
<h3><i>3</i>Đo thử: khay nước muối, hai lá đồng</h3>${tag('2·3')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Làm:</b> hai lá đồng song song cách nhau ${nw('10,0 cm')} trong khay nước muối loãng, nối nguồn ${nw('6,0 V')}. Cực âm vôn kế nối lá âm; que đo đặt cách lá âm ${m('x')}. Số chỉ vôn kế là thế năng của 1 C tại que đo, mốc ở lá âm.</li>
</ul>
<table class="gon"><tr><th>${m('x')} (cm)</th><th>2,0</th><th>4,0</th><th>6,0</th><th>8,0</th></tr>
<tr><td>${m('V')} đo (V)</td><td>1,18</td><td>2,43</td><td>3,57</td><td>4,84</td></tr>
<tr><td>${m('V/x')} (V/m)</td><td>59,0</td><td>60,8</td><td>59,5</td><td>60,5</td></tr></table>
<ul><li><b>Rút ra:</b> số chỉ tăng đều theo ${m('x')}, tỉ số ${m('V/x')} gần như không đổi: thay ${m('q=1\\ \\mathrm C')}, ${m('d=x')} vào ${m('W=qEd')} được ${m('W=Ex')}, với ${m('E\\approx60\\ \\mathrm{V/m}')} (lí thuyết ${m('6{,}0/0{,}100=60\\ \\mathrm{V/m}')}). Lệch dưới 2 % do đặt que lệch, gần mép lá điện trường không đều, bọt khí bám điện cực.</li></ul>
</div>
${foot(2)}</section>

<!-- TRANG 3: công và thế năng, nối Bài 20, bẫy, bài toán mẫu -->
<section class="page">
${head('CÔNG VÀ THẾ NĂNG · BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Công bằng độ giảm thế năng</h3>${tag('3·1')}
<div class="fx"><div class="ten">Công của lực điện và độ giảm thế năng</div>
<div class="fxl">${m('A_{MN}=W_M-W_N=-\\Delta W')}</div>
<ul class="dn"><li><span class="ky">${m('A>0')}</span><span>thế năng giảm; ${m('A<0')}: thế năng tăng</span></li><li><span class="ky">${m('\\Delta W')}</span><span>độ biến thiên thế năng, ${m('W_N-W_M')} (J)</span></li></ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Chỉ có lực điện: thế năng giảm bao nhiêu, động năng tăng bấy nhiêu. Từ nghỉ, điện tích tự đi theo hướng lực (proton xuôi, electron ngược đường sức), ${m('A=qEd>0')} và ${m('A=\\tfrac12mv^2\\Rightarrow v=\\sqrt{2A/m}')}.</li>
<li><b>Ống tia X:</b> electron rời catôt gần như đứng yên, tăng tốc tới cỡ ${m('10^8\\ \\mathrm{m/s}')}, đập vào anôt tạo ra tia X.</li>
<li><b>Bài 20:</b> điện thế ${m('V_M=W_M/q')}; ${m('A_{MN}=qU_{MN}')}, ${m('U_{MN}=V_M-V_N')}.</li>
</ul></div>
${ktn([3])}
<h3><i>2</i>Ba cái bẫy hay sập</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>Lấy ${m('d')} là độ dài đường đi.</b> ${m('d')} là hình chiếu, có dấu: ${m('d=s\\cos\\alpha')}, không phải ${m('s')} hay ${m('s\\sin\\alpha')}; đi vuông góc thì ${m('d=0')}.</span></div>
<div class="trap"><span><b>Bỏ dấu của điện tích.</b> Viết ${m('q')} kèm dấu vào công thức trước, rồi mới xét ${m('d')}. Dấu của ${m('A')} là tích hai dấu. Đi xuôi đường sức: proton ${m('A>0')}, thế năng giảm; electron ${m('A<0')}, thế năng tăng.</span></div>
<div class="trap"><span><b>Tưởng thế năng có giá trị “tuyệt đối”.</b> Đổi mốc thì mọi ${m('W')} cùng cộng thêm một hằng số; hiệu ${m('W_M-W_N')} (tức công) giữ nguyên.</span></div></div>
${ktn([4, 5])}
<h3><i>3</i>Bài toán mẫu: electron giữa hai bản</h3>${tag('3·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin-top:0">Hai bản phẳng nằm ngang cách nhau ${nw('4 cm')}, bản trên dương, bản dưới âm; ${nw(m('E=2000\\ \\mathrm{V/m}'))}. Electron (${qe}, ${me}) đi từ M (cách bản âm ${nw('1 cm')}) sang ngang ${nw('3 cm')} tới P, rồi thẳng lên ${nw('2 cm')} tới N. a) Công trên đường M → P → N. b) Mốc ở bản âm: tính ${m('W_M')}, ${m('W_N')}, kiểm lại câu a. c) Electron khác rời M từ nghỉ: tốc độ khi cách bản âm ${nw('3 cm')}.</p>
<table class="gon"><tr><th style="width:52mm">Câu trong đề</th><th>Dữ liệu → kiến thức</th></tr>
<tr><td>“bản trên dương, bản dưới âm”</td><td>${vE} hướng xuống, từ bản dương sang bản âm</td></tr>
<tr><td>“sang ngang 3 cm tới P”</td><td>MP vuông góc đường sức: ${m('d=0')}</td></tr>
<tr><td>“thẳng lên 2 cm tới N”</td><td>ngược chiều đường sức: ${m('d=-0{,}02\\ \\mathrm m')}</td></tr>
<tr><td>“mốc ở bản âm”, M cách 1 cm</td><td>N cách bản âm ${m('1+2=3')} cm; ${m('W=qEd')}</td></tr>
<tr><td>“rời M từ nghỉ”</td><td>${m('v_0=0')}: ${m('A=\\tfrac12mv^2')}</td></tr></table>
<ul>
<li>a) MP vuông góc đường sức: ${m('A_{MP}=0')}; PN ngược đường sức, ${m('d=-0{,}02\\ \\mathrm m')}: ${m('A=(-1{,}6\\cdot10^{-19})\\cdot2000\\cdot(-0{,}02)=6{,}4\\cdot10^{-18}\\ \\mathrm J')}.</li>
<li>b) ${m('W_M=qE\\cdot0{,}01=-3{,}2\\cdot10^{-18}\\ \\mathrm J')}; N cách bản âm 3 cm: ${m('W_N=-9{,}6\\cdot10^{-18}\\ \\mathrm J')}; ${m('W_M-W_N=6{,}4\\cdot10^{-18}\\ \\mathrm J')}, khớp câu a.</li>
<li>c) ${m('\\tfrac12mv^2=6{,}4\\cdot10^{-18}\\ \\mathrm J\\Rightarrow v\\approx3{,}75\\cdot10^{6}\\ \\mathrm{m/s}')}.</li>
</ul></div>${H.mau()}</div>
${ktn([6, 7])}
<div class="tt-ly"><ul style="margin-top:.6mm">
<li><b>Đời sống:</b> tia sét (thế năng điện giảm, hoá thành nhiệt, ánh sáng, tiếng nổ); máy in laser, máy photocopy (bột mực tích điện bị hút vào đúng vùng ảnh trên trống).</li>
</ul></div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot(`<b>1.</b> Viết công thức công của lực điện trong điện trường đều. ${m('d')} là gì, lấy dấu thế nào?`, 4)}
${cot('<b>2.</b> Công của lực điện phụ thuộc gì, không phụ thuộc gì? Kể các lực thế.', 5)}
${cot(`<b>3.</b> Thế năng điện ${m('W_M')} đo bằng gì? Viết công thức cho hai loại điện trường.`, 4)}
${cot('<b>4.</b> Công liên hệ với thế năng thế nào? Thế năng giảm thì động năng ra sao?', 4)}
${cot('<b>5.</b> Khi nào điện tích di chuyển mà lực điện không sinh công?', 4)}
${cot('<b>6.</b> Đổi mốc thế năng: đại lượng nào đổi, đại lượng nào giữ nguyên?', 3)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(26)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, clip thí nghiệm (bài không có PhET) -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
<div class="fig-side" style="grid-template-columns:1fr 38mm"><div>${thuThach([
    ['★', `Điện tích ${nw(m('5\\ \\mu\\mathrm C'))} đi một vòng kín trong điện trường. Công của lực điện bằng bao nhiêu?`, 2],
    ['★★', `Tam giác đều ABC cạnh ${nw('10 cm')}, điện trường đều ${nw(m('E=3000\\ \\mathrm{V/m}'))} song song BC, chiều từ B đến C. Tính ${m('A_{AB}')}, ${m('A_{BC}')}, ${m('A_{CA}')} với ${nw(m('q=+2\\ \\mu\\mathrm C'))}.`, 5],
    ['★★★', 'Nếu công của lực điện phụ thuộc đường đi thì có chế được “máy chạy mãi” không? Vì sao?', 0],
  ])}${'<div class="lg"></div>'.repeat(3)}</div>${H.tamGiac()}</div>
<h3><i>3</i>Clip thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l11-the-nang-dien-01-20261127.mp4', 'Khay nước muối, hai lá đồng', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Công ${m('A=qEd')}, hình chiếu ${m('d')} có dấu ★</h3>${tag('7·1')}
${vd('Phần I', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Điện trường đều ${nw(m('E=5000\\ \\mathrm{V/m}'))}, đường sức nằm ngang hướng sang phải. Một electron (${qe}) đi thẳng từ M đến N, đoạn ${nw(m('MN=8{,}0\\ \\mathrm{cm}'))} hợp với chiều đường sức góc ${m('120^\\circ')}. Công của lực điện trên đoạn MN là</div>${H.d1('')}</div>`
  + p1([J('-3{,}2', -17), J('+3{,}2', -17), J('+5{,}5', -17), J('+6{,}4', -17)]), 5)}
${tl('Phần I', `Electron (${qe}) đi thẳng một đoạn dài ${nw('4,0 cm')} trong điện trường đều ${nw(m('E=2500\\ \\mathrm{V/m}'))}, đoạn đi hợp với chiều đường sức góc ${m('150^\\circ')}. Công của lực điện là`
  + p1([J('-1{,}39', -17), J('+8{,}0', -18), J('+1{,}39', -17), J('+1{,}60', -17)]) + lines(3), chon())}
<h3><i>2</i>Dạng 2 · Công không phụ thuộc đường đi ★★</h3>${tag('7·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Điện trường đều ${nw(m('E=3000\\ \\mathrm{V/m}'))}, đường sức nằm ngang hướng từ A sang B. Hạt mang điện ${nw(m('q=-2{,}0\\ \\mu\\mathrm C'))} đi từ A đến B (${nw(m('AB=6{,}0\\ \\mathrm{cm}'))} dọc đường sức), rồi từ B đến C (${nw(m('BC=10\\ \\mathrm{cm}'))}, hợp với chiều đường sức ${m('60^\\circ')}). D nằm ngay dưới C, ${nw(m('CD=4{,}0\\ \\mathrm{cm}'))} vuông góc đường sức. Chỉ xét lực điện.</div>${H.d2('')}</div>`
  + p2([`Công của lực điện trên đoạn AB là ${J('-3{,}6', -4)}.`,
        `Công của lực điện trên đường A → B → C là ${J('-6{,}6', -4)}.`,
        `Đi từ A tới D theo một đường cong dài ${nw('25 cm')}, độ lớn công của lực điện lớn hơn trên đường A → B → C vì đường cong dài hơn.`,
        'Hạt đi A → B → C rồi về A theo đoạn CA thì công của lực điện trên cả vòng bằng 0.']), 5)}
${tl('Phần III', `Điện tích ${nw(m('q=+3{,}0\\ \\mu\\mathrm C'))} trong điện trường đều ${nw(m('E=2000\\ \\mathrm{V/m}'))} đi từ A đến B (${nw('5,0 cm')} dọc đường sức, cùng chiều), rồi từ B đến C (${nw('8,0 cm')}, hợp với chiều đường sức ${m('60^\\circ')}). Công của lực điện khi điện tích đi từ A tới C theo một đường cong dài ${nw('20 cm')} bằng bao nhiêu mJ? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(3) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Thế năng có mốc, đổi mốc ★★</h3>${tag('8·1')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Hai bản phẳng nằm ngang cách nhau ${nw('5,0 cm')}; bản trên âm, bản dưới dương; điện trường giữa hai bản đều. Hạt bụi ${nw(m('q=-5{,}0\\ \\mathrm{nC}'))}. Mốc thế năng ở bản trên. Tại M cách bản trên ${nw('1,0 cm')}, ${nw(m('W_M=-2{,}0\\cdot10^{-7}\\ \\mathrm J'))}. Hạt đi tới N nằm dưới M, lực điện sinh công ${nw(m('A_{MN}=+6{,}0\\cdot10^{-7}\\ \\mathrm J'))}. Bỏ qua trọng lực. Khoảng cách từ N tới bản trên bằng bao nhiêu cm? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i></div>${H.d3('')}</div>`, 5)}
${tl('Phần III', `Hai bản phẳng nằm ngang cách nhau ${nw('6,0 cm')}, bản trên dương, bản dưới âm, điện trường giữa hai bản đều. Điện tích ${nw(m('q=+2{,}0\\ \\mathrm{nC}'))}; mốc thế năng ở bản dưới. Tại M cách bản dưới ${nw('4,0 cm')}: ${nw(m('W_M=+4{,}0\\cdot10^{-7}\\ \\mathrm J'))}. Hạt đi từ M tới N, lực điện sinh công ${nw(m('+3{,}0\\cdot10^{-7}\\ \\mathrm J'))}. Đổi mốc sang bản trên, thế năng của hạt tại N là ${m('x\\cdot10^{-7}\\ \\mathrm J')}. Tìm ${m('x')} <i>(làm tròn kết quả đến chữ số hàng phần mười)</i>.`, lines(4) + p3())}
<h3><i>4</i>Dạng 4 · Từ nghỉ: công bằng độ tăng động năng ★★★</h3>${tag('8·2')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Hạt bụi ${nw(m('q=+4{,}0\\ \\mathrm{nC}'))}, ${nw(m('m=2{,}0\\cdot10^{-8}\\ \\mathrm{kg}'))}, thả nghỉ tại M giữa hai bản phẳng nằm ngang (bản trên dương, bản dưới âm), M cách bản âm ${nw('5,0 cm')}. Hạt đi thẳng xuống theo đường sức, tới bản âm với tốc độ ${nw('10 m/s')}. Chỉ có lực điện. Tốc độ của hạt khi qua P, cách bản âm ${nw('2,0 cm')}, bằng bao nhiêu m/s? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i></div>${H.d4('')}</div>`, 5)}
${tl('Phần III', `Hai bản phẳng song song cách nhau ${nw('2,0 cm')}, điện trường đều ${nw(m('E=1000\\ \\mathrm{V/m}'))}. Electron (${qe}, ${me}) rời bản âm từ nghỉ, chỉ chịu lực điện. Tốc độ khi chạm bản dương là ${m('x\\cdot10^{6}\\ \\mathrm{m/s}')}. Tìm ${m('x')} <i>(làm tròn kết quả đến chữ số hàng phần trăm)</i>.`, lines(3) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Bài tổng hợp: proton giữa hai bản</h3>${tag('9·1')}
${tl('Phần II · gộp dạng 1–4', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Hai bản phẳng nằm ngang cách nhau ${nw('5,0 cm')}, bản trên dương, bản dưới âm, ${nw(m('E=2000\\ \\mathrm{V/m}'))}. Chọn mốc thế năng ở bản âm. Proton (${qp}, ${nw(m('m_p=1{,}67\\cdot10^{-27}\\ \\mathrm{kg}'))}) được thả nghỉ tại M cách bản âm ${nw('4,0 cm')}, chỉ chịu lực điện.</div>${H.haiBan('Mốc thế năng ở bản âm.')}</div>`
  + p2([`Proton đi từ M thẳng xuống ${nw('2 cm')} thì lực điện sinh công ${J('6{,}4', -18)}.`,
        `Thế năng của proton tại M bằng ${J('1{,}28', -17)}.`,
        `Proton đi từ M sang ngang ${nw('3 cm')} rồi xuống ${nw('2 cm')} thì công của lực điện lớn hơn khi đi thẳng xuống ${nw('2 cm')}.`,
        `Khi tới bản âm, tốc độ của proton xấp xỉ ${nw(m('1{,}2\\cdot10^{5}\\ \\mathrm{m/s}'))}.`]), lines(7))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: C &nbsp;|&nbsp; D2: 0,54 &nbsp;|&nbsp; D3: −5,0 &nbsp;|&nbsp; D4: 2,65 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};
