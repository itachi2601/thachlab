# A1 (16/12/2026) — TÌNH HUỐNG THỰC TẾ dạng CÂU CHÙM cho VL12 Chương 2 Khí lí tưởng.
# Đề + số liệu + lời giải TỰ SOẠN (bối cảnh Việt Nam), theo phong cách đề Bộ (B1–B12) và docs/QUY-TAC-LOI-GIAI.md.
# Khung (hàm trợ giúp + xuất file) chép từ tinh-huong-c1/soan.py.
#   python3 scripts/data/nap-ngan-hang-vl12/tinh-huong-c2/soan.py
import json, os, html

P = lambda s: f'<p class="text-base leading-relaxed my-2">{s}</p>'
def H(*lines): return "".join(P(x) for x in lines)
def BANG(h, rows):  # bảng số liệu đo nhiều lần (hàng tiêu đề + mỗi lần đo một hàng) — lib/question-table.ts dùng cùng class
    th = "".join(f"<th>{x}</th>" for x in h)
    tr = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows)
    return f'<div class="q-table-wrap"><table class="q-table"><tbody><tr>{th}</tr>{tr}</tbody></table></div>'

T204 = "Nội dung thuyết động học phân tử"
T205 = "Mol, số Avogadro và lượng chất khí"
T206 = "Quá trình đẳng nhiệt và định luật Boyle"
T207 = "Quá trình đẳng áp và định luật Charles"
T208 = "Đọc đồ thị các đẳng quá trình"
T209 = "Vận dụng phương trình trạng thái"
T210 = "Phương trình Clapeyron – Mendeleev"
T211 = "Liên hệ áp suất với động năng phân tử"
T212 = "Động năng trung bình phân tử và nhiệt độ"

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

C = r"\ ^\circ\text{C}"

# ---------------- 1. Bơm lốp xe đạp ----------------
chum("th12c2-01", "Bơm lốp xe đạp",
     rf"Một lốp xe đạp có thể tích khí bên trong $2{{,}}0$ L, coi như không đổi. Ban đầu khí trong lốp có áp suất $1{{,}}0 \cdot 10^{{5}}$ Pa. Mỗi lần bơm, bơm tay đẩy $0{{,}}10$ L không khí ở áp suất $1{{,}}0 \cdot 10^{{5}}$ Pa vào lốp.",
     rf"Bơm chậm nên coi nhiệt độ khí luôn bằng nhiệt độ môi trường $27{C}$. Lấy $T\,(\text{{K}}) = t\,(^\circ\text{{C}}) + 273$.")
mc(T204, "de",
   r"Áp suất khí trong lốp tăng dần sau mỗi lần bơm (nhiệt độ không đổi) vì",
   [r"động năng trung bình của mỗi phân tử khí tăng lên.",
    r"kích thước của mỗi phân tử khí trong lốp tăng lên.",
    r"khoảng cách trung bình giữa các phân tử khí tăng.",
    r"số va chạm phân tử lên thành lốp mỗi giây tăng."],
   3,
   [r"Áp suất chất khí do các phân tử khí va chạm vào thành bình. Nhiệt độ không đổi nên động năng trung bình của phân tử không đổi; số phân tử trong cùng thể tích tăng nên số va chạm lên thành lốp trong mỗi giây tăng, áp suất tăng.",
    r"Phương án A sai vì nhiệt độ không đổi thì động năng trung bình của phân tử không đổi.",
    r"Phương án B sai vì kích thước phân tử không phụ thuộc vào việc bơm; phương án C sai vì số phân tử tăng trong cùng thể tích nên khoảng cách trung bình giảm.",
    "Chọn D."],
   {"A": "Nhiệt độ không đổi nên động năng trung bình phân tử không đổi.", "B": "Kích thước phân tử không đổi khi bơm.", "C": "Mật độ phân tử tăng nên khoảng cách trung bình giảm, không tăng."})
sa(T206, "trung-binh",
   r"Cần bơm bao nhiêu lần để áp suất khí trong lốp đạt $3{,}0 \cdot 10^{5}$ Pa (làm tròn kết quả đến chữ số hàng đơn vị)?",
   "40",
   [r"Xét toàn bộ lượng khí cuối cùng trong lốp: lúc đầu gồm khí sẵn trong lốp ($2{,}0$ L) và khí của $n$ lần bơm ($0{,}10n$ L), cùng ở áp suất $p_0 = 1{,}0 \cdot 10^{5}$ Pa. Nhiệt độ không đổi nên áp dụng định luật Boyle: $p_0 (V + n\Delta V) = pV$.",
    r"$1{,}0 \cdot 10^{5} \cdot (2{,}0 + 0{,}10n) = 3{,}0 \cdot 10^{5} \cdot 2{,}0 \Rightarrow 2{,}0 + 0{,}10n = 6{,}0 \Rightarrow n = 40$.",
    "Đáp số: 40 lần."])
tf(T209, "trung-binh",
   rf"Bơm xong, khí trong lốp có áp suất $3{{,}}0 \cdot 10^{{5}}$ Pa ở $27{C}$. Xe được dựng ngoài nắng, khí trong lốp nóng lên đến $42{C}$; coi thể tích lốp không đổi.",
   [(r"Khi khí trong lốp nóng lên, khối lượng riêng của khí trong lốp tăng.", False),
    (rf"Áp suất khí trong lốp tăng gấp $\dfrac{{42}}{{27}} \approx 1{{,}}56$ lần.", False),
    (rf"Ở $42{C}$, áp suất khí trong lốp xấp xỉ $3{{,}}15 \cdot 10^{{5}}$ Pa.", True),
    (rf"Nếu lốp chỉ chịu được áp suất tối đa $3{{,}}3 \cdot 10^{{5}}$ Pa thì nhiệt độ khí trong lốp không được vượt quá $57{C}$.", True)],
   [r"a) Sai. Khối lượng khí và thể tích lốp không đổi nên khối lượng riêng $\rho = \dfrac{m}{V}$ không đổi.",
    r"b) Sai. Với thể tích không đổi, áp suất tỉ lệ với nhiệt độ tuyệt đối: $\dfrac{p_2}{p_1} = \dfrac{T_2}{T_1} = \dfrac{315}{300} = 1{,}05$; không được lấy tỉ số theo độ C.",
    r"c) Đúng. $p_2 = p_1 \dfrac{T_2}{T_1} = 3{,}0 \cdot 10^{5} \cdot \dfrac{315}{300} = 3{,}15 \cdot 10^{5}$ Pa.",
    rf"d) Đúng. $T_{{\max}} = T_1 \dfrac{{p_{{\max}}}}{{p_1}} = 300 \cdot \dfrac{{3{{,}}3}}{{3{{,}}0}} = 330$ K, tức $57{C}$."])

# ---------------- 2. Bình oxy y tế ----------------
chum("th12c2-02", "Bình oxy y tế",
     rf"Một bình oxy y tế bằng thép có dung tích $10$ L, chứa khí oxy ở áp suất $1{{,}}5 \cdot 10^{{7}}$ Pa và nhiệt độ $27{C}$. Bệnh nhân thở oxy qua van giảm áp với lưu lượng $2{{,}}0$ L/phút, thể tích này đo ở áp suất $1{{,}}0 \cdot 10^{{5}}$ Pa và nhiệt độ $27{C}$.",
     r"Coi oxy là khí lí tưởng, nhiệt độ không đổi. Cho $R = 8{,}31$ J/(mol.K), $N_A = 6{,}02 \cdot 10^{23}$ mol$^{-1}$, khối lượng mol của oxy $32$ g/mol.")
sa(T210, "trung-binh",
   r"Khối lượng oxy trong bình lúc đầu là bao nhiêu kilôgam (kg) (làm tròn kết quả đến chữ số hàng phần trăm)?",
   "1,93",
   [r"Dùng phương trình Clapeyron – Mendeleev: $pV = nRT \Rightarrow n = \dfrac{pV}{RT}$, với $V = 10$ L $= 0{,}010$ m$^3$, $T = 300$ K.",
    r"$n = \dfrac{1{,}5 \cdot 10^{7} \cdot 0{,}010}{8{,}31 \cdot 300} \approx 60{,}2$ mol.",
    r"$m = nM \approx 60{,}2 \cdot 32 \approx 1925$ g $\approx 1{,}93$ kg.",
    "Đáp số: 1,93 kg."])
sa(T206, "trung-binh",
   r"Bình phải được thay khi áp suất khí trong bình còn $1{,}0 \cdot 10^{6}$ Pa. Thời gian bệnh nhân thở được bằng bình này là bao nhiêu giờ (làm tròn kết quả đến chữ số hàng phần mười)?",
   "11,7",
   [r"Nhiệt độ không đổi. Lượng khí đã thoát ra, nếu đưa về áp suất $p_0 = 1{,}0 \cdot 10^{5}$ Pa, có thể tích $V_0$ thoả mãn định luật Boyle: $(p_1 - p_2)V = p_0 V_0$.",
    r"$V_0 = \dfrac{(1{,}5 \cdot 10^{7} - 1{,}0 \cdot 10^{6}) \cdot 10}{1{,}0 \cdot 10^{5}} = 1400$ L.",
    r"$t = \dfrac{1400}{2{,}0} = 700$ phút $\approx 11{,}7$ giờ.",
    "Đáp số: 11,7 giờ."])
mc(T205, "trung-binh",
   r"Số phân tử oxy bệnh nhân nhận được trong mỗi phút xấp xỉ bằng",
   [r"$5{,}3 \cdot 10^{22}$.",
    r"$4{,}8 \cdot 10^{25}$.",
    r"$4{,}8 \cdot 10^{22}$.",
    r"$5{,}4 \cdot 10^{23}$."],
   2,
   [r"Mỗi phút bệnh nhân nhận $2{,}0$ L $= 2{,}0 \cdot 10^{-3}$ m$^3$ oxy ở $1{,}0 \cdot 10^{5}$ Pa, $300$ K: $n = \dfrac{pV}{RT} = \dfrac{1{,}0 \cdot 10^{5} \cdot 2{,}0 \cdot 10^{-3}}{8{,}31 \cdot 300} \approx 0{,}080$ mol.",
    r"$N = nN_A \approx 0{,}080 \cdot 6{,}02 \cdot 10^{23} \approx 4{,}8 \cdot 10^{22}$.",
    r"Phương án A dùng $T = 273$ K thay vì $300$ K; phương án B để nguyên $V = 2{,}0$ m$^3$ (không đổi lít ra mét khối); phương án D lấy $T = 27$ K (quên cộng $273$).",
    "Chọn C."],
   {"A": "Dùng T = 273 K (điều kiện chuẩn) thay vì 300 K.", "B": "Không đổi 2,0 L ra 2,0·10⁻³ m³.", "D": "Lấy T = 27 K, quên đổi sang kelvin."})

# ---------------- 3. Bọt khí của thợ lặn ----------------
chum("th12c2-03", "Bọt khí của thợ lặn",
     r"Một thợ lặn ở độ sâu $20$ m dưới mặt biển thở ra một bọt khí có thể tích $2{,}0$ cm$^3$. Bọt khí nổi dần lên mặt nước. Áp suất khí trong bọt bằng áp suất của nước tại chỗ bọt khí.",
     r"Cho áp suất khí quyển $p_0 = 1{,}01 \cdot 10^{5}$ Pa, khối lượng riêng của nước biển $1030$ kg/m$^3$, $g = 9{,}8$ m/s$^2$. Coi nhiệt độ nước không đổi và lượng khí trong bọt không đổi.")
mc(T206, "de",
   r"Khi bọt khí nổi lên, thể tích của bọt tăng chủ yếu vì",
   [r"áp suất của nước quanh bọt khí giảm dần.",
    r"nhiệt độ của khí trong bọt tăng dần lên.",
    r"số phân tử khí trong bọt tăng dần lên.",
    r"lực đẩy Archimedes kéo giãn bọt khí ra."],
   0,
   [r"Càng lên cao, cột nước phía trên càng ngắn nên áp suất nước giảm. Lượng khí và nhiệt độ không đổi, theo định luật Boyle $pV = $ hằng số, áp suất giảm thì thể tích tăng.",
    r"Phương án B, C sai vì đề cho nhiệt độ và lượng khí trong bọt không đổi.",
    r"Phương án D sai vì lực đẩy Archimedes làm bọt nổi lên, không làm bọt giãn ra.",
    "Chọn A."],
   {"B": "Đề cho nhiệt độ nước không đổi.", "C": "Lượng khí trong bọt không đổi.", "D": "Lực đẩy Archimedes làm bọt nổi, không làm bọt to ra."})
sa(T206, "trung-binh",
   r"Thể tích của bọt khí khi lên tới sát mặt nước là bao nhiêu cm$^3$ (làm tròn kết quả đến chữ số hàng phần mười)?",
   "6,0",
   [r"Áp suất ở độ sâu $h$: $p_1 = p_0 + \rho g h = 1{,}01 \cdot 10^{5} + 1030 \cdot 9{,}8 \cdot 20 \approx 3{,}03 \cdot 10^{5}$ Pa.",
    r"Sát mặt nước $p_2 = p_0$. Theo định luật Boyle: $V_2 = V_1 \dfrac{p_1}{p_2} = 2{,}0 \cdot \dfrac{3{,}03 \cdot 10^{5}}{1{,}01 \cdot 10^{5}} \approx 6{,}0$ cm$^3$.",
    "Đáp số: 6,0 cm³."])
tf(T206, "trung-binh",
   r"Xét các nhận định về khí trong bọt và trong phổi thợ lặn.",
   [(r"Nếu thợ lặn nín thở trong khi trồi lên nhanh, thể tích khí trong phổi có xu hướng giảm.", False),
    (r"Trong khi bọt khí nổi lên, mật độ phân tử khí trong bọt tăng dần.", False),
    (r"Khi bọt khí ở độ sâu $10$ m, thể tích của bọt xấp xỉ $4{,}0$ cm$^3$.", False),
    (r"Đồ thị biểu diễn áp suất theo thể tích của khí trong bọt khi nổi lên là một phần đường hypebol.", True)],
   [r"a) Sai. Áp suất nước giảm khi trồi lên nên khí trong phổi giãn ra; vì vậy thợ lặn phải thở ra đều khi trồi lên, không được nín thở.",
    r"b) Sai. Số phân tử trong bọt không đổi mà thể tích bọt tăng nên mật độ phân tử giảm dần.",
    r"c) Sai. Ở $10$ m: $p = 1{,}01 \cdot 10^{5} + 1030 \cdot 9{,}8 \cdot 10 \approx 2{,}02 \cdot 10^{5}$ Pa; $V = 2{,}0 \cdot \dfrac{3{,}03 \cdot 10^{5}}{2{,}02 \cdot 10^{5}} \approx 3{,}0$ cm$^3$.",
    r"d) Đúng. Lượng khí và nhiệt độ không đổi nên $pV$ là hằng số (định luật Boyle), $p = \dfrac{\text{hằng số}}{V}$: đường đẳng nhiệt trong hệ toạ độ $(V, p)$ là đường hypebol."])

# ---------------- 4. Khinh khí cầu ----------------
chum("th12c2-04", "Khinh khí cầu du lịch",
     rf"Một khinh khí cầu du lịch có vỏ chứa $2200$ m$^3$ không khí. Đáy vỏ để hở nên không khí bên trong luôn có áp suất bằng áp suất khí quyển. Không khí bên ngoài ở $27{C}$ có khối lượng riêng $1{{,}}16$ kg/m$^3$.",
     rf"Đầu đốt nung không khí bên trong vỏ lên $97{C}$. Coi áp suất khí quyển không đổi trong vùng khí cầu bay.")
mc(T207, "de",
   r"Khi đầu đốt nung nóng, khối lượng riêng của không khí trong vỏ khí cầu giảm vì",
   [r"một phần không khí trong vỏ bị đốt cháy hết.",
    r"khí nở ra, một phần thoát qua miệng ở đáy.",
    r"mỗi phân tử khí trở nên nhẹ hơn khi nóng.",
    r"áp suất khí bên trong vỏ khí cầu tăng lên."],
   1,
   [r"Áp suất không đổi, theo định luật Charles thể tích của một lượng khí tỉ lệ với nhiệt độ tuyệt đối; khí nóng lên thì nở ra, vỏ có thể tích cố định nên phần dư thoát qua miệng đáy. Khối lượng khí trong vỏ giảm, khối lượng riêng giảm.",
    r"Phương án A sai vì ngọn lửa ở đầu đốt đốt nhiên liệu khí, không đốt hết không khí trong vỏ; phương án C sai vì khối lượng phân tử không đổi theo nhiệt độ.",
    r"Phương án D sai vì đáy hở nên áp suất bên trong luôn bằng áp suất khí quyển.",
    "Chọn B."],
   {"A": "Không khí trong vỏ không bị đốt; đầu đốt đốt nhiên liệu.", "C": "Khối lượng mỗi phân tử không đổi theo nhiệt độ.", "D": "Đáy hở nên áp suất trong vỏ bằng áp suất khí quyển."})
sa(T207, "trung-binh",
   rf"Khối lượng riêng của không khí trong vỏ khí cầu ở $97{C}$ là bao nhiêu kg/m$^3$ (làm tròn kết quả đến chữ số hàng phần trăm)?",
   "0,94",
   [r"Cùng áp suất, $\rho = \dfrac{pM}{RT}$ nên khối lượng riêng tỉ lệ nghịch với nhiệt độ tuyệt đối: $\dfrac{\rho_2}{\rho_1} = \dfrac{T_1}{T_2}$.",
    r"$\rho_2 = 1{,}16 \cdot \dfrac{300}{370} \approx 0{,}94$ kg/m$^3$.",
    "Đáp số: 0,94 kg/m³."])
sa(T210, "kho",
   r"Tổng khối lượng tối đa của vỏ, giỏ, đầu đốt và hành khách mà khí cầu nâng được khi không khí bên trong ở $97\ ^\circ\text{C}$ là bao nhiêu kilôgam (kg) (làm tròn kết quả đến chữ số hàng chục)?",
   "480",
   [r"Lực đẩy Archimedes bằng trọng lượng không khí bên ngoài bị chiếm chỗ: $F_A = \rho_1 V g$; không khí nóng bên trong có trọng lượng $\rho_2 V g$.",
    r"Khí cầu nâng được khi $mg \le \rho_1 V g - \rho_2 V g \Rightarrow m_{\max} = (\rho_1 - \rho_2)V$.",
    r"$m_{\max} = (1{,}16 - 0{,}94) \cdot 2200 \approx 480$ kg.",
    "Đáp số: 480 kg."], noi=True)

# ---------------- 5. Không khí trong phòng học ----------------
chum("th12c2-05", "Không khí trong phòng học",
     rf"Một phòng học có kích thước $8{{,}}0$ m $\times$ $6{{,}}0$ m $\times$ $3{{,}}5$ m. Buổi sáng không khí trong phòng ở $27{C}$; đến trưa nhiệt độ tăng lên $33{C}$. Áp suất không khí luôn là $1{{,}}0 \cdot 10^{{5}}$ Pa; phòng không kín nên không khí có thể thoát ra qua khe cửa.",
     r"Cho $R = 8{,}31$ J/(mol.K), hằng số Boltzmann $k = 1{,}38 \cdot 10^{-23}$ J/K, khối lượng mol của không khí $29$ g/mol.")
sa(T210, "de",
   rf"Khối lượng không khí trong phòng lúc $27{C}$ là bao nhiêu kilôgam (kg) (làm tròn kết quả đến chữ số hàng đơn vị)?",
   "195",
   [r"Thể tích phòng $V = 8{,}0 \cdot 6{,}0 \cdot 3{,}5 = 168$ m$^3$. Từ $pV = \dfrac{m}{M}RT$ suy ra $m = \dfrac{pVM}{RT}$.",
    r"$m = \dfrac{1{,}0 \cdot 10^{5} \cdot 168 \cdot 0{,}029}{8{,}31 \cdot 300} \approx 195$ kg.",
    "Đáp số: 195 kg."])
sa(T207, "trung-binh",
   rf"Khối lượng không khí đã thoát ra khỏi phòng khi nhiệt độ tăng từ $27{C}$ lên $33{C}$ là bao nhiêu kilôgam (kg) (làm tròn kết quả đến chữ số hàng phần mười)?",
   "3,8",
   [r"Cùng áp suất và thể tích phòng, khối lượng khí trong phòng tỉ lệ nghịch với nhiệt độ tuyệt đối: $m_2 = m_1 \dfrac{T_1}{T_2}$.",
    r"$m_2 = 195{,}4 \cdot \dfrac{300}{306} \approx 191{,}6$ kg.",
    r"$\Delta m = m_1 - m_2 \approx 195{,}4 - 191{,}6 = 3{,}8$ kg.",
    "Đáp số: 3,8 kg."], noi=True)
tf(T212, "trung-binh",
   r"Xét chuyển động của các phân tử không khí trong phòng.",
   [(rf"Khi nhiệt độ tăng từ $27{C}$ lên $33{C}$, động năng tịnh tiến trung bình của phân tử khí tăng khoảng $22\%$.", False),
    (rf"Lúc $33{C}$, số phân tử khí trong phòng ít hơn lúc $27{C}$ dù áp suất như nhau.", True),
    (r"Khi nhiệt độ tăng, mọi phân tử khí trong phòng đều chuyển động nhanh hơn trước.", False),
    (rf"Lúc $27{C}$, mật độ phân tử khí trong phòng xấp xỉ $2{{,}}4 \cdot 10^{{25}}$ phân tử/m$^3$.", True)],
   [r"a) Sai. $W_{\text{đ}} = \dfrac{3}{2}kT$ tỉ lệ với nhiệt độ tuyệt đối: $\dfrac{306}{300} = 1{,}02$, tức chỉ tăng $2\%$ (lấy $\dfrac{33}{27}$ theo độ C là sai).",
    r"b) Đúng. $p = n_0 kT$; áp suất không đổi, nhiệt độ tăng thì mật độ phân tử giảm, thể tích phòng không đổi nên số phân tử ít hơn.",
    r"c) Sai. Nhiệt độ tăng thì động năng trung bình của phân tử tăng; các phân tử chuyển động hỗn loạn với tốc độ rất khác nhau và luôn thay đổi do va chạm, nên vẫn có phân tử chuyển động chậm hơn trước.",
    r"d) Đúng. $n_0 = \dfrac{p}{kT} = \dfrac{1{,}0 \cdot 10^{5}}{1{,}38 \cdot 10^{-23} \cdot 300} \approx 2{,}4 \cdot 10^{25}$ phân tử/m$^3$."])

# ---------------- 6. Thí nghiệm kiểm chứng định luật Boyle ----------------
chum("th12c2-06", "Thí nghiệm kiểm chứng định luật Boyle",
     r"Một nhóm học sinh nhốt một lượng không khí trong xi lanh kín có pít-tông, đầu xi lanh nối với áp kế. Học sinh đẩy pít-tông thật chậm và ghi lại thể tích $V$, áp suất $p$ của khí ở bảng sau.")
cur["dan"] += BANG([r"Lần đo", r"$V$ (cm$^3$)", r"$p$ ($10^{5}$ Pa)"], [(r"$1$", r"$20$", r"$1{,}01$"), (r"$2$", r"$16$", r"$1{,}24$"), (r"$3$", r"$12$", r"$1{,}66$"), (r"$4$", r"$10$", r"$2{,}01$"), (r"$5$", r"$8$", r"$2{,}48$")]); GROUPS[-1]["dan"] = cur["dan"]
mc(T206, "de",
   r"Học sinh phải đẩy pít-tông thật chậm để",
   [r"giữ cho khối lượng khí trong xi lanh không đổi.",
    r"giữ cho nhiệt độ khí trong xi lanh không đổi.",
    r"giữ cho áp suất khí trong xi lanh không đổi.",
    r"giữ cho thể tích khí trong xi lanh không đổi."],
   1,
   [r"Định luật Boyle chỉ đúng khi nhiệt độ không đổi. Nén nhanh làm khí nóng lên; nén chậm để khí kịp trao đổi nhiệt với môi trường, nhiệt độ khí không đổi.",
    r"Phương án A sai vì khối lượng khí được giữ không đổi nhờ xi lanh kín, không nhờ đẩy chậm.",
    r"Phương án C, D sai vì áp suất và thể tích chính là hai đại lượng thay đổi cần đo.",
    "Chọn B."],
   {"A": "Khối lượng khí không đổi là nhờ xi lanh kín.", "C": "Áp suất là đại lượng thay đổi cần đo.", "D": "Thể tích là đại lượng thay đổi cần đo."})
tf(T208, "trung-binh",
   r"Xét kết quả và đồ thị vẽ từ bảng số liệu trên.",
   [(r"Tích $pV$ ở các lần đo xấp xỉ bằng nhau, phù hợp với định luật Boyle.", True),
    (r"Đồ thị biểu diễn $p$ theo $V$ là một đoạn thẳng có đường kéo dài đi qua gốc toạ độ.", False),
    (r"Đồ thị biểu diễn $p$ theo $\dfrac{1}{V}$ là một đoạn thẳng có đường kéo dài đi qua gốc toạ độ.", True),
    (r"Nếu làm lại với cùng lượng khí ở nhiệt độ cao hơn thì đường đẳng nhiệt mới trên hệ toạ độ $(V, p)$ nằm phía dưới đường cũ.", False)],
   [r"a) Đúng. $pV$ lần lượt là $20{,}2$; $19{,}8$; $19{,}9$; $20{,}1$; $19{,}8$ ($10^{5}$ Pa.cm$^3$), chênh nhau dưới $2\%$.",
    r"b) Sai. $p$ tỉ lệ nghịch với $V$ nên đồ thị $p$ theo $V$ là đường hypebol.",
    r"c) Đúng. $p = \dfrac{\text{hằng số}}{V}$ nên $p$ tỉ lệ thuận với $\dfrac{1}{V}$.",
    r"d) Sai. Theo phương trình trạng thái, cùng thể tích thì nhiệt độ cao hơn cho áp suất lớn hơn, nên đường đẳng nhiệt ở nhiệt độ cao nằm phía trên."])
sa(T206, "trung-binh",
   r"Lấy giá trị trung bình của tích $pV$ ở năm lần đo. Khi pít-tông được đẩy tới thể tích khí $5{,}0$ cm$^3$ (nhiệt độ không đổi), áp suất khí là bao nhiêu $10^{5}$ Pa (làm tròn kết quả đến chữ số hàng phần mười)?",
   "4,0",
   [r"Tích $pV$ ở năm lần đo: $20{,}20$; $19{,}84$; $19{,}92$; $20{,}10$; $19{,}84$; trung bình $\overline{pV} = \dfrac{99{,}90}{5} = 19{,}98$ ($10^{5}$ Pa.cm$^3$).",
    r"$p = \dfrac{\overline{pV}}{V} = \dfrac{19{,}98}{5{,}0} \approx 4{,}0 \cdot 10^{5}$ Pa.",
    "Đáp số: 4,0."])

# ---------------- 7. Bóng bay heli ----------------
chum("th12c2-07", "Bóng bay heli ở công viên",
     rf"Một người bán bóng bay ở công viên bơm khí heli vào bóng từ bình khí nén. Mỗi quả bóng sau khi bơm có thể tích $10$ L, áp suất khí heli trong bóng $1{{,}}05 \cdot 10^{{5}}$ Pa, nhiệt độ $27{C}$.",
     r"Cho $R = 8{,}31$ J/(mol.K), $k = 1{,}38 \cdot 10^{-23}$ J/K, khối lượng mol của heli $4$ g/mol.")
sa(T212, "de",
   rf"Động năng tịnh tiến trung bình của một phân tử heli trong bóng ở $27{C}$ là bao nhiêu $10^{{-21}}$ J (làm tròn kết quả đến chữ số hàng phần trăm)?",
   "6,21",
   [r"$W_{\text{đ}} = \dfrac{3}{2}kT$ với $T = 300$ K.",
    r"$W_{\text{đ}} = \dfrac{3}{2} \cdot 1{,}38 \cdot 10^{-23} \cdot 300 = 6{,}21 \cdot 10^{-21}$ J.",
    "Đáp số: 6,21."])
mc(T211, "trung-binh",
   rf"Tốc độ căn quân phương của phân tử heli trong bóng ở $27{C}$ xấp xỉ bằng",
   [r"$4{,}10 \cdot 10^{2}$ m/s.",
    r"$7{,}89 \cdot 10^{2}$ m/s.",
    r"$9{,}67 \cdot 10^{2}$ m/s.",
    r"$1{,}37 \cdot 10^{3}$ m/s."],
   3,
   [r"Từ $p = \dfrac{1}{3}\rho\overline{v^2}$ và $pV = \dfrac{m}{M}RT$ suy ra $\overline{v^2} = \dfrac{3RT}{M}$, với $M = 4 \cdot 10^{-3}$ kg/mol.",
    r"$v_{\text{cqp}} = \sqrt{\dfrac{3 \cdot 8{,}31 \cdot 300}{4 \cdot 10^{-3}}} \approx 1{,}37 \cdot 10^{3}$ m/s.",
    r"Phương án A lấy $T = 27$ K; phương án B quên hệ số $3$; phương án C coi khối lượng mol của heli là $8$ g/mol (nhầm heli là khí hai nguyên tử).",
    "Chọn D."],
   {"A": "Lấy T = 27 K, quên đổi sang kelvin.", "B": "Quên hệ số 3 trong 3RT/M.", "C": "Nhầm heli là khí hai nguyên tử, M = 8 g/mol."})
tf(T205, "trung-binh",
   r"Xét lượng khí heli trong một quả bóng.",
   [(r"Lượng heli trong một quả bóng xấp xỉ $0{,}42$ mol.", True),
    (r"Khối lượng heli trong một quả bóng xấp xỉ $13{,}5$ g.", False),
    (rf"Ở cùng nhiệt độ $27{C}$, phân tử heli trong bóng có động năng tịnh tiến trung bình lớn hơn phân tử nitơ trong không khí.", False),
    (rf"Buổi tối nhiệt độ giảm còn $22{C}$, coi áp suất trong bóng không đổi và không có khí thoát ra, thể tích bóng còn xấp xỉ $9{{,}}8$ L.", True)],
   [r"a) Đúng. $n = \dfrac{pV}{RT} = \dfrac{1{,}05 \cdot 10^{5} \cdot 10 \cdot 10^{-3}}{8{,}31 \cdot 300} \approx 0{,}42$ mol.",
    r"b) Sai. $m = nM \approx 0{,}42 \cdot 4 \approx 1{,}7$ g (giá trị $13{,}5$ g ứng với khối lượng mol $32$ g/mol của oxy).",
    r"c) Sai. Động năng tịnh tiến trung bình $\dfrac{3}{2}kT$ chỉ phụ thuộc nhiệt độ; cùng nhiệt độ thì bằng nhau. Heli nhẹ nên có tốc độ lớn hơn, không phải động năng lớn hơn.",
    r"d) Đúng. Áp suất không đổi: $V_2 = V_1 \dfrac{T_2}{T_1} = 10 \cdot \dfrac{295}{300} \approx 9{,}8$ L."])

# ---------------- 8. Máy nén khí trong xưởng cơ khí ----------------
chum("th12c2-08", "Máy nén khí trong xưởng cơ khí",
     rf"Máy nén khí của một xưởng cơ khí có bình chứa dung tích $100$ L. Ban đầu trong bình là không khí ở áp suất $1{{,}}0 \cdot 10^{{5}}$ Pa, nhiệt độ $27{C}$. Máy hút không khí ngoài trời ($1{{,}}0 \cdot 10^{{5}}$ Pa, $27{C}$) nén vào bình. Khi máy tự ngắt, khí trong bình có áp suất $8{{,}}0 \cdot 10^{{5}}$ Pa và nhiệt độ $57{C}$.",
     r"Coi không khí là khí lí tưởng, bình không rò khí. Lấy $T\,(\text{K}) = t\,(^\circ\text{C}) + 273$.")
mc(T209, "de",
   r"Đối với một lượng khí lí tưởng xác định, đại lượng nào sau đây không đổi khi trạng thái khí thay đổi?",
   [r"$\dfrac{pV}{T}$.",
    r"$\dfrac{pT}{V}$.",
    r"$pVT$.",
    r"$\dfrac{VT}{p}$."],
   0,
   [r"Phương trình trạng thái của khí lí tưởng: $\dfrac{pV}{T} = $ hằng số với một lượng khí xác định.",
    r"Các phương án B, C, D đặt sai vị trí của $T$ hoặc $p$: tích $pV$ tỉ lệ thuận với nhiệt độ tuyệt đối $T$ nên $T$ phải ở mẫu số.",
    "Chọn A."],
   {"B": "Đảo vị trí V và T.", "C": "Nhân T thay vì chia cho T.", "D": "Đảo vị trí p và T."})
sa(T209, "kho",
   r"Thể tích không khí ngoài trời mà máy đã hút vào bình là bao nhiêu lít (L) (làm tròn kết quả đến chữ số hàng đơn vị)?",
   "627",
   [r"Xét toàn bộ khí trong bình lúc máy ngắt ($p_2 = 8{,}0 \cdot 10^{5}$ Pa, $V = 100$ L, $T_2 = 330$ K). Nếu đưa về điều kiện ngoài trời ($p_0 = 1{,}0 \cdot 10^{5}$ Pa, $T_0 = 300$ K) thì theo phương trình trạng thái nó chiếm thể tích $V_0 = \dfrac{p_2 V T_0}{p_0 T_2}$.",
    r"$V_0 = \dfrac{8{,}0 \cdot 10^{5} \cdot 100 \cdot 300}{1{,}0 \cdot 10^{5} \cdot 330} \approx 727$ L.",
    r"Trong đó $100$ L là không khí sẵn có trong bình (đã ở điều kiện ngoài trời), nên thể tích hút vào là $727 - 100 = 627$ L.",
    "Đáp số: 627 L."])
tf(T209, "trung-binh",
   rf"Sau khi máy ngắt, khí trong bình nguội dần về $27{C}$, không có khí lấy ra khỏi bình.",
   [(r"Trong khi khí nguội, áp suất khí trong bình giảm.", True),
    (rf"Khi khí nguội về $27{C}$, áp suất khí trong bình bằng $\dfrac{{27}}{{57}}$ áp suất lúc máy ngắt.", False),
    (r"Trong khi khí nguội, khối lượng riêng của khí trong bình không đổi.", True),
    (rf"Khi khí nguội từ $57{C}$ về $27{C}$, động năng trung bình của phân tử khí giảm khoảng $9\%$.", True)],
   [r"a) Đúng. Thể tích không đổi, $\dfrac{p}{T} = $ hằng số; nhiệt độ giảm thì áp suất giảm.",
    r"b) Sai. Áp suất tỉ lệ với nhiệt độ tuyệt đối: $\dfrac{p_3}{p_2} = \dfrac{300}{330} \approx 0{,}91$, không phải tỉ số theo độ C.",
    r"c) Đúng. Khối lượng khí và thể tích bình không đổi nên $\rho = \dfrac{m}{V}$ không đổi.",
    r"d) Đúng. Động năng trung bình tỉ lệ với $T$: $\dfrac{330 - 300}{330} \approx 0{,}09 = 9\%$."])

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
page = f'''<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Duyệt tình huống thực tế VL12 Ch.2</title>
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
