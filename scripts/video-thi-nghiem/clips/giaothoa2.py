# Clip: giaothoa2 - tn-l11-giaothoa-02 (L11 bai 31, hop "bit mot loa lai" trong muc III Bay) - nhom B vi_du, 02/12/2026.
# Clip tu dung KHONG co tieng that -> chi hinh: nhin tu tren xuong, goi song tron tu hai loa (chung mot may phat),
#   duong cuc dai (lien, xanh) / cuc tieu (dut, do), may do muc am di ngang + do thi muc am theo vi tri. Khong ta "nghe".
# So lieu kho content/thi-nghiem/tn-l11-giaothoa-02.json (_kiem_so()): v = 340 m/s, a = 1 m, D = 3 m, f = 680 Hz -> lam = 0,5 m;
#   hang f = 340 Hz -> lam = 1 m. Do thi dung hieu duong di CHINH XAC tren duong di (khong dung i = lam.D/a: chi gan dung
#   khi lam << a; o day lam/a = 0,5 -> cuc dai thu nhat that o 1,75 m chu khong 1,5 m) -> clip KHONG ghi so i nao.
# Du doan (K10): giam tan so con 340 Hz, hai cho nho sat giua xa nhau hon hay gan nhau hon? -> xa nhau hon (+-0,78 -> +-1,73 m).
#   v2 (03/12): chu giai net lien = to, net dut = nho; song hai loa ten loa trai/phai, mau rieng.
#   Khac giaothoa3 (laser, khe Young, doi D). Hop trong bai da noi "bit loa thi to len" + Cau 1 -> khong hoi lai.
# Rut ra (hop bai): o cho nho hai song van toi, nguoc pha (ve hai song + tong). Gioi han: bo qua tieng doi tu tuong,
#   coi bien do hai song bang nhau.
# Bay: hien_tuong_hay_sai[1] "them loa thi cho nao cung to hon": do thi 1 loa (phang) vs 2 loa (0..4), vung duoi muc 1 loa.
# THU NGHI = cau_chot khung web: 680 Hz, v = 340 m/s; cho nho gan giua nhat: hieu duong di = ? -> 0,25 m (tu suy: lam = v/f
#   = 0,5 m, cuc tieu gan giua nhat: hieu duong di = lam/2). Clip khong hien lam, khong hien 0,25.
import json, math, os
from engine import *

V, A_M, D_M = 340, 1.0, 3.0
F1, F2 = 680, 340
CHOT = 0.25


def _kiem_so():
    k = json.load(open(os.path.join(HERE, "..", "..", "content", "thi-nghiem", "tn-l11-giaothoa-02.json")))
    hang = k["so_lieu_mau"]["hang"]
    assert [680, 1.0, 3.0, 0.5, 1.5] in hang and [340, 1.0, 3.0, 1.0, 3.0] in hang
    ts = {p["ky_hieu"]: p for p in k["tham_so"]}
    assert ts["v"]["gia_tri"] == V
    assert abs(V / F1 / 2 - CHOT) < 1e-9
_kiem_so()

DGREEN = (21, 110, 55); DRED = (185, 28, 28); DPURP = (76, 29, 149); WAVE = (96, 165, 250)
FS, FL = 56, 62
PX, X0, Y0 = 180, 540, 375          # so do tren: 180 px/m, goc giua hai loa
PANEL = (30, 250, 1050, 965)
def P(x, y): return (X0 + PX * x, Y0 + PX * y)
def dd(x, y=D_M): return math.hypot(x + A_M / 2, y) - math.hypot(x - A_M / 2, y)
def lam(f): return V / f
def level(x, f): return 4 * math.cos(math.pi * dd(x) / lam(f)) ** 2       # don vi: muc am cua MOT loa
def xmin(f):                                                                # cuc tieu gan giua nhat tren duong di
    lo, hi = 0.0, 2.6
    for _ in range(50):
        m = (lo + hi) / 2
        if dd(m) < lam(f) / 2: lo = m
        else: hi = m
    return lo


def inside(p):
    return PANEL[0] + 8 < p[0] < PANEL[2] - 8 and PANEL[1] + 8 < p[1] < PANEL[3] - 8


def poly_clip(d, pts, col, w):
    for p, q in zip(pts, pts[1:]):
        if inside(p) and inside(q): d.line([p, q], fill=col, width=w)


def hyper(c, y):  # diem tren hyperbol hieu duong di c (m), o do sau y
    a2 = (c / 2) ** 2; b2 = (A_M / 2) ** 2 - a2
    return math.copysign(abs(c) / 2 * math.sqrt(1 + y * y / b2), c) if c else 0.0


def room(d, t, f, lines=1.0, walker=None, ripple=1.0):
    card(d, PANEL, fill=WHITE, outline=LIGHT, w=3)
    L = lam(f) * PX; ph = (t * 1.1) % 1.0
    for sx in (-A_M / 2, A_M / 2):                  # goi song tron
        cx, cy = P(sx, 0)
        n = 0
        while (n + ph) * L < 1050:
            r = (n + ph) * L
            if r > 8:
                a = ripple * clamp(1 - r / 1150) * 0.85
                pts = [(cx + r * math.cos(math.pi * j / 90), cy + r * math.sin(math.pi * j / 90)) for j in range(0, 91)]
                poly_clip(d, pts, A(WAVE, a), 3)
            n += 1
    if lines > 0:                                    # duong cuc dai / cuc tieu (hieu duong di chinh xac)
        l_ = lam(f); ks = [k * l_ for k in range(-3, 4) if abs(k * l_) < A_M - 1e-6]
        ms = [(k + 0.5) * l_ for k in range(-3, 3) if abs((k + 0.5) * l_) < A_M - 1e-6]
        for c in ks:
            pts = [P(hyper(c, y / 40), y / 40) for y in range(8, 136)]
            poly_clip(d, pts, A(DGREEN, lines), 6)
        for c in ms:
            pts = [P(hyper(c, y / 40), y / 40) for y in range(8, 136)]
            for j in range(0, len(pts) - 1, 2):
                if inside(pts[j]) and inside(pts[j + 1]): d.line([pts[j], pts[j + 1]], fill=A(DRED, lines), width=5)
    # duong di, may phat, loa
    y3 = P(0, D_M)[1]
    d.line([(60, y3), (1020, y3)], fill=A(NAVY, 0.55), width=4)
    gx, gy = P(0, -0.35)
    for sx in (-A_M / 2, A_M / 2):
        d.line([(gx, gy), (P(sx, 0)[0], gy), P(sx, -0.05)], fill=GRAY, width=4)
    card(d, (gx - 100, gy - 36, gx + 100, gy + 36), fill=NAVY, r=12)
    text(d, (gx, gy), f"{f} Hz", 56, WHITE)
    for sx in (-A_M / 2, A_M / 2):
        x, y = P(sx, 0)
        d.rounded_rectangle([x - 26, y - 22, x + 26, y + 22], radius=8, fill=ORANGE, outline=NAVY, width=3)
    text(d, (X0 - 190, Y0 - 5), "1 m", FS, NAVY)
    text(d, (980, (Y0 + y3) / 2), "3 m", FS, NAVY)
    d.line([(940, Y0 + 30), (940, y3 - 30)], fill=A(NAVY, 0.4), width=3)
    card(d, (44, 262, 250, 392), fill=A(WHITE, 0.9), r=14)          # chu giai
    d.line([(60, 297), (130, 297)], fill=DGREEN, width=6); text(d, (145, 297), "to", FS, DGREEN, anchor="lm")
    for xx in range(60, 130, 22): d.line([(xx, 357), (xx + 12, 357)], fill=DRED, width=5)
    text(d, (145, 357), "nhỏ", FS, DRED, anchor="lm")
    if walker is not None:
        x, lv = walker; px, py = P(x, D_M)
        dot(d, px, py, 22, NAVY)
        card(d, (px - 34, py - 150, px + 34, py - 36), fill=WHITE, outline=NAVY, r=10, w=3)
        h = 100 * clamp(lv / 4)
        d.rectangle([px - 20, py - 42 - h, px + 20, py - 42], fill=mix(DRED, DGREEN, clamp(lv / 2)))


# ---------------- do thi muc am ----------------
GX0, GX1, GB, GU = 110, 990, 1390, 72       # -2,5 m .. 2,5 m ; day 1390 ; 72 px / muc mot loa
def gx(x): return GX0 + (GX1 - GX0) * (x + 2.5) / 5


def graph_axes(d, a=1.0, box=(40, 1000, 1040, 1460)):
    card(d, box, fill=A(WHITE, a), outline=A(LIGHT, a), w=3)
    d.line([(GX0, GB), (GX1, GB)], fill=A(NAVY, a), width=4)
    d.line([(GX0, GB), (GX0, GB - 4 * GU - 20)], fill=A(NAVY, a), width=4)
    text(d, (gx(0), GB + 40), "giữa", 56, A(NAVY, a)[:3], alpha=a)
    d.line([(gx(0), GB - 6), (gx(0), GB + 6)], fill=A(NAVY, a), width=4)
    text(d, (240, 1040), "mức âm", 56, NAVY, alpha=a)


def curve(d, f, x_to=2.5, col=BLUE, w=6, a=1.0):
    pts = [(gx(x), GB - GU * level(x, f)) for x in [-2.5 + 0.02 * j for j in range(251)] if x <= x_to]
    if len(pts) > 1: d.line(pts, fill=A(col, a), width=w, joint="curve")


def walk_x(t, t0, dur):
    return -2.5 + 5 * ease((t - t0) / dur)


# ---------------- canh 1: Du doan ----------------
def s_hook(img, d, t, sc):
    M = sc["M"]
    x = walk_x(t, 0.3, 3.0)
    room(d, t, F1, walker=(x, level(x, F1)))
    if t < M[1] - 0.2:
        graph_axes(d); curve(d, F1, x)
    a = appear(t, M[1] - 0.2, 0.5)
    if a <= 0: return
    y0 = 1000 + (1 - a) * 40
    card(d, (26, y0, 1054, y0 + 560), fill=A(WHITE, a), outline=A(PURPLE, a), w=6)
    pw = tw(d, "DỰ ĐOÁN", F(FS)) + 60
    card(d, (W / 2 - pw / 2, y0 + 22, W / 2 + pw / 2, y0 + 102), fill=A(PURPLE, a), r=40)
    text(d, (W / 2, y0 + 62), "DỰ ĐOÁN", FS, WHITE, alpha=a)
    text(d, (W / 2, y0 + 170), "Giảm còn 340 Hz.", FL, INK, alpha=a)
    text(d, (W / 2, y0 + 255), "Hai chỗ nhỏ sát giữa", FL, INK, alpha=a)
    text(d, (W / 2, y0 + 335), "xa ra hay lại gần?", FL, INK, alpha=a)
    tc, tend = M[1] + 0.3, sc["T"] - 0.1
    if t > tc:
        p = clamp((t - tc) / (tend - tc))
        d.rounded_rectangle([110, y0 + 430, 970, y0 + 520], radius=45, fill=A((237, 233, 254), a))
        if p < 1: d.rounded_rectangle([110, y0 + 430, 110 + max(90, 860 * (1 - p)), y0 + 520], radius=45, fill=A(DPURP, a))


# ---------------- canh 2: Tien hanh ----------------
def s_do(img, d, t, sc):
    M = sc["M"]
    if t < M[1]:
        x = walk_x(t, 0.4, 2.6); room(d, t, F1, walker=(x, level(x, F1)))
        graph_axes(d); curve(d, F1, x)
    else:
        k = appear(t, M[1], 0.6)
        x = walk_x(t, M[1] + 0.5, 3.0); room(d, t, F2, lines=k, ripple=0.4 + 0.6 * k, walker=(x, level(x, F2)))
        graph_axes(d); curve(d, F1, col=BLUE, w=5, a=0.35); curve(d, F2, x, col=ORANGE, w=7)
    # chu thich do thi (mot tu moi nhan, hien cung luc)
    text(d, (850, 1040), "680 Hz", 56, BLUE)
    if t > M[1]: text(d, (610, 1040), "340 Hz", 56, ORANGE)


# ---------------- canh 3: Ket qua ----------------
def pill(d, s, y, a, color=NAVY, size=FS):
    pw = tw(d, s, F(size)) + 64
    card(d, (W / 2 - pw / 2, y - 44, W / 2 + pw / 2, y + 44), fill=A(color, a), r=40)
    text(d, (W / 2, y), s, size, WHITE, alpha=a)


def s_dapan(img, d, t, sc):
    M = sc["M"]
    room(d, t, F2, walker=None)
    graph_axes(d); curve(d, F1, col=BLUE, w=5, a=0.45); curve(d, F2, col=ORANGE, w=7)
    text(d, (850, 1040), "680 Hz", 56, BLUE); text(d, (610, 1040), "340 Hz", 56, ORANGE)
    k = appear(t, 0.4, 0.6)
    for s_ in (1, -1):                               # mui ten: cuc tieu dich ra xa giua
        a0, a1 = gx(s_ * xmin(F1)), gx(s_ * xmin(F1) + s_ * (xmin(F2) - xmin(F1)) * k)
        if abs(a1 - a0) > 30: arrow(d, (a0, GB - 20), (a1, GB - 20), A(DRED, k), w=7, head=20)
        dot(d, a0, GB, 11, A(BLUE, 0.8)); dot(d, gx(s_ * xmin(F2)), GB, 11, A(ORANGE, k))
    kk = appear(t, M[1] - 0.1, 0.45)
    if kk > 0: pill(d, "ĐÁP ÁN · xa nhau hơn", 1530, kk, DGREEN, FL)


# ---------------- canh 4: Rut ra (o cho nho: hai song van toi, nguoc pha) ----------------
def wave_row(d, y, ph, col, a, amp=42, lab=None):
    pts = [(340 + 3 * j, y - amp * math.sin(2 * math.pi * (j / 70) - ph)) for j in range(211)]
    d.line(pts, fill=A(col, a), width=6, joint="curve")
    if lab: text(d, (195, y), lab, FS, col, alpha=a)


def s_rutra(img, d, t, sc):
    M = sc["M"]
    xm = xmin(F1)
    room(d, t, F1, walker=(xm, level(xm, F1)))
    px, py = P(xm, D_M)
    for sx, col in ((-A_M / 2, TEAL), (A_M / 2, PURPLE)):   # hai duong tu hai loa toi cho nho
        d.line([P(sx, 0), (px, py)], fill=A(col, 0.85), width=6)
    card(d, (40, 1000, 1040, 1340), fill=WHITE, outline=LIGHT, w=3)
    ph = 2 * math.pi * 1.0 * t
    wave_row(d, 1075, ph, TEAL, 1.0, lab="loa trái")
    wave_row(d, 1180, ph + math.pi, PURPLE, 1.0, lab="loa phải")
    d.line([(340, 1280), (970, 1280)], fill=DRED, width=7)
    text(d, (195, 1280), "tổng", FS, DRED); text(d, (1005, 1280), "0", 60, DRED)
    k2 = appear(t, M[1] - 0.1, 0.45)
    if k2 > 0:
        card(d, (40, 1400, 1040, 1590), fill=A(WHITE, k2), outline=A(NAVY, k2), w=5)
        text(d, (W / 2, 1450), "Chưa nói được:", FS, NAVY, alpha=k2)
        text(d, (W / 2, 1535), "tiếng dội từ tường", FS, INK, alpha=k2)


# ---------------- canh 5: Bay ----------------
BAY_R = 3.3
def mini_graph(d, x0, y0, two, a):
    w, h = 470, 330; bx = (x0, y0, x0 + w, y0 + h)
    base = y0 + h - 40; u = 60
    d.line([(x0 + 20, base), (x0 + w - 20, base)], fill=A(NAVY, a), width=4)
    one = base - u
    if two:
        pts = []
        for j in range(201):
            x = -2.5 + 5 * j / 200; pts.append((x0 + 20 + (w - 40) * j / 200, base - u * level(x, F1)))
        for j in range(200):                          # to vung thap hon muc mot loa
            if pts[j][1] > one: d.line([(pts[j][0], one), (pts[j][0], pts[j][1])], fill=A((254, 202, 202), a), width=3)
        dashed_h(d, x0 + 20, x0 + w - 20, one, A(GRAY, a))
        d.line(pts, fill=A(ORANGE, a), width=6, joint="curve")
    else:
        d.line([(x0 + 20, one), (x0 + w - 20, one)], fill=A(BLUE, a), width=7)


def dashed_h(d, xa, xb, y, col):
    x = xa
    while x < xb:
        d.line([(x, y), (min(x + 16, xb), y)], fill=col, width=4); x += 28


def s_bay(img, d, t, sc):
    a1 = appear(t, 0.3, 0.45)
    pw = tw(d, "BẪY", F(FS)) + 64
    card(d, (W / 2 - pw / 2, 262, W / 2 + pw / 2, 342), fill=A(DRED, a1), r=40)
    text(d, (W / 2, 302), "BẪY", FS, WHITE, alpha=a1)
    card(d, (40, 490, 1040, 960), fill=A(WHITE, a1), outline=A(DRED, a1), w=5)
    text(d, (290, 545), "một loa", FS, BLUE, alpha=a1)
    mini_graph(d, 55, 590, False, a1)
    text(d, (800, 545), "hai loa", FS, ORANGE, alpha=a1)
    mini_graph(d, 545, 590, True, a1)
    ph = (t * 0.8) % 1                               # vach quet de hinh khong dung yen
    xq = 565 + 430 * ph
    d.line([(xq, 600), (xq, 880)], fill=A(NAVY, 0.45 * a1), width=6)
    xm_ = -2.5 + 5 * ph; yq = 590 + 330 - 40 - 60 * level(xm_, F1)    # cham chay tren do thi hai loa
    dot(d, xq, yq, 15, A(NAVY, a1))
    a2 = appear(t, BAY_R, 0.45)
    if a2 > 0:
        card(d, (40, 1010, 1040, 1200), fill=A(WHITE, a2), outline=A(DGREEN, a2), w=5)
        text(d, (W / 2, 1105), "Có chỗ nhỏ hơn một loa ✓", FL, DGREEN, alpha=a2)


# ---------------- canh 6: Chot + THU NGHI ----------------
END_Q, END_C = 0.2, 3.0
def s_end(img, d, t, sc):
    k0 = appear(t, END_C, 0.5)
    card(d, (50, 262, 1030, 412), fill=A((236, 253, 243), k0), outline=A(GREEN, k0), w=6)
    text(d, (W / 2, 337), "Chỗ nhỏ: ngược pha", FS, DGREEN, alpha=k0)
    k1 = appear(t, END_Q, 0.5)
    card(d, (40, 450, 1040, 1580), fill=A(WHITE, k1), outline=A(ORANGE, k1), w=6)
    pw = tw(d, "THỬ NGHĨ", F(FS)) + 60
    card(d, (W / 2 - pw / 2, 478, W / 2 + pw / 2, 558), fill=A(ORANGE, k1), r=40)
    text(d, (W / 2, 518), "THỬ NGHĨ", FS, WHITE, alpha=k1)
    text(d, (W / 2, 640), "680 Hz · 340 m/s", FL, INK, alpha=k1)
    text(d, (W / 2, 730), "Chỗ nhỏ gần giữa nhất:", FL, INK, alpha=k1)
    text(d, (W / 2, 820), "hiệu đường đi bao nhiêu?", FL, INK, alpha=k1)
    sx1, sx2, sy = 400, 680, 950; mx, my = 790, 1330
    for x in (sx1, sx2):
        d.line([(x, sy), (mx, my)], fill=A(DPURP, k1), width=5)
        d.rounded_rectangle([x - 26, sy - 22, x + 26, sy + 22], radius=8, fill=A(ORANGE, k1), outline=A(NAVY, k1), width=3)
    d.line([(120, my), (960, my)], fill=A(NAVY, 0.5 * k1), width=4)
    pu = 0.5 + 0.5 * math.sin(2.6 * t)
    d.ellipse([mx - 30 - 12 * pu, my - 30 - 12 * pu, mx + 30 + 12 * pu, my + 30 + 12 * pu], outline=A(DRED, k1), width=6)
    dot(d, mx, my, 14, A(DRED, k1))
    text(d, (mx, my + 85), "M", FS, DRED, alpha=k1)
    text(d, (330, 1460), "? m", 76, ORANGE, alpha=k1)


def _cues(clip):
    sc = {s["key"]: s for s in clip["scenes"]}
    h, do, da, r, b, e = sc["hook"], sc["do"], sc["dapan"], sc["rutra"], sc["bay"], sc["end"]
    return [(h["t0"] + h["M"][1] - 0.2, "open"), (h["t0"] + h["T"] - 0.1, "ding"), (do["t0"] + 0.4, "tap"),
            (do["t0"] + do["M"][1], "tick"), (da["t0"] + da["M"][1] - 0.1, "ding"), (r["t0"] + r["M"][1] - 0.1, "tap"),
            (b["t0"] + 0.3, "buzz"), (b["t0"] + BAY_R, "tap"), (e["t0"] + END_Q + 0.1, "open")]


CLIP = dict(id="tn-l11-giaothoa-02", header="VẬT LÍ 11 · SÓNG ÂM", footer="Giao thoa sóng âm · thachlab.id.vn",
            cues=_cues, scenes=[
 dict(key="hook", title="Hai loa, một máy phát", draw=s_hook, tail=0.3, caps=[
   ("Máy đo mức âm đi ngang.", 3.4),
   ("Dừng lại, tự đoán.", 5.4)]),
 dict(key="do", title="Tiến hành", draw=s_do, tail=0.3, caps=[
   ("Đo lại ở 680 Hz.", 3.2),
   ("Đổi máy phát sang 340 Hz.", 4.0)]),
 dict(key="dapan", title="Kết quả", draw=s_dapan, tail=0.3, caps=[
   ("Gợn sóng thưa ra.", 3.0),
   ("Chỗ nhỏ dời xa giữa.", 3.2)]),
 dict(key="rutra", title="Rút ra", draw=s_rutra, tail=0.3, caps=[
   ("Ở chỗ nhỏ, sóng vẫn tới.", 3.4),
   ("Còn bỏ ngỏ.", 3.4)]),
 dict(key="bay", title="Bẫy hay gặp", draw=s_bay, tail=0.3, caps=[
   ("Thêm loa, chỗ nào cũng to hơn?", 3.0),
   ("Không: có chỗ triệt tiêu.", 3.4)]),
 dict(key="end", title="Chốt lại", draw=s_end, tail=0.2, caps=[
   ("Dừng lại, tự suy.", 7.0)]),
])
