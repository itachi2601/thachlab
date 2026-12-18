// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs, tt-l10-bai20.mjs, tt-l10-bai11.mjs) cho VL10 Bài 22 · Thực hành: tổng hợp lực
// (lesson 67, bài cuối Chương 3). Nội dung theo content/lesson-samples/l10-thuc-hanh-tong-hop-luc/theory.src.html (bản khớp SGK KNTT 17/12: mở bài khung ảnh,
// thí nghiệm đổi góc hai dây, hành trang H1–H2, II.1 lực kế 3 đo lực tổng hợp + dụng cụ, II.2 thí nghiệm ba lực kế (bảng số liệu minh hoạ 3 lần) + phương án SGK,
// II.3 xử lí số liệu δ ≤ Δ, II.4 lần vượt Δ do số 0, II.5 hai lực song song cùng chiều, ba bẫy, Trả bài, bài toán mẫu V, đời sống, thử thách, PhET vector-addition).
// Bài THỰC HÀNH, không có scripts/data/bai-tap-mau/67.json → 4 dạng xử lí số liệu theo ruột tập cũ l10-bai22.mjs (hai lực vuông góc; góc α bất kì; hiệu chỉnh số 0;
// hai dây treo vật), mỗi dạng một Ví dụ + một Tự làm (số liệu mới), đề theo cấu trúc đề Bộ; tổng hợp Phần II gộp dạng 1, 3.
// Không lộ đáp án Dự đoán: bảng thí nghiệm đổi góc để trống cột T (HS ghi từ video), bỏ dòng “Mở bài: F = 2,0 N” của web.
// Soát chéo số liệu cùng trang: bảng hai lực song song đổi d_A = 12/30/48 cm, chỉ điền sẵn dòng 30 cm (đối xứng) để không trả lời câu Kiểm tra nhanh dời vật về A
// (d_A = 20 cm); bẫy không dùng số (Câu 6–8 ngay sau mang số riêng); thử thách ★ đổi số (2,4 N; 0,7 N) để khác câu hành trang 3 N; 4 N.
// Trang 6: QR mô phỏng PhET vector-addition + 3 video thí nghiệm (đổi góc hai dây, ba lực kế, hai lực song song).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_DO=1 RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai22.mjs → out/ruot-tap-vl10-bai22-tomtat.pdf
import { hinhL10b22 as H } from './hinh-l10-bai22.mjs';

export const traTT = 'hành trang 1·1 · đổi góc hai dây 1·2 · lực kế 3 đo lực tổng hợp 1·3 · ba lực kế 2·1 · xử lí số liệu 2·2 · vượt Δ 2·3 · lực song song 2·4 · bẫy 3·1 · bài toán mẫu 3·2 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  // Ví dụ: dòng lấp đáy trang tối đa +1 so với bài giải mẫu
  const vd = (phan, de, k) => T.vd(phan, de, k).replace('class="mau gian"', 'class="mau gian" data-gian="0"');
  const nw = (s) => `<span class="nw">${s}</span>`;
  const sm = (fig, w = 40) => fig.replace('<figure class="fig"', `<figure class="fig" style="width:${w}mm;justify-self:end"`);
  const u = (s) => nw(m(s));
  const N = (x) => u(`${x}\\ \\mathrm N`), cm = (x) => u(`${x}\\ \\mathrm{cm}`), deg = (x) => u(`${x}^\\circ`);
  const F1 = m('F_1'), F2 = m('F_2'), F3 = m('F_3'), al = m('\\alpha'), dl = m('\\delta'), Dl = m('\\Delta');
  const Fv = nw(`${m('F')}<sub style="font-size:.72em">vẽ</sub>`);
  const tx = `tỉ lệ xích ${cm(1)} ứng với ${N('0{,}5')}`;
  const sai = `mỗi lực kế sai ${N('0{,}1')}`;
  const vid = (f) => `https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/${f}.mp4`;
  // Tự làm Phần I: khung không kéo quá ~4 dòng (lấp đáy tối đa tới 4 dòng)
  const tl1 = (de, k) => tl('Phần I', de, wl('Lời giải ngắn:', k) + chon()).replace('class="tl gian"', 'class="tl gian" data-gian="0"');
  // QR video thí nghiệm đặt ngay tại mục thí nghiệm (bố cục .phq như PhET)
  const qr = (url, ten, ghi) => phet([[url, ten, `<div class="hint" style="margin-top:.8mm">${ghi}</div>`]]);
  const ul = (s) => `<div class="tt-ly"><ul style="margin-top:0">${s}</ul></div>`;
  // câu hỏi + dòng viết chung một khối (không để dòng viết mồ côi đầu trang sau)
  const ulv = (s, k) => `<div class="tt-ly"><ul style="margin-top:0">${s}</ul>${wl('', k)}</div>`;
  // Kiểm tra nhanh: chép H1–H2 (hành trang) và tl-quiz Câu 1–6 + câu hỏi nhanh mục 5 của theory.src.html, đánh số lại theo thứ tự in, không in đáp án;
  // phương án có công thức hoặc câu dài → một cột.
  const ktn = ktnTu({
    1: { de: `Hai lực ${u('F_1=3\\ \\mathrm N')} và ${u('F_2=4\\ \\mathrm N')} đồng quy, vuông góc với nhau. Hợp lực có độ lớn bao nhiêu?`,
      ops: [N(7), N(1), N(5), N(12)] },
    2: { de: `Đo một lực được giá trị trung bình ${u('\\overline F=2{,}0\\ \\mathrm N')}, sai số tuyệt đối ${u('\\Delta F=0{,}1\\ \\mathrm N')}. Sai số tỉ đối là bao nhiêu?`,
      ops: [u('0{,}1\\,\\%'), u('5\\,\\%'), u('20\\,\\%'), u('2\\,\\%')] },
    3: { de: `Một lần đo khác: ${u('F_1=1{,}2\\ \\mathrm N')}, ${u('F_2=1{,}6\\ \\mathrm N')}, hai dây vuông góc. Lực kế thứ ba (treo vật) chỉ gần nhất`,
      ops: [N('2{,}0'), N('2{,}8'), N('0{,}4'), N('1{,}4')] },
    4: { de: `Nhóm khác: ${u('F_1=1{,}0\\ \\mathrm N')}, ${u('F_2=1{,}0\\ \\mathrm N')}, hai dây vuông góc, ${u('F_3=1{,}9\\ \\mathrm N')}. ${sai[0].toUpperCase() + sai.slice(1)}, ${tx}. Kết luận nào đúng?`,
      ops: [`Hợp quy tắc, vì ${F3} gần với ${u('F_1+F_2=2{,}0\\ \\mathrm N')}.`, `Quy tắc hình bình hành sai, vì ${u('\\delta>\\Delta')}.`,
        `Hợp quy tắc, vì mỗi lực kế chỉ sai ${N('0{,}1')}.`, `Lần đo này chưa hợp trong sai số, vì ${u('\\delta=0{,}5\\ \\mathrm N')} vượt ${Dl}.`], doc: true },
    5: { de: `Vật ${u('P=3{,}0\\ \\mathrm N')} treo trên thanh AB cách A ${cm(20)}. Dời vật về phía A (giảm ${m('d_A')}), ${m('F_A')} và ${m('F_B')} thay đổi thế nào?`,
      ops: [`${m('F_A')} tăng, ${m('F_B')} giảm, tổng vẫn bằng ${m('P')}.`, `${m('F_A')} giảm, ${m('F_B')} tăng, tổng vẫn bằng ${m('P')}.`,
        `Cả hai không đổi, vì ${m('P')} không đổi.`, `${m('F_A')} tăng, ${m('F_B')} giảm, tổng nhỏ hơn ${m('P')}.`], doc: true },
    6: { de: `Lực kế 1 và 2 chưa chỉnh số 0: khi chưa móc gì, mỗi cái chỉ ${N('+0{,}1')}. Lực kế 3 đã chỉnh đúng. Nhóm dựng hình bình hành từ số đọc ${F1}, ${F2}. So với ${F3}, ${Fv} sẽ`,
      ops: ['bằng nhau, vì hai số lệch bù trừ cho nhau.', 'nhỏ hơn, vì số 0 lệch làm lực kéo yếu đi.',
        'không so được, vì ba lực kế phải lệch như nhau.', 'lớn hơn, vì cả hai số đọc đều dư thêm.'], doc: true },
    7: { de: `${u('F_1=2{,}0\\ \\mathrm N')}, ${u('F_2=3{,}0\\ \\mathrm N')}, góc giữa hai dây ở nút O là ${u('\\alpha=120^\\circ')}. Lực tổng hợp có độ lớn gần nhất`,
      ops: [N('5{,}0'), N('2{,}6'), N('4{,}4'), N('3{,}6')] },
    8: { de: `Nút O đứng yên, vật nặng kéo lực kế 3 xuống. Lực tổng hợp ${m('\\vec F')} của ${m('\\vec F_1')} và ${m('\\vec F_2')} có đặc điểm nào?`,
      ops: [`Hướng xuống, độ lớn bằng ${F3}, vì cùng chiều với vật.`, `Hướng lên, nhỏ hơn ${F3}, vì mỗi dây chỉ gánh một phần.`,
        `Hướng lên, độ lớn bằng ${F3}, vì nút O đứng yên.`, `Hướng lên, lớn hơn ${F3}, vì phải nâng cả vật lẫn nút.`], doc: true },
    9: { de: `Lần 2 trong bảng của mục Thí nghiệm: ba lực kế. Giữ ${u('F_1=F_2=2{,}0\\ \\mathrm N')} nhưng mở rộng góc từ ${deg(60)} lên ${deg(90)} (thay vật khác để lực kế 1, 2 vẫn chỉ ${N('2{,}0')}). Số chỉ ${F3} thay đổi thế nào?`,
      ops: ['Tăng, vì hai lực kéo ra hai bên mạnh hơn.', 'Giảm, vì hai lực bớt cùng hướng hơn.',
        `Không đổi, vì ${F1} và ${F2} không đổi.`, 'Giảm về 0, vì hai lực vuông góc triệt tiêu nhau.'], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán khung ảnh, hành trang, thí nghiệm đổi góc, lực kế 3 đo lực tổng hợp -->
<section class="page">
${head('BÀI 22 · THỰC HÀNH: TỔNG HỢP LỰC', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Tổng hợp hai lực đồng quy bằng <b>ba lực kế</b> và một nút dây; hai lực <b>song song</b> cùng chiều</div>
<div style="margin:.3mm 0"><span class="ck"></span>Vẽ <b>hình bình hành</b> theo tỉ lệ xích, so lực vẽ với lực đo</div>
<div style="margin:.3mm 0"><span class="ck"></span>Kết luận bằng độ lệch ${dl} và sai số ${Dl}</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Treo khung ảnh nặng ${N('2{,}0')} bằng hai dây giống hệt nhau, đối xứng; ${al} là góc giữa hai dây. Dời hai đinh ra xa để ${al} tăng từ ${deg(60)} lên ${deg(120)}. Lực căng của mỗi dây thay đổi thế nào?</p>
<div class="opt"><span class="b">A</span><span>Không đổi, vì trọng lượng khung vẫn là ${N('2{,}0')}.</span></div>
<div class="opt"><span class="b">B</span><span>Giảm đi, vì dây xoạc ra thì mỗi dây gánh nhẹ hơn.</span></div>
<div class="opt"><span class="b">C</span><span>Tăng lên, vì hai lực nghiêng vẫn phải đỡ ${N('2{,}0')}.</span></div>
<div class="opt"><span class="b">D</span><span>Bằng nửa trọng lượng, vì hai dây giống hệt nhau.</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.khungAnh()}</div>
<h3><i>3</i>Hành trang</h3>${tag('1·1')}
${ul(`<li>Hợp lực hai lực đồng quy hợp góc ${al}: ${u('F^2=F_1^2+F_2^2+2F_1F_2\\cos\\alpha')}; vuông góc thì ${u('F=\\sqrt{F_1^2+F_2^2}')} (Bài 13).</li>`)}
${ul(`<li>Sai số tỉ đối ${u('\\varepsilon_F=\\dfrac{\\Delta F}{\\overline F}\\cdot100\\,\\%')}; ghi kết quả ${u('F=\\overline F\\pm\\Delta F')} (Bài 3).</li>`)}
${ktn([1])}
${ktn([2])}
<h3><i>4</i>Thí nghiệm: đổi góc giữa hai dây</h3>${tag('1·2')}
${ul(`<li><b>Làm:</b> vật ${u('P=2{,}0\\ \\mathrm N')} treo bằng hai dây giống nhau, mỗi dây qua một lực kế. Tăng dần góc ${al} giữa hai dây, đọc lực căng ${m('T')} của mỗi dây (video: ${deg(30)}, ${deg(90)}, ${deg(150)}).</li>`)}
${qr(vid('tn-l10-tonghopluc-03-20261203'), 'Video: treo vật bằng hai dây có lực kế', 'Nhìn vào: mỗi dây gánh bao nhiêu phần vật? Ghi số chỉ vào bảng dưới.')}
${ul(`<li><b>Quan sát:</b> ghi số chỉ mỗi lực kế ở từng góc, so với ${m('P')}.</li>`)}
<table class="gon" style="text-align:center"><tr><th style="width:34mm;text-align:left">${al} (độ)</th><th>30</th><th>90</th><th>150</th></tr>
<tr><th style="text-align:left">${m('T')} mỗi dây (N)</th><td></td><td></td><td></td></tr>
<tr><th style="text-align:left">${m('T')} so với ${m('P')}</th><td></td><td></td><td></td></tr></table>
${ulv('<li><b>Rút ra:</b> hai lực căng cộng theo quy tắc nào thì đỡ được vật? Mỗi dây có luôn gánh đúng một nửa trọng lượng không?</li>', 3)}
<h3><i>5</i>Ý tưởng: lực kế 3 đo lực tổng hợp</h3>${tag('1·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div><ul style="margin-top:0">
<li>${m('\\vec F_1')}, ${m('\\vec F_2')} của lực kế 1, 2 cùng đặt lên <b>nút O</b>: tổng hợp bằng quy tắc hình bình hành, đường chéo qua O là ${m('\\vec F')}.</li>
<li>Nút O đứng yên nên ${m('\\vec F_3')} của lực kế 3 cân bằng với ${m('\\vec F')}: ${u('\\vec F+\\vec F_3=\\vec 0')}, cùng độ lớn, cùng phương, ngược chiều.</li>
</ul></div>${H.boTri()}</div>
${ul(`<li>Vậy ${F3} là lực tổng hợp <b>đo được</b>; ${Fv} đo từ hình bình hành là lực tổng hợp <b>vẽ</b>.</li>`)}
<div class="fx"><div class="ten">Độ lớn lực tổng hợp của hai lực đồng quy</div>
<div class="fxl">${m('F=\\sqrt{F_1^2+F_2^2+2F_1F_2\\cos\\alpha}')}</div>
<ul class="dn"><li><span class="ky">${m('F')}</span><span>độ lớn lực tổng hợp (N)</span></li><li><span class="ky">${m('F_1,F_2')}</span><span>độ lớn hai lực thành phần (N)</span></li><li><span class="ky">${al}</span><span>góc giữa hai lực, đo ở nút O (độ)</span></li></ul></div>
<table class="gon"><tr><th style="width:44mm">Dụng cụ</th><th>Để làm gì · độ chia</th></tr>
<tr><td>Giá đỡ, bảng giấy</td><td>Treo lực kế, đánh dấu phương các dây</td></tr>
<tr><td>Ba lực kế ${N(5)}</td><td>Đọc ${F1}, ${F2}, ${F3}; độ chia ${N('0{,}1')}</td></tr>
<tr><td>Dây mảnh, nút O</td><td>Nối ba lực kế với nhau</td></tr>
<tr><td>Vật nặng</td><td>Móc vào lực kế 3, kéo nút O xuống</td></tr>
<tr><td>Thước, thước đo độ</td><td>Vẽ hình; chia ${u('1\\ \\mathrm{mm}')} và ${deg(1)}</td></tr>
<tr><td>Thanh nhẹ AB, vật ${N('3{,}0')}</td><td>Thí nghiệm hai lực song song (mục Hai lực song song cùng chiều)</td></tr></table>
${ul(`<li><b>Trước khi đo:</b> chỉnh số 0 từng lực kế ở đúng tư thế dùng; nhìn thẳng mặt chỉ; chấm hai điểm trên mỗi dây để đánh dấu phương.</li>`)}
${foot(1)}</section>

<!-- TRANG 2: thí nghiệm ba lực kế, xử lí số liệu, lần vượt Δ, hai lực song song -->
<section class="page">
${head('THÍ NGHIỆM · XỬ LÍ SỐ LIỆU')}
<h3><i>1</i>Thí nghiệm: ba lực kế</h3>${tag('2·1')}
${ul(`<li><b>Làm:</b> buộc ba dây vào nút O; lực kế 1, 2 móc vào hai chốt trên giá, lực kế 3 treo vật. Đợi O đứng yên, chấm phương từng dây lên bảng giấy, đọc ${F1}, ${F2}, ${F3}.</li>`)}
${ul(`<li>Lấy giấy ra, nối các chấm qua O, đo góc ${al} giữa hai dây. Làm 3 lần, đổi vị trí hai chốt hoặc đổi vật.</li>`)}
${qr(vid('tn-l10-thuchanhthl-01-20261127'), 'Video: ba lực kế giữ nút dây', `Nhìn vào: so ${Fv} vẽ được với số chỉ lực kế 3.`)}
${ul('<li><b>Quan sát</b> (số liệu minh hoạ):</li>')}
<table class="gon" style="text-align:center"><tr><th style="width:14mm">Lần</th><th>${F1} (N)</th><th>${F2} (N)</th><th>${al}</th><th>${F3} (N)</th></tr>
<tr><td>1</td><td>1,6</td><td>2,1</td><td>80°</td><td>2,9</td></tr>
<tr><td>2</td><td>2,0</td><td>2,0</td><td>60°</td><td>3,5</td></tr>
<tr><td>3</td><td>1,4</td><td>1,6</td><td>110°</td><td>2,1</td></tr></table>
${ul(`<li><b>Rút ra:</b> vẽ hình bình hành theo ${tx}, đo đường chéo rồi đổi ra ${Fv}. Lần 2: mỗi cạnh ${u('\\dfrac{2{,}0}{0{,}5}=4{,}0\\ \\mathrm{cm}')}, hợp góc ${deg(60)} (hình thoi); chéo đo được ${cm('6{,}9')}, nên ${Fv} ${u('=6{,}9\\cdot0{,}5\\approx3{,}45\\ \\mathrm N')}.</li>`)}
${ul(`<li><b>Phương án SGK:</b> hai lực kế kéo dây cao su tới điểm đánh dấu (ghi ${F1}, ${F2}, ${al}); một lực kế kéo về đúng điểm ấy cho ${m('F_{tn}')}; tính ${m('F_{lt}')} theo công thức, so hai khoảng ${u('\\overline F\\pm\\Delta F')}.</li>`)}
<div class="tt-ly"><ul style="margin-top:0"><li><b>Mẫu bảng báo cáo</b> (phương án SGK); cuối bảng ghi ${u('\\overline F_{tn}\\pm\\Delta F_{tn}')} và ${u('\\overline F_{lt}\\pm\\Delta F_{lt}')}, hai khoảng chồng lên nhau thì phù hợp quy tắc.</li></ul>
<table class="gon" style="text-align:center"><tr><th style="width:14mm">Lần</th><th>${F1} (N)</th><th>${F2} (N)</th><th>${al}</th><th>${m('F_{tn}')} (N)</th><th>${m('F_{lt}')} (N)</th></tr>
${[1, 2, 3].map((i) => `<tr><td style="height:7mm">${i}</td><td></td><td></td><td></td><td></td><td></td></tr>`).join('')}</table></div>
${ktn([3])}
<h3><i>2</i>Xử lí số liệu: so ${Fv} với ${F3}</h3>${tag('2·2')}
<div class="fx"><div class="ten">Độ lệch và sai số do lực kế</div>
<div class="fxl">${m('\\begin{aligned}\\delta&=|F_{\\mathrm{ve}}-F_3|\\\\ \\Delta&=\\Delta F_1+\\Delta F_2+\\Delta F_3\\end{aligned}')}</div>
<div>Hợp quy tắc hình bình hành trong sai số khi ${u('\\delta\\le\\Delta')}. ${dl} tính bằng niutơn, không phải phần trăm.</div></div>
${ul(`<li>Mỗi lực kế sai ${u('\\Delta F=0{,}1\\ \\mathrm N')} (một độ chia): ${u('\\Delta=0{,}3\\ \\mathrm N')}, chưa tính sai số vẽ.</li>`)}
${ul('<li>Điền các ô trống (chéo đo trên hình vẽ của nhóm):</li>')}
<table class="gon" style="text-align:center"><tr><th style="width:14mm">Lần</th><th>Chéo (cm)</th><th>${Fv} (N)</th><th>${dl} (N)</th><th>${m('\\delta\\le\\Delta')}?</th></tr>
<tr><td>1</td><td>5,7</td><td></td><td></td><td></td></tr>
<tr><td>2</td><td>6,9</td><td>3,45</td><td>0,05</td><td>có</td></tr>
<tr><td>3</td><td>3,5</td><td></td><td></td><td></td></tr></table>
${ktn([4])}
<h3><i>3</i>Một lần vượt ${Dl}: kiểm gì trước?</h3>${tag('2·3')}
${ul(`<li>${dl} vượt ${Dl} thì tìm nguyên nhân hệ thống trước (số 0, góc, phương dây), chưa vội nói quy tắc sai.</li>`)}
${ulv(`<li>Ở lần có ${dl} vượt ${Dl}, nhóm đã thay lực kế 3 mà chưa chỉnh số 0: treo thẳng đứng, chưa móc vật, nó chỉ ${N('0{,}3')}. Tính ${F3} sau khi trừ số lệch và ${dl} mới, rồi kết luận.</li>`, 3)}
<h3><i>4</i>Hai lực song song cùng chiều</h3>${tag('2·4')}
<div class="fx"><div class="ten">Hợp lực của hai lực song song cùng chiều</div>
<div class="fxl">${m('F=F_A+F_B,\\qquad F_Ad_A=F_Bd_B')}</div>
<div>Đường tác dụng của ${m('\\vec F')} đi qua điểm chia trong AB; ${m('d_A')}, ${m('d_B')} là khoảng cách từ điểm đó tới A, B.</div></div>
${ul(`<li><b>Làm:</b> thanh nhẹ AB dài ${cm(60)} nằm ngang, hai đầu treo vào hai lực kế thẳng đứng; treo vật ${u('P=3{,}0\\ \\mathrm N')} cách A một đoạn ${m('d_A')}; làm 3 vị trí.</li>`)}
${qr('https://www.youtube.com/watch?v=g_7nCKpg89U', 'Video: thí nghiệm thật, hai lực song song cùng chiều', 'Nhìn vào: hai lực kế chỉ bao nhiêu khi treo vật?')}
${ul('<li><b>Quan sát</b> (số liệu minh hoạ): điền các ô trống.</li>')}
<table class="gon" style="text-align:center"><tr><th style="width:34mm;text-align:left">${m('d_A')} (cm)</th><th>12</th><th>30</th><th>48</th></tr>
<tr><th style="text-align:left">${m('F_A')} ; ${m('F_B')} (N)</th><td></td><td>1,5 ; 1,5</td><td></td></tr>
<tr><th style="text-align:left">${m('F_Ad_A')} ; ${m('F_Bd_B')}</th><td></td><td>45 ; 45</td><td></td></tr></table>
${ktn([5])}
${foot(2)}</section>

<!-- TRANG 3: ba bẫy, bài toán mẫu, đời sống -->
<section class="page">
${head('BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy của bài này</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Lực kế chưa chỉnh số 0 cũng không sao.”</b> Số 0 lệch cộng vào mọi lần đọc, lệch cùng một phía (sai số hệ thống); đo nhiều lần cũng không hết. Chỉnh số 0 ở đúng tư thế dùng; không chỉnh được thì ghi số lệch để trừ.</span></div>
<div class="fig-side" style="grid-template-columns:1fr 44mm"><div class="trap"><span><b>“Góc nào cũng là ${al}.”</b> ${al} đo ở nút O giữa hai dây, không phải góc giữa dây với phương thẳng đứng. Vẽ nối đuôi thì góc trong tam giác là ${u('180^\\circ-\\alpha')}; công thức vẫn thay ${al}. Kiểm: ${u('\\alpha=0^\\circ')} cho ${u('F=F_1+F_2')}, ${u('\\alpha=180^\\circ')} cho ${u('F=|F_1-F_2|')}.</span></div>${sm(H.gocAlpha(), 44)}</div>
<div class="trap"><span><b>“Chỉ cần so độ lớn.”</b> Đường chéo phải nằm trên phương dây lực kế 3 (kéo dài qua O). Chéo lệch phương nhiều: nghi nút O chưa đứng yên hoặc chấm phương sai.</span></div></div>
${ktn([6])}
${ktn([7])}
${ktn([8])}
<h3><i>2</i>Bài toán mẫu: kết luận một lần đo</h3>${tag('3·2')}
${ul(`<li>Lực kế 1 chỉ ${u('F_1=1{,}8\\ \\mathrm N')}, lực kế 2 chỉ ${u('F_2=2{,}4\\ \\mathrm N')}, hai dây vuông góc; lực kế 3 chỉ ${u('F_3=3{,}1\\ \\mathrm N')}. ${tx[0].toUpperCase() + tx.slice(1)}; ${sai}. Tính hai cạnh, đường chéo, ${Fv}, ${dl}, ${Dl} rồi kết luận.</li>`)}
${ul(`<li><b>Cạnh:</b> ${u('\\dfrac{1{,}8}{0{,}5}=3{,}6\\ \\mathrm{cm}')} và ${u('\\dfrac{2{,}4}{0{,}5}=4{,}8\\ \\mathrm{cm}')}. <b>Chéo</b> (hình chữ nhật): ${u('\\sqrt{3{,}6^2+4{,}8^2}=6{,}0\\ \\mathrm{cm}')}, nên ${Fv} ${u('=3{,}0\\ \\mathrm N')}.</li>`)}
${ul(`<li><b>So:</b> ${u('\\delta=|3{,}0-3{,}1|=0{,}1\\ \\mathrm N')}; ${u('\\Delta=3\\cdot0{,}1=0{,}3\\ \\mathrm N')}. ${u('\\delta<\\Delta')}: hợp quy tắc hình bình hành trong sai số.</li>`)}
${ul(`<li><b>Kiểm:</b> ${u('\\sqrt{1{,}8^2+2{,}4^2}=3{,}0\\ \\mathrm N')} khớp số vẽ; ${m('\\vec F')} hướng lên, ${m('\\vec F_3')} hướng xuống.</li>`)}
${ulv(`<li><b>Điền bước còn thiếu:</b> cùng cách làm với ${u('F_1=1{,}5\\ \\mathrm N')}, ${u('F_2=2{,}0\\ \\mathrm N')}, hai dây vuông góc, ${u('F_3=2{,}6\\ \\mathrm N')}. Hai cạnh, đường chéo, ${Fv}, ${dl}; kết luận.</li>`, 3)}
${ulv(`<li><b>Thử sức:</b> hai cạnh vẽ ${cm('3{,}0')} và ${cm('5{,}0')} hợp góc ${deg(60)}, đo chéo được ${cm('7{,}0')}. Tính ${Fv}, rồi kiểm lại bằng công thức.</li>`, 1)}
${ktn([9])}
<h3><i>3</i>Đời sống</h3>
${ul(`<li><b>Dây phơi, võng:</b> kéo căng gần như nằm ngang thì ${al} gần ${deg(180)}, lực căng mỗi dây lớn hơn trọng lượng nhiều lần; vì vậy dây phơi luôn hơi võng.</li>`)}
${ul(`<li><b>Hai người kéo xe đẩy</b> bằng hai dây lệch nhau góc ${al}: hợp lực nhỏ hơn ${u('F_1+F_2')}.</li>`)}
${ul('<li><b>Chiếc diều:</b> lực căng dây, trọng lực và lực của gió cân bằng; tổng hợp hai lực là cách tìm lực còn lại.</li>')}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell, 6 câu theo 3 ô Chốt mục + 3 câu Trả bài) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Hai lực đồng quy được tổng hợp bằng quy tắc nào? Viết công thức độ lớn.', 4)}
${cot('<b>2.</b> Vì sao lực kế 3 đo trực tiếp được lực tổng hợp?', 3)}
${cot('<b>3.</b> Trình tự đo gồm những bước nào?', 4)}
${cot(`<b>4.</b> Vẽ hình bình hành thế nào để ra ${Fv}?`, 3)}
${cot(`<b>5.</b> Khi nào kết luận “hợp quy tắc trong sai số”? ${dl} vượt ${Dl} thì kiểm những gì?`, 4)}
${cot('<b>6.</b> Hợp lực của hai lực song song cùng chiều: độ lớn và vị trí đường tác dụng?', 3)}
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
${thuThach([
    ['★', `${u('F_1=2{,}4\\ \\mathrm N')}, ${u('F_2=0{,}7\\ \\mathrm N')}, hai dây vuông góc. Lực kế 3 chỉ bao nhiêu?`, 2],
    ['★★', `${u('F_1=F_2=1{,}5\\ \\mathrm N')} và lực kế 3 cũng chỉ ${N('1{,}5')}. Tính góc ${al} giữa hai dây.`, 4],
    ['★★★', `Một nhóm làm 3 lần, cả ba lần ${Fv} đều lớn hơn ${F3} chừng ${N('0{,}2')} và đều có ${u('\\delta\\le\\Delta')}. Đã kết luận được quy tắc đúng chưa? Đề xuất nguyên nhân và cách kiểm.`, 5],
  ])}
<h3><i>3</i>Mô phỏng PhET</h3>
${phet([['vector-addition', 'Cộng vectơ', wl('Hai vectơ vuông góc: độ dài tổng bằng tổng độ dài?', 1) + wl('Hợp lực lớn nhất khi góc bằng:', 1) + wl('Hợp lực nhỏ nhất khi góc bằng:', 1)]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Hai lực vuông góc: dựng hình, tính ${Fv}, so với ${F3} ★</h3>${tag('7·1')}
${vd('Phần II', `Lực kế 1 chỉ ${u('F_1=0{,}9\\ \\mathrm N')}, lực kế 2 chỉ ${u('F_2=1{,}2\\ \\mathrm N')}, hai dây vuông góc; lực kế 3 chỉ ${u('F_3=1{,}6\\ \\mathrm N')}. ${tx[0].toUpperCase() + tx.slice(1)}; ${sai}.`
  + p2([`Cạnh vẽ biểu diễn ${F1} dài ${cm('1{,}8')}.`,
        `Đường chéo của hình bình hành dài ${cm('3{,}0')}.`,
        `${Fv} lớn hơn ${F3}.`,
        `Lần đo này hợp quy tắc hình bình hành trong sai số.`]), 4)}
${tl1(`Lực kế 1 chỉ ${N('0{,}6')}, lực kế 2 chỉ ${N('0{,}8')}, hai dây vuông góc; lực kế 3 chỉ ${N('1{,}2')}; ${tx}. Độ lệch ${dl} giữa ${Fv} và ${F3} là`
  + p1([N('0{,}4'), N('0{,}2'), N('0{,}6'), N('0{,}1')]), 1)}
${tl('Phần III', `Lực kế 1 chỉ ${N('0{,}8')}, lực kế 2 chỉ ${N('1{,}5')}, hai dây vuông góc; ${tx}. Đường chéo của hình bình hành cần vẽ dài bao nhiêu ${m('\\mathrm{cm}')}?`, lines(2) + p3())}
<h3><i>2</i>Dạng 2 · Góc ${al} bất kì: công thức, chéo đo được, độ lệch ★★</h3>${tag('7·2')}
${vd('Phần II', `${u('F_1=2{,}0\\ \\mathrm N')}, ${u('F_2=3{,}0\\ \\mathrm N')}, góc giữa hai dây ở nút O là ${u('\\alpha=60^\\circ')}. Đường chéo vẽ đo được ${cm('8{,}7')} (${tx}); lực kế 3 chỉ ${u('F_3=4{,}5\\ \\mathrm N')}; ${sai}.`
  + p2([`Cạnh vẽ biểu diễn ${F2} dài ${cm('6{,}0')}.`,
        `Lực tổng hợp tính bằng công thức xấp xỉ ${N('4{,}4')}.`,
        `Độ lệch giữa ${Fv} và ${F3} là ${N('0{,}15')}.`,
        `Lần đo này chưa hợp quy tắc, vì ${dl} lớn hơn sai số ${N('0{,}1')} của một lực kế.`]), 4)}
${tl1(`Hai lực ${u('F_1=F_2=1{,}0\\ \\mathrm N')} đồng quy, góc giữa hai dây ở nút O là ${deg(60)}. Lực tổng hợp có độ lớn xấp xỉ`
  + p1([N('2{,}0'), N('1{,}0'), N('1{,}7'), N('1{,}4')]), 1)}
${tl('Phần III', `Hai lực ${u('F_1=1{,}2\\ \\mathrm N')}, ${u('F_2=2{,}0\\ \\mathrm N')} đồng quy, góc giữa hai dây ở nút O là ${deg(120)}. Lực tổng hợp tính theo công thức bằng bao nhiêu ${m('\\mathrm N')} (làm tròn kết quả đến hàng phần trăm)?`, lines(3) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Hiệu chỉnh số 0 của lực kế rồi kết luận ★★</h3>${tag('8·1')}
${vd('Phần II', `${u('F_1=2{,}4\\ \\mathrm N')}, ${u('F_2=3{,}2\\ \\mathrm N')}, hai dây vuông góc. Nhóm thay lực kế 3 khác mà chưa chỉnh số 0: lực kế đọc ${N('4{,}4')}; treo thẳng, chưa móc vật thì nó chỉ ${N('0{,}3')}. ${tx[0].toUpperCase() + tx.slice(1)}; ${sai}.`
  + p2([`${Fv} bằng ${N('4{,}0')}.`,
        `Dùng số đọc ${N('4{,}4')} thì ${u('\\delta=0{,}4\\ \\mathrm N')}, vượt ${Dl}.`,
        `${F3} sau khi hiệu chỉnh số 0 là ${N('4{,}7')}.`,
        'Sau khi hiệu chỉnh số 0, lần đo hợp quy tắc hình bình hành trong sai số.']), 4)}
${tl('Phần II', `${u('F_1=1{,}0\\ \\mathrm N')}, ${u('F_2=2{,}4\\ \\mathrm N')}, hai dây vuông góc. Lực kế 3 đọc ${N('3{,}1')}; chưa móc vật nó chỉ ${N('0{,}4')}. ${tx[0].toUpperCase() + tx.slice(1)}; ${sai}.`
  + p2([`${Fv} bằng ${N('2{,}6')}.`,
        `Dùng số đọc ${N('3{,}1')} thì ${dl} nhỏ hơn ${Dl}.`,
        `${F3} sau khi hiệu chỉnh số 0 là ${N('2{,}7')}.`,
        'Số 0 lệch là sai số ngẫu nhiên, đo nhiều lần rồi lấy trung bình sẽ hết.']), lines(3))}
<h3><i>4</i>Dạng 4 · Hai dây treo vật: lực căng phụ thuộc góc ${al} ★★★</h3>${tag('8·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Vật nặng ${N('3{,}0')} treo bằng hai dây giống hệt nhau, đối xứng; ${al} là góc giữa hai dây, ${m('T')} là lực căng mỗi dây. Hợp lực của hai dây cân bằng với trọng lực.</div>${sm(H.khungAnh('', 'vật'), 40)}</div>`
  + p2([`Khi ${u('\\alpha=60^\\circ')}, ${u('T\\approx1{,}73\\ \\mathrm N')}.`,
        `Khi ${u('\\alpha=120^\\circ')}, ${m('T')} bằng trọng lượng vật.`,
        `${al} càng lớn thì ${m('T')} càng nhỏ.`,
        `Dây chịu được tối đa ${N('4{,}0')} thì ${al} lớn nhất xấp xỉ ${deg(136)}.`]), 4)}
${tl1(`Vật nặng ${N('4{,}0')} treo bằng hai dây giống hệt nhau, đối xứng, hai dây vuông góc với nhau. Lực căng mỗi dây xấp xỉ`
  + p1([N('2{,}0'), N('2{,}8'), N('4{,}0'), N('5{,}7')]), 1)}
${tl('Phần III', `Vật nặng ${N('5{,}0')} treo bằng hai dây giống hệt nhau, đối xứng, góc giữa hai dây là ${deg(100)}. Lực căng mỗi dây là bao nhiêu ${m('\\mathrm N')} (làm tròn kết quả đến hàng phần mười)?`, lines(3) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Bài tổng hợp: từ số đọc tới kết luận</h3>${tag('9·1')}
${tl('Phần II · gộp dạng 1, 3', `Lực kế 1 chỉ ${N('2{,}1')}, lực kế 2 chỉ ${N('2{,}8')}, hai dây vuông góc. Lực kế 3 đọc ${N('3{,}9')}; treo thẳng, chưa móc vật thì nó chỉ ${N('0{,}3')}. ${tx[0].toUpperCase() + tx.slice(1)}; ${sai}.`
  + p2([`Hai cạnh vẽ dài ${cm('4{,}2')} và ${cm('5{,}6')}.`,
        `${Fv} bằng ${N('3{,}5')}.`,
        `Dùng số đọc ${N('3{,}9')} thì ${dl} vượt ${Dl}, nên quy tắc hình bình hành sai.`,
        `Sau khi trừ số 0 lệch, ${u('\\delta=0{,}1\\ \\mathrm N')}: hợp quy tắc trong sai số.`]), lines(6))}
${tl('Phần III · gộp dạng 2, 4', `Vật nặng ${N('6{,}0')} treo bằng hai dây giống hệt nhau, đối xứng; lực kế gắn trên mỗi dây đều chỉ ${N('4{,}2')}. Góc giữa hai dây bằng bao nhiêu độ (làm tròn kết quả đến hàng đơn vị)?`, lines(3) + p3())}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: B; 3,4 &nbsp;|&nbsp; D2: C; 1,74 &nbsp;|&nbsp; D3: a) Đúng · b) Sai · c) Đúng · d) Sai &nbsp;|&nbsp; D4: B; 3,9 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Đúng; 89</div>
${foot(9)}</section>`;
};
