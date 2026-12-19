// Bố cục TÓM TẮT ruột tập VL12 Bài 22 mục IV và Bài 24 (SGK KNTT; bản cũ in Bài 19) · Phản ứng phân hạch, phản ứng nhiệt hạch và ứng dụng (lesson 17) — theo BRIEF-tom-tat.md, mẫu bai14-tomtat.mjs.
// Nguồn: content/lesson-samples/l12-phan-hach-nhiet-hach/theory.src.html (bản khớp SGK 17/12) + scripts/data/bai-tap-mau/17.json (5 dạng).
// Bài không có PhET → mã QR trỏ hai video thí nghiệm của bài (bẫy chuột + bóng bàn; bàn ghim + tấm bìa).
// Đáp số phần tự làm tính bằng Python 18/12/2026 (1 u = 931,5 MeV/c², 1 MeV = 1,6·10⁻¹³ J, N_A = 6,02·10²³ mol⁻¹):
//   D1: k = 39&nbsp;600/40&nbsp;000 = 0,99 → B · D2: 236 = 141 + 92 + x → x = 3 · D3: (26,974406 + 4,001506 − 29,970085 − 1,008665)·931,5 = −2,64 → −2,6
//   D4: 0,1 mol T → 6,02·10²² · 17,6 · 1,6·10⁻¹³ = 1,695·10¹¹ J → /2,7·10⁷ = 6 279 kg → 6,3 tấn
//   D5: 1200/0,3 = 4000 MW · 86 400 s = 3,456·10¹⁴ J → /3,2·10⁻¹¹ = 1,08·10²⁵ → 17,94 mol → 4,2 kg
//   Tổng hợp: x = 2 (a sai); Δm = 0,1982 u → W = 184,6 MeV (b đúng); 1,0 g → 2,562·10²¹ · 184,6 · 1,6·10⁻¹³ = 7,57·10¹⁰ J (c đúng); k = 1,02 > 1 nên công suất tăng (d sai)
//   Bài toán mẫu (web mục V, thêm 19/12): x = 3; Δm = 0,1859 u → W = 173,2 MeV; 1 g → 2,562·10²¹ hạt → 7,10·10¹⁰ J → /2,7·10⁷ = 2 629 kg ≈ 2,6 tấn.
//   Ví dụ (không in): D1 k = 1,004 · D2 X = nơtron · D3 W₁ = 17,59 MeV, W₂ = −1,19 MeV · D4 8,48·10¹¹ J → 8,5 · D5 28,46 kg → 28
export const traTT = 'bảo toàn 1·1 · năng lượng toả ra 1·2 · phân hạch 2·1 · hệ số k 2·2 · lò phản ứng 2·3 · nhiệt hạch 2·4 · bẫy 3·1 · bài toán mẫu 3·2 · dạng 1–2 → 7·1 · dạng 3–4 → 8·1 · dạng 5 → 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag, hinh } = K;
  const { vd, tl, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, lines, wl } = T;
  const n0 = '{}^{1}_{0}\\mathrm{n}', U = '{}^{235}_{92}\\mathrm{U}';
  const MeVJ = `<span class="nw">${m('1\\ \\mathrm{MeV}=1{,}6\\cdot10^{-13}\\ \\mathrm{J}')}</span>`;
  const NA = `<span class="nw">${m('N_A=6{,}02\\cdot10^{23}\\ \\mathrm{mol^{-1}}')}</span>`;
  const uMeV = `<span class="nw">${m('1\\ \\mathrm{u}=931{,}5\\ \\mathrm{MeV}/c^2')}</span>`;
  const KTN = {
    1: { de: `Cho phản ứng phân hạch ${m(`${U}+${n0}\\to{}^{137}_{52}\\mathrm{Te}+{}^{97}_{40}\\mathrm{Zr}+x\\,${n0}`)}. Giá trị của ${m('x')} là`, ops: [m('x=1'), m('x=2'), m('x=3'), m('x=4')] },
    2: { de: 'Phản ứng có tổng khối lượng nghỉ của các hạt trước nhỏ hơn của các hạt sau thì', ops: ['toả năng lượng, vì khối lượng giảm.', 'thu năng lượng, phải cấp thêm năng lượng cho phản ứng.', 'không trao đổi năng lượng, vì khối lượng bảo toàn.', 'toả năng lượng, vì khối lượng tăng.'], doc: true },
    3: { de: 'Phân hạch U-235 toả năng lượng vì', ops: ['tổng khối lượng nghỉ sau phản ứng nhỏ hơn trước.', 'nơtron bắn vào bị hấp thụ, động năng của nó thành nhiệt.', 'hai hạt nhân urani kết hợp lại thành hạt nhân nặng hơn.', 'êlectron của nguyên tử urani chuyển mức, phát sáng.'], doc: true },
    4: { de: 'Về mô hình bàn ghim, phát biểu nào sau đây <b>sai</b>?', ops: ['Ghim cắm càng sát, số ghim đổ càng nhiều.', `Ghim cắm sát hơn giống ${m('k')} lớn hơn: khi ${m('k\\gt1')} thì dây chuyền lan rộng dần.`, 'Ghim đổ làm đổ ghim bên cạnh, như nơtron mồi phân hạch tiếp theo.', 'Từ bàn ghim tìm được khối lượng tới hạn của urani.'], doc: true },
    5: { de: 'Điều kiện để phản ứng nhiệt hạch xảy ra là', ops: ['có nơtron chậm bắn vào các hạt nhân nhẹ.', 'nhiệt độ phòng, áp suất thấp, duy trì đủ lâu.', `nhiệt độ ${m('10^7')}–${m('10^8')} K, mật độ lớn, duy trì đủ lâu.`, 'chỉ cần đặt hai hạt nhân nhẹ sát nhau.'], doc: true },
    6: { de: 'Phân hạch khác nhiệt hạch ở chỗ', ops: ['phân hạch toả năng lượng, còn nhiệt hạch thu năng lượng.', 'phân hạch cần nhiệt độ rất cao, nhiệt hạch xảy ra ở nhiệt độ thường.', 'phân hạch chỉ có trong lòng sao, nhiệt hạch chỉ có trong lò phản ứng.', 'phân hạch: hạt nhân nặng vỡ ra; nhiệt hạch: hạt nhân nhẹ kết hợp lại.'], doc: true },
    7: { de: `Mỗi phân hạch U-235 toả trung bình ${m('200\\ \\mathrm{MeV}')}; ${MeVJ}. Số phân hạch cần để toả ra ${m('1\\ \\mathrm{J}')} là`, ops: [m('3{,}1\\cdot10^{10}'), m('3{,}1\\cdot10^{13}'), m('1{,}25\\cdot10^{10}'), m('6{,}25\\cdot10^{12}')] },
  };
  const ktn = ktnTu(KTN);

  return `
<!-- TRANG 1: mục tiêu, dự đoán, phản ứng hạt nhân, năng lượng toả ra -->
<section class="page">
${head('Bài 22 (IV) và Bài 24. Phản ứng phân hạch, phản ứng nhiệt hạch', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Viết phản ứng hạt nhân; tính <b>năng lượng</b> phản ứng</div>
<div style="margin:.3mm 0"><span class="ck"></span>Mô tả <b>phân hạch</b>, dây chuyền (hệ số ${m('k')}), lò phản ứng</div>
<div style="margin:.3mm 0"><span class="ck"></span>Nêu <b>nhiệt hạch</b> và điều kiện xảy ra</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card">
<p style="margin:0 0 1mm">Nhà máy điện hạt nhân không đốt than, không đốt khí: trong lò chỉ có những thanh nhiên liệu urani ngâm trong nước. Trong lò, thứ gì biến đổi để sinh ra nhiệt?</p>
<div class="opt"><span class="b">A</span><span>Phản ứng hoá học giữa urani với nước</span></div>
<div class="opt"><span class="b">B</span><span>Bản thân hạt nhân urani</span></div>
<div class="opt"><span class="b">C</span><span>Nhiệt còn lại trong lòng đất</span></div>
<div class="opt"><span class="b">D</span><span>Ma sát giữa nước và thanh nhiên liệu</span></div>
<div class="ln"><b>Dự đoán:</b></div>
</div>
<h3><i>3</i>Phản ứng hạt nhân và các định luật bảo toàn</h3>${tag('1·1')}
<div class="tt-ly">
<ul>
<li><b>Phản ứng hạt nhân</b> là quá trình biến đổi hạt nhân này thành hạt nhân khác.</li>
<li><b>Tự phát:</b> hạt nhân không bền tự biến đổi, ví dụ phân rã phóng xạ. <b>Kích thích:</b> hạt nhân tương tác với hạt khác rồi biến đổi, ví dụ phân hạch, nhiệt hạch.</li>
</ul>
<div class="fx"><div class="ten">Phản ứng ${m('X_1+X_2\\to X_3+X_4')} luôn có</div><div class="fxl" style="display:grid;grid-template-columns:auto 1fr;gap:.4mm 4mm;align-items:baseline"><span>${m('Z_1+Z_2=Z_3+Z_4')}</span><span>(bảo toàn điện tích)</span><span>${m('A_1+A_2=A_3+A_4')}</span><span>(bảo toàn số nuclôn)</span></div>
<ul class="dn"><li><span class="ky">${m('Z_i')}</span><span>điện tích của hạt thứ ${m('i')}, tính theo ${m('e')}</span></li><li><span class="ky">${m('A_i')}</span><span>số nuclôn của hạt thứ ${m('i')}</span></li></ul></div>
<ul>
<li>Còn bảo toàn <b>năng lượng toàn phần</b> và <b>động lượng</b>.</li>
<li><b>Không</b> bảo toàn khối lượng nghỉ (khối lượng của hạt khi đứng yên): phần hụt đi chính là năng lượng.</li>
</ul>
<div class="vd"><b>Ví dụ:</b> ${m(`${n0}+${U}\\to{}^{144}_{56}\\mathrm{Ba}+{}^{89}_{36}\\mathrm{Kr}+3\\,${n0}`)}. Số nuclôn: ${m('1+235=144+89+3')}; điện tích: ${m('0+92=56+36+0')}. Nhớ cộng cả các nơtron.</div>
</div>
${ktn([1])}
<h3><i>4</i>Năng lượng toả ra của phản ứng hạt nhân</h3>${tag('1·2')}
<div class="tt-ly">
<div class="fx"><div class="ten">Năng lượng của phản ứng</div>${m('W=\\left(m_1+m_2-m_3-m_4\\right)c^2')}
<ul class="dn"><li><span class="ky">${m('W')}</span><span>năng lượng toả ra (${m('W\\gt0')}) hay thu vào (${m('W\\lt0')}), đơn vị J hoặc MeV</span></li><li><span class="ky">${m('m_1,\\,m_2')}</span><span>khối lượng nghỉ các hạt trước phản ứng (u)</span></li><li><span class="ky">${m('m_3,\\,m_4')}</span><span>khối lượng nghỉ các hạt sau phản ứng (u); sau có nhiều hạt thì cộng đủ, kể cả các nơtron</span></li><li><span class="ky">${m('c^2')}</span><span>khối lượng tính bằng u thì ${m('c^2=931{,}5\\ \\mathrm{MeV/u}')}</span></li></ul></div>
<ul>
<li>${m('\\Delta m=\\sum m')}<sub>trước</sub> ${m('-\\sum m')}<sub>sau</sub> là độ hụt khối <b>của phản ứng</b>, khác độ hụt khối của một hạt nhân.</li>
<li>Đổi đơn vị: ${uMeV}; ${MeVJ}.</li>
</ul>
<div class="chot"><div class="nhan">Trước nặng hơn thì toả</div>Khối lượng nghỉ giảm thì ${m('W\\gt0')}: phản ứng toả năng lượng. Khối lượng nghỉ tăng thì ${m('W\\lt0')}: phản ứng thu năng lượng.</div>
</div>
${ktn([2])}
${foot(1)}</section>

<!-- TRANG 2: phân hạch, dây chuyền, lò phản ứng, nhiệt hạch -->
<section class="page">
${head('PHÂN HẠCH · LÒ PHẢN ỨNG · NHIỆT HẠCH')}
<h3><i>1</i>Phân hạch: hạt nhân nặng vỡ ra</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Phân hạch</b>: hạt nhân rất nặng hấp thụ một <b>nơtron chậm</b> (nơtron nhiệt, động năng dưới ${m('0{,}1')} eV) rồi vỡ thành hai hạt nhân nhẹ hơn.</li>
<li>Mỗi phân hạch sinh thêm 2–3 nơtron và tia ${m('\\gamma')}. Một phân hạch U-235 toả trung bình cỡ ${m('200\\ \\mathrm{MeV}')}.</li>
<li>Toả năng lượng vì hai mảnh vỡ bền hơn: năng lượng liên kết riêng ${m('E_{lkr}')} lớn hơn của urani, nên tổng khối lượng nghỉ giảm.</li>
</ul></div>${hinh.phanHach('Nơtron chậm làm vỡ U-235 thành Ba và Kr, kèm 3 nơtron và tia γ.')}</div>
${ktn([3])}
<h3><i>2</i>Phản ứng dây chuyền, hệ số nhân nơtron</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Phản ứng dây chuyền</b>: nơtron sinh ra lại gây phân hạch tiếp theo.</li>
<li><b>Khối lượng tới hạn</b> ${m('m_{th}')}: lượng nhiên liệu tối thiểu để giữ ${m('k\\ge1')}. Nhỏ hơn ${m('m_{th}')} thì quá nhiều nơtron lọt ra ngoài, dây chuyền tắt.</li>
</ul></div>${hinh.chuoiNotron('Ba thế hệ nơtron ứng với k < 1, k = 1 và k > 1.')}</div>
<div class="fx"><div class="ten">Hệ số nhân nơtron</div>${m('k=N_{\\text{sau}}\\,/\\,N')}<sub>trước</sub>
<div class="fxl"><span class="vrk"><span>${m('k\\lt1')}: dây chuyền tắt dần</span><span>${m('k=1')}: tự duy trì, công suất không đổi</span><span>${m('k\\gt1')}: số nơtron tăng nhanh</span></span></div>
<ul class="dn"><li><span class="ky">${m('N')}<sub>trước</sub></span><span>số nơtron của một thế hệ</span></li><li><span class="ky">${m('N_{\\text{sau}}')}</span><span>số nơtron của thế hệ kế tiếp</span></li></ul></div>
<div class="vd"><b>Ví dụ:</b> thế hệ trước ${m('1000')} nơtron, thế hệ sau ${m('1002')} thì ${m('k=1{,}002\\gt1')}: số nơtron tăng dần. ${m('k')} so với 1, không so với 2.</div>
<div class="tt-ly"><p><b>Mô hình bàn ghim</b> (số liệu minh hoạ): cắm 49 ghim thành lưới, thả bi thép, đếm số ghim đổ (3 lần).</p>
<table class="gon"><tr><th>Khoảng cách ghim</th><th>Số ghim đổ</th><th>Dây chuyền</th></tr>
<tr><td>4 cm</td><td>3 · 4 · 3</td><td>tắt dần, như ${m('k\\lt1')}</td></tr>
<tr><td>3 cm</td><td>9 · 8 · 10</td><td>tự duy trì, như ${m('k\\approx1')}</td></tr>
<tr><td>2 cm</td><td>36 · 34 · 37</td><td>lan gần hết bàn, như ${m('k\\gt1')}</td></tr></table>
<p>Mô hình chỉ bắt chước cách dây chuyền lan: không có nơtron, không cho khối lượng tới hạn thật.</p></div>
${ktn([4])}
<h3><i>3</i>Lò phản ứng và nhà máy điện hạt nhân</h3>${tag('2·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div><ul style="margin-top:0">
<li><b>Thanh nhiên liệu</b>: urani đã làm giàu (tỉ lệ U-235 vài phần trăm).</li>
<li><b>Thanh điều khiển</b> (bo, cađimi) hấp thụ mạnh nơtron: đẩy vào thì ${m('k')} giảm, kéo ra thì ${m('k')} tăng.</li>
<li><b>Chất làm chậm</b> (nước, than chì) biến nơtron nhanh thành nơtron nhiệt.</li>
<li><b>Chất tải nhiệt</b> mang nhiệt sang bộ trao đổi nhiệt, đun nước thành hơi; <b>tua bin</b> và <b>máy phát điện</b> biến nhiệt thành điện.</li>
<li>Ưu điểm: gần như không thải khí nhà kính, chạy liên tục. Nhược điểm: chất thải phóng xạ phải cách li hàng nghìn năm, chi phí lớn, rủi ro sự cố nặng.</li>
</ul></div>${hinh.loPhanUng('Nhiệt đi từ lò qua bộ trao đổi nhiệt tới tua bin, máy phát.')}</div>
<div class="chot"><div class="nhan">Giữ k = 1</div>Thanh điều khiển giữ ${m('k=1')} để công suất lò không đổi. Rút hết thanh ra thì ${m('k\\gt1')}: công suất và nhiệt độ tăng vọt.</div>
<h3><i>4</i>Nhiệt hạch: hạt nhân nhẹ kết hợp lại</h3>${tag('2·4')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Nhiệt hạch</b>: các hạt nhân rất nhẹ kết hợp thành hạt nhân nặng hơn.</li>
<li>Ví dụ: ${m(`{}^{2}_{1}\\mathrm{H}+{}^{2}_{1}\\mathrm{H}\\to{}^{3}_{2}\\mathrm{He}+${n0}`)}, toả vài MeV. Đề hay dùng: ${m(`{}^{2}_{1}\\mathrm{H}+{}^{3}_{1}\\mathrm{H}\\to{}^{4}_{2}\\mathrm{He}+${n0}`)}, toả cỡ ${m('17{,}6\\ \\mathrm{MeV}')}.</li>
<li><b>Điều kiện</b>: nhiệt độ rất cao (thực tế ${m('10^7')}–${m('10^8')} K; tính theo lí thuyết cỡ ${m('10^9')} K), mật độ đủ lớn, duy trì đủ lâu, vì các hạt nhân cùng dấu đẩy nhau.</li>
<li>Mặt Trời và các sao sáng nhờ nhiệt hạch; trên Trái Đất chưa phát điện bằng nhiệt hạch.</li>
</ul></div>${hinh.nhietHach('Đơteri và triti kết hợp thành He-4, bay ra một nơtron.')}</div>
${ktn([5])}
${foot(2)}</section>

<!-- TRANG 3: bẫy, so sánh hai phản ứng, bài toán mẫu -->
<section class="page">
${head('BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“U-235 tự vỡ như chất phóng xạ”.</b> Sai: phân hạch hầu như không tự xảy ra, phải có nơtron bắn vào. Phóng xạ là tự phát; phân hạch điều khiển được bằng ${m('k')}. Lò không nổ như bom vì nhiên liệu làm giàu thấp và luôn giữ ${m('k=1')}.</span></div>
<div class="trap"><span><b>“Khối lượng được bảo toàn”.</b> Sai: khối lượng nghỉ thay đổi. Phần hụt chuyển thành động năng các hạt sinh ra và bức xạ ${m('\\gamma')}; định luật đúng là bảo toàn năng lượng toàn phần.</span></div>
<div class="trap"><span><b>“Phân hạch và nhiệt hạch là một”.</b> Sai: hai phản ứng ngược chiều, điều kiện xảy ra khác hẳn (bảng dưới).</span></div></div>
<table class="gon"><tr><th style="width:26mm"></th><th>Phân hạch</th><th>Nhiệt hạch</th></tr>
<tr><td>Hạt nhân</td><td>rất nặng vỡ thành hai mảnh</td><td>rất nhẹ kết hợp lại</td></tr>
<tr><td>Điều kiện</td><td>nơtron chậm bắn vào</td><td>${m('10^7')}–${m('10^8')} K, mật độ lớn, đủ lâu</td></tr>
<tr><td>Ở đâu</td><td>lò phản ứng, nhà máy điện</td><td>Mặt Trời, các sao</td></tr>
<tr><td>Năng lượng</td><td colspan="2" style="text-align:center">cả hai đều toả, vì sản phẩm bền hơn</td></tr></table>
${ktn([6, 7])}
<h3><i>2</i>Bài toán mẫu: một gam urani bằng mấy tấn than?</h3>${tag('3·2')}
<div class="tt-ly">
<p style="margin:0 0 1mm">${m(`${U}+${n0}\\to{}^{144}_{56}\\mathrm{Ba}+{}^{89}_{36}\\mathrm{Kr}+x\\,${n0}`)}; <span class="nw">${m('m_{\\mathrm U}=235{,}0439\\ \\mathrm u')},</span> <span class="nw">${m('m_{\\mathrm n}=1{,}0087\\ \\mathrm u')},</span> <span class="nw">${m('m_{\\mathrm{Ba}}=143{,}9230\\ \\mathrm u')},</span> <span class="nw">${m('m_{\\mathrm{Kr}}=88{,}9176\\ \\mathrm u')};</span> ${uMeV}, ${MeVJ}, ${NA}; than toả <span class="nw">${m('2{,}7\\cdot10^{7}\\ \\mathrm{J/kg}')}.</span> Tìm ${m('x')}, năng lượng một phân hạch, năng lượng 1 g U-235 phân hạch hết toả ra và khối lượng than tương đương.</p>
<p style="margin:0"><b>Lời giải:</b></p>
<ul style="margin-top:0"><li>Bảo toàn ${m('A')}: ${m('235+1=144+89+x')} nên ${m('x=3')}; bảo toàn ${m('Z')}: ${m('92=56+36')}, khớp.</li>
<li>${m('\\Delta m=235{,}0439+1{,}0087-143{,}9230-88{,}9176-3\\cdot1{,}0087=0{,}1859\\ \\mathrm u')}; ${m('W=0{,}1859\\cdot931{,}5\\approx173\\ \\mathrm{MeV}')}.</li>
<li>${m('N=\\tfrac{1}{235}\\cdot6{,}02\\cdot10^{23}\\approx2{,}56\\cdot10^{21}')} hạt nhân; ${m('E\\approx2{,}56\\cdot10^{21}\\cdot173\\cdot1{,}6\\cdot10^{-13}\\approx7{,}1\\cdot10^{10}\\ \\mathrm J')}, bằng đốt ${m('\\approx2{,}6\\cdot10^{3}')} kg (khoảng 2,6 tấn) than.</li></ul>
</div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Phản ứng hạt nhân là gì? Bốn đại lượng nào bảo toàn, đại lượng nào không?', 5)}
${cot('<b>2.</b> Viết hệ thức năng lượng của phản ứng. Khi nào toả, khi nào thu?', 4)}
${cot('<b>3.</b> Phân hạch là gì? Vì sao phân hạch U-235 toả năng lượng?', 5)}
${cot(`<b>4.</b> Hệ số nhân nơtron ${m('k')} là gì? Ba trường hợp của ${m('k')}?`, 4)}
${cot('<b>5.</b> Nhà máy điện hạt nhân gồm những bộ phận nào? Thanh điều khiển để làm gì?', 5)}
${cot('<b>6.</b> Nhiệt hạch là gì? Điều kiện xảy ra? Một nơi có nhiệt hạch tự nhiên?', 4)}
${cot('<b>7.</b> Phân hạch và nhiệt hạch khác nhau ở những điểm nào? Giống nhau ở điểm nào?', 5)}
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
    ['★', 'Kể bốn bộ phận chính của nhà máy điện hạt nhân và vai trò của thanh điều khiển.', 3],
    ['★★', `Vì sao trong lò phải giữ ${m('k=1')} mà không để ${m('k')} lớn hơn 1 một chút? Muốn tăng công suất lò thì làm thế nào?`, 3],
    ['★★★', `Lõi Mặt Trời chỉ khoảng ${m('1{,}5\\cdot10^{7}')} K, thấp hơn nhiều so với ${m('10^{9}')} K tính theo lí thuyết. Vì sao phản ứng nhiệt hạch vẫn xảy ra?`, 4],
  ])}
<h3><i>3</i>Xem thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['https://youtu.be/8acp8CpcPKQ', 'Bẫy chuột và bóng bàn (mô hình dây chuyền)', wl('Thấy:', 2)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l12-phanbach-02-20261126.mp4', 'Bàn ghim và tấm bìa (mô hình thanh điều khiển)', wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT (E1); ví dụ để giáo viên giải mẫu, không in đáp án -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Loại phản ứng, hệ số nhân nơtron ★</h3>${tag('7·1')}
${vd('Phần II', `Hai phản ứng: (1) ${m(`${n0}+${U}\\to{}^{95}_{39}\\mathrm{Y}+{}^{138}_{53}\\mathrm{I}+3\\,${n0}`)} xảy ra trong một lò phản ứng; (2) ${m(`{}^{2}_{1}\\mathrm{H}+{}^{3}_{1}\\mathrm{H}\\to{}^{4}_{2}\\mathrm{He}+${n0}`)}. Người vận hành đếm số nơtron ở ba thế hệ liên tiếp trong lò: 50&nbsp;000; 50&nbsp;200; 50&nbsp;400.`
  + p2(['Phản ứng (1) là phân hạch, phản ứng (2) là nhiệt hạch.',
        'Phản ứng (2) xảy ra được ở nhiệt độ phòng nếu mật độ hạt nhân đủ lớn.',
        `Hệ số nhân nơtron của lò là ${m('k\\approx1{,}004')} nên công suất lò tăng dần.`,
        'Muốn công suất lò ổn định, người vận hành phải kéo thanh điều khiển ra thêm.']), 4)}
${tl('Phần I', 'Số nơtron ở ba thế hệ liên tiếp trong một lò phản ứng là 40&nbsp;000; 39&nbsp;600; 39&nbsp;204. Nhận định nào sau đây đúng?'
  + p1([`${m('k=1{,}01')}; công suất lò tăng dần.`, `${m('k=0{,}99')}; công suất lò giảm dần.`, `${m('k=0{,}99')}; công suất lò không đổi.`, `${m('k=1')}; công suất lò không đổi.`], true), chon())}
<h3><i>2</i>Dạng 2 · Tìm hạt chưa biết bằng định luật bảo toàn ★</h3>${tag('7·2')}
${vd('Phần I', `Trong phản ứng nhiệt hạch ${m('{}^{2}_{1}\\mathrm{H}+{}^{2}_{1}\\mathrm{H}\\to{}^{3}_{2}\\mathrm{He}+\\mathrm{X}')}, hạt X là`
  + p1(['prôtôn.', 'nơtron.', 'êlectron.', `hạt ${m('\\alpha')}.`]), 0)}
${tl('Phần III', `Cho phản ứng phân hạch ${m(`${n0}+${U}\\to{}^{141}_{56}\\mathrm{Ba}+{}^{92}_{36}\\mathrm{Kr}+x\\,${n0}`)}. Giá trị của ${m('x')} là bao nhiêu?`, lines(2) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Phản ứng toả hay thu năng lượng ★★</h3>${tag('8·1')}
${vd('Phần II', `Xét hai phản ứng: (1) ${m(`{}^{2}_{1}\\mathrm{H}+{}^{3}_{1}\\mathrm{H}\\to{}^{4}_{2}\\mathrm{He}+${n0}`)}; (2) ${m('{}^{14}_{7}\\mathrm{N}+{}^{4}_{2}\\mathrm{He}\\to{}^{17}_{8}\\mathrm{O}+{}^{1}_{1}\\mathrm{p}')}. Khối lượng các hạt nhân: ${m('m_{\\mathrm D}=2{,}013553')} u; ${m('m_{\\mathrm T}=3{,}015501')} u; ${m('m_{\\mathrm{He}}=4{,}001506')} u; ${m('m_{\\mathrm n}=1{,}008665')} u; ${m('m_{\\mathrm N}=13{,}999231')} u; ${m('m_{\\mathrm O}=16{,}994740')} u; ${m('m_{\\mathrm p}=1{,}007276')} u. Lấy ${uMeV}.`
  + p2(['Tổng khối lượng nghỉ các hạt trước phản ứng (1) lớn hơn tổng khối lượng nghỉ các hạt sau.',
        `Phản ứng (1) toả năng lượng xấp xỉ ${m('17{,}6\\ \\mathrm{MeV}')}.`,
        `Phản ứng (2) toả năng lượng vì có hạt ${m('\\alpha')} bắn vào.`,
        `Năng lượng trao đổi trong phản ứng (2) có độ lớn xấp xỉ ${m('1{,}19\\ \\mathrm{MeV}')}.`]), 6)}
${tl('Phần III', `Cho phản ứng ${m(`{}^{27}_{13}\\mathrm{Al}+{}^{4}_{2}\\mathrm{He}\\to{}^{30}_{15}\\mathrm{P}+${n0}`)}. Khối lượng các hạt nhân: ${m('m_{\\mathrm{Al}}=26{,}974406')} u; ${m('m_{\\mathrm{He}}=4{,}001506')} u; ${m('m_{\\mathrm P}=29{,}970085')} u; ${m('m_{\\mathrm n}=1{,}008665')} u. Lấy ${uMeV}. Năng lượng ${m('W')} của phản ứng (${m('W\\gt0')}: toả, ${m('W\\lt0')}: thu) là bao nhiêu MeV? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(4) + p3())}
<h3><i>4</i>Dạng 4 · Năng lượng của cả lượng nhiên liệu ★★★</h3>${tag('8·2')}
${vd('Phần III', `Phản ứng ${m(`{}^{2}_{1}\\mathrm{H}+{}^{3}_{1}\\mathrm{H}\\to{}^{4}_{2}\\mathrm{He}+${n0}`)} toả ${m('17{,}6\\ \\mathrm{MeV}')}. Một lò thử nghiệm đốt hết ${m('1{,}0\\ \\mathrm g')} đơteri (khối lượng mol ${m('2{,}0\\ \\mathrm{g/mol}')}) với lượng triti dư. Lấy ${NA}; ${MeVJ}. Năng lượng toả ra là ${m('x\\cdot10^{11}\\ \\mathrm J')}. Tìm ${m('x')} <i>(làm tròn kết quả đến chữ số hàng phần mười)</i>.`, 5)}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
${tl('Phần III', `Phản ứng ${m(`{}^{2}_{1}\\mathrm{H}+{}^{3}_{1}\\mathrm{H}\\to{}^{4}_{2}\\mathrm{He}+${n0}`)} toả ${m('17{,}6\\ \\mathrm{MeV}')}. Một lò thử nghiệm đốt hết ${m('0{,}30\\ \\mathrm g')} triti (khối lượng mol ${m('3{,}0\\ \\mathrm{g/mol}')}) với lượng đơteri dư. Lấy ${NA}; ${MeVJ}; than đá toả ${m('2{,}7\\cdot10^{7}\\ \\mathrm{J/kg}')}. Năng lượng toả ra bằng năng lượng đốt cháy hết bao nhiêu tấn than đá? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(4) + p3())}
<h3><i>5</i>Dạng 5 · Công suất lò và lượng U-235 phân hạch ★★★</h3>${tag('9·1')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần III', `Một lò phản ứng có công suất nhiệt ${m('900\\ \\mathrm{MW}')}, chạy liên tục 30 ngày. Toàn bộ nhiệt lấy từ phân hạch U-235, mỗi phân hạch toả ${m('200\\ \\mathrm{MeV}')}. Khối lượng mol U-235 là ${m('235\\ \\mathrm{g/mol}')}; ${NA}; ${MeVJ}. Khối lượng U-235 đã phân hạch là bao nhiêu kilôgam? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, 6)}${hinh.congSuat()}</div>
${tl('Phần III', `Một nhà máy điện hạt nhân có công suất <b>điện</b> ${m('1200\\ \\mathrm{MW}')}, hiệu suất ${m('30\\,\\%')}, chạy liên tục 24 giờ. Nhiệt lấy từ phân hạch U-235, mỗi phân hạch toả ${m('200\\ \\mathrm{MeV}')}; khối lượng mol ${m('235\\ \\mathrm{g/mol}')}; ${NA}; ${MeVJ}. Khối lượng U-235 đã phân hạch là bao nhiêu kilôgam? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(5) + p3())}
<h3><i>6</i>Bài tổng hợp: một phản ứng phân hạch trong lò</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–4', `Một lò phản ứng dùng phân hạch ${m(`${n0}+${U}\\to{}^{140}_{54}\\mathrm{Xe}+{}^{94}_{38}\\mathrm{Sr}+x\\,${n0}`)}. Khối lượng: ${m('m_{\\mathrm U}=235{,}0439')} u; ${m('m_{\\mathrm n}=1{,}0087')} u; ${m('m_{\\mathrm{Xe}}=139{,}9216')} u; ${m('m_{\\mathrm{Sr}}=93{,}9154')} u. Lấy ${uMeV}; ${MeVJ}; ${NA}; ${m('M_{\\mathrm U}=235\\ \\mathrm{g/mol}')}.`
  + p2([`Mỗi phân hạch này sinh ra 3 nơtron.`,
        `Năng lượng toả ra của một phân hạch xấp xỉ ${m('185\\ \\mathrm{MeV}')}.`,
        `${m('1{,}0\\ \\mathrm g')} U-235 phân hạch hết toả khoảng ${m('7{,}6\\cdot10^{10}\\ \\mathrm J')}.`,
        `Lò có ${m('k=1{,}02')} thì công suất lò đang giảm dần.`]), lines(6)).replace('class="tl gian"', 'class="tl gian" data-gian="0"')}
<!-- bài tổng hợp data-gian=0: .dap chèn về cuối nhóm sau bước lấp dòng nên khối cuối không được nhận thêm dòng (tràn 5 mm) -->
<div class="dap"><b>Đáp án phần tự làm:</b> D1: B &nbsp;|&nbsp; D2: 3 &nbsp;|&nbsp; D3: −2,6 &nbsp;|&nbsp; D4: 6,3 &nbsp;|&nbsp; D5: 4,2 &nbsp;|&nbsp; Tổng hợp: a) Sai · b) Đúng · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
