# -*- coding: utf-8 -*-
"""Đề luyện số 2 — phong cách đề HSG KHTN 9 TP.HCM, chỉ CƠ – QUANG – ĐIỆN — sinh bundle.json
(12 câu tự chấm: 5 Phần I, 4 Phần II, 3 Phần III; 4 câu cơ, 4 câu quang, 4 câu điện).
Bối cảnh mới, không trùng Đề luyện số 1 (bài 235). Số liệu tự đặt, tính bằng Python + assert;
mỗi phương án nhiễu ứng với một cách sai cụ thể. Hình inline SVG (nét currentColor, chữ ≥14).
Chạy: python3 content/hsg9/luyen-de-02-tphcm/sinh.py"""
import json
import math
from fractions import Fraction as F
from pathlib import Path

T_CD = "Chuyển động và đồ thị quãng đường"
T_AC = "Áp suất chất lỏng và lực đẩy Archimedes"
T_DB = "Đòn bẩy và mômen lực"
T_GP = "Gương phẳng và sự phản xạ ánh sáng"
T_TK = "Thấu kính hội tụ và kính lúp"
T_BT = "Bóng tối và sự truyền thẳng ánh sáng"
T_MD = "Đoạn mạch nối tiếp, song song"
T_DN = "Điện năng và công suất điện"
T_DD = "Điện trở dây dẫn"
TOPICS = (T_CD, T_AC, T_DB, T_GP, T_TK, T_BT, T_MD, T_DN, T_DD)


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



def do_thi_nhieu(xmax, xstep, ymax, ystep, xtitle, ytitle, duongs, aria, x0=56, x1=380, y1=34, y0=236):
    """Đồ thị nhiều đường gấp khúc (mỗi đường: (điểm, màu, nhãn, (x_nhãn, y_nhãn), nét đứt?))."""
    W, H = 400, y0 + 50

    def px(x):
        return x0 + x / xmax * (x1 - x0)

    def py(y):
        return y0 - y / ymax * (y0 - y1)

    g = []
    nx, ny = round(xmax / xstep), round(ymax / ystep)
    for i in range(1, nx + 1):
        X = px(i * xstep)
        g.append(f'<line x1="{X:.1f}" y1="{y0}" x2="{X:.1f}" y2="{y1}" stroke="currentColor" stroke-width="1" opacity="0.18"/>')
    for j in range(1, ny + 1):
        Y = py(j * ystep)
        g.append(f'<line x1="{x0}" y1="{Y:.1f}" x2="{x1}" y2="{Y:.1f}" stroke="currentColor" stroke-width="1" opacity="0.18"/>')
    g.append(f'<line x1="{x0}" y1="{y0}" x2="{x1 + 10}" y2="{y0}" stroke="currentColor" stroke-width="1.6"/>')
    g.append(f'<line x1="{x0}" y1="{y0}" x2="{x0}" y2="{y1 - 14}" stroke="currentColor" stroke-width="1.6"/>')
    g.append(f'<path d="M{x1 + 3} {y0 - 4} L{x1 + 10} {y0} L{x1 + 3} {y0 + 4}" fill="none" stroke="currentColor" stroke-width="1.6"/>')
    g.append(f'<path d="M{x0 - 4} {y1 - 7} L{x0} {y1 - 14} L{x0 + 4} {y1 - 7}" fill="none" stroke="currentColor" stroke-width="1.6"/>')
    for i in range(1, nx + 1):
        g.append(f'<text x="{px(i * xstep):.1f}" y="{y0 + 19}" font-size="17" fill="currentColor" text-anchor="middle">{i * xstep}</text>')
    for j in range(1, ny + 1):
        g.append(f'<text x="{x0 - 6}" y="{py(j * ystep) + 5:.1f}" font-size="17" fill="currentColor" text-anchor="end">{j * ystep}</text>')
    g.append(f'<text x="{x0 - 6}" y="{y0 + 19}" font-size="17" fill="currentColor" text-anchor="end">0</text>')
    g.append(f'<text x="{x1 + 10}" y="{y0 + 40}" font-size="17" font-weight="700" fill="currentColor" text-anchor="end">{xtitle}</text>')
    g.append(f'<text x="{x0 + 10}" y="{y1 - 16}" font-size="17" font-weight="700" fill="currentColor">{ytitle}</text>')
    for pts, mau, nhan, (lx, ly), dut in duongs:
        p = " ".join(f"{px(x):.1f},{py(y):.1f}" for x, y in pts)
        dash = ' stroke-dasharray="7 5"' if dut else ""
        g.append(f'<polyline points="{p}" fill="none" stroke="{mau}" stroke-width="2.6" stroke-linejoin="round"{dash}/>')
        for x, y in pts:
            g.append(f'<circle cx="{px(x):.1f}" cy="{py(y):.1f}" r="3.5" fill="{mau}"/>')
        g.append(f'<text x="{px(lx):.1f}" y="{py(ly):.1f}" font-size="18" font-weight="700" fill="{mau}">{nhan}</text>')
    return (f'<svg viewBox="0 0 {W} {H}" width="400" style="max-width:100%;height:auto;display:block;margin:8px auto" '
            f'role="img" aria-label="{aria}">' + "".join(g) + "</svg>")


def dien_tro(x, y, w=46, h=16, nhan="", duoi=False):
    ty = y + h / 2 + 18 if duoi else y - h / 2 - 7
    return (f'<rect x="{x}" y="{y - h / 2}" width="{w}" height="{h}" fill="none" stroke="currentColor" stroke-width="1.8"/>'
            f'<text x="{x + w / 2}" y="{ty}" font-size="18" font-weight="700" fill="currentColor" text-anchor="middle">{nhan}</text>')


def day(*pts):
    p = " ".join(f"{x},{y}" for x, y in pts)
    return f'<polyline points="{p}" fill="none" stroke="currentColor" stroke-width="1.8"/>'


Q = []

# ══════════════════════════ PHẦN I — 5 câu trắc nghiệm ══════════════════════════

# ── Câu 1 · chuyển động tròn trên đường chạy, số lần vượt · đáp án B
C1_vong, vA, vB, t1 = 400, F(5), F(7, 2), 20 * 60
lech = (vA - vB) * t1 / C1_vong                      # số vòng An hơn Bình
assert lech == F(9, 2)
dung1 = math.floor(lech)                             # 4 lần
s_tron = math.ceil(lech)                             # 5
s_vongAn = vA * t1 / C1_vong                         # 15
s_nguoc = math.floor((vA + vB) * t1 / C1_vong)       # 25 (lần gặp nếu chạy ngược chiều)
assert (dung1, s_tron, s_vongAn, s_nguoc) == (4, 5, 15, 25)
Q.append(mc(
    "<p>Sáng Chủ nhật, An và Bình chạy bộ trên đường chạy vòng dài $400\\ \\text{m}$ của một sân vận động. Hai bạn xuất phát "
    "cùng lúc, cùng một vạch, chạy cùng chiều; An chạy đều với tốc độ $5\\ \\text{m/s}$, Bình chạy đều với tốc độ "
    "$3{,}5\\ \\text{m/s}$.</p><p>Trong $20$ phút đầu, An vượt qua Bình (không tính lúc xuất phát) bao nhiêu lần?</p>",
    ["$5$ lần.", "$4$ lần.", "$15$ lần.", "$25$ lần."],
    1,
    "<p>Mỗi lần An vượt Bình thì An phải chạy hơn Bình đúng thêm một vòng $400\\ \\text{m}$.</p>"
    "<p>Trong $20\\ \\text{phút}=1200\\ \\text{s}$, An chạy hơn Bình: $(5-3{,}5)\\cdot1200=1800\\ \\text{m}$, "
    "tức $\\dfrac{1800}{400}=4{,}5$ vòng.</p>"
    "<p>An mới hơn Bình được $4$ vòng trọn (vòng thứ năm còn thiếu nửa vòng) nên An vượt Bình $4$ lần. Đáp án B.</p>",
    T_CD, "bai_tap", "trung-binh",
    {"A": "Làm tròn 4,5 vòng lên 5 — lần thứ năm chưa xảy ra vì An mới hơn Bình nửa vòng.",
     "C": "Lấy số vòng An chạy được (6000 m : 400 m = 15), không phải số vòng An hơn Bình.",
     "D": "Dùng tốc độ tổng 5 + 3,5 như khi hai bạn chạy ngược chiều (25,5 → 25 lần gặp)."}))

# ── Câu 2 · gương quay, tia phản xạ quay gấp đôi · đáp án D
# tia tới nằm ngang; gương nghiêng 45° cho tia phản xạ thẳng đứng; muốn tia phản xạ lệch 30° so với phương đứng
quay_tia = 30
quay_guong = F(quay_tia, 2)
assert quay_guong == 15
Q.append(mc(
    "<p>Bạn Cúc chiếu một tia laser theo phương nằm ngang vào một gương phẳng nhỏ. Gương được đặt sao cho tia phản xạ "
    "hướng thẳng đứng lên trần nhà. Giữ nguyên tia tới, bạn Cúc xoay gương quanh một trục nằm trên mặt gương và vuông góc "
    "với mặt phẳng chứa tia tới và tia phản xạ.</p>"
    "<p>Để tia phản xạ hợp với phương thẳng đứng một góc $30^\\circ$ thì phải xoay gương một góc bằng</p>",
    ["$30^\\circ$.", "$7{,}5^\\circ$.", "$60^\\circ$.", "$15^\\circ$."],
    3,
    "<p>Tia tới giữ nguyên. Khi gương quay góc $\\alpha$ thì pháp tuyến cũng quay góc $\\alpha$, góc tới thay đổi "
    "$\\alpha$, nên góc giữa tia tới và tia phản xạ (bằng hai lần góc tới) thay đổi $2\\alpha$: "
    "<strong>tia phản xạ quay một góc $2\\alpha$</strong>.</p>"
    "<p>Muốn tia phản xạ quay $30^\\circ$ (từ phương thẳng đứng): $2\\alpha=30^\\circ\\Rightarrow\\alpha=15^\\circ$. "
    "Xoay theo chiều nào cũng cần $15^\\circ$. Đáp án D.</p>",
    T_GP, "bai_tap", "de",
    {"A": "Quên quy tắc tia phản xạ quay gấp đôi góc quay của gương.",
     "B": "Chia hai hai lần (30° : 4).",
     "C": "Nhân đôi góc 30° thay vì chia đôi (nhầm chiều của quy tắc tia phản xạ quay gấp đôi gương)."}))

# ── Câu 3 · mạch hỗn hợp, số chỉ ampe kế nhánh · đáp án A
U3, R1, R2, R3 = 12, F(6), F(12), F(6)
R23 = R2 * R3 / (R2 + R3)
I3m = U3 / (R1 + R23)
I2 = I3m * R23 / R2
assert (R23, I3m, I2) == (4, F(6, 5), F(2, 5))
I3 = I3m - I2
s_sai = F(U3) / R2                                   # 1 A: đặt cả 12 V lên R2
assert I3 == F(4, 5) and s_sai == 1
Q.append(mc(
    "<p>Bạn An lắp một đoạn mạch gồm điện trở $R_1=6\\ \\Omega$ mắc nối tiếp với cụm hai điện trở $R_2=12\\ \\Omega$ và "
    "$R_3=6\\ \\Omega$ mắc song song. Một ampe kế (điện trở không đáng kể) mắc nối tiếp với $R_2$ trong nhánh của nó. "
    "Đặt vào hai đầu đoạn mạch hiệu điện thế không đổi $12\\ \\text{V}$.</p><p>Số chỉ của ampe kế là</p>",
    ["$0{,}4\\ \\text{A}$.", "$0{,}8\\ \\text{A}$.", "$1{,}2\\ \\text{A}$.", "$1{,}0\\ \\text{A}$."],
    0,
    "<p>$R_{23}=\\dfrac{12\\cdot6}{12+6}=4\\ \\Omega$; $R=6+4=10\\ \\Omega$; "
    "$I=\\dfrac{12}{10}=1{,}2\\ \\text{A}$.</p>"
    "<p>$U_{23}=1{,}2\\cdot4=4{,}8\\ \\text{V}$; ampe kế chỉ $I_2=\\dfrac{4{,}8}{12}=0{,}4\\ \\text{A}$. Đáp án A.</p>",
    T_MD, "bai_tap", "de",
    {"B": "Đó là dòng qua R3 (4,8 : 6), không phải nhánh có ampe kế.",
     "C": "Đó là dòng mạch chính.",
     "D": "Đặt cả 12 V lên R2, quên phần hiệu điện thế trên R1."}))

# ── Câu 4 · tỉ trọng kế ống nghiệm, vạch chia · đáp án C
h_nuoc, rho_n, rho_m = F(10), 1000, 1200
h_muoi = h_nuoc * rho_n / rho_m                      # chìm ít hơn trong chất lỏng nặng hơn
assert vn(h_muoi) == "8{,}3"
s_thuan = h_nuoc * rho_m / rho_n                     # 12
s_kc = h_nuoc - h_muoi                               # 1,7
s_tru = h_nuoc - 2                                   # 8 (trừ tuyến tính)
o4 = [s_thuan, s_kc, h_muoi, s_tru]
assert [vn(x) for x in o4] == ["12", "1{,}7", "8{,}3", "8"]
Q.append(mc(
    "<p>Để đo khối lượng riêng của nước muối dùng muối dưa, bạn Bình tự làm một <em>tỉ trọng kế</em>: một ống nghiệm hình trụ "
    "có ít bi chì ở đáy, thả vào chất lỏng thì ống nổi thẳng đứng. Thả vào nước nguyên chất (khối lượng riêng "
    "$1000\\ \\text{kg/m}^3$), phần ống chìm trong nước dài $10\\ \\text{cm}$ tính từ đáy ống; bạn Bình đánh dấu vạch "
    "&laquo;$1000$&raquo; tại mặt nước. Bỏ qua bề dày đáy ống.</p>"
    "<p>Vạch &laquo;$1200$&raquo; (ứng với chất lỏng có khối lượng riêng $1200\\ \\text{kg/m}^3$) phải đánh cách đáy ống</p>",
    [f"${vn(x)}\\ \\text{{cm}}$." for x in o4],
    2,
    "<p>Ống nổi nên lực đẩy Archimedes luôn bằng trọng lượng ống: $d\\cdot S\\cdot h=P$ không đổi, suy ra $D\\cdot h$ "
    "không đổi (chiều sâu chìm tỉ lệ <strong>nghịch</strong> với khối lượng riêng).</p>"
    "<p>$1200\\cdot h=1000\\cdot10\\Rightarrow h=\\dfrac{10\\,000}{1200}\\approx8{,}3\\ \\text{cm}$. Đáp án C.</p>"
    "<p>Chất lỏng càng nặng, ống càng nổi cao: vạch số lớn nằm <em>dưới</em> vạch $1000$.</p>",
    T_AC, "bai_tap", "trung-binh",
    {"A": "Cho độ chìm tỉ lệ thuận với khối lượng riêng (10 · 1,2).",
     "B": "Tính khoảng cách giữa hai vạch 1000 và 1200 (10 − 8,3), không phải khoảng cách từ đáy.",
     "D": "Trừ tuyến tính: khối lượng riêng tăng 20% thì bớt 2 cm."}))

# ── Câu 5 · kính lúp, độ phóng đại ảnh ảo · đáp án A
G5 = 5
f5 = F(25, G5)
d5 = F(3)
d5p = d5 * f5 / (f5 - d5)                            # ảnh ảo
k5 = d5p / d5
assert (f5, d5p, k5) == (5, F(15, 2), F(5, 2))
o5 = [k5, F(G5), f5 / d5, 1 / k5]
assert [vn(x) for x in o5] == ["2{,}5", "5", "1{,}7", "0{,}4"]
Q.append(mc(
    "<p>Bạn Cúc dùng một kính lúp có ghi &laquo;$5\\text{x}$&raquo; để quan sát con kiến. Biết số bội giác của kính lúp "
    "$G=\\dfrac{25}{f}$ với $f$ là tiêu cự tính bằng xentimét. Con kiến đặt vuông góc với trục chính, cách kính "
    "$3\\ \\text{cm}$.</p><p>Ảnh của con kiến qua kính lớn gấp bao nhiêu lần con kiến?</p>",
    [f"${vn(x)}$ lần." for x in o5],
    0,
    "<p>$f=\\dfrac{25}{5}=5\\ \\text{cm}$; vật ở trong khoảng tiêu cự ($3\\lt 5$) nên ảnh ảo, cùng chiều, lớn hơn vật.</p>"
    "<p>Từ hai cặp tam giác đồng dạng (hoặc công thức $\\dfrac1f=\\dfrac1d-\\dfrac1{d'}$ cho ảnh ảo): "
    "$\\dfrac15=\\dfrac13-\\dfrac1{d'}\\Rightarrow d'=7{,}5\\ \\text{cm}$.</p>"
    "<p>Ảnh lớn gấp $\\dfrac{d'}{d}=\\dfrac{7{,}5}{3}=2{,}5$ lần. Đáp án A.</p>"
    "<p>Số bội giác $5$ là đại lượng khác (so góc trông), không phải độ phóng đại ảnh ở vị trí bất kì.</p>",
    T_TK, "bai_tap", "kho",
    {"B": "Nhầm số bội giác G = 5 với độ phóng đại ảnh.",
     "C": "Lấy tỉ số f : d = 5 : 3.",
     "D": "Lấy ngược tỉ số d : d' (ảnh nhỏ hơn vật — mâu thuẫn với ảnh ảo qua kính lúp)."}))

# ══════════════════════════ PHẦN II — 4 câu đúng/sai ══════════════════════════

# ── Câu 6 · khoá K đóng/mở, tìm ẩn bằng phương trình bậc hai · Đ S Đ S
U6, R2_6, Im, Id = 12, F(12), F(3, 2), F(2)
# K mở: R0 + R1 = U/Im = 8 ; K đóng: R0 + R1*R2/(R1+R2) = U/Id = 6  →  R1² − 2R1 − 24 = 0
nghiem = [x for x in range(1, 50) if F(x) * x - 2 * x - 24 == 0]
assert nghiem == [6]
R1_6 = F(6)
R0_6 = U6 / Im - R1_6
assert R0_6 == 2 and U6 / (R0_6 + R1_6 * R2_6 / (R1_6 + R2_6)) == Id
U1_mo = Im * R1_6
R12 = R1_6 * R2_6 / (R1_6 + R2_6)
I1_dong = Id * R12 / R1_6
ti_so_P = (U6 * Id) / (U6 * Im)
assert U1_mo == 9 and R12 == 4 and I1_dong == F(4, 3) and ti_so_P == F(4, 3)
svg6 = ('<svg viewBox="0 0 400 160" width="400" style="max-width:100%;height:auto;display:block;margin:8px auto" role="img" '
        'aria-label="Sơ đồ mạch: cực dương nối qua ampe kế, điện trở R0 tới nút M; giữa M và N có hai nhánh song song: nhánh trên '
        'là R1, nhánh dưới gồm khoá K và R2; N nối về cực âm">'
        + day((20, 40), (58, 40)) + day((82, 40), (110, 40))
        + '<circle cx="70" cy="40" r="12" fill="none" stroke="currentColor" stroke-width="1.8"/>'
        + '<text x="70" y="45" font-size="17" font-weight="700" fill="currentColor" text-anchor="middle">A</text>'
        + dien_tro(110, 40, nhan="R₀") + day((156, 40), (210, 40), (245, 40))
        + dien_tro(245, 40, nhan="R₁") + day((291, 40), (340, 40), (380, 40))
        + day((210, 40), (210, 115), (222, 115))
        + '<circle cx="225" cy="115" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/>'
        + '<line x1="227" y1="113" x2="256" y2="97" stroke="currentColor" stroke-width="1.8"/>'
        + '<circle cx="260" cy="115" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/>'
        + '<text x="243" y="92" font-size="18" font-weight="700" fill="currentColor" text-anchor="middle">K</text>'
        + day((263, 115), (275, 115)) + dien_tro(275, 115, nhan="R₂", duoi=True) + day((321, 115), (340, 115), (340, 40))
        + '<circle cx="210" cy="40" r="3.5" fill="currentColor"/><circle cx="340" cy="40" r="3.5" fill="currentColor"/>'
        + '<text x="210" y="28" font-size="17" fill="currentColor" text-anchor="middle">M</text>'
        + '<text x="340" y="28" font-size="17" fill="currentColor" text-anchor="middle">N</text>'
        + '<circle cx="20" cy="40" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/>'
        + '<circle cx="380" cy="40" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/>'
        + '<text x="20" y="66" font-size="19" font-weight="700" fill="currentColor" text-anchor="middle">+</text>'
        + '<text x="380" y="66" font-size="19" font-weight="700" fill="currentColor" text-anchor="middle">−</text>'
        + "</svg>")
Q.append(tf(
    "<p>Bạn An làm thí nghiệm với mạch điện như hình. Hiệu điện thế giữa hai cực luôn bằng $12\\ \\text{V}$; "
    "$R_2=12\\ \\Omega$; $R_0$ và $R_1$ chưa biết; ampe kế và dây nối có điện trở không đáng kể.</p>" + svg6
    + "<p>Khi khoá K mở, ampe kế chỉ $1{,}5\\ \\text{A}$. Khi khoá K đóng, ampe kế chỉ $2{,}0\\ \\text{A}$.</p>",
    [{"text": "Khi K mở, hiệu điện thế giữa hai đầu $R_1$ là $9\\ \\text{V}$.", "answer": True},
     {"text": "Điện trở $R_0=4\\ \\Omega$.", "answer": False},
     {"text": "Khi đóng K, cường độ dòng điện qua $R_1$ nhỏ hơn so với khi K mở.", "answer": True},
     {"text": "Công suất tiêu thụ của cả mạch khi K đóng lớn gấp $1{,}5$ lần khi K mở.", "answer": False}],
    "<p>K mở: $R_0+R_1=\\dfrac{12}{1{,}5}=8\\ \\Omega$. K đóng: $R_0+\\dfrac{12R_1}{R_1+12}=\\dfrac{12}{2}=6\\ \\Omega$.</p>"
    "<p>Trừ hai phương trình: $R_1-\\dfrac{12R_1}{R_1+12}=2\\Rightarrow\\dfrac{R_1^2}{R_1+12}=2"
    "\\Rightarrow R_1^2-2R_1-24=0\\Rightarrow R_1=6\\ \\Omega$ (loại nghiệm $-4$); $R_0=2\\ \\Omega$.</p>"
    "<p>a) Đúng: $U_1=1{,}5\\cdot6=9\\ \\text{V}$.</p>"
    "<p>b) Sai: $R_0=2\\ \\Omega$ ($4\\ \\Omega$ là $R_{12}$ khi K đóng).</p>"
    "<p>c) Đúng: K đóng, $R_{12}=\\dfrac{6\\cdot12}{18}=4\\ \\Omega$, $U_{12}=2\\cdot4=8\\ \\text{V}$, "
    "$I_1=\\dfrac86\\approx1{,}33\\ \\text{A}\\lt 1{,}5\\ \\text{A}$ — dòng mạch chính tăng $0{,}5\\ \\text{A}$ làm $R_0$ chiếm nhiều hiệu điện thế hơn; "
    "$R_2$ nhận $\\dfrac{8}{12}\\approx0{,}67\\ \\text{A}$, còn dòng qua $R_1$ giảm.</p>"
    "<p>d) Sai: $P=UI$ với $U$ không đổi nên tỉ số bằng $\\dfrac{2}{1{,}5}\\approx1{,}33$ lần.</p>",
    T_MD, "bai_tap", "kho",
    {"0": "U1 = 1,5 · 6 = 9 V.",
     "1": "R0 = 2 Ω; 4 Ω là điện trở cụm R1 ∥ R2.",
     "2": "I1 = 8/6 ≈ 1,33 A < 1,5 A.",
     "3": "U không đổi nên P tỉ lệ với I: 2/1,5 ≈ 1,33 lần, không phải 1,5."}))

# ── Câu 7 · đồ thị quãng đường – thời gian hai xe · S Đ Đ S
An7 = [(0, 0), (30, 6), (40, 6), (60, 10)]           # phút, km
Bo7 = [(20, 0), (40, 10)]
v_tb7 = F(10) / F(60, 60)
v_cuoi7 = F(10 - 6) / F(20, 60)
vBo = F(10) / F(20, 60)
t_gap = 20 + F(6) / vBo * 60                         # phút: bố tới km 6
assert v_tb7 == 10 and v_cuoi7 == 12 and vBo == 30 and t_gap == 32 and 30 <= t_gap <= 40
svg7 = do_thi_nhieu(60, 10, 10, 2, "t (phút)", "s (km)",
                    [(An7, RUST, "An", (44, 4.6), False), (Bo7, NAVY, "Bố", (28.5, 8.2), True)],
                    "Đồ thị quãng đường theo thời gian: đường An đi từ gốc lên 6 km ở phút 30, nằm ngang đến phút 40, "
                    "rồi lên 10 km ở phút 60; đường nét đứt của bố đi từ 0 km ở phút 20 lên 10 km ở phút 40")
Q.append(tf(
    "<p>Lúc 7 giờ, An đạp xe từ nhà đến trường, dọc đường ghé một nhà sách. Lúc 7 giờ 20 phút, bố An chạy xe máy từ nhà "
    "đến cơ quan, đi cùng con đường và cơ quan ở ngay cạnh trường. Hình bên là đồ thị quãng đường $s$ (tính từ nhà) theo "
    "thời gian $t$ (tính từ 7 giờ) của hai người; các điểm đánh dấu nằm đúng trên mắt lưới.</p>" + svg7,
    [{"text": "Tốc độ trung bình của An trên cả quãng đường từ nhà đến trường là $12\\ \\text{km/h}$.", "answer": False},
     {"text": "Bố đuổi kịp An khi An đang dừng ở nhà sách.", "answer": True},
     {"text": "Bố đến nơi sớm hơn An $20$ phút.", "answer": True},
     {"text": "Trên đoạn từ nhà sách đến trường, An đạp xe với tốc độ $10\\ \\text{km/h}$.", "answer": False}],
    "<p>Đọc đồ thị: An đi $6\\ \\text{km}$ trong $30$ phút, dừng ở nhà sách từ phút $30$ đến phút $40$, "
    "đi tiếp $4\\ \\text{km}$ đến trường lúc phút $60$. Bố đi $10\\ \\text{km}$ từ phút $20$ đến phút $40$.</p>"
    "<p>a) Sai: tốc độ trung bình tính cả thời gian dừng: $\\dfrac{10\\ \\text{km}}{1\\ \\text{h}}=10\\ \\text{km/h}$ "
    "($12\\ \\text{km/h}$ là tốc độ lúc An đang đạp).</p>"
    "<p>b) Đúng: bố đi với $\\dfrac{10}{1/3}=30\\ \\text{km/h}$, tới km thứ $6$ sau $\\dfrac{6}{30}\\ \\text{h}=12$ phút, "
    "tức lúc phút $32$ — khi đó An đang dừng ở nhà sách (phút $30$ đến $40$). Trên hình, đường của bố cắt đoạn nằm ngang.</p>"
    "<p>c) Đúng: bố đến lúc phút $40$, An đến lúc phút $60$.</p>"
    "<p>d) Sai: $\\dfrac{4\\ \\text{km}}{20\\ \\text{phút}}=\\dfrac{4}{1/3}=12\\ \\text{km/h}$.</p>",
    T_CD, "bai_tap", "trung-binh",
    {"0": "Tốc độ TB tính cả 10 phút dừng: 10 km / 1 h = 10 km/h.",
     "1": "Bố tới km 6 lúc phút 32, An dừng ở km 6 từ phút 30 đến 40.",
     "2": "Bố đến phút 40, An đến phút 60.",
     "3": "4 km trong 20 phút = 12 km/h."}))

# ── Câu 8 · vật – màn cố định, hai vị trí thấu kính · Đ Đ S S
L8, l8 = 90, 30
f8 = F(L8 * L8 - l8 * l8, 4 * L8)
d1, d2 = F(L8 - l8, 2), F(L8 + l8, 2)
assert f8 == 20 and (d1, d2) == (30, 60)
assert 1 / d1 + 1 / (L8 - d1) == 1 / f8 and 1 / d2 + 1 / (L8 - d2) == 1 / f8
k1, k2 = (L8 - d1) / d1, (L8 - d2) / d2
assert (k1, k2) == (2, F(1, 2)) and 70 < 4 * f8
Q.append(tf(
    "<p>Trong giờ thực hành, bạn Bình đặt một vật sáng AB và một màn ảnh cố định, cách nhau $90\\ \\text{cm}$, vật vuông góc với "
    "trục chính của một thấu kính hội tụ đặt giữa vật và màn. Dịch chuyển thấu kính, bạn Bình thấy có hai vị trí của thấu "
    "kính cho ảnh rõ nét trên màn, hai vị trí này cách nhau $30\\ \\text{cm}$.</p>",
    [{"text": "Tiêu cự của thấu kính là $20\\ \\text{cm}$.", "answer": True},
     {"text": "Ở vị trí thấu kính gần vật hơn, ảnh trên màn cao gấp $2$ lần vật.", "answer": True},
     {"text": "Ở vị trí thấu kính gần màn hơn, ảnh trên màn lớn hơn vật.", "answer": False},
     {"text": "Nếu dời màn lại gần để khoảng cách vật – màn còn $70\\ \\text{cm}$ thì vẫn tìm được vị trí của thấu kính cho "
              "ảnh rõ nét trên màn.", "answer": False}],
    "<p>Ảnh thật trên màn: $d+d'=90$. Do tính thuận nghịch của chiều truyền ánh sáng, hai vị trí đối xứng: "
    "vị trí 1 có $d_1=d_2'$, vị trí 2 có $d_2=d_1'$. Hai vị trí cách nhau $30\\ \\text{cm}$ nên "
    "$d_1'-d_1=30$, $d_1+d_1'=90$ ⇒ $d_1=30\\ \\text{cm}$, $d_1'=60\\ \\text{cm}$.</p>"
    "<p>a) Đúng: $\\dfrac1f=\\dfrac1{30}+\\dfrac1{60}=\\dfrac1{20}$ ⇒ $f=20\\ \\text{cm}$.</p>"
    "<p>b) Đúng: $\\dfrac{A'B'}{AB}=\\dfrac{d_1'}{d_1}=\\dfrac{60}{30}=2$.</p>"
    "<p>c) Sai: vị trí 2 có $d_2=60$, $d_2'=30$, ảnh bằng $\\dfrac12$ vật (nhỏ hơn vật).</p>"
    "<p>d) Sai: $d+d'=L$, $d\\cdot d'=fL$ ⇒ $d^2-Ld+fL=0$ chỉ có nghiệm khi $L^2\\ge4fL$, tức $L\\ge4f=80\\ \\text{cm}$. "
    "Với $70\\ \\text{cm}\\lt 80\\ \\text{cm}$ không có vị trí nào cho ảnh rõ trên màn.</p>",
    T_TK, "bai_tap", "kho",
    {"0": "d1 = 30, d1' = 60 ⇒ f = 20 cm.",
     "1": "k1 = 60/30 = 2.",
     "2": "Vị trí 2: d = 60, d' = 30 ⇒ ảnh bằng nửa vật.",
     "3": "Cần L ≥ 4f = 80 cm; 70 cm không đủ."}))

# ── Câu 9 · thiết kế bảng hiệu LED · Đ S S Đ
U9, Uled, Iled, n_den, m_day = 12, 3, F(2, 100), 60, 3
R9 = (U9 - m_day * Uled) / Iled
so_day = n_den // m_day
I9 = so_day * Iled
A9 = U9 * I9 * 10 * 30 / 1000                        # kWh
assert R9 == 150 and so_day == 20 and I9 == F(2, 5) and A9 == F(144, 100)
assert n_den * Iled == F(6, 5)                       # số sai 1,2 A ở ý b
Q.append(tf(
    "<p>Câu lạc bộ Vật lí làm bảng hiệu &laquo;CHÀO MỪNG&raquo; gắn ở cổng trường gồm $60$ đèn LED giống nhau, mỗi đèn có số ghi "
    "$3\\ \\text{V} - 20\\ \\text{mA}$, dùng nguồn có hiệu điện thế không đổi $12\\ \\text{V}$. Các đèn được chia thành nhiều dãy "
    "mắc song song vào nguồn; mỗi dãy gồm $3$ đèn mắc nối tiếp với một điện trở hạn dòng $R$ để mọi đèn sáng bình thường. "
    "Bỏ qua điện trở dây nối.</p>",
    [{"text": "Mỗi điện trở hạn dòng có giá trị $R=150\\ \\Omega$.", "answer": True},
     {"text": "Cường độ dòng điện chạy qua nguồn là $1{,}2\\ \\text{A}$.", "answer": False},
     {"text": "Nếu một đèn trong bảng bị hỏng, hở mạch thì cả bảng hiệu tắt.", "answer": False},
     {"text": "Mỗi đêm bảng hiệu sáng $10$ giờ thì trong $30$ đêm nguồn cung cấp điện năng $1{,}44\\ \\text{kWh}$.",
      "answer": True}],
    "<p>a) Đúng: mỗi dãy có dòng $20\\ \\text{mA}$; hiệu điện thế trên $R$ là $12-3\\cdot3=3\\ \\text{V}$; "
    "$R=\\dfrac{3}{0{,}02}=150\\ \\Omega$.</p>"
    "<p>b) Sai: có $\\dfrac{60}{3}=20$ dãy, mỗi dãy $0{,}02\\ \\text{A}$ nên $I=20\\cdot0{,}02=0{,}4\\ \\text{A}$. "
    "Con số $1{,}2\\ \\text{A}$ có được khi coi cả $60$ đèn mắc song song.</p>"
    "<p>c) Sai: đèn hỏng chỉ làm hở dãy chứa nó (3 đèn tắt); $19$ dãy còn lại vẫn nối với nguồn $12\\ \\text{V}$ nên vẫn "
    "sáng bình thường.</p>"
    "<p>d) Đúng: $P=12\\cdot0{,}4=4{,}8\\ \\text{W}$; $A=4{,}8\\cdot10\\cdot30=1440\\ \\text{Wh}=1{,}44\\ \\text{kWh}$.</p>",
    T_DN, "bai_tap", "trung-binh",
    {"0": "U_R = 12 − 9 = 3 V; R = 3/0,02 = 150 Ω.",
     "1": "20 dãy × 0,02 A = 0,4 A; 1,2 A là khi coi 60 đèn song song.",
     "2": "Chỉ dãy chứa đèn hỏng tắt; các dãy khác song song vẫn sáng.",
     "3": "P = 4,8 W; 4,8 · 300 h = 1440 Wh = 1,44 kWh."}))

# ══════════════════════════ PHẦN III — 3 câu trả lời ngắn ══════════════════════════

# ── Câu 10 · xe rùa (đòn bẩy loại 2), lực giới hạn của người
F10, L10, d10, m_thung, g = 250, F(12, 10), F(4, 10), 15, 10
m_max = F10 * L10 / (g * d10)
m_cat = m_max - m_thung
assert m_max == 75 and m_cat == 60
Q.append(sa(
    "<p>Chú Ba dùng xe rùa (xe cút kít một bánh) chở cát ở công trường. Khi nâng hai tay cầm để đẩy xe, xe là một đòn bẩy có "
    "điểm tựa là trục bánh xe. Theo phương nằm ngang, tay cầm cách trục bánh xe $1{,}2\\ \\text{m}$; trọng tâm của thùng xe "
    "và của cát trong thùng đều cách trục bánh xe $0{,}4\\ \\text{m}$. Thùng xe (không có cát) có khối lượng $15\\ \\text{kg}$. "
    "Chú Ba chỉ giữ được lực nâng thẳng đứng tối đa $250\\ \\text{N}$ ở tay cầm.</p>"
    "<p>Hỏi chú Ba chở được tối đa bao nhiêu kilôgam cát mỗi chuyến? Lấy $g=10\\ \\text{N/kg}$.</p>",
    "60",
    "<p>Cân bằng đòn bẩy quanh trục bánh xe: $F\\cdot1{,}2=P\\cdot0{,}4$ ⇒ $P_{\\max}=\\dfrac{250\\cdot1{,}2}{0{,}4}=750\\ \\text{N}$, "
    "tức khối lượng xe và cát tối đa $75\\ \\text{kg}$.</p>"
    "<p>Cát tối đa: $75-15=60\\ \\text{kg}$. Đáp số: <strong>60</strong>.</p>"
    "<p>Bẫy: quên trừ khối lượng thùng xe sẽ ra $75$.</p>",
    T_DB, "bai_tap", "trung-binh"))

# ── Câu 11 · dây nối dài cho máy bơm, hao phí trên dây
rho11, l11, S11 = 1.7e-8, 2 * 50, 1.5e-6
Rd = rho11 * l11 / S11
Rb = 220 ** 2 / 1100
I11 = 220 / (Rb + Rd)
P_hp = I11 ** 2 * Rd
assert abs(Rd - 1.1333) < 1e-3 and Rb == 44 and round(P_hp) == 27 and abs(P_hp - 26.93) < 0.01
s_1soi = (220 / (Rb + Rd / 2)) ** 2 * Rd / 2          # quên dây đôi
s_I5 = 5 ** 2 * Rd                                     # dùng I = P/U
assert round(s_1soi) == 14 and round(s_I5) == 28
Q.append(sa(
    "<p>Nhà bạn An dùng một máy bơm nước loại $220\\ \\text{V} - 1100\\ \\text{W}$ đặt ở bờ ruộng cách ổ điện $50\\ \\text{m}$. "
    "Máy được nối với ổ điện $220\\ \\text{V}$ bằng một sợi dây điện đôi (hai lõi đồng, mỗi lõi dài $50\\ \\text{m}$, tiết diện "
    "$1{,}5\\ \\text{mm}^2$). Điện trở suất của đồng là $1{,}7\\cdot10^{-8}\\ \\Omega\\cdot\\text{m}$. Coi điện trở của máy bơm "
    "không đổi.</p><p>Công suất hao phí do toả nhiệt trên dây nối khi máy bơm chạy là bao nhiêu oát? "
    "<em>Làm tròn đến hàng đơn vị.</em></p>",
    "27",
    "<p>Dòng điện đi ra theo lõi này và về theo lõi kia nên chiều dài dây là $2\\cdot50=100\\ \\text{m}$:</p>"
    "<p>$R_d=\\rho\\dfrac{\\ell}{S}=1{,}7\\cdot10^{-8}\\cdot\\dfrac{100}{1{,}5\\cdot10^{-6}}\\approx1{,}13\\ \\Omega$.</p>"
    "<p>Điện trở máy bơm: $R_b=\\dfrac{220^2}{1100}=44\\ \\Omega$. Dây nối tiếp với máy: "
    "$I=\\dfrac{220}{44+1{,}13}\\approx4{,}87\\ \\text{A}$.</p>"
    "<p>$P_{\\text{hp}}=I^2R_d\\approx4{,}87^2\\cdot1{,}13\\approx27\\ \\text{W}$. Đáp số: <strong>27</strong>.</p>"
    "<p>Bẫy: chỉ tính một lõi $50\\ \\text{m}$ ra khoảng $14\\ \\text{W}$; dùng $I=\\dfrac{1100}{220}=5\\ \\text{A}$ (bỏ qua "
    "sụt áp trên dây) ra khoảng $28\\ \\text{W}$.</p>",
    T_DD, "bai_tap", "kho"))

# ── Câu 12 · bóng người dưới đèn đường, tốc độ đỉnh bóng
H12, h12, v12 = F(48, 10), F(16, 10), F(12, 10)
v_dinh = v12 * H12 / (H12 - h12)
v_dai = v_dinh - v12
assert v_dinh == F(9, 5) and v_dai == F(3, 5)
Q.append(sa(
    "<p>Buổi tối trên phố đi bộ, một bóng đèn nhỏ treo ở đỉnh cột đèn cao $4{,}8\\ \\text{m}$. Bạn Cúc cao $1{,}6\\ \\text{m}$ "
    "đi thẳng ra xa chân cột đèn trên mặt đường nằm ngang với tốc độ không đổi $1{,}2\\ \\text{m/s}$.</p>"
    "<p>Điểm đỉnh đầu của bóng bạn Cúc trên mặt đường chuyển động với tốc độ bao nhiêu mét trên giây?</p>",
    vt(v_dinh),
    "<p>Gọi $x$ là khoảng cách từ chân cột tới Cúc, $y$ là khoảng cách từ chân cột tới đỉnh bóng. Tia sáng từ bóng đèn "
    "sượt qua đỉnh đầu Cúc tới đỉnh bóng; hai tam giác đồng dạng cho $\\dfrac{y-x}{y}=\\dfrac{1{,}6}{4{,}8}=\\dfrac13$ "
    "⇒ $y=1{,}5x$.</p>"
    "<p>$y$ luôn tỉ lệ với $x$ nên tốc độ đỉnh bóng $=1{,}5\\cdot1{,}2=1{,}8\\ \\text{m/s}$. Đáp số: <strong>1,8</strong>.</p>"
    "<p>Bẫy: $0{,}6\\ \\text{m/s}$ là tốc độ bóng <em>dài ra</em> ($y-x=0{,}5x$), không phải tốc độ của đỉnh bóng.</p>",
    T_BT, "bai_tap", "trung-binh"))

# ══════════════════════════ kiểm chung ══════════════════════════
assert [q["type"] for q in Q] == ["multiple_choice"] * 5 + ["true_false"] * 4 + ["short_answer"] * 3
assert {q["answer"] for q in Q[:5]} == {0, 1, 2, 3}
mau = ["".join("Đ" if s["answer"] else "S" for s in q["statements"]) for q in Q[5:9]]
assert len(set(mau)) == 4, mau
mang = {T_CD: "co", T_AC: "co", T_DB: "co", T_GP: "quang", T_TK: "quang", T_BT: "quang",
        T_MD: "dien", T_DN: "dien", T_DD: "dien"}
dem = {k: sum(1 for q in Q if mang[q["topic"]] == k) for k in ("co", "quang", "dien")}
assert dem == {"co": 4, "quang": 4, "dien": 4}, dem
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
        "title": "Đề luyện số 2 — Cơ, Quang, Điện (phong cách đề HSG TP.HCM)",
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
