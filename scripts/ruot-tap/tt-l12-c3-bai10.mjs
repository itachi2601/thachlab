// Bố cục TÓM TẮT cho ruột tập VL12 Bài 10 web · Lực từ. Cảm ứng từ (lesson 11) — theo mẫu bai14-tomtat.mjs (bài 17 VL12) và tt-l12-c3-bai9.mjs,
// brief BRIEF-tom-tat.md. Số bài in ở tiêu đề theo SGK KNTT (Bài 15 · Lực từ tác dụng lên dây dẫn mang dòng điện. Cảm ứng từ,
// docs/ra-soat-sgk-2026-12-17/L12-B.md); khoiTao bai: TOM_TAT ? 15 : 10.
// Nguồn: content/lesson-samples/l12-luc-tu-cam-ung-tu/theory.src.html (bản khớp SGK 17/12: định nghĩa 1 T, tàu đệm từ) + scripts/data/bai-tap-mau/11.json
// (6 dạng). Ngẫu lực từ (mục 4, dạng 6) và lực Lorentz (mục 6) ngoài SGK Bài 15: ghi nhãn "mở rộng". Hình: hinh-l12-c3-bai10.mjs (dùng lại hình bản cũ).
// Kiểm tra nhanh: câu 1–7 chép tl-quiz của bài; không in đáp án. Bài không có PhET → QR mở hai clip thí nghiệm của bài (lesson-clips, kiểm 200 ngày 18/12).
// Đáp số tự làm / tổng hợp tính bằng Python 18/12/2026 (x sang phải, y lên, z ra phía người nhìn; F = I·l × B):
//   D1 D (I xuống, B vào: (−y)×(−z) = +x, sang phải) · D2 A (I xuống, F sang trái ⇒ B ra) · D3 0,26 (0,40·3,0·0,25·sin120° = 0,2598 N)
//   · D4 60 (B = 4,5·10⁻³/(3,0·0,050·0,5) = 0,060 T = 60 mT) · D5 160 (dòng N→M, B vào: lực xuống; T = 0,10 + 0,20·1,2·0,25 = 0,16 N)
//   · D6 43 (M = 100·0,10·2,0·0,05²·sin60° = 0,0433 N·m)
//   · tổng hợp Đ Đ S Đ (dòng M→N, B ra: lực xuống; F = 0,15·3,0·0,20 = 0,090 N; T = 0,060 + 0,090 = 0,150 N; I0 = 0,060/(0,15·0,20) = 2,0 A).
//   Ví dụ (không in đáp án): D1 Đ S Đ S · D2 Đ S Đ Đ · D3 75 · D4 Đ S Đ Đ · D5 Đ S Đ Đ (I = 4,0 A, N→M; 80 − 48 = 32 mN) · D6 Đ Đ S Đ (1,2 N; 0,048 N·m; 0,024 N·m).
//   Bài toán mẫu: 0,02 N; 0,04 N; 0,02 N·m. Thử thách (theo web): 0,1 N; 1 T; 0,04 N·m.
import { hinhL12c3b10 as H } from './hinh-l12-c3-bai10.mjs';

export const traTT = 'bàn tay trái 1·1 · thí nghiệm dây treo 1·2 · độ lớn F 2·1 · cân dòng điện 2·2 · cảm ứng từ 2·3 · ngẫu lực 3·1 · nắm tay phải 3·2 · Lorentz 3·3 · bẫy 3·4 · bài toán mẫu 3·5 · dạng 1–3 → 7·1 · dạng 4–6 → 8·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag, off } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const P = (n) => n + off;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const u = (s, d) => nw(m(`${s}\\ \\mathrm{${d}}`));
  const dg = (s) => nw(m(`${s}^\\circ`));
  const vB = m('\\vec B'), vF = m('\\vec F');
  const RA = m('\\odot'), VAO = m('\\otimes');
  const g10 = nw(m('g=10\\ \\mathrm{m/s^2}'));
  const huong = 'Các hướng lên, xuống, sang trái, sang phải là hướng trong mặt phẳng hình; ' + RA + ' hướng ra phía người nhìn, ' + VAO + ' hướng vào mặt phẳng hình.';
  const KTN = {
    1: { de: 'Dây vuông góc với đường sức từ. Lực từ lên dây có phương', ops: ['trùng phương đoạn dây.', 'trùng phương đường sức từ.', `hợp với đoạn dây một góc ${dg('45')}.`, 'vuông góc với cả dây và đường sức.'], doc: true },
    2: { de: 'Về thí nghiệm cân dòng điện ở trên, phát biểu nào <b>sai</b>?', ops: ['Có dòng thì cân đổi số chỉ; đảo chiều dòng thì đổi ngược lại.', `Lực từ lên dây có độ lớn ${m('\\Delta m\\cdot g')} (${m('\\Delta m')}: độ đổi số chỉ cân).`, 'Dây bị đẩy lên nên nam châm cũng bị kéo lên, cân chỉ giảm.', 'Cân không cho biết từ trường có đều dọc theo đoạn dây hay không.'], doc: true },
    3: { de: 'Phát biểu nào đúng về vectơ cảm ứng từ tại một điểm?', ops: ['Chiều từ cực nam sang cực bắc của nam châm thử.', 'Chiều từ cực bắc sang cực nam của nam châm thử.', 'Cùng phương với dòng điện chạy gần điểm đó.', 'Độ lớn tăng theo cường độ dòng điện thử.'], doc: true },
    4: { de: 'Vì sao ngẫu lực từ làm khung quay mà không đẩy cả khung đi?', ops: ['Khung nhẹ nên chỉ quay mà không dịch chuyển.', 'Khung kín không chịu lực từ.', 'Hợp lực bằng 0 nhưng mômen khác 0.', 'Hai lực cùng chiều hợp thành ngẫu lực.'], doc: true },
    5: { de: `Ống dây nằm ngang. Nhìn từ đầu bên phải vào ống, dòng điện trong các vòng chạy ngược chiều kim đồng hồ. Trong lòng ống, ${vB} hướng`, ops: ['dọc trục, sang trái (ra xa người nhìn).', 'dọc trục, sang phải (về phía người nhìn).', 'theo vòng tròn quanh trục ống, như dây thẳng.', 'bằng 0 vì các vòng triệt tiêu nhau.'], doc: true },
    6: { de: `Electron chuyển động tròn đều trong từ trường đều. Tăng tốc độ gấp đôi (vẫn vuông góc đường sức) thì bán kính ${m('r')} và chu kì ${m('T')}:`, ops: [`${m('r')} không đổi, ${m('T')} giảm một nửa.`, `${m('r')} tăng gấp đôi, ${m('T')} tăng gấp đôi.`, `${m('r')} giảm một nửa, ${m('T')} không đổi.`, `${m('r')} tăng gấp đôi, ${m('T')} không đổi.`], doc: true },
    7: { de: `Dây dài ${u('5', 'cm')} mang dòng ${u('2', 'A')}, vuông góc đường sức, lực từ đo được ${u('0{,}01', 'N')}. Tăng dòng lên ${u('4', 'A')} thì ${m('B')}`, ops: [`không đổi, vẫn bằng ${u('0{,}1', 'T')}.`, `tăng gấp đôi, thành ${u('0{,}2', 'T')}.`, `giảm một nửa, còn ${u('0{,}05', 'T')}.`, 'không xác định được vì thiếu chiều dài.'], doc: true },
  };
  const ktn = ktnTu(KTN);
  const fsd = (w, txt, fig) => `<div class="fig-side" style="grid-template-columns:1fr ${w}mm"><div>${txt}</div>${fig}</div>`;
  const gT = (html) => html.replace('class="tl gian"', 'class="tl gian" data-gian="16"');
  const gi = (n, html) => html.replace('class="mau gian"', `class="mau gian" data-gian="${n}"`);

  return `
<!-- TRANG 1: mục tiêu, dự đoán, lực từ lên đoạn dây, thí nghiệm dây treo -->
<section class="page">
${head('BÀI 15 · LỰC TỪ · CẢM ỨNG TỪ', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu <b>điểm đặt, phương, chiều</b> của lực từ lên đoạn dây; dùng quy tắc <b>bàn tay trái</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Tính độ lớn lực từ; nêu <b>cảm ứng từ</b> ${m('B')} và đơn vị tesla</div>
<div style="margin:.3mm 0"><span class="ck"></span>Giải thích vì sao khung dây <b>quay</b>; tìm chiều đường sức bằng quy tắc <b>nắm tay phải</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Mô tả chuyển động của hạt mang điện bay vuông góc với đường sức (mở rộng)</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 38mm"><div>
<p style="margin:0 0 1mm">Màng loa rung nhờ cuộn dây mang dòng điện đặt sát nam châm: dây bị đẩy. Đặt đoạn dây mang dòng điện <b>song song</b> với đường sức từ thì lực từ lên dây</p>
<div class="opt"><span class="b">A</span><span>lớn nhất</span></div>
<div class="opt"><span class="b">B</span><span>bằng 0</span></div>
<div class="opt"><span class="b">C</span><span>khác 0 nhưng nhỏ nhất</span></div>
<div class="opt"><span class="b">D</span><span>chỉ bằng 0 khi dây vuông góc đường sức</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.kheDuDoan()}</div>
<h3><i>3</i>Lực từ tác dụng lên đoạn dây mang dòng điện</h3>${tag('1·1')}
<div class="tt-ly"><ul>
<li><b>Điểm đặt:</b> trung điểm của đoạn dây.</li>
<li><b>Phương:</b> vuông góc với mặt phẳng chứa đoạn dây và ${vB} (cảm ứng từ, hướng dọc đường sức; xem mục Cảm ứng từ).</li>
<li><b>Kí hiệu:</b> ${VAO} hướng vào, ${RA} hướng ra mặt phẳng hình.</li>
</ul>
<div class="chot"><div class="nhan">Quy tắc bàn tay trái (chiều lực từ)</div>Mở bàn tay trái cho ${vB} đâm vào lòng bàn tay, bốn ngón theo chiều dòng điện ${m('I')}: ngón cái dựng vuông góc chỉ chiều ${vF}.</div>
</div>
<h3><i>4</i>Thí nghiệm: dây treo giữa hai cực nam châm</h3>${tag('1·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> treo dây nhôm mảnh nằm ngang giữa hai cực nam châm chữ U, nối nguồn một chiều ${nw('3–6 V')} qua ${nw('khoá K.')}</li>
<li><b>Thấy:</b> đóng mạch thì dây lệch; đảo chiều dòng thì dây lệch ngược lại; xoay cho dây song song đường sức thì dây đứng yên.</li>
<li><b>Rút ra:</b> lực từ có khi dây không song song đường sức; chiều lực đổi theo chiều dòng điện.</li>
</ul></div>${H.dayTreo()}</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: độ lớn lực từ, cân dòng điện, cảm ứng từ -->
<section class="page">
${head('ĐỘ LỚN LỰC TỪ · CẢM ỨNG TỪ')}
<h3><i>1</i>Độ lớn lực từ (định luật Ampe)</h3>${tag('2·1')}
<div class="tt-ly">
<div class="fx"><div class="ten">Lực từ lên đoạn dây thẳng trong từ trường đều</div>
<div class="fxl">${m('F=B\\,I\\,l\\sin\\alpha')}</div>
<ul class="dn"><li><span class="ky">${m('F')}</span><span>lực từ (N)</span></li><li><span class="ky">${m('B')}</span><span>cảm ứng từ (T)</span></li><li><span class="ky">${m('I')}</span><span>cường độ dòng điện (A)</span></li><li><span class="ky">${m('l')}</span><span>chiều dài đoạn dây trong từ trường (m)</span></li><li><span class="ky">${m('\\alpha')}</span><span>góc giữa đoạn dây và ${vB}</span></li></ul></div>
<ul><li>Dây vuông góc đường sức: ${nw(m('F_{\\max}=BIl'))}. Dây song song đường sức (${dg('0')} hoặc ${dg('180')}): ${nw(m('F=0'))}.</li></ul>
</div>
<h3><i>2</i>Thí nghiệm: cân dòng điện</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> nam châm chữ U đặt trên cân điện tử; dây MN kẹp trên giá riêng, phần trong khe dài ${u('l=5{,}0', 'cm')}, ${u('I=2{,}0', 'A')}. Xoay giá cho dây hợp với ${vB} các góc khác nhau, ghi độ tăng số chỉ cân ${m('\\Delta m')}.</li>
<li>Lực từ đẩy dây lên; dây đẩy nam châm xuống một lực cùng độ lớn (lực – phản lực) nên cân tăng: ${nw(m('F=\\Delta m\\cdot g'))}.</li>
</ul></div>${H.canDong()}</div>
<div class="tt-ly"><table class="gon"><tr><th>Góc ${m('\\alpha')}</th><th>${dg('90')}</th><th>${dg('60')}</th><th>${dg('30')}</th><th>${dg('0')}</th></tr>
<tr><td>${m('\\Delta m')} (g)</td><td>1,03</td><td>0,87</td><td>0,52</td><td>0,00</td></tr>
<tr><td>${m('\\sin\\alpha')}</td><td>1</td><td>0,866</td><td>0,500</td><td>0</td></tr>
<tr><td>${m('\\Delta m/\\sin\\alpha')} (g)</td><td>1,03</td><td>1,00</td><td>1,04</td><td>—</td></tr></table>
<ul><li><b>Rút ra:</b> tỉ số ${m('\\Delta m/\\sin\\alpha')} gần như không đổi, nên ${m('F')} tỉ lệ với ${m('\\sin\\alpha')}. Đảo chiều dòng ở ${dg('90')}: cân giảm 1,03 g.</li>
<li><b>Sai số:</b> dây lệch khỏi vuông góc vài độ làm ${m('B')} tính ra nhỏ hơn thật; từ trường lan ra ngoài mép má cực làm ${m('B')} tính ra lớn hơn thật. Đo cả hai chiều dòng, lấy trung bình, lặp lại 3 lần.</li></ul></div>
${ktn([2])}
<h3><i>3</i>Cảm ứng từ</h3>${tag('2·3')}
<div class="tt-ly"><ul>
<li>${vB} là vectơ đặc trưng cho từ trường về mặt tác dụng lực. <b>Phương:</b> phương của nam châm thử nằm cân bằng tại điểm đó. <b>Chiều:</b> từ cực nam sang cực bắc của nam châm thử.</li>
</ul>
<div class="fx"><div class="ten">Độ lớn cảm ứng từ</div>
<div class="fxl">${m('B=\\dfrac{F}{I\\,l\\sin\\alpha}')}</div>
<div class="fxg">Đơn vị tesla (T): ${nw(m('1\\ \\mathrm T=1\\ \\mathrm{N/(A\\cdot m)}'))}.</div></div>
<ul><li><b>1 tesla</b> là cảm ứng từ của từ trường đều tác dụng lực 1 N lên mỗi mét dây mang dòng 1 A đặt vuông góc với đường sức.</li>
<li><b>Mốc so:</b> Trái Đất cỡ ${u('5\\cdot10^{-5}', 'T')}; khe nam châm chữ U cỡ ${u('0{,}1', 'T')}; máy chụp cộng hưởng từ (MRI) 1,5–3 T.</li></ul></div>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: ngẫu lực, nắm tay phải, Lorentz, bẫy, bài toán mẫu -->
<section class="page">
${head('NGẪU LỰC TỪ · NẮM TAY PHẢI · LỰC LORENTZ')}
<h3><i>1</i>Lực từ lên khung dây: ngẫu lực từ (mở rộng)</h3>${tag('3·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li>Hai cạnh đối diện của khung chịu hai lực cùng độ lớn, ngược chiều, không cùng giá: <b>ngẫu lực từ</b>. Hợp lực bằng 0, khung quay quanh trục.</li>
<li><b>Thí nghiệm:</b> khung giấy 20 vòng dây, trục là hai kim khâu, đặt giữa hai cực nam châm, nối pin 1,5 V. Khung giật quay rồi dừng khi mặt khung vuông góc đường sức; đảo pin thì quay ngược. Đây là nguyên lí động cơ điện.</li>
</ul></div>${H.nguLuc()}</div>
<div class="tt-ly">
<div class="fx"><div class="ten">Mômen ngẫu lực từ lên khung ${m('N')} vòng</div>
<div class="fxl">${m('M=N\\,B\\,I\\,S\\sin\\theta\\qquad M_{\\max}=NBIS')}</div>
<ul class="dn"><li><span class="ky">${m('S')}</span><span>diện tích một vòng (${m('\\mathrm{m^2}')})</span></li><li><span class="ky">${m('\\theta')}</span><span>góc giữa ${vB} và pháp tuyến của mặt khung</span></li><li><span class="ky">${m('M')}</span><span>mômen ngẫu lực (${m('\\mathrm{N\\cdot m}')})</span></li></ul></div>
<ul><li>Mặt khung song song đường sức: ${m('M')} lớn nhất. Mặt khung vuông góc đường sức: ${nw(m('M=0'))}, khung dừng ở đó.</li></ul></div>
${ktn([4])}
<h3><i>2</i>Từ trường của dòng điện: quy tắc nắm tay phải</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 34mm"><div><ul style="margin-top:0">
<li><b>Dây thẳng dài:</b> đường sức là những đường tròn đồng tâm nằm trong mặt phẳng vuông góc với dây. Ngón cái tay phải theo chiều ${m('I')}, bốn ngón khum theo chiều đường sức.</li>
<li><b>Vòng dây, ống dây:</b> bốn ngón khum theo chiều ${m('I')}, ngón cái chỉ chiều ${vB} trong lòng. Trong lòng ống dây dài là từ trường đều.</li>
</ul></div>${H.dayThang()}</div>
<div class="tt-ly"><ul>
<li><b>Hai dòng điện song song:</b> cùng chiều thì hút nhau, ngược chiều thì đẩy nhau. Lí do: dây 2 nằm trong từ trường của dây 1 (nắm tay phải), lực lên dây 2 tìm bằng bàn tay trái.</li>
</ul></div>
${ktn([5])}
<h3><i>3</i>Lực từ lên hạt mang điện chuyển động: lực Lorentz (mở rộng)</h3>${tag('3·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li><b>Độ lớn:</b> ${nw(m('f=|q|\\,v\\,B\\sin\\alpha'))}, ${m('\\alpha')} là góc giữa ${m('\\vec v')} và ${vB}. <b>Phương:</b> vuông góc với cả ${m('\\vec v')} và ${vB}.</li>
<li><b>Chiều:</b> bàn tay trái, bốn ngón theo ${m('\\vec v')}; ngón cái chỉ chiều lực nếu ${m('q>0')}, với electron thì ngược lại.</li>
<li>Lực luôn vuông góc vận tốc nên không sinh công: tốc độ không đổi, chỉ hướng bay đổi.</li>
</ul></div>${H.lorentz()}</div>
<div class="tt-ly">
<div class="fx"><div class="ten">Hạt bay vuông góc đường sức: chuyển động tròn đều</div>
<div class="fxl">${m('r=\\dfrac{m\\,v}{|q|\\,B}\\qquad T=\\dfrac{2\\pi m}{|q|\\,B}')}</div></div>
<ul><li><b>Ví dụ:</b> electron ${u('v=2\\cdot10^{7}', 'm/s')} vuông góc ${u('B=2\\cdot10^{-3}', 'T')} quay tròn bán kính khoảng ${u('5{,}7', 'cm')}, chu kì khoảng ${u('1{,}8\\cdot10^{-8}', 's')}.</li></ul></div>
${ktn([6])}
<h3><i>4</i>Ba cái bẫy hay sập</h3>${tag('3·4')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>Quên kiểm tra dây song song đường sức.</b> Dây song song đường sức thì ${nw(m('F=0'))}, không cần tìm chiều. Gặp chữ “song song”, viết ngay ${nw(m('F=0'))}.</span></div>
<div class="trap"><span><b>Lẫn tay trái với tay phải.</b> Bàn tay trái tìm chiều lực ${vF}; nắm tay phải tìm chiều ${vB} do dòng điện sinh ra.</span></div>
<div class="trap"><span><b>Tưởng ${m('B')} phụ thuộc dòng điện thử.</b> ${m('B')} có sẵn ở chỗ đặt dây; tăng ${m('I')} thì ${m('F')} tăng, ${m('B')} không đổi.</span></div></div>
<div class="tt-ly"><table class="gon"><tr><th style="width:50%">Bàn tay trái: tìm chiều ${vF}</th><th>Nắm tay phải: tìm chiều ${vB}</th></tr>
<tr><td>${vB} đâm vào lòng bàn tay</td><td>Dây thẳng: ngón cái theo ${m('I')}, bốn ngón khum theo đường sức</td></tr>
<tr><td>Bốn ngón theo ${m('I')}; ngón cái chỉ ${vF}</td><td>Vòng dây, ống dây: bốn ngón khum theo ${m('I')}, ngón cái chỉ ${vB}</td></tr></table></div>
${ktn([7])}
<h3><i>5</i>Bài toán mẫu: đoạn dây trong từ trường của nam châm</h3>${tag('3·5')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div>
<p style="margin:0 0 1mm">Dây dài ${u('l=20', 'cm')} mang dòng ${u('I=2{,}5', 'A')} trong từ trường đều ${u('B=0{,}08', 'T')}; dây hợp đường sức góc ${dg('30')}. <b>a)</b> Tính lực từ lên đoạn dây. <b>b)</b> Xoay dây vuông góc đường sức: ${m('F')} bằng bao nhiêu? <b>c)</b> Thay bằng khung ${nw(m('4\\times5\\ \\mathrm{cm}'))}, ${m('N=50')} vòng, cùng dòng: tính ${m('M_{\\max}')}.</p>
</div>${H.dayXien()}</div>
<div class="tt-ly"><ul>
<li><b>Lời giải:</b> đổi ${nw(m('l=0{,}20\\ \\mathrm m'))}; góc trong công thức là góc giữa dây và đường sức, dùng ${m('\\sin')}.</li>
<li>a) ${m('F=0{,}08\\cdot2{,}5\\cdot0{,}20\\cdot\\sin30^\\circ=0{,}02\\ \\mathrm N')}.</li>
<li>b) ${m('F=0{,}08\\cdot2{,}5\\cdot0{,}20=0{,}04\\ \\mathrm N')}, gấp đôi câu a, đúng tỉ số ${m('\\sin90^\\circ/\\sin30^\\circ')}.</li>
<li>c) ${nw(m('S=0{,}04\\cdot0{,}05=2\\cdot10^{-3}\\ \\mathrm{m^2}'))}; ${m('M_{\\max}=50\\cdot0{,}08\\cdot2{,}5\\cdot2\\cdot10^{-3}=0{,}02\\ \\mathrm{N\\cdot m}')}.</li>
</ul></div>
<h3><i>6</i>Lực từ quanh ta</h3>
<div class="tt-ly"><ul>
<li><b>Loa, tai nghe:</b> dòng điện trong cuộn dây đổi chiều thì lực từ đổi chiều, màng loa rung.</li>
<li><b>Tàu đệm từ:</b> nam châm điện dưới thân tàu và dọc đường ray hút hoặc đẩy nhau, nâng tàu cách ray cỡ 1–10 cm nên gần như không có ma sát; dòng điện trong cuộn dây ở ray đổi chiều theo nhịp, lực từ kéo tàu tiến lên.</li>
</ul></div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Lực từ lên đoạn dây: điểm đặt, phương? Phát biểu quy tắc bàn tay trái.', 5)}
${cot('<b>2.</b> Viết công thức độ lớn lực từ. Khi nào lực từ lớn nhất, khi nào bằng 0?', 4)}
${cot('<b>3.</b> Cảm ứng từ: phương, chiều, độ lớn, đơn vị. Thế nào là 1 tesla?', 5)}
${cot('<b>4.</b> Vì sao khung dây có dòng điện quay trong từ trường? Viết công thức mômen.', 4)}
${cot('<b>5.</b> Quy tắc nắm tay phải cho dây thẳng, ống dây. Hai dòng song song hút hay đẩy?', 5)}
${cot(`<b>6.</b> Hạt mang điện bay vuông góc đường sức chuyển động thế nào? Viết ${m('r')}, ${m('T')}.`, 4)}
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
    ['★', `Dây dài ${u('10', 'cm')} mang dòng ${u('2', 'A')}, vuông góc đường sức, ${u('B=0{,}5', 'T')}. Tính lực từ.`, 2],
    ['★★', `Cũng dây đó, hợp đường sức ${dg('30')}, lực từ đo được ${u('0{,}1', 'N')}. Cảm ứng từ ${m('B')} bằng bao nhiêu?`, 2],
    ['★★★', `Khung 20 vòng, ${nw(m('S=25\\ \\mathrm{cm^2}'))}, dòng ${u('2', 'A')}, ${u('B=0{,}4', 'T')}. Tính mômen cực đại. Vì sao khung quay mà tâm khung không bị đẩy đi?`, 4],
  ])}
<h3><i>3</i>Video thí nghiệm của bài</h3>
${phet([
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l12-luctu-02-20261126.mp4', 'Dây dẫn giữa hai cực nam châm chữ U (48 giây)',
      '<div class="nd2">Dây lệch sang phải khi đóng mạch. Giữ nguyên cường độ, đảo chiều dòng điện.</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l12-luctu-03-20261126.mp4', 'Khung dây trong từ trường (49 giây)',
      '<div class="nd2">Khung 20 vòng nằm giữa hai cực, mặt khung song song đường sức; nối pin.</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 1)],
  ])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT (B3–B11, E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Bàn tay trái: chiều lực từ ★</h3>${tag('7·1')}
${gi(8, vd('Phần II', `Đoạn dây MN nằm ngang trong mặt phẳng hình, M bên trái, N bên phải, đặt trong từ trường đều có đường sức vuông góc với mặt phẳng hình, hướng ra (${RA}). Dòng điện chạy từ M đến N. ${huong}`
  + p2(['Lực từ lên dây vuông góc với dây và nằm trong mặt phẳng hình.',
        'Lực từ lên dây hướng lên.',
        'Đảo chiều dòng điện, giữ nguyên từ trường: lực từ hướng lên.',
        `Đảo đồng thời chiều dòng điện và chiều từ trường (${VAO}): lực từ hướng lên.`]), 3))}
${tl('Phần I', `Đoạn dây MN thẳng đứng trong mặt phẳng hình, M ở trên, N ở dưới, đặt trong từ trường đều có đường sức hướng vào mặt phẳng hình (${VAO}). Dòng điện chạy từ M đến N. Lực từ lên dây hướng`
  + p1(['lên.', 'xuống.', 'sang trái.', 'sang phải.']), chon())}
<h3><i>2</i>Dạng 2 · Ngược bàn tay trái: tìm chiều dòng điện ★★</h3>${tag('7·2')}
${gi(7, vd('Phần II', fsd(44, `Ba đoạn dây mang dòng điện trong từ trường đều, chịu lực từ ${vF} như hình. (a) Dây thẳng đứng, dòng chạy lên, lực sang phải, đường sức vuông góc mặt phẳng hình. (b) Dây vuông góc mặt phẳng hình, giữa hai cực: N bên trái, S bên phải; lực hướng xuống. (c) MN nằm ngang, đường sức hướng xuống, lực hướng vào (${VAO}).`, H.d2(''))
  + p2(['Ở (a), đường sức từ hướng ra phía người nhìn.',
        'Ở (b), dòng điện chạy ra khỏi mặt phẳng hình.',
        'Ở (c), dòng điện chạy từ M đến N.',
        'Trong cả ba trường hợp, lực từ vuông góc với dây.']), 4))}
${tl('Phần I', `Dây thẳng đứng nằm trong mặt phẳng hình, dòng điện chạy từ trên xuống, đặt trong một từ trường đều. Lực từ lên dây hướng sang trái. Đường sức từ hướng`
  + p1(['ra phía người nhìn.', 'vào mặt phẳng hình.', 'lên, dọc theo dây.', 'sang phải.']), chon())}
<h3><i>3</i>Dạng 3 · Tính lực từ ${m('F=BIl\\sin\\alpha')} ★</h3>${tag('7·3')}
${vd('Phần III', `Đoạn dây dẫn thẳng dài ${u('15', 'cm')} mang dòng điện ${u('4{,}0', 'A')}, đặt trong từ trường đều có cảm ứng từ ${u('0{,}25', 'T')}; dây hợp với đường sức từ góc ${dg('150')}. Lực từ tác dụng lên dây bằng bao nhiêu mN?`, 3)}
${tl('Phần III', `Đoạn dây dẫn thẳng dài ${u('25', 'cm')} mang dòng điện ${u('3{,}0', 'A')}, đặt trong từ trường đều có cảm ứng từ ${u('0{,}40', 'T')}; dây hợp với đường sức từ góc ${dg('120')}. Lấy ${nw(m('\\sin120^\\circ\\approx0{,}866'))}. Lực từ tác dụng lên dây bằng bao nhiêu niutơn? <i>(Kết quả làm tròn đến chữ số hàng phần trăm.)</i>`, lines(3) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>4</i>Dạng 4 · Tìm cảm ứng từ từ lực từ đo được ★★</h3>${tag('8·1')}
${vd('Phần II', `Đoạn dây dẫn thẳng dài ${u('12', 'cm')} có dòng điện ${u('2{,}5', 'A')}, đặt trong từ trường đều sao cho dây hợp với đường sức từ góc ${dg('30')}. Lực từ đo được là ${u('15', 'mN')}.`
  + p2([`Cảm ứng từ của từ trường là ${u('0{,}10', 'T')}.`,
        `Tăng dòng điện lên ${u('5{,}0', 'A')}, giữ nguyên dây và từ trường: cảm ứng từ tăng gấp đôi.`,
        `Tăng dòng điện lên ${u('5{,}0', 'A')}, giữ nguyên dây và từ trường: lực từ là ${u('30', 'mN')}.`,
        `Giữ dòng ${u('2{,}5', 'A')}, xoay dây vuông góc với đường sức: lực từ là ${u('30', 'mN')}.`]), 4)}
${tl('Phần III', `Đoạn dây dẫn thẳng dài ${u('5{,}0', 'cm')} có dòng điện ${u('3{,}0', 'A')}, hợp với đường sức của một từ trường đều góc ${dg('30')}. Lực từ đo được là ${u('4{,}5', 'mN')}. Cảm ứng từ của từ trường bằng bao nhiêu mT?`, lines(3) + p3())}
<h3><i>5</i>Dạng 5 · Dây treo cân bằng ★★★</h3>${tag('8·2')}
${vd('Phần II', fsd(40, `Đoạn dây đồng MN dài ${u('20', 'cm')}, khối lượng ${u('8{,}0', 'g')}, treo nằm ngang bằng hai sợi chỉ nhẹ (M bên trái, N bên phải), trong từ trường đều ${u('B=0{,}10', 'T')} có đường sức hướng ra (${RA}). Lấy ${g10}.`, H.d5(''))
  + p2(['Để lực căng hai sợi chỉ bằng 0, lực từ lên dây phải hướng lên.',
        'Để lực căng bằng 0, dòng điện phải chạy từ M đến N.',
        `Để lực căng bằng 0, cường độ dòng điện là ${u('4{,}0', 'A')}.`,
        `Giảm dòng điện còn ${u('2{,}4', 'A')}, giữ chiều: tổng lực căng hai sợi chỉ là ${u('32', 'mN')}.`]), 4)}
${tl('Phần III', `Đoạn dây MN dài ${u('25', 'cm')}, khối lượng ${u('10', 'g')}, treo nằm ngang bằng hai sợi chỉ nhẹ (M bên trái, N bên phải), trong từ trường đều ${u('B=0{,}20', 'T')} có đường sức hướng vào (${VAO}). Lấy ${g10}. Cho dòng điện ${u('1{,}2', 'A')} chạy từ N đến M. Tổng lực căng của hai sợi chỉ bằng bao nhiêu mN?`, lines(4) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>6</i>Dạng 6 · Khung dây, mômen ngẫu lực (mở rộng) ★★★</h3>${tag('9·1')}
${vd('Phần II', fsd(40, `Khung dây chữ nhật ABCD: ${u('AB=6{,}0', 'cm')}, ${u('BC=4{,}0', 'cm')}, ${m('N=50')} vòng, ${u('I=2{,}0', 'A')}, trong từ trường đều ${u('B=0{,}20', 'T')}. Mặt khung song song với đường sức, đường sức vuông góc với cạnh AB (hình nhìn dọc cạnh AB).`, H.d6(''))
  + p2(['Cạnh BC và cạnh DA không chịu lực từ.',
        `Lực từ lên cạnh AB có độ lớn ${u('1{,}2', 'N')}.`,
        `Hợp lực các lực từ lên khung là ${u('2{,}4', 'N')}.`,
        `Khi pháp tuyến của mặt khung hợp với đường sức góc ${dg('30')}, mômen ngẫu lực từ là ${nw(m('0{,}024\\ \\mathrm{N\\cdot m}'))}.`]), 4)}
${tl('Phần III', `Khung dây vuông cạnh ${u('5{,}0', 'cm')}, ${m('N=100')} vòng, có dòng điện ${u('2{,}0', 'A')}, đặt trong từ trường đều ${u('B=0{,}10', 'T')}. Khung quay đến vị trí pháp tuyến của mặt khung hợp với đường sức góc ${dg('60')}. Lấy ${nw(m('\\sin60^\\circ\\approx0{,}866'))}. Mômen ngẫu lực từ khi đó bằng bao nhiêu ${nw(m('10^{-3}\\ \\mathrm{N\\cdot m}'))}? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, lines(3) + p3())}
<h3><i>7</i>Bài tổng hợp: dây treo trong từ trường</h3>${tag('9·2')}
${gT(tl('Phần II · gộp dạng 1, 3, 5', `Thanh kim loại MN dài ${u('20', 'cm')}, khối lượng ${u('6{,}0', 'g')}, treo nằm ngang bằng hai sợi chỉ nhẹ (M bên trái, N bên phải), trong từ trường đều ${u('B=0{,}15', 'T')} có đường sức hướng ra (${RA}). Cho dòng điện ${u('3{,}0', 'A')} chạy từ M đến N. Lấy ${g10}.`
  + p2(['Lực từ lên thanh hướng xuống.',
        `Lực từ lên thanh có độ lớn ${u('90', 'mN')}.`,
        `Tổng lực căng của hai sợi chỉ là ${u('30', 'mN')}.`,
        `Để lực căng bằng 0, phải đổi chiều dòng điện và giảm cường độ còn ${u('2{,}0', 'A')}.`]), lines(5)))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: D &nbsp;|&nbsp; D2: A &nbsp;|&nbsp; D3: 0,26 &nbsp;|&nbsp; D4: 60 &nbsp;|&nbsp; D5: 160 &nbsp;|&nbsp; D6: 43 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};
