// Bố cục TÓM TẮT (chữ to) cho ruột tập VL10 Bài 29 · Định luật bảo toàn động lượng (lesson 74) — theo mẫu bài 17 VL12 (bai14-tomtat.mjs),
// quy tắc skill sach-in-tu-web mục "Bố cục tóm tắt + chữ to" (thầy chốt 17–18/12/2026).
// Nguồn: content/lesson-samples/l10-bao-toan-dong-luong/theory.src.html (lý thuyết, 8 câu tl-quiz, bẫy, thử thách, PhET collision-lab)
// + scripts/data/bai-tap-mau/74.json (5 dạng). Đề bài tập mẫu theo cấu trúc đề TN THPT (E1); đáp số tự làm tính bằng Python (18/12/2026).
// Dựng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai29.mjs
import { hinhBai29 as H } from './hinh-l10-bai29.mjs';

export const traTT = 'hệ kín 1·1 · định luật, thí nghiệm 1·2 · mềm/đàn hồi 2·1 · phản lực 2·2 · bẫy 3·1 · bài toán mẫu 3·2 · dạng 1–2 → 7·1–7·2 · dạng 3–4 → 8·1–8·2 · dạng 5 → 9·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const u = (s, d) => `<span class="nw">${m(`${s}\\ \\mathrm{${d}}`)}</span>`;
  const kgms = '\\mathrm{kg\\cdot m/s}';
  // Phần I phương án dài: một cột (.pa1 của tom-tat.mjs chỉ áp trong .ktn)
  // dòng viết của thử thách: .lg (tachTrang gon không bớt) — số dòng theo bài làm mẫu
  const tt = (s, q, k) => thuThach([[s, q, 0]]) + '<div class="lg"></div>'.repeat(k);
  const p1d = (ops) => p1(ops).replace('<div class="pa">', '<div class="pa" style="grid-template-columns:1fr">');
  const Wd = `<span class="nw">${m('W_{\\text{đ}}=\\tfrac12mv^2')}</span>`;
  // Kiểm tra nhanh: 7 câu tl-quiz của theory.src.html (câu Dự đoán mở bài dùng ở mục Dự đoán), giữ thứ tự, không in đáp án
  const ktn = ktnTu({
    1: { de: 'Hệ nào dưới đây coi được là hệ kín trong thời gian xét?', ops: ['Quả táo đang rơi tự do (hệ chỉ gồm quả táo).', 'Người và xe đạp đang phanh trên đường nhựa.', 'Thuyền buồm đang được gió đẩy ra khơi.', 'Hai xe va chạm trên ray đệm khí nằm ngang.'], doc: true },
    2: { de: `Bi cái lăn ${u('2', 'm/s')} va thẳng vào bi đỏ cùng khối lượng đang đứng yên. Coi va chạm là đàn hồi. Kết quả nào thoả cả bảo toàn động lượng lẫn động năng?`, ops: [`Bi cái dừng, bi đỏ đi tiếp ${u('2', 'm/s')}.`, `Hai bi cùng đi ${u('1', 'm/s')} theo chiều cũ.`, `Bi cái bật lùi ${u('2', 'm/s')}, bi đỏ đi ${u('2', 'm/s')}.`, `Bi cái đi tiếp ${u('2', 'm/s')}, bi đỏ đi ${u('2', 'm/s')}.`], doc: true },
    3: { de: `Súng ${u('4', 'kg')} đặt tự do, bắn viên đạn ${u('20', 'g')} bay ngang với vận tốc ${u('500', 'm/s')}. Súng giật với vận tốc`, ops: [`${u('25', 'm/s')}, ngược chiều đạn.`, `${u('2{,}5', 'm/s')}, cùng chiều đạn.`, `${u('2{,}5', 'm/s')}, ngược chiều đạn.`, `${m('0')}, súng nặng hơn nhiều nên không giật.`], doc: true },
    4: { de: `Người ${u('50', 'kg')} đứng trên xe goòng ${u('100', 'kg')} đang chạy ${u('2', 'm/s')} trên ray ngang. Người nhảy khỏi xe về phía sau với vận tốc ${u('1', 'm/s')} so với đất. Bỏ qua ma sát. Ngay sau đó xe chạy với tốc độ`, ops: [u('2{,}5', 'm/s'), u('3{,}5', 'm/s'), u('3{,}0', 'm/s'), u('2{,}0', 'm/s')] },
    5: { de: 'Viên đạn bay ngang cắm vào bao cát treo đứng yên và nằm lại trong đó. Trong lúc va chạm, với hệ đạn + bao cát:', ops: ['Động lượng và động năng đều bảo toàn.', 'Động năng bảo toàn, động lượng giảm.', 'Động lượng và động năng đều giảm.', 'Động lượng bảo toàn, động năng giảm.'], doc: true },
    6: { de: `Viên bi thép lăn trên bàn, va vào cục đất nặn đứng yên, dính lại rồi cả hai trượt chậm dần, dừng sau ${u('30', 'cm')}. Dùng được bảo toàn động lượng cho hệ bi + đất nặn ở giai đoạn nào?`, ops: ['Từ ngay trước đến ngay sau va chạm.', 'Từ lúc va chạm đến lúc dừng hẳn.', 'Không giai đoạn nào, vì bàn có ma sát.', 'Suốt cả quá trình, từ lúc bi lăn tới đến lúc dừng hẳn.'], doc: true },
    7: { de: `Xe 1 nặng ${u('1', 'kg')} chạy ${u('4', 'm/s')} va vào xe 2 nặng ${u('3', 'kg')} đang chạy ${u('2', 'm/s')} ngược chiều. Hai xe móc dính vào nhau. Ngay sau va chạm, hai xe`, ops: [`chạy ${u('2{,}5', 'm/s')} theo chiều xe 1.`, `chạy ${u('0{,}5', 'm/s')} theo chiều xe 1.`, `chạy ${u('0{,}5', 'm/s')} theo chiều xe 2.`, `chạy ${u('2{,}0', 'm/s')} theo chiều xe 2.`], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, hệ kín, định luật, thí nghiệm ray đệm khí -->
<section class="page">
${head('BÀI 29 · ĐỊNH LUẬT BẢO TOÀN ĐỘNG LƯỢNG', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nhận ra <b>hệ kín</b>; phát biểu định luật bảo toàn động lượng</div>
<div style="margin:.3mm 0"><span class="ck"></span>Viết phương trình động lượng <b>có dấu</b> theo chiều dương đã chọn</div>
<div style="margin:.3mm 0"><span class="ck"></span>Phân biệt va chạm <b>mềm</b> và va chạm <b>đàn hồi</b>; giải thích chuyển động bằng <b>phản lực</b></div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">An đi ván trượt thẳng tới với tốc độ ${u('4', 'm/s')} rồi ôm chầm lấy Bình đang đứng yên. Hai bạn kể cả ván đều nặng ${u('50', 'kg')}, bánh ván gần như không ma sát. Ngay sau cú ôm, hai bạn cùng lướt với tốc độ bao nhiêu?</p>
<div class="opt"><span class="b">A</span><span>${u('4', 'm/s')}, An kéo Bình theo đúng tốc độ cũ</span></div>
<div class="opt"><span class="b">B</span><span>${u('2', 'm/s')}</span></div>
<div class="opt"><span class="b">C</span><span>${m('0')}, ôm nhau thì đứng lại</span></div>
<div class="opt"><span class="b">D</span><span>Khoảng ${u('2{,}8', 'm/s')}, để động năng giữ nguyên</span></div>
<div class="ln"><b>Dự đoán:</b></div><div class="ln"><b>Vì sao:</b></div>
</div>${H.omNhau('Trước cú ôm: An trượt tới, Bình đứng yên.')}</div>
<h3><i>3</i>Hệ kín</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Hệ</b>: nhóm vật được chọn để xét. <b>Nội lực</b>: lực giữa các vật trong hệ. <b>Ngoại lực</b>: lực do vật ngoài hệ gây ra (Trái Đất hút, mặt sàn đỡ, ma sát).</li>
<li><b>Hệ kín</b> (hệ cô lập): không có ngoại lực, hoặc các ngoại lực cân bằng nhau.</li>
<li>Coi gần đúng là kín: <b>va chạm, nổ, bắn súng</b>. Nội lực rất lớn, xảy ra rất nhanh nên bỏ qua được ngoại lực.</li>
<li>Ngoại lực chỉ theo phương đứng (trọng lực, lực đỡ) thì động lượng bảo toàn theo <b>phương ngang</b>.</li>
</ul></div>${H.heKin('Nét liền: lực do vật ngoài hệ. Nét đứt: lực hai xe đẩy nhau.')}</div>
${ktn([1])}
<h3><i>4</i>Định luật bảo toàn động lượng</h3>${tag('1·2')}
<div class="tt-ly">
<div class="chot"><div class="nhan">Định luật</div>Tổng vectơ động lượng của một hệ kín luôn được bảo toàn.</div>
<div class="fx"><div class="ten">Hệ hai vật</div><div class="fxl">${m('m_1\\vec v_1+m_2\\vec v_2=m_1\\vec v_1\\,\'+m_2\\vec v_2\\,\'')}</div>
<ul class="dn"><li><span class="ky">${m('\\vec v_1,\\ \\vec v_2')}</span><span>vận tốc trước tương tác (m/s)</span></li><li><span class="ky">${m('\\vec v_1\\,\',\\ \\vec v_2\\,\'')}</span><span>vận tốc sau tương tác (m/s)</span></li></ul></div>
<ul>
<li>Chỉ dùng cho hệ kín, xét <b>ngay trước và ngay sau</b> tương tác; mọi vận tốc đo so với cùng một mốc đứng yên.</li>
<li>Từng vật có thể đổi động lượng; tổng thì không đổi.</li>
<li><b>Vì sao:</b> hai vật tác dụng lên nhau ${m('\\vec F_{12}=-\\vec F_{21}')} (định luật III Newton) trong cùng ${m('\\Delta t')}; theo Bài 28 ${m('\\Delta\\vec p_1=\\vec F_{21}\\Delta t')}, ${m('\\Delta\\vec p_2=\\vec F_{12}\\Delta t')}, cộng lại ${m('\\Delta\\vec p_1+\\Delta\\vec p_2=\\vec 0')}.</li>
</ul>
</div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Thí nghiệm:</b> trên ray đệm khí, xe 1 (${u('0{,}20', 'kg')}, gắn kim) va vào xe 2 đứng yên (gắn sáp), hai xe dính nhau. Cổng quang 1 đo ${m('v_1')}, cổng 2 đo ${m('v')}; đổi ${m('m_2')}, đo 4 lần.</li>
<li><b>Thấy:</b> hai xe dính nhau đi chậm hơn xe 1 lúc đầu; ${m('m_1v_1\\approx(m_1+m_2)v')}, lệch vài % do ma sát còn sót và sai số đo.</li>
</ul></div>
<table class="gon"><tr><th>${m('m_2')} (kg)</th><th>0,20</th><th>0,30</th><th>0,40</th><th>0,60</th></tr>
<tr><td>${m('v_1')} ; ${m('v')} (m/s)</td><td>0,52 ; 0,25</td><td>0,60 ; 0,24</td><td>0,57 ; 0,19</td><td>0,66 ; 0,16</td></tr>
<tr><td>${m('p')}<sub>trước</sub> = ${m('m_1v_1')} (${m(kgms)})</td><td>0,104</td><td>0,120</td><td>0,114</td><td>0,132</td></tr>
<tr><td>${m('p')}<sub>sau</sub> = ${m('(m_1+m_2)v')}</td><td>0,100</td><td>0,120</td><td>0,114</td><td>0,128</td></tr></table>
${foot(1)}</section>

<!-- TRANG 2: va chạm mềm / đàn hồi, chuyển động bằng phản lực -->
<section class="page">
${head('VA CHẠM MỀM, VA CHẠM ĐÀN HỒI · PHẢN LỰC')}
<h3><i>1</i>Va chạm mềm và va chạm đàn hồi</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Va chạm mềm:</b> hai vật dính nhau, đi cùng vận tốc; động năng giảm (thành nhiệt, biến dạng).</li>
<li><b>Va chạm đàn hồi:</b> hai vật rời nhau, hình dạng phục hồi; tổng động năng giữ nguyên.</li>
<li>Cả hai loại: <b>động lượng bảo toàn</b>. Muốn biết mềm hay đàn hồi phải kiểm thêm động năng ${Wd}.</li>
<li>Hai xe bằng nhau có đệm lò xo, xe 2 đứng yên: sau va chạm xe 1 dừng, xe 2 đi với vận tốc cũ của xe 1.</li>
</ul></div>${H.haiVaCham('Trên: hai xe dính nhau. Dưới: hai xe có đệm lò xo, bật ra.')}</div>
<div class="fx"><div class="ten">Vận tốc chung sau va chạm mềm</div><div class="fxl">${m('v=\\dfrac{m_1v_1+m_2v_2}{m_1+m_2}')} &nbsp;&nbsp; vật 2 đứng yên: ${m('v=\\dfrac{m_1v_1}{m_1+m_2}')}</div><div class="fxg">${m('v_1,\\ v_2,\\ v')}: giá trị đại số, vật chạy ngược chiều dương thì vận tốc mang dấu “−”</div></div>
${ktn([2])}
<h3><i>2</i>Chuyển động bằng phản lực</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Hệ đứng yên tách làm hai phần: một phần phụt ra theo một hướng thì phần còn lại chuyển động theo hướng ngược lại.</li>
<li><b>Tên lửa bóng bay</b> trên sợi cước: khí phụt về sau, bóng lao về trước.</li>
<li>Tên lửa, tàu vũ trụ tăng tốc bằng cách phụt khí; súng giật lùi khi bắn (tì chặt báng vào vai để giật ít hơn).</li>
</ul></div>${H.tenLua('Tên lửa đứng yên rồi phụt khí về sau.')}</div>
<div class="fx"><div class="ten">Hệ ban đầu đứng yên</div><div class="fxl">${m('m\\vec v+M\\vec V=\\vec 0\\quad\\Longrightarrow\\quad\\vec V=-\\dfrac{m}{M}\\,\\vec v')}</div>
<ul class="dn"><li><span class="ky">${m('m,\\ \\vec v')}</span><span>khối lượng (kg), vận tốc (m/s) phần phụt ra</span></li><li><span class="ky">${m('M,\\ \\vec V')}</span><span>khối lượng (kg), vận tốc (m/s) <b>phần còn lại</b></span></li></ul>
<div class="fxg">Dấu “−”: phần còn lại đi ngược chiều phần phụt ra. Đổi khối lượng ra kg: ${m('1\\ \\mathrm{g}=0{,}001\\ \\mathrm{kg}')}.</div></div>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: bẫy, bài toán mẫu (mục V web) + kiểm tra nhanh -->
<section class="page">
${head('BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>Quên dấu của vận tốc.</b> Chọn chiều dương trước; vật chạy ngược chiều dương thì thế ${m('v<0')} dù đề chỉ cho tốc độ. Dấu của kết quả cho biết chiều.</span></div>
<div class="trap"><span><b>“Động lượng giữ nguyên thì động năng cũng giữ nguyên”.</b> Sai: va chạm mềm (dính, cắm vào) làm động năng giảm; động lượng vẫn bảo toàn.</span></div>
<div class="trap"><span><b>Dùng bảo toàn cho cả quãng trượt dài.</b> Chỉ dùng từ ngay trước đến ngay sau va chạm; trượt lâu thì ma sát làm động lượng giảm về 0.</span></div></div>
${ktn([4, 5, 6])}
<h3><i>2</i>Bài toán mẫu: hai cầu thủ ôm nhau</h3>${tag('3·2')}
<div class="tt-ly">
<p style="margin-top:0">Trên sân bóng, cầu thủ A ${u('80', 'kg')} chạy ${u('6', 'm/s')}, cầu thủ B ${u('100', 'kg')} chạy ${u('3', 'm/s')} ngược chiều trên cùng một đường thẳng; va chạm xong hai người ôm dính lấy nhau. Bỏ qua ma sát trong lúc va chạm. Tìm vận tốc ngay sau va chạm và phần động năng đã mất.</p>
<p><b>Đáp số:</b> chiều dương theo A: ${m('80\\cdot6+100\\cdot(-3)=180\\,v')} ⇒ ${m('v=1\\ \\mathrm{m/s}')}, theo chiều chạy của A.</p>
<p>Động năng mất: ${m('1890-90=1800\\ \\mathrm J')} (khoảng ${m('95\\,\\%')}); va chạm mềm.</p>
</div>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Hệ kín là gì? Kể hai trường hợp coi gần đúng là kín.', 4)}
${cot('<b>2.</b> Phát biểu định luật bảo toàn động lượng, viết cho hệ hai vật.', 4)}
${cot('<b>3.</b> Va chạm mềm khác va chạm đàn hồi ở đâu? Cái gì bảo toàn trong cả hai?', 4)}
${cot('<b>4.</b> Công thức vận tốc chung sau va chạm mềm, suy ra từ đâu?', 4)}
${cot('<b>5.</b> Hệ đứng yên tách làm hai phần: viết công thức. Dấu “−” nói gì?', 4)}
${cot('<b>6.</b> Thế số cần làm gì trước? Bảo toàn động lượng dùng cho giai đoạn nào?', 4)}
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
${tt('★', `Người ${u('60', 'kg')} đứng yên trên ván trượt (bỏ qua khối lượng ván và ma sát) ném quả tạ ${u('3', 'kg')} về phía trước với vận tốc ${u('4', 'm/s')} so với đất. Người trượt lùi với tốc độ bao nhiêu?`, 1)}
${tt('★★', `Đạn ${u('10', 'g')} bay ngang ${u('400', 'm/s')} cắm vào bao cát ${u('3{,}99', 'kg')} treo đứng yên. Tìm vận tốc bao cát ngay sau va chạm và phần trăm động năng còn lại. Cho ${Wd}.`, 3)}
<div class="fig-side" style="grid-template-columns:1fr 42mm"><div>${tt('★★★', `Xe cát ${u('50', 'kg')} chạy ${u('2', 'm/s')} trên ray ngang. Hòn đá ${u('10', 'kg')} rơi chéo cắm vào cát; lúc chạm, vận tốc đá ${u('6', 'm/s')}, chếch xuống ${m('60^\\circ')} so với phương ngang, thành phần ngang ngược chiều xe. Tìm vận tốc xe sau đó.`, 4)}</div>${H.xeCat('Ray chỉ đỡ theo phương đứng.')}</div>
<h3><i>3</i>Mô phỏng PhET</h3>
${phet([['collision-lab', 'Phòng thí nghiệm va chạm · màn hình Không đàn hồi, nút Dính',
    wl('Dự đoán: tổng động lượng trước, sau có bằng nhau?', 1) + wl('Thấy (động lượng, động năng):', 1)]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Hệ kín, bảo toàn động lượng ★</h3>${tag('7·1')}
${vd('Phần I', `Trên ray đệm khí nằm ngang (ma sát coi như bằng 0), xe 1 khối lượng ${u('0{,}30', 'kg')} chạy với tốc độ ${u('0{,}60', 'm/s')} tới đẩy xe 2 khối lượng ${u('0{,}20', 'kg')} đang đứng yên. Ngay sau va chạm, xe 2 chạy cùng chiều xe 1 với tốc độ ${u('0{,}45', 'm/s')}. Ngay sau va chạm, xe 1`
  + p1d([`chạy ${u('0{,}30', 'm/s')} theo chiều cũ.`, `chạy ${u('0{,}90', 'm/s')} theo chiều cũ.`, `bật ngược lại với tốc độ ${u('0{,}30', 'm/s')}.`, `chạy ${u('0{,}18', 'm/s')} theo chiều cũ.`]), 0)}
${tl('Phần I', `Trên mặt bàn nhẵn nằm ngang, bi A khối lượng ${u('0{,}20', 'kg')} lăn với tốc độ ${u('3{,}0', 'm/s')} va thẳng vào bi B khối lượng ${u('0{,}30', 'kg')} đang đứng yên. Ngay sau va chạm, bi B lăn với tốc độ ${u('2{,}4', 'm/s')} theo chiều cũ của bi A. Ngay sau va chạm, bi A`
  + p1d([`lăn ${u('0{,}60', 'm/s')} theo chiều cũ.`, `bật ngược lại với tốc độ ${u('0{,}60', 'm/s')}.`, `lăn ${u('6{,}6', 'm/s')} theo chiều cũ.`, `bật ngược lại với tốc độ ${u('0{,}24', 'm/s')}.`]), chon())}
<h3><i>2</i>Dạng 2 · Va chạm mềm: vận tốc chung ★</h3>${tag('7·2')}
${vd('Phần III', `Trong một kho hàng, xe đẩy A khối lượng ${u('150', 'kg')} chạy với tốc độ ${u('2{,}0', 'm/s')} trên nền phẳng nhẵn tới va vào xe đẩy B khối lượng ${u('250', 'kg')} đang đứng yên. Sau va chạm hai xe móc dính vào nhau. Bỏ qua ma sát. Tốc độ của hai xe ngay sau va chạm là bao nhiêu m/s?`, 4)}
${tl('Phần III', `Toa tàu khối lượng 20 tấn chạy với tốc độ ${u('1{,}5', 'm/s')} trên đường ray thẳng nằm ngang, va vào toa tàu khối lượng 10 tấn đang chạy cùng chiều với tốc độ ${u('0{,}60', 'm/s')}. Sau va chạm hai toa móc dính vào nhau. Bỏ qua ma sát. Tốc độ của hai toa ngay sau va chạm là bao nhiêu m/s?`, lines(3) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Va chạm mềm hay đàn hồi ★★</h3>${tag('8·1')}
${vd('Phần II', `Trên ray đệm khí, xe 1 khối lượng ${u('0{,}30', 'kg')} chạy với tốc độ ${u('0{,}80', 'm/s')} tới va vào xe 2 khối lượng ${u('0{,}10', 'kg')} đang đứng yên. Sau va chạm hai xe tách nhau và cùng chạy theo chiều ban đầu của xe 1: xe 1 có tốc độ ${u('0{,}40', 'm/s')}, xe 2 có tốc độ ${u('1{,}2', 'm/s')}. Động năng ${Wd}.`
  + p2([`Tổng động lượng của hệ trước va chạm là ${m('0{,}24\\ ' + kgms)}.`,
        'Tổng động lượng của hệ được bảo toàn trong va chạm.',
        'Tổng động năng của hệ sau va chạm nhỏ hơn trước va chạm nên đây là va chạm mềm.',
        `Nếu hai xe dính nhau sau va chạm (cùng điều kiện đầu) thì tổng động năng của hệ ngay sau va chạm là ${u('0{,}072', 'J')}.`]), 6)}
${tl('Phần II', `Trên ray đệm khí, xe 1 khối lượng ${u('0{,}20', 'kg')} chạy với tốc độ ${u('0{,}90', 'm/s')} tới va vào xe 2 khối lượng ${u('0{,}40', 'kg')} đang đứng yên. Sau va chạm xe 1 bật ngược lại với tốc độ ${u('0{,}30', 'm/s')}, xe 2 chạy với tốc độ ${u('0{,}60', 'm/s')} theo chiều ban đầu của xe 1. Động năng ${Wd}.`
  + p2([`Chọn chiều dương theo chiều ban đầu của xe 1, tổng động lượng của hệ sau va chạm là ${m('0{,}18\\ ' + kgms)}.`,
        `Tổng động năng của hệ trước va chạm là ${u('0{,}081', 'J')}.`,
        'Va chạm giữa hai xe là va chạm mềm.',
        `Nếu hai xe dính nhau sau va chạm (cùng điều kiện đầu) thì tổng động năng của hệ ngay sau va chạm là ${u('0{,}054', 'J')}.`]), lines(4))}
<h3><i>4</i>Dạng 4 · Hai vật chạy ngược chiều ★★</h3>${tag('8·2')}
<div class="fig-side" style="grid-template-columns:1fr 44mm">${vd('Phần III', `Hai goòng chạy ngược chiều nhau trên đường ray thẳng nằm ngang của một hầm mỏ, tới đâm vào nhau rồi móc dính. Goòng A khối lượng ${u('900', 'kg')}, tốc độ ${u('2{,}0', 'm/s')}; goòng B khối lượng ${u('600', 'kg')}, tốc độ ${u('1{,}0', 'm/s')}. Bỏ qua ma sát. Chọn chiều dương là chiều chuyển động của goòng B. Vận tốc của hai goòng ngay sau va chạm là bao nhiêu m/s?`, 5)}${H.goong('Hai goòng chạy ngược chiều rồi móc dính.')}</div>
${tl('Phần III', `Xe A khối lượng ${u('2{,}0', 'kg')} chạy với tốc độ ${u('3{,}0', 'm/s')} và xe B khối lượng ${u('4{,}0', 'kg')} chạy với tốc độ ${u('2{,}0', 'm/s')} ngược chiều nhau trên ray ngang, va chạm rồi dính lại. Bỏ qua ma sát. Chọn chiều dương là chiều chuyển động của xe A. Vận tốc của hai xe ngay sau va chạm là bao nhiêu m/s? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(3) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Chuyển động bằng phản lực ★★★</h3>${tag('9·1')}
<div class="fig-side" style="grid-template-columns:1fr 44mm">${vd('Phần III', `Một tên lửa mô hình khối lượng ${u('0{,}60', 'kg')} (kể cả khí) đứng yên trên đường ray đệm khí nằm ngang. Khi bật động cơ, nó phụt tức thời ${u('0{,}10', 'kg')} khí về phía sau với tốc độ ${u('30', 'm/s')} so với mặt đất. Tốc độ của tên lửa ngay sau khi phụt khí là bao nhiêu m/s?`, 5)}${H.tenLua('Tên lửa đứng yên rồi phụt khí về sau.')}</div>
${tl('Phần III', `Một khẩu súng khối lượng ${u('4{,}5', 'kg')} (kể cả đạn) đặt tự do trên mặt phẳng nhẵn nằm ngang, bắn viên đạn khối lượng ${u('20', 'g')} theo phương ngang với tốc độ ${u('500', 'm/s')} so với mặt đất. Tốc độ giật lùi của súng ngay sau khi bắn là bao nhiêu m/s? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(4) + p3())}
<h3><i>6</i>Bài tổng hợp: hai xe trên ray</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–4', `Trên ray thẳng nằm ngang, ma sát không đáng kể, xe 1 khối lượng ${u('2{,}0', 'kg')} chạy với tốc độ ${u('3{,}0', 'm/s')} và xe 2 khối lượng ${u('1{,}0', 'kg')} chạy với tốc độ ${u('1{,}5', 'm/s')} ngược chiều nhau rồi va chạm. Động năng ${Wd}.`
  + p2(['Trong lúc va chạm, trọng lực và lực đỡ của ray cân bằng nhau nên hệ hai xe coi là hệ kín.',
        `Chọn chiều dương theo chiều chuyển động của xe 1, tổng động lượng của hệ trước va chạm là ${m('7{,}5\\ ' + kgms)}.`,
        `Nếu hai xe móc dính vào nhau thì ngay sau va chạm chúng chạy với tốc độ ${u('1{,}5', 'm/s')} theo chiều chuyển động ban đầu của xe 1.`,
        `Trong va chạm ở ý c), động năng của hệ giảm ${u('6{,}75', 'J')}.`]), lines(6))}
<div class="dap"><b>Đáp án phần tự làm (bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: B &nbsp;|&nbsp; D2: 1,2 &nbsp;|&nbsp; D3: a) Đúng · b) Đúng · c) Sai · d) Sai &nbsp;|&nbsp; D4: −0,3 &nbsp;|&nbsp; D5: 2,23 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Đúng</div>
${foot(9)}</section>`;
};
