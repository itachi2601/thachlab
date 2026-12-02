# Clip: xedk - MOT buoi xe dieu khien tren thuoc 100 cm, dung chung 2 hop (nhom B vi_du, 2/12/2026):
#   tn-l10-dd-qd-02 (bai 49, toi-lui: do dich chuyen vs quang duong)  -> CLIP.id
#   tn-l10-dt-dctg-03 (bai 52, do thi d-t nhieu doan: di, dung, lui)
# Y nua vong tron (tn-l10-tdvt-02, bai 50) tach sang clips/xedkb.py: can canh 2D rieng + Du doan rieng, gop ca 3 y > 50 s.
# So lieu: mo_hinh kho dd-qd-02 (s = |xq - x1| + |x2 - xq|, d = x2 - x1) voi x1 = 30, xq = 90, x2 = 10 cm (trong dai
#   tham_so 0-100 cm; ca tu suy ghi trong so_lieu_mau.ghi_chu cua ca hai kho) -> s = 140 cm, d = -20 cm.
#   Nhip theo dang mo_hinh dt-dctg-03 (di - dung - ve): 0-3 s di toi 20 cm/s, 3-5 s dung, 5-9 s lui 20 cm/s.
#   KHONG trung bai 49 (hop 20->80->50, x2 = 10 tu 20; Cau 2 70->90->40) va bai 52 (bai toan mau O-A-B-C 8 m, Cau 1, Cau 6).
# Du doan (K10: khong nut A-D): do dich chuyen ca luot -> -20 cm (nhieu: 140 = s, 20 = bo dau, -80 = doan lui cuoi).
# Bay v3 (3/12: bai 49 chua day van toc -> bay chi noi ve d): "doan di xuong: xe dung yen?" -> khong, xe dang lui, d giam.
#   Nhan t tren dong ho lam tron gan nhat. Canh chot: an so 50, 70 tren thuoc, net dut doan lui mo dan, khong "?" o dau mut.
# Chot (cau_chot khung web): luot khac 30 -> 90 roi lui, quang duong ca luot 100 cm -> lui 40 cm, dung vach 50, d = +20 cm.
#   Bo dem s, d chi doi so o cuoi moi doan (60, 140; +60, -20) -> dap so +20 khong thoang hien.
from engine import *

X1, XQ, X2 = 30, 90, 10
T1, T2, T3 = 3.0, 5.0, 9.0        # het di toi, het dung, het lui (s)

def _kiem_so():
    import json
    for k in ("tn-l10-dd-qd-02", "tn-l10-dt-dctg-03"):
        json.load(open(os.path.join(HERE, "..", "..", "content", "thi-nghiem", k + ".json")))
    s = abs(XQ - X1) + abs(X2 - XQ); dd = X2 - X1
    assert (s, dd) == (140, -20)
    assert abs((XQ - X1) / T1 - 20) < 1e-9 and abs((X2 - XQ) / (T3 - T2) + 20) < 1e-9
    # cau chot: quang duong 100 cm -> lui 40 cm -> vach 50 -> d = +20
    lui = 100 - (XQ - X1); assert (XQ - lui) - X1 == 20
_kiem_so()

DGREEN = (21, 128, 61); DORANGE = (194, 65, 12); DRED = (185, 28, 28); DBLUE = (29, 78, 216); EMPTY = (148, 140, 128)
WOOD = (250, 214, 92); WOOD_D = (190, 150, 40)

def vn(x, nd=1): return f"{x:.{nd}f}".replace(".", ",")
def sg(v): return ("+" if v > 0 else ("−" if v < 0 else "")) + f"{abs(v):g}"

def pos(t):
    """vi tri x (cm) cua xe luc t (s) theo mo hinh di - dung - lui."""
    t = clamp(t, 0, T3)
    if t <= T1: return X1 + (XQ - X1) * t / T1
    if t <= T2: return XQ
    return XQ + (X2 - XQ) * (t - T2) / (T3 - T2)

# ---------------- thuoc + xe ----------------
RX0, RK, RY = 110, 8.6, 520
def RX(x): return RX0 + x * RK
def ruler(d, y=RY, alpha=1.0, labels=True):
    d.rectangle([RX(0) - 14, y, RX(100) + 14, y + 34], fill=A(WOOD, alpha), outline=A(WOOD_D, alpha), width=2)
    for k in range(0, 101, 5):
        d.line([(RX(k), y), (RX(k), y + (24 if k % 10 == 0 else 13))], fill=A(INK, alpha), width=3 if k % 10 == 0 else 2)
        if labels and k in (labels if isinstance(labels, tuple) else (0, 10, 30, 50, 70, 90)): text(d, (RX(k), y + 72), str(k), 56, DBLUE, alpha=alpha)

def car(d, x, yb, dirn=1, alpha=1.0, s=1.0):
    c = A(NAVY, alpha); body = A(ORANGE, alpha)
    w, h = 50 * s, 34 * s
    d.rounded_rectangle([x - w, yb - 18 * s - h, x + w, yb - 18 * s], radius=int(12 * s), fill=body, outline=c, width=4)
    d.rounded_rectangle([x - w * 0.45 + dirn * 6 * s, yb - 18 * s - h - 22 * s, x + w * 0.45 + dirn * 6 * s, yb - 18 * s - h + 4],
                        radius=int(8 * s), fill=A(WHITE, alpha), outline=c, width=4)
    for wx in (x - w * 0.6, x + w * 0.6):
        d.ellipse([wx - 16 * s, yb - 32 * s, wx + 16 * s, yb], fill=c)
    d.ellipse([x + dirn * (w - 10 * s) - 7 * s, yb - 18 * s - h * 0.65 - 7 * s, x + dirn * (w - 10 * s) + 7 * s,
               yb - 18 * s - h * 0.65 + 7 * s], fill=A(YELLOW, alpha))

YF, YB = 372, 412     # vet cam di toi / lui (tren xe)
def trail(d, t, alpha=1.0):
    col = A(DORANGE, alpha)
    if t <= 0: return
    x = pos(min(t, T1)); d.line([(RX(X1), YF), (RX(x), YF)], fill=col, width=10)
    if t > T2:
        d.line([(RX(XQ), YF), (RX(XQ), YB)], fill=col, width=10)
        d.line([(RX(XQ), YB), (RX(pos(t)), YB)], fill=col, width=10)

YD = 662
def d_arrow(d, xa, xb, alpha=1.0, y=YD, w=10):
    if abs(xb - xa) < 2: return
    arrow(d, (RX(xa), y), (RX(xb), y), A(DGREEN, alpha), w=w, head=26)

def start_mark(d, y0=355, y1=690, alpha=1.0):
    x = RX(X1)
    for yy in range(int(y0), int(y1), 26): d.line([(x, yy), (x, min(yy + 14, y1))], fill=A(MUTED, alpha), width=4)

def clock(d, tt):
    card(d, (760, 222, 1020, 300), fill=NAVY, r=18)
    text(d, (890, 261), f"t = {int(tt + 0.5)} s", 56, YELLOW)

def bench(d, tr, show_car=True):
    card(d, (40, 205, 1040, 695), fill=WHITE, outline=LIGHT, w=3)
    ruler(d); start_mark(d)
    if show_car:
        x = pos(tr); dirn = -1 if tr > T2 else 1
        car(d, RX(x), RY - 2, dirn)

# ---------------- do thi d-t ----------------
GX0, GK = 200, 72
GY0, GKD = 1000, 3.5
def X(t): return GX0 + t * GK
def Y(dd): return GY0 - dd * GKD
def axes(d, off=0):
    card(d, (40, 700 + off, 1040, 1185 + off), fill=WHITE, outline=LIGHT, w=3)
    Yo = lambda v: Y(v) + off
    arrow(d, (GX0, Yo(0)), (965, Yo(0)), NAVY, w=5, head=18)
    arrow(d, (GX0, Yo(-26)), (GX0, Yo(70)), NAVY, w=5, head=18)
    for dd in (-20, 20, 40, 60):
        d.line([(GX0 - 12, Yo(dd)), (GX0, Yo(dd))], fill=NAVY, width=4)
        d.line([(GX0, Yo(dd)), (940, Yo(dd))], fill=(238, 233, 224), width=2)
        text(d, (GX0 - 22, Yo(dd)), sg(dd), 56, INK, anchor="rm")
    text(d, (GX0 - 22, Yo(0)), "0", 56, INK, anchor="rm")
    for tt in (2, 4, 6, 8):
        d.line([(X(tt), Yo(0) - 10), (X(tt), Yo(0) + 10)], fill=NAVY, width=4)
        text(d, (X(tt), 1135 + off), str(tt), 56, INK)
    text(d, (1035, 955 + off), "t (s)", 58, INK, anchor="rm")
    text(d, (GX0 + 25, 745 + off), "d (cm)", 58, DGREEN, anchor="lm")

SEGC = (DORANGE, (71, 85, 105), DBLUE)
def graph(d, t_upto, width=9):
    if t_upto <= 0: return
    for i, (a, b) in enumerate(((0, T1), (T1, T2), (T2, T3))):
        if t_upto <= a: continue
        e = min(b, t_upto)
        d.line([(X(a), Y(pos(a) - X1)), (X(e), Y(pos(e) - X1))], fill=SEGC[i], width=width)
    x, y = X(min(t_upto, T3)), Y(pos(t_upto) - X1)
    dot(d, x, y, 13, NAVY, WHITE)

def counters(d, tr, y=1215):
    s = None if 0 < tr < T1 or T2 < tr < T3 else (0 if tr <= 0 else (XQ - X1 if tr <= T2 else 140))
    dd = None if s is None else (0 if tr <= 0 else (XQ - X1 if tr <= T2 else X2 - X1))
    card(d, (40, y, 530, y + 110), fill=(255, 241, 230), outline=DORANGE, r=26, w=4)
    card(d, (550, y, 1040, y + 110), fill=(236, 253, 243), outline=DGREEN, r=26, w=4)
    text(d, (285, y + 55), "s = " + ("…" if s is None else f"{s} cm"), 60, DORANGE)
    text(d, (795, y + 55), "d = " + ("…" if dd is None else f"{sg(dd) or '0'} cm"), 60, DGREEN)

def badge(d, y, s, col, a=1.0):
    pw = tw(d, s, F(58)) + 64
    card(d, (W / 2 - pw / 2, y, W / 2 + pw / 2, y + 82), fill=A(col, a), r=40)
    text(d, (W / 2, y + 41), s, 58, WHITE, alpha=a)

def think_bar(d, y, t, t0, t1, col, a=1.0):
    p = clamp((t - t0) / (t1 - t0)); x0, x1 = 120, 960
    card(d, (x0, y, x1, y + 110), fill=A(WHITE, a), outline=A(EMPTY, a), r=44, w=4)
    xe = x0 + (x1 - x0) * (1 - p)
    if xe - x0 > 70: card(d, (x0 + 6, y + 6, xe - 6, y + 104), fill=A(col, a), r=40)

# ---------------- canh 1: Du doan ----------------
def s_hook(img, d, t, sc):
    M = sc["M"]
    bench(d, 0.0)
    a = appear(t, M[1] - 0.2, 0.5)
    if a <= 0: return
    y0 = 720 + (1 - a) * 30
    card(d, (40, y0, 1040, y0 + 560), fill=A(WHITE, a), outline=A(PURPLE, a), w=6)
    badge(d, y0 + 25, "DỰ ĐOÁN", PURPLE, a)
    text(d, (W / 2, y0 + 175), "Từ vạch 30 ra vạch 90,", 62, INK, alpha=a)
    text(d, (W / 2, y0 + 255), "rồi lùi về vạch 10.", 62, INK, alpha=a)
    text(d, (W / 2, y0 + 355), "Độ dịch chuyển cả lượt?", 62, PURPLE, alpha=a)
    think_bar(d, y0 + 420, t, M[1] + 0.4, sc["T"] - 0.3, PURPLE, a)

# ---------------- canh 2: Tien hanh (thoi gian that) ----------------
RUN0 = 0.4
def run_t(t): return clamp(t - RUN0, 0, T3)
def s_do(img, d, t, sc):
    tr = run_t(t)
    bench(d, tr); trail(d, tr)
    if tr > 0.05: d_arrow(d, X1, pos(tr))
    clock(d, tr)
    axes(d); graph(d, tr)
    counters(d, tr)

# ---------------- canh 3: Dap an ----------------
def s_dapan(img, d, t, sc):
    M = sc["M"]; ka = appear(t, 0.15, 0.4)
    card(d, (40, 205, 1040, 695), fill=WHITE, outline=LIGHT, w=3)
    ruler(d); start_mark(d); trail(d, T3); car(d, RX(X2), RY - 2, -1); d_arrow(d, X1, X2)
    badge(d, 232, "ĐÁP ÁN · d = −20 cm", DGREEN, ka)
    card(d, (40, 715, 1040, 900), fill=A((236, 253, 243), ka), outline=A(DGREEN, ka), w=5)
    text(d, (W / 2, 807), "d = x₂ − x₁ = 10 − 30 = −20 cm", 62, DGREEN, alpha=ka)
    kb = appear(t, M[1] + 0.1, 0.4)
    if kb > 0:
        card(d, (40, 930, 1040, 1115), fill=A((255, 241, 230), kb), outline=A(DORANGE, kb), w=5)
        text(d, (W / 2, 1022), "s = 60 + 80 = 140 cm", 62, DORANGE, alpha=kb)

# ---------------- canh 4: Rut ra (do thi + chua noi duoc) ----------------
def mini_route(d, y, back, alpha):
    x0, k = 150, 7.4
    P = lambda x: x0 + x * k
    d.line([(P(0), y + 70), (P(100), y + 70)], fill=A(WOOD_D, alpha), width=6)
    for xx in (X1, X2): d.line([(P(xx), y + 58), (P(xx), y + 82)], fill=A(INK, alpha), width=4)
    if back:
        d.line([(P(X1), y), (P(XQ), y)], fill=A(DORANGE, alpha), width=9)
        d.line([(P(XQ), y), (P(XQ), y + 28)], fill=A(DORANGE, alpha), width=9)
        d.line([(P(XQ), y + 28), (P(X2), y + 28)], fill=A(DORANGE, alpha), width=9)
    else:
        d.line([(P(X1), y + 28), (P(X2), y + 28)], fill=A(DORANGE, alpha), width=9)
    arrow(d, (P(X1), y + 118), (P(X2), y + 118), A(DGREEN, alpha), w=9, head=24)
    text(d, (P(X1) + 40, y + 118), "d", 56, DGREEN, anchor="lm", alpha=alpha)

def s_rutra(img, d, t, sc):
    M = sc["M"]
    off = -495                                   # do thi dich len khung tren
    axes(d, off)
    for i, (a, b) in enumerate(((0, T1), (T1, T2), (T2, T3))):
        d.line([(X(a), Y(pos(a) - X1) + off), (X(b), Y(pos(b) - X1) + off)], fill=SEGC[i], width=9)
    k1 = appear(t, 0.5, 0.4)
    if k1 > 0:
        ex, ey = X(T3), Y(X2 - X1) + off
        d.ellipse([ex - 34, ey - 34, ex + 34, ey + 34], outline=A(DRED, k1), width=6)
        text(d, (ex - 90, ey), "dưới 0", 58, DRED, anchor="rm", alpha=k1)
    k2 = appear(t, M[1] + 0.1, 0.4)
    if k2 > 0:
        card(d, (40, 720, 1040, 1320), fill=A(WHITE, k2), outline=A(NAVY, k2), w=6)
        text(d, (W / 2, 785), "Chưa nói được", 62, NAVY, alpha=k2)
        mini_route(d, 860, True, k2)
        mini_route(d, 1060, False, k2)
        text(d, (W / 2, 1265), "Biết d, chưa biết quãng đường.", 58, INK, alpha=k2)

# ---------------- canh 5: Bay v3 (doan di xuong khong phai dung yen; chi noi ve d) ----------------
def down_graph(d, x0, y0, alpha=1.0):
    d.line([(x0, y0 + 200), (x0 + 330, y0 + 200)], fill=A(NAVY, alpha), width=4)
    d.line([(x0, y0 + 250), (x0, y0)], fill=A(NAVY, alpha), width=4)
    d.line([(x0 + 20, y0 + 60), (x0 + 300, y0 + 240)], fill=A(SEGC[2], alpha), width=10)
    text(d, (x0 + 350, y0 + 200), "t", 56, INK, anchor="lm", alpha=alpha); text(d, (x0 - 30, y0 + 25), "d", 56, DGREEN, alpha=alpha)

def s_bay(img, d, t, sc):
    M = sc["M"]
    card(d, (40, 215, 1040, 740), fill=WHITE, outline=DRED, w=6)
    text(d, (75, 275), "✗ Đi xuống: xe đứng yên?", 62, DRED, anchor="lm")
    down_graph(d, 120, 360)
    kb = 0.5 + 0.5 * math.sin(t * 5)                              # mui ten nhap nhay chi vao doan di xuong
    arrow(d, (600 - 40 * kb, 470), (310, 500), DRED, w=10, head=26)
    d.line([(540, 660), (1000, 660)], fill=WOOD_D, width=6)
    car(d, 800, 656, -1)                                          # xe dung yen (cach hieu sai)
    text(d, (800, 430), "đứng yên?", 56, DRED)
    d.line([(690, 520), (910, 710)], fill=DRED, width=8); d.line([(910, 520), (690, 710)], fill=DRED, width=8)
    if t >= M[1] - 0.1:
        card(d, (40, 780, 1040, 1320), fill=WHITE, outline=DGREEN, w=6)
        text(d, (75, 840), "✓ Xe đang lùi, d giảm", 62, DGREEN, anchor="lm")
        down_graph(d, 120, 930)
        kk = clamp((t - M[1]) / 1.5)
        text(d, (790, 1000), "d giảm dần", 56, DBLUE)
        arrow(d, (950, 1090), (950 - 300 * max(kk, 0.1), 1090), DBLUE, w=10, head=26)
        k = (t * 0.45) % 1.0; xc = 960 - 380 * k                 # xe lui (sang trai), lap lai
        d.line([(540, 1270), (1000, 1270)], fill=WOOD_D, width=6)
        car(d, xc, 1266, -1)
        for i in range(3): d.line([(xc + 80 + i * 22, 1220 + i * 14), (xc + 130 + i * 22, 1220 + i * 14)], fill=MUTED, width=5)

# ---------------- canh 6: Chot + THU NGHI (= cau_chot khung web) ----------------
def s_end(img, d, t, sc):
    k = appear(t, 0.15, 0.4)
    card(d, (40, 210, 1040, 1585), fill=A(WHITE, k), outline=A(ORANGE, k), w=6)
    badge(d, 235, "THỬ NGHĨ", ORANGE, k)
    text(d, (W / 2, 400), "Lượt khác: quãng đường 100 cm.", 60, INK, alpha=k)
    y = 760
    ruler(d, y, k, labels=(0, 10, 30, 90))                       # v3: an so quanh cho dung (50, 70)
    ya = 640
    arrow(d, (RX(X1), ya), (RX(XQ), ya), A(DORANGE, k), w=10, head=28)
    d.line([(RX(XQ), ya), (RX(XQ), ya + 60)], fill=A(DORANGE, k), width=10)
    # v3: net dut doan lui moc dan tu vach 90 sang trai, MO DAN (khong lo cho dung), khong "?"; lap lai 2,5 s
    xa, xb = RX(XQ), RX(40)
    xend = xa - (xa - xb) * clamp(((t % 2.5) / 2.5) * 1.3)
    for xx in range(int(xa), int(xend), -36):
        fa = k * clamp((xx - xb) / (xa - xb)) ** 1.5
        d.line([(xx, ya + 60), (max(xx - 18, xend), ya + 60)], fill=A(DORANGE, fa), width=10)
    car(d, RX(X1), y - 2, 1, alpha=k, s=0.8)
    text(d, (W / 2, 1060), "Độ dịch chuyển cả lượt?", 62, DORANGE, alpha=k)
    think_bar(d, 1200, t, 1.0, sc["T"] - 0.2, ORANGE, k)

def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, da, b, e = (sc[k] for k in ("hook", "do", "dapan", "bay", "end"))
    return [(h["t0"] + h["M"][1] - 0.2, "open"), (h["t0"] + h["T"] - 0.6, "ding"),
            (do["t0"] + RUN0, "tap"), (do["t0"] + RUN0 + T1, "tap"), (do["t0"] + RUN0 + T2, "tap"),
            (da["t0"] + 0.15, "ding"), (b["t0"] + 0.4, "buzz"), (e["t0"] + 0.15, "open")]

CLIP = dict(id="tn-l10-dd-qd-02", header="VẬT LÍ 10 · VÍ DỤ DỰNG HÌNH", footer="Độ dịch chuyển · Đồ thị d–t · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Xe chạy dọc thước", draw=s_hook, tail=0.3, caps=[
   ("Chiều dương sang phải.", 3.0),
   ("Dừng lại, tự đoán.", 5.6)]),
 dict(key="do", title="Tiến hành", draw=s_do, tail=0.3, caps=[
   ("Vệt cam: đường xe đã chạy.", 3.0),
   ("Mũi tên xanh: d, tính từ vạch 30.", 3.0),
   ("Lùi qua chỗ xuất phát.", 3.0)]),
 dict(key="dapan", title="Kết quả", draw=s_dapan, tail=0.3, caps=[
   ("Điểm cuối ở bên trái điểm đầu.", 3.4),
   ("Quãng đường cộng cả hai đoạn.", 3.4)]),
 dict(key="rutra", title="Rút ra", draw=s_rutra, tail=0.3, caps=[
   ("Dưới trục t: xe ở sau chỗ đầu.", 3.4),
   ("Cùng d, đường đi có thể khác.", 3.4)]),
 dict(key="bay", title="Bẫy: đoạn đi xuống", draw=s_bay, tail=0.3, caps=[
   ("Đoạn đi xuống: xe đứng yên?", 3.4),
   ("Không: xe đang lùi, d giảm.", 3.4)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.3, caps=[
   ("Xuất phát vạch 30, đổi chiều ở 90.", 6.2)]),
])
