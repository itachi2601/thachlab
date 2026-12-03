# Clip: sân băng (2/2) — dùng chung cho 2 hộp vi_du (2/12/2026, nhóm B, tự dựng thay quay điện thoại):
#   tn-l10-trondeu-01 (bài 76, đội hình xoay)  +  tn-l10-dd-qd-03 (bài 49, một vòng sân băng).
#   Tách từ "một buổi ở sân băng" (xem sanbang.py): clip này = quỹ đạo vòng kín (động học).
# Số liệu kho:
#   trondeu-01: T = 5 s (mac_dinh), r = 0 / 2 / 4 / 6 m (so_lieu_mau). Quãng đường 1 vòng s = 2πr: 12,6 m (r = 2),
#     37,7 m (r = 6) — tự suy (ghi vào ghi_chu kho). Không chiếu v, ω (bài 49 chưa học ω).
#   dd-qd-03: một vòng sân C = 60 m, t = 20 s, d = 0, v_tb = 3 m/s (so_lieu_mau hàng 1).
# v2 (3/12): Dự đoán đổi ca để không trùng quiz mở bài 76 (định tính "người ngoài nhanh hơn"):
#   hàng quay đúng 1 vòng 5 s; tốc độ người 6 m gấp mấy lần người 4 m? Đáp án: 1,5 lần (37,7 m so với 25,1 m, cùng 5 s;
#   2πr tự suy). Không dùng tỉ số 3 (Câu 5 bài 76: quạt 60/20 cm). Kết quả vẫn chiếu d = 0 (cho bài 49).
# Bẫy (kho dd-qd-03): "d = 0 thì tốc độ trung bình = 0" -> vòng sân 60 m / 20 s = 3 m/s.
# Câu chốt (v3, tự suy, kho không có hàng r = 3 m): người cách tâm 3 m, 1 vòng 5 s -> tốc độ TB?
#   s = 2π·3 ≈ 18,8 m; v_tb ≈ 3,8 m/s (tỉ số 2 với người 6 m, không trùng tỉ số 3 của Câu 5 bài 76).
#   Người 3 m không được gắn số nào trên màn.
from engine import *

DRED = (185, 28, 28); DGREEN = (21, 110, 55); DORANGE = (176, 64, 8); DBLUE = (29, 78, 216); DPURP = (91, 33, 182)
ICE = (226, 240, 250); ICE_D = (148, 186, 214); TRAIL = (251, 146, 60)
CX, CY, PXM = 470, 640, 55                   # tâm quay, px mỗi mét (6 m = 330 px)
RS = [0, 2, 4, 6]
COL = {0: (100, 105, 125), 2: (100, 105, 125), 4: BLUE, 6: PURPLE}
HI = (4, 6)
T0, TQ = 0.6, 5.0                            # cảnh Tiến hành: bắt đầu quay, 1 vòng hết 5 s (đúng T kho)

def pill(d, cx, cy, s, fill, alpha=1.0, size=58):
    pw = tw(d, s, F(size)) + 60
    card(d, (cx - pw / 2, cy - 40, cx + pw / 2, cy + 40), fill=A(fill, alpha), r=38)
    text(d, (cx, cy), s, size, WHITE, alpha=alpha)

def bar(d, y, t, t0, t1, col, a=1.0, x0=140, x1=940):
    """thanh đếm liền (không chia chấm), cao 70 px"""
    p = clamp((t - t0) / (t1 - t0))
    card(d, (x0, y, x1, y + 70), fill=A(WHITE, a), outline=A(GRAY, a), r=35, w=4)
    xe = x0 + (x1 - x0) * (1 - p)
    if xe - x0 > 40: card(d, (x0, y, xe, y + 70), fill=A(col, a), r=35)

def P(r, ph): return (CX + r * PXM * math.cos(ph), CY - r * PXM * math.sin(ph))

def rink(d, a=1.0):
    card(d, (40, 265, 1040, 1010), fill=A(WHITE, a), outline=A(LIGHT, a), w=3)
    d.rounded_rectangle([60, 285, 1020, 990], radius=60, fill=A(ICE, a), outline=A(ICE_D, a), width=4)

def formation(d, ph, a=1.0, hi=HI, dim4=True):
    p0, p6 = P(0, ph), P(6, ph)
    d.line([p0, p6], fill=A((120, 130, 150), a), width=10)          # tay nắm tay: hàng thẳng
    for r in RS:
        x, y = P(r, ph); c = COL[r] if r in hi else (150, 155, 170)
        d.ellipse([x - 28, y - 28, x + 28, y + 28], fill=A(c, a), outline=A(WHITE, a), width=5)

def trail(d, r, ph, a=1.0, w=10):
    if ph <= 0.01: return
    R = r * PXM
    d.arc([CX - R, CY - R, CX + R, CY + R], -math.degrees(ph), 0, fill=A(TRAIL, a), width=w)

def start_mark(d, r, a=1.0):
    x, y = P(r, 0)
    d.line([(x + 34, y - 34), (x + 34, y + 34)], fill=A(DGREEN, a), width=6)

def darrow(d, r, ph, a=1.0):
    p0, p1 = P(r, 0), P(r, ph)
    if math.hypot(p1[0] - p0[0], p1[1] - p0[1]) > 30: arrow(d, p0, p1, A(GREEN, a), w=8, head=22)

def rlabels(d, ph, a=1.0, rs=HI):
    """chú giải màu ở cột phải (không đặt nhãn cạnh người: bị vệt và chấm đè)"""
    for i, r in enumerate(sorted(rs, reverse=True)):
        y = 480 + 85 * i; c = COL.get(r, TEAL) if r in COL and r in HI else TEAL
        d.ellipse([835, y - 24, 883, y + 24], fill=A(c, a), outline=A(WHITE, a), width=4)
        text(d, (900, y), f"{r} m", 55, DBLUE if r == 4 else (DPURP if r == 6 else TEAL), anchor="lm", alpha=a)
    return
    for r in (2, 6):
        x, y = P(r, ph); nx, ny = -math.sin(ph), -math.cos(ph)       # pháp tuyến phía trên đường hàng
        text(d, (x + 62 * nx, y + 62 * ny), f"{r} m", 55, DBLUE if r == 2 else DPURP, alpha=a)

def clock(d, s, a=1.0):
    card(d, (820, 310, 1005, 420), fill=A(NAVY, a), r=24)
    text(d, (912, 365), s, 60, WHITE, alpha=a)

# ---------------- cảnh 1: Dự đoán (K10: không vẽ nút) ----------------
def s_hook(img, d, t, sc):
    M = sc["M"]
    ph = 0.28 * t
    rink(d); formation(d, ph); rlabels(d, ph)
    text(d, (CX, CY + 70), "tâm", 55, INK)
    k = appear(t, M[1] - 0.2, 0.5)
    if k <= 0: return
    y0 = 1045 + (1 - k) * 30
    card(d, (40, y0, 1040, y0 + 545), fill=A(WHITE, k), outline=A(PURPLE, k), w=6)
    pill(d, W / 2, y0 + 65, "DỰ ĐOÁN", PURPLE, k)
    text(d, (W / 2, y0 + 165), "Quay đúng 1 vòng hết 5 s.", 58, INK, alpha=k)
    text(d, (W / 2, y0 + 260), "Tốc độ người 6 m gấp", 60, PURPLE, alpha=k)
    text(d, (W / 2, y0 + 345), "mấy lần người 4 m?", 60, PURPLE, alpha=k)
    bar(d, y0 + 450, t, M[1] + 0.4, sc["T"] - 0.3, PURPLE, k)

# ---------------- cảnh 2: Tiến hành — quay đúng 1 vòng trong 5 s ----------------
def ph_do(t): return 2 * math.pi * clamp((t - T0) / TQ)

def s_do(img, d, t, sc):
    M = sc["M"]
    ph = ph_do(t)
    rink(d)
    for r in HI: start_mark(d, r)
    for r in HI: trail(d, r, ph)
    formation(d, ph); rlabels(d, ph)
    kd = appear(t, M[1], 0.4)
    if kd > 0 and ph < 2 * math.pi - 0.02:
        for r in HI: darrow(d, r, ph, kd)
    clock(d, f"{clamp(t - T0, 0, TQ):.1f} s".replace(".", ","))
    # nhãn ký hiệu ngay lúc hiện
    ks = appear(t, M[0], 0.4)
    card(d, (40, 1040, 1040, 1590), fill=WHITE, outline=LIGHT, w=3)
    d.line([(110, 1120), (230, 1120)], fill=A(TRAIL, ks), width=12)
    text(d, (260, 1120), "quãng đường s", 58, DORANGE, anchor="lm", alpha=ks)
    if kd > 0:
        arrow(d, (110, 1230), (230, 1230), A(GREEN, kd), w=8, head=22)
        text(d, (260, 1230), "độ dịch chuyển d", 58, DGREEN, anchor="lm", alpha=kd)
    kv = appear(t, T0 + TQ, 0.4)
    if kv > 0:
        text(d, (W / 2, 1370), "người 6 m: s = 37,7 m", 58, DPURP, alpha=kv)
        text(d, (W / 2, 1460), "người 4 m: s = 25,1 m", 58, DBLUE, alpha=kv)

# ---------------- cảnh 3: Kết quả ----------------
def s_kq(img, d, t, sc):
    M = sc["M"]
    rink(d)
    for r in HI: start_mark(d, r); trail(d, r, 2 * math.pi)
    formation(d, 0.0); rlabels(d, 0.0)
    q = (t * 0.55) % 1.0                              # chấm chạy lại theo vệt: nhắc quãng đường đã đi
    for r in HI:
        x, y = P(r, 2 * math.pi * q); dot(d, x, y, 13, DORANGE)
    clock(d, "5,0 s")
    k1 = appear(t, 0.4, 0.4)
    card(d, (40, 1040, 1040, 1590), fill=A(WHITE, k1), outline=A(LIGHT, k1), w=3)
    text(d, (W / 2, 1110), "6 m: s = 37,7 m · d = 0", 58, DPURP, alpha=k1)
    text(d, (W / 2, 1200), "4 m: s = 25,1 m · d = 0", 58, DBLUE, alpha=k1)
    ka = appear(t, M[1], 0.45)
    if ka <= 0: return
    pill(d, W / 2, 1380, "ĐÁP ÁN · gấp 1,5 lần", NAVY, ka)

# ---------------- cảnh 4: Rút ra ----------------
def s_rutra(img, d, t, sc):
    M = sc["M"]
    k1 = appear(t, 0.3, 0.45)
    card(d, (40, 265, 1040, 1010), fill=A(WHITE, k1), outline=A(LIGHT, k1), w=3)
    pill(d, W / 2, 340, "RÚT RA", GREEN, k1)
    # hai vòng tròn nhỏ: điểm đầu trùng điểm cuối (d = 0), vệt dài khác nhau (s)
    g = clamp((t - 0.5) / 2.5)
    for cx, R, c in ((330, 80, DBLUE), (700, 170, DPURP)):
        cy = 800
        d.arc([cx - R, cy - R, cx + R, cy + R], -360 * g, 0, fill=A(TRAIL, k1), width=10)
        d.line([(cx + R - 26, cy), (cx + R + 26, cy)], fill=A(DGREEN, k1), width=6)   # điểm đầu = điểm cuối
        u = 2 * math.pi * ((t * 0.4) % 1.0) if g >= 1 else 2 * math.pi * g
        dot(d, cx + R * math.cos(u), cy - R * math.sin(u), 16, A(c, k1))
    text(d, (W / 2, 460), "d: cuối so với đầu", 58, DGREEN, alpha=k1)
    text(d, (W / 2, 545), "s: cả đường đi", 58, DORANGE, alpha=k1)
    k4 = appear(t, M[1] - 0.1, 0.45)
    if k4 <= 0: return
    yk = 1060 + (1 - k4) * 30
    card(d, (40, yk, 1040, yk + 360), fill=A(WHITE, k4), outline=A(NAVY, k4), w=6)
    pill(d, W / 2, yk + 70, "CHƯA NÓI ĐƯỢC", NAVY, k4)
    text(d, (W / 2, yk + 220), "Số liệu minh hoạ", 64, DRED, alpha=k4)

# ---------------- cảnh 5: Bẫy ----------------
def loop(d, cx, cy, a, fill_s=0.0, col_trail=TRAIL):
    bx = (cx - 190, cy - 120, cx + 190, cy + 120)
    d.rounded_rectangle(bx, radius=120, outline=A(ICE_D, a), width=6)
    if fill_s > 0:
        d.rounded_rectangle(bx, radius=120, outline=A(col_trail, a), width=10)
    d.line([(cx, cy + 95), (cx, cy + 145)], fill=A(DGREEN, a), width=6)       # cửa vào = điểm đầu, điểm cuối

def s_bay(img, d, t, sc):
    M = sc["M"]
    a1 = appear(t, 0.15, 0.4)
    card(d, (40, 265, 1040, 1590), fill=A(WHITE, a1), outline=A(DRED, a1), w=6)
    pill(d, W / 2, 335, "BẪY", DRED, a1)
    q = "d = 0 thì tốc độ TB = 0?"
    ks = clamp((t - M[1]) / 0.4); lw = tw(d, q, F(58)); yy = 455
    text(d, (W / 2, yy), q, 58, mix(INK, GRAY, ks), alpha=a1)
    if ks > 0:
        d.line([(W / 2 - lw / 2 - 6, yy + 2), (W / 2 - lw / 2 - 6 + (lw + 12) * ks, yy + 2)], fill=A(DRED, 0.85), width=6)
        text(d, (W / 2 + lw / 2 + 40, yy), "✗", 64, DRED, alpha=ks)
    # vòng sân: chấm chạy một vòng 60 m
    g = clamp((t - 0.5) / 2.6)
    loop(d, W / 2, 720, a1, fill_s=g)
    per = 2 * 380 + 2 * 240                         # đi theo khung bầu dục (xấp xỉ) để chấm chạy hết vòng
    u = g
    px = W / 2 + 190 * math.sin(2 * math.pi * u); py = 720 + 120 * math.cos(2 * math.pi * u)
    dot(d, px, py, 18, DORANGE)
    text(d, (W / 2, 720), "60 m · 20 s", 58, INK, alpha=a1)
    card(d, (70, 920, 520, 1200), fill=A((248, 248, 250), a1), r=24)
    card(d, (560, 920, 1010, 1200), fill=A((248, 248, 250), a1), r=24)
    text(d, (295, 990), "dùng d", 55, INK, alpha=a1)
    text(d, (785, 990), "dùng s", 55, INK, alpha=a1)
    kb = appear(t, M[1], 0.4)
    text(d, (295, 1110), "0 : 20 = 0", 58, MUTED, alpha=kb)
    kc = appear(t, M[1] + 2.0, 0.4)
    text(d, (785, 1110), "60 : 20 = 3 m/s", 58, DGREEN, alpha=kc)
    if kc > 0: text(d, (960, 990), "✓", 64, DGREEN, alpha=kc)

# ---------------- cảnh 6: Chốt ----------------
def s_end(img, d, t, sc):
    k = appear(t, 0.15, 0.4)
    ph = 0.3 * t
    rink(d, k); formation(d, ph, k, hi=())
    x, y = P(3, ph); d.ellipse([x - 28, y - 28, x + 28, y + 28], fill=A(TEAL, k), outline=A(WHITE, k), width=5)
    rlabels(d, ph, k, rs=(3,))
    text(d, (912, 720), "1 vòng", 55, INK, alpha=k); text(d, (912, 795), "hết 5 s", 55, INK, alpha=k)
    card(d, (40, 1060, 1040, 1590), fill=A(WHITE, k), outline=A(ORANGE, k), w=6)
    pill(d, W / 2, 1130, "THỬ NGHĨ", ORANGE, k)
    text(d, (W / 2, 1240), "Người cách tâm 3 m:", 58, INK, alpha=k)
    text(d, (W / 2, 1325), "tốc độ trung bình?", 60, DORANGE, alpha=k)
    bar(d, 1440, t, 0.9, sc["T"] - 0.2, ORANGE, k)

def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, kq, r, b, e = (sc[x] for x in ("hook", "do", "kq", "rutra", "bay", "end"))
    return [(h["t0"] + h["M"][1] - 0.2, "open"), (do["t0"] + T0, "tap"), (do["t0"] + T0 + TQ, "tap"),
            (kq["t0"] + kq["M"][1], "ding"), (r["t0"] + r["M"][1], "tap"), (b["t0"] + b["M"][1], "buzz"),
            (e["t0"] + 0.15, "open")]

CLIP = dict(id="tn-l10-trondeu-01", header="VẬT LÍ 10 · VÍ DỤ", footer="Đội hình xoay · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Đội hình xoay trên băng", draw=s_hook, tail=0.2, caps=[
   ("Hàng luôn thẳng khi quay.", 2.9),
   ("Dừng lại, tự đoán.", 5.6)]),
 dict(key="do", title="Tiến hành", draw=s_do, tail=0.3, caps=[
   ("Nhìn hai người tô màu.", 3.0),
   ("Mũi tên nối từ chỗ xuất phát.", 3.4)]),
 dict(key="kq", title="Kết quả", draw=s_kq, tail=0.3, caps=[
   ("Cùng 5 s, cùng về chỗ cũ.", 3.4),
   ("Người ngoài đi xa hơn nhiều.", 3.4)]),
 dict(key="rutra", title="Rút ra", draw=s_rutra, tail=0.9, caps=[
   ("Vòng kín: d bằng 0.", 3.6),
   ("Chưa đo trên sân thật.", 3.8)]),
 dict(key="bay", title="Bẫy hay gặp", draw=s_bay, tail=0.3, caps=[
   ("Một vòng sân, về cửa vào.", 3.0),
   ("Dùng quãng đường s.", 4.7)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.3, caps=[
   ("Dừng lại, tự trả lời.", 5.6)]),
])
