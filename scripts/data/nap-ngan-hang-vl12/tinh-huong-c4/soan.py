# A1 (16/12/2026) — TÌNH HUỐNG THỰC TẾ dạng CÂU CHÙM cho VL12 Chương 4 Vật lí hạt nhân.
# Đề + số liệu + lời giải TỰ SOẠN (bối cảnh Việt Nam), theo phong cách đề Bộ (B1–B12) và docs/QUY-TAC-LOI-GIAI.md.
# Khung (hàm trợ giúp + xuất file) chép từ tinh-huong-c2/soan.py.
#   python3 scripts/data/nap-ngan-hang-vl12/tinh-huong-c4/soan.py
import json, os, html

P = lambda s: f'<p class="text-base leading-relaxed my-2">{s}</p>'
def H(*lines): return "".join(P(x) for x in lines)
def BANG(h, rows):  # bảng số liệu đo nhiều lần (hàng tiêu đề + mỗi lần đo một hàng) — lib/question-table.ts dùng cùng class
    th = "".join(f"<th>{x}</th>" for x in h)
    tr = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows)
    return f'<div class="q-table-wrap"><table class="q-table"><tbody><tr>{th}</tr>{tr}</tbody></table></div>'


T221 = "Kí hiệu hạt nhân, số nuclôn, đồng vị"
T225 = "Định luật bảo toàn trong phản ứng hạt nhân"
T226 = "Năng lượng toả ra của phản ứng hạt nhân"
T227 = "Nhà máy điện hạt nhân và phản ứng nhiệt hạch"
T228 = "Các tia phóng xạ α, β, γ"
T229 = "Định luật phóng xạ và chu kì bán rã"
T230 = "Độ phóng xạ và bài toán xác định tuổi"
T231 = "Liều chiếu xạ và tác hại của phóng xạ"
T232 = "Nguyên tắc an toàn khi làm việc với nguồn phóng xạ"

Q, GROUPS = [], []
cur = {}
def chum(ma, ten, *dan):
    cur.update(ma=ma, dan=H(*dan), n=0)
    GROUPS.append(dict(ma=ma, ten=ten, dan=cur["dan"], keys=[]))
def _add(d, topic, diff, noi):
    cur["n"] += 1
    d.update(key=f'{cur["ma"]}-{cur["n"]}', topic=topic, diff=diff, dan=cur["dan"], nhom=cur["ma"])
    if noi: d["noiCauTruoc"] = True
    Q.append(d); GROUPS[-1]["keys"].append(d["key"])
def mc(topic, diff, q, opts, ans, exp, notes): _add(dict(type="multiple_choice", question=H(q), options=opts, answer=ans, explanation=H(*exp), distractorNotes=notes), topic, diff, False)
def tf(topic, diff, q, sts, exp): _add(dict(type="true_false", question=H(q), statements=[{"text": t, "answer": a} for t, a in sts], explanation=H(*exp)), topic, diff, False)
def sa(topic, diff, q, ans, exp, noi=False): _add(dict(type="short_answer", question=H(q), answer=ans, explanation=H(*exp)), topic, diff, noi)

U235 = r"$^{235}_{92}\text{U}$"

# ---------------- 1. Tổ máy điện hạt nhân ----------------
chum("th12c4-01", "Tổ máy của nhà máy điện hạt nhân",
     r"Dự án điện hạt nhân ở Ninh Thuận được khởi động lại. Giả sử một tổ máy dùng lò phản ứng có công suất nhiệt $3000$ MW, nhiên liệu là " + U235 + r"; mỗi phân hạch toả trung bình $200$ MeV. Hiệu suất chuyển nhiệt năng thành điện năng của tổ máy là $33\%$.",
     r"Lấy $1$ MeV $= 1{,}6 \cdot 10^{-13}$ J; số Avogadro $N_A = 6{,}02 \cdot 10^{23}$ mol$^{-1}$; khối lượng mol của " + U235 + r" là $235$ g/mol.")
mc(T227, "de",
   r"Trong lò phản ứng, các thanh điều khiển (chứa bo hoặc cađimi) có tác dụng",
   [r"làm chậm neutron để neutron dễ gây phân hạch hơn.",
    r"hấp thụ bớt neutron để phản ứng dây chuyền ổn định.",
    r"truyền nhiệt từ vùng hoạt ra thiết bị sinh hơi nước.",
    r"tăng năng lượng toả ra của mỗi phản ứng phân hạch."],
   1,
   [r"Thanh điều khiển hấp thụ neutron, giữ hệ số nhân neutron $k = 1$ để phản ứng dây chuyền diễn ra ổn định, có điều khiển.",
    r"Làm chậm neutron là việc của chất làm chậm (nước, than chì); tải nhiệt là việc của chất tải nhiệt; năng lượng mỗi phân hạch không do thanh điều khiển quyết định.",
    "Chọn B."],
   {"A": "Nhầm thanh điều khiển với chất làm chậm.", "C": "Nhầm với vai trò của chất tải nhiệt.", "D": "Năng lượng mỗi phân hạch do phản ứng quyết định, không đổi theo thanh điều khiển."})
sa(T226, "trung-binh",
   r"Khối lượng " + U235 + r" bị phân hạch trong một ngày đêm ($24$ giờ) của lò bằng bao nhiêu kilôgam (làm tròn kết quả đến chữ số hàng phần mười)?",
   "3,2",
   [r"Nhiệt năng toả ra trong một ngày: $Q = Pt = 3{,}0 \cdot 10^{9} \cdot 86400 \approx 2{,}59 \cdot 10^{14}$ J.",
    r"Số phân hạch: $N = \dfrac{Q}{200 \cdot 1{,}6 \cdot 10^{-13}} \approx 8{,}10 \cdot 10^{24}$.",
    r"Khối lượng: $m = \dfrac{N}{N_A} \cdot 235 = \dfrac{8{,}10 \cdot 10^{24}}{6{,}02 \cdot 10^{23}} \cdot 235 \approx 3{,}16 \cdot 10^{3}$ g $\approx 3{,}2$ kg.",
    "Đáp số: 3,2 kg."])
tf(T227, "trung-binh",
   r"Xét tổ máy điện hạt nhân nói trên.",
   [(r"Nếu hệ số nhân neutron $k \gt 1$ kéo dài thì lò vẫn vận hành ổn định.", False),
    (r"Khi vận hành, tổ máy thải ra lượng khí $\text{CO}_2$ tương đương nhà máy nhiệt điện than cùng công suất.", False),
    (r"Công suất điện của tổ máy xấp xỉ $1000$ MW.", True),
    (r"Các nhà máy điện hạt nhân thương mại hiện nay khai thác năng lượng của phản ứng nhiệt hạch.", False)],
   [r"a) Sai. $k \gt 1$ kéo dài làm số phân hạch tăng theo cấp số nhân, công suất tăng vọt, lò mất kiểm soát; lò vận hành ổn định khi $k = 1$.",
    r"b) Sai. Phân hạch hạt nhân không đốt cháy nhiên liệu hoá thạch nên hầu như không thải $\text{CO}_2$ khi vận hành.",
    r"c) Đúng. $P_{\text{điện}} = 0{,}33 \cdot 3000 = 990$ MW $\approx 1000$ MW.",
    r"d) Sai. Nhà máy điện hạt nhân thương mại hiện nay dùng phản ứng phân hạch; phản ứng nhiệt hạch có điều khiển mới ở giai đoạn thí nghiệm."])

# ---------------- 2. Cọc gỗ Bạch Đằng ----------------
chum("th12c4-02", "Định tuổi cọc gỗ trận địa Bạch Đằng",
     r"Các nhà khảo cổ tìm thấy cọc gỗ của trận địa cọc trên sông Bạch Đằng. Gỗ tươi chứa đồng vị phóng xạ $^{14}_{6}\text{C}$ với tỉ lệ ổn định; khi cây bị chặt, lượng $^{14}_{6}\text{C}$ giảm dần do phóng xạ $\beta^-$ với chu kì bán rã $5730$ năm.",
     r"Đo được độ phóng xạ của $^{14}_{6}\text{C}$ trong mẫu gỗ cọc bằng $91\%$ độ phóng xạ của mẫu gỗ tươi cùng khối lượng, cùng loại.")
mc(T228, "de",
   r"Phương trình phóng xạ của $^{14}_{6}\text{C}$ là",
   [r"$^{14}_{6}\text{C} \to {}^{14}_{7}\text{N} + {}^{\ 0}_{-1}e + \bar{\nu}$",
    r"$^{14}_{6}\text{C} \to {}^{14}_{5}\text{B} + {}^{\ 0}_{+1}e + \nu$",
    r"$^{14}_{6}\text{C} \to {}^{10}_{4}\text{Be} + {}^{4}_{2}\text{He} + \gamma$",
    r"$^{14}_{6}\text{C} \to {}^{14}_{7}\text{N} + {}^{\ 0}_{+1}e + \bar{\nu}$"],
   0,
   [r"Phóng xạ $\beta^-$ phát ra electron ${}^{\ 0}_{-1}e$ và phản neutrino; số khối giữ nguyên, số hiệu nguyên tử tăng $1$: $^{14}_{6}\text{C} \to {}^{14}_{7}\text{N} + {}^{\ 0}_{-1}e + \bar{\nu}$.",
    r"Phương án B là phóng xạ $\beta^+$; phương án C là phóng xạ $\alpha$; phương án D sai bảo toàn điện tích ($6 \ne 7 + 1$).",
    "Chọn A."],
   {"B": "Nhầm β⁻ với β⁺.", "C": "Nhầm phóng xạ β với phóng xạ α.", "D": "Lấy đúng hạt nhân con nhưng nhầm hạt phát ra là positron, sai bảo toàn điện tích."})
sa(T230, "trung-binh",
   r"Tuổi của cọc gỗ (tính từ lúc cây bị chặt) bằng bao nhiêu năm (làm tròn kết quả đến chữ số hàng chục)?",
   "780",
   [r"Độ phóng xạ giảm theo $H = H_0 \cdot 2^{-t/T}$, nên $2^{-t/T} = 0{,}91$.",
    r"$t = T \cdot \dfrac{\ln(1/0{,}91)}{\ln 2} = 5730 \cdot \dfrac{0{,}0943}{0{,}693} \approx 780$ năm.",
    "Đáp số: 780 năm."])
tf(T229, "trung-binh",
   r"Xét quá trình phóng xạ của $^{14}_{6}\text{C}$ trong mẫu gỗ.",
   [(r"Sau $5730$ năm, độ phóng xạ của $^{14}_{6}\text{C}$ trong mẫu gỗ giảm còn một nửa.", True),
    (r"Sau $11460$ năm, toàn bộ $^{14}_{6}\text{C}$ trong mẫu gỗ đã phân rã hết.", False),
    (r"Cọc gỗ nằm trong lớp bùn lạnh dưới đáy sông nên chu kì bán rã của $^{14}_{6}\text{C}$ trong cọc dài hơn.", False),
    (r"Phương pháp này không dùng được để xác định tuổi của hoá thạch có tuổi khoảng $65$ triệu năm.", True)],
   [r"a) Đúng. Đó chính là định nghĩa chu kì bán rã.",
    r"b) Sai. $11460$ năm $= 2T$ nên còn $\dfrac{1}{4}$ lượng ban đầu.",
    r"c) Sai. Chu kì bán rã không phụ thuộc nhiệt độ, áp suất hay môi trường xung quanh.",
    r"d) Đúng. $65$ triệu năm gấp hơn $11000$ lần chu kì bán rã, lượng $^{14}_{6}\text{C}$ còn lại quá nhỏ, không đo được."])

# ---------------- 3. Máy xạ trị Co-60 ----------------
chum("th12c4-03", "Máy xạ trị dùng nguồn côban",
     r"Một bệnh viện ung bướu dùng máy xạ trị có nguồn $^{60}_{27}\text{Co}$ phát tia $\gamma$; chu kì bán rã của $^{60}_{27}\text{Co}$ là $5{,}27$ năm.",
     r"Nguồn mới lắp có độ phóng xạ $200$ TBq ($1$ TBq $= 10^{12}$ Bq). Bệnh viện thay nguồn khi độ phóng xạ còn $70\%$ giá trị ban đầu.")
mc(T228, "de",
   r"Tia $\gamma$ được dùng để chiếu vào khối u nằm sâu trong cơ thể vì tia $\gamma$",
   [r"là dòng hạt mang điện tích dương có khối lượng lớn.",
    r"là dòng electron chuyển động với tốc độ rất lớn.",
    r"có khả năng đâm xuyên mạnh qua các mô cơ thể.",
    r"bị lệch mạnh trong điện trường nên dễ hướng tới u."],
   2,
   [r"Tia $\gamma$ là sóng điện từ có bước sóng rất ngắn, không mang điện, đâm xuyên mạnh nên tới được khối u nằm sâu.",
    r"Phương án A mô tả tia $\alpha$, B mô tả tia $\beta^-$; D sai vì tia $\gamma$ không mang điện, không lệch trong điện trường.",
    "Chọn C."],
   {"A": "Nhầm với tia α (đâm xuyên yếu).", "B": "Nhầm với tia β⁻.", "D": "Tia γ không mang điện nên không lệch trong điện trường."})
sa(T229, "trung-binh",
   r"Sau bao nhiêu năm kể từ khi lắp thì bệnh viện phải thay nguồn (làm tròn kết quả đến chữ số hàng phần mười)?",
   "2,7",
   [r"$H = H_0 \cdot 2^{-t/T} = 0{,}70 H_0 \Rightarrow t = T \cdot \dfrac{\ln(1/0{,}70)}{\ln 2} = 5{,}27 \cdot \dfrac{0{,}357}{0{,}693} \approx 2{,}7$ năm.",
    "Đáp số: 2,7 năm."])
tf(T232, "trung-binh",
   r"Xét việc vận hành máy xạ trị nói trên.",
   [(r"Kĩ thuật viên điều khiển máy từ phòng riêng có tường bê tông dày để giảm liều chiếu mà mình nhận.", True),
    (r"Khi nguồn cũ dần, để bệnh nhân nhận cùng một liều thì thời gian mỗi lần chiếu phải tăng lên.", True),
    (r"Sau buổi xạ trị, cơ thể bệnh nhân trở thành nguồn phát tia $\gamma$ nguy hiểm cho người thân.", False),
    (r"Độ phóng xạ $200$ TBq nghĩa là mỗi giây có $200$ hạt nhân $^{60}_{27}\text{Co}$ phân rã.", False)],
   [r"a) Đúng. Che chắn bằng vật liệu dày là một nguyên tắc an toàn (cùng với giảm thời gian, tăng khoảng cách).",
    r"b) Đúng. Độ phóng xạ giảm thì suất liều giảm, cần chiếu lâu hơn để đạt cùng liều.",
    r"c) Sai. Chiếu tia $\gamma$ từ nguồn ngoài không làm cơ thể bệnh nhân trở thành chất phóng xạ.",
    r"d) Sai. $200$ TBq $= 2 \cdot 10^{14}$ Bq, tức $2 \cdot 10^{14}$ phân rã mỗi giây."])

# ---------------- 4. Khí radon trong nhà ----------------
chum("th12c4-04", "Khí radon trong tầng hầm",
     r"Radon $^{222}_{86}\text{Rn}$ là khí phóng xạ $\alpha$ thoát ra từ đất đá, có thể tích tụ trong tầng hầm kín. Chu kì bán rã của $^{222}_{86}\text{Rn}$ là $3{,}8$ ngày.",
     r"Một tầng hầm được đóng kín, không còn radon mới thấm vào; xét lượng radon có sẵn trong không khí tầng hầm lúc bắt đầu đóng.")
mc(T225, "de",
   r"Hạt nhân con tạo thành khi $^{222}_{86}\text{Rn}$ phóng xạ $\alpha$ là",
   [r"$^{218}_{84}\text{Po}$",
    r"$^{222}_{87}\text{Fr}$",
    r"$^{218}_{86}\text{Rn}$",
    r"$^{226}_{88}\text{Ra}$"],
   0,
   [r"$^{222}_{86}\text{Rn} \to {}^{4}_{2}\text{He} + {}^{A}_{Z}\text{X}$. Bảo toàn số nuclôn: $A = 222 - 4 = 218$; bảo toàn điện tích: $Z = 86 - 2 = 84$. Hạt nhân con là $^{218}_{84}\text{Po}$.",
    "Chọn A."],
   {"B": "Áp dụng quy tắc của phóng xạ β⁻.", "C": "Chỉ trừ số khối, quên trừ số hiệu nguyên tử.", "D": "Cộng thay vì trừ (đó là hạt nhân mẹ của radon)."})
sa(T229, "trung-binh",
   r"Sau $10$ ngày, lượng radon ban đầu còn lại bao nhiêu phần trăm (làm tròn kết quả đến chữ số hàng đơn vị)?",
   "16",
   [r"$\dfrac{N}{N_0} = 2^{-t/T} = 2^{-10/3{,}8} \approx 0{,}161$.",
    r"Còn lại khoảng $16\%$.",
    "Đáp số: 16 %."])
tf(T231, "trung-binh",
   r"Xét mức độ nguy hiểm của radon đối với người ở trong tầng hầm.",
   [(r"Tia $\alpha$ từ radon bên ngoài cơ thể bị lớp da chặn lại, nhưng khi hít radon vào phổi thì gây hại cho mô phổi.", True),
    (r"Mở cửa thông gió thường xuyên giúp giảm nồng độ radon trong tầng hầm.", True),
    (r"Bật máy sưởi làm nóng không khí tầng hầm thì radon phân rã nhanh hơn và hết sớm hơn.", False),
    (r"Hạt $\alpha$ phát ra là hạt nhân heli, mang điện tích $+2e$.", True)],
   [r"a) Đúng. Tia $\alpha$ đâm xuyên yếu nhưng ion hoá mạnh; nguồn ở trong phổi chiếu trực tiếp lên mô.",
    r"b) Đúng. Thông gió đưa khí radon ra ngoài, giảm nồng độ.",
    r"c) Sai. Tốc độ phân rã không phụ thuộc nhiệt độ.",
    r"d) Đúng. Hạt $\alpha$ là $^{4}_{2}\text{He}$, gồm $2$ proton nên mang điện tích $+2e$."])

# ---------------- 5. Phản ứng nhiệt hạch D–T ----------------
chum("th12c4-05", "Phản ứng nhiệt hạch trong lò thí nghiệm",
     r"Các lò thí nghiệm nhiệt hạch (như dự án ITER) nghiên cứu phản ứng $^{2}_{1}\text{H} + {}^{3}_{1}\text{H} \to {}^{4}_{2}\text{He} + \text{X}$. Đơteri $^{2}_{1}\text{H}$ có sẵn trong nước biển.",
     r"Khối lượng hạt nhân: $m_{\text{H-2}} = 2{,}01355$ u; $m_{\text{H-3}} = 3{,}01550$ u; $m_{\text{He}} = 4{,}00150$ u; khối lượng neutron $m_n = 1{,}00866$ u. Lấy $1$ u $= 931{,}5$ MeV/$c^2$.")
mc(T225, "de",
   r"Hạt X trong phản ứng trên là",
   [r"proton.",
    r"electron.",
    r"positron.",
    r"neutron."],
   3,
   [r"Bảo toàn số nuclôn: $2 + 3 = 4 + A \Rightarrow A = 1$. Bảo toàn điện tích: $1 + 1 = 2 + Z \Rightarrow Z = 0$. X là $^{1}_{0}n$, tức neutron.",
    "Chọn D."],
   {"A": "Proton có Z = 1, sai bảo toàn điện tích.", "B": "Electron có A = 0, sai bảo toàn số nuclôn.", "C": "Positron có A = 0 và Z = 1, sai cả hai định luật bảo toàn."})
sa(T226, "trung-binh",
   r"Năng lượng toả ra của một phản ứng bằng bao nhiêu MeV (làm tròn kết quả đến chữ số hàng phần mười)?",
   "17,6",
   [r"Khối lượng trước: $2{,}01355 + 3{,}01550 = 5{,}02905$ u; sau: $4{,}00150 + 1{,}00866 = 5{,}01016$ u.",
    r"$\Delta m = 5{,}02905 - 5{,}01016 = 0{,}01889$ u; $E = \Delta m c^2 = 0{,}01889 \cdot 931{,}5 \approx 17{,}6$ MeV.",
    "Đáp số: 17,6 MeV."])
tf(T227, "trung-binh",
   r"Xét phản ứng nhiệt hạch nói trên.",
   [(r"Độ hụt khối của phản ứng (hiệu khối lượng trước và sau) lớn hơn $0{,}02$ u.", False),
    (r"Phản ứng chỉ xảy ra ở nhiệt độ rất cao, cỡ hàng chục đến hàng trăm triệu kelvin.", True),
    (r"Tổng số nuclôn của các hạt trước và sau phản ứng bằng nhau.", True),
    (r"Tính trên cùng một khối lượng nhiên liệu, phản ứng nhiệt hạch này toả năng lượng ít hơn phân hạch $^{235}_{92}\text{U}$ (mỗi phân hạch toả khoảng $200$ MeV).", False)],
   [r"a) Sai. $\Delta m = 5{,}02905 - 5{,}01016 = 0{,}01889$ u, nhỏ hơn $0{,}02$ u.",
    r"b) Đúng. Cần nhiệt độ rất cao để các hạt nhân thắng lực đẩy Coulomb, tiến đủ gần nhau.",
    r"c) Đúng. Số nuclôn được bảo toàn: $2 + 3 = 4 + 1$.",
    r"d) Sai. Mỗi nuclôn tham gia nhiệt hạch toả khoảng $\dfrac{17{,}6}{5} \approx 3{,}5$ MeV, còn phân hạch khoảng $\dfrac{200}{236} \approx 0{,}85$ MeV; nhiệt hạch toả nhiều hơn tính trên cùng khối lượng."])

# ---------------- 6. Iốt phóng xạ từ lò Đà Lạt ----------------
chum("th12c4-06", "Iốt phóng xạ cho bệnh nhân tuyến giáp",
     r"Lò phản ứng hạt nhân Đà Lạt sản xuất đồng vị $^{131}_{53}\text{I}$ dùng chẩn đoán và điều trị bệnh tuyến giáp. $^{131}_{53}\text{I}$ phóng xạ $\beta^-$ với chu kì bán rã $8{,}02$ ngày.",
     r"Một bệnh viện nhận lô $^{131}_{53}\text{I}$ có độ phóng xạ $3{,}70$ GBq ($1$ GBq $= 10^{9}$ Bq) lúc $8$ giờ sáng thứ Hai.")
mc(T221, "de",
   r"Hạt nhân $^{131}_{53}\text{I}$ có",
   [r"$53$ neutron và $78$ proton.",
    r"$53$ proton và $78$ neutron.",
    r"$131$ proton và $53$ neutron.",
    r"$78$ proton và $131$ neutron."],
   1,
   [r"Số proton $Z = 53$; số neutron $N = A - Z = 131 - 53 = 78$.",
    "Chọn B."],
   {"A": "Đảo vai trò số proton và số neutron.", "C": "Nhầm số khối là số proton.", "D": "Nhầm số khối là số neutron và lấy sai số proton."})
sa(T229, "trung-binh",
   r"Độ phóng xạ của lô iốt lúc $8$ giờ sáng thứ Sáu cùng tuần bằng bao nhiêu GBq (làm tròn kết quả đến chữ số hàng phần trăm)?",
   "2,62",
   [r"Từ $8$ giờ thứ Hai đến $8$ giờ thứ Sáu là $t = 4$ ngày.",
    r"$H = H_0 \cdot 2^{-t/T} = 3{,}70 \cdot 2^{-4/8{,}02} \approx 2{,}62$ GBq.",
    "Đáp số: 2,62 GBq."])
sa(T230, "kho",
   r"Số hạt nhân $^{131}_{53}\text{I}$ trong lô lúc $8$ giờ sáng thứ Sáu bằng $x \cdot 10^{15}$. Tìm $x$ (làm tròn kết quả đến chữ số hàng phần trăm).",
   "2,62",
   [r"Hằng số phóng xạ: $\lambda = \dfrac{\ln 2}{T} = \dfrac{0{,}693}{8{,}02 \cdot 86400} \approx 1{,}00 \cdot 10^{-6}$ s$^{-1}$.",
    r"$N = \dfrac{H}{\lambda} = \dfrac{2{,}62 \cdot 10^{9}}{1{,}00 \cdot 10^{-6}} \approx 2{,}62 \cdot 10^{15}$ hạt nhân.",
    "Đáp số: 2,62."], noi=True)

# ---------------- 7. Chiếu xạ thanh long xuất khẩu ----------------
chum("th12c4-07", "Chiếu xạ thanh long xuất khẩu",
     r"Thanh long xuất khẩu sang một số thị trường phải được chiếu xạ bằng tia $\gamma$ để diệt côn trùng và vi sinh vật. Mỗi thùng thanh long $15$ kg nhận liều hấp thụ $400$ Gy.",
     r"Nhiệt dung riêng của thanh long khoảng $3800$ J/(kg·K).")
mc(T231, "de",
   r"Đơn vị gray (Gy) của liều hấp thụ bằng",
   [r"jun nhân kilôgam (J·kg).",
    r"oát trên kilôgam (W/kg).",
    r"jun trên kilôgam (J/kg).",
    r"becơren trên kilôgam (Bq/kg)."],
   2,
   [r"Liều hấp thụ $D = \dfrac{E}{m}$ là năng lượng bức xạ hấp thụ trên một đơn vị khối lượng: $1$ Gy $= 1$ J/kg.",
    "Chọn C."],
   {"A": "Nhân thay vì chia cho khối lượng.", "B": "Nhầm với suất liều (năng lượng trên khối lượng trên thời gian).", "D": "Nhầm với đơn vị độ phóng xạ riêng của mẫu."})
sa(T231, "de",
   r"Năng lượng bức xạ mà một thùng thanh long hấp thụ bằng bao nhiêu kJ (làm tròn kết quả đến chữ số hàng phần mười)?",
   "6,0",
   [r"$E = Dm = 400 \cdot 15 = 6000$ J $= 6{,}0$ kJ.",
    "Đáp số: 6,0 kJ."])
tf(T231, "trung-binh",
   r"Xét việc chiếu xạ thanh long nói trên.",
   [(r"Năng lượng hấp thụ làm thanh long nóng lên hơn $10\ ^\circ\text{C}$.", False),
    (r"Thanh long sau khi chiếu tia $\gamma$ không trở thành chất phóng xạ.", True),
    (r"Với cùng liều $400$ Gy, thùng $30$ kg thì mỗi kilôgam thanh long hấp thụ năng lượng gấp đôi thùng $15$ kg.", False),
    (r"Tia $\gamma$ diệt côn trùng, vi sinh vật vì làm ion hoá và phá huỷ phân tử ADN của chúng.", True)],
   [r"a) Sai. Mỗi kilôgam nhận $400$ J nên $\Delta t = \dfrac{400}{3800} \approx 0{,}1\ ^\circ\text{C}$, rất nhỏ.",
    r"b) Đúng. Chiếu tia $\gamma$ từ nguồn ngoài không làm hạt nhân trong thanh long biến đổi thành hạt nhân phóng xạ.",
    r"c) Sai. Liều $400$ Gy nghĩa là mỗi kilôgam hấp thụ $400$ J, không phụ thuộc khối lượng thùng.",
    r"d) Đúng. Bức xạ ion hoá phá huỷ ADN nên côn trùng, vi sinh vật không sinh sản và phát triển bình thường được."])

# ---------------- 8. Chụp ảnh phóng xạ mối hàn ----------------
chum("th12c4-08", "Chụp ảnh phóng xạ mối hàn đường ống",
     r"Kĩ thuật viên kiểm tra mối hàn đường ống dẫn khí bằng nguồn $^{192}_{77}\text{Ir}$ phát tia $\gamma$, chu kì bán rã $74$ ngày. Ở khoảng cách $1{,}0$ m, suất liều do nguồn gây ra là $400$ mSv/h.",
     r"Coi nguồn là điểm, bỏ qua sự hấp thụ của không khí: suất liều tỉ lệ thuận với độ phóng xạ của nguồn và tỉ lệ nghịch với bình phương khoảng cách tới nguồn.")
mc(T232, "de",
   r"Cách làm nào sau đây phù hợp nguyên tắc an toàn bức xạ khi làm việc với nguồn này?",
   [r"Đứng sát nguồn để thao tác nhanh, xong việc sớm hơn.",
    r"Đeo găng tay vải dày để chặn tia $\gamma$ chiếu vào tay.",
    r"Đeo kính râm để mắt không nhìn thấy tia phóng xạ.",
    r"Giảm thời gian ở gần, đứng xa và có vật che chắn."],
   3,
   [r"Ba nguyên tắc an toàn: giảm thời gian tiếp xúc, tăng khoảng cách tới nguồn, dùng vật che chắn (chì, bê tông).",
    r"Đứng sát nguồn làm suất liều tăng mạnh; găng tay vải và kính râm không chặn được tia $\gamma$.",
    "Chọn D."],
   {"A": "Chỉ nghĩ tới giảm thời gian, bỏ qua suất liều tăng mạnh khi đứng gần.", "B": "Tia γ đâm xuyên mạnh, vải không chặn được.", "C": "Mắt không nhìn thấy tia γ; kính râm không che chắn được."})
sa(T232, "trung-binh",
   r"Để suất liều tại chỗ đứng không vượt quá $10$ $\mu$Sv/h, kĩ thuật viên phải đứng cách nguồn ít nhất bao nhiêu mét (làm tròn kết quả đến chữ số hàng đơn vị)?",
   "200",
   [r"Suất liều tỉ lệ nghịch với bình phương khoảng cách: $\dfrac{\dot{D}_2}{\dot{D}_1} = \left(\dfrac{r_1}{r_2}\right)^2$.",
    r"$400$ mSv/h $= 400000$ $\mu$Sv/h; $r_2 = r_1\sqrt{\dfrac{\dot{D}_1}{\dot{D}_2}} = 1{,}0 \cdot \sqrt{\dfrac{400000}{10}} = 200$ m.",
    "Đáp số: 200 m."])
tf(T229, "kho",
   r"Xét nguồn $^{192}_{77}\text{Ir}$ và liều kĩ thuật viên nhận được.",
   [(r"Đứng cách nguồn $2{,}0$ m thay vì $1{,}0$ m thì liều nhận được trong cùng thời gian giảm còn một nửa.", False),
    (r"Tia $\gamma$ từ nguồn bị lệch hướng khi đi qua khoảng giữa hai bản kim loại tích điện trái dấu.", False),
    (r"Sau $148$ ngày, suất liều của nguồn ở cùng khoảng cách $1{,}0$ m còn $100$ mSv/h.", True),
    (r"Ở chỗ có suất liều $10$ $\mu$Sv/h, kĩ thuật viên đứng $30$ phút thì nhận liều $5$ $\mu$Sv.", True)],
   [r"a) Sai. Khoảng cách tăng $2$ lần thì suất liều giảm $2^2 = 4$ lần, liều còn một phần tư.",
    r"b) Sai. Tia $\gamma$ là sóng điện từ, không mang điện nên không lệch trong điện trường.",
    r"c) Đúng. $148$ ngày $= 2T$ nên độ phóng xạ và suất liều còn $\dfrac{1}{4}$: $\dfrac{400}{4} = 100$ mSv/h.",
    r"d) Đúng. Liều $D = \dot{D} \cdot t = 10 \cdot 0{,}5 = 5$ $\mu$Sv."])

# ---------------- xuất ----------------
out = os.path.dirname(os.path.abspath(__file__))
cau, nhan = [], {}
for q in Q:
    d = {k: v for k, v in q.items() if k not in ("topic", "diff")}
    d["form"] = "bai_tap"
    cau.append(d)
    nhan[q["key"]] = {"topic": q["topic"], "difficulty": q["diff"]}
json.dump(cau, open(os.path.join(out, "cau-final.json"), "w"), ensure_ascii=False, indent=1)
json.dump(nhan, open(os.path.join(out, "gan-nhan.json"), "w"), ensure_ascii=False, indent=1)

# trang duyệt: mỗi tình huống một khối, thông tin chung hiện một lần
L = "ABCD"
def cau_html(q, i):
    s = f'<div class=q><h3>Câu {i} · {q["key"]} · {html.escape(nhan[q["key"]]["topic"])} · {nhan[q["key"]]["difficulty"]}{" · dùng kết quả câu trước" if q.get("noiCauTruoc") else ""}</h3>{q["question"]}'
    if q["type"] == "multiple_choice":
        s += "".join(f'<p class="{"ok" if j == q["answer"] else ""}"><b>{L[j]}.</b> {o}</p>' for j, o in enumerate(q["options"]))
    elif q["type"] == "true_false":
        s += "".join(f'<p class="{"ok" if st["answer"] else "sai"}"><b>{"abcd"[j]})</b> {st["text"]} — <b>{"Đúng" if st["answer"] else "Sai"}</b></p>' for j, st in enumerate(q["statements"]))
    else:
        s += f'<p class=ok><b>Đáp số: {q["answer"]}</b></p>'
    return s + f'<details><summary>Lời giải</summary>{q["explanation"]}</details></div>'
bykey = {q["key"]: q for q in Q}
body, i = [], 0
for g in GROUPS:
    cs = []
    for k in g["keys"]:
        i += 1; cs.append(cau_html(bykey[k], i))
    body.append(f'<section><h2>{html.escape(g["ten"])}</h2><div class=dan><b>Sử dụng thông tin sau cho Câu {i - len(g["keys"]) + 1}–{i}</b>{g["dan"]}</div>{"".join(cs)}</section>')
page = f'''<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Duyệt tình huống thực tế VL12 Ch.4</title>
<link rel=stylesheet href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js" onload="renderMathInElement(document.body,{{delimiters:[{{left:'$',right:'$',display:false}}]}})"></script>
<style>body{{font:17px/1.6 system-ui;max-width:720px;margin:auto;padding:16px;background:#fff;color:#111}}section{{border-bottom:2px solid #ccc;padding:8px 0 16px}}h2{{font-size:19px}}h3{{font-size:13px;color:#666;margin:16px 0 4px}}.dan{{background:#f3f6fb;border-left:4px solid #1a56db;padding:8px 12px;border-radius:6px}}.ok{{background:#dff3df}}.sai{{background:#fbe9e9}}p{{margin:6px 0}}</style>
<h1>Tình huống thực tế — VL12 Chương 4 Vật lí hạt nhân (câu chùm, {len(Q)} câu, đang ẨN)</h1>
<p>{len(GROUPS)} tình huống, mỗi tình huống 3 câu dùng chung thông tin. Nền xanh = đáp án đúng / ý Đúng; nền hồng = ý Sai.</p>
{"".join(body)}'''
open(os.path.join(out, "duyet.html"), "w").write(page)
from collections import Counter
print(len(Q), "câu ·", len(GROUPS), "tình huống ·", Counter(q["type"] for q in Q), Counter(nhan[k]["topic"] for k in nhan))
