# Clip: kinhlup3 - tn-l9-kinhlup-03 (L9 bai 88, Bai toan mau 1): anh ngon nen qua kinh f = 10 cm o 30, 15, 6 cm
#   (nhom B vi_du, 02/12/2026). Kien thuc KHTN 9 trong bai: hai tia dac biet, anh that/ao, net dut, 1/f = 1/d + 1/d'.
# So lieu tu content/thi-nghiem/tn-l9-kinhlup-03.json (_kiem_so()): f = 10, h = 6 ; so_lieu_mau (d, d', h'):
#   30 15 3 ; 15 30 12 ; 6 -15 15. Hinh ngang 16 px/cm, doc 24 px/cm (affine, giao diem tia van dung).
# Du doan (K10): nen tu 30 cm doi lai 15 cm, man phai dich the nao de anh ro? -> ra xa kinh (15 -> 30 cm).
#   Khong trung Cau 3 (f = 8, d = 20: tinh chat), Cau 6 (d = 2f, f = 12), Cau 7 (4x, 5 cm), mo bai (con tem nang kinh).
# Bay: hien_tuong_hay_sai[1] (ve anh ao net lien) - hai khung canh nhau.
# THU NGHI = cau_chot khung web (v2, 03/12): kinh f = 10 cm, nen 6 cm; anh tren man cao 30 cm -> nen cach kinh bao nhieu?
#   -> 12 cm (tu suy: h'/h = d'/d = 5 -> 1/10 = 6/(5d)). v1 hoi 20 cm = 2f bi bo vi bang trong bai ghi san 2f = 20 cm.
#   So 12 va 60 KHONG hien tren man; hinh chot ve dung ti le (d 90 px, d' 450 px), khong thuoc chia.
import json, math, os
from engine import *

F_CM, H_CM = 10, 6
ROWS = [(30, 15.0, 3.0), (15, 30.0, 12.0), (6, -15.0, 15.0)]
CHOT_D, CHOT_DP, CHOT_H = 12, 60, 30    # v2: anh tren man cao 30 cm (gap 5) -> d = 12, d' = 60 (tu suy)


def _kiem_so():
    k = json.load(open(os.path.join(HERE, "..", "..", "content", "thi-nghiem", "tn-l9-kinhlup-03.json")))
    assert [tuple(h) for h in k["so_lieu_mau"]["hang"]] == ROWS
    ts = {p["ky_hieu"]: p for p in k["tham_so"]}
    assert ts["f"]["gia_tri"] == F_CM and ts["h"]["gia_tri"] == H_CM
    for dd, dp, hp in ROWS:
        assert abs(1 / F_CM - 1 / dd - 1 / dp) < 1e-9 and abs(abs(dp) / dd * H_CM - hp) < 1e-9
    assert abs(1 / CHOT_D + 1 / CHOT_DP - 1 / F_CM) < 1e-12 and CHOT_DP / CHOT_D * H_CM == CHOT_H
_kiem_so()

S, SY, LX, AY, LH = 16, 24, 540, 660, 320   # ngang 16 px/cm, doc 24 px/cm (phep co dan affine giu dung giao diem tia)
DGREEN = (21, 110, 55); DRED = (185, 28, 28); DPURP = (76, 29, 149); LBLUE = (147, 197, 253)
RAY = (234, 120, 12); WAX = (255, 244, 214)
FS, FL = 56, 62
def X(cm): return LX + S * cm
def dprime(dd): return dd * F_CM / (dd - F_CM)


def candle(d, x, h_px, up=True, alpha=1.0, dash=False, sc=1.0):
    """nen: than + ngon lua, chan tren truc tai x, cao h_px (tinh ca ngon); up=False -> nguoc"""
    s = -1 if up else 1
    fl = 0.32 * h_px; bw = 13 * sc
    y0, y1 = AY, AY + s * (h_px - fl)
    col = A(NAVY, alpha)
    if dash:
        yy = min(y0, y1)
        while yy < max(y0, y1):
            d.line([(x - bw, yy), (x - bw, min(yy + 12, max(y0, y1)))], fill=col, width=4)
            d.line([(x + bw, yy), (x + bw, min(yy + 12, max(y0, y1)))], fill=col, width=4); yy += 22
    else:
        d.rectangle([x - bw, min(y0, y1), x + bw, max(y0, y1)], fill=A(WAX, alpha), outline=col, width=4)
    ft = AY + s * h_px; fb = y1
    pts = [(x, ft), (x + 0.42 * fl, (ft + fb) / 2 + s * 0.08 * fl), (x, fb), (x - 0.42 * fl, (ft + fb) / 2 + s * 0.08 * fl)]
    if dash: d.line(pts + [pts[0]], fill=A(ORANGE, alpha), width=4)
    else: d.polygon(pts, fill=A(ORANGE, alpha), outline=A(RED, alpha))


def lens(d, lx=LX, lh=LH):
    pts = []
    for j in range(41):
        y = -lh + 2 * lh * j / 40; pts.append((lx + 3 + 16 * (1 - (y / lh) ** 2), AY + y))
    for j in range(41):
        y = lh - 2 * lh * j / 40; pts.append((lx - 3 - 16 * (1 - (y / lh) ** 2), AY + y))
    d.polygon(pts, fill=A(LBLUE, 0.75), outline=BLUE)


def chev(d, p, q, col, s=18, w=5):
    x, y = (p[0] + q[0]) / 2, (p[1] + q[1]) / 2; ang = math.atan2(q[1] - p[1], q[0] - p[0])
    for sg in (1, -1):
        a = ang + math.pi - sg * math.radians(30)
        d.line([(x, y), (x + s * math.cos(a), y + s * math.sin(a))], fill=col, width=w)


def dashed(d, p, q, col, w=4, on=16, off=12):
    L = math.hypot(q[0] - p[0], q[1] - p[1]); n = 0.0
    while n < L:
        a, b = n / L, min(n + on, L) / L
        d.line([(p[0] + (q[0] - p[0]) * a, p[1] + (q[1] - p[1]) * a), (p[0] + (q[0] - p[0]) * b, p[1] + (q[1] - p[1]) * b)], fill=col, width=w)
        n += on + off


def ray_y(p, q, x):
    return p[1] + (q[1] - p[1]) * (x - p[0]) / (q[0] - p[0])


def bench(d, d_cm, scr_cm, rays=0.0, show_img=True, labels=True, dim=True):
    card(d, (30, 250, 1050, 1020), fill=WHITE, outline=LIGHT, w=3)
    d.line([(40, AY), (1040, AY)], fill=A(NAVY, 0.6), width=3)
    lens(d)
    for c, lab in ((-F_CM, "F"), (F_CM, "F'")):
        dot(d, X(c), AY, 8, NAVY); text(d, (X(c), AY + 45), lab, FS, NAVY)
    if labels: text(d, (190, 310), "f = 10 cm", FS, BLUE)
    xo = X(-d_cm); candle(d, xo, H_CM * SY)
    if dim and abs(d_cm - round(d_cm)) < 0.01: text(d, ((xo + LX) / 2, 975), f"{round(d_cm)} cm", FS, INK)  # chi ghi khi nen dung yen
    real = d_cm > F_CM + 0.05
    dp = dprime(d_cm) if real else None
    tip = (xo, AY - H_CM * SY); P = (LX, tip[1]); O = (LX, AY); Fp = (X(F_CM), AY)
    if rays > 0 and real:                            # anh that: hai tia hoi tu tai B'
        c = A(RAY, rays)
        d.line([tip, P], fill=c, width=5); chev(d, tip, P, c)
        for st, q in ((P, Fp), (tip, O)):
            d.line([st, (1040, ray_y(st, q, 1040))], fill=c, width=5)
        chev(d, P, Fp, c); chev(d, tip, O, c)
    if scr_cm is not None:
        sx = X(scr_cm)
        d.rounded_rectangle([sx - 9, AY - 300, sx + 9, AY + 330], radius=4, fill=WHITE, outline=NAVY, width=3)
        if labels: text(d, (sx, 310), "màn", FS, NAVY)
        if dim and real and abs(sx - X(dp)) < 6: text(d, ((sx + LX) / 2, 975), f"{scr_cm:.0f} cm", FS, INK)  # chi ghi khi anh ro
        if show_img and real:
            if abs(sx - X(dp)) < 6: candle(d, sx, abs(dp) / d_cm * H_CM * SY, up=False)
            else:                                    # vet sang nhoe = tiet dien chum tia tai man
                y1, y2 = ray_y(P, Fp, sx), ray_y(tip, O, sx)
                lo, hi = min(y1, y2) - 10, max(y1, y2) + 10
                lo, hi = max(lo, AY - 300), min(hi, AY + 330)
                d.rounded_rectangle([sx - 16, lo, sx + 16, hi], radius=16, fill=A((255, 190, 90), clamp(90 / max(hi - lo, 1))))
        elif show_img:                               # d < f: vet loe rong, khong co anh ro
            d.rounded_rectangle([sx - 16, AY - 290, sx + 16, AY + 60], radius=16, fill=A((255, 200, 110), 0.3))


# ---------------- canh 1: Du doan ----------------
def s_hook(img, d, t, sc):
    M = sc["M"]
    bench(d, 30, 15, rays=appear(t, 0.6, 0.6))
    a = appear(t, M[1] - 0.2, 0.5)
    if a <= 0: return
    y0 = 1050 + (1 - a) * 40
    card(d, (26, y0, 1054, y0 + 540), fill=A(WHITE, a), outline=A(PURPLE, a), w=6)
    pw = tw(d, "DỰ ĐOÁN", F(FS)) + 60
    card(d, (W / 2 - pw / 2, y0 + 22, W / 2 + pw / 2, y0 + 102), fill=A(PURPLE, a), r=40)
    text(d, (W / 2, y0 + 62), "DỰ ĐOÁN", FS, WHITE, alpha=a)
    text(d, (W / 2, y0 + 175), "Nến về cách kính 15 cm.", FL, INK, alpha=a)
    text(d, (W / 2, y0 + 260), "Màn phải dịch thế nào?", FL, INK, alpha=a)
    tc, tend = M[1] + 0.3, sc["T"] - 0.1
    if t > tc:
        p = clamp((t - tc) / (tend - tc))
        d.rounded_rectangle([110, y0 + 380, 970, y0 + 470], radius=45, fill=A((237, 233, 254), a))
        if p < 1: d.rounded_rectangle([110, y0 + 380, 110 + max(90, 860 * (1 - p)), y0 + 470], radius=45, fill=A(DPURP, a))


# ---------------- canh 2: Tien hanh ----------------
def do_state(t, sc):
    M = sc["M"]
    if t < M[1]:                                     # nen 30 -> 15, man dung o 15
        k = ease((t - 0.7) / 1.6); return 30 - 15 * k, 15.0
    if t < M[2]:                                     # man 15 -> 30
        k = ease((t - M[1] - 0.2) / 2.2); return 15.0, 15 + 15 * k
    k = ease((t - M[2] - 0.1) / 1.0)                 # nen 15 -> 6, man quet 30 -> 8 -> 30
    s = 30 - 22 * math.sin(math.pi * clamp((t - M[2] - 1.0) / 2.4)) if t > M[2] + 1.0 else 30.0
    return 15 - 9 * k, s


def s_do(img, d, t, sc):
    dd, sc_cm = do_state(t, sc)
    sharp = abs(sc_cm - dprime(dd)) < 0.4 if dd > F_CM else False
    bench(d, dd, sc_cm, rays=1.0 if sharp else 0.0, dim=True)
    # bang ghi ket qua dan dan
    card(d, (40, 1060, 1040, 1560), fill=WHITE, outline=LIGHT, w=3)
    rows = [("30 cm", "ảnh rõ", True)]
    if t > sc["M"][1] + 2.4: rows.append(("15 cm", "ảnh rõ", True))
    if t > sc["M"][2] + 3.4: rows.append(("6 cm", "không rõ", False))
    for j, (a_, b_, ok) in enumerate(rows):
        y = 1150 + 130 * j
        text(d, (260, y), "nến " + a_, FL, INK)
        text(d, (700, y), b_, FL, DGREEN if ok else DRED)


# ---------------- canh 3: Ket qua ----------------
def pill(d, s, y, a, color=NAVY, size=FS):
    pw = tw(d, s, F(size)) + 64
    card(d, (W / 2 - pw / 2, y - 44, W / 2 + pw / 2, y + 44), fill=A(color, a), r=40)
    text(d, (W / 2, y), s, size, WHITE, alpha=a)


def mini(d, cx, cy, dd, a):  # so do nho: nen va anh (ngang 7 px/cm, doc 9 px/cm)
    s, sv = 7, 9
    d.line([(cx - 250, cy), (cx + 250, cy)], fill=A(NAVY, 0.5 * a), width=3)
    d.line([(cx, cy - 120), (cx, cy + 120)], fill=A(BLUE, a), width=6)
    dp = dprime(dd); xo = cx - s * dd; xi = cx + s * dp; h = sv * H_CM; hi = sv * abs(dp) / dd * H_CM
    arrow(d, (xo, cy), (xo, cy - h), A(ORANGE, a), w=7, head=16)
    if dp > 0: arrow(d, (xi, cy), (xi, cy + hi), A(DGREEN, a), w=7, head=16)
    else:
        yy = cy
        while yy > cy - hi + 16:
            d.line([(xi, yy), (xi, max(yy - 12, cy - hi + 16))], fill=A(DPURP, a), width=6); yy -= 22
        d.polygon([(xi, cy - hi), (xi - 12, cy - hi + 20), (xi + 12, cy - hi + 20)], fill=A(DPURP, a))


def s_dapan(img, d, t, sc):
    M = sc["M"]
    card(d, (40, 260, 1040, 1000), fill=WHITE, outline=LIGHT, w=3)
    for j, (dd, dp, hp) in enumerate(ROWS):
        a = appear(t, 0.3, 0.45)
        y = 360 + 235 * j
        text(d, (150, y), f"{dd} cm", FL, INK, alpha=a)
        mini(d, 560, y + 10, dd, a)
        lab, col = ("thật", DGREEN) if dp > 0 else ("ảo", DPURP)
        text(d, (930, y), lab, FL, col, alpha=a)
    k = appear(t, M[1] - 0.1, 0.45)
    if k > 0: pill(d, "ĐÁP ÁN · màn ra xa kính", 1110, k, DGREEN, FL)
    if k > 0:
        card(d, (60, 1220, 1020, 1400), fill=A((236, 253, 243), k), outline=A(GREEN, k), w=4)
        text(d, (W / 2, 1310), "15 cm → 30 cm", FL, DGREEN, alpha=k)


# ---------------- canh 4: Rut ra (nen 6 cm: anh ao, mat nhin qua kinh) ----------------
def eye(d, x, y):
    d.chord([x - 50, y - 30, x + 50, y + 30], 180, 360, fill=WHITE, outline=NAVY, width=5)
    d.chord([x - 50, y - 30, x + 50, y + 30], 0, 180, fill=WHITE, outline=NAVY, width=5)
    dot(d, x - 12, y, 15, NAVY)


def s_rutra(img, d, t, sc):
    M = sc["M"]
    card(d, (30, 250, 1050, 1020), fill=WHITE, outline=LIGHT, w=3)
    d.line([(40, AY), (1040, AY)], fill=A(NAVY, 0.6), width=3)
    lens(d)
    for c, lab in ((-F_CM, "F"), (F_CM, "F'")):
        dot(d, X(c), AY, 8, NAVY); text(d, (X(c), AY + 45), lab, FS, NAVY)
    xo = X(-6); candle(d, xo, H_CM * SY)
    tip = (xo, AY - H_CM * SY); P = (LX, tip[1]); Bv = (X(-15), AY - 15 * SY)
    k = appear(t, 0.3, 0.8)
    c = A(RAY, k)
    d.line([tip, P], fill=c, width=5); chev(d, tip, P, c)
    O = (LX, AY)
    for st, q1 in ((P, (X(F_CM), AY)), (tip, O)):     # tia 1: P qua F' ; tia 2: tip qua O ; keo den x = 1000
        ex = 1000; ey = ray_y(st, q1, ex)
        if ey > 1005: ex = st[0] + (1005 - st[1]) * (q1[0] - st[0]) / (q1[1] - st[1]); ey = 1005
        d.line([st, (ex, ey)], fill=c, width=5); chev(d, q1, (ex, ey), c)
    for st in (P, O): dashed(d, st, Bv, A(DPURP, k))   # duong keo dai nguoc: net dut
    candle(d, Bv[0], 15 * SY, alpha=appear(t, 0.9, 0.5), dash=True)
    eye(d, 960, 905)
    a2 = appear(t, 0.3, 0.45)
    text(d, (Bv[0] - 140, Bv[1] + 60), "ảnh ảo", FS, DPURP, alpha=a2)
    card(d, (40, 1060, 1040, 1230), fill=A((236, 253, 243), a2), outline=A(GREEN, a2), w=5)
    text(d, (W / 2, 1145), "Chỉ ảnh thật hứng được", FL, DGREEN, alpha=a2)
    k2 = appear(t, M[1] - 0.1, 0.45)
    if k2 > 0:
        card(d, (40, 1290, 1040, 1550), fill=A(WHITE, k2), outline=A(NAVY, k2), w=5)
        text(d, (W / 2, 1360), "Chưa nói được:", FL, NAVY, alpha=k2)
        text(d, (W / 2, 1460), "nến đặt đúng ở F", FL, INK, alpha=k2)


# ---------------- canh 5: Bay (net lien / net dut) ----------------
BAY_R = 3.8
def mini_ao(d, x0, dash, a):
    s = 12; cx, cy = x0 + 330, 880
    d.line([(x0 + 20, cy), (x0 + 470, cy)], fill=A(NAVY, 0.5 * a), width=3)
    d.line([(cx, cy - 290), (cx, cy + 80)], fill=A(BLUE, a), width=7)
    xo, xv = cx - 6 * s, cx - 15 * s; ho, hv = 6 * s, 15 * s
    arrow(d, (xo, cy), (xo, cy - ho), A(ORANGE, a), w=7, head=16)
    tip = (xo, cy - ho); P = (cx, cy - ho); Fp = (cx + 10 * s, cy)
    ex = x0 + 470
    d.line([tip, P], fill=A(RAY, a), width=5)
    for q0, q1 in ((P, Fp), (tip, (cx, cy))):
        ey = q0[1] + (q1[1] - q0[1]) * (ex - q0[0]) / (q1[0] - q0[0]); d.line([q0, (ex, ey)], fill=A(RAY, a), width=5)
    Bv = (xv, cy - hv); col = A(DPURP, a)
    for st in (P, (cx, cy)):
        if dash: dashed(d, st, Bv, col, w=5)
        else: d.line([st, Bv], fill=col, width=5)
    if dash:
        yy = cy
        while yy > cy - hv + 18:
            d.line([(xv, yy), (xv, max(yy - 12, cy - hv + 18))], fill=col, width=7); yy -= 22
        d.polygon([(xv, cy - hv), (xv - 13, cy - hv + 22), (xv + 13, cy - hv + 22)], fill=col)
    else: arrow(d, (xv, cy), (xv, cy - hv), col, w=7, head=18)


def s_bay(img, d, t, sc):
    a1 = appear(t, 0.3, 0.45)
    pw = tw(d, "BẪY", F(FS)) + 64
    card(d, (W / 2 - pw / 2, 262, W / 2 + pw / 2, 342), fill=A(DRED, a1), r=40)
    text(d, (W / 2, 302), "BẪY", FS, WHITE, alpha=a1)
    text(d, (W / 2, 420), "Ảnh ảo vẽ thế nào?", FL, INK, alpha=a1)
    card(d, (40, 490, 530, 1380), fill=A(WHITE, a1), outline=A(DRED, a1), w=5)
    mini_ao(d, 30, False, a1)
    text(d, (285, 1060), "nét liền", FL, DRED, alpha=a1)
    text(d, (285, 1250), "✗", 96, DRED, alpha=a1)
    a2 = appear(t, BAY_R, 0.45)
    if a2 > 0:
        card(d, (550, 490, 1040, 1380), fill=A(WHITE, a2), outline=A(DGREEN, a2), w=5)
        mini_ao(d, 540, True, a2)
        text(d, (795, 1060), "nét đứt", FL, DGREEN, alpha=a2)
        text(d, (795, 1250), "✓", 96, DGREEN, alpha=a2)


# ---------------- canh 6: Chot + THU NGHI ----------------
END_Q, END_C = 0.2, 3.0
def s_end(img, d, t, sc):
    k0 = appear(t, END_C, 0.5)
    card(d, (50, 262, 1030, 412), fill=A((236, 253, 243), k0), outline=A(GREEN, k0), w=6)
    text(d, (W / 2, 337), "Nến dời, ảnh đổi", FS, DGREEN, alpha=k0)
    k1 = appear(t, END_Q, 0.5)
    card(d, (40, 450, 1040, 1580), fill=A(WHITE, k1), outline=A(ORANGE, k1), w=6)
    pw = tw(d, "THỬ NGHĨ", F(FS)) + 60
    card(d, (W / 2 - pw / 2, 478, W / 2 + pw / 2, 558), fill=A(ORANGE, k1), r=40)
    text(d, (W / 2, 518), "THỬ NGHĨ", FS, WHITE, alpha=k1)
    text(d, (W / 2, 650), "Ảnh trên màn cao 30 cm.", FL, INK, alpha=k1)
    text(d, (W / 2, 740), "Nến cách kính bao xa?", FL, INK, alpha=k1)
    cy, cx, sx = 1060, 400, 7.5                       # dung ti le: d = 12 -> 90 px, d' = 60 -> 450 px ; cao 6 -> 45, 30 -> 225
    xo, xs = cx - CHOT_D * sx, cx + CHOT_DP * sx
    d.line([(80, cy), (1000, cy)], fill=A(NAVY, 0.5 * k1), width=3)
    d.line([(cx, cy - 170), (cx, cy + 250)], fill=A(BLUE, k1), width=8)
    text(d, (cx, cy - 215), "f = 10 cm", FS, BLUE, alpha=k1)
    arrow(d, (xo, cy), (xo, cy - 45), A(ORANGE, k1), w=9, head=18)
    d.rounded_rectangle([xs - 8, cy - 120, xs + 8, cy + 260], radius=4, fill=WHITE, outline=NAVY, width=3)
    arrow(d, (xs, cy), (xs, cy + 225), A(DGREEN, k1), w=9, head=20)
    pu = 0.5 + 0.5 * math.sin(2.6 * t)                # vong sang nhap nhay quanh "? cm"
    d.rounded_rectangle([170, 1360, 470, 1500], radius=60, fill=A((255, 237, 213), k1 * pu))
    text(d, (320, 1430), "? cm", 76, ORANGE, alpha=k1)


def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, da, r, b, e = sc["hook"], sc["do"], sc["dapan"], sc["rutra"], sc["bay"], sc["end"]
    return [(h["t0"] + h["M"][1] - 0.2, "open"), (h["t0"] + h["T"] - 0.1, "ding"), (do["t0"] + 0.7, "tap"),
            (do["t0"] + do["M"][1] + 0.2, "tick"), (do["t0"] + do["M"][2] + 0.1, "tick"),
            (da["t0"] + da["M"][1] - 0.1, "ding"), (r["t0"] + r["M"][1] - 0.1, "tap"), (b["t0"] + 0.3, "buzz"),
            (b["t0"] + BAY_R, "tap"), (e["t0"] + END_Q + 0.1, "open")]


CLIP = dict(id="tn-l9-kinhlup-03", header="KHTN 9 · VẬT LÍ · VÍ DỤ", footer="Kính lúp · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Nến, kính lúp và màn", draw=s_hook, tail=0.3, caps=[
   ("Ảnh nến rõ trên màn.", 3.0),
   ("Dừng lại, tự đoán.", 5.4)]),
 dict(key="do", title="Tiến hành", draw=s_do, tail=0.2, caps=[
   ("Nến cách kính 15 cm.", 3.0),
   ("Dịch màn tới khi ảnh rõ.", 3.4),
   ("Nến cách kính 6 cm, dò màn.", 3.6)]),
 dict(key="dapan", title="Kết quả", draw=s_dapan, tail=0.2, caps=[
   ("Ba chỗ đặt nến, ba kiểu ảnh.", 3.4),
   ("Gần F hơn: ảnh xa hơn.", 3.0)]),
 dict(key="rutra", title="Rút ra", draw=s_rutra, tail=0.2, caps=[
   ("Mắt nhìn qua kính mới thấy.", 3.4),
   ("Còn bỏ ngỏ.", 3.4)]),
 dict(key="bay", title="Bẫy hay gặp", draw=s_bay, tail=0.3, caps=[
   ("Ảnh ảo: vẽ liền hay đứt?", 3.5),
   ("Không có ánh sáng ở đó.", 3.4)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.2, caps=[
   ("Dừng lại, tự suy.", 7.0)]),
])
