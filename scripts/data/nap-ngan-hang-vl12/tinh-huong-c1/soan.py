# A1 (16/12/2026) — TÌNH HUỐNG THỰC TẾ dạng CÂU CHÙM cho VL12 Chương 1 Vật lí nhiệt.
# Đề + số liệu + lời giải TỰ SOẠN (bối cảnh Việt Nam), theo phong cách đề Bộ (B1–B12) và docs/QUY-TAC-LOI-GIAI.md.
# Mỗi tình huống = 1 đoạn thông tin chung (`dan`, chép vào mọi câu) + 3 câu trộn Phần I/II/III, cùng mã `nhom`.
# Sinh cau-final.json + gan-nhan.json (cho scripts/ghi-ngan-hang-vl10.mts) và duyet.html (thầy duyệt).
#   python3 scripts/data/nap-ngan-hang-vl12/tinh-huong-c1/soan.py
import json, os, html

P = lambda s: f'<p class="text-base leading-relaxed my-2">{s}</p>'
def H(*lines): return "".join(P(x) for x in lines)
def BANG(h, rows):  # bảng số liệu đo nhiều lần (hàng tiêu đề + mỗi lần đo một hàng) — lib/question-table.ts dùng cùng class
    th = "".join(f"<th>{x}</th>" for x in h)
    tr = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows)
    return f'<div class="q-table-wrap"><table class="q-table"><tbody><tr>{th}</tr>{tr}</tbody></table></div>'

T195 = "Cấu trúc chất rắn, lỏng, khí theo mô hình động học phân tử"
T196 = "Nóng chảy, đông đặc, hoá hơi, ngưng tụ"
T197 = "Thang Celsius và thang Kelvin"
T198 = "Nhiệt độ và cân bằng nhiệt"
T199 = "Nội năng và hai cách làm biến đổi nội năng"
T201 = "Tính nhiệt lượng theo nhiệt dung riêng"
T202 = "Nhiệt nóng chảy riêng và nhiệt hoá hơi riêng"
T203 = "Xử lí số liệu thí nghiệm đo nhiệt"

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

# ---------------- 1. Ấm siêu tốc ----------------
chum("th12c1-01", "Ấm siêu tốc",
     r"Một ấm siêu tốc có công suất $1800$ W, hiệu suất đun $90\%$ (phần còn lại toả ra môi trường). Ấm chứa $1{,}5$ L nước ở $24\ ^\circ\text{C}$, đặt ở nơi có áp suất khí quyển chuẩn nên nước sôi ở $100\ ^\circ\text{C}$.",
     r"Cho nhiệt dung riêng của nước $c = 4200$ J/(kg.K), khối lượng riêng của nước $1$ kg/L, nhiệt hoá hơi riêng của nước ở $100\ ^\circ\text{C}$ là $L = 2{,}26 \cdot 10^{6}$ J/kg.")
sa(T201, "de",
   r"Nhiệt lượng nước trong ấm nhận được để tăng từ $24\ ^\circ\text{C}$ đến $100\ ^\circ\text{C}$ là bao nhiêu kilojun (kJ) (làm tròn kết quả đến chữ số hàng đơn vị)?",
   "479",
   [r"Nước chỉ tăng nhiệt độ, chưa chuyển thể, nên dùng $Q = mc\Delta t$ với $m = 1{,}5$ kg.",
    r"$Q = 1{,}5 \cdot 4200 \cdot (100 - 24) = 478\,800$ J $\approx 479$ kJ.",
    "Đáp số: 479 kJ."])
sa(T201, "trung-binh",
   r"Thời gian đun nước từ $24\ ^\circ\text{C}$ đến khi bắt đầu sôi là bao nhiêu giây (làm tròn kết quả đến chữ số hàng đơn vị)?",
   "296",
   [r"Chỉ $90\%$ điện năng chuyển thành nhiệt lượng cho nước: $Q = H \cdot \mathcal{P} \cdot t$, suy ra $t = \dfrac{Q}{H\mathcal{P}}$.",
    r"$t = \dfrac{478\,800}{0{,}90 \cdot 1800} \approx 295{,}6$ s $\approx 296$ s.",
    "Đáp số: 296 s."], noi=True)
tf(T202, "trung-binh",
   r"Nước đã sôi nhưng ấm không tự ngắt, tiếp tục hoạt động thêm $2$ phút với cùng hiệu suất.",
   [(r"Trong $2$ phút đó, nhiệt độ của nước tiếp tục tăng lên trên $100\ ^\circ\text{C}$ vì ấm vẫn nhận điện năng.", False),
    (r"Nhiệt lượng nước nhận khi đang sôi chủ yếu làm tăng động năng trung bình của các phân tử nước.", False),
    (r"Trong $2$ phút đó, khối lượng nước hoá hơi xấp xỉ $86$ g.", True),
    (r"Trong cả quá trình từ lúc bật ấm đến khi nước bắt đầu sôi, nhiệt lượng ấm toả ra môi trường xấp xỉ $53$ kJ.", True)],
   [r"a) Sai. Khi sôi ở áp suất không đổi, nhiệt độ của nước giữ ở $100\ ^\circ\text{C}$; nhiệt lượng nhận được dùng để hoá hơi.",
    r"b) Sai. Nhiệt độ không đổi nên động năng trung bình của phân tử không đổi; nhiệt lượng dùng để thắng lực liên kết giữa các phân tử, làm tăng thế năng phân tử.",
    r"c) Đúng. Nhiệt lượng có ích trong $2$ phút: $Q = H\mathcal{P}t = 0{,}90 \cdot 1800 \cdot 120 = 194\,400$ J; khối lượng hoá hơi $m = \dfrac{Q}{L} = \dfrac{194\,400}{2{,}26 \cdot 10^{6}} \approx 0{,}086$ kg $= 86$ g.",
    r"d) Đúng. Thời gian đun đến sôi $t = \dfrac{1{,}5 \cdot 4200 \cdot 76}{0{,}90 \cdot 1800} \approx 295{,}6$ s; nhiệt lượng toả ra môi trường bằng $10\%$ điện năng: $0{,}10 \cdot 1800 \cdot 295{,}6 \approx 53\,200$ J $\approx 53$ kJ."])

# ---------------- 2. Khay đá trong tủ lạnh ----------------
chum("th12c1-02", "Làm đá trong tủ lạnh",
     r"Một khay chứa $0{,}40$ kg nước ở $20\ ^\circ\text{C}$ được đặt vào ngăn đá tủ lạnh. Ngăn đá lấy nhiệt lượng từ khay nước với công suất trung bình $40$ W. Bỏ qua nhiệt lượng trao đổi với vỏ khay.",
     r"Cho nhiệt dung riêng của nước $c = 4200$ J/(kg.K), nhiệt nóng chảy riêng của nước đá $\lambda = 3{,}34 \cdot 10^{5}$ J/kg.")
mc(T196, "de",
   r"Trong quá trình nước trong khay đông đặc ở $0\ ^\circ\text{C}$ thì",
   [r"nhiệt độ của nước giảm dần và nước thu nhiệt lượng.",
    r"nhiệt độ của nước giảm dần và nước toả nhiệt lượng.",
    r"nhiệt độ của nước không đổi và nước toả nhiệt lượng.",
    r"nhiệt độ của nước không đổi và nước thu nhiệt lượng."],
   2,
   [r"Chất kết tinh đông đặc ở một nhiệt độ xác định; trong suốt quá trình đông đặc nhiệt độ không đổi, chất toả ra nhiệt lượng $Q = \lambda m$.",
    r"Phương án A, B sai vì nhiệt độ chỉ giảm trước và sau khi đông đặc, không giảm trong lúc đông đặc.",
    r"Phương án D sai vì thu nhiệt ở $0\ ^\circ\text{C}$ là quá trình nóng chảy, ngược với đông đặc.",
    "Chọn C."],
   {"A": "Nhiệt độ không giảm trong lúc đông đặc, và đông đặc là toả nhiệt.", "B": "Đúng là toả nhiệt, nhưng nhiệt độ giữ nguyên trong lúc đông đặc.", "D": "Thu nhiệt ở 0 °C là nóng chảy, không phải đông đặc."})
sa(T202, "trung-binh",
   r"Nhiệt lượng ngăn đá cần lấy đi để toàn bộ nước trong khay chuyển thành nước đá ở $0\ ^\circ\text{C}$ là bao nhiêu kilojun (kJ) (làm tròn kết quả đến chữ số hàng đơn vị)?",
   "167",
   [r"Có hai giai đoạn: nước hạ nhiệt từ $20\ ^\circ\text{C}$ xuống $0\ ^\circ\text{C}$ ($Q_1 = mc\Delta t$), rồi đông đặc hoàn toàn ở $0\ ^\circ\text{C}$ ($Q_2 = \lambda m$).",
    r"$Q_1 = 0{,}40 \cdot 4200 \cdot 20 = 33\,600$ J; $Q_2 = 3{,}34 \cdot 10^{5} \cdot 0{,}40 = 133\,600$ J.",
    r"$Q = Q_1 + Q_2 = 167\,200$ J $\approx 167$ kJ.",
    "Đáp số: 167 kJ."])
sa(T202, "trung-binh",
   r"Thời gian kể từ lúc đặt khay vào đến khi toàn bộ nước chuyển thành nước đá ở $0\ ^\circ\text{C}$ là bao nhiêu phút (làm tròn kết quả đến chữ số hàng đơn vị)?",
   "70",
   [r"Ngăn đá lấy nhiệt với công suất không đổi nên $t = \dfrac{Q}{\mathcal{P}}$.",
    r"$t = \dfrac{167\,200}{40} = 4180$ s $\approx 69{,}7$ phút $\approx 70$ phút.",
    "Đáp số: 70 phút."], noi=True)

# ---------------- 3. Phanh xe máy ----------------
chum("th12c1-03", "Phanh đĩa xe máy",
     r"Một xe máy cùng người lái có tổng khối lượng $150$ kg đang chạy với tốc độ $36$ km/h thì phanh đến khi dừng hẳn. Khi phanh, má phanh ép vào đĩa phanh bằng thép có khối lượng $0{,}80$ kg. Coi $60\%$ động năng của xe chuyển thành nội năng của đĩa phanh trong thời gian phanh.",
     r"Cho nhiệt dung riêng của thép $c = 460$ J/(kg.K).")
mc(T199, "de",
   r"Khi phanh, nội năng của đĩa phanh tăng chủ yếu do",
   [r"truyền nhiệt từ động cơ sang đĩa phanh.",
    r"thực hiện công của lực ma sát lên đĩa.",
    r"truyền nhiệt từ không khí sang đĩa phanh.",
    r"bức xạ nhiệt từ mặt đường sang đĩa phanh."],
   1,
   [r"Má phanh cọ xát vào đĩa: lực ma sát thực hiện công, chuyển động năng của xe thành nội năng của đĩa (và má phanh).",
    r"Phương án A sai vì đĩa phanh gắn ở bánh xe, cách xa động cơ; nhiệt độ đĩa tăng ngay khi bóp phanh dù động cơ không đổi.",
    r"Phương án C, D sai vì không khí và mặt đường nguội hơn đĩa phanh khi phanh, nên đĩa toả nhiệt ra chúng chứ không nhận.",
    "Chọn B."],
   {"A": "Đĩa nóng lên ngay khi phanh; nguồn là công của lực ma sát, không phải động cơ.", "C": "Đĩa nóng hơn không khí nên đĩa toả nhiệt, không nhận.", "D": "Mặt đường nguội hơn đĩa phanh; nội năng tăng do công ma sát."})
sa(T201, "trung-binh",
   r"Độ tăng nhiệt độ của đĩa phanh sau lần phanh này là bao nhiêu độ C (làm tròn kết quả đến chữ số hàng phần mười)?",
   "12,2",
   [r"Phần động năng chuyển thành nội năng làm đĩa nóng lên: $0{,}60 \cdot \dfrac{1}{2}Mv^2 = mc\Delta t$, với $v = 36$ km/h $= 10$ m/s.",
    r"$W_{\text{đ}} = \dfrac{1}{2} \cdot 150 \cdot 10^2 = 7500$ J; phần chuyển cho đĩa $0{,}60 \cdot 7500 = 4500$ J.",
    r"$\Delta t = \dfrac{4500}{0{,}80 \cdot 460} \approx 12{,}2\ ^\circ\text{C}$.",
    "Đáp số: 12,2 °C."])
tf(T199, "trung-binh",
   r"Xét các nhận định về đĩa phanh trong và sau lần phanh trên.",
   [(r"Nhiệt độ đĩa phanh tăng chứng tỏ động năng trung bình của các phân tử cấu tạo nên đĩa tăng.", True),
    (r"Sau khi xe dừng, đĩa phanh nguội dần; nội năng của đĩa giảm bằng cách truyền nhiệt.", True),
    (r"Trong lúc phanh, đĩa phanh toả nhiệt ra không khí, chính quá trình này làm nội năng của đĩa tăng.", False),
    (r"Nếu xe chạy với tốc độ $72$ km/h rồi phanh dừng hẳn (các điều kiện khác như cũ) thì độ tăng nhiệt độ của đĩa gấp đôi.", False)],
   [r"a) Đúng. Nhiệt độ là số đo động năng trung bình của chuyển động hỗn loạn của phân tử.",
    r"b) Đúng. Đĩa nóng hơn không khí nên truyền nhiệt ra ngoài, không có công nào thực hiện, nội năng giảm.",
    r"c) Sai. Toả nhiệt làm nội năng của đĩa giảm; nội năng tăng là do công của lực ma sát.",
    r"d) Sai. Động năng tỉ lệ với $v^2$; tốc độ gấp đôi thì động năng, và do đó độ tăng nhiệt độ, gấp $4$ lần (khoảng $48{,}9\ ^\circ\text{C}$)."])

# ---------------- 4. Đo thân nhiệt ----------------
chum("th12c1-04", "Đo thân nhiệt",
     r"Một học sinh đo thân nhiệt bằng nhiệt kế y tế kẹp dưới nách. Theo hướng dẫn, phải giữ nhiệt kế ít nhất $5$ phút rồi mới đọc. Lần đo buổi sáng được $36{,}8\ ^\circ\text{C}$; buổi chiều em bị sốt, đo được $39{,}3\ ^\circ\text{C}$.",
     r"Lấy $T\,(\text{K}) = t\,(^\circ\text{C}) + 273$.")
mc(T198, "de",
   r"Phải giữ nhiệt kế dưới nách vài phút rồi mới đọc vì",
   [r"nhiệt kế cần thời gian để cân bằng nhiệt với cơ thể.",
    r"cơ thể cần thời gian để truyền nhiệt độ của mình sang nhiệt kế.",
    r"nhiệt độ cơ thể cần thời gian để giảm xuống bằng nhiệt độ nhiệt kế.",
    r"nhiệt kế cần thời gian để nội năng của nó bằng nội năng cơ thể."],
   0,
   [r"Nhiệt kế chỉ đúng nhiệt độ cơ thể khi hai vật đã cân bằng nhiệt, tức là không còn truyền nhiệt giữa chúng; quá trình truyền nhiệt cần thời gian.",
    r"Phương án B sai vì cái được truyền là nhiệt lượng (năng lượng), không phải nhiệt độ.",
    r"Phương án D sai vì khi cân bằng nhiệt, hai vật có cùng nhiệt độ chứ không cùng nội năng.",
    "Chọn A."],
   {"B": "Cái truyền đi là nhiệt lượng, không phải nhiệt độ.", "C": "Nhiệt kế nhỏ nên hầu như không làm thay đổi nhiệt độ cơ thể.", "D": "Cân bằng nhiệt là cùng nhiệt độ, không phải cùng nội năng."})
sa(T197, "de",
   r"Thân nhiệt đo được buổi sáng ứng với bao nhiêu kelvin (K) (làm tròn kết quả đến chữ số hàng đơn vị)?",
   "310",
   [r"Đổi từ thang Celsius sang thang Kelvin: $T = t + 273$.",
    r"$T = 36{,}8 + 273 = 309{,}8$ K $\approx 310$ K.",
    "Đáp số: 310 K."])
sa(T197, "de",
   r"Độ tăng thân nhiệt từ buổi sáng đến buổi chiều tính theo thang Kelvin là bao nhiêu kelvin (K) (làm tròn kết quả đến chữ số hàng phần mười)?",
   "2,5",
   [r"Một độ chia của thang Kelvin bằng một độ chia của thang Celsius, nên độ chênh nhiệt độ có cùng số đo: $\Delta T = \Delta t$.",
    r"$\Delta T = 39{,}3 - 36{,}8 = 2{,}5$ K.",
    "Đáp số: 2,5 K."])

# ---------------- 5. Nấu chảy nhôm tái chế ----------------
chum("th12c1-05", "Nấu nhôm tái chế",
     r"Một xưởng tái chế nấu chảy $20$ kg vỏ lon nhôm đã ép, ban đầu ở $30\ ^\circ\text{C}$, bằng lò điện công suất $15$ kW, hiệu suất $60\%$.",
     r"Cho nhiệt dung riêng của nhôm $c = 880$ J/(kg.K), nhiệt độ nóng chảy của nhôm $660\ ^\circ\text{C}$, nhiệt nóng chảy riêng của nhôm $\lambda = 3{,}97 \cdot 10^{5}$ J/kg.")
tf(T196, "trung-binh",
   r"Xét quá trình nung và nấu chảy khối nhôm trên.",
   [(r"Ở thể lỏng, các phân tử nhôm vẫn dao động quanh những vị trí cân bằng cố định như ở thể rắn.", False),
    (r"Trong suốt quá trình nóng chảy ở $660\ ^\circ\text{C}$, nhôm vẫn nhận nhiệt lượng nhưng nhiệt độ không đổi.", True),
    (r"Nhiệt nóng chảy riêng của nhôm cho biết mỗi kilôgam nhôm ở $660\ ^\circ\text{C}$ cần nhận $3{,}97 \cdot 10^{5}$ J để chuyển hoàn toàn sang thể lỏng.", True),
    (r"Nhiệt lượng làm nóng chảy hoàn toàn khối nhôm ở $660\ ^\circ\text{C}$ lớn hơn nhiệt lượng nung nóng nó từ $30\ ^\circ\text{C}$ lên $660\ ^\circ\text{C}$.", False)],
   [r"a) Sai. Ở thể lỏng, các phân tử dao động quanh vị trí cân bằng nhưng các vị trí này không cố định mà luôn dịch chuyển.",
    r"b) Đúng. Nhôm là chất rắn kết tinh, nóng chảy ở nhiệt độ xác định; nhiệt lượng nhận được dùng để phá vỡ mạng tinh thể.",
    r"c) Đúng. Theo định nghĩa $\lambda = \dfrac{Q}{m}$ tại nhiệt độ nóng chảy.",
    r"d) Sai. Nung nóng: $Q_1 = 20 \cdot 880 \cdot 630 \approx 11{,}1 \cdot 10^{6}$ J; nóng chảy: $Q_2 = 3{,}97 \cdot 10^{5} \cdot 20 = 7{,}94 \cdot 10^{6}$ J; $Q_2 \lt Q_1$."])
sa(T202, "trung-binh",
   r"Nhiệt lượng tối thiểu cần cung cấp để nấu chảy hoàn toàn khối nhôm là bao nhiêu megajun (MJ) (làm tròn kết quả đến chữ số hàng phần mười)?",
   "19,0",
   [r"Nhôm nóng lên từ $30\ ^\circ\text{C}$ đến $660\ ^\circ\text{C}$ ($Q_1 = mc\Delta t$) rồi nóng chảy hoàn toàn ($Q_2 = \lambda m$).",
    r"$Q_1 = 20 \cdot 880 \cdot (660 - 30) = 11\,088\,000$ J; $Q_2 = 3{,}97 \cdot 10^{5} \cdot 20 = 7\,940\,000$ J.",
    r"$Q = Q_1 + Q_2 = 19\,028\,000$ J $\approx 19{,}0$ MJ.",
    "Đáp số: 19,0 MJ."])
sa(T202, "trung-binh",
   r"Thời gian lò cần hoạt động để nấu chảy hoàn toàn khối nhôm là bao nhiêu phút (làm tròn kết quả đến chữ số hàng đơn vị)?",
   "35",
   [r"Chỉ $60\%$ điện năng chuyển cho nhôm: $t = \dfrac{Q}{H\mathcal{P}}$.",
    r"$t = \dfrac{19\,028\,000}{0{,}60 \cdot 15\,000} \approx 2114$ s $\approx 35{,}2$ phút $\approx 35$ phút.",
    "Đáp số: 35 phút."], noi=True)

# ---------------- 6. Thí nghiệm đo nhiệt dung riêng của nước ----------------
chum("th12c1-06", "Thí nghiệm đo nhiệt dung riêng của nước",
     r"Một nhóm học sinh đo nhiệt dung riêng của nước: cho $0{,}300$ kg nước vào bình nhiệt lượng kế có nắp, nhúng dây điện trở vào nước và nối với nguồn qua oát kế. Oát kế chỉ ổn định $24{,}0$ W. Khuấy đều và ghi nhiệt độ nước sau mỗi $60$ s, kết quả ở bảng sau.")
cur["dan"] += BANG([r"Thời gian $t$ (s)", r"Nhiệt độ ($^\circ\text{C}$)"], [(r"$0$", r"$25{,}0$"), (r"$60$", r"$26{,}1$"), (r"$120$", r"$27{,}2$"), (r"$180$", r"$28{,}3$"), (r"$240$", r"$29{,}4$")]); GROUPS[-1]["dan"] = cur["dan"]
mc(T203, "de",
   r"Trong thí nghiệm này, nhiệt lượng cung cấp cho nước được xác định nhờ số chỉ của",
   [r"nhiệt kế và cân.",
    r"nhiệt kế và đồng hồ bấm giây.",
    r"oát kế và đồng hồ bấm giây.",
    r"cân và oát kế."],
   2,
   [r"Nhiệt lượng do dây điện trở toả ra bằng điện năng tiêu thụ: $Q = \mathcal{P}t$, trong đó $\mathcal{P}$ đọc trên oát kế, $t$ đo bằng đồng hồ bấm giây.",
    r"Phương án A, B sai vì nhiệt kế và cân dùng để đo $\Delta t$ và $m$ trong vế $mc\Delta t$, tức là phần nhiệt lượng nước thu vào chứ không phải nhiệt lượng cung cấp.",
    "Chọn C."],
   {"A": "Nhiệt kế và cân đo Δt và m của nước, không đo nhiệt lượng cung cấp.", "B": "Thiếu oát kế thì không biết công suất cung cấp.", "D": "Thiếu thời gian thì không tính được Q = P·t."})
sa(T203, "trung-binh",
   r"Từ số liệu trong khoảng $0$ s đến $240$ s, nhiệt dung riêng của nước đo được là bao nhiêu J/(kg.K) (làm tròn kết quả đến chữ số hàng đơn vị)?",
   "4364",
   [r"Coi toàn bộ điện năng chuyển thành nhiệt lượng cho nước: $\mathcal{P}t = mc\Delta T$, suy ra $c = \dfrac{\mathcal{P}t}{m\Delta T}$.",
    r"$\Delta T = 29{,}4 - 25{,}0 = 4{,}4$ K.",
    r"$c = \dfrac{24{,}0 \cdot 240}{0{,}300 \cdot 4{,}4} = \dfrac{5760}{1{,}32} \approx 4364$ J/(kg.K).",
    "Đáp số: 4364 J/(kg.K)."])
tf(T203, "trung-binh",
   r"Biết giá trị nhiệt dung riêng của nước trong bảng tra là $4200$ J/(kg.K).",
   [(r"Trong khoảng thời gian đo, nhiệt độ của nước tăng đều theo thời gian.", True),
    (r"Để kết quả chính xác hơn, nên mở nắp bình trong suốt thí nghiệm để nhiệt thoát ra đều.", False),
    (r"Giá trị đo được khác giá trị bảng tra chủ yếu do một phần nhiệt lượng dây điện trở toả ra truyền cho bình và môi trường.", True),
    (r"Sai số tỉ đối của giá trị đo được so với giá trị bảng tra xấp xỉ $9\%$.", False)],
   [r"a) Đúng. Cứ mỗi $60$ s nhiệt độ tăng thêm đúng $1{,}1\ ^\circ\text{C}$.",
    r"b) Sai. Mở nắp làm hao hụt nhiệt nhiều hơn, sai số tăng; bình nhiệt lượng kế phải đậy nắp để hạn chế trao đổi nhiệt với môi trường.",
    r"c) Đúng. Khi tính ta coi toàn bộ $\mathcal{P}t$ truyền cho nước, nhưng thực tế nước chỉ nhận một phần, nên $\Delta T$ nhỏ hơn lí tưởng và $c$ tính ra lớn hơn ($4364 \gt 4200$).",
    r"d) Sai. $\delta = \dfrac{4364 - 4200}{4200} \cdot 100\% \approx 3{,}9\%$."])

# ---------------- 7. Đổ mồ hôi khi chạy bộ ----------------
chum("th12c1-07", "Đổ mồ hôi khi chạy bộ",
     r"Một người có khối lượng $60$ kg chạy bộ buổi trưa và có $0{,}50$ kg mồ hôi bay hơi khỏi da.",
     r"Cho nhiệt hoá hơi riêng của mồ hôi ở nhiệt độ cơ thể $L = 2{,}4 \cdot 10^{6}$ J/kg, nhiệt dung riêng trung bình của cơ thể người $c = 3500$ J/(kg.K).")
mc(T196, "de",
   r"Mồ hôi bay hơi giúp làm mát cơ thể vì",
   [r"mồ hôi có nhiệt dung riêng nhỏ nên nhanh nóng lên.",
    r"quá trình hoá hơi toả nhiệt lượng ra môi trường.",
    r"mồ hôi bay hơi làm tăng nội năng của lớp da.",
    r"quá trình hoá hơi thu nhiệt lượng từ cơ thể."],
   3,
   [r"Muốn chuyển từ thể lỏng sang thể khí, chất lỏng phải nhận nhiệt lượng $Q = Lm$; mồ hôi lấy nhiệt lượng này từ da nên cơ thể mát đi.",
    r"Phương án B sai vì toả nhiệt là quá trình ngưng tụ, ngược với hoá hơi.",
    r"Phương án C sai vì da mất nhiệt lượng nên nội năng của da giảm.",
    "Chọn D."],
   {"A": "Làm mát nhờ hoá hơi thu nhiệt, không nhờ nhiệt dung riêng.", "B": "Toả nhiệt là ngưng tụ; hoá hơi thì thu nhiệt.", "C": "Da mất nhiệt nên nội năng da giảm."})
sa(T202, "de",
   r"Nhiệt lượng cơ thể thải ra nhờ lượng mồ hôi trên bay hơi là bao nhiêu megajun (MJ) (làm tròn kết quả đến chữ số hàng phần mười)?",
   "1,2",
   [r"Nhiệt lượng thu vào khi hoá hơi: $Q = Lm$.",
    r"$Q = 2{,}4 \cdot 10^{6} \cdot 0{,}50 = 1{,}2 \cdot 10^{6}$ J $= 1{,}2$ MJ.",
    "Đáp số: 1,2 MJ."])
sa(T201, "trung-binh",
   r"Nếu không được thải ra ngoài mà giữ lại trong cơ thể, nhiệt lượng đó làm nhiệt độ cơ thể tăng thêm bao nhiêu độ C (làm tròn kết quả đến chữ số hàng phần mười)?",
   "5,7",
   [r"Nhiệt lượng làm cơ thể nóng lên: $Q = Mc\Delta t$, suy ra $\Delta t = \dfrac{Q}{Mc}$.",
    r"$\Delta t = \dfrac{1{,}2 \cdot 10^{6}}{60 \cdot 3500} \approx 5{,}7\ ^\circ\text{C}$.",
    "Đáp số: 5,7 °C."], noi=True)

# ---------------- 8. Bình nóng lạnh và pha nước tắm ----------------
chum("th12c1-08", "Bình nóng lạnh, pha nước tắm",
     r"Một bình nóng lạnh có dung tích $30$ L, công suất $2500$ W, hiệu suất $90\%$, đun nước từ $25\ ^\circ\text{C}$ lên $70\ ^\circ\text{C}$. Khi tắm, nước nóng $70\ ^\circ\text{C}$ được pha với nước lạnh $25\ ^\circ\text{C}$ để được nước $40\ ^\circ\text{C}$.",
     r"Cho nhiệt dung riêng của nước $c = 4200$ J/(kg.K), khối lượng riêng của nước $1$ kg/L. Bỏ qua nhiệt lượng trao đổi với đường ống và môi trường khi pha.")
sa(T201, "trung-binh",
   r"Thời gian để bình đun đầy $30$ L nước từ $25\ ^\circ\text{C}$ lên $70\ ^\circ\text{C}$ là bao nhiêu phút (làm tròn kết quả đến chữ số hàng đơn vị)?",
   "42",
   [r"Nhiệt lượng nước cần nhận $Q = mc\Delta t$; chỉ $90\%$ điện năng chuyển cho nước nên $t = \dfrac{Q}{H\mathcal{P}}$.",
    r"$Q = 30 \cdot 4200 \cdot (70 - 25) = 5\,670\,000$ J.",
    r"$t = \dfrac{5\,670\,000}{0{,}90 \cdot 2500} = 2520$ s $= 42$ phút.",
    "Đáp số: 42 phút."])
sa(T198, "trung-binh",
   r"Để có $60$ kg nước tắm ở $40\ ^\circ\text{C}$, cần lấy bao nhiêu kilôgam nước nóng $70\ ^\circ\text{C}$ từ bình (làm tròn kết quả đến chữ số hàng đơn vị)?",
   "20",
   [r"Khi cân bằng nhiệt: nhiệt lượng nước nóng toả ra bằng nhiệt lượng nước lạnh thu vào, $m_n c (70 - 40) = m_l c (40 - 25)$.",
    r"$30m_n = 15m_l \Rightarrow m_l = 2m_n$; với $m_n + m_l = 60$ kg thì $m_n = 20$ kg.",
    "Đáp số: 20 kg."])
tf(T198, "trung-binh",
   r"Xét quá trình pha nước nóng với nước lạnh trong tình huống trên.",
   [(r"Nhiệt lượng truyền từ nước nóng sang nước lạnh cho đến khi hai phần nước có cùng nhiệt độ.", True),
    (r"Khi pha để được nước $40\ ^\circ\text{C}$, độ giảm nhiệt độ của nước nóng bằng độ tăng nhiệt độ của nước lạnh.", False),
    (r"Nếu pha hai lượng nước nóng $70\ ^\circ\text{C}$ và nước lạnh $25\ ^\circ\text{C}$ có khối lượng bằng nhau thì được nước $50\ ^\circ\text{C}$.", False),
    (r"Tỉ số giữa nhiệt độ tuyệt đối của nước nóng và của nước lạnh xấp xỉ $1{,}15$.", True)],
   [r"a) Đúng. Nhiệt lượng tự truyền từ vật nóng hơn sang vật lạnh hơn và dừng khi cân bằng nhiệt.",
    r"b) Sai. Nước nóng giảm $70 - 40 = 30$ K, nước lạnh tăng $40 - 25 = 15$ K; hai độ biến thiên khác nhau vì khối lượng nước lạnh gấp đôi nước nóng ($Q_{\text{toả}} = Q_{\text{thu}}$ chứ không phải $\Delta t$ bằng nhau).",
    r"c) Sai. Khối lượng bằng nhau thì $t = \dfrac{70 + 25}{2} = 47{,}5\ ^\circ\text{C}$.",
    r"d) Đúng. $\dfrac{T_n}{T_l} = \dfrac{70 + 273}{25 + 273} = \dfrac{343}{298} \approx 1{,}15$ (lấy tỉ số theo độ C $\dfrac{70}{25} = 2{,}8$ là sai, vì thang Celsius không bắt đầu từ độ không tuyệt đối)."])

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
page = f'''<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Duyệt tình huống thực tế VL12 Ch.1</title>
<link rel=stylesheet href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js" onload="renderMathInElement(document.body,{{delimiters:[{{left:'$',right:'$',display:false}}]}})"></script>
<style>body{{font:17px/1.6 system-ui;max-width:720px;margin:auto;padding:16px;background:#fff;color:#111}}section{{border-bottom:2px solid #ccc;padding:8px 0 16px}}h2{{font-size:19px}}h3{{font-size:13px;color:#666;margin:16px 0 4px}}.dan{{background:#f3f6fb;border-left:4px solid #1a56db;padding:8px 12px;border-radius:6px}}.ok{{background:#dff3df}}.sai{{background:#fbe9e9}}p{{margin:6px 0}}</style>
<h1>Tình huống thực tế — VL12 Chương 1 Vật lí nhiệt (câu chùm, {len(Q)} câu, đang ẨN)</h1>
<p>{len(GROUPS)} tình huống, mỗi tình huống 3 câu dùng chung thông tin. Nền xanh = đáp án đúng / ý Đúng; nền hồng = ý Sai.</p>
{"".join(body)}'''
open(os.path.join(out, "duyet.html"), "w").write(page)
from collections import Counter
print(len(Q), "câu ·", len(GROUPS), "tình huống ·", Counter(q["type"] for q in Q), Counter(nhan[k]["topic"] for k in nhan))
