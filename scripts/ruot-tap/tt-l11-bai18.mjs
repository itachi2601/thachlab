// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL11 Bài 18 · Điện trường đều (lesson 37).
// Nội dung theo content/lesson-samples/l11-dien-truong-deu/theory.src.html (bản khớp SGK KNTT 17/12) + scripts/data/bai-tap-mau/37.json (5 dạng).
// Bài không có PhET → QR trỏ ba clip thí nghiệm dựng lại của bài (hạt bột trong dầu, giấy dẫn điện, ống lệch tia).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026 (|e| = 1,6·10⁻¹⁹ C, mₑ = 9,1·10⁻³¹ kg).
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai18.mjs → out/ruot-tap-vl11-bai18-tomtat.pdf
import { hinhL11b18 as H } from './hinh-l11-bai18.mjs';

export const traTT = 'điện trường đều 1·1 · E = U/d 2·1 · giấy dẫn điện 2·2 · bay vuông góc 2·3 · bẫy 3·1 · bài mẫu 3·2 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

const CLIP = (n) => `https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l11-dien-truong-deu-0${n}-20261127.mp4`;

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const vE = m('\\vec E'), v0 = m('\\vec v_0');
  const hs = `Cho ${nw(m('|e|=1{,}6\\cdot10^{-19}\\ \\mathrm C'))}, ${nw(m('m_e=9{,}1\\cdot10^{-31}\\ \\mathrm{kg}'))}.`;
  const fs = (w) => `grid-template-columns:1fr ${w}mm`;
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (6/7 câu: bỏ câu "sai số vôn kế" để lý thuyết vừa 4 trang; bỏ ô "chắc/không chắc"), không in đáp án
  const ktn = ktnTu({
    1: { de: `Giữa hai bản phẳng tích điện trái dấu, xa mép. Điểm ${m('M')} sát bản dương, điểm ${m('N')} ở chính giữa. So sánh cường độ điện trường tại ${m('M')} và ${m('N')}.`, ops: [`Tại ${m('M')} lớn hơn, vì ${m('M')} gần bản dương hơn.`, `Tại ${m('N')} lớn hơn, vì ${m('N')} nhận điện trường của cả hai bản.`, 'Bằng nhau, cùng phương, cùng chiều.', 'Bằng độ lớn nhưng ngược chiều nhau.'], doc: true },
    2: { de: 'Proton bay ngang vào giữa hai bản nằm ngang. Bản trên tích điện âm, bản dưới tích điện dương. Proton đi theo đường nào?', ops: ['Parabol, cong lên phía bản trên.', 'Parabol, cong xuống phía bản dưới.', 'Đường thẳng xiên lên phía bản trên.', 'Đường thẳng, không lệch.'] },
    3: { de: 'Đường sức hướng thẳng xuống (bản trên dương). Electron bay ngang vào. Lực điện lên electron và chiều lệch là', ops: ['hướng xuống, cùng chiều đường sức; electron lệch xuống.', 'hướng xuống; nhưng electron lệch lên vì bị bản dương hút.', 'bằng không, vì electron bay vuông góc với đường sức.', 'hướng lên, ngược chiều đường sức; electron lệch lên.'], doc: true },
    4: { de: 'Electron vừa ra khỏi vùng giữa hai bản, bên ngoài không có điện trường. Sau đó nó đi thế nào?', ops: ['Cong tiếp theo parabol như cũ.', 'Đi thẳng theo vận tốc lúc ra.', 'Quay về đường bay ban đầu.', 'Dừng lại vì không còn lực.'] },
    5: { de: `Hai bản cách nhau ${nw('4 mm')}, ${nw(m('U=12\\ \\mathrm V'))}. Cường độ điện trường giữa hai bản là`, ops: ['3 V/m.', '0,048 V/m.', '30 V/m.', '3000 V/m.'] },
    6: { de: `Bài toán mẫu, giữ ${m('U')}, ${m('L')}, ${m('d')}, nhưng ${nw(m('v_0=4{,}0\\cdot10^{7}\\ \\mathrm{m/s}'))}. Độ lệch khi ra khỏi bản là`, ops: ['0,625 mm.', '1,25 mm.', '5,0 mm.', '2,5 mm.'] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, điện trường đều -->
<section class="page">
${head('BÀI 18 · ĐIỆN TRƯỜNG ĐỀU', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu đặc điểm <b>điện trường đều</b> và cách tạo ra nó</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính ${m('E=U/d')}, đổi đúng đơn vị</div>
<div style="margin:.3mm 0"><span class="ck"></span>Giải bài điện tích bay vào <b>vuông góc</b> với đường sức</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="${fs(46)}"><div>
<p style="margin:0 0 1mm">Máy in phun in hạn sử dụng ở đáy lon: giọt mực tích điện âm bay ngang vào khe giữa hai bản kim loại. Bản trên tích điện dương, bản dưới tích điện âm. Bỏ qua trọng lực. Giọt mực đi theo đường nào?</p>
<div style="display:grid;grid-template-columns:1fr 1fr;column-gap:2mm"><div class="opt"><span class="b">A</span><span>Đi thẳng, không lệch</span></div>
<div class="opt"><span class="b">B</span><span>Cong dần lên phía bản dương</span></div>
<div class="opt"><span class="b">C</span><span>Lệch lên theo đường thẳng xiên</span></div>
<div class="opt"><span class="b">D</span><span>Cong dần xuống phía bản âm</span></div></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.mayIn('Bỏ qua trọng lực.')}</div>
<h3><i>3</i>Điện trường đều giữa hai bản song song</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="${fs(46)}"><div><ul style="margin-top:0">
<li><b>Điện trường đều:</b> ${vE} tại mọi điểm như nhau, cùng phương, cùng chiều, cùng độ lớn.</li>
<li><b>Cách tạo:</b> hai bản kim loại phẳng song song, rộng hơn nhiều so với khoảng cách ${m('d')}, tích điện trái dấu; giữa hai bản có hiệu điện thế ${m('U')}.</li>
<li><b>Đường sức:</b> thẳng, song song, cách đều; vuông góc hai bản, từ bản dương sang bản âm. Gần mép bản, đường sức cong ra, không còn đều.</li>
</ul></div>${H.duongSucTT()}</div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Thí nghiệm hạt bột trong dầu</b> giữa hai lá đồng nhiễm điện: hạt bột xếp thành đường thẳng song song, cách đều; gần mép lá thì cong, thưa.</li>
</ul></div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: E = U/d, giấy dẫn điện, hạt bay vuông góc đường sức -->
<section class="page">
${head('CƯỜNG ĐỘ ĐIỆN TRƯỜNG · HẠT BAY VUÔNG GÓC ĐƯỜNG SỨC')}
<h3><i>1</i>Cường độ điện trường: E = U/d</h3>${tag('2·1')}
<div class="fx"><div class="ten">Cường độ điện trường giữa hai bản phẳng</div>
<div class="fxl">${m('E=\\dfrac{U}{d}')}</div>
<ul class="dn"><li><span class="ky">${m('E')}</span><span>cường độ điện trường (V/m)</span></li><li><span class="ky">${m('U')}</span><span>hiệu điện thế giữa hai bản (V)</span></li><li><span class="ky">${m('d')}</span><span>khoảng cách hai bản (m)</span></li></ul></div>
<div class="vd"><b>Ví dụ:</b> ${m('U=9{,}0\\ \\mathrm V')}, ${m('d=6{,}0\\ \\mathrm{cm}=0{,}060\\ \\mathrm m')} nên ${m('E=\\dfrac{9{,}0}{0{,}060}=150\\ \\mathrm{V/m}')}. <b>Đơn vị:</b> ${nw(m('1\\ \\mathrm{V/m}=1\\ \\mathrm{N/C}'))}, vì ${nw(m('1\\ \\mathrm V=1\\ \\mathrm{J/C}=1\\ \\mathrm{N\\cdot m/C}'))}.</div>
<h3><i>2</i>Đo thử: dò điện thế trên giấy dẫn điện</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="${fs(46)}"><div><ul style="margin-top:0">
<li><b>Làm:</b> hai thanh đồng song song trên giấy dẫn điện, cách nhau ${nw(m('d=6{,}0\\ \\mathrm{cm}'))}, nối nguồn ${nw(m('U=9{,}0\\ \\mathrm V'))}. Que âm của vôn kế chạm thanh âm; que dương đặt cách thanh âm ${nw(m('x=1;\\,2;\\,3;\\,4;\\,5\\ \\mathrm{cm}'))}.</li>
<li><b>Rút ra:</b> ${m('V')} là hiệu điện thế từ thanh âm tới điểm đo, nên ${m('V/x')} là ${m('E')} trên đoạn dài ${m('x')}.</li>
</ul></div>${H.giayDan()}</div>
<table class="gon"><tr><th>${m('x')} (cm)</th><td>1,0</td><td>2,0</td><td>3,0</td><td>4,0</td><td>5,0</td></tr>
<tr><th>${m('V')} (V)</th><td>1,5</td><td>3,0</td><td>4,5</td><td>6,0</td><td>7,5</td></tr>
<tr><th>${m('V/x')} (V/m)</th><td>150</td><td>150</td><td>150</td><td>150</td><td>150</td></tr></table>
<div style="margin:.6mm 0 0"><b>Kết luận:</b> mọi đoạn cho cùng ${m('V/x=U/d=150\\ \\mathrm{V/m}')} (${m('x')} đổi ra mét): điện trường đều (số liệu minh hoạ).</div>
<div style="margin:.6mm 0 0"><b>Sai số:</b> vôn kế lệch ${nw(m('\\pm0{,}1\\ \\mathrm V'))} như nhau ở mọi hàng; chia cho ${m('x')} lớn thì ${m('E')} lệch ít, nên tính ${m('E')} từ hàng có ${m('x')} lớn nhất.</div>
<h3><i>3</i>Điện tích bay vào vuông góc với đường sức</h3>${tag('2·3')}
<div class="tt-ly fig-side" style="${fs(46)}"><div><ul style="margin-top:0">
<li>Điện tích ${m('q')}, khối lượng ${m('m')} bay vào với ${v0} vuông góc đường sức. Bỏ qua trọng lực (${m('mg\\ll|q|E')} với electron, proton, ion).</li>
<li>Gốc ${m('O')} tại chỗ hạt vào trường; ${m('Ox')} dọc ${v0}, ${m('Oy')} cùng chiều lực điện.</li>
<li><b>Lực điện</b> ${m('F=|q|E=|q|\\dfrac{U}{d}')}, không đổi, vuông góc ${v0}.</li>
</ul></div>${H.quyDaoTT()}</div>
<div class="fx"><div class="ten">Hạt bay vuông góc đường sức: giống ném ngang, thay ${m('g')} bằng ${m('a')}</div>
<div class="fxl">${m('\\begin{aligned}a&=\\dfrac{|q|U}{md}\\\\x&=v_0t,\\quad y=\\tfrac12at^2\\\\y&=\\dfrac{|q|\\,U}{2\\,m\\,d\\,v_0^2}\\,x^2\\end{aligned}')}</div>
<div style="font-size:var(--fs-body)">${m('Ox')}: thẳng đều · ${m('Oy')}: nhanh dần đều · quỹ đạo: một nhánh parabol</div></div>
<div class="tt-ly"><ul style="margin-top:0">
<li>Bề lõm parabol hướng vào bản tích điện <b>trái dấu</b> với ${m('q')}: ${m('q>0')} lệch về bản âm, electron lệch về bản dương.</li>
<li><b>Thí nghiệm ống lệch tia điện tử:</b> ${m('U=0')} tia đi thẳng; có ${m('U')} thì tia cong về phía bản dương; tăng ${m('U')} lệch nhiều hơn; đảo cực thì tia lệch sang phía kia.</li>
<li><b>Đọc thêm:</b> hạt bay song song đường sức thì đi thẳng, nhanh dần hoặc chậm dần đều (có thể dừng rồi quay lại). Súng điện tử tăng tốc electron theo cách này.</li>
<li><b>Đời sống:</b> máy in phun liên tục, dao động kí dùng hai bản để lái giọt mực, tia electron.</li>
</ul></div>
${ktn([2])}
${foot(2)}</section>

<!-- TRANG 3: ba cái bẫy, bài toán mẫu, đời sống -->
<section class="page">
${head('BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Lực điện luôn cùng chiều đường sức.”</b> Đường sức chỉ chiều lực lên điện tích <b>dương</b>; lực lên electron ngược chiều ${vE}. Xét dấu điện tích trước khi vẽ lực.</span></div>
<div class="trap"><span><b>“Ra khỏi hai bản vẫn cong tiếp.”</b> (mở rộng) Ra khỏi khe thì hết lực: hạt đi <b>thẳng</b> theo vận tốc lúc ra khỏi bản. Góc lệch: ${m('\\tan\\alpha=v_y/v_0')}; màn cách mép ra ${m('D')} thì độ lệch trên màn ${m('Y=y+D\\tan\\alpha')}.</span></div>
<div class="trap"><span><b>Thay ${m('d')} bằng cm hay mm.</b> Đổi ${m('d')} ra mét, ví dụ ${nw('2,0 cm = 0,020 m')}. ${m('E=U/d')} chỉ dùng cho trường đều, không dùng gần mép bản hay cho điện tích điểm.</span></div></div>
${ktn([3, 4, 5])}
<h3><i>2</i>Bài toán mẫu: electron bay qua hai bản</h3>${tag('3·2')}
<div class="tt-ly">
<p style="margin-top:0">Electron bay vào chính giữa hai bản phẳng nằm ngang, song song với bản, ${nw(m('v_0=2{,}0\\cdot10^{7}\\ \\mathrm{m/s}'))}. Bản dài ${nw(m('L=5{,}0\\ \\mathrm{cm}'))}, cách nhau ${nw(m('d=2{,}0\\ \\mathrm{cm}'))}, ${nw(m('U=91\\ \\mathrm V'))}, bản trên dương. ${hs} Tính ${m('E')}, gia tốc, chiều lệch; độ lệch khi ra khỏi bản; electron có chạm bản không?</p>
</div>
<div class="tt-ly"><ul style="margin-top:0">
<li>${m('E=\\dfrac{U}{d}=\\dfrac{91}{0{,}020}=4550\\ \\mathrm{V/m}')}.</li>
<li>${m('a=\\dfrac{|e|E}{m_e}=\\dfrac{1{,}6\\cdot10^{-19}\\cdot4550}{9{,}1\\cdot10^{-31}}=8{,}0\\cdot10^{14}\\ \\mathrm{m/s^2}')}; electron âm nên lực ngược chiều ${vE}: lệch về <b>bản trên</b> (dương).</li>
<li>${m('t=L/v_0=2{,}5\\cdot10^{-9}\\ \\mathrm s')}; ${m('y=\\tfrac12at^2=2{,}5\\ \\mathrm{mm}<\\tfrac d2=10\\ \\mathrm{mm}')}: không chạm bản.</li>
</ul></div>
${ktn([6])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Điện trường đều là gì? Tạo ra bằng cách nào? Đường sức có đặc điểm gì?', 5)}
${cot(`<b>2.</b> Viết công thức ${m('E')} theo ${m('U')} và ${m('d')}, kèm đơn vị. Vì sao V/m bằng N/C?`, 4)}
${cot('<b>3.</b> Điện tích bay vào vuông góc đường sức: hai chuyển động thành phần? Phương trình quỹ đạo?', 5)}
${cot('<b>4.</b> Lực điện lên electron theo chiều nào? Lệch về bản nào? Ra khỏi hai bản, hạt đi thế nào?', 4)}
${cot(`<b>5.</b> Bài hạt bay qua hai bản: thứ tự các bước tính? Khi nào hạt chạm bản?`, 5)}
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
<div class="fig-side" style="${fs(44)}"><div>${thuThach([
    ['★', `Hai bản cách nhau ${nw('30 cm')}, ${nw(m('U=1500\\ \\mathrm V'))}. Hạt bụi mịn mang điện tích ${nw(m('3{,}2\\cdot10^{-18}\\ \\mathrm C'))}. Tính lực điện lên hạt.`, 2],
    ['★★', `Trong bài toán mẫu ở phần lý thuyết, tính ${m('v_y')} lúc electron ra khỏi bản và góc lệch ${m('\\alpha')} của vận tốc so với ${v0}.`, 4],
    ['★★★', `(Mở rộng) Đặt màn cách mép ra của hai bản ${nw(m('D=20\\ \\mathrm{cm}'))}. Vệt sáng trên màn lệch khỏi điểm giữa màn bao nhiêu mm?`, 4],
  ])}</div>${H.manHinh('Ngoài hai bản không có điện trường.')}</div>
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:0 4mm">${phet([
    [CLIP(1), 'Hạt bột trong dầu', wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    [CLIP(2), 'Giấy dẫn điện', wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    [CLIP(3), 'Ống lệch tia điện tử', wl('Dự đoán:', 1) + wl('Thấy:', 1)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<div class="nd2">Các bài dưới đây: ${hs.replace('Cho ', 'cho ').replace(/\.$/, '')}; bỏ qua trọng lực và lực cản không khí.</div>
<h3><i>1</i>Dạng 1 · Cường độ điện trường, lực điện và chiều của lực ★</h3>${tag('7·1')}
${vd('Phần II', `Hai bản kim loại phẳng song song nằm ngang, cách nhau ${nw('8,0 mm')}, hiệu điện thế ${nw('240 V')}; bản trên tích điện dương. Một hạt bụi mang điện ${nw(m('q=-2{,}5\\ \\mathrm{nC}'))} nằm giữa hai bản, xa mép.`
  + p2([`Cường độ điện trường giữa hai bản là ${nw(m('3{,}0\\cdot10^{4}\\ \\mathrm{V/m}'))}.`,
        `Lực điện tác dụng lên hạt bụi có độ lớn ${nw(m('7{,}5\\cdot10^{-5}\\ \\mathrm N'))}.`,
        'Lực điện tác dụng lên hạt bụi hướng xuống, cùng chiều đường sức.',
        `Giữ nguyên ${m('U')}, đưa hai bản lại gần để ${m('d')} còn một nửa thì lực điện lên hạt bụi tăng gấp đôi.`]), 3)}
${tl('Phần III', `Hai bản kim loại phẳng song song cách nhau ${nw('5,0 mm')}, hiệu điện thế ${nw('60 V')}. Một hạt bụi mang điện ${nw(m('-4{,}0\\cdot10^{-9}\\ \\mathrm C'))} nằm giữa hai bản, xa mép. Lực điện tác dụng lên hạt bụi có độ lớn ${m('x\\cdot10^{-5}\\ \\mathrm N')}. Tìm ${m('x')} <i>(làm tròn kết quả đến chữ số hàng phần mười)</i>.`, lines(1) + p3())}
<h3><i>2</i>Dạng 2 · Bay dọc đường sức: quãng đường đến khi dừng ★★</h3>${tag('7·2')}
${vd('Phần III', `Một electron bay vào điện trường đều ${nw(m('E=1820\\ \\mathrm{V/m}'))} theo phương đường sức, cùng chiều ${vE}, với tốc độ ${nw(m('v_0=8{,}0\\cdot10^{6}\\ \\mathrm{m/s}'))}. Điện trường đủ rộng. Quãng đường electron đi được từ lúc vào đến lúc dừng lại bằng bao nhiêu cm?`, 3)}
${tl('Phần I', `Một electron bay vào điện trường đều ${nw(m('E=910\\ \\mathrm{V/m}'))} theo phương đường sức, cùng chiều ${vE}, với tốc độ ${nw(m('v_0=4{,}0\\cdot10^{6}\\ \\mathrm{m/s}'))}. Quãng đường electron đi được đến khi dừng lại là`
  + p1(['10 cm.', '0,50 cm.', '5,0 cm.', '2,5 cm.']), chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Bay vuông góc đường sức: độ lệch, có chạm bản không ★★</h3>${tag('8·1')}
${vd('Phần II', `Một electron bay vào chính giữa hai bản kim loại phẳng nằm ngang, song song với bản, ${nw(m('v_0=1{,}0\\cdot10^{7}\\ \\mathrm{m/s}'))}. Hai bản dài ${nw(m('L=4{,}5\\ \\mathrm{cm}'))}, cách nhau ${nw(m('d=1{,}0\\ \\mathrm{cm}'))}, ${nw(m('U=36{,}4\\ \\mathrm V'))}; bản <b>dưới</b> tích điện dương.`
  + p2([`Cường độ điện trường giữa hai bản là ${nw('3640 V/m')}.`,
        'Electron lệch về phía bản dưới.',
        `Nếu bay hết chiều dài bản thì electron lệch ${nw('3,2 mm')} so với phương ban đầu.`,
        'Electron bay ra khỏi khoảng giữa hai bản.']), 3)}
${tl('Phần III', `Một electron bay vào chính giữa hai bản phẳng nằm ngang, song song với bản, ${nw(m('v_0=2{,}0\\cdot10^{7}\\ \\mathrm{m/s}'))}. Hai bản dài ${nw('5,0 cm')}, cách nhau ${nw('2,0 cm')}, ${nw(m('U=72{,}8\\ \\mathrm V'))}, bản trên dương. Độ lệch của electron khi ra khỏi hai bản bằng bao nhiêu mm? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(2) + p3())}
<h3><i>4</i>Dạng 4 · Ra khỏi hai bản: góc lệch, vệt trên màn ★★★</h3>${tag('8·2')}
${vd('Phần III', `<div class="fig-side" style="${fs(46)}"><div>Trong máy in phun, giọt mực ${nw(m('m=1{,}0\\cdot10^{-10}\\ \\mathrm{kg}'))}, ${nw(m('q=-2{,}0\\cdot10^{-12}\\ \\mathrm C'))} bay ngang vào chính giữa hai bản với ${nw(m('v_0=20\\ \\mathrm{m/s}'))}. Bản dài ${nw('1,0 cm')}, cách nhau ${nw('4,0 mm')}, ${nw(m('U=1600\\ \\mathrm V'))}, bản trên dương. Ra khỏi bản, giọt bay thêm ${nw(m('D=2{,}0\\ \\mathrm{cm}'))} tới giấy. Điểm chạm giấy cách điểm chạm khi không có điện trường bao nhiêu mm?</div>${H.d4Giay('Y = ?')}</div>`, 4)}
${tl('Phần III', `Electron bay vào chính giữa hai bản dài ${nw('4,0 cm')}, cách nhau ${nw('2,0 cm')}, ${nw(m('U=91\\ \\mathrm V'))}, với ${nw(m('v_0=2{,}0\\cdot10^{7}\\ \\mathrm{m/s}'))} song song với bản. Màn đặt cách mép ra của hai bản ${nw(m('D=12\\ \\mathrm{cm}'))}. Vệt sáng trên màn lệch khỏi điểm giữa màn bao nhiêu mm? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(2) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Bài ngược: hiệu điện thế lớn nhất để còn ra khỏi hai bản ★★★</h3>${tag('9·1')}
${vd('Phần III', `Một electron bay vào chính giữa hai bản phẳng nằm ngang, song song với bản, ${nw(m('v_0=1{,}6\\cdot10^{7}\\ \\mathrm{m/s}'))}. Hai bản dài ${nw('4,0 cm')}, cách nhau ${nw('2,0 cm')}; bản trên dương. Hiệu điện thế lớn nhất giữa hai bản để electron còn bay ra khỏi khoảng giữa hai bản bằng bao nhiêu vôn?`, 6)}
${tl('Phần I', `Electron bay vào chính giữa hai bản dài ${nw('5,0 cm')}, cách nhau ${nw('1,0 cm')}, song song với bản, ${nw(m('v_0=2{,}0\\cdot10^{7}\\ \\mathrm{m/s}'))}. Hiệu điện thế lớn nhất giữa hai bản để electron còn ra khỏi hai bản là`
  + p1(['45,5 V.', '91 V.', '182 V.', '364 V.']), lines(4) + chon())}
<h3><i>6</i>Bài tổng hợp: electron qua hai bản lái tia</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1, 3, 5', `Hai bản kim loại phẳng nằm ngang dài ${nw('5,0 cm')}, cách nhau ${nw('2,0 cm')}, ${nw(m('U=182\\ \\mathrm V'))}, bản trên tích điện dương. Một electron bay vào chính giữa hai bản, song song với bản, ${nw(m('v_0=4{,}0\\cdot10^{7}\\ \\mathrm{m/s}'))}.`
  + p2([`Cường độ điện trường giữa hai bản là ${nw('9100 V/m')}.`,
        'Lực điện tác dụng lên electron hướng xuống, cùng chiều đường sức.',
        `Khi ra khỏi hai bản, electron lệch ${nw('1,25 mm')} và không chạm bản.`,
        `Giảm tốc độ vào còn ${nw(m('2{,}0\\cdot10^{7}\\ \\mathrm{m/s}'))} thì electron chạm bản trên.`]), lines(3))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 4,8 &nbsp;|&nbsp; D2: C &nbsp;|&nbsp; D3: 2,0 &nbsp;|&nbsp; D4: 11,2 &nbsp;|&nbsp; D5: B &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
