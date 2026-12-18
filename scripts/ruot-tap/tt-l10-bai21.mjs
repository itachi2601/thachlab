// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs, tt-l10-bai18.mjs) cho VL10 Bài 21 · Moment lực. Cân bằng của vật rắn (lesson 66).
// Nội dung theo content/lesson-samples/l10-moment-luc/theory.src.html (bản khớp SGK KNTT 17/12: mở bài búa nhổ đinh, hành trang H1–H2, II.1 moment lực + thí nghiệm
// mở cửa, II.2 quy tắc moment + thí nghiệm thước có trục, II.3 điều kiện cân bằng tổng quát + ví dụ thanh tựa tường, II.4 ngẫu lực + thí nghiệm thước trên bàn,
// ba bẫy, bài toán mẫu thanh gỗ + túi gạo, thử sức tìm chỗ đặt giá đỡ, đời sống, thử thách).
// Dạng 1–5 theo scripts/data/bai-tap-mau/66.json; đề Ví dụ/Tự làm viết lại theo cấu trúc đề TN THPT của Bộ (E1).
// Bài không có PhET → QR trỏ 4 video thí nghiệm của bài. Soát chéo 18/12: số liệu "thay số" trong lý thuyết khác câu Kiểm tra nhanh và thí nghiệm cùng trang
// (quy tắc moment: 3,0 N · 0,10 m / 0,25 m thay cho 2,0 N · 0,15 m / 0,20 m trùng bảng thí nghiệm; ngẫu lực: cờ lê chữ thập thay cho thước 30 cm trùng thí nghiệm);
// thay số mở bài để HS tự tính (không lộ đáp án Dự đoán). Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai21.mjs → out/ruot-tap-vl10-bai21-tomtat.pdf
import { hinhL10b21 as H } from './hinh-l10-bai21.mjs';

export const traTT = 'moment lực 1·1 · quy tắc moment 2·1 · cân bằng vật rắn 2·2 · ngẫu lực 3·1 · bẫy 3·2 · bài toán mẫu 3·3 · dạng 1–2 → 7·1–7·2 · dạng 3–5 → 8·1–8·3';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  // Ví dụ: dòng lấp đáy trang tối đa +1 so với bài giải mẫu (câu Phần I k = 0: không thêm)
  const vd = (phan, de, k) => T.vd(phan, de, k).replace('class="mau gian"', `class="mau gian" data-gian="${k ? 1 : 0}"`);
  // Tự làm: g = số dòng lấp đáy tối đa (Phần I: 0 để khung không quá ~4 dòng)
  const tl = (phan, de, khung, g = 2) => T.tl(phan, de, khung).replace('class="tl gian"', `class="tl gian" data-gian="${g}"`);
  const nw = (s) => `<span class="nw">${s}</span>`;
  const sm = (fig, w = 36) => fig.replace('<figure class="fig"', `<figure class="fig" style="width:${w}mm;justify-self:end"`);
  const u = (s) => nw(m(s));
  const N = (x) => u(`${x}\\ \\mathrm N`), mm = (x) => u(`${x}\\ \\mathrm m`), cm = (x) => u(`${x}\\ \\mathrm{cm}`), kg = (x) => u(`${x}\\ \\mathrm{kg}`);
  const Nm = (x) => u(`${x}\\ \\mathrm{N\\cdot m}`), dg = (x) => u(`${x}^\\circ`);
  const ul = (s) => `<div class="tt-ly"><ul style="margin-top:0">${s}</ul></div>`;
  // Kiểm tra nhanh: chép H1–H2 (hành trang) và tl-quiz Câu 1–7 của theory.src.html, đánh số lại theo thứ tự in, không in đáp án; bỏ "em"
  const ktn = ktnTu({
    1: { de: `Khoảng cách từ điểm ${m('O')} tới đường thẳng ${m('\\Delta')} là`,
      ops: [`độ dài đoạn nối ${m('O')} với một điểm bất kì trên ${m('\\Delta')}.`, `độ dài đoạn vuông góc kẻ từ ${m('O')} xuống ${m('\\Delta')}.`,
        `độ dài đoạn dài nhất nối ${m('O')} với ${m('\\Delta')}.`, `góc giữa đoạn nối ${m('O')} với ${m('\\Delta')} và ${m('\\Delta')}.`], doc: true },
    2: { de: `Đoạn ${u('OA=0{,}4\\ \\mathrm m')}. Đường thẳng ${m('\\Delta')} đi qua ${m('A')} và hợp với ${m('OA')} góc ${dg(30)}. Khoảng cách từ ${m('O')} tới ${m('\\Delta')} là`,
      ops: [mm('0{,}4'), mm('0{,}35'), mm('0{,}2'), mm('0{,}8')] },
    3: { de: `Nhổ một chiếc đinh cần moment ${Nm(36)} quanh điểm tì. Cầm búa cách điểm tì ${cm(30)}, ấn vuông góc cán. Lực cần dùng là`,
      ops: [N('10{,}8'), N('1{,}2'), N('0{,}0083'), N(120)] },
    4: { de: `Bập bênh có trục ở giữa, bỏ qua khối lượng ván. Minh ${kg(30)} ngồi cách trục ${mm('1{,}5')}. Lan ${kg(45)} phải ngồi bên kia, cách trục bao xa để bập bênh cân bằng?`,
      ops: [mm('1{,}0'), mm('2{,}25'), mm('1{,}5'), mm('0{,}67')] },
    5: { de: `Ván đồng chất dài ${mm(3)}, nặng ${N(300)}, gác lên hai bờ. Người nặng ${N(600)} đứng cách bờ trái ${mm(1)}. Lực bờ phải đỡ ván là`,
      ops: [N(450), N(350), N(550), N(1050)] },
    6: { de: `Lực ${N(100)} đặt ở tay cầm búa cách điểm tì ${mm('0{,}25')}, hợp với cán góc ${dg(30)}. Moment của lực đối với điểm tì là`,
      ops: [Nm(25), Nm('21{,}7'), Nm('12{,}5'), Nm(400)] },
    7: { de: `Đẩy mép cánh cửa rộng ${mm('0{,}8')} bằng lực ${N(50)}, hướng dọc mặt cửa thẳng vào bản lề. Moment của lực đối với trục bản lề là`,
      ops: [Nm(40), Nm(0), Nm('62{,}5'), 'lớn nhất, vì lực đặt xa bản lề nhất'], doc: true },
    8: { de: `Hai tay tác dụng ngẫu lực lên vô lăng, mỗi lực ${N(20)}, hai giá cách nhau ${mm('0{,}36')}. Kết luận nào đúng?`,
      ops: [`Hợp lực ${N(40)}, moment ${Nm('7{,}2')}.`, 'Hợp lực bằng 0 nên vô lăng đứng yên.', `Hợp lực bằng 0, moment ${Nm('3{,}6')}.`, `Hợp lực bằng 0, moment ${Nm('7{,}2')}.`], doc: true },
    9: { de: `Thanh ở bài toán mẫu (giá đỡ tại ${m('O')}, ${u('OA=0{,}4\\ \\mathrm m')}) đang nằm ngang cân bằng. Treo thêm vật ${N(5)} ở đầu ${m('B')}. Muốn thanh vẫn nằm ngang, ở ${m('A')} phải treo thêm`,
      ops: [N(10), N(5), N('2{,}5'), 'không cần, vì 5 N nhỏ hơn trọng lượng thanh'], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán búa nhổ đinh, hành trang, moment lực -->
<section class="page">
${head('BÀI 21 · MOMENT LỰC · CÂN BẰNG CỦA VẬT RẮN', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Nêu moment lực đặc trưng cho điều gì; tính moment của một lực, kể cả lực xiên</div>
<div style="margin:.3mm 0"><span class="ck"></span>Dùng quy tắc moment; nêu hai điều kiện cân bằng của vật rắn</div>
<div style="margin:.3mm 0"><span class="ck"></span>Nhận ra ngẫu lực và tính moment của ngẫu lực</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 50mm"><div>
<p style="margin:0 0 1mm">Minh cầm búa cách điểm tì ${cm(8)}, ấn ${N(300)}: đinh không nhúc nhích. Anh Tuấn cầm cuối cán, cách điểm tì ${cm(30)}, chỉ ấn ${N(150)}: đinh nhổ lên được. Cả hai ấn vuông góc với cán. Điều gì quyết định tác dụng làm quay của lực?</p>
<div class="opt"><span class="b">A</span><span>Chỉ độ lớn của lực.</span></div>
<div class="opt"><span class="b">B</span><span>Độ lớn lực và khoảng cách từ trục quay tới giá của lực.</span></div>
<div class="opt"><span class="b">C</span><span>Khối lượng của cái búa.</span></div>
<div class="opt"><span class="b">D</span><span>Tay ấn nhanh hay chậm.</span></div>
<div class="ln"><b>Dự đoán:</b></div><div class="ln"><b>Lí do:</b></div></div>
${H.buaNhoDinh('O: trục quay, chỗ đầu búa tì lên gỗ. Nét đứt: giá của lực (đường thẳng chứa lực).')}</div>
${ktn([1, 2])}
${ul(`<li><b>Nhắc nhanh:</b> khoảng cách từ điểm tới đường thẳng là độ dài đoạn vuông góc kẻ từ điểm đó. Tam giác vuông: cạnh đối = huyền × sin; cạnh kề = huyền × cos. Đòn bẩy (KHTN 8): lực nhỏ đặt xa điểm tựa cân bằng được lực lớn đặt gần.</li>`)}
<h3><i>3</i>Moment lực</h3>${tag('1·1')}
${ul('<li>Moment lực đặc trưng cho <b>tác dụng làm quay</b> của lực quanh một trục.</li>')}
<div class="fx"><div class="ten">Moment lực</div>
<div class="fxl">${m('M=F\\cdot d')}</div>
<ul class="dn"><li><span class="ky">${m('M')}</span><span>moment lực (N·m)</span></li><li><span class="ky">${m('F')}</span><span>độ lớn lực (N)</span></li><li><span class="ky">${m('d')}</span><span>cánh tay đòn (m)</span></li></ul>
<div class="fxg">Cánh tay đòn ${m('d')}: khoảng cách từ trục quay tới <b>giá</b> của lực (đường thẳng chứa lực), đo vuông góc.</div></div>
<div class="tt-ly">${wl(`Thay số mở bài · Minh: ${m('M=')}`, 1)}${wl(`Anh Tuấn: ${m('M=')}`, 1)}</div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div><ul style="margin-top:0">
<li><b>Lực xiên:</b> lực hợp với đoạn ${m('r')} (từ trục tới điểm đặt) góc ${m('\\alpha')} thì kéo dài giá lực, hạ vuông góc từ trục: ${u('d=r\\sin\\alpha')}.</li>
<li><b>Thí nghiệm mở cửa · Làm:</b> một ngón tay đẩy cửa vuông góc mặt cửa ở mép ngoài, ở giữa, sát bản lề. Cuối cùng đẩy ở mép ngoài, hướng thẳng vào bản lề.</li></ul></div>
${H.lucXien()}</div>
<div class="tt-ly">${wl('Quan sát: đẩy ở đâu nhẹ tay nhất? Lần cuối cửa có quay không?', 1)}${wl(`Rút ra (dùng ${m('M=F\\,d')}):`, 1)}</div>
${ktn([3])}
${foot(1)}</section>

<!-- TRANG 2: quy tắc moment, thí nghiệm thước có trục, điều kiện cân bằng tổng quát, thanh tựa tường -->
<section class="page">
${head('QUY TẮC MOMENT')}
<h3><i>1</i>Quy tắc moment</h3>${tag('2·1')}
${ul('<li>Áp dụng cho vật có <b>trục quay cố định</b>.</li>')}
<div class="fx"><div class="ten">Quy tắc moment lực</div>
<div class="fxl">${m("M_1+M_2+\\dots=M_1'+M_2'+\\dots")}</div>
<ul class="dn"><li><span class="ky">${m('M_1,\\,M_2,\\dots')}</span><span>moment làm quay thuận chiều kim đồng hồ (N·m)</span></li><li><span class="ky">${m("M_1',\\,M_2',\\dots")}</span><span>moment làm quay ngược chiều kim đồng hồ (N·m)</span></li></ul>
<div class="fxg">Ví dụ: vật ${N('3{,}0')} treo cách trục ${mm('0{,}10')} bên trái; lực kéo thẳng đứng cách trục ${mm('0{,}25')} bên phải: ${u('F\\cdot 0{,}25=3{,}0\\cdot 0{,}10')}, nên ${u('F=1{,}2\\ \\mathrm N')}.</div></div>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div><ul style="margin-top:0">
<li><b>Thí nghiệm thước có trục ở giữa · Làm:</b> treo quả nặng ${u('P_1=2{,}0\\ \\mathrm N')} cách trục ${u('d_1=15\\ \\mathrm{cm}')}; bên kia móc lực kế kéo thẳng đứng xuống ở ${u('d_2=10;\\ 15;\\ 20;\\ 30\\ \\mathrm{cm}')}, đọc ${m('F_2')} khi thước nằm ngang.</li>
<li><b>Quan sát</b> (số liệu mẫu): ghi ${m('F_2\\,d_2')} vào cột cuối.</li></ul>
<table class="gon"><tr><th>${m('d_2')} (cm)</th><th>${m('F_2')} (N)</th><th style="width:26mm">${m('F_2\\,d_2')} (N·cm)</th></tr>
<tr><td>10</td><td>3,10</td><td></td></tr><tr><td>15</td><td>2,00</td><td></td></tr><tr><td>20</td><td>1,52</td><td></td></tr><tr><td>30</td><td>0,99</td><td></td></tr></table></div>
${H.thuocTN()}</div>
<div class="tt-ly">${wl(`Rút ra: so cột cuối với ${u('P_1 d_1=')}`, 1)}${wl('Lần đo lệch nhiều nhất và lí do:', 1)}${wl(`Kết luận về tích ${m('F_2\\,d_2')}:`, 1)}</div>
${ul(`<li><b>Đơn vị:</b> hai vế cùng tính theo N·cm thì giữ cm được (${u('30\\ \\mathrm{N\\cdot cm}=0{,}30\\ \\mathrm{N\\cdot m}')}); moment cho theo N·m thì phải đổi ${m('d')} sang mét.</li>`)}
${ktn([4])}
<h3><i>2</i>Điều kiện cân bằng tổng quát của vật rắn</h3>${tag('2·2')}
<div class="tt-ly"><ul style="margin-top:0"><li>Vật rắn cân bằng khi đủ <b>hai</b> điều kiện: không tịnh tiến (tổng các lực bằng không) và không quay (tổng moment đối với một điểm bất kì bằng không).</li></ul></div>
<div class="fx"><div class="ten">Điều kiện cân bằng của vật rắn</div>
<div class="fxl">${m('\\sum\\vec F=\\vec 0')} &nbsp;;&nbsp; ${m('\\sum M=0')}</div>
<div class="fxg">Chiều quay chọn làm dương: moment ghi +; chiều kia ghi −.</div></div>
${ul('<li>Tổng moment bằng 0 chính là quy tắc moment: thuận kim = ngược kim.</li>')}
${ul('<li>Vật không có trục cố định: tự chọn một điểm làm trục; vật cân bằng thì chọn điểm nào cũng được. <b>Mẹo:</b> chọn điểm ở chỗ có lực chưa biết, lực ấy có ' + m('d=0') + ', biến khỏi phương trình moment.</li>')}
${ul(`<li><b>Ví dụ:</b> ván đồng chất dài ${mm(2)}, nặng ${N(200)}, hai đầu gác lên hai bờ. Trục qua bờ trái: ${u('N_{\\mathrm p}\\cdot 2=200\\cdot 1')}, nên ${u('N_{\\mathrm p}=100\\ \\mathrm N')}; tổng lực: ${u('N_{\\mathrm t}=100\\ \\mathrm N')}.</li>`)}
${ktn([5])}
${ul(`<li><b>Thanh tựa tường:</b> thanh đồng chất AB nặng ${N(200)}, đầu B tựa tường nhẵn, đầu A trên sàn nhám, thanh hợp với sàn ${dg(60)}. Lực: ${m('\\vec P')} ở trung điểm; ${m('\\vec N_B')} nằm ngang; ${m('\\vec N_A')} thẳng đứng; ma sát nghỉ ${m('\\vec F_{\\mathrm{ms}}')} ở A hướng vào tường.</li>`)}
${ul(`<li>Tổng lực: ${u('N_A=P=200\\ \\mathrm N')}, ${u('F_{\\mathrm{ms}}=N_B')}. Moment đối với A: ${u('P\\cdot\\tfrac{L}{2}\\cos 60^\\circ=N_B\\cdot L\\sin 60^\\circ')}, nên ${u('N_B=\\dfrac{P}{2\\tan 60^\\circ}\\approx 58\\ \\mathrm N')}. Sàn quá trơn thì chân thanh trượt ra.</li>`)}
${foot(2)}</section>

<!-- TRANG 3: ngẫu lực, thí nghiệm thước trên bàn, ba bẫy, bài toán mẫu thanh gỗ + túi gạo, đời sống -->
<section class="page">
${head('NGẪU LỰC · BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ngẫu lực</h3>${tag('3·1')}
${ul('<li><b>Ngẫu lực:</b> hai lực song song, ngược chiều, cùng độ lớn, cùng đặt vào một vật.</li>')}
${ul('<li>Tổng hai lực bằng 0: ngẫu lực chỉ làm biến đổi chuyển động <b>quay</b>.</li>')}
${ul('<li>Vật có trục cố định (vô lăng) quay quanh trục đó; vật tự do quay quanh trục qua trọng tâm, vuông góc mặt phẳng chứa ngẫu lực.</li>')}
<div class="fig-side" style="grid-template-columns:1fr 46mm"><div class="fx" style="margin-top:0"><div class="ten">Moment ngẫu lực</div>
<div class="fxl">${m('M=F\\cdot d')}</div>
<ul class="dn"><li><span class="ky">${m('F')}</span><span>độ lớn mỗi lực (N)</span></li><li><span class="ky">${m('d')}</span><span>khoảng cách giữa hai giá, cánh tay đòn của ngẫu lực (m)</span></li></ul>
<div class="fxg">Không phụ thuộc vị trí trục quay. Ví dụ: cờ lê chữ thập, hai tay mỗi tay ${N(40)}, hai giá cách nhau ${mm('0{,}50')}: ${u('M=40\\cdot 0{,}50=20\\ \\mathrm{N\\cdot m}')}.</div></div>
${H.voLang()}</div>
${ul('<li><b>Thí nghiệm thước trên bàn · Làm:</b> đặt thước 30 cm lên mặt bàn nhẵn; hai ngón tay đẩy hai đầu thước theo hai chiều ngược nhau, vuông góc thước, mạnh như nhau.</li>')}
<div class="tt-ly">${wl('Quan sát: thước trượt đi hay quay? Quay quanh vạch nào?', 1)}${wl('Rút ra:', 1)}</div>
<h3><i>2</i>Ba cái bẫy hay sập</h3>${tag('3·2')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Cánh tay đòn là khoảng cách tới điểm đặt lực.”</b> Cánh tay đòn đo vuông góc từ trục tới <b>giá</b> của lực; lực xiên thì ${u('d=r\\sin\\alpha')}.</span></div>
<div class="trap"><span><b>“Lực càng lớn, vật càng dễ quay.”</b> Tác dụng làm quay tuỳ moment ${u('M=Fd')}: giá lực đi qua trục thì ${u('d=0')}, lực lớn mấy cũng không làm quay.</span></div>
<div class="trap"><span><b>“Tổng lực bằng 0 là vật cân bằng.”</b> Vật không tịnh tiến nhưng vẫn có thể quay; cần thêm tổng moment bằng 0.</span></div></div>
${ktn([6, 7, 8])}
<h3><i>3</i>Bài toán mẫu: thanh gỗ và túi gạo</h3>${tag('3·3')}
<p style="margin:.4mm 0">Thanh gỗ đồng chất AB dài ${mm('1{,}2')}, trọng lượng ${N(40)}, kê trên giá đỡ nhọn tại O cách đầu A ${mm('0{,}4')}. Treo túi gạo ở A thì thanh nằm ngang cân bằng. Tìm trọng lượng túi gạo và lực giá đỡ tác dụng lên thanh.</p>
<div class="tt-ly fig-side" style="grid-template-columns:1fr 50mm"><div><ul style="margin-top:0">
<li>Đồng chất: trọng tâm G ở giữa, ${u('AG=0{,}6\\ \\mathrm m')}, nên ${u('OG=0{,}2\\ \\mathrm m')}.</li>
<li>Trục tại O (lực ${m('N')} có ${u('d=0')}): ${u('P_1\\cdot 0{,}4=40\\cdot 0{,}2')}, nên ${u('P_1=20\\ \\mathrm N')}.</li>
<li>Tổng lực: ${u('N=P_1+P=60\\ \\mathrm N')}, hướng lên.</li>
<li>Tự kiểm: moment quanh A: ${u('N\\cdot 0{,}4=24')} và ${u('P\\cdot 0{,}6=24\\ \\mathrm{N\\cdot m}')}.</li></ul></div>
${H.thanhMau()}</div>
${ul(`<li><b>Đổi chiều bài toán:</b> treo túi gạo ${N(60)} ở A, tìm chỗ đặt giá đỡ. Đặt ${u('OA=x')} thì ${u('OG=0{,}6-x')}: ${u('60x=40(0{,}6-x)')}, nên ${u('x=0{,}24\\ \\mathrm m')}. Túi càng nặng, giá đỡ càng phải dời về phía túi.</li>`)}
${ktn([9])}
<h3><i>4</i>Đời sống</h3>
${ul('<li>Búa nhổ đinh, kìm, kéo: cán dài cho moment lớn, cầm ở cuối cán đỡ tốn sức. Tay nắm cửa lắp ở mép xa bản lề để cánh tay đòn lớn nhất.</li><li>Đòn bẩy, xà beng: lực nhỏ ở cánh tay đòn dài bẩy được tảng đá nặng. Vô lăng, vòi nước: hai tay tạo ngẫu lực, chỉ làm quay.</li>')}
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell, 6 câu Trả bài) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> Moment lực đặc trưng cho điều gì? Viết công thức, đơn vị.', 3)}
${cot('<b>2.</b> Cánh tay đòn đo từ đâu tới đâu? Lực xiên góc α với cán thì sao?', 3)}
${cot('<b>3.</b> Phát biểu quy tắc moment. Áp dụng cho vật nào?', 3)}
${cot('<b>4.</b> Hai điều kiện cân bằng của vật rắn? Nên chọn trục ở đâu?', 3)}
${cot('<b>5.</b> Ngẫu lực là gì, gây ra chuyển động gì? Moment ngẫu lực có phụ thuộc trục không?', 3)}
${cot('<b>6.</b> “Tổng lực bằng 0 thì vật cân bằng” — đúng hay sai? Nêu một ví dụ.', 3)}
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
    ['★', `Lực ${N(15)} vuông góc tay quay, cách trục ${mm('0{,}2')}. Tính moment của lực.`, 2],
    ['★★', `Lực ${N(40)} đặt ở mép cửa cách bản lề ${mm('0{,}9')}, hợp với mặt cửa góc ${dg(60)}. Tính moment của lực đối với trục bản lề.`, 3],
    ['★★★', `Thanh nhẹ dài ${mm(1)} kê trên hai giá ở hai đầu A, B; treo vật ${N(300)} cách A ${mm('0{,}4')}. Tìm lực mỗi giá tác dụng lên thanh.`, 3],
  ])}
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm 4mm">${phet([
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-moment-luc-01-20261128.mp4', 'Đẩy cửa ở nhiều chỗ, nhiều hướng', wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-moment-luc-02-20261127.mp4', 'Thước có trục quay ở giữa', wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-moment-luc-03-20261127.mp4', 'Thước bị đẩy ở hai đầu', wl('Dự đoán:', 1) + wl('Thấy:', 1)],
    ['https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/tn-l10-moment-luc-04-20261203.mp4', 'Dời giá đỡ dưới thanh gỗ', wl('Dự đoán:', 1) + wl('Thấy:', 1)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Moment của lực: tính M, tìm lực khi đổi chỗ đặt ★</h3>${tag('7·1')}
${vd('Phần II', `Một cánh cửa rộng ${mm('0{,}90')} quay quanh bản lề. Đẩy cửa bằng lực ${N(20)} vuông góc với mặt cửa, tại điểm cách bản lề ${cm(75)}.`
  + p2([`Moment của lực đối với trục bản lề là ${Nm(15)}.`,
        `Đẩy tại điểm cách bản lề ${cm(15)} mà vẫn có moment đó thì cần lực ${N(100)}.`,
        `Đẩy bằng lực ${N(20)} vuông góc mặt cửa ở mép ngoài thì moment nhỏ hơn ${Nm(15)}.`,
        'Đẩy ở mép ngoài, hướng dọc mặt cửa thẳng vào bản lề thì moment bằng 0.']), 5)}
${tl('Phần II', `Vặn bu lông bằng cờ lê: tay cầm cách tâm bu lông ${mm('0{,}25')}, lực vuông góc với cán cờ lê. Bu lông cần moment ${Nm(18)} mới bắt đầu xoay.`
  + p2([`Cánh tay đòn của lực đối với tâm bu lông là ${mm('0{,}25')}.`,
        `Lực tay ít nhất phải bằng ${N(72)}.`,
        `Cầm gần tâm hơn, cách tâm ${mm('0{,}15')}, thì lực cần nhỏ hơn ${N(72)}.`,
        `Nối thêm ống để cầm cách tâm ${mm('0{,}45')} thì lực cần ${N(32)}.`]), lines(2), 3)}
<h3><i>2</i>Dạng 2 · Lực xiên: tìm cánh tay đòn rồi tính moment ★★</h3>${tag('7·2')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 46mm"><div>Để quay cối xay đá, người ta đẩy núm cầm A cách tâm cối ${u('r=0{,}30\\ \\mathrm m')}. Lực đẩy ${N(80)} nằm trong mặt phẳng ngang, giá của lực hợp với đường nối núm – tâm góc ${dg(40)}. Trục quay qua tâm cối, thẳng đứng. Moment của lực đối với trục quay là bao nhiêu ${m('\\mathrm{N\\cdot m}')} (làm tròn đến hàng phần mười)?</div>${sm(H.coiXay(), 46)}</div>`, 4)}
${tl('Phần II', `Dùng cờ lê vặn bu lông: tay đặt cách tâm bu lông ${mm('0{,}40')}, lực ${N(50)} hợp với cán cờ lê góc ${dg(30)}.`
  + p2([`Cánh tay đòn của lực đối với tâm bu lông là ${mm('0{,}40')}.`,
        `Moment của lực đối với tâm bu lông là ${Nm(10)}.`,
        'Nếu lực vuông góc với cán (cùng độ lớn, cùng chỗ đặt), moment tăng gấp đôi.',
        `Muốn có moment ${Nm(10)} bằng lực vuông góc với cán, đặt cùng chỗ, cần lực ${N(40)}.`]), lines(3), 3)}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Ngẫu lực: hợp lực và moment ★★</h3>${tag('8·1')}
<div class="fig-side" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4mm">
${vd('Phần I', `Người lái tàu đặt hai tay vào hai tay nắm ở hai đầu một đường kính bánh lái; hai tay nắm cách nhau ${mm('0{,}90')}. Mỗi tay đẩy lực ${N(30)} theo phương tiếp tuyến, hai lực ngược chiều, cùng làm bánh lái quay một chiều. Moment của ngẫu lực là`
  + p1([Nm(27), Nm('13{,}5'), Nm(54), Nm('33{,}3')]).replace('<div class="nhap"></div>', '').replace('class="tn"', 'class="tn" style="grid-template-columns:1fr"'), 2)}
${tl('Phần I', `Vặn vòi nước bằng hai ngón tay, mỗi ngón đẩy lực ${N(6)}, hai lực song song ngược chiều, hai giá cách nhau ${cm('5{,}0')}. Moment của ngẫu lực là`
  + p1([Nm('0{,}15'), Nm('0{,}60'), Nm('0{,}30'), Nm(120)]).replace('<div class="nhap"></div>', '').replace('class="tn"', 'class="tn" style="grid-template-columns:1fr"'), wl('Lời giải ngắn:', 1) + chon(), 0)}
</div>
<h3><i>4</i>Dạng 4 · Thanh có trọng lượng trên giá đỡ ★★★</h3>${tag('8·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 46mm"><div>Hai khối nặng gắn chặt ở hai đầu A, B của thanh đồng chất AB dài ${mm('1{,}0')}, trọng lượng ${N(20)}. Khối ở A nặng ${N(40)}, khối ở B nặng ${N(20)} (bỏ qua kích thước các khối). Thanh đặt trên giá đỡ nhọn O và nằm ngang cân bằng.</div>${sm(H.thanhHaiKhoi(''), 46)}</div>`
  + p2(['Trọng lực của thanh đặt tại trung điểm G của thanh.',
        'Giá đỡ O nằm gần đầu A hơn đầu B.',
        `Khoảng cách ${u('OA=0{,}33\\ \\mathrm m')}.`,
        `Lực giá đỡ tác dụng lên thanh bằng ${N(60)}.`]), 5)}
${tl('Phần III', `Thanh đồng chất AB dài ${mm('1{,}2')}, trọng lượng ${N(30)}. Treo vật ${N(60)} ở A và vật ${N(15)} ở B. Đặt giá đỡ nhọn O dưới thanh để thanh nằm ngang cân bằng. Khoảng cách OA bằng bao nhiêu mét (làm tròn đến hàng phần trăm)?`, lines(3) + p3(), 3)}
<h3><i>5</i>Dạng 5 · Thanh gắn bản lề giữ bằng dây xiên ★★★</h3>${tag('8·3')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 46mm"><div>Thanh đồng chất AB dài ${mm('1{,}5')}, trọng lượng ${N(40)}, nằm ngang, đầu A gắn vào tường bằng bản lề; biển hiệu ${N(16)} gắn ở đầu B. Dây buộc vào điểm C với ${u('AC=1{,}2\\ \\mathrm m')}, đầu kia buộc vào tường phía trên bản lề; dây hợp với thanh góc ${dg(30)}.</div>${sm(H.banLe(''), 46)}</div>`
  + p2([`Cánh tay đòn của lực căng dây đối với trục qua A là ${mm('1{,}2')}.`,
        `Lực căng của dây bằng ${N(90)}.`,
        'Thành phần thẳng đứng của lực bản lề tác dụng lên thanh hướng xuống.',
        `Thành phần nằm ngang của lực bản lề có độ lớn khoảng ${N(78)}.`]), 5)}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
${tl('Phần III · dạng 5', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Thanh đồng chất AB dài ${mm('1{,}2')}, trọng lượng ${N(20)}, nằm ngang; đầu A gắn vào tường bằng bản lề, đầu B treo vật ${N(40)}. Dây buộc ở B, đầu kia buộc vào tường phía trên A, dây hợp với thanh góc ${dg(45)}. Lực căng dây bằng bao nhiêu niutơn (làm tròn đến hàng phần mười)?</div>${sm(H.banLeTT(45, true), 40)}</div>`, lines(3) + p3(), 4)}
<h3><i>6</i>Bài tổng hợp: thanh trên giá đỡ</h3>${tag('9·1')}
${tl('Phần II · gộp dạng 1, 4', `Thanh đồng chất AB dài ${mm('2{,}0')}, trọng lượng ${N(50)}, đặt trên giá đỡ nhọn O cách A ${mm('0{,}5')}. Treo một vật ở A thì thanh nằm ngang cân bằng.`
  + p2([`Cánh tay đòn của trọng lực thanh đối với O là ${mm('0{,}5')}.`,
        `Vật treo ở A nặng ${N(50)}.`,
        `Lực giá đỡ tác dụng lên thanh bằng ${N(50)}.`,
        `Thay vật ở A bằng vật ${N(75)} thì phải dời giá đỡ về phía A một đoạn ${mm('0{,}1')} để thanh lại nằm ngang.`]), lines(4), 6)}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang cuối bài):</b> D1: a) Đúng · b) Đúng · c) Sai · d) Sai &nbsp;|&nbsp; D2: a) Sai · b) Đúng · c) Đúng · d) Sai &nbsp;|&nbsp; D3: C &nbsp;|&nbsp; D4: 0,34 &nbsp;|&nbsp; D5: 70,7 &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Đúng · c) Sai · d) Đúng</div>
${foot(9)}</section>`;
};
