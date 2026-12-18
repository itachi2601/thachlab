// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs, tt-l11-bai18.mjs) cho VL11 Bài 22 · Cường độ dòng điện (lesson 41).
// Nội dung theo content/lesson-samples/l11-cuong-do-dong-dien/theory.src.html (bản khớp SGK KNTT 17/12) + scripts/data/bai-tap-mau/41.json (5 dạng).
// PhET circuit-construction-kit-dc + hai clip thí nghiệm dựng lại của bài (sạc điện thoại qua đồng hồ USB, bật công tắc).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026 (e = 1,6·10⁻¹⁹ C, n đồng = 8,5·10²⁸ m⁻³, 1 mAh = 3,6 C).
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai22.mjs → out/ruot-tap-vl11-bai22-tomtat.pdf
import { hinhL11b22 as H } from './hinh-l11-bai22.mjs';

export const traTT = 'định nghĩa I 1·1 · ampe kế 1·2 · đồng hồ USB, mAh 2·1 · chiều dòng, không đổi/một chiều 2·2 · I = Snve 2·3 · bẫy 3·1 · bài mẫu 3·2 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

const CLIP = (n, ngay) => `https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l11-cuong-do-dong-dien-0${n}-${ngay}.mp4`;

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s) => nw(m(s));
  const I = m('I'), dq = m('\\Delta q'), dt = m('\\Delta t');
  const eC = u('e=1{,}6\\cdot10^{-19}\\ \\mathrm C');
  const nCu = u('n=8{,}5\\cdot10^{28}\\ \\mathrm{m^{-3}}');
  const tthG = (ds) => ds.map((x) => `<div class="gian" data-gian="2">${thuThach([x])}</div>`).join('');
  const fs = (w) => `grid-template-columns:1fr ${w}mm`;
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (7 câu, bỏ ô "chắc/không chắc"), không in đáp án
  const ktn = ktnTu({
    1: { de: `Cục sạc nhanh ghi: 5 V, 3 A. Trong 2 phút sạc, điện lượng chuyển qua dây sạc là`, ops: ['6 C.', '360 C.', '0,025 C.', '1,5 C.'] },
    2: { de: `Hai dây đồng cùng mang dòng 10 A. Dây 1 tiết diện ${u('1{,}5\\ \\mathrm{mm^2}')}, dây 2 tiết diện ${u('3{,}0\\ \\mathrm{mm^2}')}. So sánh tốc độ trôi của electron.`, ops: [m('v_1=2v_2'), `${m('v_1=v_2')}, vì cùng ${I}`, m('v_2=2v_1'), m('v_1=4v_2')] },
    3: { de: 'Dòng trong cùng một dây đồng tăng từ 1 A lên 2 A. Điều gì đã thay đổi?', ops: [`Mật độ electron ${m('n')} tăng gấp đôi.`, `Cả ${m('n')} và ${m('v')} đều tăng ${m('\\sqrt2')} lần.`, 'Điện tích của mỗi electron tăng gấp đôi.', `Tốc độ trôi ${m('v')} tăng gấp đôi, ${m('n')} giữ nguyên.`], doc: true },
    4: { de: `Dòng qua đèn LED sau bộ chỉnh lưu: chiều không đổi, cường độ nhấp nhô ${nw('0 → 20 mA → 0')}, 100 lần mỗi giây. Dòng này là`, ops: ['dòng không đổi, vì chiều không đổi.', 'dòng một chiều, nhưng không phải dòng không đổi.', 'dòng xoay chiều, vì cường độ thay đổi.', `không phải dòng điện, vì có lúc ${m('I=0')}.`], doc: true },
    5: { de: `Trong 2 phút có ${nw('300 mC')} chuyển qua tiết diện dây. Cường độ dòng điện là`, ops: ['150 mA.', '2,5 A.', '2,5 mA.', '0,15 A.'] },
    6: { de: `Bài toán mẫu, giữ ${m('I=120\\ \\mathrm A')}, thay cáp tiết diện ${u('50\\ \\mathrm{mm^2}')}. Tốc độ trôi của electron là`, ops: ['0,18 mm/s.', '0,71 mm/s.', '0,35 mm/s.', '0,088 mm/s.'] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, cường độ dòng điện, thí nghiệm ampe kế -->
<section class="page">
${head('BÀI 22 · CƯỜNG ĐỘ DÒNG ĐIỆN', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu định nghĩa, đơn vị của <b>cường độ dòng điện</b>; đo bằng ampe kế</div>
<div style="margin:.3mm 0"><span class="ck"></span>Phân biệt chiều dòng điện với chiều electron; dòng <b>không đổi</b> với dòng <b>một chiều</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Dùng ${m('I=Snve')} tính <b>tốc độ trôi</b> của electron</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="${fs(46)}"><div>
<p style="margin:0 0 1mm">Bật công tắc, đèn sáng gần như tức thì, dù dây từ công tắc tới đèn dài 5 m. Mỗi electron trong dây đồng trôi dọc dây (dịch chuyển có hướng) với tốc độ cỡ bao nhiêu?</p>
<div style="display:grid;grid-template-columns:1fr 1fr;column-gap:2mm"><div class="opt"><span class="b">A</span><span>Gần tốc độ ánh sáng</span></div>
<div class="opt"><span class="b">B</span><span>Vài km/s, như âm thanh</span></div>
<div class="opt"><span class="b">C</span><span>Dưới 1 mm/s</span></div>
<div class="opt"><span class="b">D</span><span>Đứng yên</span></div></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.congTac()}</div>
<h3><i>3</i>Cường độ dòng điện là gì?</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Dòng điện:</b> dòng chuyển dời có hướng của các điện tích. Trong kim loại, hạt tải điện là electron tự do.</li>
<li><b>Cường độ dòng điện</b> ${I} đặc trưng cho tác dụng mạnh, yếu của dòng điện: ${I} lớn thì đèn sáng hơn, nam châm điện hút được nhiều ghim sắt hơn.</li>
</ul></div>
<div class="fx"><div class="ten">Cường độ dòng điện: điện lượng qua tiết diện thẳng của dây trong một giây</div>
<div class="fxl">${m('I=\\dfrac{\\Delta q}{\\Delta t}')}</div>
<ul class="dn"><li><span class="ky">${I}</span><span>cường độ dòng điện (A, ampe)</span></li><li><span class="ky">${dq}</span><span>điện lượng qua tiết diện (C)</span></li><li><span class="ky">${dt}</span><span>thời gian (s)</span></li></ul>
<div style="font-size:var(--fs-body)">${nw(m('1\\ \\mathrm A=1\\ \\mathrm{C/s}'))}</div></div>
<h3><i>4</i>Thí nghiệm: ampe kế đặt ở đâu trong mạch?</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="${fs(46)}"><div><ul style="margin-top:0">
<li><b>Làm:</b> pin 3 V, bóng đèn nhỏ, ampe kế thang 1 A thành mạch kín. Đặt ampe kế lần lượt trước đèn, sau đèn, sát cực âm pin; rồi đảo hai cực pin.</li>
<li><b>Thấy:</b> ba vị trí đều chỉ 0,30 A. Đảo pin: đồng hồ hiện ${nw('−0,30 A')}.</li>
<li><b>Rút ra:</b> ampe kế <b>mắc nối tiếp</b>, dòng phải chạy qua nó. Mạch nối tiếp có ${I} như nhau tại mọi tiết diện. Dấu − chỉ báo chiều dòng đảo, độ lớn vẫn 0,30 A.</li>
</ul></div>${H.mach('Mạch pin – đèn – ampe kế.')}</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: đồng hồ USB, chiều dòng điện, dòng không đổi, I = Snve -->
<section class="page">
${head('ĐIỆN LƯỢNG · CHIỀU DÒNG ĐIỆN · HẠT TẢI ĐIỆN')}
<h3><i>1</i>Đo điện lượng sạc vào điện thoại</h3>${tag('2·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Làm:</b> cắm đồng hồ đo USB (hiện ${I} và số mAh) giữa cục sạc và điện thoại cạn pin; sạc chậm để dòng giữ ${u('I=1{,}50\\ \\mathrm A')}. Cứ 10 phút ghi số mAh.</li>
<li><b>Đổi đơn vị:</b> ${nw(m('1\\ \\mathrm{mAh}=10^{-3}\\ \\mathrm A\\cdot3600\\ \\mathrm s=3{,}6\\ \\mathrm C'))}.</li>
</ul></div>
<table class="gon"><tr><th>${dt} (phút)</th><td>10</td><td>20</td><td>30</td><td>40</td><td>50</td></tr>
<tr><th>Đồng hồ (mAh)</th><td>250</td><td>500</td><td>750</td><td>1000</td><td>1250</td></tr>
<tr><th>${m('\\Delta q=I\\Delta t')} (C)</th><td>900</td><td>1800</td><td>2700</td><td>3600</td><td>4500</td></tr></table>
<div style="margin:.6mm 0 0"><b>Kết luận:</b> dòng không đổi thì ${m('\\Delta q=I\\,\\Delta t')}, điện lượng tỉ lệ thuận với thời gian. Hàng 10 phút: ${nw(m('1{,}50\\cdot600=900\\ \\mathrm C'))}, khớp ${nw(m('250\\cdot3{,}6=900\\ \\mathrm C'))}.</div>
<h3><i>2</i>Chiều dòng điện · dòng không đổi, dòng một chiều</h3>${tag('2·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Chiều dòng điện (quy ước):</b> chiều chuyển động của hạt mang điện dương; trong mạch, từ cực + của nguồn qua mạch ngoài về cực −.</li>
<li><b>Trong kim loại:</b> electron trôi <b>ngược chiều</b> dòng điện (ion dương chỉ dao động quanh nút mạng).</li>
<li><b>Dòng không đổi:</b> chiều <b>và</b> cường độ không đổi theo thời gian. <b>Dòng một chiều:</b> chỉ cần chiều không đổi. Mọi dòng không đổi là dòng một chiều; ngược lại thì không.</li>
</ul></div>
<h3><i>3</i>Cường độ dòng điện và hạt tải điện</h3>${tag('2·3')}
<div class="tt-ly fig-side" style="${fs(46)}"><div><ul style="margin-top:0">
<li>Trong ${dt}, mỗi hạt tải trôi được ${m('v\\,\\Delta t')}: các hạt qua tiết diện ${m('S')} nằm trong trụ đáy ${m('S')}, dài ${m('v\\,\\Delta t')}.</li>
<li>Số hạt trong trụ ${m('N=nSv\\,\\Delta t')}; điện lượng ${m('\\Delta q=Ne')}. Chia cho ${dt} được công thức dưới.</li>
</ul></div>${H.hinhTru('Hạt tải trong trụ đáy S, dài vΔt qua S trong thời gian Δt.')}</div>
<div class="fx"><div class="ten">Cường độ dòng điện theo hạt tải điện</div>
<div class="fxl">${m('I=S\\,n\\,v\\,e')}</div>
<ul class="dn"><li><span class="ky">${m('S')}</span><span>tiết diện dây (m²)</span></li><li><span class="ky">${m('n')}</span><span>mật độ hạt tải điện (m⁻³)</span></li><li><span class="ky">${m('v')}</span><span>tốc độ trôi trung bình (m/s)</span></li><li><span class="ky">${m('e')}</span><span>độ lớn điện tích electron, ${eC}</span></li></ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Mật độ dòng điện</b> (mở rộng): ${m('j=\\dfrac{I}{S}=nve')} (A/m²). Cùng ${I}, dây nhỏ có ${m('j')} lớn nên nóng hơn.</li>
<li>${m('n')} là hằng số của vật liệu (đồng: ${nCu}). Tăng ${I} trong cùng dây là tăng ${m('v')}, không tăng ${m('n')}.</li>
<li><b>Ví dụ:</b> dây đồng ${u('1{,}5\\ \\mathrm{mm^2}')}, ${u('I=10\\ \\mathrm A')}: ${m('v=\\dfrac{I}{Sne}\\approx4{,}9\\cdot10^{-4}\\ \\mathrm{m/s}')}, chưa tới 0,5 mm/s. Đèn vẫn sáng ngay vì dây luôn đầy electron tự do, điện trường lan dọc dây gần tốc độ ánh sáng.</li>
</ul></div>
${ktn([2])}
${foot(2)}</section>

<!-- TRANG 3: ba cái bẫy, bài toán mẫu, đời sống -->
<section class="page">
${head('BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Dòng mạnh là electron chạy như ánh sáng.”</b> Electron trôi cỡ mm/s hoặc chậm hơn; gần ${u('3\\cdot10^{8}\\ \\mathrm{m/s}')} là tốc độ điện trường lan dọc dây.</span></div>
<div class="trap"><span><b>“Một chiều thì là không đổi.”</b> Dòng không đổi cần cả chiều <b>và</b> cường độ không đổi; dòng chỉnh lưu nhấp nhô chỉ là dòng một chiều.</span></div>
<div class="trap"><span><b>“Ampe kế mắc song song, đơn vị để nguyên.”</b> Ampe kế gần như không cản dòng: nối thẳng vào hai cực pin thì dòng rất lớn, hỏng pin và ampe kế. Đổi mC ra C, phút ra giây, mm² ra m² trước khi tính.</span></div></div>
${ktn([3, 4, 5])}
<h3><i>2</i>Bài toán mẫu: cáp kích bình ô tô</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="${fs(46)}"><div>
<p style="margin-top:0">Bộ kích bình cấp dòng điện không đổi ${u('I=120\\ \\mathrm A')} qua cáp đồng tiết diện ${u('S=25\\ \\mathrm{mm^2}')}; ${nCu}, ${eC}. Tính: <b>a)</b> điện lượng qua tiết diện cáp trong 1 phút; <b>b)</b> số electron qua tiết diện đó; <b>c)</b> tốc độ trôi của electron; <b>d)</b> mật độ dòng điện.</p>
</div>${H.capKich()}</div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>a)</b> ${m('\\Delta q=I\\,\\Delta t=120\\cdot60=7200\\ \\mathrm C')}.</li>
<li><b>b)</b> ${m('N=\\dfrac{\\Delta q}{e}=\\dfrac{7200}{1{,}6\\cdot10^{-19}}=4{,}5\\cdot10^{22}')} electron.</li>
<li><b>c)</b> ${m('v=\\dfrac{I}{Sne}=\\dfrac{120}{25\\cdot10^{-6}\\cdot8{,}5\\cdot10^{28}\\cdot1{,}6\\cdot10^{-19}}\\approx3{,}5\\cdot10^{-4}\\ \\mathrm{m/s}')} ${nw('= 0,35 mm/s')}.</li>
<li><b>d)</b> ${m('j=\\dfrac{I}{S}=\\dfrac{120}{25\\cdot10^{-6}}=4{,}8\\cdot10^{6}\\ \\mathrm{A/m^2}')}.</li>
</ul></div>
${ktn([6])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot(`<b>1.</b> Định nghĩa, công thức, đơn vị của cường độ dòng điện? Đo bằng dụng cụ gì, mắc thế nào?`, 5)}
${cot(`<b>2.</b> Dòng không đổi: ${dq} phụ thuộc ${dt} thế nào? Đổi 1 mAh ra cu-lông.`, 3)}
${cot('<b>3.</b> Chiều dòng điện quy ước? Electron trong dây kim loại trôi theo chiều nào?', 4)}
${cot('<b>4.</b> Dòng điện không đổi khác dòng điện một chiều ở chỗ nào? Cho một ví dụ.', 4)}
${cot(`<b>5.</b> Viết ${m('I=Snve')}, nêu tên, đơn vị từng đại lượng. Suy ra từ đâu? Tăng ${I} trong cùng dây là tăng gì?`, 5)}
${cot('<b>6.</b> Electron trôi nhanh cỡ nào? Vì sao bật công tắc đèn vẫn sáng ngay?', 4)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, PhET + video thí nghiệm -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
${tthG([
    ['★', `Đèn pin chạy dòng không đổi ${u('0{,}25\\ \\mathrm A')} trong 10 phút. Tính điện lượng qua đèn.`, 1],
    ['★★', `Pin dự phòng ghi ${nw('10 000 mAh')} phóng dòng không đổi ${u('2{,}0\\ \\mathrm A')}. Pin dùng được bao lâu? Coi điện lượng ghi trên pin đi ra hết ở dòng này.`, 2],
    ['★★★', `Muốn electron đi hết 5 m dây đồng ${u('1{,}5\\ \\mathrm{mm^2}')} trong đúng 1 phút thì dòng điện phải bằng bao nhiêu? Có thực tế không? (${nCu}, ${eC})`, 4],
  ])}
<h3><i>3</i>Mô phỏng và video thí nghiệm</h3>
<style>.ph3 .phq{grid-template-columns:minmax(0,1fr);gap:1mm}</style><div class="ph3" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 4mm">${phet([
    ['circuit-construction-kit-dc', 'Dựng mạch, đo dòng (PhET)', wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    [CLIP(2, '20261127'), 'Sạc điện thoại qua đồng hồ USB', wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    [CLIP(3, '20261202'), 'Bật công tắc: electron đi đâu?', wl('Dự đoán:', 1) + wl('Thấy:', 1)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<div class="nd2">Các bài dưới đây: ${eC}; mật độ electron tự do của đồng ${nCu}; ${u('1\\ \\mathrm{mAh}=3{,}6\\ \\mathrm C')}.</div>
<h3><i>1</i>Dạng 1 · Ampe kế, chiều dòng điện, dòng không đổi ★</h3>${tag('7·1')}
${vd('Phần II', `Bộ sạc ắc quy xe máy gồm nguồn một chiều, dây đồng, ampe kế kim và ắc quy cần nạp. Khi nạp, kim ampe kế dao động trong khoảng 2 A đến 6 A nhưng luôn ở một phía của vạch 0, không lùi về phía âm.`
  + p2(['Ampe kế được mắc song song với ắc quy để đo dòng nạp.',
        'Trong dây đồng, electron tự do trôi ngược chiều dòng điện quy ước.',
        'Dòng nạp là dòng điện một chiều.',
        'Dòng nạp là dòng điện không đổi.']), 2)}
${tl('Phần I', 'Một pin nối với bóng đèn bằng dây kim loại. Phát biểu nào sau đây đúng?'
  + p1(['Electron trôi từ cực + qua mạch ngoài về cực −.', 'Chiều dòng điện quy ước từ cực − qua mạch ngoài về cực +.', 'Ampe kế đo dòng qua đèn được mắc nối tiếp với đèn.', 'Mọi dòng điện một chiều đều là dòng điện không đổi.'], true), chon())}
<h3><i>2</i>Dạng 2 · Điện lượng, số electron, thời gian ★</h3>${tag('7·2')}
${vd('Phần III', `Một quạt mini USB đang chạy. Ampe kế mắc nối tiếp chỉ ${u('0{,}40\\ \\mathrm A')} và giữ không đổi. Số electron chuyển qua tiết diện thẳng của dây trong 50 s là ${m('x\\cdot10^{20}')}. Tìm ${m('x')}.`, 3)}
${tl('Phần III', `Dòng điện không đổi ${u('0{,}25\\ \\mathrm A')} chạy qua một bóng đèn trong 2,0 phút. Số electron chuyển qua tiết diện thẳng của dây tóc trong thời gian đó là ${m('x\\cdot10^{20}')}. Tìm ${m('x')} <i>(làm tròn kết quả đến chữ số hàng phần mười)</i>.`, lines(2) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Đổi đơn vị mA, phút, mAh ★★</h3>${tag('8·1')}
${vd('Phần II', `Bộ sạc đồng hồ thông minh ghi đầu ra 5 V. Khi sạc, nó cấp cho đồng hồ dòng điện không đổi ${nw('150 mA')} trong 36 phút. Pin của đồng hồ có dung lượng ${nw('300 mAh')}.`
  + p2([`Điện lượng chuyển qua dây sạc trong 36 phút là ${nw('324 C')}.`,
        `Điện lượng đó bằng ${nw('9,0 mAh')}.`,
        'Sau lần sạc này, pin được nạp thêm 30 % dung lượng.',
        'Muốn tính điện lượng qua dây sạc phải dùng cả số 5 V.']), 3)}
${tl('Phần III', `Pin dự phòng sạc cho điện thoại bằng dòng điện không đổi ${u('1{,}2\\ \\mathrm A')} trong 45 phút. Điện lượng nạp vào điện thoại bằng bao nhiêu mAh?`, lines(2) + p3())}
<h3><i>4</i>Dạng 4 · Tốc độ trôi từ I = Snve khi đổi tiết diện ★★</h3>${tag('8·2')}
${vd('Phần II', `<div class="fig-side" style="${fs(46)}"><div>Dây nối bình nước nóng có lõi đồng tiết diện ${u('2{,}5\\ \\mathrm{mm^2}')}, mang dòng điện không đổi 10 A. Nối tiếp thêm một đoạn lõi đồng tiết diện ${u('1{,}0\\ \\mathrm{mm^2}')} vào cùng mạch.</div>${H.dayD4()}</div>`
  + p2([`Tốc độ trôi của electron trong lõi ${u('2{,}5\\ \\mathrm{mm^2}')} khoảng ${nw('0,29 mm/s')}.`,
        `Cường độ dòng điện trong đoạn ${u('1{,}0\\ \\mathrm{mm^2}')} nhỏ hơn 10 A.`,
        `Tốc độ trôi trong đoạn ${u('1{,}0\\ \\mathrm{mm^2}')} gấp 2,5 lần trong lõi ${u('2{,}5\\ \\mathrm{mm^2}')}.`,
        `Mật độ dòng điện trong đoạn ${u('1{,}0\\ \\mathrm{mm^2}')} là ${nw('10 A/mm²')}.`]), 6)}
${tl('Phần I', `Dây đồng tiết diện ${u('4{,}0\\ \\mathrm{mm^2}')} mang dòng điện không đổi 16 A. Tốc độ trôi của electron trong dây là`
  + p1(['0,029 mm/s.', '0,29 mm/s.', '2,9 mm/s.', '1,2 mm/s.']), lines(2) + chon())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Tổng hợp: I, số electron, tốc độ trôi ★★★</h3>${tag('9·1')}
${vd('Phần III', `<div class="fig-side" style="${fs(40)}"><div>Dây đồng của bếp từ có tiết diện ${u('6{,}0\\ \\mathrm{mm^2}')}. Dòng điện không đổi: trong 1,5 phút có ${nw('2700 C')} qua tiết diện thẳng của dây. Tốc độ trôi của electron bằng bao nhiêu mm/s? <i>(Làm tròn đến hàng phần trăm.)</i></div>${H.dayD5()}</div>`, 4)}
${tl('Phần III', `Dòng điện không đổi; trong 2,0 phút có ${nw('3000 C')} qua tiết diện thẳng của dây đồng ${u('2{,}5\\ \\mathrm{mm^2}')}. Tốc độ trôi của electron bằng bao nhiêu mm/s? <i>(Làm tròn đến hàng phần trăm.)</i>`, lines(2) + p3())}
<h3><i>6</i>Bài tổng hợp: sạc xe điện</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1–5', `Bộ sạc xe đạp điện cấp dòng điện ${u('8{,}0\\ \\mathrm A')}, giữ không đổi trong 30 phút, qua dây đồng tiết diện ${u('1{,}6\\ \\mathrm{mm^2}')}.`
  + p2(['Dòng nạp là dòng một chiều nhưng không phải dòng không đổi.',
        `Điện lượng chuyển qua tiết diện dây trong 30 phút bằng ${nw('4000 mAh')}.`,
        `Số electron chuyển qua tiết diện dây trong 30 phút là ${u('9{,}0\\cdot10^{22}')}.`,
        `Tốc độ trôi của electron trong dây khoảng ${nw('3,7 mm/s')}.`]), lines(2))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: C &nbsp;|&nbsp; D2: 1,9 &nbsp;|&nbsp; D3: 900 &nbsp;|&nbsp; D4: B &nbsp;|&nbsp; D5: 0,74 &nbsp;|&nbsp; Tổng hợp: a) Sai · b) Đúng · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
