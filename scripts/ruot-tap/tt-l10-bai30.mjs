// Ruột tập VL10 · Bài 30 (Thực hành: xác định động lượng của vật trước và sau va chạm, lesson 75) — bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bài 17 VL12).
// Bài thực hành, KHÔNG có bài tập mẫu: trang gốc 7–9 là PHIẾU THỰC HÀNH (chuẩn bị, bảng số liệu ghi tay, xử lí sai số, hai thí nghiệm) và CÂU HỎI BÁO CÁO
// theo cấu trúc đề Bộ (Phần I A–D / Phần II Đúng–Sai / Phần III trả lời ngắn): mỗi dạng một Ví dụ (giáo viên giải) + một bài Tự làm; cuối có bài tổng hợp Phần II.
// Nội dung lấy từ content/lesson-samples/l10-thuc-hanh-dong-luong/theory.src.html (số liệu bảng minh hoạ: p = 0,1035 → p′ = 0,1012 với v làm tròn 3 chữ số).
// Đáp số mọi câu tự làm / thử thách tính bằng Python 18/12/2026 (xem chú thích cạnh từng câu).
// Dựng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai30.mjs
import { hinhL10b30 as H } from './hinh-l10-bai30.mjs';

export const tomTat = (K, T) => {
  const { head, foot, tag, m } = K;
  const { lines, wl, tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const f = (w = 18) => `<span class="fill" style="min-width:${w}mm"></span>`;
  const ck = '<span class="ck"></span>';
  const u = (s) => m(`\\ \\mathrm{${s}}`);          // đơn vị đi sau số
  const pk = u('kg\\cdot m/s');
  const t1 = m('t_1'), t1p = m('t_1\\prime'), t2p = m('t_2\\prime'), pp = m('p\\prime');
  const d = m('\\delta'), e = m('\\varepsilon');

  // Bảng ghi số liệu tay: cols = tiêu đề; mau = hàng Mẫu in nghiêng xám; nRow hàng trống cao h mm (dòng viết tay ≥ 8 mm)
  const bang = (cols, mau, nRow = 3, h = 8.5) => {
    const th = cols.map((c, i) => `<th style="text-align:center${i === 0 ? ';width:12mm' : ''}">${c}</th>`).join('');
    const rowMau = `<tr style="color:var(--hint);font-style:italic"><td style="text-align:center;height:${h}mm">Mẫu</td>${mau.map((c) => `<td style="text-align:center">${c}</td>`).join('')}</tr>`;
    const rows = Array.from({ length: nRow }, (_, i) => `<tr><td style="text-align:center;height:${h}mm"><b>${i + 1}</b></td>${mau.map(() => '<td></td>').join('')}</tr>`).join('');
    return `<table class="bsl"><tr>${th}</tr>${rowMau}${rows}</table>`;
  };
  const bslCss = '<style>.bsl th{text-align:center;padding:.5mm .8mm;font-size:var(--fs-sm);line-height:1.25;vertical-align:middle}.bsl td{padding:.3mm .8mm;font-size:var(--fs-body)}.bsl th,.bsl td{border:.2mm solid var(--grid)}.bsl{border-collapse:collapse;width:100%;margin:.6mm 0}</style>';

  // Kiểm tra nhanh: 7 câu chép từ tl-quiz của theory.src.html (đúng thứ tự phương án, không in đáp án; chính tả theo tập)
  const KTN = {
    1: { de: `Lần 3: ${m('m_1=0{,}405\\ \\mathrm{kg}')}, tấm cản quang rộng ${m('5{,}00\\ \\mathrm{cm}')}, ${m('t_1=0{,}105\\ \\mathrm s')}. Động lượng ${m('p')} trước va chạm là`,
      ops: [`${m('19{,}3')}${pk}.`, `${m('0{,}382')}${pk}.`, `${m('0{,}0021')}${pk}.`, `${m('0{,}193')}${pk}.`], k: 1 },
    2: { de: `Lần 2: ${m('p=0{,}2005')} và ${m('p\\prime=0{,}1972')}${pk}, sai số ${m('\\varepsilon=2{,}2\\,\\%')}. Độ lệch ${d} và kết luận là`,
      ops: [`${m('\\delta\\approx1{,}6\\,\\%')}: bảo toàn trong sai số.`, `${m('\\delta\\approx0{,}33\\,\\%')}: bảo toàn trong sai số.`, `${m('\\delta\\approx1{,}6\\,\\%')}: không bảo toàn, vì ${m('p\\prime\\ne p')}.`, `${m('\\delta\\approx3{,}8\\,\\%')}: vượt sai số.`], k: 1, doc: true },
    3: { de: `Hai xe đẩy nhau: ${m('m_1=0{,}300\\ \\mathrm{kg}')}, ${m('m_2=0{,}150\\ \\mathrm{kg}')}. Xe 2 qua cổng 2 hết ${m('t_2\\prime=0{,}150\\ \\mathrm s')}. Thời gian ${t1p} của xe 1 qua cổng 1 gần nhất với (bỏ qua mất mát)`,
      ops: [`${m('0{,}300\\ \\mathrm s')}.`, `${m('0{,}075\\ \\mathrm s')}.`, `${m('0{,}150\\ \\mathrm s')}.`, `${m('0{,}450\\ \\mathrm s')}.`], k: 1 },
    4: { de: `Hai xe đẩy nhau: xe 1 (${m('0{,}250\\ \\mathrm{kg}')}) đi sang trái với ${m('0{,}400\\ \\mathrm{m/s}')}, xe 2 (${m('0{,}500\\ \\mathrm{kg}')}) đi sang phải với ${m('0{,}200\\ \\mathrm{m/s}')}. Chọn chiều dương hướng sang <b>trái</b>. Tổng động lượng sau ${pp} là`,
      ops: [`${m('+0{,}200')}${pk}.`, `${m('0')}${pk}.`, `${m('-0{,}200')}${pk}.`, `${m('+0{,}100')}${pk}.`], k: 1 },
    5: { de: `Va chạm mềm: ${m('m_1=0{,}205\\ \\mathrm{kg}')}, ${m('m_2=0{,}398\\ \\mathrm{kg}')}; sau va chạm hai xe dính nhau qua cổng 2 với ${m('v\\prime=0{,}170\\ \\mathrm{m/s}')}. Động lượng ${pp} là`,
      ops: [`${m('0{,}0349')}${pk}.`, `${m('0{,}170')}${pk}.`, `${m('0{,}103')}${pk}.`, `${m('0{,}0677')}${pk}.`], k: 1 },
    6: { de: `Một nhóm khác làm 3 lần va chạm mềm. Cả ba lần đều có ${m('p\\prime\\lt p')}, với ${d} lần lượt ${m('2{,}1\\,\\%;\\ 2{,}3\\,\\%;\\ 2{,}0\\,\\%')} và ${m('\\varepsilon\\approx2{,}5\\,\\%')} mỗi lần. Kết luận phù hợp nhất là`,
      ops: ['Định luật sai.', `Thí nghiệm hỏng, phải đo lại tới khi ${m('p\\prime=p')}.`, 'Sai số ngẫu nhiên, lấy trung bình thì hết lệch.', 'Phù hợp trong sai số; lệch cùng phía gợi ý sai số hệ thống.'], k: 1, doc: true },
    7: { de: `Va chạm mềm. Thêm gia trọng để <b>cả hai xe nặng gấp đôi</b>, vẫn đẩy xe 1 sao cho ${t1} như cũ. Thời gian ${m('t\\prime')} của cặp xe qua cổng 2 thay đổi thế nào (bỏ qua mất mát)?`,
      ops: ['Giảm một nửa.', 'Không đổi.', 'Gấp đôi.', 'Gấp bốn.'], k: 1 },
  };
  const ktn = ktnTu(KTN);

  // Video thí nghiệm dựng lại (không có PhET cho bài này): QR mở thẳng clip
  const CLIP = (n) => `https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-thuchanhdl-${n}-20261127.mp4`;

  return `${bslCss}
<!-- TRANG 1: mục tiêu, dự đoán, ý tưởng đo, dụng cụ -->
<section class="page">
${head('BÀI 30 · THỰC HÀNH: ĐỘNG LƯỢNG TRƯỚC VÀ SAU VA CHẠM', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0">${ck}Đo tốc độ xe bằng <b>cổng quang</b>, tính động lượng ${m('p=mv')} <b>có dấu</b></div>
<div style="margin:.3mm 0">${ck}Làm hai phép đo: <b>va chạm mềm</b> (hai xe dính nhau) và <b>hai xe đẩy nhau</b> (lò xo ở giữa)</div>
<div style="margin:.3mm 0">${ck}So tổng động lượng <b>trước và sau</b>, kết luận có xét <b>sai số</b></div>
<div style="margin:.3mm 0">${ck}Giải thích vì sao ${pp} lệch ${m('p')} vài phần trăm khi hệ <b>không kín hoàn toàn</b></div>
</div>
<h3><i>2</i>Dự đoán trước khi làm</h3>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Hai xe đứng yên trên băng đệm khí, lò xo nén ở giữa, buộc bằng dây; xe 2 nặng gấp đôi xe 1. Cắt dây. Kết quả nào sẽ quan sát được?</p>
<div class="opt"><span class="b">A</span><span>Hai xe chạy nhanh bằng nhau, vì lực lò xo lên hai xe bằng nhau</span></div>
<div class="opt"><span class="b">B</span><span>Xe 2 nặng hơn nên chạy nhanh hơn, vì có nhiều “đà” hơn</span></div>
<div class="opt"><span class="b">C</span><span>Xe 1 chạy nhanh gấp đôi xe 2, hai xe đi ngược chiều</span></div>
<div class="opt"><span class="b">D</span><span>Hai xe vẫn đứng yên, vì hai lực triệt tiêu nhau</span></div>
<div class="ln"><b>Dự đoán:</b></div><div class="ln"><b>Vì sao:</b></div></div>${H.dudoan('Hai xe đứng yên, lò xo nén ở giữa. Cắt dây.')}</div>
<h3><i>3</i>Ý tưởng đo: đo t, tính v, tính p, so ${pp} với p</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Bảo toàn động lượng:</b> với <b>hệ kín</b> (không có ngoại lực, hoặc ngoại lực cân bằng nhau), tổng động lượng trước bằng tổng động lượng sau. Gần đúng cả khi va chạm rất ngắn, vì nội lực lớn hơn hẳn ngoại lực.</li>
<li>Cổng quang đo thời gian ${m('t')} tấm cản quang chắn tia sáng; xe chạy đều và ${m('s')} nhỏ thì ${m('v=s/t')} coi là tốc độ của xe.</li>
</ul></div>${H.congQuang('Tấm cản quang chắn tia sáng trong t; bề rộng s.')}</div>
<div class="fx"><div class="ten">Tốc độ qua cổng quang và động lượng</div>
<div style="display:flex;gap:8mm;align-items:center">${m('v=\\dfrac{s}{t}')}${m('p=mv')}</div>
<div class="fxg">${m('s')} (m): đổi cm sang m trước khi tính · ${m('t')} (s) · ${m('m')} (kg). Chọn chiều dương trước; đồng hồ luôn cho ${m('t\\gt0')}, xe đi ngược chiều dương thì gán ${m('p\\lt0')}.</div></div>
<div class="vd"><b>Ví dụ:</b> ${m('s=4{,}00\\ \\mathrm{cm}=0{,}0400\\ \\mathrm m')}, ${m('t=0{,}080\\ \\mathrm s')} thì ${m('v=\\dfrac{0{,}0400}{0{,}080}=0{,}500\\ \\mathrm{m/s}')}.</div>
<h3><i>4</i>Dụng cụ và số cho sẵn</h3>${tag('1·2')}
<div class="tt-ly"><ul>
<li>Băng đệm khí + bơm (ma sát rất nhỏ); hai cổng quang + đồng hồ, ${m('\\Delta t=0{,}001\\ \\mathrm s')}; hai xe, chốt ghim + sáp (dính nhau), lò xo (đẩy nhau).</li>
<li>Tấm cản quang ${nw(m('s=5{,}00\\ \\mathrm{cm}=0{,}0500\\ \\mathrm m'))}; cân điện tử ${m('\\Delta m=0{,}001\\ \\mathrm{kg}')} mỗi lần cân, nên với ${pp} sau va chạm mềm (cân hai xe) ${m('\\Delta m=0{,}002\\ \\mathrm{kg}')}.</li></ul></div>
${foot(1)}</section>

<!-- TRANG 2: thí nghiệm 1 (va chạm mềm), xử lí số liệu -->
<section class="page">
${head('THÍ NGHIỆM 1: VA CHẠM MỀM · XỬ LÍ SỐ LIỆU')}
<h3><i>1</i>Thí nghiệm 1: va chạm mềm</h3>${tag('2·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> băng nằm ngang. Xe 2 đứng yên giữa hai cổng, xe 1 ở ngoài cổng 1. Đẩy xe 1 tới va vào xe 2; hai xe dính nhau rồi chạy qua cổng 2.</li>
<li><b>Đo:</b> ${t1} (xe 1 qua cổng 1) và ${t1p} (cặp xe qua cổng 2); lấy số đo lần xe chắn cổng <b>đầu tiên</b>, vì xe có thể bật lại qua cổng. Làm 3 lần, mỗi lần gắn thêm gia trọng.</li>
</ul></div>${H.boTri1()}</div>
<div class="fx"><div class="ten">Va chạm mềm (xe 2 đứng yên)</div>${m('p=m_1v_1,\\qquad p\\prime=(m_1+m_2)\\,v\\prime')}
<div class="fxg">${m('v_1=s/t_1')} · ${m('v\\prime=s/t\\prime')} (${m('t\\prime')} là số chỉ cổng 2; hai xe dính nhau nên cộng khối lượng ${m('m_1+m_2')}).</div></div>
<div class="tt-ly"><ul>
<li>Lần 1 (${m('m_1=0{,}205')}, ${m('m_2=0{,}198\\ \\mathrm{kg}')}; ${m('t_1=0{,}099')}, ${m('t\\prime=0{,}199\\ \\mathrm s')}): ${m('v_1\\approx0{,}505\\ \\mathrm{m/s}')}, ${m('p\\approx0{,}1035')}${pk}; ${m('v\\prime\\approx0{,}251\\ \\mathrm{m/s}')}, ${m('p\\prime=0{,}403\\cdot0{,}251\\approx0{,}1012')}${pk}.</li></ul></div>
${ktn([1])}
<h3><i>2</i>Xử lí số liệu: so ${pp} với p</h3>${tag('2·2')}
<div class="tt-ly">
<div class="fx"><div class="ten">Độ lệch và sai số</div><div class="fxl">${m('\\delta=\\dfrac{|p\\prime-p|}{p}\\quad\\dfrac{\\Delta p}{p}=\\dfrac{\\Delta m}{m}+\\dfrac{\\Delta t}{t}\\quad\\varepsilon=\\dfrac{\\Delta p}{p}+\\dfrac{\\Delta p\\prime}{p\\prime}')}</div><div class="fxg"><b>Kết luận:</b> ${m('\\delta\\le\\varepsilon')} thì động lượng bảo toàn trong phạm vi sai số. ${d}, ${e} không có đơn vị. Không cộng sai số của ${m('s')}: cùng một tấm cản quang cho cả ${m('p')} và ${pp}, nên triệt tiêu khi so sánh.</div></div>
<ul>
<li>Lần 1: ${m('\\delta=\\dfrac{0{,}1035-0{,}1012}{0{,}1035}\\approx2{,}2\\,\\%')}; ${m('\\varepsilon\\approx0{,}0150+0{,}0100\\approx2{,}5\\,\\%')} (với ${m('\\Delta m=0{,}001')} và ${m('0{,}002\\ \\mathrm{kg}')}). Vì ${m('\\delta\\lt\\varepsilon')}: bảo toàn trong sai số.</li>
<li>Lần 3: ${m('\\delta\\approx2{,}5\\,\\%\\gt\\varepsilon\\approx1{,}9\\,\\%')}: chưa kết luận định luật sai, mà kiểm lại băng, cổng quang rồi đo lại.</li>
</ul></div>
${ktn([2])}
${foot(2)}</section>

<!-- TRANG 3: thí nghiệm 2 (hai xe đẩy nhau), ba cái bẫy -->
<section class="page">
${head('THÍ NGHIỆM 2: HAI XE ĐẨY NHAU · BA CÁI BẪY')}
<h3><i>1</i>Thí nghiệm 2: hai xe đẩy nhau</h3>${tag('3·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Làm:</b> gắn lò xo vào một xe, nén lại, buộc hai xe bằng dây; cắt dây. Đọc ${t1p} (xe 1 qua cổng 1) và ${t2p} (xe 2 qua cổng 2). Làm 3 lần, đổi gia trọng.</li>
<li>Trước khi cắt dây ${m('p=0')}; sau đó ${m('p_1\\prime')} và ${m('p_2\\prime')} ngược dấu, tổng gần bằng 0 (giống súng giật). Chiều dương sang phải: ${m('p_1\\prime=-m_1v_1\\prime')}, ${m('p_2\\prime=+m_2v_2\\prime')}.</li>
</ul></div>${H.boTri2()}</div>
<div class="fx"><div class="ten">Hai xe ban đầu đứng yên</div>${m('-m_1v_1\\prime+m_2v_2\\prime\\approx0')}
<div class="fxg">${m('p=0')} nên không chia được cho ${m('p')}: so ${m('|p\\prime|')} với ${m('\\Delta p\\prime=\\Delta p_1\\prime+\\Delta p_2\\prime')}, ${m('\\Delta p_i\\prime=|p_i\\prime|\\left(\\dfrac{\\Delta m}{m_i}+\\dfrac{\\Delta t}{t_i\\prime}\\right)')}. Lần nào ${m('|p\\prime|\\le\\Delta p\\prime')} thì bảo toàn trong sai số. Lần 1 (số liệu minh hoạ): ${m('p_1\\prime=-0{,}0500')}, ${m('p_2\\prime=+0{,}0507')}, ${m('p\\prime=+0{,}0007\\le\\Delta p\\prime=0{,}0010')}${pk}.</div></div>
${ktn([3])}
<h3><i>2</i>Ba cái bẫy hay sập</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>Quên dấu.</b> Chọn chiều dương trước; xe đi ngược chiều dương thì ${m('p\\lt0')}. Đổi chiều dương thì dấu đổi, tổng vẫn 0.</span></div>
<div class="trap"><span><b>Sau va chạm mềm chỉ tính một xe.</b> Hai xe cùng chạy với ${m('v\\prime')}: cộng khối lượng ${m('m_1+m_2')}.</span></div>
<div class="trap"><span><b>“${pp} khác ${m('p')} là thí nghiệm hỏng”.</b> So ${d} với ${e}. Lệch lúc lớn lúc nhỏ là sai số ngẫu nhiên; lệch cùng một phía là sai số hệ thống (ma sát khí làm ${pp} nhỏ hơn; băng nghiêng xuống phía cổng 2 làm ${pp} lớn hơn). Giảm lệch: chỉnh băng nằm ngang, đặt cổng sát chỗ va chạm.</span></div></div>
${ktn([4, 5, 6, 7])}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Đo tốc độ xe bằng cổng quang thế nào?', 4)}
${cot('<b>2.</b> Động lượng của xe tính thế nào, dấu ra sao?', 4)}
${cot(`<b>3.</b> Va chạm mềm: đo gì, tính ${m('p')} và ${pp} thế nào?`, 5)}
${cot('<b>4.</b> Hai xe đẩy nhau: động lượng trước bằng bao nhiêu, kiểm điều gì?', 5)}
${cot(`<b>5.</b> Khi nào kết luận “bảo toàn trong sai số”?`, 4)}
${cot(`<b>6.</b> Vì sao ${pp} lệch ${m('p')} vài phần trăm, giảm bằng cách nào?`, 5)}
${foot(4)}</section>
<section class="page trong">
${head('GHI CHÚ SAU BUỔI HỌC (TIẾP)')}
<div class="ghi-tu-do gian" data-gian="40">${lines(24)}</div>
${foot(5)}</section>

<!-- TRANG 6: BTVN, thử thách, clip thí nghiệm (QR) -->
<section class="page">
${head('BÀI TẬP VỀ NHÀ · THỬ THÁCH')}
${K.btvn()}
<h3><i>2</i>Thử thách phân tầng</h3>
${thuThach([
  ['★', `Xe 1 (${m('0{,}300\\ \\mathrm{kg}')}) chạy ${m('0{,}600\\ \\mathrm{m/s}')} tới va vào xe 2 (${m('0{,}300\\ \\mathrm{kg}')}) đứng yên, hai xe dính nhau. Tốc độ chung (bỏ qua mất mát): ${nw(`${m('v\\prime=')} ${f(14)}`)}`, 1],
  ['★★', `Hai xe đẩy nhau: ${m('m_1=0{,}300\\ \\mathrm{kg}')}, ${m('m_2=0{,}450\\ \\mathrm{kg}')}; xe 1 qua cổng 1 hết ${m('t_1\\prime=0{,}100\\ \\mathrm s')} (cùng tấm cản quang). Dự đoán ${t2p} (bỏ qua mất mát).`, 2],
  ['★★★', `Xe chạy nhanh gấp đôi (cùng khối lượng, cùng tấm cản quang) thì ${m('t')} giảm còn một nửa. Số hạng ${m('\\Delta t/t')} trong sai số của ${m('p')} tăng hay giảm, gấp mấy lần? Vì sao tấm cản quang rộng hơn thì đo chính xác hơn?`, 3],
])}
<h3><i>3</i>Clip thí nghiệm dựng lại</h3>
${phet([
  [CLIP('01'), 'Hai xe qua hai cổng quang (va chạm mềm)', wl(`Dự đoán, số chỉ cổng 2 so với cổng 1:`, 1) + wl('Thấy:', 2)],
  [CLIP('02'), 'Hai xe đẩy nhau bằng lò xo', wl('Dự đoán, xe nào qua cổng lâu hơn:', 1) + wl('Thấy:', 2)],
])}
${foot(6)}</section>

<!-- TRANG 7–9: phiếu thực hành + câu hỏi báo cáo (thay Bài tập mẫu: bài thực hành không có dạng bài) -->
<section class="page">
${head('PHIẾU THỰC HÀNH · THÍ NGHIỆM 1: VA CHẠM MỀM', 'Ghi số ngay khi đo; hàng Mẫu để đối chiếu cách tính')}
<h3><i>1</i>Chuẩn bị trước khi đo</h3>${tag('7·1')}
<div style="margin:.3mm 0">${ck}Băng nằm ngang: xe đặt đứng yên giữa băng không trôi · tấm cản quang song song với băng</div>
<div style="margin:.3mm 0">${ck}Bơm khí chạy; đồng hồ ở chế độ “vật chắn cổng”, nhấn reset về ${m('0{,}000')}</div>
<div style="margin:.3mm 0">${ck}Cân ${m('m_1')}, ${m('m_2')}, ghi vào Bảng 1 · xe 2 đứng yên giữa hai cổng, xe 1 ngoài cổng 1</div>
<h3><i>2</i>Bảng 1: số đo</h3>${tag('7·2')}
${bang(['Lần', `${m('m_1')} (kg)`, `${m('m_2')} (kg)`, `${t1} (s)`, `${m('t_1\\prime')} (s)`], ['0,205', '0,198', '0,099', '0,199'], 3, 8.5)}
<h3><i>3</i>Bảng 2: tính ${m('p')}, ${pp}, ${d} và ${e}</h3>${tag('7·3')}
${bang(['Lần', `${m('v_1')} (m/s)`, `${m('p')} (kg·m/s)`, `${m('v\\prime')} (m/s)`, `${pp} (kg·m/s)`, `${d} (%)`, `${e} (%)`], ['0,505', '0,1035', '0,251', '0,1012', '2,2', '2,5'], 3, 9)}
<div class="hint" style="margin-top:.4mm">Hàng Mẫu: số liệu minh hoạ, ${m('v')} làm tròn 3 chữ số thập phân rồi mới nhân với khối lượng.</div>
<h3><i>4</i>Tính chi tiết ${e} (lần 1) và kết luận</h3>${tag('7·4')}
<div>${m('\\dfrac{\\Delta p}{p}=\\dfrac{\\Delta m}{m_1}+\\dfrac{\\Delta t}{t_1}=')} ${f(24)} &nbsp;·&nbsp; ${m('\\dfrac{\\Delta p\\prime}{p\\prime}=\\dfrac{\\Delta m}{m_1+m_2}+\\dfrac{\\Delta t}{t\\prime}=')} ${f(24)}</div>
<div style="margin-top:1mm">${m('\\varepsilon=')} ${f(20)} &nbsp;·&nbsp; số lần có ${m('\\delta\\le\\varepsilon')}: ${f(10)} / 3 &nbsp;· Bảo toàn trong sai số? ${ck}có &nbsp;${ck}không</div>
${wl(`Giá trị trung bình của ${d} ba lần:`, 1)}
${wl(`Một lần có ${m('\\delta\\gt\\varepsilon')}: làm gì trước tiên, vì sao chưa kết luận định luật sai?`, 2)}
${foot(7)}</section>
<section class="page">
${head('PHIẾU THỰC HÀNH · THÍ NGHIỆM 2: HAI XE ĐẨY NHAU')}
<h3><i>1</i>Bố trí và cách đo</h3>${tag('8·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div>
<div>Trước khi cắt dây hai xe đứng yên: ${m('p=')} ${f(10)}</div>
<div>Chiều dương sang phải <span class="hint">(ghi + hoặc −)</span>:</div>
<div>${nw(`${m('p_1\\prime=')} ${f(8)} ${m('m_1v_1\\prime')}`)} &nbsp;·&nbsp; ${nw(`${m('p_2\\prime=')} ${f(8)} ${m('m_2v_2\\prime')}`)}</div></div>${H.boTri2()}</div>
<h3><i>2</i>Bảng 3: số đo</h3>${tag('8·2')}
${bang(['Lần', `${m('m_1')} (kg)`, `${m('m_2')} (kg)`, `${t1p} (s)`, `${t2p} (s)`], ['0,205', '0,198', '0,205', '0,195'], 3, 8.5)}
<h3><i>3</i>Bảng 4: tính ${m('p_1\\prime')}, ${m('p_2\\prime')}, ${pp} và ${m('\\Delta p\\prime')}</h3>${tag('8·3')}
${bang(['Lần', `${m('p_1\\prime')} (kg·m/s)`, `${m('p_2\\prime')} (kg·m/s)`, `${m('p\\prime=p_1\\prime+p_2\\prime')}`, `${m('\\Delta p\\prime')} (kg·m/s)`, `${m('|p\\prime|\\le\\Delta p\\prime')}?`], ['−0,0500', '+0,0507', '+0,0007', '0,0010', 'có'], 3, 9)}
<div class="hint" style="margin-top:.4mm">Hàng Mẫu: số liệu minh hoạ, ${m('s=0{,}0500\\ \\mathrm m')}. Số lần có ${m('|p\\prime|\\le\\Delta p\\prime')}: ${f(10)} / 3 &nbsp;· Bảo toàn trong sai số? ${ck}có &nbsp;${ck}không</div>
<h3><i>4</i>Nhận xét sai số của thí nghiệm 1</h3>${tag('8·4')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div>
<div>Chấm ${m('p\\prime/p')} ba lần, vẽ thanh dọc ± ${e} (lấy ${e} ở Bảng 2).</div>
<div style="margin-top:1mm">Ba độ lệch: ${nw(`${ck}cùng phía`)} ${nw(`${ck}xen kẽ`)}</div>
<div>Cùng phía gợi ý sai số: ${nw(`${ck}hệ thống`)} ${nw(`${ck}ngẫu nhiên`)}</div>
${wl('Nguyên nhân có thể:', 2)}</div>${H.luoiSS('Chấm p′/p mỗi lần, vẽ thanh dọc ± sai số gộp.')}</div>
${foot(8)}</section>
<section class="page">
${head('CÂU HỎI BÁO CÁO', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Từ số chỉ cổng quang đến động lượng ★</h3>${tag('9·1')}
${vd('Phần I', `Xe khối lượng ${m('0{,}250\\ \\mathrm{kg}')} gắn tấm cản quang rộng ${m('5{,}00\\ \\mathrm{cm}')}, chắn cổng quang ${m('0{,}100\\ \\mathrm s')}. Chiều dương là chiều chuyển động của xe. Động lượng của xe là`
  + p1([`${m('12{,}5')}${pk}.`, `${m('0{,}125')}${pk}.`, `${m('0{,}0250')}${pk}.`, `${m('0{,}500')}${pk}.`]), 0)}
${tl('Phần I', `Xe khối lượng ${m('0{,}420\\ \\mathrm{kg}')} gắn tấm cản quang rộng ${m('4{,}00\\ \\mathrm{cm}')}, chắn cổng quang ${m('0{,}080\\ \\mathrm s')}. Chiều dương là chiều chuyển động của xe. Động lượng của xe là`
  + p1([`${m('0{,}0336')}${pk}.`, `${m('21{,}0')}${pk}.`, `${m('0{,}210')}${pk}.`, `${m('0{,}00134')}${pk}.`]), chon())}
<h3><i>2</i>Dạng 2 · Va chạm mềm: ${d} so với ${e} ★★</h3>${tag('9·2')}
${vd('Phần III', `Va chạm mềm: xe 1 (${m('0{,}305\\ \\mathrm{kg}')}) va vào xe 2 (${m('0{,}200\\ \\mathrm{kg}')}) đứng yên, hai xe dính nhau. Tấm cản quang ${m('5{,}00\\ \\mathrm{cm}')}; ${m('t_1=0{,}083\\ \\mathrm s')}; ${m('t\\prime=0{,}140\\ \\mathrm s')}; sai số gộp ${m('\\varepsilon\\approx2{,}6\\,\\%')}. Độ lệch ${d} giữa ${pp} và ${m('p')} là bao nhiêu phần trăm? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, 5)}
${tl('Phần III', `Va chạm mềm: xe 1 (${m('0{,}400\\ \\mathrm{kg}')}) va vào xe 2 (${m('0{,}300\\ \\mathrm{kg}')}) đứng yên, hai xe dính nhau. Tấm cản quang ${m('4{,}00\\ \\mathrm{cm}')}; ${m('t_1=0{,}120\\ \\mathrm s')}; ${m('t\\prime=0{,}213\\ \\mathrm s')}; sai số gộp ${m('\\varepsilon\\approx1{,}8\\,\\%')}. Độ lệch ${d} giữa ${pp} và ${m('p')} là bao nhiêu phần trăm? <i>(Kết quả làm tròn đến chữ số hàng phần mười.)</i>`, lines(4) + p3())}
<h3><i>3</i>Dạng 3 · Hai xe đẩy nhau: dấu và sai số của ${pp} ★★★</h3>${tag('9·3')}
${vd('Phần II', `Hai xe đứng yên, lò xo nén giữa chúng; xe 1 nặng ${m('0{,}300\\ \\mathrm{kg}')}, xe 2 nặng ${m('0{,}500\\ \\mathrm{kg}')}, tấm cản quang cùng rộng ${m('4{,}00\\ \\mathrm{cm}')}. Cắt dây: xe 1 sang trái, ${m('t_1\\prime=0{,}160\\ \\mathrm s')}; xe 2 sang phải, ${m('t_2\\prime=0{,}265\\ \\mathrm s')}. Chọn chiều dương sang phải; ${nw(`${m('\\Delta m=0{,}001\\ \\mathrm{kg}')},`)} ${m('\\Delta t=0{,}001\\ \\mathrm s')}.`
  + p2([`Trước khi cắt dây, tổng động lượng của hai xe bằng 0.`, `${m('p_1\\prime=-0{,}0750')}${pk}.`, `${m('p_1\\prime')} và ${m('p_2\\prime')} cùng dấu.`, `${m('|p\\prime|\\le\\Delta p\\prime')} (với ${m('\\Delta p\\prime\\approx0{,}0012')}${pk}) nên động lượng bảo toàn trong sai số.`]), 3)}
${tl('Phần II', `Cùng thí nghiệm hai xe đẩy nhau: xe 1 nặng ${m('0{,}400\\ \\mathrm{kg}')} sang trái, ${m('t_1\\prime=0{,}200\\ \\mathrm s')}; xe 2 nặng ${m('0{,}250\\ \\mathrm{kg}')} sang phải, ${m('t_2\\prime=0{,}126\\ \\mathrm s')}; tấm cản quang ${m('4{,}00\\ \\mathrm{cm}')}; <b>chiều dương sang trái</b>; ${nw(`${m('\\Delta m=0{,}001\\ \\mathrm{kg}')},`)} ${m('\\Delta t=0{,}001\\ \\mathrm s')}.`
  + p2([`${m('p_1\\prime=+0{,}0800')}${pk}.`, `${m('p_2\\prime=-0{,}0794')}${pk}.`, `${m('p\\prime=-0{,}0006')}${pk}.`, `${m('|p\\prime|\\le\\Delta p\\prime')} (với ${m('\\Delta p\\prime\\approx0{,}0015')}${pk}).`]), lines(3))}
<h3><i>4</i>Bài tổng hợp: đánh giá một bộ số liệu</h3>${tag('9·4')}
${tl('Phần II · gộp dạng 1–3', `Một nhóm làm 3 lần va chạm mềm. Cả ba lần đều có ${m('p\\prime\\gt p')}, với ${m('\\delta\\approx3{,}0\\,\\%')} và ${m('\\varepsilon\\approx2{,}0\\,\\%')} mỗi lần.`
  + p2([`Vì ${m('\\delta\\gt\\varepsilon')} nên chưa kết luận được động lượng bảo toàn trong sai số.`, `Ma sát của lớp khí giải thích được vì sao ${m('p\\prime\\gt p')}.`, `Ba lần lệch cùng một phía gợi ý sai số hệ thống.`, `Băng kê nghiêng xuống phía cổng 2 có thể làm ${pp} lớn hơn ${m('p')}.`]), lines(3))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web: quét mã ở trang cuối):</b> D1: C &nbsp;|&nbsp; D2: 1,4 &nbsp;|&nbsp; D3: a) Đúng · b) Đúng · c) Sai · d) Đúng &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Đúng</div>
${foot(9)}</section>`;
};

// Chuỗi "Xem lại ở Tập" theo nhãn tag thật trong bản tóm tắt
export const traTT = 'ý tưởng đo 1·1 · dụng cụ 1·2 · va chạm mềm 2·1 · xử lí sai số 2·2 · hai xe đẩy nhau 3·1 · bẫy 3·2 · phiếu thí nghiệm 1: 7·1 · phiếu thí nghiệm 2: 8·1 · câu hỏi báo cáo: 9·1';
