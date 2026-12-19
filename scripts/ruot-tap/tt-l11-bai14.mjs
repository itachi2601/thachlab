// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL11 Bài 14 · Bài tập về sóng (lesson 33).
// Nội dung theo content/lesson-samples/l11-bai-tap-song/theory.src.html (bốn họ A–D, 15 dạng, ba bẫy, Trả bài, 6 câu Chốt mục,
// bài toán mẫu AB = 20 cm, Câu 1–6 + câu thay số Dạng 7) + scripts/data/bai-tap-mau/33.json (6 dạng). Bài bài tập: trang 1–3 tóm tắt
// công thức/phương pháp từng họ. Hình dùng lại hinh-l11-bai14.mjs, chỉ nổi trong phần lý thuyết (không cạnh câu Kiểm tra nhanh).
// Không có PhET trong bài → QR trỏ video hai loa (giao thoa âm) và clip dựng lại ống bịt một đầu của bài.
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai14.mjs → out/ruot-tap-vl11-bai14-tomtat.pdf
import { hinhL11b14 as H } from './hinh-l11-bai14.mjs';

export const traTT = 'họ A 1·1 · chậu nước 1·2 · họ B 2·1 · khe Young 2·2 · sóng dừng 3·1 · bẫy 3·2 · bài toán mẫu 3·3 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1 · dạng 6 9·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s) => nw(m(s));
  const L = m('\\lambda'), d21 = m('d_2-d_1');
  const fr = (fig, w = 50) => fig.replace('<figure class="fig">', `<figure class="fig" style="float:right;width:${w}mm;margin:0 0 1mm 3mm">`);   // hình nổi phải, chữ chảy quanh
  const um = (s) => nw(`${m(s)} ${m('\\mu\\mathrm m')}`);
  const CLIP = 'https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l11-baitapsong-04-20261127.mp4';
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html theo thứ tự xuất hiện (Câu 1, câu thay số Dạng 7, Câu 2–6); không in đáp án
  const ktn = ktnTu({
    1: { de: `Hai điểm trên cùng một phương truyền sóng cách nhau ${m('1{,}5\\lambda')}. Hai điểm đó dao động`, ops: ['cùng pha.', 'vuông pha.', 'ngược pha.', `lệch pha ${m('\\tfrac{3\\pi}{2}')} nên không đặc biệt.`] },
    2: { de: `Hai nguồn cùng pha, mỗi nguồn gửi tới M sóng biên độ ${u('A=2\\ \\mathrm{mm}')}, bước sóng ${u('\\lambda=3\\ \\mathrm{cm}')}. M cách hai nguồn ${u('d_1=10\\ \\mathrm{cm}')} và ${u('d_2=11\\ \\mathrm{cm}')}. Biên độ dao động tại M là`, ops: [u('4\\ \\mathrm{mm}'), u('\\approx3{,}46\\ \\mathrm{mm}'), u('2\\ \\mathrm{mm}'), u('1\\ \\mathrm{mm}')] },
    3: { de: `Vì sao đo đoạn ${m('\\ell')} chứa 5 khoảng vân rồi chia 5, thay vì đo thẳng một khoảng vân?`, ops: [`Để ${m('i')} lớn hơn thật sự.`, 'Vì công thức chỉ đúng cho 5 khoảng vân.', `Để bỏ qua sai số của ${m('D')} và ${m('a')}.`, `Sai số tuyệt đối của thước chia cho 5, nên ${m('i')} chính xác hơn.`], doc: true },
    4: { de: `Dây dài ${u('0{,}9\\ \\mathrm m')}, một đầu cố định, một đầu tự do, sóng có ${u('\\lambda=1{,}2\\ \\mathrm m')}. Trên dây có mấy bụng sóng?`, ops: ['1.', '2.', '3.', '4.'] },
    5: { de: `${u('i=2\\ \\mathrm{mm}')}, trường giao thoa đối xứng rộng ${u('L=17\\ \\mathrm{mm}')}. Số vân sáng trên trường là`, ops: ['4.', '8.', '9.', '10.'] },
    6: { de: 'Dây hai đầu cố định có sóng dừng với 5 nút (kể cả hai đầu). Số bụng sóng là', ops: ['3.', '4.', '5.', '6.'] },
    7: { de: `Giữ ${u('AB=20\\ \\mathrm{cm}')}, ${u('\\lambda=2\\ \\mathrm{cm}')} nhưng hai nguồn <b>ngược pha</b>. Số cực đại và cực tiểu trên AB là`, ops: ['20 cực đại, 19 cực tiểu.', '19 cực đại, 20 cực tiểu.', '19 cực đại, 19 cực tiểu.', '20 cực đại, 20 cực tiểu.'] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, Họ A -->
<section class="page">
${head('BÀI 14 · BÀI TẬP VỀ SÓNG', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nhìn đề, gọi đúng <b>một trong bốn họ</b> bài tập sóng (15 dạng)</div>
<div style="margin:.3mm 0"><span class="ck"></span>Nhớ <b>công thức chủ chốt</b> và <b>bẫy</b> của từng họ</div>
<div style="margin:.3mm 0"><span class="ck"></span>Làm theo bốn bước: gạch dữ kiện, gọi kiến thức, tính, kiểm tra</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 50mm"><div>
<p style="margin:0 0 1mm">Đề cho: “khoảng cách giữa 5 ngọn sóng liên tiếp là ${nw('2 m')}”. Bước sóng bằng bao nhiêu?</p>
<div style="display:grid;grid-template-columns:1fr 1fr"><div class="opt"><span class="b">A</span><span>${u('0{,}4\\ \\mathrm m')}</span></div><div class="opt"><span class="b">B</span><span>${u('0{,}5\\ \\mathrm m')}</span></div><div class="opt"><span class="b">C</span><span>${u('1\\ \\mathrm m')}</span></div><div class="opt"><span class="b">D</span><span>${u('2\\ \\mathrm m')}</span></div></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.namNgon('Năm ngọn sóng liên tiếp trên mặt nước.')}</div>
<h3><i>3</i>Họ A: sóng cơ và sóng điện từ (Dạng 1–5)</h3>${tag('1·1')}
<div class="fx"><div class="ten">Họ A: công thức chủ chốt</div>
<div class="fxl"><b>D1</b> ${m('f=\\tfrac{1}{T}')}, ${m('\\lambda=vT=\\tfrac{v}{f}')} &nbsp;·&nbsp; <b>D2</b> sóng cầu ${m('I=\\tfrac{P}{S}=\\tfrac{P}{4\\pi R^2}')}: xa gấp đôi, ${m('I')} giảm 4 lần</div>
<div class="fxl"><b>D3</b> ${m('\\Delta\\varphi=\\tfrac{2\\pi d}{\\lambda}')}: cùng pha ${m('d=k\\lambda')} · ngược pha ${m('d=\\left(k+\\tfrac12\\right)\\lambda')} · vuông pha ${m('d=(2k+1)\\tfrac{\\lambda}{4}')}</div>
<div class="fxl"><b>D4</b> (mở rộng) ${m('u_M=A\\cos\\left(\\omega t-\\tfrac{2\\pi d}{\\lambda}\\right)')}, M trễ pha hơn nguồn &nbsp;·&nbsp; <b>D5</b> ${m('f=\\tfrac{c}{\\lambda}')}, ${u('c=3\\cdot10^8\\ \\mathrm{m/s}')}</div>
<div class="fxg">Đổi về cùng đơn vị trước khi thay số. ${m('v')}: tốc độ truyền sóng; ${m('I')}: cường độ (W/m²); ${m('P')}: công suất nguồn; ${m('d')}: khoảng cách hai điểm trên phương truyền sóng; ${m('k')} nguyên.</div></div>
<div class="vd"><b>Ví dụ:</b> đài FM ${u('f=100\\ \\mathrm{MHz}')} có ${u('\\lambda=\\tfrac{3\\cdot10^8}{10^8}=3\\ \\mathrm m')}. Ánh sáng nhìn thấy: ${nw('0,38–0,76')} ${m('\\mu\\mathrm m')}.</div>
${ktn([1])}
<h3><i>4</i>Thí nghiệm: đo tốc độ sóng nước trong chậu</h3>${tag('1·2')}
<div class="tt-ly"><ul style="margin-top:0"><li><b>Làm:</b> gõ nhịp đều đầu thước xuống chậu nước có nút chai nổi. <b>Quan sát:</b> 10 dao động của nút chai mất ${u('5{,}0\\ \\mathrm s')}; 5 ngọn liên tiếp cách nhau ${u('0{,}60\\ \\mathrm m')}. <b>Rút ra:</b> ${u('T=0{,}50\\ \\mathrm s')}; ${m('4\\lambda=0{,}60')} nên ${u('\\lambda=0{,}15\\ \\mathrm m')}; ${u('v=\\tfrac{\\lambda}{T}=0{,}30\\ \\mathrm{m/s}')}.</li></ul></div>
${foot(1)}</section>

<!-- TRANG 2: Họ B, Họ C -->
<section class="page">
${head('HỌ B: GIAO THOA SÓNG CƠ · HỌ C: KHE YOUNG')}
<h3><i>1</i>Họ B: giao thoa sóng cơ (Dạng 6–8)</h3>${tag('2·1')}
<div class="tt-ly"><ul style="margin-top:0"><li><b>Hai loa</b> nối cùng một máy phát âm ${nw('340 Hz')} (${u('\\lambda=1\\ \\mathrm m')}): điểm cách hai loa ${nw('4,0 m')} và ${nw('4,5 m')} âm gần như tắt (hiệu đường ${m('\\tfrac12\\lambda')}); điểm cách đều hai loa âm to nhất.</li></ul></div>
<div class="fx"><div class="ten">Họ B: hai nguồn cùng pha</div>
<div class="fxl"><b>D6</b> cực đại ${m('d_2-d_1=k\\lambda')} &nbsp;·&nbsp; cực tiểu ${m('d_2-d_1=\\left(k+\\tfrac12\\right)\\lambda')}</div>
<div class="fxl"><b>D7</b> biên độ (mở rộng): ${m('A_M=2A\\left|\\cos\\left(\\pi\\tfrac{d_2-d_1}{\\lambda}\\right)\\right|')}; nguồn ngược pha đổi ${m('\\cos')} thành ${m('\\sin')}</div>
<div class="fxl"><b>D8</b> đếm trên AB: cực đại ${m('-\\tfrac{AB}{\\lambda}\\lt k\\lt\\tfrac{AB}{\\lambda}')} &nbsp;·&nbsp; cực tiểu ${m('-\\tfrac{AB}{\\lambda}\\lt k+\\tfrac12\\lt\\tfrac{AB}{\\lambda}')}</div>
<div class="fxg">${m('d_1,\\,d_2')}: khoảng cách từ M tới hai nguồn; ${m('A')}: biên độ sóng mỗi nguồn gửi tới M; “&lt;”: không tính A, B.</div></div>
<div class="tt-ly fl">${fr(H.giaoThoaAB())}
<ul style="margin-top:0"><li><b>Ví dụ D8:</b> ${m('AB=4\\lambda')} thì cực đại có ${m('-4\\lt k\\lt4')}: 7 điểm; cực tiểu có ${m('-4\\lt k+\\tfrac12\\lt4')}: 8 điểm.</li></ul>
<ul><li>Cực đại và cực tiểu nằm xen kẽ trên AB nên số lượng chênh nhau 1.</li></ul></div>
${ktn([2])}
<h3><i>2</i>Họ C: giao thoa ánh sáng, khe Young (Dạng 9–12)</h3>${tag('2·2')}
<div class="fx"><div class="ten">Họ C: khe Young</div>
<div class="fxl"><b>D9</b> ${m('i=\\tfrac{\\lambda D}{a}')} &nbsp;·&nbsp; vân sáng ${m('x_s=ki')} &nbsp;·&nbsp; vân tối ${m('x_t=\\left(k+\\tfrac12\\right)i')}</div>
<div class="fxl"><b>D10</b> trường rộng ${m('L')} đối xứng (mở rộng): ${m('N_s=2\\left[\\tfrac{L}{2i}\\right]+1')} (lẻ) &nbsp;·&nbsp; ${m('N_t=2\\left[\\tfrac{L}{2i}+0{,}5\\right]')} (chẵn)</div>
<div class="fxl"><b>D11</b> trùng vân: ${m('k_1\\lambda_1=k_2\\lambda_2')}, rút gọn ${m('\\tfrac{k_1}{k_2}=\\tfrac{\\lambda_2}{\\lambda_1}')} đến tối giản</div>
<div class="fxl"><b>D12</b> ánh sáng trắng (mở rộng): ${m('0{,}38\\le\\tfrac{ax}{kD}\\le0{,}76')} (${m('\\mu\\mathrm m')})</div>
<div class="fxg">${m('a')}: khoảng cách hai khe; ${m('D')}: từ hai khe tới màn; ${m('x')}: toạ độ tính từ vân trung tâm; ${m('[\\ ]')}: phần nguyên. ${m('L')} ở D10 là bề rộng trường giao thoa, khác ${m('L')} chiều dài dây ở họ D.</div></div>
<div class="tt-ly fl">${fr(H.vanYoung('Vân sáng trung tâm ở O.'), 46)}
<ul style="margin-top:0"><li><b>Đo bước sóng laser</b> (${u('a=0{,}50\\ \\mathrm{mm}')}, ${u('D=1{,}50\\ \\mathrm m')}): đoạn ${m('\\ell')} chứa 6 vân sáng liên tiếp, đo 5 lần, ${u('\\bar\\ell=9{,}74\\ \\mathrm{mm}')}; ${u('i=\\tfrac{\\bar\\ell}{5}=1{,}95\\ \\mathrm{mm}')}; ${um('\\lambda=\\tfrac{ia}{D}=0{,}65')}.</li></ul></div>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: Họ D, bẫy, bài toán mẫu -->
<section class="page">
${head('HỌ D: SÓNG DỪNG · BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Họ D: sóng dừng (Dạng 13–15)</h3>${tag('3·1')}
<div class="fx"><div class="ten">Họ D: điều kiện sóng dừng</div>
<div class="fxl"><b>D13</b> hai đầu cố định ${m('L=n\\tfrac{\\lambda}{2}')}: ${m('n')} bụng, ${m('n+1')} nút &nbsp;·&nbsp; một đầu tự do ${m('L=(2n+1)\\tfrac{\\lambda}{4}')}: ${m('n+1')} bụng, ${m('n+1')} nút</div>
<div class="fxl"><b>D14</b> hai đầu nút ${m('f_n=nf_1')}, ${m('f_1=\\tfrac{v}{2L}')} &nbsp;·&nbsp; một đầu nút, một đầu bụng ${m('f_m=mf_1')}, ${m('f_1=\\tfrac{v}{4L}')}, ${m('m')} lẻ</div>
<div class="fxl"><b>D15</b> biên độ (mở rộng): ${m('A_M=2A\\left|\\sin\\tfrac{2\\pi x}{\\lambda}\\right|')}</div>
<div class="fxg">Đầu cố định, đầu kín là <b>nút</b>; đầu tự do, đầu hở là <b>bụng</b>; ống hở hai đầu cũng có ${m('f_1=\\tfrac{v}{2L}')}. ${m('L')}: chiều dài dây hoặc cột khí; ${m('x')}: khoảng cách từ M tới nút gần nhất; hai đầu cố định ${m('n\\ge1')}, một đầu tự do ${m('n\\ge0')}.</div></div>
<div class="tt-ly fl">${fr(H.motDauTuDo())}
<ul style="margin-top:0"><li><b>Thổi vào ống nhựa:</b> bịt kín một đầu ống dài ${u('0{,}17\\ \\mathrm m')}, thổi ngang miệng đầu còn lại; ${u('v=340\\ \\mathrm{m/s}')}. Ống kêu một nốt trầm ổn định.</li></ul>
<ul><li><b>Rút ra:</b> đầu kín là nút, miệng hở là bụng nên ${u('f_1=\\tfrac{v}{4L}=\\tfrac{340}{4\\cdot0{,}17}=500\\ \\mathrm{Hz}')}.</li></ul></div>
${ktn([4])}
<h3><i>2</i>Ba cái bẫy mất điểm</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>Số mốc khác số khoảng.</b> ${m('n')} ngọn liên tiếp cách nhau ${m('(n-1)\\lambda')}; ${m('n')} vân sáng liên tiếp cách nhau ${m('(n-1)i')}.</span></div>
<div class="trap"><span><b>Nguồn ngược pha.</b> Cực đại và cực tiểu đổi chỗ: cực đại khi ${nw(m('d_2-d_1=\\left(k+\\tfrac12\\right)\\lambda') + ';')} trung điểm AB là cực tiểu.</span></div>
<div class="trap"><span><b>Quên hai đầu dây.</b> Hai đầu cố định cũng là nút; một bó là đoạn giữa hai nút liền kề, chứa một bụng. Đầu tự do là bụng, không phải nút.</span></div></div>
${ktn([5, 6])}
<h3><i>3</i>Bài toán mẫu: đếm trên AB</h3>${tag('3·3')}
<div class="tt-ly"><p style="margin-top:0">Hai nguồn sóng nước A, B cùng pha, cách nhau ${nw('20 cm')}, tần số ${nw('50 Hz')}, tốc độ truyền sóng ${nw('1,0 m/s')}. Tìm số điểm dao động với biên độ cực đại và cực tiểu trên đoạn AB.</p>
<ul><li>Gạch dữ kiện: “cùng pha”, “trên AB” → D6, D8 (không tính A, B). Đổi ${u('v=100\\ \\mathrm{cm/s}')}: ${u('\\lambda=\\tfrac{v}{f}=2\\ \\mathrm{cm}')}, ${m('\\tfrac{AB}{\\lambda}=10')}.</li></ul>
<ul><li>Cực đại ${m('-10\\lt k\\lt10')}: <b>19 điểm</b>. Cực tiểu ${m('-10\\lt k+\\tfrac12\\lt10')}: <b>20 điểm</b>. Tự kiểm: xen kẽ nên chênh nhau 1.</li></ul>
</div>
${ktn([7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell 5 câu: Trả bài + câu Chốt mục) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot(`<b>1.</b> Chu kì, tần số, bước sóng, tốc độ nối với nhau thế nào? Hai điểm cách ${m('d')} trên phương truyền sóng lệch pha bao nhiêu?`, 4)}
${cot('<b>2.</b> Hai nguồn cùng pha: điều kiện cực đại, cực tiểu? Cách đếm trên đoạn nối hai nguồn?', 3)}
${cot('<b>3.</b> Khoảng vân, vị trí vân sáng, vân tối? Khi nào hai bức xạ trùng vân?', 3)}
${cot('<b>4.</b> Điều kiện sóng dừng cho hai loại dây? Số nút, số bụng?', 3)}
${cot('<b>5.</b> Ba bẫy: đếm mốc hay khoảng? Nguồn ngược pha đổi gì? Đầu dây là nút hay bụng?', 3)}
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
    ['★', `Sóng trên mặt hồ có tần số ${nw('2 Hz')}, bước sóng ${nw('0,5 m')}. Tính tốc độ truyền sóng.`, 2],
    ['★★', `Dây dài ${nw('1,2 m')}, hai đầu cố định, rung với tần số ${nw('50 Hz')} thì có sóng dừng với 4 bụng. Tính tốc độ truyền sóng trên dây.`, 3],
    ['★★★', `Thí nghiệm Young: ${u('D=2\\ \\mathrm m')}, ${u('a=1\\ \\mathrm{mm}')}, chiếu đồng thời hai bức xạ ${um('0{,}48')} và ${um('0{,}60')}. Tìm vị trí vân sáng trùng gần vân trung tâm nhất.`, 4],
  ])}
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    ['https://www.youtube.com/watch?v=yBBGE3ncQ7U', 'Hai loa, micrô đi qua vùng to – tắt', '<div class="nd2">Mức âm đổi thế nào khi micrô đi ngang?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    [CLIP, 'Ống bịt một đầu, nối dài ống', '<div class="nd2">Ống dài gấp đôi thì tần số cộng hưởng thế nào?</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 1)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Đọc hình dạng sóng: bước sóng, tốc độ ★</h3>${tag('7·1')}
${vd('Phần I', `<div class="fig-side" style="grid-template-columns:1fr 54mm"><div>Một sóng hình sin truyền trên sợi dây theo chiều dương trục Ox với tần số ${u('f=4\\ \\mathrm{Hz}')}. Hình bên là hình dạng một đoạn dây tại một thời điểm; các chấm đỏ là bốn đỉnh sóng liên tiếp. Tốc độ truyền sóng là</div>${H.d1()}</div>`
  + p1([u('36\\ \\mathrm{cm/s}'), u('48\\ \\mathrm{cm/s}'), u('3{,}0\\ \\mathrm{cm/s}'), u('144\\ \\mathrm{cm/s}')]), 3)}
${tl('Phần III', `Trên mặt hồ, khoảng cách giữa 7 ngọn sóng liên tiếp là ${nw('3,0 m')}; một chiếc phao nhô lên cao 10 lần trong ${nw('18 s')}. Tốc độ truyền sóng bằng bao nhiêu m/s? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(3) + p3())}
<h3><i>2</i>Dạng 2 · Độ lệch pha giữa hai điểm trên phương truyền sóng ★★</h3>${tag('7·2')}
${vd('Phần II', `Trên một sợi dây đàn hồi rất dài có sóng hình sin lan truyền với tần số ${u('f=20\\ \\mathrm{Hz}')}, tốc độ ${u('v=4{,}0\\ \\mathrm{m/s}')}. Hai điểm M, N trên dây cách nhau ${u('MN=0{,}45\\ \\mathrm m')} theo phương truyền sóng.`
  + p2([`Bước sóng bằng ${nw('20 cm')}.`,
        `Độ lệch pha giữa dao động tại M và tại N là ${m('4{,}5\\pi')} rad.`,
        'M và N dao động ngược pha.',
        'Trên đoạn MN có 2 điểm dao động cùng pha với M (không kể M).']), 5)}
${tl('Phần III', `Sóng truyền dọc một sợi dây với tốc độ ${nw('3,6 m/s')}. Hai điểm trên dây cách nhau ${nw('15 cm')} theo phương truyền sóng luôn dao động ngược pha. Biết tần số sóng trong khoảng từ ${nw('20 Hz')} đến ${nw('40 Hz')}. Tần số sóng bằng bao nhiêu Hz?`, lines(3) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Hai nguồn cùng pha: loại điểm M, đếm trên AB ★★</h3>${tag('8·1')}
${vd('Phần I', `Trên mặt nước có hai nguồn kết hợp A, B dao động cùng pha, tần số ${nw('25 Hz')}, ${nw('AB = 12 cm')}. Tốc độ truyền sóng là ${nw('0,50 m/s')}. Điểm M cách A ${nw('15 cm')}, cách B ${nw('8 cm')}. Kết luận nào sau đây <b>đúng</b>?`
  + p1(['M là cực đại; trên AB có 11 cực đại.', 'M là cực tiểu; trên AB có 11 cực đại.', 'M là cực tiểu; trên AB có 13 cực đại.', 'M là cực đại; trên AB có 13 cực đại.'], true), 2)}
${tl('Phần III', `Hai nguồn A, B trên mặt nước dao động cùng pha, tần số ${nw('40 Hz')}, ${nw('AB = 17 cm')}; tốc độ truyền sóng ${nw('1,2 m/s')}. Trên đoạn AB có bao nhiêu điểm dao động với biên độ cực tiểu?`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Khe Young: khoảng vân, đếm vân sáng, vân tối ★★</h3>${tag('8·2')}
${vd('Phần II', `Thí nghiệm Young: hai khe cách nhau ${u('a=0{,}50\\ \\mathrm{mm}')}, màn cách hai khe ${u('D=1{,}5\\ \\mathrm m')}, ánh sáng đơn sắc ${um('\\lambda=0{,}60')}. Trường giao thoa rộng ${nw('17 mm')}, đối xứng qua vân sáng trung tâm. Điểm P cách vân trung tâm ${nw('6,3 mm')}.`
  + p2([`Khoảng vân bằng ${nw('1,8 mm')}.`,
        'Trên trường giao thoa có 9 vân sáng.',
        'Trên trường giao thoa có 8 vân tối.',
        'P là vân sáng bậc 3.']), 5).replace('class="mau gian"', 'class="mau gian" data-gian="8"')}
${tl('Phần I', `Thí nghiệm Young: ${u('a=1{,}0\\ \\mathrm{mm}')}, ${u('D=2{,}0\\ \\mathrm m')}, ${um('\\lambda=0{,}50')}. Trường giao thoa rộng ${nw('12,5 mm')}, đối xứng qua vân trung tâm. Số vân tối trên trường giao thoa là`
  + p1(['6.', '13.', '12.', '14.']), chon())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Sóng dừng trên dây hai đầu cố định ★★★</h3>${tag('9·1')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 54mm"><div>Sợi dây AB dài ${nw('0,60 m')}, hai đầu cố định. Kích thích dây với tần số ${nw('150 Hz')} thì có sóng dừng như hình bên. Giữ nguyên dây và lực căng, phải đổi tần số thành bao nhiêu Hz để trên dây có 4 bụng sóng?</div>${H.d5()}</div>`, 5)}
${tl('Phần II', `Dây đàn dài ${nw('0,80 m')}, hai đầu cố định, rung với tần số ${nw('100 Hz')} thì có sóng dừng với 5 nút (kể cả hai đầu).`
  + p2(['Trên dây có 4 bụng sóng.', `Bước sóng bằng ${nw('0,40 m')}.`, `Tốc độ truyền sóng trên dây bằng ${nw('80 m/s')}.`, `Tần số nhỏ nhất tạo được sóng dừng trên dây là ${nw('25 Hz')}.`]), lines(3))}
<h3><i>6</i>Dạng 6 · Ống một đầu kín: hai tần số cộng hưởng liên tiếp ★★★</h3>${tag('9·2')}
${vd('Phần III', `Ống sáo hình trụ một đầu bịt kín, một đầu hở. Không khí trong ống cộng hưởng ở hai tần số liên tiếp ${nw('1020 Hz')} và ${nw('1700 Hz')}. Tốc độ âm trong không khí ${nw('340 m/s')}. Chiều dài ống bằng bao nhiêu xentimét?`, 3)}
${tl('Phần I', `Ống dài ${nw('34 cm')}, một đầu bịt kín, một đầu hở; tốc độ âm ${nw('340 m/s')}. Ống <b>không</b> cộng hưởng với âm có tần số nào sau đây?`
  + p1([nw('250 Hz.'), nw('500 Hz.'), nw('750 Hz.'), nw('1250 Hz.')]), chon())}
<h3><i>7</i>Bài tổng hợp: hai nguồn trên mặt nước</h3>${tag('9·3')}
${tl('Phần II · gộp dạng 2, 3 và bẫy 2', `Trên mặt nước có hai nguồn A, B dao động cùng pha, tần số ${nw('20 Hz')}, ${nw('AB = 11 cm')}; tốc độ truyền sóng ${nw('40 cm/s')}.`
  + p2(['Hai điểm trên một phương truyền sóng, cách nhau 3 cm, dao động ngược pha.', 'Trung điểm của AB là điểm cực tiểu.', 'Trên đoạn AB có 11 điểm cực đại.', 'Nếu hai nguồn dao động ngược pha thì trên đoạn AB có 11 điểm cực đại.']), lines(3))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 0,25 &nbsp;|&nbsp; D2: 36 &nbsp;|&nbsp; D3: 12 &nbsp;|&nbsp; D4: C &nbsp;|&nbsp; D5: a) Đúng · b) Đúng · c) Sai · d) Đúng &nbsp;|&nbsp; D6: B &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Sai</div>
${foot(9)}</section>`;
};
