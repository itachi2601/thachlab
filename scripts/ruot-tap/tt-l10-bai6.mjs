// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL10 Bài 6 · Thực hành: đo tốc độ của vật chuyển động (lesson 51).
// Nội dung theo content/lesson-samples/l10-thuc-hanh-do-toc-do/theory.src.html (bản khớp SGK KNTT 17/12; số liệu = TOK của build_figs.py:
// TN1 0,835/0,838/0,837 s → 0,597 ± 0,002 m/s; TN2 0,024/0,023/0,024 s → 0,83 ± 0,02 m/s; sai số dụng cụ đồng hồ hiện số = nửa ĐCNN = 0,0005 s)
// + scripts/data/bai-tap-mau/51.json (4 dạng). Đề tự làm in sẵn sai số dụng cụ 0,0005 s (theo bài web; 51.json còn ghi 0,001 s).
// Không có PhET (bài dùng mô phỏng riêng của web) → QR trỏ hai video thí nghiệm dựng lại của bài.
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai6.mjs → out/ruot-tap-vl10-bai6-tomtat.pdf
import { hinhL10b6 as H } from './hinh-l10-bai6.mjs';

export const traTT = 'cổng quang 1·1 · phương án 1 2·1 · phương án 2 2·2 · sai số 3·1 · bẫy 3·2 · bài mẫu 3·3 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (x, d) => nw(m(`${x}\\ \\mathrm{${d}}`));            // số + đơn vị, không ngắt dòng
  const AB = nw(m('\\mathrm{A}\\leftrightarrow\\mathrm{B}'));
  const tbar = m('\\bar t'), Dt = m('\\Delta t'), vtb = m('v_{\\mathrm{tb}}');
  const dc = `sai số dụng cụ của đồng hồ ${u('0{,}0005', 's')}`;
  const CLIP = (n) => `https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-do-toc-do-0${n}-20261127.mp4`;
  const bang = (rows, tb) => `<table class="gon" style="text-align:center"><tr><th style="width:30mm">Lần</th><th>${m('t')} (s)</th><th>${m('|t-\\bar t|')} (s)</th></tr>
${rows.map(([t, d], i) => `<tr><td>${i + 1}</td><td>${t}</td><td>${d}</td></tr>`).join('')}
<tr><td><b>Trung bình</b></td><td><b>${tb[0]}</b></td><td><b>${tb[1]}</b></td></tr></table>`;
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (Câu 1–6), không in đáp án
  const ktn = ktnTu({
    1: { de: 'Cổng E nối ổ A, cổng F nối ổ B. Muốn biết viên bi đi từ E tới F hết bao lâu, vặn núm MODE về vị trí nào?', ops: ['MODE A', `MODE ${AB}`, 'MODE A + B', 'MODE B'] },
    2: { de: 'Về Thí nghiệm 1, phát biểu nào sau đây <b>sai</b>?', ops: ['Ba số đo lệch nhau ít hơn nhiều so với bấm đồng hồ bằng tay.', 'Nam châm điện giúp lần nào bi cũng lăn từ cùng một vị trí.', 'Dời cổng F ra xa cổng E hơn thì số chỉ của đồng hồ lớn hơn.', `Kết quả ${m('s/t')} là tốc độ của viên bi đúng lúc nó đi qua cổng F.`], doc: true },
    3: { de: 'Cần biết viên bi đang lăn nhanh bao nhiêu đúng lúc nó tới chân máng. Cách làm nào đúng?', ops: [`Hai cổng ở đỉnh và chân máng, MODE ${AB}, lấy chiều dài máng chia số chỉ.`, 'Một cổng ở chân máng, MODE của ổ nối cổng đó, lấy đường kính bi chia số chỉ.', 'Một cổng ở chân máng, MODE của ổ nối cổng đó, lấy chiều dài máng chia số chỉ.', 'Hai cổng ở đỉnh và chân máng, MODE A + B, lấy đường kính bi chia số chỉ.'], doc: true },
    4: { de: `Cổng quang đặt hơi cao nên tia sáng chỉ cắt phần trên của viên bi. So với tốc độ thật của bi, kết quả ${m('d/t')} sẽ`, ops: ['lớn hơn, vì thời gian chắn tia ngắn hơn thời gian bi đi hết đường kính.', 'nhỏ hơn, vì tia chỉ gặp một phần nhỏ của bi nên đồng hồ đếm chậm lại.', `không đổi, vì đường kính ${m('d')} vẫn là con số đã đo bằng thước kẹp.`, 'lúc lớn hơn lúc nhỏ hơn, nên chỉ cần đo nhiều lần rồi lấy trung bình.'], doc: true },
    5: { de: `Phép đo (I): ${u('t=0{,}800', 's')}, sai số ${u('0{,}004', 's')}. Phép đo (II): ${u('t=0{,}020', 's')}, sai số ${u('0{,}001', 's')}. Phép đo nào chính xác hơn?`, ops: [`(II), vì sai số ${u('0{,}001', 's')} nhỏ hơn sai số ${u('0{,}004', 's')}.`, 'Như nhau, vì hai phép đo dùng cùng một đồng hồ hiện số.', '(II), vì thời gian đo càng ngắn thì càng ít bị lệch.', '(I), vì sai số tỉ đối của (I) nhỏ hơn của (II).'], doc: true },
    6: { de: `Một phép đo tốc độ có ${u('\\bar v=0{,}800', 'm/s')}, ${nw(m('\\delta s=0{,}1\\,\\%'))} và ${nw(m('\\delta t=0{,}4\\,\\%'))}. Kết quả ghi vào báo cáo là`, ops: [u('v=0{,}800\\pm0{,}5', 'm/s'), u('v=0{,}800\\pm0{,}002', 'm/s'), u('v=0{,}800\\pm0{,}004', 'm/s'), u('v=0{,}800\\pm0{,}0004', 'm/s')], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, dụng cụ (cổng quang, đồng hồ hiện số, MODE) -->
<section class="page">
${head('BÀI 6 · THỰC HÀNH: ĐO TỐC ĐỘ CỦA VẬT CHUYỂN ĐỘNG', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Dùng đồng hồ hiện số và cổng quang điện, chọn đúng <b>MODE</b> cho từng phép đo</div>
<div style="margin:.3mm 0"><span class="ck"></span>Đo <b>tốc độ trung bình</b> và <b>tốc độ tức thời</b> của viên bi trên máng nghiêng</div>
<div style="margin:.3mm 0"><span class="ck"></span>Xử lí bảng số liệu, viết kết quả <b>có sai số</b> vào báo cáo thực hành</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Bi thép lăn qua đoạn ${u('0{,}500', 'm')} hết chưa đầy ${u('1', 's')}. Một người bấm đồng hồ cầm tay lúc bi vào đoạn đo và lúc bi ra; tay người bấm thường lệch cỡ ${nw('0,1 đến 0,2 s')} mỗi lần. Kết quả đo tin được tới đâu?</p>
<div class="opt"><span class="b">A</span><span>Tin được tới phần trăm giây, vì đồng hồ hiện tới 0,01 s</span></div>
<div class="opt"><span class="b">B</span><span>Tin được nếu bấm thật tập trung, quen tay thì hết lệch</span></div>
<div class="opt"><span class="b">C</span><span>Khó tin: lệch 0,2 s trên chưa đầy 1 s là sai số lớn</span></div>
<div class="opt"><span class="b">D</span><span>Không đo được: bi lăn nhanh dần nên không có tốc độ</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.mayBam()}</div>
<h3><i>3</i>Dụng cụ: cổng quang điện và đồng hồ hiện số</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Cổng quang điện:</b> một bên phát tia hồng ngoại, một bên thu. Vật chắn tia thì cổng báo cho đồng hồ, như một <b>công tắc không cần tay</b>.</li>
<li><b>Đồng hồ đo thời gian hiện số:</b> hai ổ cắm A, B cho hai cổng quang; thang đo có độ chia nhỏ nhất (ĐCNN) ${u('0{,}001', 's')} hoặc ${u('0{,}01', 's')}.</li>
<li>Nút <b>RESET</b> đưa số chỉ về ${m('0{,}000')} trước mỗi lần đo.</li>
</ul></div>${H.congQuang()}</div>
<table class="gon"><tr><th style="width:30mm">MODE</th><th>Đồng hồ đếm khoảng thời gian nào</th></tr>
<tr><td>${AB}</td><td>từ lúc vật chắn cổng A tới lúc vật chắn cổng B</td></tr>
<tr><td>A hoặc B</td><td>trong lúc vật đang chắn cổng nối với ổ đó</td></tr>
<tr><td>A + B</td><td>tổng thời gian vật chắn cổng A và chắn cổng B</td></tr>
<tr><td>T</td><td>từng chu kì dao động</td></tr></table>
<div class="tt-ly"><ul>
<li>Bấm tay trễ cỡ ${nw('0,1–0,2 s')}; cổng quang đo tới ${u('0{,}001', 's')}, không phụ thuộc tay người, nhưng chỉ đo được ở chỗ đặt cổng.</li>
</ul></div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: phương án 1 (tốc độ trung bình), phương án 2 (tốc độ tức thời) -->
<section class="page">
${head('HAI PHƯƠNG ÁN ĐO TỐC ĐỘ')}
<h3><i>1</i>Phương án 1: đo tốc độ trung bình bằng hai cổng</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div><ul style="margin-top:0">
<li><b>Dụng cụ:</b> máng nghiêng có thước chia mm · nam châm điện và công tắc · viên bi thép · hai cổng quang E, F · đồng hồ hiện số.</li>
<li><b>Lắp:</b> E cách F một đoạn ${m('s')} đọc trên thước của máng; E nối ổ A, F nối ổ B; MODE ${AB}.</li>
<li><b>Làm:</b> nam châm điện giữ bi ở đỉnh máng; bấm RESET, ngắt công tắc cho bi lăn; ghi số chỉ; lặp 3 lần.</li>
<li>Nam châm điện: lần nào bi cũng rời từ <b>cùng một chỗ</b>, tốc độ đầu bằng 0.</li>
</ul></div>${H.boTri()}</div>
<div class="fx"><div class="ten">Tốc độ trung bình trên đoạn EF</div>
<div class="fxl">${m('v_{\\mathrm{tb}}=\\dfrac{s}{t}')}</div>
<ul class="dn"><li><span class="ky">${m('s')}</span><span>khoảng cách hai cổng, đọc trên thước của máng (m)</span></li><li><span class="ky">${m('t')}</span><span>thời gian đi từ E tới F, MODE ${AB} (s)</span></li></ul></div>
<div class="tt-ly"><p><b>Thí nghiệm 1</b> (số liệu minh hoạ): ${u('s=0{,}500', 'm')}, thả bi 3 lần.</p></div>
${bang([['0,835', '0,002'], ['0,838', '0,001'], ['0,837', '0,000']], ['0,837', '0,001'])}
<div class="vd"><b>Kết quả:</b> ${m('v_{\\mathrm{tb}}=\\dfrac{0{,}500}{0{,}837}\\approx0{,}597\\ \\mathrm{m/s}')}. Ba số đo chỉ lệch nhau vài phần nghìn giây, nhỏ hơn nhiều độ lệch của tay bấm.</div>
${ktn([2])}
<h3><i>2</i>Phương án 2: đo tốc độ tức thời bằng một cổng</h3>${tag('2·2')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Từ lúc mép trước chạm tia tới lúc mép sau rời tia, bi đi được đúng <b>một đường kính</b> ${m('d')}, đo bằng <b>thước kẹp</b>.</li>
<li>${m('d')} chỉ cỡ ${nw('2 cm')} nên tốc độ chưa kịp đổi: coi ${m('d/t')} là <b>tốc độ tức thời tại cổng</b>.</li>
<li><b>Làm:</b> giữ cổng F, chuyển sang MODE B; chỉnh cho tia sáng đi <b>ngang tâm bi</b>; thả bi, lặp 3 lần.</li>
</ul></div>
<div class="fx"><div class="ten">Tốc độ tức thời tại cổng quang</div>
<div class="fxl">${m('v=\\dfrac{d}{t}')}</div>
<ul class="dn"><li><span class="ky">${m('d')}</span><span>đường kính viên bi, đo bằng thước kẹp (m)</span></li><li><span class="ky">${m('t')}</span><span>thời gian bi chắn tia, MODE A hoặc B (s)</span></li></ul></div>
<div class="tt-ly"><p><b>Thí nghiệm 2</b> (số liệu minh hoạ): ${u('d=20{,}0', 'mm')}, cổng F, MODE B.</p></div>
${bang([['0,024', '0,000'], ['0,023', '0,001'], ['0,024', '0,000']], ['0,024', '0,000'])}
<div class="vd"><b>Kết quả:</b> ${m('v_F=\\dfrac{0{,}0200}{0{,}024}\\approx0{,}83\\ \\mathrm{m/s}')}, lớn hơn ${u('v_{\\mathrm{tb}}=0{,}597', 'm/s')} trên EF vì bi lăn nhanh dần. Muốn biết tốc độ ở điểm khác thì dời cổng tới đó.</div>
<table class="gon"><tr><th style="width:34mm"></th><th>Tốc độ trung bình</th><th>Tốc độ tức thời</th></tr>
<tr><td>Cổng · MODE</td><td>hai cổng · ${AB}</td><td>một cổng · A hoặc B</td></tr>
<tr><td>Phép chia</td><td>${m('s/t')} (cả đoạn EF)</td><td>${m('d/t')} (tại cổng)</td></tr></table>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: sai số, ba cái bẫy, bài toán mẫu -->
<section class="page">
${head('TỪ BẢNG SỐ TỚI BÁO CÁO · BA CÁI BẪY')}
<h3><i>1</i>Cách tính sai số và viết kết quả</h3>${tag('3·1')}
<div class="tt-ly"><ul style="margin:0 0 .4mm"><li><b>Sai số dụng cụ</b> = nửa ĐCNN: đồng hồ ${u('0{,}001', 's')} có ${u('\\Delta t_{\\mathrm{dc}}=0{,}0005', 's')}; thước mm có ${u('0{,}5', 'mm')}; thước kẹp ${u('0{,}1', 'mm')} có ${u('0{,}05', 'mm')}.</li></ul></div><div class="tt-ly"><ul style="margin:0 0 .4mm"><li>Đại lượng đo một lần (${m('s')}, ${m('d')}): sai số tuyệt đối bằng sai số dụng cụ.</li></ul></div>
<div class="fx"><div class="ten">Sai số của phép đo tốc độ</div>
<div class="fxl">${m('\\begin{aligned}\\Delta t&=\\overline{\\Delta t}+\\Delta t_{\\mathrm{dc}}\\\\ \\delta v&=\\delta s+\\delta t=\\dfrac{\\Delta s}{s}+\\dfrac{\\Delta t}{\\bar t}\\\\ v&=\\bar v\\pm\\Delta v,\\quad \\Delta v=\\bar v\\cdot\\delta v\\end{aligned}')}</div>
<ul class="dn"><li><span class="ky">${m('\\overline{\\Delta t}')}</span><span>trung bình các độ lệch ${m('|t_i-\\bar t|')} (s)</span></li><li><span class="ky">${m('\\delta')}</span><span>sai số tỉ đối, đổi ra phần trăm; chia thì <b>cộng phần trăm</b></span></li><li><span class="ky">${m('\\Delta v')}</span><span>giữ một chữ số khác 0; ${m('\\bar v')} viết tới cùng hàng</span></li></ul></div>
<div class="vd"><b>Thí nghiệm 1:</b> ${nw(m('\\Delta t=0{,}001+0{,}0005=0{,}0015\\ \\mathrm s'))}; ${nw(m('\\delta t=\\dfrac{0{,}0015}{0{,}837}\\approx0{,}18\\,\\%'))}; ${nw(m('\\delta s=\\dfrac{0{,}0005}{0{,}500}=0{,}10\\,\\%'))}; ${nw(m('\\delta v=0{,}28\\,\\%'))}; ${nw(m('\\Delta v\\approx0{,}002\\ \\mathrm{m/s}'))}.<br>Kết quả: ${u('v_{\\mathrm{tb}}=0{,}597\\pm0{,}002', 'm/s')}.</div>
<div class="vd"><b>Thí nghiệm 2:</b> ${nw(m('\\Delta t=0{,}000+0{,}0005=0{,}0005\\ \\mathrm s'))}; ${nw(m('\\delta t\\approx2{,}08\\,\\%'))}; ${nw(m('\\delta d=\\dfrac{0{,}05}{20{,}0}=0{,}25\\,\\%'))}; ${nw(m('\\delta v\\approx2{,}3\\,\\%'))}.<br>Kết quả: ${u('v_F=0{,}83\\pm0{,}02', 'm/s')}. Thời gian chắn tia rất ngắn nên tốc độ tức thời kém chính xác hơn.</div>
<h3><i>2</i>Ba cái bẫy hay sập</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“${m('s/t')} và ${m('d/t')} như nhau.”</b> ${m('s/t')} là tốc độ trung bình trên cả đoạn EF; ${m('d/t')} là tốc độ tức thời tại một cổng. Bi lăn nhanh dần nên hai số khác nhau thật.</span></div>
<div class="trap"><span><b>“Tia sáng qua chỗ nào của bi cũng được.”</b> Tia lệch tâm cắt bi theo một dây cung ngắn hơn ${m('d')}: ${m('t')} nhỏ đi, ${m('d/t')} lớn hơn tốc độ thật, lần nào cũng lệch về một phía nên lấy trung bình không sửa được.</span></div>
<div class="trap"><span><b>“Sai số tuyệt đối nhỏ hơn là đo tốt hơn.”</b> Phải so sai số với chính giá trị đo (sai số tỉ đối): Thí nghiệm 2 có ${Dt} nhỏ hơn nhưng ${m('\\delta t')} lớn hơn hơn mười lần.</span></div></div>
${ktn([4, 5])}
<h3><i>3</i>Bài toán mẫu: viết kết quả đo tốc độ trung bình</h3>${tag('3·3')}
<div class="tt-ly">
<p style="margin-top:0">Hai cổng quang cách nhau ${u('0{,}600', 'm')} trên máng có thước chia mm. MODE ${AB}, ba lần thả bi đồng hồ (ĐCNN ${u('0{,}001', 's')}) hiện ${u('0{,}776', 's')}; ${u('0{,}780', 's')}; ${u('0{,}778', 's')}. Viết kết quả đo tốc độ trung bình kèm sai số.</p></div>
<div class="tt-ly"><ul style="margin:0 0 .4mm"><li>${nw(m('\\bar t=\\dfrac{0{,}776+0{,}780+0{,}778}{3}=0{,}778\\ \\mathrm s'))}; độ lệch ${nw(m('0{,}002;\\ 0{,}002;\\ 0{,}000'))}, trung bình ${nw(m('\\approx0{,}001\\ \\mathrm s'))}.</li></ul></div><div class="tt-ly"><ul style="margin:0 0 .4mm"><li>${nw(m('\\Delta t=0{,}001+0{,}0005=0{,}0015\\ \\mathrm s'))}; ${nw(m('\\bar v=\\dfrac{0{,}600}{0{,}778}\\approx0{,}771\\ \\mathrm{m/s}'))}.</li></ul></div><div class="tt-ly"><ul style="margin:0 0 .4mm"><li>${nw(m('\\delta s=\\dfrac{0{,}0005}{0{,}600}\\approx0{,}08\\,\\%'))}; ${nw(m('\\delta t=\\dfrac{0{,}0015}{0{,}778}\\approx0{,}19\\,\\%'))}; ${nw(m('\\delta v=0{,}27\\,\\%'))}.</li></ul></div><div class="tt-ly"><ul style="margin:0 0 .4mm"><li>${nw(m('\\Delta v=0{,}771\\cdot0{,}0027\\approx0{,}002\\ \\mathrm{m/s}'))}. Kết quả: ${u('v_{\\mathrm{tb}}=0{,}771\\pm0{,}002', 'm/s')}.</li></ul></div>
${ktn([6])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot(`<b>1.</b> Cổng quang điện làm việc gì? MODE ${AB} và MODE B đếm khoảng thời gian nào?`, 4)}
${cot('<b>2.</b> Đo tốc độ trung bình của viên bi: cần đo gì, bằng dụng cụ nào?', 3)}
${cot('<b>3.</b> Đo tốc độ tức thời: cần đo gì, bằng dụng cụ nào? Tia sáng phải ở đâu?', 4)}
${cot(`<b>4.</b> Tính ${Dt}, ${m('\\delta v')} thế nào? Viết kết quả ra sao?`, 5)}
${cot('<b>5.</b> Vì sao thả bi bằng nam châm điện? Vì sao tia sáng phải qua tâm bi?', 4)}
${cot('<b>6.</b> Vì sao phép đo tốc độ tức thời kém chính xác hơn phép đo tốc độ trung bình?', 4)}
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
    ['★', `Hai cổng quang cách nhau ${u('0{,}400', 'm')}, MODE ${AB} hiện ${u('0{,}500', 's')}. Tốc độ trung bình của bi bằng bao nhiêu?`, 2],
    ['★★', `Bi đường kính ${u('20{,}0', 'mm')} chắn tia ở cổng E trong ${u('0{,}058', 's')}, ở cổng F trong ${u('0{,}024', 's')}; ${dc}. Tính ${m('v_E')}, ${m('v_F')} và ${m('\\delta t')} ở mỗi cổng. Đo tốc độ tức thời ở cổng nào chính xác hơn?`, 4],
    ['★★★', `Cùng máng đó, ${u('v_{\\mathrm{tb}}=0{,}597\\pm0{,}002', 'm/s')} trên EF và ${u('v_F=0{,}83\\pm0{,}02', 'm/s')}. Trung bình cộng của ${m('v_E')} (câu ★★) và ${m('v_F')} có khớp với ${vtb} trong phạm vi sai số ${u('0{,}02', 'm/s')} không?`, 4],
  ])}
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    [CLIP(1), 'Ba lần thả bi qua hai cổng E, F', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    [CLIP(2), 'Tia sáng ở đâu trên viên bi?', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Chọn MODE và tính tốc độ từ số hiển thị ★</h3>${tag('7·1')}
${vd('Phần I', `Viên bi lăn trên máng nghiêng qua hai cổng quang E, F nối đồng hồ hiện số. ${u('EF=0{,}400', 'm')}; đường kính bi ${u('d=20{,}0', 'mm')}; tia của cổng F qua tâm bi. Lần 1, MODE ${AB} hiện ${u('0{,}712', 's')}; lần 2, MODE B (cổng F) hiện ${u('0{,}022', 's')}. Tốc độ trung bình trên EF và tốc độ tức thời tại F lần lượt xấp xỉ`
  + p1([`${u('0{,}562', 'm/s')} và ${u('0{,}909', 'm/s')}.`, `${u('0{,}562', 'm/s')} và ${u('18{,}2', 'm/s')}.`, `${u('0{,}028', 'm/s')} và ${u('0{,}909', 'm/s')}.`, `${u('0{,}909', 'm/s')} và ${u('0{,}562', 'm/s')}.`], true), 0)}
${tl('Phần I', `Hai cổng E, F cách nhau ${u('0{,}500', 'm')}; đường kính bi ${u('d=16{,}0', 'mm')}, tia qua tâm. MODE ${AB} hiện ${u('0{,}640', 's')}; MODE B (cổng F) hiện ${u('0{,}018', 's')}. Tốc độ tức thời của bi tại F xấp xỉ`
  + p1([u('0{,}781', 'm/s'), u('0{,}889', 'm/s'), u('27{,}8', 'm/s'), u('0{,}025', 'm/s')]), chon())}
<h3><i>2</i>Dạng 2 · Bảng số liệu tốc độ trung bình, kết quả có sai số ★★</h3>${tag('7·2')}
${vd('Phần II', `Đo tốc độ trung bình của bi trên đoạn EF. Thước máng chia ${u('1', 'mm')}, ${u('s=0{,}650', 'm')}. Đồng hồ hiện số ĐCNN ${u('0{,}001', 's')}, ${dc}; MODE ${AB}, ba lần thả bi hiện ${u('0{,}899', 's')}; ${u('0{,}903', 's')}; ${u('0{,}904', 's')}.`
  + p2([`Thời gian trung bình ${u('\\bar t=0{,}902', 's')}.`,
        `Sai số tuyệt đối ${u('\\Delta t=0{,}002', 's')}.`,
        `Tốc độ trung bình ${u('\\bar v\\approx0{,}721', 'm/s')}.`,
        `Kết quả ghi vào báo cáo: ${u('v=0{,}721\\pm0{,}003', 'm/s')}.`]), 3)}
${tl('Phần III', `Thước máng chia ${u('1', 'mm')}, ${u('s=0{,}800', 'm')}; đồng hồ hiện số ĐCNN ${u('0{,}001', 's')}, ${dc}; MODE ${AB}, ba lần đo ${u('1{,}052', 's')}; ${u('1{,}056', 's')}; ${u('1{,}057', 's')}. Sai số tỉ đối ${m('\\delta v')} của tốc độ trung bình bằng bao nhiêu phần trăm? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(4) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Tốc độ tức thời: vì sao sai số lớn ★★</h3>${tag('8·1')}
${vd('Phần III', `Đo tốc độ tức thời của bi tại cổng F. Thước kẹp ĐCNN ${u('0{,}1', 'mm')} cho ${u('d=16{,}0', 'mm')}. Đồng hồ hiện số MODE B, ${dc}; cả ba lần thả đều hiện ${u('t=0{,}020', 's')}; tia qua tâm bi. Sai số tỉ đối ${m('\\delta v')} bằng bao nhiêu phần trăm? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, 4)}
${tl('Phần I', `Thước kẹp ĐCNN ${u('0{,}1', 'mm')} cho ${u('d=20{,}0', 'mm')}. Đồng hồ MODE B, ${dc}; cả ba lần đều hiện ${u('0{,}025', 's')}; tia qua tâm bi. Kết quả đo tốc độ tức thời của bi là`
  + p1([u('v=0{,}80\\pm0{,}02', 'm/s'), u('v=0{,}80\\pm0{,}002', 'm/s'), u('v=0{,}80\\pm0{,}0005', 'm/s'), u('v=0{,}80\\pm2', 'm/s')]), chon())}
<h3><i>4</i>Dạng 4 · Tia sáng lệch tâm bi ★★★</h3>${tag('8·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Bi đường kính ${u('d=20{,}0', 'mm')} qua cổng F lắp thấp: tia cắt bi theo dây cung cách tâm ${u('h=8{,}0', 'mm')}. MODE B hiện ${u('t=0{,}015', 's')}. Một nhóm vẫn tính tốc độ bằng ${m('d/t')}.</div>${H.tiaLech('')}</div>`
  + p2([`Trong lúc chắn tia, bi đi được ${u('12{,}0', 'mm')}.`,
        `Tốc độ đúng của bi tại F bằng ${u('0{,}80', 'm/s')}.`,
        `Kết quả ${m('d/t')} của nhóm lớn hơn tốc độ đúng khoảng ${nw('25 %')}.`,
        'Thả bi nhiều lần rồi lấy trung bình thì hết độ lệch này.']), 3)}
${tl('Phần III', `Bi đường kính ${u('26{,}0', 'mm')}; tia cắt bi theo dây cung cách tâm ${u('5{,}0', 'mm')}; MODE B hiện ${u('0{,}030', 's')}; nhóm vẫn tính ${m('d/t')}. Kết quả ${m('d/t')} lớn hơn tốc độ đúng bao nhiêu phần trăm? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(4) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Bài tổng hợp: tốc độ trung bình và tốc độ tức thời</h3>${tag('9·1')}
${tl('Phần II · gộp dạng 1–4', `<div class="fig-side" style="grid-template-columns:1fr 46mm"><div>Hai cổng quang E, F cách nhau ${u('0{,}600', 'm')} (thước máng chia mm). Bi đường kính ${u('18{,}0', 'mm')} (thước kẹp ĐCNN ${u('0{,}1', 'mm')}), tia qua tâm bi; ${dc}. MODE ${AB}, ba lần đo: ${u('0{,}746', 's')}; ${u('0{,}750', 's')}; ${u('0{,}748', 's')}. Sau đó MODE B (cổng F), ba lần đều hiện ${u('0{,}020', 's')}.</div>${H.boTri('')}</div>`
  + p2([`Tốc độ trung bình của bi trên đoạn EF xấp xỉ ${u('0{,}802', 'm/s')}.`,
        `Số chỉ ${u('0{,}020', 's')} ở MODE B là thời gian bi đi từ E tới F.`,
        `Tốc độ tức thời của bi tại F bằng ${u('0{,}90', 'm/s')}.`,
        'Phép đo tốc độ tức thời có sai số tỉ đối nhỏ hơn phép đo tốc độ trung bình.']), lines(6))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: B &nbsp;|&nbsp; D2: 0,3 &nbsp;|&nbsp; D3: A &nbsp;|&nbsp; D4: 8,3 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
