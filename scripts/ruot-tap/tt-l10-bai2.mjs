// Ruột tập bố cục TÓM TẮT (thầy chốt 17–18/12/2026, mẫu bai14-tomtat.mjs) cho VL10 Bài 2 · Quy tắc an toàn trong phòng thực hành (lesson 47).
// Nội dung theo content/lesson-samples/l10-an-toan-phong-thuc-hanh/theory.src.html (bản khớp SGK KNTT 17/12; số liệu bảng lấy từ build_figs.py:
// vôn kế 3,1; 6,2; 9,3; 12,4 V · nhiệt kế 125; 41; 29; 26 °C) + scripts/data/bai-tap-mau/47.json (3 dạng) + Dạng 4 "sự cố bất ngờ" (ô Thử sức đổi tình huống).
// Bài không có PhET (mô phỏng đồng hồ đa năng là mô phỏng riêng của web) → QR trỏ hai clip thí nghiệm dựng lại của bài.
// Đáp số tự làm / tổng hợp / thử thách tính bằng Python 18/12/2026.
// Dùng: RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/l10-bai2.mjs → out/ruot-tap-vl10-bai2-tomtat.pdf
import { hinhL10b2 as H } from './hinh-l10-bai2.mjs';

export const traTT = 'nhãn thiết bị 1·1 · kí hiệu 2·1 · mười quy tắc 2·2 · khoảng cách 2·3 · bẫy 3·1 · bài mẫu 3·2 · sự cố 3·3 · dạng 1 7·1 · dạng 2 7·2 · dạng 3 8·1 · dạng 4 8·2';

export const tomTat = (K, T) => {
  const { m, head, foot, tag } = K;
  const { tl, vd, p1, p2, p3, chon, cot, ktnTu, phet, thuThach, wl, lines } = T;
  const nw = (s) => `<span class="nw">${s}</span>`;
  const dT = m('\\Delta T');
  const CLIP = 'https://jgvbdbpvjdntdgzthumv.supabase.co/storage/v1/object/public/lesson-clips/clip/';
  // Kiểm tra nhanh: chép tl-quiz của theory.src.html (Câu 1–7), không in đáp án
  const ktn = ktnTu({
    1: { de: `Một dụng cụ ghi ${nw('6 V, DC')}. Bộ nguồn có Input ${nw('220 V ~')} và Output ${nw('3–12 V')} gồm cả cổng DC và cổng AC. Nối dụng cụ vào đâu là đúng?`,
      ops: [`Output AC, núm ở vạch ${nw('6 V')}, vì cũng là ${nw('6 V')}`, `Output DC, núm ở vạch ${nw('12 V')} cho dụng cụ hoạt động mạnh hơn`, `Input ${nw('220 V ~')}, vì đó là chỗ có điện`, `Output DC, núm ở vạch ${nw('6 V')}`], doc: true },
    2: { de: 'Lọ cồn có hai kí hiệu: chất dễ cháy và cấm lửa. Trên bàn đang đốt đèn cồn và có bộ nguồn, nên đặt lọ cồn ở đâu?',
      ops: ['Đậy kín nắp, để xa đèn cồn đang cháy và xa thiết bị điện', 'Sát đèn cồn, để rót thêm cho tiện', 'Cạnh ổ cắm, để nếu đổ thì chảy xuống sàn', 'Trên bộ nguồn cho đỡ chật bàn'], doc: true },
    3: { de: 'Thí nghiệm có tia laser. Cách làm đúng là',
      ops: ['nhìn thẳng vào đầu tia từ xa để canh cho chính xác.', 'đặt gương cho tia phản xạ ngang tầm mắt để cả lớp cùng xem.', 'hướng tia vào màn chắn thấp hơn tầm mắt, giữ khoảng cách, không nhìn vào tia hoặc tia phản xạ.', 'chiếu thử vào bạn bên cạnh để xem tia có đi thẳng không.'], doc: true },
    4: { de: `Một thiết bị ghi Input ${nw('110 V ~')}, phích cắm vừa khít ổ ${nw('220 V')} của phòng thực hành. Nhận định đúng là`,
      ops: ['an toàn, vì phích cắm vừa khít.', 'chỉ hỏng nếu để cắm lâu.', 'an toàn nếu bật công tắc thật nhanh rồi tắt.', `không được cắm: ${nw('220 V')} gấp đôi định mức ${nw('110 V')}, dễ cháy hỏng; phải hỏi giáo viên.`], doc: true },
    5: { de: 'Đèn cồn đã tắt được một phút, cốc nước vừa đun sôi không còn bốc khói. Muốn nhấc cốc ra, cần',
      ops: ['dùng kẹp hoặc găng chịu nhiệt, vì cốc vẫn còn rất nóng.', 'chạm nhanh đầu ngón tay thử xem còn nóng không.', 'dội nước lạnh lên cốc thuỷ tinh cho nguội ngay.', 'cầm bình thường vì không còn lửa, không còn khói.'], doc: true },
    6: { de: 'Nhóm đã lắp xong mạch và kiểm tra đủ dụng cụ. Giáo viên đang hướng dẫn nhóm khác. Việc đúng là',
      ops: ['bật nguồn thử một giây xem mạch có chạy không.', 'nhờ nhóm bên cạnh nhìn hộ rồi bật.', 'đợi giáo viên kiểm tra và cho phép rồi mới bật nguồn.', 'bật khi cả nhóm đã đọc xong hướng dẫn.'], doc: true },
    7: { de: 'Dây nguồn của bộ nguồn bị tróc vỏ, hở lõi đồng. Việc đúng là',
      ops: ['quấn tạm băng dính rồi dùng tiếp cho kịp giờ.', 'tắt công tắc, không dùng nữa và báo giáo viên để đổi dụng cụ khác.', 'tự cắt phần hở rồi nối lại cho gọn.', 'chỉ cầm vào phần vỏ còn lành khi dùng.'], doc: true },
  });

  return `
<!-- TRANG 1: mục tiêu, dự đoán, đọc nhãn thiết bị, thí nghiệm núm bộ nguồn -->
<section class="page">
${head('BÀI 2 · QUY TẮC AN TOÀN TRONG PHÒNG THỰC HÀNH', K.sub)}
<h3><i>1</i>Mục tiêu</h3>
<div class="card soft">
<div style="margin:.3mm 0"><span class="ck"></span>Đọc đúng <b>nhãn trên thiết bị</b> và <b>kí hiệu cảnh báo</b></div>
<div style="margin:.3mm 0"><span class="ck"></span>Vận dụng <b>10 quy tắc an toàn</b> khi thực hành</div>
<div style="margin:.3mm 0"><span class="ck"></span>Xử lí tình huống và <b>sự cố</b> ở bàn thực hành</div>
</div>
<h3><i>2</i>Dự đoán trước khi học</h3>
<div class="card fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin:0 0 1mm">Mạch đã lắp gần xong, bộ nguồn đã bật, còn một đầu dây chưa nối vào bóng đèn. Một bạn giục: “Nối nhanh đi, chỉ một giây thôi!” Việc đầu tiên cần làm trước khi cầm đầu dây đó là gì?</p>
<div class="opt"><span class="b">A</span><span>Nối ngay, vì dây có vỏ nhựa nên chạm vào là an toàn</span></div>
<div class="opt"><span class="b">B</span><span>Tắt công tắc nguồn, rồi mới nối dây</span></div>
<div class="opt"><span class="b">C</span><span>Đeo găng cao su rồi nối luôn khi nguồn còn bật</span></div>
<div class="opt"><span class="b">D</span><span>Nối bằng một tay, tay kia giấu ra sau lưng</span></div>
<div class="ln"><b>Dự đoán:</b></div></div>
${H.banDay('Bộ nguồn đang bật, còn một đầu dây hở.')}</div>
<h3><i>3</i>Đọc nhãn trên thiết bị</h3>${tag('1·1')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 42mm"><div>
<ul style="margin-top:0"><li><b>DC</b> (hoặc dấu —): dòng điện <b>một chiều</b>, ví dụ pin, đầu ra bộ nguồn học đường. Dấu — ghi cạnh số vôn, khác dấu “−” ở cực âm.</li></ul>
<ul><li><b>AC</b> (hoặc dấu ~): dòng điện <b>xoay chiều</b>, ví dụ điện ở ổ cắm trong nhà.</li></ul>
<ul><li>Cực dương: “+” hoặc màu <b>đỏ</b>. Cực âm: “−” hoặc màu <b>xanh</b>.</li></ul>
</div>${H.nhanNguon()}</div>
<div class="tt-ly"><ul style="margin-top:0"><li><b>Input (IN)</b>: đầu vào, nơi điện đi vào thiết bị. <b>Output (OUT)</b>: đầu ra, nơi thiết bị cấp điện cho mạch.</li></ul>
<ul><li>Số vôn ghi trên nhãn dụng cụ là <b>định mức</b>: mức dụng cụ hoạt động bình thường.</li></ul></div>
<div class="chot"><b>Đúng ba thông tin trên nhãn:</b> đúng loại dòng (DC/AC) · đúng chỗ nối (Output) · đúng số vôn (định mức).</div>
<div class="tt-ly"><ul style="margin-top:0"><li><b>Thí nghiệm núm bộ nguồn</b> (được giáo viên cho phép): đặt núm lần lượt ở các vạch 3; 6; 9; 12 V, mắc vôn kế một chiều vào hai cực Output (cực đỏ của vôn kế nối cực +), đọc số chỉ (số liệu minh hoạ):</li></ul></div>
<table class="gon"><tr><th style="width:44mm">Núm ở vạch (V)</th><th>3</th><th>6</th><th>9</th><th>12</th></tr>
<tr><td>Vôn kế chỉ (V)</td><td>3,1</td><td>6,2</td><td>9,3</td><td>12,4</td></tr>
<tr><td>Lệch (V)</td><td>0,1</td><td>0,2</td><td>0,3</td><td>0,4</td></tr></table>
<div class="tt-ly"><ul style="margin-top:.6mm"><li><b>Rút ra:</b> số chỉ luôn cao hơn vạch khoảng 3 %, do sai số của chính bộ nguồn. Vạch chỉ là giá trị gần đúng; trước khi nối dụng cụ nên đo lại bằng vôn kế.</li></ul>
<ul><li>Bóng ${nw('6 V')} ở vạch ${nw('6 V')} nhận ${nw('6,2 V')}, gần định mức; nhầm sang vạch ${nw('12 V')}, bóng nhận ${nw('12,4 V')}, hơn gấp đôi định mức, có thể cháy.</li></ul></div>
${ktn([1])}
${foot(1)}</section>

<!-- TRANG 2: kí hiệu, mười quy tắc, thí nghiệm khoảng cách, dụng cụ đo -->
<section class="page">
${head('KÍ HIỆU · MƯỜI QUY TẮC')}
<h3><i>1</i>Kí hiệu: nhìn hình dạng và màu trước, hình bên trong sau</h3>${tag('2·1')}
<div class="fig-side" style="grid-template-columns:1fr 46mm"><div>
<table class="gon"><tr><th style="width:30mm">Hình dạng, màu</th><th>Nhóm · việc phải làm</th></tr>
<tr><td>Tam giác, viền vàng</td><td><b>Cảnh báo</b>: cẩn thận (nhiệt độ cao, điện, chất dễ cháy, chất độc, tia laser…)</td></tr>
<tr><td>Tròn đỏ, gạch chéo</td><td><b>Cấm</b>: không được làm (cấm lửa, không bỏ vào thùng rác)</td></tr>
<tr><td>Tròn xanh</td><td><b>Bắt buộc</b>: phải làm (đeo mặt nạ phòng độc)</td></tr>
<tr><td>Thường không khung</td><td><b>Bảo quản</b>: nhận ra qua hình bên trong (đặt đứng, tránh nắng, dễ vỡ)</td></tr></table>
</div>${H.kiHieu()}</div>
<div class="tt-ly"><ul style="margin-top:.6mm"><li><b>Hoạt động rà phòng thực hành:</b> tìm ít nhất 5 kí hiệu (bộ nguồn, tủ hoá chất, chai cồn…), xếp vào nhóm rồi nói được việc phải làm. Kí hiệu cùng nhóm thường cùng hình dạng, cùng màu viền.</li></ul>${wl('Kí hiệu tìm được, nhóm:', 2)}</div>
${ktn([2])}
<h3><i>2</i>Mười quy tắc, bốn nhóm</h3>${tag('2·2')}
<table class="gon"><tr><th style="width:30mm">Nhóm</th><th>Quy tắc</th></tr>
<tr><td><b>Trước khi làm</b></td><td>Đọc hướng dẫn và kí hiệu trên thiết bị · kiểm tra thiết bị, dụng cụ còn tốt mới dùng · chỉ làm khi giáo viên cho phép</td></tr>
<tr><td><b>Với điện</b></td><td>Tắt công tắc nguồn trước khi cắm hay tháo · chỉ cắm khi số vôn của nguồn khớp với dụng cụ · dây dọc mép bàn, không vắt ngang lối đi · nước, dung dịch dẫn điện, chất dễ cháy để xa thiết bị điện</td></tr>
<tr><td><b>Với nhiệt và tia</b></td><td>Vật nóng cầm bằng kẹp, găng chịu nhiệt · đứng xa chỗ đang nung, chỗ có thể văng vật ra, đường đi của tia laser</td></tr>
<tr><td><b>Sau khi làm</b></td><td>Lau dọn, xếp dụng cụ về chỗ · chất thải đổ đúng chỗ quy định</td></tr></table>
<div class="tt-ly"><ul style="margin-top:.6mm"><li><b>Bốn thao tác nguy hiểm nhất:</b> cắm, rút phích điện (tắt công tắc trước, đúng số vôn) · dây điện bị hở (không dùng) · chiếu tia laser (không nhìn vào tia) · đun nước trên đèn cồn (dùng kẹp, cồn xa thiết bị điện).</li></ul>
<ul><li><b>Giữ cho dụng cụ đo không hỏng:</b> chọn đúng chức năng, thang đo, cắm que đo đúng lỗ · dòng cần đo không vượt giới hạn đo của ampe kế · máy biến áp vặn núm về mức thấp nhất, bật rồi mới tăng dần.</li></ul></div>
<h3><i>3</i>Thí nghiệm: xa lửa thì bớt nóng</h3>${tag('2·3')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div>
<ul style="margin-top:0"><li>Giáo viên đặt nhiệt kế cạnh ngọn đèn cồn, lần lượt cách 2; 5; 10; 20 cm, đợi số chỉ ổn định; cả lớp đứng xa quan sát. Nhiệt độ phòng ${nw('25 °C')}, sai số ${nw('±1 °C')}.</li></ul>
<table class="gon"><tr><th style="width:26mm">Cách đèn (cm)</th><th>2</th><th>5</th><th>10</th><th>20</th></tr>
<tr><td>Nhiệt kế (°C)</td><td>125</td><td>41</td><td>29</td><td>26</td></tr></table>
</div>${H.khoangCach()}</div>
<div class="tt-ly"><ul style="margin-top:.6mm"><li>Phần nóng hơn phòng: ${dT} = nhiệt kế chỉ − nhiệt độ phòng. Từ 5 ra 10 cm, ${dT} giảm từ ${nw('16 °C')} (41 − 25) xuống ${nw('4 °C')} (29 − 25).</li></ul>
<ul><li>${dT} không vượt quá ${nw('1 °C')} (sai số) thì chưa kết luận được là khác nhiệt độ phòng.</li></ul></div>
<div class="chot"><b>Kết luận:</b> ra xa nguồn nhiệt, nhiệt độ giảm rất nhanh, vì vậy phải giữ khoảng cách an toàn khi nung nóng.</div>
${ktn([3])}
${foot(2)}</section>

<!-- TRANG 3: ba cái bẫy, bài toán mẫu, xử lí sự cố -->
<section class="page">
${head('BA CÁI BẪY · BÀI TOÁN MẪU')}
<h3><i>1</i>Ba cái bẫy hay sập</h3>${tag('3·1')}
<div class="bay"><div class="nhan">Lỗi thường gặp</div>
<div class="trap"><span><b>“Cắm vừa khít là dùng được.”</b> Hình phích chỉ nói cắm được; số vôn trên nhãn mới nói dùng được. Quá áp có thể gây cháy, chập ngay lần bật đầu.</span></div>
<div class="trap"><span><b>“Hết lửa là hết nóng.”</b> Tắt lửa rồi, cốc vẫn nguội chậm và vẫn gây bỏng; mắt không đo được nhiệt độ. Dùng dụng cụ trước, tay sau.</span></div>
<div class="trap"><span><b>“Chuẩn bị xong là làm được.”</b> Đọc hướng dẫn và kiểm tra dụng cụ là cần nhưng chưa đủ; phép của giáo viên mới là đèn xanh.</span></div></div>
${ktn([4, 5, 6])}
<h3><i>2</i>Bài toán mẫu: xử lí tình huống ở bàn thực hành</h3>${tag('3·2')}
<div class="tt-ly fig-side" style="grid-template-columns:1fr 46mm"><div>
<p style="margin-top:0">Nhóm mắc bóng đèn ghi ${nw('6 V, DC')} vào bộ nguồn (Input ${nw('220 V ~')}; Output DC, núm vạch 3; 6; 9; 12 V). Núm đang ở vạch ${nw('12 V')}. Cốc nước đặt sát ổ cắm, dây nguồn vắt ngang lối đi. Nam định tháo bóng ra gắn lại khi nguồn còn bật. Giáo viên chưa cho phép bắt đầu. Chỉ ra các lỗi, rồi sắp xếp các việc cần làm trước khi bật nguồn.</p>
</div>${H.banLoi()}</div>
<table class="gon"><tr><th style="width:50mm">Câu trong đề</th><th>Quy tắc bị vi phạm</th></tr>
<tr><td>“núm ở vạch 12 V”</td><td>gấp đôi định mức: số vôn phải khớp</td></tr>
<tr><td>“cốc nước sát ổ cắm”</td><td>nước phải để xa thiết bị điện</td></tr>
<tr><td>“dây vắt ngang lối đi”</td><td>dây phải gọn, dọc mép bàn</td></tr>
<tr><td>“tháo bóng khi nguồn bật”</td><td>tắt công tắc nguồn trước</td></tr>
<tr><td>“chưa cho phép”</td><td>điều kiện chưa đủ: chưa được bật nguồn</td></tr></table>
<div class="tt-ly"><ul style="margin-top:.6mm"><li><b>Lời giải:</b> (1) Dừng, tắt công tắc nguồn rồi mới tháo, gắn bóng. (2) Dời cốc nước xa ổ cắm và bộ nguồn; xếp dây dọc mép bàn. (3) Xoay núm về vạch ${nw('6 V')} (nguồn cho khoảng ${nw('6,2 V')}), kiểm tra bóng nối ở Output DC. (4) Báo giáo viên kiểm tra, được cho phép mới bật nguồn.</li></ul>
<ul><li><b>Kiểm tra:</b> bốn lỗi và một điều kiện chưa đủ ứng với năm quy tắc; mỗi điều có một việc sửa (việc 2 sửa cả lỗi nước và lỗi dây).</li></ul></div>
<h3><i>3</i>Khi có sự cố bất ngờ</h3>${tag('3·3')}
<div class="chot"><b>Bốn bước:</b> (1) Dừng thí nghiệm, lùi ra · (2) Tắt nguồn điện nếu làm được an toàn · (3) Báo ngay giáo viên · (4) Làm theo hướng dẫn của giáo viên.</div>
<div class="tt-ly"><ul style="margin-top:.4mm"><li><b>Cháy:</b> ngắt hết điện, dời chất dễ cháy ra xa; không dội nước vào đám cháy có thiết bị điện, dầu, cồn (cồn hoà vào nước, loang theo nước nên cháy lan rộng).</li></ul>
<ul><li><b>Điện giật:</b> ngắt nguồn ngay, hoặc tách người bị nạn bằng vật cách điện khô; không chạm tay trần.</li></ul></div>
${ktn([7])}
<h3><i>4</i>Đời sống</h3>
<div class="tt-ly"><ul style="margin-top:0"><li><b>Nhà bếp:</b> bình ga xa nguồn lửa; rút phích bằng cách cầm thân phích, không giật dây; ấm đun không đặt sát ổ cắm hay chỗ ướt.</li></ul>
<ul><li><b>Chung cư:</b> tủ điện có kí hiệu “nguy hiểm điện”, đọc kí hiệu trước khi mở. <b>Góc học tập:</b> dao rọc giấy, com-pa là vật sắc nhọn, dùng xong cất vào hộp.</li></ul></div>
${foot(3)}</section>

<!-- TRANG 4–5: ghi chú sau buổi học (Cornell) -->
<section class="page">
${head('GHI CHÚ SAU BUỔI HỌC', 'Che phần tóm tắt, trả lời các câu ở cột trái, sau đó đối chiếu')}
${cot('<b>1.</b> DC, AC, “+”, “−”, Input, Output nghĩa là gì?', 4)}
${cot('<b>2.</b> Hình dạng và màu của kí hiệu cho biết gì? Kể bốn nhóm.', 4)}
${cot('<b>3.</b> Ba việc phải làm trước khi bắt đầu thí nghiệm?', 3)}
${cot('<b>4.</b> Bốn quy tắc khi làm việc với điện?', 4)}
${cot('<b>5.</b> Với vật nóng và tia laser phải làm gì, vì sao?', 3)}
${cot('<b>6.</b> Bốn bước khi có sự cố bất ngờ? Làm xong thí nghiệm phải làm gì?', 4)}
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
<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>${thuThach([
    ['★', 'Kí hiệu “cấm lửa” có hình dạng, màu thế nào, thuộc nhóm nào và có ý nghĩa gì?', 2],
    ['★★', `Dụng cụ ghi ${nw('9 V, DC')}. Bộ nguồn đo được: vạch 3; 6; 9; 12 V cho 3,1; 6,2; 9,3; 12,4 V. Đặt núm ở vạch nào? Vôn kế dự kiến chỉ bao nhiêu, cao hơn định mức bao nhiêu phần trăm?`, 3],
    ['★★★', 'Cần đun nước bằng đèn cồn trên bàn đang có bộ nguồn đang dùng (hình bên). Nêu ba điều chỉnh cách bố trí để an toàn.', 4],
  ])}</div>${H.banDen('Bàn đang đun nước bằng đèn cồn và dùng bộ nguồn.')}</div>
<h3><i>3</i>Video thí nghiệm</h3>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${phet([
    [CLIP + 'tn-l10-an-toan-01-20261127.mp4', 'Núm bộ nguồn và vôn kế', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
    [CLIP + 'tn-l10-an-toan-02-20261127.mp4', 'Đèn cồn và nhiệt kế', wl('Dự đoán:', 1) + wl('Thấy:', 2)],
  ])}</div>
${foot(6)}</section>

<!-- TRANG 7–9: bài tập mẫu theo cấu trúc đề TN THPT của Bộ (E1); ví dụ để trống cho giáo viên giải mẫu -->
<section class="page">
${head('BÀI TẬP MẪU', 'Đề theo cấu trúc đề thi tốt nghiệp THPT: Phần I chọn A–D, Phần II Đúng/Sai, Phần III trả lời ngắn')}
<h3><i>1</i>Dạng 1 · Đọc nhãn thiết bị: DC, AC, Input, Output, cực + và − ★</h3>${tag('7·1')}
${vd('Phần I', `Một bộ sạc có nhãn <b>Input: 100–240 V ~</b>; <b>Output: DC 5 V, 2 A</b>. Một quạt mini ghi <b>5 V, DC</b>, có một dây đỏ và một dây xanh. Phát biểu nào sau đây <b>đúng</b>?`
  + p1(['Đầu Input cấp dòng điện một chiều cho quạt.', 'Quạt nối vào đầu Output; dây đỏ nối cực +.', 'Đầu Output cấp dòng điện xoay chiều.', 'Quạt nối vào đầu Input vì ở đó có điện áp cao hơn.'], true), 0)}
${tl('Phần I', `Một đèn bàn LED ghi <b>12 V, DC</b>. Bộ đổi nguồn nào sau đây dùng được cho đèn?`
  + p1([`Input ${nw('220 V ~')}, Output ${nw('12 V, AC')}`, `Input ${nw('220 V ~')}, Output ${nw('24 V, DC')}`, `Input ${nw('220 V ~')}, Output ${nw('12 V, DC')}`, `Input ${nw('12 V, DC')}, Output ${nw('220 V ~')}`], true), chon())}
<h3><i>2</i>Dạng 2 · Đọc kí hiệu qua hình dạng, màu rồi biết phải làm gì ★★</h3>${tag('7·2')}
${vd('Phần II', `<div class="fig-side" style="grid-template-columns:1fr 40mm"><div>Một thùng thu pin cũ dán bốn nhãn: <b>(1)</b> tam giác viền vàng, hình đầu lâu; <b>(2)</b> tròn đỏ gạch chéo, hình thùng rác; <b>(3)</b> tròn xanh, hình mặt nạ phòng độc; <b>(4)</b> hình chiếc cốc vỡ, không có khung.</div>${H.nhanThung('')}</div>`
  + p2(['Nhãn (1) thuộc nhóm cảnh báo.',
        'Nhãn (2) cho biết được phép bỏ pin cũ vào thùng rác thường.',
        'Trước khi mở thùng ra kiểm tra, phải đeo mặt nạ phòng độc.',
        'Cả bốn nhãn đều có khung bao quanh.']), 3)}
${tl('Phần III', `Một tủ dán sáu nhãn: ba tam giác viền vàng (chất dễ cháy, chất độc, tia laser), một tròn đỏ gạch chéo (cấm lửa), một tròn xanh (đeo mặt nạ phòng độc) và một hình cốc vỡ không có khung. Có bao nhiêu nhãn có khung bao quanh?`, lines(1) + p3())}
${foot(7)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>3</i>Dạng 3 · Giữ khoảng cách: số đo, sai số, quy tắc ★★★</h3>${tag('8·1')}
${vd('Phần III', `<div class="fig-side" style="grid-template-columns:1fr 44mm"><div>Nhiệt kế đặt cạnh ngọn đèn cồn đang cháy, lần lượt cách 3; 8; 15; ${nw('30 cm')}, chỉ 70; 33; 27; ${nw('25,5 °C')}. Nhiệt độ phòng ${nw('25 °C')}, sai số mỗi số đọc ${nw('±1 °C')}. Từ ${nw('3 cm')} ra ${nw('8 cm')}, phần nóng hơn nhiệt độ phòng giảm bao nhiêu °C?</div>${H.khoangCach('Cách đèn 3; 8; 15; 30 cm.', [3, 8, 15, 30])}</div>`, 3)}
${tl('Phần III', `Tấm kim loại được nung nóng. Nhiệt kế đặt lần lượt cách tấm 4; 10; 20; ${nw('40 cm')}, chỉ 62; 31; 26,8; ${nw('25,4 °C')}. Nhiệt độ phòng ${nw('25 °C')}. Phần nóng hơn nhiệt độ phòng ở ${nw('10 cm')} bằng bao nhiêu phần trăm phần nóng hơn nhiệt độ phòng ở ${nw('4 cm')}? <i>(Kết quả làm tròn đến hàng đơn vị.)</i>`, lines(3) + p3())}
<h3><i>4</i>Dạng 4 · Xử lí sự cố bất ngờ ở bàn thực hành ★★★</h3>${tag('8·2')}
${vd('Phần II', 'Đèn cồn trên bàn thực hành bị đổ, cồn cháy lan trên mặt bàn, gần bộ nguồn đang bật.'
  + p2(['Việc đầu tiên của mọi bạn trong nhóm là dừng tay, lùi ra khỏi chỗ cháy.',
        'Bạn ngồi gần công tắc phải băng qua chỗ cồn đang cháy để tắt nguồn ngay.',
        'Tạt nước vào chỗ cháy là cách nhanh và an toàn nhất.',
        'Cùng lúc, một bạn báo ngay cho giáo viên; cả nhóm làm theo hướng dẫn của giáo viên.']), 8)}
${tl('Phần I', `Đang làm thí nghiệm, dây nguồn của bộ nguồn bốc khói và có mùi khét. Các việc: (1) báo giáo viên; (2) dừng thí nghiệm, lùi ra; (3) tắt nguồn nếu làm được an toàn; (4) làm theo hướng dẫn của giáo viên. Thứ tự đúng là`
  + p1(['3 → 2 → 4 → 1', '2 → 3 → 1 → 4', '2 → 4 → 3 → 1', '1 → 4 → 2 → 3']), chon())}
${foot(8)}</section>
<section class="page">
${head('BÀI TẬP MẪU (TIẾP)')}
<h3><i>5</i>Bài tổng hợp: bàn thực hành trước giờ bật nguồn</h3>${tag('9·1')}
${tl('Phần II · gộp dạng 1–4', `Bóng đèn ghi ${nw('3 V, DC')} nối vào Output DC của bộ nguồn; núm đang ở vạch ${nw('6 V')}. Đo bằng vôn kế: các vạch 3; 6; 9; 12 V cho 3,1; 6,2; 9,3; ${nw('12,4 V')}. Lọ cồn dán nhãn tam giác viền vàng (chất dễ cháy) đặt cạnh bộ nguồn. Đèn cồn đang cháy, nhiệt kế cách đèn ${nw('5 cm')} chỉ ${nw('41 °C')}; nhiệt độ phòng ${nw('25 °C')}, sai số ${nw('±1 °C')}.`
  + p2([`Để núm ở vạch ${nw('6 V')} thì bóng nhận khoảng ${nw('6,2 V')}, gấp khoảng hai lần định mức.`,
        'Nhãn tam giác viền vàng trên lọ cồn thuộc nhóm cấm.',
        `Ở ${nw('5 cm')}, phần nóng hơn nhiệt độ phòng là ${nw('16 °C')}, lớn hơn nhiều so với sai số.`,
        `Chỉ cần xoay núm về vạch ${nw('3 V')} là nhóm được bật nguồn ngay, không cần chờ giáo viên.`]), lines(4))}
<div class="dap"><b>Đáp án phần tự làm (in ngược; bài cùng dạng trên web, mã QR trang ${12 + K.off}):</b> D1: C &nbsp;|&nbsp; D2: 5 &nbsp;|&nbsp; D3: 16 &nbsp;|&nbsp; D4: B &nbsp;|&nbsp; Tổng hợp: a) Đúng · b) Sai · c) Đúng · d) Sai</div>
${foot(9)}
</section>`;
};
