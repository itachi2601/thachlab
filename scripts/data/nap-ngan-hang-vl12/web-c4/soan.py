# Câu TỰ SOẠN (02/12/2026) cho các chủ đề mỏng Chương 4 VL12 — dạng bài dò từ các trang học online,
# đề + số liệu + lời giải viết mới (không chép). Sinh cau-final.json + gan-nhan.json cho ghi-ngan-hang-vl10.mts.
#   python3 scripts/data/nap-ngan-hang-vl12/web-c4/soan.py
import json, os

P = lambda s: f'<p class="text-base leading-relaxed my-2">{s}</p>'
def H(*lines): return "".join(P(x) for x in lines)

T222 = "Kích thước, khối lượng hạt nhân và đơn vị u"
T228 = "Các tia phóng xạ α, β, γ"
T231 = "Liều chiếu xạ và tác hại của phóng xạ"
T232 = "Nguyên tắc an toàn khi làm việc với nguồn phóng xạ"

Q = []
def mc(key, topic, diff, q, opts, ans, exp): Q.append(dict(key=key, topic=topic, diff=diff, type="multiple_choice", question=H(q), options=opts, answer=ans, explanation=H(*exp)))
def tf(key, topic, diff, q, sts, exp): Q.append(dict(key=key, topic=topic, diff=diff, type="true_false", question=H(q), statements=[{"text": t, "answer": a} for t, a in sts], explanation=H(*exp)))
def sa(key, topic, diff, q, ans, exp): Q.append(dict(key=key, topic=topic, diff=diff, type="short_answer", question=H(q), answer=ans, explanation=H(*exp)))

# ---------------- 231 Liều chiếu xạ ----------------
sa("w231-01", T231, "de",
   "Một khối mô có khối lượng $2{,}0$ kg hấp thụ năng lượng $0{,}050$ J do chùm tia gamma truyền cho. Liều hấp thụ của khối mô bằng bao nhiêu mGy?",
   "25",
   ["Liều hấp thụ là năng lượng bức xạ truyền cho 1 kg vật chất: $D = \\dfrac{E}{m}$.",
    "$D = \\dfrac{0{,}050}{2{,}0} = 0{,}025$ Gy $= 25$ mGy.",
    "Đáp số: 25 mGy."])
sa("w231-02", T231, "trung-binh",
   "Một khối mô $2{,}0$ kg hấp thụ năng lượng $0{,}050$ J, nhưng lần này do hạt alpha truyền cho (trọng số bức xạ của alpha $w_R = 20$). Liều tương đương mà khối mô nhận được bằng bao nhiêu Sv?",
   "0,5",
   ["Liều tương đương tính từ liều hấp thụ nhân với trọng số bức xạ: $H = w_R \\cdot D$, với $D = \\dfrac{E}{m}$.",
    "$D = \\dfrac{0{,}050}{2{,}0} = 0{,}025$ Gy.",
    "$H = 20 \\cdot 0{,}025 = 0{,}5$ Sv.",
    "Đáp số: 0,5 Sv."])
mc("w231-03", T231, "trung-binh",
   "Một nhân viên bức xạ nhận liều hiệu dụng trung bình $0{,}08$ mSv trong mỗi ngày làm việc, mỗi năm làm $250$ ngày. Giới hạn liều cho nhân viên bức xạ là $20$ mSv/năm. Nhận xét nào sau đây đúng?",
   ["Liều năm là $2$ mSv, thấp hơn nhiều so với giới hạn.",
    "Liều năm là $20$ mSv, vừa bằng giới hạn cho phép.",
    "Liều năm là $200$ mSv, vượt giới hạn $10$ lần.",
    "Liều năm là $3{,}2 \\cdot 10^{-4}$ mSv, chưa tới giới hạn liều cho công chúng."],
   1,
   ["Liều tích luỹ trong năm bằng liều mỗi ngày nhân số ngày làm việc: $H_{\\text{năm}} = H_{\\text{ngày}} \\cdot n$.",
    "$H_{\\text{năm}} = 0{,}08 \\cdot 250 = 20$ mSv, đúng bằng giới hạn $20$ mSv/năm.",
    "Phương án A sai vì đó là kết quả nhân với $25$ ngày thay cho $250$ ngày; phương án C nhân thừa một bậc mười; phương án D chia $0{,}08$ cho $250$ thay vì nhân.",
    "Chọn B."])
sa("w231-04", T231, "de",
   "Liều chiếu xạ nền tự nhiên trung bình mà một người nhận được khoảng $2{,}4$ mSv mỗi năm. Giả sử một lần chụp cắt lớp vi tính (CT) vùng bụng cho liều hiệu dụng $8{,}0$ mSv. Liều của một lần chụp này tương đương liều nền tự nhiên trong bao nhiêu năm? (Làm tròn đến một chữ số sau dấu phẩy.)",
   "3,3",
   ["So sánh hai liều cùng đơn vị mSv: số năm $= \\dfrac{H_{CT}}{H_{\\text{nền}}}$.",
    "$\\dfrac{8{,}0}{2{,}4} \\approx 3{,}3$ năm.",
    "Đáp số: 3,3 năm."])
tf("w231-05", T231, "trung-binh",
   "Một nhân viên bức xạ làm việc ở vị trí có suất liều $5$ µSv/h, mỗi ngày $4$ giờ, mỗi năm $250$ ngày. Giới hạn liều cho nhân viên bức xạ là $20$ mSv/năm, cho công chúng là $1$ mSv/năm.",
   [("Liều người này nhận trong một ngày làm việc là $20$ µSv.", True),
    ("Liều người này nhận trong một năm là $5$ mSv.", True),
    ("Liều năm của người này vượt giới hạn liều cho nhân viên bức xạ.", False),
    ("Nếu rút thời gian làm việc ở vị trí đó còn $2$ giờ mỗi ngày thì liều năm giảm còn một nửa.", True)],
   ["a) Đúng. Liều bằng suất liều nhân thời gian: $H = \\dot H \\cdot t = 5 \\cdot 4 = 20$ µSv.",
    "b) Đúng. $H_{\\text{năm}} = 20 \\cdot 250 = 5000$ µSv $= 5$ mSv.",
    "c) Sai. $5$ mSv nhỏ hơn giới hạn $20$ mSv/năm cho nhân viên bức xạ; chỉ vượt giới hạn của công chúng ($1$ mSv/năm).",
    "d) Đúng. Ở cùng suất liều, liều tỉ lệ thuận với thời gian, nên thời gian giảm một nửa thì liều giảm một nửa ($2{,}5$ mSv)."])
sa("w231-06", T231, "trung-binh",
   "Một lượng nhỏ chất phóng xạ alpha lọt vào cơ thể, truyền cho $0{,}20$ kg mô năng lượng $3{,}0 \\cdot 10^{-6}$ J. Lấy trọng số bức xạ của alpha $w_R = 20$. Liều tương đương mà khối mô nhận được bằng bao nhiêu mSv?",
   "0,3",
   ["Tính liều hấp thụ $D = \\dfrac{E}{m}$ rồi nhân trọng số bức xạ: $H = w_R \\cdot D$.",
    "$D = \\dfrac{3{,}0 \\cdot 10^{-6}}{0{,}20} = 1{,}5 \\cdot 10^{-5}$ Gy.",
    "$H = 20 \\cdot 1{,}5 \\cdot 10^{-5} = 3{,}0 \\cdot 10^{-4}$ Sv $= 0{,}3$ mSv.",
    "Đáp số: 0,3 mSv."])
mc("w231-07", T231, "kho",
   "Một mẫu mô $10$ g bị $1{,}0 \\cdot 10^{8}$ hạt alpha bắn vào; mỗi hạt có động năng $5{,}0$ MeV và truyền hết năng lượng cho mô. Lấy $1$ MeV $= 1{,}6 \\cdot 10^{-13}$ J, trọng số bức xạ của alpha $w_R = 20$. Liều tương đương mà mẫu mô nhận được là",
   ["$8{,}0$ mSv.", "$0{,}16$ Sv.", "$1{,}6$ Sv.", "$0{,}40$ Sv."],
   1,
   ["Năng lượng hấp thụ bằng số hạt nhân với năng lượng mỗi hạt, rồi dùng $D = \\dfrac{E}{m}$ và $H = w_R \\cdot D$.",
    "$E = 1{,}0 \\cdot 10^{8} \\cdot 5{,}0 \\cdot 1{,}6 \\cdot 10^{-13} = 8{,}0 \\cdot 10^{-5}$ J.",
    "$D = \\dfrac{8{,}0 \\cdot 10^{-5}}{0{,}010} = 8{,}0 \\cdot 10^{-3}$ Gy.",
    "$H = 20 \\cdot 8{,}0 \\cdot 10^{-3} = 0{,}16$ Sv.",
    "Phương án A sai vì đó là liều hấp thụ $8{,}0$ mGy viết nhầm sang mSv, quên nhân $w_R$. Phương án C sai vì lấy khối lượng mô $1$ g thay cho $10$ g.",
    "Chọn B."])
tf("w231-08", T231, "trung-binh",
   "Xét các phát biểu về tác hại của tia phóng xạ đối với cơ thể người.",
   [("Bị chiếu liều rất lớn trong thời gian ngắn có thể gây bỏng da, rụng tóc, suy giảm tuỷ xương.", True),
    ("Các tế bào phân chia nhanh như tế bào tuỷ xương, niêm mạc ruột nhạy cảm với tia phóng xạ hơn tế bào thần kinh.", True),
    ("Với cùng một liều hấp thụ, tia gamma gây tổn thương sinh học nhiều hơn hạt alpha.", False),
    ("Tia phóng xạ chỉ gây hại khi nguồn phóng xạ nằm bên ngoài cơ thể.", False)],
   ["a) Đúng. Liều lớn trong thời gian ngắn phá huỷ nhiều tế bào, gây các tổn thương thấy được như bỏng da, rụng tóc, suy tuỷ.",
    "b) Đúng. Tế bào đang phân chia nhanh dễ bị tổn thương ADN hơn, nên tuỷ xương, niêm mạc ruột nhạy cảm hơn tế bào thần kinh.",
    "c) Sai. Hạt alpha ion hoá dày đặc nên trọng số bức xạ $w_R = 20$, còn gamma $w_R = 1$; cùng liều hấp thụ thì alpha gây hại gấp khoảng $20$ lần chứ không phải ít hơn.",
    "d) Sai. Chất phóng xạ lọt vào cơ thể (hít, nuốt) chiếu xạ trực tiếp vào mô từ bên trong, đặc biệt nguy hiểm với chất phát alpha."])
sa("w231-09", T231, "de",
   "Ở độ cao bay của máy bay thương mại, suất liều do tia vũ trụ khoảng $5$ µSv/h. Một phi công bay $600$ giờ mỗi năm ở độ cao này. Liều mà phi công nhận thêm trong một năm do tia vũ trụ bằng bao nhiêu mSv?",
   "3",
   ["Liều bằng suất liều nhân thời gian: $H = \\dot H \\cdot t$.",
    "$H = 5 \\cdot 600 = 3000$ µSv $= 3$ mSv.",
    "Đáp số: 3 mSv."])
mc("w231-10", T231, "de",
   "Một bệnh nhân nhận liều tương đương $2$ mSv do chùm tia X (trọng số bức xạ $w_R = 1$). Liều hấp thụ tương ứng là",
   ["$2$ mGy.", "$0{,}1$ mGy.", "$40$ mGy.", "$2$ Gy."],
   0,
   ["Liều tương đương $H = w_R \\cdot D$ nên $D = \\dfrac{H}{w_R}$.",
    "$D = \\dfrac{2}{1} = 2$ mGy.",
    "Phương án B và C sai vì dùng $w_R = 20$ của alpha (chia hoặc nhân với 20). Phương án D đổi nhầm mili sang đơn vị chuẩn.",
    "Chọn A."])
sa("w231-11", T231, "kho",
   "Một người nhận liều tương đương $0{,}6$ mSv ở phổi (khối lượng coi là $1{,}0$ kg) do hít phải chất phóng xạ alpha ($w_R = 20$). Năng lượng bức xạ mà phổi đã hấp thụ bằng bao nhiêu µJ?",
   "30",
   ["Từ $H = w_R \\cdot D$ tìm liều hấp thụ, rồi từ $D = \\dfrac{E}{m}$ tìm năng lượng: $E = D \\cdot m$.",
    "$D = \\dfrac{H}{w_R} = \\dfrac{0{,}6 \\cdot 10^{-3}}{20} = 3{,}0 \\cdot 10^{-5}$ Gy.",
    "$E = 3{,}0 \\cdot 10^{-5} \\cdot 1{,}0 = 3{,}0 \\cdot 10^{-5}$ J $= 30$ µJ.",
    "Đáp số: 30 µJ."])

# ---------------- 232 An toàn phóng xạ ----------------
sa("w232-01", T232, "trung-binh",
   "Một nguồn gamma nhỏ coi như nguồn điểm. Ở khoảng cách $1{,}0$ m, máy đo chỉ suất liều $160$ µSv/h. Bỏ qua hấp thụ của không khí. Ở khoảng cách $4{,}0$ m, suất liều bằng bao nhiêu µSv/h?",
   "10",
   ["Với nguồn điểm, suất liều tỉ lệ nghịch với bình phương khoảng cách: $\\dfrac{\\dot H_2}{\\dot H_1} = \\left(\\dfrac{r_1}{r_2}\\right)^2$.",
    "$\\dot H_2 = 160 \\cdot \\left(\\dfrac{1{,}0}{4{,}0}\\right)^2 = 10$ µSv/h.",
    "Đáp số: 10 µSv/h."])
sa("w232-02", T232, "trung-binh",
   "Một kỹ thuật viên đứng cách nguồn phóng xạ điểm $0{,}50$ m. Muốn suất liều tại chỗ đứng giảm còn $\\dfrac{1}{9}$ thì phải lùi ra cách nguồn bao nhiêu mét?",
   "1,5",
   ["Suất liều tỉ lệ nghịch với bình phương khoảng cách: $\\dfrac{\\dot H_2}{\\dot H_1} = \\left(\\dfrac{r_1}{r_2}\\right)^2 = \\dfrac{1}{9}$.",
    "$\\dfrac{r_2}{r_1} = 3 \\Rightarrow r_2 = 3 \\cdot 0{,}50 = 1{,}5$ m.",
    "Đáp số: 1,5 m."])
mc("w232-03", T232, "trung-binh",
   "Tại vị trí làm việc gần một nguồn phóng xạ, suất liều là $25$ µSv/h. Để không vượt liều $80$ µSv trong một ngày, thời gian làm việc tối đa tại vị trí đó mỗi ngày là",
   ["$3{,}2$ h.", "$0{,}31$ h.", "$2{,}0$ h.", "$32$ h."],
   0,
   ["Liều bằng suất liều nhân thời gian nên $t_{max} = \\dfrac{H}{\\dot H}$.",
    "$t_{max} = \\dfrac{80}{25} = 3{,}2$ h.",
    "Phương án B sai vì lấy $\\dfrac{25}{80}$ (chia ngược). Phương án D sai do lệch một bậc mười khi tính.",
    "Chọn A."])
sa("w232-04", T232, "kho",
   "Với chùm gamma của một nguồn, lớp chì dày $1{,}2$ cm làm suất liều giảm một nửa (bề dày giảm một nửa). Khi chưa có tấm chắn, suất liều tại một điểm là $400$ µSv/h. Đặt thêm tấm chì dày $3{,}6$ cm giữa nguồn và điểm đó thì suất liều còn bao nhiêu µSv/h?",
   "50",
   ["Mỗi lớp chì dày bằng bề dày giảm một nửa làm suất liều giảm $2$ lần, nên qua $n$ lớp: $\\dot H = \\dfrac{\\dot H_0}{2^n}$.",
    "$n = \\dfrac{3{,}6}{1{,}2} = 3$.",
    "$\\dot H = \\dfrac{400}{2^3} = 50$ µSv/h.",
    "Đáp số: 50 µSv/h."])
sa("w232-05", T232, "kho",
   "Ở khoảng cách $2{,}0$ m tính từ một nguồn gamma điểm, suất liều là $64$ µSv/h. Người làm việc lùi ra $4{,}0$ m và đặt thêm một tấm chắn có bề dày bằng hai lần bề dày giảm một nửa. Suất liều tại chỗ mới bằng bao nhiêu µSv/h?",
   "4",
   ["Phối hợp hai nguyên tắc: khoảng cách (suất liều tỉ lệ nghịch $r^2$) và che chắn (mỗi bề dày giảm một nửa làm suất liều giảm $2$ lần).",
    "Lùi từ $2{,}0$ m ra $4{,}0$ m: suất liều giảm $\\left(\\dfrac{4{,}0}{2{,}0}\\right)^2 = 4$ lần, còn $16$ µSv/h.",
    "Qua tấm chắn $2$ bề dày giảm một nửa: giảm thêm $2^2 = 4$ lần, còn $4$ µSv/h.",
    "Đáp số: 4 µSv/h."])
tf("w232-06", T232, "trung-binh",
   "Trong chụp ảnh kiểm tra mối hàn đường ống, người ta dùng nguồn gamma iridium-192 (coi như nguồn điểm) đặt trong hộp chì, đưa nguồn ra bằng cáp điều khiển từ xa.",
   [("Đứng xa nguồn gấp đôi thì liều nhận được giảm $2$ lần.", False),
    ("Điều khiển nguồn bằng cáp dài từ xa là áp dụng nguyên tắc khoảng cách.", True),
    ("Một tấm nhựa dày $1$ cm chắn tia gamma hiệu quả như tấm chì cùng bề dày.", False),
    ("Ở cùng một vị trí, liều nhận được tỉ lệ thuận với thời gian đứng gần nguồn.", True)],
   ["a) Sai. Với nguồn điểm, suất liều tỉ lệ nghịch với bình phương khoảng cách, nên xa gấp đôi thì liều giảm $4$ lần chứ không phải $2$ lần.",
    "b) Đúng. Cáp dài giúp người thao tác ở xa nguồn, giảm suất liều theo khoảng cách.",
    "c) Sai. Tia gamma đâm xuyên mạnh; vật liệu có khối lượng riêng lớn như chì chắn tốt hơn nhiều so với nhựa cùng bề dày.",
    "d) Đúng. Liều $H = \\dot H \\cdot t$; ở cùng vị trí suất liều không đổi nên liều tỉ lệ thuận với thời gian."])
sa("w232-07", T232, "kho",
   "Một kỹ thuật viên cần làm việc $30$ phút gần một nguồn gamma điểm. Ở khoảng cách $1{,}0$ m, suất liều là $200$ µSv/h. Liều cho phép đối với công việc này là $25$ µSv. Kỹ thuật viên phải đứng cách nguồn tối thiểu bao nhiêu mét?",
   "2",
   ["Liều $H = \\dot H \\cdot t$ và suất liều tỉ lệ nghịch bình phương khoảng cách: $\\dot H(r) = \\dot H_1 \\left(\\dfrac{r_1}{r}\\right)^2$.",
    "Nếu đứng ở $1{,}0$ m: $H = 200 \\cdot 0{,}5 = 100$ µSv, gấp $4$ lần liều cho phép.",
    "Cần suất liều giảm $4$ lần: $\\left(\\dfrac{r}{1{,}0}\\right)^2 = 4 \\Rightarrow r = 2$ m.",
    "Đáp số: 2 m."])

# ---------------- 222 Kích thước, khối lượng hạt nhân ----------------
sa("w222-01", T222, "kho",
   "Coi hạt nhân là quả cầu bán kính $R = 1{,}2 \\cdot 10^{-15} A^{1/3}$ (m) và khối lượng hạt nhân xấp xỉ $A$ (u), với $1$ u $= 1{,}66 \\cdot 10^{-27}$ kg. Khối lượng riêng của vật chất hạt nhân bằng $x \\cdot 10^{17}$ kg/m³. Tìm $x$ (làm tròn đến một chữ số sau dấu phẩy).",
   "2,3",
   ["Khối lượng riêng $\\rho = \\dfrac{m}{V}$ với $m = A \\cdot u$ và $V = \\dfrac{4}{3}\\pi R^3 = \\dfrac{4}{3}\\pi R_0^3 A$; số khối $A$ bị triệt tiêu.",
    "$\\rho = \\dfrac{u}{\\frac{4}{3}\\pi R_0^3} = \\dfrac{1{,}66 \\cdot 10^{-27}}{\\frac{4}{3}\\pi (1{,}2 \\cdot 10^{-15})^3} \\approx 2{,}3 \\cdot 10^{17}$ kg/m³.",
    "Đáp số: 2,3."])
tf("w222-02", T222, "kho",
   "Coi hạt nhân là quả cầu bán kính $R = 1{,}2 \\cdot 10^{-15} A^{1/3}$ (m), khối lượng xấp xỉ $A$ (u), $1$ u $= 1{,}66 \\cdot 10^{-27}$ kg.",
   [("Khối lượng riêng của mọi hạt nhân xấp xỉ như nhau, không phụ thuộc số khối $A$.", True),
    ("Thể tích hạt nhân tỉ lệ thuận với số khối $A$.", True),
    ("Bán kính hạt nhân ${}^{238}_{92}U$ lớn gấp khoảng $6{,}2$ lần bán kính hạt nhân ${}^{1}_{1}H$ (tính theo công thức trên).", True),
    ("Một khối vật chất hạt nhân thể tích $1$ cm³ có khối lượng khoảng $230$ tấn.", False)],
   ["a) Đúng. $\\rho = \\dfrac{A u}{\\frac{4}{3}\\pi R_0^3 A} = \\dfrac{u}{\\frac{4}{3}\\pi R_0^3}$, không chứa $A$.",
    "b) Đúng. $V = \\dfrac{4}{3}\\pi R_0^3 A$ tỉ lệ thuận với $A$.",
    "c) Đúng. $\\dfrac{R_U}{R_p} = \\left(\\dfrac{238}{1}\\right)^{1/3} \\approx 6{,}2$.",
    "d) Sai. $\\rho \\approx 2{,}3 \\cdot 10^{17}$ kg/m³ nên $1$ cm³ có $m = 2{,}3 \\cdot 10^{17} \\cdot 10^{-6} \\approx 2{,}3 \\cdot 10^{11}$ kg, tức khoảng $230$ triệu tấn chứ không phải $230$ tấn."])
sa("w222-03", T222, "trung-binh",
   "Nguyên tử vàng ${}^{197}_{79}Au$ có bán kính khoảng $1{,}4 \\cdot 10^{-10}$ m. Bán kính hạt nhân tính theo $R = 1{,}2 \\cdot 10^{-15} A^{1/3}$ (m). Tỉ số giữa bán kính nguyên tử và bán kính hạt nhân vàng bằng $x \\cdot 10^{4}$. Tìm $x$ (làm tròn đến một chữ số sau dấu phẩy).",
   "2,0",
   ["Tính bán kính hạt nhân theo $R = R_0 A^{1/3}$ rồi lập tỉ số với bán kính nguyên tử.",
    "$R = 1{,}2 \\cdot 10^{-15} \\cdot 197^{1/3} \\approx 7{,}0 \\cdot 10^{-15}$ m.",
    "$\\dfrac{r_{\\text{nt}}}{R} = \\dfrac{1{,}4 \\cdot 10^{-10}}{7{,}0 \\cdot 10^{-15}} \\approx 2{,}0 \\cdot 10^{4}$.",
    "Đáp số: 2,0."])
sa("w222-04", T222, "trung-binh",
   "Cho số Avogadro $N_A = 6{,}02 \\cdot 10^{23}$ mol⁻¹, khối lượng mol của ${}^{4}_{2}He$ lấy bằng $4$ g/mol. Số neutron có trong $2{,}0$ g khí ${}^{4}_{2}He$ bằng $x \\cdot 10^{23}$. Tìm $x$ (làm tròn đến một chữ số sau dấu phẩy).",
   "6,0",
   ["Số nguyên tử $N = \\dfrac{m}{M} N_A$; mỗi hạt nhân ${}^{4}_{2}He$ có $A - Z = 2$ neutron.",
    "$N = \\dfrac{2{,}0}{4} \\cdot 6{,}02 \\cdot 10^{23} = 3{,}01 \\cdot 10^{23}$ nguyên tử.",
    "Số neutron $= 2N = 6{,}02 \\cdot 10^{23} \\approx 6{,}0 \\cdot 10^{23}$.",
    "Đáp số: 6,0."])
sa("w222-05", T222, "trung-binh",
   "Coi bán kính hạt nhân $R = R_0 A^{1/3}$. Hạt nhân X có bán kính gấp đôi bán kính hạt nhân ${}^{8}_{4}Be$. Số khối của hạt nhân X bằng bao nhiêu?",
   "64",
   ["Từ $R = R_0 A^{1/3}$: $\\dfrac{A_X}{A_{Be}} = \\left(\\dfrac{R_X}{R_{Be}}\\right)^3$.",
    "$A_X = 8 \\cdot 2^3 = 64$.",
    "Đáp số: 64."])
tf("w222-06", T222, "trung-binh",
   "Nguyên tử sắt ${}^{56}_{26}Fe$ có khối lượng $55{,}9349$ u. Cho khối lượng electron $0{,}000549$ u, $1$ u $= 1{,}66054 \\cdot 10^{-27}$ kg, bán kính hạt nhân $R = 1{,}2 \\cdot 10^{-15} A^{1/3}$ (m).",
   [("Hạt nhân ${}^{56}_{26}Fe$ có $26$ proton và $30$ neutron.", True),
    ("Khối lượng hạt nhân ${}^{56}_{26}Fe$ xấp xỉ $55{,}9206$ u.", True),
    ("Khối lượng một nguyên tử ${}^{56}_{26}Fe$ xấp xỉ $9{,}29 \\cdot 10^{-26}$ kg.", True),
    ("Bán kính hạt nhân ${}^{56}_{26}Fe$ xấp xỉ $6{,}7 \\cdot 10^{-15}$ m.", False)],
   ["a) Đúng. $Z = 26$ proton, số neutron $N = A - Z = 56 - 26 = 30$.",
    "b) Đúng. Khối lượng hạt nhân bằng khối lượng nguyên tử trừ khối lượng $26$ electron: $m = 55{,}9349 - 26 \\cdot 0{,}000549 \\approx 55{,}9206$ u.",
    "c) Đúng. $m = 55{,}9349 \\cdot 1{,}66054 \\cdot 10^{-27} \\approx 9{,}29 \\cdot 10^{-26}$ kg.",
    "d) Sai. $R = 1{,}2 \\cdot 10^{-15} \\cdot 56^{1/3} \\approx 4{,}6 \\cdot 10^{-15}$ m chứ không phải $6{,}7 \\cdot 10^{-15}$ m."])
sa("w222-07", T222, "trung-binh",
   "Lấy $N_A = 6{,}022 \\cdot 10^{23}$ mol⁻¹, khối lượng mol của ${}^{235}_{92}U$ bằng $235$ g/mol. Số hạt nhân ${}^{235}_{92}U$ có trong $1{,}00$ mg uranium-235 bằng $x \\cdot 10^{18}$. Tìm $x$ (làm tròn đến hai chữ số sau dấu phẩy).",
   "2,56",
   ["Số hạt nhân $N = \\dfrac{m}{M} N_A$.",
    "$N = \\dfrac{1{,}00 \\cdot 10^{-3}}{235} \\cdot 6{,}022 \\cdot 10^{23} \\approx 2{,}56 \\cdot 10^{18}$.",
    "Đáp số: 2,56."])

# ---------------- 228 Các tia phóng xạ ----------------
sa("w228-01", T228, "trung-binh",
   "Hạt nhân ${}^{238}_{92}U$ sau một chuỗi phân rã $\\alpha$ và $\\beta^-$ biến thành hạt nhân bền ${}^{206}_{82}Pb$. Trong chuỗi đó có bao nhiêu lần phân rã $\\beta^-$?",
   "6",
   ["Phân rã $\\alpha$ làm $A$ giảm $4$, $Z$ giảm $2$; phân rã $\\beta^-$ giữ nguyên $A$, làm $Z$ tăng $1$.",
    "Số lần $\\alpha$: $x = \\dfrac{238 - 206}{4} = 8$.",
    "Bảo toàn điện tích: $92 - 2 \\cdot 8 + y = 82 \\Rightarrow y = 6$.",
    "Đáp số: 6."])
sa("w228-02", T228, "trung-binh",
   "Hạt nhân ${}^{232}_{90}Th$ sau một chuỗi phân rã $\\alpha$ và $\\beta^-$ biến thành hạt nhân bền ${}^{208}_{82}Pb$. Tổng số lần phân rã $\\alpha$ và $\\beta^-$ trong chuỗi bằng bao nhiêu?",
   "10",
   ["Gọi $x$ là số lần $\\alpha$, $y$ là số lần $\\beta^-$. Bảo toàn số khối và điện tích: $232 = 208 + 4x$, $90 = 82 + 2x - y$.",
    "$x = \\dfrac{232 - 208}{4} = 6$.",
    "$y = 82 + 2 \\cdot 6 - 90 = 4$.",
    "Tổng $x + y = 10$.",
    "Đáp số: 10."])
mc("w228-03", T228, "kho",
   "Một hạt $\\alpha$ và một proton bay vào cùng một từ trường đều với cùng tốc độ, theo phương vuông góc với đường sức từ. Coi khối lượng hạt $\\alpha$ gấp $4$ lần, điện tích gấp $2$ lần của proton. Tỉ số bán kính quỹ đạo $\\dfrac{r_\\alpha}{r_p}$ bằng",
   ["$2$.", "$\\dfrac{1}{2}$.", "$4$.", "$8$."],
   0,
   ["Lực Lorentz đóng vai trò lực hướng tâm: $qvB = \\dfrac{mv^2}{r}$, nên $r = \\dfrac{mv}{qB}$; cùng $v$ và $B$ thì $r$ tỉ lệ với $\\dfrac{m}{q}$.",
    "$\\dfrac{r_\\alpha}{r_p} = \\dfrac{m_\\alpha / q_\\alpha}{m_p / q_p} = \\dfrac{4}{2} = 2$.",
    "Phương án B sai vì đảo ngược tỉ số. Phương án C sai vì chỉ so khối lượng, quên điện tích. Phương án D sai vì nhân $4 \\cdot 2$ thay vì chia.",
    "Chọn A."])
tf("w228-04", T228, "trung-binh",
   "Máy báo khói gia đình loại ion hoá chứa một lượng rất nhỏ americium-241, chất phóng xạ phát hạt $\\alpha$. Hạt $\\alpha$ ion hoá không khí giữa hai bản cực tạo ra dòng điện nhỏ; khói lọt vào làm dòng điện giảm và máy báo động.",
   [("Hạt $\\alpha$ phát ra chỉ đi được vài centimét trong không khí.", True),
    ("Vỏ nhựa của máy đủ chắn hạt $\\alpha$ đối với người đứng bên ngoài.", True),
    ("Hạt $\\alpha$ ion hoá không khí mạnh hơn tia $\\gamma$.", True),
    ("Nếu nuốt phải americium-241 thì không nguy hiểm vì hạt $\\alpha$ không xuyên qua được da.", False)],
   ["a) Đúng. Hạt $\\alpha$ ion hoá mạnh nên mất năng lượng nhanh, quãng chạy trong không khí chỉ cỡ vài centimét.",
    "b) Đúng. Một tờ giấy hay lớp nhựa mỏng đã chặn được hạt $\\alpha$.",
    "c) Đúng. Hạt $\\alpha$ mang điện tích $+2e$, khối lượng lớn, ion hoá dày đặc; tia $\\gamma$ không mang điện nên ion hoá yếu hơn nhiều.",
    "d) Sai. Khi vào trong cơ thể, chất phát $\\alpha$ chiếu thẳng vào mô bên trong và gây hại rất nặng ($w_R = 20$); lớp da chỉ bảo vệ khi nguồn ở bên ngoài."])
mc("w228-05", T228, "de",
   "Trong chụp PET, người ta dùng đồng vị ${}^{18}_{9}F$ phóng xạ $\\beta^+$. Hạt nhân con tạo thành là",
   ["${}^{18}_{8}O$.", "${}^{18}_{10}Ne$.", "${}^{14}_{7}N$.", "${}^{17}_{9}F$."],
   0,
   ["Phân rã $\\beta^+$: một proton biến thành neutron, phát positron; $A$ giữ nguyên, $Z$ giảm $1$.",
    "${}^{18}_{9}F \\to {}^{18}_{8}O + {}^{0}_{+1}e + \\nu$.",
    "Phương án B sai vì đó là kết quả của phân rã $\\beta^-$ ($Z$ tăng $1$). Phương án C sai vì $A$ giảm $4$ là đặc trưng của phân rã $\\alpha$.",
    "Chọn A."])
sa("w228-06", T228, "kho",
   "Hạt $\\alpha$ phát ra từ ${}^{210}_{84}Po$ có động năng $5{,}3$ MeV. Lấy khối lượng hạt $\\alpha$ là $6{,}64 \\cdot 10^{-27}$ kg, $1$ MeV $= 1{,}6 \\cdot 10^{-13}$ J, bỏ qua hiệu ứng tương đối tính. Tốc độ của hạt $\\alpha$ bằng $x \\cdot 10^{7}$ m/s. Tìm $x$ (làm tròn đến một chữ số sau dấu phẩy).",
   "1,6",
   ["Động năng $K = \\dfrac{1}{2} m v^2$ nên $v = \\sqrt{\\dfrac{2K}{m}}$.",
    "$K = 5{,}3 \\cdot 1{,}6 \\cdot 10^{-13} = 8{,}48 \\cdot 10^{-13}$ J.",
    "$v = \\sqrt{\\dfrac{2 \\cdot 8{,}48 \\cdot 10^{-13}}{6{,}64 \\cdot 10^{-27}}} \\approx 1{,}6 \\cdot 10^{7}$ m/s.",
    "Đáp số: 1,6."])
mc("w228-07", T228, "de",
   "Sắp xếp tốc độ của các tia phóng xạ trong chân không theo thứ tự tăng dần, cách nào sau đây đúng?",
   ["$\\alpha$, $\\beta$, $\\gamma$.", "$\\gamma$, $\\beta$, $\\alpha$.", "$\\beta$, $\\alpha$, $\\gamma$.", "$\\alpha$, $\\gamma$, $\\beta$."],
   0,
   ["Tia $\\gamma$ là sóng điện từ nên truyền với tốc độ $c$; hạt $\\beta$ (electron, positron) nhẹ, có tốc độ gần $c$; hạt $\\alpha$ nặng, tốc độ chỉ cỡ $10^{7}$ m/s.",
    "Thứ tự tăng dần: $\\alpha$, $\\beta$, $\\gamma$.",
    "Phương án D sai vì không hạt nào nhanh hơn tia $\\gamma$ (tốc độ ánh sáng).",
    "Chọn A."])
sa("w228-08", T228, "trung-binh",
   "Hạt nhân ${}^{237}_{93}Np$ sau một chuỗi phân rã $\\alpha$ và $\\beta^-$ biến thành hạt nhân bền ${}^{209}_{83}Bi$. Trong chuỗi đó có bao nhiêu lần phân rã $\\alpha$?",
   "7",
   ["Chỉ phân rã $\\alpha$ làm thay đổi số khối (giảm $4$ mỗi lần); phân rã $\\beta^-$ giữ nguyên số khối.",
    "Số lần $\\alpha$: $x = \\dfrac{237 - 209}{4} = 7$.",
    "Đáp số: 7."])
tf("w228-09", T228, "trung-binh",
   "Khí radon ${}^{222}_{86}Rn$ trong tầng hầm phân rã theo chuỗi: ${}^{222}Rn \\xrightarrow{\\alpha} {}^{218}Po \\xrightarrow{\\alpha} {}^{214}Pb \\xrightarrow{\\beta^-} {}^{214}Bi \\xrightarrow{\\beta^-} {}^{214}Po$.",
   [("Hạt nhân ${}^{218}Po$ có $84$ proton.", True),
    ("Hạt nhân ${}^{214}Pb$ có $132$ neutron.", True),
    ("Từ ${}^{222}Rn$ đến ${}^{214}Po$ có $2$ phân rã $\\alpha$ và $2$ phân rã $\\beta^-$, số khối giảm $8$.", True),
    ("${}^{214}Po$ và ${}^{218}Po$ là hai đồng vị nên có cùng số neutron.", False)],
   ["a) Đúng. Phân rã $\\alpha$ làm $Z$ giảm $2$: $86 - 2 = 84$.",
    "b) Đúng. Sau hai lần $\\alpha$: $Z = 82$; số neutron $N = 214 - 82 = 132$.",
    "c) Đúng. Hai lần $\\alpha$ làm $A$ giảm $2 \\cdot 4 = 8$, hai lần $\\beta^-$ không đổi $A$: $222 - 8 = 214$.",
    "d) Sai. Đồng vị có cùng số proton ($84$) nhưng khác số neutron: ${}^{214}Po$ có $130$, ${}^{218}Po$ có $134$ neutron."])

tf("w228-10", T228, "trung-binh",
   "Thuốc tiêm chứa radium-223 (${}^{223}_{88}Ra$) được dùng điều trị ung thư di căn xương. Radium tập trung ở mô xương bệnh và phóng xạ $\\alpha$ tạo thành radon.",
   [("Hạt nhân con tạo thành là ${}^{219}_{86}Rn$.", True),
    ("Hạt $\\alpha$ chỉ đi được quãng rất ngắn trong mô (cỡ dưới $0{,}1$ mm) nên ít gây hại cho mô lành ở xa khối u.", True),
    ("Hạt nhân ${}^{223}_{88}Ra$ có $135$ neutron.", True),
    ("Người nhà đứng cạnh bệnh nhân cần tấm chì dày vì hạt $\\alpha$ xuyên qua cơ thể bệnh nhân ra ngoài.", False)],
   ["a) Đúng. Phân rã $\\alpha$: $A$ giảm $4$, $Z$ giảm $2$: $223 - 4 = 219$, $88 - 2 = 86$ (radon).",
    "b) Đúng. Hạt $\\alpha$ ion hoá rất mạnh nên mất năng lượng nhanh, quãng chạy trong mô chỉ cỡ vài chục micromét; năng lượng dồn vào vùng sát nguồn.",
    "c) Đúng. $N = A - Z = 223 - 88 = 135$.",
    "d) Sai. Hạt $\\alpha$ bị chặn ngay trong mô, không xuyên ra khỏi cơ thể; không cần tấm chì để chắn $\\alpha$."])

out = os.path.dirname(os.path.abspath(__file__))
cau, nhan = [], {}
for q in Q:
    d = {k: v for k, v in q.items() if k not in ("topic", "diff")}
    d["form"] = "bai_tap"
    cau.append(d)
    nhan[q["key"]] = {"topic": q["topic"], "difficulty": q["diff"]}
json.dump(cau, open(os.path.join(out, "cau-final.json"), "w"), ensure_ascii=False, indent=1)
json.dump(nhan, open(os.path.join(out, "gan-nhan.json"), "w"), ensure_ascii=False, indent=1)
from collections import Counter
print(len(cau), Counter(q["topic"] for q in Q), Counter(q["type"] for q in Q))
