// Ruột tập VL12 Bài 3 (SGK KNTT) · Nhiệt độ. Thang nhiệt độ — bố cục TÓM TẮT (mẫu bài 17: bai14-tomtat.mjs; quy tắc: skill sach-in-tu-web mục "Bố cục tóm tắt + chữ to").
// Bật: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l12-bai2.mjs → out/ruot-tap-vl12-bai2-tomtat.pdf
// Nguồn: content/lesson-samples/l12-thang-nhiet-do/theory.src.html (bản khớp SGK KNTT 17/12: mục 1–5, số liệu thí nghiệm, 7 câu tl-quiz, 3 bẫy, thử thách)
// + scripts/data/bai-tap-mau/3.json (6 dạng). Bài không có PhET → QR trỏ hai video thí nghiệm của bài (clip 03 tìm 0 K, clip 04 ba nhiệt kế).
// Thang Fahrenheit: SGK chỉ nêu ở "Em có biết" → in nhãn "mở rộng" như web (mục 4, dạng 3, dạng 6).
// Đáp số tính bằng Python 18/12/2026 (T = t + 273, t_F = 1,8t + 32):
//   Tự làm: D1 B · D2 −196 · D3 263 K → −10 °C → 14 °F · D4 1,8·75 = 135 · D5 25 °C, 27 °C → Đ Đ S Đ · D6 32/1,2 = 26,67 → 26,7 · tổng hợp Đ Đ S Đ (180 °C = 356 °F; 40 °C chênh = 72 °F; 170 K không phải 443 K; 86 °F).
//   Ví dụ (không in đáp án): D1 Đ S Đ S (a: 120 − 25 = 95 °C) · D2 B (−268,78 °C) · D3 37 °C → 310 K · D4 Đ S Đ S (12; 12 K; 21,6 °F) · D5 Đ Đ S Đ · D6 160.
import { hinhL12b2 as H } from './hinh-l12-bai2.mjs';

const VID = (n) => `https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l12-thangnhietdo-0${n}-20261126.mp4`;

export const traTT = 'cân bằng nhiệt 1·1 · Celsius 1·2 · Kelvin 2·1 · Fahrenheit 2·2 · nhiệt kế 3·1 · bẫy 3·2 · dạng 1–2 → 7·1 · dạng 3 → 8·1 · dạng 4 → 8·2 · dạng 5 → 9·1 · dạng 6 → 9·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag, off } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, lines, wl } = T;
  const P = (n) => n + off;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const dC = (s) => nw(m(`${s}\\ ^\\circ\\mathrm C`)), dF = (s) => nw(m(`${s}\\ ^\\circ\\mathrm F`)), dK = (s) => nw(m(`${s}\\ \\mathrm K`));
  const oC = m('^\\circ\\mathrm C'), oF = m('^\\circ\\mathrm F');
  const cK = nw(m('T=t+273')), cF = nw(m('t_F=1{,}8\\,t+32'));
  // Kiểm tra nhanh: chép 7 câu tl-quiz của theory.src.html (giữ thứ tự, chính tả theo tập); không in đáp án.
  const ktn = ktnTu({
    1: { de: 'Về thí nghiệm trộn nước nóng với nước lạnh ở trên, phát biểu nào <b>sai</b>?', ops: ['Hỗn hợp dừng ở một nhiệt độ giữa hai nhiệt độ ban đầu.', 'Số đo lệch mô hình chưa tới 1 °C.', 'Nhiệt năng truyền từ phần nước nhiều hơn sang phần ít hơn.', 'Phép đo không tách được phần nhiệt mất ra ca và không khí.'], doc: true },
    2: { de: 'Về thí nghiệm kiểm tra hai mốc ở trên, phát biểu nào <b>sai</b>?', ops: [`Số đọc ở nước đá đang tan lệch ${dC('0')} dưới ${dC('0{,}5')}.`, 'Kết quả phù hợp giả thuyết đã nêu.', 'Nước đang sôi đứng nhiệt độ vì không nhận thêm nhiệt lượng.', 'Thí nghiệm chưa cho biết nhiệt kế chia đều giữa hai mốc.'], doc: true },
    3: { de: `Điều nào đúng khi nói về ${dK('0')}?`, ops: [`Nhiệt độ nước đá đang tan, tức ${dC('0')}.`, `Nhiệt độ thấp nhất có thể có, tức ${dC('-273{,}15')}.`, `Nhiệt độ thấp nhất có thể có, tức ${dC('0')}.`, `Nhiệt độ thấp nhất có thể có, tức ${dF('-273{,}15')}.`], doc: true },
    4: { de: `Nhiệt độ phòng là ${dC('25')}. Trên thang Fahrenheit, đó là`, ops: [`${dF('25')}.`, `${dF('57')}.`, `${dF('77')}.`, `${dF('298')}.`] },
    5: { de: 'Nhiệt kế hồng ngoại hướng vào trán cho số đo nhiệt độ. Nó đo được gì?', ops: ['Bức xạ điện từ từ bề mặt da, suy ra nhiệt độ bề mặt.', 'Nhiệt độ bên trong cơ thể.', 'Thời gian để trán nóng lên.'], doc: true },
    6: { de: `Một khay bánh vừa ra lò nguội từ ${dC('180')} xuống ${dC('25')}. Độ giảm nhiệt độ đó là`, ops: [`${dC('155')}, tức ${dK('155')} và ${dF('279')}.`, `${dC('155')}, tức ${dK('428')} và ${dF('279')}.`, `${dC('155')}, tức ${dK('155')} và ${dF('155')}.`], doc: true },
    7: { de: `Nhôm nóng chảy ở ${dC('660')}. Trên hai thang còn lại, con số đó là`, ops: [`${dK('933')} và ${dF('1220')}.`, `${dK('660')} và ${dF('1188')}.`, `${dK('933')} và ${dF('692')}.`, `${dK('387')} và ${dF('1220')}.`] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, nhiệt độ và cân bằng nhiệt, thang Celsius -->
<section class="page">
${head('BÀI 3 · NHIỆT ĐỘ, THANG NHIỆT ĐỘ, NHIỆT KẾ', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu được ý nghĩa của nhiệt độ: <b>cân bằng nhiệt</b>, <b>chiều truyền nhiệt năng</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Đổi giữa thang Celsius và thang Kelvin; phân biệt <b>một giá trị</b> nhiệt độ với <b>một khoảng chênh</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Kể được tính chất vật lí mà mỗi loại <b>nhiệt kế</b> dựa vào</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card">
<div class="fig-side" style="grid-template-columns:1fr 36mm"><div>
<p style="margin:0 0 1mm">Nhiệt kế ở nhà hiện ${dC('38{,}5')}; bác sĩ ở Mỹ đọc cùng cơn sốt là ${dF('101{,}3')}. Đo cơn sốt đó bằng nhiệt kế thang Kelvin thì được bao nhiêu?</p>
<div class="opt"><span class="b">A</span><span>${dK('38{,}5')}</span></div>
<div class="opt"><span class="b">B</span><span>${dK('311{,}5')}</span></div>
<div class="opt"><span class="b">C</span><span>${dK('234{,}5')}</span></div>
<div class="opt"><span class="b">D</span><span>${dK('273')}</span></div>
</div>${H.baThang()}</div>
<div class="ln"><b>Dự đoán:</b></div>
</div>
<h3><i>3</i>Nhiệt độ và cân bằng nhiệt</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 34mm"><div><ul style="margin-top:0">
<li>Hai vật tiếp xúc mà chênh nhiệt độ: nhiệt năng rời vật <b>nóng hơn</b>, đi vào vật <b>lạnh hơn</b>. Phần năng lượng chuyển qua gọi là <b>nhiệt lượng</b>.</li>
<li>Hai nhiệt độ đã bằng nhau thì ngừng truyền: hai vật ở trạng thái <b>cân bằng nhiệt</b>.</li>
</ul></div>${H.tiepXuc('a) Trước khi tiếp xúc. b) Sau một lúc.')}</div>
<div class="chot"><div class="nhan">Nhiệt độ cho biết</div>Các vật tiếp xúc đã cân bằng nhiệt chưa, và nếu chưa thì nhiệt năng truyền theo chiều nào.</div>
<div class="tt-ly">
<ul><li><b>Thí nghiệm trộn nước nóng với nước lạnh.</b> Mô hình (bỏ qua nhiệt làm nóng ca): <span class="nw">${m('t_{cb}=\\dfrac{m_1t_1+m_2t_2}{m_1+m_2}')}</span></li></ul>
<table class="gon"><tr><th>${m('m_1')} (g)</th><th>${m('t_1')} (${oC})</th><th>${m('m_2')} (g)</th><th>${m('t_2')} (${oC})</th><th>${m('t_{cb}')} mô hình</th><th>${m('t_{cb}')} đo</th></tr>
<tr><td>100</td><td>60</td><td>100</td><td>20</td><td>40,0</td><td>39,1</td></tr>
<tr><td>100</td><td>60</td><td>200</td><td>20</td><td>33,3</td><td>32,9</td></tr>
<tr><td>200</td><td>60</td><td>100</td><td>20</td><td>46,7</td><td>45,8</td></tr>
<tr><td>100</td><td>80</td><td>300</td><td>20</td><td>35,0</td><td>34,6</td></tr></table>
<ul><li><b>Rút ra:</b> ${m('t_{cb}')} nằm giữa hai nhiệt độ đầu, lệch về phía phần nước nhiều hơn. Số đo luôn thấp hơn mô hình một chút vì ca và không khí cũng nhận nhiệt. <span class="hint">(Số liệu minh hoạ.)</span></li></ul>
</div>
${ktn([1])}
<h3><i>4</i>Thang Celsius</h3>${tag('1·2')}
<div class="tt-ly">
<ul>
<li><b>Mốc 1:</b> nhiệt độ đóng băng của nước tinh khiết (cũng là lúc nước đá đang tan), quy ước ${dC('0')}.</li>
<li><b>Mốc 2:</b> nhiệt độ sôi của nước tinh khiết ở áp suất tiêu chuẩn, quy ước ${dC('100')}.</li>
<li>Khoảng giữa chia 100 phần bằng nhau; kí hiệu ${m('t')}, đơn vị ${oC}; dưới 0 là số âm.</li>
</ul>
</div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li><b>Thí nghiệm kiểm tra hai mốc.</b> Nhiệt kế sai số ${nw(m('\\pm0{,}5\\ ^\\circ\\mathrm C'))}: cắm bầu vào nước đá đập nhỏ trộn nước cất (không chạm đáy), rồi giữ bầu trong hơi nước ngay trên mặt nước đang sôi; mỗi chỗ đọc ba lần.</li>
</ul></div>${H.haiMoc()}</div>
<table class="gon"><tr><th>Trường hợp</th><th>Ba lần đọc (${oC})</th><th>Trung bình (${oC})</th></tr>
<tr><td>Nước đá đang tan</td><td>0,2 · 0,1 · 0,3</td><td>0,2</td></tr>
<tr><td>Hơi nước đang sôi</td><td>99,6 · 99,7 · 100,1</td><td>99,8</td></tr></table>
<div class="tt-ly">
<ul><li><b>Rút ra:</b> cả hai số lệch mốc dưới ${dC('0{,}5')}: phù hợp giả thuyết nhiệt kế chia đúng hai mốc. Hai trạng thái này làm được mốc vì nhiệt nhận thêm chỉ dùng để chuyển thể, nhiệt độ đứng yên. <b>Chưa nói được:</b> nhiệt kế có chia đều giữa hai mốc không.</li></ul>
<ul><li><b>Chiều sai số:</b> áp suất khí quyển dưới 1 atm thì mốc trên đọc thấp hơn; nước đá lẫn muối thì mốc dưới đọc thấp hơn; bầu chạm đáy bình đang đun thì mốc trên đọc cao hơn.</li></ul>
</div>
${ktn([2])}
${foot(1)}</section>

<!-- TRANG 2: thang Kelvin, thang Fahrenheit, bảng đổi (không tiêu đề trang: chảy liền sau mục Celsius, tránh tiêu đề kép) -->
<section class="page">
<h3><i>5</i>Thang Kelvin: mốc 0 tuyệt đối</h3>${tag('2·1')}
<div class="tt-ly">
<ul>
<li>Gốc ${dK('0')} là <b>độ không tuyệt đối</b>: nhiệt độ thấp nhất mà vật có thể có.</li>
<li>Mốc còn lại: <b>điểm ba của nước</b> (nước tinh khiết ở cả ba thể), quy ước ${dK('273{,}16')} (tức ${dC('0{,}01')}).</li>
<li>Kí hiệu ${m('T')}, đơn vị K: viết ${dK('300')}, không viết “300 °K”; ${m('T')} không bao giờ âm.</li>
<li>Khoảng chia hai thang bằng nhau: khoảng chênh ${dK('1')} bằng khoảng chênh ${dC('1')}.</li>
</ul>
<div class="fx"><div class="ten">Đổi giữa thang Kelvin và Celsius</div><div class="fxl">${m('T=t+273{,}15')} &nbsp;<span class="hint">bài tập thường làm tròn</span> ${m('T=t+273')}</div>
<ul class="dn"><li><span class="ky">${m('T')}</span><span>nhiệt độ tuyệt đối (K)</span></li><li><span class="ky">${m('t')}</span><span>nhiệt độ Celsius (${oC})</span></li></ul></div>
<div class="vd"><b>Ví dụ:</b> ${dC('38{,}5')} ứng với ${m('T=38{,}5+273=311{,}5')} K. Ngược lại, ${dK('300')} ứng với ${m('t=300-273=27')} ${oC}.</div>
</div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Thí nghiệm tìm 0 K.</b> Giữ thể tích một lượng khí không đổi, ngâm bình lần lượt vào nước đá đang tan, nước phòng, nước ấm, nước sôi; đọc áp suất.</li>
</ul>
<table class="gon"><tr><th>${m('t')} (${oC})</th><td>0</td><td>25</td><td>50</td><td>75</td><td>100</td></tr>
<tr><th>${m('p')} (kPa)</th><td>100,0</td><td>109,2</td><td>118,3</td><td>127,5</td><td>136,6</td></tr></table>
</div>${H.doThiP()}</div>
<div class="tt-ly">
<ul>
<li>Mỗi độ, áp suất tăng khoảng 0,366 kPa. Từ ${dC('0')} phải hạ thêm ${m('100{,}0:0{,}366\\approx273')} độ thì ${m('p=0')}: đường thẳng cắt trục nhiệt độ ở khoảng ${dC('-273')}.</li>
<li><b>Rút ra:</b> mọi lượng khí, mọi chất khí cho cùng điểm cắt đó: gốc ${dK('0')}. Khí nguội đi thì phân tử chuyển động chậm lại, va chạm lên thành bình yếu dần.</li>
</ul>
</div>
${ktn([3])}
<h3><i>6</i>Thang Fahrenheit và cách đổi giữa ba thang <span class="hint">(mở rộng)</span></h3>${tag('2·2')}
<div class="tt-ly">
<ul><li>Hai mốc: nước đá đang tan ${dF('32')}, hơi nước đang sôi ${dF('212')}; khoảng giữa chia 180 khoảng, nên một độ chia ${oC} ứng với ${m('180:100=1{,}8')} độ chia ${oF}.</li><li>K và ${oF} không đổi thẳng cho nhau: luôn đi qua ${oC}.</li></ul>
<div class="fx"><div class="ten">Đổi giữa thang Celsius và Fahrenheit</div><div class="fxl">${m('t_F=1{,}8\\,t_C+32\\qquad t_C=\\dfrac{t_F-32}{1{,}8}')}</div>
<ul class="dn"><li><span class="ky">${m('t_F')}</span><span>nhiệt độ Fahrenheit (${oF})</span></li><li><span class="ky">${m('t_C')}</span><span>nhiệt độ Celsius (${oC})</span></li></ul></div>
<table class="gon"><tr><th style="width:34mm">Muốn đổi</th><th>Làm gì</th></tr>
<tr><td>${oC} → K</td><td>cộng 273,15 (thường làm tròn 273)</td></tr>
<tr><td>K → ${oC}</td><td>trừ 273,15</td></tr>
<tr><td>${oC} → ${oF}</td><td>nhân 1,8 rồi cộng 32</td></tr>
<tr><td>${oF} → ${oC}</td><td>trừ 32 rồi chia 1,8</td></tr>
<tr><td>Khoảng chênh</td><td>${m('\\Delta T\\,(\\mathrm K)=\\Delta t\\,(^\\circ\\mathrm C)')}; ${m('\\Delta t_F=1{,}8\\,\\Delta t_C')}; không cộng 273, không cộng 32</td></tr></table>
<div class="vd"><b>Ví dụ:</b> ${m('1{,}8\\cdot38{,}5+32=101{,}3')} ${oF}, đúng số bác sĩ đọc. Khoảng chênh ${dC('10')} bằng ${dK('10')} và ${dF('18')}.</div>
<div class="vd"><b>Đời sống:</b> thang Fahrenheit vẫn dùng phổ biến ở Mỹ. Bản tin thời tiết báo ${dF('95')}, tức ${m('(95-32):1{,}8=35')} ${oC}: một ngày nắng nóng.</div>
</div>
${ktn([4])}
${foot(2)}</section>

<!-- TRANG 3: nhiệt kế, bẫy (không tiêu đề trang) -->
<section class="page">
<h3><i>7</i>Nhiệt kế</h3>${tag('3·1')}
<div class="tt-ly"><ul><li><b>Nhiệt kế</b> là thiết bị đo nhiệt độ, chế tạo dựa trên một tính chất vật lí thay đổi theo nhiệt độ.</li></ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 36mm"><div><ul style="margin-top:0">
<li>Nhiệt kế hồng ngoại không chạm vật: nhận bức xạ do bề mặt vật phát ra rồi suy ra nhiệt độ bề mặt, cho số ngay; nhiệt kế thuỷ ngân phải chờ cột chất lỏng đứng yên.</li>
</ul></div>${H.hongNgoai()}</div>
<table class="gon"><tr><th style="width:36mm">Loại nhiệt kế</th><th>Dựa trên tính chất</th></tr>
<tr><td>Chất lỏng (rượu, thuỷ ngân, dầu)</td><td>cột chất lỏng nở dài trong ống thuỷ tinh</td></tr>
<tr><td>Kim loại</td><td>thanh kim loại mỏng nở dài</td></tr>
<tr><td>Khí</td><td>áp suất (giữ thể tích) hoặc thể tích (giữ áp suất) thay đổi theo nhiệt độ</td></tr>
<tr><td>Điện trở</td><td>điện trở của kim loại hoặc bán dẫn thay đổi theo nhiệt độ</td></tr>
<tr><td>Cặp nhiệt điện</td><td>hai dây kim loại khác loại hàn một đầu: suất điện động (cỡ mV) tăng theo độ chênh nhiệt độ hai đầu; đo tới hàng nghìn độ</td></tr>
<tr><td>Hồng ngoại điện tử</td><td>cảm biến nhận bức xạ điện từ do vật phát ra (mọi vật đều phát bức xạ)</td></tr></table>
${ktn([5])}
<h3><i>8</i>Ba cái bẫy hay sập</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Nhiệt truyền từ vật nhiều nhiệt năng hơn”.</b> Sai: chiều truyền do nhiệt độ quyết định. Giọt nước ${dC('100')} rơi vào chậu nước ${dC('40')} vẫn nguội đi, dù chậu nhiều nhiệt năng hơn hẳn.</span></div>
<div class="trap"><span><b>“${dC('0')} là ${dK('0')}”.</b> Sai: nước đá đang tan là ${dC('0')}, tức ${dK('273')}. Vì vậy “${dC('20')} gấp đôi ${dC('10')}” là câu vô nghĩa; muốn so tỉ số phải đổi ra kelvin (${dK('293')} với ${dK('283')}).</span></div>
<div class="trap"><span><b>“Đổi thang chỉ cần cộng trừ”.</b> Sai: sang ${oF} phải nhân 1,8 rồi mới cộng 32. Với khoảng chênh thì không cộng 273, không cộng 32.</span></div></div>
${ktn([6, 7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Nhiệt độ cho biết gì? Nhiệt năng truyền theo chiều nào?', 4)}
${cot('<b>2.</b> Hai mốc của thang Celsius? Khoảng giữa chia thế nào?', 4)}
${cot('<b>3.</b> Độ không tuyệt đối bằng bao nhiêu °C? Mốc điểm ba của nước?', 4)}
${cot('<b>4.</b> Công thức đổi °C ↔ K và °C ↔ °F. Vì sao không viết “°K”?', 5)}
${cot('<b>5.</b> Khoảng chênh 10 °C bằng bao nhiêu K, bao nhiêu °F? Vì sao khác nhau?', 5)}
${cot('<b>6.</b> Kể tên các loại nhiệt kế và tính chất mỗi loại dựa vào.', 6)}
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
    ['★', `Nước đá đang tan ở ${dC('0')}. Đổi nhiệt độ này sang K và sang ${oF} (dùng ${cK}, ${cF}).`, 2],
    ['★★', 'Vì sao các công thức về chất khí phải dùng nhiệt độ theo thang Kelvin mà không dùng thang Celsius?', 3],
    ['★★★', `Nhiệt kế hồng ngoại đo trán được ${dC('36{,}5')}, nhưng hướng vào mảnh giấy bạc dán trên trán chỉ được ${dC('30')}. Vì sao?`, 4]])}
<h3><i>3</i>Video thí nghiệm</h3>
${phet([[VID(3), 'Bình khí thể tích không đổi, áp kế (49 giây)', wl('Dự đoán: áp suất về 0 ở khoảng', 1) + wl('Thấy:', 2)],
    [VID(4), 'Ba nhiệt kế đo cùng một cốc nước (49 giây)', wl('Dự đoán: nhiệt kế nào cho số ngay', 1) + wl('Thấy, vì sao hồng ngoại khác:', 2)]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (B3–B11, E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Chiều truyền nhiệt năng và cân bằng nhiệt ★</h3>${tag('7·1')}
${vd('Phần II', `Một viên bi thép nhỏ nung tới ${dC('120')} được thả vào một bể nước rất lớn ở ${dC('25')}. Bể cách nhiệt với bên ngoài và có nhiều nhiệt năng hơn viên bi rất nhiều.`
  + p2([`Viên bi nóng hơn nước ${dC('95')}.`,
        'Nhiệt năng truyền từ nước sang viên bi vì nước có nhiều nhiệt năng hơn.',
        'Truyền nhiệt dừng lại khi nhiệt độ viên bi bằng nhiệt độ nước.',
        `Khi cân bằng nhiệt, nhiệt độ chung gần ${dC('120')}.`]), 4)}
${tl('Phần I', `Một viên sỏi ${dC('15')} được đặt lên một tảng băng lớn ${dC('-5')} trong thùng cách nhiệt. Băng có nhiều nhiệt năng hơn sỏi. Nhiệt năng truyền như thế nào?`
  + p1(['Từ băng sang sỏi.', 'Từ sỏi sang băng.', 'Không truyền giữa hai vật.', 'Đến khi nhiệt năng hai vật bằng nhau.']), chon())}
<h3><i>2</i>Dạng 2 · Đổi giữa thang Celsius và thang Kelvin ★</h3>${tag('7·2')}
${vd('Phần I', `Heli sôi ở ${dK('4{,}22')} (áp suất khí quyển). Dùng ${cK}. Theo thang Celsius, nhiệt độ sôi của heli là`
  + p1([dC('277{,}22') + '.', dC('-268{,}78') + '.', dC('4{,}22') + '.', dC('-277{,}22') + '.']), 0)}
${tl('Phần III', `Nitơ lỏng sôi ở ${dK('77')} (áp suất khí quyển). Dùng ${cK}. Nhiệt độ sôi của nitơ lỏng theo thang Celsius là bao nhiêu ${oC}?`, lines(2) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Đổi giữa ba thang <span class="hint">(mở rộng)</span> ★★</h3>${tag('8·1')}
${vd('Phần III', `Nhiệt kế y tế hiện ${dF('98{,}6')}. Dùng ${cF} và ${cK}. Thân nhiệt này theo thang Kelvin là bao nhiêu K?`, 4)}
${tl('Phần III', `Ngăn đá tủ lạnh ở ${dK('263')}. Dùng ${cK} và ${cF}. Nhiệt độ ngăn đá theo thang Fahrenheit là bao nhiêu ${oF}?`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Khoảng chênh nhiệt độ trên ba thang ★★</h3>${tag('8·2')}
${vd('Phần II', `Dự báo thời tiết một ngày ở Hà Nội: thấp nhất ${dC('17')}, cao nhất ${dC('29')}. Dùng ${cK} và ${cF}.`
  + p2([`Chênh lệch giữa nhiệt độ cao nhất và thấp nhất là ${dC('12')}.`,
        `Chênh lệch đó bằng ${dK('285')}.`,
        `Chênh lệch đó bằng ${dF('21{,}6')}.`,
        `Chênh lệch đó bằng ${dF('53{,}6')}.`]), 4)}
${tl('Phần III', `Đun một ấm nước từ ${dC('25')} đến ${dC('100')}. Dùng ${cF}. Nhiệt độ của nước tăng bao nhiêu ${oF}?`, lines(2) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · So sánh nhiệt độ ở các thang, chiều truyền nhiệt ★★★</h3>${tag('9·1')}
${vd('Phần II', `Ba vật A, B, C được đo bằng ba nhiệt kế khác thang: A chỉ ${dF('68')}, B chỉ ${dK('293')}, C chỉ ${dC('25')}. Cho ba vật tiếp xúc nhau, không trao đổi nhiệt với bên ngoài. Dùng ${cK} và ${cF}.`
  + p2([`Nhiệt độ của vật A là ${dC('20')}.`,
        'Vật A và vật B có cùng nhiệt độ.',
        'Vật C có nhiệt độ thấp nhất vì số đọc 25 nhỏ nhất.',
        'Nhiệt năng truyền từ vật C sang vật A và vật B.']), 5)}
${tl('Phần II', `Ba vật tiếp xúc nhau, không trao đổi nhiệt với bên ngoài: A chỉ ${dF('77')}, B chỉ ${dK('300')}, C chỉ ${dC('26')}. Dùng ${cK} và ${cF}.`
  + p2([`Nhiệt độ của vật A là ${dC('25')}.`,
        'Vật B có nhiệt độ cao nhất.',
        'Vật A và vật C đang cân bằng nhiệt với nhau.',
        'Vật A nhận nhiệt năng từ cả vật B và vật C.']), lines(3))}
<h3><i>6</i>Dạng 6 · Lập phương trình giữa hai thang <span class="hint">(mở rộng)</span> ★★★</h3>${tag('9·2')}
${vd('Phần III', `Dùng ${cF}, trong đó ${m('t')} là số đọc trên thang Celsius. Ở nhiệt độ bao nhiêu ${oC} thì số đọc trên thang Fahrenheit gấp đôi số đọc trên thang Celsius?`, 3)}
${tl('Phần III', `Dùng ${cF}. Ở nhiệt độ bao nhiêu ${oC} thì số đọc trên thang Fahrenheit gấp ba số đọc trên thang Celsius? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(3) + p3())}
<h3><i>7</i>Bài tổng hợp: lò nướng bánh</h3>${tag('9·3')}
${tl('Phần II · gộp dạng 2–4', `Lò nướng bánh đặt ở ${dC('200')}; mặt số của lò chia theo thang Fahrenheit. Nhiệt độ nướng hợp lí từ ${dC('180')} đến ${dC('220')}. Nướng xong, khay bánh nguội trong gian bếp ở ${dC('30')}. Dùng ${cK} và ${cF}.`
  + p2([`Muốn lò ở ${dC('180')} thì chỉnh mặt số về ${dF('356')}.`,
        `Khoảng nhiệt độ nướng hợp lí rộng ${dF('72')}.`,
        `Khay nguội từ ${dC('200')} xuống ${dC('30')}: nhiệt độ giảm ${dK('443')}.`,
        `Nhiệt độ gian bếp là ${dF('86')}.`]), lines(3))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: B &nbsp;|&nbsp; D2: −196 &nbsp;|&nbsp; D3: 14 &nbsp;|&nbsp; D4: 135 &nbsp;|&nbsp; D5: a) Đúng · b) Đúng · c) Sai · d) Đúng &nbsp;|&nbsp; D6: 26,7 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};
