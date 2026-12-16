# A1 (16/12/2026) — TÌNH HUỐNG THỰC TẾ dạng CÂU CHÙM cho VL12 Chương 3 Từ trường — lô B (phiên song song; lô A ở tinh-huong-c3).
# Đề + số liệu + lời giải TỰ SOẠN (bối cảnh Việt Nam), theo phong cách đề Bộ (B1–B12) và docs/QUY-TAC-LOI-GIAI.md.
# Khung (hàm trợ giúp + xuất file) chép từ tinh-huong-c1/soan.py.
#   python3 scripts/data/nap-ngan-hang-vl12/tinh-huong-c3b/soan.py
import json, os, html

P = lambda s: f'<p class="text-base leading-relaxed my-2">{s}</p>'
def H(*lines): return "".join(P(x) for x in lines)
def BANG(h, rows):  # bảng số liệu đo nhiều lần (hàng tiêu đề + mỗi lần đo một hàng) — lib/question-table.ts dùng cùng class
    th = "".join(f"<th>{x}</th>" for x in h)
    tr = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows)
    return f'<div class="q-table-wrap"><table class="q-table"><tbody><tr>{th}</tr>{tr}</tbody></table></div>'


T213 = "Đường sức từ và từ phổ"
T214 = "Từ trường của nam châm và của dòng điện"
T215 = "Quy tắc bàn tay trái, xác định phương chiều lực từ"
T216 = "Tính lực từ F = BIl·sinθ"
T217 = "Từ thông qua khung dây"
T218 = "Định luật Faraday và định luật Lenz"
T219 = "Giá trị hiệu dụng của dòng điện xoay chiều"
T220 = "Viết biểu thức u, i theo thời gian"
T233 = "Cảm ứng từ và đơn vị tesla"
T235 = "Suất điện động do thanh dẫn chuyển động"
T236 = "Nguyên tắc tạo ra dòng điện xoay chiều"
T237 = "Điện từ trường và sóng điện từ"
T238 = "Máy biến áp"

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

# ---------------- 1. Cáp điện một chiều của hệ điện mặt trời ----------------
chum("th12c3b-01", "Cáp điện mặt trời áp mái",
     r"Một hộ gia đình lắp hệ điện mặt trời áp mái. Cáp điện một chiều nối các tấm pin với bộ inverter có dòng điện không đổi $10$ A chạy qua. Thợ điện đặt một la bàn nhỏ nằm ngang sát cạnh đoạn cáp để kiểm tra.",
     r"Từ trường Trái Đất tại nơi lắp đặt có độ lớn khoảng $4{,}5 \cdot 10^{-5}$ T.")
mc(T214, "de",
   r"Đường sức từ của từ trường do dòng điện chạy trong một đoạn cáp thẳng, dài tạo ra là",
   [r"các đường thẳng song song với đoạn cáp.",
    r"các đường tròn có tâm nằm trên đoạn cáp.",
    r"các đường thẳng vuông góc với đoạn cáp.",
    r"các đường xoắn ốc quấn quanh đoạn cáp."],
   1,
   [r"Đường sức từ của dòng điện thẳng dài là những đường tròn nằm trong các mặt phẳng vuông góc với dây, có tâm nằm trên dây; chiều đường sức xác định bằng quy tắc nắm tay phải.",
    r"Phương án A, C sai vì đường sức từ là đường cong khép kín bao quanh dòng điện, không phải đường thẳng; phương án D sai vì mỗi đường sức nằm gọn trong một mặt phẳng vuông góc với dây.",
    "Chọn B."],
   {"A": "Nhầm đường sức từ với phương của dòng điện.", "C": "Nhầm với đường sức điện của dây tích điện.", "D": "Nhầm với từ trường của ống dây."})
tf(T213, "trung-binh",
   r"Khi có dòng điện chạy trong cáp, kim la bàn đặt sát cáp lệch khỏi hướng Bắc – Nam ban đầu.",
   [(r"Đường sức từ của dòng điện trong cáp là những đường thẳng song song với cáp.", False),
    (r"Tại chỗ đặt la bàn, cực Bắc của kim chỉ theo hướng của cảm ứng từ tổng hợp do dòng điện và Trái Đất gây ra.", True),
    (r"Càng ra xa đoạn cáp, các đường sức từ của dòng điện càng mau (dày) hơn.", False),
    (r"Khi ngắt dòng điện trong cáp, kim la bàn không còn chỉ một hướng xác định nào.", False)],
   [r"a) Sai. Đường sức từ của dòng điện thẳng là những đường tròn khép kín bao quanh cáp, nằm trong mặt phẳng vuông góc với cáp.",
    r"b) Đúng. Kim nam châm nhỏ nằm cân bằng theo hướng của cảm ứng từ tại chỗ đặt kim; ở đây đó là cảm ứng từ tổng hợp của dòng điện và của Trái Đất.",
    r"c) Sai. Càng xa dòng điện, từ trường càng yếu nên đường sức từ càng thưa.",
    r"d) Sai. Khi ngắt dòng điện vẫn còn từ trường Trái Đất, kim la bàn quay về hướng Bắc – Nam."])
sa(T216, "trung-binh",
   r"Một đoạn cáp thẳng dài $8{,}0$ m nằm trên mái, vuông góc với từ trường Trái Đất. Lực từ do từ trường Trái Đất tác dụng lên đoạn cáp này có độ lớn bằng bao nhiêu milinewton (mN) (làm tròn kết quả đến chữ số hàng phần mười)?",
   "3,6",
   [r"Đoạn cáp vuông góc với từ trường nên $\sin\theta = 1$: $F = BIl = 4{,}5 \cdot 10^{-5} \cdot 10 \cdot 8{,}0 = 3{,}6 \cdot 10^{-3}$ N $= 3{,}6$ mN.",
    "Đáp số: 3,6 mN."])

# ---------------- 2. Loa điện động ----------------
chum("th12c3b-02", "Loa điện động",
     r"Trong một chiếc loa điện động, cuộn dây gắn với màng loa được đặt trong khe hẹp giữa hai cực của nam châm vĩnh cửu. Đường sức từ trong khe hướng theo bán kính nên vuông góc với mọi đoạn dây của cuộn dây.",
     r"Cuộn dây có $40$ vòng, đường kính mỗi vòng $25$ mm; cảm ứng từ trong khe có độ lớn $1{,}2$ T. Lấy $\pi = 3{,}14$.")
mc(T215, "de",
   r"Lực từ do nam châm tác dụng lên cuộn dây có dòng điện chạy qua có phương",
   [r"dọc trục loa, làm màng loa tiến hoặc lùi.",
    r"theo bán kính, làm cuộn dây phình to ra.",
    r"tiếp tuyến với vòng dây, làm cuộn quay.",
    r"song song với đường sức từ ở trong khe."],
   0,
   [r"Theo quy tắc bàn tay trái, lực từ vuông góc với cả dòng điện (tiếp tuyến với vòng dây) và cảm ứng từ (theo bán kính), nên lực từ hướng dọc theo trục loa, đẩy màng loa tiến hoặc lùi.",
    r"Phương án B, D sai vì lực từ luôn vuông góc với cảm ứng từ (đường sức hướng theo bán kính); phương án C sai vì lực từ luôn vuông góc với dòng điện.",
    "Chọn A."],
   {"B": "Cho lực từ cùng phương với cảm ứng từ.", "C": "Cho lực từ cùng phương với dòng điện.", "D": "Nhầm lực từ song song với đường sức từ."})
sa(T216, "trung-binh",
   r"Khi dòng điện qua cuộn dây có cường độ $0{,}80$ A, lực từ tác dụng lên cuộn dây có độ lớn bằng bao nhiêu niutơn (N) (làm tròn kết quả đến chữ số hàng phần mười)?",
   "3,0",
   [r"Tổng chiều dài dây nằm trong từ trường: $l = N \pi d = 40 \cdot 3{,}14 \cdot 0{,}025 = 3{,}14$ m.",
    r"Mọi đoạn dây vuông góc với đường sức nên $F = BIl = 1{,}2 \cdot 0{,}80 \cdot 3{,}14 \approx 3{,}0$ N.",
    "Đáp số: 3,0 N."])
tf(T215, "trung-binh",
   r"Cho dòng điện xoay chiều tần số $1000$ Hz chạy qua cuộn dây của loa.",
   [(r"Lực từ tác dụng lên cuộn dây đổi chiều theo chiều dòng điện nên màng loa dao động.", True),
    (r"Màng loa dao động với tần số $2000$ Hz.", False),
    (r"Nếu đảo hai cực của nam châm thì loa không còn phát ra âm.", False),
    (r"Nếu cường độ dòng điện cực đại tăng gấp đôi thì lực từ cực đại tác dụng lên cuộn dây tăng gấp bốn.", False)],
   [r"a) Đúng. Lực từ $F = BIl$ đổi chiều khi dòng điện đổi chiều, màng loa bị đẩy tới rồi kéo lui liên tục.",
    r"b) Sai. Lực từ tỉ lệ với cường độ dòng điện nên biến thiên cùng tần số với dòng điện; màng loa dao động với tần số $1000$ Hz.",
    r"c) Sai. Đảo cực nam châm chỉ làm lực từ ngược chiều ở mỗi thời điểm, màng loa vẫn dao động và loa vẫn phát âm.",
    r"d) Sai. Lực từ tỉ lệ bậc nhất với cường độ dòng điện, nên tăng gấp đôi."])

# ---------------- 3. Cân dòng điện ----------------
chum("th12c3b-03", "Thí nghiệm đo cảm ứng từ bằng cân dòng điện",
     r"Một nhóm học sinh đo cảm ứng từ giữa hai cực của nam châm chữ U. Khung dây hình chữ nhật có $100$ vòng được treo vào lực kế; chỉ cạnh đáy dài $5{,}0$ cm nằm trong từ trường, nằm ngang và vuông góc với đường sức từ. Khi có dòng điện, lực từ lên cạnh đáy hướng thẳng đứng xuống dưới; số chỉ lực kế tăng thêm một lượng $F$.",
     r"Kết quả đo:")
cur["dan"] += BANG([r"$I$ (A)", r"$F$ (mN)"], [(r"$0{,}20$", r"$41$"), (r"$0{,}40$", r"$79$"), (r"$0{,}60$", r"$121$"), (r"$0{,}80$", r"$160$")]); GROUPS[-1]["dan"] = cur["dan"]
mc(T233, "de",
   r"Đơn vị tesla (T) của cảm ứng từ bằng",
   [r"$1$ N$\cdot$A/m.",
    r"$1$ N$\cdot$m/A.",
    r"$1$ N/(A$\cdot$m).",
    r"$1$ A$\cdot$m/N."],
   2,
   [r"Từ $F = BIl$ (khi dây vuông góc với đường sức) suy ra $B = \dfrac{F}{Il}$, nên $1$ T $= 1$ N/(A$\cdot$m).",
    r"Các phương án A, B, D đặt sai vị trí của niutơn, ampe hoặc mét trong biểu thức $B = \dfrac{F}{Il}$.",
    "Chọn C."],
   {"A": "Nhân với I thay vì chia cho I.", "B": "Nhân với l thay vì chia cho l.", "D": "Đảo ngược cả biểu thức B = F/(Il)."})
sa(T216, "trung-binh",
   r"Từ bảng số liệu, lấy giá trị trung bình của bốn lần đo, cảm ứng từ giữa hai cực nam châm bằng bao nhiêu militesla (mT) (làm tròn kết quả đến chữ số hàng đơn vị)?",
   "40",
   [r"Lực từ lên khung: $F = NBIl \Rightarrow B = \dfrac{F}{NIl}$, với $N = 100$, $l = 0{,}050$ m.",
    r"Bốn lần đo cho $B$ lần lượt: $\dfrac{0{,}041}{100 \cdot 0{,}20 \cdot 0{,}050} = 41$ mT; $\dfrac{0{,}079}{2{,}0} \approx 39{,}5$ mT; $\dfrac{0{,}121}{3{,}0} \approx 40{,}3$ mT; $\dfrac{0{,}160}{4{,}0} = 40$ mT.",
    r"Giá trị trung bình: $\bar{B} = \dfrac{41 + 39{,}5 + 40{,}3 + 40}{4} \approx 40$ mT.",
    "Đáp số: 40 mT."])
tf(T216, "trung-binh",
   r"Nhóm học sinh nhận xét kết quả và đề xuất thay đổi cách bố trí thí nghiệm.",
   [(r"Số liệu cho thấy lực từ tỉ lệ thuận với cường độ dòng điện chạy qua khung.", True),
    (r"Nếu xoay nam châm để đường sức từ hợp với cạnh đáy góc $30^\circ$ (cạnh đáy vẫn nằm trong từ trường) thì lực từ giảm còn một nửa.", True),
    (r"Nếu đổi chiều dòng điện thì số chỉ lực kế vẫn tăng thêm đúng bằng lượng $F$ như cũ.", False),
    (r"Nếu thay bằng khung $50$ vòng (cạnh đáy vẫn dài $5{,}0$ cm) và cho dòng điện $0{,}80$ A thì lực từ đo được khoảng $80$ mN.", True)],
   [r"a) Đúng. Tỉ số $\dfrac{F}{I}$ ở bốn lần đo gần bằng nhau (khoảng $200$ mN/A).",
    r"b) Đúng. $F = NBIl\sin\theta$; $\sin 30^\circ = 0{,}5$ nên lực từ giảm còn một nửa.",
    r"c) Sai. Đổi chiều dòng điện thì lực từ hướng lên trên, số chỉ lực kế giảm đi một lượng $F$.",
    r"d) Đúng. Lực từ tỉ lệ với số vòng dây: với $100$ vòng và $0{,}80$ A lực là $160$ mN, nên với $50$ vòng lực là $80$ mN."])

# ---------------- 4. Bếp từ ----------------
chum("th12c3b-04", "Bếp từ",
     r"Bếp từ gia đình có một cuộn dây dẹt đặt dưới mặt kính. Dòng điện xoay chiều tần số $25$ kHz chạy qua cuộn dây tạo ra từ trường biến thiên xuyên qua đáy nồi bằng thép.",
     r"Xét một vòng tròn bán kính $8{,}0$ cm trong đáy nồi. Coi từ trường qua vòng tròn là đều, vuông góc với mặt vòng, cảm ứng từ biến thiên điều hoà với giá trị cực đại $5{,}0$ mT.")
mc(T218, "de",
   r"Nồi đặt trên bếp từ nóng lên chủ yếu do",
   [r"nhiệt từ mặt kính của bếp truyền lên đáy nồi.",
    r"bức xạ hồng ngoại phát ra từ cuộn dây của bếp.",
    r"dòng điện từ ổ cắm chạy trực tiếp qua đáy nồi.",
    r"dòng điện cảm ứng chạy trong chính đáy nồi."],
   3,
   [r"Từ thông qua đáy nồi biến thiên nên trong đáy nồi xuất hiện dòng điện cảm ứng (hiện tượng cảm ứng điện từ); dòng điện này toả nhiệt làm nóng nồi.",
    r"Phương án A sai vì mặt kính chỉ nóng lên do nhận nhiệt ngược lại từ đáy nồi; phương án B sai vì cuộn dây không phải nguồn nhiệt chính; phương án C sai vì nồi không nối với mạch điện.",
    "Chọn D."],
   {"A": "Nghĩ bếp từ giống bếp hồng ngoại, mặt kính nóng trước.", "B": "Nhầm với bếp hồng ngoại.", "C": "Nghĩ dòng điện của mạch đi thẳng qua nồi."})
tf(T218, "trung-binh",
   r"Một học sinh thử đặt các loại nồi khác nhau lên bếp và thay đổi chế độ hoạt động của bếp.",
   [(r"Nếu cho dòng điện không đổi chạy qua cuộn dây của bếp thì đáy nồi vẫn nóng lên như khi dùng dòng điện xoay chiều.", False),
    (r"Đặt một nồi thuỷ tinh lên bếp thì nồi hầu như không nóng lên vì không có dòng điện cảm ứng chạy trong đáy nồi.", True),
    (r"Giữ nguyên giá trị cực đại của cảm ứng từ, tăng tần số dòng điện qua cuộn dây thì suất điện động cảm ứng trong đáy nồi tăng.", True),
    (r"Dòng điện cảm ứng trong đáy nồi có chiều sao cho từ trường do nó sinh ra luôn cùng chiều với từ trường của bếp.", False)],
   [r"a) Sai. Dòng điện không đổi tạo từ trường không đổi, từ thông qua đáy nồi không biến thiên nên không có dòng điện cảm ứng.",
    r"b) Đúng. Thuỷ tinh không dẫn điện nên không có dòng điện cảm ứng, nồi không tự nóng lên.",
    r"c) Đúng. Tần số tăng thì từ thông biến thiên nhanh hơn, theo định luật Faraday suất điện động cảm ứng tăng.",
    r"d) Sai. Theo định luật Lenz, từ trường của dòng điện cảm ứng chống lại sự biến thiên từ thông: ngược chiều khi từ thông tăng, cùng chiều khi từ thông giảm."])
sa(T218, "kho",
   r"Trong một phần tư chu kì, cảm ứng từ giảm từ giá trị cực đại về $0$. Coi cảm ứng từ giảm đều, độ lớn suất điện động cảm ứng trong vòng tròn trong khoảng thời gian đó bằng bao nhiêu vôn (V) (làm tròn kết quả đến chữ số hàng đơn vị)?",
   "10",
   [r"Diện tích vòng tròn: $S = \pi r^2 = \pi \cdot 0{,}080^2 \approx 2{,}01 \cdot 10^{-2}$ m$^2$; độ biến thiên từ thông: $|\Delta\Phi| = B_0 S = 5{,}0 \cdot 10^{-3} \cdot 2{,}01 \cdot 10^{-2} \approx 1{,}01 \cdot 10^{-4}$ Wb.",
    r"Thời gian một phần tư chu kì: $\Delta t = \dfrac{1}{4f} = \dfrac{1}{4 \cdot 25 \cdot 10^{3}} = 1{,}0 \cdot 10^{-5}$ s.",
    r"Theo định luật Faraday: $|e| = \dfrac{|\Delta\Phi|}{\Delta t} = \dfrac{1{,}01 \cdot 10^{-4}}{1{,}0 \cdot 10^{-5}} \approx 10$ V.",
    "Đáp số: 10 V."])

# ---------------- 5. Thuỷ điện nhỏ ----------------
chum("th12c3b-05", "Máy phát thuỷ điện nhỏ ở vùng núi",
     r"Một hộ gia đình ở vùng núi phía Bắc dùng máy phát thuỷ điện nhỏ đặt bên suối. Có thể coi máy gồm một cuộn dây $500$ vòng, mỗi vòng có diện tích $100$ cm$^2$, quay đều với tốc độ $3000$ vòng/phút quanh trục vuông góc với đường sức từ của một từ trường đều có cảm ứng từ $0{,}20$ T.",
     r"Bỏ qua điện trở của cuộn dây và dây nối.")
tf(T220, "trung-binh",
   r"Chọn $t = 0$ lúc pháp tuyến của mặt cuộn dây cùng hướng với cảm ứng từ.",
   [(r"Khi mặt cuộn dây song song với đường sức từ, từ thông qua cuộn dây có độ lớn cực đại.", False),
    (r"Suất điện động do máy tạo ra có tần số $50$ Hz.", True),
    (r"Tại thời điểm $t = 0$, suất điện động cảm ứng trong cuộn dây bằng $0$.", True),
    (r"Nếu tốc độ quay tăng gấp đôi thì cả tần số và giá trị cực đại của suất điện động đều tăng gấp đôi.", True)],
   [r"a) Sai. Khi mặt cuộn dây song song với đường sức thì pháp tuyến vuông góc với $\vec{B}$, từ thông bằng $0$.",
    r"b) Đúng. $3000$ vòng/phút $= 50$ vòng/s nên $f = 50$ Hz.",
    r"c) Đúng. $\Phi = NBS\cos\omega t$ nên $e = NBS\omega\sin\omega t$; tại $t = 0$ từ thông đang cực đại, tốc độ biến thiên của từ thông bằng $0$ nên $e = 0$.",
    r"d) Đúng. $f$ tỉ lệ với tốc độ quay và $E_0 = NBS\omega$ tỉ lệ với $\omega$."])
sa(T236, "trung-binh",
   r"Suất điện động cực đại do máy tạo ra bằng bao nhiêu vôn (V) (làm tròn kết quả đến chữ số hàng đơn vị)?",
   "314",
   [r"$\omega = 2\pi f = 2\pi \cdot 50 = 100\pi$ rad/s; $S = 100$ cm$^2 = 1{,}0 \cdot 10^{-2}$ m$^2$.",
    r"$E_0 = NBS\omega = 500 \cdot 0{,}20 \cdot 1{,}0 \cdot 10^{-2} \cdot 100\pi = 100\pi \approx 314$ V.",
    "Đáp số: 314 V."])
sa(T219, "kho",
   r"Máy cấp điện cho một bếp điện có điện trở $48{,}4\ \Omega$. Công suất tiêu thụ của bếp bằng bao nhiêu oát (W) (làm tròn kết quả đến chữ số hàng chục)?",
   "1020",
   [r"Điện áp hiệu dụng giữa hai đầu bếp (bỏ qua điện trở cuộn dây): $U = \dfrac{E_0}{\sqrt{2}} = \dfrac{100\pi}{\sqrt{2}} \approx 222$ V.",
    r"$P = \dfrac{U^2}{R} = \dfrac{E_0^2}{2R} = \dfrac{(100\pi)^2}{2 \cdot 48{,}4} \approx 1019{,}6$ W; làm tròn đến hàng chục được $1020$ W (dùng $E_0 \approx 314$ V cũng được $1018{,}6 \approx 1020$ W).",
    "Đáp số: 1020 W."],
   noi=True)

# ---------------- 6. Suất điện động giữa hai đầu cánh máy bay ----------------
chum("th12c3b-06", "Suất điện động giữa hai đầu cánh máy bay",
     r"Một máy bay chở khách bay ngang với tốc độ $900$ km/h trên bầu trời miền Bắc. Khoảng cách giữa hai đầu cánh máy bay là $36$ m; vỏ và cánh máy bay làm bằng kim loại.",
     r"Thành phần thẳng đứng của từ trường Trái Đất tại vùng trời đó có độ lớn $3{,}0 \cdot 10^{-5}$ T. Coi cánh là một thanh dẫn thẳng nằm ngang, vuông góc với hướng bay.")
mc(T235, "de",
   r"Giữa hai đầu cánh máy bay xuất hiện một suất điện động cảm ứng vì",
   [r"cánh máy bay nóng lên do ma sát với không khí.",
    r"động cơ máy bay tạo dòng điện chạy dọc theo cánh.",
    r"cánh kim loại chuyển động cắt các đường sức từ.",
    r"từ trường Trái Đất biến thiên nhanh theo thời gian."],
   2,
   [r"Cánh kim loại chuyển động trong từ trường Trái Đất, cắt các đường sức từ thẳng đứng nên trong cánh xuất hiện suất điện động cảm ứng.",
    r"Phương án A, B sai vì nhiệt và động cơ không tạo ra suất điện động cảm ứng; phương án D sai vì từ trường Trái Đất gần như không đổi trong thời gian bay ngắn.",
    "Chọn C."],
   {"A": "Nhầm với hiện tượng nhiệt điện hoặc nhiễm điện.", "B": "Nghĩ suất điện động đến từ mạch điện của máy bay.", "D": "Nghĩ phải có từ trường biến thiên mới có cảm ứng."})
sa(T235, "trung-binh",
   r"Suất điện động cảm ứng giữa hai đầu cánh máy bay có độ lớn bằng bao nhiêu vôn (V) (làm tròn kết quả đến chữ số hàng phần trăm)?",
   "0,27",
   [r"Đổi tốc độ: $v = 900$ km/h $= 250$ m/s.",
    r"Cánh, vận tốc và thành phần thẳng đứng của cảm ứng từ đôi một vuông góc nên $e = Blv = 3{,}0 \cdot 10^{-5} \cdot 36 \cdot 250 = 0{,}27$ V.",
    "Đáp số: 0,27 V."])
tf(T235, "kho",
   r"Xét suất điện động giữa hai đầu cánh trong các trường hợp khác nhau.",
   [(r"Nếu máy bay bay với cùng tốc độ theo hướng ngược lại thì độ lớn suất điện động giữa hai đầu cánh không đổi.", True),
    (r"Khi máy bay quay đầu bay theo hướng ngược lại, đầu cánh có điện thế cao hơn vẫn là đầu cánh cũ.", False),
    (r"Khi máy bay đứng yên trên đường băng, suất điện động giữa hai đầu cánh bằng $0$.", True),
    (r"Khi tốc độ bay giảm còn một nửa thì suất điện động giữa hai đầu cánh giảm còn một phần tư.", False)],
   [r"a) Đúng. $e = Blv$ chỉ phụ thuộc độ lớn vận tốc; đổi hướng bay chỉ làm đổi dấu (đổi đầu cánh nào có điện thế cao hơn).",
    r"b) Sai. Đổi hướng vận tốc thì chiều của suất điện động cảm ứng (theo quy tắc bàn tay phải) đổi ngược, đầu cánh có điện thế cao hơn chuyển sang đầu kia.",
    r"c) Đúng. Cánh không chuyển động thì không cắt đường sức từ, $v = 0$ nên $e = 0$.",
    r"d) Sai. $e$ tỉ lệ bậc nhất với $v$ nên giảm còn một nửa."])

# ---------------- 7. Trạm biến áp khu dân cư ----------------
chum("th12c3b-07", "Trạm biến áp khu dân cư",
     r"Một trạm biến áp phân phối hạ điện áp hiệu dụng từ $22$ kV xuống $400$ V để cấp điện cho một khu dân cư. Để đơn giản, coi trạm là một máy biến áp một pha lí tưởng, cuộn sơ cấp có $5500$ vòng.",
     r"Vào giờ cao điểm buổi tối, khu dân cư tiêu thụ công suất $120$ kW; coi hệ số công suất bằng $1$.")
mc(T238, "de",
   r"Cuộn dây nào của máy biến áp này được quấn bằng dây có tiết diện lớn hơn?",
   [r"Cuộn sơ cấp, vì nó có nhiều vòng dây hơn.",
    r"Cuộn sơ cấp, vì điện áp đặt vào nó lớn hơn.",
    r"Hai cuộn như nhau, vì công suất hai cuộn bằng nhau.",
    r"Cuộn thứ cấp, vì dòng điện qua nó lớn hơn."],
   3,
   [r"Máy hạ áp lí tưởng: $U_1 I_1 = U_2 I_2$, điện áp thứ cấp nhỏ hơn nên dòng điện thứ cấp lớn hơn. Dây có dòng điện lớn phải có tiết diện lớn để không quá nóng.",
    r"Phương án A, B sai vì số vòng và điện áp không quyết định tiết diện dây; phương án C sai vì công suất bằng nhau nhưng cường độ dòng điện hai cuộn khác nhau.",
    "Chọn D."],
   {"A": "Nghĩ nhiều vòng thì cần dây to.", "B": "Nghĩ điện áp cao thì cần dây to (điện áp cao cần cách điện tốt).", "C": "Bỏ qua khác biệt cường độ dòng điện giữa hai cuộn."})
sa(T238, "trung-binh",
   r"Vào giờ cao điểm, cường độ dòng điện hiệu dụng qua cuộn sơ cấp bằng bao nhiêu ampe (A) (làm tròn kết quả đến chữ số hàng phần mười)?",
   "5,5",
   [r"Máy lí tưởng, hệ số công suất bằng $1$: $P = U_1 I_1$.",
    r"$I_1 = \dfrac{P}{U_1} = \dfrac{120 \cdot 10^{3}}{22 \cdot 10^{3}} \approx 5{,}5$ A.",
    "Đáp số: 5,5 A."])
tf(T238, "trung-binh",
   r"Xét các thông số của máy biến áp khi hoạt động.",
   [(r"Điện áp tức thời giữa hai đầu cuộn thứ cấp có giá trị cực đại $400$ V.", False),
    (r"Cuộn thứ cấp có $100$ vòng dây.", True),
    (r"Nếu nối cuộn sơ cấp với một nguồn điện một chiều $22$ kV thì cuộn thứ cấp cho điện áp một chiều $400$ V.", False),
    (r"Cường độ dòng điện hiệu dụng qua cuộn thứ cấp lớn gấp $55$ lần qua cuộn sơ cấp.", True)],
   [r"a) Sai. $400$ V là điện áp hiệu dụng; giá trị cực đại là $400\sqrt{2} \approx 566$ V.",
    r"b) Đúng. $N_2 = N_1 \dfrac{U_2}{U_1} = 5500 \cdot \dfrac{400}{22000} = 100$ vòng.",
    r"c) Sai. Dòng điện một chiều không làm từ thông trong lõi biến thiên nên cuộn thứ cấp không có suất điện động cảm ứng.",
    r"d) Đúng. Với máy lí tưởng $\dfrac{I_2}{I_1} = \dfrac{U_1}{U_2} = \dfrac{22000}{400} = 55$."])

# ---------------- 8. Máy chụp cộng hưởng từ (MRI) ----------------
chum("th12c3b-08", "Máy chụp cộng hưởng từ ở bệnh viện",
     r"Máy chụp cộng hưởng từ (MRI) ở một bệnh viện tạo ra trong lòng máy một từ trường đều có cảm ứng từ $1{,}5$ T, đồng thời phát sóng vô tuyến tần số $64$ MHz vào cơ thể người bệnh. Phòng máy có biển cấm mang vật bằng sắt, thép vào.",
     r"Từ trường Trái Đất có độ lớn khoảng $5{,}0 \cdot 10^{-5}$ T. Tốc độ ánh sáng trong chân không $c = 3{,}0 \cdot 10^{8}$ m/s.")
mc(T237, "de",
   r"Trong sóng vô tuyến do máy phát ra, tại mỗi điểm, vectơ cường độ điện trường và vectơ cảm ứng từ luôn",
   [r"dao động cùng pha và có phương vuông góc với nhau.",
    r"dao động ngược pha và có phương vuông góc với nhau.",
    r"dao động cùng pha và có phương trùng với nhau.",
    r"dao động lệch pha nhau một phần tư chu kì."],
   0,
   [r"Trong sóng điện từ, tại mỗi điểm $\vec{E}$ và $\vec{B}$ dao động cùng pha, vuông góc với nhau và vuông góc với phương truyền sóng.",
    r"Phương án B, D sai về độ lệch pha; phương án C sai vì $\vec{E}$ và $\vec{B}$ vuông góc với nhau.",
    "Chọn A."],
   {"B": "Nhầm quan hệ pha giữa E và B.", "C": "Nhầm phương của E và B.", "D": "Nhầm với quan hệ pha giữa u và i trong mạch có tụ hoặc cuộn cảm."})
tf(T233, "trung-binh",
   r"Kĩ thuật viên giải thích cho người nhà bệnh nhân về máy.",
   [(r"Cảm ứng từ trong lòng máy lớn gấp khoảng $30\,000$ lần từ trường Trái Đất.", True),
    (r"Một đoạn dây dẫn dài $0{,}50$ m mang dòng điện $2{,}0$ A, đặt song song với đường sức từ trong lòng máy, chịu lực từ $1{,}5$ N.", False),
    (r"Sóng vô tuyến do máy phát ra không truyền được trong chân không.", False),
    (r"Sóng vô tuyến do máy phát ra có bước sóng trong chân không khoảng $4{,}7$ m.", True)],
   [r"a) Đúng. $\dfrac{1{,}5}{5{,}0 \cdot 10^{-5}} = 3{,}0 \cdot 10^{4} = 30\,000$ lần.",
    r"b) Sai. Dây song song với đường sức thì $\theta = 0$, $F = BIl\sin\theta = 0$.",
    r"c) Sai. Sóng điện từ truyền được cả trong chân không.",
    r"d) Đúng. $\lambda = \dfrac{c}{f} = \dfrac{3{,}0 \cdot 10^{8}}{64 \cdot 10^{6}} \approx 4{,}7$ m."])
sa(T216, "trung-binh",
   r"Khi kiểm tra kĩ thuật, một đoạn dây dẫn thẳng dài $20$ cm mang dòng điện $3{,}0$ A được đặt trong lòng máy, hợp với đường sức từ góc $30^\circ$. Lực từ tác dụng lên đoạn dây có độ lớn bằng bao nhiêu niutơn (N) (làm tròn kết quả đến chữ số hàng phần trăm)?",
   "0,45",
   [r"$F = BIl\sin\theta = 1{,}5 \cdot 3{,}0 \cdot 0{,}20 \cdot \sin 30^\circ = 1{,}5 \cdot 3{,}0 \cdot 0{,}20 \cdot 0{,}5 = 0{,}45$ N.",
    "Đáp số: 0,45 N."])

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
page = f'''<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Duyệt tình huống thực tế VL12 Ch.3</title>
<link rel=stylesheet href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js" onload="renderMathInElement(document.body,{{delimiters:[{{left:'$',right:'$',display:false}}]}})"></script>
<style>body{{font:17px/1.6 system-ui;max-width:720px;margin:auto;padding:16px;background:#fff;color:#111}}section{{border-bottom:2px solid #ccc;padding:8px 0 16px}}h2{{font-size:19px}}h3{{font-size:13px;color:#666;margin:16px 0 4px}}.dan{{background:#f3f6fb;border-left:4px solid #1a56db;padding:8px 12px;border-radius:6px}}.ok{{background:#dff3df}}.sai{{background:#fbe9e9}}p{{margin:6px 0}}</style>
<h1>Tình huống thực tế — VL12 Chương 2 Khí lí tưởng (câu chùm, {len(Q)} câu, đang ẨN)</h1>
<p>{len(GROUPS)} tình huống, mỗi tình huống 3 câu dùng chung thông tin. Nền xanh = đáp án đúng / ý Đúng; nền hồng = ý Sai.</p>
{"".join(body)}'''
open(os.path.join(out, "duyet.html"), "w").write(page)
from collections import Counter
print(len(Q), "câu ·", len(GROUPS), "tình huống ·", Counter(q["type"] for q in Q), Counter(nhan[k]["topic"] for k in nhan))
