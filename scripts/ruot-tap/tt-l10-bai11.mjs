// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs, tt-l10-bai6.mjs) cho VL10 Bài 11 · Thực hành: đo gia tốc rơi tự do (lesson 56).
// Nội dung theo content/lesson-samples/l10-thuc-hanh-do-g/theory.src.html (bản khớp SGK KNTT 17/12; số liệu = build_figs.py: TN1 s = 0,500 m,
// t = 0,319/0,322/0,321/0,323/0,320 s → g = 9,70 ± 0,11 m/s²; TN2 năm độ cao → k ≈ 4,86, g ≈ 9,72; sai số dụng cụ = nửa độ chia: Δs = 0,0005 m, Δt_dc = 0,0005 s).
// Web không có bài tập mẫu cho bài này (không có scripts/data/bai-tap-mau/56.json) → 4 dạng xử lí số liệu theo bản cũ l10-bai11.mjs (một lần đo + sai gốc;
// bảng số liệu + sai số; đồ thị s–t²; sai số hệ thống + khoảng ḡ ± Δg), đề theo cấu trúc đề Bộ.
// Bài không có PhET (mô phỏng riêng của web) → QR trỏ ba video thí nghiệm dựng lại của bài.
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai11.mjs → out/ruot-tap-vl10-bai11-tomtat.pdf
import { hinhL10b11 as H } from './hinh-l10-bai11.mjs';

export const traTT = 'nguyên lí 1·1 · phương án đo 1·2 · sai số của t 2·1 · sai số của g 2·2 · đồ thị s–t² 2·3 · bẫy 3·1 · bài toán mẫu 3·2 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  // Ví dụ: dòng lấp đáy trang tối đa +1 so với bài giải mẫu (câu Phần I k = 0: không thêm)
  const vd = (phan, de, k) => T.vd(phan, de, k).replace('class="mau gian"', `class="mau gian" data-gian="${k ? 1 : 0}"`);
  const nw = (s) => `<span class="nw">${s}</span>`;
  const sm = (fig, w = 36) => fig.replace('<figure class="fig"', `<figure class="fig" style="width:${w}mm;justify-self:end"`);
  const u = (s) => nw(m(s));
  const S = (x) => u(`${x}\\ \\mathrm m`), Ts = (x) => u(`${x}\\ \\mathrm s`), G = (x) => u(`${x}\\ \\mathrm{m/s^2}`);
  const li = (...xs) => xs.map((x) => `<div class="tt-ly"><ul style="margin:0 0 .4mm"><li>${x}</li></ul></div>`).join('');   // mỗi ý một khối, tách được
  const g = m('g'), s_ = m('s'), t_ = m('t'), tb = m('\\bar t'), gb = m('\\bar g'), dl = m('\\delta'), dg = m('\\Delta g'), dt = m('\\Delta t');
  const dc = `sai số dụng cụ lấy bằng nửa độ chia: ${u('\\Delta s=0{,}0005\\ \\mathrm m')}, ${u('\\Delta t_{\\mathrm{dc}}=0{,}0005\\ \\mathrm s')}`;
  const CLIP = (n) => `https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-do-g-0${n}-20261127.mp4`;
  const bangT = (rows, tbr) => `<table class="gon" style="text-align:center"><tr><th style="width:22mm;text-align:left">Lần</th>${rows.map((_, i) => `<th>${i + 1}</th>`).join('')}<th>Trung bình</th></tr>
<tr><td style="text-align:left">${t_} (s)</td>${rows.map(([a]) => `<td>${a}</td>`).join('')}<td><b>${tbr[0]}</b></td></tr>
<tr><td style="text-align:left">${m('\\Delta t_i')} (s)</td>${rows.map(([, d]) => `<td>${d}</td>`).join('')}<td><b>${tbr[1]}</b></td></tr></table>`;
  const bangS = (t2s, ss, h0 = `${m('t^2')} (s²)`) => `<table class="gon" style="text-align:center"><tr><th style="width:24mm;text-align:left">Điểm</th>${t2s.map((_, i) => `<th>${i + 1}</th>`).join('')}</tr>`
    + `<tr><td style="text-align:left">${h0}</td>${t2s.map((x) => `<td>${x}</td>`).join('')}</tr><tr><td style="text-align:left">${s_} (m)</td>${ss.map((x) => `<td>${x}</td>`).join('')}</tr></table>`;
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (Câu 1–6), cân độ dài phương án, không in đáp án
  const ktn = ktnTu({
    1: { de: `Thả bi từ ${u('s=0{,}300\\ \\mathrm m')}; đồng hồ ghi ${u('t=0{,}247\\ \\mathrm s')} (một lần đo riêng). Gia tốc rơi tự do tính được là`, ops: [G('2{,}43'), G('4{,}92'), G('0{,}0366'), G('9{,}83')] },
    2: { de: `Trong phép đo ở mục Sai số của ${g}: ${u('\\Delta s/s=0{,}1\\,\\%')} còn ${u('2\\Delta t/\\bar t\\approx1{,}1\\,\\%')}. Câu nào đúng?`, ops: ['Sai số chủ yếu do thời gian; nên thả cao hơn và đo nhiều lần hơn.', `Sai số chủ yếu do độ cao; nên dùng thước chia tới ${u('0{,}1\\ \\mathrm{mm}')}.`, 'Hai phần như nhau vì cùng có mặt trong công thức tính g.', 'Không còn sai số nào vì đã lấy trung bình của 5 lần đo.'], doc: true },
    3: { de: `Bi thật sự rơi ${S('0{,}500')} trong ${u('t=0{,}319\\ \\mathrm s')} (đo đúng). Nhóm đo ${s_} từ mặt nam châm nên ghi ${S('0{,}510')}. Gia tốc nhóm tính ra`, ops: [`nhỏ hơn ${G('9{,}83')}, vì ${s_} ghi dài hơn thì bi rơi chậm hơn.`, `vẫn bằng ${G('9{,}83')}, vì ${g} chỉ phụ thuộc thời gian rơi.`, `lớn hơn, khoảng ${G('10{,}02')}, lệch cỡ ${u('+2\\,\\%')} so với đúng.`, 'lớn hơn, nhưng đo nhiều lần rồi lấy trung bình sẽ bù lại.'], doc: true },
    4: { de: `Nam châm còn từ dư nên bi luôn rời muộn khoảng ${Ts('0{,}002')} sau lúc đồng hồ bắt đầu đếm, ở mọi lần thả. Nhóm đo 100 lần rồi lấy trung bình. Điều nào đúng?`, ops: [`Sai số ngẫu nhiên giảm, nhưng ${tb} vẫn lớn hơn thật nên ${g} vẫn nhỏ hơn thật.`, 'Cả sai số ngẫu nhiên lẫn sai số hệ thống đều giảm dần về 0.', `Độ trễ ${Ts('0{,}002')} mất đi vì lần nhanh, lần chậm bù trừ nhau.`, `${g} tính ra lớn hơn thật vì thời gian ${t_} đọc được lớn hơn.`], doc: true },
    5: { de: `Ba nhóm báo cáo (đơn vị ${m('\\mathrm{m/s^2}')}): nhóm 1: ${u('9{,}68\\pm0{,}13')}; nhóm 2: ${u('9{,}50\\pm0{,}05')}; nhóm 3: ${u('10{,}20\\pm0{,}30')}. Kết quả của nhóm nào phù hợp với ${u('9{,}8')}?`, ops: ['Nhóm 2, vì sai số của nhóm này nhỏ nhất.', `Nhóm 1, vì khoảng từ ${u('9{,}55')} đến ${u('9{,}81')} chứa ${u('9{,}8')}.`, 'Nhóm 3, vì khoảng của nhóm này rộng nhất.', 'Không nhóm nào, vì không nhóm nào đo đúng 9,8.'], doc: true },
    6: { de: `Nhóm tăng độ cao thả từ ${S('0{,}200')} lên ${S('0{,}800')} (bỏ qua sai số hệ thống), giữ nguyên ${dt}. Thời gian rơi ${t_} và tỉ số ${u('2\\Delta t/\\bar t')} thay đổi thế nào?`, ops: [`${t_} gấp 4; tỉ số giảm 4 lần.`, `${t_} gấp 2; tỉ số không đổi.`, `${t_} gấp 4; tỉ số không đổi.`, `${t_} gấp 2; tỉ số giảm một nửa.`] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, nguyên lí đo, phương án đo -->
<section class="page">
${head('BÀI 11 · THỰC HÀNH: ĐO GIA TỐC RƠI TỰ DO', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu phương án đo ${g}: dụng cụ, cách lắp và thứ tự thao tác</div>
<div style="margin:.3mm 0"><span class="ck"></span>Xử lí bảng số liệu, viết kết quả ${u('g=\\bar g\\pm\\Delta g')}; đọc đồ thị ${s_} theo ${m('t^2')}</div>
<div style="margin:.3mm 0"><span class="ck"></span>Phân biệt <b>sai số ngẫu nhiên</b> và <b>sai số hệ thống</b>, biết cách xử lí mỗi loại</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Hai người cùng thả một viên bi thép từ độ cao ${S('0{,}500')}. Người thứ nhất bấm đồng hồ bằng tay: mỗi lần một số khác, quanh ${Ts('0{,}5')}. Đồng hồ hiện số nối cổng quang (cảm biến ghi thời điểm vật chắn tia sáng) lần nào cũng gần ${Ts('0{,}32')}. Vì sao phòng thí nghiệm dùng cổng quang?</p>
<div class="opt"><span class="b">A</span><span>Cổng quang làm bi rơi nhanh hơn nên số đo nhỏ hơn</span></div>
<div class="opt"><span class="b">B</span><span>Tay bấm trễ cỡ 0,1 s, đáng kể so với lần rơi 0,3 s</span></div>
<div class="opt"><span class="b">C</span><span>Đồng hồ hiện số hiện nhiều chữ số nên hết sai số</span></div>
<div class="opt"><span class="b">D</span><span>Bấm tay đúng hơn, cổng quang bị ánh sáng làm lệch</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.tayCong()}</div>
<h3><i>3</i>Nguyên lí đo</h3>${tag('1·1')}
${li(`Bi thả từ nghỉ, bỏ qua sức cản: rơi tự do với ${u('v_0=0')}, ${u('a=g')} (Bài 10).`,
    `Đo hai đại lượng: quãng đường rơi ${s_} và thời gian rơi ${t_}, rồi tính ${g}.`)}
<div class="fx"><div class="ten">Nguyên lí đo ${g}</div>
<div class="fxl">${m('s=\\dfrac12 gt^2\\quad\\Rightarrow\\quad g=\\dfrac{2s}{t^2}')}</div>
<ul class="dn"><li><span class="ky">${s_}</span><span>quãng đường rơi (m)</span></li><li><span class="ky">${t_}</span><span>thời gian rơi (s)</span></li><li><span class="ky">${g}</span><span>gia tốc rơi tự do (m/s²)</span></li></ul></div>
${ktn([1])}
<h3><i>4</i>Phương án đo: dụng cụ và thao tác</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div><ul style="margin-top:0">
<li>Giá đỡ <b>thẳng đứng</b> (kiểm bằng dây dọi); nam châm điện giữ viên bi thép.</li>
<li>Ngắt công tắc: bi rời nam châm, đồng hồ <b>bắt đầu đếm</b> (nam châm cắm ổ A, cổng quang ổ B, MODE A ↔ B).</li>
<li>Mép dưới bi che tia sáng của cổng quang: đồng hồ <b>dừng</b>, cho ${t_}.</li>
</ul></div>${H.boTri('Bố trí thí nghiệm.')}</div>
${li(`${s_} đo bằng thước, <b>từ mép dưới bi</b> (lúc còn ở nam châm) <b>tới tia sáng</b>.`)}
<table class="gon"><tr><th style="width:26mm">Đại lượng</th><th>Dụng cụ</th><th style="width:44mm">Sai số dụng cụ (nửa độ chia)</th></tr>
<tr><td>${s_}: độ cao</td><td>thước, độ chia ${u('1\\ \\mathrm{mm}')}</td><td>${u('\\Delta s=0{,}0005\\ \\mathrm m')}</td></tr>
<tr><td>${t_}: thời gian</td><td>đồng hồ hiện số + cổng quang, độ chia ${Ts('0{,}001')}</td><td>${u('\\Delta t_{\\mathrm{dc}}=0{,}0005\\ \\mathrm s')}</td></tr></table>
${foot(1)}</section>

<!-- TRANG 2: trung bình và sai số của t, sai số của g, đồ thị s–t² -->
<section class="page">
${head('XỬ LÍ SỐ LIỆU · SAI SỐ')}
<h3><i>1</i>Trung bình và sai số của ${t_}</h3>${tag('2·1')}
${li(`<b>Thí nghiệm 1</b> (số liệu minh hoạ): đặt ${u('s=0{,}500\\ \\mathrm m')}, thả bi 5 lần, ghi ${t_} mỗi lần. Năm số hơi khác nhau, cách nhau vài phần nghìn giây.`)}
${bangT([['0,319', '0,002'], ['0,322', '0,001'], ['0,321', '0,000'], ['0,323', '0,002'], ['0,320', '0,001']], ['0,321', '0,0012'])}
<div class="fx"><div class="ten">Trung bình và sai số của ${t_}</div>
<div class="fxl">${m('\\begin{aligned}\\bar t&=\\dfrac{t_1+t_2+\\dots+t_n}{n}\\\\ \\Delta t&=\\overline{\\Delta t}+\\Delta t_{\\mathrm{dc}}\\end{aligned}')}</div>
<ul class="dn"><li><span class="ky">${m('\\overline{\\Delta t}')}</span><span>trung bình các độ lệch ${m('\\Delta t_i=|t_i-\\bar t|')} (s)</span></li></ul></div>
<div class="vd"><b>Thay số:</b> ${u('\\bar t=0{,}321\\ \\mathrm s')}; ${u('\\overline{\\Delta t}=0{,}0012\\ \\mathrm s')}; ${u('\\Delta t=0{,}0012+0{,}0005=0{,}0017\\ \\mathrm s')}.</div>
${li('Một lần đo chưa đủ tin: đo nhiều lần, lấy trung bình rồi tính sai số.',
    `Video thí nghiệm của bài (mục Video thí nghiệm) lấy sai số dụng cụ bằng cả độ chia ${Ts('0{,}001')} nên ra ${u('\\Delta t=0{,}0022\\ \\mathrm s')}, ${u('g=9{,}70\\pm0{,}15\\ \\mathrm{m/s^2}')}; SGK lấy nửa độ chia.`)}
<h3><i>2</i>Sai số của ${g}</h3>${tag('2·2')}
${li(`Sai số tỉ đối của ${m('x')} là ${m('\\Delta x/x')}. Tích, thương thì <b>cộng sai số tỉ đối</b>; ${u('t^2=t\\cdot t')} nên phần của ${t_} tính <b>hai lần</b>.`)}
<div class="fx"><div class="ten">Sai số của ${g}</div>
<div class="fxl">${m('\\begin{aligned}\\bar g&=\\dfrac{2s}{\\bar t^2}\\\\ \\delta&=\\dfrac{\\Delta g}{\\bar g}=\\dfrac{\\Delta s}{s}+2\\dfrac{\\Delta t}{\\bar t}\\\\ \\Delta g&=\\delta\\cdot\\bar g,\\qquad g=\\bar g\\pm\\Delta g\\end{aligned}')}</div>
<ul class="dn"><li><span class="ky">${dl}</span><span>sai số tỉ đối của ${g}</span></li><li><span class="ky">${gb}, ${dg}</span><span>giá trị trung bình và sai số tuyệt đối của ${g} (m/s²)</span></li></ul></div>
<div class="vd"><b>Thay số</b> (${u('s=0{,}500\\ \\mathrm m')}): ${u('\\bar g=\\dfrac{2\\cdot0{,}500}{0{,}321^2}\\approx9{,}70\\ \\mathrm{m/s^2}')}; ${u('\\delta=\\dfrac{0{,}0005}{0{,}500}+\\dfrac{2\\cdot0{,}0017}{0{,}321}\\approx0{,}0116')}; ${u('\\Delta g\\approx9{,}70\\cdot0{,}0116\\approx0{,}11\\ \\mathrm{m/s^2}')}.<br>Kết quả: ${u('g=9{,}70\\pm0{,}11\\ \\mathrm{m/s^2}')}.</div>
${ktn([2])}
<h3><i>3</i>Phương án thứ hai: đồ thị ${s_} theo ${m('t^2')}</h3>${tag('2·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div><ul style="margin-top:0">
<li>Từ ${u('s=\\dfrac g2 t^2')}: ${s_} theo ${m('t^2')} là <b>đường thẳng qua gốc</b>, độ dốc ${u('k=\\dfrac g2')}, nên ${u('g=2k')}.</li>
<li>Lợi: đường thẳng dùng cả năm điểm, điểm lệch thấy ngay.</li>
</ul></div>${H.duongS()}</div>
${li(`<b>Thí nghiệm 2</b> (số liệu minh hoạ): dời cổng quang để ${u('s=0{,}200;\\ 0{,}300;\\ \\dots;\\ 0{,}600\\ \\mathrm m')}; mỗi độ cao thả 5 lần, lấy ${tb}.`)}
${bangS(['0,0416', '0,0620', '0,0829', '0,1030', '0,1239'], ['0,200', '0,300', '0,400', '0,500', '0,600'], `${m('\\bar t^2')} (s²)`)}
<div class="vd"><b>Độ dốc</b> từ hai điểm xa nhau nằm sát đường: ${u('k=\\dfrac{0{,}600-0{,}200}{0{,}1239-0{,}0416}\\approx4{,}86\\ \\mathrm{m/s^2}')}, suy ra ${u('g=2k\\approx9{,}72\\ \\mathrm{m/s^2}')}.</div>
${li(`Không có cổng quang: quay video chậm ${nw('240 khung/s')} rồi đếm khung. Lệch một khung là ${u('\\dfrac1{240}\\approx0{,}0042\\ \\mathrm s')}, lớn hơn nhiều sai số dụng cụ của đồng hồ hiện số.`)}
${foot(2)}</section>

<!-- TRANG 3: ba cái bẫy, bài toán mẫu -->
<section class="page">
${head('BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy của bài này</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Đo ${s_} từ mặt nam châm.”</b> ${s_} là đoạn bi thật sự rơi: từ mép dưới bi tới tia sáng. Đo từ mặt nam châm thì dài hơn một đường kính bi (cỡ ${u('1\\ \\mathrm{cm}')}).</span></div>
<div class="trap"><span><b>“Lấy trung bình là hết sai số.”</b> Sai số <b>ngẫu nhiên</b> lệch lên xuống thất thường: lấy trung bình thì giảm. Sai số <b>hệ thống</b> lệch cùng một phía mọi lần (từ dư làm bi rời muộn, đo ${s_} sai gốc): lấy trung bình không giảm, phải tìm nguyên nhân.</span></div>
<div class="trap"><span><b>“Khác 9,8 là thí nghiệm hỏng.”</b> Xét cả khoảng ${u('\\bar g\\pm\\Delta g')}: chứa ${u('9{,}8')} là phù hợp. Không chứa thì có thể còn sai số hệ thống, hoặc đã ước lượng sai số quá nhỏ.</span></div></div>
${ktn([3, 4, 5])}
<h3><i>2</i>Bài toán mẫu: viết kết quả đo ${g}</h3>${tag('3·2')}
<div class="tt-ly"><p style="margin-top:0">Một nhóm thả bi từ độ cao ${u('s=0{,}800\\ \\mathrm m')} (thước chia tới ${u('1\\ \\mathrm{mm}')}). Bốn lần đo thời gian rơi: ${u('0{,}403;\\ 0{,}404;\\ 0{,}405;\\ 0{,}404\\ \\mathrm s')} (đồng hồ chia tới ${Ts('0{,}001')}). Tính ${g}, viết kết quả có sai số, cho biết có phù hợp với ${G('9{,}8')} không.</p></div>
${li(`${u('\\bar t=\\dfrac{0{,}403+0{,}404+0{,}405+0{,}404}{4}=0{,}404\\ \\mathrm s')}.`,
    `Độ lệch ${u('0{,}001;\\ 0;\\ 0{,}001;\\ 0')}, nên ${u('\\overline{\\Delta t}=0{,}0005\\ \\mathrm s')}; ${u('\\Delta t=0{,}0005+0{,}0005=0{,}0010\\ \\mathrm s')}.`,
    `${u('\\bar g=\\dfrac{2\\cdot0{,}800}{0{,}404^2}\\approx9{,}80\\ \\mathrm{m/s^2}')}.`,
    `${u('\\delta=\\dfrac{0{,}0005}{0{,}800}+\\dfrac{2\\cdot0{,}0010}{0{,}404}\\approx0{,}0056')}; ${u('\\Delta g\\approx9{,}80\\cdot0{,}0056\\approx0{,}05\\ \\mathrm{m/s^2}')}.`,
    `Kết quả: ${u('g=9{,}80\\pm0{,}05\\ \\mathrm{m/s^2}')}. Khoảng từ ${u('9{,}75')} đến ${u('9{,}85')} chứa ${u('9{,}8')}: phù hợp.`,
    `${dg} dưới ${u('1\\,\\%')} của ${gb}: hợp lí cho phép đo bằng cổng quang. Lưu ý: ${s_} tỉ lệ với ${m('t^2')}, không phải với ${t_}.`)}
${ktn([6])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot(`<b>1.</b> Công thức tính ${g} từ ${s_} và ${t_} suy ra từ đâu? Đo ${s_}, ${t_} bằng dụng cụ nào?`, 4)}
${cot(`<b>2.</b> Thứ tự thao tác: nam châm, công tắc, cổng quang. ${s_} đo từ đâu tới đâu?`, 4)}
${cot(`<b>3.</b> Các bước tính ${dt}, ${dl}, ${dg}; viết kết quả ra sao?`, 5)}
${cot(`<b>4.</b> Vì sao ${m('\\Delta t/\\bar t')} có hệ số 2?`, 3)}
${cot(`<b>5.</b> Đồ thị ${s_} theo ${m('t^2')} có dạng gì, độ dốc cho biết gì?`, 3)}
${cot('<b>6.</b> Phân biệt sai số ngẫu nhiên và sai số hệ thống; cách xử lí mỗi loại?', 4)}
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
    ['★', `Thả bi từ ${u('s=1{,}000\\ \\mathrm m')}, đo được ${u('t=0{,}452\\ \\mathrm s')}. Tính ${g}.`, 2],
    ['★★', `Hai điểm ${u('(t^2;\\ s)=(0{,}0620\\ \\mathrm{s^2};\\ 0{,}300\\ \\mathrm m)')} và ${u('(0{,}1030\\ \\mathrm{s^2};\\ 0{,}500\\ \\mathrm m)')} của bảng Thí nghiệm 2. Tính độ dốc rồi ${g}. Vì sao kết quả hơi khác ${G('9{,}72')}?`, 4],
    ['★★★', `Với ${u('\\Delta t=0{,}002\\ \\mathrm s')} và bỏ qua ${m('\\Delta s/s')}, muốn ${dl} không quá ${u('1\\,\\%')} thì phải thả bi từ độ cao tối thiểu bao nhiêu? Lấy ${u('g=9{,}8\\ \\mathrm{m/s^2}')}.`, 4],
  ])}
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    [CLIP(1), 'Thả bi 5 lần từ cùng độ cao', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    [CLIP(2), `Năm độ cao, một đồ thị ${s_} theo ${m('t^2')}`, wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Tính ${g} từ một lần đo; đo ${s_} sai gốc ★</h3>${tag('7·1')}
${vd('Phần I', `<div class="fig-side" style="grid-template-columns:1fr 36mm"><div>Nam châm điện giữ bi thép đường kính ${u('12{,}0\\ \\mathrm{mm}')}; mép dưới bi cách tia sáng của cổng quang ${S('0{,}450')}. Một nhóm đo từ mặt nam châm tới tia sáng được ${S('0{,}462')} và dùng số này để tính. Đồng hồ ghi ${u('t=0{,}303\\ \\mathrm s')}. Gia tốc rơi tự do đúng xấp xỉ</div>${sm(H.saiGoc(''), 36)}</div>`
  + p1([G('10{,}06'), G('4{,}90'), G('9{,}80'), G('3{,}05')]), 0)}
${tl('Phần III', `Thả bi từ nghỉ: mép dưới bi cách tia sáng ${S('0{,}700')}; đồng hồ ghi ${u('t=0{,}378\\ \\mathrm s')}. Một nhóm đo từ mặt nam châm được ${S('0{,}712')}. Gia tốc rơi tự do đúng bằng bao nhiêu ${m('\\mathrm{m/s^2}')}? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(2) + p3())}
<h3><i>2</i>Dạng 2 · Bảng số liệu: trung bình, sai số, kết quả ${u('g=\\bar g\\pm\\Delta g')} ★★</h3>${tag('7·2')}
${vd('Phần II', `Thả bi từ ${u('s=0{,}600\\ \\mathrm m')}; thước chia ${u('1\\ \\mathrm{mm}')}, đồng hồ hiện số độ chia ${Ts('0{,}001')}; ${dc}. Năm lần đo ${t_}: ${u('0{,}349;\\ 0{,}351;\\ 0{,}350;\\ 0{,}352;\\ 0{,}348\\ \\mathrm s')}.`
  + p2([`Thời gian rơi trung bình ${u('\\bar t=0{,}350\\ \\mathrm s')}.`,
        `Sai số tuyệt đối của thời gian ${u('\\Delta t=0{,}0012\\ \\mathrm s')}.`,
        `Gia tốc trung bình ${u('\\bar g\\approx9{,}80\\ \\mathrm{m/s^2}')}.`,
        `Kết quả ghi vào báo cáo: ${u('g=9{,}80\\pm0{,}05\\ \\mathrm{m/s^2}')}.`]), 6)}
${tl('Phần III', `Thả bi từ ${u('s=0{,}400\\ \\mathrm m')}; thước chia ${u('1\\ \\mathrm{mm}')}, đồng hồ độ chia ${Ts('0{,}001')}; ${dc}. Bốn lần đo ${t_}: ${u('0{,}285;\\ 0{,}287;\\ 0{,}286;\\ 0{,}286\\ \\mathrm s')}. Sai số tuyệt đối ${dg} bằng bao nhiêu ${m('\\mathrm{m/s^2}')}? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(5) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Đồ thị ${s_} theo ${m('t^2')}: độ dốc và ${g} ★★</h3>${tag('8·1')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Một nhóm đo ở năm độ cao, mỗi độ cao đã lấy ${tb}. Vẽ ${s_} theo ${m('t^2')} thì các điểm thẳng hàng nhưng <b>không qua gốc</b>.
${bangS(['0,040', '0,060', '0,080', '0,100', '0,120'], ['0,204', '0,301', '0,398', '0,495', '0,592'])}
Gia tốc rơi tự do suy ra từ độ dốc bằng bao nhiêu ${m('\\mathrm{m/s^2}')}? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i></div>${sm(H.truc(''), 44)}</div>`, 4)}
${tl('Phần I', `Bảng số liệu của một nhóm:${bangS(['0,040', '0,080', '0,120', '0,160'], ['0,197', '0,393', '0,589', '0,785'])}Gia tốc rơi tự do suy ra từ đồ thị ${s_} theo ${m('t^2')} xấp xỉ`
  + p1([G('4{,}90'), G('9{,}85'), G('9{,}80'), G('19{,}6')]), wl('Lời giải ngắn:', 2) + chon())}
<h3><i>4</i>Dạng 4 · Sai số hệ thống và khoảng ${u('\\bar g\\pm\\Delta g')} ★★★</h3>${tag('8·2')}
${vd('Phần II', `Nam châm điện còn từ dư: sau khi ngắt điện, bi rời nam châm muộn ${Ts('0{,}003')} ở mọi lần thả, còn đồng hồ vẫn bắt đầu đếm lúc ngắt điện. Bi rơi ${u('s=0{,}500\\ \\mathrm m')}; thời gian trung bình đồng hồ ghi ${u('\\bar t=0{,}322\\ \\mathrm s')}.`
  + p2([`Độ trễ ${Ts('0{,}003')} là sai số ngẫu nhiên, đo nhiều lần rồi lấy trung bình sẽ giảm.`,
        `Gia tốc nhóm tính từ ${tb} xấp xỉ ${G('9{,}64')}.`,
        `Thời gian bi thật sự rơi là ${Ts('0{,}319')}, ứng với ${u('g\\approx9{,}83\\ \\mathrm{m/s^2}')}.`,
        `Do từ dư, gia tốc nhóm tính ra lớn hơn giá trị thật.`]), 4)}
${tl('Phần I', `Ba nhóm báo cáo (đơn vị ${m('\\mathrm{m/s^2}')}): nhóm 1: ${u('9{,}62\\pm0{,}10')}; nhóm 2: ${u('9{,}85\\pm0{,}08')}; nhóm 3: ${u('10{,}05\\pm0{,}15')}. Kết quả của nhóm nào phù hợp với ${u('9{,}8')}?`
  + p1(['Chỉ nhóm 1.', 'Chỉ nhóm 2.', 'Chỉ nhóm 3.', 'Cả ba nhóm.']), wl('Lời giải ngắn:', 2) + chon())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Bài tổng hợp: từ bảng số liệu tới kết luận</h3>${tag('9·1')}
${tl('Phần II · gộp dạng 1, 2, 4', `<div class="fig-side" style="grid-template-columns:1fr 46mm"><div>Mép dưới bi cách tia sáng ${u('s=0{,}500\\ \\mathrm m')} (thước chia ${u('1\\ \\mathrm{mm}')}); đồng hồ hiện số độ chia ${Ts('0{,}001')}; ${dc}. Bốn lần đo ${t_}: ${u('0{,}320;\\ 0{,}322;\\ 0{,}321;\\ 0{,}321\\ \\mathrm s')}.</div>${H.boTri('', true)}</div>`
  + p2([`Sai số tuyệt đối của thời gian ${u('\\Delta t=0{,}0010\\ \\mathrm s')}.`,
        `Phần sai số tỉ đối do đo ${s_} lớn hơn phần do đo ${t_}.`,
        `Kết quả ghi vào báo cáo: ${u('g=9{,}70\\pm0{,}07\\ \\mathrm{m/s^2}')}.`,
        `Khoảng ${u('\\bar g\\pm\\Delta g')} của nhóm chứa giá trị ${G('9{,}8')}.`]), lines(6))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 9,80 &nbsp;|&nbsp; D2: 0,08 &nbsp;|&nbsp; D3: C &nbsp;|&nbsp; D4: B &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
