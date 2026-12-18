// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs / tt-l11-bai23.mjs) cho VL11 Bài 25 · Năng lượng điện và công suất điện (lesson 44).
// Nội dung theo content/lesson-samples/l11-nang-luong-cong-suat-dien/theory.src.html (bản khớp SGK KNTT 17/12) + scripts/data/bai-tap-mau/44.json (5 dạng).
// Bài web không có PhET → ba mã QR trỏ ba clip thí nghiệm dựng lại của bài (công tơ – ấm điện, đèn xe máy 12 V – 21 W, hiệu suất hai pin AA).
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026; giá điện, c nước in sẵn trong đề.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l11-bai25.mjs → out/ruot-tap-vl11-bai25-tomtat.pdf
import { hinhL11b25 as H } from './hinh-l11-bai25.mjs';

export const traTT = 'năng lượng điện, kWh 1·1 · công suất, nhãn 2·1 · nguồn 2·2 · hiệu suất 3·1 · đoản mạch, cầu chì 3·2 · bẫy 3·3 · bài mẫu 3·4 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2 · dạng 5 9·1';

const CLIP = (n, ngay) => `https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l11-nang-luong-dien-0${n}-${ngay}.mp4`;

export const tomTat = (K, T) => {
  const tthG = (ds) => ds.map((x) => `<div class="gian" data-gian="2">${thuThach([x])}</div>`).join('');
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const fs = (w) => `grid-template-columns:1fr ${w}mm`;
  const u = (s) => nw(m(s));
  const V = (s) => u(`${s}\\ \\mathrm V`), A = (s) => u(`${s}\\ \\mathrm A`), W = (s) => u(`${s}\\ \\mathrm W`), Om = (s) => u(`${s}\\ \\Omega`);
  const kWh = (s) => u(`${s}\\ \\mathrm{kWh}`), oC = (s) => u(`${s}\\ ^\\circ\\mathrm C`);
  const E = m('\\mathcal E'), Png = m('P_{\\mathrm{ng}}'), Ang = m('A_{\\mathrm{ng}}');
  const dm = (x) => `${m(x)}<sub>đm</sub>`;
  const nhan = (a, b) => nw(`${a} V – ${b} W`);
  const gia = nw('2 500 đồng/kWh');
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (5/7 câu: bỏ câu bẫy 1, bẫy 2 vì Dạng 1, 3 hỏi lại; bỏ ô "chắc/không chắc"), không in đáp án
  const ktn = ktnTu({
    1: { de: `Bàn là mắc vào ${V('220')}, dòng ${A('4{,}0')}, dùng 15 phút. Năng lượng điện tiêu thụ là`, ops: ['13,2 kJ.', '792 kJ.', '52,8 kJ.', '3,3 kJ.'] },
    2: { de: `Đèn ${nhan(220, 100)} mắc vào ${V('110')}, coi ${m('R')} không đổi. Công suất thực của đèn là`, ops: ['25 W.', '50 W.', '100 W.', '200 W.'] },
    3: { de: `Nhìn bảng hai pin AA: khi ${m('R')} tăng mãi, hiệu suất nguồn thay đổi thế nào?`, doc: true, ops: [`Giảm, vì ${m('I')} giảm.`, `Không đổi, vì ${E} không đổi.`, 'Tăng, đạt đúng 100 % khi R đủ lớn.', 'Tăng dần, tiến tới 100 % nhưng không chạm.'] },
    5: { de: `Giữ ${m('\\mathcal E=12\\ \\mathrm V')}, nhưng nguồn cũ hơn: ${m('r=2{,}0\\ \\Omega')}, và ${m('R=6{,}0\\ \\Omega')}. Hiệu suất nguồn là`, ops: ['75 %.', '83,3 %.', '25 %.', '33,3 %.'] },
    4: { de: `Đèn 1 ghi ${nhan(220, 100)}, đèn 2 ghi ${nhan(220, 40)}, mắc nối tiếp vào ${V('220')} (coi ${m('R')} không đổi). Đèn nào sáng hơn?`, doc: true, ops: ['Đèn 1, vì 100 W lớn hơn 40 W.', 'Như nhau, vì cùng dòng điện chạy qua.', `Đèn 2, vì ${m('R')} lớn hơn và ${m('P=I^2R')}.`, 'Cả hai sáng đúng định mức, vì mắc đúng 220 V.'] },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, năng lượng điện tiêu thụ -->
<section class="page">
${head('BÀI 25 · NĂNG LƯỢNG ĐIỆN VÀ CÔNG SUẤT ĐIỆN', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Tính <b>năng lượng điện</b> ${m('A=UIt')}, <b>công suất điện</b> ${m('P=UI')}; đổi J sang kWh; đọc nhãn thiết bị</div>
<div style="margin:.3mm 0"><span class="ck"></span>Phân biệt công suất <b>của nguồn</b> với công suất <b>mạch ngoài</b>; tính <b>hiệu suất</b> nguồn</div>
<div style="margin:.3mm 0"><span class="ck"></span>Giải thích vì sao <b>đoản mạch</b> gây cháy; chọn <b>cầu chì</b></div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="${fs(38)}"><div>
<p style="margin:0 0 1mm">Hoá đơn tiền điện ghi “312 kWh”, gọi là “312 số điện”. Một bóng đèn ${W('100')} sáng liên tục 10 giờ thì tiêu thụ bao nhiêu số điện?</p>
<div style="display:grid;grid-template-columns:1fr 1fr;column-gap:2mm"><div class="opt"><span class="b">A</span><span>100 số</span></div>
<div class="opt"><span class="b">B</span><span>1000 số</span></div>
<div class="opt"><span class="b">C</span><span>1 số</span></div>
<div class="opt"><span class="b">D</span><span>10 số</span></div></div>
<div class="ln"><b>Dự đoán:</b></div><div class="ln"><b>Vì sao?</b></div></div>
${H.congTo()}</div>
<h3><i>3</i>Năng lượng điện tiêu thụ</h3>${tag('1·1')}
<div class="tt-ly"><ul style="margin-top:0">
<li>Lực điện thực hiện công ${m('A=qU')}, mà ${m('q=It')}, nên ${m('A=UIt')}. Điện năng biến thành nhiệt (bàn là), cơ (quạt), hoá (sạc pin), quang (đèn LED).</li>
</ul></div>
<div class="fx"><div class="ten">Năng lượng điện tiêu thụ của đoạn mạch</div>
<div class="fxl">${m('A=UIt')}</div>
<div style="font-size:var(--fs-body)">${m('A')}: điện năng (J) · ${m('U')}: hiệu điện thế (V) · ${m('I')}: dòng điện (A) · ${m('t')}: thời gian (s)</div>
<div class="fxg">Chỉ toả nhiệt (Jun – Len-xơ): ${nw(m('Q=I^2Rt'))} đúng cho mọi vật dẫn; ${nw(m('Q=UIt=\\tfrac{U^2}{R}t'))} khi đoạn mạch chỉ có điện trở.</div>
<div class="fxg">${nw(m('1\\ \\mathrm{kWh}=1000\\ \\mathrm W\\cdot3600\\ \\mathrm s=3{,}6\\cdot10^{6}\\ \\mathrm J'))}. Công tơ điện đếm số kWh: đo năng lượng, không đo công suất.</div></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Ví dụ đọc công tơ:</b> chỉ cắm ấm siêu tốc ${W('1800')}, đun đúng 10 phút; công tơ ${kWh('1234{,}5')} → ${kWh('1234{,}8')}. Tính ${m('A=Pt')} (${m('P')} theo kW, ${m('t')} theo giờ): ${m('1{,}8\\cdot\\tfrac16=0{,}3\\ \\mathrm{kWh}')}, khớp công tơ; bằng ${nw(m('1{,}08\\cdot10^{6}\\ \\mathrm J'))}.</li>
</ul></div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: công suất điện, nhãn định mức, thí nghiệm đèn xe máy; công và công suất của nguồn -->
<section class="page">
${head('CÔNG SUẤT ĐIỆN · CÔNG SUẤT CỦA NGUỒN')}
<h3><i>1</i>Công suất điện</h3>${tag('2·1')}
<div class="fx"><div class="ten">Công suất điện</div>
<div class="fxl">${m('P=\\dfrac{A}{t}=UI')}</div>
<ul class="dn"><li><span class="ky">${m('P')}</span><span>công suất điện (W); năng lượng tiêu thụ mỗi giây</span></li></ul>
<div class="fxg">Chỉ toả nhiệt: ${nw(m('P=I^2R=\\dfrac{U^2}{R}'))}</div></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Nhãn “${nhan(220, 100)}”:</b> hiệu điện thế định mức ${dm('U')} = 220 V, công suất định mức ${dm('P')} = 100 W: công suất khi dùng đúng ${dm('U')}.</li>
<li>Từ nhãn: ${dm('I')} = ${dm('P')}/${dm('U')}; ${m('R')} = ${dm('U')}${m('^2')}/${dm('P')}. Đèn ${nhan(24, 36)}: ${m('R=24^2/36=16\\ \\Omega')}.</li>
</ul></div>
<div class="tt-ly fig-side" style="${fs(40)}"><div><ul style="margin-top:0">
<li><b>Thí nghiệm:</b> đèn xe máy ${nhan(12, 21)} nối nguồn chỉnh được. Số đọc: 12,0 V – 1,75 A (sáng bình thường); 9,0 V – 1,55 A; 6,0 V – 1,30 A (đỏ mờ).</li>
<li>Ở 12,0 V: ${m('P=12{,}0\\cdot1{,}75=21\\ \\mathrm W')}, đúng nhãn. Dây tóc sáng ${m('R\\approx6{,}9\\ \\Omega')}, đỏ mờ ${m('R\\approx4{,}6\\ \\Omega')} (nguội hơn); “coi ${m('R')} không đổi” là gần đúng.</li>
</ul></div>${H.denXe()}</div>
${ktn([2])}
<h3><i>2</i>Công và công suất của nguồn điện</h3>${tag('2·2')}
<div class="tt-ly fig-side" style="${fs(44)}"><div><ul style="margin-top:0">
<li>Nguồn đẩy điện lượng ${m('q=It')} qua cả mạch kín: ${Ang} = ${m('q\\mathcal E=\\mathcal EIt')}.</li>
<li>Bài 24: ${m('U=\\mathcal E-Ir')}. Nhân hai vế với ${m('I')}: nguồn phát ${m('\\mathcal EI')} = mạch ngoài nhận ${m('UI')} (có ích) + nguồn tự nóng ${m('I^2r')} (hao phí).</li>
<li>Sạc dự phòng ấm lên khi xả dòng lớn: đó là ${m('I^2r')} toả ngay trong pin.</li>
</ul></div>${H.canBang()}</div>
<div class="fx"><div class="ten">Công, công suất của nguồn · cân bằng công suất</div>
<div class="fxl">${Ang} ${m('=\\mathcal EIt')} &nbsp;·&nbsp; ${Png} ${m('=\\mathcal EI')} &nbsp;·&nbsp; ${m('\\mathcal EI=UI+I^2r')}</div>
<div style="font-size:var(--fs-body)">${E}: suất điện động (V) · ${m('r')}: điện trở trong (Ω) · ${m('U')}: hiệu điện thế hai cực nguồn (V)</div></div>
${foot(2)}</section>

<!-- TRANG 3: hiệu suất nguồn, đoản mạch – cầu chì, ba cái bẫy, bài toán mẫu -->
<section class="page">
${head('HIỆU SUẤT NGUỒN · ĐOẢN MẠCH')}
<h3><i>1</i>Hiệu suất của nguồn điện</h3>${tag('3·1')}
<div class="fx"><div class="ten">Hiệu suất của nguồn điện</div>
<div class="fxl">${m('H=\\dfrac{UIt}{\\mathcal EIt}=\\dfrac{U}{\\mathcal E}')} &nbsp;·&nbsp; mạch ngoài chỉ có điện trở: ${m('H=\\dfrac{R}{R+r}')}</div>
<div class="fxg">${m('H')}: công có ích (mạch ngoài nhận) chia công toàn phần; ${m('R')}: điện trở tương đương mạch ngoài. Mạch ngoài có quạt, động cơ, pin đang sạc: chỉ dùng ${m('H=U/\\mathcal E')}.</div></div>
<div class="tt-ly fig-side" style="${fs(40)}"><div><ul style="margin-top:0">
<li><b>Thí nghiệm:</b> hai pin AA nối tiếp (${m('\\mathcal E=3{,}0\\ \\mathrm V')}, ${m('r=1{,}0\\ \\Omega')}) nối hộp điện trở ${m('R')}; đọc ${m('U')}, ${m('I')} ở bốn giá trị ${m('R')}.</li>
<li>${m('R')} tăng: ${m('I')} giảm nhưng ${m('U')} tăng dần về phía 3,0 V; ${m('H=U/\\mathcal E')} khớp ${m('R/(R+1)')}: ${m('\\tfrac12,\\ \\tfrac23,\\ \\tfrac45,\\ \\tfrac9{10}')}.</li>
</ul></div>${H.haiPin()}</div>
<table class="gon"><tr><th>${m('R')} (Ω)</th><td>1,0</td><td>2,0</td><td>4,0</td><td>9,0</td></tr>
<tr><th>${m('I')} (A)</th><td>1,50</td><td>1,00</td><td>0,60</td><td>0,30</td></tr>
<tr><th>${m('U')} (V)</th><td>1,50</td><td>2,00</td><td>2,40</td><td>2,70</td></tr>
<tr><th>${m('H')}</th><td>50 %</td><td>66,7 %</td><td>80 %</td><td>90 %</td></tr></table>
${ktn([3])}
<h3><i>2</i>An toàn điện: đoản mạch và cầu chì</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="${fs(38)}"><div><ul style="margin-top:0">
<li><b>Đoản mạch:</b> hai cực nguồn nối thẳng, ${m('R\\to0')}: ${m('I=\\mathcal E/r')} rất lớn vì ${m('r')} nhỏ; nhiệt ${m('I^2r')} trong nguồn và trên dây tăng vọt → cháy.</li>
<li>Ắc quy ${m('\\mathcal E=12\\ \\mathrm V')}, ${m('r=0{,}02\\ \\Omega')} bị chìa khoá chạm hai cực: ${m('I\\approx600\\ \\mathrm A')}, nhiệt trong ắc quy ${m('600^2\\cdot0{,}02=7200\\ \\mathrm W')}.</li>
</ul></div>${H.doanMach()}</div>
<div class="chot"><b>Bảo vệ:</b> cầu chì, aptomat tự ngắt khi dòng vượt định mức. Chọn định mức <b>hơi lớn hơn</b> dòng làm việc: ấm ${nhan(220, 1800)}, ${m('I\\approx8{,}2\\ \\mathrm A')} → cầu chì 10 A.</div>
<h3><i>3</i>Ba cái bẫy hay sập</h3>${tag('3·3')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“kW và kWh là một.”</b> kW là công suất (nhãn); kWh = kW nhân số giờ là năng lượng (hoá đơn).</span></div>
<div class="trap"><span><b>“Công suất của nguồn là công suất mạch ngoài.”</b> Nguồn phát ${m('\\mathcal EI')}, lớn hơn mạch ngoài ${m('UI')} một phần ${m('I^2r')}.</span></div>
<div class="trap"><span><b>“Đèn công suất lớn luôn sáng hơn.”</b> Tính ${m('R')} từng đèn trước; nối tiếp (cùng ${m('I')}) dùng ${m('P=I^2R')}, song song (cùng ${m('U')}) dùng ${m('P=U^2/R')}.</span></div></div>
${ktn([4])}
<h3><i>4</i>Bài toán mẫu: nguồn nuôi bộ sấy</h3>${tag('3·4')}
<div class="tt-ly">
<p style="margin:0">Nguồn ${m('\\mathcal E=12\\ \\mathrm V')}, ${m('r=1{,}0\\ \\Omega')} nối với dây điện trở bộ sấy ${m('R=5{,}0\\ \\Omega')}. Tính <b>a)</b> ${m('I')} và ${m('U')} hai cực nguồn; <b>b)</b> công suất của nguồn, mạch ngoài, toả nhiệt trong nguồn; <b>c)</b> hiệu suất nguồn; <b>d)</b> năng lượng bộ sấy nhận trong 10 phút.</p>
</div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>a)</b> ${m('I=\\dfrac{\\mathcal E}{R+r}=\\dfrac{12}{6{,}0}=2{,}0\\ \\mathrm A')}; ${m('U=IR=10\\ \\mathrm V')}.</li>
<li><b>b)</b> ${Png} ${m('=\\mathcal EI=24\\ \\mathrm W')}; ${m('P_R=UI=20\\ \\mathrm W')}; ${m('P_r=I^2r=4{,}0\\ \\mathrm W')}. Kiểm: 20 + 4,0 = 24 W.</li>
<li><b>c)</b> ${m('H=U/\\mathcal E=10/12\\approx83{,}3\\ \\%')} (hoặc ${m('R/(R+r)=5/6')}).</li>
<li><b>d)</b> ${m('A_R=P_Rt=20\\cdot600=12\\,000\\ \\mathrm J=12\\ \\mathrm{kJ}')}.</li>
</ul></div>
<div class="tt-ly"><ul style="margin-top:0">
<li><b>Tiền điện</b> = số kWh × giá (giả định ${gia}). Nồi cơm ${W('700')}, 1 giờ/ngày, 30 ngày: ${m('0{,}7\\cdot1\\cdot30=21\\ \\mathrm{kWh}')}, khoảng 52 500 đồng.</li>
</ul></div>
${ktn([5])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Năng lượng điện tiêu thụ: công thức, đơn vị, đo bằng gì? 1 kWh bằng bao nhiêu jun?', 4)}
${cot('<b>2.</b> Công suất điện là gì? Ba cách viết?', 4)}
${cot('<b>3.</b> Nhãn “220 V – 60 W” cho biết gì? Tính điện trở đèn.', 4)}
${cot('<b>4.</b> Công, công suất của nguồn; khác công suất mạch ngoài chỗ nào?', 5)}
${cot('<b>5.</b> Hiệu suất nguồn: hai cách viết, khi nào dùng cách nào? R tăng thì H thế nào?', 4)}
${cot('<b>6.</b> Vì sao đoản mạch gây cháy? Chọn cầu chì thế nào?', 4)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, ba clip thí nghiệm -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
${tthG([
    ['★', `Tủ lạnh chạy suốt ngày đêm, công suất trung bình ${W('50')} (máy nén có lúc nghỉ). Giá điện ${gia}. Tính điện năng và tiền điện một ngày.`, 2],
    ['★★', `Ấm ${nhan(220, 1800)} dùng đúng định mức, đun ${u('1{,}0\\ \\mathrm{kg}')} nước từ ${oC('25')} lên ${oC('100')} hết 200 s. Nhiệt dung riêng của nước ${u('c=4200\\ \\mathrm{J/(kg\\cdot K)}')}. Tính hiệu suất của ấm.`, 3],
    ['★★★', `Nguồn ${m('\\mathcal E=12\\ \\mathrm V')}, ${m('r=1{,}0\\ \\Omega')} nuôi biến trở ${m('R')}. Thử ${m('R')} = 0,5; 1,0; 2,0 Ω: ${m('R')} nào cho mạch ngoài công suất lớn nhất? Hiệu suất lúc đó?`, 4],
  ])}
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 3mm">${phet([
    [CLIP(1, '20261203'), 'Hai ấm điện, hai công tơ', wl('Thấy:', 1)],
    [CLIP(2, '20261127'), 'Đèn xe máy 12 V – 21 W', wl('Thấy:', 1)],
    [CLIP(3, '20261127'), 'Hiệu suất pin theo điện trở R', wl('Thấy:', 1)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Điện năng tiêu thụ, đổi J sang kWh ★</h3>${tag('7·1')}
${vd('Phần III', `Một bình nóng lạnh ghi ${nhan(220, 2000)}. Mỗi tối, gia đình bật bình đúng hiệu điện thế định mức trong 45 phút. Trong 30 ngày, bình tiêu thụ bao nhiêu số điện (kWh)?`, 3)}
${tl('Phần III', `Một bàn là ghi ${nhan(220, 1100)} được dùng đúng định mức trong 20 phút. Điện năng bàn là tiêu thụ bằng bao nhiêu MJ? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(2) + p3())}
<h3><i>2</i>Dạng 2 · Thiết bị dùng ở hiệu điện thế khác định mức ★</h3>${tag('7·2')}
${vd('Phần II', `Một bàn là ghi ${nhan(220, 1100)}. Ở khu vực xa trạm điện, ổ cắm chỉ có ${V('176')}. Coi điện trở của bàn là không đổi.`
  + p2([`Điện trở của bàn là bằng ${Om('44')}.`,
        `Cắm vào ổ ${V('176')}, cường độ dòng điện qua bàn là bằng ${A('4{,}0')}.`,
        `Công suất thực của bàn là bằng ${W('880')}.`,
        `Bàn là chạy liên tục 30 phút ở hiệu điện thế này thì tiêu thụ ${kWh('0{,}352')}.`]), 3)}
${tl('Phần I', `Một ấm điện ghi ${nhan(220, 1000)} được dùng ở hiệu điện thế ${V('198')}. Coi điện trở của ấm không đổi. Công suất thực của ấm là`
  + p1(['900 W.', '810 W.', '1000 W.', '1222 W.']), lines(2) + chon())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Công suất của nguồn, mạch ngoài, nhiệt trong nguồn ★★</h3>${tag('8·1')}
${vd('Phần I', `<div class="fig-side" style="${fs(40)}"><div>Bộ pin có ${m('\\mathcal E=6{,}0\\ \\mathrm V')}, ${m('r=0{,}40\\ \\Omega')} nối kín với điện trở ${m('R=2{,}6\\ \\Omega')} của mạch sưởi nhỏ. Bỏ qua điện trở dây nối. Công suất của nguồn và công suất toả nhiệt trong nguồn lần lượt là</div>${H.pinD3('')}</div>`
  + p1(['10,4 W và 1,6 W.', '12 W và 1,6 W.', '12 W và 0,80 W.', '13,6 W và 1,6 W.']), 0)}
${tl('Phần III', `Nguồn ${m('\\mathcal E=9{,}0\\ \\mathrm V')}, ${m('r=1{,}0\\ \\Omega')} nối kín với điện trở ${m('R=8{,}0\\ \\Omega')}. Bỏ qua điện trở dây nối. Công của nguồn trong 5 phút bằng bao nhiêu kJ?`, lines(2) + p3())}
<h3><i>4</i>Dạng 4 · Hiệu suất nguồn, năng lượng có ích và hao phí ★★★</h3>${tag('8·2')}
${vd('Phần III', `Bộ pin dự phòng có ${m('\\mathcal E=12\\ \\mathrm V')}, ${m('r=0{,}75\\ \\Omega')} nối kín với biến trở ${m('R')} cấp điện cho thiết bị sưởi. Chỉnh ${m('R')} để hiệu suất của nguồn bằng 80 %. Bỏ qua điện trở dây nối. Trong 10 phút, năng lượng toả ra trong bộ pin bằng bao nhiêu kJ? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, 4)}
${tl('Phần III', `Nguồn ${m('\\mathcal E=4{,}5\\ \\mathrm V')}, ${m('r=1{,}2\\ \\Omega')} nối với điện trở ${m('R=6{,}0\\ \\Omega')}. Hiệu suất của nguồn bằng bao nhiêu phần trăm? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, lines(2) + p3())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Dạng 5 · Đoản mạch và chọn cầu chì ★★★</h3>${tag('9·1')}
${vd('Phần II', `Ắc quy xe máy có ${m('\\mathcal E=12\\ \\mathrm V')}, ${m('r=0{,}030\\ \\Omega')}. Mạch đèn gồm bộ đèn có điện trở ${Om('2{,}37')} khi sáng nối tiếp một cầu chì; có ba loại cầu chì định mức 3 A, 7,5 A và 30 A. Bỏ qua điện trở dây nối.`
  + p2([`Khi đèn sáng bình thường, dòng điện trong mạch bằng ${A('5{,}0')}.`,
        'Nên chọn cầu chì 3 A vì định mức càng nhỏ càng an toàn.',
        `Dây chập làm điện trở mạch ngoài chỉ còn ${Om('0{,}010')}: dòng điện bằng ${A('300')}.`,
        `Lúc chập, công suất toả nhiệt trong ắc quy bằng ${W('900')}.`]), 3)}
${tl('Phần I', `Một ấm điện ${nhan(220, 2000)} được cắm qua một cầu chì. Nên chọn cầu chì có dòng định mức`
  + p1(['5 A.', '10 A.', '25 A.', '40 A.']), lines(2) + chon())}
<h3><i>6</i>Bài tổng hợp: ắc quy nuôi dây sưởi</h3>${tag('9·2')}
${tl('Phần II · gộp dạng 1, 2, 4, 5', `Bộ ắc quy ${m('\\mathcal E=12\\ \\mathrm V')}, ${m('r=0{,}50\\ \\Omega')} nối qua cầu chì 3 A với một dây sưởi ghi ${nhan(12, 24)}; coi điện trở dây sưởi không đổi, bỏ qua điện trở dây nối.`
  + p2([`Điện trở của dây sưởi bằng ${Om('6{,}0')}.`,
        `Dây sưởi chạy 2 giờ tiêu thụ ${kWh('0{,}048')}.`,
        'Hiệu suất của nguồn khoảng 92 %.',
        `Nếu hai đầu dây sưởi bị chập (${m('R\\approx0')}), dòng điện bằng ${A('24')} nên cầu chì đứt.`]), lines(3))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: 1,3 &nbsp;|&nbsp; D2: B &nbsp;|&nbsp; D3: 2,7 &nbsp;|&nbsp; D4: 83 &nbsp;|&nbsp; D5: B &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Đúng</div>
${foot(9)}</section>`;
};
