# A1 (16/12/2026) — TÌNH HUỐNG THỰC TẾ dạng CÂU CHÙM cho VL12 Chương 3 Từ trường.
# Đề + số liệu + lời giải TỰ SOẠN (bối cảnh Việt Nam), theo phong cách đề Bộ (B1–B12) và docs/QUY-TAC-LOI-GIAI.md.
# Khung (hàm trợ giúp + xuất file) chép từ tinh-huong-c2/soan.py.
#   python3 scripts/data/nap-ngan-hang-vl12/tinh-huong-c3/soan.py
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

# ---------------- 1. Cáp điện mặt trời trên mái nhà xưởng ----------------
chum("th12c3-01", "Cáp điện mặt trời trên mái nhà xưởng",
     r"Trên mái một nhà xưởng ở Thành phố Hồ Chí Minh, một đoạn cáp điện thẳng dài $30$ m nằm ngang theo hướng Tây – Đông, dẫn dòng điện một chiều $20$ A từ dàn pin mặt trời; dòng điện chạy từ Tây sang Đông.",
     r"Coi từ trường Trái Đất tại đó là từ trường đều, nằm ngang, hướng về phía Bắc địa lí, có độ lớn $4{,}0 \cdot 10^{-5}$ T.")
mc(T215, "de",
   r"Lực từ do từ trường Trái Đất tác dụng lên đoạn cáp có hướng",
   [r"thẳng đứng, hướng xuống phía dưới.",
    r"thẳng đứng, hướng lên phía trên.",
    r"nằm ngang, hướng về phía Bắc.",
    r"nằm ngang, hướng về phía Nam."],
   1,
   [r"Áp dụng quy tắc bàn tay trái: đặt bàn tay trái sao cho các đường sức từ (hướng Bắc) đi vào lòng bàn tay, chiều từ cổ tay đến ngón giữa là chiều dòng điện (hướng Đông); ngón cái choãi ra $90^\circ$ chỉ chiều lực từ: thẳng đứng hướng lên.",
    r"Phương án C, D sai vì lực từ luôn vuông góc với đường sức từ (hướng Bắc – Nam) và vuông góc với dây.",
    "Chọn B."],
   {"A": "Dùng nhầm bàn tay phải hoặc đặt ngược chiều dòng điện nên ra chiều lực ngược lại.", "C": "Nhầm lực từ cùng phương với đường sức từ.", "D": "Nhầm lực từ cùng phương với đường sức từ, lại lấy ngược chiều."})
sa(T216, "de",
   r"Độ lớn lực từ tác dụng lên đoạn cáp bằng bao nhiêu mN (làm tròn kết quả đến chữ số hàng đơn vị)?",
   "24",
   [r"Đoạn cáp vuông góc với đường sức từ nên $\theta = 90^\circ$.",
    r"$F = BIl\sin\theta = 4{,}0 \cdot 10^{-5} \cdot 20 \cdot 30 \cdot 1 = 2{,}4 \cdot 10^{-2}$ N $= 24$ mN.",
    "Đáp số: 24 mN."])
tf(T216, "trung-binh",
   r"Xét các đoạn cáp khác cũng nằm ngang trên mái, cùng chiều dài, cùng chịu từ trường Trái Đất như trên.",
   [(r"Nếu đổi chiều dòng điện trong đoạn cáp Tây – Đông thì độ lớn lực từ lên đoạn cáp thay đổi.", False),
    (r"Nếu đoạn cáp đặt theo hướng Bắc – Nam thì lực từ do từ trường đã cho tác dụng lên nó bằng không.", True),
    (r"Nếu đoạn cáp hợp với hướng Bắc một góc $30^\circ$ thì lực từ lên nó có độ lớn bằng một nửa so với khi cáp đặt theo hướng Tây – Đông (cùng cường độ dòng điện).", True),
    (r"Khi trời râm, dòng điện trong đoạn cáp Tây – Đông giảm còn $10$ A thì lực từ lên đoạn cáp giảm còn một phần tư.", False)],
   [r"a) Sai. Đổi chiều dòng điện thì lực từ đổi chiều (hướng xuống) nhưng độ lớn $F = BIl\sin\theta$ giữ nguyên.",
    r"b) Đúng. Cáp song song với đường sức từ: $\theta = 0^\circ$, $\sin\theta = 0$ nên $F = 0$.",
    r"c) Đúng. $\sin 30^\circ = 0{,}5$ còn khi đặt Tây – Đông $\sin 90^\circ = 1$, nên lực từ bằng một nửa.",
    r"d) Sai. $F$ tỉ lệ thuận với $I$: dòng điện giảm một nửa thì lực từ giảm một nửa, không phải còn một phần tư."])

# ---------------- 2. Thí nghiệm đo cảm ứng từ bằng cân điện tử ----------------
chum("th12c3-02", "Thí nghiệm đo cảm ứng từ bằng cân điện tử",
     r"Một nhóm học sinh đặt nam châm chữ U lên đĩa cân điện tử. Một đoạn dây dẫn thẳng được giữ cố định bằng giá đỡ (không chạm cân), nằm ngang giữa hai cực và vuông góc với đường sức từ; phần dây nằm trong từ trường dài $4{,}0$ cm. Coi từ trường giữa hai cực là đều. Lấy $g = 9{,}8$ m/s$^2$.",
     r"Nhóm thay đổi cường độ dòng điện $I$ qua dây và ghi số chỉ của cân ở bảng sau.")
cur["dan"] += BANG([r"Lần đo", r"$I$ (A)", r"Số chỉ của cân (g)"], [(r"$1$", r"$0$", r"$152{,}40$"), (r"$2$", r"$0{,}50$", r"$152{,}60$"), (r"$3$", r"$1{,}00$", r"$152{,}81$"), (r"$4$", r"$1{,}50$", r"$153{,}01$"), (r"$5$", r"$2{,}00$", r"$153{,}22$")]); GROUPS[-1]["dan"] = cur["dan"]
mc(T215, "de",
   r"Số chỉ của cân tăng khi có dòng điện chạy qua dây. Lực từ do nam châm tác dụng lên đoạn dây có hướng",
   [r"thẳng đứng, hướng xuống phía dưới.",
    r"nằm ngang, dọc theo đoạn dây dẫn.",
    r"thẳng đứng, hướng lên phía trên.",
    r"nằm ngang, song song với đường sức."],
   2,
   [r"Số chỉ của cân tăng chứng tỏ đoạn dây tác dụng lên nam châm một lực hướng xuống.",
    r"Theo định luật III Newton, nam châm tác dụng lên đoạn dây một lực từ ngược chiều, tức thẳng đứng hướng lên.",
    r"Phương án B, D sai vì lực từ vuông góc với cả dây dẫn và đường sức từ.",
    "Chọn C."],
   {"A": "Nhầm lực nam châm tác dụng lên dây với lực dây tác dụng lên nam châm.", "B": "Nhầm lực từ cùng phương với dòng điện.", "D": "Nhầm lực từ cùng phương với đường sức từ."})
sa(T233, "trung-binh",
   r"Dựa vào lần đo thứ 5, tính độ lớn cảm ứng từ giữa hai cực nam châm theo đơn vị tesla (làm tròn kết quả đến chữ số hàng phần trăm).",
   "0,10",
   [r"Độ tăng số chỉ của cân: $\Delta m = 153{,}22 - 152{,}40 = 0{,}82$ g. Lực từ có độ lớn $F = \Delta m \cdot g = 0{,}82 \cdot 10^{-3} \cdot 9{,}8 \approx 8{,}04 \cdot 10^{-3}$ N.",
    r"Dây vuông góc với đường sức từ: $B = \dfrac{F}{Il} = \dfrac{8{,}04 \cdot 10^{-3}}{2{,}00 \cdot 0{,}040} \approx 0{,}10$ T.",
    "Đáp số: 0,10 T."])
tf(T216, "trung-binh",
   r"Từ bảng số liệu và cách bố trí thí nghiệm trên,",
   [(r"độ tăng số chỉ của cân gần đúng tỉ lệ thuận với cường độ dòng điện qua dây.", True),
    (r"nếu đổi chiều dòng điện ở lần đo thứ 5 thì số chỉ của cân xấp xỉ $151{,}58$ g.", True),
    (r"nếu xoay nam châm để đường sức từ hợp với dây góc $30^\circ$ thì độ tăng số chỉ của cân ở mỗi lần đo tăng gấp đôi.", False),
    (r"độ tăng số chỉ của cân không phụ thuộc vào khối lượng của đoạn dây dẫn.", True)],
   [r"a) Đúng. Độ tăng lần lượt là $0{,}20$; $0{,}41$; $0{,}61$; $0{,}82$ g ứng với $I = 0{,}50$; $1{,}00$; $1{,}50$; $2{,}00$ A, tỉ số xấp xỉ $0{,}41$ g/A không đổi, phù hợp $F = BIl$.",
    r"b) Đúng. Đổi chiều dòng điện thì lực từ đổi chiều, độ lớn giữ nguyên: số chỉ $152{,}40 - 0{,}82 = 151{,}58$ g.",
    r"c) Sai. $F = BIl\sin\theta$ với $\sin 30^\circ = 0{,}5$ nên độ tăng số chỉ giảm còn một nửa.",
    r"d) Đúng. Dây được giá đỡ giữ, không đặt trên cân; số chỉ chỉ thay đổi do phản lực của lực từ, không phụ thuộc khối lượng dây."])

# ---------------- 3. Máy phát điện mini của thuỷ điện hộ gia đình ----------------
chum("th12c3-03", "Máy phát điện của thuỷ điện mini hộ gia đình",
     r"Một hộ gia đình ở vùng núi phía Bắc dùng tua bin nước nhỏ quay máy phát điện xoay chiều. Coi máy phát gồm một khung dây phẳng $200$ vòng, diện tích mỗi vòng $250$ cm$^2$, quay đều với tốc độ $50$ vòng/s quanh trục vuông góc với đường sức của một từ trường đều có cảm ứng từ $0{,}20$ T.",
     r"Chọn gốc thời gian lúc mặt phẳng khung vuông góc với đường sức từ.")
mc(T236, "de",
   r"Suất điện động xoay chiều xuất hiện trong khung dây là do",
   [r"từ thông qua khung biến thiên điều hoà theo thời gian.",
    r"nước chảy qua tua bin đẩy các electron chạy trong khung.",
    r"khung dây cọ xát với không khí nên bị nhiễm điện khi quay.",
    r"nam châm hút các electron tự do trong khung dây về một phía."],
   0,
   [r"Khi khung quay đều, góc giữa pháp tuyến của khung và đường sức từ thay đổi, từ thông $\Phi = NBS\cos(\omega t)$ biến thiên điều hoà nên trong khung xuất hiện suất điện động cảm ứng xoay chiều (hiện tượng cảm ứng điện từ).",
    r"Các phương án B, C, D không phải là hiện tượng cảm ứng điện từ.",
    "Chọn A."],
   {"B": "Nhầm vai trò của nước: nước chỉ làm quay tua bin, không trực tiếp đẩy electron.", "C": "Nhầm với hiện tượng nhiễm điện do cọ xát.", "D": "Hiểu sai: từ trường không đứng yên hút electron; cần từ thông biến thiên."})
tf(T220, "trung-binh",
   r"Xét suất điện động cảm ứng $e$ trong khung dây khi máy phát hoạt động như trên.",
   [(r"Chu kì của suất điện động trong khung bằng $0{,}02$ s.", True),
    (r"Tại thời điểm $t = 0$, suất điện động có độ lớn cực đại.", False),
    (r"Nếu tốc độ quay giảm một nửa thì suất điện động hiệu dụng giảm một nửa còn tần số giữ nguyên.", False),
    (r"Tại thời điểm $t = \dfrac{1}{200}$ s, mặt phẳng khung dây song song với đường sức từ.", True)],
   [r"a) Đúng. Khung quay $50$ vòng/s nên $f = 50$ Hz, chu kì $T = \dfrac{1}{f} = 0{,}02$ s; $\omega = 2\pi f = 100\pi$ rad/s.",
    r"b) Sai. Lúc $t = 0$ mặt khung vuông góc với đường sức nên từ thông cực đại; $e = -\Phi'$ khi đó bằng $0$.",
    r"c) Sai. $E_0 = NBS\omega$ và $f$ đều tỉ lệ với tốc độ quay, nên tần số cũng giảm một nửa.",
    r"d) Đúng. Sau $t = \dfrac{1}{200}$ s khung quay được góc $\omega t = 100\pi \cdot \dfrac{1}{200} = \dfrac{\pi}{2}$, pháp tuyến vuông góc với đường sức, tức mặt khung song song với đường sức."])
sa(T219, "trung-binh",
   r"Suất điện động hiệu dụng của máy phát bằng bao nhiêu vôn (làm tròn kết quả đến chữ số hàng đơn vị)?",
   "222",
   [r"$\omega = 2\pi \cdot 50 = 100\pi$ rad/s; $S = 250$ cm$^2 = 0{,}025$ m$^2$.",
    r"$E_0 = NBS\omega = 200 \cdot 0{,}20 \cdot 0{,}025 \cdot 100\pi = 100\pi \approx 314$ V.",
    r"$E = \dfrac{E_0}{\sqrt{2}} = \dfrac{100\pi}{\sqrt{2}} \approx 222$ V.",
    "Đáp số: 222 V."])

# ---------------- 4. Nồi cơm điện trong bếp ----------------
chum("th12c3-04", "Nồi cơm điện cắm ổ điện gia đình",
     r"Điện lưới sinh hoạt ở Việt Nam có tần số $50$ Hz. Một nồi cơm điện ghi $220$ V – $880$ W được cắm vào ổ điện $220$ V trong bếp.",
     r"Coi nồi như một điện trở thuần và hoạt động đúng công suất định mức.")
mc(T219, "de",
   r"Con số $220$ V ghi trên nồi cơm điện và trên ổ điện là",
   [r"giá trị cực đại của điện áp xoay chiều.",
    r"giá trị tức thời của điện áp lúc cắm.",
    r"giá trị trung bình của điện áp mỗi chu kì.",
    r"giá trị hiệu dụng của điện áp xoay chiều."],
   3,
   [r"Các thiết bị điện xoay chiều ghi giá trị hiệu dụng; giá trị cực đại là $220\sqrt{2} \approx 311$ V.",
    r"Giá trị trung bình của điện áp xoay chiều hình sin trong một chu kì bằng $0$; giá trị tức thời thay đổi liên tục nên không ghi được.",
    "Chọn D."],
   {"A": "Nhầm giá trị hiệu dụng với giá trị cực đại.", "B": "Giá trị tức thời thay đổi liên tục, không thể ghi cố định.", "C": "Trung bình điện áp hình sin trong một chu kì bằng 0."})
sa(T219, "trung-binh",
   r"Cường độ dòng điện cực đại qua nồi bằng bao nhiêu ampe (làm tròn kết quả đến chữ số hàng phần trăm)?",
   "5,66",
   [r"Cường độ hiệu dụng: $I = \dfrac{P}{U} = \dfrac{880}{220} = 4{,}0$ A.",
    r"Cường độ cực đại: $I_0 = I\sqrt{2} = 4\sqrt{2} \approx 5{,}66$ A.",
    "Đáp số: 5,66 A."])
tf(T220, "trung-binh",
   r"Chọn gốc thời gian sao cho điện áp tức thời giữa hai đầu nồi là $u = 220\sqrt{2}\cos(100\pi t)$ (V).",
   [(r"Cường độ dòng điện tức thời qua nồi biến thiên cùng pha với điện áp $u$.", True),
    (r"Trong mỗi giây, dòng điện qua nồi đổi chiều $50$ lần.", False),
    (r"Tại thời điểm $t = \dfrac{1}{300}$ s, điện áp tức thời giữa hai đầu nồi xấp xỉ $156$ V.", True),
    (r"Nấu liên tục trong $30$ phút, nồi tiêu thụ điện năng $0{,}44$ kWh.", True)],
   [r"a) Đúng. Nồi là điện trở thuần nên $i = \dfrac{u}{R}$ biến thiên cùng pha với $u$.",
    r"b) Sai. Mỗi chu kì dòng điện đổi chiều $2$ lần; $f = 50$ Hz nên mỗi giây đổi chiều $100$ lần.",
    r"c) Đúng. $u = 220\sqrt{2}\cos\left(100\pi \cdot \dfrac{1}{300}\right) = 220\sqrt{2}\cos\dfrac{\pi}{3} = 110\sqrt{2} \approx 156$ V.",
    r"d) Đúng. $A = Pt = 0{,}88$ kW $\cdot 0{,}5$ h $= 0{,}44$ kWh."])

# ---------------- 5. Trạm biến áp khu dân cư ----------------
chum("th12c3-05", "Trạm biến áp khu dân cư",
     r"Một trạm biến áp phân phối trong khu dân cư nhận điện áp hiệu dụng $22$ kV từ đường dây trung thế và đưa ra điện áp hiệu dụng $0{,}4$ kV để cấp cho các hộ gia đình.",
     r"Coi máy biến áp của trạm là máy biến áp một pha lí tưởng, hệ số công suất của mạch bằng $1$.")
mc(T238, "de",
   r"Nguyên tắc hoạt động của máy biến áp ở trạm dựa trên hiện tượng",
   [r"nhiễm điện do hưởng ứng giữa hai cuộn dây.",
    r"cảm ứng điện từ trong lõi và các cuộn dây.",
    r"toả nhiệt khi có dòng điện chạy qua dây dẫn.",
    r"lực từ giữa hai dòng điện trong hai cuộn dây."],
   1,
   [r"Dòng điện xoay chiều trong cuộn sơ cấp tạo từ thông biến thiên trong lõi thép; từ thông này qua cuộn thứ cấp làm xuất hiện suất điện động cảm ứng. Đó là hiện tượng cảm ứng điện từ.",
    r"Các phương án A, C, D không phải nguyên tắc hoạt động của máy biến áp; tác dụng nhiệt chỉ gây hao phí.",
    "Chọn B."],
   {"A": "Nhầm với hiện tượng nhiễm điện trong tĩnh điện học.", "C": "Toả nhiệt là hao phí, không phải nguyên tắc hoạt động.", "D": "Lực từ giữa các dòng điện không truyền năng lượng sang cuộn thứ cấp."})
sa(T238, "trung-binh",
   r"Cuộn sơ cấp của máy biến áp có $2750$ vòng. Cuộn thứ cấp có bao nhiêu vòng (làm tròn kết quả đến chữ số hàng đơn vị)?",
   "50",
   [r"Máy biến áp lí tưởng: $\dfrac{U_2}{U_1} = \dfrac{N_2}{N_1}$.",
    r"$N_2 = N_1 \dfrac{U_2}{U_1} = 2750 \cdot \dfrac{0{,}4}{22} = 50$ vòng.",
    "Đáp số: 50 vòng."])
tf(T238, "trung-binh",
   r"Vào buổi tối, các hộ trong khu dân cư tiêu thụ tổng công suất $200$ kW qua máy biến áp của trạm.",
   [(r"Công suất điện ở cuộn thứ cấp bằng công suất điện ở cuộn sơ cấp.", True),
    (r"Nếu đặt vào cuộn sơ cấp điện áp một chiều $22$ kV thì cuộn thứ cấp vẫn có điện áp $0{,}4$ kV.", False),
    (r"Cường độ dòng điện hiệu dụng trong cuộn sơ cấp xấp xỉ $9{,}1$ A.", True),
    (r"Cường độ dòng điện hiệu dụng trong cuộn thứ cấp nhỏ hơn trong cuộn sơ cấp.", False)],
   [r"a) Đúng. Máy biến áp lí tưởng không hao phí năng lượng nên $P_2 = P_1$.",
    r"b) Sai. Điện áp một chiều tạo từ thông không đổi trong lõi nên cuộn thứ cấp không có suất điện động cảm ứng.",
    r"c) Đúng. Máy lí tưởng: $P = U_1 I_1 \Rightarrow I_1 = \dfrac{200 \cdot 10^{3}}{22 \cdot 10^{3}} \approx 9{,}1$ A.",
    r"d) Sai. $I_2 = \dfrac{P}{U_2} = \dfrac{200 \cdot 10^{3}}{400} = 500$ A, lớn hơn nhiều so với $I_1$; máy hạ áp thì tăng cường độ dòng điện."])

# ---------------- 6. Máy bay bay qua từ trường Trái Đất ----------------
chum("th12c3-06", "Máy bay chở khách bay qua từ trường Trái Đất",
     r"Một máy bay chở khách có sải cánh $36$ m bay ngang ở độ cao ổn định với tốc độ $240$ m/s trên vùng trời miền Bắc. Thân và cánh máy bay làm bằng hợp kim nhôm dẫn điện.",
     r"Tại vùng đó, thành phần thẳng đứng của cảm ứng từ của Trái Đất có độ lớn $2{,}5 \cdot 10^{-5}$ T. Coi hai đầu cánh như hai đầu một thanh dẫn thẳng nằm ngang, vuông góc với vận tốc.")
mc(T235, "de",
   r"Độ lớn suất điện động cảm ứng giữa hai đầu cánh KHÔNG phụ thuộc vào",
   [r"khối lượng của máy bay khi đang bay.",
    r"tốc độ bay của máy bay so với mặt đất.",
    r"độ dài sải cánh của máy bay chở khách.",
    r"thành phần thẳng đứng của cảm ứng từ."],
   0,
   [r"Suất điện động cảm ứng giữa hai đầu thanh dẫn chuyển động: $e = Blv$, với $B$ là thành phần cảm ứng từ vuông góc với mặt phẳng chứa thanh và vận tốc (ở đây là thành phần thẳng đứng), $l$ là sải cánh, $v$ là tốc độ bay.",
    r"Khối lượng máy bay không có mặt trong biểu thức.",
    "Chọn A."],
   {"B": "Quên rằng e = Blv tỉ lệ với tốc độ.", "C": "Quên rằng e tỉ lệ với chiều dài thanh dẫn (sải cánh).", "D": "Quên rằng chỉ thành phần thẳng đứng của B gây ra suất điện động ở đây."})
sa(T235, "trung-binh",
   r"Suất điện động cảm ứng giữa hai đầu cánh bằng bao nhiêu vôn (làm tròn kết quả đến chữ số hàng phần trăm)?",
   "0,22",
   [r"$e = Blv = 2{,}5 \cdot 10^{-5} \cdot 36 \cdot 240 = 0{,}216$ V.",
    "Đáp số: 0,22 V."])
tf(T235, "kho",
   r"Xét suất điện động cảm ứng giữa hai đầu cánh máy bay trong các trường hợp khác nhau ở cùng vùng trời trên.",
   [(r"Khi máy bay đứng yên trên đường băng, giữa hai đầu cánh không có suất điện động cảm ứng do từ trường Trái Đất.", True),
    (r"Với cùng tốc độ bay, máy bay có sải cánh dài hơn $10\%$ thì suất điện động giữa hai đầu cánh lớn hơn $10\%$.", True),
    (r"Suất điện động giữa hai đầu cánh tỉ lệ nghịch với tốc độ bay.", False),
    (r"Thành phần nằm ngang của từ trường Trái Đất làm suất điện động giữa hai đầu cánh tăng thêm.", False)],
   [r"a) Đúng. Cánh đứng yên trong từ trường không đổi thì không cắt đường sức, $v = 0$ nên $e = 0$.",
    r"b) Đúng. $e = Blv$ tỉ lệ thuận với chiều dài thanh dẫn $l$ (sải cánh).",
    r"c) Sai. $e = Blv$ tỉ lệ thuận với tốc độ bay.",
    r"d) Sai. Cánh và vận tốc đều nằm ngang nên diện tích do cánh quét ra nằm ngang, song song với các đường sức nằm ngang; từ thông của thành phần nằm ngang qua diện tích đó bằng $0$, nên thành phần này không gây suất điện động giữa hai đầu cánh."])

# ---------------- 7. Sạc không dây điện thoại ----------------
chum("th12c3-07", "Đế sạc không dây cho điện thoại",
     r"Đế sạc không dây có cuộn phát tạo từ trường xoay chiều tần số $125$ kHz. Trong điện thoại đặt trên đế có cuộn thu phẳng gồm $12$ vòng dây, mỗi vòng có bán kính $2{,}0$ cm.",
     r"Coi từ trường xuyên qua cuộn thu là đều, vuông góc với mặt cuộn thu, có cảm ứng từ biến thiên điều hoà với giá trị cực đại $0{,}40$ mT. Lấy $\pi = 3{,}14$.")
mc(T217, "de",
   r"Với cùng một cảm ứng từ, từ thông qua cuộn thu lớn nhất khi",
   [r"mặt cuộn thu song song với các đường sức từ.",
    r"mặt cuộn thu hợp với đường sức từ góc $45^\circ$.",
    r"mặt cuộn thu vuông góc với các đường sức từ.",
    r"mặt cuộn thu hợp với đường sức từ góc $60^\circ$."],
   2,
   [r"Từ thông qua một vòng dây $\Phi = BS\cos\alpha$, với $\alpha$ là góc giữa pháp tuyến của mặt vòng dây và đường sức từ. $\Phi$ lớn nhất khi $\alpha = 0$, tức mặt cuộn thu vuông góc với đường sức từ.",
    r"Phương án A cho $\Phi = 0$; phương án B, D cho $\Phi$ nhỏ hơn cực đại.",
    "Chọn C."],
   {"A": "Nhầm góc giữa mặt vòng dây với góc giữa pháp tuyến và đường sức.", "B": "Nghĩ rằng góc nghiêng ở giữa cho từ thông lớn nhất.", "D": "Nhầm góc giữa mặt cuộn và đường sức với góc giữa pháp tuyến và đường sức (cos 60° = 0,5, chưa cực đại)."})
sa(T217, "trung-binh",
   r"Từ thông cực đại qua MỘT vòng dây của cuộn thu bằng bao nhiêu microvebe ($\mu$Wb) (làm tròn kết quả đến chữ số hàng phần trăm)?",
   "0,50",
   [r"Diện tích một vòng: $S = \pi r^2 = 3{,}14 \cdot (2{,}0 \cdot 10^{-2})^2 \approx 1{,}256 \cdot 10^{-3}$ m$^2$.",
    r"$\Phi_0 = B_0 S = 0{,}40 \cdot 10^{-3} \cdot 1{,}256 \cdot 10^{-3} \approx 5{,}0 \cdot 10^{-7}$ Wb $= 0{,}50$ $\mu$Wb.",
    "Đáp số: 0,50 μWb."])
sa(T218, "kho",
   r"Trong khoảng thời gian một phần tư chu kì, cảm ứng từ tăng từ $0$ đến giá trị cực đại. Độ lớn suất điện động cảm ứng trung bình trong cuộn thu (cả $12$ vòng) trong khoảng thời gian đó bằng bao nhiêu vôn (làm tròn kết quả đến chữ số hàng phần mười)?",
   "3,0",
   [r"Chu kì $T = \dfrac{1}{125 \cdot 10^{3}} = 8{,}0 \cdot 10^{-6}$ s nên $\Delta t = \dfrac{T}{4} = 2{,}0 \cdot 10^{-6}$ s.",
    r"Theo định luật Faraday: $|e_{\text{tb}}| = N\dfrac{|\Delta\Phi|}{\Delta t} = 12 \cdot \dfrac{0{,}50 \cdot 10^{-6}}{2{,}0 \cdot 10^{-6}} = 3{,}0$ V.",
    "Đáp số: 3,0 V."], noi=True)

# ---------------- 8. Lò vi sóng trong bếp ----------------
chum("th12c3-08", "Lò vi sóng và sóng wifi trong nhà",
     r"Lò vi sóng trong bếp làm nóng thức ăn bằng sóng điện từ có tần số $2450$ MHz. Bộ phát wifi trong nhà dùng sóng điện từ có tần số $5{,}0$ GHz.",
     r"Coi tốc độ truyền sóng điện từ trong không khí bằng $3{,}0 \cdot 10^{8}$ m/s.")
mc(T237, "de",
   r"Tại mỗi điểm có sóng điện từ truyền qua, vectơ cường độ điện trường $\vec{E}$ và vectơ cảm ứng từ $\vec{B}$",
   [r"vuông góc với nhau và cùng phương với phương truyền.",
    r"song song với nhau và vuông góc với phương truyền.",
    r"cùng phương với nhau và cùng phương với phương truyền.",
    r"vuông góc với nhau và vuông góc với phương truyền."],
   3,
   [r"Sóng điện từ là sóng ngang: tại mỗi điểm, $\vec{E}$, $\vec{B}$ vuông góc với nhau và cùng vuông góc với phương truyền sóng.",
    "Chọn D."],
   {"A": "Nhầm sóng điện từ là sóng dọc.", "B": "Nhớ đúng phương truyền nhưng nhầm E song song với B.", "C": "Nhầm cả hai vectơ dao động dọc phương truyền."})
sa(T237, "de",
   r"Bước sóng của vi sóng trong lò bằng bao nhiêu xentimét (làm tròn kết quả đến chữ số hàng phần mười)?",
   "12,2",
   [r"$\lambda = \dfrac{c}{f} = \dfrac{3{,}0 \cdot 10^{8}}{2450 \cdot 10^{6}} \approx 0{,}122$ m $= 12{,}2$ cm.",
    "Đáp số: 12,2 cm."])
tf(T237, "trung-binh",
   r"Xét vi sóng của lò và sóng wifi nói trên.",
   [(r"Vi sóng của lò có tần số lớn hơn tần số của ánh sáng nhìn thấy.", False),
    (r"Vi sóng và sóng wifi đều truyền được trong chân không.", True),
    (r"Sóng wifi $5{,}0$ GHz có bước sóng dài hơn bước sóng của vi sóng trong lò.", False),
    (r"Cửa lò có lưới kim loại với các lỗ đường kính khoảng $1$ mm giúp ngăn vi sóng lọt ra ngoài nhưng vẫn cho ánh sáng đi qua để nhìn thấy thức ăn.", True)],
   [r"a) Sai. Ánh sáng nhìn thấy có tần số cỡ $10^{14}$ Hz, lớn hơn rất nhiều so với $2{,}45 \cdot 10^{9}$ Hz.",
    r"b) Đúng. Sóng điện từ truyền được trong chân không với tốc độ $c$.",
    r"c) Sai. $\lambda_{\text{wifi}} = \dfrac{3{,}0 \cdot 10^{8}}{5{,}0 \cdot 10^{9}} = 0{,}060$ m $= 6{,}0$ cm, ngắn hơn bước sóng của vi sóng trong lò.",
    r"d) Đúng. Lỗ lưới nhỏ hơn rất nhiều so với bước sóng vi sóng nên lưới chắn vi sóng như một tấm kim loại; ánh sáng có bước sóng cỡ $0{,}5$ $\mu$m vẫn đi qua lỗ."])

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
<h1>Tình huống thực tế — VL12 Chương 3 Từ trường (câu chùm, {len(Q)} câu, đang ẨN)</h1>
<p>{len(GROUPS)} tình huống, mỗi tình huống 3 câu dùng chung thông tin. Nền xanh = đáp án đúng / ý Đúng; nền hồng = ý Sai.</p>
{"".join(body)}'''
open(os.path.join(out, "duyet.html"), "w").write(page)
from collections import Counter
print(len(Q), "câu ·", len(GROUPS), "tình huống ·", Counter(q["type"] for q in Q), Counter(nhan[k]["topic"] for k in nhan))
