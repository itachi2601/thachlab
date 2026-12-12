# -*- coding: utf-8 -*-
"""Đề luyện số 1 — phong cách đề HSG KHTN 9 TP.HCM (phần Vật lí) — sinh bundle.json
(12 câu tự chấm: 5 Phần I, 4 Phần II, 3 Phần III). Chỉ có khối exam (theory_html rỗng, worked_examples []).
Số liệu tự đặt mới (không chép đề có sẵn), tính bằng Python + assert; mỗi phương án nhiễu ứng với một cách sai cụ thể.
Hình inline SVG (nét currentColor, chữ ≥14); dữ liệu cần đọc chỉ có trên hình/bảng, hình không lộ đáp số.
Chạy: python3 content/hsg9/luyen-de-01-tphcm/sinh.py"""
import json
import math
from fractions import Fraction as F
from pathlib import Path

T_CD = "Tốc độ và tốc độ trung bình"
T_QH = "Khúc xạ và phản xạ toàn phần"
T_TK = "Thấu kính hội tụ"
T_DN = "Điện năng và công suất điện"
T_DT = "Đặc tuyến I–U và đoạn mạch"
T_NH = "Thang nhiệt độ và cân bằng nhiệt"
T_CO = "Máy cơ đơn giản và công"
T_NL = "Năng lượng tái tạo"
T_TV = "Thiên văn: ngày và năm"
TOPICS = (T_CD, T_QH, T_TK, T_DN, T_DT, T_NH, T_CO, T_NL, T_TV)

NAVY, RUST = "#1e3a8a", "#9a3412"


def vn(x, nd=1):
    """Số kiểu Việt Nam: dấu phẩy thập phân, bỏ ,0 thừa (dạng LaTeX)."""
    s = f"{float(x):.{nd}f}".rstrip("0").rstrip(".")
    return s.replace(".", "{,}")


def vt(x, nd=1):
    """Như vn() nhưng dạng chữ thường (dùng trong SVG và đáp số Phần III)."""
    return vn(x, nd).replace("{,}", ",")


def nghin(n):
    """900000 -> 900\\,000 (LaTeX)."""
    s = f"{int(n):,}".replace(",", "\\,")
    return s


def mc(question, options, answer, explanation, topic, form, diff, notes):
    assert len(options) == 4 and len(set(options)) == 4, options
    assert set(notes) == {"ABCD"[i] for i in range(4) if i != answer}
    return dict(type="multiple_choice", question=question, options=options, answer=answer,
                explanation=explanation, topic=topic, form=form, difficulty=diff, distractorNotes=notes)


def tf(question, statements, explanation, topic, form, diff, notes):
    assert len(statements) == 4 and sum(1 for s in statements if s["answer"]) == 2
    return dict(type="true_false", question=question, statements=statements, explanation=explanation,
                topic=topic, form=form, difficulty=diff, distractorNotes=notes)


def sa(question, answer, explanation, topic, form, diff):
    assert 1 <= len(answer) <= 4, answer
    return dict(type="short_answer", question=question, answer=answer, explanation=explanation,
                topic=topic, form=form, difficulty=diff)


def bang(header, rows):
    """Bảng HTML gọn, viền mảnh, chữ ≥15px (đọc được ở 375px)."""
    td = 'style="border:1px solid currentColor;padding:4px 8px;text-align:center"'
    h = "".join(f"<th {td}>{c}</th>" for c in header)
    b = "".join("<tr>" + "".join(f"<td {td}>{c}</td>" for c in r) + "</tr>" for r in rows)
    return ('<table class="tl-table tl-table--data" style="border-collapse:collapse;margin:8px auto;font-size:15px">'
            f"<thead><tr>{h}</tr></thead><tbody>{b}</tbody></table>")


# ───────────────────────── khung đồ thị SVG ─────────────────────────
def do_thi(xmax, xstep, xlab_every, ymax, ystep, ylab, xtitle, ytitle, duong, diem, aria,
           x0=62, x1=380, y1=34, y0=236, ynd=2, chu_thich=()):
    """Đồ thị lưới nhẹ. duong: list (x,y) nối thẳng, hoặc ('bezier', d) đã tính sẵn; diem: điểm đánh dấu."""
    W, H = 400, y0 + 50

    def px(x):
        return x0 + x / xmax * (x1 - x0)

    def py(y):
        return y0 - y / ymax * (y0 - y1)

    g = []
    # lưới
    nx, ny = round(xmax / xstep), round(ymax / ystep)
    for i in range(1, nx + 1):
        X = px(i * xstep)
        g.append(f'<line x1="{X:.1f}" y1="{y0}" x2="{X:.1f}" y2="{y1}" stroke="currentColor" stroke-width="1" opacity="0.18"/>')
    for j in range(1, ny + 1):
        Y = py(j * ystep)
        g.append(f'<line x1="{x0}" y1="{Y:.1f}" x2="{x1}" y2="{Y:.1f}" stroke="currentColor" stroke-width="1" opacity="0.18"/>')
    # trục + mũi tên chevron 30°
    g.append(f'<line x1="{x0}" y1="{y0}" x2="{x1 + 10}" y2="{y0}" stroke="currentColor" stroke-width="1.6"/>')
    g.append(f'<line x1="{x0}" y1="{y0}" x2="{x0}" y2="{y1 - 14}" stroke="currentColor" stroke-width="1.6"/>')
    g.append(f'<path d="M{x1 + 3} {y0 - 4} L{x1 + 10} {y0} L{x1 + 3} {y0 + 4}" fill="none" stroke="currentColor" stroke-width="1.6"/>')
    g.append(f'<path d="M{x0 - 4} {y1 - 7} L{x0} {y1 - 14} L{x0 + 4} {y1 - 7}" fill="none" stroke="currentColor" stroke-width="1.6"/>')
    # nhãn vạch
    for i in range(xlab_every, nx + 1, xlab_every):
        g.append(f'<text x="{px(i * xstep):.1f}" y="{y0 + 19}" font-size="14" fill="currentColor" text-anchor="middle">'
                 f'{vt(i * xstep, 2)}</text>')
    for j in range(1, ny + 1):
        g.append(f'<text x="{x0 - 6}" y="{py(j * ystep) + 5:.1f}" font-size="14" fill="currentColor" text-anchor="end">'
                 f'{ylab(j * ystep)}</text>')
    g.append(f'<text x="{x0 - 6}" y="{y0 + 19}" font-size="14" fill="currentColor" text-anchor="end">0</text>')
    # tên trục
    g.append(f'<text x="{x1 + 10}" y="{y0 + 40}" font-size="14" font-weight="700" fill="currentColor" text-anchor="end">{xtitle}</text>')
    g.append(f'<text x="{x0 + 10}" y="{y1 - 16}" font-size="14" font-weight="700" fill="currentColor">{ytitle}</text>')
    # đường
    if duong and duong[0] == "bezier":
        g.append(f'<path d="{duong[1](px, py)}" fill="none" stroke="{RUST}" stroke-width="2.6"/>')
    else:
        pts = " ".join(f"{px(x):.1f},{py(y):.1f}" for x, y in duong)
        g.append(f'<polyline points="{pts}" fill="none" stroke="{RUST}" stroke-width="2.6" stroke-linejoin="round"/>')
    for x, y in diem:
        g.append(f'<circle cx="{px(x):.1f}" cy="{py(y):.1f}" r="4" fill="{NAVY}"/>')
    for x, y, s, anchor in chu_thich:
        g.append(f'<text x="{px(x):.1f}" y="{py(y):.1f}" font-size="14" font-weight="700" fill="{NAVY}" text-anchor="{anchor}">{s}</text>')
    return (f'<svg viewBox="0 0 {W} {H}" width="400" style="max-width:100%;height:auto;display:block;margin:8px auto" '
            f'role="img" aria-label="{aria}">' + "".join(g) + "</svg>")


def catmull(points):
    """Đường cong trơn qua các điểm (Catmull–Rom → Bézier bậc ba), trả hàm d(px, py)."""
    def d(px, py):
        P = [(px(x), py(y)) for x, y in points]
        s = f"M{P[0][0]:.1f} {P[0][1]:.1f}"
        for i in range(len(P) - 1):
            p0 = P[i - 1] if i > 0 else P[i]
            p1, p2 = P[i], P[i + 1]
            p3 = P[i + 2] if i + 2 < len(P) else P[i + 1]
            c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
            c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
            s += f" C{c1[0]:.1f} {c1[1]:.1f} {c2[0]:.1f} {c2[1]:.1f} {p2[0]:.1f} {p2[1]:.1f}"
        return s
    return ("bezier", d)


Q = []

# ══════════════════════════ PHẦN I — 5 câu trắc nghiệm ══════════════════════════

# ── Câu 1 · metro số 1, tốc độ TB có thời gian dừng ở ga (bảng giờ) · đáp án B
ga = [("Bến Thành", F(0), "5:59", "6:00"), ("Ba Son", F(2), "6:04", "6:05"),
      ("Thảo Điền", F(8), "6:14", "6:15"), ("Rạch Chiếc", F(12), "6:24", "—")]


def phut(s):
    h, m = s.split(":")
    return int(h) * 60 + int(m)


S1 = ga[-1][1]
t_tong = F(phut("6:24") - phut("6:00"), 60)
v1 = S1 / t_tong
t_dung = F(sum(phut(g[3]) - phut(g[2]) for g in ga[1:3]), 60)
s_bodung = S1 / (t_tong - t_dung)
doan = [((ga[i + 1][1] - ga[i][1]), F(phut(ga[i + 1][2]) - phut(ga[i][3]), 60)) for i in range(3)]
s_tbc = sum(s / t for s, t in doan) / 3
s_tu559 = S1 / F(phut("6:24") - phut("5:59"), 60)
assert v1 == 30 and t_dung == F(2, 60) and [s / t for s, t in doan] == [30, 40, F(80, 3)]
o1 = sorted([s_tu559, v1, s_tbc, s_bodung])
assert [vn(x) for x in o1] == ["28{,}8", "30", "32{,}2", "32{,}7"] and o1.index(v1) == 1
Q.append(mc(
    "<p>Bảng dưới đây là giờ chạy (giả định) của một chuyến tàu tuyến metro số 1 ở TP.HCM; lý trình là quãng đường "
    "dọc tuyến tính từ ga Bến Thành.</p>"
    + bang(["Ga", "Lý trình (km)", "Giờ đến", "Giờ đi"],
           [[g[0], vt(g[1]), g[2], g[3]] for g in ga])
    + "<p>Tốc độ trung bình của tàu tính từ lúc rời ga Bến Thành đến lúc tới ga Rạch Chiếc là</p>",
    [f"${vn(x)}\\ \\text{{km/h}}$." for x in o1],
    1,
    "<p>Tốc độ trung bình = tổng quãng đường : tổng thời gian, <strong>kể cả thời gian dừng ở ga dọc đường</strong>.</p>"
    "<p>Quãng đường $s=12{,}0-0=12\\ \\text{km}$; thời gian từ 6:00 (rời Bến Thành) đến 6:24 (tới Rạch Chiếc) là "
    "$24\\ \\text{phút}=0{,}4\\ \\text{h}$.</p>"
    "<p>$v_{\\text{tb}}=\\dfrac{12}{0{,}4}=30\\ \\text{km/h}$. Đáp án B.</p>"
    "<p>Bỏ $2$ phút dừng ở Ba Son và Thảo Điền sẽ ra $\\dfrac{12}{22/60}\\approx32{,}7\\ \\text{km/h}$ — đó là tốc độ "
    "trung bình lúc tàu lăn bánh, không phải của cả chuyến.</p>",
    T_CD, "bai_tap", "de",
    {"A": "Tính thời gian từ 5:59 (giờ tàu đến Bến Thành) thay vì 6:00 (giờ rời ga): 12 km : 25 phút.",
     "C": "Lấy trung bình cộng tốc độ ba đoạn (30; 40; 26,7 km/h) — các đoạn có thời gian khác nhau nên không được cộng chia 3.",
     "D": "Bỏ 2 phút dừng ở hai ga giữa: 12 km : 22 phút."}))

# ── Câu 2 · đo chiết suất bằng góc tới hạn · đáp án A
ith, i2 = 42, 60
n_nhua = 1 / math.sin(math.radians(ith))
r2 = math.degrees(math.asin(math.sin(math.radians(i2)) / n_nhua))
s_tile = i2 * math.sin(math.radians(ith))           # tỉ lệ góc thay vì tỉ lệ sin
s_mat = 90 - r2                                     # góc hợp bởi tia và mặt phân cách
o2 = [r2, s_tile, ith, s_mat]
assert [vn(x) for x in o2] == ["35{,}4", "40{,}1", "42", "54{,}6"] and abs(n_nhua - 1.494) < 1e-3
Q.append(mc(
    "<p>Bạn Cúc làm thí nghiệm với một khối nhựa trong suốt hình bán trụ. Cúc chiếu tia sáng hẹp qua mặt cong, "
    "hướng vào tâm của mặt phẳng, rồi tăng dần góc tới của tia sáng tại mặt phẳng (tia đi từ nhựa ra không khí). "
    "Khi góc tới đạt $42^\\circ$ thì tia khúc xạ ra không khí vừa biến mất. Sau đó Cúc chiếu một tia sáng từ không khí "
    "vào mặt phẳng của khối nhựa với góc tới $60^\\circ$. Góc khúc xạ trong nhựa xấp xỉ bằng</p>",
    [f"${vn(x)}^\\circ$." for x in o2],
    0,
    "<p>$42^\\circ$ là góc tới hạn của nhựa: $\\sin i_{\\text{th}}=\\dfrac{1}{n}$ nên $n=\\dfrac{1}{\\sin42^\\circ}\\approx1{,}49$.</p>"
    "<p>Tia đi từ không khí vào nhựa: $\\sin60^\\circ=n\\sin r$ nên $\\sin r=\\sin60^\\circ\\cdot\\sin42^\\circ\\approx0{,}579$, "
    f"$r\\approx{vn(r2)}^\\circ$. Đáp án A.</p>"
    "<p>Nhận xét: góc khúc xạ trong nhựa luôn nhỏ hơn $42^\\circ$ (chỉ bằng $42^\\circ$ khi góc tới ngoài không khí là $90^\\circ$).</p>",
    T_QH, "bai_tap", "trung-binh",
    {"B": "Dùng tỉ lệ các góc (r = 60°·sin 42°) thay cho tỉ lệ sin của các góc.",
     "C": "Nghĩ góc khúc xạ luôn bằng góc tới hạn; 42° chỉ đạt được khi góc tới ngoài không khí là 90°.",
     "D": "Tính đúng 35,4° nhưng lại lấy góc hợp bởi tia khúc xạ và mặt phân cách (90° − 35,4°) thay vì với pháp tuyến."}))

# ── Câu 3 · pin mặt trời mái nhà, tiền điện tiết kiệm · đáp án C
n_tam, S_tam, E_m2, H3, ngay, gia = 6, 2, 5, F(20, 100), 30, 2500
A3 = n_tam * S_tam * E_m2 * H3 * ngay
tien = A3 * gia
s_quen6 = tien / n_tam
s_quen2 = tien / S_tam
s_quenH = tien / H3
o3 = sorted([s_quen6, s_quen2, tien, s_quenH])
assert A3 == 360 and tien == 900000 and o3.index(tien) == 2 and [int(x) for x in o3] == [150000, 450000, 900000, 4500000]
Q.append(mc(
    "<p>Nhà bạn Bình ở TP.HCM lắp $6$ tấm pin mặt trời trên mái, mỗi tấm có diện tích $2\\ \\text{m}^2$ và hiệu suất "
    "$20\\,\\%$ (biến $20\\,\\%$ năng lượng ánh sáng chiếu tới thành điện năng). Trung bình mỗi ngày, mỗi mét vuông mái nhận "
    "năng lượng ánh sáng Mặt Trời $5\\ \\text{kWh}$. Toàn bộ điện năng tạo ra được gia đình dùng hết. Với giá điện trung bình "
    "$2\\,500$ đồng/kWh, số tiền điện gia đình Bình tiết kiệm được trong $30$ ngày là</p>",
    [f"${nghin(x)}$ đồng." for x in o3],
    2,
    "<p>Năng lượng ánh sáng chiếu tới cả dàn pin trong một ngày: $6\\cdot2\\cdot5=60\\ \\text{kWh}$.</p>"
    "<p>Điện năng tạo ra trong $30$ ngày: $A=0{,}2\\cdot60\\cdot30=360\\ \\text{kWh}$.</p>"
    "<p>Tiền tiết kiệm: $360\\cdot2\\,500=900\\,000$ đồng. Đáp án C.</p>",
    T_DN, "bai_tap", "de",
    {"A": "Chỉ tính cho một tấm pin, quên nhân với 6 tấm.",
     "B": "Coi mỗi tấm 1 m², quên diện tích mỗi tấm là 2 m².",
     "D": "Quên hiệu suất 20 %: coi toàn bộ năng lượng ánh sáng thành điện năng."}))

# ── Câu 4 · thang nhiệt độ tự đặt · đáp án B
a_da, a_40 = 10, 60          # số chỉ °A ứng với 0 °C và 40 °C
k = F(a_40 - a_da, 40)       # °A ứng với 1 °C
doc = 50
t4 = (doc - a_da) / k
s_chiatruoc = doc / k - a_da
s_tilethang = F(doc * 40, a_40)
s_quenk = doc - a_da
o4 = sorted([s_chiatruoc, t4, s_tilethang, s_quenk])
assert k == F(5, 4) and t4 == 32 and [vn(x) for x in o4] == ["30", "32", "33{,}3", "40"] and o4.index(t4) == 1
Q.append(mc(
    "<p>Bạn An tự chế một nhiệt kế và đặt thang đo riêng, đơn vị là \"độ An\" ($^\\circ\\text{A}$). An nhúng nhiệt kế vào "
    "nước đá đang tan và ghi vạch $10\\ ^\\circ\\text{A}$; nhúng vào nước ấm có nhiệt độ $40\\ ^\\circ\\text{C}$ (đo bằng nhiệt kế "
    "chuẩn) và ghi vạch $60\\ ^\\circ\\text{A}$; khoảng giữa và hai bên được chia đều. Buổi trưa ở TP.HCM, nhiệt kế của An "
    "chỉ $50\\ ^\\circ\\text{A}$. Nhiệt độ không khí lúc đó là</p>",
    [f"${vn(x)}\\ ^\\circ\\text{{C}}$." for x in o4],
    1,
    "<p>Từ $0\\ ^\\circ\\text{C}$ đến $40\\ ^\\circ\\text{C}$ ứng với $60-10=50$ vạch $^\\circ\\text{A}$, nên mỗi "
    "$1\\ ^\\circ\\text{C}$ ứng với $1{,}25\\ ^\\circ\\text{A}$.</p>"
    "<p>Số chỉ $50\\ ^\\circ\\text{A}$ cao hơn vạch nước đá $50-10=40\\ ^\\circ\\text{A}$, ứng với "
    "$\\dfrac{40}{1{,}25}=32\\ ^\\circ\\text{C}$. Đáp án B.</p>"
    "<p>Công thức đổi: $t\\,(^\\circ\\text{C})=\\dfrac{T_A-10}{1{,}25}$.</p>",
    T_NH, "bai_tap", "trung-binh",
    {"A": "Chia trước rồi mới trừ: 50 : 1,25 − 10 = 30 — trừ nhầm 10 °A như là 10 °C.",
     "C": "Chia tỉ lệ thẳng 50·40/60, coi vạch 0 °A ứng với 0 °C (quên vạch nước đá là 10 °A).",
     "D": "Chỉ lấy 50 − 10 = 40, quên mỗi 1 °C ứng với 1,25 °A (hoặc lấy 50 : 1,25 mà quên vạch 10 °A)."}))

# ── Câu 5 · ngày Mặt Trời và ngày thực trên hành tinh X · đáp án D
nam_X, vong = 420, 21
ngay_mt = F(nam_X, vong - 1)
s_bang = F(nam_X, vong)
s_cong = F(nam_X, vong + 1)
assert ngay_mt == 21 and s_bang == 20 and vn(s_cong) == "19{,}1"
Q.append(mc(
    "<p>Trái Đất tự quay một vòng so với các sao ở rất xa hết khoảng $23$ giờ $56$ phút (ngày thực). Khoảng thời gian giữa "
    "hai lần liên tiếp Mặt Trời lên cao nhất trên bầu trời gọi là ngày Mặt Trời, dài $24$ giờ. Hai khoảng thời gian này khác "
    "nhau vì Trái Đất đồng thời chuyển động quanh Mặt Trời theo cùng chiều với chiều tự quay: trong một năm có $365$ ngày "
    "Mặt Trời thì Trái Đất tự quay $366$ vòng so với các sao xa.</p>"
    "<p>Một hành tinh X chuyển động quanh ngôi sao của nó một vòng hết $420$ giờ, cùng chiều với chiều tự quay. Trong thời "
    "gian đó, X tự quay đúng $21$ vòng so với các sao xa. Một ngày \"Mặt Trời\" trên X (giữa hai lần liên tiếp ngôi sao lên "
    "cao nhất) dài</p>",
    ["$19{,}1$ giờ.", "$20$ giờ.", "$20$ giờ $4$ phút.", "$21$ giờ."],
    3,
    "<p>Với Trái Đất: số ngày Mặt Trời trong một năm ít hơn số vòng tự quay so với sao xa đúng $1$ ($365=366-1$), vì chuyển "
    "động quanh Mặt Trời cùng chiều \"ăn mất\" một vòng.</p>"
    "<p>Áp dụng cho X: trong $420$ giờ có $21-1=20$ ngày Mặt Trời, nên một ngày Mặt Trời dài $\\dfrac{420}{20}=21$ giờ. "
    "Đáp án D.</p>"
    "<p>Ngày thực của X là $\\dfrac{420}{21}=20$ giờ; ngày Mặt Trời dài hơn ngày thực $1$ giờ (trên Trái Đất chỉ hơn "
    "$4$ phút vì một năm có rất nhiều vòng tự quay).</p>",
    T_TV, "ly_thuyet", "kho",
    {"A": "Cộng thêm một vòng (420 : 22) — đó là trường hợp hành tinh tự quay ngược chiều chuyển động quanh sao.",
     "B": "Coi ngày Mặt Trời bằng ngày thực 420 : 21 = 20 giờ.",
     "C": "Lấy ngày thực 20 giờ rồi cộng cứng 4 phút như Trái Đất; độ chênh phụ thuộc số vòng tự quay trong một năm."}))

# ══════════════════════════ PHẦN II — 4 câu Đúng/Sai ══════════════════════════

# ── Câu 6 · đặc tuyến I–U của đèn (đồ thị) · S Đ S Đ
den = [(0, F(0)), (1, F(2, 10)), (2, F(3, 10)), (4, F(4, 10)), (6, F(5, 10))]
I_den = dict(den)
R2, R6 = 2 / I_den[2], 6 / I_den[6]
assert R6 == 12 and R6 / R2 == F(9, 5)
I_nt = I_den[4]                                   # hai đèn nối tiếp vào 8 V: mỗi đèn 4 V
s_nt = F(8, 2 * R6)                               # dùng điện trở 12 Ω cố định
assert I_nt == F(2, 5) and vn(s_nt, 2) == "0{,}33"
U_c, I_c = 2, I_den[2]                            # đèn nối tiếp 20 Ω vào 8 V
assert U_c + 20 * I_c == 8
P_c = U_c * I_c
s_Pc = (F(8) / (R6 + 20)) ** 2 * R6
assert P_c == F(3, 5) and s_Pc == F(3, 4)
P_d_den, P_d_R = 4 * I_den[4], F(16, 10)          # đèn ∥ 10 Ω ở 4 V
assert P_d_den == P_d_R
svg6 = do_thi(7, 1, 1, F(6, 10), F(1, 10), lambda y: vt(y), "U (V)", "I (A)",
              catmull([(x, float(y)) for x, y in den]), [(x, float(y)) for x, y in den[1:]],
              "Đồ thị cường độ dòng điện I theo hiệu điện thế U của bóng đèn: đường cong đi qua gốc toạ độ, "
              "bị uốn cong xuống; các điểm đánh dấu nằm trên mắt lưới", ynd=1)
Q.append(tf(
    "<p>Bạn Bình làm thí nghiệm đo cường độ dòng điện $I$ chạy qua một bóng đèn sợi đốt nhỏ theo hiệu điện thế $U$ đặt vào "
    "hai đầu đèn và vẽ được đồ thị như hình (các điểm đánh dấu nằm đúng trên mắt lưới).</p>" + svg6,
    [{"text": "Mắc nối tiếp hai bóng đèn loại này vào nguồn có hiệu điện thế không đổi $8\\ \\text{V}$ thì cường độ dòng điện "
              "trong mạch xấp xỉ $0{,}33\\ \\text{A}$.", "answer": False},
     {"text": "Điện trở của đèn khi hiệu điện thế là $6\\ \\text{V}$ lớn gấp $1{,}8$ lần khi hiệu điện thế là $2\\ \\text{V}$.",
      "answer": True},
     {"text": "Mắc đèn song song với điện trở $10\\ \\Omega$ vào nguồn $4\\ \\text{V}$ thì công suất tiêu thụ của đèn lớn hơn "
              "của điện trở.", "answer": False},
     {"text": "Mắc đèn nối tiếp với điện trở $20\\ \\Omega$ vào nguồn $8\\ \\text{V}$ thì đèn tiêu thụ công suất "
              "$0{,}6\\ \\text{W}$.", "answer": True}],
    "<p>Đọc đồ thị: $(1\\ \\text{V};\\ 0{,}2\\ \\text{A})$, $(2\\ \\text{V};\\ 0{,}3\\ \\text{A})$, $(4\\ \\text{V};\\ 0{,}4\\ \\text{A})$, "
    "$(6\\ \\text{V};\\ 0{,}5\\ \\text{A})$. Đồ thị không phải đường thẳng qua gốc nên điện trở đèn thay đổi.</p>"
    "<p>a) Sai: hai đèn giống nhau nối tiếp thì mỗi đèn chịu $4\\ \\text{V}$, đọc đồ thị $I=0{,}4\\ \\text{A}$. "
    "Con số $0{,}33\\ \\text{A}$ có được khi coi điện trở mỗi đèn luôn là $12\\ \\Omega$.</p>"
    "<p>b) Đúng: $R_6=\\dfrac{6}{0{,}5}=12\\ \\Omega$, $R_2=\\dfrac{2}{0{,}3}\\approx6{,}67\\ \\Omega$; "
    "$\\dfrac{R_6}{R_2}=\\dfrac{12\\cdot0{,}3}{2}=1{,}8$.</p>"
    "<p>c) Sai: song song nên cả hai cùng $4\\ \\text{V}$; đèn: $P=4\\cdot0{,}4=1{,}6\\ \\text{W}$; điện trở: "
    "$P=\\dfrac{4^2}{10}=1{,}6\\ \\text{W}$ — bằng nhau.</p>"
    "<p>d) Đúng: cần điểm trên đồ thị thoả $U+20I=8$. Thử $(2\\ \\text{V};\\ 0{,}3\\ \\text{A})$: $2+20\\cdot0{,}3=8$ ✓ "
    "(vế trái tăng theo $U$ nên chỉ có một điểm). Công suất đèn $2\\cdot0{,}3=0{,}6\\ \\text{W}$. Nếu coi đèn luôn "
    "$12\\ \\Omega$ sẽ ra sai $0{,}75\\ \\text{W}$.</p>",
    T_DT, "bai_tap", "kho",
    {"0": "Mỗi đèn 4 V → đọc đồ thị 0,4 A; không dùng điện trở 12 Ω (chỉ đúng ở 6 V).",
     "1": "R6 = 12 Ω, R2 ≈ 6,67 Ω; tỉ số 1,8.",
     "2": "Cả hai cùng 4 V: đèn 4·0,4 = 1,6 W; điện trở 16/10 = 1,6 W — bằng nhau.",
     "3": "Tìm điểm trên đồ thị thoả U + 20I = 8: (2 V; 0,3 A) → P = 0,6 W."}))

# ── Câu 7 · ròng rọc, giới hạn bởi trọng lượng người kéo · Đ S Đ S
g = 10
P_nguoi, P_rr = 50 * g, 2 * g
m_max_1 = F(P_nguoi, g)
m_max_2 = F(2 * P_nguoi - P_rr, g)
m7, h7 = 80, 3
F7 = F(m7 * g + P_rr, 2)
A7 = (m7 * g + P_rr) * h7
assert m_max_1 == 50 and m_max_2 == 98 and F7 == 410 and A7 == 2460 and m7 * g * h7 == 2400
Q.append(tf(
    "<p>Bạn Bình có khối lượng $50\\ \\text{kg}$ đứng trên mặt đất, kéo đầu dây <strong>xuống</strong> để đưa vật nặng lên "
    "cao. Dây không dãn, khối lượng dây và mọi ma sát không đáng kể; lấy $g=10\\ \\text{N/kg}$. Bình có thể dùng một ròng "
    "rọc cố định, hoặc một hệ gồm một ròng rọc cố định và một ròng rọc động có khối lượng $2\\ \\text{kg}$ (vật treo vào "
    "ròng rọc động).</p>",
    [{"text": "Chỉ dùng ròng rọc cố định, Bình kéo lên được vật có khối lượng tối đa $50\\ \\text{kg}$.", "answer": True},
     {"text": "Dùng hệ có ròng rọc động, Bình kéo lên được vật có khối lượng tối đa $100\\ \\text{kg}$.", "answer": False},
     {"text": "Dùng hệ có ròng rọc động để kéo đều vật $80\\ \\text{kg}$, lực kéo của Bình là $410\\ \\text{N}$.",
      "answer": True},
     {"text": "Dùng hệ có ròng rọc động đưa vật $80\\ \\text{kg}$ lên cao $3\\ \\text{m}$, công Bình thực hiện là "
              "$2400\\ \\text{J}$.", "answer": False}],
    "<p>Khi kéo dây xuống, lực kéo lớn nhất Bình tạo được bằng trọng lượng của Bình, $500\\ \\text{N}$; kéo mạnh hơn thì "
    "Bình bị nhấc khỏi mặt đất.</p>"
    "<p>a) Đúng: ròng rọc cố định không lợi về lực, vật tối đa nặng $500\\ \\text{N}$, tức $50\\ \\text{kg}$.</p>"
    "<p>b) Sai: ròng rọc động lợi $2$ lần về lực nhưng phải nâng cả ròng rọc. Gọi $P$ là trọng lượng vật: $P+20\\le2\\cdot500$, "
    "$P\\le980\\ \\text{N}$, tức tối đa $98\\ \\text{kg}$.</p>"
    "<p>c) Đúng: $F=\\dfrac{800+20}{2}=410\\ \\text{N}$ ($\\lt500\\ \\text{N}$ nên Bình kéo được).</p>"
    "<p>d) Sai: đầu dây đi $6\\ \\text{m}$, $A=410\\cdot6=2460\\ \\text{J}$ (gồm $2400\\ \\text{J}$ nâng vật và "
    "$60\\ \\text{J}$ nâng ròng rọc động).</p>",
    T_CO, "bai_tap", "trung-binh",
    {"0": "Ròng rọc cố định không lợi về lực; lực kéo xuống tối đa bằng trọng lượng người 500 N → 50 kg.",
     "1": "Quên trọng lượng ròng rọc động 20 N: tối đa (1000 − 20)/10 = 98 kg.",
     "2": "F = (800 + 20)/2 = 410 N.",
     "3": "Quên công nâng ròng rọc động: A = 410·6 = 2460 J, không phải 2400 J."}))

# ── Câu 8 · đo tiêu cự thấu kính hội tụ (bảng số liệu) · Đ S S Đ
tk = [(15, 30), (20, 20), (30, 15), (60, 12)]
f8 = 10
for d, dp in tk:
    assert F(1, d) + F(1, dp) == F(1, f8)
assert tk[0][1] / tk[0][0] == 2
Q.append(tf(
    "<p>Bạn An làm thí nghiệm với một thấu kính hội tụ trên giá quang học: đặt vật sáng $AB$ vuông góc với trục chính, "
    "dịch màn để hứng ảnh rõ nét rồi đo khoảng cách $d$ từ vật đến thấu kính và $d'$ từ màn đến thấu kính. Kết quả ghi "
    "ở bảng.</p>"
    + bang(["Lần đo", "1", "2", "3", "4"],
           [["$d$ (cm)"] + [str(d) for d, _ in tk], ["$d'$ (cm)"] + [str(dp) for _, dp in tk]]),
    [{"text": "Ở lần đo 2, ảnh trên màn cao bằng vật.", "answer": True},
     {"text": "Tiêu cự của thấu kính là $20\\ \\text{cm}$.", "answer": False},
     {"text": "Đặt vật cách thấu kính $8\\ \\text{cm}$ rồi dịch màn ra xa hơn $30\\ \\text{cm}$ thì sẽ hứng được ảnh rõ nét.",
      "answer": False},
     {"text": "Ở lần đo 1, nếu vật cao $2\\ \\text{cm}$ thì ảnh trên màn cao $4\\ \\text{cm}$.", "answer": True}],
    "<p>a) Đúng: lần 2 có $d=d'=20\\ \\text{cm}$; ảnh thật, $\\dfrac{h'}{h}=\\dfrac{d'}{d}=1$.</p>"
    "<p>b) Sai: ảnh thật bằng vật khi vật đặt cách thấu kính $2f$, nên $2f=20\\ \\text{cm}$, $f=10\\ \\text{cm}$. "
    "Kiểm lại: $\\dfrac{1}{15}+\\dfrac{1}{30}=\\dfrac{1}{30}+\\dfrac{1}{15}=\\dfrac{1}{60}+\\dfrac{1}{12}=\\dfrac{1}{10}$.</p>"
    "<p>c) Sai: $8\\ \\text{cm}\\lt f$, vật nằm trong khoảng tiêu cự nên cho ảnh ảo, không hứng được trên màn ở bất kì "
    "vị trí nào.</p>"
    "<p>d) Đúng: $\\dfrac{h'}{h}=\\dfrac{d'}{d}=\\dfrac{30}{15}=2$, ảnh cao $4\\ \\text{cm}$.</p>",
    T_TK, "bai_tap", "trung-binh",
    {"0": "d = d' = 20 cm nên h'/h = d'/d = 1.",
     "1": "d = d' xảy ra khi d = 2f; 2f = 20 cm → f = 10 cm, không phải 20 cm.",
     "2": "d = 8 cm < f = 10 cm: ảnh ảo, không hứng được trên màn.",
     "3": "h'/h = d'/d = 30/15 = 2 → ảnh cao 4 cm."}))

# ── Câu 9 · tàu trên sông xuôi/ngược dòng, có thời gian dừng · S Đ Đ S
s9, v_tau, v_nuoc, dung9 = 12, 20, 4, F(1, 4)
t_xuoi, t_nguoc = F(s9, v_tau + v_nuoc), F(s9, v_tau - v_nuoc)
v_kh = F(2 * s9) / (t_xuoi + t_nguoc)
v_dung = F(2 * s9) / (t_xuoi + t_nguoc + dung9)
assert t_xuoi == F(1, 2) and t_nguoc == F(3, 4) and v_kh == F(96, 5) and v_dung == 16
for vn2 in (2, 4, 6, 8):          # khứ hồi lâu hơn khi nước chảy mạnh hơn
    assert F(s9, v_tau + vn2) + F(s9, v_tau - vn2) > F(2 * s9, v_tau)
Q.append(tf(
    "<p>Một tàu buýt đường sông trên sông Sài Gòn chạy xuôi dòng từ bến A đến bến B cách nhau $12\\ \\text{km}$ rồi "
    "ngược dòng trở về A. Tốc độ của tàu so với nước luôn là $20\\ \\text{km/h}$; coi nước chảy đều với tốc độ "
    "$4\\ \\text{km/h}$ theo chiều từ A đến B.</p>",
    [{"text": "Nếu tàu không dừng ở B, tốc độ trung bình của tàu trên cả chuyến đi và về bằng $20\\ \\text{km/h}$.",
      "answer": False},
     {"text": "Thời gian tàu đi xuôi dòng từ A đến B là $30$ phút.", "answer": True},
     {"text": "Nếu tàu dừng ở bến B $15$ phút để đón khách, tốc độ trung bình trên cả hành trình (tính cả thời gian dừng) "
              "là $16\\ \\text{km/h}$.", "answer": True},
     {"text": "Nếu nước chảy mạnh hơn, tổng thời gian đi và về (không dừng) ngắn hơn, vì phần lợi khi xuôi dòng bù đủ "
              "phần thiệt khi ngược dòng.", "answer": False}],
    "<p>Xuôi dòng: $v=20+4=24\\ \\text{km/h}$, $t_1=\\dfrac{12}{24}=0{,}5\\ \\text{h}$. Ngược dòng: $v=20-4=16\\ \\text{km/h}$, "
    "$t_2=\\dfrac{12}{16}=0{,}75\\ \\text{h}$.</p>"
    "<p>a) Sai: $v_{\\text{tb}}=\\dfrac{24}{0{,}5+0{,}75}=19{,}2\\ \\text{km/h}\\lt20\\ \\text{km/h}$.</p>"
    "<p>b) Đúng: $t_1=0{,}5\\ \\text{h}=30$ phút.</p>"
    "<p>c) Đúng: $v_{\\text{tb}}=\\dfrac{24}{0{,}5+0{,}75+0{,}25}=\\dfrac{24}{1{,}5}=16\\ \\text{km/h}$.</p>"
    "<p>d) Sai: tàu đi ngược dòng (chậm) lâu hơn đi xuôi dòng (nhanh), nên phần thời gian thiệt khi ngược nhiều hơn phần "
    "lợi khi xuôi. Ví dụ nước chảy $8\\ \\text{km/h}$: $\\dfrac{12}{28}+\\dfrac{12}{12}\\approx1{,}43\\ \\text{h}$, lâu hơn "
    "$1{,}25\\ \\text{h}$.</p>",
    T_CD, "bai_tap", "trung-binh",
    {"0": "Tốc độ TB = 24 : 1,25 = 19,2 km/h; không phải trung bình cộng 24 và 16.",
     "1": "12 : 24 = 0,5 h = 30 phút.",
     "2": "Phải cộng thời gian dừng: 24 : 1,5 = 16 km/h.",
     "3": "Thời gian ngược dòng tăng nhiều hơn thời gian xuôi dòng giảm → khứ hồi lâu hơn."}))

# ══════════════════════════ PHẦN III — 3 câu trả lời ngắn ══════════════════════════

# ── Câu 10 · linh kiện có đặc tuyến gấp khúc (kiểu ổn áp) · 1,6
U0, k10 = 4, F(1, 20)           # I = k(U − U0) khi U > U0 (đọc (6 V; 0,1 A) trên hình)
E10, R10 = 12, 20
assert k10 * (6 - U0) == F(1, 10)
Uz = (E10 + R10 * k10 * U0) / (1 + R10 * k10)
Iz = k10 * (Uz - U0)
Pz = Uz * Iz
assert Uz == 8 and Iz == F(1, 5) and Pz == F(8, 5) and Uz + R10 * Iz == E10
R_sai = F(6) / F(1, 10)
P_sai = (F(E10) / (R_sai + R10)) ** 2 * R_sai
assert vn(P_sai, 2) == "1{,}35"
svg10 = do_thi(10, 1, 2, F(3, 10), F(5, 100), lambda y: vt(y, 2), "U (V)", "I (A)",
               [(0, 0), (4, 0), (10, 0.3)], [(4, 0), (6, 0.1)],
               "Đặc tuyến I theo U của linh kiện Z: I bằng 0 từ 0 đến 4 vôn, sau đó tăng theo đường thẳng; "
               "điểm đánh dấu tại 4 vôn và tại 6 vôn trên mắt lưới")
Q.append(sa(
    "<p>Linh kiện Z là một loại linh kiện bán dẫn có đặc tuyến (đồ thị cường độ dòng điện $I$ qua Z theo hiệu điện thế $U$ "
    "giữa hai đầu Z) như hình: khi $U$ còn nhỏ thì Z không cho dòng điện chạy qua; khi $U$ vượt một giá trị nhất định thì $I$ "
    "tăng theo đường thẳng. Các điểm đánh dấu nằm đúng trên mắt lưới.</p>" + svg10
    + "<p>Mắc Z nối tiếp với một điện trở $R=20\\ \\Omega$ vào nguồn điện có hiệu điện thế không đổi $12\\ \\text{V}$. "
      "Công suất tiêu thụ của Z bằng bao nhiêu oát (W)? <em>Làm tròn đến một chữ số thập phân.</em></p>",
    vt(Pz),
    "<p>Đọc hình: $I=0$ khi $U\\le4\\ \\text{V}$; đoạn thẳng đi qua $(4\\ \\text{V};\\ 0)$ và $(6\\ \\text{V};\\ 0{,}1\\ \\text{A})$ "
    "nên khi $U\\gt4\\ \\text{V}$: $I=0{,}05\\,(U-4)$ (cứ tăng $1\\ \\text{V}$ thì $I$ tăng $0{,}05\\ \\text{A}$).</p>"
    "<p>Nếu không có dòng thì $R$ không có hiệu điện thế, Z chịu cả $12\\ \\text{V}\\gt4\\ \\text{V}$ — vô lí. Vậy có dòng và "
    "$U+20\\cdot0{,}05\\,(U-4)=12$, tức $U+(U-4)=12$, $U=8\\ \\text{V}$, $I=0{,}2\\ \\text{A}$.</p>"
    "<p>$P_Z=UI=8\\cdot0{,}2=1{,}6\\ \\text{W}$. Đáp số: <strong>1,6</strong>.</p>"
    "<p>Bẫy: coi Z là điện trở không đổi $\\dfrac{6}{0{,}1}=60\\ \\Omega$ sẽ ra $I=0{,}15\\ \\text{A}$, $P\\approx1{,}35\\ \\text{W}$ — "
    "sai vì $\\dfrac{U}{I}$ của Z thay đổi theo $U$.</p>",
    T_DT, "bai_tap", "kho"))

# ── Câu 11 · đổ nhiều ca nước nóng vào nhiệt lượng kế · 36,4
t0, t1_, t2_ = 25, 30, 33
# x = C/q (nhiệt dung bình+nước ban đầu chia nhiệt dung một ca), T = nhiệt độ nước nóng
# lần 1: x(t1−t0) = T − t1 ; lần 2: (x+1)(t2−t1) = T − t2
# từ hai phương trình: x·5 = T − 30 ; 3x + 3 = T − 33  →  5x + 30 = 3x + 36  →  x = 3, T = 45
x11 = F(36 - 30, 5 - 3)
T11 = 5 * x11 + 30
assert x11 == 3 and T11 == 45 and (x11 + 1) * (t2_ - t1_) == T11 - t2_
t = F(t2_)
seq = []
for lan in (3, 4):
    xc = x11 + (lan - 1)                       # nhiệt dung trước lần đổ (theo đơn vị q)
    t = (xc * t + T11) / (xc + 1)
    seq.append(t)
assert seq[0] == 35 and seq[1] == F(255, 7) and vn(seq[1]) == "36{,}4"
Q.append(sa(
    "<p>Bạn Bình làm thí nghiệm: một nhiệt lượng kế chứa nước ở $25\\ ^\\circ\\text{C}$. Bình lần lượt đổ vào đó từng ca nước "
    "nóng giống hệt nhau (cùng khối lượng, cùng nhiệt độ), mỗi lần đổ đều chờ cân bằng nhiệt rồi đo nhiệt độ. Sau ca thứ nhất, "
    "nhiệt độ trong bình là $30\\ ^\\circ\\text{C}$; sau ca thứ hai là $33\\ ^\\circ\\text{C}$. Bỏ qua trao đổi nhiệt với môi "
    "trường; nước không tràn ra ngoài. Sau ca thứ tư, nhiệt độ trong bình là bao nhiêu $^\\circ\\text{C}$? "
    "<em>Làm tròn đến một chữ số thập phân.</em></p>",
    vt(seq[1]),
    "<p>Gọi $q$ là nhiệt dung của một ca nước ($q=mc$), $C$ là nhiệt dung của bình cùng nước ban đầu, $T$ là nhiệt độ nước "
    "nóng.</p>"
    "<p>Ca 1: $C(30-25)=q(T-30)$. Ca 2: $(C+q)(33-30)=q(T-33)$.</p>"
    "<p>Đặt $x=\\dfrac{C}{q}$: $5x=T-30$ và $3x+3=T-33$. Trừ vế: $2x=6$, $x=3$, $T=45\\ ^\\circ\\text{C}$.</p>"
    "<p>Ca 3: $(3+2)(t_3-33)=45-t_3$ nên $t_3=35\\ ^\\circ\\text{C}$.</p>"
    "<p>Ca 4: $(3+3)(t_4-35)=45-t_4$ nên $7t_4=255$, $t_4\\approx36{,}4\\ ^\\circ\\text{C}$. Đáp số: <strong>36,4</strong>.</p>"
    "<p>Bẫy: tưởng mỗi ca làm tăng nhiệt độ giảm đều ($5;\\ 3;\\ 1\\ldots$) sẽ ra $34$ rồi $33$ — vô lí vì nước nóng $45\\ ^\\circ\\text{C}$ "
    "luôn làm bình nóng thêm.</p>",
    T_NH, "bai_tap", "kho"))

# ── Câu 12 · tua-bin gió Bạc Liêu, đọc + nội suy đường công suất · 20,2
duong12 = [(0, 0), (3, 0), (5, 200), (7, 600), (9, 1200), (11, 1600), (14, 1600)]


def P_tb(v):
    for (a, pa), (b, pb) in zip(duong12, duong12[1:]):
        if a <= v <= b:
            return F(pa) + F(pb - pa, b - a) * (v - a)
    raise ValueError(v)


gio = [(8, 5), (10, 8), (6, 11)]
assert sum(h for h, _ in gio) == 24 and P_tb(8) == 900 and P_tb(8) % 200 != 0
A12 = sum(h * P_tb(v) for h, v in gio)          # kWh
assert A12 == 20200 and vt(A12 / 1000) == "20,2"
s_800 = A12 - 10 * (900 - 800)
s_1000 = A12 + 10 * (1000 - 900)
assert (s_800, s_1000) == (19200, 21200)
svg12 = do_thi(14, 1, 2, 1800, 200, lambda y: str(int(y)), "v (m/s)", "P (kW)",
               duong12, [(3, 0), (5, 200), (7, 600), (9, 1200), (11, 1600)],
               "Đường công suất của tua-bin gió: công suất P bằng 0 khi tốc độ gió dưới 3 mét trên giây, tăng dần "
               "qua các điểm đánh dấu tại 5, 7, 9 và 11 mét trên giây rồi giữ không đổi", x0=66)
Q.append(sa(
    "<p>Hình dưới đây là đường công suất (giả định) của một tua-bin gió ở nhà máy điện gió ven biển Bạc Liêu: công suất điện $P$ "
    "mà tua-bin phát ra theo tốc độ gió $v$. Giữa hai điểm đánh dấu liền nhau, đồ thị là đoạn thẳng.</p>" + svg12
    + "<p>Trong một ngày, tốc độ gió tại tua-bin như sau: $8$ giờ gió $5\\ \\text{m/s}$, $10$ giờ gió $8\\ \\text{m/s}$, "
      "$6$ giờ gió $11\\ \\text{m/s}$. Điện năng tua-bin phát ra trong ngày đó là bao nhiêu MWh "
      "($1\\ \\text{MWh}=1000\\ \\text{kWh}$)? <em>Làm tròn đến một chữ số thập phân.</em></p>",
    vt(A12 / 1000),
    "<p>Đọc đồ thị: $v=5\\ \\text{m/s}$ → $P=200\\ \\text{kW}$; $v=11\\ \\text{m/s}$ → $P=1600\\ \\text{kW}$.</p>"
    "<p>$v=8\\ \\text{m/s}$ nằm giữa hai điểm $(7;\\ 600)$ và $(9;\\ 1200)$, đồ thị thẳng nên $P$ là trung bình: "
    "$\\dfrac{600+1200}{2}=900\\ \\text{kW}$.</p>"
    "<p>$A=8\\cdot200+10\\cdot900+6\\cdot1600=1600+9000+9600=20\\,200\\ \\text{kWh}=20{,}2\\ \\text{MWh}$. "
    "Đáp số: <strong>20,2</strong>.</p>"
    "<p>Bẫy: đọc $P(8)$ theo vạch lưới gần nhất ($800$ hoặc $1000\\ \\text{kW}$) sẽ ra $19{,}2$ hoặc $21{,}2\\ \\text{MWh}$.</p>",
    T_NL, "bai_tap", "trung-binh"))

# ══════════════════════════ kiểm chung ══════════════════════════
assert [q["type"] for q in Q] == ["multiple_choice"] * 5 + ["true_false"] * 4 + ["short_answer"] * 3
assert {q["answer"] for q in Q[:5]} == {0, 1, 2, 3}
mau = ["".join("Đ" if s["answer"] else "S" for s in q["statements"]) for q in Q[5:9]]
assert len(set(mau)) == 4, mau
for q in Q:
    assert q["topic"] in TOPICS and q["form"] in ("bai_tap", "ly_thuyet") and q["difficulty"] in ("de", "trung-binh", "kho")
    texts = [q["question"], q["explanation"]] + q.get("options", []) + [s["text"] for s in q.get("statements", [])]
    for s in texts:
        assert s.count("$") % 2 == 0, s
        assert not any(ord(ch) < 32 and ch not in "\n" for ch in s), s
        for seg in s.split("$")[1::2]:
            assert "<" not in seg and ">" not in seg, seg
    if "<svg" in q["question"]:
        assert "#38bdf8" not in q["question"] and "#fb923c" not in q["question"] and "#34d399" not in q["question"]

bundle = {
    "schema": "thachlab.lesson-bundle/v1",
    "theory_html": "",
    "worked_examples": [],
    "exam": {
        "title": "Đề luyện số 1 — phong cách đề HSG TP.HCM",
        "topic": T_CD,
        "difficulty": "kho",
        "duration_minutes": 45,
        "subject_code": "hsg-vat-ly",
        "questions": Q,
    },
}
out = Path(__file__).with_name("bundle.json")
out.write_text(json.dumps(bundle, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print("ghi", out, len(Q), "câu; đáp án:",
      ["ABCD"[q["answer"]] if q["type"] == "multiple_choice" else
       ("".join("Đ" if s["answer"] else "S" for s in q["statements"]) if q["type"] == "true_false" else q["answer"])
       for q in Q])
