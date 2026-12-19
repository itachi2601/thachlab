// Ruột tập bố cục TÓM TẮT cho VL12 Bài 22 mục II (SGK KNTT; bản cũ in Bài 18) · Năng lượng liên kết hạt nhân (file bai15.mjs, lesson 16) — theo brief BRIEF-tom-tat.md, mẫu bai14-tomtat.mjs.
// Nguồn: content/lesson-samples/l12-nang-luong-lien-ket/theory.src.html (mục 1–6, bẫy, tl-quiz câu 2–8, thử thách) + scripts/data/bai-tap-mau/16.json (6 dạng).
// Bài không có PhET → QR trỏ clip thí nghiệm "hai nam châm vòng và chiếc đai" của bài. Đáp số tự làm tính bằng Python (m_p, m_n, m_e, 931,5 như bài).
export const tomTat = (K, T) => {
  const { m, head, foot, tag, hinh } = K;
  const { vd, tl, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, box, lines, wl } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const MP = `${nw(m('m_p=1{,}007276\\ \\mathrm{u}'))}, ${nw(m('m_n=1{,}008665\\ \\mathrm{u}'))}`;
  const ME = nw(m('m_e=0{,}000549\\ \\mathrm{u}'));
  const U = nw(m('1\\ \\mathrm{u}=931{,}5\\ \\mathrm{MeV}/c^2'));
  const J = `${nw(m('1\\ \\mathrm{MeV}=1{,}6\\cdot10^{-13}\\ \\mathrm{J}'))}, ${nw(m('N_A=6{,}02\\cdot10^{23}\\ \\mathrm{mol}^{-1}'))}`;
  const hn = (A, Z, X) => m(`{}^{${A}}_{${Z}}\\mathrm{${X}}`);
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (câu 2–8; câu 1 là Dự đoán), không in đáp án
  const ktn = ktnTu({
    2: { de: 'Điều nào đúng về lực hạt nhân?', ops: ['Lực hút tĩnh điện giữa prôtôn và êlectron.', 'Lực đẩy giữa các nuclôn, chống lại lực hút tĩnh điện.', `Lực hút giữa các nuclôn, tầm tác dụng cỡ ${m('10^{-15}\\ \\mathrm{m}')}.`, 'Chỉ tác dụng giữa hai prôtôn, không tác dụng với nơtron.'], doc: true },
    3: { de: 'Về thí nghiệm phổ kế khối lượng với heli-4, phát biểu nào <b>sai</b>?', ops: ['Nguyên tử heli-4 đo được nhẹ hơn tổng 2 nguyên tử hiđrô và 2 nơtron rời.', 'Khối lượng hạt nhân không bằng tổng khối lượng các nuclôn tạo nên nó.', 'Khối lượng hụt ứng với năng lượng toả ra khi các nuclôn liên kết lại.', 'Phổ kế đo thẳng khối lượng hạt nhân, không cần tính tới êlectron.'], doc: true },
    4: { de: `Hạt nhân ${hn(56, 26, 'Fe')} có năng lượng liên kết ${m('492\\ \\mathrm{MeV}')}. Năng lượng liên kết riêng của nó là`, ops: ['492 MeV/nuclôn.', `${m('2{,}76\\cdot10^{4}')} MeV/nuclôn.`, '18,9 MeV/nuclôn.', '8,79 MeV/nuclôn.'] },
    5: { de: 'Hai hạt nhân cùng số nuclôn, năng lượng liên kết riêng là 7,6 MeV và 8,5 MeV. Kết luận nào đúng?', ops: ['Hạt 7,6 MeV bền hơn vì con số nhỏ hơn.', 'Hai hạt bền như nhau vì cùng số nuclôn.', 'Hạt 8,5 MeV bền hơn, mỗi nuclôn bị giữ chặt hơn.', 'Phải biết thêm bán kính hạt nhân mới kết luận được.'], doc: true },
    6: { de: `Một hạt nhân có độ hụt khối ${m('0{,}02\\ \\mathrm{u}')}. Theo hệ thức Einstein, điều đó nghĩa là`, ops: [`khối lượng ${m('0{,}02\\ \\mathrm{u}')} đã mất hẳn.`, `các nuclôn đã toả ra ${m('0{,}02\\times931{,}5=18{,}6\\ \\mathrm{MeV}')} khi kết hợp.`, `hạt nhân nặng hơn tổng các nuclôn rời ${m('0{,}02\\ \\mathrm{u}')}.`], doc: true },
    7: { de: 'Radi-226 có năng lượng liên kết 1731,6 MeV, thiếc-120 có 1020,5 MeV. So sánh nào đúng?', ops: ['Radi bền hơn vì năng lượng liên kết lớn hơn gần 1,7 lần.', 'Thiếc bền hơn vì khối lượng hạt nhân nhỏ hơn nên dễ giữ hơn.', 'Không so được vì hai hạt nhân khác số khối.', `Thiếc bền hơn, vì ${m('1731{,}6/226=7{,}66')} nhỏ hơn ${m('1020{,}5/120=8{,}50')} MeV.`], doc: true },
    8: { de: `Phản ứng ${m('{}^{2}_{1}\\mathrm{H}+{}^{3}_{1}\\mathrm{H}\\to{}^{4}_{2}\\mathrm{He}+{}^{1}_{0}\\mathrm{n}')} có tổng khối lượng giảm đi ${m('0{,}018883\\ \\mathrm{u}')}. Năng lượng toả ra là`, ops: ['17,6 MeV cho mỗi nuclôn tham gia.', '17,6 MeV cho một phản ứng.', '3,52 MeV cho một phản ứng.', '0,018883 MeV cho một phản ứng.'], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, lực hạt nhân, phổ kế khối lượng -->
<section class="page">
${head('Bài 22 (mục II). Năng lượng liên kết hạt nhân', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu được đặc điểm của <b>lực hạt nhân</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Từ khối lượng đo được, tính <b>độ hụt khối</b> và <b>năng lượng liên kết</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Dùng <b>năng lượng liên kết riêng</b> so sánh độ bền vững của các hạt nhân</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card">
<p style="margin:0 0 1mm">Hạt nhân heli-4 gồm 2 prôtôn và 2 nơtron. Đo thật chính xác thì khối lượng hạt nhân so với tổng khối lượng 2 prôtôn và 2 nơtron để riêng là</p>
<div class="opt"><span class="b">A</span><span>Lớn hơn một chút</span></div>
<div class="opt"><span class="b">B</span><span>Bằng đúng nhau</span></div>
<div class="opt"><span class="b">C</span><span>Nhỏ hơn một chút</span></div>
<div class="ln"><b>Dự đoán, vì sao:</b></div>
</div>
<h3><i>3</i>Lực hạt nhân</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Lực hạt nhân</b> là lực <b>hút</b> giữa các nuclôn, giữ chúng lại trong hạt nhân; không phải lực tĩnh điện hay lực hấp dẫn.</li>
<li><b>Không phụ thuộc điện tích</b>: các cặp p–p, p–n, n–n đều hút nhau như nhau.</li>
<li>Cường độ <b>rất lớn</b> (thắng lực đẩy tĩnh điện giữa các prôtôn) nhưng tầm tác dụng <b>rất ngắn</b>, cỡ ${m('10^{-15}\\ \\mathrm{m}')}.</li>
</ul></div>${hinh.lucHatNhan()}</div>
${ktn([2])}
<h3><i>4</i>Đo khối lượng hạt nhân (mở rộng)</h3>${tag('1·2')}
<div class="tt-ly">
<ul><li><b>Làm:</b> phổ kế khối lượng biến nguyên tử thành ion, tăng tốc rồi cho bay vào từ trường đều; từ bán kính quỹ đạo tính ra khối lượng ion, cộng ${m('m_e')} ra khối lượng <b>nguyên tử</b> (hiệu chuẩn bằng cacbon-12 đúng 12 u).</li></ul>
<ul><li><b>Thấy:</b> nguyên tử ${hn(4, 2, 'He')} đo được ${m('4{,}002603\\ \\mathrm{u}')}, nhỏ hơn tổng 2 nguyên tử ${hn(1, 1, 'H')} và 2 nơtron rời (${m('4{,}032980\\ \\mathrm{u}')}) khoảng ${m('0{,}03\\ \\mathrm{u}')}; đơteri, cacbon-12 cũng vậy.</li></ul>
<ul><li><b>Rút ra:</b> khối lượng hạt nhân <b>nhỏ hơn</b> tổng khối lượng các nuclôn tạo nên nó; phần chênh là <b>độ hụt khối</b> ${m('\\Delta m')}.</li></ul>
<ul><li>Phổ kế đo khối lượng nguyên tử (gồm cả êlectron), không đo thẳng hạt nhân. ${m('\\Delta m')} chỉ cỡ 0,75 % khối lượng nên phải giữ đủ 6 chữ số thập phân.</li></ul>
</div>
<div class="fig-side" style="grid-template-columns:1fr 46mm;align-items:center"><div class="fx"><div class="ten">Đơn vị khối lượng nguyên tử và khối lượng các hạt</div><div class="fxl">${m('\\begin{aligned}1\\ \\mathrm{u}&=1{,}66054\\cdot10^{-27}\\ \\mathrm{kg}\\approx931{,}5\\ \\mathrm{MeV}/c^{2}\\\\m_p&=1{,}007276\\ \\mathrm{u}\\\\m_n&=1{,}008665\\ \\mathrm{u}\\\\m_e&=0{,}000549\\ \\mathrm{u}\\end{aligned}')}</div></div>${hinh.doHutKhoi('Vẽ phóng đại: phần chênh chỉ 0,75 %. Nguyên tử nhẹ hơn tổng các hạt rời.')}</div>
<table class="gon"><tr><th>Nguyên tử</th><th>Đo được (u)</th><th>Tổng nuclôn rời (u)</th><th>${m('\\Delta m')} (u)</th></tr>
<tr><td>${hn(2, 1, 'H')}</td><td>2,014102</td><td>2,016490</td><td>0,002388</td></tr>
<tr><td>${hn(4, 2, 'He')}</td><td>4,002603</td><td>4,032980</td><td>0,030377</td></tr>
<tr><td>${hn(12, 6, 'C')}</td><td>12,000000</td><td>12,098940</td><td>0,098940</td></tr></table>
${ktn([3])}
${foot(1)}</section>

<!-- TRANG 2: Einstein, độ hụt khối, năng lượng liên kết, độ bền -->
<section class="page">
${head('KHỐI LƯỢNG – NĂNG LƯỢNG · NĂNG LƯỢNG LIÊN KẾT')}
<h3><i>1</i>Hệ thức Einstein</h3>${tag('2·1')}
<div class="tt-ly">
<div class="fx"><div class="ten">Hệ thức Einstein</div><span class="big">${m('E=mc^2')}</span> &nbsp;<span class="hint">${m('c=3\\cdot10^{8}\\ \\mathrm{m/s}')}: tốc độ ánh sáng trong chân không</span></div>
<ul><li>Vật có khối lượng ${m('m')} thì có năng lượng ${m('E=mc^2')}; vật đứng yên có năng lượng nghỉ ${m('E_0=m_0c^2')}.</li></ul>
<ul><li>${m('c')} rất lớn nên khối lượng nhỏ ứng với năng lượng rất lớn: ${m('1\\ \\mathrm{u}\\cdot c^2=931{,}5\\ \\mathrm{MeV}')}; năng lượng nghỉ một prôtôn ${m('1{,}007276\\times931{,}5\\approx938{,}3\\ \\mathrm{MeV}')}.</li></ul></div>
<h3><i>2</i>Độ hụt khối, năng lượng liên kết, năng lượng liên kết riêng</h3>${tag('2·2')}
<div class="tt-ly">
<div class="fx"><div class="ten">Độ hụt khối</div><div class="fxl">${m('\\Delta m=Zm_p+(A-Z)m_n-m_X')}</div>
<ul class="dn"><li><span class="ky">${m('Z')}</span><span>số prôtôn; ${m('A-Z')}: số nơtron</span></li><li><span class="ky">${m('m_X')}</span><span>khối lượng hạt nhân (u)</span></li></ul></div>
<ul><li>Đề cho khối lượng <b>nguyên tử</b> (đã gồm ${m('Z')} êlectron) thì cộng thêm ${m('Zm_e')} vào tổng hạt rời.</li></ul>

<ul><li><b>Năng lượng liên kết</b> ${m('E_{lk}')} là năng lượng tối thiểu để tách hạt nhân thành các nuclôn rời, cũng bằng năng lượng <b>toả ra</b> khi các nuclôn kết hợp thành hạt nhân.</li></ul>
<div class="fx"><div class="ten">Năng lượng liên kết</div><div class="fxl">${m('\\begin{aligned}E_{lk}&=\\Delta m\\,c^2\\\\&=\\Delta m\\,(\\mathrm{u})\\times931{,}5\\ \\ (\\mathrm{MeV})\\end{aligned}')}</div></div>
<ul><li><b>Năng lượng liên kết riêng</b> là năng lượng liên kết tính cho một nuclôn; càng lớn thì hạt nhân càng <b>bền vững</b>.</li></ul>
<div class="fx"><div class="ten">Năng lượng liên kết riêng</div>${m('E_{lkr}=\\dfrac{E_{lk}}{A}')} &nbsp;<span class="hint">(MeV/nuclôn; ${m('A')}: số khối)</span></div>
<div class="vd"><b>Ví dụ:</b> hạt nhân ${hn(40, 20, 'Ca')}, ${m('m_X=39{,}951611\\ \\mathrm{u}')}:<span class="vrk"><span>${m('\\Delta m=20\\cdot1{,}007276+20\\cdot1{,}008665-39{,}951611')}</span><span>${m('\\phantom{\\Delta m}=0{,}367209\\ \\mathrm{u}')}</span><span>${m('E_{lk}=0{,}367209\\times931{,}5\\approx342{,}1\\ \\mathrm{MeV}')}</span><span>${m('E_{lkr}=342{,}1/40\\approx8{,}55\\ \\mathrm{MeV}')}/nuclôn</span></span></div>
</div>
${ktn([4])}
<h3><i>3</i>Độ bền vững của hạt nhân</h3>${tag('2·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 54mm"><div><ul style="margin-top:0">
<li>Hạt nhân nhẹ: ${m('E_{lkr}')} tăng rất nhanh theo ${m('A')} (liti-6 chỉ cỡ 5,3 MeV/nuclôn).</li>
<li>Vùng ${m('A')} khoảng 50–80: cực đại cỡ <b>8,8 MeV/nuclôn</b>, quanh <b>sắt-56</b>, bền vững nhất.</li>
<li>Hạt nhân nặng hơn: ${m('E_{lkr}')} giảm dần tới vùng urani (urani-235: 7,59 MeV/nuclôn, dù ${m('E_{lk}=1783{,}9\\ \\mathrm{MeV}')} lớn gần gấp bốn sắt-56).</li>
<li>Hạt nhân nhẹ hợp lại hay hạt nhân nặng vỡ ra đều tiến về phía đỉnh, nên đều <b>toả</b> năng lượng.</li>
</ul></div>${hinh.duongCongLkr()}</div>
${ktn([5])}
${foot(2)}</section>

<!-- TRANG 3: năng lượng hạt nhân và hoá học, bẫy -->
<section class="page">
${head('NĂNG LƯỢNG HẠT NHÂN · BA CÁI BẪY')}
<h3><i>1</i>Vì sao năng lượng hạt nhân lớn hơn năng lượng hoá học</h3>${tag('3·1')}
<div class="tt-ly"><ul>
<li>Phản ứng hoá học (đốt cháy) chỉ đổi lớp êlectron ngoài: cỡ <b>vài eV</b> mỗi phân tử.</li>
<li>Liên kết hạt nhân cỡ <b>vài MeV</b> mỗi nuclôn: gấp khoảng một triệu lần.</li>
<li>Tạo thành 1 g heli-4 từ nuclôn rời (${m('E_{lk}=28{,}3\\ \\mathrm{MeV}')} mỗi hạt nhân):<span class="vrk"><span>${m('N=\\tfrac{1}{4}\\cdot6{,}02\\cdot10^{23}\\approx1{,}5\\cdot10^{23}')} hạt nhân</span><span>${m('E\\approx1{,}5\\cdot10^{23}\\cdot28{,}3\\cdot1{,}6\\cdot10^{-13}\\approx6{,}8\\cdot10^{11}\\ \\mathrm{J}')}</span></span>bằng năng lượng đốt khoảng 25 tấn than (${m('2{,}7\\cdot10^{7}\\ \\mathrm{J/kg}')}).</li>
</ul></div>
<h3><i>2</i>Ba cái bẫy hay sập</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Hạt nhân nhẹ hơn thì khối lượng đã mất đi.”</b> Không mất: khối lượng hụt ứng với năng lượng đã toả ra, ${m('E_{lk}=\\Delta m\\,c^2')}. Nhân ${m('\\Delta m')} (u) với 931,5 ra MeV (đã gồm ${m('c^2')}).</span></div>
<div class="trap"><span><b>“Năng lượng liên kết lớn là bền.”</b> Hạt nhân to đương nhiên có ${m('E_{lk}')} lớn; phải chia cho ${m('A')}, so bằng ${m('E_{lkr}')}.</span></div>
<div class="trap"><span><b>“Hạt nhân càng lớn càng bền.”</b> Hạt nhân nhẹ thì ${m('E_{lkr}')} tăng theo ${m('A')}; qua vùng sắt thì giảm dần.</span></div>
<div class="trap"><span><b>Quên êlectron, làm tròn sớm.</b> Đề cho khối lượng nguyên tử thì phải cộng ${m('Zm_e')}; giữ đủ 6 chữ số thập phân khi trừ.</span></div></div>
${ktn([6, 7, 8])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Lực hạt nhân là gì? Ba đặc điểm?', 4)}
${cot('<b>2.</b> Độ hụt khối là gì? Viết công thức; khi nào phải cộng ' + m('Zm_e') + '?', 6)}
${cot('<b>3.</b> Năng lượng liên kết là gì? Hạt nhân hình thành thì toả hay thu năng lượng?', 5)}
${cot('<b>4.</b> Năng lượng liên kết riêng là gì? Vì sao dùng nó để so độ bền?', 5)}
${cot('<b>5.</b> ' + m('E_{lkr}') + ' lớn nhất ở đâu? Vì sao nhẹ hợp lại hay nặng vỡ ra đều toả năng lượng?', 5)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, video thí nghiệm -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
${box(thuThach([
  ['★', `Hạt nhân ${hn(16, 8, 'O')} có độ hụt khối ${m('0{,}137005\\ \\mathrm{u}')}. Tính năng lượng liên kết riêng (lấy ${U}).`, 3],
  ['★★', 'Vì sao urani có năng lượng liên kết lớn hơn sắt-56 mà lại kém bền hơn?', 3],
  ['★★★', 'Tổng năng lượng liên kết của các hạt nhân sau phản ứng lớn hơn trước phản ứng: phản ứng toả hay thu năng lượng? Vì sao không cần biết riêng độ hụt khối?', 5],
]))}
<h3><i>3</i>Thí nghiệm của bài</h3>
${phet([['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l12-nllk-01-20261126-2.mp4', 'Hai nam châm vòng và chiếc đai (49 giây)', wl('Dự đoán: bỏ đai thì vòng trên', 1) + wl('Thấy:', 1) + wl('Chiếc đai giống lực nào trong hạt nhân:', 1)]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (B3–B11, E1); ví dụ để trống cho giáo viên giải mẫu trên lớp -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Độ hụt khối, năng lượng liên kết từ khối lượng hạt nhân ★</h3>${tag('7·1')}
${vd('Phần III', `Hạt nhân nitơ ${hn(14, 7, 'N')} có khối lượng hạt nhân ${m('m_X=13{,}999231\\ \\mathrm{u}')}. Cho ${MP}, ${U}. Năng lượng liên kết của hạt nhân ${hn(14, 7, 'N')} bằng bao nhiêu MeV? <i>(Kết quả làm tròn đến số nguyên.)</i>`, 4)}
${tl('Phần III', `Hạt nhân liti ${hn(7, 3, 'Li')} có khối lượng hạt nhân ${m('m_X=7{,}014356\\ \\mathrm{u}')}. Cho ${MP}, ${U}. Năng lượng liên kết của hạt nhân ${hn(7, 3, 'Li')} bằng bao nhiêu MeV? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(3) + p3())}
<h3><i>2</i>Dạng 2 · Năng lượng liên kết riêng, so độ bền ★★</h3>${tag('7·2')}
${vd('Phần II', `Hạt nhân neon ${hn(20, 10, 'Ne')} có khối lượng hạt nhân ${m('m_X=19{,}986950\\ \\mathrm{u}')}. Cho ${MP}, ${U}; năng lượng liên kết riêng của ${hn(4, 2, 'He')} là 7,07 MeV/nuclôn, của ${hn(56, 26, 'Fe')} là 8,79 MeV/nuclôn.`
  + p2(['Độ hụt khối của hạt nhân neon xấp xỉ 0,1725 u.',
        'Năng lượng liên kết của hạt nhân neon xấp xỉ 160,6 MeV.',
        'Năng lượng liên kết riêng của hạt nhân neon xấp xỉ 16,1 MeV/nuclôn.',
        'Hạt nhân neon bền vững hơn hạt nhân sắt-56.']), 5)}
${tl('Phần II', `Hạt nhân magie ${hn(24, 12, 'Mg')} có khối lượng hạt nhân ${m('m_X=23{,}978454\\ \\mathrm{u}')}. Cho ${MP}, ${U}; năng lượng liên kết riêng của ${hn(4, 2, 'He')} là 7,07 MeV/nuclôn, của ${hn(56, 26, 'Fe')} là 8,79 MeV/nuclôn.`
  + p2(['Hạt nhân magie có 12 prôtôn và 12 nơtron.',
        'Độ hụt khối của hạt nhân magie xấp xỉ 0,2128 u.',
        'Năng lượng liên kết riêng của hạt nhân magie xấp xỉ 198 MeV/nuclôn.',
        'Hạt nhân magie bền vững hơn heli-4 nhưng kém bền vững hơn sắt-56.']), lines(4))}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Sắp xếp các hạt nhân theo độ bền vững ★★</h3>${tag('8·1')}
${vd('Phần I', `Bảng cho số khối và năng lượng liên kết của bốn hạt nhân:
<table class="gon"><tr><th>Hạt nhân</th><th>${hn(9, 4, 'Be')}</th><th>${hn(20, 10, 'Ne')}</th><th>${hn(90, 38, 'Sr')}</th><th>${hn(208, 82, 'Pb')}</th></tr>
<tr><td>${m('E_{lk}')} (MeV)</td><td>58,16</td><td>160,64</td><td>782,63</td><td>1636,43</td></tr></table>
Các hạt nhân trên sắp xếp theo thứ tự <b>tăng dần</b> độ bền vững là`
  + p1([`${m('\\mathrm{Be,\\ Ne,\\ Sr,\\ Pb}')}.`, `${m('\\mathrm{Be,\\ Pb,\\ Ne,\\ Sr}')}.`, `${m('\\mathrm{Pb,\\ Sr,\\ Ne,\\ Be}')}.`, `${m('\\mathrm{Sr,\\ Ne,\\ Pb,\\ Be}')}.`], true), 0)}
${tl('Phần I', `Bảng cho số khối và năng lượng liên kết của bốn hạt nhân:
<table class="gon"><tr><th>Hạt nhân</th><th>${hn(3, 2, 'He')}</th><th>${hn(28, 14, 'Si')}</th><th>${hn(62, 28, 'Ni')}</th><th>${hn(238, 92, 'U')}</th></tr>
<tr><td>${m('E_{lk}')} (MeV)</td><td>7,72</td><td>236,54</td><td>545,27</td><td>1801,71</td></tr></table>
Các hạt nhân trên sắp xếp theo thứ tự <b>tăng dần</b> độ bền vững là`
  + p1([`${m('\\mathrm{He,\\ Si,\\ Ni,\\ U}')}.`, `${m('\\mathrm{U,\\ Ni,\\ Si,\\ He}')}.`, `${m('\\mathrm{He,\\ U,\\ Si,\\ Ni}')}.`, `${m('\\mathrm{Ni,\\ Si,\\ U,\\ He}')}.`], true), chon())}
<h3><i>4</i>Dạng 4 · Đề cho khối lượng nguyên tử ★★★</h3>${tag('8·2')}
${vd('Phần III', `Nguyên tử canxi ${hn(40, 20, 'Ca')} có khối lượng nguyên tử ${m('m_{nt}=39{,}962591\\ \\mathrm{u}')}. Cho ${MP}, ${ME}, ${U}. Năng lượng liên kết riêng của hạt nhân canxi bằng bao nhiêu MeV/nuclôn? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, 5)}
${tl('Phần III', `Nguyên tử nhôm ${hn(27, 13, 'Al')} có khối lượng nguyên tử ${m('m_{nt}=26{,}981538\\ \\mathrm{u}')}. Cho ${MP}, ${ME}, ${U}. Năng lượng liên kết của hạt nhân nhôm bằng bao nhiêu MeV? <i>(Kết quả làm tròn đến số nguyên.)</i>`, lines(4) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Từ năng lượng liên kết riêng tìm khối lượng hạt nhân ★★★</h3>${tag('9·1')}
<div class="fig-side" style="grid-template-columns:1fr 46mm">${vd('Phần III', `Hạt nhân kripton ${hn(84, 36, 'Kr')} có năng lượng liên kết riêng 8,72 MeV/nuclôn. Cho ${MP}, ${U}. Khối lượng hạt nhân kripton bằng bao nhiêu u? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, 7)}${hinh.hutKhoiKr()}</div>
${tl('Phần III', `Hạt nhân lưu huỳnh ${hn(32, 16, 'S')} có năng lượng liên kết riêng 8,49 MeV/nuclôn. Cho ${MP}, ${U}. Khối lượng hạt nhân lưu huỳnh nhỏ hơn tổng khối lượng các nuclôn rời tạo nên nó bao nhiêu phần trăm? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(4) + p3())}
<h3><i>6</i>Dạng 6 · Năng lượng tạo thành cả một mẫu chất ★★★</h3>${tag('9·2')}
${vd('Phần III', `Hạt nhân cacbon ${hn(12, 6, 'C')} có độ hụt khối ${m('\\Delta m=0{,}098940\\ \\mathrm{u}')}; khối lượng mol của cacbon-12 là 12 g/mol. Lấy ${U}, ${J}. Năng lượng toả ra khi tạo thành 3,0 g cacbon-12 từ các nuclôn rời là ${m('x\\cdot10^{12}\\ \\mathrm{J}')}. Tìm ${m('x')} <i>(làm tròn kết quả đến chữ số hàng phần trăm)</i>.`, 5)}
${tl('Phần III', `Hạt nhân neon ${hn(20, 10, 'Ne')} có độ hụt khối ${m('\\Delta m=0{,}172460\\ \\mathrm{u}')}; khối lượng mol của neon-20 là 20 g/mol. Lấy ${U}, ${J}. Năng lượng toả ra khi tạo thành 4,0 g neon-20 từ các nuclôn rời bằng năng lượng toả ra khi đốt bao nhiêu tấn than? Biết năng suất toả nhiệt của than là ${m('2{,}7\\cdot10^{7}\\ \\mathrm{J/kg}')}. <i>(Kết quả làm tròn đến số nguyên.)</i>`, lines(4) + p3())}
<h3><i>7</i>Bài tổng hợp: heli-4</h3>${tag('9·3')}
${tl('Phần II · gộp dạng 2, 4, 6', `Nguyên tử heli ${hn(4, 2, 'He')} có khối lượng nguyên tử ${m('m_{nt}=4{,}002603\\ \\mathrm{u}')}; khối lượng mol 4 g/mol. Cho ${MP}, ${ME}, ${U}, ${J}. Năng lượng liên kết riêng của ${hn(16, 8, 'O')} là 7,98 MeV/nuclôn.`
  + p2(['Độ hụt khối của hạt nhân heli-4 xấp xỉ 0,0304 u.',
        'Năng lượng liên kết riêng của hạt nhân heli-4 xấp xỉ 28,3 MeV/nuclôn.',
        'Hạt nhân heli-4 bền vững hơn hạt nhân oxi-16.',
        `Tạo thành 1,0 g heli-4 từ các nuclôn rời toả ra năng lượng khoảng ${m('6{,}8\\cdot10^{11}\\ \\mathrm{J}')}.`]), lines(5))}
<div class="dap"><b>Đáp án phần tự làm (in ngược):</b> D1: 39,2 &nbsp;|&nbsp; D2: a) Đúng · b) Đúng · c) Sai · d) Đúng &nbsp;|&nbsp; D3: C &nbsp;|&nbsp; D4: 225 &nbsp;|&nbsp; D5: 0,90 &nbsp;|&nbsp; D6: 115 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};

export const traTT = 'lực hạt nhân 1·1 · khối lượng, u 1·2 · Einstein 2·1 · Δm, E<sub>lk</sub>, E<sub>lkr</sub> 2·2 · độ bền 2·3 · hoá học – hạt nhân 3·1 · bẫy 3·2 · dạng 1–2 → 7·1 · dạng 3–4 → 8·1 · dạng 5–6 → 9·1';
