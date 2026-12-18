// Bố cục TÓM TẮT cho ruột tập VL12 Bài 9 · Khái niệm từ trường (lesson 10) — theo mẫu bai14-tomtat.mjs (bài 17 VL12),
// brief BRIEF-tom-tat.md. Số bài in ở tiêu đề theo SGK KNTT (Bài 14 · Từ trường, docs/ra-soat-sgk-2026-12-17/L12-B.md); khoiTao bai: TOM_TAT ? 14 : 9.
// Nguồn: content/lesson-samples/l12-khai-niem-tu-truong/theory.src.html (bản khớp SGK 17/12: thêm "hạt mang điện chuyển động", nam châm thử,
// nắm tay phải cho ống dây) + scripts/data/bai-tap-mau/10.json (4 dạng). Hình: hinh-l12-c3-bai9.mjs (dùng lại hình bản cũ).
// Kiểm tra nhanh: câu 1–7 chép tl-quiz của bài; không in đáp án.
// Đáp số tự làm / tổng hợp tính bằng Python 18/12/2026 (chiều từ trường theo I×r̂, trục x đông, y bắc, z lên):
//   D1 C (thanh đứng N trên: M bên cạnh hướng xuống, P trên N hướng lên, Q trong thanh hướng lên) · D2 Đ Đ S S (dòng vào trang:
//   A trái lên, B dưới sang trái, C phải xuống; C gần hơn nên mạnh hơn) · D3 41,6 (36/cos30° = 41,57 µT)
//   · D4 37 (dây 1 trên, nam→bắc: tây 50; dây 2 dưới, nam→bắc: đông 20; tây 30; arctan(30/40) = 36,87°)
//   · tổng hợp Đ Đ S Đ (B1 = 30 tây; 45°; B = 42,4 µT; thêm dây 2 dưới bắc→nam: tây 30 → tây 60, arctan 2 = 63,4°).
//   Ví dụ (không in đáp án): D1 Đ S Đ S · D2 A · D3 30 (40·0,754 = 30,2) · D4 Đ S Đ Đ (B2 = 10 µT; đổi chiều: tây 20, 26,6°).
//   Bài toán mẫu: B1 = 30·1,33 ≈ 40 µT; 70 µT không lệch; 30√2 ≈ 42 µT, 45°. Thử thách định tính (theo web).
import { hinhL12c3b9 as H } from './hinh-l12-c3-bai9.mjs';

export const traTT = 'tương tác từ 1·1 · Oersted 1·2 · từ trường 2·1 · đường sức 2·2 · dòng điện 2·3 · cảm ứng từ 3·1 · bẫy 3·2 · bài mẫu 3·3 · dạng 1–2 → 7·1 · dạng 3–4 → 8·1';

export const tomTat = (K, T) => {
  const { m, head, foot, tag, off } = K;
  const { tl, p1, p2, p3, chon, vd, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const P = (n) => n + off;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const uT = (s) => nw(m(`${s}\\ \\mu\\mathrm T`));
  const dg = (s) => nw(m(`${s}^\\circ`));
  const Bd = `${m('B')}<sub>đ</sub>`;
  const BdV = (v) => nw(`${Bd} = ${uT(v)}`);
  const Bday = `${m('B')}<sub>dây</sub>`;
  const chi = 'Chỉ xét từ trường của dây và của Trái Đất; từ trường của mỗi dây tại kim nằm ngang.';
  const chi1 = 'Chỉ xét từ trường của dây và của Trái Đất; từ trường của dây tại kim nằm ngang.';
  const KTN = {
    1: { de: 'Về thí nghiệm Oersted, phát biểu nào <b>sai</b>?', ops: ['Đóng mạch thì kim lệch, ngắt mạch thì kim về hướng cũ.', 'Dòng điện có tác dụng từ: điện và từ có liên hệ.', 'Thí nghiệm chưa cho biết độ lớn cảm ứng từ của dây.', 'Kim lệch vì dây đồng bị nhiễm từ, không do dòng điện.'], doc: true },
    2: { de: 'Hướng của từ trường tại một điểm được quy ước là', ops: ['chiều nam → bắc của kim nam châm nhỏ cân bằng tại đó.', 'chiều bắc → nam của kim nam châm nhỏ cân bằng tại đó.', 'luôn là hướng bắc địa lí, ở bất kì điểm nào trong không gian.'], doc: true },
    3: { de: 'Điều nào <b>không</b> phải là tính chất của đường sức từ?', ops: ['Qua mỗi điểm trong từ trường chỉ vẽ được một đường sức.', 'Chỗ đường sức vẽ mau hơn thì từ trường tại đó mạnh hơn.', 'Đường sức từ là đường cong hở, từ cực bắc tới cực nam.'], doc: true },
    4: { de: 'Trên một hình vẽ đường sức từ, vùng A có đường sức mau hơn hẳn vùng B. Kết luận nào đúng?', ops: ['Vùng có đường sức mau thì từ trường yếu hơn, vì chỗ đó chật.', 'Vùng có đường sức mau thì từ trường mạnh hơn.', 'Mau hay thưa không liên quan đến độ mạnh của từ trường.'], doc: true },
    5: { de: 'Hai đường sức từ cắt nhau tại một điểm. Điều đó có nghĩa gì?', ops: ['Bình thường, chỗ giao nhau là nơi từ trường mạnh nhất.', 'Xảy ra khi hai nam châm gần nhau, lúc đó có hai từ trường.', 'Không thể xảy ra, vì mỗi điểm chỉ có một hướng từ trường.'], doc: true },
    6: { de: 'Vì sao kim la bàn chỉ gần về phía bắc địa lí?', ops: ['Gần bắc địa lí có cực từ nam, hút cực bắc của kim.', 'Gần bắc địa lí có cực từ bắc, hút cực nam của kim.', 'Trái Đất tự quay quanh trục, kéo kim quay theo về phía bắc.'], doc: true },
    7: { de: `Vẫn la bàn của bài toán mẫu (${BdV('30')}); từ trường của dây vuông góc với ${m('\\vec B')}<sub>đ</sub>, độ lớn ${uT('30\\sqrt3')}. Nếu đảo chiều dòng điện thì kim la bàn`, ops: [`lệch ${dg('120')} sang phía đối diện.`, 'trở về đúng hướng bắc, không lệch nữa.', `lệch ${dg('30')} sang phía đối diện.`, `lệch ${dg('60')} sang phía đối diện.`] },
  };
  const ktn = ktnTu(KTN);

  return `
<!-- TRANG 1: mục tiêu, dự đoán, tương tác từ, thí nghiệm Oersted -->
<section class="page">
${head('BÀI 14 · KHÁI NIỆM TỪ TRƯỜNG', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Kể lại thí nghiệm <b>Oersted</b>; nêu ba cặp <b>tương tác từ</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Nêu <b>từ trường</b> là gì và cách xác định hướng của từ trường tại một điểm</div>
<div style="margin:.3mm 0"><span class="ck"></span>Nêu tính chất của <b>đường sức từ</b>; dùng quy tắc nắm tay phải; nhận ra từ trường đều</div>
<div style="margin:.3mm 0"><span class="ck"></span>Mô tả độ mạnh từ trường bằng <b>cảm ứng từ</b>; tổng hợp hai từ trường vuông góc</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 44mm"><div>
<p style="margin:0 0 1mm">Mở la bàn trong điện thoại, xoay máy đủ kiểu: kim đỏ vẫn chỉ một phía. Đặt máy sát cửa sắt, kim quay ngoắt. Kim la bàn luôn chỉ về hướng bắc vì</p>
<div class="opt"><span class="b">A</span><span>nam châm trong điện thoại hút đầu đỏ của kim về một phía</span></div>
<div class="opt"><span class="b">B</span><span>Trái Đất là một nam châm lớn, từ trường của nó định hướng kim</span></div>
<div class="opt"><span class="b">C</span><span>luồng không khí quanh Trái Đất luôn đẩy kim quay về một phía</span></div>
<div class="opt"><span class="b">D</span><span>trọng lực kéo đầu nặng hơn của kim nghiêng dần về phía bắc</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.laBanCua()}</div>
<h3><i>3</i>Tương tác từ</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li>Nam châm hút được sắt và một số kim loại khác như niken, côban.</li>
<li>Mỗi nam châm có hai cực: cực bắc (N) và cực nam (S); <b>không có nam châm một cực</b>. Bẻ đôi thanh nam châm, mỗi mảnh lại có đủ hai cực.</li>
<li>Hai cực cùng tên thì đẩy nhau, khác tên thì hút nhau. Lực đó gọi là <b>lực từ</b>.</li>
</ul></div>${H.tuongTac('Hai cặp nam châm đặt đối diện.')}</div>
<h3><i>4</i>Thí nghiệm Oersted (1820): dây dẫn đặt trên kim nam châm</h3>${tag('1·2')}
<div class="tt-ly"><ul>
<li><b>Giả thuyết:</b> dòng điện có tác dụng từ, tức điện và từ có liên hệ.</li>
</ul><ul>
<li><b>Làm:</b> kim đứng yên theo hướng Bắc – Nam; căng dây đồng nằm ngang ngay phía trên kim, song song với kim. Đóng mạch vài giây rồi ngắt; đảo hai đầu pin, làm lại. Coi dây đồng không nhiễm từ.</li>
</ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Thấy:</b> chưa có dòng, kim song song với dây. Đóng mạch, kim quay lệch; ngắt mạch, kim về hướng cũ; đảo chiều dòng, kim lệch ngược lại.</li>
<li><b>Rút ra:</b> dòng điện sinh ra từ trường quanh dây, tác dụng lực từ lên kim. Thí nghiệm chưa cho biết độ lớn cảm ứng từ.</li>
</ul></div>${H.oersted()}</div>
<div class="tt-ly">
<div class="chot"><div class="nhan">Ba cặp tương tác từ</div>nam châm – nam châm · nam châm – dòng điện · dòng điện – dòng điện (hai dây song song có dòng cùng chiều thì hút nhau).</div>
</div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: từ trường, hướng, Trái Đất; đường sức từ; từ trường của dòng điện -->
<section class="page">
${head('TỪ TRƯỜNG · ĐƯỜNG SỨC TỪ')}
<h3><i>1</i>Từ trường và hướng của từ trường</h3>${tag('2·1')}
<div class="tt-ly"><ul>
<li><b>Từ trường</b> là dạng vật chất tồn tại quanh nam châm, quanh dòng điện; biểu hiện bằng lực từ tác dụng lên nam châm, dòng điện hay hạt mang điện chuyển động đặt trong nó.</li>
<li>Muốn biết một chỗ có từ trường không: đặt ở đó một kim nam châm nhỏ (<b>nam châm thử</b>), xem kim có bị lực từ làm quay không.</li>
</ul>
<div class="chot"><div class="nhan">Hướng của từ trường tại một điểm</div>Chiều nam → bắc của kim nam châm nhỏ nằm cân bằng tại điểm đó.</div>
<ul>
<li><b>Thí nghiệm kim “đầu dò”:</b> đặt kim nhỏ ở nhiều chỗ quanh thanh nam châm, chờ kim đứng yên, ghi hướng đầu N. Nối các hướng lại được những đường cong đi ra từ cực bắc, vòng sang cực nam của thanh.</li>
<li><b>Trái Đất</b> là một nam châm lớn: cực từ nam ở gần bắc địa lí, cực từ bắc ở gần nam địa lí. Cực từ nam hút đầu N của kim, nên kim la bàn chỉ gần hướng bắc.</li>
</ul></div>
${ktn([2])}
<h3><i>2</i>Đường sức từ</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 44mm"><div><ul style="margin-top:0">
<li><b>Đường sức từ</b> là đường vẽ sao cho tiếp tuyến tại mỗi điểm trùng hướng từ trường tại điểm đó.</li>
<li>Ngoài nam châm, đường sức ra ở cực bắc, vào ở cực nam; trong nam châm đi tiếp từ nam sang bắc, nên đường sức là đường cong kín.</li>
</ul></div>${H.duongSucThanh()}</div>
<div class="tt-ly"><ul>
<li>Qua mỗi điểm chỉ vẽ được một đường sức: các đường sức không cắt nhau.</li>
<li>Chỗ đường sức mau thì từ trường mạnh, chỗ thưa thì từ trường yếu. Mẹo nhớ: Tiếp – Kín – Không Cắt – Mau.</li>
</ul>
<div class="chot"><div class="nhan">Từ trường đều</div>Cảm ứng từ ${m('\\vec B')} như nhau tại mọi điểm; đường sức thẳng, song song, cách đều. Gặp ở khe giữa hai cực nam châm chữ U, trong lòng ống dây dài.</div>
<ul>
<li><b>Thí nghiệm rắc mạt sắt:</b> thanh nam châm đặt dưới tấm nhựa trong, rắc mạt sắt mịn, gõ nhẹ mép tấm. Mạt sắt nối thành chuỗi hạt rõ nét, gọi là <b>từ phổ</b>. Giữa hai cực chữ U các chuỗi song song, cách đều.</li>
<li><b>Rút ra:</b> từ phổ là ảnh thật; đường sức từ là đường vẽ theo quy ước.</li>
</ul></div>
${ktn([3])}
<h3><i>3</i>Từ trường của dòng điện thẳng, tròn, ống dây</h3>${tag('2·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div><ul style="margin-top:0">
<li><b>Dây thẳng dài:</b> đường sức là những đường tròn nằm trong mặt phẳng vuông góc với dây, tâm nằm trên dây.</li>
<li><b>Quy tắc nắm tay phải:</b> ngón cái chỉ chiều dòng điện, các ngón khum lại chỉ chiều đường sức.</li>
</ul></div>${H.dayThang('Dòng điện hướng ra phía người nhìn.')}</div>
<div class="tt-ly"><ul>
<li><b>Dòng điện tròn:</b> đường sức vào mặt nam, ra mặt bắc. Nhìn vào thấy dòng chạy cùng chiều kim đồng hồ là mặt nam, ngược chiều là mặt bắc.</li>
<li><b>Ống dây dài:</b> khum bốn ngón tay phải theo chiều dòng điện trong các vòng dây, ngón cái chỉ chiều đường sức trong lòng ống. Bên trong ống dây dài là từ trường đều.</li>
</ul></div>
${foot(2)}</section>

<!-- TRANG 3: cảm ứng từ, số liệu, bẫy, bài toán mẫu -->
<section class="page">
${head('CẢM ỨNG TỪ · BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Cảm ứng từ · Tổng hợp từ trường</h3>${tag('3·1')}
<div class="tt-ly"><ul>
<li><b>Cảm ứng từ</b> ${m('\\vec B')} là vectơ: hướng là hướng của từ trường, độ lớn ${m('B')} cho biết từ trường mạnh hay yếu.</li>
<li>Đơn vị tesla (T): ${nw(m('1\\ \\mathrm{mT}=10^{-3}\\ \\mathrm T'))}, ${nw(m('1\\ \\mu\\mathrm T=10^{-6}\\ \\mathrm T'))}. Từ trường Trái Đất ở nước ta cỡ vài chục ${m('\\mu\\mathrm T')}.</li>
<li>Từ trường tổng hợp là tổng vectơ các từ trường thành phần. Cùng phương: cùng chiều thì cộng, ngược chiều thì trừ.</li>
</ul>
<div class="fx"><div class="ten">Tổng hợp hai từ trường vuông góc (mở rộng)</div>
<div class="fxl">${m('B=\\sqrt{B_1^2+B_2^2}\\qquad \\tan\\alpha=\\dfrac{B_1}{B_2}')}</div>
<ul class="dn"><li><span class="ky">${m('B')}</span><span>cảm ứng từ tổng hợp</span></li><li><span class="ky">${m('B_1,\\ B_2')}</span><span>cảm ứng từ thành phần, vuông góc nhau</span></li><li><span class="ky">${m('\\alpha')}</span><span>góc giữa vectơ tổng hợp và ${m('\\vec B_2')}</span></li></ul></div>
<ul>
<li><b>Ví dụ:</b> ${uT('B_1=30')} vuông góc ${uT('B_2=40')}: ${m('B=\\sqrt{30^2+40^2}=50\\ \\mu\\mathrm T')}; ${m('\\tan\\alpha=\\tfrac{30}{40}')} nên ${m('\\alpha\\approx37^\\circ')}.</li>
</ul></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 36mm"><div><ul style="margin-top:0">
<li><b>Số liệu:</b> lùi cảm biến từ của điện thoại xa dần thanh nam châm, mỗi khoảng cách đọc ba lần, lấy trung bình.</li>
</ul>
<table class="gon"><tr><th>${m('d')} (cm)</th><th>2</th><th>4</th><th>6</th><th>8</th><th>10</th></tr>
<tr><td>${m('B')} (${m('\\mu\\mathrm T')})</td><td>1000</td><td>129</td><td>48</td><td>34</td><td>31</td></tr></table>
<ul><li>Từ 2 cm lên 4 cm, ${m('B')} còn khoảng một phần tám. Từ 4 cm lên 8 cm chỉ giảm gần 4 lần, vì số đọc đã chạm nền từ trường Trái Đất cỡ ${uT('30')}; ra xa nữa số đọc chững lại, không về 0.</li><li>Ba lần đọc ở cùng chỗ lệch nhau vài ${m('\\mu\\mathrm T')} (cảm biến có sai số, tay đặt lệch vài milimét), nên lấy trung bình; xu hướng giảm mới là điều đáng tin.</li></ul></div>${H.camBien()}</div>
${ktn([4])}
<h3><i>2</i>Ba cái bẫy hay sập</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Ra xa thì từ trường hết.”</b> Từ trường chỉ yếu dần; ở đủ xa dụng cụ không đo được. Không có vật chịu lực thì không có lực từ, nhưng từ trường vẫn còn.</span></div>
<div class="trap"><span><b>“Đường sức từ có thật.”</b> Mạt sắt xếp chuỗi là có thật (từ phổ); đường sức là đường vẽ theo quy ước, vẽ ít hay nhiều đều được, miễn chỗ mạnh mau hơn chỗ yếu.</span></div>
<div class="trap"><span><b>“Cực từ trùng cực địa lí.”</b> Gần bắc địa lí là cực từ nam; trục từ lệch trục quay khoảng ${dg('10')}. Góc giữa kim la bàn và kinh tuyến địa lí gọi là độ từ thiên.</span></div></div>
${ktn([5, 6])}
<h3><i>3</i>Bài toán mẫu: la bàn đặt cạnh dây dẫn</h3>${tag('3·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 40mm"><div>
<p style="margin:0 0 1mm">La bàn nằm ngang đặt dưới dây dẫn thẳng nằm theo phương bắc – nam; thành phần nằm ngang của từ trường Trái Đất ${BdV('30')} hướng bắc. <b>a)</b> Có dòng điện: từ trường của dây nằm ngang, vuông góc với ${m('\\vec B')}<sub>đ</sub>, độ lớn ${m('B_1')}; kim lệch ${dg('53')} (${m('\\tan53^\\circ\\approx1{,}33')}). Tính ${m('B_1')}. <b>b)</b> Quay dây cho từ trường của dây hướng đúng về bắc, vẫn độ lớn ${m('B_1')}: cảm ứng từ tổng hợp; kim có lệch không? <b>c)</b> Giảm dòng để từ trường của dây còn ${uT('30')}, vẫn vuông góc với ${m('\\vec B')}<sub>đ</sub>: cảm ứng từ tổng hợp, góc lệch của kim.</p>
</div>${H.vectoMau()}</div>
<div class="tt-ly"><ul>
<li><b>Lời giải:</b> kim chỉ theo vectơ tổng hợp; góc lệch đo từ hướng bắc.</li>
<li>a) ${m('\\tan\\alpha=B_1/B')}<sub>đ</sub> nên ${m('B_1=30\\cdot1{,}33\\approx40\\ \\mu\\mathrm T')}.</li>
<li>b) Hai từ trường cùng phương, cùng chiều: ${m('B=40+30=70\\ \\mu\\mathrm T')}, vẫn hướng bắc, kim không lệch.</li>
<li>c) ${m('B=\\sqrt{30^2+30^2}=30\\sqrt2\\approx42\\ \\mu\\mathrm T')}; ${m('\\tan\\alpha=1')} nên kim lệch ${dg('45')}.</li>
<li><b>Tự kiểm:</b> từ trường của dây ở câu c nhỏ hơn câu a, nên kim lệch ít hơn (${dg('45')} so với ${dg('53')}).</li>
</ul></div>
${ktn([7])}
<h3><i>4</i>Từ trường quanh ta</h3>
<div class="tt-ly"><ul>
<li><b>Nam châm điện:</b> ống dây quấn quanh lõi sắt, chỉ hút khi có dòng điện; dùng trong cần cẩu nhấc sắt thép phế liệu, chuông điện, rơ-le. Tàu đệm từ dùng nam châm điện nâng thân tàu khỏi ray.</li>
</ul></div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Nam châm có mấy cực? Kể ba cặp tương tác từ. Thí nghiệm Oersted cho thấy gì?', 5)}
${cot('<b>2.</b> Từ trường là gì? Hướng của từ trường tại một điểm được quy ước thế nào?', 5)}
${cot('<b>3.</b> Định nghĩa và tính chất của đường sức từ. Thế nào là từ trường đều?', 5)}
${cot('<b>4.</b> Phát biểu quy tắc nắm tay phải cho dây thẳng và cho ống dây.', 4)}
${cot('<b>5.</b> Đơn vị cảm ứng từ? Tính từ trường tổng hợp của hai từ trường vuông góc thế nào?', 4)}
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
    ['★', 'Nêu hai cách để biết tại một điểm trong phòng có từ trường nào khác ngoài từ trường Trái Đất.', 3],
    ['★★', 'Hai nam châm đặt gần nhau: chỗ nào từ trường mạnh nhất, chỗ nào có thể coi từ trường bằng không? Giải thích.', 3],
    ['★★★', 'Gần bắc địa lí là cực từ nam. Cực quang ở Bắc Bán Cầu xuất hiện quanh cực từ nào? Vì sao hạt mang điện từ Mặt Trời dồn về hai vùng cực?', 3],
  ])}
<h3><i>3</i>Mô phỏng PhET</h3>
${phet([['magnet-and-compass', 'Nam châm và la bàn',
    '<div class="nd2">Giữ ô La bàn và ô Từ trường được tích. Kéo la bàn tới vài vị trí quanh nam châm (phía trên, phía dưới, bên cạnh, thật xa); ghi hướng kim. Bấm Đảo cực rồi lặp lại.</div>' + wl('Dự đoán:', 1) + wl('Thấy:', 2)]])}
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT (B3–B11, E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Chiều từ trường quanh thanh nam châm ★</h3>${tag('7·1')}
<div class="fig-side" style="grid-template-columns:1fr 44mm">${vd('Phần II', 'Một thanh nam châm thẳng nằm ngang, cực N ở bên phải, cực S ở bên trái. Xét từ trường tại M (phía trên, ngang chính giữa thanh, ngoài thanh), P (trên đường thẳng chứa thanh, bên phải cực N) và Q (chính giữa, bên trong thanh).'
  + p2(['Tại M, từ trường hướng sang trái.',
        'Tại P, từ trường hướng sang trái.',
        'Tại Q, từ trường hướng sang phải.',
        'Các chuỗi mạt sắt cong quanh thanh chính là đường sức từ.']), 4)}${H.thanhD1()}</div>
${tl('Phần I', 'Một thanh nam châm thẳng đặt đứng, cực N ở trên, cực S ở dưới. M ở bên phải, ngang chính giữa thanh (ngoài thanh); P trên đường thẳng chứa thanh, phía trên cực N; Q ở chính giữa, bên trong thanh. Phát biểu nào đúng?'
  + p1(['Tại M, từ trường hướng lên.', 'Tại P, từ trường hướng xuống.', 'Tại Q, từ trường hướng lên.', 'Từ trường tại M và tại Q cùng hướng.'], true), chon())}
<h3><i>2</i>Dạng 2 · Chiều từ trường quanh dây thẳng (nắm tay phải) ★</h3>${tag('7·2')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần I', `Một dây dẫn thẳng dài đặt vuông góc với mặt phẳng trang giấy, dòng điện hướng ra phía người nhìn. Kim nam châm nhỏ đặt tại A, bên phải dây, cách dây ${nw('2 cm')}, trong mặt phẳng trang. Đầu N của kim chỉ`
  + p1(['lên.', 'xuống.', 'sang phải.', 'sang trái.']), 3)}${H.dayD2('Dòng điện hướng ra phía người nhìn.')}</div>
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<div class="fig-side" style="grid-template-columns:1fr 36mm">${tl('Phần II', `Dây dẫn thẳng dài vuông góc với trang giấy, dòng điện đi vào trang. Kim nam châm nhỏ đặt trong mặt phẳng trang: A bên trái dây, cách ${nw('3 cm')}; B phía dưới dây, cách ${nw('3 cm')}; C bên phải dây, cách ${nw('1 cm')}.`
  + p2(['Đường sức là những đường tròn đồng tâm, tâm nằm trên dây.',
        'Tại A, từ trường hướng lên.',
        'Tại B, từ trường hướng sang phải.',
        'Từ trường tại A mạnh hơn từ trường tại C.']), lines(1))}${H.dayTT()}</div>
<h3><i>3</i>Dạng 3 · La bàn dưới dây: hai từ trường vuông góc ★★</h3>${tag('8·1')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần III', `Một la bàn nằm ngang; ${BdV('40')} hướng bắc. Dây dẫn thẳng dài nằm ngang theo phương bắc – nam, ngay phía trên la bàn. Khi dòng điện chạy từ nam đến bắc, kim lệch ${dg('37')} về phía tây. ${chi1} Lấy ${nw(m('\\tan37^\\circ\\approx0{,}754') + '.')} Cảm ứng từ ${Bday} của dây tại la bàn là bao nhiêu ${m('\\mu\\mathrm T')}? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, 4)}${H.laBanD3()}</div>
${tl('Phần III', `Một la bàn nằm ngang; ${BdV('36')} hướng bắc. Dây dẫn thẳng dài nằm ngang theo phương bắc – nam, ngay phía trên la bàn; khi có dòng điện, kim lệch ${dg('30')}. ${chi1} Lấy ${m('\\cos30^\\circ\\approx0{,}866')}. Cảm ứng từ tổng hợp tại kim là bao nhiêu ${m('\\mu\\mathrm T')}? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Hai dây quanh la bàn ★★★</h3>${tag('8·2')}
<div class="fig-side" style="grid-template-columns:1fr 40mm">${vd('Phần II', `Hai dây dẫn thẳng dài nằm ngang theo phương bắc – nam: dây (1) ngay phía trên la bàn, dây (2) ngay phía dưới. ${BdV('40')} hướng bắc. Khi chỉ dây (1) có dòng chạy từ nam đến bắc, từ trường của nó tại la bàn là ${uT('B_1=30')}. Cho dòng vào cả hai dây: dây (1) từ nam đến bắc, dây (2) từ bắc đến nam; kim lệch ${dg('45')} về phía tây. ${chi}`
  + p2(['Từ trường của dây (1) tại la bàn hướng về phía tây.',
        'Từ trường của dây (2) tại la bàn hướng về phía đông.',
        `Cảm ứng từ của dây (2) tại la bàn là ${uT('10')}.`,
        `Đổi chiều dòng điện ở dây (2), độ lớn giữ nguyên: kim lệch khoảng ${dg('27')} về phía tây.`]), 4)}${H.haiDayD4()}</div>
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
${tl('Phần III', `Hai dây dẫn thẳng dài nằm ngang theo phương bắc – nam: dây (1) ngay phía trên la bàn, dây (2) ngay phía dưới; cả hai có dòng điện chạy từ nam đến bắc. ${BdV('40')} hướng bắc. Tại la bàn, từ trường của dây (1) là ${uT('50')}, của dây (2) là ${uT('20')}. ${chi} Kim la bàn lệch khỏi hướng bắc bao nhiêu độ? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, lines(4) + p3())}
<h3><i>5</i>Bài tổng hợp: la bàn dưới một rồi hai dây dẫn</h3>${tag('9·1')}
${tl('Phần II · gộp dạng 2, 3, 4', `Một la bàn nằm ngang; ${BdV('30')} hướng bắc. Dây (1) thẳng dài nằm ngang theo phương bắc – nam, ngay phía trên la bàn, có dòng điện chạy từ nam đến bắc; từ trường của dây (1) tại la bàn là ${uT('30')}. ${chi}`
  + p2(['Từ trường của dây (1) tại la bàn hướng về phía tây.',
        `Kim la bàn lệch ${dg('45')} về phía tây.`,
        `Cảm ứng từ tổng hợp tại kim là ${uT('60')}.`,
        `Đặt thêm dây (2) ngay phía dưới la bàn, có dòng điện chạy từ bắc đến nam, từ trường của nó tại la bàn là ${uT('30')}: kim lệch khoảng ${dg('63')} về phía tây.`]), lines(5))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${P(12)}):</b> D1: C &nbsp;|&nbsp; D2: a) Đúng · b) Đúng · c) Sai · d) Sai &nbsp;|&nbsp; D3: 41,6 &nbsp;|&nbsp; D4: 37 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};
