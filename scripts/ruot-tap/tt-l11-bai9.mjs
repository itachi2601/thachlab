// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL11 Bài 9 · Sóng ngang. Sóng dọc. Sự truyền năng lượng của sóng cơ (lesson 28).
// Nội dung theo content/lesson-samples/l11-song-ngang-song-doc/theory.src.html (bản khớp SGK KNTT 17/12) + scripts/data/bai-tap-mau/28.json (6 dạng).
// Hình dùng lại hinh-l11-bai9.mjs (hồ phao, dây nhảy, slinky, mặt cầu, u–x sóng dọc, ống loa, động đất); hình lý thuyết để nổi phải
// (.tt-ly.fig-side → khung tự đổi thành float), không ghép hình cạnh câu Kiểm tra nhanh (khối lớn không tách được).
// PhET: wave-on-a-string + sound-waves (bản tiếng Việt). Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai9.mjs → out/ruot-tap-vl11-bai9-tomtat.pdf
import { hinhL11b9 as H } from './hinh-l11-bai9.mjs';

export const traTT = 'sóng ngang 1·1 · sóng dọc 1·2 · đo xung 2·1 · môi trường, âm 2·2 · năng lượng, cường độ 3·1 · bẫy 3·2 · bài toán mẫu 3·3 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1 · dạng 6 9·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s, dv) => nw(m(`${s}\\ \\mathrm{${dv}}`));
  const L = m('\\lambda'), v = m('v'), fq = m('f'), A = m('A'), I = m('I');
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (câu loa, bình kín, vẩy dây, ba bẫy, thử sức), xếp theo mục; không in đáp án
  const ktn = ktnTu({
    1: { de: 'Loa đầu sân trường phát nhạc, âm truyền nằm ngang tới tai người nghe. Lớp không khí sát tai dao động thế nào?', ops: ['Qua lại, dọc phương truyền âm.', 'Lên xuống, vuông góc phương truyền.', 'Chạy từ loa tới tai rồi dừng.', 'Đứng yên; chỉ màng loa dao động.'] },
    2: { de: 'Đặt điện thoại đang đổ chuông, màn hình sáng, vào bình kín rồi hút dần không khí ra. Quan sát được gì?', ops: ['Tiếng to dần; màn hình vẫn sáng.', 'Tiếng giữ nguyên; màn hình vẫn sáng.', 'Tiếng và ánh sáng cùng tắt dần.', 'Tiếng nhỏ dần; màn hình vẫn sáng.'] },
    3: { de: `Vẩy dây nhảy cùng nhịp (cùng ${fq}), lần sau biên độ gấp đôi lần trước. Năng lượng sóng truyền qua mỗi giây gấp mấy lần?`, ops: ['2 lần.', '4 lần.', 'Không đổi, vì cùng tần số.', `${m('\\sqrt2')} lần.`] },
    4: { de: `Sóng trên mặt hồ có ${u('v=1', 'm/s')}, biên độ ${nw('3 cm')}. Sau ${nw('10 s')} kể từ khi sóng tới, chiếc phao đã dời đi bao xa theo phương truyền sóng?`, ops: ['Gần như bằng 0.', '10 m.', '30 cm.', '20 m.'] },
    5: { de: `Đồ thị ${m('u')}–${m('x')} của sóng dọc trên lò xo tại một lúc là hình sin (${m('u')}: độ lệch dọc trục, ${m('u>0')} là lệch theo chiều dương trục ${m('x')}). Vùng nén nằm ở đâu?`, ops: [`Tại đỉnh, nơi ${nw(m('u=+A'))}.`, `Tại đáy, nơi ${nw(m('u=-A'))}.`, `Ở mọi điểm có ${nw(m('u>0'))}.`, `Tại một số điểm có ${nw(m('u=0'))}.`] },
    6: { de: 'Dây dài treo thẳng đứng từ trần. Lắc đầu dưới qua lại nằm ngang; sóng chạy dọc dây lên trần. Sóng trên dây là', ops: ['sóng dọc, vì truyền thẳng đứng.', 'sóng ngang, vì dao động vuông góc phương truyền.', 'sóng dọc, vì dây treo dọc tường.', 'không phải sóng, vì dây không nằm ngang.'] },
    7: { de: `Sóng âm trong không khí (${u('v=340', 'm/s')}) có vùng nén cách vùng dãn gần nhất ${u('0{,}2', 'm')}. Tần số âm là`, ops: [u('1700', 'Hz'), u('425', 'Hz'), u('850', 'Hz'), u('68', 'Hz')] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, sóng ngang -->
<section class="page">
${head('BÀI 9 · SÓNG NGANG · SÓNG DỌC · TRUYỀN NĂNG LƯỢNG', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Phân biệt sóng ngang, sóng dọc và môi trường truyền mỗi loại</div>
<div style="margin:.3mm 0"><span class="ck"></span>Nói được khi có sóng, cái gì truyền đi, cái gì ở lại</div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính bước sóng, khoảng cách vùng nén – vùng dãn, cường độ sóng</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Hòn sỏi rơi xuống hồ cách phao câu vài mét. Gợn tròn lan tới, phao nhấp nhô. Thứ gì đã đi từ chỗ sỏi rơi tới phao?</p>
<div class="opt"><span class="b">A</span><span>Nước ở chỗ sỏi rơi chảy dồn tới, nâng phao lên</span></div>
<div class="opt"><span class="b">B</span><span>Luồng không khí do sỏi rơi đẩy ra, thổi tới phao</span></div>
<div class="opt"><span class="b">C</span><span>Năng lượng dao động; nước ở chỗ phao chỉ lên xuống</span></div>
<div class="opt"><span class="b">D</span><span>Không có gì cả; phao tự nhấp nhô vì gió thổi</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.hoPhao('Sỏi rơi ở O; gợn tròn lan ra.')}</div>
<h3><i>3</i>Sóng cơ · Sóng ngang</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Sóng cơ</b> là dao động cơ lan truyền trong môi trường vật chất.</li>
</ul><ul>
<li><b>Sóng ngang:</b> phần tử môi trường dao động theo phương <b>vuông góc</b> với phương truyền sóng. Ví dụ: sóng trên dây đàn, dây nhảy; sóng trên mặt nước. Sóng điện từ (ánh sáng, wifi) cũng là sóng ngang nhưng không phải sóng cơ.</li>
</ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Thí nghiệm dây nhảy:</b> buộc đầu dây vào cột, kéo căng ngang, buộc dải băng màu ở giữa dây; vẩy đầu dây lên xuống một cái thật nhanh.</li>
</ul><ul>
<li>Một “cái bướu” chạy dọc dây tới cột; dải băng chỉ nhảy lên rồi rơi về chỗ cũ, không chạy theo bướu.</li>
</ul><ul>
<li>Sóng truyền nằm ngang, băng dao động thẳng đứng: hai phương vuông góc, đó là sóng ngang.</li>
</ul></div>${H.dayNhay('Bướu chạy về phía cột; dải băng (đỏ) ở giữa dây.')}</div>
<h3><i>4</i>Sóng dọc</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Sóng dọc:</b> phần tử dao động theo phương <b>trùng</b> với phương truyền sóng.</li>
</ul><ul>
<li>Sóng dọc lan đi thành chuỗi <b>vùng nén</b> (phần tử sít lại) và <b>vùng dãn</b> (phần tử thưa ra) nối tiếp nhau. Ví dụ: lò xo bị đẩy – kéo dọc trục; sóng âm trong không khí.</li>
</ul><ul>
<li><b>Thí nghiệm slinky:</b> kéo lò xo dài khoảng 4 m trên sàn, đẩy – kéo đều tay một đầu dọc trục. Chỗ sít và chỗ thưa chạy dọc lò xo; vòng dán băng màu chỉ tiến – lùi quanh chỗ cũ.</li>
</ul></div>${H.slinky('Vòng đỏ dán băng màu.')}</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: đo xung, môi trường truyền, sóng âm -->
<section class="page">
${head('ĐO TỐC ĐỘ SÓNG · MÔI TRƯỜNG TRUYỀN · SÓNG ÂM')}
<h3><i>1</i>Thí nghiệm đo: tốc độ xung trên lò xo</h3>${tag('2·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>A và B căng lò xo cách nhau ${u('L=4{,}00', 'm')}. A đẩy tạo xung nén, đồng thời bấm đồng hồ; xung dội ở tay B, về tới A thì bấm dừng. Làm 5 lần (số minh hoạ).</li>
</ul></div>
<table class="gon"><tr><th>Lần</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>Trung bình</th></tr>
<tr><td>${m('t')} đi – về (s)</td><td>1,18</td><td>1,09</td><td>1,21</td><td>1,13</td><td>1,16</td><td>1,154</td></tr></table>
<div class="tt-ly"><ul>
<li>Quãng đi – về ${m('2L')}: ${m('v=\\dfrac{2L}{\\bar t}=\\dfrac{8{,}00}{1{,}154}\\approx6{,}9\\ \\mathrm{m/s}')}. Đo đi – về: thời gian dài gấp đôi, độ trễ bấm tay gần như không đổi nên sai số tỉ đối giảm một nửa.</li>
</ul></div>
<h3><i>2</i>Sóng cơ truyền được ở đâu? Sóng âm</h3>${tag('2·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Sóng cơ cần phần tử môi trường và lực liên kết giữa chúng: <b>không truyền qua chân không</b>.</li>
</ul></div>
<table class="gon"><tr><th style="width:34mm">Tiêu chí</th><th>Sóng cơ ngang</th><th>Sóng cơ dọc</th></tr>
<tr><td>Phương dao động</td><td>vuông góc phương truyền</td><td>trùng phương truyền</td></tr>
<tr><td>Truyền trong</td><td>chất rắn, mặt chất lỏng</td><td>chất rắn, lỏng, khí</td></tr>
<tr><td>Ví dụ</td><td>dây đàn, mặt hồ</td><td>âm, lò xo nén – dãn</td></tr></table>
<div class="tt-ly"><ul>
<li>Trong lòng chất lỏng, chất khí, các lớp trượt lên nhau dễ dàng, không kéo lớp bên cạnh lệch theo nên không có sóng ngang. Mặt chất lỏng có trọng lực và sức căng mặt ngoài kéo về nên có sóng ngang.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Sóng âm</b> trong không khí, chất lỏng là sóng dọc. Tai người nghe được ${nw('20 Hz')} – ${nw('20 000 Hz')}; dưới ${nw('20 Hz')}: hạ âm, trên ${nw('20 000 Hz')}: siêu âm. Biên độ lớn: âm to; tần số lớn: âm cao.</li>
</ul></div>
<div class="fx"><div class="ten">Bước sóng</div>
<div class="fxl">${m('\\lambda=\\dfrac{v}{f}')}</div>
<div class="fxg">Sang môi trường khác: ${fq} giữ nguyên theo nguồn, ${v} đổi theo môi trường nên ${L} đổi.</div></div>
${ktn([2])}
${foot(2)}</section>

<!-- TRANG 3: năng lượng sóng, cường độ, bẫy, bài toán mẫu -->
<section class="page">
${head('SÓNG TRUYỀN NĂNG LƯỢNG · LỖI THƯỜNG GẶP')}
<h3><i>1</i>Năng lượng sóng · Cường độ sóng</h3>${tag('3·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li><b>Năng lượng sóng:</b> năng lượng dao động của các phần tử có sóng truyền qua. Sóng tới đâu, phần tử ở đó nhận năng lượng và dao động, không đi theo sóng.</li>
</ul><ul>
<li>Trong cùng một môi trường, năng lượng (và công suất) sóng tỉ lệ ${m('A^2')} và ${m('f^2')} (mở rộng): mỗi phần tử có ${m('W=\\dfrac12 m\\omega^2A^2')}, ${m('\\omega=2\\pi f')}.</li>
</ul><ul>
<li><b>Cường độ sóng</b> ${I}: năng lượng qua một đơn vị diện tích vuông góc phương truyền trong một giây (với âm: cường độ âm).</li>
</ul></div>${H.matCau('Cùng công suất P trải trên mặt cầu bán kính r rồi 2r.')}</div>
<div class="fx"><div class="ten">Cường độ sóng · nguồn nhỏ phát đều mọi hướng, không hấp thụ (mở rộng)</div>
<div class="fxl">${m('I=\\dfrac{P}{S}\\qquad I=\\dfrac{P}{4\\pi r^2}')}</div>
<div class="fxg">${I} (W/m²); ${m('P')}: công suất (W); ${m('S')}: diện tích vuông góc phương truyền; ${m('r')}: khoảng cách tới nguồn</div></div>
${ktn([3])}
<h3><i>2</i>Lỗi thường gặp</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Sóng chở nước và phao đi theo.”</b> Truyền đi: năng lượng, pha dao động. Ở lại: phần tử môi trường, chỉ dao động quanh vị trí cân bằng. Quãng ${m('vt')} là của sóng, không phải của phao.</span></div>
<div class="trap"><span><b>“Vùng nén ở đỉnh đồ thị ${m('u')}–${m('x')}.”</b> Vùng nén, vùng dãn đều ở chỗ ${m('u=0')}: đồ thị đi xuống là nén, đi lên là dãn. Nén – nén cách ${L}; nén – dãn gần nhất cách ${m('\\dfrac{\\lambda}{2}')}.</span></div>
<div class="trap"><span><b>“Ngang, dọc là so với mặt đất.”</b> Tên gọi so phương dao động với phương truyền sóng, không so với mặt đất.</span></div></div>
<table class="gon"><tr><th>Truyền đi theo sóng</th><th>Ở lại tại chỗ</th></tr>
<tr><td>năng lượng</td><td>phần tử môi trường</td></tr>
<tr><td>trạng thái dao động (pha)</td><td>vị trí cân bằng của phần tử</td></tr></table>
<div class="tt-ly"><ul><li>Sóng biển làm lở bờ vì năng lượng lớn, không phải vì nước ngoài khơi chạy vào bờ.</li></ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li>Quy ước ${m('u>0')} là lệch theo chiều dương trục ${m('x')}. Tại chỗ ${m('u=0')} mà đồ thị đi xuống: lớp bên trái lệch sang phải, lớp bên phải lệch sang trái, hai bên dồn về nên thành vùng nén.</li>
</ul></div>${H.uxDoc('Trên: đồ thị u–x lúc t. Dưới: vị trí thật của các lớp.')}</div>
<div class="tt-ly"><ul style="margin-top:0"><li>Loa gắn trần, âm truyền xuống: sóng dọc. Lò xo treo, đẩy đầu dưới lên xuống: sóng dọc. Gợn trên mặt hồ: sóng ngang.</li></ul></div>
${ktn([4, 5, 6])}
<h3><i>3</i>Bài toán mẫu: loa của lớp</h3>${tag('3·3')}
<div class="tt-ly">
<p style="margin-top:0">Loa phát âm tần số ${u('680', 'Hz')}; tốc độ âm trong không khí ${u('340', 'm/s')}. a) Âm là sóng ngang hay dọc? b) Tính bước sóng. c) Khoảng cách hai vùng nén liên tiếp; vùng nén – vùng dãn gần nhất. d) Âm vào nước, ${u('v\'=1500', 'm/s')}: tần số, bước sóng?</p></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div>
<ul style="margin-top:0"><li>a) Khí chỉ truyền sóng dọc: lớp khí dao động qua lại dọc phương truyền.</li></ul>
<ul><li>b) ${m('\\lambda=\\dfrac{v}{f}=\\dfrac{340}{680}=0{,}5\\ \\mathrm m')}.</li></ul>
<ul><li>c) Nén – nén: ${m('\\lambda=0{,}5\\ \\mathrm m')}; nén – dãn gần nhất: ${m('\\dfrac{\\lambda}{2}=0{,}25\\ \\mathrm m')}.</li></ul>
<ul><li>d) ${m("f'=680\\ \\mathrm{Hz}")} (theo nguồn); ${m("\\lambda'=\\dfrac{1500}{680}\\approx2{,}21\\ \\mathrm m")}: ${v} tăng nên ${L} tăng.</li></ul></div>${H.ongLoa({ cap: 'Loa phát âm vào ống: vùng nén (sít) và vùng dãn (thưa).' })}</div>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Sóng ngang là gì? Truyền trong môi trường nào? Cho ví dụ.', 3)}
${cot('<b>2.</b> Sóng dọc là gì? Truyền trong môi trường nào? Cho ví dụ.', 3)}
${cot(`<b>3.</b> Trên đồ thị ${m('u')}–${m('x')} của sóng dọc, vùng nén, vùng dãn ở đâu? Hai vùng nén liên tiếp cách bao xa?`, 3)}
${cot('<b>4.</b> Khi có sóng, cái gì truyền đi, cái gì ở lại? Phần tử môi trường làm gì?', 3)}
${cot(`<b>5.</b> Năng lượng sóng phụ thuộc ${A}, ${fq} thế nào? Cường độ sóng là gì, đơn vị? Nguồn nhỏ phát đều: ${I} theo ${m('r')}?`, 4)}
${cot('<b>6.</b> Sóng âm trong không khí là sóng gì? Tai nghe dải tần nào? Âm to, âm cao do đâu? Vào nước, đại lượng nào giữ nguyên?', 4)}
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
    ['★', `Âm ${u('1000', 'Hz')} truyền trong không khí (${u('v=340', 'm/s')}). Hai vùng nén liên tiếp cách nhau bao xa?`, 1],
    ['★★', `Loa nhỏ phát đều mọi hướng; cách loa ${u('2', 'm')} có ${u('I=0{,}08', 'W/m^2')}. Cách loa ${u('4', 'm')} thì ${I} bằng bao nhiêu?`, 2],
    ['★★★', `Trạm nhận sóng P trước sóng S ${u('20', 's')}; ${u('v_P=8', 'km/s')}, ${u('v_S=4{,}5', 'km/s')}, hai sóng xuất phát cùng lúc, cùng đường. Tâm động đất cách trạm bao xa?`, 4],
  ])}
<h3><i>3</i>Mô phỏng PhET</h3>
${phet([
    ['wave-on-a-string', 'Sóng trên sợi dây', '<div class="nd2">Chọn Xung, Không vật cản; tạo một xung. Hạt đỏ dao động theo phương nào so với chiều xung? Tăng sức căng dây: xung nhanh hay chậm hơn?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    ['sound-waves', 'Sóng âm', '<div class="nd2">Màn hình Áp suất không khí: một hạt chỉ dao động quanh chỗ cũ hay trôi theo sóng? Sóng ngang hay dọc?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 1)],
  ])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Phân biệt sóng ngang và sóng dọc ★</h3>${tag('7·1')}
${vd('Phần II', `Xét ba trường hợp: (1) dây thép căng ngang, tay rung đầu A lên – xuống, dao động lan dọc dây; (2) ống dài chứa không khí, pit-tông đẩy – kéo qua lại dọc trục ống; (3) sỏi rơi xuống mặt hồ, gợn tròn lan ra, phao nhấp nhô lên – xuống.`
  + p2(['Sóng ở trường hợp (1) là sóng ngang.',
        'Sóng ở trường hợp (2) là sóng dọc.',
        'Trong lòng một khối khí truyền được sóng như ở trường hợp (1).',
        'Rung đầu A nhanh gấp đôi thì sóng ở trường hợp (1) trở thành sóng dọc.']), 4).replace('class="mau gian"', 'class="mau gian" data-gian="8"')}
${tl('Phần I', 'Sóng nào sau đây là sóng dọc?'
  + p1(['Sóng trên mặt hồ khi có sỏi rơi.', 'Sóng trên dây đàn ghi-ta đang rung.', 'Sóng âm truyền trong nước bể bơi.', 'Sóng S của động đất.'], true), chon())}
<h3><i>2</i>Dạng 2 · Sóng truyền đi cái gì, phần tử ở lại ★★</h3>${tag('7·2')}
${vd('Phần II', `Hòn sỏi rơi xuống mặt hồ yên lặng tại O, sóng tròn lan ra với tốc độ ${u('0{,}80', 'm/s')}. Phao câu cách O ${u('6{,}0', 'm')}; chiếc lá cách O ${u('9{,}6', 'm')} (O, phao, lá thẳng hàng, cùng một phía). Gốc thời gian là lúc sỏi rơi.`
  + p2([`Phao bắt đầu nhấp nhô sau ${nw('7,5 s')}.`,
        `Lá bắt đầu nhấp nhô sau phao ${nw('4,5 s')}.`,
        `Sau ${nw('20 s')}, sóng đã lan tới cách O ${nw('16 m')}.`,
        `Sau ${nw('20 s')}, phao đã dời xa O thêm ${nw('10 m')} theo phương truyền sóng.`]), 4)}
${tl('Phần III', `Sóng trên mặt hồ lan ra từ O với tốc độ ${u('0{,}45', 'm/s')}. Chiếc lá cách O ${u('7{,}0', 'm')}. Kể từ lúc sóng bắt đầu lan từ O, sau bao nhiêu giây lá bắt đầu nhấp nhô (làm tròn đến hàng phần mười)?`, lines(1) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Sóng dọc: vùng nén, vùng dãn và bước sóng ★★</h3>${tag('8·1')}
${vd('Phần III', `Một loa nhỏ phát âm tần số ${u('1700', 'Hz')} vào một ống dài chứa không khí; tốc độ âm trong không khí ${u('340', 'm/s')}. Khoảng cách từ vùng nén thứ nhất đến vùng nén thứ sáu bằng bao nhiêu cm?`, 3)}
${tl('Phần I', `Âm tần số ${u('850', 'Hz')} truyền trong không khí với tốc độ ${u('340', 'm/s')}. Khoảng cách giữa một vùng nén và vùng dãn gần nó nhất là`
  + p1([u('0{,}40', 'm'), u('0{,}20', 'm'), u('0{,}10', 'm'), u('0{,}80', 'm')]), chon())}
<h3><i>4</i>Dạng 4 · Năng lượng sóng tỉ lệ ${m('A^2')} và ${m('f^2')} ★★</h3>${tag('8·2')}
${vd('Phần II', `Vẩy đầu một sợi dây dài tạo sóng ngang; tốc độ truyền sóng không đổi. Năng lượng sóng truyền qua một điểm của dây mỗi giây tỉ lệ ${m('A^2')} và ${m('f^2')}. Lần 1: ${u('A_1=5{,}0', 'cm')}, ${u('f_1=1{,}0', 'Hz')}.`
  + p2([`Lần 2 (${u('A=15', 'cm')}, ${u('f=1{,}0', 'Hz')}): năng lượng gấp ${nw('9 lần')} lần 1.`,
        `Lần 3 (${u('A=5{,}0', 'cm')}, ${u('f=0{,}50', 'Hz')}): năng lượng bằng ${nw('một nửa')} lần 1.`,
        `Lần 4 (${u('A=3{,}0', 'cm')}, ${u('f=2{,}5', 'Hz')}): năng lượng gấp ${nw('2,25 lần')} lần 1.`,
        `Giữ ${u('f=1{,}0', 'Hz')}: muốn năng lượng gấp 4 lần lần 1 thì biên độ là ${nw('10 cm')}.`]), 4)}
${tl('Phần III', `Sóng trên một sợi dây, lần 1: ${u('A_1=4{,}0', 'cm')}, ${u('f_1=2{,}0', 'Hz')}; lần 2: ${u('A_2=6{,}0', 'cm')}, ${u('f_2=3{,}0', 'Hz')}. Năng lượng sóng truyền qua mỗi giây ở lần 2 gấp bao nhiêu lần lần 1 (làm tròn đến hàng phần mười)?`, lines(2) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Cường độ sóng: nguồn điểm và tấm hứng ★★★</h3>${tag('9·1')}
${vd('Phần II', `Một nguồn âm điểm phát đều theo mọi phương trong không khí, bỏ qua sự hấp thụ âm. Tại M cách nguồn ${u('3{,}0', 'm')}, cường độ âm là ${u('0{,}020', 'W/m^2')}.`
  + p2([`Công suất của nguồn xấp xỉ ${nw('2,26 W')}.`,
        `Tại N cách nguồn ${u('6{,}0', 'm')}, cường độ âm là ${u('0{,}010', 'W/m^2')}.`,
        `Năng lượng âm truyền qua tấm phẳng ${u('0{,}50', 'm^2')} đặt tại M, vuông góc phương truyền, trong ${nw('10 phút')} là ${nw('6,0 J')}.`,
        `Điểm có cường độ âm ${u('0{,}080', 'W/m^2')} cách nguồn ${nw('1,5 m')}.`]), 5)}
${tl('Phần III', `Nguồn âm điểm công suất ${u('4{,}0', 'W')} phát đều mọi phương, bỏ qua hấp thụ. Điểm có cường độ âm ${u('0{,}010', 'W/m^2')} cách nguồn bao nhiêu mét (làm tròn đến hàng phần mười)?`, lines(2) + p3())}
<h3><i>6</i>Dạng 6 · Sóng P và sóng S từ cùng tâm chấn ★★★</h3>${tag('9·2')}
${vd('Phần III', `Động đất phát đồng thời sóng P (sóng dọc, ${u('v_P=6{,}0', 'km/s')}) và sóng S (sóng ngang, ${u('v_S=3{,}5', 'km/s')}), cùng truyền theo một đường. Trạm đo ghi sóng P tới trước sóng S ${u('30', 's')}. Tâm chấn cách trạm bao nhiêu km?`, 3)}
${tl('Phần I', `Sóng P có ${u('v_P=8{,}0', 'km/s')}, sóng S có ${u('v_S=4{,}5', 'km/s')}, cùng xuất phát và cùng đường. Trạm ghi sóng P trước sóng S ${u('21', 's')}. Tâm chấn cách trạm`
  + p1([u('94{,}5', 'km'), u('168', 'km'), u('216', 'km'), u('302', 'km')]), chon())}
<h3><i>7</i>Bài tổng hợp: loa ngoài sân</h3>
${tl('Phần II · gộp dạng 1, 3, 5', `Một loa nhỏ phát âm tần số ${u('500', 'Hz')} đều mọi hướng trong không khí (${u('v=340', 'm/s')}) với công suất ${u('2{,}0', 'W')}; bỏ qua hấp thụ.`
  + p2(['Sóng âm trong không khí là sóng dọc: lớp khí dao động dọc phương truyền.',
        `Vùng nén và vùng dãn gần nhất cách nhau ${nw('0,68 m')}.`,
        `Cường độ âm tại điểm cách loa ${u('2{,}0', 'm')} xấp xỉ ${u('0{,}04', 'W/m^2')}.`,
        `Âm truyền sang nước (${u('v=1500', 'm/s')}) thì tần số giảm.`]), lines(3))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: C &nbsp;|&nbsp; D2: 15,6 &nbsp;|&nbsp; D3: B &nbsp;|&nbsp; D4: 5,1 &nbsp;|&nbsp; D5: 5,6 &nbsp;|&nbsp; D6: C &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
